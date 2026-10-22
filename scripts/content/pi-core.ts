// PI · topics not shared with ME in General Engineering, Manufacturing, Quality and Reliability:
// lessons and practice MCQs (original content). Keyed by subject, then topic, exactly as in
// db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const PI_CORE: Record<string, Record<string, TopicContent>> = {
  "Mechanics of Materials": {
    "Thick cylinders": {
      lesson: [
        { id: "lame", type: "formula", label: "Lamé's equations", expression: "σ_r = A − B/r²;  σ_θ = A + B/r²" },
        { id: "int", type: "formula", label: "Internal pressure p only (radii a < b)", expression: "σ_θ = p a²(b² + r²)/(r²(b² − a²));  σ_θ,max = p(b² + a²)/(b² − a²) at r = a;  σ_r(a) = −p" },
        { id: "note", type: "text", heading: "When to use", body: "Thin-cylinder formulas (σ = pd/2t) are adequate for t/d below about 1/20. Thick cylinders have hoop stress varying across the wall, highest at the bore; shrink-fitted compound cylinders even out the stress." },
        { id: "ex", type: "example", title: "Worked example", question: "a = 100 mm, b = 200 mm, p = 30 MPa.", steps: ["Bore: σ_θ = 30 × 50 000/30 000 = 50 MPa, σ_r = −30 MPa.", "Outside: σ_θ = 2 × 30 × 10 000/30 000 = 20 MPa."], answer: "50 MPa at the bore, 20 MPa outside" },
      ],
      mcqs: [
        ["EASY", "Lamé's hoop stress has the form", ["A + B/r²", "A − B/r²", "A r²", "B/r"], "A", "Radial stress is A − B/r².", "Lamé"],
        ["EASY", "Under internal pressure, the hoop stress in a thick cylinder is greatest at", ["the inner surface", "the outer surface", "mid-wall", "it is uniform"], "A", "Falls with r.", "Lamé"],
        ["MEDIUM", "a = 100 mm, b = 200 mm and p = 30 MPa give a bore hoop stress of", ["50 MPa", "30 MPa", "20 MPa", "60 MPa"], "A", "p(b² + a²)/(b² − a²).", "Hoop stress"],
        ["MEDIUM", "The same cylinder has an outer-surface hoop stress of", ["20 MPa", "50 MPa", "10 MPa", "30 MPa"], "A", "2pa²/(b² − a²).", "Hoop stress"],
        ["HARD", "The radial stress at its bore is", ["−30 MPa", "0", "30 MPa", "−50 MPa"], "A", "Equal to −p.", "Radial stress"],
        ["HARD", "The maximum shear stress at its bore is", ["40 MPa", "25 MPa", "50 MPa", "10 MPa"], "A", "(50 + 30)/2.", "Shear stress"],
      ],
    },
  },

  "Machine Design": {
    "Interference fits": {
      lesson: [
        { id: "p", type: "formula", label: "Contact pressure (solid steel shaft, steel hub of outer radius c, interface radius b)", expression: "p = E δ_r (c² − b²)/(2 b c²),  δ_r = radial interference" },
        { id: "t", type: "formula", label: "Holding capacity", expression: "T = µ p (2πbL) b;  axial force F = µ p (2πbL)" },
        { id: "fits", type: "text", heading: "Fits and assembly", body: "In the hole-basis ISO system, H7/p6 and H7/s6 are interference fits. Hubs are shrink-fitted by heating: the bore must grow by the interference, ΔT ≈ δ_d/(α d)." },
      ],
      mcqs: [
        ["EASY", "An H7/s6 fit is", ["an interference fit", "a clearance fit", "a transition fit", "a loose running fit"], "A", "Shaft larger than hole.", "Fits"],
        ["EASY", "The torque a press fit can transmit depends on", ["friction, contact pressure, contact area and radius", "only the shaft length", "only the hub colour", "the bolt preload"], "A", "Friction torque.", "Capacity"],
        ["MEDIUM", "Steel (E = 200 GPa), b = 25 mm, c = 50 mm and 0.05 mm diametral interference give p of", ["75 MPa", "150 MPa", "37.5 MPa", "100 MPa"], "A", "200 000 × 0.025 × 1875/125 000.", "Pressure"],
        ["MEDIUM", "With µ = 0.15 and a 50 mm long hub, that fit transmits about", ["2.2 kN·m", "1.1 kN·m", "4.4 kN·m", "0.22 kN·m"], "A", "0.15 × 75 × 2π × 25² × 50 N·mm.", "Capacity"],
        ["HARD", "A 50 mm steel hub bore (α = 12 × 10⁻⁶/°C) must grow 0.05 mm for shrink fitting. It needs heating by about", ["83 °C", "42 °C", "167 °C", "8 °C"], "A", "0.05/(50 × 12 × 10⁻⁶).", "Shrink fitting"],
        ["HARD", "Doubling the interference (elastic range) makes the contact pressure", ["double", "four times", "half", "unchanged"], "A", "p ∝ δ.", "Pressure"],
      ],
    },
    "Friction and lubrication": {
      lesson: [
        { id: "regimes", type: "text", heading: "Lubrication regimes", body: "Boundary (metal contact, thin films), mixed and hydrodynamic (full fluid film). The Stribeck curve of friction against µN/p has its minimum at the boundary between mixed and hydrodynamic lubrication." },
        { id: "petroff", type: "formula", label: "Journal bearings", expression: "Petroff: f = 2π² (µN/P)(r/c);  Sommerfeld S = (r/c)² µN/P", note: "N in rev/s, P = load per projected area." },
      ],
      mcqs: [
        ["EASY", "In hydrodynamic lubrication, the surfaces are", ["fully separated by a fluid film", "in metal contact", "dry", "welded"], "A", "Full film.", "Regimes"],
        ["EASY", "On the Stribeck curve, friction is lowest", ["where mixed lubrication turns hydrodynamic", "in boundary lubrication", "at zero speed", "at very high load only"], "A", "Thinnest full film.", "Stribeck"],
        ["MEDIUM", "µ = 0.02 Pa·s, N = 20 rev/s, P = 1 MPa and r/c = 1000 give a Petroff friction coefficient of about", ["0.0079", "0.079", "0.0004", "0.04"], "A", "2π² × 4 × 10⁻⁷ × 1000.", "Petroff"],
        ["MEDIUM", "The same bearing has a Sommerfeld number of", ["0.4", "4", "0.04", "40"], "A", "10⁶ × 0.02 × 20/10⁶.", "Sommerfeld"],
        ["HARD", "With a 10 kN load on a 25 mm-radius journal, that bearing loses about", ["248 W", "50 W", "2 W", "1 kW"], "A", "T = fWr ≈ 1.98 N·m; × 2π × 20.", "Power loss"],
        ["HARD", "In the hydrodynamic regime, a more viscous oil", ["thickens the film and raises friction", "thins the film", "lowers friction always", "has no effect"], "A", "Viscous shear grows.", "Viscosity"],
      ],
    },
  },

  "Forming and Welding Analysis": {
    "Slab analysis and ideal work": {
      lesson: [
        { id: "ideal", type: "formula", label: "Ideal (frictionless) work", expression: "work per volume = σ_f ε, ε = ln(A₀/A_f);  ideal drawing stress σ_d = σ_f ln(A₀/A_f)", note: "Without hardening or friction, the maximum drawing reduction is when σ_d = σ_f: 1 − e⁻¹ ≈ 63%." },
        { id: "slab", type: "formula", label: "Slab-method results", expression: "cylinder upsetting: p_avg ≈ σ_f(1 + 2µr/(3h));  flat rolling: maximum draft Δh = µ²R" },
        { id: "ex", type: "example", title: "Worked example", question: "Draw a 10 mm wire to 8 mm, σ_f = 300 MPa (ideal).", steps: ["ε = ln(100/64) = 0.446.", "σ_d = 134 MPa; F = 134 × π/4 × 64."], answer: "≈ 6.7 kN" },
      ],
      mcqs: [
        ["EASY", "Ideal plastic work per unit volume equals", ["flow stress × true strain", "flow stress × engineering strain²", "Young's modulus × strain", "zero"], "A", "∫σ dε at constant σ_f.", "Ideal work"],
        ["EASY", "The ideal maximum reduction in one wire-drawing pass is about", ["63%", "50%", "37%", "100%"], "A", "ln(A₀/A_f) = 1.", "Drawing"],
        ["MEDIUM", "Drawing 10 mm wire to 8 mm with σ_f = 300 MPa needs an ideal drawing stress of about", ["134 MPa", "300 MPa", "67 MPa", "180 MPa"], "A", "300 ln 1.5625.", "Drawing"],
        ["MEDIUM", "The ideal drawing force is about", ["6.7 kN", "13.4 kN", "3.4 kN", "24 kN"], "A", "134 × 50.3 mm².", "Drawing"],
        ["HARD", "Upsetting a cylinder (r = 50 mm, h = 20 mm, µ = 0.1, σ_f = 200 MPa) needs an average pressure of about", ["233 MPa", "200 MPa", "267 MPa", "300 MPa"], "A", "200(1 + 2 × 0.1 × 50/60).", "Slab method"],
        ["HARD", "Rolls of 300 mm radius with µ = 0.1 allow a maximum draft of", ["3 mm", "30 mm", "0.3 mm", "9 mm"], "A", "µ²R.", "Rolling"],
      ],
    },
    "Heat flow in fusion welding": {
      lesson: [
        { id: "h", type: "formula", label: "Heat input per unit length", expression: "H = η V I / v  (η: arc efficiency, ≈ 0.8 SMAW/GMAW, ≈ 0.6 GTAW)" },
        { id: "melt", type: "formula", label: "Melting", expression: "unit melting energy u ≈ K T_m² (K = 3.33 × 10⁻⁶ J/(mm³·K²));  melting rate = η_m η V I / u" },
        { id: "density", type: "text", heading: "Power density", body: "Laser and electron beams concentrate power, giving deep narrow welds and small heat-affected zones; flames and arcs spread heat more widely." },
      ],
      mcqs: [
        ["EASY", "Processes with the narrowest heat-affected zones are", ["laser and electron-beam welding", "oxy-fuel welding", "thermit welding", "forge welding"], "A", "High power density.", "Power density"],
        ["EASY", "GTAW uses", ["a non-consumable tungsten electrode", "a consumable flux-coated rod", "no arc", "a carbon electrode"], "A", "TIG.", "Processes"],
        ["MEDIUM", "25 V, 200 A, 5 mm/s and η = 0.8 give a heat input of", ["800 J/mm", "1000 J/mm", "200 J/mm", "4000 J/mm"], "A", "0.8 × 5000/5.", "Heat input"],
        ["MEDIUM", "Steel melting at 1760 K needs a unit melting energy of about", ["10.3 J/mm³", "5.9 J/mm³", "1.03 J/mm³", "103 J/mm³"], "A", "3.33 × 10⁻⁶ × 1760².", "Melting"],
        ["HARD", "With 50% melting efficiency, that arc melts about", ["194 mm³/s", "388 mm³/s", "97 mm³/s", "800 mm³/s"], "A", "0.5 × 4000/10.3.", "Melting"],
        ["HARD", "Doubling travel speed (same V and I) makes heat input", ["half", "double", "unchanged", "four times"], "A", "H ∝ 1/v.", "Heat input"],
      ],
    },
  },

  "Polymers and Composites": {
    "Polymer processing": {
      lesson: [
        { id: "proc", type: "table", caption: "Processes", headers: ["Process", "Typical product"], rows: [["Injection moulding", "Complex thermoplastic parts"], ["Compression / transfer moulding", "Thermoset parts"], ["Blow moulding", "Bottles, hollow parts"], ["Extrusion", "Pipes, profiles, film"], ["Calendering", "Sheets and films"], ["Thermoforming", "Trays from heated sheet"]] },
        { id: "calc", type: "formula", label: "Injection moulding estimates", expression: "clamp force = projected area × cavity pressure;  cooling time ∝ wall thickness²;  cavity size = part size/(1 − shrinkage)" },
      ],
      mcqs: [
        ["EASY", "Plastic bottles are made by", ["blow moulding", "calendering", "compression moulding", "pultrusion"], "A", "Hollow parts.", "Processes"],
        ["EASY", "Thermosetting parts are usually made by", ["compression or transfer moulding", "blow moulding", "thermoforming", "extrusion blow"], "A", "Cure in the mould.", "Processes"],
        ["MEDIUM", "A projected area of 200 cm² at 50 MPa cavity pressure needs a clamp force of", ["1 MN", "10 MN", "100 kN", "0.5 MN"], "A", "0.02 m² × 50 MPa.", "Clamp force"],
        ["MEDIUM", "A 2 mm wall cools in 10 s. A 3 mm wall needs about", ["22.5 s", "15 s", "30 s", "13 s"], "A", "∝ h².", "Cooling time"],
        ["HARD", "A 100 mm part with 2% shrinkage needs a cavity of about", ["102.0 mm", "98 mm", "100 mm", "104 mm"], "A", "100/0.98.", "Shrinkage"],
        ["HARD", "Calendering produces", ["sheets and films", "bottles", "fibres", "pipes"], "A", "Between rolls.", "Processes"],
      ],
    },
    "Moulding of composites": {
      lesson: [
        { id: "proc", type: "table", caption: "Composite processes", headers: ["Process", "Use"], rows: [["Hand lay-up, spray-up", "Large, low-volume parts"], ["Compression (SMC, BMC)", "Automotive panels"], ["Resin transfer moulding", "Resin injected into a closed mould with a dry preform"], ["Filament winding", "Pipes, pressure vessels"], ["Pultrusion", "Constant cross-section profiles"], ["Autoclave curing", "Aerospace prepregs"]] },
        { id: "rom", type: "formula", label: "Rule of mixtures", expression: "longitudinal E = V_f E_f + V_m E_m;  transverse 1/E = V_f/E_f + V_m/E_m;  ρ = V_f ρ_f + V_m ρ_m" },
      ],
      mcqs: [
        ["EASY", "Pipes and pressure vessels are made by", ["filament winding", "pultrusion", "thermoforming", "calendering"], "A", "Fibres wound on a mandrel.", "Processes"],
        ["EASY", "Constant cross-section composite profiles are made by", ["pultrusion", "filament winding", "blow moulding", "RTM only"], "A", "Pulled through a die.", "Processes"],
        ["MEDIUM", "Glass (70 GPa) in epoxy (3 GPa) at V_f = 0.6 has a longitudinal modulus of", ["43.2 GPa", "70 GPa", "7.05 GPa", "36.5 GPa"], "A", "42 + 1.2.", "Rule of mixtures"],
        ["MEDIUM", "The same composite's transverse modulus is about", ["7.05 GPa", "43.2 GPa", "3 GPa", "20 GPa"], "A", "1/(0.6/70 + 0.4/3).", "Rule of mixtures"],
        ["HARD", "Glass (2.5 g/cm³) and epoxy (1.2 g/cm³) at V_f = 0.6 give a density of", ["1.98 g/cm³", "1.85 g/cm³", "2.5 g/cm³", "1.62 g/cm³"], "A", "1.5 + 0.48.", "Density"],
        ["HARD", "Resin transfer moulding", ["injects resin into a closed mould holding a dry preform", "sprays chopped fibre and resin", "winds fibres on a mandrel", "pulls fibres through a die"], "A", "Closed-mould process.", "Processes"],
      ],
    },
  },

  "Computer Aided Manufacturing and Automation": {
    "Industrial robots": {
      lesson: [
        { id: "configs", type: "table", caption: "Configurations", headers: ["Robot", "Joints", "Use"], rows: [["Cartesian (gantry)", "PPP", "Pick and place"], ["Cylindrical", "RPP", "Machine loading"], ["Spherical (polar)", "RRP", "Spot welding"], ["SCARA", "RRP (horizontal)", "Assembly"], ["Articulated", "RRR…", "Welding, painting"]] },
        { id: "fk", type: "formula", label: "Two-link planar arm", expression: "x = L₁ cos θ₁ + L₂ cos(θ₁ + θ₂);  y = L₁ sin θ₁ + L₂ sin(θ₁ + θ₂);  reach from |L₁ − L₂| to L₁ + L₂" },
        { id: "spec", type: "text", heading: "Specifications", body: "Repeatability (returning to the same point) is usually better than accuracy (reaching a commanded point). Spatial resolution ≈ arm length × encoder angular resolution. Hydraulic drives suit heavy payloads; electric drives dominate otherwise." },
      ],
      mcqs: [
        ["EASY", "Robots best suited to light, fast horizontal assembly are", ["SCARA", "Cartesian gantries", "hydraulic articulated arms", "spherical"], "A", "Compliant in plane.", "Configurations"],
        ["EASY", "A robot's repeatability measures", ["how closely it returns to the same taught point", "its maximum payload", "its speed", "its reach"], "A", "Not accuracy.", "Specifications"],
        ["MEDIUM", "L₁ = 1 m, L₂ = 0.5 m, θ₁ = 30°, θ₂ = 60° put the end effector at", ["(0.866, 1.0) m", "(1.0, 0.866) m", "(1.5, 0) m", "(0.5, 1.0) m"], "A", "Forward kinematics.", "Kinematics"],
        ["MEDIUM", "That arm can reach points at distances from", ["0.5 to 1.5 m", "0 to 1.5 m", "1 to 1.5 m", "0.5 to 1 m"], "A", "|L₁ − L₂| to L₁ + L₂.", "Workspace"],
        ["HARD", "A 1 m arm with a 12-bit joint encoder has a spatial resolution of about", ["1.5 mm", "0.15 mm", "15 mm", "0.09 mm"], "A", "1000 mm × 2π/4096.", "Resolution"],
        ["HARD", "Heavy-payload robots usually use", ["hydraulic drives", "pneumatic drives", "stepper motors only", "no drives"], "A", "High force density.", "Drives"],
      ],
    },
    "Cellular manufacturing, FMS and group technology": {
      lesson: [
        { id: "gt", type: "text", heading: "Group technology", body: "Parts with similar design or processing are grouped into families (coding systems such as Opitz; production flow analysis; rank-order clustering of the machine–part matrix), and each family is made in a cell of dissimilar machines, cutting handling, set-ups and throughput time." },
        { id: "fms", type: "text", heading: "Flexible manufacturing systems", body: "CNC workstations linked by automated material handling (AGVs, conveyors) under central computer control, able to make a variety of parts." },
        { id: "bottleneck", type: "formula", label: "Bottleneck throughput", expression: "maximum rate = min over stations (servers/processing time)" },
      ],
      mcqs: [
        ["EASY", "Group technology groups parts by", ["similarity in design or processing", "colour", "customer", "price"], "A", "Part families.", "Group technology"],
        ["EASY", "An FMS combines", ["CNC machines, automated handling and computer control", "manual lathes only", "only robots", "only conveyors"], "A", "Flexible automation.", "FMS"],
        ["MEDIUM", "Stations needing 10, 6 and 8 min per part (one server each) can make at most", ["6 parts/h", "10 parts/h", "7.5 parts/h", "2.5 parts/h"], "A", "60/10.", "Bottleneck"],
        ["MEDIUM", "Adding a second server at the 10-min station raises the maximum to", ["7.5 parts/h", "12 parts/h", "6 parts/h", "10 parts/h"], "A", "Now 8 min limits.", "Bottleneck"],
        ["HARD", "In rank-order clustering, a row reading 1 0 1 1 (binary weights 8, 4, 2, 1) has value", ["11", "13", "7", "9"], "A", "8 + 2 + 1.", "Rank-order clustering"],
        ["HARD", "Cellular manufacturing mainly reduces", ["material handling and throughput time", "product variety", "machine count to zero", "quality"], "A", "Machines grouped by family.", "Benefits"],
      ],
    },
    "IoT and digital twins in manufacturing": {
      lesson: [
        { id: "iot", type: "text", heading: "Industry 4.0", body: "Sensors stream machine data over networks to edge devices and the cloud for analytics. A digital twin is a virtual replica kept in sync with its physical asset, used to monitor, predict failures and test changes. Edge computing processes data near its source to cut latency and bandwidth." },
        { id: "oee", type: "formula", label: "Overall equipment effectiveness", expression: "OEE = availability × performance × quality" },
      ],
      mcqs: [
        ["EASY", "A digital twin is", ["a virtual replica kept in sync with live data from the asset", "a backup machine", "a CAD drawing only", "a second operator"], "A", "Two-way data link.", "Digital twin"],
        ["EASY", "Edge computing processes data", ["near where it is generated", "only in a central cloud", "on paper", "after shipment"], "A", "Low latency.", "Edge computing"],
        ["MEDIUM", "Availability 0.9, performance 0.95 and quality 0.98 give an OEE of about", ["83.8%", "90%", "95%", "88%"], "A", "Product.", "OEE"],
        ["MEDIUM", "480 planned minutes with 48 minutes of downtime give an availability of", ["0.9", "0.1", "0.95", "0.85"], "A", "432/480.", "OEE"],
        ["HARD", "100 sensors sampled at 10 Hz with 4-byte readings produce", ["32 kbit/s", "4 kbit/s", "320 kbit/s", "40 kbit/s"], "A", "4000 B/s.", "Data rate"],
        ["HARD", "With a 1 min ideal cycle, 400 parts in 432 running minutes means a performance of about", ["0.926", "0.9", "1.08", "0.8"], "A", "400/432.", "OEE"],
      ],
    },
  },

  "Metrology and Inspection": {
    "Gauge design and selective assembly": {
      lesson: [
        { id: "taylor", type: "text", heading: "Taylor's principle", body: "The GO gauge checks the maximum material condition and should check the full form; the NO-GO gauge checks the least material condition on one dimension at a time. For a hole, GO = lower limit, NO-GO = upper limit. Gauge-maker's tolerance is about 10% of the work tolerance, plus a wear allowance on GO gauges." },
        { id: "sel", type: "text", heading: "Selective assembly", body: "Holes and shafts are sorted into n matching groups, so the clearance spread shrinks roughly n-fold without tightening manufacturing tolerances." },
      ],
      mcqs: [
        ["EASY", "A GO gauge checks the", ["maximum material condition", "least material condition", "surface finish", "hardness"], "A", "Must always pass.", "Taylor"],
        ["EASY", "Taylor's principle says the GO gauge should check", ["the full form", "one dimension only", "only the length", "nothing"], "A", "Mating condition.", "Taylor"],
        ["MEDIUM", "For a hole of 25.000–25.021 mm, the GO and NO-GO plug sizes are", ["25.000 and 25.021 mm", "25.021 and 25.000 mm", "25.010 and 25.021 mm", "24.979 and 25.000 mm"], "A", "Lower limit is GO.", "Gauge sizes"],
        ["MEDIUM", "At 10% of work tolerance, that gauge's maker's tolerance is about", ["2.1 µm", "21 µm", "0.21 µm", "10 µm"], "A", "0.1 × 21 µm.", "Gauge tolerance"],
        ["HARD", "Hole and shaft tolerances of 0.03 mm each, sorted into 3 groups, cut the clearance spread from 0.06 mm to", ["0.02 mm", "0.03 mm", "0.01 mm", "0.04 mm"], "A", "Each group spans 0.01 + 0.01.", "Selective assembly"],
        ["HARD", "Hole 25.000/25.021 and shaft 24.980/24.993 give a minimum clearance of", ["0.007 mm", "0.020 mm", "0.041 mm", "0.013 mm"], "A", "25.000 − 24.993.", "Fits"],
      ],
    },
    "Inspection of screw threads and gears": {
      lesson: [
        { id: "wire", type: "formula", label: "Three-wire method (60° thread, pitch p)", expression: "best wire d = p/(2 cos 30°) ≈ 0.577p;  M = E + 3d − 0.866p" },
        { id: "gear", type: "formula", label: "Gear-tooth vernier (module m, z teeth)", expression: "chordal thickness w = m z sin(90°/z);  chordal addendum h = m[1 + (z/2)(1 − cos(90°/z))]" },
        { id: "note", type: "text", heading: "Other checks", body: "Best-size wires touch the flanks at the pitch line, so errors in flank angle matter least. Gears are also checked for profile, pitch, runout and composite error (rolling tests)." },
      ],
      mcqs: [
        ["EASY", "A best-size wire touches the thread flanks at the", ["pitch line", "crest", "root", "major diameter"], "A", "Effective diameter.", "Thread wires"],
        ["EASY", "A gear-tooth vernier measures", ["chordal thickness at the chordal addendum", "the module directly", "runout", "pitch error"], "A", "Two scales.", "Gear inspection"],
        ["MEDIUM", "The best wire size for a 2 mm-pitch metric thread is about", ["1.155 mm", "1 mm", "2 mm", "0.866 mm"], "A", "0.577 × 2.", "Thread wires"],
        ["MEDIUM", "A spur gear with m = 4 mm and 20 teeth has a chordal thickness of about", ["6.28 mm", "6.0 mm", "8 mm", "3.14 mm"], "A", "80 sin 4.5°.", "Gear inspection"],
        ["HARD", "That thread with effective diameter 18.701 mm measures over best wires about", ["20.43 mm", "18.70 mm", "22.17 mm", "19.6 mm"], "A", "18.701 + 3.464 − 1.732.", "Thread wires"],
        ["HARD", "The gear's chordal addendum is about", ["4.12 mm", "4 mm", "4.5 mm", "3.88 mm"], "A", "4[1 + 10(1 − cos 4.5°)].", "Gear inspection"],
      ],
    },
  },

  "Quality Management": {
    "Quality concepts and cost of quality": {
      lesson: [
        { id: "costs", type: "table", caption: "Cost of quality", headers: ["Category", "Examples"], rows: [["Prevention", "Training, process design, quality planning"], ["Appraisal", "Inspection, testing, calibration"], ["Internal failure", "Scrap, rework found before shipping"], ["External failure", "Warranty claims, returns, recalls"]] },
        { id: "taguchi", type: "formula", label: "Taguchi loss function", expression: "L(y) = k(y − m)²;  expected loss = k(σ² + (µ − m)²)" },
        { id: "gurus", type: "text", heading: "Ideas", body: "Juran: fitness for use. Deming: the PDCA (plan–do–check–act) cycle and reducing variation. Crosby: conformance to requirements." },
      ],
      mcqs: [
        ["EASY", "Inspection and testing costs are", ["appraisal costs", "prevention costs", "internal failure costs", "external failure costs"], "A", "Checking quality.", "Cost of quality"],
        ["EASY", "Warranty claims are", ["external failure costs", "appraisal costs", "prevention costs", "internal failure costs"], "A", "After delivery.", "Cost of quality"],
        ["MEDIUM", "A loss of ₹100 at 0.5 mm off target gives a Taguchi constant k of", ["400 ₹/mm²", "200 ₹/mm²", "50 ₹/mm²", "25 ₹/mm²"], "A", "100/0.25.", "Taguchi"],
        ["MEDIUM", "With that k, the loss at 0.2 mm off target is", ["₹16", "₹40", "₹80", "₹4"], "A", "400 × 0.04.", "Taguchi"],
        ["HARD", "σ = 0.1 mm and a mean 0.1 mm off target give an expected loss per part of", ["₹8", "₹4", "₹16", "₹0.8"], "A", "400(0.01 + 0.01).", "Taguchi"],
        ["HARD", "The PDCA cycle is associated with", ["Deming", "Taylor", "Ford", "Gantt"], "A", "Plan–do–check–act.", "Gurus"],
      ],
    },
    "Process capability": {
      lesson: [
        { id: "cp", type: "formula", label: "Capability indices", expression: "C_p = (USL − LSL)/(6σ);  C_pk = min((USL − µ)/(3σ), (µ − LSL)/(3σ))" },
        { id: "use", type: "text", heading: "Interpretation", body: "C_pk = C_p only when the process is centred. C_p ≥ 1.33 is a common requirement; six sigma corresponds to C_p = 2. The fraction outside the limits follows from the normal tails at each specification limit." },
        { id: "ex", type: "example", title: "Worked example", question: "LSL = 9.94, USL = 10.06, µ = 10.01, σ = 0.015.", steps: ["C_p = 0.12/0.09 = 1.33.", "C_pk = min(0.05, 0.07)/0.045 = 1.11."], answer: "C_p = 1.33, C_pk = 1.11" },
      ],
      mcqs: [
        ["EASY", "C_p is", ["(USL − LSL)/(6σ)", "(USL − LSL)/(3σ)", "σ/(USL − LSL)", "(USL − µ)/σ"], "A", "Spec width over natural spread.", "C_p"],
        ["EASY", "C_pk equals C_p when the process is", ["centred between the limits", "out of control", "very variable", "at a limit"], "A", "Equal distances.", "C_pk"],
        ["MEDIUM", "LSL = 9.94, USL = 10.06 and σ = 0.015 give C_p of about", ["1.33", "1.11", "2", "0.67"], "A", "0.12/0.09.", "C_p"],
        ["MEDIUM", "With µ = 10.01, C_pk is about", ["1.11", "1.33", "1.56", "0.89"], "A", "0.05/0.045.", "C_pk"],
        ["HARD", "That process produces about how many parts per million outside the limits?", ["≈ 430", "≈ 63", "≈ 2700", "≈ 3.4"], "A", "Mostly P(Z > 3.33).", "Defect rate"],
        ["HARD", "For C_p = 2 with the same limits, σ must be", ["0.010", "0.015", "0.020", "0.005"], "A", "0.12/12.", "Six sigma"],
      ],
    },
    "Control charts for variables": {
      lesson: [
        { id: "xbar", type: "formula", label: "X̄ and R charts", expression: "X̄ chart: X̿ ± A₂R̄;  R chart: UCL = D₄R̄, LCL = D₃R̄;  σ̂ = R̄/d₂", note: "n = 5: A₂ = 0.577, D₃ = 0, D₄ = 2.114, d₂ = 2.326." },
        { id: "rules", type: "text", heading: "Signals", body: "A point beyond the 3σ limits, or a run (e.g. 7–8 consecutive points on one side of the centre line), signals an assignable cause. The X̄ chart watches the mean; the R chart watches variability." },
      ],
      mcqs: [
        ["EASY", "An X̄ chart monitors", ["the process mean", "variability only", "defect counts", "fraction defective"], "A", "Location.", "X̄ chart"],
        ["EASY", "An R chart monitors", ["process variability", "the process mean", "defects per unit", "cost"], "A", "Spread.", "R chart"],
        ["MEDIUM", "X̿ = 50, R̄ = 4 and n = 5 give an X̄ chart UCL of about", ["52.31", "54", "51.15", "56.9"], "A", "50 + 0.577 × 4.", "X̄ chart"],
        ["MEDIUM", "The R chart UCL for the same data is about", ["8.46", "4", "6.31", "9.3"], "A", "2.114 × 4.", "R chart"],
        ["HARD", "The estimated process standard deviation is about", ["1.72", "4", "0.8", "2.31"], "A", "4/2.326.", "Estimating σ"],
        ["HARD", "Which pattern signals an assignable cause even inside the limits?", ["A run of 8 points on one side of the centre line", "Points scattered randomly", "One point near the centre", "Alternating small variations"], "A", "Run rule.", "Signals"],
      ],
    },
    "Control charts for attributes": {
      lesson: [
        { id: "charts", type: "table", caption: "Attribute charts", headers: ["Chart", "Plots", "Limits"], rows: [["p", "Fraction defective", "p̄ ± 3√(p̄(1 − p̄)/n)"], ["np", "Number defective", "np̄ ± 3√(np̄(1 − p̄))"], ["c", "Defects per unit", "c̄ ± 3√c̄"], ["u", "Defects per unit, variable size", "ū ± 3√(ū/n)"]] },
        { id: "note", type: "text", heading: "Notes", body: "A negative lower limit is set to zero. With varying sample sizes, p-chart limits change from sample to sample." },
      ],
      mcqs: [
        ["EASY", "Defects counted on each unit are charted with a", ["c chart", "p chart", "X̄ chart", "R chart"], "A", "Poisson counts.", "c chart"],
        ["EASY", "Fraction defective is charted with a", ["p chart", "c chart", "R chart", "X̄ chart"], "A", "Binomial proportion.", "p chart"],
        ["MEDIUM", "p̄ = 0.04 with n = 100 gives a p-chart UCL of about", ["0.099", "0.059", "0.12", "0.04"], "A", "0.04 + 3 × 0.0196.", "p chart"],
        ["MEDIUM", "c̄ = 9 gives c-chart limits of", ["18 and 0", "12 and 6", "27 and 0", "18 and 9"], "A", "9 ± 9.", "c chart"],
        ["HARD", "np̄ = 4 with p̄ = 0.04 gives an np-chart UCL of about", ["9.88", "8", "10.4", "7.92"], "A", "4 + 3√3.84.", "np chart"],
        ["HARD", "When sample sizes vary, p-chart control limits", ["change with each sample size", "stay fixed", "become zero", "are not defined"], "A", "Depend on n.", "p chart"],
      ],
    },
    "Acceptance sampling": {
      lesson: [
        { id: "plan", type: "text", heading: "Single sampling plan (n, c)", body: "Inspect n items; accept the lot if defectives ≤ c. The OC curve plots probability of acceptance P_a against lot quality p. Producer's risk α: rejecting a good lot (at AQL); consumer's risk β: accepting a bad lot (at LTPD). An ideal OC curve is a vertical step." },
        { id: "pa", type: "formula", label: "Probability of acceptance (Poisson, λ = np)", expression: "P_a = Σ_{k=0..c} e^(−λ) λᵏ/k!;  AOQ ≈ P_a × p" },
      ],
      mcqs: [
        ["EASY", "An OC curve plots", ["probability of acceptance against lot quality", "cost against time", "control limits", "sample size against cost"], "A", "Operating characteristic.", "OC curve"],
        ["EASY", "Producer's risk is the chance of", ["rejecting a good lot", "accepting a bad lot", "inspecting too many items", "zero defects"], "A", "α at the AQL.", "Risks"],
        ["MEDIUM", "n = 50, c = 1 and p = 0.02 give P_a (Poisson) of about", ["0.736", "0.368", "0.98", "0.5"], "A", "e⁻¹(1 + 1).", "P_a"],
        ["MEDIUM", "The average outgoing quality there is about", ["1.47%", "2%", "0.74%", "0.53%"], "A", "0.736 × 0.02.", "AOQ"],
        ["HARD", "The same plan at p = 0.05 has P_a of about", ["0.287", "0.082", "0.5", "0.736"], "A", "e^(−2.5)(1 + 2.5).", "P_a"],
        ["HARD", "An ideal OC curve is", ["a vertical step at the acceptable quality", "a straight sloping line", "flat at 0.5", "an exponential"], "A", "Perfect discrimination.", "OC curve"],
      ],
    },
    "TQM, JIT and ISO standards": {
      lesson: [
        { id: "tqm", type: "text", heading: "TQM and JIT", body: "TQM: customer focus, continuous improvement (kaizen), everyone's involvement, 5S, poka-yoke (mistake-proofing). JIT: pull production with kanbans, small lots and waste elimination." },
        { id: "kanban", type: "formula", label: "Number of kanbans", expression: "N = D × L × (1 + α)/C  (D demand rate, L lead time, α safety factor, C container size)" },
        { id: "iso", type: "text", heading: "Standards", body: "ISO 9001:2015 specifies quality management systems (process approach, risk-based thinking, PDCA). ISO 14001:2015 specifies environmental management systems, linking quality with sustainable manufacturing." },
      ],
      mcqs: [
        ["EASY", "ISO 9001 covers", ["quality management systems", "environmental management", "occupational safety", "information security"], "A", "QMS.", "ISO"],
        ["EASY", "ISO 14001 covers", ["environmental management systems", "quality management", "energy only", "product design"], "A", "EMS.", "ISO"],
        ["MEDIUM", "D = 200 units/h, L = 0.5 h, α = 0.2 and containers of 25 need", ["5 kanbans", "4 kanbans", "6 kanbans", "10 kanbans"], "A", "4.8 rounded up.", "Kanban"],
        ["MEDIUM", "Poka-yoke means", ["mistake-proofing", "continuous improvement", "workplace organisation", "pull production"], "A", "Prevent errors.", "TQM tools"],
        ["HARD", "Kaizen refers to", ["continuous, incremental improvement", "radical redesign", "inventory buffers", "outsourcing"], "A", "Small steps.", "TQM"],
        ["HARD", "The same kanban system with containers of 20 needs", ["6 kanbans", "5 kanbans", "4 kanbans", "8 kanbans"], "A", "120/20.", "Kanban"],
      ],
    },
  },

  "Reliability and Maintenance": {
    "Reliability, availability and maintainability": {
      lesson: [
        { id: "defs", type: "formula", label: "Constant failure and repair rates", expression: "R(t) = e^(−λt), MTBF = 1/λ;  M(t) = 1 − e^(−µt), MTTR = 1/µ;  A = MTBF/(MTBF + MTTR)" },
        { id: "terms", type: "text", heading: "Terms", body: "Reliability: probability of working without failure for a time t. Maintainability: probability of repair within a time. Availability: long-run fraction of time the item is working." },
      ],
      mcqs: [
        ["EASY", "Steady-state availability is", ["MTBF/(MTBF + MTTR)", "MTTR/MTBF", "MTBF × MTTR", "1/MTBF"], "A", "Up-time fraction.", "Availability"],
        ["EASY", "A constant failure rate gives a reliability function that is", ["exponential", "linear", "normal", "constant"], "A", "Memoryless.", "Reliability"],
        ["MEDIUM", "λ = 0.001 per hour gives R(100 h) of about", ["0.905", "0.1", "0.99", "0.368"], "A", "e^(−0.1).", "Reliability"],
        ["MEDIUM", "MTBF = 1000 h and MTTR = 10 h give an availability of about", ["0.990", "0.909", "0.999", "0.99999"], "A", "1000/1010.", "Availability"],
        ["HARD", "A repair rate of 0.1 per hour gives P(repair within 20 h) of about", ["0.865", "0.5", "0.2", "0.982"], "A", "1 − e⁻².", "Maintainability"],
        ["HARD", "With λ = 0.001 per hour, reliability falls to 0.5 at about", ["693 h", "500 h", "1000 h", "1386 h"], "A", "ln 2/λ.", "Reliability"],
      ],
    },
    "Failure distributions, MTBF and MTTR": {
      lesson: [
        { id: "bath", type: "text", heading: "Bathtub curve", body: "Infant mortality (decreasing failure rate), useful life (constant rate) and wear-out (increasing rate). The Weibull distribution R(t) = exp(−(t/η)^β) covers all three: β < 1, β = 1 and β > 1." },
        { id: "est", type: "formula", label: "From field data", expression: "MTBF = total operating time / number of failures;  MTTR = total repair time / number of repairs" },
      ],
      mcqs: [
        ["EASY", "The useful-life part of the bathtub curve has", ["a constant failure rate", "a rising failure rate", "a falling failure rate", "no failures"], "A", "Random failures.", "Bathtub curve"],
        ["EASY", "A Weibull shape parameter β > 1 indicates", ["wear-out (increasing failure rate)", "infant mortality", "constant rate", "no failures"], "A", "Ageing.", "Weibull"],
        ["MEDIUM", "2000 operating hours with 4 failures give an MTBF of", ["500 h", "8000 h", "250 h", "2000 h"], "A", "2000/4.", "MTBF"],
        ["MEDIUM", "Repairs of 2, 4, 3 and 3 h give an MTTR of", ["3 h", "12 h", "4 h", "2.5 h"], "A", "12/4.", "MTTR"],
        ["HARD", "A Weibull with η = 1000 h and β = 2 has reliability at 500 h of about", ["0.779", "0.607", "0.5", "0.939"], "A", "e^(−0.25).", "Weibull"],
        ["HARD", "MTBF = 500 h and MTTR = 3 h give an availability of about", ["0.994", "0.94", "0.999", "0.97"], "A", "500/503.", "Availability"],
      ],
    },
    "System reliability": {
      lesson: [
        { id: "rules", type: "table", caption: "Configurations", headers: ["System", "Reliability"], rows: [["Series", "Π Rᵢ"], ["Parallel (active redundancy)", "1 − Π (1 − Rᵢ)"], ["k-out-of-n (identical R)", "Σ_{i=k..n} C(n, i) Rⁱ (1 − R)ⁿ⁻ⁱ"]] },
        { id: "rate", type: "formula", label: "Series with constant rates", expression: "λ_system = Σ λᵢ;  MTBF = 1/Σ λᵢ" },
      ],
      mcqs: [
        ["EASY", "Components in series have system reliability equal to", ["the product of their reliabilities", "the sum", "the largest one", "the smallest one"], "A", "All must work.", "Series"],
        ["EASY", "Adding redundant parallel units", ["raises system reliability", "lowers it", "has no effect", "makes it zero"], "A", "Any one suffices.", "Parallel"],
        ["MEDIUM", "Components of 0.9 and 0.95 in series give", ["0.855", "0.995", "0.925", "0.95"], "A", "0.9 × 0.95.", "Series"],
        ["MEDIUM", "The same components in parallel give", ["0.995", "0.855", "0.95", "0.9"], "A", "1 − 0.1 × 0.05.", "Parallel"],
        ["HARD", "A 2-out-of-3 system with R = 0.9 per unit has reliability", ["0.972", "0.999", "0.729", "0.9"], "A", "3 × 0.81 × 0.1 + 0.729.", "k-out-of-n"],
        ["HARD", "Series components with λ = 0.001 and 0.002 per hour give a system MTBF of about", ["333 h", "1000 h", "500 h", "3000 h"], "A", "1/0.003.", "Series"],
      ],
    },
    "Maintenance and replacement": {
      lesson: [
        { id: "types", type: "table", caption: "Maintenance strategies", headers: ["Strategy", "Basis"], rows: [["Breakdown", "Repair after failure"], ["Preventive", "Scheduled servicing"], ["Predictive", "Condition monitoring (vibration, thermography, oil analysis)"], ["TPM", "Operator involvement aiming at zero breakdowns; measured by OEE"]] },
        { id: "repl", type: "text", heading: "Replacement of deteriorating items", body: "Replace when the average total cost per year (capital + cumulative running cost) is minimum; equivalently, just before next year's running cost exceeds that average. Group replacement suits many cheap items that fail randomly." },
        { id: "ex", type: "example", title: "Worked example", question: "Cost 10 000; running costs 1000, 1500, 2500, 4000, 6000 in years 1–5; no resale.", steps: ["Averages: 11 000, 6250, 5000, 4750, 5000."], answer: "Replace after 4 years" },
      ],
      mcqs: [
        ["EASY", "Predictive maintenance relies on", ["condition monitoring", "fixed calendars only", "running to failure", "guesswork"], "A", "Measured condition.", "Strategies"],
        ["EASY", "Total productive maintenance aims at", ["zero breakdowns with operator involvement", "more spares", "longer downtime", "only outsourcing"], "A", "TPM.", "Strategies"],
        ["MEDIUM", "In the worked example, the average annual cost over three years is", ["5000", "6250", "4750", "5500"], "A", "(10 000 + 5000)/3.", "Replacement"],
        ["MEDIUM", "The optimum replacement age there is", ["4 years", "3 years", "5 years", "2 years"], "A", "Minimum average 4750.", "Replacement"],
        ["HARD", "The rule confirms replacing after year 4 because year 5's running cost", ["6000 exceeds the average 4750", "is below the average", "equals the capital cost", "is zero"], "A", "Marginal > average.", "Replacement"],
        ["HARD", "Group replacement is favoured when", ["individual replacement costs much more than replacing in a group", "items never fail", "items are very expensive", "failures are rare and predictable"], "A", "Economies of grouping.", "Group replacement"],
      ],
    },
  },
};
