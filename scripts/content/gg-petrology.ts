// GG · Geological Thermodynamics, Sedimentology, Metamorphic Petrology and Paleontology topics: lessons and practice
// MCQs (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const GG_PETROLOGY: Record<string, Record<string, TopicContent>> = {
  "Geological Thermodynamics": {
    "Schreinemakers' rules and mineral phase equilibria": {
      lesson: [
        { id: "inv", type: "text", heading: "Invariant points", body: "In a system of c components, an invariant point has c + 2 phases, from which c + 2 univariant reaction curves radiate. Each curve is labelled by the phase absent from it. Schreinemakers' rules fix the order of curves: the metastable extension of the reaction lacking a phase lies in the sector where that phase is stable, and no stable divariant field spans more than 180°." },
        { id: "al", type: "table", caption: "Al₂SiO₅ system (one component)", headers: ["Feature", "Detail"], rows: [["Phases", "Kyanite (high P), andalusite (low P), sillimanite (high T)"], ["Invariant (triple) point", "≈ 500 °C and 0.38 GPa (Holdaway 1971)"], ["Curves", "3 univariant reactions meet at the point"]] },
        { id: "cl", type: "formula", label: "Clapeyron slope", expression: "dP/dT = ΔS/ΔV for each univariant reaction" },
      ],
      mcqs: [
        ["EASY", "An invariant point in a one-component system has how many phases?", ["3", "1", "2", "4"], "A", "c + 2.", "Invariant points"],
        ["EASY", "The high-pressure Al₂SiO₅ polymorph is", ["kyanite", "andalusite", "sillimanite", "mullite"], "A", "Densest.", "Al₂SiO₅"],
        ["MEDIUM", "In a two-component system an invariant point has how many univariant curves?", ["4", "2", "3", "6"], "A", "c + 2.", "Invariant points"],
        ["MEDIUM", "In Schreinemakers' notation a reaction curve is labelled by", ["the phase absent from it", "its slope", "its temperature", "the dominant phase"], "A", "Convention.", "Rules"],
        ["HARD", "The Al₂SiO₅ triple point lies near", ["500 °C, 0.38 GPa", "900 °C, 2 GPa", "300 °C, 0.1 GPa", "700 °C, 1.5 GPa"], "A", "Holdaway.", "Al₂SiO₅"],
        ["HARD", "A reaction with ΔS > 0 and ΔV < 0 has a Clapeyron slope that is", ["negative", "positive", "zero", "infinite"], "A", "ΔS/ΔV.", "Clapeyron"],
      ],
    },
    "Activity–composition relations and solid solutions": {
      lesson: [
        { id: "f", type: "formula", label: "Chemical potential and activity", expression: "μᵢ = μᵢ° + RT ln aᵢ;  aᵢ = Xᵢγᵢ;  ideal site mixing: a = Xⁿ for n equivalent sites (e.g. pyrope: a = X_Mg³)" },
        { id: "ex", type: "example", title: "Garnet activity", question: "Ideal garnet with X_Mg = 0.8 on the dodecahedral site.", steps: ["a_pyrope = 0.8³"], answer: "≈ 0.51" },
        { id: "ss", type: "text", heading: "Solid solutions", body: "Complete solid solutions: olivine (Fo–Fa), plagioclase (Ab–An). Limited solid solutions develop a solvus and exsolve on cooling (alkali feldspar → perthite; pyroxenes). Non-ideal mixing is described by a regular-solution model, RT ln γ = W(1 − X)², where a positive W leads to unmixing." },
      ],
      mcqs: [
        ["EASY", "In an ideal solution the activity coefficient is", ["1", "0", "the mole fraction", "infinite"], "A", "γ = 1.", "Activity"],
        ["EASY", "Olivine forms a complete solid solution between", ["forsterite and fayalite", "albite and orthite", "quartz and feldspar", "calcite and dolomite"], "A", "Mg–Fe.", "Solid solutions"],
        ["MEDIUM", "For ideal garnet with X_Mg = 0.8, pyrope activity is about", ["0.51", "0.8", "0.64", "2.4"], "A", "X³.", "Activity"],
        ["MEDIUM", "A solvus in a phase diagram indicates", ["limited miscibility and exsolution", "complete solid solution", "melting", "polymorphism"], "A", "Unmixing.", "Solid solutions"],
        ["HARD", "In a regular solution, a large positive interaction parameter W favours", ["unmixing", "complete mixing", "ideal behaviour", "melting"], "A", "Positive excess energy.", "Non-ideal"],
        ["HARD", "Perthite forms from", ["exsolution of alkali feldspar on cooling", "plagioclase zoning", "olivine alteration", "quartz recrystallisation"], "A", "Solvus.", "Solid solutions"],
      ],
    },
    "Binary and ternary phase diagrams of igneous systems": {
      lesson: [
        { id: "bin", type: "table", caption: "Binary systems", headers: ["Type", "Example"], rows: [["Eutectic", "Diopside–anorthite (eutectic ≈ 1274 °C near Di₅₈An₄₂)"], ["Complete solid solution loop", "Albite–anorthite, forsterite–fayalite"], ["Peritectic (incongruent melting)", "Forsterite–silica: enstatite melts to forsterite + liquid"], ["Solvus with minimum", "Albite–orthoclase"]] },
        { id: "lev", type: "formula", label: "Lever rule", expression: "fraction of phase = opposite segment/total tie-line length" },
        { id: "ex", type: "example", title: "Di–An eutectic", question: "Bulk Di₇₀ cooled just to the eutectic (Di₅₈). Fraction of diopside crystals?", steps: ["(70 − 58)/(100 − 58)"], answer: "≈ 0.29 diopside, 0.71 liquid" },
        { id: "tern", type: "callout", variant: "note", body: "Ternary diagrams (e.g. Di–An–Fo, Ab–Or–Qz) show cotectic lines where two phases crystallise together and ternary eutectics or minima; the granite minimum in Ab–Or–Qz explains granite compositions." },
      ],
      mcqs: [
        ["EASY", "At a binary eutectic, the liquid crystallises", ["two solid phases together", "one phase only", "no phase", "a solid solution only"], "A", "Invariant.", "Binary"],
        ["EASY", "Plagioclase shows a", ["complete solid-solution loop", "simple eutectic", "peritectic", "solvus only"], "A", "Ab–An.", "Binary"],
        ["MEDIUM", "Bulk Di₇₀ at the Di₅₈ eutectic has a diopside crystal fraction of about", ["0.29", "0.70", "0.58", "0.12"], "A", "Lever rule.", "Lever rule"],
        ["MEDIUM", "Incongruent melting of enstatite to forsterite + liquid is an example of a", ["peritectic", "eutectic", "solvus", "cotectic"], "A", "Fo–SiO₂.", "Binary"],
        ["HARD", "A line in a ternary diagram along which two solids crystallise with liquid is a", ["cotectic", "tie line", "solvus", "isopleth"], "A", "Boundary curve.", "Ternary"],
        ["HARD", "In fractional crystallisation of plagioclase, the final liquid is", ["more sodic than in equilibrium crystallisation", "more calcic", "identical", "pure anorthite"], "A", "Zoning, isolation.", "Binary"],
      ],
    },
    "Speciation and saturation index in natural waters": {
      lesson: [
        { id: "si", type: "formula", label: "Saturation index", expression: "SI = log(IAP/Ksp);  SI > 0 supersaturated, SI = 0 equilibrium, SI < 0 undersaturated" },
        { id: "car", type: "table", caption: "Carbonate speciation (25 °C)", headers: ["pH range", "Dominant species"], rows: [["< 6.35", "H₂CO₃*"], ["6.35–10.33", "HCO₃⁻"], ["> 10.33", "CO₃²⁻"]] },
        { id: "ex", type: "example", title: "Calcite", question: "IAP = 10⁻⁸·⁰, Ksp(calcite) = 10⁻⁸·⁴⁸.", steps: ["SI = −8.0 − (−8.48)"], answer: "+0.48: supersaturated (calcite may precipitate)" },
        { id: "act", type: "callout", variant: "note", body: "Activities, not concentrations, enter IAP; activity coefficients fall with ionic strength (Debye–Hückel). Complexation (e.g. CaSO₄⁰) lowers free-ion activities." },
      ],
      mcqs: [
        ["EASY", "A saturation index of zero indicates", ["equilibrium", "supersaturation", "undersaturation", "no ions"], "A", "IAP = Ksp.", "SI"],
        ["EASY", "At pH 8 the dominant carbonate species is", ["HCO₃⁻", "CO₃²⁻", "H₂CO₃", "CO₂ gas"], "A", "Between pKa values.", "Speciation"],
        ["MEDIUM", "IAP = 10⁻⁸ and Ksp = 10⁻⁸·⁴⁸ give SI of", ["+0.48", "−0.48", "0", "+8.48"], "A", "Log ratio.", "SI"],
        ["MEDIUM", "Negative SI means the water will tend to", ["dissolve the mineral", "precipitate the mineral", "do nothing", "boil"], "A", "Undersaturated.", "SI"],
        ["HARD", "Increasing ionic strength generally makes activity coefficients", ["smaller", "larger", "equal to 1", "negative"], "A", "Debye–Hückel.", "Activity"],
        ["HARD", "Above pH ≈ 10.3 the dominant species is", ["CO₃²⁻", "HCO₃⁻", "H₂CO₃", "H⁺"], "A", "pKa₂.", "Speciation"],
      ],
    },
    "Eh–pH diagrams and redox equilibria": {
      lesson: [
        { id: "f", type: "formula", label: "Water stability limits (25 °C, 1 atm)", expression: "upper (O₂/H₂O): Eh = 1.23 − 0.059 pH;  lower (H₂O/H₂): Eh = −0.059 pH;  Nernst: Eh = E° + (0.059/n) log(ox/red)" },
        { id: "fe", type: "table", caption: "Iron Eh–pH fields", headers: ["Condition", "Stable species"], rows: [["Oxidising, acidic", "Fe³⁺"], ["Reducing, acidic to neutral", "Fe²⁺"], ["Oxidising, neutral to alkaline", "Fe(OH)₃ / hematite"], ["Reducing with sulphur", "Pyrite"], ["Reducing with carbonate", "Siderite"]] },
        { id: "ex", type: "example", title: "Limits at pH 7", question: "Water stability field at pH 7.", steps: ["Upper 1.23 − 0.413 = 0.817 V", "Lower −0.413 V"], answer: "−0.41 to +0.82 V" },
      ],
      mcqs: [
        ["EASY", "Eh measures", ["redox potential", "acidity", "salinity", "temperature"], "A", "Volts.", "Concepts"],
        ["EASY", "Pyrite is stable under", ["reducing, sulphur-bearing conditions", "strongly oxidising conditions", "very acidic oxidising water", "in air"], "A", "Eh–pH field.", "Iron"],
        ["MEDIUM", "The upper stability limit of water at pH 7 is about", ["+0.82 V", "+1.23 V", "0 V", "−0.41 V"], "A", "1.23 − 0.059 × 7.", "Limits"],
        ["MEDIUM", "Ferric hydroxide precipitates under", ["oxidising neutral conditions", "reducing acidic conditions", "anoxic sulphidic water", "pH 1"], "A", "Low solubility.", "Iron"],
        ["HARD", "The slope of the water stability lines on an Eh–pH diagram is", ["−0.059 V per pH unit", "+0.059 V per pH unit", "zero", "−1.23 V per pH unit"], "A", "Nernst.", "Limits"],
        ["HARD", "pe and Eh are related by", ["pe = Eh/0.059 (at 25 °C)", "pe = 0.059 Eh", "pe = −Eh", "pe = pH − Eh"], "A", "Electron activity.", "Concepts"],
      ],
    },
  },

  Sedimentology: {
    "Sediment texture and grain-size statistics": {
      lesson: [
        { id: "phi", type: "formula", label: "Phi scale and Folk–Ward statistics", expression: "φ = −log₂ d(mm);  graphic mean Mz = (φ₁₆ + φ₅₀ + φ₈₄)/3;  sorting σ = (φ₈₄ − φ₁₆)/4 + (φ₉₅ − φ₅)/6.6" },
        { id: "sort", type: "table", caption: "Sorting classes (σφ)", headers: ["Value", "Class"], rows: [["< 0.35", "Very well sorted"], ["0.35–0.50", "Well sorted"], ["0.50–1.00", "Moderately (well) sorted"], ["1.00–2.00", "Poorly sorted"], ["> 2.00", "Very poorly sorted"]] },
        { id: "mat", type: "text", heading: "Textural maturity", body: "Folk's stages: immature (clay matrix), submature (poorly sorted), mature (well sorted, subangular), supermature (well sorted, rounded). Beach sands are often negatively skewed (fines winnowed); dune and river sands tend to be positively skewed." },
      ],
      mcqs: [
        ["EASY", "A grain of 0.25 mm diameter has a φ value of", ["2", "−2", "0.25", "4"], "A", "−log₂ 0.25.", "Phi"],
        ["EASY", "Larger φ values mean", ["finer grains", "coarser grains", "better sorting", "more rounding"], "A", "Negative log.", "Phi"],
        ["MEDIUM", "φ₁₆ = 1.5, φ₅₀ = 2, φ₈₄ = 2.5 give a graphic mean of", ["2.0φ", "1.5φ", "2.5φ", "6φ"], "A", "Average.", "Statistics"],
        ["MEDIUM", "A σφ of 0.3 indicates", ["very well sorted sediment", "poorly sorted sediment", "moderately sorted", "very poorly sorted"], "A", "Folk–Ward.", "Sorting"],
        ["HARD", "A supermature sandstone is", ["well sorted with rounded grains and no clay", "clay-rich", "poorly sorted", "angular"], "A", "Folk.", "Maturity"],
        ["HARD", "Beach sands are commonly", ["negatively skewed", "positively skewed", "bimodal always", "unsorted"], "A", "Winnowed fines.", "Statistics"],
      ],
    },
    "Sedimentary structures and fluid flow": {
      lesson: [
        { id: "f", type: "formula", label: "Flow parameters", expression: "Re = ρUL/μ (laminar vs turbulent);  Fr = U/√(gh) (lower regime Fr < 1, upper Fr ≳ 1);  Stokes: v = (ρs − ρf) g d²/(18μ)" },
        { id: "bed", type: "table", caption: "Bedform sequence with increasing flow", headers: ["Regime", "Bedforms"], rows: [["Lower flow regime", "Ripples → dunes (cross-bedding)"], ["Transition", "Washed-out dunes"], ["Upper flow regime", "Plane bed (parting lineation) → antidunes"]] },
        { id: "str", type: "text", heading: "Diagnostic structures", body: "Graded bedding and the Bouma sequence (Ta–Te) record turbidity currents; hummocky cross-stratification indicates storms; herringbone cross-bedding indicates tidal reversals; sole marks (flute and groove casts) give palaeocurrents; mud cracks indicate exposure; load casts and flame structures form by soft-sediment deformation." },
      ],
      mcqs: [
        ["EASY", "Graded bedding is typical of", ["turbidites", "aeolian dunes", "evaporites", "reefs"], "A", "Waning flow.", "Structures"],
        ["EASY", "Herringbone cross-bedding indicates", ["tidal currents", "wind", "glaciers", "lava flows"], "A", "Reversing flow.", "Structures"],
        ["MEDIUM", "Antidunes form in the", ["upper flow regime", "lower flow regime", "still water", "aeolian setting only"], "A", "Fr ≈ 1.", "Bedforms"],
        ["MEDIUM", "A flow of 1 m/s in 0.5 m depth has a Froude number of about", ["0.45", "1.4", "2", "0.05"], "A", "1/√(9.81 × 0.5).", "Flow"],
        ["HARD", "Stokes' law predicts settling velocity proportional to", ["grain diameter squared", "grain diameter", "square root of diameter", "diameter cubed"], "A", "d².", "Flow"],
        ["HARD", "Hummocky cross-stratification is formed by", ["storm waves on the shelf", "rivers", "wind", "deep turbidity currents"], "A", "Oscillatory flow.", "Structures"],
      ],
    },
    "Petrology of sandstones, carbonates and mudrocks": {
      lesson: [
        { id: "ss", type: "table", caption: "Sandstones (QFL, Pettijohn / Folk)", headers: ["Type", "Definition"], rows: [["Quartz arenite", "> 90–95% quartz"], ["Arkose", "> 25% feldspar"], ["Litharenite", "Rock fragments dominant"], ["Wacke (greywacke)", "> 15% muddy matrix"]] },
        { id: "carb", type: "table", caption: "Carbonates (Dunham)", headers: ["Class", "Fabric"], rows: [["Mudstone", "Mud-supported, < 10% grains"], ["Wackestone", "Mud-supported, > 10% grains"], ["Packstone", "Grain-supported with mud"], ["Grainstone", "Grain-supported, no mud"], ["Boundstone", "Organically bound (reefs)"]] },
        { id: "mud", type: "text", heading: "Mudrocks and diagenesis", body: "Shale is fissile, mudstone blocky. Folk's carbonate names combine allochems with micrite or sparite (oosparite, biomicrite). Diagenesis includes compaction, cementation, dolomitisation and clay transformation (smectite to illite with burial)." },
      ],
      mcqs: [
        ["EASY", "A sandstone with more than 25% feldspar is an", ["arkose", "quartz arenite", "litharenite", "chert"], "A", "Definition.", "Sandstones"],
        ["EASY", "A carbonate with grain support and no mud is a", ["grainstone", "packstone", "wackestone", "mudstone"], "A", "Dunham.", "Carbonates"],
        ["MEDIUM", "Wackes contain more than about", ["15% matrix", "50% feldspar", "90% quartz", "5% carbonate"], "A", "Muddy.", "Sandstones"],
        ["MEDIUM", "A limestone of ooids in sparry cement is, in Folk's scheme, an", ["oosparite", "biomicrite", "micrite", "dismicrite"], "A", "Allochem + cement.", "Carbonates"],
        ["HARD", "With deep burial, smectite clays transform to", ["illite", "kaolinite", "chlorite only", "glauconite"], "A", "Diagenesis.", "Diagenesis"],
        ["HARD", "Reef framework rocks are classified in Dunham's scheme as", ["boundstone", "grainstone", "packstone", "mudstone"], "A", "Bound.", "Carbonates"],
      ],
    },
    "Sedimentary facies, environments and cyclicity": {
      lesson: [
        { id: "w", type: "text", heading: "Walther's law", body: "In a conformable succession, facies that occur vertically adjacent were deposited in laterally adjacent environments. This underpins facies models and sequence stratigraphy." },
        { id: "env", type: "table", caption: "Environments", headers: ["Environment", "Signature"], rows: [["Alluvial fan", "Poorly sorted conglomerates, debris flows"], ["Braided river", "Gravel bars, low sinuosity"], ["Meandering river", "Fining-upward point-bar cycles"], ["Aeolian", "Large-scale cross-beds, well-sorted frosted grains"], ["Delta", "Coarsening-upward progradational cycles"], ["Tidal flat", "Flaser and lenticular bedding, herringbone cross-beds"], ["Deep sea", "Turbidites, pelagic oozes"]] },
        { id: "cyc", type: "callout", variant: "note", body: "Cyclicity: Carboniferous cyclothems, Milankovitch-driven cycles, shallowing-upward parasequences, autocyclic channel switching." },
      ],
      mcqs: [
        ["EASY", "Fining-upward cycles are typical of", ["meandering river point bars", "deltas", "aeolian dunes", "reefs"], "A", "Lateral accretion.", "Environments"],
        ["EASY", "Coarsening-upward successions are typical of", ["prograding deltas", "point bars", "turbidite tails", "lakes only"], "A", "Progradation.", "Environments"],
        ["MEDIUM", "Walther's law relates vertical facies successions to", ["laterally adjacent environments", "random events", "metamorphism", "tectonic uplift only"], "A", "Statement.", "Facies"],
        ["MEDIUM", "Flaser and lenticular bedding indicate", ["tidal flats", "deserts", "glaciers", "deep sea"], "A", "Sand–mud alternation.", "Environments"],
        ["HARD", "Repeated coal-bearing cycles of the Carboniferous are", ["cyclothems", "varves", "parasequence sets only", "turbidites"], "A", "Glacio-eustasy.", "Cyclicity"],
        ["HARD", "Walther's law does not apply across", ["unconformities", "conformable contacts", "gradational boundaries", "single formations"], "A", "Conformity needed.", "Facies"],
      ],
    },
    "Provenance and basin analysis": {
      lesson: [
        { id: "prov", type: "text", heading: "Provenance", body: "Detrital composition reveals source: Dickinson's QFL diagrams distinguish continental blocks (craton interior, uplifted basement), recycled orogens and magmatic arcs. Heavy minerals (ZTR index = zircon + tourmaline + rutile for maturity), detrital zircon U–Pb ages and geochemistry trace sources. The chemical index of alteration CIA = Al₂O₃/(Al₂O₃ + CaO* + Na₂O + K₂O) × 100 measures weathering intensity." },
        { id: "bas", type: "table", caption: "Basin types", headers: ["Type", "Example"], rows: [["Rift", "East African lakes, Cambay"], ["Passive margin", "Atlantic margins"], ["Foreland", "Indo-Gangetic, Siwalik"], ["Forearc and back-arc", "Subduction-related"], ["Intracratonic", "Vindhyan, Michigan"], ["Pull-apart", "Strike-slip bends (Dead Sea)"]] },
        { id: "sub", type: "callout", variant: "note", body: "Basin analysis integrates facies, palaeocurrents, provenance and subsidence history (backstripping)." },
      ],
      mcqs: [
        ["EASY", "QFL diagrams are used to determine", ["sandstone provenance and tectonic setting", "metamorphic grade", "fossil age", "porosity"], "A", "Dickinson.", "Provenance"],
        ["EASY", "The Indo-Gangetic basin is a", ["foreland basin", "rift basin", "passive margin", "pull-apart basin"], "A", "Himalayan load.", "Basins"],
        ["MEDIUM", "The ZTR index measures", ["mineralogical maturity of heavy minerals", "temperature", "porosity", "salinity"], "A", "Stable minerals.", "Provenance"],
        ["MEDIUM", "Detrital zircon U–Pb ages are used to", ["identify source terranes", "measure porosity", "date diagenesis only", "estimate water depth"], "A", "Provenance.", "Provenance"],
        ["HARD", "Al₂O₃ 15, CaO* 1, Na₂O 3, K₂O 3 (mol) give a CIA of about", ["68", "15", "50", "85"], "A", "15/22 × 100.", "Weathering"],
        ["HARD", "Removing sediment and water loads to reconstruct tectonic subsidence is", ["backstripping", "decompaction only", "palinspastic restoration", "flexure"], "A", "Subsidence analysis.", "Basins"],
      ],
    },
  },

  "Metamorphic Petrology": {
    "Metamorphic structures and textures": {
      lesson: [
        { id: "tab", type: "table", caption: "Textures", headers: ["Texture", "Description"], rows: [["Granoblastic", "Equant grains, 120° triple junctions"], ["Porphyroblastic", "Large crystals (garnet) in finer matrix"], ["Poikiloblastic", "Porphyroblasts with many inclusions"], ["Lepidoblastic / nematoblastic", "Aligned platy / prismatic minerals"], ["Helicitic (snowball) trails", "Rotated inclusion trails: syn-tectonic growth"], ["Relict (palimpsest)", "Preserved protolith textures"]] },
        { id: "names", type: "text", heading: "Structures and naming", body: "Foliations (slaty cleavage, schistosity, gneissic banding) and lineations record deformation. Prefixes 'ortho-' and 'para-' denote igneous and sedimentary protoliths (orthogneiss, paragneiss); 'meta-' plus protolith name (metabasalt) is also used." },
      ],
      mcqs: [
        ["EASY", "Large garnet crystals in a fine matrix show", ["porphyroblastic texture", "granoblastic texture", "ophitic texture", "glassy texture"], "A", "Porphyroblasts.", "Textures"],
        ["EASY", "A gneiss derived from granite is an", ["orthogneiss", "paragneiss", "metapelite", "hornfels"], "A", "Igneous protolith.", "Naming"],
        ["MEDIUM", "Equant grains meeting at 120° triple junctions describe", ["granoblastic texture", "lepidoblastic texture", "helicitic texture", "mylonitic texture"], "A", "Textural equilibrium.", "Textures"],
        ["MEDIUM", "Spiral inclusion trails in garnet indicate", ["growth during deformation", "growth after deformation", "melting", "weathering"], "A", "Snowball garnet.", "Textures"],
        ["HARD", "Preserved original sedimentary or igneous features in a metamorphic rock are", ["relict (palimpsest) textures", "granoblastic textures", "porphyroblasts", "foliations"], "A", "Inheritance.", "Textures"],
        ["HARD", "Aligned micas define a", ["lepidoblastic fabric", "nematoblastic fabric", "decussate fabric", "granoblastic fabric"], "A", "Platy minerals.", "Textures"],
      ],
    },
    "Metamorphic facies and grades": {
      lesson: [
        { id: "fac", type: "table", caption: "Facies (Eskola)", headers: ["Facies", "Typical mafic assemblage / conditions"], rows: [["Zeolite, prehnite–pumpellyite", "Very low grade"], ["Greenschist", "Chlorite + actinolite + epidote + albite"], ["Amphibolite", "Hornblende + plagioclase"], ["Granulite", "Orthopyroxene + clinopyroxene + plagioclase (high T, dry)"], ["Blueschist", "Glaucophane + lawsonite (high P, low T)"], ["Eclogite", "Omphacite + garnet (high P)"], ["Hornfels facies", "Contact metamorphism, low P"]] },
        { id: "gr", type: "text", heading: "Grade and isograds", body: "Metamorphic grade increases mainly with temperature. Isograds mark first appearances of index minerals. Barrovian sequences (medium P: garnet, staurolite, kyanite, sillimanite) contrast with Buchan sequences (low P: andalusite, cordierite)." },
      ],
      mcqs: [
        ["EASY", "Glaucophane is diagnostic of the", ["blueschist facies", "greenschist facies", "granulite facies", "hornfels facies"], "A", "Blue amphibole.", "Facies"],
        ["EASY", "Hornblende + plagioclase in metabasite indicates", ["amphibolite facies", "zeolite facies", "eclogite facies", "blueschist facies"], "A", "Assemblage.", "Facies"],
        ["MEDIUM", "Eclogite consists mainly of", ["garnet and omphacite", "chlorite and albite", "glaucophane and lawsonite", "orthopyroxene and plagioclase"], "A", "High P.", "Facies"],
        ["MEDIUM", "A line joining first appearances of an index mineral is an", ["isograd", "isopach", "isochron", "isotherm"], "A", "Mapping.", "Grade"],
        ["HARD", "Buchan-type metamorphism differs from Barrovian in having", ["lower pressure with andalusite and cordierite", "higher pressure with kyanite", "no garnet ever", "only blueschists"], "A", "Low P/T.", "Grade"],
        ["HARD", "Granulite facies is characterised by", ["orthopyroxene in mafic rocks at high T", "chlorite", "lawsonite", "zeolites"], "A", "Dry high T.", "Facies"],
      ],
    },
    "Extreme metamorphism and paired metamorphic belts": {
      lesson: [
        { id: "ext", type: "table", caption: "Extreme conditions", headers: ["Type", "Indicators and examples"], rows: [["Ultrahigh-temperature (UHT, > 900 °C)", "Sapphirine + quartz, osumilite; Eastern Ghats, Napier Complex"], ["Ultrahigh-pressure (UHP, > ≈ 2.7 GPa)", "Coesite, microdiamond; Dabie Shan, Kokchetav, Western Gneiss Region, Tso Morari"]] },
        { id: "pb", type: "text", heading: "Paired belts (Miyashiro)", body: "In Japan, a high-P/low-T belt (Sanbagawa) lies on the trench side and a low-P/high-T belt (Ryoke–Abukuma) on the arc side, reflecting cold subducting slabs versus hot arc crust. UHP rocks show that continental crust can be subducted to > 100 km and returned." },
      ],
      mcqs: [
        ["EASY", "Coesite in metamorphic rocks indicates", ["ultrahigh pressure", "low pressure", "contact metamorphism", "weathering"], "A", "High-P silica.", "UHP"],
        ["EASY", "Paired metamorphic belts were described by", ["Miyashiro", "Eskola", "Barrow", "Goldschmidt"], "A", "Japan.", "Paired belts"],
        ["MEDIUM", "The high-P/low-T belt in a paired system lies on the", ["trench side", "arc side", "back-arc", "craton"], "A", "Cold slab.", "Paired belts"],
        ["MEDIUM", "Sapphirine + quartz is diagnostic of", ["ultrahigh-temperature metamorphism", "blueschist facies", "zeolite facies", "UHP"], "A", "> 900 °C.", "UHT"],
        ["HARD", "Tso Morari in Ladakh is known for", ["UHP eclogites with coesite", "UHT granulites", "zeolite facies", "contact aureoles"], "A", "Himalayan subduction.", "UHP"],
        ["HARD", "UHP terranes demonstrate that", ["continental crust can be subducted deeply and exhumed", "the mantle never mixes", "crust cannot be subducted", "metamorphism is shallow"], "A", "> 100 km.", "UHP"],
      ],
    },
    "Mineral reactions and chemographic projections": {
      lesson: [
        { id: "rx", type: "table", caption: "Reaction types", headers: ["Type", "Example"], rows: [["Polymorphic", "Kyanite = sillimanite"], ["Devolatilisation", "Calcite + quartz = wollastonite + CO₂; dehydration of muscovite"], ["Net-transfer", "Changes modal amounts and assemblages"], ["Exchange", "Fe–Mg exchange between garnet and biotite"], ["Continuous vs discontinuous", "Gradual composition change vs abrupt assemblage change"]] },
        { id: "ch", type: "text", heading: "Chemographic diagrams", body: "ACF (A = Al₂O₃ + Fe₂O₃ − Na₂O − K₂O, C = CaO, F = FeO + MgO + MnO) and AKF diagrams show assemblages for given conditions. The AFM (Thompson) diagram projects pelite compositions from muscovite (or K-feldspar), quartz and H₂O. Goldschmidt's mineralogical phase rule: number of phases ≤ number of components in a rock under arbitrary P–T." },
      ],
      mcqs: [
        ["EASY", "Kyanite = sillimanite is a", ["polymorphic reaction", "dehydration reaction", "exchange reaction", "decarbonation"], "A", "Same composition.", "Reactions"],
        ["EASY", "Calcite + quartz = wollastonite + CO₂ is a", ["decarbonation reaction", "dehydration", "polymorphic", "oxidation"], "A", "CO₂ released.", "Reactions"],
        ["MEDIUM", "The AFM diagram for pelites projects from", ["muscovite (or K-feldspar), quartz and H₂O", "plagioclase", "calcite", "garnet"], "A", "Thompson.", "Chemography"],
        ["MEDIUM", "Fe–Mg exchange between garnet and biotite is the basis of a", ["geothermometer", "geobarometer only", "dating method", "facies name"], "A", "Ferry–Spear.", "Reactions"],
        ["HARD", "Goldschmidt's mineralogical phase rule states that the number of phases is", ["at most the number of components", "always greater than components", "equal to F + 2", "unrelated"], "A", "p ≤ c.", "Phase rule"],
        ["HARD", "A reaction where assemblages persist while mineral compositions change gradually is", ["continuous", "discontinuous", "polymorphic", "invariant"], "A", "Divariant.", "Reactions"],
      ],
    },
    "Metamorphism of pelitic, mafic and carbonate rocks": {
      lesson: [
        { id: "tab", type: "table", caption: "Progressive sequences", headers: ["Protolith", "Sequence with increasing grade"], rows: [["Pelites", "Chlorite → biotite → garnet → staurolite → kyanite → sillimanite → K-feldspar + sillimanite (muscovite breakdown) → migmatites"], ["Mafic rocks", "Greenschist (chl + act + ep + ab) → amphibolite (hbl + pl) → granulite; or blueschist → eclogite at high P"], ["Siliceous dolomites", "Talc → tremolite → diopside → forsterite → wollastonite (Bowen's decarbonation series)"]] },
        { id: "x", type: "callout", variant: "note", body: "Carbonate reactions depend strongly on fluid composition (X_CO₂), so they are shown on T–X_CO₂ diagrams." },
      ],
      mcqs: [
        ["EASY", "Metapelites are derived from", ["shales", "basalts", "limestones", "granites"], "A", "Al-rich.", "Pelites"],
        ["EASY", "Greenschist facies metabasalt contains", ["chlorite, actinolite, epidote and albite", "garnet and omphacite", "orthopyroxene", "sillimanite"], "A", "Green minerals.", "Mafic"],
        ["MEDIUM", "In siliceous dolomites, the first new mineral with increasing grade is", ["talc", "wollastonite", "forsterite", "diopside"], "A", "Bowen's series.", "Carbonates"],
        ["MEDIUM", "The highest-grade aluminosilicate in Barrovian pelites is", ["sillimanite", "kyanite", "andalusite", "staurolite"], "A", "Temperature.", "Pelites"],
        ["HARD", "Carbonate reaction temperatures depend strongly on", ["fluid X_CO₂", "grain size", "colour", "magnetism"], "A", "T–X diagrams.", "Carbonates"],
        ["HARD", "Muscovite breakdown at high grade produces", ["K-feldspar + sillimanite (+ melt)", "chlorite", "talc", "glaucophane"], "A", "Second sillimanite isograd.", "Pelites"],
      ],
    },
    "Fluids and bulk composition in metamorphism": {
      lesson: [
        { id: "bc", type: "text", heading: "Bulk composition", body: "The protolith composition largely determines which minerals can form: pelites, basites, carbonates and quartzofeldspathic rocks develop different assemblages at the same P–T. Most metamorphism is close to isochemical apart from volatiles." },
        { id: "fl", type: "table", caption: "Fluids", headers: ["Process", "Effect"], rows: [["Devolatilisation", "Releases H₂O and CO₂; subduction fluids trigger arc melting"], ["Infiltration", "Externally derived fluids shift X_CO₂ and drive reactions"], ["Metasomatism", "Chemical change by fluid transport: skarns, rodingites"], ["Internal buffering", "Reactions hold fluid composition along a curve"], ["Fluid presence", "Lowers melting temperatures, enhances reaction rates"]] },
      ],
      mcqs: [
        ["EASY", "Metamorphism without change in bulk composition (except volatiles) is", ["isochemical", "metasomatic", "allochemical", "magmatic"], "A", "Closed system.", "Bulk composition"],
        ["EASY", "Skarns form by", ["metasomatism of carbonates near intrusions", "regional metamorphism of shale", "weathering", "evaporation"], "A", "Fluid transport.", "Metasomatism"],
        ["MEDIUM", "Fluids released from subducting slabs cause", ["melting in the mantle wedge", "cooling of the crust", "evaporite formation", "glaciation"], "A", "Flux melting.", "Fluids"],
        ["MEDIUM", "Addition of water to a rock generally", ["lowers its melting temperature", "raises its melting temperature", "has no effect", "stops reactions"], "A", "Wet solidus.", "Fluids"],
        ["HARD", "Rodingites are Ca-metasomatised rocks associated with", ["serpentinites", "granites", "limestones", "coal"], "A", "Ophiolites.", "Metasomatism"],
        ["HARD", "Internal buffering of fluid composition occurs when", ["reactions produce or consume volatiles to keep X_CO₂ on a reaction curve", "fluids are absent", "the system is open to large fluxes", "temperature is constant"], "A", "Greenwood.", "Fluids"],
      ],
    },
    "Thermobarometry and timing of metamorphism": {
      lesson: [
        { id: "tb", type: "table", caption: "Thermobarometers", headers: ["Method", "Basis"], rows: [["Garnet–biotite", "Fe–Mg exchange thermometer"], ["Two-pyroxene", "Ca exchange; granulites"], ["Ti-in-zircon, Zr-in-rutile", "Trace-element thermometers"], ["GASP", "3 anorthite = grossular + 2 Al₂SiO₅ + quartz: barometer"], ["Phengite Si content", "Barometer for high-P rocks"], ["Pseudosections", "Phase diagrams for a given bulk composition (THERMOCALC, Perple_X)"]] },
        { id: "pt", type: "text", heading: "P–T–t paths and timing", body: "Clockwise P–T paths (burial, heating, then exhumation) typify collisional orogens; anticlockwise paths reflect magmatic heating before loading. U–Pb ages of zircon and monazite date growth; Ar–Ar ages record cooling below closure temperatures. Porphyroblast–matrix relations define pre-, syn- and post-tectonic growth. Pressure converts to depth at about 1 GPa per 35 km." },
        { id: "ex", type: "example", title: "Depth", question: "P = 0.8 GPa with ρ = 2800 kg/m³.", steps: ["z = P/(ρg) = 0.8 × 10⁹/(2800 × 9.81)"], answer: "≈ 29 km" },
      ],
      mcqs: [
        ["EASY", "Garnet–biotite Fe–Mg exchange is used as a", ["geothermometer", "geobarometer", "chronometer", "hygrometer"], "A", "Temperature sensitive.", "Thermometry"],
        ["EASY", "The GASP equilibrium is a", ["geobarometer", "thermometer", "dating method", "fluid inclusion method"], "A", "Volume change.", "Barometry"],
        ["MEDIUM", "0.8 GPa in crust of density 2800 kg/m³ corresponds to about", ["29 km", "8 km", "80 km", "2.9 km"], "A", "P/ρg.", "Depth"],
        ["MEDIUM", "Clockwise P–T paths are typical of", ["continental collision", "contact aureoles", "ocean ridges", "weathering"], "A", "Burial then heating.", "P–T paths"],
        ["HARD", "Ar–Ar ages of hornblende in high-grade rocks usually record", ["cooling below the closure temperature", "peak metamorphism", "protolith age", "deposition"], "A", "Diffusion.", "Timing"],
        ["HARD", "Phase diagrams calculated for a specific rock composition are", ["pseudosections", "petrogenetic grids", "Harker diagrams", "isochrons"], "A", "Bulk-specific.", "Thermobarometry"],
      ],
    },
  },

  Paleontology: {
    "Diversity of life and mass extinctions": {
      lesson: [
        { id: "big5", type: "table", caption: "The 'Big Five' extinctions", headers: ["Event", "Age and probable causes"], rows: [["End-Ordovician", "≈ 444 Ma; glaciation, sea-level fall"], ["Late Devonian", "≈ 372 Ma; anoxia"], ["End-Permian (largest)", "≈ 252 Ma; Siberian Traps, warming, anoxia, acidification (≈ 90% of marine species)"], ["End-Triassic", "≈ 201 Ma; CAMP volcanism"], ["End-Cretaceous", "66 Ma; Chicxulub impact (iridium anomaly, Alvarez 1980) and Deccan volcanism"]] },
        { id: "div", type: "text", heading: "Diversity through time", body: "Major radiations: the Cambrian explosion (≈ 539 Ma onward), the Great Ordovician Biodiversification Event and the Cenozoic mammal radiation. Sepkoski's compilations show background extinction punctuated by mass extinctions, followed by recoveries and turnover of dominant groups." },
      ],
      mcqs: [
        ["EASY", "The largest mass extinction occurred at the end of the", ["Permian", "Cretaceous", "Ordovician", "Devonian"], "A", "≈ 252 Ma.", "Extinctions"],
        ["EASY", "Dinosaurs (non-avian) died out at", ["66 Ma", "252 Ma", "201 Ma", "444 Ma"], "A", "K–Pg.", "Extinctions"],
        ["MEDIUM", "The iridium anomaly at the K–Pg boundary was reported by", ["Alvarez and colleagues", "Sepkoski", "Darwin", "Cuvier"], "A", "1980.", "Extinctions"],
        ["MEDIUM", "The end-Permian extinction is most closely linked to", ["Siberian Traps volcanism", "Chicxulub impact", "Deccan Traps", "Ice ages only"], "A", "LIP.", "Extinctions"],
        ["HARD", "The end-Triassic extinction is associated with the", ["Central Atlantic Magmatic Province", "Siberian Traps", "Rajmahal Traps", "Ontong Java"], "A", "≈ 201 Ma.", "Extinctions"],
        ["HARD", "The end-Ordovician extinction is attributed mainly to", ["glaciation and sea-level fall", "an asteroid impact", "flood basalts", "ozone depletion only"], "A", "Gondwanan ice.", "Extinctions"],
      ],
    },
    "Taphonomy and fossilisation": {
      lesson: [
        { id: "def", type: "text", heading: "Taphonomy", body: "Taphonomy studies the processes from death to discovery: decay (necrolysis), biostratinomy (transport, burial) and diagenesis. Hard parts, rapid burial and low oxygen favour preservation." },
        { id: "modes", type: "table", caption: "Modes of preservation", headers: ["Mode", "Description"], rows: [["Permineralisation", "Pores filled with minerals (petrified wood)"], ["Replacement", "Original material replaced (silicification, pyritisation)"], ["Recrystallisation", "Aragonite → calcite"], ["Carbonisation", "Thin carbon films (plants, graptolites)"], ["Moulds and casts", "Impressions and infillings"], ["Unaltered", "Amber, frozen, tar pits"], ["Trace fossils", "Tracks, burrows, borings (ichnofossils)"]] },
        { id: "lag", type: "callout", variant: "note", body: "Konservat-Lagerstätten preserve soft tissues: Burgess Shale (Cambrian), Solnhofen (Jurassic, Archaeopteryx), Messel (Eocene). Seilacher's ichnofacies (Skolithos → Cruziana → Zoophycos → Nereites) track increasing water depth." },
      ],
      mcqs: [
        ["EASY", "Petrified wood forms mainly by", ["permineralisation", "carbonisation", "freezing", "amber"], "A", "Mineral filling.", "Modes"],
        ["EASY", "Footprints and burrows are", ["trace fossils", "body fossils", "microfossils", "index fossils"], "A", "Ichnofossils.", "Modes"],
        ["MEDIUM", "The Burgess Shale is famous for", ["soft-bodied Cambrian fossils", "dinosaur eggs", "Jurassic birds", "Eocene mammals"], "A", "Lagerstätte.", "Lagerstätten"],
        ["MEDIUM", "Conversion of aragonite shells to calcite is", ["recrystallisation", "carbonisation", "pyritisation", "permineralisation"], "A", "Polymorph change.", "Modes"],
        ["HARD", "The deep-water ichnofacies is", ["Nereites", "Skolithos", "Cruziana", "Glossifungites"], "A", "Seilacher.", "Ichnofacies"],
        ["HARD", "Archaeopteryx was found in the", ["Solnhofen limestone", "Burgess Shale", "Messel pit", "Ediacara Hills"], "A", "Jurassic.", "Lagerstätten"],
      ],
    },
    "Functional morphology of invertebrates": {
      lesson: [
        { id: "tab", type: "table", caption: "Groups", headers: ["Group", "Key morphology"], rows: [["Bivalves", "Two valves usually mirror images; plane of symmetry between valves; hinge teeth, muscle scars; pallial sinus indicates siphons (burrowers)"], ["Brachiopods", "Unequal valves (pedicle and brachial); symmetry plane bisects each valve; lophophore feeding"], ["Gastropods", "Single coiled shell, mostly dextral; torsion"], ["Echinoids", "Pentameral symmetry; regular (epifaunal) vs irregular (bilateral, burrowing)"], ["Ammonoids", "Septal sutures: goniatitic (Palaeozoic), ceratitic (Triassic), ammonitic (Jurassic–Cretaceous); siphuncle"], ["Trilobites", "Cephalon, thorax, pygidium; Cambrian index fossils"]] },
      ],
      mcqs: [
        ["EASY", "Brachiopods differ from bivalves in that", ["each valve is symmetrical about a plane through it", "valves are mirror images of each other", "they have no shell", "they coil"], "A", "Symmetry.", "Brachiopods"],
        ["EASY", "Trilobites are divided into cephalon, thorax and", ["pygidium", "siphuncle", "umbo", "lophophore"], "A", "Tail shield.", "Trilobites"],
        ["MEDIUM", "A pallial sinus in a bivalve indicates", ["siphons and an infaunal habit", "cementation", "swimming", "no muscles"], "A", "Retraction.", "Bivalves"],
        ["MEDIUM", "Irregular echinoids are adapted to", ["burrowing", "grazing on rocks only", "swimming", "attachment"], "A", "Bilateral.", "Echinoids"],
        ["HARD", "Complex frilled 'ammonitic' sutures are typical of", ["Jurassic–Cretaceous ammonites", "Palaeozoic goniatites", "Triassic ceratites", "Nautilus"], "A", "Suture evolution.", "Ammonoids"],
        ["HARD", "Brachiopods feed using a", ["lophophore", "radula", "siphon", "tube feet"], "A", "Ciliated organ.", "Brachiopods"],
      ],
    },
    Microfossils: {
      lesson: [
        { id: "tab", type: "table", caption: "Groups", headers: ["Group", "Test and uses"], rows: [["Foraminifera", "Calcareous or agglutinated; planktic and benthic; biostratigraphy, palaeoclimate (δ¹⁸O), oil exploration"], ["Calcareous nannofossils", "Coccoliths; chalk; high-resolution Mesozoic–Cenozoic zonation"], ["Radiolaria", "Siliceous; radiolarian cherts, deep-water"], ["Diatoms", "Siliceous; marine and freshwater; diatomite"], ["Ostracods", "Bivalved crustaceans; salinity indicators"], ["Conodonts", "Phosphatic; Cambrian–Triassic; Conodont Alteration Index for thermal maturity"], ["Palynomorphs", "Pollen, spores, dinocysts; terrestrial and marine correlation"]] },
        { id: "ccd", type: "callout", variant: "note", body: "Below the carbonate compensation depth (CCD, ≈ 4–5 km) calcareous tests dissolve, leaving siliceous oozes and red clays." },
      ],
      mcqs: [
        ["EASY", "Foraminifera tests are usually made of", ["calcium carbonate", "silica", "phosphate", "chitin only"], "A", "Calcareous.", "Groups"],
        ["EASY", "Radiolaria have skeletons of", ["silica", "calcite", "aragonite", "apatite"], "A", "Opal.", "Groups"],
        ["MEDIUM", "Chalk is composed mainly of", ["coccoliths", "radiolaria", "diatoms", "conodonts"], "A", "Nannofossils.", "Groups"],
        ["MEDIUM", "Calcareous oozes are absent below the", ["carbonate compensation depth", "photic zone", "shelf break", "thermocline"], "A", "Dissolution.", "CCD"],
        ["HARD", "Conodont colour alteration indicates", ["thermal maturity of rocks", "water depth", "salinity", "age directly"], "A", "CAI.", "Groups"],
        ["HARD", "Ostracods are", ["bivalved crustaceans", "single-celled protists", "algae", "sponges"], "A", "Arthropods.", "Groups"],
      ],
    },
    "Morphometrics and statistical analysis of fossils": {
      lesson: [
        { id: "allo", type: "formula", label: "Allometry", expression: "y = a·xᵇ;  log y = log a + b log x;  b = 1 isometry, b > 1 positive allometry, b < 1 negative allometry" },
        { id: "meth", type: "table", caption: "Methods", headers: ["Method", "Use"], rows: [["Bivariate plots and regression", "Growth relationships, species discrimination"], ["Principal component analysis", "Reduce many measurements to main axes of variation"], ["Landmark-based geometric morphometrics", "Procrustes superimposition of shape"], ["Raup's coiling parameters", "Shell shape (W, D, T) of coiled shells"], ["Statistical tests", "t-tests, ANOVA to compare samples"]] },
      ],
      mcqs: [
        ["EASY", "Allometry describes", ["change in shape with size", "change in age", "fossil colour", "rock density"], "A", "Differential growth.", "Allometry"],
        ["EASY", "An allometric exponent b = 1 indicates", ["isometric growth", "positive allometry", "negative allometry", "no growth"], "A", "Shape constant.", "Allometry"],
        ["MEDIUM", "On a log–log plot, the slope of the regression equals", ["the allometric exponent b", "a", "log a", "the correlation"], "A", "Linearisation.", "Allometry"],
        ["MEDIUM", "Reducing many correlated measurements to a few axes uses", ["principal component analysis", "radiometric dating", "Walther's law", "cladistics only"], "A", "PCA.", "Methods"],
        ["HARD", "Procrustes superimposition is used in", ["landmark-based geometric morphometrics", "radiocarbon dating", "facies analysis", "seismic processing"], "A", "Shape analysis.", "Methods"],
        ["HARD", "Raup's parameters W, D and T describe", ["coiled shell geometry", "trilobite segments", "pollen size", "bone density"], "A", "Theoretical morphology.", "Methods"],
      ],
    },
    "Vertebrate paleontology": {
      lesson: [
        { id: "tl", type: "table", caption: "Milestones", headers: ["Event", "Time"], rows: [["Jawless fishes", "Ordovician–Devonian"], ["'Age of Fishes'", "Devonian"], ["Fish-to-tetrapod transition (Tiktaalik)", "≈ 375 Ma"], ["Amniotes (reptiles)", "Carboniferous"], ["Dinosaurs (Saurischia, Ornithischia by pelvis)", "Triassic–Cretaceous"], ["Archaeopteryx", "Late Jurassic"], ["Mammal radiation", "Cenozoic"]] },
        { id: "ind", type: "text", heading: "Indian vertebrate record", body: "Lameta Formation dinosaurs (e.g. Rajasaurus) and eggs of Jabalpur and Gujarat; Siwalik mammals including the hominoid Sivapithecus (formerly Ramapithecus); early whale relatives (Indohyus, Ambulocetus-type forms) in Kutch and the Himalayan foothills." },
      ],
      mcqs: [
        ["EASY", "The Devonian is called the", ["Age of Fishes", "Age of Reptiles", "Age of Mammals", "Age of Trilobites"], "A", "Diversification.", "Milestones"],
        ["EASY", "Archaeopteryx is a transitional form between", ["dinosaurs and birds", "fish and amphibians", "reptiles and mammals", "apes and humans"], "A", "Jurassic.", "Milestones"],
        ["MEDIUM", "Tiktaalik illustrates the transition from", ["fish to tetrapods", "reptiles to mammals", "dinosaurs to birds", "whales to land mammals"], "A", "≈ 375 Ma.", "Milestones"],
        ["MEDIUM", "Dinosaurs are divided into Saurischia and Ornithischia based on", ["pelvis structure", "teeth", "skull openings", "size"], "A", "Hip.", "Dinosaurs"],
        ["HARD", "Sivapithecus fossils come from the", ["Siwalik Group", "Gondwana Supergroup", "Vindhyan Supergroup", "Deccan intertrappeans"], "A", "Miocene.", "India"],
        ["HARD", "The amniotic egg first appeared in the", ["Carboniferous", "Cambrian", "Cretaceous", "Silurian"], "A", "Early reptiles.", "Milestones"],
      ],
    },
    "Paleoecology and paleoenvironments": {
      lesson: [
        { id: "ind", type: "table", caption: "Environmental indicators", headers: ["Parameter", "Fossil evidence"], rows: [["Salinity", "Stenohaline groups (corals, echinoderms, brachiopods, cephalopods) indicate normal marine water"], ["Depth", "Planktic/benthic foraminifera ratio rises with depth; ichnofacies; photosynthetic organisms in photic zone"], ["Temperature", "Reef corals and larger forams in warm water; δ¹⁸O of shells"], ["Oxygen", "Absence of bioturbation and benthos indicates anoxia"], ["Substrate and energy", "Life habits: infaunal vs epifaunal, suspension vs deposit feeders"]] },
        { id: "gond", type: "text", heading: "Palaeogeography", body: "Shared fossils across continents (Glossopteris flora, Mesosaurus, Lystrosaurus) supported Gondwana reconstruction. Palaeoecology applies uniformitarian analogues with care, since extinct organisms may have had different tolerances." },
      ],
      mcqs: [
        ["EASY", "Glossopteris flora supports the existence of", ["Gondwana", "Laurasia only", "Pangaea's breakup in the Cenozoic", "the Tethys only"], "A", "Southern continents.", "Palaeogeography"],
        ["EASY", "Reef-building corals indicate", ["warm, shallow, clear marine water", "deep cold water", "freshwater lakes", "deserts"], "A", "Photic.", "Indicators"],
        ["MEDIUM", "Stenohaline organisms such as echinoderms indicate", ["normal marine salinity", "freshwater", "hypersaline lagoons", "brackish estuaries"], "A", "Narrow tolerance.", "Indicators"],
        ["MEDIUM", "An increasing planktic/benthic foraminifera ratio suggests", ["greater water depth", "shallower water", "lower salinity", "higher temperature only"], "A", "Open ocean.", "Indicators"],
        ["HARD", "Laminated black shales lacking bioturbation indicate", ["anoxic bottom waters", "high-energy shorelines", "aeolian deposits", "glacial ice"], "A", "No burrowers.", "Indicators"],
        ["HARD", "Mesosaurus fossils in South America and Africa support", ["continental drift", "sea-floor ages", "isostasy", "glacial rebound"], "A", "Freshwater reptile.", "Palaeogeography"],
      ],
    },
  },
};
