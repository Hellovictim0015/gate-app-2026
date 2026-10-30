// GG · Common-section topics on Earth and planetary systems, plate tectonics, surface processes, basic structural
// geology and minerals and rocks: lessons and practice MCQs (original content). Keyed by subject, then topic, exactly
// as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const GG_EARTH: Record<string, Record<string, TopicContent>> = {
  "Earth and Planetary Systems": {
    "Terrestrial planets and moons of the solar system": {
      lesson: [
        { id: "tab", type: "table", caption: "Terrestrial planets", headers: ["Body", "Key features"], rows: [["Mercury", "Very large iron core relative to size; heavily cratered; density ≈ 5.4 g/cm³"], ["Venus", "Thick CO₂ atmosphere, runaway greenhouse, slow retrograde rotation, no plate tectonics"], ["Earth", "Highest density (≈ 5.5 g/cm³), active plate tectonics, liquid water, magnetic field"], ["Mars", "Thin CO₂ atmosphere; Olympus Mons, Valles Marineris; moons Phobos and Deimos"], ["Moon", "Anorthositic highlands, basaltic maria; likely formed by a giant impact"]] },
        { id: "note", type: "text", heading: "Differentiation", body: "Terrestrial planets are rocky, dense and differentiated into metallic cores and silicate mantles and crusts. Gas giants' moons such as Io (most volcanically active body, tidal heating) and Europa (ice shell over an ocean) show other planetary processes." },
      ],
      mcqs: [
        ["EASY", "The densest planet in the solar system is", ["Earth", "Mercury", "Venus", "Jupiter"], "A", "≈ 5.5 g/cm³.", "Planets"],
        ["EASY", "The moons of Mars are", ["Phobos and Deimos", "Io and Europa", "Titan and Rhea", "Triton and Nereid"], "A", "Two small moons.", "Moons"],
        ["MEDIUM", "Venus' surface temperature is extreme mainly because of", ["a runaway CO₂ greenhouse effect", "proximity to the Sun alone", "internal radioactivity", "tidal heating"], "A", "Thick atmosphere.", "Planets"],
        ["MEDIUM", "The lunar maria are made mainly of", ["basalt", "anorthosite", "granite", "limestone"], "A", "Dark lava plains.", "Moon"],
        ["HARD", "The most volcanically active body in the solar system is", ["Io", "Mars", "Venus", "the Moon"], "A", "Tidal heating by Jupiter.", "Moons"],
        ["HARD", "The leading hypothesis for the Moon's origin is", ["a giant impact on the early Earth", "capture of a passing body", "fission from Earth's spin", "co-accretion only"], "A", "Theia impact.", "Moon"],
      ],
    },
    "Internal structure of the Earth and seismic waves": {
      lesson: [
        { id: "lay", type: "table", caption: "Layers and boundaries", headers: ["Boundary / layer", "Depth"], rows: [["Moho (crust–mantle)", "≈ 7 km (oceans) to 35–70 km (continents)"], ["Asthenosphere (low-velocity zone)", "≈ 100–250 km"], ["Transition zone (410 and 660 km discontinuities)", "410–660 km"], ["Gutenberg (core–mantle) boundary", "≈ 2900 km"], ["Lehmann (inner–outer core) boundary", "≈ 5150 km"]] },
        { id: "w", type: "formula", label: "Body-wave velocities", expression: "Vp = √[(K + 4μ/3)/ρ];  Vs = √(μ/ρ);  S waves vanish where μ = 0 (liquids)" },
        { id: "sh", type: "text", heading: "Shadow zones", body: "The liquid outer core blocks S waves, creating an S-wave shadow beyond about 104° epicentral distance, and refracts P waves to produce a P-wave shadow between about 104° and 140°. Surface waves (Love and Rayleigh) travel along the surface and are slower than body waves." },
      ],
      mcqs: [
        ["EASY", "The boundary between crust and mantle is the", ["Moho", "Gutenberg discontinuity", "Lehmann discontinuity", "Conrad discontinuity"], "A", "Mohorovičić.", "Boundaries"],
        ["EASY", "S waves cannot travel through", ["liquids", "solids", "the crust", "the mantle"], "A", "No shear modulus.", "Waves"],
        ["MEDIUM", "The core–mantle boundary lies at about", ["2900 km", "660 km", "5150 km", "100 km"], "A", "Gutenberg.", "Boundaries"],
        ["MEDIUM", "The P-wave shadow zone lies between about", ["104° and 140°", "0° and 30°", "60° and 90°", "140° and 180°"], "A", "Core refraction.", "Shadow zones"],
        ["HARD", "Vs = √(μ/ρ) implies that in the outer core Vs is", ["zero", "maximum", "equal to Vp", "negative"], "A", "μ = 0.", "Waves"],
        ["HARD", "The inner core is inferred to be solid from", ["observed PKJKP-type S phases and normal modes", "absence of P waves", "surface heat flow", "gravity anomalies"], "A", "Seismology.", "Structure"],
      ],
    },
    Isostasy: {
      lesson: [
        { id: "mod", type: "table", caption: "Models", headers: ["Model", "Mechanism"], rows: [["Airy", "Uniform crustal density; mountains have deep roots"], ["Pratt", "Uniform depth of compensation; density varies laterally"], ["Vening Meinesz (flexural)", "Lithosphere bends elastically; regional compensation"]] },
        { id: "f", type: "formula", label: "Airy root", expression: "root r = h·ρc/(ρm − ρc)" },
        { id: "ex", type: "example", title: "Mountain root", question: "A 3 km high range, ρc = 2.8, ρm = 3.3 g/cm³.", steps: ["r = 3 × 2.8/0.5"], answer: "≈ 16.8 km root" },
        { id: "gia", type: "callout", variant: "note", body: "Post-glacial rebound (e.g. Fennoscandia, Hudson Bay) shows isostatic adjustment after ice-sheet removal and constrains mantle viscosity (≈ 10²¹ Pa·s)." },
      ],
      mcqs: [
        ["EASY", "In Airy isostasy mountains are supported by", ["low-density crustal roots", "high-density crust", "rigid plates only", "magma chambers"], "A", "Roots.", "Models"],
        ["EASY", "Pratt isostasy assumes", ["lateral density variation with a uniform compensation depth", "uniform density", "elastic flexure", "no compensation"], "A", "Density.", "Models"],
        ["MEDIUM", "A 3 km mountain with ρc = 2.8 and ρm = 3.3 has an Airy root of about", ["16.8 km", "3 km", "8.4 km", "33 km"], "A", "3 × 2.8/0.5.", "Computation"],
        ["MEDIUM", "Regional compensation by bending of the lithosphere is", ["flexural (Vening Meinesz) isostasy", "Airy isostasy", "Pratt isostasy", "hydrostatic only"], "A", "Elastic plate.", "Models"],
        ["HARD", "Post-glacial rebound is used to estimate", ["mantle viscosity", "core temperature", "crustal age", "magnetic field strength"], "A", "Relaxation time.", "Applications"],
        ["HARD", "If ρm − ρc halves while h is unchanged, the Airy root", ["doubles", "halves", "is unchanged", "vanishes"], "A", "Inverse relation.", "Computation"],
      ],
    },
    "Heat flow within the Earth": {
      lesson: [
        { id: "src", type: "text", heading: "Sources and transport", body: "Earth's internal heat comes from radioactive decay (²³⁸U, ²³⁵U, ²³²Th, ⁴⁰K) concentrated in the crust and from primordial heat of accretion and core formation. Total surface heat loss is about 44–47 TW. Heat moves by conduction through the lithosphere and convection in the mantle and outer core." },
        { id: "f", type: "formula", label: "Fourier's law", expression: "q = k·dT/dz;  average heat flow ≈ 65 mW/m² (continents), ≈ 100 mW/m² (oceans)" },
        { id: "ex", type: "example", title: "Surface heat flow", question: "k = 3 W/m·K, gradient 25 K/km.", steps: ["q = 3 × 0.025 W/m²"], answer: "75 mW/m²" },
      ],
      mcqs: [
        ["EASY", "A major source of Earth's internal heat is", ["radioactive decay", "solar radiation", "tides only", "friction of winds"], "A", "U, Th, K.", "Sources"],
        ["EASY", "Heat flow is commonly expressed in", ["mW/m²", "K/km", "J/kg", "W/m·K"], "A", "Flux.", "Units"],
        ["MEDIUM", "With k = 3 W/m·K and a gradient of 25 K/km, heat flow is", ["75 mW/m²", "7.5 mW/m²", "750 mW/m²", "25 mW/m²"], "A", "Fourier.", "Computation"],
        ["MEDIUM", "Total heat loss from Earth's surface is about", ["45 TW", "45 GW", "4.5 PW", "450 TW"], "A", "Global.", "Sources"],
        ["HARD", "Average oceanic heat flow is higher than continental mainly because of", ["young, cooling lithosphere at ridges", "more radioactive crust", "thicker lithosphere", "water heating"], "A", "Plate cooling.", "Patterns"],
        ["HARD", "The dominant heat-transfer mechanism in the mantle is", ["convection", "conduction", "radiation", "advection by groundwater"], "A", "Rayleigh number.", "Transport"],
      ],
    },
    "Gravitational field of the Earth": {
      lesson: [
        { id: "g", type: "formula", label: "Gravity", expression: "g = GM/R² ≈ 9.81 m/s²;  1 mGal = 10⁻⁵ m/s²" },
        { id: "var", type: "text", heading: "Variations", body: "Gravity increases from about 9.780 m/s² at the equator to 9.832 m/s² at the poles because of Earth's rotation (centrifugal acceleration) and flattening (equatorial radius larger). The geoid is the equipotential surface coinciding with mean sea level. Local variations (anomalies) reflect subsurface density contrasts and are used in exploration and isostasy studies." },
      ],
      mcqs: [
        ["EASY", "Gravity is stronger at the poles than at the equator mainly due to", ["rotation and flattening", "higher mountains", "ocean tides", "magnetism"], "A", "Two effects.", "Variations"],
        ["EASY", "1 mGal equals", ["10⁻⁵ m/s²", "10⁻³ m/s²", "1 cm/s²", "10⁻⁸ m/s²"], "A", "Unit.", "Units"],
        ["MEDIUM", "The equipotential surface approximating mean sea level is the", ["geoid", "ellipsoid", "datum plane", "topography"], "A", "Definition.", "Geoid"],
        ["MEDIUM", "Gravity difference between pole and equator is about", ["0.05 m/s²", "0.5 m/s²", "5 m/s²", "0.0005 m/s²"], "A", "9.832 − 9.780.", "Variations"],
        ["HARD", "Using G = 6.674 × 10⁻¹¹, M = 5.97 × 10²⁴ kg, R = 6371 km, g is about", ["9.82 m/s²", "8.9 m/s²", "10.8 m/s²", "9.0 m/s²"], "A", "GM/R².", "Computation"],
        ["HARD", "Gravity anomalies primarily reflect", ["subsurface density variations", "magnetic susceptibility", "electrical resistivity", "seismic velocity only"], "A", "Mass distribution.", "Anomalies"],
      ],
    },
    "Continental and oceanic crust": {
      lesson: [
        { id: "tab", type: "table", caption: "Comparison", headers: ["Property", "Continental", "Oceanic"], rows: [["Thickness", "≈ 30–70 km (avg ≈ 35–40)", "≈ 6–8 km"], ["Composition", "Felsic to intermediate (granodioritic)", "Mafic (basalt, gabbro)"], ["Density", "≈ 2.7 g/cm³", "≈ 2.9–3.0 g/cm³"], ["Age", "Up to ≈ 4 Ga", "Mostly < 200 Ma"], ["Fate", "Buoyant, rarely subducted", "Recycled by subduction"]] },
        { id: "oph", type: "text", heading: "Oceanic crust structure", body: "Ophiolites (e.g. Oman, Troodos) reveal the layered sequence: pelagic sediments, pillow basalts, sheeted dyke complex, layered and isotropic gabbros, over mantle peridotite. A Conrad discontinuity sometimes separates upper and lower continental crust." },
      ],
      mcqs: [
        ["EASY", "Oceanic crust is mainly", ["basaltic", "granitic", "sedimentary", "metamorphic"], "A", "Mafic.", "Composition"],
        ["EASY", "Continental crust is typically about", ["35–40 km thick", "7 km thick", "200 km thick", "1 km thick"], "A", "Average.", "Thickness"],
        ["MEDIUM", "The oldest oceanic crust is about", ["200 million years", "4 billion years", "1 billion years", "10 million years"], "A", "Subduction recycling.", "Age"],
        ["MEDIUM", "Slices of oceanic lithosphere exposed on land are", ["ophiolites", "batholiths", "kimberlites", "turbidites"], "A", "Obduction.", "Structure"],
        ["HARD", "In an ophiolite, the layer between pillow basalts and gabbro is the", ["sheeted dyke complex", "peridotite", "chert", "granite"], "A", "Feeder dykes.", "Structure"],
        ["HARD", "Continental crust resists subduction mainly because it is", ["less dense and buoyant", "denser than mantle", "thinner", "colder"], "A", "Buoyancy.", "Fate"],
      ],
    },
  },

  "Plate Tectonics": {
    "Types of plate boundaries": {
      lesson: [
        { id: "tab", type: "table", caption: "Boundaries", headers: ["Type", "Motion and examples"], rows: [["Divergent (constructive)", "Plates separate: mid-ocean ridges, continental rifts (East Africa)"], ["Convergent (destructive)", "Ocean–ocean (Mariana), ocean–continent (Andes), continent–continent (Himalaya)"], ["Transform (conservative)", "Plates slide past: San Andreas, ridge-offset faults"]] },
        { id: "tj", type: "text", heading: "Triple junctions", body: "Points where three plates meet are named by boundary types (R ridge, T trench, F transform). The ridge–ridge–ridge (RRR) junction is always stable (e.g. Afar, Galápagos region)." },
      ],
      mcqs: [
        ["EASY", "Mid-ocean ridges are", ["divergent boundaries", "convergent boundaries", "transform boundaries", "intraplate"], "A", "Spreading.", "Types"],
        ["EASY", "The San Andreas Fault is a", ["transform boundary", "divergent boundary", "subduction zone", "rift"], "A", "Strike-slip.", "Types"],
        ["MEDIUM", "The Himalaya formed at a", ["continent–continent convergent boundary", "divergent boundary", "transform boundary", "ocean–ocean boundary"], "A", "Collision.", "Types"],
        ["MEDIUM", "The Mariana Trench is an example of", ["ocean–ocean subduction", "continental rifting", "a transform fault", "a hotspot"], "A", "Deepest trench.", "Types"],
        ["HARD", "A triple junction that is stable in all geometries is", ["RRR", "TTT", "FFF", "RTF"], "A", "Ridge–ridge–ridge.", "Triple junctions"],
        ["HARD", "Transform faults connecting ridge segments are active", ["only between the offset ridge segments", "along their whole fracture zones", "nowhere", "only on land"], "A", "Wilson 1965.", "Transforms"],
      ],
    },
    "Plate motions and driving mechanisms": {
      lesson: [
        { id: "drv", type: "table", caption: "Driving forces", headers: ["Force", "Notes"], rows: [["Slab pull", "Weight of sinking slab; largest force (fast plates have subducting edges)"], ["Ridge push", "Gravitational sliding off elevated ridges"], ["Basal traction / mantle drag", "Coupling to mantle flow"], ["Trench suction", "Pulls overriding plate toward trench"]] },
        { id: "eu", type: "formula", label: "Motion on a sphere", expression: "relative velocity v = ω R sin Δ, where Δ is angular distance from the Euler pole" },
        { id: "gps", type: "callout", variant: "note", body: "Rates are measured by GPS, VLBI, magnetic anomalies and hotspot tracks; typical speeds are 1–10 cm/yr (1 cm/yr = 10 km/Myr)." },
      ],
      mcqs: [
        ["EASY", "The largest plate-driving force is generally", ["slab pull", "ridge push", "tides", "Earth's rotation"], "A", "Negative buoyancy.", "Forces"],
        ["EASY", "Typical plate speeds are", ["1–10 cm/yr", "1–10 m/yr", "1–10 mm/century", "1–10 km/yr"], "A", "Fingernail rate.", "Rates"],
        ["MEDIUM", "Relative plate velocity is zero at the", ["Euler pole", "equator", "ridge axis", "trench"], "A", "sin Δ = 0.", "Kinematics"],
        ["MEDIUM", "At 5 cm/yr, a plate moves in 10 Myr about", ["500 km", "50 km", "5000 km", "5 km"], "A", "5 × 100 km.", "Computation"],
        ["HARD", "Relative velocity is greatest at angular distance from the Euler pole of", ["90°", "0°", "45°", "180°"], "A", "sin 90° = 1.", "Kinematics"],
        ["HARD", "Plates with large subducting margins move faster, supporting the importance of", ["slab pull", "ridge push", "basal drag resisting motion", "continental area"], "A", "Forsyth and Uyeda.", "Forces"],
      ],
    },
    "Volcanism and seismicity at plate boundaries": {
      lesson: [
        { id: "v", type: "table", caption: "Magmatism by setting", headers: ["Setting", "Melting and products"], rows: [["Mid-ocean ridge", "Decompression melting → MORB basalt"], ["Subduction zone", "Flux melting by slab fluids → andesite, dacite, explosive arcs"], ["Continental rift", "Decompression; alkaline and bimodal volcanism"], ["Hotspot", "Plume decompression → OIB, flood basalts"]] },
        { id: "s", type: "text", heading: "Seismicity", body: "Shallow earthquakes occur at ridges and transforms; subduction zones host the largest megathrust events and a dipping Wadati–Benioff zone of hypocentres extending to about 700 km. Continental collisions produce broad zones of shallow to intermediate seismicity." },
      ],
      mcqs: [
        ["EASY", "Magma at mid-ocean ridges forms mainly by", ["decompression melting", "flux melting", "heat from friction", "meteorite impact"], "A", "Upwelling.", "Volcanism"],
        ["EASY", "The dipping zone of earthquakes along a subducting slab is the", ["Wadati–Benioff zone", "Moho", "transition zone", "Conrad zone"], "A", "Definition.", "Seismicity"],
        ["MEDIUM", "Arc magmas form mainly by", ["water-induced (flux) melting of the mantle wedge", "decompression at ridges", "core heat", "friction"], "A", "Slab dehydration.", "Volcanism"],
        ["MEDIUM", "The deepest earthquakes reach about", ["700 km", "70 km", "2900 km", "10 km"], "A", "Slab depth.", "Seismicity"],
        ["HARD", "The largest earthquakes (Mw ≥ 9) occur on", ["subduction megathrusts", "mid-ocean ridges", "hotspots", "continental rifts"], "A", "Large rupture area.", "Seismicity"],
        ["HARD", "Explosive volcanism at arcs is linked to", ["high viscosity and volatile content of andesitic magma", "low-silica basalt", "absence of water", "high temperature only"], "A", "Gas pressure.", "Volcanism"],
      ],
    },
    Orogenesis: {
      lesson: [
        { id: "types", type: "table", caption: "Orogen types", headers: ["Type", "Example"], rows: [["Collisional", "Himalaya–Tibet (India–Eurasia, since ≈ 50 Ma)"], ["Andean (cordilleran)", "Andes: ocean–continent subduction"], ["Accretionary", "Terrane addition (North American Cordillera)"]] },
        { id: "him", type: "text", heading: "Himalayan structure", body: "From south to north: Sub-Himalaya (Siwaliks) bounded by the Main Frontal Thrust, Lesser Himalaya above the Main Boundary Thrust, Higher (Greater) Himalaya above the Main Central Thrust, and the Tethyan Himalaya above the South Tibetan Detachment, with the Indus–Tsangpo Suture marking the collision zone. The Wilson cycle links ocean opening, subduction and collision." },
      ],
      mcqs: [
        ["EASY", "The Himalaya formed by collision of India with", ["Eurasia", "Africa", "Australia", "Antarctica"], "A", "≈ 50 Ma.", "Himalaya"],
        ["EASY", "Mountain building is called", ["orogenesis", "epeirogenesis", "diagenesis", "pedogenesis"], "A", "Definition.", "Concepts"],
        ["MEDIUM", "The Siwaliks belong to the", ["Sub-Himalaya", "Higher Himalaya", "Tethyan Himalaya", "Trans-Himalaya"], "A", "Foreland.", "Himalaya"],
        ["MEDIUM", "The Andes are an example of an", ["ocean–continent (Andean) orogen", "continental collision", "rift", "hotspot chain"], "A", "Subduction.", "Types"],
        ["HARD", "The thrust separating Lesser and Higher Himalaya is the", ["Main Central Thrust", "Main Boundary Thrust", "Main Frontal Thrust", "South Tibetan Detachment"], "A", "MCT.", "Himalaya"],
        ["HARD", "The Wilson cycle describes", ["opening and closing of ocean basins", "glacial cycles", "sunspot cycles", "sea-level cycles only"], "A", "Tuzo Wilson.", "Concepts"],
      ],
    },
    "Sea-floor spreading, magnetic anomalies and paleomagnetism": {
      lesson: [
        { id: "hist", type: "text", heading: "Evidence", body: "Harry Hess (1962) proposed sea-floor spreading. Vine–Matthews–Morley (1963) explained symmetric magnetic stripes parallel to ridges as new crust recording reversals of the geomagnetic field. Ocean-floor age increases away from ridges, sediment thickens with age, and heat flow decreases." },
        { id: "pm", type: "table", caption: "Paleomagnetism", headers: ["Concept", "Use"], rows: [["Remanent magnetisation", "Rocks record the field when they form (TRM, DRM)"], ["Inclination", "tan I = 2 tan λ gives paleolatitude"], ["Apparent polar wander paths", "Continents moved relative to the pole"], ["Reversal timescale", "Dates ocean floor by stripe pattern"]] },
        { id: "rate", type: "callout", variant: "note", body: "Spreading rates: slow (Mid-Atlantic Ridge ≈ 2–5 cm/yr full rate) to fast (East Pacific Rise > 10 cm/yr). Half-rate is the speed of each plate away from the ridge." },
      ],
      mcqs: [
        ["EASY", "Sea-floor spreading was proposed by", ["Harry Hess", "Alfred Wegener", "Tuzo Wilson", "Inge Lehmann"], "A", "1962.", "History"],
        ["EASY", "Ocean-floor age near a ridge is", ["youngest at the axis", "oldest at the axis", "uniform", "random"], "A", "New crust.", "Evidence"],
        ["MEDIUM", "Symmetric magnetic stripes were explained by", ["Vine, Matthews and Morley", "Hess and Dietz", "McKenzie and Parker", "Wilson and Morgan"], "A", "1963.", "Evidence"],
        ["MEDIUM", "Paleolatitude is obtained from magnetic inclination using", ["tan I = 2 tan λ", "sin I = λ", "I = 2λ", "cos I = tan λ"], "A", "Dipole formula.", "Paleomagnetism"],
        ["HARD", "An anomaly 300 km from the ridge with half-rate 3 cm/yr is about", ["10 Myr old", "100 Myr old", "1 Myr old", "5 Myr old"], "A", "300 km/(30 km/Myr).", "Computation"],
        ["HARD", "A fast-spreading ridge is the", ["East Pacific Rise", "Mid-Atlantic Ridge", "Southwest Indian Ridge", "Gakkel Ridge"], "A", "> 10 cm/yr.", "Rates"],
      ],
    },
    "Back-arc basins": {
      lesson: [
        { id: "def", type: "text", heading: "Formation", body: "Back-arc basins open by extension behind volcanic arcs, typically when the subducting slab rolls back (trench retreat), stretching the overriding plate and sometimes producing new oceanic crust by spreading. Examples: Mariana Trough, Lau Basin, Sea of Japan, Okinawa Trough." },
        { id: "types", type: "table", caption: "Subduction styles (Uyeda)", headers: ["Style", "Character"], rows: [["Mariana-type", "Old, dense, steep slab; weak coupling; back-arc extension"], ["Chilean-type", "Young, buoyant, shallow slab; strong coupling; compression and great earthquakes"]] },
      ],
      mcqs: [
        ["EASY", "Back-arc basins form by", ["extension behind a volcanic arc", "continental collision", "hotspot volcanism", "glacial erosion"], "A", "Definition.", "Formation"],
        ["EASY", "An example of a back-arc basin is the", ["Mariana Trough", "Red Sea", "Gulf of California only", "Bay of Bengal"], "A", "Western Pacific.", "Examples"],
        ["MEDIUM", "Slab rollback causes", ["trench retreat and extension of the overriding plate", "compression of the arc", "ridge push", "continental collision"], "A", "Mechanism.", "Formation"],
        ["MEDIUM", "Mariana-type subduction involves", ["old dense steeply dipping slabs", "young buoyant shallow slabs", "no slab", "continental slabs"], "A", "Uyeda.", "Styles"],
        ["HARD", "Chilean-type subduction is associated with", ["strong coupling and great earthquakes", "back-arc spreading", "weak coupling", "no earthquakes"], "A", "Compression.", "Styles"],
        ["HARD", "The Sea of Japan is interpreted as a", ["back-arc basin", "foreland basin", "rift basin on a passive margin", "cratonic basin"], "A", "Miocene opening.", "Examples"],
      ],
    },
    "Continental rifting, mantle plumes and hotspots": {
      lesson: [
        { id: "rift", type: "text", heading: "Rifting", body: "Continental rifts thin the lithosphere by extension (East African Rift, Rhine Graben, Baikal); successful rifts evolve into young oceans (Red Sea) and passive margins. Failed arms of triple junctions form aulacogens." },
        { id: "hs", type: "table", caption: "Plumes and hotspots", headers: ["Example", "Notes"], rows: [["Hawaii–Emperor chain", "Age progression; bend at ≈ 47 Ma records change in plate motion"], ["Réunion hotspot", "Deccan Traps (≈ 66 Ma)"], ["Kerguelen hotspot", "Rajmahal Traps (≈ 117 Ma), Ninetyeast Ridge"], ["Iceland", "Plume beneath a ridge"], ["Yellowstone", "Continental hotspot"]] },
        { id: "conc", type: "callout", variant: "note", body: "Wilson (1963) proposed hotspots; Morgan (1971) proposed deep mantle plumes. Hotspot track ages give absolute plate velocities." },
      ],
      mcqs: [
        ["EASY", "The East African Rift is an example of", ["continental rifting", "subduction", "transform faulting", "collision"], "A", "Divergence.", "Rifting"],
        ["EASY", "The Deccan Traps are linked to the", ["Réunion hotspot", "Hawaiian hotspot", "Kerguelen hotspot", "Iceland plume"], "A", "≈ 66 Ma.", "Hotspots"],
        ["MEDIUM", "The Rajmahal Traps are associated with the", ["Kerguelen plume", "Réunion plume", "Afar plume", "Tristan plume"], "A", "≈ 117 Ma.", "Hotspots"],
        ["MEDIUM", "A failed rift arm extending into a continent is an", ["aulacogen", "ophiolite", "accretionary prism", "back-arc basin"], "A", "Definition.", "Rifting"],
        ["HARD", "Islands 2000 km apart along a hotspot track with an age difference of 40 Myr imply a plate speed of", ["5 cm/yr", "50 cm/yr", "0.5 cm/yr", "2 cm/yr"], "A", "2000 km/40 Myr.", "Computation"],
        ["HARD", "The bend in the Hawaii–Emperor chain at ≈ 47 Ma is usually attributed to", ["a change in Pacific plate motion (with possible plume drift)", "a polarity reversal", "collision with India", "glaciation"], "A", "Track geometry.", "Hotspots"],
      ],
    },
    "Numerical problems on plate motions": {
      lesson: [
        { id: "conv", type: "formula", label: "Useful relations", expression: "1 cm/yr = 10 km/Myr;  v = distance/age;  full spreading rate = 2 × half-rate (symmetric);  v = ωR sin Δ" },
        { id: "ex", type: "example", title: "Spreading rate", question: "A magnetic anomaly of age 20 Myr lies 400 km from the ridge axis.", steps: ["Half-rate = 400 km/20 Myr = 20 km/Myr = 2 cm/yr", "Full rate = 4 cm/yr"], answer: "Half-rate 2 cm/yr, full rate 4 cm/yr" },
        { id: "ex2", type: "example", title: "Euler rotation", question: "ω = 1°/Myr, R = 6371 km, Δ = 90°.", steps: ["ω = 0.01745 rad/Myr", "v = 0.01745 × 6371 ≈ 111 km/Myr"], answer: "≈ 11 cm/yr" },
      ],
      mcqs: [
        ["EASY", "1 cm/yr is equivalent to", ["10 km/Myr", "1 km/Myr", "100 km/Myr", "0.1 km/Myr"], "A", "Unit conversion.", "Units"],
        ["EASY", "Full spreading rate for symmetric spreading equals", ["twice the half-rate", "the half-rate", "half the half-rate", "zero"], "A", "Both plates.", "Spreading"],
        ["MEDIUM", "An anomaly 400 km from the ridge aged 20 Myr gives a half-rate of", ["2 cm/yr", "4 cm/yr", "20 cm/yr", "0.2 cm/yr"], "A", "20 km/Myr.", "Spreading"],
        ["MEDIUM", "At 4 cm/yr, an ocean 2000 km wide opens in", ["50 Myr", "500 Myr", "5 Myr", "20 Myr"], "A", "2000/40.", "Spreading"],
        ["HARD", "With ω = 1°/Myr at 90° from the Euler pole, plate speed is about", ["11 cm/yr", "1 cm/yr", "111 cm/yr", "5 cm/yr"], "A", "111 km/Myr.", "Euler"],
        ["HARD", "At 30° from the Euler pole (ω = 1°/Myr), speed is about", ["5.6 cm/yr", "11 cm/yr", "9.6 cm/yr", "2.8 cm/yr"], "A", "× sin 30°.", "Euler"],
      ],
    },
  },

  "Earth Surface Processes": {
    "Hillslope and fluvial landforms": {
      lesson: [
        { id: "hs", type: "text", heading: "Hillslopes", body: "Mass wasting moves material downslope by creep, falls, slides (rotational slumps, translational slides), flows (debris flows, earthflows) and avalanches, controlled by slope angle, material strength, water and vegetation. Loose dry material rests at its angle of repose (≈ 30–35°)." },
        { id: "fl", type: "table", caption: "Fluvial landforms", headers: ["Landform", "Process"], rows: [["V-shaped valleys, gorges", "Downcutting"], ["Meanders, oxbow lakes", "Lateral erosion and cutoff"], ["Floodplains, natural levees", "Overbank deposition"], ["Terraces", "Renewed incision"], ["Alluvial fans", "Deposition at mountain fronts"], ["Deltas", "Deposition at river mouths (bird-foot, arcuate, cuspate)"]] },
        { id: "dr", type: "callout", variant: "note", body: "Drainage patterns reflect geology: dendritic (uniform rocks), trellis (folded strata), radial (domes, volcanoes), rectangular (jointed rocks). The Hjulström curve relates flow velocity to erosion, transport and deposition by grain size." },
      ],
      mcqs: [
        ["EASY", "A cut-off meander forms an", ["oxbow lake", "esker", "cirque", "tombolo"], "A", "Fluvial.", "Fluvial"],
        ["EASY", "Slow downslope movement of soil is", ["creep", "rockfall", "debris flow", "avalanche"], "A", "Mass wasting.", "Hillslopes"],
        ["MEDIUM", "A drainage pattern radiating from a volcano is", ["radial", "dendritic", "trellis", "rectangular"], "A", "Pattern.", "Drainage"],
        ["MEDIUM", "Trellis drainage develops on", ["folded alternating strata", "uniform granite", "domes", "flat plains"], "A", "Structural control.", "Drainage"],
        ["HARD", "The Hjulström curve shows that the easiest grains to erode are", ["fine to medium sand", "clay", "boulders", "silt-sized cohesive mud"], "A", "Cohesion of fines.", "Fluvial"],
        ["HARD", "Paired river terraces typically indicate", ["renewed incision after aggradation", "glaciation", "coastal deposition", "volcanism"], "A", "Base-level change.", "Fluvial"],
      ],
    },
    "Aeolian, glacial and coastal landforms": {
      lesson: [
        { id: "ae", type: "table", caption: "Aeolian", headers: ["Feature", "Notes"], rows: [["Barchan dunes", "Crescentic; horns point downwind; limited sand"], ["Parabolic dunes", "Horns point upwind; vegetated"], ["Seif (longitudinal)", "Parallel to wind"], ["Yardangs, ventifacts", "Wind abrasion"], ["Loess", "Wind-blown silt deposits"]] },
        { id: "gl", type: "table", caption: "Glacial", headers: ["Feature", "Notes"], rows: [["U-shaped valleys, cirques, arêtes, horns, hanging valleys", "Erosion"], ["Moraines, drumlins (blunt end upglacier), eskers, kames, outwash plains", "Deposition"], ["Fjords", "Drowned glacial valleys"]] },
        { id: "co", type: "text", heading: "Coastal", body: "Erosional: cliffs, wave-cut platforms, caves, arches, stacks. Depositional: beaches, spits, bars, tombolos (linking islands), barrier islands and lagoons. Emergent coasts show raised beaches; submergent coasts show rias and fjords." },
      ],
      mcqs: [
        ["EASY", "U-shaped valleys are formed by", ["glaciers", "rivers", "wind", "waves"], "A", "Glacial erosion.", "Glacial"],
        ["EASY", "The horns of a barchan dune point", ["downwind", "upwind", "vertically", "randomly"], "A", "Crescent.", "Aeolian"],
        ["MEDIUM", "A sand bar connecting an island to the mainland is a", ["tombolo", "spit", "stack", "esker"], "A", "Coastal.", "Coastal"],
        ["MEDIUM", "A sinuous ridge of sand and gravel deposited by subglacial streams is an", ["esker", "drumlin", "moraine", "kame terrace"], "A", "Glaciofluvial.", "Glacial"],
        ["HARD", "Drumlins have their steeper, blunt end facing", ["up-glacier (stoss)", "down-glacier", "sideways", "up-slope of valley"], "A", "Ice flow.", "Glacial"],
        ["HARD", "Parabolic dunes differ from barchans in that their horns point", ["upwind and are anchored by vegetation", "downwind", "nowhere", "parallel to wind only"], "A", "Vegetation.", "Aeolian"],
      ],
    },
    "Volcanic landforms": {
      lesson: [
        { id: "tab", type: "table", caption: "Volcano types", headers: ["Type", "Character"], rows: [["Shield volcano", "Fluid basaltic lava, gentle slopes (Mauna Loa)"], ["Stratovolcano (composite)", "Alternating lava and pyroclastics, steep; andesitic (Fuji)"], ["Cinder (scoria) cone", "Small, steep, short-lived"], ["Lava dome", "Viscous dacite/rhyolite"], ["Caldera", "Collapse after large eruptions (Toba, Crater Lake)"], ["Flood basalt plateau", "Fissure eruptions (Deccan Traps)"], ["Maar", "Phreatomagmatic crater"]] },
        { id: "vei", type: "callout", variant: "note", body: "Explosivity depends on magma viscosity and gas content; the Volcanic Explosivity Index (VEI 0–8) is logarithmic in erupted volume. Columnar jointing forms as thick lava cools and contracts." },
      ],
      mcqs: [
        ["EASY", "Mauna Loa is a", ["shield volcano", "stratovolcano", "cinder cone", "lava dome"], "A", "Basaltic.", "Types"],
        ["EASY", "A large depression formed by collapse after an eruption is a", ["caldera", "crater lake only", "maar", "dyke"], "A", "Definition.", "Types"],
        ["MEDIUM", "Mount Fuji is an example of a", ["stratovolcano", "shield volcano", "flood basalt", "cinder cone"], "A", "Composite.", "Types"],
        ["MEDIUM", "The Deccan Traps are", ["flood basalts from fissure eruptions", "a stratovolcano", "a caldera", "lava domes"], "A", "Plateau.", "Types"],
        ["HARD", "Hexagonal columns in thick lava flows result from", ["thermal contraction during cooling", "wind erosion", "folding", "crystal growth only"], "A", "Columnar jointing.", "Features"],
        ["HARD", "The VEI scale is based mainly on", ["erupted volume and plume height", "lava temperature", "number of deaths", "magma composition"], "A", "Logarithmic.", "Explosivity"],
      ],
    },
  },

  "Basic Structural Geology": {
    "Stress, strain, Mohr's circle and material response": {
      lesson: [
        { id: "f", type: "formula", label: "Stress on a plane (θ between plane normal and σ₁)", expression: "σn = (σ₁ + σ₃)/2 + (σ₁ − σ₃)/2·cos 2θ;  τ = (σ₁ − σ₃)/2·sin 2θ" },
        { id: "ex", type: "example", title: "Mohr's circle", question: "σ₁ = 100 MPa, σ₃ = 40 MPa, θ = 30°.", steps: ["Centre 70, radius 30", "σn = 70 + 30 cos 60° = 85 MPa; τ = 30 sin 60° ≈ 26 MPa"], answer: "σn = 85 MPa, τ ≈ 26 MPa" },
        { id: "and", type: "table", caption: "Anderson's fault classes", headers: ["Fault", "Vertical stress"], rows: [["Normal", "σ₁ vertical"], ["Thrust (reverse)", "σ₃ vertical"], ["Strike-slip", "σ₂ vertical"]] },
        { id: "resp", type: "callout", variant: "note", body: "Material response: elastic (recoverable, Hooke's law), viscous (strain rate ∝ stress), plastic (permanent above yield). Maximum shear stress acts on planes at 45° to σ₁." },
      ],
      mcqs: [
        ["EASY", "Maximum shear stress acts on planes inclined to σ₁ at", ["45°", "0°", "90°", "30°"], "A", "sin 2θ = 1.", "Mohr"],
        ["EASY", "In Anderson's theory, normal faults form when the vertical stress is", ["σ₁", "σ₃", "σ₂", "zero"], "A", "Gravity-dominated.", "Anderson"],
        ["MEDIUM", "With σ₁ = 100 and σ₃ = 40 MPa, the radius of Mohr's circle is", ["30 MPa", "70 MPa", "60 MPa", "140 MPa"], "A", "(σ₁ − σ₃)/2.", "Mohr"],
        ["MEDIUM", "On a plane with θ = 30° in that case, σn is", ["85 MPa", "70 MPa", "55 MPa", "100 MPa"], "A", "70 + 15.", "Mohr"],
        ["HARD", "Thrust faults form when the vertical principal stress is", ["σ₃", "σ₁", "σ₂", "equal to σ₁"], "A", "Horizontal compression.", "Anderson"],
        ["HARD", "Deformation in which strain rate is proportional to stress is", ["viscous", "elastic", "brittle", "perfectly plastic"], "A", "Newtonian.", "Response"],
      ],
    },
    "Brittle and ductile deformation": {
      lesson: [
        { id: "def", type: "text", heading: "Regimes", body: "Brittle deformation produces fractures and faults by loss of cohesion (cataclasis), favoured by low temperature and pressure, high strain rate and high fluid pressure. Ductile deformation produces folds, foliations and mylonites by crystal-plastic mechanisms (dislocation creep, diffusion creep), favoured by high temperature and low strain rate. The brittle–ductile transition in quartz-rich continental crust lies at about 10–15 km (≈ 300 °C)." },
        { id: "law", type: "table", caption: "Related concepts", headers: ["Concept", "Meaning"], rows: [["Byerlee's law", "Frictional strength of rocks largely independent of rock type"], ["Effective stress", "σ′ = σ − Pf; high pore pressure promotes failure"], ["Fault rocks", "Breccia, gouge, cataclasite (brittle); mylonite (ductile)"]] },
      ],
      mcqs: [
        ["EASY", "Folds and mylonites are products of", ["ductile deformation", "brittle deformation", "weathering", "sedimentation"], "A", "Plastic flow.", "Regimes"],
        ["EASY", "Increasing temperature favours", ["ductile behaviour", "brittle behaviour", "no deformation", "cementation"], "A", "Thermally activated creep.", "Controls"],
        ["MEDIUM", "The brittle–ductile transition in quartz-rich crust is at about", ["10–15 km", "1 km", "100 km", "400 km"], "A", "≈ 300 °C.", "Regimes"],
        ["MEDIUM", "High pore-fluid pressure promotes failure by", ["reducing effective normal stress", "increasing friction", "raising temperature", "removing shear stress"], "A", "σ − Pf.", "Controls"],
        ["HARD", "Byerlee's law states that rock friction is", ["largely independent of rock type", "zero at depth", "dependent only on grain size", "highest for clays"], "A", "μ ≈ 0.6–0.85.", "Concepts"],
        ["HARD", "A fine-grained foliated fault rock formed by crystal-plastic deformation is a", ["mylonite", "breccia", "gouge", "pseudotachylite"], "A", "Ductile shear zones.", "Fault rocks"],
      ],
    },
    "Classification of folds and faults": {
      lesson: [
        { id: "fo", type: "table", caption: "Folds", headers: ["Basis", "Classes"], rows: [["Age of core rocks", "Anticline (older core), syncline (younger core); antiform/synform by shape"], ["Interlimb angle", "Gentle 180–120°, open 120–70°, close 70–30°, tight 30–0°, isoclinal 0°"], ["Axial plane attitude", "Upright, inclined, overturned, recumbent"], ["Layer geometry", "Parallel (concentric) vs similar; Ramsay dip-isogon classes 1A–3"]] },
        { id: "fa", type: "table", caption: "Faults", headers: ["Type", "Motion"], rows: [["Normal", "Hanging wall down; extension"], ["Reverse / thrust", "Hanging wall up; thrust if dip < 45° (typically ≤ 30°)"], ["Strike-slip", "Horizontal; dextral (right-lateral) or sinistral"], ["Oblique-slip", "Combined"], ["Horst and graben", "Uplifted and down-dropped blocks between normal faults"], ["Listric", "Curved, flattening with depth"]] },
      ],
      mcqs: [
        ["EASY", "A fold with older rocks in its core is an", ["anticline", "syncline", "monocline", "synform"], "A", "Stratigraphic definition.", "Folds"],
        ["EASY", "A fault where the hanging wall moves down is", ["normal", "reverse", "thrust", "strike-slip"], "A", "Extension.", "Faults"],
        ["MEDIUM", "A fold with an interlimb angle of 20° is", ["tight", "open", "gentle", "isoclinal"], "A", "30–0°.", "Folds"],
        ["MEDIUM", "A fold with a nearly horizontal axial plane is", ["recumbent", "upright", "inclined", "chevron"], "A", "Axial plane.", "Folds"],
        ["HARD", "A down-dropped block bounded by normal faults is a", ["graben", "horst", "nappe", "klippe"], "A", "Rift.", "Faults"],
        ["HARD", "In Ramsay's classification, similar folds belong to class", ["2", "1B", "3", "1C"], "A", "Parallel isogons.", "Folds"],
      ],
    },
  },

  "Minerals and Rocks": {
    "Silicate structures and rock-forming minerals": {
      lesson: [
        { id: "tab", type: "table", caption: "Silicate classes", headers: ["Class", "Si:O", "Examples"], rows: [["Nesosilicates (isolated)", "1:4", "Olivine, garnet, zircon"], ["Sorosilicates (pairs)", "2:7", "Epidote"], ["Cyclosilicates (rings)", "1:3", "Beryl, tourmaline"], ["Inosilicates, single chain", "1:3", "Pyroxenes (cleavage ≈ 87°/93°)"], ["Inosilicates, double chain", "4:11", "Amphiboles (cleavage ≈ 56°/124°)"], ["Phyllosilicates (sheets)", "2:5", "Micas, clays, chlorite"], ["Tectosilicates (frameworks)", "1:2", "Quartz, feldspars, zeolites"]] },
        { id: "mohs", type: "callout", variant: "note", body: "Mohs hardness: talc 1, gypsum 2, calcite 3, fluorite 4, apatite 5, orthoclase 6, quartz 7, topaz 8, corundum 9, diamond 10." },
      ],
      mcqs: [
        ["EASY", "Quartz and feldspar are", ["tectosilicates", "nesosilicates", "phyllosilicates", "inosilicates"], "A", "Frameworks.", "Classes"],
        ["EASY", "On Mohs' scale, quartz has hardness", ["7", "6", "5", "8"], "A", "Scale.", "Properties"],
        ["MEDIUM", "Olivine is a", ["nesosilicate", "tectosilicate", "phyllosilicate", "cyclosilicate"], "A", "Isolated tetrahedra.", "Classes"],
        ["MEDIUM", "Amphiboles are distinguished from pyroxenes by cleavage angles of about", ["56° and 124°", "87° and 93°", "60° and 120°", "90° only"], "A", "Double chains.", "Properties"],
        ["HARD", "The Si:O ratio of double-chain silicates is", ["4:11", "1:3", "2:5", "1:2"], "A", "Amphibole.", "Classes"],
        ["HARD", "Micas show perfect basal cleavage because they are", ["sheet silicates", "framework silicates", "chain silicates", "ring silicates"], "A", "Weak interlayer bonds.", "Properties"],
      ],
    },
    "Igneous rocks: composition and formation": {
      lesson: [
        { id: "cls", type: "table", caption: "Silica classification", headers: ["Group (SiO₂ wt%)", "Plutonic", "Volcanic"], rows: [["Felsic (> 63)", "Granite", "Rhyolite"], ["Intermediate (52–63)", "Diorite", "Andesite"], ["Mafic (45–52)", "Gabbro", "Basalt"], ["Ultramafic (< 45)", "Peridotite", "Komatiite"]] },
        { id: "form", type: "text", heading: "Formation", body: "Magmas form by decompression, flux (water) or heating; they crystallise slowly at depth (coarse-grained plutonic rocks: batholiths, stocks, sills, dykes) or rapidly at the surface (fine-grained or glassy volcanic rocks). Bowen's reaction series describes the crystallisation order from olivine and Ca-plagioclase to quartz and K-feldspar." },
      ],
      mcqs: [
        ["EASY", "Basalt is the volcanic equivalent of", ["gabbro", "granite", "diorite", "peridotite"], "A", "Mafic.", "Classification"],
        ["EASY", "Coarse grain size in igneous rocks indicates", ["slow cooling at depth", "rapid cooling", "metamorphism", "weathering"], "A", "Crystal growth.", "Formation"],
        ["MEDIUM", "An igneous rock with 60% SiO₂ is", ["intermediate", "felsic", "mafic", "ultramafic"], "A", "52–63%.", "Classification"],
        ["MEDIUM", "The first minerals to crystallise in Bowen's discontinuous series are", ["olivine", "quartz", "biotite", "K-feldspar"], "A", "Highest temperature.", "Formation"],
        ["HARD", "Komatiites are", ["ultramafic lavas, mainly Archaean", "felsic plutons", "metamorphic rocks", "sediments"], "A", "Hot early mantle.", "Classification"],
        ["HARD", "A tabular intrusion parallel to bedding is a", ["sill", "dyke", "batholith", "laccolith stock"], "A", "Concordant.", "Formation"],
      ],
    },
    "Sedimentary rocks: composition and formation": {
      lesson: [
        { id: "cls", type: "table", caption: "Types", headers: ["Group", "Examples"], rows: [["Clastic (siliciclastic)", "Conglomerate, breccia, sandstone, siltstone, shale"], ["Chemical / biochemical", "Limestone, dolostone, evaporites (gypsum, halite), chert"], ["Organic", "Coal"]] },
        { id: "size", type: "formula", label: "Wentworth grain sizes", expression: "gravel > 2 mm;  sand 1/16–2 mm;  silt 1/256–1/16 mm;  clay < 1/256 mm" },
        { id: "proc", type: "text", heading: "Processes", body: "Weathering produces sediment that is eroded, transported and deposited; diagenesis (compaction, cementation by silica, calcite or iron oxides, recrystallisation) lithifies it. Textures (size, sorting, rounding) and structures (bedding, cross-bedding, ripple marks, mud cracks) record the depositional environment." },
      ],
      mcqs: [
        ["EASY", "Sandstone grains range from", ["1/16 to 2 mm", "< 1/256 mm", "2 to 64 mm", "1/256 to 1/16 mm"], "A", "Wentworth.", "Grain size"],
        ["EASY", "Coal is an", ["organic sedimentary rock", "igneous rock", "metamorphic rock", "evaporite"], "A", "Plant matter.", "Types"],
        ["MEDIUM", "Gypsum and halite are", ["evaporites", "clastic rocks", "carbonates", "cherts"], "A", "Evaporation.", "Types"],
        ["MEDIUM", "The processes that convert sediment into rock are", ["compaction and cementation", "melting", "metamorphism", "weathering"], "A", "Diagenesis.", "Processes"],
        ["HARD", "A conglomerate differs from a breccia in having", ["rounded clasts", "angular clasts", "fine grains", "no matrix"], "A", "Transport.", "Types"],
        ["HARD", "Mud cracks indicate", ["exposure and drying of muddy sediment", "deep marine deposition", "glacial deposition", "volcanic ash"], "A", "Subaerial.", "Structures"],
      ],
    },
    "Metamorphic rocks: composition and formation": {
      lesson: [
        { id: "types", type: "table", caption: "Types of metamorphism", headers: ["Type", "Setting"], rows: [["Contact", "Around intrusions (hornfels)"], ["Regional", "Orogenic belts, high P and T"], ["Dynamic", "Fault zones (mylonite)"], ["Burial", "Deep basins"], ["Hydrothermal", "Hot fluids near ridges"]] },
        { id: "rx", type: "table", caption: "Rocks", headers: ["Protolith", "Metamorphic rock"], rows: [["Shale", "Slate → phyllite → schist → gneiss"], ["Limestone", "Marble"], ["Sandstone", "Quartzite"], ["Basalt", "Greenschist → amphibolite → granulite / eclogite"]] },
        { id: "bar", type: "callout", variant: "note", body: "Barrovian index minerals with increasing grade in pelites: chlorite, biotite, garnet, staurolite, kyanite, sillimanite." },
      ],
      mcqs: [
        ["EASY", "Marble forms from", ["limestone", "sandstone", "shale", "granite"], "A", "Recrystallised calcite.", "Rocks"],
        ["EASY", "Quartzite forms from", ["sandstone", "limestone", "basalt", "shale"], "A", "Quartz.", "Rocks"],
        ["MEDIUM", "Hornfels is typical of", ["contact metamorphism", "regional metamorphism", "dynamic metamorphism", "burial"], "A", "Thermal.", "Types"],
        ["MEDIUM", "Increasing metamorphic grade of shale gives the sequence", ["slate, phyllite, schist, gneiss", "gneiss, schist, slate", "marble, quartzite", "phyllite, slate, gneiss"], "A", "Foliation develops.", "Rocks"],
        ["HARD", "The Barrovian index mineral that appears after garnet is", ["staurolite", "chlorite", "biotite", "sillimanite"], "A", "Sequence.", "Index minerals"],
        ["HARD", "Eclogite forms from basalt under", ["high-pressure metamorphism", "low-pressure contact metamorphism", "weathering", "diagenesis"], "A", "Garnet + omphacite.", "Rocks"],
      ],
    },
  },
};
