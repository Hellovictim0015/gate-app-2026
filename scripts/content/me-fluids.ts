// ME · Fluid Mechanics and Thermal Sciences, part 1: Fluid Mechanics and Heat Transfer (original content).
// Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const ME_FLUIDS: Record<string, Record<string, TopicContent>> = {
  "Fluid Mechanics": {
    "Fluid properties": {
      lesson: [
        { id: "props", type: "table", caption: "Key properties", headers: ["Property", "Relation", "Unit"], rows: [["Density", "ρ = m/V", "kg/m³"], ["Dynamic viscosity", "τ = μ du/dy (Newtonian)", "Pa·s"], ["Kinematic viscosity", "ν = μ/ρ", "m²/s"], ["Bulk modulus", "K = −dp/(dV/V)", "Pa"], ["Surface tension", "Force per unit length", "N/m"]] },
        { id: "cap", type: "formula", label: "Capillary rise in a tube of diameter d", expression: "h = 4σ cos θ / (ρ g d)" },
        { id: "drops", type: "table", caption: "Pressure excess due to surface tension", headers: ["Shape", "Δp"], rows: [["Liquid droplet", "4σ/d"], ["Soap bubble (two surfaces)", "8σ/d"], ["Liquid jet", "2σ/d"]] },
        { id: "temp", type: "callout", variant: "trap", title: "Viscosity and temperature", body: "Liquids get less viscous when heated (weaker cohesion); gases get more viscous (more molecular momentum exchange)." },
        { id: "ex", type: "example", title: "Worked example", question: "A plate slides at 1 m/s over a 1 mm oil film (μ = 0.5 Pa·s). Find the shear stress.", steps: ["Linear profile: du/dy = 1 / 0.001 = 1000 s⁻¹.", "τ = 0.5 × 1000."], answer: "500 Pa" },
      ],
      mcqs: [
        ["EASY", "The SI unit of dynamic viscosity is", ["Pa·s", "m²/s", "N/m", "kg/m³"], "A", "Shear stress / velocity gradient.", "Viscosity"],
        ["EASY", "Kinematic viscosity is", ["μ/ρ", "ρ/μ", "μρ", "μ/g"], "A", "Definition.", "Viscosity"],
        ["MEDIUM", "A plate moves at 1 m/s over a 1 mm film of oil with μ = 0.5 Pa·s. The shear stress is", ["500 Pa", "50 Pa", "0.5 Pa", "5000 Pa"], "A", "μ V / h.", "Newton's law of viscosity"],
        ["MEDIUM", "Water (σ = 0.073 N/m, θ = 0) rises in a 1 mm glass tube by about", ["29.8 mm", "7.4 mm", "14.9 mm", "2.98 mm"], "A", "4σ/(ρgd) = 0.0298 m.", "Capillarity"],
        ["HARD", "The pressure inside a soap bubble of diameter d exceeds the outside by", ["8σ/d", "4σ/d", "2σ/d", "σ/d"], "A", "Two surfaces.", "Surface tension"],
        ["HARD", "When a liquid is heated, its viscosity", ["decreases", "increases", "stays constant", "first increases then decreases"], "A", "Cohesion weakens; gases behave the opposite way.", "Viscosity"],
      ],
    },
    "Fluid statics, forces on submerged bodies, stability of floating bodies": {
      lesson: [
        { id: "p", type: "formula", label: "Hydrostatic pressure", expression: "p = ρ g h (gauge)" },
        { id: "force", type: "formula", label: "Force on a submerged plane surface", expression: "F = ρ g h̄ A;  centre of pressure h_cp = h̄ + I_G / (A h̄)", note: "h̄: depth of the centroid. The centre of pressure is always below the centroid." },
        { id: "float", type: "table", caption: "Floating bodies", headers: ["Quantity", "Relation"], rows: [["Buoyancy", "Weight of fluid displaced"], ["Metacentric radius", "BM = I / V (I of the waterline plane about the tilt axis)"], ["Metacentric height", "GM = BM − BG"], ["Stable", "M above G (GM > 0)"]] },
        { id: "ex", type: "example", title: "Worked example", question: "A vertical plate 2 m wide and 3 m deep has its top edge at the water surface. Find the force and centre of pressure.", steps: ["h̄ = 1.5 m, A = 6 m²: F = 1000 × 9.81 × 1.5 × 6 = 88.3 kN.", "I_G = 2 × 3³/12 = 4.5 m⁴.", "h_cp = 1.5 + 4.5/(6 × 1.5) = 2.0 m."], answer: "88.3 kN at 2 m depth" },
      ],
      mcqs: [
        ["EASY", "The gauge pressure at 10 m depth in water is about", ["98.1 kPa", "9.81 kPa", "981 kPa", "10 kPa"], "A", "ρgh = 1000 × 9.81 × 10.", "Hydrostatics"],
        ["EASY", "A floating body is in stable equilibrium when", ["its metacentre is above its centre of gravity", "its centre of gravity is above its metacentre", "its centre of buoyancy is above G", "G and B coincide"], "A", "GM > 0.", "Stability"],
        ["MEDIUM", "A vertical plate 2 m wide and 3 m deep has its top edge at the free surface. The water force on it is about", ["88.3 kN", "58.9 kN", "176.6 kN", "44.1 kN"], "A", "ρg × 1.5 × 6.", "Plane surfaces"],
        ["MEDIUM", "For the same plate, the centre of pressure is at a depth of", ["2.0 m", "1.5 m", "2.5 m", "3.0 m"], "A", "1.5 + 4.5/9.", "Centre of pressure"],
        ["HARD", "A block of density 800 kg/m³ floats in water. The fraction of its volume submerged is", ["0.8", "0.2", "0.5", "1.25"], "A", "Weight = buoyancy: ρ_b V = ρ_w V_sub.", "Buoyancy"],
        ["HARD", "A rectangular pontoon 10 m long and 4 m wide floats with a 1 m draught. Its metacentric radius BM for rolling is about", ["1.33 m", "0.33 m", "4 m", "2.67 m"], "A", "I = 10 × 4³/12 = 53.3 m⁴, V = 40 m³.", "Metacentre"],
      ],
    },
    "Control-volume analysis of mass, momentum and energy": {
      lesson: [
        { id: "mass", type: "formula", label: "Continuity (steady)", expression: "ṁ = ρ A V = constant;  incompressible: A₁V₁ = A₂V₂" },
        { id: "mom", type: "formula", label: "Momentum (steady)", expression: "ΣF = ṁ (V_out − V_in)", note: "A vector equation: apply it in each direction." },
        { id: "jets", type: "table", caption: "Jet forces (jet area A, speed V)", headers: ["Case", "Force"], rows: [["Fixed flat plate, normal", "ρ A V²"], ["Moving flat plate at speed u", "ρ A (V − u)²"], ["Fixed vane turning the jet 180°", "2 ρ A V²"]] },
        { id: "energy", type: "text", heading: "Energy", body: "The steady-flow energy equation balances heat and shaft work against changes in enthalpy, kinetic and potential energy. For an incompressible, frictionless flow with no work it reduces to Bernoulli's equation." },
        { id: "ex", type: "example", title: "Worked example", question: "A jet (A = 0.01 m², V = 20 m/s) hits a fixed plate normally. Find the force.", steps: ["ṁ = 1000 × 0.01 × 20 = 200 kg/s.", "F = ṁ V = 200 × 20."], answer: "4000 N" },
      ],
      mcqs: [
        ["EASY", "Water at 2 m/s in a 0.2 m pipe flows into a 0.1 m pipe. Its speed there is", ["8 m/s", "4 m/s", "1 m/s", "16 m/s"], "A", "Area falls by 4.", "Continuity"],
        ["EASY", "The force of a jet striking a fixed flat plate normally is", ["ρAV²", "ρAV", "½ρAV²", "2ρAV²"], "A", "All momentum normal to the plate is destroyed.", "Jet forces"],
        ["MEDIUM", "A water jet of area 0.01 m² at 20 m/s strikes a fixed plate normally. The force is", ["4000 N", "200 N", "2000 N", "8000 N"], "A", "1000 × 0.01 × 400.", "Jet forces"],
        ["MEDIUM", "The same jet strikes a plate moving away from it at 5 m/s. The force is", ["2250 N", "3000 N", "4000 N", "1500 N"], "A", "ρA(V − u)² = 1000 × 0.01 × 225.", "Jet forces"],
        ["HARD", "The same jet is turned through 180° by a fixed smooth vane. The force on the vane is", ["8000 N", "4000 N", "0", "2000 N"], "A", "Momentum change 2ṁV.", "Jet forces"],
        ["HARD", "Water flows at 3 m/s through a 0.05 m² section. The mass flow rate is", ["150 kg/s", "15 kg/s", "60 kg/s", "1.5 kg/s"], "A", "ρAV.", "Continuity"],
      ],
    },
    "Fluid acceleration": {
      lesson: [
        { id: "a", type: "formula", label: "Acceleration of a fluid particle (2D)", expression: "aₓ = ∂u/∂t + u ∂u/∂x + v ∂u/∂y;  a_y = ∂v/∂t + u ∂v/∂x + v ∂v/∂y", note: "The ∂/∂t part is local; the rest is convective." },
        { id: "types", type: "table", caption: "Which part vanishes", headers: ["Flow", "Local", "Convective"], rows: [["Steady", "0", "Can be non-zero"], ["Uniform", "Can be non-zero", "0"], ["Steady and uniform", "0", "0"]] },
        { id: "ex", type: "example", title: "Worked example", question: "u = 2x, v = −2y. Find the acceleration at (1, 1).", steps: ["aₓ = u ∂u/∂x = 2x × 2 = 4x = 4.", "a_y = v ∂v/∂y = (−2y)(−2) = 4y = 4.", "|a| = √32."], answer: "(4, 4), magnitude ≈ 5.66" },
        { id: "tip", type: "callout", variant: "tip", body: "Steady flow through a nozzle still has acceleration: the fluid speeds up as it moves to a narrower section (convective)." },
      ],
      mcqs: [
        ["EASY", "In steady flow, the local acceleration is", ["zero", "maximum", "equal to the convective acceleration", "constant but non-zero"], "A", "Nothing changes with time at a point.", "Local acceleration"],
        ["EASY", "In uniform flow, the convective acceleration is", ["zero", "maximum", "equal to the local acceleration", "always negative"], "A", "Velocity doesn't change with position.", "Convective acceleration"],
        ["MEDIUM", "For u = 2x, v = −2y, the x-acceleration at (1, 1) is", ["4", "2", "8", "0"], "A", "u ∂u/∂x = 2x × 2.", "Computation"],
        ["MEDIUM", "Steady flow through a converging nozzle has", ["convective acceleration only", "local acceleration only", "no acceleration", "both local and convective acceleration"], "A", "Steady but non-uniform.", "Types of flow"],
        ["HARD", "For u = 2x, v = −2y, the magnitude of acceleration at (1, 1) is about", ["5.66", "4", "8", "2.83"], "A", "√(4² + 4²).", "Computation"],
        ["HARD", "In a 1D uniform flow, u = 3t. The acceleration is", ["3", "0", "3t", "9t"], "A", "∂u/∂t = 3; no convective part.", "Local acceleration"],
      ],
    },
    "Differential equations of continuity and momentum": {
      lesson: [
        { id: "cont", type: "formula", label: "Continuity, incompressible", expression: "∇ · V = ∂u/∂x + ∂v/∂y + ∂w/∂z = 0" },
        { id: "ns", type: "formula", label: "Navier–Stokes (incompressible)", expression: "ρ DV/Dt = −∇p + ρg + μ∇²V", note: "Dropping the viscous term gives Euler's equation." },
        { id: "check", type: "text", heading: "Is a flow possible?", body: "A proposed velocity field is a possible incompressible flow only if it satisfies continuity. To find a missing component, integrate: from ∂v/∂y = −∂u/∂x get v, plus an arbitrary function of x." },
        { id: "ex", type: "example", title: "Worked example", question: "u = x². Find v for incompressible 2D flow.", steps: ["∂v/∂y = −∂u/∂x = −2x.", "v = −2xy + f(x)."], answer: "v = −2xy (taking f = 0)" },
      ],
      mcqs: [
        ["EASY", "For incompressible flow, the continuity equation is", ["∇ · V = 0", "∇ × V = 0", "∇²p = 0", "DV/Dt = 0"], "A", "No net outflow from a point.", "Continuity"],
        ["EASY", "Euler's equation of motion neglects", ["viscosity", "pressure", "gravity", "inertia"], "A", "It is Navier–Stokes without μ∇²V.", "Euler's equation"],
        ["MEDIUM", "If u = 2x in a 2D incompressible flow, a possible v is", ["−2y", "2y", "−2x", "2xy"], "A", "∂v/∂y = −2.", "Continuity"],
        ["MEDIUM", "Does u = x², v = −2xy satisfy incompressible continuity?", ["Yes", "No", "Only at the origin", "Only for x > 0"], "A", "2x − 2x = 0.", "Continuity"],
        ["HARD", "Compared with Euler's equation, the Navier–Stokes equations add", ["viscous terms μ∇²V", "gravity", "the pressure gradient", "compressibility only"], "A", "That is the difference.", "Navier–Stokes"],
        ["HARD", "If u = 3x + y in a 2D incompressible flow, v must be of the form", ["−3y + f(x)", "3y + f(x)", "−3x + f(y)", "−x + f(y)"], "A", "∂v/∂y = −3.", "Continuity"],
      ],
    },
    "Velocity potential": {
      lesson: [
        { id: "phi", type: "text", heading: "Potential and stream functions", body: "Here u = ∂φ/∂x and v = ∂φ/∂y (some books use a minus sign). A velocity potential exists only when the flow is irrotational. A stream function ψ, with u = ∂ψ/∂y and v = −∂ψ/∂x, exists for any 2D incompressible flow." },
        { id: "facts", type: "table", caption: "Facts", headers: ["Fact", "Detail"], rows: [["Lines of constant φ and ψ", "Cross at right angles"], ["Flow between two streamlines", "q = ψ₂ − ψ₁"], ["Incompressible + irrotational", "Both φ and ψ satisfy Laplace's equation"]] },
        { id: "ex", type: "example", title: "Worked example", question: "ψ = 3xy. Find the speed at (1, 1).", steps: ["u = ∂ψ/∂y = 3x = 3.", "v = −∂ψ/∂x = −3y = −3.", "√(9 + 9)."], answer: "≈ 4.24" },
      ],
      mcqs: [
        ["EASY", "A velocity potential exists only for", ["irrotational flow", "rotational flow", "viscous flow", "compressible flow"], "A", "curl ∇φ = 0.", "Potential flow"],
        ["EASY", "A stream function exists for any", ["2D incompressible flow", "3D compressible flow", "irrotational flow only", "turbulent flow only"], "A", "It satisfies continuity identically.", "Stream function"],
        ["MEDIUM", "With φ = x² − y² and u = ∂φ/∂x, the velocity at (1, 2) is", ["(2, −4)", "(2, 4)", "(1, −2)", "(−2, 4)"], "A", "u = 2x, v = −2y.", "Potential flow"],
        ["MEDIUM", "Equipotential lines and streamlines are", ["orthogonal", "parallel", "coincident", "at 45°"], "A", "A standard result.", "Flow nets"],
        ["HARD", "For incompressible, irrotational flow, the velocity potential satisfies", ["Laplace's equation", "the heat equation", "the wave equation", "no particular equation"], "A", "∇ · ∇φ = 0.", "Potential flow"],
        ["HARD", "For ψ = 3xy, the speed at (1, 1) is about", ["4.24", "3", "6", "1.73"], "A", "u = 3, v = −3.", "Stream function"],
      ],
    },
    "Bernoulli's equation": {
      lesson: [
        { id: "eq", type: "formula", label: "Bernoulli's equation", expression: "p/ρg + V²/2g + z = constant along a streamline", note: "Steady, inviscid, incompressible flow." },
        { id: "devices", type: "table", caption: "Applications", headers: ["Device", "Result"], rows: [["Pitot tube", "V = √(2gh)"], ["Orifice from a tank (Torricelli)", "V = √(2gH)"], ["Venturimeter", "Q = Cd A₁A₂ √(2gh) / √(A₁² − A₂²)"]] },
        { id: "lines", type: "text", heading: "Energy and hydraulic grade lines", body: "The energy line plots total head; the hydraulic grade line plots p/ρg + z. They are separated by the velocity head V²/2g." },
        { id: "ex", type: "example", title: "Worked example", question: "Horizontal pipe: V₁ = 2 m/s, V₂ = 4 m/s (water). Find p₁ − p₂.", steps: ["p₁ − p₂ = ½ρ(V₂² − V₁²) = 500 × 12."], answer: "6 kPa" },
      ],
      mcqs: [
        ["EASY", "Bernoulli's equation assumes the flow is", ["steady, inviscid and incompressible, along a streamline", "unsteady and viscous", "compressible only", "turbulent"], "A", "Standard assumptions.", "Assumptions"],
        ["EASY", "A Pitot tube in water shows a head of 0.2 m. The velocity is about", ["1.98 m/s", "3.96 m/s", "0.99 m/s", "4.43 m/s"], "A", "√(2 × 9.81 × 0.2).", "Pitot tube"],
        ["MEDIUM", "Water flows in a horizontal pipe from 2 m/s to 4 m/s. The pressure drop is", ["6 kPa", "12 kPa", "2 kPa", "8 kPa"], "A", "½ × 1000 × (16 − 4).", "Bernoulli"],
        ["MEDIUM", "Water leaves an orifice 5 m below the free surface of a large tank at about", ["9.9 m/s", "5 m/s", "49 m/s", "7 m/s"], "A", "√(2g × 5).", "Torricelli"],
        ["HARD", "An ideal venturimeter has A₁ = 0.02 m², A₂ = 0.01 m² and a head difference of 0.5 m of water. The flow rate is about", ["36 L/s", "18 L/s", "72 L/s", "50 L/s"], "A", "A₁A₂√(2gh)/√(A₁² − A₂²).", "Venturimeter"],
        ["HARD", "The energy line lies above the hydraulic grade line by", ["the velocity head V²/2g", "the pressure head", "the datum head", "the friction loss"], "A", "EL − HGL = V²/2g.", "Grade lines"],
      ],
    },
    "Dimensional analysis": {
      lesson: [
        { id: "pi", type: "text", heading: "Buckingham π theorem", body: "n variables involving m fundamental dimensions combine into n − m independent dimensionless groups. Choose m repeating variables that together contain all the dimensions." },
        { id: "nums", type: "table", caption: "Dimensionless numbers", headers: ["Number", "Ratio", "Model law for"], rows: [["Reynolds ρVL/μ", "Inertia / viscous", "Pipes, submerged bodies"], ["Froude V/√(gL)", "Inertia / gravity", "Ships, spillways, open channels"], ["Mach V/c", "Inertia / elastic", "High-speed gas flow"], ["Weber ρV²L/σ", "Inertia / surface tension", "Droplets, thin films"], ["Euler p/ρV²", "Pressure / inertia", "Pressure-driven flows"]] },
        { id: "froude", type: "formula", label: "Froude scaling (length scale Lr)", expression: "Vr = √Lr,  Qr = Lr^(5/2),  time scale √Lr" },
        { id: "ex", type: "example", title: "Worked example", question: "A 1:25 Froude model has water at 1 m/s. Find the prototype speed.", steps: ["Vr = √25 = 5."], answer: "5 m/s" },
      ],
      mcqs: [
        ["EASY", "The Reynolds number is the ratio of", ["inertia to viscous forces", "inertia to gravity forces", "pressure to inertia", "viscous to surface tension"], "A", "ρVL/μ.", "Reynolds number"],
        ["EASY", "A problem has 7 variables in 3 fundamental dimensions. The number of π groups is", ["4", "3", "7", "10"], "A", "7 − 3.", "Buckingham π"],
        ["MEDIUM", "Ship models are scaled using", ["Froude number", "Reynolds number", "Mach number", "Weber number"], "A", "Wave-making is gravity-driven.", "Model laws"],
        ["MEDIUM", "The Mach number is", ["flow speed / speed of sound", "speed of sound / flow speed", "ρV²/K", "V/√(gL)"], "A", "Definition.", "Mach number"],
        ["HARD", "In a 1:25 Froude model, water moves at 1 m/s. The prototype speed is", ["5 m/s", "25 m/s", "0.2 m/s", "125 m/s"], "A", "√25.", "Froude scaling"],
        ["HARD", "Under Froude similarity with a 1:25 length scale, the discharge scale is", ["3125", "625", "125", "25"], "A", "25^(5/2).", "Froude scaling"],
      ],
    },
    "Viscous flow of incompressible fluids": {
      lesson: [
        { id: "hp", type: "formula", label: "Hagen–Poiseuille (laminar pipe flow)", expression: "Q = π D⁴ Δp / (128 μ L)", note: "Velocity profile is parabolic: V_max = 2 V_avg." },
        { id: "f", type: "formula", label: "Laminar friction factor (Darcy)", expression: "f = 64 / Re  (Re < 2000)" },
        { id: "plates", type: "table", caption: "Parallel plates", headers: ["Case", "Profile"], rows: [["Both fixed, pressure-driven", "Parabolic, u_max = 1.5 u_avg"], ["One moving, no pressure gradient (Couette)", "Linear"]] },
        { id: "shear", type: "text", heading: "Shear in a pipe", body: "In fully developed pipe flow, shear stress varies linearly with radius: zero at the centre, largest at the wall. This holds for laminar and turbulent flow alike." },
        { id: "ex", type: "example", title: "Worked example", question: "Laminar flow at Re = 1000. Find f.", steps: ["64 / 1000."], answer: "0.064" },
      ],
      mcqs: [
        ["EASY", "In laminar pipe flow, the maximum velocity is how many times the average?", ["2", "1.5", "1.2", "4/3"], "A", "Parabolic profile.", "Velocity profile"],
        ["EASY", "The Darcy friction factor for laminar pipe flow is", ["64/Re", "16/Re", "0.316/Re^0.25", "0.02"], "A", "From Hagen–Poiseuille.", "Friction factor"],
        ["MEDIUM", "For laminar flow at Re = 1000, the Darcy friction factor is", ["0.064", "0.016", "0.032", "0.64"], "A", "64/1000.", "Friction factor"],
        ["MEDIUM", "In laminar flow, doubling the pipe diameter (same pressure drop) multiplies the flow rate by", ["16", "4", "8", "2"], "A", "Q ∝ D⁴.", "Hagen–Poiseuille"],
        ["HARD", "For pressure-driven laminar flow between fixed parallel plates, u_max / u_avg is", ["1.5", "2", "1.2", "1"], "A", "Parabolic between plates.", "Parallel plates"],
        ["HARD", "In fully developed pipe flow, the shear stress", ["varies linearly from zero at the centre to a maximum at the wall", "is constant", "is maximum at the centre", "varies parabolically"], "A", "τ = (Δp/L)(r/2).", "Shear stress"],
      ],
    },
    "Boundary layer": {
      lesson: [
        { id: "thick", type: "table", caption: "Flat-plate boundary layer thickness", headers: ["Regime", "δ / x"], rows: [["Laminar (Blasius)", "5 / √Re_x"], ["Turbulent", "0.37 / Re_x^(1/5)"]] },
        { id: "defs", type: "formula", label: "Displacement and momentum thickness", expression: "δ* = ∫ (1 − u/U) dy,  θ = ∫ (u/U)(1 − u/U) dy" },
        { id: "sep", type: "text", heading: "Separation", body: "An adverse pressure gradient (pressure rising downstream) slows the fluid near the wall until it reverses and the boundary layer separates. Transition on a flat plate occurs around Re_x ≈ 5 × 10⁵." },
        { id: "ex", type: "example", title: "Linear profile", question: "For u/U = y/δ, find δ* and θ.", steps: ["δ* = ∫₀^δ (1 − y/δ) dy = δ/2.", "θ = ∫₀^δ (y/δ)(1 − y/δ) dy = δ/6."], answer: "δ/2 and δ/6" },
      ],
      mcqs: [
        ["EASY", "Boundary layer separation is caused by", ["an adverse pressure gradient", "a favourable pressure gradient", "low viscosity", "high temperature"], "A", "Pressure rising downstream.", "Separation"],
        ["EASY", "On a flat plate, transition to turbulence occurs at about Re_x =", ["5 × 10⁵", "2000", "10³", "10⁸"], "A", "Critical Reynolds number for a plate.", "Transition"],
        ["MEDIUM", "The laminar boundary layer thickness grows with distance x as", ["x^(1/2)", "x", "x^(4/5)", "x²"], "A", "δ = 5x/√Re_x ∝ √x.", "Thickness"],
        ["MEDIUM", "At Re_x = 10⁴ (laminar), δ/x is", ["0.05", "0.005", "0.5", "0.0005"], "A", "5/√10⁴.", "Thickness"],
        ["HARD", "For a linear velocity profile u/U = y/δ, the displacement thickness is", ["δ/2", "δ/3", "δ/6", "δ"], "A", "∫(1 − y/δ)dy.", "Displacement thickness"],
        ["HARD", "For the same linear profile, the momentum thickness is", ["δ/6", "δ/2", "δ/3", "δ/8"], "A", "∫(y/δ)(1 − y/δ)dy.", "Momentum thickness"],
      ],
    },
    "Elementary turbulent flow": {
      lesson: [
        { id: "idea", type: "text", heading: "What turbulence changes", body: "Velocity fluctuates randomly about a mean. The fluctuations carry momentum across the flow, adding Reynolds (turbulent) stresses to the viscous stress. The result is a much flatter velocity profile and higher wall friction." },
        { id: "law", type: "table", caption: "Useful results", headers: ["Result", "Formula"], rows: [["1/7th power law", "u/U = (y/R)^(1/7)"], ["Blasius (smooth pipes, Re < 10⁵)", "f = 0.316 / Re^0.25"], ["Fully rough pipes", "f depends only on relative roughness ε/D"]] },
        { id: "sub", type: "text", heading: "Viscous sublayer", body: "Right at the wall a thin layer stays nearly laminar. It thins as Re rises; once roughness pokes through it, the pipe behaves as 'rough'." },
        { id: "ex", type: "example", title: "Worked example", question: "Smooth pipe, Re = 10⁵. Find f by Blasius.", steps: ["Re^0.25 = 17.78.", "0.316 / 17.78."], answer: "≈ 0.0178" },
      ],
      mcqs: [
        ["EASY", "Compared with laminar flow, the turbulent velocity profile in a pipe is", ["flatter", "more peaked", "linear", "the same"], "A", "Mixing evens out the velocity.", "Profiles"],
        ["EASY", "The extra shear stress in turbulent flow comes from", ["Reynolds stresses due to velocity fluctuations", "surface tension", "compressibility", "gravity"], "A", "Momentum carried by eddies.", "Reynolds stresses"],
        ["MEDIUM", "By Blasius's formula, a smooth pipe at Re = 10⁵ has f about", ["0.0178", "0.064", "0.00064", "0.032"], "A", "0.316/10^1.25.", "Friction factor"],
        ["MEDIUM", "The 1/7th power law for turbulent pipe flow is", ["u/U = (y/R)^(1/7)", "u/U = 1 − (r/R)²", "u/U = y/R", "u/U = ln(y/R)/7"], "A", "An empirical fit.", "Profiles"],
        ["HARD", "In fully rough turbulent flow, the friction factor depends on", ["relative roughness only", "Reynolds number only", "both equally", "neither"], "A", "Roughness dominates.", "Friction factor"],
        ["HARD", "As the Reynolds number increases, the laminar (viscous) sublayer", ["gets thinner", "gets thicker", "stays the same", "disappears entirely at Re = 4000"], "A", "Stronger turbulence presses closer to the wall.", "Sublayer"],
      ],
    },
    "Flow through pipes and head losses in pipes, bends and fittings": {
      lesson: [
        { id: "darcy", type: "formula", label: "Darcy–Weisbach", expression: "h_f = f L V² / (2 g D)", note: "For a fixed Q and f: h_f ∝ 1/D⁵." },
        { id: "minor", type: "table", caption: "Minor losses", headers: ["Fitting", "Loss"], rows: [["General fitting or bend", "K V²/2g"], ["Sudden expansion", "(V₁ − V₂)² / 2g"], ["Exit into a reservoir", "V²/2g"], ["Sharp entrance", "0.5 V²/2g"]] },
        { id: "networks", type: "table", caption: "Pipe networks", headers: ["Arrangement", "Rule"], rows: [["Series", "Same Q; head losses add"], ["Parallel", "Same head loss; flows add"]] },
        { id: "ex", type: "example", title: "Worked example", question: "f = 0.02, L = 100 m, D = 0.1 m, V = 2 m/s. Find h_f.", steps: ["0.02 × 100 × 4 / (2 × 9.81 × 0.1)."], answer: "≈ 4.08 m" },
      ],
      mcqs: [
        ["EASY", "The Darcy–Weisbach head loss is", ["fLV²/(2gD)", "fLV/(2gD)", "fLV²/(gD)", "4fLV/(2gD)"], "A", "Standard form with the Darcy f.", "Major losses"],
        ["EASY", "Pipes in parallel have the same", ["head loss", "flow rate", "velocity", "diameter"], "A", "They join the same two points.", "Networks"],
        ["MEDIUM", "f = 0.02, L = 100 m, D = 0.1 m and V = 2 m/s. The friction head loss is about", ["4.08 m", "2.04 m", "8.16 m", "0.41 m"], "A", "0.02 × 100 × 4 / 1.962.", "Major losses"],
        ["MEDIUM", "At a sudden expansion from 4 m/s to 1 m/s, the head loss is about", ["0.46 m", "0.82 m", "0.05 m", "0.76 m"], "A", "(4 − 1)²/(2 × 9.81).", "Minor losses"],
        ["HARD", "For the same flow rate and friction factor, halving the pipe diameter multiplies the friction loss by", ["32", "16", "8", "4"], "A", "h_f ∝ 1/D⁵.", "Major losses"],
        ["HARD", "The loss at the exit of a pipe into a large reservoir is", ["V²/2g", "0.5 V²/2g", "zero", "2V²/2g"], "A", "All the kinetic energy is lost.", "Minor losses"],
      ],
    },
    "One-dimensional compressible flow": {
      lesson: [
        { id: "c", type: "formula", label: "Speed of sound (ideal gas)", expression: "c = √(γ R T)", note: "Air at 300 K: about 347 m/s." },
        { id: "stag", type: "formula", label: "Stagnation temperature", expression: "T₀ = T (1 + (γ − 1)/2 · M²)", note: "Pressure: p₀/p = (T₀/T)^(γ/(γ−1)) for isentropic flow." },
        { id: "regimes", type: "table", caption: "Regimes", headers: ["Mach", "Flow"], rows: [["< 0.3", "Effectively incompressible"], ["< 1", "Subsonic"], ["≈ 1", "Transonic"], ["> 1", "Supersonic; Mach angle sin⁻¹(1/M)"]] },
        { id: "shock", type: "text", heading: "Normal shock", body: "A normal shock turns supersonic flow into subsonic flow. It is adiabatic, so the stagnation temperature is unchanged, but it is irreversible: entropy rises and stagnation pressure falls." },
        { id: "ex", type: "example", title: "Worked example", question: "Air at 300 K moves at M = 2. Find T₀.", steps: ["300 × (1 + 0.2 × 4)."], answer: "540 K" },
      ],
      mcqs: [
        ["EASY", "The speed of sound in air at 300 K (γ = 1.4, R = 287 J/kg·K) is about", ["347 m/s", "300 m/s", "331 m/s", "400 m/s"], "A", "√(1.4 × 287 × 300).", "Speed of sound"],
        ["EASY", "Across a normal shock, the flow changes from supersonic to", ["subsonic", "hypersonic", "sonic exactly", "supersonic at higher Mach"], "A", "That is what a normal shock does.", "Normal shocks"],
        ["MEDIUM", "Air at 300 K flows at M = 2. Its stagnation temperature is", ["540 K", "420 K", "600 K", "360 K"], "A", "300(1 + 0.2 × 4).", "Stagnation properties"],
        ["MEDIUM", "Compressibility effects are usually ignored below a Mach number of about", ["0.3", "0.8", "1", "0.05"], "A", "Density changes stay under about 5%.", "Regimes"],
        ["HARD", "Across a normal shock, the stagnation temperature ___ and the stagnation pressure ___.", ["stays the same; decreases", "increases; increases", "decreases; stays the same", "stays the same; increases"], "A", "Adiabatic but irreversible.", "Normal shocks"],
        ["HARD", "The Mach angle for M = 2 is", ["30°", "60°", "45°", "26.6°"], "A", "sin⁻¹(1/2).", "Mach waves"],
      ],
    },
    "Flow through converging and converging-diverging nozzles": {
      lesson: [
        { id: "area", type: "formula", label: "Area–velocity relation", expression: "dA/A = (M² − 1) dV/V", note: "Subsonic: a converging duct accelerates the flow. Supersonic: a diverging duct accelerates it." },
        { id: "choke", type: "text", heading: "Choking", body: "A converging nozzle can at most reach M = 1 at its exit. Once the exit is sonic, lowering the back pressure further does not increase the mass flow: the nozzle is choked. Supersonic flow needs a converging–diverging nozzle with M = 1 at the throat." },
        { id: "crit", type: "formula", label: "Critical ratios", expression: "p*/p₀ = (2/(γ + 1))^(γ/(γ−1)),  T*/T₀ = 2/(γ + 1)", note: "Air (γ = 1.4): 0.528 and 0.833. Superheated steam (n = 1.3): about 0.546." },
        { id: "ex", type: "example", title: "Worked example", question: "Critical pressure ratio for superheated steam, n = 1.3.", steps: ["(2/2.3)^(1.3/0.3) = 0.8696^4.333."], answer: "≈ 0.546" },
      ],
      mcqs: [
        ["EASY", "To accelerate a subsonic flow, the duct must", ["converge", "diverge", "have constant area", "first diverge, then converge"], "A", "M < 1 in the area–velocity relation.", "Area–velocity"],
        ["EASY", "The highest Mach number possible at the exit of a converging nozzle is", ["1", "0.5", "2", "unlimited"], "A", "Sonic at most.", "Choking"],
        ["MEDIUM", "The critical pressure ratio for air (γ = 1.4) is about", ["0.528", "0.833", "0.634", "0.5"], "A", "(2/2.4)^3.5.", "Critical ratios"],
        ["MEDIUM", "Once a converging nozzle is choked, further lowering the back pressure", ["does not increase the mass flow", "increases the mass flow", "decreases the mass flow", "unchokes it"], "A", "Downstream changes can't travel upstream past the sonic exit.", "Choking"],
        ["HARD", "For air, the critical temperature ratio T*/T₀ is about", ["0.833", "0.528", "0.634", "0.9"], "A", "2/(γ + 1).", "Critical ratios"],
        ["HARD", "For superheated steam (n = 1.3), the critical pressure ratio is about", ["0.546", "0.528", "0.577", "0.6"], "A", "(2/2.3)^(1.3/0.3).", "Critical ratios"],
      ],
    },
  },

  "Heat Transfer": {
    "Modes of heat transfer": {
      lesson: [
        { id: "modes", type: "table", caption: "The three modes", headers: ["Mode", "Law", "Needs a medium?"], rows: [["Conduction", "Fourier: q = −kA dT/dx", "Yes"], ["Convection", "Newton: q = hA (Ts − T∞)", "Yes (moving fluid)"], ["Radiation", "q = εσA T⁴", "No"]] },
        { id: "k", type: "text", heading: "Thermal conductivity", body: "Metals conduct best (copper ≈ 400 W/m·K), then non-metal solids, liquids (water ≈ 0.6), and gases (air ≈ 0.026). Convection coefficients h are in W/m²·K." },
        { id: "ex", type: "example", title: "Worked example", question: "A wall 0.2 m thick with k = 1 W/m·K, area 10 m², has a 40 K temperature difference. Find the heat flow.", steps: ["q = kAΔT/L = 1 × 10 × 40 / 0.2."], answer: "2000 W" },
      ],
      mcqs: [
        ["EASY", "Fourier's law describes", ["conduction", "convection", "radiation", "boiling"], "A", "q = −kA dT/dx.", "Modes"],
        ["EASY", "Which mode of heat transfer needs no medium?", ["Radiation", "Conduction", "Convection", "None"], "A", "Electromagnetic waves travel through vacuum.", "Modes"],
        ["MEDIUM", "A 0.2 m wall (k = 1 W/m·K, A = 10 m²) has a 40 K temperature difference across it. The heat flow is", ["2000 W", "200 W", "80 W", "8000 W"], "A", "kAΔT/L.", "Conduction"],
        ["MEDIUM", "h = 20 W/m²·K, A = 2 m² and ΔT = 50 K. The convective heat transfer is", ["2000 W", "1000 W", "500 W", "200 W"], "A", "hAΔT.", "Convection"],
        ["HARD", "Which has the highest thermal conductivity?", ["Copper", "Water", "Air", "Glass"], "A", "Metals conduct by free electrons.", "Conductivity"],
        ["HARD", "The SI unit of the convective heat transfer coefficient is", ["W/m²·K", "W/m·K", "J/kg·K", "W/K"], "A", "From q = hAΔT.", "Units"],
      ],
    },
    "One-dimensional conduction and the electrical analogy": {
      lesson: [
        { id: "r", type: "table", caption: "Thermal resistances", headers: ["Element", "R"], rows: [["Plane wall", "L / (kA)"], ["Convection", "1 / (hA)"], ["Cylinder", "ln(r₂/r₁) / (2πkL)"], ["Sphere", "(r₂ − r₁) / (4πk r₁ r₂)"]] },
        { id: "analogy", type: "text", heading: "Electrical analogy", body: "Heat flow = temperature difference / total resistance, like I = V/R. Layers in series add their resistances; parallel paths combine like parallel resistors." },
        { id: "crit", type: "formula", label: "Critical radius of insulation", expression: "Cylinder: r_c = k/h;  sphere: r_c = 2k/h", note: "Below r_c, adding insulation increases heat loss." },
        { id: "ex", type: "example", title: "Composite wall", question: "Layers 0.1 m (k = 1) and 0.2 m (k = 0.5), A = 1 m², ΔT = 100 K. Find q.", steps: ["R = 0.1/1 + 0.2/0.5 = 0.5 K/W.", "q = 100/0.5."], answer: "200 W" },
      ],
      mcqs: [
        ["EASY", "The thermal resistance of a plane wall is", ["L/(kA)", "kA/L", "1/(hA)", "L/k"], "A", "From Fourier's law.", "Resistance"],
        ["EASY", "Thermal resistances in series", ["add", "combine as reciprocals", "multiply", "cancel"], "A", "Like electrical resistors.", "Analogy"],
        ["MEDIUM", "Insulation with k = 0.2 W/m·K on a pipe with h = 10 W/m²·K has a critical radius of", ["20 mm", "2 mm", "50 mm", "200 mm"], "A", "k/h = 0.02 m.", "Critical radius"],
        ["MEDIUM", "A composite wall has 0.1 m (k = 1) and 0.2 m (k = 0.5) layers, A = 1 m², ΔT = 100 K. The heat flow is", ["200 W", "100 W", "333 W", "500 W"], "A", "R = 0.1 + 0.4.", "Composite walls"],
        ["HARD", "Adding insulation to a thin pipe whose radius is below the critical radius", ["increases the heat loss", "decreases the heat loss", "has no effect", "stops all heat loss"], "A", "Surface area grows faster than resistance.", "Critical radius"],
        ["HARD", "A cylinder with r₁ = 0.1 m, r₂ = 0.2 m, k = 1 W/m·K, L = 1 m has a 100 K difference across it. The heat flow is about", ["906 W", "628 W", "453 W", "1813 W"], "A", "2π × 100 / ln 2.", "Cylinders"],
      ],
    },
    "Heat transfer through fins": {
      lesson: [
        { id: "m", type: "formula", label: "Fin parameter", expression: "m = √(hP / kA)", note: "Pin fin of diameter d: P/A = 4/d." },
        { id: "q", type: "table", caption: "Fin heat transfer (θ₀ = base excess temperature)", headers: ["Fin", "q"], rows: [["Very long", "√(hPkA) θ₀"], ["Insulated tip", "√(hPkA) θ₀ tanh(mL)"]] },
        { id: "eff", type: "formula", label: "Efficiency (insulated tip)", expression: "η = tanh(mL) / (mL)", note: "Effectiveness = q_fin / (hAθ₀); fins are worth adding when it is well above 1 (≥ 2 in practice)." },
        { id: "where", type: "callout", variant: "tip", body: "Fins pay off on the side with the low heat transfer coefficient, usually the gas side, and work best when made of high-k material." },
        { id: "ex", type: "example", title: "Worked example", question: "Long pin fin: h = 10, P = 0.1 m, k = 100, A = 10⁻⁴ m², θ₀ = 100 K. Find q.", steps: ["√(hPkA) = √(10 × 0.1 × 100 × 10⁻⁴) = 0.1.", "q = 0.1 × 100."], answer: "10 W" },
      ],
      mcqs: [
        ["EASY", "The efficiency of a fin with an insulated tip is", ["tanh(mL)/(mL)", "mL/tanh(mL)", "tanh(mL)", "1 − e^(−mL)"], "A", "Actual / ideal (whole fin at base temperature).", "Fin efficiency"],
        ["EASY", "Fins are most useful on the side where the heat transfer coefficient is", ["low", "high", "infinite", "irrelevant"], "A", "That is where the resistance is largest.", "Fin use"],
        ["MEDIUM", "A pin fin (d = 10 mm, k = 200 W/m·K, h = 25 W/m²·K) has m equal to about", ["7.07 m⁻¹", "50 m⁻¹", "0.71 m⁻¹", "22.4 m⁻¹"], "A", "√(4h/(kd)) = √50.", "Fin parameter"],
        ["MEDIUM", "A fin with mL = 1 (insulated tip) has an efficiency of about", ["76%", "63%", "100%", "50%"], "A", "tanh 1 ≈ 0.762.", "Fin efficiency"],
        ["HARD", "A very long fin has h = 10, P = 0.1 m, k = 100, A = 10⁻⁴ m² and θ₀ = 100 K. It dissipates", ["10 W", "1 W", "100 W", "0.1 W"], "A", "√(hPkA) θ₀ = 0.1 × 100.", "Fin heat transfer"],
        ["HARD", "A fin is worth adding only if its effectiveness is", ["greater than 1 (practically at least 2)", "less than 1", "exactly 1", "zero"], "A", "Otherwise it insulates rather than helps.", "Effectiveness"],
      ],
    },
    "Unsteady heat conduction": {
      lesson: [
        { id: "nums", type: "table", caption: "Governing numbers", headers: ["Number", "Definition", "Meaning"], rows: [["Biot, Bi", "h Lc / k", "Internal / surface resistance"], ["Fourier, Fo", "α t / Lc²", "Dimensionless time"], ["Diffusivity, α", "k / (ρ c)", "How fast temperature spreads"]] },
        { id: "methods", type: "table", caption: "Which method", headers: ["Situation", "Method"], rows: [["Bi < 0.1", "Lumped capacitance"], ["Bi > 0.1, slab/cylinder/sphere", "Heisler (one-term) charts"], ["Thick body, short time", "Semi-infinite solid"]] },
        { id: "pen", type: "text", heading: "Penetration depth", body: "In a semi-infinite solid, a surface temperature change is felt to a depth that grows as √(αt): four times the time, twice the depth." },
        { id: "ex", type: "example", title: "Worked example", question: "k = 40 W/m·K, ρ = 8000 kg/m³, c = 500 J/kg·K. Find α.", steps: ["40 / (8000 × 500)."], answer: "10⁻⁵ m²/s" },
      ],
      mcqs: [
        ["EASY", "The Biot number is", ["h Lc / k", "k / (h Lc)", "α t / L²", "h L / k_fluid"], "A", "Uses the solid's conductivity.", "Biot number"],
        ["EASY", "The Fourier number is", ["α t / L²", "h L / k", "ν / α", "k / (ρc)"], "A", "Dimensionless time.", "Fourier number"],
        ["MEDIUM", "Thermal diffusivity is", ["k / (ρ c)", "ρ c / k", "k ρ / c", "h / k"], "A", "Definition.", "Diffusivity"],
        ["MEDIUM", "Heisler charts are used when", ["Bi > 0.1", "Bi < 0.1", "Fo = 0", "the body is a gas"], "A", "Internal gradients matter.", "Methods"],
        ["HARD", "k = 40 W/m·K, ρ = 8000 kg/m³ and c = 500 J/kg·K. The thermal diffusivity is", ["10⁻⁵ m²/s", "10⁻⁴ m²/s", "10⁻⁶ m²/s", "10⁻³ m²/s"], "A", "40 / 4 × 10⁶.", "Diffusivity"],
        ["HARD", "In a semi-infinite solid, the penetration depth of a surface temperature change grows as", ["√(αt)", "αt", "α/t", "t²"], "A", "Diffusion length.", "Semi-infinite solids"],
      ],
    },
    "Lumped parameter system": {
      lesson: [
        { id: "valid", type: "text", heading: "When it applies", body: "If Bi = hLc/k < 0.1, the body's temperature is nearly uniform at every instant and only time matters. Lc = V/A: L/2 for a slab cooled on both faces, r/2 for a long cylinder, r/3 for a sphere." },
        { id: "eq", type: "formula", label: "Temperature history", expression: "(T − T∞)/(Ti − T∞) = exp(−t/τ),  τ = ρVc/(hA)" },
        { id: "fact", type: "callout", variant: "tip", body: "After one time constant, the temperature difference falls to 36.8% (e⁻¹) of its initial value; to 10% after 2.3 τ." },
        { id: "ex", type: "example", title: "Worked example", question: "Copper sphere, d = 10 mm, ρ = 8900, c = 385, h = 50. Find τ.", steps: ["V/A = r/3 = 0.005/3 m.", "τ = 8900 × 385 × 0.001667 / 50."], answer: "≈ 114 s" },
      ],
      mcqs: [
        ["EASY", "The lumped capacitance method is valid when", ["Bi < 0.1", "Bi > 1", "Fo < 0.2", "Re < 2000"], "A", "Internal resistance is negligible.", "Validity"],
        ["EASY", "The characteristic length V/A of a sphere of radius r is", ["r/3", "r/2", "r", "2r"], "A", "(4πr³/3)/(4πr²).", "Characteristic length"],
        ["MEDIUM", "The time constant of a lumped body is", ["ρVc/(hA)", "hA/(ρVc)", "k/(hL)", "ρc/h"], "A", "Thermal capacity × resistance.", "Time constant"],
        ["MEDIUM", "After one time constant, (T − T∞)/(Ti − T∞) equals about", ["0.368", "0.632", "0.5", "0.1"], "A", "e⁻¹.", "Time constant"],
        ["HARD", "A copper sphere (d = 10 mm, ρ = 8900 kg/m³, c = 385 J/kg·K) is cooled with h = 50 W/m²·K. Its time constant is about", ["114 s", "57 s", "343 s", "11 s"], "A", "ρc(r/3)/h.", "Time constant"],
        ["HARD", "A lumped body reaches 10% of its initial temperature difference after", ["2.3 τ", "τ", "10 τ", "0.1 τ"], "A", "ln 10 ≈ 2.303.", "Time constant"],
      ],
    },
    "Thermal boundary layer": {
      lesson: [
        { id: "pr", type: "formula", label: "Prandtl number", expression: "Pr = ν/α = μ cp / k" },
        { id: "ratio", type: "formula", label: "Thermal vs velocity boundary layer (laminar)", expression: "δt / δ ≈ Pr^(−1/3)" },
        { id: "fluids", type: "table", caption: "Typical Prandtl numbers", headers: ["Fluid", "Pr", "Thermal layer"], rows: [["Liquid metals", "≪ 1", "Much thicker than δ"], ["Gases (air)", "≈ 0.7", "Similar to δ"], ["Water", "≈ 1–7", "Thinner"], ["Oils", "≫ 1", "Much thinner"]] },
        { id: "ex", type: "example", title: "Worked example", question: "Pr = 8. Estimate δt/δ.", steps: ["8^(−1/3) = 1/2."], answer: "0.5" },
      ],
      mcqs: [
        ["EASY", "The Prandtl number is", ["μ cp / k", "hL / k", "ρVL/μ", "k / (ρ c)"], "A", "Momentum diffusivity / thermal diffusivity.", "Prandtl number"],
        ["EASY", "When Pr = 1, the thermal and velocity boundary layers are", ["equally thick", "very different", "both zero", "undefined"], "A", "Momentum and heat diffuse equally.", "Prandtl number"],
        ["MEDIUM", "For oils (Pr ≫ 1), the thermal boundary layer is", ["much thinner than the velocity boundary layer", "much thicker", "the same thickness", "absent"], "A", "Heat diffuses slowly compared with momentum.", "Fluids"],
        ["MEDIUM", "For liquid metals (Pr ≪ 1), the thermal boundary layer is", ["much thicker than the velocity boundary layer", "much thinner", "the same", "zero"], "A", "Very high thermal diffusivity.", "Fluids"],
        ["HARD", "For Pr = 8 in laminar flow, δt/δ is about", ["0.5", "2", "8", "0.125"], "A", "Pr^(−1/3).", "Thickness ratio"],
        ["HARD", "The Prandtl number of air at room temperature is about", ["0.7", "7", "0.01", "100"], "A", "A standard value.", "Fluids"],
      ],
    },
    "Dimensionless numbers in free and forced convection": {
      lesson: [
        { id: "nums", type: "table", caption: "Convection numbers", headers: ["Number", "Definition", "Meaning"], rows: [["Nusselt, Nu", "h L / k_fluid", "Convective / conductive heat transfer"], ["Reynolds, Re", "ρ V L / μ", "Forced flow"], ["Grashof, Gr", "g β ΔT L³ / ν²", "Buoyancy / viscous"], ["Rayleigh, Ra", "Gr × Pr", "Free-convection driver"], ["Stanton, St", "Nu / (Re Pr)", "Heat transfer / heat capacity of flow"]] },
        { id: "forms", type: "table", caption: "Correlation forms", headers: ["Convection", "Nu = f(…)"], rows: [["Forced", "Re, Pr"], ["Free (natural)", "Gr, Pr (or Ra)"]] },
        { id: "ex", type: "example", title: "Worked example", question: "Nu = 100 for air (k = 0.03 W/m·K) over L = 0.5 m. Find h.", steps: ["h = Nu k / L = 100 × 0.03 / 0.5."], answer: "6 W/m²·K" },
      ],
      mcqs: [
        ["EASY", "The Nusselt number is", ["h L / k", "k / (h L)", "μ cp / k", "ρVL/μ"], "A", "Uses the fluid's conductivity.", "Nusselt number"],
        ["EASY", "Free convection correlations depend on", ["Grashof and Prandtl numbers", "Reynolds and Prandtl", "Mach and Reynolds", "Biot and Fourier"], "A", "Buoyancy drives the flow.", "Free convection"],
        ["MEDIUM", "The Rayleigh number equals", ["Gr × Pr", "Re × Pr", "Nu / Pr", "Gr / Re²"], "A", "Definition.", "Rayleigh number"],
        ["MEDIUM", "Nu = 100, k = 0.03 W/m·K and L = 0.5 m. The heat transfer coefficient is", ["6 W/m²·K", "1.5 W/m²·K", "60 W/m²·K", "0.15 W/m²·K"], "A", "Nu k / L.", "Nusselt number"],
        ["HARD", "The Grashof number represents the ratio of", ["buoyancy to viscous forces", "inertia to viscous forces", "momentum to thermal diffusivity", "convection to conduction"], "A", "Plays the role of Re² in free convection.", "Grashof number"],
        ["HARD", "The Stanton number is", ["Nu / (Re Pr)", "Re Pr / Nu", "Nu Pr / Re", "Gr / Re²"], "A", "h / (ρ V cp).", "Stanton number"],
      ],
    },
    "Correlations for flow over flat plates and through pipes": {
      lesson: [
        { id: "plate", type: "table", caption: "Flat plate", headers: ["Flow", "Local Nu_x", "Average Nu_L"], rows: [["Laminar", "0.332 Re_x^½ Pr^⅓", "0.664 Re_L^½ Pr^⅓ (twice local at L)"], ["Turbulent", "0.0296 Re_x^0.8 Pr^⅓", "0.037 Re_L^0.8 Pr^⅓"]] },
        { id: "pipe", type: "table", caption: "Pipes", headers: ["Flow", "Nu"], rows: [["Laminar, fully developed, constant wall temperature", "3.66"], ["Laminar, fully developed, constant heat flux", "4.36"], ["Turbulent (Dittus–Boelter)", "0.023 Re^0.8 Pr^n; n = 0.4 heating, 0.3 cooling"]] },
        { id: "ex", type: "example", title: "Worked example", question: "Dittus–Boelter with Re = 10 000, Pr = 1, fluid heated.", steps: ["0.023 × 10 000^0.8 = 0.023 × 1585."], answer: "Nu ≈ 36.5" },
        { id: "trap", type: "callout", variant: "trap", body: "In Dittus–Boelter, n = 0.4 when the fluid is being heated and 0.3 when it is being cooled, not the other way round." },
      ],
      mcqs: [
        ["EASY", "For fully developed laminar pipe flow with constant wall temperature, Nu is", ["3.66", "4.36", "0.664", "64"], "A", "Standard value.", "Pipes"],
        ["EASY", "In the Dittus–Boelter correlation, the exponent of Re is", ["0.8", "0.5", "0.4", "1"], "A", "Nu = 0.023 Re^0.8 Pr^n.", "Pipes"],
        ["MEDIUM", "For fully developed laminar pipe flow with constant heat flux, Nu is", ["4.36", "3.66", "8", "1"], "A", "Standard value.", "Pipes"],
        ["MEDIUM", "For laminar flow over a flat plate, the average Nusselt number over length L is", ["twice the local value at L", "equal to the local value at L", "half the local value at L", "four times it"], "A", "0.664 vs 0.332.", "Flat plates"],
        ["HARD", "By Dittus–Boelter, Re = 10 000 and Pr = 1 (heating) give Nu of about", ["36.5", "23", "100", "3.66"], "A", "0.023 × 10^3.2.", "Pipes"],
        ["HARD", "In Dittus–Boelter, the Prandtl exponent for a fluid being heated is", ["0.4", "0.3", "0.33", "0.8"], "A", "0.3 when cooled.", "Pipes"],
      ],
    },
    "Boiling and condensation": {
      lesson: [
        { id: "curve", type: "table", caption: "Pool boiling curve (rising wall superheat)", headers: ["Regime", "Feature"], rows: [["Natural convection", "No bubbles yet"], ["Nucleate boiling", "Bubbles at sites; very high h; ends at the critical heat flux"], ["Transition boiling", "Unstable; heat flux falls"], ["Film boiling", "Vapour blanket; minimum at the Leidenfrost point"]] },
        { id: "chf", type: "text", heading: "Burnout", body: "With an electric heater (heat flux fixed), exceeding the critical heat flux sends the surface straight into film boiling at a much higher temperature, which can melt it." },
        { id: "cond", type: "table", caption: "Condensation", headers: ["Type", "Heat transfer"], rows: [["Dropwise", "Much higher h (drops leave bare wall)"], ["Filmwise", "Lower h; the usual design case"], ["Nusselt film theory", "Average h ∝ L^(−1/4) on a vertical plate"]] },
      ],
      mcqs: [
        ["EASY", "The highest boiling heat transfer coefficients occur in", ["nucleate boiling", "film boiling", "natural convection", "transition boiling"], "A", "Bubbles stir the liquid at the wall.", "Boiling regimes"],
        ["EASY", "Compared with filmwise condensation, dropwise condensation gives", ["a higher heat transfer coefficient", "a lower one", "the same", "no heat transfer"], "A", "Bare wall between drops.", "Condensation"],
        ["MEDIUM", "The maximum heat flux on the pool boiling curve is called the", ["critical heat flux", "Leidenfrost point", "onset of nucleate boiling", "saturation point"], "A", "End of nucleate boiling.", "Boiling regimes"],
        ["MEDIUM", "The Leidenfrost point marks", ["the minimum heat flux in film boiling", "the maximum heat flux", "the onset of bubbles", "the dew point"], "A", "Bottom of the film boiling curve.", "Boiling regimes"],
        ["HARD", "In Nusselt's theory of film condensation on a vertical plate, the average h varies with plate height L as", ["L^(−1/4)", "L^(1/4)", "L^(−1/2)", "L"], "A", "The film thickens down the plate.", "Condensation"],
        ["HARD", "If a heat-flux-controlled heater exceeds the critical heat flux, its surface temperature", ["jumps sharply (burnout)", "drops", "stays the same", "oscillates gently"], "A", "It jumps to film boiling.", "Burnout"],
      ],
    },
    "Effect of turbulence": {
      lesson: [
        { id: "idea", type: "text", heading: "Why turbulence helps", body: "Eddies carry hot and cold fluid across the flow far faster than molecular conduction. The temperature drop is squeezed into a thin viscous sublayer at the wall, giving a steep gradient and a high heat transfer coefficient." },
        { id: "scale", type: "formula", label: "Scaling in turbulent forced convection", expression: "h ∝ V^0.8", note: "Doubling velocity raises h by about 1.74 times." },
        { id: "cost", type: "callout", variant: "trap", title: "The price", body: "Turbulence also raises friction, so pressure drop and pumping power go up much faster than heat transfer." },
        { id: "entry", type: "text", heading: "Entry length", body: "Turbulent flow develops in about 10 diameters, far shorter than laminar flow, so fully developed correlations apply sooner." },
      ],
      mcqs: [
        ["EASY", "Turbulence generally ___ the convective heat transfer coefficient.", ["increases", "decreases", "does not change", "halves"], "A", "Better mixing.", "Effect"],
        ["EASY", "Turbulence improves heat transfer mainly through", ["enhanced mixing by eddies", "radiation", "lower fluid temperature", "higher viscosity"], "A", "Eddy diffusivity.", "Mechanism"],
        ["MEDIUM", "In turbulent forced convection (h ∝ V^0.8), doubling the velocity multiplies h by about", ["1.74", "2", "1.41", "4"], "A", "2^0.8.", "Scaling"],
        ["MEDIUM", "Compared with laminar flow, the thermal entry length in turbulent pipe flow is", ["shorter", "longer", "the same", "infinite"], "A", "About 10 diameters.", "Entry length"],
        ["HARD", "In turbulent flow, the temperature profile near the wall is", ["very steep across a thin sublayer", "linear across the whole pipe", "flat at the wall", "parabolic"], "A", "Most of the resistance is in the sublayer.", "Profiles"],
        ["HARD", "The main penalty for promoting turbulence to improve heat transfer is", ["higher pressure drop and pumping power", "lower heat transfer", "higher radiation loss", "lower fluid velocity"], "A", "Friction rises too.", "Trade-off"],
      ],
    },
    "Heat exchangers: LMTD and NTU methods": {
      lesson: [
        { id: "lmtd", type: "formula", label: "LMTD method", expression: "q = U A ΔT_lm,  ΔT_lm = (ΔT₁ − ΔT₂) / ln(ΔT₁/ΔT₂)", note: "For the same end temperatures, counterflow has the larger LMTD." },
        { id: "ntu", type: "formula", label: "ε–NTU method", expression: "NTU = UA / C_min,  ε = q / [C_min (T_h,in − T_c,in)]" },
        { id: "eps", type: "table", caption: "Effectiveness formulas", headers: ["Case", "ε"], rows: [["C_r = 0 (condenser, evaporator)", "1 − e^(−NTU)"], ["Counterflow, C_r = 1", "NTU / (1 + NTU)"], ["Parallel flow, C_r = 1", "(1 − e^(−2NTU)) / 2"]] },
        { id: "ex", type: "example", title: "Worked example", question: "End temperature differences 60 K and 20 K. Find LMTD.", steps: ["(60 − 20) / ln 3."], answer: "≈ 36.4 K" },
        { id: "tip", type: "callout", variant: "tip", body: "Use LMTD when all four temperatures are known; use ε–NTU when outlet temperatures are unknown." },
      ],
      mcqs: [
        ["EASY", "The log-mean temperature difference is", ["(ΔT₁ − ΔT₂)/ln(ΔT₁/ΔT₂)", "(ΔT₁ + ΔT₂)/2", "√(ΔT₁ΔT₂)", "ΔT₁ − ΔT₂"], "A", "Definition.", "LMTD"],
        ["EASY", "For the same inlet and outlet temperatures, the LMTD of a counterflow exchanger is", ["at least as large as that of parallel flow", "smaller than parallel flow", "always zero", "the same as the arithmetic mean"], "A", "Counterflow is more effective.", "Flow arrangement"],
        ["MEDIUM", "With ΔT₁ = 60 K and ΔT₂ = 20 K, the LMTD is about", ["36.4 K", "40 K", "34.6 K", "20 K"], "A", "40 / ln 3.", "LMTD"],
        ["MEDIUM", "The number of transfer units is", ["UA / C_min", "C_min / UA", "UA / C_max", "q / UA"], "A", "Definition.", "NTU"],
        ["HARD", "For a condenser (C_r = 0) with NTU = 1, the effectiveness is about", ["0.632", "0.5", "0.368", "1"], "A", "1 − e⁻¹.", "Effectiveness"],
        ["HARD", "A counterflow exchanger with C_r = 1 and NTU = 2 has an effectiveness of", ["2/3", "1/2", "0.86", "0.43"], "A", "NTU/(1 + NTU).", "Effectiveness"],
      ],
    },
    "Radiation: Stefan–Boltzmann and Wien's laws, black and grey surfaces": {
      lesson: [
        { id: "sb", type: "formula", label: "Stefan–Boltzmann law", expression: "E_b = σ T⁴,  σ = 5.67 × 10⁻⁸ W/m²·K⁴", note: "A grey surface emits E = ε σ T⁴." },
        { id: "wien", type: "formula", label: "Wien's displacement law", expression: "λ_max T = 2898 μm·K" },
        { id: "terms", type: "table", caption: "Surfaces", headers: ["Term", "Meaning"], rows: [["Black body", "Absorbs all radiation; emits the most at any T"], ["Grey body", "Emissivity the same at all wavelengths (ε < 1)"], ["Kirchhoff's law", "α = ε at thermal equilibrium"], ["α + ρ + τ = 1", "Absorbed + reflected + transmitted"]] },
        { id: "ex", type: "example", title: "Worked example", question: "The Sun's surface is about 5800 K. Find λ_max.", steps: ["2898 / 5800."], answer: "≈ 0.5 μm (visible light)" },
      ],
      mcqs: [
        ["EASY", "The emissive power of a black body is proportional to", ["T⁴", "T", "T²", "T³"], "A", "Stefan–Boltzmann law.", "Stefan–Boltzmann"],
        ["EASY", "Wien's displacement constant is about", ["2898 μm·K", "5.67 μm·K", "3.14 μm·K", "1000 μm·K"], "A", "λ_max T.", "Wien's law"],
        ["MEDIUM", "For a black body at 5800 K, the peak wavelength is about", ["0.5 μm", "5 μm", "2.9 μm", "10 μm"], "A", "2898/5800.", "Wien's law"],
        ["MEDIUM", "If the absolute temperature of a black body doubles, its emissive power becomes", ["16 times", "2 times", "4 times", "8 times"], "A", "2⁴.", "Stefan–Boltzmann"],
        ["HARD", "Kirchhoff's law of radiation states that, at thermal equilibrium,", ["absorptivity equals emissivity", "reflectivity equals emissivity", "transmissivity is zero", "emissivity is 1"], "A", "α = ε.", "Kirchhoff's law"],
        ["HARD", "The emissive power of a black body at 1000 K is about", ["56.7 kW/m²", "5.67 kW/m²", "567 kW/m²", "0.567 kW/m²"], "A", "5.67 × 10⁻⁸ × 10¹².", "Stefan–Boltzmann"],
      ],
    },
    "View factors and radiation network analysis": {
      lesson: [
        { id: "rules", type: "table", caption: "View factor rules", headers: ["Rule", "Statement"], rows: [["Reciprocity", "A₁F₁₂ = A₂F₂₁"], ["Summation", "Σ F₁ⱼ = 1 over an enclosure"], ["Flat or convex surface", "F₁₁ = 0"], ["Small body inside an enclosure", "F_body→enclosure = 1"]] },
        { id: "net", type: "text", heading: "Radiation network", body: "Each grey surface has a surface resistance (1 − ε)/(εA) and each pair a space resistance 1/(A₁F₁₂). Net exchange = (E_b1 − E_b2) / total resistance." },
        { id: "plates", type: "formula", label: "Two large parallel plates", expression: "q/A = σ(T₁⁴ − T₂⁴) / (1/ε₁ + 1/ε₂ − 1)", note: "One shield with the same emissivities on all faces halves the heat transfer." },
        { id: "ex", type: "example", title: "Worked example", question: "A small sphere (r = 1) sits inside a sphere of r = 2. Find F₂₁.", steps: ["F₁₂ = 1.", "F₂₁ = A₁/A₂ = 1/4."], answer: "0.25" },
      ],
      mcqs: [
        ["EASY", "The view factor of a flat surface to itself is", ["0", "1", "0.5", "undefined"], "A", "It cannot see itself.", "View factors"],
        ["EASY", "The reciprocity relation is", ["A₁F₁₂ = A₂F₂₁", "F₁₂ = F₂₁", "F₁₂ + F₂₁ = 1", "A₁F₂₁ = A₂F₁₂"], "A", "Standard rule.", "View factors"],
        ["MEDIUM", "A sphere of radius 1 is inside a concentric sphere of radius 2. The view factor from the outer to the inner sphere is", ["0.25", "0.5", "1", "0.75"], "A", "A₁/A₂.", "View factors"],
        ["MEDIUM", "A hemisphere sits over a flat disc of the same radius. The view factor from the hemisphere to the disc is", ["0.5", "1", "0.25", "0"], "A", "Reciprocity: πr² / 2πr².", "View factors"],
        ["HARD", "Two large parallel plates both have ε = 0.5. Their exchange is what fraction of black-body exchange?", ["1/3", "1/2", "1/4", "2/3"], "A", "1/(2 + 2 − 1).", "Parallel plates"],
        ["HARD", "One radiation shield (same emissivity on all surfaces) is placed between two parallel plates. The heat transfer becomes", ["half", "a third", "a quarter", "unchanged"], "A", "The resistance doubles.", "Radiation shields"],
      ],
    },
  },
};
