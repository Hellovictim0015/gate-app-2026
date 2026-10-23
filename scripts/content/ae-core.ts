// AE · Aerodynamics, Structures and Propulsion topics not shared with other branches: lessons and practice MCQs
// (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json. γ = 1.4 for air
// unless stated.
import type { TopicContent } from "./types";

export const AE_CORE: Record<string, Record<string, TopicContent>> = {
  "Fluid Mechanics": {
    "Streamlines, streaklines and pathlines": {
      lesson: [
        { id: "defs", type: "table", caption: "Flow lines", headers: ["Line", "Definition"], rows: [["Streamline", "Tangent to the velocity at an instant: dx/u = dy/v"], ["Pathline", "Trajectory of one particle over time"], ["Streakline", "Locus of all particles that passed one point (dye or smoke)"]] },
        { id: "steady", type: "callout", variant: "tip", body: "In steady flow all three coincide. In unsteady flow they differ." },
        { id: "psi", type: "formula", label: "Stream function (2D incompressible)", expression: "u = ∂ψ/∂y, v = −∂ψ/∂x;  flow rate between two streamlines = ψ₂ − ψ₁" },
      ],
      mcqs: [
        ["EASY", "In steady flow, streamlines, pathlines and streaklines", ["coincide", "are always perpendicular", "never meet", "are undefined"], "A", "The velocity field does not change.", "Steady flow"],
        ["EASY", "Dye released continuously from one point traces a", ["streakline", "streamline", "pathline", "timeline"], "A", "Particles that passed that point.", "Definitions"],
        ["MEDIUM", "For u = x, v = −y, the streamline through (2, 3) is", ["xy = 6", "x/y = 2/3", "x² + y² = 13", "y = 1.5x"], "A", "dx/x = −dy/y.", "Streamlines"],
        ["MEDIUM", "Streamlines ψ = 2 and ψ = 6 m²/s carry between them a flow of", ["4 m²/s per unit depth", "8 m²/s", "3 m²/s", "12 m²/s"], "A", "Δψ.", "Stream function"],
        ["HARD", "For u = 1, v = t, the particle that leaves the origin at t = 0 follows", ["y = x²/2", "y = x", "y = 2x", "y = x²"], "A", "x = t, y = t²/2.", "Pathlines"],
        ["HARD", "In the same flow, streamlines at t = 2 have slope", ["2", "1", "0.5", "4"], "A", "dy/dx = v/u = t.", "Streamlines"],
      ],
    },
    "Pressure measurement with manometers and Pitot probes": {
      lesson: [
        { id: "mano", type: "formula", label: "Manometer", expression: "Δp = (ρ_m − ρ)gh;  inclined tube: h = L sin θ" },
        { id: "pitot", type: "formula", label: "Pitot-static tube", expression: "incompressible: V = √(2(p₀ − p)/ρ);  subsonic compressible: p₀/p = (1 + (γ − 1)M²/2)^(γ/(γ − 1))" },
        { id: "note", type: "text", heading: "Probes", body: "A Pitot tube senses stagnation pressure and a static port senses static pressure. In supersonic flow a bow shock stands ahead of the probe, so the Rayleigh Pitot formula links the reading to M." },
      ],
      mcqs: [
        ["EASY", "A Pitot tube facing the flow measures", ["stagnation pressure", "static pressure", "dynamic pressure only", "vapour pressure"], "A", "The flow is brought to rest.", "Probes"],
        ["EASY", "Tilting a manometer tube at 30° to the horizontal magnifies the reading by", ["2", "1.5", "√3", "0.5"], "A", "L = h/sin 30°.", "Manometers"],
        ["MEDIUM", "A 50 mm water manometer on a Pitot-static tube in sea-level air indicates about", ["28.3 m/s", "20 m/s", "40 m/s", "9.9 m/s"], "A", "Δp = 490.5 Pa.", "Pitot-static"],
        ["MEDIUM", "A 100 mm mercury–water manometer on a Pitot-static tube in water indicates about", ["4.97 m/s", "1.4 m/s", "16.3 m/s", "3.5 m/s"], "A", "Δp = 12 600 × 9.81 × 0.1.", "Pitot-static"],
        ["HARD", "At M = 0.5, the isentropic ratio p₀/p is about", ["1.186", "1.125", "1.5", "1.043"], "A", "1.05^3.5.", "Compressible"],
        ["HARD", "At M = 0.5, the true p₀ − p exceeds the dynamic pressure ½ρV² by about", ["6.4%", "25%", "0%", "50%"], "A", "p₀ − p = q(1 + M²/4 + …).", "Compressible"],
      ],
    },
  },

  "Potential Flow": {
    "Elementary flows: source, sink, doublet and vortex": {
      lesson: [
        { id: "flows", type: "table", caption: "Elementary flows (plane)", headers: ["Flow", "Stream function", "Velocity"], rows: [["Uniform", "ψ = Uy", "u = U"], ["Source (Λ)", "ψ = Λθ/2π", "v_r = Λ/(2πr)"], ["Vortex (Γ)", "ψ = (Γ/2π) ln r", "v_θ = −Γ/(2πr)"], ["Doublet (κ)", "ψ = −κ sin θ/(2πr)", "Source–sink pair in the limit"]] },
        { id: "sup", type: "text", heading: "Superposition", body: "Each satisfies Laplace's equation, which is linear, so sums are also valid flows. Uniform flow plus a source gives the Rankine half-body: stagnation at Λ/(2πU) upstream of the source, width Λ/U far downstream." },
      ],
      mcqs: [
        ["EASY", "Radial velocity from a 2D source varies as", ["1/r", "r", "1/r²", "constant"], "A", "Λ/(2πr).", "Source"],
        ["EASY", "Elementary potential flows can be superposed because", ["Laplace's equation is linear", "they are viscous", "they are compressible", "they are rotational"], "A", "Linearity.", "Superposition"],
        ["MEDIUM", "A source of strength 2π m²/s gives a radial velocity at r = 0.5 m of", ["2 m/s", "1 m/s", "4 m/s", "0.5 m/s"], "A", "2π/(2π × 0.5).", "Source"],
        ["MEDIUM", "A vortex with Γ = 10 m²/s induces at r = 1 m a speed of about", ["1.59 m/s", "10 m/s", "3.18 m/s", "0.8 m/s"], "A", "10/2π.", "Vortex"],
        ["HARD", "Uniform flow U = 10 m/s plus a source Λ = 20 m²/s has its stagnation point upstream at", ["0.318 m", "2 m", "0.159 m", "0.637 m"], "A", "Λ/(2πU).", "Rankine half-body"],
        ["HARD", "The width of that half-body far downstream is", ["2 m", "1 m", "0.318 m", "6.28 m"], "A", "Λ/U.", "Rankine half-body"],
      ],
    },
    "Superposition and flow past a cylinder": {
      lesson: [
        { id: "cyl", type: "formula", label: "Non-lifting cylinder (uniform + doublet)", expression: "R = √(κ/(2πU));  surface: v_θ = −2U sin θ,  C_p = 1 − 4 sin²θ" },
        { id: "lift", type: "formula", label: "Lifting cylinder (+ vortex Γ)", expression: "stagnation at sin θ = −Γ/(4πRU) (below the axis);  L′ = ρUΓ" },
        { id: "dal", type: "callout", variant: "note", body: "d'Alembert's paradox: inviscid potential flow predicts zero drag on any closed body; real drag comes from viscosity and separation." },
      ],
      mcqs: [
        ["EASY", "Inviscid potential flow past a cylinder predicts a drag of", ["zero", "½ρU²D", "ρUΓ", "infinite"], "A", "d'Alembert's paradox.", "Drag"],
        ["EASY", "On a non-lifting cylinder, C_p at the top (θ = 90°) is", ["−3", "1", "0", "−1"], "A", "1 − 4.", "Pressure"],
        ["MEDIUM", "U = 20 m/s past a cylinder gives a maximum surface speed of", ["40 m/s", "20 m/s", "60 m/s", "28 m/s"], "A", "2U.", "Surface velocity"],
        ["MEDIUM", "C_p on the non-lifting cylinder at θ = 30° is", ["0", "−3", "1", "−1"], "A", "1 − 4 × 0.25.", "Pressure"],
        ["HARD", "With R = 0.5 m, U = 20 m/s and Γ = 20π m²/s, the stagnation points lie", ["30° below the horizontal axis", "on the axis", "at the bottom", "45° above the axis"], "A", "sin θ = 0.5.", "Lifting cylinder"],
        ["HARD", "Its lift per metre at sea level is about", ["1539 N/m", "770 N/m", "3079 N/m", "125 N/m"], "A", "1.225 × 20 × 62.83.", "Kutta–Joukowski"],
      ],
    },
  },

  "Airfoils and Wings": {
    "Airfoil nomenclature and aerodynamic coefficients": {
      lesson: [
        { id: "naca", type: "text", heading: "NACA 4-digit series", body: "NACA mpxx: maximum camber m% of chord at p tenths of chord, thickness xx%. NACA 2412 has 2% camber at 40% chord and is 12% thick; 00xx airfoils are symmetric." },
        { id: "coef", type: "formula", label: "Section coefficients (per unit span)", expression: "c_l = L′/(qc);  c_m = M′/(qc²);  x_cp/c = ¼ − c_m,ac/c_l" },
        { id: "ac", type: "text", heading: "Aerodynamic centre", body: "The aerodynamic centre is the point about which c_m does not change with α (about c/4 at low speed). The centre of pressure is where the resultant acts; it moves with α on a cambered airfoil." },
      ],
      mcqs: [
        ["EASY", "NACA 2412 has a maximum thickness of", ["12% of chord", "2% of chord", "4% of chord", "24% of chord"], "A", "Last two digits.", "NACA"],
        ["EASY", "The aerodynamic centre is the point about which", ["c_m does not vary with α", "lift is zero", "pressure is maximum", "drag acts"], "A", "Definition.", "Aerodynamic centre"],
        ["MEDIUM", "q = 5000 Pa, c = 2 m and c_l = 0.8 give a lift per span of", ["8000 N/m", "4000 N/m", "16 000 N/m", "800 N/m"], "A", "5000 × 2 × 0.8.", "Coefficients"],
        ["MEDIUM", "c_m,ac = −0.05 and c_l = 0.5 put the centre of pressure at", ["0.35c", "0.25c", "0.15c", "0.30c"], "A", "0.25 + 0.1.", "Centre of pressure"],
        ["HARD", "For c_l = 0.8 and c_m,ac = −0.05, the leading-edge moment coefficient is", ["−0.25", "−0.20", "−0.15", "0.15"], "A", "−c_l/4 + c_m,ac.", "Moments"],
        ["HARD", "As c_l increases, the centre of pressure of a positively cambered airfoil", ["moves forward towards c/4", "moves aft", "stays fixed", "moves to the trailing edge"], "A", "c_m,ac/c_l shrinks.", "Centre of pressure"],
      ],
    },
    "Kutta–Joukowski theorem and the Kutta condition": {
      lesson: [
        { id: "kj", type: "formula", label: "Kutta–Joukowski theorem", expression: "L′ = ρ∞V∞Γ;  c_l = 2Γ/(V∞c)" },
        { id: "kutta", type: "text", heading: "Kutta condition", body: "Flow leaves a sharp trailing edge smoothly with finite velocity. This fixes the circulation that inviscid theory otherwise leaves undetermined." },
        { id: "start", type: "text", heading: "Starting vortex", body: "Kelvin's theorem keeps the total circulation zero, so when the airfoil starts moving a starting vortex of −Γ is shed into the wake." },
      ],
      mcqs: [
        ["EASY", "The Kutta–Joukowski theorem gives lift per span as", ["ρV∞Γ", "½ρV²c", "ΓV∞/ρ", "ρΓ²"], "A", "Circulation theory.", "Theorem"],
        ["EASY", "The Kutta condition applies at", ["a sharp trailing edge", "the leading edge", "the stagnation point", "the wing tip"], "A", "Smooth departure.", "Kutta condition"],
        ["MEDIUM", "V = 50 m/s and Γ = 20 m²/s at sea level give a lift of", ["1225 N/m", "1000 N/m", "2450 N/m", "612 N/m"], "A", "1.225 × 50 × 20.", "Theorem"],
        ["MEDIUM", "That case on a 1 m chord corresponds to c_l =", ["0.8", "0.4", "1.6", "0.2"], "A", "2 × 20/50.", "Lift coefficient"],
        ["HARD", "3000 N/m of lift at 60 m/s at sea level needs a circulation of about", ["40.8 m²/s", "20.4 m²/s", "81.6 m²/s", "50 m²/s"], "A", "3000/(1.225 × 60).", "Theorem"],
        ["HARD", "The starting vortex has circulation", ["equal and opposite to the bound vortex", "equal to the bound vortex", "zero", "twice the bound vortex"], "A", "Kelvin's theorem.", "Starting vortex"],
      ],
    },
    "Thin airfoil theory": {
      lesson: [
        { id: "res", type: "formula", label: "Results", expression: "c_l = 2π(α − α_L0);  symmetric: c_m,c/4 = 0, a.c. and c.p. at c/4" },
        { id: "camb", type: "formula", label: "Parabolic camber line, maximum camber h", expression: "α_L0 = −2h/c;  c_m,c/4 = −πh/c" },
        { id: "how", type: "text", heading: "Method", body: "The airfoil is replaced by a vortex sheet on the camber line; flow tangency and the Kutta condition give a Fourier series for the vortex strength, and its first coefficients give c_l and c_m." },
      ],
      mcqs: [
        ["EASY", "Thin airfoil theory gives a lift slope of", ["2π per radian", "π per radian", "0.1 per radian", "4π per radian"], "A", "Classic result.", "Lift slope"],
        ["EASY", "For a symmetric airfoil, the aerodynamic centre is at", ["the quarter chord", "mid-chord", "the leading edge", "the trailing edge"], "A", "c_m,c/4 = 0.", "Symmetric airfoil"],
        ["MEDIUM", "A symmetric airfoil at 5° has c_l of about", ["0.548", "0.314", "0.873", "0.1"], "A", "2π × 0.0873.", "Lift"],
        ["MEDIUM", "A 2% parabolic camber gives a zero-lift angle of about", ["−2.29°", "−1.15°", "−4.58°", "2.29°"], "A", "−0.04 rad.", "Camber"],
        ["HARD", "Its moment coefficient about the quarter chord is about", ["−0.063", "−0.126", "−0.02", "0"], "A", "−π × 0.02.", "Camber"],
        ["HARD", "At α = 4° that airfoil has c_l of about", ["0.69", "0.44", "0.94", "0.25"], "A", "2π(0.0698 + 0.04).", "Camber"],
      ],
    },
    "Finite wings: lifting-line theory and induced drag": {
      lesson: [
        { id: "ll", type: "text", heading: "Lifting line", body: "Prandtl models the wing as a bound vortex whose strength varies along the span, shedding trailing vortices that induce downwash. The downwash tilts the local lift backwards, producing induced drag." },
        { id: "f", type: "formula", label: "Results (span efficiency e; e = 1 for elliptic loading)", expression: "α_i = C_L/(πAR);  C_Di = C_L²/(πeAR);  a = a₀/(1 + a₀/(πeAR))" },
        { id: "ell", type: "callout", variant: "tip", body: "Elliptic loading gives uniform downwash and the least induced drag for given lift and span." },
      ],
      mcqs: [
        ["EASY", "The minimum induced drag for given lift and span comes from", ["elliptic lift distribution", "rectangular planform", "zero twist", "high sweep"], "A", "Uniform downwash.", "Elliptic"],
        ["EASY", "Induced drag arises from", ["downwash from trailing vortices", "skin friction", "shock waves", "base pressure"], "A", "Lift tilted back.", "Induced drag"],
        ["MEDIUM", "AR = 8, C_L = 0.6 and elliptic loading give C_Di of about", ["0.0143", "0.0286", "0.0072", "0.075"], "A", "0.36/(8π).", "Induced drag"],
        ["MEDIUM", "The induced angle is about", ["1.37°", "2.7°", "0.68°", "4.3°"], "A", "0.6/(8π) rad.", "Downwash"],
        ["HARD", "With e = 0.85 instead, C_Di is about", ["0.0168", "0.0122", "0.0143", "0.0200"], "A", "0.0143/0.85.", "Induced drag"],
        ["HARD", "An elliptic wing of AR 8 with a₀ = 2π per rad has a lift slope of about", ["5.03 per rad", "6.28 per rad", "4.19 per rad", "3.14 per rad"], "A", "2π/1.25.", "Lift slope"],
      ],
    },
    "Critical and drag-divergence Mach numbers": {
      lesson: [
        { id: "pg", type: "formula", label: "Prandtl–Glauert rule", expression: "C_p = C_p0/√(1 − M∞²)" },
        { id: "cps", type: "formula", label: "Sonic pressure coefficient", expression: "C_p* = (2/(γM∞²))[((2 + (γ − 1)M∞²)/(γ + 1))^(γ/(γ − 1)) − 1]" },
        { id: "defs", type: "text", heading: "Definitions", body: "The critical Mach number is the free-stream M at which sonic flow first appears on the surface: where the scaled C_p,min meets C_p*. Drag divergence follows slightly above it as shocks and separation set in. Thin and supercritical airfoils raise these values; sweep reduces the normal Mach number to M cos Λ." },
      ],
      mcqs: [
        ["EASY", "The critical Mach number is the free-stream Mach at which", ["sonic flow first appears on the surface", "drag is minimum", "the wing stalls", "M∞ = 1"], "A", "Local M = 1.", "Definitions"],
        ["EASY", "Wing sweepback", ["raises the critical Mach number", "lowers it", "has no effect", "removes lift"], "A", "Normal component.", "Sweep"],
        ["MEDIUM", "The Prandtl–Glauert factor at M = 0.6 is", ["1.25", "1.6", "0.8", "1.67"], "A", "1/√0.64.", "Prandtl–Glauert"],
        ["MEDIUM", "At M = 0.85 with 30° sweep, the normal Mach number is about", ["0.736", "0.425", "0.85", "0.6"], "A", "0.85 cos 30°.", "Sweep"],
        ["HARD", "C_p* at M∞ = 0.8 is about", ["−0.43", "−1.0", "−0.13", "0"], "A", "Sonic condition.", "Sonic C_p"],
        ["HARD", "An airfoil with low-speed C_p,min = −0.43 has a critical Mach number of about", ["0.74", "0.60", "0.85", "0.43"], "A", "Prandtl–Glauert curve meets C_p*.", "Critical Mach"],
      ],
    },
  },

  "Compressible Flow": {
    "Normal shocks": {
      lesson: [
        { id: "rel", type: "formula", label: "Normal shock relations", expression: "M₂² = (1 + ((γ − 1)/2)M₁²)/(γM₁² − (γ − 1)/2);  p₂/p₁ = 1 + 2γ(M₁² − 1)/(γ + 1);  ρ₂/ρ₁ = (γ + 1)M₁²/(2 + (γ − 1)M₁²)" },
        { id: "facts", type: "text", heading: "Facts", body: "Flow goes from supersonic to subsonic. Static pressure, temperature and density rise; stagnation temperature is constant; stagnation pressure falls because entropy rises. As M₁ → ∞, ρ₂/ρ₁ → (γ + 1)/(γ − 1) = 6." },
        { id: "ex", type: "table", caption: "M₁ = 2 (γ = 1.4)", headers: ["M₂", "p₂/p₁", "ρ₂/ρ₁", "T₂/T₁", "p₀₂/p₀₁"], rows: [["0.577", "4.5", "2.667", "1.688", "0.721"]] },
      ],
      mcqs: [
        ["EASY", "Behind a normal shock the flow is", ["subsonic", "supersonic", "sonic", "at rest"], "A", "M₂ < 1.", "Facts"],
        ["EASY", "Across a normal shock, stagnation temperature", ["stays constant", "rises", "falls", "goes to zero"], "A", "Adiabatic.", "Facts"],
        ["MEDIUM", "For M₁ = 2, M₂ is about", ["0.577", "0.5", "0.707", "0.4"], "A", "√(1.4/4.2).", "Relations"],
        ["MEDIUM", "For M₁ = 2, p₂/p₁ is", ["4.5", "2.67", "1.69", "6"], "A", "1 + (2.8/2.4) × 3.", "Relations"],
        ["HARD", "For M₁ = 2, the stagnation pressure ratio p₀₂/p₀₁ is about", ["0.721", "0.5", "0.95", "1"], "A", "Entropy rise.", "Relations"],
        ["HARD", "For γ = 1.4, the limiting density ratio across a very strong shock is", ["6", "4.5", "∞", "2.8"], "A", "(γ + 1)/(γ − 1).", "Limits"],
      ],
    },
    "Oblique shocks and Prandtl–Meyer expansion": {
      lesson: [
        { id: "tbm", type: "formula", label: "θ–β–M relation", expression: "tan θ = 2 cot β (M₁² sin²β − 1)/(M₁²(γ + cos 2β) + 2);  M_n1 = M₁ sin β" },
        { id: "pm", type: "formula", label: "Prandtl–Meyer function", expression: "ν(M) = √((γ + 1)/(γ − 1)) tan⁻¹√((γ − 1)(M² − 1)/(γ + 1)) − tan⁻¹√(M² − 1);  ν₂ = ν₁ + θ" },
        { id: "txt", type: "text", heading: "Compression and expansion", body: "Turning supersonic flow into itself makes an oblique shock (normal-shock relations apply to M_n1). Turning it away makes an isentropic expansion fan bounded by Mach waves at μ = sin⁻¹(1/M). For each M there is a maximum deflection beyond which the shock detaches." },
      ],
      mcqs: [
        ["EASY", "A Prandtl–Meyer expansion is", ["isentropic", "a shock", "adiabatic but irreversible", "viscous"], "A", "Continuous Mach waves.", "Expansion"],
        ["EASY", "The Mach angle at M = 2 is", ["30°", "60°", "45°", "26.4°"], "A", "sin⁻¹ 0.5.", "Mach waves"],
        ["MEDIUM", "ν(2) is about", ["26.4°", "30°", "16.5°", "36.4°"], "A", "PM function.", "Prandtl–Meyer"],
        ["MEDIUM", "A 10° wedge at M = 2 gives a weak oblique shock angle of about", ["39.3°", "30°", "45.6°", "83.7°"], "A", "θ–β–M.", "Oblique shock"],
        ["HARD", "Expanding M = 2 flow round a 10° corner gives about", ["M = 2.38", "M = 1.64", "M = 2.1", "M = 3"], "A", "ν = 36.4°.", "Prandtl–Meyer"],
        ["HARD", "Behind that 10° oblique shock the Mach number is about", ["1.64", "0.79", "2.0", "1.27"], "A", "M_n2/sin(β − θ).", "Oblique shock"],
      ],
    },
    "Fanno flow": {
      lesson: [
        { id: "def", type: "text", heading: "Fanno flow", body: "Adiabatic flow with friction in a constant-area duct. Stagnation temperature stays constant while entropy rises, driving the flow towards M = 1: subsonic flow accelerates, supersonic flow decelerates. A duct longer than L* chokes the flow." },
        { id: "f", type: "formula", label: "Choking length (Darcy friction factor f)", expression: "fL*/D = (1 − M²)/(γM²) + ((γ + 1)/(2γ)) ln[(γ + 1)M²/(2 + (γ − 1)M²)]" },
        { id: "r", type: "formula", label: "Property ratios", expression: "T/T* = (γ + 1)/(2 + (γ − 1)M²);  p/p* = (1/M)√(T/T*)" },
      ],
      mcqs: [
        ["EASY", "Friction in a constant-area adiabatic duct drives the Mach number", ["towards 1", "away from 1", "to zero", "to infinity"], "A", "Entropy maximum at M = 1.", "Fanno"],
        ["EASY", "In Fanno flow, stagnation temperature", ["stays constant", "rises", "falls", "oscillates"], "A", "Adiabatic.", "Fanno"],
        ["MEDIUM", "fL*/D at M = 0.5 is about", ["1.069", "0.305", "0.5", "2.14"], "A", "Fanno function.", "Choking length"],
        ["MEDIUM", "With D = 50 mm and f = 0.02, the choking length at M = 0.5 is about", ["2.67 m", "0.76 m", "5.3 m", "1.07 m"], "A", "1.069 × 0.05/0.02.", "Choking length"],
        ["HARD", "T/T* at M = 0.5 is about", ["1.143", "0.79", "1.2", "2.14"], "A", "2.4/2.1.", "Ratios"],
        ["HARD", "fL*/D at M = 2 is about", ["0.305", "1.069", "0.82", "0.12"], "A", "Fanno function.", "Choking length"],
      ],
    },
    "Rayleigh flow": {
      lesson: [
        { id: "def", type: "text", heading: "Rayleigh flow", body: "Frictionless flow with heat transfer in a constant-area duct. Heating raises stagnation temperature and drives M towards 1; cooling drives it away. Too much heat chokes the flow. In subsonic heating, static temperature peaks at M = 1/√γ." },
        { id: "f", type: "formula", label: "Ratios", expression: "p/p* = (1 + γ)/(1 + γM²);  T/T* = M²(1 + γ)²/(1 + γM²)²;  T₀/T₀* = (γ + 1)M²(2 + (γ − 1)M²)/(1 + γM²)²" },
        { id: "q", type: "formula", label: "Heat added", expression: "q = c_p(T₀₂ − T₀₁)" },
      ],
      mcqs: [
        ["EASY", "Heating a subsonic Rayleigh flow", ["accelerates it towards M = 1", "decelerates it", "makes it supersonic directly", "leaves M unchanged"], "A", "Approaches choking.", "Rayleigh"],
        ["EASY", "Rayleigh flow assumes", ["no friction and constant area", "no heat transfer", "variable area", "isentropic flow"], "A", "Definition.", "Rayleigh"],
        ["MEDIUM", "T₀/T₀* at M = 0.5 is about", ["0.691", "0.79", "1.78", "0.5"], "A", "1.26/1.8225.", "Ratios"],
        ["MEDIUM", "p/p* at M = 0.5 is about", ["1.78", "1.14", "0.69", "2.4"], "A", "2.4/1.35.", "Ratios"],
        ["HARD", "Air at M = 0.5 with T₀ = 300 K chokes after adding about", ["135 kJ/kg", "93 kJ/kg", "300 kJ/kg", "62 kJ/kg"], "A", "1005 × (434 − 300).", "Heat addition"],
        ["HARD", "Static temperature in subsonic Rayleigh heating peaks at M of about", ["0.845", "1", "0.5", "0.707"], "A", "1/√1.4.", "Maximum temperature"],
      ],
    },
  },

  "Mechanics of Materials": {
    "Three-dimensional Hooke's law, plane stress and plane strain": {
      lesson: [
        { id: "hooke", type: "formula", label: "Isotropic Hooke's law", expression: "ε_x = [σ_x − ν(σ_y + σ_z)]/E (and cyclic);  γ = τ/G,  G = E/(2(1 + ν)),  K = E/(3(1 − 2ν))" },
        { id: "plane", type: "table", caption: "Plane problems", headers: ["Case", "Assumption", "Consequence"], rows: [["Plane stress (thin plates)", "σ_z = 0", "ε_z = −ν(σ_x + σ_y)/E"], ["Plane strain (long bodies)", "ε_z = 0", "σ_z = ν(σ_x + σ_y)"]] },
        { id: "vol", type: "formula", label: "Volumetric strain", expression: "ε_v = (1 − 2ν)(σ_x + σ_y + σ_z)/E" },
      ],
      mcqs: [
        ["EASY", "Plane stress assumes", ["σ_z = 0", "ε_z = 0", "τ_xy = 0", "σ_x = σ_y"], "A", "Thin plates.", "Plane stress"],
        ["EASY", "Plane strain assumes", ["ε_z = 0", "σ_z = 0", "γ_xy = 0", "ε_x = ε_y"], "A", "Long bodies.", "Plane strain"],
        ["MEDIUM", "Aluminium (E = 70 GPa, ν = 0.3) with σ_x = 100 MPa and σ_y = 50 MPa in plane stress has ε_x of about", ["1.21 × 10⁻³", "1.43 × 10⁻³", "1.0 × 10⁻³", "0.5 × 10⁻³"], "A", "(100 − 15)/70 000.", "Hooke's law"],
        ["MEDIUM", "The same stresses in plane strain need σ_z of", ["45 MPa", "0", "150 MPa", "30 MPa"], "A", "0.3 × 150.", "Plane strain"],
        ["HARD", "In the plane-stress case, ε_z is about", ["−6.4 × 10⁻⁴", "0", "−2.1 × 10⁻⁴", "6.4 × 10⁻⁴"], "A", "−0.3 × 150/70 000.", "Plane stress"],
        ["HARD", "The shear modulus of that aluminium is about", ["26.9 GPa", "35 GPa", "58.3 GPa", "21 GPa"], "A", "70/2.6.", "Elastic constants"],
      ],
    },
    "Two-dimensional elasticity: equilibrium and compatibility": {
      lesson: [
        { id: "eq", type: "formula", label: "Equilibrium (body forces B)", expression: "∂σ_x/∂x + ∂τ_xy/∂y + B_x = 0;  ∂τ_xy/∂x + ∂σ_y/∂y + B_y = 0" },
        { id: "comp", type: "formula", label: "Compatibility", expression: "∂²ε_x/∂y² + ∂²ε_y/∂x² = ∂²γ_xy/∂x∂y" },
        { id: "airy", type: "formula", label: "Airy stress function (no body forces)", expression: "σ_x = ∂²φ/∂y²,  σ_y = ∂²φ/∂x²,  τ_xy = −∂²φ/∂x∂y;  ∇⁴φ = 0" },
        { id: "note", type: "text", heading: "Why both", body: "Equilibrium alone cannot fix the stresses (the problem is statically indeterminate). Compatibility ensures the strains come from a continuous displacement field. An Airy function satisfies equilibrium automatically and compatibility when it is biharmonic." },
      ],
      mcqs: [
        ["EASY", "An Airy stress function automatically satisfies", ["equilibrium (no body forces)", "compatibility", "the boundary conditions", "plasticity"], "A", "By construction.", "Airy"],
        ["EASY", "Compatibility equations ensure that", ["strains come from continuous displacements", "forces balance", "material yields", "stresses are zero"], "A", "No gaps or overlaps.", "Compatibility"],
        ["MEDIUM", "φ = Ay³ gives", ["σ_x = 6Ay, σ_y = 0, τ_xy = 0 (pure bending)", "σ_x = 3Ay²", "τ_xy = 6Ay", "uniform tension"], "A", "∂²φ/∂y² = 6Ay.", "Airy"],
        ["MEDIUM", "φ = Cxy gives", ["pure shear τ_xy = −C", "pure tension", "bending", "zero stress"], "A", "−∂²φ/∂x∂y.", "Airy"],
        ["HARD", "φ = x²y² is not a valid stress function because", ["∇⁴φ = 8 ≠ 0", "it is not symmetric", "it gives zero stress", "it violates equilibrium"], "A", "Not biharmonic.", "Compatibility"],
        ["HARD", "ε_x = 3y², ε_y = 2x², γ_xy = kxy are compatible when k =", ["10", "5", "6", "4"], "A", "6 + 4 = k.", "Compatibility"],
      ],
    },
  },

  "Flight Vehicle Structures": {
    "Bending of unsymmetric sections": {
      lesson: [
        { id: "f", type: "formula", label: "Direct stress (centroidal axes)", expression: "σ = [(M_y I_xx − M_x I_xy)x + (M_x I_yy − M_y I_xy)y]/(I_xx I_yy − I_xy²)" },
        { id: "na", type: "text", heading: "Neutral axis", body: "With I_xy ≠ 0 the neutral axis is not perpendicular to the plane of loading. For M_y = 0 it satisfies y/x = I_xy/I_yy. Any axis of symmetry gives I_xy = 0." },
        { id: "pr", type: "formula", label: "Principal axes", expression: "tan 2θ = 2I_xy/(I_xx − I_yy) (magnitude);  I_max,min = (I_xx + I_yy)/2 ± √(((I_xx − I_yy)/2)² + I_xy²)" },
      ],
      mcqs: [
        ["EASY", "For an unsymmetric section, the neutral axis is in general", ["not perpendicular to the plane of loading", "always horizontal", "along the load line", "at the shear centre"], "A", "I_xy ≠ 0.", "Neutral axis"],
        ["EASY", "The product of inertia I_xy is zero when", ["either axis is an axis of symmetry", "the section is thin", "the section is closed", "the load is vertical"], "A", "Symmetry.", "Product of inertia"],
        ["MEDIUM", "I_xx = 4 × 10⁶, I_yy = 1 × 10⁶, I_xy = 1.5 × 10⁶ mm⁴ and M_x = 10 kN·m give at (10, 50) mm a stress of", ["200 MPa", "125 MPa", "75 MPa", "250 MPa"], "A", "10⁷ × 3.5 × 10⁷/1.75 × 10¹².", "Stress"],
        ["MEDIUM", "Its neutral axis is inclined to the x axis at about", ["56.3°", "33.7°", "22.5°", "45°"], "A", "tan⁻¹(1.5).", "Neutral axis"],
        ["HARD", "Its principal axes are inclined at", ["22.5°", "45°", "56.3°", "11.3°"], "A", "tan 2θ = 1.", "Principal axes"],
        ["HARD", "Its maximum principal second moment is about", ["4.62 × 10⁶ mm⁴", "4 × 10⁶ mm⁴", "5 × 10⁶ mm⁴", "0.38 × 10⁶ mm⁴"], "A", "2.5 + 2.12.", "Principal axes"],
      ],
    },
    "Shear flow in open thin-walled sections": {
      lesson: [
        { id: "q", type: "formula", label: "Shear flow (section symmetric about x)", expression: "q(s) = −(S_y/I_xx)∫₀ˢ t y ds,  q = 0 at free edges;  τ = q/t" },
        { id: "sc", type: "text", heading: "Shear centre", body: "The point through which a shear load must act to cause bending without twist. For a channel with flanges b, web h and uniform t, it lies e = 3b²/(h + 6b) behind the web." },
        { id: "tor", type: "formula", label: "Torsion of open sections", expression: "J = Σ bt³/3 (very small)" },
      ],
      mcqs: [
        ["EASY", "A shear load through the shear centre produces", ["bending without twist", "twist only", "no stress", "axial load"], "A", "Definition.", "Shear centre"],
        ["EASY", "At a free edge of an open section the shear flow is", ["zero", "maximum", "equal to S_y", "S_y/h"], "A", "Boundary condition.", "Shear flow"],
        ["MEDIUM", "A channel with b = 50 mm and h = 100 mm has its shear centre behind the web at", ["18.75 mm", "25 mm", "12.5 mm", "37.5 mm"], "A", "7500/400.", "Shear centre"],
        ["MEDIUM", "With t = 2 mm and S_y = 10 kN, the shear flow at the flange–web corner is", ["75 N/mm", "112.5 N/mm", "37.5 N/mm", "150 N/mm"], "A", "S_y t b (h/2)/I with I = 6.67 × 10⁵ mm⁴.", "Shear flow"],
        ["HARD", "The maximum shear flow, in the web at the neutral axis, is", ["112.5 N/mm", "75 N/mm", "150 N/mm", "100 N/mm"], "A", "75 + 37.5.", "Shear flow"],
        ["HARD", "The torsion constant of that channel is about", ["533 mm⁴", "1600 mm⁴", "267 mm⁴", "5.3 × 10⁶ mm⁴"], "A", "200 × 8/3.", "Torsion"],
      ],
    },
    "Torsion and shear flow in closed sections": {
      lesson: [
        { id: "bredt", type: "formula", label: "Bredt–Batho", expression: "T = 2Aq;  τ = q/t = T/(2At)" },
        { id: "twist", type: "formula", label: "Twist", expression: "dθ/dz = (T/(4A²G))∮ds/t;  J = 4A²/∮ds/t" },
        { id: "cmp", type: "callout", variant: "note", body: "A closed cell is far stiffer in torsion than the same wall slit open, which is why wings use closed torque boxes." },
      ],
      mcqs: [
        ["EASY", "The Bredt–Batho formula is", ["T = 2Aq", "T = qA", "T = GJθ/A", "T = q/2A"], "A", "Enclosed area A.", "Bredt–Batho"],
        ["EASY", "Compared with the same section slit open, a closed section in torsion is", ["much stiffer", "much weaker", "equally stiff", "unable to carry torque"], "A", "Enclosed area.", "Comparison"],
        ["MEDIUM", "A 200 × 100 mm box under 4 kN·m carries a shear flow of", ["100 N/mm", "200 N/mm", "50 N/mm", "20 N/mm"], "A", "4 × 10⁶/(2 × 20 000).", "Shear flow"],
        ["MEDIUM", "With t = 2 mm, the shear stress is", ["50 MPa", "100 MPa", "25 MPa", "200 MPa"], "A", "q/t.", "Stress"],
        ["HARD", "Its torsion constant is about", ["5.33 × 10⁶ mm⁴", "1600 mm⁴", "1.6 × 10⁸ mm⁴", "2.67 × 10⁶ mm⁴"], "A", "4A²/(600/2).", "Stiffness"],
        ["HARD", "With G = 27 GPa, the twist is about", ["1.59° per metre", "0.16° per metre", "15.9° per metre", "0.028° per metre"], "A", "T/(GJ) = 2.78 × 10⁻⁵ rad/mm.", "Twist"],
      ],
    },
    "Loads on aircraft and the flight envelope": {
      lesson: [
        { id: "lf", type: "text", heading: "Load factors", body: "Limit loads are the largest expected in service; the structure must carry them without permanent set. Ultimate load = 1.5 × limit load, carried without failure for a short time. Inertia loads on items scale with n (an engine of mass m feels nmg)." },
        { id: "gust", type: "formula", label: "Sharp-edged gust (EAS)", expression: "Δn = K_g ρ₀ U_e V_e a/(2W/S)" },
        { id: "env", type: "text", heading: "Flight envelope", body: "The manoeuvre V–n diagram and the gust envelope together set the design loads. Lightly wing-loaded aircraft feel gusts more." },
      ],
      mcqs: [
        ["EASY", "Ultimate load is usually", ["1.5 times the limit load", "equal to the limit load", "twice the limit load", "the weight"], "A", "Factor of safety.", "Load factors"],
        ["EASY", "Gust load factor increments are larger for aircraft with", ["lower wing loading", "higher wing loading", "more sweep", "heavier engines"], "A", "Δn ∝ 1/(W/S).", "Gusts"],
        ["MEDIUM", "V_e = 100 m/s, U_e = 15 m/s, a = 5 per rad and W/S = 3000 N/m² give Δn of about", ["1.53", "0.77", "3.06", "2.53"], "A", "1.225 × 15 × 100 × 5/6000.", "Gusts"],
        ["MEDIUM", "A limit load factor of 2.5 gives an ultimate load factor of", ["3.75", "2.5", "5", "4"], "A", "× 1.5.", "Load factors"],
        ["HARD", "A 500 kg engine at n = 3 imposes an inertia load of about", ["14.7 kN", "4.9 kN", "1.5 kN", "29.4 kN"], "A", "3 × 500 × 9.81.", "Inertia loads"],
        ["HARD", "With a gust alleviation factor of 0.8, Δn in that case becomes about", ["1.23", "1.53", "1.91", "0.8"], "A", "0.8 × 1.531.", "Gusts"],
      ],
    },
  },

  "Air-Breathing Engines": {
    "Thrust, propulsive efficiency and specific fuel consumption": {
      lesson: [
        { id: "thrust", type: "formula", label: "Thrust (fuel mass neglected)", expression: "F = ṁ(V_e − V₀) + (p_e − p_a)A_e" },
        { id: "eff", type: "formula", label: "Efficiencies", expression: "η_p = 2/(1 + V_e/V₀);  η_o = FV₀/(ṁ_f Q_R) = η_p η_th;  TSFC = ṁ_f/F" },
        { id: "note", type: "text", heading: "Trade-off", body: "High η_p needs V_e close to V₀, so large mass flow at low jet speed: hence high-bypass turbofans and propellers for subsonic flight." },
      ],
      mcqs: [
        ["EASY", "Propulsive efficiency is", ["2/(1 + V_e/V₀)", "V₀/V_e", "1 − V₀/V_e", "F/ṁ"], "A", "Froude efficiency.", "Propulsive efficiency"],
        ["EASY", "High propulsive efficiency needs", ["large mass flow at low jet velocity", "small mass flow at high jet velocity", "afterburning", "high TSFC"], "A", "V_e near V₀.", "Trade-off"],
        ["MEDIUM", "ṁ = 100 kg/s, V₀ = 250 m/s and V_e = 500 m/s give a thrust of", ["25 kN", "50 kN", "75 kN", "12.5 kN"], "A", "100 × 250.", "Thrust"],
        ["MEDIUM", "Their propulsive efficiency is", ["0.667", "0.5", "0.75", "0.333"], "A", "2/3.", "Propulsive efficiency"],
        ["HARD", "Burning 1 kg/s of fuel (Q_R = 43 MJ/kg) gives an overall efficiency of about", ["0.145", "0.218", "0.667", "0.058"], "A", "25 000 × 250/43 × 10⁶.", "Overall efficiency"],
        ["HARD", "Its TSFC is about", ["0.144 kg/(N·h)", "0.04 kg/(N·h)", "1.44 kg/(N·h)", "0.0144 kg/(N·h)"], "A", "3600/25 000.", "TSFC"],
      ],
    },
    "Turbojet engine and afterburner": {
      lesson: [
        { id: "cycle", type: "text", heading: "Turbojet", body: "Intake, compressor, combustor, turbine and nozzle follow the Brayton cycle. The turbine drives the compressor (equal work, so c_p ΔT across each matches), and the rest of the enthalpy accelerates the jet." },
        { id: "eff", type: "formula", label: "Ideal Brayton efficiency", expression: "η_th = 1 − 1/π_c^((γ − 1)/γ)" },
        { id: "ab", type: "text", heading: "Afterburner", body: "Burning extra fuel behind the turbine raises the jet temperature, and V_e ∝ √T for a given pressure ratio. Thrust rises a lot, but TSFC rises sharply, so it is used only for take-off, combat or supersonic acceleration." },
      ],
      mcqs: [
        ["EASY", "Ideal Brayton cycle efficiency depends only on", ["the pressure ratio", "the turbine inlet temperature", "flight speed", "fuel type"], "A", "1 − π^(−0.286).", "Brayton"],
        ["EASY", "An afterburner", ["raises thrust and TSFC", "lowers thrust", "lowers TSFC", "replaces the combustor"], "A", "Inefficient extra thrust.", "Afterburner"],
        ["MEDIUM", "π_c = 10 gives an ideal thermal efficiency of about", ["0.48", "0.52", "0.38", "0.90"], "A", "1 − 10^(−0.2857).", "Brayton"],
        ["MEDIUM", "Ideal compression from 288 K at π_c = 10 gives a delivery temperature of about", ["556 K", "288 K", "2880 K", "450 K"], "A", "288 × 1.931.", "Compressor"],
        ["HARD", "With T₀₄ = 1400 K and equal c_p, the ideal turbine exit temperature is about", ["1132 K", "1400 K", "844 K", "1268 K"], "A", "1400 − 268.", "Work balance"],
        ["HARD", "Reheating that jet to 2000 K at the same nozzle pressure ratio raises V_e by a factor of about", ["1.33", "1.77", "1.12", "2"], "A", "√(2000/1132).", "Afterburner"],
      ],
    },
    "Turbofan, turboprop and turboshaft engines": {
      lesson: [
        { id: "bpr", type: "formula", label: "Turbofan", expression: "BPR = ṁ_bypass/ṁ_core;  F = ṁ_c(V_c − V₀) + ṁ_b(V_b − V₀)" },
        { id: "types", type: "table", caption: "Engine types", headers: ["Engine", "Use"], rows: [["High-bypass turbofan", "Subsonic transports: high η_p, low noise"], ["Low-bypass turbofan", "Fighters, often with afterburner"], ["Turboprop", "Most efficient below about M 0.6"], ["Turboshaft", "Shaft power for helicopters, APUs"]] },
      ],
      mcqs: [
        ["EASY", "Bypass ratio is", ["bypass mass flow/core mass flow", "core/bypass", "fan pressure ratio", "thrust/weight"], "A", "Definition.", "Turbofan"],
        ["EASY", "A turboshaft engine is typically used in", ["helicopters", "rockets", "supersonic fighters", "ramjets"], "A", "Shaft power.", "Types"],
        ["MEDIUM", "Core flow 50 kg/s and BPR 5 give a bypass flow of", ["250 kg/s", "10 kg/s", "300 kg/s", "55 kg/s"], "A", "5 × 50.", "Turbofan"],
        ["MEDIUM", "With V₀ = 250, V_c = 450 and V_b = 320 m/s, total thrust is", ["27.5 kN", "10 kN", "17.5 kN", "35 kN"], "A", "10 + 17.5 kN.", "Turbofan"],
        ["HARD", "The bypass stream's propulsive efficiency is about", ["0.877", "0.714", "0.667", "0.5"], "A", "2/(1 + 1.28).", "Efficiency"],
        ["HARD", "The share of thrust from the bypass stream is about", ["64%", "36%", "83%", "50%"], "A", "17.5/27.5.", "Turbofan"],
      ],
    },
    Ramjet: {
      lesson: [
        { id: "how", type: "text", heading: "Ramjet", body: "No compressor or turbine: ram compression in the intake raises pressure, fuel burns at subsonic speed, and a nozzle expands the gas. It gives no static thrust, so it needs a booster, and it works best at about M 2–5. A scramjet burns at supersonic speed for hypersonic flight." },
        { id: "f", type: "formula", label: "Ideal ramjet", expression: "T₀/T = 1 + ((γ − 1)/2)M²;  η_th = 1 − T/T₀;  V_e/V₀ = √(T₀₄/T₀₂)" },
      ],
      mcqs: [
        ["EASY", "A ramjet cannot", ["produce static thrust", "fly supersonic", "burn fuel", "use an intake"], "A", "Needs ram pressure.", "Ramjet"],
        ["EASY", "A scramjet differs from a ramjet in having", ["supersonic combustion", "a compressor", "a turbine", "no fuel"], "A", "Supersonic combustion ramjet.", "Scramjet"],
        ["MEDIUM", "At M = 3, the ideal ramjet thermal efficiency is about", ["0.64", "0.36", "0.80", "0.50"], "A", "1 − 1/2.8.", "Efficiency"],
        ["MEDIUM", "At M = 3 and T = 220 K, the stagnation temperature is about", ["616 K", "396 K", "660 K", "220 K"], "A", "220 × 2.8.", "Ram heating"],
        ["HARD", "With T₀₄ = 2000 K, V_e/V₀ is about", ["1.80", "3.25", "1.33", "2.8"], "A", "√(2000/616).", "Ideal ramjet"],
        ["HARD", "The specific thrust is then about", ["715 N·s/kg", "892 N·s/kg", "1607 N·s/kg", "300 N·s/kg"], "A", "892 × 0.802.", "Specific thrust"],
      ],
    },
    "Intakes and exhaust nozzles": {
      lesson: [
        { id: "in", type: "text", heading: "Intakes", body: "An intake slows the air to the Mach number the compressor wants with high pressure recovery p₀₂/p₀∞. A simple Pitot intake is fine subsonically but loses badly behind a normal shock at high M, so supersonic intakes use oblique shocks (ramps or cones) followed by a weak normal shock." },
        { id: "noz", type: "formula", label: "Nozzles", expression: "choked convergent nozzle when p₀/p_a ≥ ((γ + 1)/2)^(γ/(γ − 1)) = 1.893 (γ = 1.4);  V_e = √(2c_pT₀[1 − (p_e/p₀)^((γ − 1)/γ)])" },
        { id: "cd", type: "text", heading: "Convergent–divergent nozzles", body: "These expand the gas to supersonic speed and a lower exit pressure; the area ratio sets the exit Mach number." },
      ],
      mcqs: [
        ["EASY", "A convergent nozzle (γ = 1.4) chokes when p₀/p_a reaches", ["1.893", "1.5", "2.5", "1.0"], "A", "1/0.528.", "Nozzles"],
        ["EASY", "Supersonic intakes use oblique shocks to", ["reduce stagnation pressure loss", "raise drag", "heat the air", "choke the engine"], "A", "Weaker shocks.", "Intakes"],
        ["MEDIUM", "A choked convergent nozzle with T₀ = 1000 K (γ = 1.4) has an exit velocity of about", ["579 m/s", "634 m/s", "1000 m/s", "448 m/s"], "A", "√(γRT*) with T* = 833 K.", "Nozzles"],
        ["MEDIUM", "Ram compression at M = 0.8 gives an ideal p₀/p of about", ["1.52", "1.13", "1.89", "1.32"], "A", "1.128^3.5.", "Intakes"],
        ["HARD", "A Pitot intake at M = 2 recovers about", ["72% of the free-stream stagnation pressure", "100%", "50%", "95%"], "A", "Normal shock p₀₂/p₀₁.", "Intakes"],
        ["HARD", "A CD nozzle with exit-to-throat area ratio 2 (supersonic branch) gives an exit Mach number of about", ["2.20", "1.5", "3.0", "0.31"], "A", "Isentropic area–Mach relation.", "Nozzles"],
      ],
    },
    "Gas turbine combustors": {
      lesson: [
        { id: "types", type: "table", caption: "Combustor types", headers: ["Type", "Feature"], rows: [["Can", "Separate cans: easy to develop"], ["Can-annular (tubo-annular)", "Cans inside an annular casing"], ["Annular", "Single annulus: compact, light, uniform exit temperature"]] },
        { id: "zones", type: "text", heading: "Zones", body: "The primary zone burns near stoichiometric for stability (kerosene: f_st ≈ 0.068). Secondary and dilution air bring the gas down to the temperature the turbine can stand, so the overall equivalence ratio is lean, around 0.3. Pressure loss is a few percent." },
        { id: "fa", type: "formula", label: "Fuel–air ratio", expression: "f = c_p(T₀₄ − T₀₃)/(η_b Q_R − c_p T₀₄)" },
      ],
      mcqs: [
        ["EASY", "Modern aero engines mostly use", ["annular combustors", "can combustors", "no combustor", "rotary combustors"], "A", "Compact and light.", "Types"],
        ["EASY", "Dilution air in a combustor", ["cools the gas to an acceptable turbine inlet temperature", "atomises the fuel", "raises the flame temperature", "adds thrust"], "A", "Mixing.", "Zones"],
        ["MEDIUM", "c_p = 1.15 kJ/kg·K, T₀₃ = 600 K, T₀₄ = 1400 K, Q_R = 43 MJ/kg and η_b = 0.98 give f of about", ["0.0227", "0.068", "0.0214", "0.034"], "A", "920/40 530.", "Fuel–air ratio"],
        ["MEDIUM", "The overall equivalence ratio is then about", ["0.33", "1", "0.68", "3"], "A", "0.0227/0.068.", "Equivalence ratio"],
        ["HARD", "For 50 kg/s of air, the fuel flow is about", ["1.14 kg/s", "3.4 kg/s", "0.45 kg/s", "2.27 kg/s"], "A", "50 × 0.0227.", "Fuel flow"],
        ["HARD", "A 4% combustor pressure loss with p₀₃ = 1 MPa leaves p₀₄ of", ["0.96 MPa", "0.4 MPa", "1.04 MPa", "0.6 MPa"], "A", "0.96 × 1.", "Pressure loss"],
      ],
    },
  },

  Turbomachinery: {
    "Axial compressor stage: velocity triangles and work": {
      lesson: [
        { id: "euler", type: "formula", label: "Euler work (constant U and C_a)", expression: "w = U(C_θ2 − C_θ1) = UC_a(tan β₁ − tan β₂);  ΔT₀ = λw/c_p" },
        { id: "tri", type: "text", heading: "Velocity triangles", body: "Absolute velocity C = relative velocity W + blade speed U. The rotor turns the relative flow (β₁ → β₂) and adds swirl, so it adds work; the stator removes swirl and diffuses. tan α + tan β = U/C_a at each station. The work-done factor λ allows for the axial velocity profile." },
      ],
      mcqs: [
        ["EASY", "Euler's turbomachinery equation gives specific work as", ["U × change in whirl velocity", "C_a × U", "ΔpU", "c_p ΔT/U"], "A", "Angular momentum.", "Euler"],
        ["EASY", "In an axial compressor stage, the stator", ["removes swirl and diffuses the flow", "adds work", "accelerates flow", "drives the shaft"], "A", "No work in stator.", "Stage"],
        ["MEDIUM", "U = 300 m/s, C_a = 150 m/s, β₁ = 55° and β₂ = 35° give a stage work of about", ["32.8 kJ/kg", "45 kJ/kg", "16.4 kJ/kg", "64 kJ/kg"], "A", "45 000 × 0.728.", "Work"],
        ["MEDIUM", "The ideal stagnation temperature rise (λ = 1) is about", ["32.6 K", "45 K", "28.7 K", "16.3 K"], "A", "32 760/1005.", "Temperature rise"],
        ["HARD", "With η = 0.88 and T₀₁ = 288 K, the stage pressure ratio is about", ["1.39", "1.5", "1.2", "1.11"], "A", "(1 + 0.88 × 32.6/288)^3.5.", "Pressure ratio"],
        ["HARD", "The inlet absolute flow angle is about", ["29.8°", "55°", "35°", "0°"], "A", "tan α₁ = 2 − 1.428.", "Velocity triangles"],
      ],
    },
    "Degree of reaction and stage efficiency": {
      lesson: [
        { id: "R", type: "formula", label: "Degree of reaction (axial compressor)", expression: "R = static enthalpy rise in rotor/stage = (C_a/2U)(tan β₁ + tan β₂)" },
        { id: "half", type: "text", heading: "50% reaction", body: "Symmetric velocity triangles (α₁ = β₂, α₂ = β₁) share the diffusion equally between rotor and stator." },
        { id: "eff", type: "formula", label: "Efficiencies", expression: "η_stage = ΔT₀,s/ΔT₀;  multistage: η_c = (π^((γ − 1)/γ) − 1)/(π^((γ − 1)/(γη_p)) − 1)" },
        { id: "note", type: "callout", variant: "note", body: "For a compressor, the overall isentropic efficiency is below the polytropic (small-stage) efficiency, and the gap grows with pressure ratio. For a turbine it is the other way round." },
      ],
      mcqs: [
        ["EASY", "A 50% reaction stage has", ["symmetric velocity triangles", "no rotor diffusion", "no stator", "zero work"], "A", "α₁ = β₂.", "Reaction"],
        ["EASY", "For a multistage compressor, overall isentropic efficiency is", ["less than the polytropic efficiency", "greater than it", "equal to it", "unrelated"], "A", "Reheat effect.", "Efficiency"],
        ["MEDIUM", "C_a = 150, U = 300, β₁ = 55° and β₂ = 35° give a degree of reaction of about", ["0.53", "0.5", "0.36", "0.7"], "A", "0.25 × 2.128.", "Reaction"],
        ["MEDIUM", "For 50% reaction, which angles are equal?", ["α₁ and β₂", "α₁ and β₁", "β₁ and β₂", "α₁ and α₂"], "A", "Symmetry.", "Reaction"],
        ["HARD", "π = 10 with polytropic efficiency 0.9 gives an overall efficiency of about", ["0.864", "0.9", "0.93", "0.82"], "A", "0.931/1.077.", "Efficiency"],
        ["HARD", "An isentropic rise of 28 K against an actual rise of 32 K gives a stage efficiency of", ["0.875", "0.857", "1.14", "0.8"], "A", "28/32.", "Efficiency"],
      ],
    },
    "Compressor characteristics, surge and multi-staging": {
      lesson: [
        { id: "map", type: "text", heading: "Compressor map", body: "Pressure ratio is plotted against corrected mass flow ṁ√T₀/p₀ at constant corrected speed N/√T₀. At low flow the surge line marks unstable flow reversal (and rotating stall precedes it); at high flow the stage chokes. Bleed valves, variable inlet guide vanes and stators, and multiple spools keep off-design operation away from surge." },
        { id: "dh", type: "formula", label: "de Haller criterion (rotor diffusion limit)", expression: "W₂/W₁ = cos β₁/cos β₂ ≥ 0.72" },
        { id: "n", type: "formula", label: "Number of stages", expression: "stages = total ΔT₀/stage ΔT₀ (rounded up)" },
      ],
      mcqs: [
        ["EASY", "Surge is", ["unstable flow reversal at low mass flow and high pressure ratio", "choking at high flow", "blade fatigue", "overspeed"], "A", "Surge line.", "Surge"],
        ["EASY", "Bleed valves and variable stators are used to", ["avoid surge at off-design conditions", "raise TSFC", "cool turbine blades", "increase drag"], "A", "Stall control.", "Surge"],
        ["MEDIUM", "π = 10 from 288 K at 86% efficiency, with 30 K per stage, needs", ["11 stages", "9 stages", "10 stages", "13 stages"], "A", "311.7/30 = 10.4.", "Multi-staging"],
        ["MEDIUM", "Compressor maps use corrected mass flow", ["ṁ√T₀/p₀", "ṁp₀/T₀", "ṁT₀", "ṁ/N"], "A", "Non-dimensional flow.", "Map"],
        ["HARD", "Corrected flow of 100 kg/s at T₀ = 250 K and p₀ = 50 kPa means an actual flow of about", ["53 kg/s", "49 kg/s", "100 kg/s", "46 kg/s"], "A", "100 × (50/101.3) × √(288.15/250).", "Map"],
        ["HARD", "β₁ = 55° and β₂ = 35° give a de Haller ratio of about 0.70, which means", ["the rotor diffusion is too high", "the design is ideal", "the stage is choked", "there is no work"], "A", "Below 0.72.", "de Haller"],
      ],
    },
    "Centrifugal compressors": {
      lesson: [
        { id: "parts", type: "text", heading: "Parts", body: "The inducer turns the flow into the impeller eye with little incidence; the impeller adds work and swirl; the diffuser (vaneless or vaned) and volute recover pressure from the high exit velocity." },
        { id: "work", type: "formula", label: "Work without prewhirl", expression: "w = ψσU₂²;  ΔT₀ = ψσU₂²/c_p;  Stanitz slip factor σ ≈ 1 − 0.63π/n" },
        { id: "slip", type: "callout", variant: "note", body: "Slip: the fluid leaves with less whirl than the blade tip speed because of the relative eddy between blades." },
      ],
      mcqs: [
        ["EASY", "Slip in a centrifugal impeller means the exit whirl velocity is", ["less than the tip speed", "more than the tip speed", "zero", "equal to the axial velocity"], "A", "Relative eddy.", "Slip"],
        ["EASY", "The inducer", ["guides flow into the impeller eye with minimal incidence", "diffuses the flow", "drives the shaft", "cools the casing"], "A", "Entry blading.", "Parts"],
        ["MEDIUM", "Stanitz gives a slip factor for 20 vanes of about", ["0.90", "0.97", "0.80", "0.63"], "A", "1 − 0.63π/20.", "Slip"],
        ["MEDIUM", "U₂ = 450 m/s, σ = 0.9 and ψ = 1.04 give ΔT₀ of about", ["189 K", "202 K", "175 K", "101 K"], "A", "0.936 × 202 500/1005.", "Work"],
        ["HARD", "With η = 0.8 and T₀₁ = 288 K, the pressure ratio is about", ["4.37", "3.5", "5.2", "2.9"], "A", "(1 + 0.8 × 188.6/288)^3.5.", "Pressure ratio"],
        ["HARD", "A 150 K rise with σψ = 0.936 needs a tip speed of about", ["401 m/s", "450 m/s", "350 m/s", "300 m/s"], "A", "√(150 × 1005/0.936).", "Work"],
      ],
    },
    "Axial turbine stages": {
      lesson: [
        { id: "w", type: "formula", label: "Stage work (Saravanamuttoo notation)", expression: "w = UC_a(tan β₂ + tan β₃);  ψ = 2c_pΔT₀/U²;  φ = C_a/U" },
        { id: "R", type: "formula", label: "Degree of reaction", expression: "R = (C_a/2U)(tan β₃ − tan β₂)" },
        { id: "txt", type: "text", heading: "Features", body: "Nozzle guide vanes accelerate and turn the gas; the rotor extracts work. An impulse stage (R = 0) has all its pressure drop in the nozzles. Accelerating flow resists separation, so a turbine stage can do much more work than a compressor stage." },
      ],
      mcqs: [
        ["EASY", "In an impulse (zero-reaction) stage, the pressure drop occurs", ["only in the nozzles", "only in the rotor", "equally in both", "nowhere"], "A", "R = 0.", "Reaction"],
        ["EASY", "A turbine stage can do more work than a compressor stage because", ["its flow accelerates (favourable pressure gradient)", "it is larger", "it is cooled", "it has no stator"], "A", "No diffusion limit.", "Features"],
        ["MEDIUM", "U = 340 m/s, C_a = 272 m/s, β₂ = 10° and β₃ = 50° give a stage work of about", ["126.5 kJ/kg", "92.5 kJ/kg", "110 kJ/kg", "63 kJ/kg"], "A", "92 480 × 1.368.", "Work"],
        ["MEDIUM", "With c_p = 1148 J/kg·K, the temperature drop is about", ["110 K", "126 K", "80 K", "55 K"], "A", "126 520/1148.", "Work"],
        ["HARD", "The degree of reaction is about", ["0.41", "0.5", "0.27", "0.55"], "A", "0.4 × 1.0155.", "Reaction"],
        ["HARD", "The blade loading coefficient is about", ["2.19", "1.09", "0.8", "3.3"], "A", "2 × 126 520/340².", "Loading"],
      ],
    },
    "Turbine blade cooling and compressor–turbine matching": {
      lesson: [
        { id: "cool", type: "text", heading: "Cooling", body: "Compressor air cools the blades by internal convection, impingement on the inner leading edge, film cooling (a protective layer from surface holes) and transpiration. Effectiveness ε = (T_g − T_b)/(T_g − T_c), with thermal-barrier coatings adding more." },
        { id: "match", type: "text", heading: "Matching (single shaft)", body: "Equilibrium running needs equal speeds, mass-flow continuity (ṁ_t = ṁ_c(1 + f) less bleed) and work balance c_pg ΔT₀₃₄ η_m = c_pa ΔT₀₁₂. A choked turbine fixes ṁ√T₀₄/p₀₄." },
      ],
      mcqs: [
        ["EASY", "Film cooling", ["ejects coolant through holes to form a protective layer", "uses liquid fuel", "cools the compressor", "removes the blade coating"], "A", "Surface film.", "Cooling"],
        ["EASY", "Single-shaft matching requires", ["equal speed, flow continuity and work balance", "equal pressure ratios", "equal temperatures", "zero bleed"], "A", "Equilibrium running.", "Matching"],
        ["MEDIUM", "T_g = 1700 K, T_c = 900 K and ε = 0.6 give a blade temperature of", ["1220 K", "1180 K", "1380 K", "1300 K"], "A", "1700 − 0.6 × 800.", "Cooling"],
        ["MEDIUM", "Keeping the blade at 1150 K needs ε of about", ["0.69", "0.6", "0.55", "0.8"], "A", "550/800.", "Cooling"],
        ["HARD", "A 300 K compressor rise (c_p = 1005) driven with c_pg = 1148 and η_m = 0.99 needs a turbine drop of about", ["265 K", "300 K", "262 K", "343 K"], "A", "1005 × 300/(1148 × 0.99).", "Matching"],
        ["HARD", "Raising T₀₄ by 10% at fixed p₀₄ changes a choked turbine's mass flow by about", ["−4.7%", "−10%", "+4.7%", "0"], "A", "1/√1.1.", "Matching"],
      ],
    },
  },

  Rockets: {
    "Rocket thrust and specific impulse": {
      lesson: [
        { id: "thrust", type: "formula", label: "Thrust", expression: "F = ṁV_e + (p_e − p_a)A_e = ṁc;  I_sp = c/g₀" },
        { id: "ve", type: "formula", label: "Ideal exhaust velocity", expression: "V_e = √((2γ/(γ − 1))(R_u/M)T₀[1 − (p_e/p₀)^((γ − 1)/γ)])" },
        { id: "opt", type: "text", heading: "Expansion", body: "Thrust is greatest at optimum expansion, p_e = p_a. A nozzle sized for sea level under-expands in vacuum, where the pressure term adds thrust. High chamber temperature and low molar mass raise V_e." },
      ],
      mcqs: [
        ["EASY", "Specific impulse is", ["F/(ṁg₀)", "Fṁ", "ṁ/F", "V_e g₀"], "A", "Seconds.", "Isp"],
        ["EASY", "Optimum expansion occurs when", ["p_e = p_a", "p_e = 0", "p_e = p₀", "A_e = A_t"], "A", "No pressure loss.", "Expansion"],
        ["MEDIUM", "ṁ = 100 kg/s, V_e = 2500 m/s, p_e = 50 kPa, p_a = 100 kPa and A_e = 1 m² give a thrust of", ["200 kN", "250 kN", "300 kN", "150 kN"], "A", "250 − 50 kN.", "Thrust"],
        ["MEDIUM", "Its sea-level specific impulse is about", ["204 s", "255 s", "306 s", "2000 s"], "A", "2000/9.81.", "Isp"],
        ["HARD", "The same engine in vacuum has an I_sp of about", ["306 s", "255 s", "204 s", "350 s"], "A", "300 000/(100 × 9.81).", "Isp"],
        ["HARD", "T₀ = 3000 K, M = 22 kg/kmol, γ = 1.2 and p_e/p₀ = 0.01 give V_e of about", ["2700 m/s", "3700 m/s", "2000 m/s", "4500 m/s"], "A", "√(12 × 378 × 3000 × 0.536).", "Exhaust velocity"],
      ],
    },
    "Rocket equation and multi-staging": {
      lesson: [
        { id: "ts", type: "formula", label: "Tsiolkovsky", expression: "Δv = c ln(m₀/m_f)" },
        { id: "stage", type: "text", heading: "Staging", body: "Dropping empty tanks and engines stops the vehicle accelerating dead mass, so the stage Δv values add up to more than one stage could give. Real missions also pay gravity and drag losses." },
        { id: "ex", type: "example", title: "Worked example", question: "c = 3000 m/s. Stage 1: 60 t propellant, 6 t structure; stage 2: 24 t propellant, 3 t structure; payload 7 t.", steps: ["Stage 1: ln(100/40) gives 2749 m/s.", "Stage 2: ln(34/10) gives 3671 m/s."], answer: "Δv ≈ 6.42 km/s" },
      ],
      mcqs: [
        ["EASY", "The rocket equation is", ["Δv = c ln(m₀/m_f)", "Δv = c(m₀ − m_f)", "Δv = c m_f/m₀", "Δv = g t"], "A", "Tsiolkovsky.", "Rocket equation"],
        ["EASY", "Staging helps because it", ["discards dead structural mass", "raises I_sp", "removes gravity", "adds propellant"], "A", "Lighter later stages.", "Staging"],
        ["MEDIUM", "c = 3000 m/s and a mass ratio of 5 give a Δv of about", ["4.83 km/s", "15 km/s", "3.0 km/s", "6.9 km/s"], "A", "3000 ln 5.", "Rocket equation"],
        ["MEDIUM", "Δv = 9 km/s with c = 3000 m/s needs a mass ratio of about", ["20", "3", "9", "8100"], "A", "e³.", "Rocket equation"],
        ["HARD", "The two-stage worked example achieves a Δv of about", ["6.42 km/s", "5.50 km/s", "4.83 km/s", "7.5 km/s"], "A", "2749 + 3671.", "Staging"],
        ["HARD", "A single stage with the same propellant and structure (16 t burnout) achieves about", ["5.50 km/s", "6.42 km/s", "4.0 km/s", "7.0 km/s"], "A", "3000 ln 6.25.", "Staging"],
      ],
    },
    "Solid and liquid propellant rockets": {
      lesson: [
        { id: "cmp", type: "table", caption: "Comparison", headers: ["", "Solid", "Liquid"], rows: [["Complexity", "Simple, storable, ready", "Pumps or pressurised tanks, valves"], ["Control", "Hard to throttle or stop", "Throttle, shut-down and restart"], ["I_sp", "Lower", "Higher (LOX/LH₂ highest)"], ["Cooling", "Ablative or insulated", "Regenerative cooling with propellant"]] },
        { id: "burn", type: "formula", label: "Solid burning rate (Saint-Robert's law)", expression: "r = ap^n;  ṁ = ρ_p A_b r;  p_c ∝ (A_b/A_t)^(1/(1 − n)) — stable only for n < 1" },
        { id: "grain", type: "text", heading: "Grain geometry", body: "The way burning area changes makes thrust progressive (rising), regressive (falling) or neutral (constant, e.g. a star grain)." },
      ],
      mcqs: [
        ["EASY", "A drawback of solid rockets is that they are", ["hard to throttle or shut down", "not storable", "complex to plumb", "unable to produce thrust"], "A", "Burn to completion.", "Comparison"],
        ["EASY", "Regenerative cooling", ["circulates propellant around the chamber before injection", "uses ablative liners", "uses radiation only", "uses water spray"], "A", "Liquid engines.", "Cooling"],
        ["MEDIUM", "r = 5 mm/s × p^0.4 (p in MPa) at 7 MPa is about", ["10.9 mm/s", "35 mm/s", "5 mm/s", "7.4 mm/s"], "A", "5 × 2.178.", "Burning rate"],
        ["MEDIUM", "With ρ_p = 1800 kg/m³ and A_b = 2 m², the mass flow is about", ["39.2 kg/s", "19.6 kg/s", "3.9 kg/s", "78 kg/s"], "A", "1800 × 2 × 0.0109.", "Mass flow"],
        ["HARD", "With n = 0.4, a 10% larger burning area raises chamber pressure by about", ["17%", "10%", "4%", "27%"], "A", "1.1^(1/0.6).", "Chamber pressure"],
        ["HARD", "Stable equilibrium burning of a solid motor requires", ["n < 1", "n > 1", "n = 1", "n = 0 exactly"], "A", "Pressure self-corrects.", "Stability"],
      ],
    },
  },
};
