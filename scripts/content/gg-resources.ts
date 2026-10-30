// GG · Stratigraphy, Resource Geology, Engineering Geology, Hydrogeology and Remote Sensing and GIS topics not shared
// with other branches: lessons and practice MCQs (original content). Keyed by subject, then topic, exactly as in
// db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const GG_RESOURCES: Record<string, Record<string, TopicContent>> = {
  Stratigraphy: {
    "Principles of stratigraphy and correlation": {
      lesson: [
        { id: "cor", type: "table", caption: "Correlation methods", headers: ["Method", "Basis"], rows: [["Lithological", "Similar rock types and sequences (may be diachronous)"], ["Biostratigraphic", "Index fossils: short range, wide distribution, abundant, easily identified"], ["Chronostratigraphic", "Time-equivalent surfaces; GSSPs ('golden spikes') define stage boundaries"], ["Marker beds", "Volcanic ash, bentonites, key beds"], ["Magnetostratigraphy", "Polarity chrons (e.g. Brunhes–Matuyama at 0.78 Ma)"], ["Chemostratigraphy", "Isotopic and elemental trends"]] },
        { id: "dia", type: "text", heading: "Diachronism", body: "Lithological boundaries often cross time lines because environments migrate (a transgressive beach sand is younger landward). Hence lithostratigraphic correlation must be checked against biostratigraphic or chronostratigraphic control, as in correlating Gondwana and Vindhyan successions across Indian basins." },
      ],
      mcqs: [
        ["EASY", "A good index fossil has", ["short range and wide distribution", "long range and local distribution", "rare occurrence", "only freshwater habit"], "A", "Criteria.", "Biostratigraphy"],
        ["EASY", "Stage boundaries are defined by", ["GSSPs (golden spikes)", "formation names", "rock colour", "thickness"], "A", "ICS.", "Chronostratigraphy"],
        ["MEDIUM", "A volcanic ash bed is valuable for correlation because it is", ["deposited almost instantaneously over a wide area", "always thick", "fossiliferous", "magnetic"], "A", "Isochronous.", "Marker beds"],
        ["MEDIUM", "A transgressive sandstone body is typically", ["diachronous", "isochronous", "unconformable", "metamorphic"], "A", "Migrating shoreline.", "Diachronism"],
        ["HARD", "The Brunhes–Matuyama reversal occurred about", ["0.78 Ma", "2.58 Ma", "66 Ma", "11.7 ka"], "A", "Magnetostratigraphy.", "Magnetostratigraphy"],
        ["HARD", "Correlation using trends in δ¹³C is an example of", ["chemostratigraphy", "lithostratigraphy", "biostratigraphy", "sequence stratigraphy"], "A", "Geochemical.", "Methods"],
      ],
    },
    "Lithostratigraphy, biostratigraphy and chronostratigraphy": {
      lesson: [
        { id: "bz", type: "table", caption: "Biozones", headers: ["Zone", "Definition"], rows: [["Taxon range zone", "Total range of one taxon (FAD to LAD)"], ["Concurrent range zone", "Overlap of two taxa's ranges"], ["Interval zone", "Between two biohorizons"], ["Assemblage zone", "Characteristic fossil association"], ["Abundance (acme) zone", "Peak abundance of a taxon"]] },
        { id: "q", type: "text", heading: "Quantitative approaches", body: "Graphic correlation (Shaw, 1964) plots first and last appearance datums of two sections against each other; the line of correlation gives relative rates. Probabilistic methods — ranking and scaling (RASC), unitary associations and constrained optimisation — handle inconsistent range data. Statistical treatment accounts for incomplete preservation and sampling." },
      ],
      mcqs: [
        ["EASY", "FAD and LAD stand for", ["first and last appearance datums", "fossil and lithology data", "facies and lithofacies division", "first and last age dates"], "A", "Biohorizons.", "Biozones"],
        ["EASY", "A zone defined by the overlap of two taxa is a", ["concurrent range zone", "taxon range zone", "acme zone", "assemblage zone"], "A", "Definition.", "Biozones"],
        ["MEDIUM", "Graphic correlation was introduced by", ["Shaw", "Walther", "Vail", "Sloss"], "A", "1964.", "Quantitative"],
        ["MEDIUM", "An acme zone is based on", ["peak abundance of a taxon", "total range", "overlap of ranges", "rock type"], "A", "Abundance.", "Biozones"],
        ["HARD", "RASC is a method of", ["ranking and scaling biostratigraphic events", "radiometric dating", "seismic processing", "sequence stratigraphy"], "A", "Probabilistic.", "Quantitative"],
        ["HARD", "A change in slope of the line of correlation in graphic correlation indicates", ["a change in relative sedimentation rate", "an error in fossils", "a fault always", "metamorphism"], "A", "Rate ratio.", "Quantitative"],
      ],
    },
    "Isotope stratigraphy": {
      lesson: [
        { id: "tab", type: "table", caption: "Isotope tools", headers: ["Isotope system", "Application"], rows: [["δ¹⁸O of foraminifera", "Marine isotope stages; ice volume and temperature"], ["δ¹³C excursions", "Global carbon-cycle events (e.g. negative excursion at the PETM, ≈ 56 Ma)"], ["⁸⁷Sr/⁸⁶Sr of marine carbonates", "Dating and correlation using the seawater Sr curve (steep Cenozoic rise)"], ["Os isotopes", "Weathering and impact signals"]] },
        { id: "note", type: "callout", variant: "note", body: "Isotope stratigraphy needs well-preserved, unaltered material and is most precise where the isotope curve changes steeply." },
      ],
      mcqs: [
        ["EASY", "Marine isotope stages are defined mainly using", ["δ¹⁸O of foraminifera", "⁸⁷Sr/⁸⁶Sr", "radiocarbon", "K–Ar"], "A", "Ice volume.", "Oxygen"],
        ["EASY", "The PETM is marked by a", ["negative δ¹³C excursion", "positive δ¹⁸O shift only", "magnetic reversal", "iridium layer"], "A", "Light carbon release.", "Carbon"],
        ["MEDIUM", "Sr-isotope stratigraphy dates marine carbonates by comparison with", ["the seawater ⁸⁷Sr/⁸⁶Sr curve", "a radiocarbon curve", "a polarity scale", "a sea-level curve"], "A", "Reference curve.", "Strontium"],
        ["MEDIUM", "Sr-isotope dating is most precise where the curve", ["changes steeply with time", "is flat", "reverses", "is unknown"], "A", "Resolution.", "Strontium"],
        ["HARD", "Diagenetic alteration is a concern in isotope stratigraphy because it", ["resets original isotope ratios", "adds fossils", "removes bedding", "creates unconformities"], "A", "Preservation.", "Quality"],
        ["HARD", "Os isotopes are useful for detecting", ["weathering changes and extraterrestrial impacts", "metamorphic grade", "porosity", "palaeocurrents"], "A", "Meteoritic Os.", "Osmium"],
      ],
    },
    "Sequence stratigraphy": {
      lesson: [
        { id: "con", type: "text", heading: "Concepts", body: "Accommodation (space for sediment) is controlled by eustasy and subsidence; stacking reflects the balance of accommodation and sediment supply: progradational (supply > accommodation), aggradational (balanced) and retrogradational (accommodation > supply). A depositional sequence is bounded by unconformities and their correlative conformities (Exxon/Vail)." },
        { id: "st", type: "table", caption: "Systems tracts and surfaces", headers: ["Element", "Character"], rows: [["Sequence boundary (SB)", "Subaerial unconformity from relative sea-level fall; incised valleys"], ["Lowstand systems tract (LST)", "Basin-floor fans, slope wedges"], ["Transgressive surface", "First flooding surface"], ["Transgressive systems tract (TST)", "Retrogradational parasequences"], ["Maximum flooding surface (MFS)", "Condensed section, landward-most shoreline"], ["Highstand systems tract (HST)", "Aggradational to progradational"], ["Parasequence", "Shallowing-upward unit bounded by flooding surfaces"]] },
      ],
      mcqs: [
        ["EASY", "Accommodation space is controlled by", ["eustasy and subsidence", "only sediment supply", "temperature", "fossils"], "A", "Space for sediment.", "Concepts"],
        ["EASY", "A shallowing-upward unit bounded by flooding surfaces is a", ["parasequence", "sequence", "formation", "biozone"], "A", "Definition.", "Units"],
        ["MEDIUM", "When sediment supply exceeds accommodation creation, stacking is", ["progradational", "retrogradational", "aggradational", "erosional only"], "A", "Basinward.", "Stacking"],
        ["MEDIUM", "Condensed sections are associated with the", ["maximum flooding surface", "sequence boundary", "lowstand fan", "incised valley"], "A", "Starved shelf.", "Surfaces"],
        ["HARD", "Retrogradational parasequence stacking characterises the", ["transgressive systems tract", "highstand systems tract", "lowstand fan", "falling-stage tract"], "A", "Landward stepping.", "Systems tracts"],
        ["HARD", "Incised valleys form during", ["relative sea-level fall at sequence boundaries", "maximum flooding", "highstand", "transgression"], "A", "Base-level fall.", "Surfaces"],
      ],
    },
    "Precambrian stratigraphy of India": {
      lesson: [
        { id: "cr", type: "table", caption: "Archaean cratons", headers: ["Craton", "Key units"], rows: [["Dharwar", "Sargur Group (≈ 3.3 Ga supracrustals), Peninsular Gneiss, Dharwar Supergroup, Closepet Granite (≈ 2.5 Ga)"], ["Singhbhum", "Older Metamorphic Group (≈ 3.5 Ga), Singhbhum Granite, Iron Ore Group"], ["Bastar", "Gneisses, Bailadila iron formations"], ["Aravalli–Bundelkhand", "Banded Gneissic Complex, Bundelkhand granites"]] },
        { id: "pr", type: "table", caption: "Proterozoic successions and belts", headers: ["Unit", "Notes"], rows: [["Aravalli and Delhi Supergroups", "Rajasthan; Pb–Zn and Cu mineralisation"], ["Cuddapah Supergroup", "Papaghni, Chitravati, Nallamalai groups; Kurnool Group above"], ["Vindhyan Supergroup", "Lower (Semri) and Upper (Kaimur, Rewa, Bhander); age debated"], ["Chhattisgarh basin", "Platform carbonates"], ["Eastern Ghats Mobile Belt, Southern Granulite Terrane", "Granulites, charnockites"], ["Central Indian Tectonic Zone", "Satpura belt joining north and south blocks"]] },
      ],
      mcqs: [
        ["EASY", "The Closepet Granite belongs to the", ["Dharwar craton", "Singhbhum craton", "Aravalli craton", "Bastar craton"], "A", "≈ 2.5 Ga.", "Cratons"],
        ["EASY", "The Iron Ore Group occurs in the", ["Singhbhum craton", "Dharwar craton", "Vindhyan basin", "Cuddapah basin"], "A", "Jharkhand–Odisha.", "Cratons"],
        ["MEDIUM", "The Kurnool Group overlies the", ["Cuddapah Supergroup", "Vindhyan Supergroup", "Delhi Supergroup", "Gondwana"], "A", "Purana basin.", "Proterozoic"],
        ["MEDIUM", "The Sargur Group represents", ["the oldest supracrustals of the Dharwar craton", "Gondwana coal", "Siwalik molasse", "Deccan lavas"], "A", "≈ 3.3 Ga.", "Cratons"],
        ["HARD", "The Banded Gneissic Complex is the basement of the", ["Aravalli craton", "Dharwar craton", "Singhbhum craton", "Bastar craton"], "A", "Rajasthan.", "Cratons"],
        ["HARD", "Charnockites are characteristic of the", ["Southern Granulite Terrane", "Vindhyan basin", "Siwalik Group", "Gondwana basins"], "A", "Orthopyroxene granitoids.", "Mobile belts"],
      ],
    },
    "Phanerozoic stratigraphy of India and boundary problems": {
      lesson: [
        { id: "tab", type: "table", caption: "Phanerozoic successions", headers: ["Interval", "Key units"], rows: [["Palaeozoic", "Spiti and Kashmir (near-complete sequences); Salt Range"], ["Gondwana", "Talchir → Damuda (Karharbari, Barakar, Barren Measures, Raniganj) → Panchet (Triassic) → Rajmahal (Cretaceous)"], ["Jurassic", "Kutch (Jumara, Jhura), Jaisalmer"], ["Cretaceous", "Trichinopoly (Cauvery basin), Bagh beds, Lameta Formation"], ["Palaeogene", "Subathu, Dharamsala; Kutch, Assam"], ["Neogene–Quaternary", "Siwalik Group (Lower, Middle, Upper)"]] },
        { id: "bp", type: "text", heading: "Boundary problems", body: "Debated boundaries include the Precambrian–Cambrian boundary in the Krol–Tal succession of the Lesser Himalaya, the Permian–Triassic boundary at Guryul Ravine (Kashmir) and Spiti, the Cretaceous–Palaeogene boundary in Deccan intertrappean beds (iridium at Anjar, Kutch), and the Pliocene–Pleistocene boundary within the Upper Siwaliks." },
      ],
      mcqs: [
        ["EASY", "The Barakar Formation is famous for", ["coal", "oil", "dinosaur eggs", "iron ore"], "A", "Damuda Group.", "Gondwana"],
        ["EASY", "The Siwalik Group is of", ["Neogene–Quaternary age", "Cambrian age", "Jurassic age", "Archaean age"], "A", "Molasse.", "Cenozoic"],
        ["MEDIUM", "A classic Permian–Triassic boundary section in India is at", ["Guryul Ravine, Kashmir", "Jabalpur", "Kutch", "Cuddapah"], "A", "Marine section.", "Boundaries"],
        ["MEDIUM", "Jurassic marine rocks are well developed in", ["Kutch", "Chhattisgarh", "Dharwar", "Bundelkhand"], "A", "Jumara.", "Mesozoic"],
        ["HARD", "The Precambrian–Cambrian boundary in the Lesser Himalaya is studied in the", ["Krol–Tal succession", "Siwalik Group", "Gondwana", "Deccan intertrappeans"], "A", "Boundary problem.", "Boundaries"],
        ["HARD", "An iridium anomaly at the K–Pg boundary in India was reported from", ["Anjar, Kutch", "Raniganj", "Jaisalmer", "Shillong"], "A", "Intertrappean.", "Boundaries"],
      ],
    },
  },

  "Resource Geology": {
    "Ore mineralogy and textures": {
      lesson: [
        { id: "tab", type: "table", caption: "Common ore minerals", headers: ["Mineral", "Formula and metal %"], rows: [["Chalcopyrite", "CuFeS₂, Cu ≈ 34.6%"], ["Chalcocite", "Cu₂S, Cu ≈ 79.8%"], ["Galena", "PbS, Pb ≈ 86.6%"], ["Sphalerite", "ZnS, Zn ≈ 67%"], ["Hematite / magnetite", "Fe₂O₃ (70%) / Fe₃O₄ (72.4%)"], ["Chromite", "FeCr₂O₄"], ["Cassiterite", "SnO₂"], ["Uraninite", "UO₂"]] },
        { id: "tex", type: "text", heading: "Ore microscopy and textures", body: "Opaque minerals are studied in reflected light (reflectance, colour, bireflectance, anisotropy, polishing hardness). Textures reveal genesis: exsolution intergrowths (chalcopyrite blebs in sphalerite, 'chalcopyrite disease'), replacement rims, colloform banding, open-space filling, and cataclastic or annealed textures. The sequence of mineral formation is the paragenesis. Ore is economically extractable; gangue is the waste." },
      ],
      mcqs: [
        ["EASY", "The main ore of lead is", ["galena", "sphalerite", "cassiterite", "chromite"], "A", "PbS.", "Ore minerals"],
        ["EASY", "Non-valuable minerals in an ore are", ["gangue", "ore minerals", "accessory ores", "concentrates"], "A", "Waste.", "Concepts"],
        ["MEDIUM", "The copper content of chalcopyrite is about", ["34.6%", "79.8%", "63.5%", "12%"], "A", "CuFeS₂.", "Ore minerals"],
        ["MEDIUM", "Opaque ore minerals are studied mainly in", ["reflected light", "transmitted light", "X-rays only", "UV only"], "A", "Ore microscopy.", "Microscopy"],
        ["HARD", "Fine chalcopyrite blebs in sphalerite are known as", ["chalcopyrite disease", "colloform banding", "Widmanstätten texture", "perthite"], "A", "Replacement/exsolution.", "Textures"],
        ["HARD", "The sequence in which ore minerals formed is the", ["paragenesis", "zonation", "assay", "grade"], "A", "Definition.", "Concepts"],
      ],
    },
    "Ore-forming processes": {
      lesson: [
        { id: "tab", type: "table", caption: "Deposit classes", headers: ["Process", "Examples"], rows: [["Magmatic", "Chromite and PGE in layered intrusions (Bushveld); Ni–Cu sulphides (Sudbury, Norilsk); pegmatites; diamonds in kimberlite"], ["Hydrothermal", "Porphyry Cu–Mo, epithermal Au–Ag, skarns, volcanogenic massive sulphides (VMS), orogenic gold (Kolar, Hutti)"], ["Sedimentary / sedimentary-exhalative", "BIF, SEDEX Pb–Zn (Rampura Agucha), MVT Pb–Zn, phosphorites, evaporites, placers (beach sands)"], ["Supergene / residual", "Supergene Cu enrichment beneath gossans; laterites and bauxite; Ni laterites"], ["Metamorphogenic", "Graphite, kyanite–sillimanite, remobilised ores"]] },
      ],
      mcqs: [
        ["EASY", "Chromite in layered mafic intrusions is a", ["magmatic deposit", "placer", "supergene deposit", "evaporite"], "A", "Crystal settling.", "Magmatic"],
        ["EASY", "Bauxite forms by", ["intense lateritic weathering", "magmatic segregation", "contact metamorphism", "evaporation"], "A", "Residual.", "Supergene"],
        ["MEDIUM", "Porphyry copper deposits are associated with", ["calc-alkaline intrusions at convergent margins", "kimberlites", "evaporite basins", "placers"], "A", "Arc magmatism.", "Hydrothermal"],
        ["MEDIUM", "Beach sands rich in ilmenite and monazite are", ["placer deposits", "skarns", "VMS", "porphyries"], "A", "Heavy minerals.", "Sedimentary"],
        ["HARD", "Supergene enrichment forms copper-rich zones", ["below the water table beneath a leached gossan", "above the gossan", "in the magma chamber", "in placers"], "A", "Redox boundary.", "Supergene"],
        ["HARD", "Mississippi Valley-type deposits are", ["carbonate-hosted Pb–Zn from basinal brines", "magmatic Ni–Cu", "porphyry Mo", "placer gold"], "A", "Low temperature.", "Hydrothermal"],
      ],
    },
    "Fluid inclusions in ore genesis": {
      lesson: [
        { id: "types", type: "table", caption: "Types", headers: ["Type", "Origin"], rows: [["Primary", "Trapped during crystal growth (along growth zones)"], ["Secondary", "Trapped in healed fractures after growth"], ["Pseudosecondary", "Fractures healed during growth"]] },
        { id: "mt", type: "text", heading: "Microthermometry", body: "Heating gives the homogenisation temperature Th, a minimum trapping temperature (pressure correction needed). Freezing gives final ice melting Tm(ice), converted to salinity in wt% NaCl equivalent (≈ 13.9 wt% for −10 °C). Halite daughter crystals indicate hypersaline (> 26 wt%) fluids typical of porphyry systems. Coexisting liquid-rich and vapour-rich inclusions record boiling." },
      ],
      mcqs: [
        ["EASY", "Inclusions trapped during crystal growth are", ["primary", "secondary", "pseudosecondary", "daughter"], "A", "Growth zones.", "Types"],
        ["EASY", "Homogenisation temperature gives the", ["minimum trapping temperature", "maximum temperature", "salinity", "pressure directly"], "A", "Needs correction.", "Microthermometry"],
        ["MEDIUM", "Final ice melting temperature is used to estimate", ["salinity", "pressure", "age", "density of host"], "A", "Freezing point depression.", "Microthermometry"],
        ["MEDIUM", "Halite daughter crystals indicate", ["hypersaline fluids", "pure water", "CO₂-rich fluid only", "low temperature"], "A", "> 26 wt%.", "Microthermometry"],
        ["HARD", "Coexisting vapour-rich and liquid-rich inclusions homogenising at similar Th indicate", ["boiling (phase separation)", "secondary leakage", "metamorphism", "necking only"], "A", "Heterogeneous trapping.", "Interpretation"],
        ["HARD", "Tm(ice) = −10 °C corresponds to salinity of about", ["14 wt% NaCl eq.", "1 wt%", "26 wt%", "50 wt%"], "A", "Bodnar.", "Microthermometry"],
      ],
    },
    "Coal geology": {
      lesson: [
        { id: "rank", type: "text", heading: "Coalification", body: "Peat → lignite → sub-bituminous → bituminous → anthracite with increasing burial temperature and time: fixed carbon and calorific value rise while moisture and volatile matter fall. Hilt's law: rank increases with depth. Gondwana coals are often considered drift (allochthonous) deposits; many coals are in situ (autochthonous)." },
        { id: "mac", type: "table", caption: "Composition and analysis", headers: ["Item", "Notes"], rows: [["Macerals", "Vitrinite (woody), liptinite/exinite (spores, resins; oil-prone), inertinite (charcoal)"], ["Vitrinite reflectance Ro", "Rank and thermal maturity; oil window ≈ 0.5–1.3%"], ["Proximate analysis", "Moisture, volatile matter, ash, fixed carbon"], ["Ultimate analysis", "C, H, N, S, O"], ["Coal-bed methane", "Gas adsorbed on coal"]] },
      ],
      mcqs: [
        ["EASY", "The highest-rank coal is", ["anthracite", "lignite", "peat", "sub-bituminous"], "A", "Most carbon.", "Rank"],
        ["EASY", "As coal rank increases, volatile matter", ["decreases", "increases", "stays constant", "doubles"], "A", "Devolatilisation.", "Rank"],
        ["MEDIUM", "The maceral group derived from woody tissue is", ["vitrinite", "liptinite", "inertinite", "exinite"], "A", "Huminite precursor.", "Macerals"],
        ["MEDIUM", "Hilt's law states that coal rank", ["increases with depth", "decreases with depth", "is unrelated to depth", "depends on colour"], "A", "Burial.", "Rank"],
        ["HARD", "The oil window corresponds roughly to vitrinite reflectance of", ["0.5–1.3%", "0.1–0.2%", "3–5%", "10%"], "A", "Maturity.", "Maturity"],
        ["HARD", "Proximate analysis determines moisture, volatile matter, ash and", ["fixed carbon", "sulphur", "nitrogen", "hydrogen"], "A", "Four parameters.", "Analysis"],
      ],
    },
    "Marine mineral resources": {
      lesson: [
        { id: "tab", type: "table", caption: "Resources", headers: ["Resource", "Setting"], rows: [["Polymetallic (Mn) nodules", "Abyssal plains; Mn, Ni, Cu, Co (Central Indian Ocean Basin)"], ["Cobalt-rich ferromanganese crusts", "Seamount flanks"], ["Seafloor massive sulphides", "Hydrothermal vents at ridges and back-arcs"], ["Placer heavy minerals", "Beaches and shelves: ilmenite, rutile, zircon, monazite, garnet (Kerala, Odisha)"], ["Phosphorites", "Upwelling margins"], ["Gas hydrates", "Continental slopes (KG basin)"], ["Offshore hydrocarbons", "Continental shelves (Bombay High)"]] },
        { id: "law", type: "callout", variant: "note", body: "Under UNCLOS, coastal states control resources in their 200 nautical-mile EEZ; the International Seabed Authority regulates the deep seabed. India became a pioneer investor for nodules in the Central Indian Ocean in 1987." },
      ],
      mcqs: [
        ["EASY", "Manganese nodules occur mainly on", ["abyssal plains", "beaches", "continental shelves only", "coral reefs"], "A", "Slow growth.", "Resources"],
        ["EASY", "Monazite beach sands in India are found along the coast of", ["Kerala", "Gujarat only", "Ladakh", "Rajasthan"], "A", "Chavara.", "Placers"],
        ["MEDIUM", "Deep-seabed mining beyond national jurisdiction is regulated by the", ["International Seabed Authority", "IMO", "UNESCO", "IAEA"], "A", "UNCLOS.", "Governance"],
        ["MEDIUM", "Seafloor massive sulphides form at", ["hydrothermal vents", "abyssal plains", "river deltas", "glacial margins"], "A", "Black smokers.", "Resources"],
        ["HARD", "Cobalt-rich crusts typically occur on", ["seamount flanks", "trenches", "beaches", "estuaries"], "A", "Hydrogenetic.", "Resources"],
        ["HARD", "The exclusive economic zone extends", ["200 nautical miles", "12 nautical miles", "24 nautical miles", "350 km always"], "A", "UNCLOS.", "Governance"],
      ],
    },
    "Mineral exploration and mining methods": {
      lesson: [
        { id: "st", type: "text", heading: "Exploration", body: "Stages: reconnaissance, prospecting, general and detailed exploration, with resources classified (UNFC) on economic, feasibility and geological axes. Methods: geological mapping, geochemical surveys (soil, stream sediment, rock chip) seeking anomalies above background and pathfinder elements (e.g. As for gold), geophysics, and drilling (diamond core, reverse circulation)." },
        { id: "mm", type: "table", caption: "Mining methods", headers: ["Method", "Use"], rows: [["Opencast / open pit", "Shallow or large deposits; stripping ratio = waste/ore"], ["Strip mining", "Flat coal seams"], ["Bord and pillar, longwall", "Underground coal"], ["Open stoping, cut-and-fill", "Competent metalliferous ore"], ["Sublevel and block caving", "Large low-grade orebodies"], ["Placer and dredging", "Alluvial and beach deposits"]] },
        { id: "ex", type: "example", title: "Stripping ratio", question: "50 m of overburden above a 10 m coal seam.", steps: ["50/10"], answer: "5 : 1" },
      ],
      mcqs: [
        ["EASY", "The ratio of waste removed to ore mined in open pits is the", ["stripping ratio", "grade", "recovery", "cut-off"], "A", "Definition.", "Mining"],
        ["EASY", "Elements that indicate nearby ore, such as arsenic for gold, are", ["pathfinder elements", "gangue", "major elements", "inert elements"], "A", "Geochemical exploration.", "Exploration"],
        ["MEDIUM", "50 m of overburden above a 10 m seam gives a stripping ratio of", ["5:1", "1:5", "60:1", "0.2:1"], "A", "50/10.", "Mining"],
        ["MEDIUM", "Large low-grade orebodies are often mined by", ["block caving", "cut-and-fill", "longwall", "dredging"], "A", "Mass mining.", "Mining"],
        ["HARD", "The UNFC resource classification uses axes of economic viability, feasibility and", ["geological knowledge", "price only", "depth", "ore colour"], "A", "E-F-G.", "Exploration"],
        ["HARD", "Longwall mining is mainly used for", ["flat-lying coal seams", "vein gold", "placers", "massive sulphides at surface"], "A", "Continuous face.", "Mining"],
      ],
    },
    "Strategic and critical minerals of India": {
      lesson: [
        { id: "crit", type: "text", heading: "Critical minerals", body: "India's 2023 list identifies 30 critical minerals vital for energy transition, electronics and defence, including lithium, cobalt, nickel, graphite, rare earth elements, tungsten, vanadium, PGE, titanium and silicon. Lithium resources were reported at Reasi (Jammu and Kashmir); REE come from monazite placers (IREL); graphite occurs in Odisha and Jharkhand. KABIL secures overseas critical mineral assets." },
        { id: "ff", type: "table", caption: "Fossil fuel distribution", headers: ["Fuel", "Main regions"], rows: [["Coal", "Jharkhand, Odisha, Chhattisgarh, West Bengal, Madhya Pradesh, Telangana"], ["Lignite", "Tamil Nadu (Neyveli), Rajasthan, Gujarat"], ["Oil and gas", "Mumbai Offshore, Assam, Gujarat (Cambay), Rajasthan (Barmer), KG and Cauvery basins"]] },
      ],
      mcqs: [
        ["EASY", "A critical mineral for batteries is", ["lithium", "gypsum", "limestone", "sand"], "A", "Energy storage.", "Critical"],
        ["EASY", "India's largest coal reserves are in", ["Jharkhand, Odisha and Chhattisgarh", "Kerala", "Punjab", "Goa"], "A", "Gondwana basins.", "Fossil fuels"],
        ["MEDIUM", "Rare earth elements in India come mainly from", ["monazite beach sands", "coal", "limestone", "basalt"], "A", "IREL.", "Critical"],
        ["MEDIUM", "India's critical mineral list of 2023 includes", ["30 minerals", "5 minerals", "100 minerals", "12 minerals"], "A", "Ministry of Mines.", "Critical"],
        ["HARD", "Lithium resources reported in 2023 are in", ["Reasi, Jammu and Kashmir", "Neyveli", "Bailadila", "Khetri"], "A", "GSI.", "Critical"],
        ["HARD", "KABIL was set up to", ["acquire critical mineral assets abroad", "regulate coal prices", "map groundwater", "license architects"], "A", "Joint venture.", "Policy"],
      ],
    },
  },

  "Engineering Geology": {
    "Rock index tests": {
      lesson: [
        { id: "tab", type: "table", caption: "Tests", headers: ["Test", "Measures"], rows: [["Uniaxial compressive strength (UCS)", "Peak axial stress on a cylinder"], ["Point load index Is(50)", "Quick field strength; UCS ≈ 20–25 × Is(50)"], ["Brazilian test", "Tensile strength σt = 2P/(πDt)"], ["Schmidt hammer", "Rebound number → surface hardness, UCS estimate"], ["Slake durability", "Resistance of weak rocks to wetting–drying"], ["Porosity, density, P-wave velocity", "Physical quality indicators"]] },
        { id: "ex", type: "example", title: "Brazilian disc", question: "P = 20 kN, D = 54 mm, t = 27 mm.", steps: ["σt = 2 × 20,000/(π × 0.054 × 0.027)"], answer: "≈ 8.7 MPa" },
      ],
      mcqs: [
        ["EASY", "The Brazilian test measures", ["indirect tensile strength", "compressive strength", "porosity", "permeability"], "A", "Disc splitting.", "Tests"],
        ["EASY", "The point load test is popular because it is", ["quick and field-portable", "very precise", "used only on soils", "destructive to buildings"], "A", "Index test.", "Tests"],
        ["MEDIUM", "With Is(50) = 4 MPa and a factor of 24, UCS is about", ["96 MPa", "4 MPa", "24 MPa", "6 MPa"], "A", "Correlation.", "Tests"],
        ["MEDIUM", "Slake durability tests are important for", ["shales and mudstones", "granites", "quartzites", "basalts"], "A", "Weak rocks.", "Tests"],
        ["HARD", "A Brazilian test with P = 20 kN, D = 54 mm, t = 27 mm gives σt of about", ["8.7 MPa", "87 MPa", "0.87 MPa", "27 MPa"], "A", "2P/πDt.", "Computation"],
        ["HARD", "Rebound number from a Schmidt hammer correlates with", ["surface hardness and UCS", "porosity only", "seismic velocity only", "joint spacing"], "A", "Rebound.", "Tests"],
      ],
    },
    "Shear strength of rock discontinuities": {
      lesson: [
        { id: "f", type: "formula", label: "Criteria", expression: "Patton: τ = σn tan(φb + i);  Barton–Bandis: τ = σn tan[JRC·log₁₀(JCS/σn) + φr];  Mohr–Coulomb: τ = c + σn tan φ" },
        { id: "ex", type: "example", title: "Saw-tooth joint", question: "φb = 30°, asperity angle i = 10°, σn = 1 MPa.", steps: ["τ = 1 × tan 40°"], answer: "≈ 0.84 MPa" },
        { id: "fac", type: "text", heading: "Influencing factors", body: "Roughness (JRC 0–20), wall strength (JCS), normal stress (asperities shear off at high σn), infilling (clay lowers strength), water pressure and scale effects. Direct shear tests measure joint strength." },
      ],
      mcqs: [
        ["EASY", "JRC stands for", ["joint roughness coefficient", "joint rock classification", "joint resistance constant", "jointed rock cohesion"], "A", "Barton.", "Barton–Bandis"],
        ["EASY", "Clay infilling in joints generally", ["reduces shear strength", "increases shear strength", "has no effect", "increases roughness"], "A", "Lubrication.", "Factors"],
        ["MEDIUM", "With φb = 30°, i = 10° and σn = 1 MPa, Patton's τ is about", ["0.84 MPa", "0.58 MPa", "1.0 MPa", "0.18 MPa"], "A", "tan 40°.", "Patton"],
        ["MEDIUM", "At high normal stress, asperities tend to", ["shear through, reducing the dilation angle", "grow", "increase i", "disappear without effect"], "A", "Bilinear envelope.", "Factors"],
        ["HARD", "In the Barton–Bandis criterion, JCS represents", ["joint wall compressive strength", "joint cohesion", "joint spacing", "joint count"], "A", "Wall strength.", "Barton–Bandis"],
        ["HARD", "Joint strength measured on small samples often overestimates field strength due to", ["scale effects", "temperature", "magnetism", "colour"], "A", "Asperity size.", "Factors"],
      ],
    },
    "Geology of dams, tunnels and excavations": {
      lesson: [
        { id: "dam", type: "text", heading: "Dams", body: "Sites need strong, impermeable foundations and abutments, avoiding active faults, shear zones, karst and weak clay seams. Beds dipping upstream are favourable. Grouting (curtain and consolidation) seals and strengthens foundations. Reservoirs can leak through permeable strata and induce seismicity (Koyna, 1967, M 6.3)." },
        { id: "tun", type: "table", caption: "Tunnels and excavations", headers: ["Issue", "Notes"], rows: [["Orientation", "Driving perpendicular to strike, with the dip, is generally favourable"], ["Squeezing ground", "Weak rocks under high stress (e.g. Himalayan tunnels)"], ["Swelling clays", "Expansive minerals"], ["Rock burst", "Brittle rock under high in-situ stress"], ["Water ingress", "Fault zones, karst"], ["Support", "Designed from RMR/Q: rock bolts, shotcrete, steel ribs; NATM, TBM"]] },
      ],
      mcqs: [
        ["EASY", "Dam foundations should avoid", ["active faults and karst", "massive granite", "fresh basalt", "competent rock"], "A", "Leakage and movement.", "Dams"],
        ["EASY", "Curtain grouting is used to", ["reduce seepage under dams", "increase seepage", "decorate dams", "raise reservoirs"], "A", "Seal.", "Dams"],
        ["MEDIUM", "Reservoir-induced seismicity is exemplified by", ["Koyna (1967)", "Bhuj (2001)", "Latur only", "Shillong (1897)"], "A", "M 6.3.", "Dams"],
        ["MEDIUM", "Squeezing ground in tunnels occurs in", ["weak rocks under high stress", "massive strong rocks", "dry sand", "fresh granite only"], "A", "Time-dependent closure.", "Tunnels"],
        ["HARD", "Rock bursts are typical of", ["brittle rocks under high in-situ stress", "soft clays", "loose sand", "shallow soil"], "A", "Violent failure.", "Tunnels"],
        ["HARD", "For dam stability, sedimentary beds should preferably dip", ["upstream", "downstream", "vertically", "parallel to the river"], "A", "Resist sliding.", "Dams"],
      ],
    },
  },

  Hydrogeology: {
    "Aquifer properties and groundwater storage": {
      lesson: [
        { id: "tab", type: "table", caption: "Parameters", headers: ["Property", "Definition"], rows: [["Porosity n", "Void fraction; n = Sy + Sr"], ["Specific yield Sy", "Water drained by gravity (unconfined; ≈ 0.01–0.3)"], ["Specific retention Sr", "Water held against gravity"], ["Storativity S", "Water released per unit area per unit head decline; confined ≈ 10⁻⁵–10⁻³ (S = Ss·b)"], ["Transmissivity T", "T = K·b"]] },
        { id: "aq", type: "text", heading: "Aquifer types", body: "Unconfined (water table), confined (artesian if head rises above ground), leaky (bounded by aquitards) and perched aquifers. Aquicludes do not transmit water; aquitards transmit slowly." },
        { id: "ex", type: "example", title: "Storage", question: "Unconfined aquifer, Sy = 0.2, area 1 km², water table falls 2 m; and T for K = 20 m/d, b = 30 m.", steps: ["ΔV = 0.2 × 10⁶ × 2 = 4 × 10⁵ m³", "T = 20 × 30 = 600 m²/d"], answer: "400,000 m³; 600 m²/d" },
      ],
      mcqs: [
        ["EASY", "Transmissivity equals", ["hydraulic conductivity × aquifer thickness", "porosity × thickness", "storativity × area", "head × area"], "A", "T = Kb.", "Parameters"],
        ["EASY", "Specific yield applies mainly to", ["unconfined aquifers", "confined aquifers", "aquicludes", "aquitards"], "A", "Gravity drainage.", "Parameters"],
        ["MEDIUM", "Porosity equals", ["specific yield + specific retention", "storativity × thickness", "transmissivity/K", "Sy − Sr"], "A", "Partition.", "Parameters"],
        ["MEDIUM", "Confined aquifer storativity is typically", ["10⁻⁵ to 10⁻³", "0.1 to 0.3", "1", "10"], "A", "Elastic storage.", "Parameters"],
        ["HARD", "Sy = 0.2 over 1 km² with a 2 m decline releases", ["400,000 m³", "40,000 m³", "4 × 10⁶ m³", "200,000 m³"], "A", "Sy·A·Δh.", "Computation"],
        ["HARD", "A confined aquifer whose head rises above ground level is", ["flowing artesian", "perched", "unconfined", "aquitard"], "A", "Pressure head.", "Aquifer types"],
      ],
    },
    "Groundwater flow dynamics and flow nets": {
      lesson: [
        { id: "f", type: "formula", label: "Velocities and flow nets", expression: "Darcy flux q = K·i;  seepage velocity v = q/nₑ;  flow-net discharge per unit width Q = K·H·N_f/N_d" },
        { id: "ex", type: "example", title: "Travel speed", question: "K = 10 m/d, i = 0.01, nₑ = 0.25.", steps: ["q = 0.1 m/d", "v = 0.1/0.25"], answer: "0.4 m/d" },
        { id: "fn", type: "text", heading: "Flow nets and heterogeneity", body: "Steady flow in homogeneous isotropic media satisfies Laplace's equation; flow nets of orthogonal flow lines and equipotentials give discharge (e.g. K = 10⁻⁵ m/s, H = 10 m, N_f = 4, N_d = 12 gives 3.3 × 10⁻⁵ m²/s per metre). At boundaries between media, flow lines refract: tan θ₁/tan θ₂ = K₁/K₂. Anisotropy distorts flow nets unless coordinates are transformed." },
      ],
      mcqs: [
        ["EASY", "In a flow net, flow lines and equipotentials are", ["orthogonal", "parallel", "coincident", "random"], "A", "Isotropic media.", "Flow nets"],
        ["EASY", "Seepage velocity is", ["Darcy flux divided by effective porosity", "Darcy flux times porosity", "equal to Darcy flux", "K/n"], "A", "Pore velocity.", "Velocities"],
        ["MEDIUM", "K = 10 m/d, i = 0.01 and nₑ = 0.25 give a seepage velocity of", ["0.4 m/d", "0.1 m/d", "0.025 m/d", "4 m/d"], "A", "0.1/0.25.", "Computation"],
        ["MEDIUM", "Steady groundwater flow in homogeneous isotropic media obeys", ["Laplace's equation", "the wave equation", "Bernoulli only", "Stokes' law"], "A", "∇²h = 0.", "Theory"],
        ["HARD", "K = 10⁻⁵ m/s, H = 10 m, N_f = 4, N_d = 12 give discharge per metre width of about", ["3.3 × 10⁻⁵ m²/s", "3.3 × 10⁻⁴ m²/s", "1.2 × 10⁻⁵ m²/s", "4.8 × 10⁻⁴ m²/s"], "A", "KH·Nf/Nd.", "Computation"],
        ["HARD", "Flow lines crossing into a more permeable layer refract", ["away from the normal (toward the boundary)", "toward the normal", "not at all", "backwards"], "A", "tan θ ∝ K.", "Theory"],
      ],
    },
  },

  "Remote Sensing and GIS": {
    "Thermal, microwave and hyperspectral remote sensing": {
      lesson: [
        { id: "th", type: "text", heading: "Thermal infrared", body: "Earth surfaces near 300 K emit most strongly near 10 μm (Wien: λmax = 2898/T μm), sensed in the 8–14 μm window. Emitted radiance depends on temperature and emissivity; thermal inertia P = √(kρc) distinguishes rocks and moisture from day–night temperature differences." },
        { id: "mw", type: "table", caption: "Microwave and hyperspectral", headers: ["Technique", "Notes"], rows: [["SAR bands", "X (≈ 3 cm), C (≈ 5.6 cm), L (≈ 23 cm): longer wavelengths penetrate vegetation and dry sand"], ["Backscatter", "Controlled by roughness, dielectric constant (moisture) and geometry"], ["InSAR", "Phase differences map deformation; one fringe = half the wavelength of line-of-sight motion"], ["Passive microwave", "Soil moisture, sea ice"], ["Hyperspectral", "Hundreds of narrow contiguous bands; mineral absorptions: Al–OH ≈ 2.2 μm, carbonate ≈ 2.33 μm, Fe³⁺ ≈ 0.9 μm"]] },
      ],
      mcqs: [
        ["EASY", "A surface at 300 K emits most strongly near", ["10 μm", "0.5 μm", "1 mm", "100 μm"], "A", "Wien.", "Thermal"],
        ["EASY", "SAR can image", ["day and night through clouds", "only in sunlight", "only in clear skies", "only at night"], "A", "Active microwave.", "Microwave"],
        ["MEDIUM", "Longer SAR wavelengths (L band) compared with C band", ["penetrate vegetation more", "penetrate less", "have higher resolution always", "cannot measure deformation"], "A", "Wavelength.", "Microwave"],
        ["MEDIUM", "Hyperspectral sensors differ by having", ["many narrow contiguous bands", "few broad bands", "no infrared", "only thermal bands"], "A", "Spectral resolution.", "Hyperspectral"],
        ["HARD", "Clay and mica Al–OH absorption features occur near", ["2.2 μm", "0.45 μm", "10 μm", "5.6 cm"], "A", "SWIR.", "Hyperspectral"],
        ["HARD", "One C-band (5.6 cm) InSAR fringe represents line-of-sight motion of about", ["2.8 cm", "5.6 cm", "1 m", "0.5 mm"], "A", "λ/2.", "InSAR"],
      ],
    },
    "Remote sensing applications in geology": {
      lesson: [
        { id: "tab", type: "table", caption: "Applications", headers: ["Application", "Approach"], rows: [["Lithological mapping", "Band ratios and colour composites (e.g. Landsat 5/7 for hydroxyl, 3/1 for iron oxides)"], ["Structural mapping", "Lineaments, faults, folds from imagery and DEMs"], ["Mineral exploration", "Alteration mapping with ASTER SWIR/TIR and hyperspectral data"], ["Hazards", "Landslide inventories, InSAR subsidence, volcano monitoring"], ["Groundwater", "Lineament density, drainage and geomorphology for recharge zones"], ["Topography", "DEMs from SRTM, Cartosat and LiDAR"]] },
      ],
      mcqs: [
        ["EASY", "Linear features on imagery possibly marking faults are", ["lineaments", "isohyets", "contours", "isochrones"], "A", "Structural.", "Structure"],
        ["EASY", "Ground subsidence over large areas is monitored by", ["InSAR", "Wenner sounding", "point load tests", "fluid inclusions"], "A", "Interferometry.", "Hazards"],
        ["MEDIUM", "A Landsat band ratio 5/7 highlights", ["hydroxyl-bearing (clay) alteration", "vegetation", "water depth", "snow"], "A", "SWIR absorption.", "Lithology"],
        ["MEDIUM", "ASTER is useful for mineral exploration because of its", ["multiple SWIR and TIR bands", "radar capability", "1 m resolution", "night lights"], "A", "Spectral coverage.", "Exploration"],
        ["HARD", "High lineament density in hard-rock terrain often indicates", ["favourable groundwater recharge zones", "no water", "oil traps", "glaciers"], "A", "Fracture permeability.", "Groundwater"],
        ["HARD", "A band ratio 3/1 of Landsat TM emphasises", ["iron oxides", "clays", "carbonates", "water"], "A", "Red/blue.", "Lithology"],
      ],
    },
  },
};
