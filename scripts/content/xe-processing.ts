// XE · Compounding and Rheology, Polymer Processing and Polymer Testing and Sustainability topics: lessons and practice
// MCQs (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const XE_PROCESSING: Record<string, Record<string, TopicContent>> = {
  "Compounding and Rheology": {
    "Compounding ingredients, plasticisers and stabilisers": {
      lesson: [
        { id: "tab", type: "table", caption: "Additives", headers: ["Additive", "Function and examples"], rows: [["Fillers", "Reinforcing (carbon black, silica) or extending (CaCO₃, clay)"], ["Plasticisers", "Lower Tg and stiffness (phthalates such as DOP, DINP; mainly for PVC)"], ["Heat stabilisers", "Prevent PVC dehydrochlorination (Ca/Zn, organotin, formerly lead)"], ["Antioxidants", "Primary (hindered phenols) and secondary (phosphites)"], ["UV stabilisers", "Absorbers, HALS, carbon black"], ["Flame retardants", "ATH, Mg(OH)₂, phosphorus, halogen–antimony synergists"], ["Others", "Lubricants, colourants, blowing agents, impact modifiers, processing aids"]] },
        { id: "mix", type: "text", heading: "Mixing", body: "Formulations are expressed in phr (parts per hundred rubber/resin). Mixing equipment includes two-roll mills, internal (Banbury) mixers and twin-screw extruders; dispersive mixing breaks agglomerates, distributive mixing spreads them uniformly." },
      ],
      mcqs: [
        ["EASY", "Plasticisers are added mainly to", ["lower Tg and increase flexibility", "raise Tg", "increase crystallinity", "colour the polymer"], "A", "Free volume.", "Plasticisers"],
        ["EASY", "'phr' stands for", ["parts per hundred rubber (resin)", "percent by weight", "polymer heat rating", "phase ratio"], "A", "Formulation unit.", "Mixing"],
        ["MEDIUM", "PVC needs heat stabilisers to prevent", ["dehydrochlorination", "crystallisation", "hydrolysis", "swelling"], "A", "HCl loss.", "Stabilisers"],
        ["MEDIUM", "Hindered phenols act as", ["primary antioxidants", "plasticisers", "fillers", "blowing agents"], "A", "Radical scavengers.", "Stabilisers"],
        ["HARD", "Aluminium trihydrate (ATH) acts as a flame retardant by", ["endothermic release of water", "forming HCl", "increasing fuel", "raising Tg"], "A", "Cooling and dilution.", "Flame retardants"],
        ["HARD", "A recipe of 100 phr rubber, 50 phr carbon black and 2 phr sulphur contains carbon black at about", ["33 wt%", "50 wt%", "25 wt%", "2 wt%"], "A", "50/152.", "Mixing"],
      ],
    },
    "Vulcanisation and carbon black reinforcement": {
      lesson: [
        { id: "vul", type: "text", heading: "Vulcanisation", body: "Sulphur vulcanisation forms mono-, di- and polysulphidic crosslinks between diene rubber chains, using accelerators (CBS, MBTS, TMTD) and activators (ZnO and stearic acid). Conventional systems (high S/accelerator) give polysulphidic links with good fatigue; efficient vulcanisation (EV) systems give mono/disulphidic links with better heat ageing. Saturated rubbers (EPDM, silicone) are cured with peroxides. Stages: scorch (induction), curing, then plateau, reversion or marching modulus." },
        { id: "cb", type: "table", caption: "Carbon black", headers: ["Property", "Effect"], rows: [["Particle size (ASTM N-number)", "Finer (N110) reinforces more than coarse (N990)"], ["Structure (DBP absorption)", "Higher structure raises modulus and viscosity"], ["Surface activity", "Bound rubber, polymer–filler interaction"], ["Reinforcement", "Higher tensile strength, abrasion resistance, modulus"], ["Payne effect", "Modulus drop with increasing strain amplitude"], ["Mullins effect", "Stress softening on repeated stretching"]] },
      ],
      mcqs: [
        ["EASY", "Sulphur vulcanisation creates", ["crosslinks between rubber chains", "chain scission", "crystallisation only", "plasticisation"], "A", "Network.", "Vulcanisation"],
        ["EASY", "ZnO and stearic acid in rubber compounds act as", ["activators", "fillers only", "plasticisers", "antioxidants"], "A", "Cure package.", "Vulcanisation"],
        ["MEDIUM", "EPDM is usually cured with", ["peroxides", "sulphur only at room temperature", "water", "UV light"], "A", "Low unsaturation.", "Vulcanisation"],
        ["MEDIUM", "Finer carbon black particles generally give", ["greater reinforcement", "less reinforcement", "no effect", "lower abrasion resistance"], "A", "Surface area.", "Carbon black"],
        ["HARD", "Efficient vulcanisation systems mainly form", ["mono- and disulphidic crosslinks", "polysulphidic crosslinks", "C–C bonds only", "ionic links"], "A", "Low S/accelerator.", "Vulcanisation"],
        ["HARD", "The Payne effect is the decrease of modulus with", ["increasing strain amplitude in filled rubbers", "increasing temperature only", "time under constant stress", "molecular weight"], "A", "Filler network breakdown.", "Carbon black"],
      ],
    },
    "Viscoelasticity: creep, stress relaxation and mechanical models": {
      lesson: [
        { id: "mod", type: "table", caption: "Mechanical models", headers: ["Model", "Behaviour"], rows: [["Maxwell (spring + dashpot in series)", "Stress relaxation σ = σ₀e^(−t/τ), τ = η/E; unbounded creep"], ["Kelvin–Voigt (parallel)", "Retarded creep ε = (σ₀/E)(1 − e^(−t/τ)); no relaxation"], ["Standard linear solid", "Both relaxation and bounded creep"], ["Burgers (four-element)", "Instantaneous, retarded and viscous creep of polymers"]] },
        { id: "dyn", type: "formula", label: "Dynamic and superposition", expression: "G* = G′ + iG″, tan δ = G″/G′;  Boltzmann superposition: ε(t) = ∫ J(t − t′) dσ(t′)" },
        { id: "ex", type: "example", title: "Maxwell relaxation", question: "E = 1 GPa, η = 10¹¹ Pa·s; fraction of stress after 100 s.", steps: ["τ = 100 s", "σ/σ₀ = e⁻¹"], answer: "≈ 37%" },
      ],
      mcqs: [
        ["EASY", "Increasing strain under constant stress is", ["creep", "stress relaxation", "fatigue", "yield"], "A", "Definition.", "Phenomena"],
        ["EASY", "The Maxwell model consists of a spring and dashpot in", ["series", "parallel", "neither", "a loop"], "A", "Model.", "Models"],
        ["MEDIUM", "The Maxwell relaxation time equals", ["η/E", "E/η", "Eη", "η²/E"], "A", "τ.", "Models"],
        ["MEDIUM", "The loss tangent tan δ equals", ["G″/G′", "G′/G″", "G′G″", "1/G′"], "A", "Damping.", "Dynamic"],
        ["HARD", "With τ = 100 s, the stress remaining after 100 s in a Maxwell element is about", ["37%", "50%", "63%", "10%"], "A", "e⁻¹.", "Models"],
        ["HARD", "The Kelvin–Voigt model cannot describe", ["stress relaxation", "creep", "retardation", "recovery"], "A", "Dashpot in parallel.", "Models"],
      ],
    },
    "Rheometry: capillary, cone-plate and oscillatory tests": {
      lesson: [
        { id: "cap", type: "formula", label: "Capillary rheometry", expression: "apparent wall shear rate γ̇ₐ = 4Q/(πR³);  wall stress τ_w = ΔP·R/(2L);  Rabinowitsch correction (3n + 1)/(4n); Bagley end correction" },
        { id: "rot", type: "table", caption: "Rotational and other tests", headers: ["Test", "Feature"], rows: [["Cone-and-plate", "Uniform shear rate γ̇ = Ω/θ"], ["Parallel plate", "Shear rate varies with radius; easy gap adjustment"], ["Oscillatory (SAOS)", "G′, G″, η*; crossover point; Cox–Merz rule η*(ω) ≈ η(γ̇)"], ["Melt flow index", "g/10 min under standard load (e.g. 190 °C, 2.16 kg for PE); inversely related to viscosity"], ["Power-law model", "η = Kγ̇^(n − 1); n < 1 shear-thinning"]] },
        { id: "ex", type: "example", title: "Capillary data", question: "Q = 10⁻⁶ m³/s, R = 1 mm, L = 20 mm, ΔP = 10 MPa.", steps: ["γ̇ₐ = 4 × 10⁻⁶/(π × 10⁻⁹) ≈ 1273 s⁻¹", "τ_w = 10⁷ × 10⁻³/(0.04) = 0.25 MPa"], answer: "η ≈ 196 Pa·s" },
      ],
      mcqs: [
        ["EASY", "A higher melt flow index indicates", ["lower melt viscosity", "higher melt viscosity", "higher Tg", "crosslinking"], "A", "Flows more.", "MFI"],
        ["EASY", "The cone-and-plate geometry gives", ["a uniform shear rate", "a radius-dependent shear rate", "no shear", "only elongational flow"], "A", "Small cone angle.", "Rotational"],
        ["MEDIUM", "A power-law index n < 1 indicates", ["shear thinning", "shear thickening", "Newtonian behaviour", "yield stress only"], "A", "Pseudoplastic.", "Models"],
        ["MEDIUM", "The Cox–Merz rule relates", ["complex viscosity to steady shear viscosity", "MFI to Tg", "density to modulus", "G′ to temperature"], "A", "Empirical.", "Oscillatory"],
        ["HARD", "Q = 10⁻⁶ m³/s through a 1 mm radius capillary gives an apparent wall shear rate of about", ["1273 s⁻¹", "127 s⁻¹", "12,730 s⁻¹", "4 s⁻¹"], "A", "4Q/πR³.", "Capillary"],
        ["HARD", "The Bagley correction accounts for", ["entrance pressure losses", "wall slip", "non-Newtonian velocity profile", "temperature rise"], "A", "End effects.", "Capillary"],
      ],
    },
    "Temperature dependence of modulus and time–temperature superposition": {
      lesson: [
        { id: "zones", type: "text", heading: "Modulus–temperature behaviour", body: "An amorphous polymer passes through glassy (≈ 1–3 GPa), transition (modulus drops ≈ 3 decades at Tg), rubbery plateau (≈ 1 MPa; set by entanglements or crosslinks) and, if uncrosslinked, rubbery flow and liquid flow regions — reflecting increasingly long-range molecular motions. Crosslinking extends the plateau; crystallinity raises the modulus between Tg and Tm." },
        { id: "f", type: "formula", label: "WLF and rubber elasticity", expression: "log a_T = −C₁(T − T_r)/(C₂ + T − T_r), with C₁ = 17.44, C₂ = 51.6 K for T_r = Tg;  rubber modulus E ≈ 3ρRT/M_c" },
        { id: "ex", type: "example", title: "Shift factor", question: "WLF shift at Tg + 10 K.", steps: ["log a_T = −17.44 × 10/61.6 ≈ −2.83"], answer: "Processes ≈ 680 times faster than at Tg" },
      ],
      mcqs: [
        ["EASY", "Near Tg the modulus of an amorphous polymer", ["drops by about three orders of magnitude", "rises sharply", "is unchanged", "becomes zero"], "A", "Glass–rubber transition.", "Zones"],
        ["EASY", "The rubbery plateau modulus is about", ["1 MPa", "1 GPa", "1 kPa", "100 GPa"], "A", "Entropic elasticity.", "Zones"],
        ["MEDIUM", "Time–temperature superposition builds a", ["master curve", "phase diagram", "stress-strain curve", "TTT diagram"], "A", "Shifted data.", "TTS"],
        ["MEDIUM", "The WLF equation is applicable from about", ["Tg to Tg + 100 K", "below Tg only", "above Tm only", "at absolute zero"], "A", "Free volume.", "WLF"],
        ["HARD", "At Tg + 10 K, the universal WLF shift log a_T is about", ["−2.8", "−0.28", "−17.4", "+2.8"], "A", "C₁, C₂.", "WLF"],
        ["HARD", "Rubber modulus E ≈ 3ρRT/M_c implies that higher crosslink density (lower M_c)", ["increases the modulus", "decreases the modulus", "has no effect", "removes elasticity"], "A", "Entropic springs.", "Rubber elasticity"],
      ],
    },
    "Cure characterisation: ODR and MDR": {
      lesson: [
        { id: "inst", type: "text", heading: "Rheometers", body: "The oscillating disc rheometer (ODR) oscillates a rotor in the rubber; the moving die rheometer (MDR) oscillates one die without a rotor, giving better temperature control and faster response. Both record torque versus time at cure temperature (a cure curve)." },
        { id: "par", type: "table", caption: "Cure curve parameters", headers: ["Parameter", "Meaning"], rows: [["M_L", "Minimum torque: compound viscosity"], ["M_H", "Maximum torque: stiffness / crosslink density"], ["t_s2", "Scorch time: rise of 2 units above M_L"], ["t₉₀", "Optimum cure: time to reach M_L + 0.9(M_H − M_L)"], ["CRI", "Cure rate index = 100/(t₉₀ − t_s2)"], ["Reversion / marching", "Torque falls (NR) or keeps rising after the peak"]] },
        { id: "ex", type: "example", title: "Cure data", question: "M_L = 2, M_H = 20 dN·m, t_s2 = 2 min, t₉₀ = 10 min.", steps: ["Torque at t₉₀ = 2 + 0.9 × 18 = 18.2 dN·m", "CRI = 100/8 = 12.5 min⁻¹"], answer: "18.2 dN·m and 12.5 min⁻¹" },
      ],
      mcqs: [
        ["EASY", "MDR stands for", ["moving die rheometer", "melt density ratio", "modified dynamic resin", "maximum deflection rate"], "A", "Rotorless.", "Instruments"],
        ["EASY", "The maximum torque M_H on a cure curve relates to", ["crosslink density and stiffness", "viscosity of uncured compound", "scorch", "density"], "A", "Cured state.", "Parameters"],
        ["MEDIUM", "Scorch time indicates", ["processing safety before cure begins", "full cure", "degradation", "filler content"], "A", "Induction.", "Parameters"],
        ["MEDIUM", "With M_L = 2 and M_H = 20 dN·m, the torque at t₉₀ is", ["18.2 dN·m", "20 dN·m", "11 dN·m", "18 dN·m"], "A", "M_L + 0.9ΔM.", "Parameters"],
        ["HARD", "With t₉₀ = 10 min and t_s2 = 2 min, the cure rate index is", ["12.5 min⁻¹", "8 min⁻¹", "10 min⁻¹", "5 min⁻¹"], "A", "100/(t₉₀ − t_s2).", "Parameters"],
        ["HARD", "A fall in torque after the maximum during cure indicates", ["reversion", "marching modulus", "scorch", "plasticisation"], "A", "Crosslink breakdown.", "Parameters"],
      ],
    },
  },

  "Polymer Processing": {
    Extrusion: {
      lesson: [
        { id: "scr", type: "text", heading: "Single-screw extruder", body: "Zones: feed (solids conveying), compression/transition (melting) and metering (pumping). Typical L/D 20–30 and compression ratio 2–4. Output is drag flow minus pressure flow; the operating point is where the screw characteristic meets the die characteristic. Twin-screw extruders (co-rotating intermeshing) excel at compounding." },
        { id: "f", type: "formula", label: "Metering-zone flow (Newtonian)", expression: "Q = ½π²D²Nh sin φ cos φ − (πDh³ sin²φ/12η)(ΔP/L)" },
        { id: "def", type: "table", caption: "Phenomena and products", headers: ["Item", "Notes"], rows: [["Die swell", "Elastic recovery enlarges extrudate"], ["Melt fracture / sharkskin", "Surface distortion at high shear rates"], ["Products", "Pipes, profiles, sheet, blown film (blow-up ratio), wire coating"]] },
      ],
      mcqs: [
        ["EASY", "The three zones of a single-screw extruder are feed, compression and", ["metering", "cooling", "ejection", "clamping"], "A", "Pumping.", "Screw"],
        ["EASY", "Extrudate swell is caused by", ["elastic recovery of the melt", "thermal expansion only", "crystallisation", "degradation"], "A", "Viscoelastic.", "Phenomena"],
        ["MEDIUM", "Drag flow in an extruder is proportional to", ["screw speed", "pressure gradient", "viscosity", "die length"], "A", "D²N.", "Flow"],
        ["MEDIUM", "Compounding of fillers is best done in", ["co-rotating twin-screw extruders", "single-screw extruders only", "blow moulders", "calenders only"], "A", "Mixing.", "Equipment"],
        ["HARD", "The extruder operating point is where", ["the screw characteristic meets the die characteristic", "drag flow is zero", "pressure is zero", "temperature is maximum"], "A", "Matching.", "Flow"],
        ["HARD", "Sharkskin melt fracture appears at", ["high extrusion rates", "very low rates", "low temperature only", "zero pressure"], "A", "Wall stress.", "Phenomena"],
      ],
    },
    "Injection, compression and transfer moulding": {
      lesson: [
        { id: "inj", type: "text", heading: "Injection moulding", body: "Cycle: plastication, injection, packing/holding, cooling (usually the longest) and ejection. Required clamp force ≈ projected area × cavity pressure. Defects include short shots, flash, sink marks, warpage, weld lines and voids. Hot-runner systems reduce waste; reaction injection moulding (RIM) injects low-viscosity reacting liquids (PU) at low pressure." },
        { id: "cm", type: "table", caption: "Thermoset moulding", headers: ["Process", "Features"], rows: [["Compression moulding", "Charge placed in heated open mould and pressed; SMC/BMC, thermosets, rubber"], ["Transfer moulding", "Charge heated in a pot and forced through runners; encapsulation of electronics, inserts"]] },
        { id: "ex", type: "example", title: "Clamp force", question: "Projected area 200 cm², cavity pressure 40 MPa.", steps: ["F = 0.02 m² × 40 × 10⁶ Pa"], answer: "800 kN (≈ 80 tonnes)" },
      ],
      mcqs: [
        ["EASY", "The longest stage of the injection moulding cycle is usually", ["cooling", "injection", "ejection", "clamping"], "A", "Heat removal.", "Injection"],
        ["EASY", "Thermosetting SMC is commonly processed by", ["compression moulding", "blow moulding", "melt spinning", "thermoforming"], "A", "Heated mould.", "Compression"],
        ["MEDIUM", "Excess material escaping at the parting line is", ["flash", "short shot", "sink mark", "weld line"], "A", "Defect.", "Defects"],
        ["MEDIUM", "Transfer moulding is widely used for", ["encapsulating electronic components", "making bottles", "fibres", "films"], "A", "Pot and plunger.", "Transfer"],
        ["HARD", "Projected area 200 cm² at 40 MPa requires a clamp force of about", ["800 kN", "80 kN", "8 MN", "8 kN"], "A", "Area × pressure.", "Injection"],
        ["HARD", "RIM differs from conventional injection moulding by", ["injecting low-viscosity reactive liquids at low pressure", "using metal powders", "needing no mould", "using only thermoplastics"], "A", "Reaction.", "Injection"],
      ],
    },
    "Blow moulding, thermoforming and rotational moulding": {
      lesson: [
        { id: "tab", type: "table", caption: "Processes", headers: ["Process", "Features"], rows: [["Extrusion blow moulding", "Extruded parison inflated in a mould (HDPE containers)"], ["Injection stretch blow moulding", "Preform stretched axially and blown: biaxial orientation (PET bottles)"], ["Thermoforming", "Heated sheet formed by vacuum or pressure over a mould; thinning at corners; packaging trays"], ["Rotational moulding", "Powder in a heated, biaxially rotating mould; large hollow stress-free parts (LLDPE tanks)"], ["Powder coating", "Electrostatic spraying or fluidised bed, then fusion"]] },
      ],
      mcqs: [
        ["EASY", "PET bottles are made by", ["injection stretch blow moulding", "rotational moulding", "calendering", "compression moulding"], "A", "Biaxial orientation.", "Blow moulding"],
        ["EASY", "Large water tanks are typically made by", ["rotational moulding", "injection moulding", "pultrusion", "melt spinning"], "A", "Hollow, large.", "Rotational"],
        ["MEDIUM", "In extrusion blow moulding, the tube that is inflated is the", ["parison", "preform", "sprue", "runner"], "A", "Term.", "Blow moulding"],
        ["MEDIUM", "Thermoforming starts from a", ["heated plastic sheet", "melt in a barrel", "powder", "liquid monomer"], "A", "Sheet forming.", "Thermoforming"],
        ["HARD", "Stretch blow moulding improves PET bottles by", ["biaxial orientation increasing strength and barrier", "crosslinking", "adding filler", "lowering crystallinity to zero"], "A", "Orientation.", "Blow moulding"],
        ["HARD", "Rotationally moulded parts are nearly stress-free because", ["no pressure is applied during forming", "they are quenched rapidly", "they are crosslinked", "they are thin"], "A", "Low shear.", "Rotational"],
      ],
    },
    "Composite processing: filament winding, pultrusion and SMC/BMC": {
      lesson: [
        { id: "tab", type: "table", caption: "Processes", headers: ["Process", "Use"], rows: [["Hand lay-up, spray-up", "Large low-volume FRP parts (boats)"], ["Filament winding", "Pipes, tanks, pressure vessels; helical angle ≈ 54.7° balances hoop and axial stresses"], ["Pultrusion", "Continuous constant-section profiles"], ["SMC / BMC / DMC", "Sheet, bulk and dough moulding compounds for compression moulding"], ["Resin transfer moulding (RTM)", "Resin injected into dry preform in closed mould"], ["Prepreg / autoclave", "High-performance aerospace laminates"]] },
      ],
      mcqs: [
        ["EASY", "Continuous constant cross-section composite profiles are made by", ["pultrusion", "filament winding", "rotational moulding", "blow moulding"], "A", "Pulled through die.", "Processes"],
        ["EASY", "Pressure vessels of composites are commonly made by", ["filament winding", "hand lay-up only", "calendering", "spinning"], "A", "Wound fibres.", "Processes"],
        ["MEDIUM", "SMC stands for", ["sheet moulding compound", "standard melt composite", "short mat compression", "silicone matrix composite"], "A", "Compound.", "Processes"],
        ["MEDIUM", "In RTM, resin is", ["injected into a dry fibre preform in a closed mould", "sprayed onto an open mould", "pulled through a die", "spun"], "A", "Closed mould.", "Processes"],
        ["HARD", "The optimum helical winding angle for a closed cylindrical pressure vessel is about", ["54.7°", "30°", "45°", "90°"], "A", "tan²θ = 2.", "Filament winding"],
        ["HARD", "Aerospace laminates from prepregs are usually cured in", ["an autoclave", "a two-roll mill", "a blow moulder", "an extruder"], "A", "Heat and pressure.", "Processes"],
      ],
    },
    "Fibre spinning, film casting, calendering and coating": {
      lesson: [
        { id: "tab", type: "table", caption: "Processes", headers: ["Process", "Features"], rows: [["Melt spinning", "Melt extruded through spinneret and drawn (PET, nylon, PP)"], ["Wet / dry spinning", "Solution spun into coagulation bath or hot air (acrylic, viscose, spandex)"], ["Electrospinning", "High voltage draws nanofibres from a solution"], ["Solution and cast film", "Solvent casting; chill-roll cast extrusion film"], ["Spin coating", "Thin uniform films; thickness ∝ ω^(−1/2)"], ["Calendering", "Heated rolls form sheets (PVC flooring); roll bending/crossing compensate deflection"], ["Coating", "Extrusion coating, dip and powder coating"]] },
      ],
      mcqs: [
        ["EASY", "Nanofibres are commonly produced by", ["electrospinning", "calendering", "blow moulding", "compression moulding"], "A", "High voltage.", "Spinning"],
        ["EASY", "Nylon and PET fibres are produced mainly by", ["melt spinning", "wet spinning", "electrospinning", "calendering"], "A", "Thermoplastic melt.", "Spinning"],
        ["MEDIUM", "PVC floor sheeting is typically made by", ["calendering", "pultrusion", "rotational moulding", "injection moulding"], "A", "Rolls.", "Calendering"],
        ["MEDIUM", "In spin coating, film thickness decreases with", ["increasing rotation speed", "decreasing speed", "higher viscosity", "larger volume"], "A", "ω^(−1/2).", "Coating"],
        ["HARD", "Calender roll crossing or bending is used to", ["compensate roll deflection and obtain uniform thickness", "increase output", "cool the sheet", "add filler"], "A", "Crowning.", "Calendering"],
        ["HARD", "Acrylic fibres are generally produced by", ["wet or dry spinning from solution", "melt spinning", "electrospinning only", "sintering"], "A", "Degrade before melting.", "Spinning"],
      ],
    },
    "Rubber processing: two-roll mills and internal mixers": {
      lesson: [
        { id: "steps", type: "text", heading: "Process sequence", body: "Natural rubber is first masticated to lower its molecular weight and viscosity. Compounding ingredients are mixed on a two-roll mill (rolls at a friction ratio of ≈ 1:1.1–1.25) or, for large batches, an internal (Banbury) mixer with a fill factor of ≈ 0.7; twin-screw extruders allow continuous mixing. Curatives are added last at low temperature to avoid scorch. The compound is then shaped by calendering, extrusion or moulding (compression, transfer, injection) and vulcanised in presses, autoclaves, salt baths, hot air or microwave tunnels. Masterbatches pre-disperse fillers or curatives." },
      ],
      mcqs: [
        ["EASY", "Mastication of natural rubber", ["reduces its molecular weight and viscosity", "crosslinks it", "adds filler", "cures it"], "A", "Breakdown.", "Mastication"],
        ["EASY", "A Banbury mixer is an", ["internal mixer", "extruder die", "calender", "mould"], "A", "Batch mixer.", "Equipment"],
        ["MEDIUM", "On a two-roll mill, rolls run at different speeds to provide", ["a friction ratio for shearing", "cooling only", "pressure for curing", "vacuum"], "A", "Shear.", "Equipment"],
        ["MEDIUM", "Curatives are added at the end of mixing to", ["avoid premature scorch", "increase viscosity", "speed mastication", "cool the mill"], "A", "Heat history.", "Mixing"],
        ["HARD", "A typical internal-mixer fill factor is about", ["0.7", "0.2", "1.0", "1.5"], "A", "Allows mixing space.", "Equipment"],
        ["HARD", "Continuous vulcanisation of extruded profiles can use", ["salt baths, hot air or microwave tunnels", "compression presses only", "rotational moulding", "electrospinning"], "A", "Continuous curing.", "Curing"],
      ],
    },
  },

  "Polymer Testing and Sustainability": {
    "Mechanical testing of polymers": {
      lesson: [
        { id: "tab", type: "table", caption: "Tests", headers: ["Test", "Notes"], rows: [["Tensile (dog-bone, ASTM D638)", "Modulus, yield, strength, elongation"], ["Flexural (3-point)", "σ_f = 3FL/(2bd²)"], ["Compression", "Rigid plastics and foams"], ["Impact: Izod and Charpy", "Notched cantilever vs simply supported specimens"], ["Hardness", "Shore A (soft), Shore D (hard), Rockwell"], ["Abrasion", "DIN, Taber"], ["Creep, stress relaxation, fatigue, DMA", "Time-dependent and dynamic behaviour"]] },
        { id: "ex", type: "example", title: "Flexural strength", question: "F = 100 N, span L = 64 mm, b = 12.7 mm, d = 3.2 mm.", steps: ["σ_f = 3 × 100 × 64/(2 × 12.7 × 3.2²)"], answer: "≈ 74 MPa" },
      ],
      mcqs: [
        ["EASY", "Soft rubbers are measured on the", ["Shore A scale", "Shore D scale", "Brinell scale", "Mohs scale"], "A", "Durometer.", "Hardness"],
        ["EASY", "Izod impact specimens are held as", ["cantilevers", "simply supported beams", "tensile bars", "discs"], "A", "Clamped one end.", "Impact"],
        ["MEDIUM", "In a three-point bend test, flexural stress equals", ["3FL/(2bd²)", "FL/(bd)", "6FL/(bd²)", "FL/(4bd²)"], "A", "Beam theory.", "Flexural"],
        ["MEDIUM", "Charpy specimens are tested as", ["simply supported beams", "cantilevers", "tensile bars", "rings"], "A", "Impact.", "Impact"],
        ["HARD", "F = 100 N, L = 64 mm, b = 12.7 mm, d = 3.2 mm give flexural strength of about", ["74 MPa", "37 MPa", "148 MPa", "7.4 MPa"], "A", "Calculation.", "Flexural"],
        ["HARD", "Taber testing measures", ["abrasion resistance", "impact strength", "tensile modulus", "LOI"], "A", "Wear.", "Abrasion"],
      ],
    },
    "Thermal and flammability testing: HDT, Vicat and LOI": {
      lesson: [
        { id: "tab", type: "table", caption: "Tests", headers: ["Test", "Definition"], rows: [["Heat deflection temperature (HDT)", "Temperature at which a bar under 1.82 or 0.455 MPa deflects 0.25 mm"], ["Vicat softening temperature", "Temperature at which a flat needle (10 or 50 N) penetrates 1 mm"], ["Limiting oxygen index (LOI)", "Minimum O₂ % sustaining candle-like burning; > 21% self-extinguishing in air (PVC ≈ 45, PE ≈ 17)"], ["UL 94", "V-0, V-1, V-2 and HB ratings"], ["Cone calorimeter", "Heat release rate"], ["TMA / dilatometry", "Coefficient of thermal expansion"], ["Mould shrinkage, Tg, ductile–brittle transition", "Dimensional and thermal behaviour"]] },
      ],
      mcqs: [
        ["EASY", "LOI measures the minimum", ["oxygen concentration to sustain burning", "temperature to melt", "pressure to deform", "time to ignite"], "A", "Definition.", "LOI"],
        ["EASY", "A polymer with LOI above 21% tends to", ["self-extinguish in air", "burn readily in air", "not melt", "be transparent"], "A", "Air is 21% O₂.", "LOI"],
        ["MEDIUM", "HDT is measured under a load of", ["1.82 or 0.455 MPa", "10 MPa", "50 N on a needle", "no load"], "A", "Bar bending.", "HDT"],
        ["MEDIUM", "Vicat softening temperature uses", ["a flat needle penetrating 1 mm", "a three-point bar", "a pendulum", "a cone calorimeter"], "A", "Penetration.", "Vicat"],
        ["HARD", "The highest UL 94 vertical burn rating is", ["V-0", "V-2", "HB", "V-1"], "A", "Shortest burn.", "Flammability"],
        ["HARD", "Which polymer has a high LOI (≈ 45)?", ["rigid PVC", "polyethylene", "polypropylene", "polystyrene"], "A", "Chlorine.", "LOI"],
      ],
    },
    "Electrical and optical testing of polymers": {
      lesson: [
        { id: "el", type: "table", caption: "Electrical", headers: ["Property", "Notes"], rows: [["Dielectric constant", "Relative permittivity (PTFE ≈ 2.1)"], ["Dissipation factor / power factor", "Dielectric loss (tan δ)"], ["Dielectric strength", "Breakdown field (kV/mm)"], ["Volume resistivity", "Ω·cm (insulators ≈ 10¹⁴–10¹⁸)"], ["Surface resistivity", "Ω per square"], ["Arc resistance, thermal conductivity", "Insulation reliability, heat dissipation"]] },
        { id: "op", type: "table", caption: "Optical", headers: ["Property", "Notes"], rows: [["Refractive index", "Abbe refractometer (PMMA ≈ 1.49, PC ≈ 1.59)"], ["Luminous transmittance", "Fraction of light transmitted (PMMA ≈ 92%)"], ["Haze", "Light scattered more than 2.5° (ASTM D1003)"], ["Gloss, yellowness index", "Appearance"]] },
      ],
      mcqs: [
        ["EASY", "Volume resistivity of good insulating polymers is about", ["10¹⁴–10¹⁸ Ω·cm", "1 Ω·cm", "10⁻⁶ Ω·cm", "10³ Ω·cm"], "A", "Insulators.", "Electrical"],
        ["EASY", "Haze measures", ["light scattered by a specimen", "colour", "gloss", "refractive index"], "A", "Wide-angle scattering.", "Optical"],
        ["MEDIUM", "PTFE has a dielectric constant of about", ["2.1", "10", "80", "1"], "A", "Low polarity.", "Electrical"],
        ["MEDIUM", "Dielectric strength is expressed in", ["kV/mm", "Ω·cm", "%", "MPa"], "A", "Breakdown field.", "Electrical"],
        ["HARD", "PMMA transmits about what fraction of visible light?", ["92%", "50%", "99.9%", "70%"], "A", "Clear acrylic.", "Optical"],
        ["HARD", "The dissipation factor of a dielectric is", ["tan δ, the ratio of loss to stored energy", "the breakdown voltage", "the permittivity", "the surface resistance"], "A", "Loss.", "Electrical"],
      ],
    },
    "Environmental stress cracking and ageing": {
      lesson: [
        { id: "esc", type: "text", heading: "Environmental stress cracking", body: "ESC is brittle cracking under stress below normal failure levels in the presence of an active environment (surfactants, oils), common in polyethylene and amorphous plastics. It is tested by the Bell telephone test (ASTM D1693) with bent notched strips in a surfactant such as Igepal, or by slow crack growth tests." },
        { id: "age", type: "table", caption: "Ageing tests", headers: ["Test", "Purpose"], rows: [["Heat ageing (air ovens)", "Thermo-oxidative stability"], ["Accelerated weathering (xenon arc, QUV)", "UV and moisture resistance"], ["Ozone chambers", "Ozone cracking of rubbers under strain"], ["Fluid immersion / swelling", "Chemical resistance"], ["Water absorption", "Dimensional stability"], ["Arrhenius extrapolation", "Lifetime prediction from accelerated data"]] },
      ],
      mcqs: [
        ["EASY", "Environmental stress cracking requires", ["stress plus an active environment", "only heat", "only UV", "no stress"], "A", "Combined.", "ESC"],
        ["EASY", "Accelerated weathering commonly uses", ["xenon arc or UV lamps", "salt spray only", "X-rays", "magnetic fields"], "A", "UV exposure.", "Ageing"],
        ["MEDIUM", "The Bell telephone test for PE uses", ["bent notched strips in surfactant", "tensile bars in water", "pendulum impact", "a cone calorimeter"], "A", "ASTM D1693.", "ESC"],
        ["MEDIUM", "Ozone chambers test", ["rubber cracking under strain", "plastic transparency", "electrical strength", "hardness"], "A", "Ozone attack.", "Ageing"],
        ["HARD", "Lifetime at service temperature is commonly extrapolated from accelerated tests using", ["the Arrhenius relationship", "Hooke's law", "the WLF equation always", "Beer–Lambert law"], "A", "Rate vs temperature.", "Ageing"],
        ["HARD", "Polymers most prone to ESC are", ["polyethylene and amorphous glassy plastics", "crosslinked epoxies only", "fluoropolymers only", "metals"], "A", "Craze-sensitive.", "ESC"],
      ],
    },
    "Polymer waste and recycling": {
      lesson: [
        { id: "id", type: "text", heading: "Identification and separation", body: "Resin identification codes: 1 PET, 2 HDPE, 3 PVC, 4 LDPE, 5 PP, 6 PS, 7 others. Mixed waste is sorted by near-infrared spectroscopy, float–sink density separation (PE and PP float in water; PET and PVC sink), air classification and manual sorting." },
        { id: "rec", type: "table", caption: "Recycling classes", headers: ["Class", "Description"], rows: [["Primary", "In-plant scrap reuse"], ["Secondary (mechanical)", "Grinding, washing, re-melting; some chain scission"], ["Tertiary (chemical)", "Depolymerisation (PET glycolysis/methanolysis), pyrolysis to fuels"], ["Quaternary", "Energy recovery by incineration"]] },
        { id: "pol", type: "callout", variant: "note", body: "Plastic waste causes landfill burden, marine litter and microplastics. India's Plastic Waste Management Rules (2016, amended 2021–22) ban selected single-use plastics and impose extended producer responsibility (EPR)." },
      ],
      mcqs: [
        ["EASY", "Resin identification code 1 is", ["PET", "HDPE", "PVC", "PP"], "A", "Bottles.", "Identification"],
        ["EASY", "Mechanical recycling involves", ["grinding, washing and re-melting", "depolymerisation", "incineration", "landfilling"], "A", "Secondary.", "Recycling"],
        ["MEDIUM", "In float–sink separation using water, which floats?", ["polypropylene", "PET", "PVC", "polycarbonate"], "A", "Density < 1.", "Separation"],
        ["MEDIUM", "Chemical recycling of PET by glycolysis produces", ["monomers/oligomers for repolymerisation", "fuel gas only", "carbon black", "ash"], "A", "Tertiary.", "Recycling"],
        ["HARD", "Repeated mechanical recycling tends to reduce properties because of", ["chain scission lowering molecular weight", "crosslinking only", "increased crystallinity always", "added filler"], "A", "Thermo-mechanical degradation.", "Recycling"],
        ["HARD", "Energy recovery by incineration is classified as", ["quaternary recycling", "primary recycling", "secondary recycling", "tertiary recycling"], "A", "Classes.", "Recycling"],
      ],
    },
  },
};
