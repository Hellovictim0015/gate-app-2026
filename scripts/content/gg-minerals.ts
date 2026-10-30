// GG · Crystallography and Mineralogy, Geochemistry and Igneous Petrology topics: lessons and practice MCQs (original
// content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const GG_MINERALS: Record<string, Record<string, TopicContent>> = {
  "Crystallography and Mineralogy": {
    "Crystal symmetry, forms and twinning": {
      lesson: [
        { id: "sym", type: "text", heading: "Symmetry", body: "Symmetry elements are mirror planes, rotation axes (1-, 2-, 3-, 4- and 6-fold only; 5-fold is incompatible with lattices), a centre of symmetry and rotoinversion axes. Combinations give 32 crystal classes in 7 crystal systems (cubic, tetragonal, hexagonal, trigonal, orthorhombic, monoclinic, triclinic), 14 Bravais lattices and 230 space groups. The holohedral cubic class has 3 four-fold, 4 three-fold and 6 two-fold axes, 9 mirror planes and a centre." },
        { id: "tw", type: "table", caption: "Forms and twins", headers: ["Term", "Examples"], rows: [["Closed forms", "Cube, octahedron, dodecahedron"], ["Open forms", "Pinacoid, prism, pyramid"], ["Polysynthetic (lamellar) twins", "Albite twinning in plagioclase"], ["Simple / penetration twins", "Carlsbad twins in orthoclase; spinel-law twins"]] },
      ],
      mcqs: [
        ["EASY", "The number of crystal systems is", ["7", "32", "14", "230"], "A", "Standard.", "Symmetry"],
        ["EASY", "The number of crystal classes (point groups) is", ["32", "7", "14", "230"], "A", "Standard.", "Symmetry"],
        ["MEDIUM", "Five-fold rotation axes are absent in crystals because", ["they cannot tile space periodically", "atoms are too large", "of chemical bonding", "they are too symmetric"], "A", "Lattice restriction.", "Symmetry"],
        ["MEDIUM", "Repeated albite twinning gives plagioclase its", ["polysynthetic striations", "conchoidal fracture", "colour", "cleavage at 90°"], "A", "Lamellae.", "Twinning"],
        ["HARD", "The holohedral cubic class has how many mirror planes?", ["9", "3", "6", "13"], "A", "3 + 6.", "Symmetry"],
        ["HARD", "A form that cannot enclose space by itself, such as a prism, is", ["an open form", "a closed form", "a twin", "a space group"], "A", "Definition.", "Forms"],
      ],
    },
    "Crystallographic projections": {
      lesson: [
        { id: "def", type: "text", heading: "Projections", body: "Each face is represented by its pole (normal) on a sphere (spherical projection), then projected to a plane: stereographic projection preserves angles; gnomonic projection plots zones as straight lines. Steno's law states that interfacial angles are constant for a given mineral. Faces whose intersection edges are parallel form a zone around a zone axis." },
        { id: "f", type: "formula", label: "Weiss zone law", expression: "a face (hkl) lies in zone [uvw] if hu + kv + lw = 0" },
      ],
      mcqs: [
        ["EASY", "Constancy of interfacial angles is", ["Steno's law", "Bragg's law", "Hooke's law", "Weiss law"], "A", "1669.", "Laws"],
        ["EASY", "A crystal face is represented in projection by its", ["pole (normal)", "edge", "corner", "colour"], "A", "Convention.", "Projections"],
        ["MEDIUM", "Faces with mutually parallel edges belong to the same", ["zone", "form", "twin", "class"], "A", "Zone axis.", "Zones"],
        ["MEDIUM", "In the gnomonic projection, zones appear as", ["straight lines", "great circles", "small circles", "points"], "A", "Projection property.", "Projections"],
        ["HARD", "Does face (110) lie in zone [001]?", ["Yes, since 1·0 + 1·0 + 0·1 = 0", "No", "Only in cubic crystals", "Cannot be determined"], "A", "Weiss zone law.", "Zones"],
        ["HARD", "The stereographic projection is preferred in crystallography because it", ["preserves angles", "preserves areas", "plots zones as lines", "shows colour"], "A", "Conformal.", "Projections"],
      ],
    },
    "Classification and physical properties of minerals": {
      lesson: [
        { id: "cls", type: "table", caption: "Classification by anion group (Dana)", headers: ["Class", "Examples"], rows: [["Native elements", "Gold, copper, graphite, diamond"], ["Sulphides", "Pyrite, galena, sphalerite, chalcopyrite"], ["Oxides and hydroxides", "Hematite, magnetite, corundum, goethite"], ["Halides", "Halite, fluorite"], ["Carbonates", "Calcite, dolomite, siderite"], ["Sulphates", "Gypsum, barite, anhydrite"], ["Phosphates", "Apatite, monazite"], ["Silicates", "Most rock-forming minerals"]] },
        { id: "prop", type: "text", heading: "Physical properties", body: "Colour (often unreliable), streak (hematite red-brown, pyrite greenish-black), lustre (metallic, vitreous, resinous), hardness, cleavage and fracture (quartz conchoidal), specific gravity (galena ≈ 7.5, barite ≈ 4.5, quartz 2.65), tenacity, magnetism (magnetite) and reaction with acid (calcite effervesces)." },
      ],
      mcqs: [
        ["EASY", "Galena is a", ["sulphide", "oxide", "carbonate", "silicate"], "A", "PbS.", "Classification"],
        ["EASY", "Calcite reacts with dilute HCl by", ["effervescing", "turning red", "melting", "becoming magnetic"], "A", "CO₂ release.", "Properties"],
        ["MEDIUM", "Hematite gives a streak that is", ["red-brown", "black", "white", "green"], "A", "Diagnostic.", "Properties"],
        ["MEDIUM", "Quartz breaks with", ["conchoidal fracture", "perfect cubic cleavage", "basal cleavage", "rhombohedral cleavage"], "A", "No cleavage.", "Properties"],
        ["HARD", "Among these, the highest specific gravity belongs to", ["galena", "barite", "quartz", "calcite"], "A", "≈ 7.5.", "Properties"],
        ["HARD", "Monazite, a source of REE and thorium, is a", ["phosphate", "sulphate", "carbonate", "oxide"], "A", "(Ce,La,Th)PO₄.", "Classification"],
      ],
    },
    "Optical mineralogy": {
      lesson: [
        { id: "cls", type: "table", caption: "Optical classes", headers: ["Class", "Crystal systems"], rows: [["Isotropic", "Cubic minerals and glass (no birefringence)"], ["Uniaxial", "Tetragonal, hexagonal, trigonal (one optic axis)"], ["Biaxial", "Orthorhombic, monoclinic, triclinic (two optic axes, 2V)"]] },
        { id: "f", type: "formula", label: "Retardation", expression: "Δ = thickness × birefringence;  standard thin section 30 μm; quartz (δ ≈ 0.009) → Δ ≈ 270 nm (first-order grey–white)" },
        { id: "prop", type: "text", heading: "Properties observed", body: "Plane-polarised light: colour, pleochroism, relief, cleavage; Becke line moves into the higher-index medium when the focus is raised. Crossed polars: interference colours (Michel-Lévy chart), extinction (parallel, inclined, symmetrical), twinning. Conoscopic light gives interference figures for optic sign and 2V." },
      ],
      mcqs: [
        ["EASY", "Isotropic minerals belong to the", ["cubic system", "tetragonal system", "monoclinic system", "triclinic system"], "A", "Equal axes.", "Classes"],
        ["EASY", "Under crossed polars an isotropic mineral appears", ["dark in all positions", "brightly coloured", "pleochroic", "twinned"], "A", "No birefringence.", "Properties"],
        ["MEDIUM", "Quartz (δ ≈ 0.009) in a 30 μm section has retardation of about", ["270 nm", "27 nm", "2700 nm", "900 nm"], "A", "30,000 nm × 0.009.", "Retardation"],
        ["MEDIUM", "Uniaxial minerals have", ["one optic axis", "two optic axes", "no optic axis", "three optic axes"], "A", "Definition.", "Classes"],
        ["HARD", "On raising the focus, the Becke line moves", ["into the medium of higher refractive index", "into the lower-index medium", "nowhere", "perpendicular to the edge"], "A", "Relief test.", "Properties"],
        ["HARD", "Calcite shows very high-order interference colours because of its", ["very high birefringence (≈ 0.17)", "isotropy", "low relief", "twinning"], "A", "Δ large.", "Retardation"],
      ],
    },
    "Mineral nucleation and growth": {
      lesson: [
        { id: "nuc", type: "text", heading: "Nucleation", body: "Crystals nucleate from supersaturated solutions or undercooled melts. Homogeneous nucleation requires overcoming an energy barrier from surface energy; heterogeneous nucleation on existing surfaces is easier. The critical radius r* = 2γ/ΔGv falls as undercooling increases." },
        { id: "tex", type: "table", caption: "Textural consequences", headers: ["Condition", "Result"], rows: [["Slow cooling (low ΔT)", "Few nuclei, large crystals"], ["Rapid cooling (high ΔT)", "Many nuclei, fine grains; glass if nucleation suppressed"], ["Two-stage cooling", "Porphyritic texture"], ["Very high ΔT", "Skeletal, dendritic or spherulitic crystals"], ["Changing melt composition", "Normal zoning (Ca-rich core to Na-rich rim in plagioclase)"], ["Prolonged annealing", "Ostwald ripening and grain coarsening"]] },
      ],
      mcqs: [
        ["EASY", "Slow cooling of magma produces", ["large crystals", "glass", "many tiny crystals", "no crystals"], "A", "Few nuclei.", "Textures"],
        ["EASY", "Nucleation on an existing surface is", ["heterogeneous nucleation", "homogeneous nucleation", "ripening", "resorption"], "A", "Lower barrier.", "Nucleation"],
        ["MEDIUM", "A porphyritic texture indicates", ["two stages of cooling", "uniform slow cooling", "metamorphism", "weathering"], "A", "Phenocrysts in groundmass.", "Textures"],
        ["MEDIUM", "Normal zoning in plagioclase is", ["Ca-rich core and Na-rich rim", "Na-rich core and Ca-rich rim", "uniform composition", "K-rich core"], "A", "Falling temperature.", "Growth"],
        ["HARD", "The critical nucleus radius r* = 2γ/ΔGv decreases with", ["greater undercooling", "higher surface energy", "less supersaturation", "higher temperature"], "A", "Larger ΔGv.", "Nucleation"],
        ["HARD", "Growth of large grains at the expense of small ones is", ["Ostwald ripening", "nucleation", "twinning", "exsolution"], "A", "Surface energy reduction.", "Growth"],
      ],
    },
    "Mineral chemistry and cation recalculation": {
      lesson: [
        { id: "cls", type: "text", heading: "Elements", body: "Major elements (> 1 wt%), minor (0.1–1 wt%) and trace (< 0.1 wt%, reported in ppm). Rare earth elements (La–Lu, often with Y) are divided into light (LREE) and heavy (HREE); patterns are normalised to chondrite. Plagioclase accommodates Eu²⁺, giving Eu anomalies; oxidising seawater depletes Ce." },
        { id: "rec", type: "table", caption: "Structural formula recalculation", headers: ["Step", "Action"], rows: [["1", "Divide oxide wt% by molecular weight → molar proportions"], ["2", "Convert to cation and oxygen proportions"], ["3", "Normalise to a fixed oxygen basis: olivine 4, pyroxene 6, feldspar 8, garnet 12, amphibole 23"], ["4", "Compute end-members, e.g. Fo = Mg/(Mg + Fe) × 100"]] },
        { id: "ex", type: "example", title: "Olivine", question: "Recalculated cations: Mg 1.8, Fe 0.2 per 4 O.", steps: ["Fo = 1.8/2.0 × 100"], answer: "Fo₉₀" },
      ],
      mcqs: [
        ["EASY", "Trace elements are usually reported in", ["ppm", "wt% only", "mol% only", "g/cm³"], "A", "Low concentrations.", "Elements"],
        ["EASY", "Olivine formulas are normalised to", ["4 oxygens", "6 oxygens", "8 oxygens", "12 oxygens"], "A", "(Mg,Fe)₂SiO₄.", "Recalculation"],
        ["MEDIUM", "Mg = 1.8 and Fe = 0.2 cations give an olivine composition of", ["Fo₉₀", "Fo₁₀", "Fo₈₀", "Fa₉₀"], "A", "Mg#.", "Recalculation"],
        ["MEDIUM", "Pyroxene formulas are normalised to", ["6 oxygens", "4 oxygens", "8 oxygens", "23 oxygens"], "A", "M₂T₂O₆.", "Recalculation"],
        ["HARD", "A negative Eu anomaly in a melt suggests", ["plagioclase fractionation or residual plagioclase", "garnet in the source", "seawater alteration", "zircon growth"], "A", "Eu²⁺ in plagioclase.", "REE"],
        ["HARD", "REE patterns are commonly normalised to", ["chondritic meteorite values", "seawater", "granite", "the core"], "A", "Primitive reference.", "REE"],
      ],
    },
  },

  Geochemistry: {
    "Nucleosynthesis and cosmic abundances": {
      lesson: [
        { id: "proc", type: "table", caption: "Processes", headers: ["Process", "Products"], rows: [["Big Bang", "H, He, some Li"], ["Hydrogen burning (p–p, CNO)", "He"], ["Helium burning (triple-alpha)", "C, O"], ["Advanced burning", "Up to the Fe–Ni peak (maximum binding energy per nucleon)"], ["s-process (slow neutron capture)", "Heavy elements in AGB stars"], ["r-process (rapid neutron capture)", "Heavy elements in supernovae and neutron-star mergers"]] },
        { id: "ab", type: "text", heading: "Abundances", body: "Solar-system abundances fall with atomic number, with H and He dominant, a peak at Fe, depletion of Li, Be and B (destroyed in stars, made by spallation), and higher abundances of even-Z elements (Oddo–Harkins rule). CI carbonaceous chondrites match solar photosphere composition for non-volatile elements." },
      ],
      mcqs: [
        ["EASY", "The most abundant element in the universe is", ["hydrogen", "helium", "oxygen", "iron"], "A", "Big Bang.", "Abundances"],
        ["EASY", "Elements heavier than iron are made mainly by", ["neutron capture", "hydrogen burning", "helium burning", "fission"], "A", "s and r processes.", "Processes"],
        ["MEDIUM", "The triple-alpha process produces", ["carbon", "iron", "uranium", "lithium"], "A", "3 ⁴He → ¹²C.", "Processes"],
        ["MEDIUM", "The Oddo–Harkins rule states that", ["even-Z elements are more abundant than neighbouring odd-Z", "odd-Z dominate", "abundance increases with Z", "all are equal"], "A", "Nuclear stability.", "Abundances"],
        ["HARD", "Li, Be and B are anomalously low because they are", ["destroyed in stellar interiors", "too heavy", "made only in supernovae", "volatile"], "A", "Fragile nuclei.", "Abundances"],
        ["HARD", "Meteorites matching the solar photosphere composition are", ["CI carbonaceous chondrites", "iron meteorites", "achondrites", "pallasites"], "A", "Primitive.", "Abundances"],
      ],
    },
    Meteorites: {
      lesson: [
        { id: "tab", type: "table", caption: "Classes", headers: ["Class", "Notes"], rows: [["Chondrites (≈ 86% of falls)", "Undifferentiated; chondrules; ordinary, carbonaceous (CI most primitive), enstatite"], ["Achondrites", "Differentiated: HED (from Vesta), SNC (Martian), lunar"], ["Stony-irons", "Pallasites (olivine in metal), mesosiderites"], ["Irons", "Fe–Ni metal; Widmanstätten pattern of kamacite and taenite"]] },
        { id: "age", type: "callout", variant: "note", body: "Calcium–aluminium-rich inclusions (CAIs) in chondrites are the oldest solids, ≈ 4.567 Ga. Patterson (1956) used meteorite Pb isotopes to date the Earth at ≈ 4.55 Ga." },
      ],
      mcqs: [
        ["EASY", "The most common meteorites among falls are", ["chondrites", "irons", "pallasites", "achondrites"], "A", "≈ 86%.", "Classes"],
        ["EASY", "Chondrules are found in", ["chondrites", "iron meteorites", "lunar basalts", "tektites"], "A", "Definition.", "Classes"],
        ["MEDIUM", "The Widmanstätten pattern occurs in", ["iron meteorites", "chondrites", "achondrites", "carbonaceous chondrites"], "A", "Kamacite–taenite.", "Classes"],
        ["MEDIUM", "HED meteorites are thought to come from", ["asteroid Vesta", "Mars", "the Moon", "Ceres"], "A", "Spectral match.", "Classes"],
        ["HARD", "The oldest dated solids in the solar system are", ["CAIs (≈ 4.567 Ga)", "chondrules (≈ 3.8 Ga)", "lunar maria", "zircons from Jack Hills"], "A", "Refractory inclusions.", "Ages"],
        ["HARD", "Earth's age was determined by Patterson using", ["Pb isotopes in meteorites", "radiocarbon", "K–Ar on basalts", "Rb–Sr in granite"], "A", "1956.", "Ages"],
      ],
    },
    "Geochemical classification and distribution of elements": {
      lesson: [
        { id: "gc", type: "table", caption: "Goldschmidt classification", headers: ["Group", "Affinity", "Examples"], rows: [["Lithophile", "Silicates and oxides", "Na, K, Ca, Mg, Al, REE, U, Th"], ["Siderophile", "Metallic iron", "Fe, Ni, Co, Pt-group, Au"], ["Chalcophile", "Sulphides", "Cu, Zn, Pb, S, As, Ag"], ["Atmophile", "Gas phase", "N, noble gases"]] },
        { id: "dist", type: "text", heading: "Distribution", body: "The crust is dominated by O (≈ 46 wt%), Si (≈ 28%), Al (≈ 8%), Fe, Ca, Na, K and Mg, and is enriched in incompatible elements (K, Rb, U, Th, LREE). The mantle retains compatible elements (Mg, Ni, Cr); the core is Fe–Ni with a light element and holds most siderophiles." },
      ],
      mcqs: [
        ["EASY", "The most abundant element in the crust by weight is", ["oxygen", "silicon", "aluminium", "iron"], "A", "≈ 46%.", "Distribution"],
        ["EASY", "Elements with affinity for metallic iron are", ["siderophile", "lithophile", "chalcophile", "atmophile"], "A", "Goldschmidt.", "Classification"],
        ["MEDIUM", "Copper and zinc are typically", ["chalcophile", "siderophile", "atmophile", "lithophile"], "A", "Sulphides.", "Classification"],
        ["MEDIUM", "Uranium and thorium are concentrated in the", ["continental crust", "core", "lower mantle", "atmosphere"], "A", "Incompatible.", "Distribution"],
        ["HARD", "Platinum-group elements are depleted in the mantle mainly because they", ["partitioned into the core", "are volatile", "entered the crust", "were never accreted"], "A", "Siderophile.", "Distribution"],
        ["HARD", "Nickel and chromium are concentrated in the mantle because they are", ["compatible in mantle minerals", "incompatible", "volatile", "chalcophile only"], "A", "Olivine, spinel.", "Distribution"],
      ],
    },
    "Planetary differentiation": {
      lesson: [
        { id: "seq", type: "text", heading: "Earth's differentiation", body: "Accretion of planetesimals and a giant impact heated the early Earth, producing a magma ocean. Metal segregated to form the core within ≈ 30 Myr (Hf–W chronometry). Mantle melting extracted crust over time, leaving depleted mantle; continental crust grew episodically from the Archaean. Degassing formed the atmosphere and oceans." },
        { id: "res", type: "table", caption: "Reservoirs", headers: ["Reservoir", "Character"], rows: [["Primitive mantle (bulk silicate Earth)", "Mantle + crust before crust extraction"], ["Depleted MORB mantle", "Source of MORB; depleted in incompatible elements"], ["Continental crust", "Enriched in incompatible elements"], ["Core", "Fe–Ni, liquid outer and solid inner"]] },
      ],
      mcqs: [
        ["EASY", "Earth's core formed mainly of", ["iron and nickel", "silicates", "carbonates", "water"], "A", "Metal segregation.", "Differentiation"],
        ["EASY", "Extraction of crust leaves the mantle", ["depleted in incompatible elements", "enriched in incompatible elements", "unchanged", "melted completely"], "A", "Partial melting.", "Reservoirs"],
        ["MEDIUM", "The timing of core formation is constrained by the", ["Hf–W system", "K–Ar system", "radiocarbon", "Rb–Sr in micas"], "A", "Siderophile W.", "Chronology"],
        ["MEDIUM", "The mantle plus crust before crust extraction is the", ["bulk silicate Earth", "depleted mantle", "core", "lithosphere"], "A", "Primitive mantle.", "Reservoirs"],
        ["HARD", "Core formation completed within roughly", ["30 Myr of solar-system formation", "1 Gyr", "4 Gyr", "1 kyr"], "A", "Hf–W.", "Chronology"],
        ["HARD", "A global magma ocean early in Earth history was favoured by", ["giant impacts and accretional heating", "plate tectonics", "glaciation", "photosynthesis"], "A", "Energy.", "Differentiation"],
      ],
    },
    "Radiogenic isotopes: Rb–Sr, Sm–Nd and U–Th–Pb": {
      lesson: [
        { id: "f", type: "formula", label: "Isochron equation (Rb–Sr)", expression: "⁸⁷Sr/⁸⁶Sr = (⁸⁷Sr/⁸⁶Sr)₀ + (⁸⁷Rb/⁸⁶Sr)(e^(λt) − 1);  slope = e^(λt) − 1" },
        { id: "ex", type: "example", title: "Isochron age", question: "Rb–Sr isochron slope 0.014, λ = 1.42 × 10⁻¹¹ yr⁻¹.", steps: ["t = ln(1.014)/λ"], answer: "≈ 980 Myr" },
        { id: "sys", type: "table", caption: "Systems as tracers", headers: ["System", "Behaviour"], rows: [["Rb–Sr", "Rb more incompatible: crust develops high ⁸⁷Sr/⁸⁶Sr"], ["Sm–Nd", "Nd more incompatible: depleted mantle εNd > 0, old crust εNd < 0"], ["U–Th–Pb", "Zircon concordia ages; two decay chains"], ["Mantle end-members", "DMM, EM1, EM2, HIMU, FOZO"]] },
      ],
      mcqs: [
        ["EASY", "The slope of a Rb–Sr isochron equals", ["e^(λt) − 1", "λt", "initial ratio", "t/λ"], "A", "Isochron.", "Rb–Sr"],
        ["EASY", "U–Pb dating of zircon commonly uses the", ["concordia diagram", "isochron of whole rocks only", "radiocarbon curve", "Hjulström curve"], "A", "Two U decays.", "U–Pb"],
        ["MEDIUM", "An isochron slope of 0.014 (λ = 1.42 × 10⁻¹¹/yr) gives an age of about", ["980 Myr", "98 Myr", "1.4 Gyr", "14 Myr"], "A", "ln 1.014/λ.", "Rb–Sr"],
        ["MEDIUM", "The y-intercept of an isochron gives the", ["initial isotopic ratio", "age", "decay constant", "parent concentration"], "A", "At t = 0.", "Rb–Sr"],
        ["HARD", "Depleted MORB mantle has", ["positive εNd", "negative εNd", "εNd = 0 always", "no Nd"], "A", "High Sm/Nd.", "Sm–Nd"],
        ["HARD", "Old continental crust has high ⁸⁷Sr/⁸⁶Sr because", ["Rb is incompatible and enriched in the crust", "Sr is radioactive", "the mantle loses Rb", "of seawater only"], "A", "Rb/Sr high.", "Rb–Sr"],
      ],
    },
    "Stable isotopes and fractionation": {
      lesson: [
        { id: "f", type: "formula", label: "Delta notation and fractionation", expression: "δ = (R_sample/R_standard − 1) × 1000 ‰;  Δ_A–B ≈ 1000 ln α_A–B;  standards: VSMOW (H, O), VPDB (C, O in carbonates)" },
        { id: "proc", type: "text", heading: "Processes", body: "Equilibrium fractionation decreases with temperature (basis of isotope geothermometry); kinetic fractionation favours light isotopes in fast processes (evaporation, photosynthesis). Rayleigh distillation makes precipitation progressively lighter toward high latitudes, altitudes and continental interiors. Global meteoric water line: δD = 8 δ¹⁸O + 10 (Craig, 1961). C₃ plants have δ¹³C ≈ −25‰; marine carbonates ≈ 0‰." },
      ],
      mcqs: [
        ["EASY", "The standard for oxygen and hydrogen isotopes in water is", ["VSMOW", "VPDB", "CDT", "NIST 981"], "A", "Ocean water.", "Standards"],
        ["EASY", "δ values are expressed in", ["per mil (‰)", "percent", "ppm", "grams"], "A", "Notation.", "Notation"],
        ["MEDIUM", "The global meteoric water line is", ["δD = 8 δ¹⁸O + 10", "δD = δ¹⁸O", "δ¹⁸O = 8 δD + 10", "δD = 10 δ¹⁸O + 8"], "A", "Craig 1961.", "Hydrology"],
        ["MEDIUM", "Organic carbon from C₃ plants has δ¹³C of about", ["−25‰", "0‰", "+10‰", "−60‰"], "A", "Photosynthetic fractionation.", "Carbon"],
        ["HARD", "Isotope fractionation between minerals generally", ["decreases with increasing temperature", "increases with temperature", "is independent of temperature", "is zero at low temperature"], "A", "∝ 1/T².", "Fractionation"],
        ["HARD", "Rain becomes isotopically lighter inland mainly due to", ["Rayleigh distillation", "radioactive decay", "evaporation from soil", "photosynthesis"], "A", "Progressive rainout.", "Processes"],
      ],
    },
    "Geochemical cycles": {
      lesson: [
        { id: "cyc", type: "table", caption: "Major cycles", headers: ["Cycle", "Key reservoirs and fluxes"], rows: [["Carbon", "Sedimentary rocks (largest), ocean (≈ 38,000 GtC), soils, atmosphere (≈ 870 GtC), biosphere; weathering, burial, volcanism"], ["Nitrogen", "Atmosphere N₂; fixation, nitrification, denitrification"], ["Sulphur", "Evaporites, pyrite, oceans; volcanic SO₂"], ["Phosphorus", "Rocks to soils to oceans; no gaseous phase"], ["Rock cycle", "Igneous, sedimentary, metamorphic transformations"]] },
        { id: "f", type: "formula", label: "Residence time", expression: "τ = reservoir mass/flux in (or out) at steady state" },
      ],
      mcqs: [
        ["EASY", "The largest carbon reservoir is", ["sedimentary rocks", "the atmosphere", "the biosphere", "soils"], "A", "Carbonates and kerogen.", "Carbon"],
        ["EASY", "The phosphorus cycle lacks a significant", ["gaseous phase", "rock reservoir", "ocean reservoir", "biological role"], "A", "No gas.", "Phosphorus"],
        ["MEDIUM", "Residence time is defined as", ["reservoir mass divided by flux", "flux divided by mass", "mass times flux", "flux squared"], "A", "Steady state.", "Residence time"],
        ["MEDIUM", "Conversion of nitrate back to N₂ gas is", ["denitrification", "nitrogen fixation", "nitrification", "ammonification"], "A", "Anaerobic.", "Nitrogen"],
        ["HARD", "A reservoir of 1000 units with an inflow of 10 units/yr has a residence time of", ["100 yr", "10,000 yr", "10 yr", "1 yr"], "A", "1000/10.", "Residence time"],
        ["HARD", "Over geological time, CO₂ is removed from the atmosphere mainly by", ["silicate weathering and carbonate burial", "photosynthesis alone", "dissolution in rain only", "volcanism"], "A", "Long-term sink.", "Carbon"],
      ],
    },
    "Geochemistry of natural waters and residence time": {
      lesson: [
        { id: "riv", type: "text", heading: "Rivers, groundwater and seawater", body: "River water is typically Ca–HCO₃ dominated; Gibbs' diagram distinguishes precipitation-, rock- and evaporation-dominated waters. Groundwater evolves by water–rock interaction, often from Ca–HCO₃ to Na–Cl types along flow paths (Chebotarev sequence). Seawater (salinity ≈ 35‰) is Na–Cl dominated with major ions in constant proportions." },
        { id: "iso", type: "table", caption: "Isotopic tracers", headers: ["Tracer", "Use"], rows: [["⁸⁷Sr/⁸⁶Sr of seawater (≈ 0.7092 today)", "Balance of continental weathering vs hydrothermal input; Sr isotope stratigraphy"], ["δ¹⁸O and δD", "Water sources, evaporation, recharge altitude"], ["δ¹³C of DIC", "Carbonate dissolution vs organic carbon"], ["Residence times", "Na in ocean ≈ tens of Myr; Fe and Al very short"]] },
      ],
      mcqs: [
        ["EASY", "Average seawater salinity is about", ["35‰", "3.5‰", "350‰", "0.35‰"], "A", "≈ 35 g/kg.", "Seawater"],
        ["EASY", "Typical river water is dominated by", ["Ca²⁺ and HCO₃⁻", "Na⁺ and Cl⁻", "Mg²⁺ and SO₄²⁻", "K⁺ and NO₃⁻"], "A", "Carbonate weathering.", "Rivers"],
        ["MEDIUM", "Seawater major-ion proportions are", ["nearly constant", "highly variable", "zero", "dominated by Ca"], "A", "Conservative.", "Seawater"],
        ["MEDIUM", "Gibbs' diagram classifies waters by dominance of precipitation, rock weathering or", ["evaporation–crystallisation", "photosynthesis", "radioactivity", "tides"], "A", "Three end-members.", "Rivers"],
        ["HARD", "Rising seawater ⁸⁷Sr/⁸⁶Sr through the Cenozoic indicates increased", ["continental weathering (e.g. Himalayan uplift)", "hydrothermal activity", "sea-floor spreading", "glaciation only"], "A", "Radiogenic input.", "Isotopes"],
        ["HARD", "Elements with very short ocean residence times, such as Al and Fe, are", ["particle-reactive and quickly removed", "very soluble", "conservative", "gaseous"], "A", "Scavenging.", "Residence time"],
      ],
    },
  },

  "Igneous Petrology": {
    "Classification and textures of igneous rocks": {
      lesson: [
        { id: "cls", type: "text", heading: "Classification", body: "Plutonic rocks are classified modally on the IUGS QAPF diagram (quartz, alkali feldspar, plagioclase, feldspathoid); volcanic rocks chemically on the TAS (total alkali–silica) diagram. Colour index reflects mafic mineral content." },
        { id: "tex", type: "table", caption: "Textures", headers: ["Texture", "Meaning"], rows: [["Phaneritic / aphanitic", "Coarse / fine grained"], ["Porphyritic", "Phenocrysts in finer groundmass"], ["Glassy, vesicular, amygdaloidal", "Rapid cooling, gas bubbles, filled vesicles"], ["Ophitic", "Plagioclase laths enclosed in pyroxene (dolerite)"], ["Poikilitic", "Small crystals enclosed in a large host"], ["Graphic", "Quartz–feldspar intergrowth"], ["Perthite", "Exsolved Na-feldspar in K-feldspar"], ["Cumulate", "Crystals accumulated in layered intrusions"]] },
      ],
      mcqs: [
        ["EASY", "Volcanic rocks are classified chemically using the", ["TAS diagram", "QAPF diagram only", "Flinn diagram", "Hjulström curve"], "A", "Total alkali–silica.", "Classification"],
        ["EASY", "Rapid quenching of lava produces", ["glassy texture", "phaneritic texture", "perthite", "cumulate texture"], "A", "No crystals.", "Textures"],
        ["MEDIUM", "Plagioclase laths enclosed in pyroxene describe", ["ophitic texture", "graphic texture", "perthitic texture", "spherulitic texture"], "A", "Dolerite.", "Textures"],
        ["MEDIUM", "Vesicles filled with secondary minerals are", ["amygdales", "phenocrysts", "xenoliths", "spherulites"], "A", "Amygdaloidal.", "Textures"],
        ["HARD", "Perthite forms by", ["exsolution of Na-feldspar from K-feldspar", "magma mixing", "metamorphism", "weathering"], "A", "Unmixing on cooling.", "Textures"],
        ["HARD", "Plutonic rocks are classified modally on the", ["QAPF diagram", "TAS diagram", "AFM diagram", "ACF diagram"], "A", "IUGS.", "Classification"],
      ],
    },
    "Mantle melting": {
      lesson: [
        { id: "src", type: "text", heading: "The source", body: "The upper mantle is peridotite (lherzolite: olivine, orthopyroxene, clinopyroxene plus an aluminous phase — plagioclase at shallow depth, spinel deeper, garnet below ≈ 80 km). Normally it lies below its solidus." },
        { id: "mech", type: "table", caption: "Melting mechanisms", headers: ["Mechanism", "Setting"], rows: [["Decompression (adiabatic ascent)", "Mid-ocean ridges, plumes, rifts"], ["Flux melting (H₂O lowers solidus)", "Subduction zones"], ["Heating", "Crust above hot intrusions"]] },
        { id: "f", type: "callout", variant: "note", body: "Melt fraction F controls magma type: MORB from ≈ 10–20% melting of depleted mantle; alkali basalts from smaller F at greater depth (garnet stable); komatiites from very high F in hot Archaean mantle." },
      ],
      mcqs: [
        ["EASY", "The upper mantle is mainly", ["peridotite", "granite", "basalt", "eclogite only"], "A", "Olivine-rich.", "Source"],
        ["EASY", "Melting beneath mid-ocean ridges is due to", ["decompression", "addition of water", "radioactive heating", "friction"], "A", "Upwelling.", "Mechanisms"],
        ["MEDIUM", "Water lowers the mantle solidus, causing melting at", ["subduction zones", "ridges", "cratons", "transform faults"], "A", "Flux melting.", "Mechanisms"],
        ["MEDIUM", "The aluminous phase in lherzolite at great depth (> 80 km) is", ["garnet", "plagioclase", "spinel", "quartz"], "A", "Pressure.", "Source"],
        ["HARD", "Alkali basalts typically form by", ["small degrees of melting at greater depth", "large degrees of shallow melting", "crustal melting", "fractional crystallisation of granite"], "A", "Low F.", "Melt fraction"],
        ["HARD", "MORB is produced by about", ["10–20% melting of depleted mantle", "1% melting", "60% melting", "melting of continental crust"], "A", "Typical estimate.", "Melt fraction"],
      ],
    },
    "Magmatic differentiation": {
      lesson: [
        { id: "proc", type: "table", caption: "Processes", headers: ["Process", "Effect"], rows: [["Fractional crystallisation", "Removal of early crystals (olivine, pyroxene, plagioclase) evolves the melt toward higher SiO₂"], ["Assimilation (AFC)", "Crustal contamination with fractionation"], ["Magma mixing", "Hybrid compositions, disequilibrium textures"], ["Liquid immiscibility", "Separation of two melts (e.g. silicate–sulphide)"]] },
        { id: "trend", type: "text", heading: "Trends and diagrams", body: "Harker diagrams plot oxides against SiO₂. On the AFM diagram, tholeiitic series show iron enrichment (Skaergaard) whereas calc-alkaline arc series do not (early magnetite crystallisation in oxidised, wet magmas). Layered intrusions (Bushveld, Skaergaard) preserve cumulates and host chromite and PGE deposits." },
      ],
      mcqs: [
        ["EASY", "Removal of early-formed crystals from magma is", ["fractional crystallisation", "partial melting", "assimilation", "metamorphism"], "A", "Bowen.", "Processes"],
        ["EASY", "Harker diagrams plot oxides against", ["SiO₂", "temperature", "depth", "time"], "A", "Variation diagrams.", "Diagrams"],
        ["MEDIUM", "Iron enrichment on the AFM diagram is typical of", ["tholeiitic series", "calc-alkaline series", "alkaline series only", "granites"], "A", "Skaergaard.", "Trends"],
        ["MEDIUM", "Crustal contamination combined with crystallisation is called", ["AFC", "MASH only", "liquid immiscibility", "batch melting"], "A", "DePaolo.", "Processes"],
        ["HARD", "Calc-alkaline magmas lack iron enrichment because of", ["early magnetite crystallisation in oxidised, hydrous magmas", "low iron in the mantle", "high temperature", "absence of plagioclase"], "A", "Oxygen fugacity.", "Trends"],
        ["HARD", "The Bushveld Complex is famous for", ["chromite and platinum-group element deposits", "porphyry copper", "diamond", "uranium in sandstone"], "A", "Layered intrusion.", "Applications"],
      ],
    },
    "Trace and rare earth elements in petrogenesis": {
      lesson: [
        { id: "d", type: "formula", label: "Partition coefficients", expression: "D = C_mineral/C_melt;  bulk D = Σ xᵢDᵢ;  compatible D > 1, incompatible D < 1" },
        { id: "groups", type: "table", caption: "Element groups", headers: ["Group", "Examples"], rows: [["Compatible", "Ni, Cr (olivine, spinel, clinopyroxene)"], ["LILE (incompatible)", "K, Rb, Ba, Sr, Cs"], ["HFSE (incompatible)", "Zr, Nb, Ta, Hf, Ti"], ["REE", "LREE more incompatible than HREE"]] },
        { id: "sig", type: "text", heading: "Signatures", body: "Garnet retains HREE, so melts from garnet-bearing sources have steep REE patterns. Plagioclase causes Eu anomalies. Arc magmas show LILE enrichment and negative Nb–Ta anomalies; MORB is LREE-depleted; OIB is LREE-enriched. Spider diagrams compare many elements normalised to primitive mantle." },
      ],
      mcqs: [
        ["EASY", "An element with D > 1 is", ["compatible", "incompatible", "volatile", "radioactive"], "A", "Stays in solid.", "Partitioning"],
        ["EASY", "Nickel is strongly partitioned into", ["olivine", "quartz", "feldspar", "melt"], "A", "Compatible.", "Partitioning"],
        ["MEDIUM", "Steep chondrite-normalised REE patterns with low HREE suggest", ["residual garnet in the source", "plagioclase fractionation", "seawater alteration", "high-degree melting"], "A", "Garnet holds HREE.", "REE"],
        ["MEDIUM", "Negative Nb–Ta anomalies are characteristic of", ["arc magmas", "MORB", "OIB", "komatiites"], "A", "Subduction signature.", "Signatures"],
        ["HARD", "A mineral assemblage of 60% olivine (D = 10) and 40% opx (D = 2) has bulk D", ["6.8", "12", "6", "5"], "A", "0.6×10 + 0.4×2.", "Partitioning"],
        ["HARD", "Zr, Nb and Hf belong to the", ["high field strength elements", "large ion lithophile elements", "platinum-group elements", "alkali metals"], "A", "Small, highly charged.", "Groups"],
      ],
    },
    "Modelling crystallisation and melting; plate-margin magmatism": {
      lesson: [
        { id: "f", type: "formula", label: "Trace-element models", expression: "batch melting C_L/C₀ = 1/[D + F(1 − D)];  fractional melting C_L/C₀ = (1/D)(1 − F)^(1/D − 1);  Rayleigh crystallisation C_L/C₀ = F^(D − 1)" },
        { id: "ex", type: "example", title: "Incompatible elements", question: "Batch melting with D = 0 and F = 0.1; Rayleigh crystallisation with D = 0 and F = 0.5 (F = melt remaining).", steps: ["Batch: 1/0.1 = 10 × C₀", "Rayleigh: 0.5⁻¹ = 2 × C₀"], answer: "10× and 2× enrichment" },
        { id: "pm", type: "table", caption: "Plate-margin magmatism", headers: ["Setting", "Magmas"], rows: [["Mid-ocean ridges", "Tholeiitic MORB"], ["Ocean–ocean arcs", "Tholeiitic to calc-alkaline basalt–andesite"], ["Continental arcs", "Calc-alkaline andesite–dacite, batholiths"], ["Back-arc basins", "MORB-like with arc signature"]] },
      ],
      mcqs: [
        ["EASY", "For a perfectly incompatible element (D = 0), batch melting at F = 0.1 gives C_L/C₀ of", ["10", "1", "0.1", "100"], "A", "1/F.", "Batch"],
        ["EASY", "Mid-ocean ridges erupt mainly", ["tholeiitic MORB", "rhyolite", "kimberlite", "carbonatite"], "A", "Setting.", "Plate margins"],
        ["MEDIUM", "Rayleigh crystallisation with D = 0 and half the melt remaining gives C_L/C₀ of", ["2", "0.5", "1", "4"], "A", "F^(−1).", "Rayleigh"],
        ["MEDIUM", "Batch melting with D = 0.1 and F = 0.1 gives C_L/C₀ of about", ["5.3", "10", "1", "0.19"], "A", "1/0.19.", "Batch"],
        ["HARD", "In batch melting, as F → 1, C_L/C₀ approaches", ["1", "0", "1/D", "∞"], "A", "Total melting.", "Batch"],
        ["HARD", "Large granitic batholiths are most typical of", ["continental arcs", "mid-ocean ridges", "oceanic hotspots", "back-arc basins"], "A", "Andes.", "Plate margins"],
      ],
    },
    "Intraplate volcanism and large igneous provinces": {
      lesson: [
        { id: "tab", type: "table", caption: "Large igneous provinces", headers: ["LIP", "Age and association"], rows: [["Siberian Traps", "≈ 252 Ma; end-Permian extinction"], ["Central Atlantic Magmatic Province", "≈ 201 Ma; end-Triassic extinction"], ["Rajmahal Traps", "≈ 117 Ma"], ["Deccan Traps", "≈ 66 Ma; K–Pg boundary"], ["Ontong Java Plateau", "≈ 120 Ma; largest oceanic plateau"], ["Columbia River Basalts", "≈ 16 Ma"]] },
        { id: "oth", type: "text", heading: "Other intraplate magmas", body: "Ocean island basalts (OIB) from plumes; kimberlites, deep-sourced diamond carriers erupted through old cratons (Panna, Wajrakarur in India); carbonatites and alkaline complexes (Amba Dongar). LIP eruptions release large volumes of CO₂ and SO₂ linked to climate change and mass extinctions." },
      ],
      mcqs: [
        ["EASY", "The Deccan Traps erupted near the", ["Cretaceous–Palaeogene boundary", "Permian–Triassic boundary", "Precambrian", "Holocene"], "A", "≈ 66 Ma.", "LIPs"],
        ["EASY", "Diamonds are brought to the surface mainly by", ["kimberlites", "rhyolites", "MORB", "granites"], "A", "Deep source.", "Intraplate"],
        ["MEDIUM", "The Siberian Traps are associated with the", ["end-Permian mass extinction", "K–Pg extinction", "end-Ordovician", "PETM"], "A", "≈ 252 Ma.", "LIPs"],
        ["MEDIUM", "The largest oceanic plateau is", ["Ontong Java", "Kerguelen", "Iceland", "Hawaii"], "A", "Pacific.", "LIPs"],
        ["HARD", "Kimberlites are typically found on", ["old stable cratons", "mid-ocean ridges", "island arcs", "young orogens"], "A", "Thick lithosphere.", "Intraplate"],
        ["HARD", "Amba Dongar in Gujarat is a well-known", ["carbonatite complex", "kimberlite", "ophiolite", "granite batholith"], "A", "Fluorite.", "Intraplate"],
      ],
    },
  },
};
