// AR · Building Construction and Materials and Structural Systems topics: lessons and practice MCQs (original content).
// Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const AR_CONSTRUCTION: Record<string, Record<string, TopicContent>> = {
  "Building Construction and Materials": {
    "Foundations, plinth and damp prevention": {
      lesson: [
        { id: "types", type: "table", caption: "Foundation types", headers: ["Type", "Use"], rows: [["Isolated (spread) footing", "Individual columns on good soil"], ["Strip (wall) footing", "Load-bearing walls"], ["Combined footing", "Two columns close together or near a boundary"], ["Raft (mat)", "Weak soil or heavy loads over the whole plan"], ["Pile", "Transfer load to deeper strata by end bearing or friction"], ["Well (caisson)", "Bridges and heavy structures in rivers"]] },
        { id: "dpc", type: "text", heading: "Plinth and DPC", body: "The plinth raises the floor above ground (commonly 450–600 mm) to keep out water and pests. A damp-proof course, typically 40 mm cement concrete (1:2:4) with waterproofing compound or a bituminous layer, is laid at plinth level across the full wall thickness to stop rising damp. Anti-termite soil treatment and a plinth protection apron around the building complete the work." },
      ],
      mcqs: [
        ["EASY", "Weak soil under heavy loads across the whole building suggests a", ["raft foundation", "isolated footing", "strip footing", "no foundation"], "A", "Spreads load.", "Types"],
        ["EASY", "A damp-proof course is placed at", ["plinth level", "roof level", "lintel level", "sill level"], "A", "Stop rising damp.", "DPC"],
        ["MEDIUM", "Two closely spaced columns, one near the property line, usually share a", ["combined footing", "pile cap only", "strip footing", "raft"], "A", "Overlap.", "Types"],
        ["MEDIUM", "A common thickness of a cement concrete DPC is", ["40 mm", "4 mm", "150 mm", "300 mm"], "A", "Practice.", "DPC"],
        ["HARD", "Friction piles carry load mainly through", ["skin friction along the shaft", "end bearing on rock", "lateral earth pressure", "buoyancy"], "A", "Soft deep soils.", "Piles"],
        ["HARD", "Plinth protection around a building prevents", ["water seepage near the foundation", "termites only", "wind damage", "settlement of the roof"], "A", "Apron.", "Plinth"],
      ],
    },
    "Masonry and bonds": {
      lesson: [
        { id: "brick", type: "text", heading: "Brick masonry", body: "Modular bricks are 190 × 90 × 90 mm (nominal 200 × 100 × 100 with joints). Bonds avoid continuous vertical joints. Brick classes in IS 1077 range from 3.5 to 35 N/mm² compressive strength. Stone masonry includes random rubble, coursed rubble and ashlar." },
        { id: "bonds", type: "table", caption: "Bonds", headers: ["Bond", "Arrangement"], rows: [["English bond", "Alternate courses of headers and stretchers; strongest"], ["Flemish bond", "Headers and stretchers alternate in every course; better appearance"], ["Stretcher bond", "All stretchers; half-brick walls"], ["Header bond", "All headers; curved walls"], ["Rat-trap bond", "Bricks on edge forming a cavity; saves about 25% bricks and insulates (Laurie Baker)"]] },
        { id: "cl", type: "callout", variant: "note", body: "A queen closer (brick cut lengthwise in half) is placed after the first header in a course to break vertical joints." },
      ],
      mcqs: [
        ["EASY", "The strongest common brick bond is", ["English bond", "Flemish bond", "stretcher bond", "header bond"], "A", "Alternating courses.", "Bonds"],
        ["EASY", "Standard modular brick size is", ["190 × 90 × 90 mm", "230 × 110 × 70 mm", "300 × 150 × 100 mm", "100 × 50 × 50 mm"], "A", "IS 1077.", "Bricks"],
        ["MEDIUM", "Rat-trap bond saves bricks because", ["bricks are laid on edge forming a cavity", "it uses half bricks", "joints are thicker", "it has no mortar"], "A", "Cavity wall.", "Bonds"],
        ["MEDIUM", "A brick cut lengthwise into two halves is a", ["queen closer", "king closer", "bat", "header"], "A", "Closers.", "Bonds"],
        ["HARD", "Headers and stretchers alternating in each course form", ["Flemish bond", "English bond", "garden-wall bond", "stack bond"], "A", "Definition.", "Bonds"],
        ["HARD", "Finely dressed stone blocks with thin joints are", ["ashlar masonry", "random rubble", "coursed rubble", "dry rubble"], "A", "Stone masonry.", "Stone"],
      ],
    },
    "Arches, lintels and fenestration": {
      lesson: [
        { id: "arch", type: "text", heading: "Arches and lintels", body: "Arches carry loads by compression through wedge-shaped voussoirs; parts include springing, intrados, extrados, crown, keystone, span and rise. Types: semicircular, segmental, pointed, flat (jack) and relieving arches. Lintels (RCC, steel, stone, timber) span openings with a bearing of at least 150 mm or the lintel depth into walls." },
        { id: "fen", type: "table", caption: "Doors and windows", headers: ["Type", "Feature"], rows: [["Panelled / flush door", "Framed panels / plywood-faced core"], ["Ledged and braced door", "Simple boarded door for stores"], ["Casement window", "Side-hinged"], ["Pivoted / sliding", "Rotate about pivot / slide in tracks"], ["Clerestory", "High-level window for light and ventilation"], ["Dormer", "Vertical window projecting from a sloping roof"]] },
        { id: "wwr", type: "callout", variant: "note", body: "ECBC limits window-to-wall ratio to 40% for prescriptive compliance in commercial buildings." },
      ],
      mcqs: [
        ["EASY", "The central wedge at the top of an arch is the", ["keystone", "springer", "voussoir at base", "skewback"], "A", "Crown.", "Arches"],
        ["EASY", "The inner curve of an arch is the", ["intrados", "extrados", "spandrel", "haunch"], "A", "Soffit.", "Arches"],
        ["MEDIUM", "A window projecting vertically from a sloping roof is a", ["dormer", "clerestory", "bay", "casement"], "A", "Roof window.", "Fenestration"],
        ["MEDIUM", "An arch built above a lintel to relieve it of load is a", ["relieving arch", "jack arch", "Gothic arch", "horseshoe arch"], "A", "Discharging arch.", "Arches"],
        ["HARD", "ECBC's prescriptive maximum window-to-wall ratio is", ["40%", "60%", "20%", "80%"], "A", "Commercial buildings.", "Fenestration"],
        ["HARD", "Arches carry loads primarily in", ["compression", "tension", "torsion", "shear only"], "A", "Thrust line.", "Arches"],
      ],
    },
    "Timber, RCC and steel frame construction": {
      lesson: [
        { id: "tab", type: "table", caption: "Frame systems", headers: ["System", "Features"], rows: [["Timber frame", "Platform or balloon framing with studs at 400–600 mm; light and quick"], ["RCC frame", "Beams, columns and slabs cast monolithically; infill walls non-load-bearing"], ["Steel frame", "Rolled sections (ISMB, ISMC) with bolted or welded connections; needs fire and corrosion protection"]] },
        { id: "rcc", type: "text", heading: "RCC details", body: "Slabs are one-way when the long/short span ratio exceeds 2, otherwise two-way. Nominal covers depend on exposure in IS 456 — typically about 20 mm for slabs, 25 mm for beams, 40 mm for columns and 50 mm for footings under moderate exposure. Concrete grades (M20, M25…) denote characteristic cube strength in N/mm²." },
      ],
      mcqs: [
        ["EASY", "M25 concrete has a characteristic cube strength of", ["25 N/mm²", "2.5 N/mm²", "250 N/mm²", "25 kN/m²"], "A", "Designation.", "RCC"],
        ["EASY", "In an RCC frame building, infill walls are", ["non-load-bearing", "the main load path", "always 450 mm thick", "prestressed"], "A", "Frame carries loads.", "RCC"],
        ["MEDIUM", "A slab with spans 6 m × 2.5 m behaves as", ["one-way", "two-way", "flat slab", "cantilever"], "A", "Ratio 2.4 > 2.", "RCC"],
        ["MEDIUM", "Steel frames require protection mainly against", ["fire and corrosion", "termites", "rising damp only", "frost"], "A", "Loss of strength.", "Steel"],
        ["HARD", "Typical nominal cover for columns under moderate exposure is about", ["40 mm", "15 mm", "75 mm", "10 mm"], "A", "IS 456.", "RCC"],
        ["HARD", "In platform timber framing, each floor", ["forms a platform for the next storey's walls", "has continuous studs over two storeys", "is made of concrete", "is suspended by cables"], "A", "vs balloon framing.", "Timber"],
      ],
    },
    "Roofs and roof coverings": {
      lesson: [
        { id: "types", type: "table", caption: "Roof types", headers: ["Type", "Notes"], rows: [["Flat RCC roof", "Slight slope for drainage; waterproofing by brickbat coba, membranes or coatings"], ["Lean-to and couple roofs", "Small spans"], ["King post truss", "Spans up to about 8 m"], ["Queen post truss", "Spans up to about 12–15 m"], ["Steel trusses", "Fink, Pratt, Howe for larger spans"], ["Shells and folded plates", "Thin curved or folded concrete"]] },
        { id: "cov", type: "text", heading: "Coverings", body: "Mangalore and country tiles, slate, GI or pre-painted metal sheets, fibre-cement sheets, thatch, and membrane roofs. Pitch depends on the covering: tiles need steeper slopes (about 30°+) than metal sheets. Gutters and rainwater pipes are sized to rainfall intensity; hip roofs resist wind better than gable roofs." },
      ],
      mcqs: [
        ["EASY", "A king post truss suits spans up to about", ["8 m", "30 m", "2 m", "50 m"], "A", "Small trusses.", "Trusses"],
        ["EASY", "Brickbat coba is used for", ["waterproofing flat roofs", "foundations", "flooring only", "plaster"], "A", "Traditional.", "Flat roofs"],
        ["MEDIUM", "A queen post truss is used for spans of about", ["12–15 m", "3 m", "40 m", "100 m"], "A", "Larger than king post.", "Trusses"],
        ["MEDIUM", "Compared with gable roofs, hip roofs perform better in", ["high winds and cyclones", "snow loads only", "earthquakes only", "fire"], "A", "Aerodynamic.", "Wind"],
        ["HARD", "Clay roof tiles generally need a pitch of about", ["30° or more", "1°", "5°", "90°"], "A", "Shed water.", "Coverings"],
        ["HARD", "The vertical member at the centre of a king post truss is in", ["tension", "compression", "bending only", "torsion"], "A", "Holds tie beam.", "Trusses"],
      ],
    },
    "Flooring systems": {
      lesson: [
        { id: "tab", type: "table", caption: "Floor finishes", headers: ["Finish", "Character"], rows: [["IPS (Indian patent stone)", "Cement concrete with smooth finish; economical"], ["Terrazzo / mosaic", "Marble chips in cement, ground and polished"], ["Ceramic and vitrified tiles", "Low absorption (vitrified < 0.5%)"], ["Natural stone", "Kota, granite, marble, sandstone"], ["Timber", "Strip, parquet; warm, resilient"], ["Vinyl, linoleum, rubber", "Resilient, hospitals and labs"], ["Epoxy / industrial", "Chemical resistance"], ["Raised access floor", "Services void for offices and data centres"]] },
        { id: "sel", type: "text", heading: "Selection", body: "Consider wear and slip resistance, hygiene, comfort, acoustics, maintenance, moisture and cost. Floors are laid on a sub-base and base (e.g. PCC) with a screed; expansion and dividing strips control cracking." },
      ],
      mcqs: [
        ["EASY", "Terrazzo flooring consists of", ["marble chips in a cement matrix, polished", "clay tiles", "timber strips", "vinyl sheets"], "A", "Definition.", "Finishes"],
        ["EASY", "IPS flooring is", ["cement concrete flooring", "imported stone", "plastic tile", "timber"], "A", "Indian patent stone.", "Finishes"],
        ["MEDIUM", "Vitrified tiles have water absorption of about", ["less than 0.5%", "10%", "20%", "50%"], "A", "Dense body.", "Tiles"],
        ["MEDIUM", "Raised access floors are mainly used in", ["offices and data centres", "kitchens", "toilets", "warehouses only"], "A", "Cable routing.", "Systems"],
        ["HARD", "Dividing strips in terrazzo floors mainly", ["control shrinkage cracking", "add colour", "drain water", "reduce slip"], "A", "Panels.", "Construction"],
        ["HARD", "Hygienic seamless floors for operating theatres often use", ["welded vinyl or epoxy", "carpet", "brick on edge", "mud"], "A", "Cleanability.", "Selection"],
      ],
    },
    "Formwork and scaffolding": {
      lesson: [
        { id: "fw", type: "text", heading: "Formwork", body: "Temporary moulds (timber, plywood, steel, aluminium) support fresh concrete. Requirements: strength, rigidity, tight joints, easy removal and reuse. Systems include slip form (cores, silos), table form, tunnel form and aluminium formwork (e.g. Mivan) for repetitive housing." },
        { id: "str", type: "table", caption: "Stripping times with OPC (IS 456)", headers: ["Member", "Minimum period"], rows: [["Vertical faces of columns, walls, beams", "16–24 hours"], ["Slab soffits (props left)", "3 days"], ["Beam soffits (props left)", "7 days"], ["Props to slabs ≤ 4.5 m / > 4.5 m", "7 / 14 days"], ["Props to beams ≤ 6 m / > 6 m", "14 / 21 days"]] },
        { id: "sc", type: "callout", variant: "note", body: "Scaffolding types: single (bricklayer's), double (mason's, independent of the wall), cantilever, suspended and steel tubular systems." },
      ],
      mcqs: [
        ["EASY", "Formwork for vertical faces can be removed after about", ["16–24 hours", "7 days", "21 days", "28 days"], "A", "IS 456.", "Stripping"],
        ["EASY", "Scaffolding independent of the wall is", ["double (mason's) scaffolding", "single scaffolding", "cantilever only", "suspended only"], "A", "Two rows of standards.", "Scaffolding"],
        ["MEDIUM", "Props under slabs spanning more than 4.5 m should stay for at least", ["14 days", "3 days", "7 days", "28 days"], "A", "IS 456.", "Stripping"],
        ["MEDIUM", "Continuous vertical casting of cores and silos uses", ["slip form", "table form", "tunnel form", "precast moulds"], "A", "Moving form.", "Systems"],
        ["HARD", "Props to beams spanning over 6 m should remain for", ["21 days", "7 days", "14 days", "3 days"], "A", "IS 456.", "Stripping"],
        ["HARD", "Aluminium formwork systems like Mivan suit", ["repetitive mass housing", "one-off curved shells", "timber frames", "masonry arches"], "A", "Reuse cycles.", "Systems"],
      ],
    },
    "Lightweight construction": {
      lesson: [
        { id: "tab", type: "table", caption: "Systems and materials", headers: ["System", "Notes"], rows: [["AAC blocks", "Density ≈ 550–650 kg/m³, k ≈ 0.16 W/mK"], ["Light gauge steel framing (LGSF)", "Cold-formed sections, fast dry construction"], ["Drywall (gypsum board on studs)", "Partitions and ceilings"], ["Timber frame and engineered wood (CLT)", "Renewable, prefabricated"], ["Tensile membranes (PTFE, ETFE)", "Very low self-weight long spans"], ["Hollow and cellular units", "Hollow concrete blocks, hollow-core slabs"]] },
        { id: "ben", type: "text", heading: "Benefits", body: "Lower dead load reduces foundation and seismic forces (seismic force is proportional to mass), speeds construction, and often improves insulation. Limits include acoustic performance, fire protection and impact resistance, which need careful detailing." },
      ],
      mcqs: [
        ["EASY", "AAC stands for", ["autoclaved aerated concrete", "advanced asphalt concrete", "aluminium alloy cladding", "acoustic absorbent ceiling"], "A", "Lightweight block.", "Materials"],
        ["EASY", "Reducing building mass lowers", ["seismic forces", "thermal insulation always", "fire safety", "durability"], "A", "F = ma.", "Benefits"],
        ["MEDIUM", "The density of AAC blocks is about", ["550–650 kg/m³", "2400 kg/m³", "1800 kg/m³", "100 kg/m³"], "A", "Aerated.", "Materials"],
        ["MEDIUM", "LGSF uses", ["cold-formed thin steel sections", "hot-rolled heavy sections", "timber studs", "precast concrete"], "A", "Light gauge.", "Systems"],
        ["HARD", "Cross-laminated timber (CLT) is", ["engineered wood panels with layers at right angles", "plywood veneer only", "bamboo strips", "fibre cement"], "A", "Mass timber.", "Materials"],
        ["HARD", "A common weakness of lightweight partitions is", ["lower sound insulation", "high embodied energy", "slow construction", "excessive dead load"], "A", "Mass law.", "Limits"],
      ],
    },
    "Modular coordination and prefabricated construction": {
      lesson: [
        { id: "mc", type: "text", heading: "Modular coordination", body: "Dimensions of components and buildings are coordinated in multiples of a basic module M = 100 mm, with preferred multimodules 3M, 6M, 12M (and larger). It reduces cutting and waste, enables interchangeability and supports prefabrication. Planning grids align with structural and component sizes." },
        { id: "pf", type: "table", caption: "Prefabrication", headers: ["Aspect", "Detail"], rows: [["Systems", "Large panels, frame (precast columns and beams), hollow-core and double-tee slabs, 3D volumetric modules"], ["Advantages", "Quality control, speed, less site labour and waste, all-weather work"], ["Limits", "Transport and crane size, joint design, repetition needed for economy"], ["Joints", "Wet (cast-in-situ) or dry (bolted, welded)"]] },
      ],
      mcqs: [
        ["EASY", "The basic module M in modular coordination is", ["100 mm", "10 mm", "300 mm", "1 m"], "A", "International.", "Modules"],
        ["EASY", "A key advantage of prefabrication is", ["factory quality control", "unlimited flexibility on site", "no transport", "no joints"], "A", "Controlled conditions.", "Prefabrication"],
        ["MEDIUM", "A preferred multimodule for planning grids is", ["3M (300 mm)", "7M", "11M", "13M"], "A", "3M, 6M, 12M.", "Modules"],
        ["MEDIUM", "Precast floor units with longitudinal voids are", ["hollow-core slabs", "flat slabs", "waffle slabs cast in situ", "filler slabs"], "A", "Weight saving.", "Prefabrication"],
        ["HARD", "Prefabrication becomes economical mainly with", ["repetition of components", "unique one-off designs", "very small projects", "no cranes"], "A", "Mould reuse.", "Economy"],
        ["HARD", "Factory-made room-sized units assembled on site are", ["3D volumetric modules", "large panels", "tilt-up walls", "space frames"], "A", "Modular construction.", "Systems"],
      ],
    },
    "Fire protection in buildings": {
      lesson: [
        { id: "pas", type: "text", heading: "Passive fire protection", body: "NBC Part 4 governs fire and life safety. Measures: fire-resistant construction and compartmentation, fire doors (commonly 1–2 hour rated), protected escape routes and staircases, limits on travel distance, refuge areas in tall buildings, fire-stopping of service penetrations, and materials classified by surface spread of flame. Intumescent coatings protect steel. Buildings 15 m or taller are high-rise under NBC." },
        { id: "fac", type: "table", caption: "Design factors", headers: ["Factor", "Purpose"], rows: [["Occupancy classification", "Sets requirements (A residential … J hazardous)"], ["Fire resistance rating", "Minutes or hours a member must perform"], ["Means of egress", "Exits, widths, travel distance"], ["Fire tender access", "Driveways and open spaces around buildings"]] },
      ],
      mcqs: [
        ["EASY", "Fire safety requirements in India are in NBC", ["Part 4", "Part 6", "Part 9", "Part 11"], "A", "Fire and life safety.", "Codes"],
        ["EASY", "Dividing a building to limit fire spread is", ["compartmentation", "zoning", "modular coordination", "bracing"], "A", "Passive protection.", "Passive"],
        ["MEDIUM", "Coatings that swell to insulate steel in a fire are", ["intumescent", "epoxy", "bituminous", "lime-based"], "A", "Char layer.", "Materials"],
        ["MEDIUM", "Under NBC, a high-rise building is one of height", ["15 m or more", "45 m or more", "10 m or more", "100 m or more"], "A", "Definition.", "Codes"],
        ["HARD", "Refuge areas are provided in tall buildings to", ["shelter occupants during evacuation", "store equipment", "add FAR", "house transformers"], "A", "Staged evacuation.", "Egress"],
        ["HARD", "The maximum distance to an exit is controlled by", ["travel distance limits", "FAR", "ground coverage", "setbacks only"], "A", "Means of egress.", "Egress"],
      ],
    },
    "Building materials: properties and applications": {
      lesson: [
        { id: "tab", type: "table", caption: "Materials", headers: ["Material", "Key facts"], rows: [["Clay bricks", "Silica ≈ 50–60%, alumina ≈ 20–30%; burnt at ≈ 1000 °C; efflorescence from soluble salts"], ["Stone", "Igneous (granite, basalt), sedimentary (sandstone, limestone), metamorphic (marble, slate, quartzite)"], ["Timber", "Seasoning to ≈ 12% moisture; teak, sal, deodar; defects: knots, shakes, rot"], ["Lime", "Fat lime (air-setting) and hydraulic lime (sets under water)"], ["Glass", "Float, toughened (≈ 4–5× stronger, breaks into small pieces), laminated (PVB interlayer, holds when broken)"], ["Reinforcing steel", "Fe 415, Fe 500 TMT bars"]] },
      ],
      mcqs: [
        ["EASY", "Marble is a", ["metamorphic rock", "igneous rock", "sedimentary rock", "volcanic glass"], "A", "From limestone.", "Stone"],
        ["EASY", "White salt deposits on brick walls are called", ["efflorescence", "spalling", "honeycombing", "crazing"], "A", "Soluble salts.", "Bricks"],
        ["MEDIUM", "Glass that holds together when broken due to a plastic interlayer is", ["laminated glass", "toughened glass", "float glass", "wired glass only"], "A", "PVB.", "Glass"],
        ["MEDIUM", "Seasoning timber mainly reduces", ["moisture content", "density to zero", "strength", "colour"], "A", "Stability.", "Timber"],
        ["HARD", "Granite is an example of", ["igneous rock", "sedimentary rock", "metamorphic rock", "organic rock"], "A", "Crystalline.", "Stone"],
        ["HARD", "Lime that can set under water is", ["hydraulic lime", "fat lime", "quick lime only", "slaked lime only"], "A", "Clay content.", "Lime"],
      ],
    },
    "Finishes, acoustic and insulation materials": {
      lesson: [
        { id: "fin", type: "text", heading: "Finishes", body: "Cement plaster is about 12 mm on internal walls and 15–20 mm on external walls (1:4 to 1:6); gypsum plaster gives smooth interiors. Paints include distemper, emulsion (water-based), enamel (oil-based) and textured coatings. Cladding: stone, tiles, ACP and terracotta panels." },
        { id: "tab", type: "table", caption: "Acoustic and thermal materials", headers: ["Material", "Property"], rows: [["Mineral or glass wool", "Porous absorber; k ≈ 0.04 W/mK"], ["Perforated panels with backing", "Panel or resonant absorbers"], ["Helmholtz resonators", "Target low frequencies"], ["Expanded polystyrene (EPS)", "k ≈ 0.035 W/mK"], ["Polyurethane foam (PUF)", "k ≈ 0.023 W/mK"], ["Reflective foils", "Low emissivity; need an air gap"]] },
        { id: "nrc", type: "callout", variant: "note", body: "Noise reduction coefficient (NRC) averages absorption at 250, 500, 1000 and 2000 Hz; 0 is fully reflective, 1 fully absorptive." },
      ],
      mcqs: [
        ["EASY", "Mineral wool is mainly used as", ["thermal and acoustic insulation", "structural material", "flooring", "waterproofing"], "A", "Porous.", "Materials"],
        ["EASY", "NRC ranges from", ["0 to 1", "0 to 100 dB", "1 to 10", "−1 to 1"], "A", "Absorption.", "Acoustics"],
        ["MEDIUM", "Among these, the lowest thermal conductivity is that of", ["polyurethane foam", "brick", "concrete", "glass"], "A", "≈ 0.023.", "Insulation"],
        ["MEDIUM", "Typical internal cement plaster thickness is about", ["12 mm", "50 mm", "3 mm", "30 mm"], "A", "Single coat.", "Finishes"],
        ["HARD", "Helmholtz resonators are most useful for absorbing", ["specific low frequencies", "all high frequencies", "vibration in steel", "heat"], "A", "Tuned cavities.", "Acoustics"],
        ["HARD", "Reflective foil insulation works only if", ["it faces an air gap", "it is embedded in concrete", "it is painted black", "it is wet"], "A", "Radiant barrier.", "Insulation"],
      ],
    },
    "Alternative building materials": {
      lesson: [
        { id: "tab", type: "table", caption: "Materials and technologies", headers: ["Option", "Notes"], rows: [["Compressed stabilised earth blocks (CSEB)", "Soil with ≈ 5–8% cement, pressed, unfired; low embodied energy (Auroville)"], ["Fly ash bricks and FaL-G", "Industrial by-product use"], ["Rammed earth", "Compacted earth walls with high thermal mass"], ["Bamboo", "High tensile strength, fast-growing; needs treatment"], ["Ferrocement", "Mesh-reinforced mortar, thin shells and tanks"], ["Filler slabs", "Clay tiles or pots replace concrete in the tension zone (saves ≈ 15–25%)"], ["GFRG panels", "Glass-fibre reinforced gypsum hollow walls (Rapidwall)"]] },
      ],
      mcqs: [
        ["EASY", "CSEB blocks are", ["compressed and unfired", "fired in kilns", "made of steel", "made of glass"], "A", "Low energy.", "Earth"],
        ["EASY", "Fly ash bricks reuse", ["thermal power plant ash", "sawdust", "plastic", "glass"], "A", "By-product.", "Fly ash"],
        ["MEDIUM", "Filler slabs reduce concrete by replacing it in the", ["tension zone", "compression zone", "supports", "beams only"], "A", "Concrete in tension is ineffective.", "Filler slabs"],
        ["MEDIUM", "Ferrocement consists of", ["cement mortar reinforced with closely spaced wire mesh", "steel plates", "timber and cement", "glass fibre only"], "A", "Thin elements.", "Ferrocement"],
        ["HARD", "Typical cement content in stabilised earth blocks is about", ["5–8%", "30–40%", "0.1%", "60%"], "A", "Stabilisation.", "Earth"],
        ["HARD", "GFRG panels are made of", ["glass-fibre reinforced gypsum", "galvanised steel", "granite fines", "geotextile"], "A", "Rapidwall.", "Panels"],
      ],
    },
    "Repair and retrofitting": {
      lesson: [
        { id: "diag", type: "text", heading: "Assessment", body: "Distress arises from corrosion of reinforcement (carbonation, chlorides), cracking, settlement, dampness and overloading. Non-destructive tests include the rebound hammer (surface hardness), ultrasonic pulse velocity (integrity), cover meters and half-cell potential (corrosion)." },
        { id: "tech", type: "table", caption: "Techniques", headers: ["Technique", "Use"], rows: [["Epoxy injection", "Seal and bond structural cracks"], ["Guniting / shotcrete", "Sprayed concrete repair"], ["Jacketing (RC, steel, FRP)", "Strengthen columns and beams"], ["Shear walls and steel bracing", "Add lateral strength"], ["Base isolation", "Decouple building from ground motion"], ["Seismic bands", "Plinth, lintel and roof bands in masonry buildings"]] },
      ],
      mcqs: [
        ["EASY", "Wrapping a column with new reinforced concrete is", ["jacketing", "guniting", "grouting", "pointing"], "A", "Strengthening.", "Techniques"],
        ["EASY", "The rebound hammer measures", ["surface hardness of concrete", "rebar diameter", "moisture", "chloride content"], "A", "NDT.", "Assessment"],
        ["MEDIUM", "Ultrasonic pulse velocity testing indicates", ["concrete integrity and voids", "paint colour", "steel grade", "soil bearing"], "A", "Wave speed.", "Assessment"],
        ["MEDIUM", "Lintel bands in masonry buildings improve", ["earthquake resistance", "waterproofing", "acoustics", "fire rating"], "A", "Tie walls together.", "Seismic"],
        ["HARD", "Carbonation of concrete promotes rebar corrosion by", ["lowering the alkalinity around steel", "raising pH", "adding chlorides", "increasing cover"], "A", "Depassivation.", "Causes"],
        ["HARD", "Base isolation protects a building by", ["decoupling it from horizontal ground motion", "stiffening the foundation", "adding mass on the roof", "deepening piles"], "A", "Lengthened period.", "Techniques"],
      ],
    },
  },

  "Structural Systems": {
    "Building structural systems and load paths": {
      lesson: [
        { id: "loads", type: "table", caption: "Loads (IS 875)", headers: ["Load", "Notes"], rows: [["Dead (Part 1)", "Self-weight of structure and finishes"], ["Imposed (Part 2)", "Residential ≈ 2 kN/m², offices ≈ 2.5–4 kN/m², assembly ≈ 4–5 kN/m²"], ["Wind (Part 3)", "Depends on basic wind speed, terrain, height"], ["Snow (Part 4)", "Hilly regions"], ["Seismic (IS 1893)", "Mass, zone, soil and system"]] },
        { id: "lp", type: "text", heading: "Load paths", body: "Loads flow from slabs to beams to columns or walls to foundations to soil. Systems: load-bearing masonry, frames, flat slabs, shear walls, cores and tubes. A column's load is estimated from its tributary area times the floor load, summed over floors." },
        { id: "ex", type: "example", title: "Tributary load", question: "A column supports a 4 m × 5 m area at 10 kN/m² total load per floor over 5 floors.", steps: ["Per floor 20 × 10 = 200 kN", "Five floors: 1000 kN"], answer: "≈ 1000 kN" },
      ],
      mcqs: [
        ["EASY", "Imposed loads in India are specified in", ["IS 875 Part 2", "IS 456", "IS 1893", "IS 800"], "A", "Live loads.", "Loads"],
        ["EASY", "The typical load path is", ["slab → beam → column → foundation", "foundation → column → slab", "beam → slab → soil", "wall → roof → beam"], "A", "Gravity flow.", "Load paths"],
        ["MEDIUM", "A column with 20 m² tributary area at 10 kN/m² carries per floor", ["200 kN", "20 kN", "2000 kN", "100 kN"], "A", "Area × load.", "Tributary"],
        ["MEDIUM", "Seismic design loads in India are given in", ["IS 1893", "IS 875 Part 3", "IS 456", "IS 800"], "A", "Earthquake code.", "Loads"],
        ["HARD", "Typical residential floor imposed load is about", ["2 kN/m²", "10 kN/m²", "0.5 kN/m²", "20 kN/m²"], "A", "IS 875.", "Loads"],
        ["HARD", "A flat slab system transfers loads", ["directly from slab to columns without beams", "through deep beams", "through masonry walls", "through cables"], "A", "Beamless.", "Systems"],
      ],
    },
    "Principles of prestressing": {
      lesson: [
        { id: "pr", type: "text", heading: "Concept", body: "Prestressing introduces compressive stress into concrete by tensioning high-strength steel, counteracting tension from loads so members remain largely uncracked, allowing longer spans and shallower depths. Pre-tensioning stresses tendons before casting (factory elements, bond transfer); post-tensioning stresses tendons in ducts after the concrete hardens (anchorages, site work). Eugène Freyssinet pioneered the technique." },
        { id: "f", type: "formula", label: "Fibre stresses", expression: "f = P/A ± P·e/Z ± M/Z" },
        { id: "loss", type: "table", caption: "Losses of prestress", headers: ["Short-term", "Long-term"], rows: [["Elastic shortening", "Creep of concrete"], ["Friction (post-tensioning)", "Shrinkage of concrete"], ["Anchorage slip", "Relaxation of steel"]] },
      ],
      mcqs: [
        ["EASY", "Prestressing primarily puts concrete into", ["compression", "tension", "torsion", "shear only"], "A", "Counteract tension.", "Concept"],
        ["EASY", "Tensioning tendons in ducts after the concrete hardens is", ["post-tensioning", "pre-tensioning", "jacketing", "guniting"], "A", "Definition.", "Methods"],
        ["MEDIUM", "P = 1000 kN on A = 0.2 m² gives an average compressive stress of", ["5 MPa", "0.5 MPa", "50 MPa", "200 MPa"], "A", "P/A.", "Stresses"],
        ["MEDIUM", "Which is a long-term loss?", ["creep of concrete", "anchorage slip", "friction", "elastic shortening"], "A", "Time-dependent.", "Losses"],
        ["HARD", "High-strength steel is necessary in prestressing because", ["losses would cancel the low prestress of mild steel", "it is cheaper", "it does not relax", "it is lighter"], "A", "Loss magnitude.", "Concept"],
        ["HARD", "With P = 1000 kN, e = 0.1 m and Z = 0.02 m³, the stress P·e/Z is", ["5 MPa", "50 MPa", "0.5 MPa", "2 MPa"], "A", "100/0.02 kN/m².", "Stresses"],
      ],
    },
    "Gravity and lateral load-resisting systems": {
      lesson: [
        { id: "tab", type: "table", caption: "Lateral systems", headers: ["System", "Typical use"], rows: [["Moment-resisting frame", "Low to mid-rise; rigid joints"], ["Shear walls and cores", "Stiff, efficient for mid- to high-rise"], ["Braced frames", "Steel buildings; diagonals carry axial forces"], ["Outrigger and belt truss", "Engage perimeter columns with the core"], ["Framed tube, tube-in-tube, bundled tube", "Very tall buildings (Fazlur Khan; Willis Tower is a bundled tube)"], ["Diagrid", "Triangulated perimeter (30 St Mary Axe)"]] },
        { id: "dia", type: "text", heading: "Diaphragms", body: "Floor slabs act as horizontal diaphragms that distribute lateral loads to vertical elements. Lateral systems should be symmetric to avoid torsion, and continuous down to the foundation." },
      ],
      mcqs: [
        ["EASY", "Floor slabs transferring lateral loads to walls act as", ["diaphragms", "trusses", "cables", "arches"], "A", "Horizontal elements.", "Diaphragms"],
        ["EASY", "Shear walls mainly resist", ["lateral loads", "only gravity loads", "temperature", "water pressure"], "A", "Wind and seismic.", "Systems"],
        ["MEDIUM", "The Willis (Sears) Tower uses a", ["bundled tube", "diagrid", "flat slab", "masonry core"], "A", "Fazlur Khan.", "Tubes"],
        ["MEDIUM", "Outriggers connect the core to", ["perimeter columns", "foundations only", "roof trusses", "basement walls"], "A", "Reduce overturning.", "Systems"],
        ["HARD", "30 St Mary Axe (the Gherkin) uses a", ["diagrid", "bundled tube", "flat plate", "suspension system"], "A", "Foster.", "Systems"],
        ["HARD", "Asymmetric placement of shear walls causes", ["torsion under lateral loads", "lower drift", "higher symmetry", "no effect"], "A", "Centre of stiffness.", "Layout"],
      ],
    },
    "High-rise structures under wind and seismic loads": {
      lesson: [
        { id: "wind", type: "text", heading: "Wind", body: "Tall buildings face along-wind pressure, across-wind vortex shedding and dynamic sway. Measures: aerodynamic shaping (tapering, setbacks, softened corners), stiff lateral systems, drift limits (about H/500) and damping — e.g. the tuned mass damper in Taipei 101. Wind tunnel testing is used for important tall buildings." },
        { id: "eq", type: "formula", label: "Seismic base shear (IS 1893)", expression: "Vb = Ah·W;  Ah = (Z/2)(I/R)(Sa/g);  Z = 0.10, 0.16, 0.24, 0.36 for zones II–V" },
        { id: "ex", type: "example", title: "Base shear", question: "Zone IV (Z = 0.24), I = 1, R = 5, Sa/g = 2.5, W = 10,000 kN.", steps: ["Ah = 0.12 × 0.2 × 2.5 = 0.06", "Vb = 0.06 × 10,000"], answer: "600 kN" },
        { id: "irr", type: "callout", variant: "note", body: "Avoid soft storeys (e.g. open ground floors), short columns, torsional and vertical irregularities; use ductile detailing (IS 13920)." },
      ],
      mcqs: [
        ["EASY", "Taipei 101 controls sway with a", ["tuned mass damper", "base isolator only", "flying buttress", "cable net"], "A", "Pendulum.", "Wind"],
        ["EASY", "The highest seismic zone in IS 1893 is", ["Zone V", "Zone II", "Zone III", "Zone I"], "A", "Z = 0.36.", "Seismic"],
        ["MEDIUM", "With Z = 0.24, I = 1, R = 5 and Sa/g = 2.5, Ah is", ["0.06", "0.12", "0.24", "0.6"], "A", "0.12 × 0.2 × 2.5.", "Seismic"],
        ["MEDIUM", "An open ground floor for parking with stiff upper floors creates a", ["soft storey", "short column", "strong storey", "base isolation"], "A", "Irregularity.", "Seismic"],
        ["HARD", "Across-wind oscillation of tall buildings is caused by", ["vortex shedding", "along-wind pressure", "thermal expansion", "settlement"], "A", "Alternating vortices.", "Wind"],
        ["HARD", "Ductile detailing of RC structures is specified in", ["IS 13920", "IS 456", "IS 875 Part 3", "IS 800"], "A", "Seismic detailing.", "Seismic"],
      ],
    },
    "Shell and folded plate structures": {
      lesson: [
        { id: "def", type: "text", heading: "Shells", body: "Thin curved surfaces carry loads mainly by in-plane membrane forces, so they can be very thin relative to span. Singly curved: barrel vaults, cylinders. Doubly curved synclastic: domes. Doubly curved anticlastic: hyperbolic paraboloids (hypars), which are ruled surfaces formed with straight lines — popularised by Félix Candela. Conoids suit north-light roofs." },
        { id: "dome", type: "text", heading: "Domes and folded plates", body: "In a thin hemispherical dome under self-weight, hoop stresses are compressive near the crown and become tensile below about 51.8° from the crown, requiring a ring beam. Folded plates gain stiffness from folding flat slabs (V or trapezoidal profiles). Examples: Lotus Temple (Fariborz Sahba), TWA Terminal (Saarinen), Sydney Opera House shells." },
      ],
      mcqs: [
        ["EASY", "A hyperbolic paraboloid is a", ["doubly curved anticlastic surface", "flat plate", "singly curved vault", "sphere"], "A", "Saddle.", "Shells"],
        ["EASY", "Thin shells carry load mainly through", ["membrane (in-plane) forces", "bending", "torsion", "cables"], "A", "Curvature.", "Shells"],
        ["MEDIUM", "Hypar shells are easy to form because they are", ["ruled surfaces made of straight lines", "spherical", "flat", "made of cables"], "A", "Straight formwork.", "Shells"],
        ["MEDIUM", "Félix Candela is known for", ["thin concrete hypar shells", "steel space frames", "tensile membranes", "skyscrapers"], "A", "Mexico.", "Designers"],
        ["HARD", "In a hemispherical dome under self-weight, hoop stresses become tensile below about", ["51.8° from the crown", "10° from the crown", "90°", "30°"], "A", "Membrane theory.", "Domes"],
        ["HARD", "Folded plate roofs gain stiffness from", ["the depth created by folding", "prestress only", "cables", "curvature in two directions"], "A", "Section geometry.", "Folded plates"],
      ],
    },
    "Space frames": {
      lesson: [
        { id: "def", type: "text", heading: "Concept", body: "Space frames are three-dimensional trusses of short members joined at nodes, carrying loads axially in two directions. Double-layer grids (square-on-square, square-on-diagonal) span 30–100 m and more with low weight and high redundancy. Node systems include MERO (ball joints) and proprietary connectors. Geodesic domes (Buckminster Fuller) are single- or double-layer triangulated spheres." },
        { id: "pros", type: "table", caption: "Characteristics", headers: ["Aspect", "Detail"], rows: [["Advantages", "Light, stiff, column-free, prefabricated, redundant"], ["Typical depth", "About span/20 to span/30"], ["Uses", "Exhibition halls, airports, stadium roofs"], ["Examples", "Hall of Nations (concrete space frame), Eden Project (geodesic)"]] },
      ],
      mcqs: [
        ["EASY", "Members in a space frame are mainly", ["axially loaded", "in bending", "in torsion", "unloaded"], "A", "Triangulation.", "Concept"],
        ["EASY", "Geodesic domes were popularised by", ["Buckminster Fuller", "Frei Otto", "Félix Candela", "Pier Luigi Nervi"], "A", "1950s.", "Examples"],
        ["MEDIUM", "MERO is a type of", ["space-frame node system", "concrete shell", "tensile fabric", "masonry bond"], "A", "Ball joint.", "Nodes"],
        ["MEDIUM", "A double-layer grid spanning 60 m would typically be about", ["2–3 m deep", "0.3 m deep", "10 m deep", "20 m deep"], "A", "Span/20–30.", "Proportions"],
        ["HARD", "The Hall of Nations at Pragati Maidan used a", ["concrete space frame", "steel suspension system", "hypar shell", "air-supported membrane"], "A", "Raj Rewal.", "Examples"],
        ["HARD", "A key advantage of space frames is", ["high redundancy and stiffness at low weight", "no connections", "no prefabrication", "only short spans"], "A", "Load sharing.", "Concept"],
      ],
    },
    "Long-span structures": {
      lesson: [
        { id: "tab", type: "table", caption: "Systems and indicative spans", headers: ["System", "Span range"], rows: [["Steel trusses / portal frames", "≈ 20–60 m"], ["Arches", "≈ 30–150 m+"], ["Space frames", "≈ 30–100 m+"], ["Shells", "≈ 30–100 m"], ["Cable-stayed and suspension roofs", "≈ 50–200 m+"], ["Air-supported and tensile membranes", "≈ 50–200 m+"]] },
        { id: "iss", type: "text", heading: "Design issues", body: "Self-weight dominates as span grows, so form-active systems (arches, cables, shells, membranes) that carry loads by axial force become more efficient than bending systems. Deflection, thermal movement, wind uplift, ponding and erection sequence must be considered." },
      ],
      mcqs: [
        ["EASY", "As span increases, the load that dominates is usually", ["self-weight", "imposed load", "snow only", "occupant load"], "A", "Dead load.", "Issues"],
        ["EASY", "Form-active structures carry load mainly by", ["axial forces", "bending", "torsion", "shear"], "A", "Funicular shapes.", "Systems"],
        ["MEDIUM", "Wind on lightweight long-span roofs often causes", ["uplift", "only downward pressure", "no effect", "settlement"], "A", "Suction.", "Issues"],
        ["MEDIUM", "Water collecting on flat flexible roofs is", ["ponding", "efflorescence", "creep", "buckling"], "A", "Progressive deflection.", "Issues"],
        ["HARD", "Air-supported membrane roofs are held up by", ["small internal over-pressure", "cables only", "compression arches", "masonry"], "A", "Pneumatic.", "Systems"],
        ["HARD", "Which spans longest economically?", ["cable suspension roofs", "timber joists", "RCC beams", "masonry vaults"], "A", "Tension efficiency.", "Systems"],
      ],
    },
    "Suspension and tensile structures": {
      lesson: [
        { id: "cab", type: "formula", label: "Cable under uniform horizontal load", expression: "shape: parabola;  horizontal tension H = wL²/(8d);  under self-weight only: catenary" },
        { id: "ex", type: "example", title: "Cable tension", question: "w = 10 kN/m, span L = 100 m, sag d = 10 m.", steps: ["H = 10 × 100²/(8 × 10)"], answer: "1250 kN" },
        { id: "mem", type: "text", heading: "Tensile membranes and catenaries", body: "Membranes (PTFE-coated glass fibre, PVC-polyester, ETFE cushions) need anticlastic (saddle) curvature and prestress to resist wind and avoid flutter. Frei Otto's Munich Olympic roofs (1972) used cable nets. An inverted hanging chain gives a pure-compression arch (Gaudí's hanging models; Saarinen's Gateway Arch, a weighted catenary). Typical cable sag ratios are about 1/8–1/12 of span." },
      ],
      mcqs: [
        ["EASY", "A cable carries load in", ["pure tension", "compression", "bending", "torsion"], "A", "Flexible.", "Cables"],
        ["EASY", "A cable hanging under its own weight forms a", ["catenary", "circle", "straight line", "ellipse"], "A", "Definition.", "Cables"],
        ["MEDIUM", "With w = 10 kN/m, L = 100 m and d = 10 m, H equals", ["1250 kN", "125 kN", "12,500 kN", "500 kN"], "A", "wL²/8d.", "Computation"],
        ["MEDIUM", "Tensile membranes require", ["anticlastic curvature and prestress", "flat surfaces", "no supports", "synclastic curvature only"], "A", "Stability.", "Membranes"],
        ["HARD", "Halving the sag of a cable (same load and span)", ["doubles the horizontal tension", "halves the tension", "leaves tension unchanged", "quadruples it"], "A", "H ∝ 1/d.", "Cables"],
        ["HARD", "The Munich Olympic Stadium roofs were designed with", ["Frei Otto", "Buckminster Fuller", "Félix Candela", "Eero Saarinen"], "A", "Behnisch and Otto.", "Examples"],
      ],
    },
    "Disaster-resistant structures and temporary shelters": {
      lesson: [
        { id: "tab", type: "table", caption: "Hazard-resistant design", headers: ["Hazard", "Measures"], rows: [["Earthquake", "Regular, symmetric forms; seismic bands; ductility; light roofs; base isolation"], ["Cyclone", "Hip roofs, limited overhangs, strong roof–wall anchorage, shutters, raised plinths"], ["Flood", "Raised plinths or stilts, water-resistant materials, escape routes"], ["Landslide", "Avoid steep unstable slopes, drainage, retaining structures"]] },
        { id: "sh", type: "text", heading: "Temporary shelters", body: "Shelters must be quick, cheap, transportable and culturally appropriate: tents, bamboo and timber frames, prefabricated panels, and paper-tube structures (Shigeru Ban, Pritzker 2014). Sphere humanitarian standards suggest at least about 3.5 m² covered living space per person. NDMA guidelines cover Indian practice." },
      ],
      mcqs: [
        ["EASY", "In cyclone-prone areas, the preferred roof form is", ["hip roof", "gable roof with large overhangs", "flat lightweight sheet without anchors", "lean-to"], "A", "Lower uplift.", "Cyclone"],
        ["EASY", "Raising buildings on stilts mainly protects against", ["floods", "earthquakes", "fire", "termites"], "A", "Water level.", "Flood"],
        ["MEDIUM", "Paper-tube emergency shelters are associated with", ["Shigeru Ban", "Tadao Ando", "Laurie Baker", "Frei Otto"], "A", "Pritzker 2014.", "Shelters"],
        ["MEDIUM", "Sphere standards suggest covered living space of about", ["3.5 m² per person", "1 m² per person", "10 m² per person", "20 m² per person"], "A", "Minimum.", "Shelters"],
        ["HARD", "Regular, symmetric plans are preferred in seismic zones because they", ["reduce torsional response", "increase mass", "reduce ductility", "eliminate foundations"], "A", "Centre of mass and stiffness.", "Earthquake"],
        ["HARD", "In India, disaster management guidelines are issued by", ["NDMA", "BIS only", "CoA", "BEE"], "A", "National Disaster Management Authority.", "Policy"],
      ],
    },
  },
};
