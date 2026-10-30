// AR · Project Management and Professional Practice and Planning History, Theory and Techniques topics: lessons and
// practice MCQs (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const AR_PRACTICE: Record<string, Record<string, TopicContent>> = {
  "Project Management and Professional Practice": {
    Specifications: {
      lesson: [
        { id: "def", type: "text", heading: "Role", body: "Specifications describe the quality of materials and workmanship, methods and tests; with drawings, the bill of quantities and conditions of contract they form the contract documents. General (brief) specifications support estimates; detailed specifications define each item for execution. CPWD specifications are widely referenced in India." },
        { id: "tab", type: "table", caption: "Types", headers: ["Type", "Character"], rows: [["Prescriptive (method)", "States materials and procedures"], ["Performance", "States required outcomes, leaving means open"], ["Proprietary", "Names brands or products (often 'or equivalent')"], ["Reference standard", "Cites codes such as IS standards"]] },
      ],
      mcqs: [
        ["EASY", "Specifications mainly describe", ["quality of materials and workmanship", "the project budget only", "site boundaries", "the architect's fees"], "A", "Purpose.", "Role"],
        ["EASY", "Specifying required outcomes rather than methods is a", ["performance specification", "proprietary specification", "prescriptive specification", "general specification"], "A", "Definition.", "Types"],
        ["MEDIUM", "Naming a particular brand of tile is a", ["proprietary specification", "performance specification", "reference standard", "general specification"], "A", "Brand.", "Types"],
        ["MEDIUM", "Contract documents typically include drawings, specifications and the", ["bill of quantities", "client's tax return", "site photographs only", "architect's diary"], "A", "BOQ.", "Role"],
        ["HARD", "Brief specifications used for preliminary estimates are", ["general specifications", "detailed specifications", "performance specifications", "proprietary specifications"], "A", "Outline.", "Types"],
        ["HARD", "Citing 'conforming to IS 1077' is a", ["reference standard specification", "proprietary specification", "performance specification", "general specification"], "A", "Standard.", "Types"],
      ],
    },
    "Tendering and contracts": {
      lesson: [
        { id: "tend", type: "table", caption: "Tendering", headers: ["Item", "Detail"], rows: [["Open tender", "Public advertisement; maximum competition"], ["Limited / selective", "Invited pre-qualified bidders"], ["Single / negotiated", "One bidder; special cases"], ["Two-envelope", "Technical bid evaluated before financial bid"], ["EMD", "Earnest money (≈ 2%) to secure bids"], ["Performance security", "≈ 5–10% after award"], ["L1", "Lowest evaluated responsive bidder"]] },
        { id: "con", type: "table", caption: "Contract types", headers: ["Type", "Basis"], rows: [["Item-rate", "Rates per BOQ item; payment for measured quantities"], ["Lump sum", "Fixed price for defined work"], ["Percentage rate", "Above or below schedule rates"], ["Cost-plus", "Actual cost plus fee; owner bears risk"], ["EPC / turnkey / design-build", "Single entity designs and builds"], ["Labour contract", "Contractor supplies labour only"]] },
      ],
      mcqs: [
        ["EASY", "EMD stands for", ["earnest money deposit", "estimated material demand", "engineering design manual", "extra measurement data"], "A", "Bid security.", "Tendering"],
        ["EASY", "A contract paid at fixed rates for measured quantities is", ["item-rate", "lump sum", "cost-plus", "turnkey"], "A", "BOQ rates.", "Contracts"],
        ["MEDIUM", "In a two-envelope system, the financial bids are opened", ["only for technically qualified bidders", "before technical bids", "for all bidders first", "never"], "A", "Sequence.", "Tendering"],
        ["MEDIUM", "A contract where one firm designs and builds is", ["design-build (turnkey/EPC)", "item-rate", "labour contract", "percentage rate"], "A", "Single point.", "Contracts"],
        ["HARD", "The owner bears most cost risk in a", ["cost-plus contract", "lump-sum contract", "EPC contract", "item-rate contract"], "A", "Actual costs reimbursed.", "Contracts"],
        ["HARD", "Lump-sum contracts are best suited when", ["the scope and drawings are complete", "the scope is uncertain", "quantities are unknown", "work is emergency repair"], "A", "Fixed price.", "Contracts"],
      ],
    },
    Arbitration: {
      lesson: [
        { id: "act", type: "text", heading: "Law", body: "The Arbitration and Conciliation Act 1996 (based on the UNCITRAL Model Law, amended 2015, 2019 and 2021) governs arbitration in India. Parties appoint a sole arbitrator or an odd-numbered tribunal under an arbitration clause. The award is final and binding and enforceable like a court decree; it can be set aside only on limited grounds (Section 34). Domestic awards are expected within 12 months of completion of pleadings, extendable by 6 months." },
        { id: "adr", type: "table", caption: "Dispute resolution ladder", headers: ["Method", "Nature"], rows: [["Negotiation", "Direct, informal"], ["Mediation / conciliation", "Neutral facilitator; non-binding unless settled"], ["Dispute boards", "Standing panel during construction"], ["Arbitration", "Private, binding award"], ["Litigation", "Courts"]] },
      ],
      mcqs: [
        ["EASY", "Arbitration in India is governed by the", ["Arbitration and Conciliation Act, 1996", "Architects Act, 1972", "Contract Act, 1872 only", "RERA, 2016"], "A", "Statute.", "Law"],
        ["EASY", "An arbitral award is", ["final and binding", "advisory only", "always appealable on facts", "non-enforceable"], "A", "Like a decree.", "Law"],
        ["MEDIUM", "An arbitral tribunal should consist of", ["an odd number of arbitrators", "an even number", "exactly four", "a judge only"], "A", "Avoid deadlock.", "Tribunal"],
        ["MEDIUM", "The 1996 Act is based on the", ["UNCITRAL Model Law", "FIDIC Red Book", "Indian Penal Code", "Companies Act"], "A", "International model.", "Law"],
        ["HARD", "An award may be challenged in court under", ["Section 34", "Section 11", "Section 8", "Section 89 of CPC"], "A", "Setting aside.", "Law"],
        ["HARD", "A neutral who helps parties reach a voluntary settlement is a", ["mediator or conciliator", "arbitrator", "judge", "surveyor"], "A", "Non-binding.", "ADR"],
      ],
    },
    "Professional practice, ethics and the Council of Architecture": {
      lesson: [
        { id: "coa", type: "text", heading: "Council of Architecture", body: "The Architects Act 1972 established the Council of Architecture (CoA), which registers architects (only registered persons may use the title 'architect'), prescribes minimum standards of architectural education and regulates conduct through the Architects (Professional Conduct) Regulations 1989. The Indian Institute of Architects (IIA, 1917) is the voluntary professional body." },
        { id: "eth", type: "table", caption: "Practice and ethics", headers: ["Topic", "Practice"], rows: [["Fees", "Percentage of project cost per CoA conditions of engagement, by stages"], ["Stages", "Concept, preliminary design, approvals, working drawings, tender, construction"], ["Conduct", "No supplanting another architect, no unfair competition, disclose interests"], ["Competitions", "Held per CoA guidelines with assessors"], ["Copyright", "Design copyright remains with the architect unless assigned"]] },
      ],
      mcqs: [
        ["EASY", "The Council of Architecture was established under the", ["Architects Act, 1972", "Companies Act", "RERA", "Factories Act"], "A", "Statutory body.", "CoA"],
        ["EASY", "Using the title 'architect' in India requires", ["registration with CoA", "IIA membership", "a building licence", "a PhD"], "A", "Architects Act.", "CoA"],
        ["MEDIUM", "The Architects (Professional Conduct) Regulations were issued in", ["1989", "1972", "2005", "1917"], "A", "CoA.", "Conduct"],
        ["MEDIUM", "The Indian Institute of Architects was founded in", ["1917", "1972", "1947", "1989"], "A", "Professional body.", "Institutions"],
        ["HARD", "Taking over a commission while another architect is still engaged without notice is", ["supplanting, a breach of conduct", "acceptable practice", "a competition", "arbitration"], "A", "Ethics.", "Conduct"],
        ["HARD", "Unless assigned, copyright in architectural drawings belongs to the", ["architect", "client", "contractor", "local authority"], "A", "Author.", "Copyright"],
      ],
    },
    "Building economics": {
      lesson: [
        { id: "lcc", type: "formula", label: "Life-cycle cost and time value", expression: "LCC = initial cost + PV(operation, maintenance, replacement) − PV(residual);  PV = FV/(1 + r)ⁿ" },
        { id: "ex", type: "example", title: "Discounting", question: "Present value of ₹1,00,000 needed in 5 years at 10%.", steps: ["1,00,000/1.1⁵"], answer: "≈ ₹62,092" },
        { id: "plan", type: "text", heading: "Design economics", body: "Plan shape affects cost: the wall-to-floor ratio is lowest for compact shapes (a square beats an elongated rectangle of the same area). Storey height, building height (lifts, structure), repetition and standardisation influence cost. Value engineering seeks required function at lowest life-cycle cost (value = function/cost)." },
      ],
      mcqs: [
        ["EASY", "Value engineering seeks", ["required function at lowest cost", "highest cost", "decoration only", "maximum materials"], "A", "Value = function/cost.", "Value engineering"],
        ["EASY", "Life-cycle costing includes", ["initial, operating, maintenance and replacement costs", "only construction cost", "only land cost", "only fees"], "A", "Whole life.", "LCC"],
        ["MEDIUM", "PV of ₹1,00,000 in 5 years at 10% is about", ["₹62,000", "₹50,000", "₹90,000", "₹1,61,000"], "A", "Discounting.", "Time value"],
        ["MEDIUM", "For 100 m², a 10 × 10 m plan has perimeter 40 m and a 20 × 5 m plan has", ["50 m", "40 m", "30 m", "60 m"], "A", "Less compact.", "Plan shape"],
        ["HARD", "The most economical rectangular plan for a given area (wall cost) is", ["a square", "a long thin rectangle", "an L-shape", "a cruciform"], "A", "Minimum perimeter.", "Plan shape"],
        ["HARD", "Discounting future costs at a higher rate makes them", ["less significant in LCC", "more significant", "unchanged", "negative"], "A", "PV falls.", "Time value"],
      ],
    },
    "Industrial architecture": {
      lesson: [
        { id: "lay", type: "table", caption: "Layouts and roofs", headers: ["Item", "Notes"], rows: [["Product (line) layout", "Sequence of operations for mass production"], ["Process (functional) layout", "Grouped by machine type for varied products"], ["Fixed-position layout", "Large products built in place (ships, aircraft)"], ["Cellular layout", "Machine groups for product families"], ["North-light roof", "Glazing faces north (northern hemisphere) for diffuse glare-free light"], ["Monitor and butterfly roofs", "Top lighting and ventilation"]] },
        { id: "law", type: "text", heading: "Regulation and examples", body: "The Factories Act 1948 requires at least 14.2 m³ of space per worker (height above 4.2 m not counted), ventilation, lighting, drinking water, latrines and safety. Landmarks: AEG Turbine Factory (Peter Behrens, 1909), Fagus Factory (Gropius and Meyer, 1911), Van Nelle Factory (Rotterdam), Ford River Rouge (Albert Kahn)." },
      ],
      mcqs: [
        ["EASY", "North-light roofs provide", ["diffuse light without direct sun glare", "maximum direct sun", "no light", "artificial light only"], "A", "Orientation.", "Roofs"],
        ["EASY", "An assembly line arranged in sequence of operations is a", ["product layout", "process layout", "fixed-position layout", "random layout"], "A", "Line layout.", "Layouts"],
        ["MEDIUM", "The Factories Act requires per worker at least", ["14.2 m³ of space", "2 m³", "50 m³", "100 m²"], "A", "500 cubic feet.", "Regulation"],
        ["MEDIUM", "The AEG Turbine Factory was designed by", ["Peter Behrens", "Walter Gropius", "Albert Kahn", "Mies van der Rohe"], "A", "1909.", "Examples"],
        ["HARD", "Shipbuilding typically uses a", ["fixed-position layout", "product layout", "process layout", "cellular layout"], "A", "Large product.", "Layouts"],
        ["HARD", "The Fagus Factory is notable for its", ["glass curtain walls at the corners", "masonry vaults", "timber trusses", "domes"], "A", "Gropius and Meyer.", "Examples"],
      ],
    },
    "Interior design": {
      lesson: [
        { id: "el", type: "text", heading: "Elements and principles", body: "Elements: space, line, form, light, colour, texture and pattern. Principles: balance, rhythm, emphasis, scale and proportion, harmony. Lighting layers: ambient, task and accent. Colour schemes: monochromatic, analogous, complementary and triadic. Space planning considers zoning, circulation, furniture clearances and ergonomics." },
        { id: "fur", type: "table", caption: "Iconic furniture", headers: ["Piece", "Designer"], rows: [["Barcelona chair", "Mies van der Rohe"], ["Wassily chair", "Marcel Breuer"], ["Red and Blue chair", "Gerrit Rietveld"], ["Paimio chair", "Alvar Aalto"], ["LC4 chaise longue", "Le Corbusier, Jeanneret and Perriand"], ["Lounge chair", "Charles and Ray Eames"]] },
      ],
      mcqs: [
        ["EASY", "The Barcelona chair was designed by", ["Mies van der Rohe", "Marcel Breuer", "Le Corbusier", "Alvar Aalto"], "A", "1929.", "Furniture"],
        ["EASY", "Lighting focused on a work surface is", ["task lighting", "ambient lighting", "accent lighting", "emergency lighting"], "A", "Layers.", "Lighting"],
        ["MEDIUM", "A colour scheme using shades of a single hue is", ["monochromatic", "complementary", "triadic", "analogous"], "A", "One hue.", "Colour"],
        ["MEDIUM", "The Wassily chair, made of tubular steel, is by", ["Marcel Breuer", "Gerrit Rietveld", "Eames", "Arne Jacobsen"], "A", "Bauhaus.", "Furniture"],
        ["HARD", "Accent lighting is used to", ["highlight artworks or features", "light the whole room evenly", "provide emergency exit lighting", "replace daylight"], "A", "Emphasis.", "Lighting"],
        ["HARD", "Three hues equally spaced on the colour wheel form a", ["triadic scheme", "analogous scheme", "split monochrome", "neutral scheme"], "A", "Triad.", "Colour"],
      ],
    },
    "Human sociology and architectural journalism": {
      lesson: [
        { id: "eb", type: "table", caption: "Environment–behaviour concepts", headers: ["Concept", "Meaning"], rows: [["Proxemics (Edward T. Hall)", "Intimate 0–0.45 m, personal 0.45–1.2 m, social 1.2–3.6 m, public > 3.6 m"], ["Personal space", "Invisible boundary around a person"], ["Territoriality", "Claiming and defending space"], ["Privacy (Altman)", "Regulation of interaction"], ["Crowding vs density", "Psychological experience vs physical measure"], ["Sociopetal vs sociofugal (Osmond)", "Seating that encourages vs discourages interaction"]] },
        { id: "j", type: "text", heading: "Architectural journalism", body: "Criticism and reporting shape public understanding of architecture: reviews, essays, documentation and interviews in journals (Journal of the IIA, Indian Architect & Builder, Architecture + Design) and digital media. Ada Louise Huxtable received the first Pulitzer Prize for criticism (1970) for architecture writing." },
      ],
      mcqs: [
        ["EASY", "Proxemics was developed by", ["Edward T. Hall", "Kevin Lynch", "Oscar Newman", "Jane Jacobs"], "A", "The Hidden Dimension.", "Proxemics"],
        ["EASY", "Seating arranged in a circle facing inward is", ["sociopetal", "sociofugal", "territorial", "defensible"], "A", "Encourages interaction.", "Behaviour"],
        ["MEDIUM", "Hall's personal distance ranges from about", ["0.45 to 1.2 m", "0 to 0.45 m", "1.2 to 3.6 m", "over 3.6 m"], "A", "Friends.", "Proxemics"],
        ["MEDIUM", "Crowding differs from density because crowding is", ["a psychological experience", "a physical ratio", "a zoning rule", "a legal term"], "A", "Perception.", "Behaviour"],
        ["HARD", "Airport rows of seats facing away from each other are", ["sociofugal", "sociopetal", "proxemic", "territorial"], "A", "Discourage interaction.", "Behaviour"],
        ["HARD", "The first Pulitzer Prize for criticism (1970) went to architecture critic", ["Ada Louise Huxtable", "Lewis Mumford", "Reyner Banham", "Paul Goldberger"], "A", "New York Times.", "Journalism"],
      ],
    },
  },

  "Planning History, Theory and Techniques": {
    "Origins of the city: pre-industrial and post-industrial cities": {
      lesson: [
        { id: "early", type: "text", heading: "Early and pre-industrial cities", body: "V. Gordon Childe's 'urban revolution' followed agricultural surplus, enabling specialisation and cities in Mesopotamia (Ur, Uruk), Egypt and the Indus Valley (Mohenjo-daro, Harappa, Dholavira, Lothal with its dockyard: grids, drainage, citadel and lower town). Hippodamus of Miletus is called the father of town planning for his grid; Roman castra used the cardo (N–S) and decumanus (E–W). Medieval towns grew organically around churches and markets; Renaissance ideal cities (Palmanova) were geometric." },
        { id: "ind", type: "table", caption: "Industrial and post-industrial cities", headers: ["Phase", "Characteristics"], rows: [["Industrial city", "Rapid growth, factories, tenements, epidemics; public health reforms (UK Public Health Act 1848), bye-law housing"], ["Post-industrial city", "Service and knowledge economy, deindustrialisation, brownfields, suburbanisation, global networks"]] },
      ],
      mcqs: [
        ["EASY", "The father of town planning is often said to be", ["Hippodamus of Miletus", "Vitruvius", "Haussmann", "Geddes"], "A", "Grid plan.", "Early cities"],
        ["EASY", "A dockyard is a famous feature of", ["Lothal", "Mohenjo-daro", "Harappa", "Kalibangan"], "A", "Gujarat.", "Indus"],
        ["MEDIUM", "The Roman north–south main street was the", ["cardo", "decumanus", "forum", "via sacra"], "A", "Castrum.", "Roman"],
        ["MEDIUM", "The term 'urban revolution' is associated with", ["V. Gordon Childe", "Lewis Mumford", "Patrick Geddes", "Jane Jacobs"], "A", "1950.", "Origins"],
        ["HARD", "Palmanova is an example of a", ["Renaissance star-shaped ideal city", "medieval organic town", "Roman castrum", "garden city"], "A", "Fortified.", "Pre-industrial"],
        ["HARD", "The UK Public Health Act of 1848 responded to", ["industrial-era sanitation crises", "post-industrial decline", "medieval plagues", "suburban sprawl"], "A", "Cholera.", "Industrial"],
      ],
    },
    "Garden City, City Beautiful, Broadacre, Radial and Linear City": {
      lesson: [
        { id: "tab", type: "table", caption: "Planning models", headers: ["Model", "Proponent and idea"], rows: [["Garden City (1898)", "Ebenezer Howard: self-contained towns of ≈ 32,000 with greenbelts"], ["City Beautiful (1890s–1900s)", "Daniel Burnham: monumental civic order; 1893 Chicago fair; Plan of Chicago 1909"], ["Broadacre City (1932–35)", "Frank Lloyd Wright: decentralised, one acre per family, automobile-based"], ["Radiant City (1930)", "Le Corbusier: towers in parkland, separated functions, high density"], ["Linear City (1882)", "Arturo Soria y Mata: city along a transport spine (Madrid); later Milyutin"], ["Cité Industrielle (1904–17)", "Tony Garnier: zoned industrial city"]] },
      ],
      mcqs: [
        ["EASY", "Broadacre City was proposed by", ["Frank Lloyd Wright", "Le Corbusier", "Ebenezer Howard", "Daniel Burnham"], "A", "Decentralisation.", "Models"],
        ["EASY", "The Linear City concept was proposed by", ["Arturo Soria y Mata", "Tony Garnier", "Patrick Geddes", "Clarence Stein"], "A", "1882.", "Models"],
        ["MEDIUM", "'Make no little plans' is associated with", ["Daniel Burnham", "Le Corbusier", "Howard", "Wright"], "A", "City Beautiful.", "Models"],
        ["MEDIUM", "Towers in parkland with separated functions describe", ["the Radiant City", "the Garden City", "Broadacre City", "the Linear City"], "A", "Ville Radieuse.", "Models"],
        ["HARD", "Broadacre City allotted each family about", ["one acre", "one hectare per block", "100 m²", "ten acres"], "A", "Wright.", "Models"],
        ["HARD", "Cité Industrielle was proposed by", ["Tony Garnier", "Arturo Soria", "Le Corbusier", "Burnham"], "A", "Lyon.", "Models"],
      ],
    },
    "Concepts and theories of urban planning": {
      lesson: [
        { id: "tab", type: "table", caption: "Planning theories", headers: ["Theory", "Idea"], rows: [["Rational comprehensive", "Define goals, evaluate all alternatives, choose optimum"], ["Incrementalism (Lindblom 1959)", "'Muddling through' by small successive steps"], ["Mixed scanning (Etzioni 1967)", "Broad scan plus detailed focus"], ["Systems approach (McLoughlin, Chadwick)", "City as interacting systems; modelling"], ["Advocacy planning (Davidoff 1965)", "Planners represent marginalised groups"], ["Communicative / collaborative (Healey, Innes)", "Consensus through dialogue (Habermas)"], ["Equity planning (Krumholz)", "Prioritise disadvantaged groups"]] },
      ],
      mcqs: [
        ["EASY", "'The science of muddling through' describes", ["incrementalism", "rational comprehensive planning", "advocacy planning", "systems planning"], "A", "Lindblom.", "Theories"],
        ["EASY", "Advocacy planning was proposed by", ["Paul Davidoff", "Charles Lindblom", "Amitai Etzioni", "Patsy Healey"], "A", "1965.", "Theories"],
        ["MEDIUM", "Mixed scanning combines", ["broad overview with focused detailed analysis", "only incremental steps", "only comprehensive optimisation", "voting"], "A", "Etzioni.", "Theories"],
        ["MEDIUM", "Communicative planning draws on the ideas of", ["Jürgen Habermas", "Le Corbusier", "Burgess", "Christaller"], "A", "Communicative rationality.", "Theories"],
        ["HARD", "Treating the city as interacting systems was advanced by", ["McLoughlin and Chadwick", "Howard and Unwin", "Jacobs and Whyte", "Burgess and Hoyt"], "A", "1960s.", "Theories"],
        ["HARD", "Planning that deliberately prioritises disadvantaged groups is", ["equity planning", "rational planning", "incrementalism", "mixed scanning"], "A", "Krumholz.", "Theories"],
      ],
    },
    Ekistics: {
      lesson: [
        { id: "def", type: "text", heading: "Science of human settlements", body: "Constantinos Doxiadis founded Ekistics, studying settlements through five elements — Nature, Anthropos (man), Society, Shells (buildings) and Networks — and their interactions. He designed Islamabad's master plan (1960) and proposed the dynapolis (directional growth)." },
        { id: "sc", type: "table", caption: "Ekistic logarithmic scale (selected units)", headers: ["Unit", "Approximate population"], rows: [["Anthropos", "1"], ["Room / house", "2–5"], ["Neighbourhood", "≈ 1500"], ["Small polis", "≈ 50,000"], ["Metropolis", "≈ 2 million"], ["Megalopolis", "≈ 100 million"], ["Ecumenopolis", "Whole-earth city (≈ 30 billion)"]] },
      ],
      mcqs: [
        ["EASY", "Ekistics was developed by", ["Constantinos Doxiadis", "Patrick Geddes", "Lewis Mumford", "Kevin Lynch"], "A", "Science of settlements.", "Ekistics"],
        ["EASY", "Ekistics recognises how many elements of settlements?", ["5", "3", "7", "15"], "A", "Nature, Anthropos, Society, Shells, Networks.", "Elements"],
        ["MEDIUM", "The largest unit of the ekistic scale is", ["ecumenopolis", "megalopolis", "metropolis", "conurbation"], "A", "Global city.", "Scale"],
        ["MEDIUM", "Doxiadis prepared the master plan of", ["Islamabad", "Chandigarh", "Brasília", "Canberra"], "A", "1960.", "Works"],
        ["HARD", "In ekistics, 'shells' are", ["buildings and structures", "people", "roads and utilities", "natural features"], "A", "Elements.", "Elements"],
        ["HARD", "Doxiadis' concept of a city growing in one direction is the", ["dynapolis", "ecumenopolis", "megalopolis", "conurbation"], "A", "Dynamic city.", "Concepts"],
      ],
    },
    "Urban sociology": {
      lesson: [
        { id: "tab", type: "table", caption: "Thinkers and ideas", headers: ["Thinker", "Idea"], rows: [["Ferdinand Tönnies", "Gemeinschaft (community) vs Gesellschaft (society)"], ["Émile Durkheim", "Mechanical vs organic solidarity"], ["Georg Simmel", "The Metropolis and Mental Life: blasé attitude"], ["Louis Wirth (1938)", "Urbanism as a way of life: size, density, heterogeneity"], ["Chicago School (Park, Burgess)", "Human ecology: invasion, succession, natural areas"], ["Herbert Gans", "Urban villagers: persistent community ties"], ["Ruth Glass (1964)", "Coined 'gentrification'"]] },
      ],
      mcqs: [
        ["EASY", "Gemeinschaft and Gesellschaft were contrasted by", ["Ferdinand Tönnies", "Émile Durkheim", "Max Weber", "Karl Marx"], "A", "1887.", "Thinkers"],
        ["EASY", "The term 'gentrification' was coined by", ["Ruth Glass", "Jane Jacobs", "Louis Wirth", "Herbert Gans"], "A", "1964.", "Thinkers"],
        ["MEDIUM", "Wirth defined urbanism by size, density and", ["heterogeneity", "height", "wealth", "climate"], "A", "1938.", "Wirth"],
        ["MEDIUM", "Human ecology concepts of invasion and succession come from the", ["Chicago School", "Frankfurt School", "Bauhaus", "CIAM"], "A", "Park and Burgess.", "Chicago School"],
        ["HARD", "Simmel described the metropolitan 'blasé attitude' in", ["The Metropolis and Mental Life", "The Death and Life of Great American Cities", "Cities in Evolution", "The Urban Villagers"], "A", "1903.", "Thinkers"],
        ["HARD", "Organic solidarity, based on interdependence of specialised roles, is from", ["Durkheim", "Tönnies", "Simmel", "Wirth"], "A", "Division of labour.", "Thinkers"],
      ],
    },
    "Urban geography and urban growth models": {
      lesson: [
        { id: "mod", type: "table", caption: "Growth models", headers: ["Model", "Structure"], rows: [["Concentric zone (Burgess 1925)", "CBD, zone in transition, working-class homes, residential, commuter zone"], ["Sector (Hoyt 1939)", "Wedges along transport routes; high-rent sectors"], ["Multiple nuclei (Harris and Ullman 1945)", "Several centres of activity"]] },
        { id: "rs", type: "formula", label: "Rank–size rule (Zipf)", expression: "Pᵣ = P₁/r;  e.g. if P₁ = 10 million, the 4th city ≈ 2.5 million" },
        { id: "cp", type: "text", heading: "Central place theory and primacy", body: "Christaller (1933): central places supply goods to hexagonal market areas; threshold (minimum demand) and range (maximum distance) define hierarchy; K = 3 (marketing), 4 (transport) and 7 (administrative) principles. Lösch refined the model. A primate city (Jefferson 1939) is disproportionately larger than the next city." },
      ],
      mcqs: [
        ["EASY", "The concentric zone model was proposed by", ["Ernest Burgess", "Homer Hoyt", "Harris and Ullman", "Christaller"], "A", "1925.", "Models"],
        ["EASY", "Central place theory predicts market areas shaped as", ["hexagons", "circles that overlap", "squares", "triangles"], "A", "Efficient packing.", "Central place"],
        ["MEDIUM", "If the largest city has 10 million people, the rank–size rule predicts the 4th city has", ["2.5 million", "4 million", "1 million", "6 million"], "A", "P₁/4.", "Rank–size"],
        ["MEDIUM", "Hoyt's sector model emphasises growth along", ["transport routes", "rivers only", "concentric rings", "multiple nuclei"], "A", "Wedges.", "Models"],
        ["HARD", "Christaller's K = 7 principle is the", ["administrative principle", "marketing principle", "transport principle", "agglomeration principle"], "A", "Each centre controls six.", "Central place"],
        ["HARD", "The minimum demand needed to support a service is its", ["threshold", "range", "sphere", "hinterland"], "A", "Christaller.", "Central place"],
      ],
    },
    "Regional delineation and settlement hierarchy": {
      lesson: [
        { id: "reg", type: "table", caption: "Regions", headers: ["Type", "Basis"], rows: [["Formal (homogeneous)", "Uniform characteristics (climate, crops, language)"], ["Functional (nodal)", "Interaction with a centre (commuting, trade flows)"], ["Planning region", "Administrative and policy convenience with both"]] },
        { id: "f", type: "formula", label: "Reilly's breaking point", expression: "distance of breaking point from town B = D/(1 + √(P_A/P_B))" },
        { id: "ex", type: "example", title: "Trade area boundary", question: "Town A has 400,000 people, town B 100,000, 30 km apart.", steps: ["√(400/100) = 2", "From B: 30/(1 + 2) = 10 km"], answer: "10 km from B (20 km from A)" },
        { id: "hier", type: "callout", variant: "note", body: "Settlement hierarchies rank places by population and functions (centrality index). Growth pole theory (Perroux 1955; Boudeville) and core–periphery (Friedmann) explain regional development." },
      ],
      mcqs: [
        ["EASY", "A region defined by commuting to a central city is", ["functional (nodal)", "formal", "homogeneous", "climatic"], "A", "Interaction.", "Regions"],
        ["EASY", "A region with uniform soil and crops is", ["formal (homogeneous)", "nodal", "functional", "metropolitan"], "A", "Uniformity.", "Regions"],
        ["MEDIUM", "Towns of 400,000 and 100,000, 30 km apart: the breaking point is from the smaller town", ["10 km", "15 km", "20 km", "7.5 km"], "A", "Reilly.", "Delineation"],
        ["MEDIUM", "Growth pole theory was proposed by", ["François Perroux", "John Friedmann", "Walter Christaller", "Alfred Weber"], "A", "1955.", "Theories"],
        ["HARD", "Reilly's law is a form of the", ["gravity model", "concentric zone model", "rank–size rule", "bid-rent model"], "A", "Population/distance².", "Delineation"],
        ["HARD", "Friedmann's model of regional development is the", ["core–periphery model", "sector model", "central place model", "location quotient"], "A", "1966.", "Theories"],
      ],
    },
    "Industrial location theories": {
      lesson: [
        { id: "web", type: "text", heading: "Weber (1909): least-cost location", body: "Industry locates to minimise transport, labour and agglomeration costs. The material index MI = weight of localised materials/weight of product: MI > 1 favours a material-oriented location (weight-losing industries), MI < 1 a market-oriented one. The locational triangle and isodapanes (lines of equal extra transport cost) identify the optimum." },
        { id: "ex", type: "example", title: "Material index", question: "5 t of localised raw material yields 2 t of product.", steps: ["MI = 5/2 = 2.5 > 1"], answer: "Locate near the raw material" },
        { id: "oth", type: "table", caption: "Other theories", headers: ["Theorist", "Idea"], rows: [["Lösch (1940)", "Profit maximisation, demand and market areas"], ["Hotelling (1929)", "Competitors cluster (spatial competition)"], ["David M. Smith", "Spatial margins of profitability"], ["Agglomeration economies", "Benefits of clustering (Marshall)"]] },
      ],
      mcqs: [
        ["EASY", "Weber's theory seeks the location with the", ["least total cost", "highest demand", "most labour", "best climate"], "A", "Least-cost.", "Weber"],
        ["EASY", "Lines of equal additional transport cost are", ["isodapanes", "isohyets", "isochrones", "isobars"], "A", "Weber.", "Weber"],
        ["MEDIUM", "A material index of 2.5 suggests the industry should locate near the", ["raw material source", "market", "port only", "labour pool only"], "A", "Weight-losing.", "Weber"],
        ["MEDIUM", "Profit maximisation including demand was emphasised by", ["August Lösch", "Alfred Weber", "Hotelling", "Christaller"], "A", "Market areas.", "Lösch"],
        ["HARD", "Two competing vendors on a beach clustering at the centre illustrates", ["Hotelling's model", "Weber's triangle", "Christaller's K = 3", "Burgess's zones"], "A", "Spatial competition.", "Hotelling"],
        ["HARD", "An industry with MI < 1 (e.g. using ubiquitous water) tends to locate near the", ["market", "raw material", "border", "mine"], "A", "Weight-gaining.", "Weber"],
      ],
    },
    "Contemporary ideas: eco-city, smart city and global cities": {
      lesson: [
        { id: "tab", type: "table", caption: "Ideas", headers: ["Idea", "Meaning"], rows: [["Eco-city", "Minimises ecological impact; closed loops (Register 1987)"], ["Smart city", "ICT and data to improve services; India's Smart Cities Mission (2015) selected 100 cities"], ["Compact city and 15-minute city", "Daily needs within short walks or rides (Carlos Moreno)"], ["Global city (Sassen 1991)", "Command centres of the world economy: New York, London, Tokyo"], ["World city hypothesis (Friedmann 1986)", "Hierarchy of cities in global capitalism"], ["Megalopolis (Gottmann 1961)", "Chain of metropolitan areas (Boston–Washington)"], ["Network cities", "Polycentric regions linked by flows"], ["Global North and South", "Formality vs informality, rapid urbanisation, different planning capacities"]] },
      ],
      mcqs: [
        ["EASY", "India's Smart Cities Mission was launched in", ["2015", "2005", "2010", "2020"], "A", "100 cities.", "Smart city"],
        ["EASY", "The 'global city' concept was developed by", ["Saskia Sassen", "Jane Jacobs", "Kevin Lynch", "Patrick Geddes"], "A", "1991.", "Global cities"],
        ["MEDIUM", "The 15-minute city concept is associated with", ["Carlos Moreno", "Richard Register", "Jean Gottmann", "John Friedmann"], "A", "Paris.", "Compact city"],
        ["MEDIUM", "'Megalopolis' was used by Gottmann to describe", ["the Boston–Washington urban corridor", "Tokyo alone", "London's suburbs", "Mumbai"], "A", "1961.", "Megalopolis"],
        ["HARD", "Sassen's three original global cities were", ["New York, London and Tokyo", "Paris, Berlin and Rome", "Mumbai, Delhi and Kolkata", "Hong Kong, Singapore and Dubai"], "A", "The Global City.", "Global cities"],
        ["HARD", "Large informal settlements and rapid urbanisation are characteristic challenges emphasised in", ["Global South urbanism", "Global North suburbs", "medieval towns", "garden cities"], "A", "Perspectives.", "North–South"],
      ],
    },
    "Land use and land cover classification": {
      lesson: [
        { id: "def", type: "text", heading: "Concepts", body: "Land cover is the physical surface (vegetation, water, built-up, barren); land use is human activity on land (residential, industrial, agriculture). Anderson et al. (USGS, 1976) proposed a hierarchical scheme (Level I–IV) for remote sensing; India's NRSC uses a similar multi-level LULC system. Urban land-use plans follow URDPFI categories." },
        { id: "cat", type: "table", caption: "Typical urban land-use categories", headers: ["Category", "Map colour (common convention)"], rows: [["Residential", "Yellow"], ["Commercial", "Blue (varies)"], ["Industrial", "Violet / purple"], ["Public and semi-public", "Red"], ["Recreational (parks)", "Green"], ["Transport and communication", "Grey / black"], ["Water bodies", "Light blue"]] },
      ],
      mcqs: [
        ["EASY", "Forest, water and built-up surfaces describe", ["land cover", "land use", "zoning", "tenure"], "A", "Physical surface.", "Concepts"],
        ["EASY", "Residential use is conventionally shown in", ["yellow", "green", "red", "violet"], "A", "Convention.", "Mapping"],
        ["MEDIUM", "The hierarchical LULC scheme for remote sensing (1976) is by", ["Anderson et al. (USGS)", "Burgess", "URDPFI", "Christaller"], "A", "Levels I–IV.", "Classification"],
        ["MEDIUM", "Parks and open spaces are usually shown in", ["green", "yellow", "blue", "grey"], "A", "Convention.", "Mapping"],
        ["HARD", "Agricultural use and cropland cover differ because use refers to", ["human activity, cover to the physical surface", "colours only", "legal titles", "soil texture"], "A", "Distinction.", "Concepts"],
        ["HARD", "In India, national LULC mapping from satellite data is carried out by", ["NRSC (ISRO)", "BIS", "CoA", "NDMA"], "A", "Hyderabad.", "Classification"],
      ],
    },
    "Surveys and sampling techniques in planning": {
      lesson: [
        { id: "sv", type: "text", heading: "Surveys", body: "Primary surveys (household, land-use, building condition, traffic, origin–destination, socio-economic) use questionnaires, interviews, observation and mapping; secondary data come from Census, NSSO, records and remote sensing. Questionnaires should be clear, unbiased and piloted." },
        { id: "smp", type: "table", caption: "Sampling methods", headers: ["Method", "Description"], rows: [["Simple random", "Equal chance for every unit"], ["Systematic", "Every k-th unit from a random start"], ["Stratified", "Random samples within homogeneous strata"], ["Cluster", "Randomly selected groups surveyed fully"], ["Multistage", "Successive sampling of units within units"], ["Purposive, quota, snowball", "Non-probability methods"]] },
        { id: "f", type: "formula", label: "Sample size for a proportion", expression: "n = z²p(1 − p)/e²;  95% confidence, p = 0.5, e = 0.05 → n ≈ 384" },
      ],
      mcqs: [
        ["EASY", "Selecting every 10th house from a list is", ["systematic sampling", "stratified sampling", "cluster sampling", "snowball sampling"], "A", "Fixed interval.", "Sampling"],
        ["EASY", "Census data are an example of", ["secondary data", "primary data", "experimental data", "qualitative data only"], "A", "Collected by others.", "Surveys"],
        ["MEDIUM", "Dividing a city by income group and sampling within each is", ["stratified sampling", "cluster sampling", "quota sampling", "systematic sampling"], "A", "Strata.", "Sampling"],
        ["MEDIUM", "At 95% confidence, p = 0.5 and 5% margin, the sample size is about", ["384", "100", "1000", "50"], "A", "1.96² × 0.25/0.0025.", "Sample size"],
        ["HARD", "Snowball sampling is useful for", ["hard-to-reach populations", "complete enumeration", "random land-use mapping", "traffic counts"], "A", "Referrals.", "Sampling"],
        ["HARD", "Halving the margin of error requires the sample size to be", ["about four times larger", "doubled", "halved", "unchanged"], "A", "n ∝ 1/e².", "Sample size"],
      ],
    },
    Demography: {
      lesson: [
        { id: "tab", type: "table", caption: "Measures", headers: ["Measure", "Definition"], rows: [["Crude birth / death rate", "Per 1000 population per year"], ["Natural increase", "Births − deaths"], ["Total fertility rate", "Children per woman; replacement ≈ 2.1"], ["Sex ratio (India)", "Females per 1000 males (943 in Census 2011)"], ["Dependency ratio", "(Population 0–14 + 65+)/(15–64) × 100"], ["Urbanisation level", "Urban share of population (India 31.1% in 2011)"]] },
        { id: "dtm", type: "text", heading: "Demographic transition and census towns", body: "The demographic transition model moves from high birth and death rates, through falling death rates (rapid growth), to low birth and death rates. A Census town in India has at least 5000 people, density of at least 400/km² and at least 75% of male main workers in non-agricultural work." },
        { id: "ex", type: "example", title: "Dependency ratio", question: "300 children, 50 elderly, 650 working-age.", steps: ["(300 + 50)/650 × 100"], answer: "≈ 54" },
      ],
      mcqs: [
        ["EASY", "Replacement-level total fertility is about", ["2.1", "1.0", "3.5", "5"], "A", "Mortality allowance.", "Fertility"],
        ["EASY", "India's sex ratio is expressed as", ["females per 1000 males", "males per 1000 females", "percentage female", "births per 1000"], "A", "Convention.", "Measures"],
        ["MEDIUM", "300 children, 50 elderly and 650 adults give a dependency ratio of about", ["54", "35", "65", "46"], "A", "350/650.", "Computation"],
        ["MEDIUM", "India's urbanisation level in Census 2011 was about", ["31%", "50%", "18%", "45%"], "A", "31.1%.", "India"],
        ["HARD", "A Census town needs at least what share of male main workers in non-agricultural work?", ["75%", "50%", "90%", "25%"], "A", "Criteria.", "India"],
        ["HARD", "The stage of demographic transition with falling death rates but high birth rates shows", ["rapid population growth", "decline", "stability", "zero growth"], "A", "Stage 2.", "Transition"],
      ],
    },
    "Estimation, forecasting and socio-economic analysis": {
      lesson: [
        { id: "tab", type: "table", caption: "Techniques", headers: ["Technique", "Use"], rows: [["Economic base analysis", "Basic (exporting) vs non-basic employment; multiplier = total/basic"], ["Location quotient", "LQ = (local share of sector)/(national share); > 1 indicates specialisation"], ["Shift–share analysis", "National, industry-mix and regional shift components of growth"], ["Input–output (Leontief)", "Inter-industry linkages and multipliers"], ["Trend extrapolation and regression", "Forecast from past relationships"], ["Delphi method", "Iterative expert consensus"]] },
        { id: "ex", type: "example", title: "LQ and multiplier", question: "An industry is 20% of local but 10% of national employment; total employment 10,000 with 4000 basic jobs.", steps: ["LQ = 0.20/0.10 = 2", "Base multiplier = 10,000/4000 = 2.5"], answer: "LQ 2, multiplier 2.5" },
      ],
      mcqs: [
        ["EASY", "A location quotient greater than 1 indicates", ["local specialisation in that sector", "underrepresentation", "no employment", "national average"], "A", "Definition.", "LQ"],
        ["EASY", "Iterative expert surveys to reach consensus form the", ["Delphi method", "shift-share method", "LQ method", "gravity model"], "A", "Forecasting.", "Techniques"],
        ["MEDIUM", "20% local vs 10% national share gives an LQ of", ["2", "0.5", "10", "1"], "A", "0.2/0.1.", "LQ"],
        ["MEDIUM", "With 10,000 total and 4000 basic jobs, the economic base multiplier is", ["2.5", "0.4", "6000", "1.5"], "A", "Total/basic.", "Economic base"],
        ["HARD", "Input–output analysis was developed by", ["Wassily Leontief", "John Maynard Keynes", "Alfred Weber", "Walter Isard"], "A", "Nobel 1973.", "Techniques"],
        ["HARD", "In shift–share analysis, growth due to a region's own competitiveness is the", ["regional (differential) shift", "national share", "industry mix", "basic sector"], "A", "Components.", "Shift-share"],
      ],
    },
    "Goal formulation and scenario analysis": {
      lesson: [
        { id: "hier", type: "text", heading: "From vision to targets", body: "Plans move from a vision to goals (broad aims), objectives (measurable steps, ideally SMART: specific, measurable, achievable, relevant, time-bound), targets and policies or projects. SWOT analysis frames strengths, weaknesses, opportunities and threats." },
        { id: "eval", type: "table", caption: "Scenario and evaluation tools", headers: ["Tool", "Use"], rows: [["Scenario planning", "Explore plausible alternative futures and robust strategies"], ["Visioning workshops", "Shared community aspirations"], ["Goals-achievement matrix (Morris Hill)", "Score alternatives against weighted goals"], ["Planning balance sheet (Lichfield)", "Costs and benefits to different groups"], ["Cost–benefit analysis", "Monetised comparison"]] },
      ],
      mcqs: [
        ["EASY", "SMART objectives are specific, measurable, achievable, relevant and", ["time-bound", "transparent", "theoretical", "tall"], "A", "Acronym.", "Objectives"],
        ["EASY", "SWOT stands for strengths, weaknesses, opportunities and", ["threats", "targets", "trends", "tools"], "A", "Acronym.", "Analysis"],
        ["MEDIUM", "Exploring several plausible futures to design robust strategies is", ["scenario planning", "zoning", "land pooling", "cadastral survey"], "A", "Alternative futures.", "Scenarios"],
        ["MEDIUM", "The goals-achievement matrix was proposed by", ["Morris Hill", "Nathaniel Lichfield", "Paul Davidoff", "Patrick Geddes"], "A", "1968.", "Evaluation"],
        ["HARD", "The planning balance sheet evaluates", ["costs and benefits for different affected groups", "only financial profit", "only traffic", "building heights"], "A", "Lichfield.", "Evaluation"],
        ["HARD", "In the planning hierarchy, objectives differ from goals in being", ["more specific and measurable", "broader", "unmeasurable", "the same"], "A", "Operational.", "Objectives"],
      ],
    },
    "Planning norms, standards and indicators": {
      lesson: [
        { id: "doc", type: "text", heading: "Norms and benchmarks", body: "URDPFI Guidelines (2014; earlier UDPFI 1996) give norms for land use distribution, densities, facilities and infrastructure. MoUD Service Level Benchmarks (2008) set targets: water supply 135 lpcd, 24 × 7 supply, 100% coverage, non-revenue water ≤ 20%, 100% sewerage coverage and solid-waste collection." },
        { id: "ind", type: "table", caption: "Indicators", headers: ["Indicator", "Example"], rows: [["Physical", "Density, open space per capita, road density"], ["Service", "Water lpcd, sewer coverage, waste collection"], ["Social", "Literacy, health facility access"], ["Composite", "Ease of Living Index, Municipal Performance Index"], ["Global", "SDG 11 indicators"]] },
      ],
      mcqs: [
        ["EASY", "The Service Level Benchmark for urban water supply is", ["135 lpcd", "70 lpcd", "40 lpcd", "250 lpcd"], "A", "MoUD 2008.", "Benchmarks"],
        ["EASY", "URDPFI stands for Urban and Regional Development Plans Formulation and", ["Implementation", "Integration", "Investment", "Inspection"], "A", "Guidelines.", "Norms"],
        ["MEDIUM", "The SLB target for non-revenue water is", ["≤ 20%", "≤ 50%", "≤ 5%", "0%"], "A", "Benchmarks.", "Benchmarks"],
        ["MEDIUM", "UDPFI guidelines preceded URDPFI and were issued in", ["1996", "2014", "1985", "2005"], "A", "Earlier version.", "Norms"],
        ["HARD", "Ease of Living Index is an example of a", ["composite indicator", "single physical indicator", "zoning rule", "building code"], "A", "Multi-pillar.", "Indicators"],
        ["HARD", "SDG 11 concerns", ["sustainable cities and communities", "clean water", "climate action", "quality education"], "A", "Goal 11.", "Indicators"],
      ],
    },
    "Public perception and user behaviour": {
      lesson: [
        { id: "per", type: "text", heading: "Perception studies", body: "Environmental perception shapes how people use and value places. Methods: cognitive (mental) mapping (Lynch), behaviour mapping and observation, surveys and interviews, semantic differential scales (Osgood), photo elicitation, post-occupancy evaluation and participatory workshops. Wayfinding studies examine legibility, signage and landmarks." },
        { id: "use", type: "callout", variant: "tip", body: "User studies feed design and policy: for example, observing where people sit, cross and linger (Whyte, Gehl) informs public-space and street design." },
      ],
      mcqs: [
        ["EASY", "Asking residents to sketch their city from memory produces a", ["cognitive (mental) map", "cadastral map", "land-use map", "contour map"], "A", "Lynch.", "Methods"],
        ["EASY", "Recording where and how people use a space over time is", ["behaviour mapping", "zoning", "LULC classification", "valuation"], "A", "Observation.", "Methods"],
        ["MEDIUM", "Rating a place on bipolar adjective scales (e.g. pleasant–unpleasant) uses the", ["semantic differential", "Likert-free test", "rank–size rule", "Delphi"], "A", "Osgood.", "Methods"],
        ["MEDIUM", "The ease with which people find their way is", ["wayfinding / legibility", "density", "FAR", "connectivity only"], "A", "Concept.", "Perception"],
        ["HARD", "Evaluating a completed building through user feedback is", ["post-occupancy evaluation", "pre-design programming", "tendering", "feasibility"], "A", "POE.", "Methods"],
        ["HARD", "Public-life surveys counting people and activities were pioneered by", ["Jan Gehl", "Christaller", "Weber", "Burgess"], "A", "Copenhagen.", "Methods"],
      ],
    },
  },
};
