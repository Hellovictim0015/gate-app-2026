// AR · History and Theory of Architecture and Climatology and Environmentally Responsive Design topics: lessons and
// practice MCQs (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const AR_HISTORY: Record<string, Record<string, TopicContent>> = {
  "History and Theory of Architecture": {
    "Egyptian, Greco-Roman and Byzantine architecture": {
      lesson: [
        { id: "eg", type: "text", heading: "Egypt", body: "Post-and-lintel stone construction. Mastabas led to Djoser's Step Pyramid at Saqqara (Imhotep) and the true pyramids of Giza (Khufu). Temples (Karnak, Luxor) have pylons, courts and hypostyle halls on a processional axis." },
        { id: "gr", type: "table", caption: "Greece and Rome", headers: ["Feature", "Detail"], rows: [["Greek orders", "Doric (no base; Parthenon by Ictinus and Callicrates), Ionic (volutes; Erechtheion), Corinthian (acanthus)"], ["Optical refinements", "Entasis, curved stylobate, inclined columns"], ["Roman additions", "Tuscan and Composite orders; arch, vault and dome in concrete"], ["Pantheon", "Hemispherical dome ≈ 43 m span with oculus"], ["Colosseum", "Superimposed orders on arcades"], ["Vitruvius", "Firmitas, utilitas, venustas (De Architectura)"]] },
        { id: "by", type: "text", heading: "Byzantine", body: "Domes over square bays carried on pendentives; rich mosaics. Hagia Sophia, Constantinople (537, Anthemius of Tralles and Isidore of Miletus), and St Mark's, Venice." },
      ],
      mcqs: [
        ["EASY", "The Greek order with no base is the", ["Doric", "Ionic", "Corinthian", "Composite"], "A", "Sturdy order.", "Orders"],
        ["EASY", "Vitruvius' triad is", ["firmness, commodity and delight", "form, function and fit", "plan, section and elevation", "unity, rhythm and balance"], "A", "Firmitas, utilitas, venustas.", "Theory"],
        ["MEDIUM", "Hagia Sophia's dome rests on", ["pendentives", "squinches only", "flying buttresses", "a drum of columns"], "A", "Byzantine innovation.", "Byzantine"],
        ["MEDIUM", "The architect of the Step Pyramid of Djoser was", ["Imhotep", "Ictinus", "Vitruvius", "Anthemius"], "A", "Saqqara.", "Egypt"],
        ["HARD", "The slight swelling of a column shaft is called", ["entasis", "fluting", "abacus", "echinus"], "A", "Optical correction.", "Greek"],
        ["HARD", "The two orders added by the Romans are", ["Tuscan and Composite", "Doric and Ionic", "Ionic and Corinthian", "Doric and Corinthian"], "A", "Five orders.", "Orders"],
      ],
    },
    "Gothic, Renaissance and Baroque architecture": {
      lesson: [
        { id: "go", type: "text", heading: "Gothic (12th–15th century)", body: "Pointed arches, ribbed vaults and flying buttresses concentrated loads, allowing tall naves and large stained-glass windows and rose windows. Abbot Suger's Saint-Denis (c. 1140) began the style; Chartres, Reims, Amiens and Notre-Dame de Paris followed. Romanesque before it used round arches and thick walls." },
        { id: "ren", type: "table", caption: "Renaissance and Baroque", headers: ["Architect", "Work"], rows: [["Brunelleschi", "Dome of Florence Cathedral (double shell, herringbone brick); linear perspective"], ["Alberti", "De re aedificatoria; Sant'Andrea, Mantua"], ["Bramante", "Tempietto, Rome"], ["Michelangelo", "St Peter's dome, Laurentian Library, Campidoglio"], ["Palladio", "Villa Rotonda; Four Books; Palladian window"], ["Bernini (Baroque)", "St Peter's Square colonnade, Baldacchino"], ["Borromini (Baroque)", "San Carlo alle Quattro Fontane"]] },
        { id: "roc", type: "callout", variant: "note", body: "Baroque architecture uses curves, movement, light and drama; Rococo (18th century) is lighter, highly ornamented and often interior-focused." },
      ],
      mcqs: [
        ["EASY", "The flying buttress is characteristic of", ["Gothic architecture", "Greek architecture", "Egyptian architecture", "Modernism"], "A", "Lateral thrust.", "Gothic"],
        ["EASY", "The dome of Florence Cathedral was built by", ["Brunelleschi", "Michelangelo", "Bramante", "Bernini"], "A", "1420–36.", "Renaissance"],
        ["MEDIUM", "Villa Rotonda was designed by", ["Andrea Palladio", "Leon Battista Alberti", "Borromini", "Bramante"], "A", "Vicenza.", "Renaissance"],
        ["MEDIUM", "The colonnade of St Peter's Square is by", ["Bernini", "Michelangelo", "Borromini", "Raphael"], "A", "Baroque.", "Baroque"],
        ["HARD", "The first Gothic building is generally considered to be", ["the Abbey of Saint-Denis", "Chartres Cathedral", "Westminster Abbey", "Notre-Dame de Paris"], "A", "Abbot Suger.", "Gothic"],
        ["HARD", "De re aedificatoria was written by", ["Leon Battista Alberti", "Vitruvius", "Palladio", "Serlio"], "A", "1452.", "Renaissance"],
      ],
    },
    "Art Nouveau, Art Deco and eclecticism": {
      lesson: [
        { id: "an", type: "text", heading: "Art Nouveau (c. 1890–1910)", body: "Organic, flowing lines and new materials (iron, glass). Victor Horta (Hôtel Tassel, Brussels), Hector Guimard (Paris Métro entrances), Antoni Gaudí (Casa Batlló, Casa Milà, Sagrada Família — Catalan Modernisme) and Charles Rennie Mackintosh (Glasgow School of Art)." },
        { id: "ad", type: "table", caption: "Art Deco and eclecticism", headers: ["Style", "Features and examples"], rows: [["Art Deco (1920s–30s)", "Geometric, stepped forms, zigzags, sunbursts; Chrysler Building (William Van Alen); Mumbai's Marine Drive and Oval ensemble (UNESCO 2018)"], ["Eclecticism", "Combining historical styles freely"], ["Indo-Saracenic (India)", "Mughal and Hindu motifs with Gothic/neo-classical plans: Madras High Court, Gateway of India (George Wittet), Mysore Palace"], ["Victorian Gothic (India)", "Chhatrapati Shivaji Terminus (F. W. Stevens)"]] },
      ],
      mcqs: [
        ["EASY", "Casa Batlló is by", ["Antoni Gaudí", "Victor Horta", "Hector Guimard", "Mackintosh"], "A", "Barcelona.", "Art Nouveau"],
        ["EASY", "The Chrysler Building is an example of", ["Art Deco", "Gothic Revival", "Brutalism", "Deconstructivism"], "A", "1930.", "Art Deco"],
        ["MEDIUM", "Paris Métro entrances in Art Nouveau style were designed by", ["Hector Guimard", "Gustave Eiffel", "Victor Horta", "Le Corbusier"], "A", "Organic iron.", "Art Nouveau"],
        ["MEDIUM", "The Gateway of India was designed by", ["George Wittet", "F. W. Stevens", "Edwin Lutyens", "Robert Chisholm"], "A", "Indo-Saracenic.", "India"],
        ["HARD", "Mumbai's Victorian Gothic and Art Deco Ensembles were inscribed by UNESCO in", ["2018", "2004", "1987", "2014"], "A", "World Heritage.", "Art Deco"],
        ["HARD", "Chhatrapati Shivaji Terminus was designed by", ["Frederick William Stevens", "George Wittet", "Henry Irwin", "William Emerson"], "A", "1887.", "India"],
      ],
    },
    "Modernism, the International Style and modern art": {
      lesson: [
        { id: "mod", type: "table", caption: "Key figures and ideas", headers: ["Figure / movement", "Contribution"], rows: [["Louis Sullivan", "'Form follows function'; early skyscrapers"], ["Bauhaus (1919, Gropius)", "Art, craft and industry united; Dessau building (1925–26)"], ["Le Corbusier", "Five Points (pilotis, free plan, free façade, ribbon windows, roof garden); Villa Savoye (1929)"], ["Mies van der Rohe", "'Less is more'; Barcelona Pavilion, Farnsworth House, Seagram Building"], ["Frank Lloyd Wright", "Organic architecture; Prairie houses; Fallingwater"], ["De Stijl", "Rietveld Schröder House: planes and primary colours"], ["CIAM (1928)", "Athens Charter (1933): the functional city"], ["International Style (MoMA 1932)", "Hitchcock and Johnson: volume, regularity, no applied ornament"]] },
        { id: "art", type: "text", heading: "Influence of modern art", body: "Cubism's multiple viewpoints, De Stijl's abstraction, Constructivism's dynamic structure and Purism shaped modern spatial composition; Bauhaus teachers included Kandinsky, Klee and Moholy-Nagy." },
      ],
      mcqs: [
        ["EASY", "'Less is more' is attributed to", ["Mies van der Rohe", "Le Corbusier", "Robert Venturi", "Louis Kahn"], "A", "Minimalism.", "Figures"],
        ["EASY", "The Bauhaus was founded by", ["Walter Gropius", "Mies van der Rohe", "Le Corbusier", "Alvar Aalto"], "A", "Weimar 1919.", "Bauhaus"],
        ["MEDIUM", "Which is not one of Le Corbusier's Five Points?", ["ornamented cornice", "pilotis", "free plan", "roof garden"], "A", "Five Points.", "Le Corbusier"],
        ["MEDIUM", "Fallingwater was designed by", ["Frank Lloyd Wright", "Richard Neutra", "Mies van der Rohe", "Philip Johnson"], "A", "1935.", "Wright"],
        ["HARD", "The Rietveld Schröder House belongs to", ["De Stijl", "Art Nouveau", "Futurism", "Brutalism"], "A", "Utrecht, 1924.", "Modern art"],
        ["HARD", "The 1932 MoMA exhibition that named the International Style was curated by", ["Hitchcock and Johnson", "Gropius and Breuer", "Venturi and Scott Brown", "Jencks and Eisenman"], "A", "Book of the same name.", "International Style"],
      ],
    },
    "Postmodernism, deconstructivism and contemporary trends": {
      lesson: [
        { id: "pm", type: "text", heading: "Postmodernism", body: "A reaction against modernist uniformity, embracing symbolism, history and wit. Robert Venturi's Complexity and Contradiction (1966) countered 'less is a bore'; Learning from Las Vegas (1972); Vanna Venturi House. Michael Graves' Portland Building and Philip Johnson's AT&T Building. Charles Jencks dated modernism's 'death' to the 1972 demolition of Pruitt–Igoe." },
        { id: "dc", type: "table", caption: "Later movements", headers: ["Movement", "Examples"], rows: [["Deconstructivism (MoMA 1988)", "Gehry (Guggenheim Bilbao), Hadid, Libeskind (Jewish Museum Berlin), Eisenman, Tschumi (Parc de la Villette), Koolhaas, Coop Himmelb(l)au"], ["High-tech", "Centre Pompidou (Piano and Rogers), Lloyd's (Rogers), HSBC Hong Kong (Foster)"], ["Critical regionalism", "Frampton: local climate, light and tectonics (Ando, Utzon, Doshi)"], ["Parametricism", "Algorithmic, fluid forms (Hadid, Schumacher)"]] },
      ],
      mcqs: [
        ["EASY", "'Less is a bore' was Robert Venturi's response to", ["Mies van der Rohe", "Gaudí", "Le Corbusier's Modulor", "Palladio"], "A", "Postmodernism.", "Postmodernism"],
        ["EASY", "Guggenheim Museum Bilbao is by", ["Frank Gehry", "Zaha Hadid", "Daniel Libeskind", "Rem Koolhaas"], "A", "1997.", "Deconstructivism"],
        ["MEDIUM", "The Centre Pompidou is an example of", ["high-tech architecture", "Art Deco", "Postmodern classicism", "Brutalism"], "A", "Exposed services.", "High-tech"],
        ["MEDIUM", "Parc de la Villette was designed by", ["Bernard Tschumi", "Peter Eisenman", "Rem Koolhaas", "Frank Gehry"], "A", "Follies on a grid.", "Deconstructivism"],
        ["HARD", "Critical regionalism was theorised by", ["Kenneth Frampton", "Charles Jencks", "Robert Venturi", "Patrik Schumacher"], "A", "1983.", "Theory"],
        ["HARD", "Jencks symbolically dated the death of modern architecture to the demolition of", ["Pruitt–Igoe", "Penn Station", "the Crystal Palace", "Ronan Point"], "A", "1972.", "Postmodernism"],
      ],
    },
    "Indian architecture: ancient, Indo-Islamic and colonial": {
      lesson: [
        { id: "bud", type: "text", heading: "Buddhist and rock-cut", body: "Stupas (Sanchi: anda, harmika, chhatra, medhi, toranas), chaityas (prayer halls, Karla) and viharas (monasteries). Rock-cut sites: Ajanta (Buddhist), Ellora (Buddhist, Hindu and Jain; monolithic Kailasa temple, Rashtrakuta)." },
        { id: "tmp", type: "table", caption: "Temple styles and Indo-Islamic", headers: ["Style", "Features and examples"], rows: [["Nagara (north)", "Curvilinear shikhara: Khajuraho, Konark, Lingaraja"], ["Dravida (south)", "Pyramidal vimana and gopurams: Brihadeeswara, Thanjavur (Rajaraja Chola)"], ["Vesara", "Hybrid; star-shaped Hoysala plans: Belur, Halebidu"], ["Sultanate", "Qutub Minar; Alai Darwaza (1311): first true arches and dome"], ["Deccan", "Gol Gumbaz, Bijapur: huge dome, whispering gallery"], ["Mughal", "Humayun's Tomb (first garden tomb, double dome), Fatehpur Sikri, Taj Mahal (Ustad Ahmad Lahauri)"]] },
      ],
      mcqs: [
        ["EASY", "The Kailasa temple at Ellora is", ["monolithic rock-cut", "built of brick", "a stupa", "Mughal"], "A", "Carved from rock.", "Rock-cut"],
        ["EASY", "The tower over a north Indian Nagara temple is the", ["shikhara", "gopuram", "torana", "harmika"], "A", "Curvilinear.", "Temples"],
        ["MEDIUM", "The Brihadeeswara temple at Thanjavur was built by", ["Rajaraja Chola", "Krishna I", "Narasimhadeva", "Akbar"], "A", "Dravida.", "Temples"],
        ["MEDIUM", "The first true arches in India appear in the", ["Alai Darwaza", "Qutub Minar", "Gol Gumbaz", "Taj Mahal"], "A", "1311.", "Indo-Islamic"],
        ["HARD", "The square railing-like structure on top of a stupa's dome is the", ["harmika", "torana", "medhi", "anda"], "A", "Stupa parts.", "Buddhist"],
        ["HARD", "Star-shaped (stellate) temple plans are typical of", ["Hoysala architecture", "Chola architecture", "Mughal architecture", "Kalinga architecture"], "A", "Vesara.", "Temples"],
      ],
    },
    "Oriental architecture: China, Japan and Southeast Asia": {
      lesson: [
        { id: "ch", type: "text", heading: "China and Japan", body: "Chinese architecture uses timber frames with interlocking bracket sets (dougong), curved tiled roofs, axial courtyards (siheyuan) and hierarchical layouts — Forbidden City, Temple of Heaven. Japanese architecture uses modular tatami planning, sliding shoji and fusuma, verandahs (engawa) and integration with gardens — Ise Shrine (rebuilt every 20 years), Hōryū-ji (oldest wooden buildings), Katsura Imperial Villa." },
        { id: "sea", type: "table", caption: "Southeast Asia", headers: ["Monument", "Notes"], rows: [["Angkor Wat (Cambodia)", "Khmer temple-mountain (Suryavarman II), Mount Meru symbolism"], ["Borobudur (Java)", "Buddhist stupa-mandala of terraces"], ["Pagodas", "Multi-storey towers from the stupa tradition"], ["Bagan (Myanmar)", "Thousands of brick temples and stupas"]] },
      ],
      mcqs: [
        ["EASY", "Interlocking timber bracket sets in Chinese architecture are called", ["dougong", "shoji", "tatami", "torii"], "A", "Bracketing.", "China"],
        ["EASY", "Angkor Wat is in", ["Cambodia", "Indonesia", "Thailand", "Myanmar"], "A", "Khmer.", "Southeast Asia"],
        ["MEDIUM", "The Ise Shrine is ritually rebuilt every", ["20 years", "5 years", "100 years", "50 years"], "A", "Shikinen Sengū.", "Japan"],
        ["MEDIUM", "Borobudur is a", ["Buddhist monument in Java", "Hindu temple in Bali", "Khmer palace", "Chinese pagoda"], "A", "Mandala plan.", "Southeast Asia"],
        ["HARD", "The Japanese verandah linking interior and garden is the", ["engawa", "fusuma", "tokonoma", "torii"], "A", "Transitional space.", "Japan"],
        ["HARD", "Katsura Imperial Villa is admired by modernists for its", ["modular planning and indoor–outdoor flow", "massive stone walls", "ornate Baroque details", "high-rise form"], "A", "Bruno Taut.", "Japan"],
      ],
    },
    "Works of renowned Indian architects": {
      lesson: [
        { id: "tab", type: "table", caption: "Architects and works", headers: ["Architect", "Works"], rows: [["B. V. Doshi (Pritzker 2018)", "Sangath, IIM Bangalore, Aranya housing, Amdavad ni Gufa"], ["Charles Correa", "Gandhi Smarak Sangrahalaya, Jawahar Kala Kendra (navagraha plan), Kanchanjunga Apartments, Belapur housing"], ["Laurie Baker", "Low-cost brick buildings in Kerala, jaalis, rat-trap bond; Centre for Development Studies"], ["Raj Rewal", "Hall of Nations (1972), Asian Games Village, Parliament Library"], ["Achyut Kanvinde", "IIT Kanpur, NDDB Anand"], ["Anant Raje", "IIM Ahmedabad extension"], ["Joseph Allen Stein", "India International Centre, India Habitat Centre"], ["Hafeez Contractor", "Large commercial and residential towers"]] },
      ],
      mcqs: [
        ["EASY", "The first Indian Pritzker Prize winner is", ["B. V. Doshi", "Charles Correa", "Raj Rewal", "Laurie Baker"], "A", "2018.", "Doshi"],
        ["EASY", "Laurie Baker is known for", ["low-cost brick architecture", "glass towers", "steel space frames", "Art Deco"], "A", "Kerala.", "Baker"],
        ["MEDIUM", "Jawahar Kala Kendra in Jaipur was designed by", ["Charles Correa", "B. V. Doshi", "Raj Rewal", "Anant Raje"], "A", "Nine-square plan.", "Correa"],
        ["MEDIUM", "The Hall of Nations at Pragati Maidan was by", ["Raj Rewal", "Achyut Kanvinde", "Charles Correa", "Joseph Stein"], "A", "1972, demolished 2017.", "Rewal"],
        ["HARD", "The India Habitat Centre was designed by", ["Joseph Allen Stein", "Hafeez Contractor", "Doshi", "Correa"], "A", "Lodhi Road.", "Stein"],
        ["HARD", "Sangath is the studio of", ["B. V. Doshi", "Charles Correa", "Laurie Baker", "Louis Kahn"], "A", "Ahmedabad.", "Doshi"],
      ],
    },
    "Works of renowned international architects": {
      lesson: [
        { id: "tab", type: "table", caption: "Architects and works", headers: ["Architect", "Works"], rows: [["Le Corbusier", "Villa Savoye, Unité d'Habitation, Ronchamp, Chandigarh Capitol, Mill Owners' Association (Ahmedabad)"], ["Louis Kahn", "IIM Ahmedabad, National Assembly (Dhaka), Salk Institute, Kimbell Art Museum"], ["Frank Lloyd Wright", "Robie House, Fallingwater, Guggenheim (New York)"], ["Alvar Aalto", "Paimio Sanatorium, Villa Mairea"], ["Jørn Utzon", "Sydney Opera House"], ["Tadao Ando", "Church of the Light"], ["Zaha Hadid", "MAXXI Rome, Heydar Aliyev Centre"], ["I. M. Pei", "Louvre Pyramid"], ["Hassan Fathy", "New Gourna (mud-brick)"], ["Frei Otto, Buckminster Fuller", "Munich Olympic tensile roofs; geodesic domes"]] },
      ],
      mcqs: [
        ["EASY", "The Sydney Opera House was designed by", ["Jørn Utzon", "Alvar Aalto", "Renzo Piano", "Norman Foster"], "A", "1973.", "Works"],
        ["EASY", "IIM Ahmedabad's main campus was designed by", ["Louis Kahn", "Le Corbusier", "B. V. Doshi alone", "Charles Correa"], "A", "With Doshi.", "Works"],
        ["MEDIUM", "The Church of the Light is by", ["Tadao Ando", "Kenzo Tange", "Toyo Ito", "Kengo Kuma"], "A", "Osaka.", "Works"],
        ["MEDIUM", "The National Assembly building in Dhaka was designed by", ["Louis Kahn", "Le Corbusier", "Muzharul Islam alone", "Geoffrey Bawa"], "A", "Sher-e-Bangla Nagar.", "Works"],
        ["HARD", "Paimio Sanatorium was designed by", ["Alvar Aalto", "Arne Jacobsen", "Eero Saarinen", "Gunnar Asplund"], "A", "Finland.", "Works"],
        ["HARD", "New Gourna village in mud brick was designed by", ["Hassan Fathy", "Laurie Baker", "Francis Kéré", "Geoffrey Bawa"], "A", "Egypt.", "Works"],
      ],
    },
    "Principles of art, design and architecture": {
      lesson: [
        { id: "ord", type: "table", caption: "Ordering principles (Ching)", headers: ["Principle", "Meaning"], rows: [["Axis", "A line organising forms and spaces"], ["Symmetry", "Balanced arrangement about an axis or centre"], ["Hierarchy", "Importance shown by size, shape or placement"], ["Rhythm and repetition", "Recurring elements"], ["Datum", "A reference line, plane or volume that unifies"], ["Transformation", "Manipulating a prototype while keeping its identity"]] },
        { id: "max", type: "text", heading: "Maxims", body: "'Form follows function' (Sullivan), 'Less is more' (Mies), 'Less is a bore' (Venturi), 'A house is a machine for living in' (Le Corbusier), 'What does a brick want?' (Kahn), 'God is in the details' (attributed to Mies). Kahn distinguished served and servant spaces." },
      ],
      mcqs: [
        ["EASY", "'Form follows function' is attributed to", ["Louis Sullivan", "Mies van der Rohe", "Le Corbusier", "Louis Kahn"], "A", "1896.", "Maxims"],
        ["EASY", "'A house is a machine for living in' was said by", ["Le Corbusier", "Frank Lloyd Wright", "Gropius", "Aalto"], "A", "Vers une architecture.", "Maxims"],
        ["MEDIUM", "A line, plane or volume that organises a pattern of elements is a", ["datum", "hierarchy", "rhythm", "transformation"], "A", "Ching.", "Ordering"],
        ["MEDIUM", "Served and servant spaces is a concept of", ["Louis Kahn", "Mies van der Rohe", "Alvar Aalto", "Philip Johnson"], "A", "Richards Medical.", "Theory"],
        ["HARD", "Expressing importance by exceptional size or placement is", ["hierarchy", "datum", "symmetry", "repetition"], "A", "Ching.", "Ordering"],
        ["HARD", "Kahn's question about materials was", ["'What does a brick want?'", "'Less is more'", "'Form follows function'", "'Less is a bore'"], "A", "Nature of materials.", "Maxims"],
      ],
    },
  },

  "Climatology and Environmentally Responsive Design": {
    "Climatic factors and climate classification": {
      lesson: [
        { id: "fac", type: "text", heading: "Climatic elements", body: "Solar radiation, air temperature, humidity, wind, precipitation and sky condition define climate. Koenigsberger's Manual of Tropical Housing classifies tropical climates as warm-humid, hot-dry, composite (monsoon) and tropical upland." },
        { id: "ind", type: "table", caption: "Climate zones of India (NBC / ECBC)", headers: ["Zone", "Criteria (mean monthly)"], rows: [["Hot-dry", "Max temperature > 30 °C, relative humidity < 55%"], ["Warm-humid", "> 30 °C with RH > 55%, or > 25 °C with RH > 75%"], ["Temperate", "25–30 °C, RH < 75%"], ["Cold", "< 25 °C"], ["Composite", "No single criterion holds for 6 months or more"]] },
      ],
      mcqs: [
        ["EASY", "The number of climate zones in India per NBC is", ["5", "3", "4", "6"], "A", "Hot-dry, warm-humid, composite, temperate, cold.", "Zones"],
        ["EASY", "Delhi falls in the", ["composite zone", "warm-humid zone", "temperate zone", "cold zone"], "A", "Seasonal variation.", "Zones"],
        ["MEDIUM", "Chennai and Kolkata lie in the", ["warm-humid zone", "hot-dry zone", "cold zone", "temperate zone"], "A", "High humidity.", "Zones"],
        ["MEDIUM", "Bengaluru is commonly classified as", ["temperate", "hot-dry", "cold", "warm-humid"], "A", "Moderate temperatures.", "Zones"],
        ["HARD", "A zone where no single climate type prevails for six months is", ["composite", "temperate", "hot-dry", "cold"], "A", "Definition.", "Zones"],
        ["HARD", "Manual of Tropical Housing and Building was co-authored by", ["Otto Koenigsberger", "Victor Olgyay", "Baruch Givoni", "P. O. Fanger"], "A", "1973.", "Classification"],
      ],
    },
    "Solar geometry and solar architecture": {
      lesson: [
        { id: "f", type: "formula", label: "Noon solar altitude", expression: "altitude = 90° − latitude + declination;  declination ranges ±23.45° (solstices), 0° at equinoxes" },
        { id: "ex", type: "example", title: "Delhi (28.6° N)", question: "Find noon altitude at the summer and winter solstices.", steps: ["Summer: 90 − 28.6 + 23.45 = 84.85°", "Winter: 90 − 28.6 − 23.45 = 37.95°"], answer: "≈ 85° and ≈ 38°" },
        { id: "sd", type: "text", heading: "Shading design", body: "Sun-path diagrams show altitude and azimuth through the year; the shadow-angle protractor gives the vertical shadow angle (VSA) for horizontal overhangs and the horizontal shadow angle (HSA) for vertical fins. Overhang depth D = H/tan(VSA) to fully shade a window of height H. In India, south façades are easily shaded by overhangs; east and west need vertical or egg-crate devices." },
      ],
      mcqs: [
        ["EASY", "Solar declination at the equinoxes is", ["0°", "23.45°", "−23.45°", "90°"], "A", "Sun over the equator.", "Geometry"],
        ["EASY", "Horizontal overhangs are most effective on façades facing", ["south (in India)", "east", "west", "they are equally effective"], "A", "High sun.", "Shading"],
        ["MEDIUM", "Noon altitude in Delhi (28.6° N) at the summer solstice is about", ["85°", "62°", "38°", "23°"], "A", "90 − 28.6 + 23.45.", "Geometry"],
        ["MEDIUM", "Vertical fins are designed using the", ["horizontal shadow angle", "vertical shadow angle", "altitude only", "declination only"], "A", "Shadow-angle protractor.", "Shading"],
        ["HARD", "To shade a 1.5 m high window with VSA 60°, the overhang depth is about", ["0.87 m", "1.5 m", "2.6 m", "0.5 m"], "A", "1.5/tan 60°.", "Shading"],
        ["HARD", "Low east and west sun is best controlled by", ["vertical fins or egg-crate devices", "horizontal overhangs only", "skylights", "dark roofs"], "A", "Low altitude.", "Shading"],
      ],
    },
    "Micro and macro climate in design": {
      lesson: [
        { id: "def", type: "text", heading: "Scales", body: "Macroclimate is regional (latitude, altitude, distance from the sea, prevailing winds). Microclimate is the local modification by topography, water bodies, vegetation, ground surfaces and buildings. Designers can exploit or modify microclimate through siting, landscaping and urban form." },
        { id: "tab", type: "table", caption: "Microclimatic effects", headers: ["Factor", "Effect"], rows: [["Slopes", "Equator-facing slopes receive more sun; cold air drains into valleys (frost pockets)"], ["Water bodies", "Moderate temperature; land and sea breezes"], ["Vegetation", "Shade, evapotranspirative cooling, wind reduction"], ["Paved surfaces", "Store heat, raise night temperatures (heat island)"], ["Street canyons", "Channel wind, trap radiation; aspect ratio matters"]] },
      ],
      mcqs: [
        ["EASY", "Microclimate is influenced by", ["topography, vegetation and water bodies", "only latitude", "only the season", "building codes"], "A", "Local factors.", "Microclimate"],
        ["EASY", "Large water bodies tend to", ["moderate temperature extremes", "increase extremes", "have no effect", "cause frost"], "A", "Thermal capacity.", "Microclimate"],
        ["MEDIUM", "Cold air collecting in valley bottoms forms", ["frost pockets", "heat islands", "sea breezes", "thermal plumes"], "A", "Katabatic flow.", "Topography"],
        ["MEDIUM", "In the northern hemisphere, slopes receiving most winter sun face", ["south", "north", "east", "west"], "A", "Equator-facing.", "Topography"],
        ["HARD", "Daytime sea breezes occur because land", ["heats faster than water", "heats slower than water", "has more humidity", "reflects more"], "A", "Pressure gradient.", "Water bodies"],
        ["HARD", "Deep, narrow street canyons in hot-dry cities help by", ["self-shading streets", "increasing solar gain", "removing all wind", "raising night temperatures always"], "A", "Traditional fabric.", "Urban form"],
      ],
    },
    "Thermal comfort": {
      lesson: [
        { id: "fac", type: "text", heading: "Factors", body: "Environmental: air temperature, mean radiant temperature, relative humidity and air velocity. Personal: metabolic rate (1 met = 58.2 W/m²) and clothing insulation (1 clo = 0.155 m²K/W). Fanger's PMV (−3 cold to +3 hot) predicts mean vote; PPD gives the predicted percentage dissatisfied (minimum 5% at PMV = 0). Adaptive models (ASHRAE 55, IMAC for India) relate comfort in naturally ventilated buildings to outdoor temperature." },
        { id: "tools", type: "table", caption: "Indices and tools", headers: ["Tool", "Use"], rows: [["Psychrometric chart", "Plots air states, comfort zone and strategies (Givoni)"], ["Olgyay bioclimatic chart", "Comfort zone with corrections for wind and radiation"], ["Effective temperature", "Equivalent still, saturated air temperature"], ["Tropical Summer Index", "Indian index (Sharma and Ali)"], ["Mahoney tables", "Climate data to design recommendations"]] },
      ],
      mcqs: [
        ["EASY", "The unit of clothing insulation is the", ["clo", "met", "lux", "dB"], "A", "1 clo = 0.155 m²K/W.", "Personal factors"],
        ["EASY", "Which is not an environmental comfort factor?", ["clothing", "air temperature", "humidity", "air velocity"], "A", "Personal factor.", "Factors"],
        ["MEDIUM", "PMV = 0 corresponds to a PPD of about", ["5%", "0%", "50%", "25%"], "A", "Fanger.", "PMV"],
        ["MEDIUM", "1 met is about", ["58 W/m²", "100 W/m²", "10 W/m²", "1 kW"], "A", "Seated rest.", "Personal factors"],
        ["HARD", "The Indian comfort index developed by Sharma and Ali is the", ["Tropical Summer Index", "Effective Temperature", "PMV", "Wet Bulb Globe Temperature"], "A", "CBRI.", "Indices"],
        ["HARD", "Mahoney tables convert climate data into", ["design recommendations", "structural loads", "energy bills", "rainfall data"], "A", "Layout, openings, walls.", "Tools"],
      ],
    },
    "Passive design principles": {
      lesson: [
        { id: "tab", type: "table", caption: "Strategies by climate", headers: ["Climate", "Strategies"], rows: [["Hot-dry", "Compact form, courtyards, thick walls (thermal mass, time lag), small openings, light colours, evaporative cooling, wind towers"], ["Warm-humid", "Cross ventilation, elongated E–W plans, lightweight walls, large shaded openings, wide overhangs, raised floors"], ["Composite", "Adjustable shading, mass with night ventilation, courtyards, seasonal strategies"], ["Cold", "Compact form, insulation, direct gain, Trombe walls, sunspaces, airtightness"]] },
        { id: "mech", type: "text", heading: "Passive cooling and heating", body: "Stack ventilation uses buoyancy (tall openings, solar chimneys); wind catchers (badgir) and courtyards drive airflow; earth-air tunnels exploit stable ground temperature; roof ponds and evaporative coolers lower temperature in dry climates. Thermal mass delays peak heat (time lag of 8–10 hours for thick masonry)." },
      ],
      mcqs: [
        ["EASY", "Cross ventilation is most important in", ["warm-humid climates", "cold climates", "hot-dry climates only", "polar climates"], "A", "Humidity removal.", "Strategies"],
        ["EASY", "A Trombe wall is a passive", ["heating system", "cooling tower", "lighting device", "drainage method"], "A", "Mass wall behind glass.", "Heating"],
        ["MEDIUM", "Thick masonry walls in hot-dry regions help by", ["delaying heat transfer (time lag)", "increasing humidity", "admitting sun", "increasing ventilation"], "A", "Thermal mass.", "Mass"],
        ["MEDIUM", "Evaporative cooling is most effective in", ["hot-dry climates", "warm-humid climates", "cold climates", "all equally"], "A", "Low humidity.", "Cooling"],
        ["HARD", "A badgir is a", ["wind catcher", "Trombe wall", "roof pond", "light shelf"], "A", "Persian wind tower.", "Cooling"],
        ["HARD", "Stack ventilation depends mainly on", ["temperature-driven buoyancy and height difference", "wind direction only", "fans", "humidity"], "A", "Stack effect.", "Ventilation"],
      ],
    },
    "Heat transfer through the building envelope": {
      lesson: [
        { id: "f", type: "formula", label: "U-value and heat flow", expression: "R_total = R_si + Σ(Lᵢ/kᵢ) + R_so;  U = 1/R_total (W/m²K);  Q = U·A·ΔT" },
        { id: "ex", type: "example", title: "Brick wall", question: "230 mm brick (k = 0.81 W/mK), R_si = 0.13, R_so = 0.04 m²K/W. Find U and heat flow through 20 m² for ΔT = 10 K.", steps: ["R = 0.13 + 0.284 + 0.04 = 0.454", "U ≈ 2.2 W/m²K; Q = 2.2 × 20 × 10"], answer: "U ≈ 2.2 W/m²K, Q ≈ 440 W" },
        { id: "oth", type: "text", heading: "Other parameters", body: "Time lag and decrement factor describe how mass delays and damps heat waves. Sol-air temperature adds the effect of absorbed solar radiation on external surfaces. Glazing is characterised by U-value, SHGC (solar heat gain coefficient) and visible light transmittance (VLT)." },
      ],
      mcqs: [
        ["EASY", "U-value is the reciprocal of", ["total thermal resistance", "conductivity", "time lag", "density"], "A", "U = 1/R.", "U-value"],
        ["EASY", "A lower U-value means", ["better insulation", "more heat loss", "higher conductivity", "thinner walls always"], "A", "Less heat flow.", "U-value"],
        ["MEDIUM", "A 230 mm brick wall (k = 0.81) with surface resistances 0.13 and 0.04 has U of about", ["2.2 W/m²K", "0.45 W/m²K", "3.5 W/m²K", "1.0 W/m²K"], "A", "1/0.454.", "Computation"],
        ["MEDIUM", "Heat flow through 20 m² at U = 2.2 and ΔT = 10 K is", ["440 W", "44 W", "220 W", "4400 W"], "A", "UAΔT.", "Computation"],
        ["HARD", "The fraction of incident solar radiation admitted through glazing is the", ["SHGC", "VLT", "U-value", "decrement factor"], "A", "Solar heat gain coefficient.", "Glazing"],
        ["HARD", "Sol-air temperature accounts for", ["absorbed solar radiation on outer surfaces", "indoor humidity", "wind speed only", "ventilation rate"], "A", "Equivalent outdoor temperature.", "Parameters"],
      ],
    },
    "Building energy audit and management": {
      lesson: [
        { id: "lv", type: "table", caption: "Audit levels", headers: ["Level", "Scope"], rows: [["Walk-through (preliminary)", "Quick review, obvious savings"], ["Detailed (general)", "Metering, end-use breakdown, savings estimates"], ["Investment-grade", "Rigorous engineering and financial analysis"]] },
        { id: "f", type: "formula", label: "Energy performance index", expression: "EPI = annual energy use (kWh)/built-up area (m²) → kWh/m²/year" },
        { id: "ind", type: "text", heading: "Indian framework", body: "The Energy Conservation Act 2001 created the Bureau of Energy Efficiency (BEE). ECBC 2017 sets commercial-building levels (ECBC, ECBC+ and Super ECBC); Eco Niwas Samhita (2018) covers residential envelopes. BEE star ratings for offices are based on EPI. Management measures: metering, BMS controls, scheduling, efficient lighting and HVAC." },
      ],
      mcqs: [
        ["EASY", "EPI is expressed in", ["kWh/m²/year", "W/m²K", "lux", "kWh/person"], "A", "Intensity.", "EPI"],
        ["EASY", "India's Energy Conservation Building Code is administered by", ["Bureau of Energy Efficiency", "BIS", "CPWD", "MoEFCC"], "A", "BEE.", "Framework"],
        ["MEDIUM", "A 5000 m² building using 500,000 kWh/year has an EPI of", ["100 kWh/m²/yr", "10", "1000", "50"], "A", "500,000/5000.", "EPI"],
        ["MEDIUM", "ECBC 2017's highest efficiency tier is", ["Super ECBC", "ECBC+", "ECBC compliant", "Platinum"], "A", "Three tiers.", "Framework"],
        ["HARD", "The residential energy code of India is", ["Eco Niwas Samhita", "ECBC 2017", "GRIHA", "NBC Part 11 only"], "A", "2018.", "Framework"],
        ["HARD", "An audit with rigorous engineering and financial analysis is", ["investment-grade", "walk-through", "preliminary", "visual"], "A", "Level 3.", "Audit"],
      ],
    },
    "Embodied and operational energy": {
      lesson: [
        { id: "def", type: "text", heading: "Definitions", body: "Embodied energy is consumed in extracting, manufacturing, transporting and assembling materials (and later maintaining and demolishing them). Operational energy runs the building: heating, cooling, lighting, equipment and water heating. As operational efficiency improves, embodied energy becomes a larger share of life-cycle energy." },
        { id: "tab", type: "table", caption: "Approximate embodied energy (MJ/kg)", headers: ["Material", "MJ/kg"], rows: [["Aluminium (virgin)", "≈ 150–200"], ["Steel", "≈ 20–35"], ["Glass", "≈ 15"], ["Cement", "≈ 5"], ["Fired clay brick", "≈ 2–3"], ["Timber", "≈ 2–10"], ["Stabilised earth block", "< 1"]] },
      ],
      mcqs: [
        ["EASY", "Energy used to manufacture building materials is", ["embodied energy", "operational energy", "renewable energy", "kinetic energy"], "A", "Definition.", "Definitions"],
        ["EASY", "Energy for lighting and air-conditioning is", ["operational energy", "embodied energy", "grey energy", "potential energy"], "A", "In use.", "Definitions"],
        ["MEDIUM", "Among these, the highest embodied energy per kg is", ["aluminium", "brick", "timber", "cement"], "A", "Electrolysis.", "Materials"],
        ["MEDIUM", "As buildings become more energy-efficient in operation, the share of embodied energy", ["increases", "decreases", "stays constant", "becomes zero"], "A", "Life-cycle balance.", "Trends"],
        ["HARD", "Recycled aluminium needs about what fraction of the energy of virgin aluminium?", ["about 5–10%", "about 50%", "about 90%", "the same"], "A", "Remelting.", "Materials"],
        ["HARD", "Stabilised compressed earth blocks are favoured because of their", ["very low embodied energy", "high strength like steel", "high conductivity", "fire risk"], "A", "No firing.", "Materials"],
      ],
    },
    "Building energy simulation and performance evaluation": {
      lesson: [
        { id: "tools", type: "table", caption: "Tools", headers: ["Tool", "Use"], rows: [["EnergyPlus, eQUEST, DesignBuilder, IES-VE", "Whole-building energy simulation"], ["Radiance, Daysim", "Daylight simulation"], ["CFD", "Airflow and thermal comfort"], ["Weather files (EPW, TMY)", "Hourly climate inputs"]] },
        { id: "f", type: "formula", label: "Daylight factor", expression: "DF = (indoor illuminance/outdoor unobstructed illuminance under overcast sky) × 100%" },
        { id: "eval", type: "text", heading: "Evaluation", body: "Performance is checked through compliance simulations (proposed vs baseline), post-occupancy evaluation (POE), measurement and verification, and commissioning. Dynamic daylight metrics include spatial daylight autonomy (sDA), annual sunlight exposure (ASE) and useful daylight illuminance (UDI)." },
      ],
      mcqs: [
        ["EASY", "EnergyPlus is a tool for", ["whole-building energy simulation", "structural analysis", "cost estimation", "GIS"], "A", "US DOE.", "Tools"],
        ["EASY", "Hourly weather data for simulation is commonly supplied as", ["EPW/TMY files", "DWG files", "IFC files", "PDF files"], "A", "Typical year.", "Inputs"],
        ["MEDIUM", "Indoor 300 lux under an overcast sky of 15,000 lux gives a daylight factor of", ["2%", "20%", "0.2%", "5%"], "A", "300/15000.", "Daylight"],
        ["MEDIUM", "Evaluating a building after occupation through surveys and measurements is", ["post-occupancy evaluation", "commissioning only", "tendering", "value engineering"], "A", "POE.", "Evaluation"],
        ["HARD", "Spatial daylight autonomy (sDA) is a", ["climate-based dynamic daylight metric", "static daylight factor", "glare index", "energy unit"], "A", "Annual simulation.", "Daylight"],
        ["HARD", "Airflow patterns inside an atrium are best studied using", ["CFD", "daylight factor", "Mahoney tables", "PERT"], "A", "Fluid dynamics.", "Tools"],
      ],
    },
    "Renewable energy for buildings": {
      lesson: [
        { id: "tab", type: "table", caption: "Options", headers: ["Technology", "Notes"], rows: [["Solar PV (incl. BIPV)", "Module efficiency ≈ 15–22%; ≈ 1400–1600 kWh per kWp per year in much of India; ≈ 6–10 m² per kWp"], ["Solar water heating", "Flat-plate or evacuated-tube collectors"], ["Small wind", "Site-dependent; needs good wind speeds"], ["Ground-source heat pumps", "Use stable ground temperature"], ["Biogas and biomass", "From organic waste"], ["Net metering", "Export surplus electricity to the grid"]] },
        { id: "ex", type: "example", title: "Rooftop PV", question: "A 10 kWp rooftop system yields about 1500 kWh/kWp/year. Annual generation?", steps: ["10 × 1500"], answer: "≈ 15,000 kWh/year" },
      ],
      mcqs: [
        ["EASY", "PV panels integrated into the building envelope are called", ["BIPV", "BMS", "HVAC", "VRF"], "A", "Building-integrated PV.", "Solar"],
        ["EASY", "Net metering allows a building to", ["export surplus electricity to the grid", "avoid all bills", "store heat", "buy diesel"], "A", "Bidirectional meter.", "Grid"],
        ["MEDIUM", "A 10 kWp system at 1500 kWh/kWp/year generates about", ["15,000 kWh/year", "1500 kWh/year", "150,000 kWh/year", "10,000 kWh/year"], "A", "10 × 1500.", "Computation"],
        ["MEDIUM", "Typical commercial PV module efficiency is about", ["15–22%", "50–60%", "2–5%", "90%"], "A", "Crystalline silicon.", "Solar"],
        ["HARD", "Ground-source heat pumps exploit", ["the stable temperature of the ground", "wind pressure", "solar radiation directly", "rain water"], "A", "Geothermal exchange.", "Other"],
        ["HARD", "Roof area for 1 kWp of crystalline PV is roughly", ["6–10 m²", "1 m²", "50 m²", "100 m²"], "A", "Module and spacing.", "Solar"],
      ],
    },
    "Green building rating systems": {
      lesson: [
        { id: "tab", type: "table", caption: "Systems", headers: ["System", "Origin"], rows: [["BREEAM (1990)", "UK, the first rating system"], ["LEED (1998)", "USGBC: Certified, Silver, Gold, Platinum (≥ 80 points)"], ["IGBC (2001)", "Indian Green Building Council (CII)"], ["GRIHA (2007)", "TERI with MNRE; 1–5 stars; national rating of India"], ["EDGE", "IFC: at least 20% savings in energy, water and embodied energy"], ["WELL", "Health and well-being of occupants"]] },
        { id: "cat", type: "text", heading: "Typical categories", body: "Sustainable site, water efficiency, energy and atmosphere, materials and resources, indoor environmental quality, innovation and regional priority." },
      ],
      mcqs: [
        ["EASY", "GRIHA was developed by", ["TERI with MNRE", "CII", "USGBC", "BRE"], "A", "2007.", "GRIHA"],
        ["EASY", "LEED is run by the", ["US Green Building Council", "Indian Green Building Council", "BRE", "IFC"], "A", "1998.", "LEED"],
        ["MEDIUM", "The highest LEED level is", ["Platinum", "Gold", "Silver", "Diamond"], "A", "≥ 80 points.", "LEED"],
        ["MEDIUM", "The world's first green building rating system is", ["BREEAM", "LEED", "GRIHA", "Green Star"], "A", "1990, UK.", "History"],
        ["HARD", "EDGE certification requires at least", ["20% savings in energy, water and embodied energy", "50% savings", "net zero", "LEED Gold"], "A", "IFC.", "EDGE"],
        ["HARD", "IGBC is part of", ["Confederation of Indian Industry", "TERI", "BIS", "BEE"], "A", "2001.", "IGBC"],
      ],
    },
    "Kinetic architecture and sustainable building technologies": {
      lesson: [
        { id: "kin", type: "text", heading: "Kinetic architecture", body: "Buildings or components that move to respond to sun, wind or use: Institut du Monde Arabe (Jean Nouvel, 1987) with light-sensitive diaphragm apertures; Al Bahar Towers (Abu Dhabi) with a dynamic mashrabiya screen; retractable roofs on stadiums; operable louvres." },
        { id: "tech", type: "table", caption: "Sustainable technologies", headers: ["Technology", "Benefit"], rows: [["Cool roofs (high SRI)", "Reflect sunlight, cut heat gain and heat island"], ["Green roofs and walls", "Insulation, stormwater retention"], ["Double-skin façades", "Buffer zone, ventilation, acoustic control"], ["Low-E glazing", "Reduced radiant heat transfer"], ["Phase change materials", "Latent heat storage to stabilise temperature"], ["Radiant cooling", "Chilled surfaces; efficient with dedicated outdoor air"], ["Daylight harvesting", "Dimming electric lights with daylight sensors"]] },
      ],
      mcqs: [
        ["EASY", "Kinetic façades primarily", ["move to respond to environmental conditions", "are fixed concrete walls", "store water", "carry structural loads only"], "A", "Responsive.", "Kinetic"],
        ["EASY", "Cool roofs have high", ["solar reflectance index (SRI)", "U-value", "embodied energy", "thermal mass"], "A", "Reflective.", "Technologies"],
        ["MEDIUM", "The Institut du Monde Arabe uses", ["light-sensitive diaphragm apertures", "a green roof", "a Trombe wall", "earth tunnels"], "A", "Jean Nouvel.", "Kinetic"],
        ["MEDIUM", "Phase change materials store heat mainly as", ["latent heat", "sensible heat only", "chemical energy", "electricity"], "A", "Melting/freezing.", "Technologies"],
        ["HARD", "Al Bahar Towers' responsive screen is inspired by the", ["mashrabiya", "jaali of Fatehpur Sikri only", "Gothic tracery", "shoji"], "A", "Abu Dhabi.", "Kinetic"],
        ["HARD", "Daylight harvesting saves energy by", ["dimming electric lighting when daylight suffices", "increasing glazing area only", "using dark finishes", "turning off HVAC"], "A", "Photo sensors.", "Technologies"],
      ],
    },
  },
};
