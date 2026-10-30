// GG · Geological time and resources of India, hazards and climate, geophysical prospecting, geomorphology and
// structural geology topics: lessons and practice MCQs (original content). Keyed by subject, then topic, exactly as
// in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const GG_SURFACE: Record<string, Record<string, TopicContent>> = {
  "Geological Time and Resources of India": {
    "Relative and absolute dating; radioactive decay": {
      lesson: [
        { id: "rel", type: "text", heading: "Relative dating", body: "Steno's principles — superposition, original horizontality and lateral continuity — with cross-cutting relationships, inclusions and William Smith's faunal succession establish relative order." },
        { id: "f", type: "formula", label: "Radioactive decay", expression: "N = N₀e^(−λt);  t½ = ln 2/λ;  age t = (1/λ) ln(1 + D/P);  secular equilibrium: λ₁N₁ = λ₂N₂" },
        { id: "hl", type: "table", caption: "Common systems", headers: ["System", "Half-life"], rows: [["¹⁴C → ¹⁴N", "5730 yr (useful to ≈ 50 ka)"], ["⁴⁰K → ⁴⁰Ar", "1.25 Gyr"], ["⁸⁷Rb → ⁸⁷Sr", "≈ 48.8 Gyr"], ["²³⁸U → ²⁰⁶Pb", "4.47 Gyr"], ["²³⁵U → ²⁰⁷Pb", "704 Myr"]] },
        { id: "ex", type: "example", title: "Daughter-to-parent ratio", question: "D/P = 3 for a system with t½ = 1 Gyr.", steps: ["1 + D/P = 4 = 2²", "t = 2 half-lives"], answer: "2 Gyr" },
      ],
      mcqs: [
        ["EASY", "In undisturbed strata the oldest layer is at the", ["bottom", "top", "middle", "edge"], "A", "Superposition.", "Relative"],
        ["EASY", "The half-life of ¹⁴C is about", ["5730 years", "1.25 billion years", "4.47 billion years", "50,000 years"], "A", "Radiocarbon.", "Absolute"],
        ["MEDIUM", "After two half-lives the fraction of parent remaining is", ["1/4", "1/2", "1/8", "3/4"], "A", "(1/2)².", "Decay"],
        ["MEDIUM", "A dyke cutting a sedimentary sequence is", ["younger than the sequence", "older than it", "the same age", "undatable"], "A", "Cross-cutting.", "Relative"],
        ["HARD", "D/P = 3 with t½ = 1 Gyr gives an age of", ["2 Gyr", "3 Gyr", "1.5 Gyr", "0.75 Gyr"], "A", "ln 4/ln 2.", "Decay"],
        ["HARD", "In secular equilibrium of a decay chain", ["activities of parent and daughter are equal", "daughter amount equals parent amount", "decay stops", "half-lives are equal"], "A", "λ₁N₁ = λ₂N₂.", "Decay"],
      ],
    },
    "Stratigraphic principles and major divisions of India": {
      lesson: [
        { id: "units", type: "table", caption: "Stratigraphic units", headers: ["Type", "Hierarchy"], rows: [["Lithostratigraphic", "Supergroup > Group > Formation > Member > Bed"], ["Chronostratigraphic (rock)", "Eonothem > Erathem > System > Series > Stage"], ["Geochronologic (time)", "Eon > Era > Period > Epoch > Age"]] },
        { id: "ind", type: "table", caption: "Major divisions of India", headers: ["Division", "Examples"], rows: [["Archaean cratons", "Dharwar, Singhbhum, Bastar, Bundelkhand, Aravalli"], ["Proterozoic basins", "Cuddapah, Vindhyan, Aravalli and Delhi Supergroups"], ["Gondwana Supergroup", "Late Carboniferous–Early Cretaceous; Talchir tillite at base; coal in Barakar Formation"], ["Deccan Traps", "Around the Cretaceous–Palaeogene boundary (≈ 66 Ma)"], ["Siwalik Group", "Neogene–Quaternary molasse of the Himalayan foreland"], ["Indo-Gangetic alluvium", "Bhangar (older) and Khadar (newer)"]] },
      ],
      mcqs: [
        ["EASY", "The basic mappable lithostratigraphic unit is the", ["formation", "stage", "system", "era"], "A", "Mappability.", "Units"],
        ["EASY", "Most of India's coal occurs in the", ["Gondwana Supergroup", "Vindhyan Supergroup", "Siwalik Group", "Dharwar Supergroup"], "A", "Barakar.", "India"],
        ["MEDIUM", "The Talchir Formation is", ["a glacial tillite at the base of the Gondwana", "a Deccan lava", "a Siwalik conglomerate", "an Archaean gneiss"], "A", "Permo-Carboniferous glaciation.", "India"],
        ["MEDIUM", "The chronostratigraphic equivalent of a Period is a", ["System", "Series", "Stage", "Erathem"], "A", "Paired units.", "Units"],
        ["HARD", "Newer alluvium of the Indo-Gangetic plain is called", ["Khadar", "Bhangar", "Bhabar", "Terai"], "A", "Floodplain.", "India"],
        ["HARD", "The Cuddapah and Vindhyan basins are of", ["Proterozoic age", "Archaean age", "Gondwana age", "Tertiary age"], "A", "Purana basins.", "India"],
      ],
    },
    "Metallic ore deposits of India": {
      lesson: [
        { id: "tab", type: "table", caption: "Important deposits", headers: ["Metal", "Deposits"], rows: [["Iron", "Banded iron formations: Bailadila (Chhattisgarh), Noamundi–Barbil (Jharkhand–Odisha), Bellary–Hospet; magnetite at Kudremukh"], ["Manganese", "Odisha; Balaghat (MP) and Nagpur (Maharashtra) gondites"], ["Copper", "Khetri (Rajasthan), Malanjkhand (MP), Singhbhum shear zone (Jharkhand)"], ["Lead–zinc", "Rampura Agucha and Zawar (Rajasthan)"], ["Bauxite (aluminium)", "Laterite plateaus: Panchpatmali (Odisha)"], ["Chromite", "Sukinda (Odisha)"], ["Gold", "Hutti (Karnataka); Kolar (historic)"], ["Uranium", "Jaduguda (Jharkhand), Tummalapalle (Andhra Pradesh)"]] },
      ],
      mcqs: [
        ["EASY", "Bailadila is famous for", ["iron ore", "copper", "gold", "chromite"], "A", "Chhattisgarh.", "Iron"],
        ["EASY", "Sukinda valley is India's main source of", ["chromite", "bauxite", "lead", "uranium"], "A", "Odisha.", "Chromite"],
        ["MEDIUM", "Rampura Agucha is a major", ["lead–zinc deposit", "iron deposit", "coal field", "gold mine"], "A", "Rajasthan.", "Lead–zinc"],
        ["MEDIUM", "Malanjkhand is a", ["copper deposit", "manganese deposit", "uranium deposit", "diamond mine"], "A", "Porphyry type.", "Copper"],
        ["HARD", "Panchpatmali bauxite is of", ["lateritic origin", "hydrothermal origin", "placer origin", "magmatic origin"], "A", "Weathering.", "Bauxite"],
        ["HARD", "Jaduguda is known for", ["uranium", "gold", "tin", "tungsten"], "A", "Singhbhum.", "Uranium"],
      ],
    },
    "Coal and petroleum resources of India": {
      lesson: [
        { id: "coal", type: "text", heading: "Coal", body: "About 99% of India's coal is Gondwana (Permian), concentrated in the Damodar (Jharia, Raniganj, Bokaro), Mahanadi (Talcher, Ib), Son and Godavari (Singareni) valleys; it is high in ash. Tertiary coal (Assam, Meghalaya) is low-ash but high-sulphur. Lignite is mined at Neyveli (Tamil Nadu) and in Gujarat and Rajasthan." },
        { id: "pet", type: "table", caption: "Petroliferous basins", headers: ["Basin", "Notes"], rows: [["Mumbai Offshore", "Bombay High, largest producing field"], ["Assam–Arakan", "Digboi (oil since 1889), Naharkatiya"], ["Cambay", "Ankleshwar"], ["Krishna–Godavari", "Deep-water gas"], ["Cauvery", "Onshore and offshore"], ["Rajasthan (Barmer)", "Mangala field"]] },
      ],
      mcqs: [
        ["EASY", "Most Indian coal is of", ["Gondwana age", "Tertiary age", "Precambrian age", "Quaternary age"], "A", "Permian.", "Coal"],
        ["EASY", "India's largest offshore oil field is", ["Bombay High", "Digboi", "Ankleshwar", "Mangala"], "A", "Western offshore.", "Petroleum"],
        ["MEDIUM", "Neyveli in Tamil Nadu is known for", ["lignite", "anthracite", "oil shale", "natural gas"], "A", "Lignite.", "Coal"],
        ["MEDIUM", "Tertiary coals of northeast India are characteristically", ["high in sulphur", "high in ash", "anthracitic", "absent"], "A", "Quality.", "Coal"],
        ["HARD", "Jharia and Raniganj coalfields lie in the", ["Damodar valley", "Godavari valley", "Mahanadi valley", "Son valley"], "A", "Jharkhand–West Bengal.", "Coal"],
        ["HARD", "The Mangala oil field is in the", ["Barmer basin of Rajasthan", "Cambay basin", "KG basin", "Assam shelf"], "A", "Onshore.", "Petroleum"],
      ],
    },
  },

  "Remote Sensing, Engineering Geology and Hazards": {
    "Natural hazards and mitigation": {
      lesson: [
        { id: "tab", type: "table", caption: "Hazards", headers: ["Hazard", "Causes and mitigation"], rows: [["Landslides", "Steep slopes, rainfall, undercutting, weak rocks; drainage, retaining structures, rock bolting, vegetation, hazard zonation"], ["Earthquakes", "Fault rupture; seismic zonation (IS 1893 zones II–V), resistant design, early warning"], ["Volcanic", "Lava, pyroclastic flows, lahars, ash; monitoring (seismicity, gas, deformation), evacuation"], ["Coastal", "Tsunamis (2004 Indian Ocean, Mw 9.1), storm surges, erosion; warning systems, mangroves, CRZ, seawalls"], ["Floods", "Embankments, floodplain zoning, forecasting"]] },
        { id: "risk", type: "formula", label: "Risk", expression: "risk = hazard × vulnerability × exposure" },
      ],
      mcqs: [
        ["EASY", "Volcanic mudflows are called", ["lahars", "nuées only", "tephra", "ignimbrites"], "A", "Water-laden.", "Volcanic"],
        ["EASY", "The highest seismic zone in India is", ["Zone V", "Zone II", "Zone III", "Zone I"], "A", "IS 1893.", "Earthquakes"],
        ["MEDIUM", "The 2004 Indian Ocean tsunami was caused by an earthquake of about", ["Mw 9.1", "Mw 6.5", "Mw 7.0", "Mw 8.0"], "A", "Sumatra–Andaman.", "Coastal"],
        ["MEDIUM", "Improving slope drainage reduces landslide risk by", ["lowering pore-water pressure", "increasing slope angle", "adding load", "removing vegetation"], "A", "Effective stress.", "Landslides"],
        ["HARD", "Risk is commonly expressed as hazard multiplied by", ["vulnerability and exposure", "magnitude only", "frequency only", "population density only"], "A", "Risk equation.", "Concepts"],
        ["HARD", "Mangroves mitigate coastal hazards by", ["dissipating wave and surge energy", "raising sea level", "increasing erosion", "blocking rivers"], "A", "Natural buffer.", "Coastal"],
      ],
    },
    "Principles of climate change": {
      lesson: [
        { id: "gh", type: "text", heading: "Greenhouse effect", body: "Greenhouse gases (H₂O, CO₂, CH₄, N₂O) absorb outgoing infrared radiation. Atmospheric CO₂ has risen from about 280 ppm pre-industrially to over 420 ppm. Feedbacks (water vapour, ice–albedo, clouds) amplify or damp forcing; on long timescales silicate weathering regulates CO₂." },
        { id: "mil", type: "table", caption: "Milankovitch cycles", headers: ["Orbital parameter", "Period"], rows: [["Eccentricity", "≈ 100 kyr and 400 kyr"], ["Obliquity (tilt)", "≈ 41 kyr"], ["Precession", "≈ 19–23 kyr"]] },
        { id: "px", type: "callout", variant: "note", body: "Paleoclimate proxies: δ¹⁸O in foraminifera and ice, ice-core gas bubbles (≈ 800 kyr record), tree rings, pollen, speleothems, corals. Past events include the PETM (≈ 56 Ma) and Snowball Earth episodes." },
      ],
      mcqs: [
        ["EASY", "Pre-industrial atmospheric CO₂ was about", ["280 ppm", "420 ppm", "180 ppm", "1000 ppm"], "A", "Ice cores.", "Greenhouse"],
        ["EASY", "Milankovitch cycles relate climate to", ["variations in Earth's orbit and tilt", "sunspots", "volcanism", "plate motion"], "A", "Orbital forcing.", "Milankovitch"],
        ["MEDIUM", "The obliquity cycle has a period of about", ["41 kyr", "100 kyr", "23 kyr", "400 kyr"], "A", "Tilt.", "Milankovitch"],
        ["MEDIUM", "Melting ice that exposes dark ground amplifies warming by", ["ice–albedo feedback", "weathering feedback", "cloud seeding", "ozone depletion"], "A", "Albedo.", "Feedbacks"],
        ["HARD", "Higher δ¹⁸O in benthic foraminifera generally indicates", ["colder climate and larger ice volume", "warmer climate", "higher CO₂", "lower salinity only"], "A", "Ice stores ¹⁶O.", "Proxies"],
        ["HARD", "Over millions of years, atmospheric CO₂ is regulated mainly by", ["silicate weathering", "photosynthesis alone", "ocean tides", "volcanic ash"], "A", "Carbon cycle thermostat.", "Feedbacks"],
      ],
    },
  },

  "Geophysical Prospecting": {
    "Gravity and magnetic prospecting": {
      lesson: [
        { id: "g", type: "text", heading: "Gravity", body: "Measures variations in g due to density contrasts (in mGal). Dense ore bodies and basic intrusions give positive anomalies; salt domes and sedimentary basins give negative Bouguer anomalies. Used for regional structure, basin mapping and mineral targets." },
        { id: "m", type: "text", heading: "Magnetics", body: "Measures variations in the geomagnetic field (in nT) due to magnetic susceptibility and remanence, mainly from magnetite. Used for magnetite ores, basement depth, dykes and faults; airborne surveys cover large areas quickly. Anomalies are dipolar and depend on latitude." },
      ],
      mcqs: [
        ["EASY", "Gravity surveys detect contrasts in", ["density", "resistivity", "susceptibility", "velocity"], "A", "Mass.", "Gravity"],
        ["EASY", "Magnetic anomalies are measured in", ["nanotesla", "milligal", "ohm-metres", "milliseconds"], "A", "nT.", "Magnetics"],
        ["MEDIUM", "A salt dome usually produces a", ["negative gravity anomaly", "positive gravity anomaly", "no gravity anomaly", "magnetic high"], "A", "Low density.", "Gravity"],
        ["MEDIUM", "The mineral responsible for most rock magnetism is", ["magnetite", "quartz", "calcite", "halite"], "A", "Ferrimagnetic.", "Magnetics"],
        ["HARD", "Magnetic anomaly shapes depend on latitude because", ["the inducing field inclination varies", "gravity varies", "density varies", "rocks differ"], "A", "Induced magnetisation.", "Magnetics"],
        ["HARD", "Estimating depth to magnetic basement helps define", ["sedimentary basin thickness", "groundwater salinity", "seismic velocity", "soil pH"], "A", "Application.", "Magnetics"],
      ],
    },
    "Electrical and electromagnetic prospecting": {
      lesson: [
        { id: "e", type: "table", caption: "Methods", headers: ["Method", "Property and use"], rows: [["DC resistivity (VES, profiling)", "Resistivity; groundwater, layering, bedrock"], ["Induced polarisation (IP)", "Chargeability; disseminated sulphides, clays"], ["Self-potential (SP)", "Natural potentials; sulphide bodies, seepage"], ["Frequency- and time-domain EM", "Conductivity; massive sulphides, groundwater, airborne surveys"], ["Magnetotellurics", "Deep conductivity from natural fields"], ["GPR", "High-frequency EM reflections in the shallow subsurface"]] },
      ],
      mcqs: [
        ["EASY", "Groundwater surveys commonly use", ["resistivity sounding", "gravity only", "radiometrics only", "seismic reflection only"], "A", "Water lowers resistivity.", "Resistivity"],
        ["EASY", "Massive sulphide ores are good targets for", ["EM methods", "gravity only", "radiometrics", "GPS"], "A", "High conductivity.", "EM"],
        ["MEDIUM", "Disseminated sulphides are best detected by", ["induced polarisation", "gravity", "magnetotellurics", "seismic refraction"], "A", "Chargeability.", "IP"],
        ["MEDIUM", "Measuring natural electrical potentials is the", ["self-potential method", "IP method", "MT method", "GPR"], "A", "Passive.", "SP"],
        ["HARD", "Deep crustal conductivity is mapped with", ["magnetotellurics", "GPR", "Wenner profiling", "SP"], "A", "Low frequencies.", "EM"],
        ["HARD", "Ground penetrating radar is limited in depth in", ["conductive clays and saline soils", "dry sand", "ice", "granite"], "A", "Attenuation.", "GPR"],
      ],
    },
    "Seismic prospecting": {
      lesson: [
        { id: "m", type: "table", caption: "Methods", headers: ["Method", "Use"], rows: [["Refraction", "Depth to bedrock, weathered layer, engineering sites; needs velocity increasing with depth"], ["Reflection", "Detailed structure and stratigraphy; primary method for petroleum"], ["Surface-wave (MASW)", "Shear-wave velocity profiles for geotechnics"], ["Vertical seismic profiling", "Borehole velocity calibration"]] },
        { id: "imp", type: "formula", label: "Reflection coefficient", expression: "R = (Z₂ − Z₁)/(Z₂ + Z₁),  acoustic impedance Z = ρV" },
      ],
      mcqs: [
        ["EASY", "Oil exploration mainly uses", ["seismic reflection", "gravity alone", "radiometrics", "resistivity sounding"], "A", "Resolution.", "Methods"],
        ["EASY", "Acoustic impedance is", ["density × velocity", "velocity/density", "density/velocity", "velocity²"], "A", "Z = ρV.", "Impedance"],
        ["MEDIUM", "Seismic refraction requires", ["velocity increasing with depth", "velocity decreasing with depth", "constant velocity", "no layering"], "A", "Critical refraction.", "Refraction"],
        ["MEDIUM", "Z₁ = 2 and Z₂ = 6 (same units) give R of", ["0.5", "0.33", "3", "−0.5"], "A", "4/8.", "Impedance"],
        ["HARD", "A hidden layer problem in refraction occurs when a layer is", ["a low-velocity layer beneath a faster one", "very thick", "the surface layer", "saturated with water"], "A", "No critical refraction.", "Refraction"],
        ["HARD", "MASW is used to obtain", ["shear-wave velocity profiles", "density", "resistivity", "magnetic susceptibility"], "A", "Surface waves.", "Methods"],
      ],
    },
    "Radiometric prospecting": {
      lesson: [
        { id: "def", type: "text", heading: "Gamma-ray spectrometry", body: "Measures natural gamma radiation from potassium (⁴⁰K, 1.46 MeV), uranium (via ²¹⁴Bi, 1.76 MeV) and thorium (via ²⁰⁸Tl, 2.62 MeV). Ground, airborne and borehole surveys map lithology, alteration (potassium enrichment) and radioactive minerals. Radon emanometry detects buried uranium." },
        { id: "use", type: "callout", variant: "note", body: "Counts follow Poisson statistics, so precision improves with longer counting times; equivalent uranium (eU) and thorium (eTh) assume secular equilibrium." },
      ],
      mcqs: [
        ["EASY", "Radiometric surveys measure", ["natural gamma radiation", "gravity", "resistivity", "seismic velocity"], "A", "Radioactivity.", "Principles"],
        ["EASY", "Primary target of radiometric prospecting is", ["uranium", "coal", "groundwater", "salt"], "A", "Radioactive ores.", "Uses"],
        ["MEDIUM", "The potassium gamma peak is at", ["1.46 MeV", "2.62 MeV", "1.76 MeV", "0.66 MeV"], "A", "⁴⁰K.", "Spectrometry"],
        ["MEDIUM", "Thorium is measured through the gamma line of", ["²⁰⁸Tl at 2.62 MeV", "²¹⁴Bi", "⁴⁰K", "¹³⁷Cs"], "A", "Daughter.", "Spectrometry"],
        ["HARD", "Equivalent uranium values assume", ["secular equilibrium in the decay chain", "no radon", "constant potassium", "zero background"], "A", "Daughter-based.", "Interpretation"],
        ["HARD", "Statistical uncertainty in radiometric counts decreases with", ["longer counting time", "shorter counting time", "higher altitude", "more potassium"], "A", "Poisson √N.", "Statistics"],
      ],
    },
    "Geophysics for oil, minerals and groundwater": {
      lesson: [
        { id: "tab", type: "table", caption: "Method selection", headers: ["Target", "Main methods"], rows: [["Petroleum", "Seismic reflection (structure, stratigraphy), gravity and magnetics (basin framework), well logging"], ["Metallic minerals", "Magnetics, EM, IP, gravity, radiometrics"], ["Groundwater", "Resistivity (VES), EM, seismic refraction, GPR, magnetic resonance sounding"], ["Engineering sites", "Refraction, MASW, GPR, resistivity tomography"]] },
        { id: "int", type: "text", heading: "Integration", body: "Each method responds to a different physical property; combining them reduces ambiguity. Results are calibrated with boreholes and geology." },
      ],
      mcqs: [
        ["EASY", "The most important method for petroleum structures is", ["seismic reflection", "radiometrics", "SP", "VLF"], "A", "Imaging.", "Selection"],
        ["EASY", "Vertical electrical sounding is widely used for", ["groundwater exploration", "earthquake location", "oil reservoir imaging only", "dating rocks"], "A", "Aquifers.", "Selection"],
        ["MEDIUM", "Magnetite-rich iron ore is best located by", ["magnetic surveys", "seismic reflection", "SP", "radiometrics"], "A", "Susceptibility.", "Selection"],
        ["MEDIUM", "Combining several geophysical methods mainly", ["reduces interpretation ambiguity", "increases cost without benefit", "removes need for drilling", "changes rock properties"], "A", "Different properties.", "Integration"],
        ["HARD", "Magnetic resonance sounding is unusual because it responds directly to", ["water content", "rock density", "radioactivity", "seismic velocity"], "A", "Proton precession.", "Groundwater"],
        ["HARD", "Regional gravity and magnetics in oil exploration help to", ["outline basin geometry and basement", "image thin reservoirs", "measure porosity", "date sediments"], "A", "Framework.", "Petroleum"],
      ],
    },
  },

  Geomorphology: {
    "Geomorphic concepts, processes and agents": {
      lesson: [
        { id: "con", type: "table", caption: "Concepts", headers: ["Idea", "Proponent"], rows: [["Uniformitarianism", "Hutton, Lyell: 'the present is the key to the past'"], ["Cycle of erosion (youth, maturity, old age; peneplain)", "W. M. Davis"], ["Slope replacement", "W. Penck"], ["Pediplanation (parallel retreat)", "L. C. King"], ["Dynamic equilibrium", "G. K. Gilbert, J. T. Hack"], ["Base level", "J. W. Powell"]] },
        { id: "proc", type: "text", heading: "Processes and agents", body: "Endogenic processes (tectonics, volcanism) build relief; exogenic processes (weathering, mass wasting, erosion and deposition by rivers, wind, ice, waves and groundwater) reduce it. Karst landscapes (sinkholes, caves, stalactites) form by dissolution of carbonate rocks." },
      ],
      mcqs: [
        ["EASY", "'The present is the key to the past' expresses", ["uniformitarianism", "catastrophism", "isostasy", "plate tectonics"], "A", "Hutton and Lyell.", "Concepts"],
        ["EASY", "The cycle of erosion was proposed by", ["W. M. Davis", "Walther Penck", "Lester King", "Powell"], "A", "Peneplain.", "Concepts"],
        ["MEDIUM", "Karst landforms develop mainly on", ["limestone", "granite", "basalt", "shale"], "A", "Dissolution.", "Processes"],
        ["MEDIUM", "Pediplanation by parallel slope retreat was advocated by", ["Lester King", "Davis", "Gilbert", "Hack"], "A", "Africa.", "Concepts"],
        ["HARD", "The lowest level to which a stream can erode is its", ["base level", "graded profile", "knickpoint", "thalweg"], "A", "Powell.", "Concepts"],
        ["HARD", "Processes driven by Earth's internal energy are", ["endogenic", "exogenic", "aeolian", "fluvial"], "A", "Tectonics.", "Processes"],
      ],
    },
    "Landforms in continental and oceanic settings": {
      lesson: [
        { id: "oc", type: "table", caption: "Ocean-floor features", headers: ["Feature", "Description"], rows: [["Continental shelf", "Gently sloping to ≈ 130–200 m depth"], ["Continental slope and rise", "Steeper slope; sediment apron at base"], ["Abyssal plains", "Flat sediment-covered floors at ≈ 4–6 km"], ["Mid-ocean ridges", "Volcanic spreading centres"], ["Trenches", "Deepest features at subduction zones"], ["Seamounts and guyots", "Submarine volcanoes; guyots are flat-topped (eroded then subsided)"], ["Submarine canyons", "Cut by turbidity currents"], ["Coral reefs", "Fringing, barrier, atoll (Darwin's subsidence theory)"]] },
        { id: "co", type: "text", heading: "Continental landforms", body: "Shields and cratons (stable Precambrian cores), platforms, fold mountains, plateaus (e.g. Deccan) and plains (Indo-Gangetic) record tectonic setting and erosion history." },
      ],
      mcqs: [
        ["EASY", "A flat-topped seamount is a", ["guyot", "atoll", "trench", "ridge"], "A", "Eroded summit.", "Ocean"],
        ["EASY", "Abyssal plains lie at depths of about", ["4–6 km", "200 m", "10 km", "1 km"], "A", "Deep ocean.", "Ocean"],
        ["MEDIUM", "Submarine canyons are mainly cut by", ["turbidity currents", "tides", "glaciers", "wind"], "A", "Density flows.", "Ocean"],
        ["MEDIUM", "An atoll forms, according to Darwin, from", ["a fringing reef on a subsiding volcanic island", "a rising continent", "a glacier", "a delta"], "A", "Subsidence theory.", "Ocean"],
        ["HARD", "Stable Precambrian cores of continents are", ["cratons (shields)", "orogens", "rifts", "trenches"], "A", "Ancient.", "Continental"],
        ["HARD", "The continental shelf edge lies typically at about", ["130–200 m depth", "2000 m depth", "20 m depth", "6000 m depth"], "A", "Shelf break.", "Ocean"],
      ],
    },
    "Landscape evolution: tectonics, climate and base level": {
      lesson: [
        { id: "def", type: "text", heading: "Controls", body: "Landscapes reflect the competition between rock uplift and erosion. A fall in base level (sea-level drop or uplift) creates knickpoints that migrate upstream and incision; a rise causes aggradation. Climate changes discharge, sediment supply and vegetation, driving cycles of aggradation and incision. River capture and drainage reorganisation follow uplift and faulting." },
        { id: "f", type: "formula", label: "Stream power erosion", expression: "E = K Aᵐ Sⁿ (A drainage area as discharge proxy, S channel slope)" },
        { id: "idx", type: "table", caption: "Tectonic geomorphology indices", headers: ["Index", "Indicates"], rows: [["Mountain-front sinuosity (Smf)", "Low values: active fronts"], ["Valley floor width–height ratio (Vf)", "Low values: V-shaped, rapidly incising valleys"], ["Stream length–gradient (SL)", "Anomalies near active structures or resistant rocks"], ["Hypsometric integral", "High: youthful, little-eroded terrain"]] },
      ],
      mcqs: [
        ["EASY", "A drop in base level generally causes rivers to", ["incise", "aggrade", "meander less", "stop flowing"], "A", "Steeper gradient.", "Base level"],
        ["EASY", "Steps in a river profile that migrate upstream are", ["knickpoints", "levees", "point bars", "oxbows"], "A", "Base-level signals.", "Base level"],
        ["MEDIUM", "Low mountain-front sinuosity indicates", ["tectonically active fronts", "old eroded fronts", "glacial fronts", "coastal fronts"], "A", "Straight fronts.", "Indices"],
        ["MEDIUM", "In the stream power law, A is used as a proxy for", ["discharge", "slope", "rock strength", "sediment size"], "A", "Drainage area.", "Erosion"],
        ["HARD", "A low valley floor width-to-height ratio (Vf) indicates", ["active incision with V-shaped valleys", "wide mature valleys", "glacial U-valleys", "no erosion"], "A", "Uplift.", "Indices"],
        ["HARD", "Diversion of a river's headwaters by another river is", ["river capture (piracy)", "avulsion", "meander cutoff", "braiding"], "A", "Drainage reorganisation.", "Processes"],
      ],
    },
    "Quaternary geomorphology": {
      lesson: [
        { id: "def", type: "text", heading: "The Quaternary", body: "The Quaternary (2.58 Ma to present) is marked by glacial–interglacial cycles. During the Last Glacial Maximum (≈ 21 ka) sea level was about 120 m lower. The Holocene began 11.7 ka. Marine isotope stages (MIS) number climate states: odd numbers are warm, even numbers cold (MIS 1 is the Holocene)." },
        { id: "dat", type: "table", caption: "Dating methods", headers: ["Method", "Range and material"], rows: [["Radiocarbon", "To ≈ 50 ka; organic carbon"], ["Luminescence (OSL, TL)", "To ≈ 100s ka; burial age of quartz and feldspar"], ["Cosmogenic nuclides (¹⁰Be, ²⁶Al)", "Exposure ages and erosion rates"], ["U-series", "Corals, speleothems to ≈ 500 ka"]] },
      ],
      mcqs: [
        ["EASY", "The Quaternary began about", ["2.58 Ma", "66 Ma", "11.7 ka", "540 Ma"], "A", "Base of Gelasian.", "Chronology"],
        ["EASY", "The Holocene began about", ["11.7 ka", "2.58 Ma", "21 ka", "1 Ma"], "A", "Post-glacial.", "Chronology"],
        ["MEDIUM", "Sea level at the Last Glacial Maximum was lower by about", ["120 m", "10 m", "500 m", "1 km"], "A", "Ice volume.", "Sea level"],
        ["MEDIUM", "OSL dating measures", ["time since sediment grains were last exposed to light", "radiocarbon content", "exposure to cosmic rays", "magnetic polarity"], "A", "Burial age.", "Dating"],
        ["HARD", "Even-numbered marine isotope stages correspond to", ["glacial (cold) periods", "interglacial periods", "the Holocene", "volcanic events"], "A", "MIS convention.", "Chronology"],
        ["HARD", "Surface exposure ages of glacial boulders are obtained with", ["cosmogenic ¹⁰Be", "radiocarbon", "K–Ar", "fission tracks only"], "A", "In situ nuclides.", "Dating"],
      ],
    },
  },

  "Structural Geology": {
    "Stress and strain analysis and deformation mechanisms": {
      lesson: [
        { id: "f", type: "formula", label: "Strain measures", expression: "elongation e = (l − l₀)/l₀;  stretch S = l/l₀;  quadratic elongation λ = S²;  shear strain γ = tan ψ" },
        { id: "fl", type: "text", heading: "Strain ellipsoid and Flinn diagram", body: "Strain ellipsoid axes X ≥ Y ≥ Z. Flinn parameter k = (a − 1)/(b − 1), with a = X/Y and b = Y/Z: k > 1 prolate (constriction), k = 1 plane strain, k < 1 oblate (flattening). Pure shear is coaxial; simple shear is non-coaxial and rotates the strain axes." },
        { id: "mech", type: "table", caption: "Deformation mechanisms", headers: ["Mechanism", "Conditions"], rows: [["Cataclasis", "Low T, brittle fracturing and grain rotation"], ["Pressure solution", "Fluid-assisted, low T (stylolites)"], ["Dislocation creep", "Higher T; crystal-plastic, lattice-preferred orientation"], ["Diffusion creep", "High T, fine grains, low stress"], ["Twinning", "Calcite, plagioclase at low T"]] },
      ],
      mcqs: [
        ["EASY", "A 10 cm line stretched to 15 cm has elongation", ["0.5", "1.5", "2.25", "5"], "A", "(15 − 10)/10.", "Strain"],
        ["EASY", "Simple shear is", ["non-coaxial", "coaxial", "volume-increasing", "rigid rotation only"], "A", "Rotating axes.", "Strain"],
        ["MEDIUM", "A Flinn parameter k > 1 indicates", ["prolate (constrictional) strain", "oblate strain", "plane strain", "no strain"], "A", "Cigar shapes.", "Flinn"],
        ["MEDIUM", "The quadratic elongation for a stretch of 1.5 is", ["2.25", "1.5", "0.5", "1.22"], "A", "S².", "Strain"],
        ["HARD", "Stylolites are evidence of", ["pressure solution", "dislocation creep", "cataclasis", "twinning"], "A", "Dissolution seams.", "Mechanisms"],
        ["HARD", "Crystal-plastic deformation producing lattice-preferred orientation is", ["dislocation creep", "cataclasis", "pressure solution", "fracturing"], "A", "Glide and climb.", "Mechanisms"],
      ],
    },
    "Planar and linear structures: bedding, cleavage, schistosity and lineation": {
      lesson: [
        { id: "pl", type: "table", caption: "Planar structures", headers: ["Structure", "Notes"], rows: [["Bedding (S₀)", "Primary; graded and cross-bedding give way-up"], ["Slaty cleavage", "Fine, closely spaced, axial planar in low-grade rocks"], ["Crenulation cleavage", "Microfolding of an earlier fabric"], ["Schistosity", "Visible aligned micas in medium grade"], ["Gneissosity", "Compositional banding in high grade"]] },
        { id: "li", type: "table", caption: "Linear structures", headers: ["Lineation", "Origin"], rows: [["Mineral / stretching lineation", "Elongated grains parallel to X"], ["Intersection lineation", "Bedding–cleavage intersection, parallel to fold axes"], ["Crenulation lineation", "Hinges of microfolds"], ["Slickenlines", "Fault-surface striations showing slip"], ["Boudins and mullions", "Layer extension; corrugated contacts"]] },
        { id: "use", type: "callout", variant: "tip", body: "Cleavage–bedding relationships give vergence: on a fold limb, cleavage steeper than bedding indicates the right-way-up limb in upright folds and points to the nearest antiform." },
      ],
      mcqs: [
        ["EASY", "Primary layering in sedimentary rocks is", ["bedding", "schistosity", "cleavage", "lineation"], "A", "S₀.", "Planar"],
        ["EASY", "Striations on a fault surface are", ["slickenlines", "mullions", "boudins", "ripples"], "A", "Slip direction.", "Linear"],
        ["MEDIUM", "Graded bedding indicates", ["stratigraphic way-up", "fault slip", "cleavage", "metamorphic grade"], "A", "Fining upward.", "Planar"],
        ["MEDIUM", "Sausage-shaped segments of a competent layer are", ["boudins", "mullions", "crenulations", "stylolites"], "A", "Extension.", "Linear"],
        ["HARD", "An intersection lineation between bedding and axial-planar cleavage is parallel to the", ["fold hinge", "fold axial plane normal", "bedding dip direction", "strike of cleavage only"], "A", "Geometry.", "Linear"],
        ["HARD", "Crenulation cleavage forms by", ["microfolding of a pre-existing foliation", "sedimentation", "fracturing only", "melting"], "A", "Second fabric.", "Planar"],
      ],
    },
    Unconformities: {
      lesson: [
        { id: "tab", type: "table", caption: "Types", headers: ["Type", "Description"], rows: [["Angular unconformity", "Younger beds overlie tilted or folded older beds (Hutton's Siccar Point)"], ["Disconformity", "Parallel beds separated by an irregular erosion surface"], ["Paraconformity", "Parallel beds with no visible erosion; gap shown by fossils or dating"], ["Nonconformity", "Sediments over igneous or metamorphic basement"]] },
        { id: "sig", type: "text", heading: "Significance", body: "Unconformities record uplift, erosion or non-deposition (a hiatus) and are key surfaces in sequence stratigraphy. Basal conglomerates and palaeosols often mark them. In India, the Eparchaean Unconformity separates Archaean basement from Proterozoic (Purana) cover." },
      ],
      mcqs: [
        ["EASY", "Sediments resting on eroded granite form a", ["nonconformity", "disconformity", "paraconformity", "conformity"], "A", "Basement contact.", "Types"],
        ["EASY", "Younger beds over tilted older beds form an", ["angular unconformity", "disconformity", "paraconformity", "intrusion"], "A", "Discordance.", "Types"],
        ["MEDIUM", "A disconformity has", ["parallel beds with an erosion surface", "tilted lower beds", "igneous rock below", "no time gap"], "A", "Definition.", "Types"],
        ["MEDIUM", "The famous angular unconformity at Siccar Point was described by", ["James Hutton", "Charles Lyell", "William Smith", "Nicolaus Steno"], "A", "Scotland.", "History"],
        ["HARD", "A paraconformity is identified mainly by", ["fossils or radiometric ages showing a gap", "visible angular discordance", "basal conglomerate always", "igneous basement"], "A", "Cryptic.", "Types"],
        ["HARD", "The Eparchaean Unconformity in India separates", ["Archaean basement from Proterozoic cover", "Gondwana from Deccan", "Siwaliks from alluvium", "Vindhyan from Cuddapah"], "A", "Purana basins.", "India"],
      ],
    },
    "Shear zones, thrusts and superposed folding": {
      lesson: [
        { id: "sz", type: "text", heading: "Shear zones", body: "Ductile shear zones localise deformation; kinematic indicators give the sense of shear: S–C fabrics, σ- and δ-type porphyroclasts, mica fish, shear bands and asymmetric folds." },
        { id: "th", type: "table", caption: "Thrust systems", headers: ["Term", "Meaning"], rows: [["Ramp–flat geometry", "Thrusts climb across stiff layers and flatten along weak ones"], ["Duplex", "Horses stacked between floor and roof thrusts"], ["Imbricate fan", "Splaying thrusts"], ["Nappe", "Large transported sheet"], ["Klippe", "Erosional remnant of a thrust sheet surrounded by footwall"], ["Window (fenster)", "Hole eroded through a thrust sheet exposing footwall"], ["Thin- vs thick-skinned", "Basement uninvolved vs involved"]] },
        { id: "sp", type: "callout", variant: "note", body: "Ramsay's interference patterns of superposed folds: Type 1 dome-and-basin, Type 2 mushroom (crescent), Type 3 hook (refolded hinges), Type 0 redundant." },
      ],
      mcqs: [
        ["EASY", "An isolated remnant of a thrust sheet is a", ["klippe", "window", "duplex", "ramp"], "A", "Erosional outlier.", "Thrusts"],
        ["EASY", "S–C fabrics are used to determine", ["sense of shear", "rock age", "metamorphic grade", "porosity"], "A", "Kinematics.", "Shear zones"],
        ["MEDIUM", "An eroded hole exposing rocks beneath a thrust sheet is a", ["window (fenster)", "klippe", "nappe", "horse"], "A", "Definition.", "Thrusts"],
        ["MEDIUM", "Dome-and-basin patterns are Ramsay interference Type", ["1", "2", "3", "0"], "A", "Egg-carton.", "Superposed folding"],
        ["HARD", "Hook-shaped interference patterns (Type 3) form when", ["isoclinal folds are refolded with coaxial-like hinges", "two upright folds cross at right angles", "faults offset folds", "no refolding occurs"], "A", "Ramsay.", "Superposed folding"],
        ["HARD", "Thin-skinned thrust belts are characterised by", ["a basal décollement above uninvolved basement", "basement-cored uplifts", "normal faults", "strike-slip only"], "A", "Detachment.", "Thrusts"],
      ],
    },
    "Geological maps: interpretation and measurements": {
      lesson: [
        { id: "f", type: "formula", label: "Map measurements", expression: "apparent dip: tan α = tan δ · sin β (β = angle between strike and section);  true thickness on level ground t = w · sin δ (w = outcrop width perpendicular to strike)" },
        { id: "ex", type: "example", title: "Thickness and apparent dip", question: "Dip 30°, outcrop width 100 m; and a section 30° from strike through beds dipping 40°.", steps: ["t = 100 sin 30° = 50 m", "tan α = tan 40° × sin 30° = 0.42 → α ≈ 22.8°"], answer: "50 m; ≈ 23°" },
        { id: "rule", type: "text", heading: "Outcrop patterns", body: "Horizontal beds follow contours; vertical beds run straight across topography. Rule of Vs: in valleys, beds dipping upstream V upstream; beds dipping downstream V downstream if they dip more steeply than the valley gradient. The three-point problem finds strike and dip from three elevations on a plane." },
      ],
      mcqs: [
        ["EASY", "Horizontal beds on a map", ["follow topographic contours", "cross contours in straight lines", "form Vs downstream always", "do not outcrop"], "A", "Same elevation.", "Patterns"],
        ["EASY", "Vertical beds outcrop as", ["straight lines regardless of topography", "lines parallel to contours", "circles", "Vs upstream"], "A", "Vertical planes.", "Patterns"],
        ["MEDIUM", "Outcrop width 100 m perpendicular to strike with dip 30° on flat ground gives true thickness", ["50 m", "100 m", "87 m", "58 m"], "A", "w sin δ.", "Thickness"],
        ["MEDIUM", "Apparent dip is always", ["less than or equal to true dip", "greater than true dip", "equal to strike", "90°"], "A", "sin β ≤ 1.", "Dip"],
        ["HARD", "True dip 40° seen in a section 30° from strike gives an apparent dip of about", ["23°", "40°", "20°", "35°"], "A", "tan⁻¹(0.42).", "Dip"],
        ["HARD", "Determining strike and dip from three points of known elevation is the", ["three-point problem", "rule of Vs", "Flinn method", "stereonet rotation"], "A", "Classic exercise.", "Methods"],
      ],
    },
    "Stereographic projection": {
      lesson: [
        { id: "net", type: "table", caption: "Nets", headers: ["Net", "Use"], rows: [["Wulff (equal-angle)", "Preserves angles; geometric constructions"], ["Schmidt (equal-area)", "Preserves area; statistical fabric analysis and contouring"]] },
        { id: "rep", type: "text", heading: "Representation", body: "Lower-hemisphere projections plot planes as great circles and as poles (normals); lines plot as points by trend and plunge. The angle between two lines is measured along the great circle containing them. Fold axes: the β-axis is the intersection of limb great circles; in a π-diagram the poles to bedding fall on a great circle (π-girdle) whose pole is the fold axis. Rotations restore tilted beds or palaeocurrents." },
      ],
      mcqs: [
        ["EASY", "On a stereonet, a plane plots as a", ["great circle", "point", "small circle always", "straight line"], "A", "Projection.", "Representation"],
        ["EASY", "Statistical fabric diagrams use the", ["equal-area (Schmidt) net", "Wulff net", "Mercator projection", "polar grid"], "A", "Area preserved.", "Nets"],
        ["MEDIUM", "The pole to a plane represents its", ["normal", "strike line", "dip line", "trace"], "A", "Perpendicular.", "Representation"],
        ["MEDIUM", "In a π-diagram, the fold axis is the", ["pole to the best-fit girdle of bedding poles", "centre of the net", "mean pole", "intersection of poles"], "A", "Cylindrical fold.", "Folds"],
        ["HARD", "The angle between two lines is measured along the", ["great circle containing both", "primitive circle", "small circle through them", "radius only"], "A", "Construction.", "Representation"],
        ["HARD", "A plane dipping 90° plots as", ["a straight line through the centre", "the primitive circle", "a point at the centre", "a small circle"], "A", "Vertical plane.", "Representation"],
      ],
    },
  },
};
