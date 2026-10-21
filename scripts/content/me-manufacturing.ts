// ME · Materials, Manufacturing and Industrial Engineering, part 1: materials and processes (original content).
// Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const ME_MANUFACTURING: Record<string, Record<string, TopicContent>> = {
  "Engineering Materials": {
    "Crystal structure of common metals, phase diagrams, heat treatment": {
      lesson: [
        { id: "cells", type: "table", caption: "Unit cells", headers: ["Structure", "Atoms per cell", "Coordination no.", "APF", "Examples"], rows: [["BCC", "2", "8", "0.68", "α-Fe, Cr, W, Mo"], ["FCC", "4", "12", "0.74", "Al, Cu, Ni, γ-Fe"], ["HCP", "6", "12", "0.74", "Mg, Zn, Ti"]] },
        { id: "fec", type: "table", caption: "Iron–carbon diagram", headers: ["Point", "Composition and temperature", "Product"], rows: [["Eutectoid", "≈ 0.8% C, 727 °C", "Pearlite (ferrite + cementite)"], ["Eutectic", "4.3% C, 1147 °C", "Ledeburite"], ["Steel / cast iron boundary", "≈ 2.1% C", "—"]] },
        { id: "lever", type: "formula", label: "Lever rule (two-phase region, overall composition C₀)", expression: "fraction of β = (C₀ − C_α) / (C_β − C_α)" },
        { id: "ht", type: "table", caption: "Heat treatments of steel", headers: ["Treatment", "Cooling", "Result"], rows: [["Annealing", "Furnace (slow)", "Soft, ductile, coarse pearlite"], ["Normalising", "Still air", "Finer pearlite, slightly stronger"], ["Hardening", "Quench (water/oil)", "Hard, brittle martensite"], ["Tempering", "Reheat below 727 °C", "Toughens martensite"]] },
        { id: "phase", type: "callout", variant: "tip", title: "Gibbs phase rule", body: "F = C − P + 2, or F = C − P + 1 at constant pressure. At a binary eutectic, F = 2 − 3 + 1 = 0: invariant." },
      ],
      mcqs: [
        ["EASY", "How many atoms does an FCC unit cell contain?", ["4", "2", "6", "8"], "A", "8 × 1/8 + 6 × 1/2.", "Crystal structures"],
        ["EASY", "The atomic packing factor of BCC is about", ["0.68", "0.74", "0.52", "1"], "A", "Less densely packed than FCC.", "Crystal structures"],
        ["MEDIUM", "The eutectoid composition of plain carbon steel is about", ["0.8% C", "2.1% C", "4.3% C", "0.02% C"], "A", "Pearlite forms at 727 °C.", "Iron–carbon diagram"],
        ["MEDIUM", "Martensite forms when steel is", ["rapidly quenched from the austenite region", "slowly furnace cooled", "air cooled", "tempered"], "A", "Diffusionless transformation.", "Heat treatment"],
        ["HARD", "An alloy with 40% B lies between α (20% B) and β (70% B). The fraction of β is", ["0.4", "0.6", "0.5", "0.2"], "A", "(40 − 20)/(70 − 20).", "Lever rule"],
        ["HARD", "At a binary eutectic point (constant pressure), the number of degrees of freedom is", ["0", "1", "2", "3"], "A", "F = 2 − 3 + 1.", "Phase rule"],
      ],
    },
    "Properties and applications of engineering materials - metals and alloys, polymers, composites and ceramics": {
      lesson: [
        { id: "classes", type: "table", caption: "Material classes", headers: ["Class", "Typical properties", "Uses"], rows: [["Metals and alloys", "Strong, ductile, conductive", "Structures, machine parts"], ["Thermoplastics", "Soften on heating; recyclable", "Packaging, pipes (PE, PVC, nylon)"], ["Thermosets", "Cross-linked; don't remelt", "Bakelite, epoxy"], ["Ceramics", "Hard, brittle, heat resistant", "Cutting tools, insulators, refractories"], ["Composites", "Fibre in a matrix; high strength/weight", "Aircraft, sports goods"]] },
        { id: "rom", type: "formula", label: "Rule of mixtures (fibre volume fraction Vf)", expression: "Along fibres: E = Vf Ef + Vm Em;  across fibres: 1/E = Vf/Ef + Vm/Em" },
        { id: "ss", type: "callout", variant: "note", title: "Stainless steel", body: "At least about 10.5% chromium forms a thin, self-healing chromium oxide film that resists corrosion." },
        { id: "ex", type: "example", title: "Worked example", question: "Vf = 0.6, Ef = 200 GPa, Em = 4 GPa. Find E along the fibres.", steps: ["0.6 × 200 + 0.4 × 4."], answer: "121.6 GPa" },
      ],
      mcqs: [
        ["EASY", "Thermoplastics can be", ["remelted and reshaped", "used only once", "cured permanently by heat", "only cast"], "A", "No cross-links.", "Polymers"],
        ["EASY", "Ceramics are typically", ["hard and brittle", "soft and ductile", "good electrical conductors", "easy to machine"], "A", "Ionic/covalent bonding.", "Ceramics"],
        ["MEDIUM", "A composite has Vf = 0.6, Ef = 200 GPa and Em = 4 GPa. Its modulus along the fibres is", ["121.6 GPa", "9.7 GPa", "102 GPa", "200 GPa"], "A", "Rule of mixtures.", "Composites"],
        ["MEDIUM", "Bakelite is a", ["thermoset", "thermoplastic", "ceramic", "metal alloy"], "A", "Phenol-formaldehyde, cross-linked.", "Polymers"],
        ["HARD", "Stainless steel resists corrosion mainly because of", ["chromium forming a protective oxide film", "high carbon", "nickel alone", "a painted surface"], "A", "Passivation.", "Alloys"],
        ["HARD", "For the same composite, the modulus across the fibres is about", ["9.7 GPa", "121.6 GPa", "50 GPa", "4 GPa"], "A", "1/E = 0.6/200 + 0.4/4 = 0.103.", "Composites"],
      ],
    },
    "Engineering and true stress-strain diagrams": {
      lesson: [
        { id: "defs", type: "table", caption: "Engineering vs true", headers: ["Quantity", "Engineering", "True"], rows: [["Stress", "P / A₀", "P / A = σe (1 + εe)"], ["Strain", "ΔL / L₀", "ln(L/L₀) = ln(1 + εe)"]] },
        { id: "neck", type: "text", heading: "Necking", body: "The engineering curve peaks at the ultimate tensile strength, where necking starts. The true curve keeps rising because the shrinking area is accounted for. Plastic deformation conserves volume: A₀L₀ = AL." },
        { id: "hollomon", type: "formula", label: "Hollomon's law", expression: "σ = K εⁿ;  necking starts at true strain ε = n" },
        { id: "ex", type: "example", title: "Worked example", question: "σe = 400 MPa at εe = 0.2. Find the true stress and strain.", steps: ["σt = 400 × 1.2 = 480 MPa.", "εt = ln 1.2 = 0.182."], answer: "480 MPa and 0.182" },
      ],
      mcqs: [
        ["EASY", "In tension beyond yield, the true stress is", ["greater than the engineering stress", "less than the engineering stress", "equal to it", "zero"], "A", "The real area is smaller.", "True stress"],
        ["EASY", "Necking in a tensile test begins at", ["the ultimate tensile strength", "the yield point", "the proportional limit", "fracture"], "A", "Peak of the engineering curve.", "Necking"],
        ["MEDIUM", "At an engineering stress of 400 MPa and engineering strain of 0.2, the true stress is", ["480 MPa", "400 MPa", "333 MPa", "560 MPa"], "A", "σe(1 + εe).", "True stress"],
        ["MEDIUM", "An engineering strain of 0.2 corresponds to a true strain of about", ["0.182", "0.2", "0.22", "0.167"], "A", "ln 1.2.", "True strain"],
        ["HARD", "For a metal obeying σ = Kε^0.25, necking begins at a true strain of", ["0.25", "0.5", "1", "0.125"], "A", "Considère: ε = n.", "Hollomon's law"],
        ["HARD", "A bar with initial area 100 mm² is stretched plastically to twice its length. Its area becomes", ["50 mm²", "100 mm²", "25 mm²", "200 mm²"], "A", "Volume is conserved.", "Volume constancy"],
      ],
    },
  },

  "Casting, Forming and Joining Processes": {
    "Different types of casting processes": {
      lesson: [
        { id: "types", type: "table", caption: "Casting processes", headers: ["Process", "Feature", "Typical use"], rows: [["Sand casting", "Expendable mould; any size", "Engine blocks, large parts"], ["Die casting", "Metal die, high pressure, fast", "Al and Zn parts in volume"], ["Investment (lost wax)", "Precise, fine finish, no parting line", "Turbine blades, jewellery"], ["True centrifugal", "Spins about its own axis; no core", "Pipes, liners"], ["Shell moulding", "Thin resin-bonded sand shell", "Small precise parts"], ["Continuous casting", "Solidifies while being withdrawn", "Billets, slabs"]] },
        { id: "g", type: "formula", label: "Centrifugal casting G-factor", expression: "G = ω² r / g" },
        { id: "ex", type: "example", title: "Worked example", question: "Mould radius 0.2 m spins at 1000 rpm. Find the G-factor.", steps: ["ω = 104.7 rad/s.", "G = 104.7² × 0.2 / 9.81."], answer: "≈ 224" },
      ],
      mcqs: [
        ["EASY", "The lost-wax process is another name for", ["investment casting", "die casting", "sand casting", "shell moulding"], "A", "Wax pattern melted out.", "Processes"],
        ["EASY", "Hollow pipes can be cast without a core by", ["true centrifugal casting", "die casting", "investment casting", "shell moulding"], "A", "Spinning throws the metal outward.", "Processes"],
        ["MEDIUM", "Pressure die casting is best suited to", ["low-melting non-ferrous alloys like Al and Zn", "large steel castings", "cast iron pipes", "ceramics"], "A", "The metal die would be damaged by steel.", "Die casting"],
        ["MEDIUM", "In true centrifugal casting, the mould", ["rotates about its own axis and needs no core", "is stationary", "uses a sand core", "rotates about an offset axis only"], "A", "Definition.", "Centrifugal casting"],
        ["HARD", "A centrifugal mould of radius 0.2 m spins at 1000 rpm. The G-factor is about", ["224", "104", "22", "2240"], "A", "ω²r/g.", "Centrifugal casting"],
        ["HARD", "A key advantage of investment casting is", ["complex shapes with excellent finish and no parting line", "very low cost per part", "unlimited size", "no pattern needed"], "A", "Ceramic shell around a wax pattern.", "Investment casting"],
      ],
    },
    "Patterns, moulds and core": {
      lesson: [
        { id: "allow", type: "table", caption: "Pattern allowances", headers: ["Allowance", "Sign", "Why"], rows: [["Shrinkage", "+", "Metal contracts on cooling"], ["Machining", "+", "Material to be machined off"], ["Draft", "Taper", "Easy withdrawal from the sand"], ["Distortion", "Shape change", "Counteracts warping"], ["Shake (rapping)", "−", "Rapping enlarges the cavity"]] },
        { id: "cores", type: "text", heading: "Cores", body: "Cores form internal cavities. Core prints on the pattern make seats in the mould to hold them; chaplets are small metal supports for long cores. Molten metal pushes cores up with a buoyancy force." },
        { id: "buoy", type: "formula", label: "Buoyancy on a core", expression: "F = V_core (ρ_metal − ρ_core) g" },
        { id: "sand", type: "table", caption: "Moulding sand properties", headers: ["Property", "Meaning"], rows: [["Permeability", "Lets gases escape"], ["Refractoriness", "Withstands high temperature"], ["Collapsibility", "Gives way as the casting shrinks"], ["Green strength", "Holds shape before pouring"]] },
      ],
      mcqs: [
        ["EASY", "The shake (rapping) allowance on a pattern is", ["negative", "positive", "zero", "a taper"], "A", "Rapping enlarges the cavity.", "Allowances"],
        ["EASY", "Draft allowance is provided for", ["easy withdrawal of the pattern", "shrinkage", "machining", "distortion"], "A", "Tapered vertical faces.", "Allowances"],
        ["MEDIUM", "Core prints are used to", ["support and locate cores in the mould", "vent gases", "feed molten metal", "reduce shrinkage"], "A", "They form core seats.", "Cores"],
        ["MEDIUM", "The shrinkage allowance makes the pattern", ["larger than the casting", "smaller than the casting", "the same size", "tapered"], "A", "Metal contracts on cooling.", "Allowances"],
        ["HARD", "A sand core (density 1600 kg/m³) of volume 0.001 m³ sits in molten steel (7000 kg/m³). The buoyancy force is about", ["53 N", "69 N", "16 N", "86 N"], "A", "0.001 × 5400 × 9.81.", "Core buoyancy"],
        ["HARD", "Chaplets are", ["metal supports for cores", "vents in the mould", "risers", "pattern allowances"], "A", "They fuse into the casting.", "Cores"],
      ],
    },
    "Solidification and cooling, riser and gating design, casting defects": {
      lesson: [
        { id: "ch", type: "formula", label: "Chvorinov's rule", expression: "t_s = C (V/A)²", note: "V/A is the casting modulus. A riser must solidify after the casting: give it a larger modulus." },
        { id: "gating", type: "formula", label: "Top gating", expression: "v = √(2gh);  pouring time t = V / (A_g v)" },
        { id: "defects", type: "table", caption: "Casting defects", headers: ["Defect", "Cause"], rows: [["Blow holes", "Trapped gas; low sand permeability"], ["Shrinkage cavity", "Inadequate feeding (riser too small)"], ["Cold shut", "Two streams meet too cold to fuse"], ["Misrun", "Metal freezes before filling the cavity"], ["Hot tear", "Restrained contraction while still weak"]] },
        { id: "ex", type: "example", title: "Casting modulus", question: "Find V/A of a 60 mm cube.", steps: ["V = 60³, A = 6 × 60².", "V/A = 60/6."], answer: "10 mm" },
      ],
      mcqs: [
        ["EASY", "Chvorinov's rule states that solidification time is proportional to", ["(V/A)²", "V/A", "V", "A²"], "A", "Casting modulus squared.", "Chvorinov"],
        ["EASY", "A cold shut is caused by", ["two metal streams meeting too cold to fuse", "trapped gas", "excess moisture", "a large riser"], "A", "Low fluidity at the meeting point.", "Defects"],
        ["MEDIUM", "If a casting's modulus V/A doubles, its solidification time becomes", ["4 times", "2 times", "8 times", "half"], "A", "t ∝ (V/A)².", "Chvorinov"],
        ["MEDIUM", "The casting modulus V/A of a 60 mm cube is", ["10 mm", "6 mm", "20 mm", "60 mm"], "A", "a/6.", "Casting modulus"],
        ["HARD", "A 10 L casting is top-gated with a 2 cm² gate and a 0.2 m head. The pouring time is about", ["25 s", "12.5 s", "50 s", "5 s"], "A", "v = 1.98 m/s; Q = 3.96 × 10⁻⁴ m³/s.", "Gating"],
        ["HARD", "Blow holes can be reduced by", ["increasing sand permeability and venting", "pouring colder metal", "adding more moisture", "using a smaller riser"], "A", "Let gases escape.", "Defects"],
      ],
    },
    "Plastic deformation and yield criteria": {
      lesson: [
        { id: "slip", type: "text", heading: "How metals deform", body: "Plastic deformation happens mainly by slip: dislocations moving on close-packed planes. Volume stays constant, so the strains add to zero. Strain hardening raises the flow stress as deformation continues: σ = Kεⁿ." },
        { id: "yield", type: "table", caption: "Yield criteria", headers: ["Criterion", "Yield when", "Shear yield k"], rows: [["Tresca", "(σmax − σmin)/2 = σy/2", "σy/2"], ["von Mises", "Distortion energy reaches its uniaxial value", "σy/√3 ≈ 0.577σy"]] },
        { id: "ps", type: "formula", label: "Plane strain (von Mises)", expression: "Yield stress in plane strain = 2k = 1.155 σy" },
        { id: "ex", type: "example", title: "Worked example", question: "K = 600 MPa, n = 0.5, ε = 0.16. Find the flow stress.", steps: ["600 × 0.16^0.5 = 600 × 0.4."], answer: "240 MPa" },
      ],
      mcqs: [
        ["EASY", "Plastic deformation of metals occurs mainly by", ["slip (dislocation motion)", "elastic stretching of bonds", "melting", "diffusion only"], "A", "Dislocations glide on slip planes.", "Mechanisms"],
        ["EASY", "During plastic deformation, the volume of a metal", ["stays constant", "increases", "decreases", "doubles"], "A", "Incompressibility of plastic flow.", "Volume constancy"],
        ["MEDIUM", "By von Mises, a metal with σy = 300 MPa yields in shear at about", ["173 MPa", "150 MPa", "300 MPa", "212 MPa"], "A", "σy/√3.", "von Mises"],
        ["MEDIUM", "By von Mises, the yield stress in plane strain compression is about", ["1.155 σy", "σy", "0.577 σy", "2 σy"], "A", "2k = 2σy/√3.", "Plane strain"],
        ["HARD", "Principal stresses are 200, 50 and −100 MPa. By Tresca, the maximum shear stress is", ["150 MPa", "75 MPa", "100 MPa", "125 MPa"], "A", "(200 − (−100))/2.", "Tresca"],
        ["HARD", "With K = 600 MPa and n = 0.5, the flow stress at a true strain of 0.16 is", ["240 MPa", "96 MPa", "300 MPa", "384 MPa"], "A", "600 × 0.4.", "Strain hardening"],
      ],
    },
    "Hot working and cold working": {
      lesson: [
        { id: "compare", type: "table", caption: "Hot vs cold working", headers: ["", "Hot working", "Cold working"], rows: [["Temperature", "Above recrystallisation", "Below recrystallisation"], ["Strain hardening", "None (grains recrystallise)", "Yes: stronger, harder"], ["Forces", "Lower", "Higher"], ["Finish and accuracy", "Poorer (oxide scale)", "Better"], ["Ductility afterwards", "Good", "Reduced; restored by annealing"]] },
        { id: "rx", type: "text", heading: "Recrystallisation temperature", body: "Roughly 0.4–0.5 of the absolute melting temperature. So 'hot' is relative: lead (melting ≈ 600 K) worked at room temperature is already hot working." },
        { id: "anneal", type: "callout", variant: "tip", body: "Annealing after cold work goes through recovery, recrystallisation and grain growth, restoring ductility." },
      ],
      mcqs: [
        ["EASY", "Hot working is done", ["above the recrystallisation temperature", "below it", "at the melting point", "at room temperature always"], "A", "Definition.", "Hot working"],
        ["EASY", "Cold working", ["increases strength and hardness", "reduces strength", "has no effect on properties", "melts the surface"], "A", "Strain hardening.", "Cold working"],
        ["MEDIUM", "The recrystallisation temperature is roughly", ["0.4–0.5 of the absolute melting temperature", "the melting temperature", "room temperature for all metals", "0.9 of the melting temperature"], "A", "A common rule of thumb.", "Recrystallisation"],
        ["MEDIUM", "Better surface finish and dimensional accuracy come from", ["cold working", "hot working", "both equally", "casting"], "A", "No oxide scale or thermal contraction.", "Comparison"],
        ["HARD", "Lead (melting point about 600 K) deformed at room temperature is undergoing", ["hot working", "cold working", "warm working only", "no deformation"], "A", "Room temperature is about 0.5 Tm for lead.", "Recrystallisation"],
        ["HARD", "Annealing after cold working mainly", ["restores ductility", "increases hardness", "causes strain hardening", "adds residual stress"], "A", "Recrystallisation removes the hardening.", "Annealing"],
      ],
    },
    "Principles of bulk forming and sheet forming processes and estimation of load in these processes": {
      lesson: [
        { id: "load", type: "table", caption: "Load estimates", headers: ["Process", "Estimate"], rows: [["Rolling: maximum draft", "Δh_max = μ² R"], ["Rolling: roll force", "F ≈ σ̄ w L, contact length L = √(R Δh)"], ["Extrusion / drawing (ideal)", "p = σ̄ ln(A₀/A_f)"], ["Blanking / punching", "F = τ × perimeter × thickness"], ["Deep drawing", "Limiting draw ratio D/d ≈ 2"]] },
        { id: "blank", type: "callout", variant: "trap", title: "Punch or die size?", body: "In blanking the piece you keep is the blank, so the die is made to blank size (clearance on the punch). In piercing the hole is wanted, so the punch is made to hole size (clearance on the die)." },
        { id: "ex", type: "example", title: "Roll force", question: "w = 200 mm, R = 300 mm, Δh = 3 mm, mean flow stress 200 MPa. Estimate F.", steps: ["L = √(300 × 3) = 30 mm.", "F = 200 × 200 × 30 N."], answer: "≈ 1.2 MN" },
      ],
      mcqs: [
        ["EASY", "In blanking, the size of the blank equals the size of the", ["die", "punch", "stripper", "clearance"], "A", "Clearance is taken on the punch.", "Sheet metal"],
        ["EASY", "A 20 mm hole is punched in 2 mm sheet with shear strength 300 MPa. The punch force is about", ["37.7 kN", "18.8 kN", "75.4 kN", "12 kN"], "A", "π × 20 × 2 × 300 N.", "Punching force"],
        ["MEDIUM", "With μ = 0.1 and roll radius 300 mm, the maximum possible draft is", ["3 mm", "30 mm", "0.3 mm", "9 mm"], "A", "μ²R.", "Rolling"],
        ["MEDIUM", "The ideal extrusion pressure for an area ratio of 4 and flow stress 100 MPa is about", ["139 MPa", "400 MPa", "60 MPa", "100 MPa"], "A", "100 ln 4.", "Extrusion"],
        ["HARD", "Rolling a 200 mm wide strip with R = 300 mm, Δh = 3 mm and mean flow stress 200 MPa needs a roll force of about", ["1.2 MN", "12 MN", "0.12 MN", "0.6 MN"], "A", "σ̄ w √(RΔh).", "Rolling"],
        ["HARD", "The limiting draw ratio in deep drawing is about", ["2", "1.2", "4", "10"], "A", "Blank diameter / punch diameter.", "Deep drawing"],
      ],
    },
    "Fundamentals of powder metallurgy and its applications": {
      lesson: [
        { id: "steps", type: "table", caption: "Process steps", headers: ["Step", "Purpose"], rows: [["Powder production (atomisation most common)", "Make fine particles"], ["Blending", "Mix powders and lubricants"], ["Compaction", "Press into a 'green' compact with handling strength"], ["Sintering", "Heat below the melting point to bond particles"], ["Secondary operations", "Sizing, infiltration, oil impregnation"]] },
        { id: "uses", type: "table", caption: "Applications", headers: ["Product", "Why PM"], rows: [["Self-lubricating bearings", "Controlled porosity holds oil"], ["Cemented carbide tools", "WC particles in a cobalt binder"], ["Filters", "Interconnected pores"], ["Small gears, cams", "Net shape, little waste"]] },
        { id: "limits", type: "callout", variant: "note", body: "Limitations: costly dies, limited part size and shape (must eject from the die), and residual porosity reduces strength." },
      ],
      mcqs: [
        ["EASY", "Sintering is carried out", ["below the melting point of the main constituent", "above the melting point", "at room temperature", "in a liquid bath"], "A", "Solid-state bonding.", "Sintering"],
        ["EASY", "Self-lubricating bearings are made by", ["powder metallurgy", "sand casting", "forging", "welding"], "A", "Porous structure holds oil.", "Applications"],
        ["MEDIUM", "The most common method of producing metal powders is", ["atomisation", "machining", "electrolysis", "milling of castings"], "A", "Molten metal broken into droplets.", "Powder production"],
        ["MEDIUM", "Cemented carbide cutting tools are made by", ["powder metallurgy", "investment casting", "extrusion", "cold rolling"], "A", "WC + Co sintered.", "Applications"],
        ["HARD", "A major limitation of powder metallurgy is", ["high tooling cost and limited part size", "high material waste", "poor dimensional accuracy", "inability to make porous parts"], "A", "Dies are expensive; parts must eject.", "Limitations"],
        ["HARD", "The purpose of compaction is to", ["give the part its shape and green strength", "melt the powder", "remove porosity completely", "add lubricant"], "A", "Before sintering.", "Compaction"],
      ],
    },
    "Principles of welding, brazing, soldering": {
      lesson: [
        { id: "types", type: "table", caption: "Joining by melting", headers: ["Process", "Base metal melts?", "Filler"], rows: [["Fusion welding (arc, gas, resistance)", "Yes", "Often"], ["Brazing", "No", "Melts above 450 °C"], ["Soldering", "No", "Melts below 450 °C"]] },
        { id: "heat", type: "table", caption: "Heat", headers: ["Process", "Formula"], rows: [["Arc welding heat input", "H = η V I / v (J per mm of weld)"], ["Resistance welding", "H = I² R t"]] },
        { id: "arc", type: "text", heading: "Arc polarity and flames", body: "With DC straight polarity (electrode negative), about two-thirds of the heat goes to the workpiece: deep penetration. A neutral oxy-acetylene flame uses oxygen and acetylene in about 1:1." },
        { id: "ex", type: "example", title: "Worked example", question: "V = 20 V, I = 200 A, η = 0.8, travel 5 mm/s. Find heat input.", steps: ["0.8 × 20 × 200 / 5."], answer: "640 J/mm" },
      ],
      mcqs: [
        ["EASY", "In brazing, the filler metal melts", ["above 450 °C but below the base metal", "below 450 °C", "above the base metal", "at room temperature"], "A", "Definition.", "Brazing"],
        ["EASY", "Soldering uses a filler that melts", ["below 450 °C", "above 450 °C", "above the base metal", "at 1000 °C"], "A", "Definition.", "Soldering"],
        ["MEDIUM", "Arc welding at 20 V and 200 A with 80% efficiency and 5 mm/s travel gives a heat input of", ["640 J/mm", "800 J/mm", "160 J/mm", "3200 J/mm"], "A", "ηVI/v.", "Heat input"],
        ["MEDIUM", "A spot weld uses 10 kA for 0.1 s through 100 μΩ. The heat generated is", ["1000 J", "100 J", "10 000 J", "10 J"], "A", "I²Rt = 10⁸ × 10⁻⁴ × 0.1.", "Resistance welding"],
        ["HARD", "With DC straight polarity (electrode negative), most of the heat goes to", ["the workpiece", "the electrode", "the shielding gas", "both equally"], "A", "Electrons bombard the work.", "Arc welding"],
        ["HARD", "A neutral oxy-acetylene flame has an O₂ : C₂H₂ ratio of about", ["1 : 1", "2 : 1", "1 : 2", "3 : 1"], "A", "Neither oxidising nor carburising.", "Gas welding"],
      ],
    },
    "Solid-state welding processes, adhesive bonding": {
      lesson: [
        { id: "types", type: "table", caption: "Solid-state welding (no melting of the base metals)", headers: ["Process", "How", "Typical use"], rows: [["Friction welding", "Rubbing heat, then forging pressure", "Shafts, dissimilar metals"], ["Diffusion bonding", "Heat + pressure + time", "Aerospace titanium parts"], ["Ultrasonic welding", "High-frequency vibration", "Foils, wires, plastics"], ["Explosive welding", "Explosive drives plates together", "Cladding dissimilar metals"], ["Cold (pressure) welding", "Large plastic deformation", "Ductile metals like Al, Cu"]] },
        { id: "adh", type: "text", heading: "Adhesive bonding", body: "Structural adhesives (epoxies, acrylics) join dissimilar materials without heat and spread stress over a large area. Joints are designed to carry shear (lap joints), not peel." },
        { id: "ex", type: "example", title: "Worked example", question: "A lap joint must carry 10 kN; adhesive shear strength 20 MPa. Find the bonded area.", steps: ["10 000 / 20."], answer: "500 mm²" },
      ],
      mcqs: [
        ["EASY", "In solid-state welding, the base metals", ["do not melt", "melt completely", "melt only at the surface", "are vaporised"], "A", "Definition.", "Solid-state welding"],
        ["EASY", "In friction welding, the heat comes from", ["rubbing the parts together", "an electric arc", "a gas flame", "a laser"], "A", "Then they are forged together.", "Friction welding"],
        ["MEDIUM", "Explosive welding is mainly used for", ["cladding dissimilar metals", "spot welding sheets", "joining plastics", "repairing castings"], "A", "Large-area bonds.", "Explosive welding"],
        ["MEDIUM", "Ultrasonic welding is best suited to", ["thin sheets, foils and wires", "thick steel plates", "cast iron", "large pipes"], "A", "Vibration energy is limited.", "Ultrasonic welding"],
        ["HARD", "An adhesive lap joint must carry 10 kN with an adhesive shear strength of 20 MPa. The bonded area needed is", ["500 mm²", "200 mm²", "2000 mm²", "50 mm²"], "A", "Load / strength.", "Adhesive bonding"],
        ["HARD", "Diffusion bonding requires", ["high temperature, pressure and time, without melting", "an arc", "a filler that melts", "explosives"], "A", "Atoms diffuse across the interface.", "Diffusion bonding"],
      ],
    },
    "Non-destructive testing methods": {
      lesson: [
        { id: "methods", type: "table", caption: "NDT methods", headers: ["Method", "Finds", "Limitation"], rows: [["Dye penetrant", "Surface-breaking cracks", "Surface only"], ["Magnetic particle", "Surface and near-surface cracks", "Ferromagnetic materials only"], ["Ultrasonic", "Internal flaws, thickness", "Needs couplant and skill"], ["Radiography (X/γ)", "Internal volumetric defects (porosity)", "Radiation safety; tight cracks may be missed"], ["Eddy current", "Surface cracks, conductivity", "Conductive materials only"]] },
        { id: "ut", type: "formula", label: "Ultrasonic thickness (pulse echo)", expression: "t = v × (echo time) / 2" },
        { id: "tip", type: "callout", variant: "tip", body: "A crack lying parallel to an ultrasonic beam reflects little energy and is easily missed. Scan from more than one direction." },
      ],
      mcqs: [
        ["EASY", "Dye penetrant testing detects", ["surface-breaking cracks", "internal porosity", "residual stress", "hardness"], "A", "Dye seeps into open cracks.", "Methods"],
        ["EASY", "Magnetic particle testing works only on", ["ferromagnetic materials", "all metals", "plastics", "ceramics"], "A", "Needs magnetisation.", "Methods"],
        ["MEDIUM", "An ultrasonic echo returns after 10 μs in steel (v = 6000 m/s). The thickness is", ["30 mm", "60 mm", "15 mm", "6 mm"], "A", "6000 × 10⁻⁵ / 2 m.", "Ultrasonic testing"],
        ["MEDIUM", "Radiography is best for finding", ["internal volumetric defects such as porosity", "surface hardness", "tight surface cracks only", "residual stress"], "A", "Density differences show on film.", "Radiography"],
        ["HARD", "Eddy current testing requires the material to be", ["electrically conductive", "ferromagnetic", "transparent", "non-metallic"], "A", "Induced currents.", "Eddy current"],
        ["HARD", "A crack lying parallel to the ultrasonic beam is", ["hard to detect", "easiest to detect", "always detected", "shown as a thickness change"], "A", "Little energy is reflected back.", "Ultrasonic testing"],
      ],
    },
  },

  "Machining and Machine Tool Operations": {
    "Basic machining operations and machine tools": {
      lesson: [
        { id: "ops", type: "table", caption: "Operations", headers: ["Machine", "Operations"], rows: [["Lathe", "Turning, facing, taper turning, threading, boring"], ["Drilling machine", "Drilling, reaming, tapping"], ["Milling machine", "Plain, face, slot and form milling"], ["Shaper / planer", "Flat surfaces with a reciprocating stroke"]] },
        { id: "eqs", type: "table", caption: "Turning formulas", headers: ["Quantity", "Formula"], rows: [["Cutting speed", "v = πDN/1000 (m/min, D in mm)"], ["Material removal rate", "MRR = v f d"], ["Machining time", "t = L / (f N)"], ["Drilling MRR", "(πD²/4) f N"]] },
        { id: "mill", type: "text", heading: "Up and down milling", body: "In down (climb) milling, the cutter turns in the direction of the feed: chips start thick, finish is better, but the table needs backlash elimination. Up (conventional) milling starts with a thin chip and is safer on older machines." },
        { id: "ex", type: "example", title: "Worked example", question: "Turn a 200 mm length at f = 0.2 mm/rev and N = 500 rpm. Find the time.", steps: ["200 / (0.2 × 500)."], answer: "2 min" },
      ],
      mcqs: [
        ["EASY", "A 100 mm bar turns at 300 rpm. The cutting speed is about", ["94.2 m/min", "30 m/min", "300 m/min", "9.4 m/min"], "A", "π × 100 × 300 / 1000.", "Cutting speed"],
        ["EASY", "Making a cylindrical surface on a lathe is called", ["turning", "milling", "shaping", "broaching"], "A", "Single-point tool on a rotating job.", "Operations"],
        ["MEDIUM", "v = 100 m/min, f = 0.2 mm/rev and d = 2 mm give an MRR of", ["40 000 mm³/min", "4000 mm³/min", "400 mm³/min", "400 000 mm³/min"], "A", "100 000 × 0.2 × 2.", "MRR"],
        ["MEDIUM", "Turning 200 mm at 0.2 mm/rev and 500 rpm takes", ["2 min", "1 min", "4 min", "0.5 min"], "A", "L/(fN).", "Machining time"],
        ["HARD", "A 10 mm drill at 0.2 mm/rev and 1000 rpm removes about", ["15 700 mm³/min", "1570 mm³/min", "3140 mm³/min", "31 400 mm³/min"], "A", "(π × 100/4) × 0.2 × 1000.", "Drilling"],
        ["HARD", "In down (climb) milling,", ["the cutter rotates in the direction of feed and the machine needs backlash elimination", "the chip starts thin and ends thick", "the cutter lifts the work", "finish is always worse"], "A", "Cutting forces pull the table.", "Milling"],
      ],
    },
    "Single-point and multipoint cutting tools": {
      lesson: [
        { id: "types", type: "table", caption: "Tools", headers: ["Type", "Examples"], rows: [["Single-point", "Lathe, shaper and planer tools, boring bars"], ["Multipoint", "Drills (2 cutting lips), milling cutters, reamers, broaches, grinding wheels"]] },
        { id: "feed", type: "formula", label: "Milling feed per tooth", expression: "f_z = table feed / (N × z)" },
        { id: "broach", type: "text", heading: "Broaches", body: "Each tooth of a broach is slightly higher than the one before (the rise per tooth), so one pass finishes the job. Used for keyways and internal splines." },
        { id: "chip", type: "callout", variant: "note", body: "In milling, each tooth takes a chip of varying thickness, unlike the constant chip of turning." },
      ],
      mcqs: [
        ["EASY", "A twist drill is a", ["multipoint tool", "single-point tool", "abrasive tool", "forming die"], "A", "Two cutting lips.", "Tool types"],
        ["EASY", "Which is a single-point cutting tool?", ["Lathe tool", "Milling cutter", "Broach", "Grinding wheel"], "A", "One cutting edge in action.", "Tool types"],
        ["MEDIUM", "A 10-tooth cutter at 100 rpm with a table feed of 200 mm/min has a feed per tooth of", ["0.2 mm", "2 mm", "0.02 mm", "20 mm"], "A", "200/(100 × 10).", "Milling feed"],
        ["MEDIUM", "In milling, the uncut chip thickness for each tooth is", ["variable", "constant", "zero", "equal to the depth of cut"], "A", "The tooth follows a trochoidal path.", "Milling"],
        ["HARD", "A standard twist drill has how many main cutting edges?", ["2", "1", "3", "4"], "A", "Two lips.", "Drills"],
        ["HARD", "A broach removes material because", ["each tooth is slightly higher than the one before", "it rotates at high speed", "it uses an abrasive", "it melts the surface"], "A", "Rise per tooth.", "Broaching"],
      ],
    },
    "Geometry of single-point turning tools - ASA and ORS systems": {
      lesson: [
        { id: "asa", type: "text", heading: "ASA tool signature", body: "Back rake, side rake, end relief, side relief, end cutting edge angle, side cutting edge angle, nose radius, in that order. For example 8-14-6-6-6-15-1." },
        { id: "ors", type: "text", heading: "ORS (orthogonal rake system)", body: "Angles are measured in the orthogonal plane of the cutting edge: inclination λ, orthogonal rake, clearance, auxiliary and principal cutting edge angles, nose radius. Inclination λ = 0 with the edge square to the feed gives orthogonal cutting." },
        { id: "rough", type: "formula", label: "Ideal surface roughness (nose radius r, feed f)", expression: "h = f² / (8r)", note: "Halving the feed cuts h to a quarter; a larger nose radius smooths the surface." },
        { id: "rake", type: "callout", variant: "tip", body: "Positive rake lowers cutting forces but weakens the edge; negative rake suits hard materials and carbide tools." },
      ],
      mcqs: [
        ["EASY", "The first angle in the ASA tool signature is the", ["back rake angle", "side rake angle", "nose radius", "end relief angle"], "A", "Order: back rake, side rake, …", "ASA signature"],
        ["EASY", "With feed 0.2 mm/rev and nose radius 0.8 mm, the ideal peak-to-valley roughness is about", ["6.25 μm", "25 μm", "0.62 μm", "12.5 μm"], "A", "0.04/6.4 mm.", "Surface roughness"],
        ["MEDIUM", "A larger nose radius generally gives", ["a better surface finish", "a worse finish", "no change", "a sharper corner"], "A", "h ∝ 1/r.", "Nose radius"],
        ["MEDIUM", "A positive rake angle", ["lowers cutting forces", "raises cutting forces", "strengthens the edge", "has no effect"], "A", "Easier chip flow.", "Rake angle"],
        ["HARD", "In ORS, cutting with zero inclination angle and the edge perpendicular to the feed is", ["orthogonal cutting", "oblique cutting", "form cutting", "climb cutting"], "A", "λ = 0.", "ORS"],
        ["HARD", "Halving the feed improves the ideal surface roughness by a factor of", ["4", "2", "8", "√2"], "A", "h ∝ f².", "Surface roughness"],
      ],
    },
    "Mechanics of machining": {
      lesson: [
        { id: "r", type: "formula", label: "Chip thickness ratio and shear angle", expression: "r = t / t_c (< 1);  tan φ = r cos α / (1 − r sin α)" },
        { id: "merchant", type: "formula", label: "Merchant's relation", expression: "2φ + β − α = 90°, i.e. φ = 45° + α/2 − β/2", note: "β: friction angle on the rake face, μ = tan β." },
        { id: "forces", type: "table", caption: "Orthogonal cutting", headers: ["Quantity", "Formula"], rows: [["Friction coefficient (α = 0)", "μ = F_t / F_c"], ["Shear strain", "γ = cot φ + tan(φ − α)"], ["Power", "F_c × v"]] },
        { id: "ex", type: "example", title: "Worked example", question: "α = 10°, β = 40°. Find φ by Merchant.", steps: ["45 + 5 − 20."], answer: "30°" },
      ],
      mcqs: [
        ["EASY", "The chip thickness ratio r = t/t_c is", ["less than 1", "greater than 1", "equal to 1", "negative"], "A", "Chips are thicker than the uncut layer.", "Chip ratio"],
        ["EASY", "Merchant's shear angle relation is", ["2φ + β − α = 90°", "φ + β = 90°", "φ = α + β", "2φ = β"], "A", "Minimum energy assumption.", "Merchant"],
        ["MEDIUM", "With rake α = 10° and friction angle β = 40°, Merchant's shear angle is", ["30°", "25°", "35°", "40°"], "A", "45 + 5 − 20.", "Merchant"],
        ["MEDIUM", "With r = 0.5 and α = 0, the shear angle is about", ["26.6°", "30°", "45°", "63.4°"], "A", "tan φ = 0.5.", "Shear angle"],
        ["HARD", "With zero rake, F_c = 1000 N and F_t = 500 N. The coefficient of friction on the rake face is", ["0.5", "2", "0.25", "1"], "A", "μ = F_t/F_c when α = 0.", "Forces"],
        ["HARD", "With α = 0 and φ = 45°, the shear strain is", ["2", "1", "0.5", "1.41"], "A", "cot 45° + tan 45°.", "Shear strain"],
      ],
    },
    "Cutting tool materials, tool life and tool wear": {
      lesson: [
        { id: "mats", type: "table", caption: "Tool materials (rising hot hardness)", headers: ["Material", "Note"], rows: [["High-speed steel", "Tough; low speeds; n ≈ 0.1"], ["Cemented carbide", "WC–Co; n ≈ 0.2–0.3"], ["Ceramics", "Very hard, brittle; high speeds"], ["CBN", "Hardened steels"], ["Diamond", "Non-ferrous only: carbon diffuses into iron"]] },
        { id: "taylor", type: "formula", label: "Taylor's tool life equation", expression: "V Tⁿ = C" },
        { id: "wear", type: "table", caption: "Wear", headers: ["Type", "Where", "Mechanism"], rows: [["Flank wear", "Clearance face", "Abrasion; usual tool-life criterion"], ["Crater wear", "Rake face", "Diffusion at high temperature"]] },
        { id: "ex", type: "example", title: "Finding n", question: "V = 100 m/min gives T = 64 min; V = 200 m/min gives T = 4 min. Find n.", steps: ["100 × 64ⁿ = 200 × 4ⁿ → 16ⁿ = 2.", "n = 1/4."], answer: "0.25" },
      ],
      mcqs: [
        ["EASY", "Taylor's tool life equation is", ["V Tⁿ = C", "V = C Tⁿ", "T = C Vⁿ", "V T = C"], "A", "Standard form.", "Tool life"],
        ["EASY", "Diamond tools are not used to machine", ["ferrous materials", "aluminium", "copper", "plastics"], "A", "Carbon diffuses into iron.", "Tool materials"],
        ["MEDIUM", "With n = 0.25 and C = 300, the tool life at 150 m/min is", ["16 min", "4 min", "2 min", "8 min"], "A", "(300/150)⁴.", "Tool life"],
        ["MEDIUM", "Crater wear occurs on the", ["rake face", "flank face", "nose only", "shank"], "A", "Diffusion where the chip slides.", "Tool wear"],
        ["HARD", "With n = 0.25, raising the cutting speed by 20% changes the tool life to about", ["48% of the original", "80%", "120%", "20%"], "A", "(1/1.2)⁴ ≈ 0.48.", "Tool life"],
        ["HARD", "A tool lasts 64 min at 100 m/min and 4 min at 200 m/min. The Taylor exponent n is", ["0.25", "0.5", "0.125", "1"], "A", "16ⁿ = 2.", "Tool life"],
      ],
    },
    "Economics of machining": {
      lesson: [
        { id: "costs", type: "text", heading: "Costs per piece", body: "Machining cost, tool cost, tool-change cost and handling cost. Higher speeds cut machining time but wear tools faster, so there is an optimum speed." },
        { id: "opt", type: "table", caption: "Optimum tool life (Taylor exponent n)", headers: ["Objective", "Tool life"], rows: [["Maximum production rate", "T = (1/n − 1) t_c"], ["Minimum cost", "T = (1/n − 1)(t_c + C_t/C_m)"]] },
        { id: "where", type: "callout", variant: "note", body: "t_c: tool-change time; C_t: cost per cutting edge; C_m: machine and labour cost per minute. Minimum-cost tool life is longer, so its speed is lower." },
        { id: "ex", type: "example", title: "Worked example", question: "n = 0.25, t_c = 2 min, C_t = ₹20, C_m = ₹2/min. Find the minimum-cost tool life.", steps: ["(1/0.25 − 1) = 3.", "3 × (2 + 20/2) = 3 × 12."], answer: "36 min" },
      ],
      mcqs: [
        ["EASY", "The tool life for maximum production rate is", ["(1/n − 1) t_c", "(1/n − 1)(t_c + C_t/C_m)", "n t_c", "t_c / n"], "A", "Only time matters.", "Optimum tool life"],
        ["EASY", "The minimum-cost tool life accounts for", ["tool cost and tool-change time", "only machining time", "only tool cost", "only handling time"], "A", "Both appear in the formula.", "Optimum tool life"],
        ["MEDIUM", "With n = 0.25 and a tool-change time of 2 min, the tool life for maximum production is", ["6 min", "8 min", "2 min", "0.5 min"], "A", "3 × 2.", "Optimum tool life"],
        ["MEDIUM", "With n = 0.25, t_c = 2 min, C_t = ₹20 and C_m = ₹2/min, the minimum-cost tool life is", ["36 min", "24 min", "6 min", "60 min"], "A", "3 × (2 + 10).", "Optimum tool life"],
        ["HARD", "The cost per piece includes", ["machining, tool, tool-change and handling costs", "only machining cost", "only material cost", "only tool cost"], "A", "Sum of components.", "Cost model"],
        ["HARD", "Raising the cutting speed generally", ["cuts machining time but raises tool cost", "cuts both", "raises both", "has no effect"], "A", "Tool life falls sharply.", "Trade-off"],
      ],
    },
    "Abrasive machining processes": {
      lesson: [
        { id: "wheel", type: "table", caption: "Grinding wheel specification", headers: ["Element", "Meaning"], rows: [["Abrasive", "Al₂O₃ for steels; SiC for cast iron and non-ferrous"], ["Grain size", "Coarse for fast removal, fine for finish"], ["Grade", "Bond strength (soft to hard)"], ["Structure", "Open or dense spacing of grains"], ["Bond", "Vitrified, resinoid, rubber, metal"]] },
        { id: "rule", type: "callout", variant: "tip", title: "Hard work, soft wheel", body: "Grinding hard materials calls for a soft wheel, so dull grains break out and fresh ones are exposed." },
        { id: "fin", type: "table", caption: "Finishing processes", headers: ["Process", "Use"], rows: [["Honing", "Bores: geometry and cross-hatch finish"], ["Lapping", "Very flat, fine surfaces with loose abrasive"], ["Superfinishing", "Mirror finish with low pressure stones"]] },
        { id: "energy", type: "text", heading: "Specific energy", body: "Grinding takes far more energy per unit volume than turning: the chips are tiny (size effect), grains have large negative rakes, and much energy goes into ploughing and rubbing. Dressing restores sharpness; truing restores shape." },
      ],
      mcqs: [
        ["EASY", "The usual abrasive for grinding steel is", ["aluminium oxide", "silicon carbide", "diamond", "cubic boron nitride"], "A", "Tough and suited to steel.", "Abrasives"],
        ["EASY", "The grade of a grinding wheel refers to its", ["bond strength (hardness)", "grain size", "abrasive type", "diameter"], "A", "Soft to hard.", "Wheel specification"],
        ["MEDIUM", "Dressing a grinding wheel", ["sharpens it by removing glazed grains", "changes its diameter only", "balances it", "adds bond"], "A", "Exposes fresh cutting edges.", "Dressing"],
        ["MEDIUM", "Hard materials are best ground with a", ["soft wheel", "hard wheel", "metal-bonded wheel only", "coarse open wheel only"], "A", "Dull grains must break away.", "Wheel selection"],
        ["HARD", "The finest surface finish comes from", ["lapping or superfinishing", "rough grinding", "turning", "shaping"], "A", "Very fine abrasive, low pressure.", "Finishing"],
        ["HARD", "Compared with turning, the specific energy of grinding is", ["much higher", "much lower", "about the same", "zero"], "A", "Size effect and rubbing.", "Specific energy"],
      ],
    },
    "Principles and applications of non-traditional machining processes": {
      lesson: [
        { id: "proc", type: "table", caption: "Processes", headers: ["Process", "Mechanism", "Suited to"], rows: [["EDM", "Spark erosion in a dielectric", "Hard conductive metals, dies"], ["ECM", "Anodic dissolution (Faraday's laws)", "Complex shapes; no tool wear"], ["USM", "Abrasive slurry hammered by a vibrating tool", "Hard, brittle non-conductors (glass, ceramics)"], ["AJM", "Abrasive in a gas jet", "Deburring, brittle materials"], ["LBM", "Focused laser melts/vaporises", "Small holes, cutting"], ["EBM", "Electron beam in a vacuum", "Micro-holes"], ["WJM", "High-pressure water jet", "Soft materials, food, plastics"]] },
        { id: "ecm", type: "formula", label: "ECM removal rate", expression: "MRR (volume per second) = A I / (ρ F Z)", note: "A: atomic weight, Z: valency, F = 96 500 C." },
        { id: "ex", type: "example", title: "Worked example", question: "ECM of iron: I = 1000 A, A = 56, Z = 2, ρ = 7.86 × 10⁻³ g/mm³.", steps: ["Mass rate = 56 × 1000 / (2 × 96 500) = 0.290 g/s.", "Volume = 0.290 / 0.00786."], answer: "≈ 36.9 mm³/s" },
      ],
      mcqs: [
        ["EASY", "EDM can machine only workpieces that are", ["electrically conductive", "transparent", "magnetic", "soft"], "A", "Sparks need a conductive path.", "EDM"],
        ["EASY", "Ultrasonic machining is best for", ["hard, brittle materials such as glass and ceramics", "soft ductile metals", "plastics only", "thick steel"], "A", "Abrasive impact chips brittle material.", "USM"],
        ["MEDIUM", "Electron beam machining is carried out in", ["a vacuum", "air", "water", "oil"], "A", "Electrons scatter in air.", "EBM"],
        ["MEDIUM", "ECM removes metal by", ["anodic dissolution (Faraday's laws)", "spark erosion", "abrasion", "melting"], "A", "Electrolysis.", "ECM"],
        ["HARD", "ECM of iron (A = 56, Z = 2, ρ = 7.86 g/cm³) at 1000 A removes about", ["37 mm³/s", "3.7 mm³/s", "370 mm³/s", "0.29 mm³/s"], "A", "AI/(ρFZ).", "ECM"],
        ["HARD", "Which process has, in theory, no tool wear?", ["ECM", "EDM", "USM", "Grinding"], "A", "The tool is the cathode and is not dissolved.", "ECM"],
      ],
    },
    "Principles of work holding, jigs and fixtures": {
      lesson: [
        { id: "defs", type: "table", caption: "Jigs vs fixtures", headers: ["Device", "Function", "Typical use"], rows: [["Jig", "Holds the work and guides the tool (drill bushes)", "Drilling, reaming"], ["Fixture", "Holds and locates the work; doesn't guide the tool", "Milling, turning, welding"]] },
        { id: "321", type: "text", heading: "The 3-2-1 principle", body: "Six locators fix a prismatic part: three on the base (stop one translation and two rotations), two on a side (one translation and one rotation), and one on the end (the last translation). Clamps then hold the part against the locators." },
        { id: "clamp", type: "callout", variant: "tip", body: "Direct clamping forces towards the locators and onto solid sections, so the part doesn't move or distort." },
      ],
      mcqs: [
        ["EASY", "A jig", ["holds the work and guides the tool", "only holds the work", "only guides the tool", "measures the work"], "A", "Drill bushes guide the drill.", "Jigs"],
        ["EASY", "In the 3-2-1 principle, the total number of locators is", ["6", "3", "5", "9"], "A", "3 + 2 + 1.", "3-2-1 principle"],
        ["MEDIUM", "Drill bushes are found in", ["jigs", "fixtures for milling", "lathe chucks", "vices"], "A", "They guide the drill.", "Jigs"],
        ["MEDIUM", "A fixture is most typically used for", ["milling", "drilling with guided tools", "measuring", "casting"], "A", "Holds and locates without guiding.", "Fixtures"],
        ["HARD", "Three locators on the base of a prismatic part restrain", ["one translation and two rotations", "three translations", "three rotations", "all six degrees of freedom"], "A", "They define a plane.", "3-2-1 principle"],
        ["HARD", "Clamping forces should be directed", ["towards the locators, onto rigid sections", "away from the locators", "onto thin walls", "anywhere"], "A", "Keep the part seated without distortion.", "Clamping"],
      ],
    },
  },

  "Additive Manufacturing": {
    "Principles of different types of additive manufacturing processes for engineering materials": {
      lesson: [
        { id: "cats", type: "table", caption: "AM process categories", headers: ["Category", "Example", "Material"], rows: [["Vat photopolymerisation", "SLA (UV laser cures resin)", "Photopolymers"], ["Material extrusion", "FDM / FFF", "Thermoplastic filament"], ["Powder bed fusion", "SLS, SLM/DMLS, EBM", "Polymers, metals"], ["Material jetting", "Inkjet of photopolymer droplets", "Polymers"], ["Binder jetting", "Binder glues powder; then sintered", "Metals, sand, ceramics"], ["Sheet lamination", "LOM", "Paper, sheet metal"], ["Directed energy deposition", "Laser/arc melts fed powder or wire", "Metals; repair, cladding"]] },
        { id: "layers", type: "text", heading: "Layer by layer", body: "Every process builds the part in thin layers from a sliced CAD model. Number of layers = build height / layer thickness; thinner layers give better finish but take longer." },
        { id: "ex", type: "example", title: "Worked example", question: "A 50 mm tall part is built in 0.1 mm layers.", steps: ["50 / 0.1."], answer: "500 layers" },
      ],
      mcqs: [
        ["EASY", "FDM belongs to the AM category of", ["material extrusion", "powder bed fusion", "vat photopolymerisation", "binder jetting"], "A", "Melted filament extruded through a nozzle.", "Categories"],
        ["EASY", "Stereolithography (SLA) builds parts by", ["curing a liquid photopolymer with UV light", "melting metal powder", "extruding filament", "gluing paper sheets"], "A", "Vat photopolymerisation.", "SLA"],
        ["MEDIUM", "SLM/DMLS is an example of", ["powder bed fusion of metals", "material extrusion", "sheet lamination", "material jetting"], "A", "A laser fully melts metal powder.", "Categories"],
        ["MEDIUM", "Directed energy deposition is widely used for", ["repair and cladding of metal parts", "printing food", "making paper models", "curing resin"], "A", "Material is added where needed.", "DED"],
        ["HARD", "Binder-jetted metal parts usually need", ["sintering or infiltration afterwards", "no post-processing", "UV curing only", "only painting"], "A", "The green part is weak and porous.", "Binder jetting"],
        ["HARD", "A 50 mm tall part built in 0.1 mm layers has", ["500 layers", "50 layers", "5000 layers", "100 layers"], "A", "50 / 0.1.", "Layers"],
      ],
    },
    "Additively manufactured products – advantages, limitations, and applications": {
      lesson: [
        { id: "adv", type: "table", caption: "Strengths and weaknesses", headers: ["Advantages", "Limitations"], rows: [["Complex shapes, internal channels, lattices", "Slow for mass production"], ["No tooling; quick design changes", "Stair-step surface finish"], ["Customised one-off parts", "Anisotropic properties (weaker across layers)"], ["Less material waste", "Limited build size; post-processing needed"]] },
        { id: "apps", type: "text", heading: "Where it is used", body: "Prototypes, patient-specific implants and dental aligners, lightweight aerospace brackets, conformal cooling channels in moulds, and spare parts in low volumes." },
        { id: "tips", type: "callout", variant: "tip", body: "Thinner layers reduce the stair-step effect. Overhangs beyond about 45° usually need support structures, which must be removed afterwards." },
      ],
      mcqs: [
        ["EASY", "A key advantage of additive manufacturing is", ["complex geometry without tooling", "lowest cost for millions of parts", "perfect surface finish", "unlimited part size"], "A", "Geometry is almost free.", "Advantages"],
        ["EASY", "A limitation of additive manufacturing is", ["slow production and stair-step finish", "inability to make complex shapes", "too much tooling", "only metal parts"], "A", "Layer-by-layer building.", "Limitations"],
        ["MEDIUM", "Additive manufacturing is especially suited to", ["prototypes and customised, low-volume parts", "mass-produced bolts", "large castings", "sheet metal panels in volume"], "A", "No tooling cost to spread.", "Applications"],
        ["MEDIUM", "AM parts are often anisotropic because", ["they are built layer by layer", "they are cooled in water", "they use alloy powders", "they are machined afterwards"], "A", "Bonding between layers is weaker.", "Properties"],
        ["HARD", "The staircase effect on curved surfaces can be reduced by", ["using thinner layers", "using thicker layers", "removing supports", "printing faster"], "A", "Smaller steps.", "Surface finish"],
        ["HARD", "Support structures are needed mainly for", ["overhanging features", "vertical walls", "flat bases", "solid infill"], "A", "Material can't be deposited on air.", "Supports"],
      ],
    },
  },
};
