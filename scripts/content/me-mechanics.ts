// ME · Applied Mechanics and Design, part 1: Engineering Mechanics and Mechanics of Materials (original content).
// Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const ME_MECHANICS: Record<string, Record<string, TopicContent>> = {
  "Engineering Mechanics": {
    "Free-body diagrams and equilibrium": {
      lesson: [
        { id: "fbd", type: "text", heading: "Draw the body alone", body: "Isolate the body, then draw every force acting on it: weight, applied loads, and the reaction at each support. Unknown reactions get a guessed direction; a negative answer just means the guess was reversed." },
        { id: "eq", type: "formula", label: "Equilibrium in a plane", expression: "ΣFx = 0, ΣFy = 0, ΣM = 0", note: "Three equations, so at most three unknowns per free body." },
        { id: "supports", type: "table", caption: "Supports in 2D", headers: ["Support", "Reactions"], rows: [["Roller", "1 (normal to the surface)"], ["Pin / hinge", "2 (two force components)"], ["Fixed", "3 (two forces and a moment)"]] },
        { id: "special", type: "text", heading: "Two- and three-force members", body: "A member loaded at only two points carries equal and opposite forces along the line joining them. Three non-parallel forces in equilibrium must be concurrent; Lami's theorem then gives each force ∝ sine of the angle between the other two." },
        { id: "ex", type: "example", title: "Worked example", question: "A 6 m simply supported beam carries 12 kN at 2 m from the left support A. Find R_A.", steps: ["Take moments about B: R_A × 6 = 12 × 4.", "R_A = 8 kN (and R_B = 4 kN)."], answer: "8 kN" },
      ],
      mcqs: [
        ["EASY", "How many reaction components does a fixed support have in a plane problem?", ["1", "2", "3", "4"], "C", "Two forces and a moment.", "Supports"],
        ["EASY", "How many independent equilibrium equations does a coplanar, non-concurrent force system have?", ["2", "3", "4", "6"], "B", "ΣFx, ΣFy and ΣM.", "Equilibrium"],
        ["MEDIUM", "A 100 N weight hangs from two strings, each at 30° to the vertical. The tension in each string is about", ["50 N", "57.7 N", "100 N", "115.5 N"], "B", "2T cos 30° = 100, so T = 57.7 N.", "Concurrent forces"],
        ["MEDIUM", "A 6 m simply supported beam carries 12 kN at 2 m from support A. The reaction at A is", ["4 kN", "6 kN", "8 kN", "12 kN"], "C", "Moments about B: R_A × 6 = 12 × 4.", "Beam reactions"],
        ["HARD", "A 3 m cantilever carries a UDL of 2 kN/m over its full length. The moment at the fixed end is", ["6 kN·m", "9 kN·m", "18 kN·m", "4.5 kN·m"], "B", "wL²/2 = 2 × 9 / 2.", "Fixed supports"],
        ["HARD", "Three non-parallel forces keep a body in equilibrium. Their lines of action must be", ["concurrent", "parallel", "perpendicular", "collinear"], "A", "Otherwise the third force would have a moment about the intersection of the other two.", "Three-force members"],
      ],
    },
    "Friction and its applications including rolling resistance, belt-pulley, brakes, clutches, screw jack, wedge, vehicles, etc": {
      lesson: [
        { id: "laws", type: "table", caption: "Dry (Coulomb) friction", headers: ["Quantity", "Relation"], rows: [["Limiting friction", "F = μN (F ≤ μN before sliding)"], ["Angle of friction φ", "tan φ = μ"], ["Angle of repose", "Equal to the angle of friction"], ["Belt / band", "T₁/T₂ = e^(μθ), θ in radians"]] },
        { id: "incline", type: "formula", label: "Pushing a block up an incline (force parallel to the slope)", expression: "P = W (sin α + μ cos α)", note: "Down the slope, friction reverses: P = W (sin α − μ cos α) to hold it." },
        { id: "screw", type: "text", heading: "Screw jack", body: "A screw is an incline wrapped round a cylinder. Efficiency = tan α / tan(α + φ). It is self-locking (the load won't lower itself) when φ > α, which also means its efficiency is below 50%." },
        { id: "ex", type: "example", title: "Belt tension", question: "T₂ = 100 N, μ = 0.3, wrap angle 180°. Find T₁.", steps: ["θ = π rad, μθ = 0.942.", "T₁ = 100 × e^0.942 = 100 × 2.566."], answer: "≈ 257 N" },
        { id: "trap", type: "callout", variant: "trap", body: "Use the wrap angle in radians in e^(μθ). 180° is π, not 180." },
      ],
      mcqs: [
        ["EASY", "A 100 N block rests on a horizontal floor with μ = 0.3. The horizontal force needed to start it sliding is", ["30 N", "100 N", "33.3 N", "0.3 N"], "A", "F = μN = 0.3 × 100.", "Limiting friction"],
        ["EASY", "The angle of repose equals", ["the angle of friction", "45°", "twice the angle of friction", "90° minus the angle of friction"], "A", "At repose, tan α = μ = tan φ.", "Angle of repose"],
        ["MEDIUM", "A belt has slack-side tension 100 N, μ = 0.3 and wrap angle 180°. The tight-side tension is about", ["194 N", "257 N", "300 N", "130 N"], "B", "100 × e^(0.3π) ≈ 257 N.", "Belt friction"],
        ["MEDIUM", "A block rests on an incline with μ = 0.5. The steepest angle at which it stays at rest is about", ["26.6°", "30°", "45°", "63.4°"], "A", "tan α = 0.5.", "Inclined planes"],
        ["HARD", "The force parallel to a 30° incline needed to push a 100 N block up it (μ = 0.2) is about", ["50 N", "67.3 N", "32.7 N", "86.6 N"], "B", "100 (0.5 + 0.2 × 0.866) = 67.3 N.", "Inclined planes"],
        ["HARD", "A screw jack is self-locking when its efficiency is", ["above 50%", "below 50%", "exactly 100%", "independent of friction"], "B", "Self-locking needs φ > α, which caps efficiency below 50%.", "Screw jack"],
      ],
    },
    "Plane trusses and frames": {
      lesson: [
        { id: "assume", type: "text", heading: "Ideal truss", body: "Members are joined by frictionless pins and loaded only at joints, so every member is a two-force member carrying pure tension or compression." },
        { id: "det", type: "formula", label: "Perfect (statically determinate) plane truss", expression: "m = 2j − 3", note: "m members, j joints. Fewer members: a mechanism; more: redundant." },
        { id: "methods", type: "table", caption: "Methods", headers: ["Method", "Use when"], rows: [["Joints", "You need all member forces; take joints with ≤ 2 unknowns"], ["Sections", "You need a few members; cut through at most 3 unknowns"]] },
        { id: "zero", type: "callout", variant: "tip", title: "Zero-force members", body: "At an unloaded joint with two non-collinear members, both carry zero force. At an unloaded joint with three members, two of them collinear, the third carries zero force." },
        { id: "ex", type: "example", title: "Worked example", question: "An equilateral triangular truss is pinned at A and on a roller at B, with a vertical load P at the apex C. Find the force in AC.", steps: ["By symmetry, AC and BC carry the same force F.", "At C: 2F sin 60° = P.", "F = P/√3, pushing on the joint: compression."], answer: "P/√3 (compression)" },
      ],
      mcqs: [
        ["EASY", "A perfect plane truss has 5 joints. It has how many members?", ["5", "7", "8", "10"], "B", "m = 2 × 5 − 3.", "Determinacy"],
        ["EASY", "The members of an ideal truss carry", ["only axial forces", "only bending moments", "shear and bending", "torsion"], "A", "They are two-force members.", "Assumptions"],
        ["MEDIUM", "At an unloaded joint where only two non-collinear members meet, the member forces are", ["both zero", "equal and opposite", "equal in tension", "indeterminate"], "A", "Neither force can be balanced by the other.", "Zero-force members"],
        ["MEDIUM", "In the method of sections, a single cut should pass through at most how many members of unknown force?", ["2", "3", "4", "5"], "B", "Three equations of equilibrium.", "Method of sections"],
        ["HARD", "An equilateral triangular truss (pin at A, roller at B) carries a vertical load P at apex C. The force in AC is", ["P/√3, compression", "P/2, tension", "P, compression", "P/√3, tension"], "A", "2F sin 60° = P at joint C.", "Method of joints"],
        ["HARD", "For the same truss, the force in the bottom member AB is", ["P/(2√3), tension", "P/2, tension", "P/√3, compression", "zero"], "A", "At A, the horizontal part of AC, (P/√3) cos 60°, is balanced by AB in tension.", "Method of joints"],
      ],
    },
    "Virtual work": {
      lesson: [
        { id: "principle", type: "text", heading: "Principle of virtual work", body: "If a system is in equilibrium, the total work done by the active forces in any small virtual displacement compatible with the constraints is zero. Forces at frictionless pins and smooth supports do no work, so they drop out." },
        { id: "use", type: "table", caption: "Typical uses", headers: ["Problem", "Virtual displacement"], rows: [["Lever or linkage", "Rotate the input by δθ"], ["Beam reaction", "Lift the support by δ, rest of the beam rotates rigidly"], ["Screw jack", "One turn: handle moves 2πR, load rises by the pitch"]] },
        { id: "ex", type: "example", title: "Screw jack (ideal)", question: "Handle radius 0.2 m, effort 50 N, pitch 5 mm. What load can it lift (no friction)?", steps: ["One turn: effort work = 50 × 2π × 0.2 = 62.8 J.", "Load work = W × 0.005.", "W = 62.8 / 0.005."], answer: "≈ 12.6 kN" },
      ],
      mcqs: [
        ["EASY", "For a system in equilibrium, the total virtual work done by the active forces is", ["zero", "maximum", "equal to the potential energy", "positive"], "A", "That is the principle of virtual work.", "Principle"],
        ["EASY", "A virtual displacement is", ["an imaginary small displacement consistent with the constraints", "the actual displacement under load", "always a rotation", "a large rigid-body motion"], "A", "It need not actually happen.", "Principle"],
        ["MEDIUM", "A lever carries 400 N at 0.5 m from the fulcrum. The effort needed at 2 m on the other side is", ["100 N", "200 N", "400 N", "1600 N"], "A", "P × 2 = 400 × 0.5.", "Levers"],
        ["MEDIUM", "A simply supported beam of span L carries W at L/4 from support A. The reaction at B is", ["W/4", "3W/4", "W/2", "W"], "A", "Lift B by δ: the load rises δ/4. R_B δ = W δ/4.", "Beam reactions"],
        ["HARD", "An ideal screw jack has handle radius 0.2 m and pitch 5 mm. An effort of 50 N lifts about", ["6.3 kN", "12.6 kN", "25.1 kN", "2 kN"], "B", "W = 2πRP/p = 2π × 0.2 × 50 / 0.005.", "Machines"],
        ["HARD", "The main advantage of the virtual work method is that it", ["avoids computing forces at frictionless joints and supports", "gives internal stresses directly", "works only for trusses", "includes friction automatically"], "A", "Workless constraint forces drop out.", "Principle"],
      ],
    },
    "Kinematics and dynamics of rigid bodies in plane motion": {
      lesson: [
        { id: "kin", type: "table", caption: "Kinematics", headers: ["Quantity", "Relation"], rows: [["Speed of a point at radius r", "v = ωr"], ["Tangential acceleration", "aₜ = αr"], ["Normal (centripetal) acceleration", "aₙ = ω²r"], ["Rolling without slip", "v_centre = ωR; contact point at rest; top point 2v"]] },
        { id: "dyn", type: "formula", label: "Equations of plane motion", expression: "ΣF = m a_G,  ΣM_G = I_G α" },
        { id: "mi", type: "table", caption: "Mass moments of inertia", headers: ["Body", "About", "I"], rows: [["Thin rod, length L", "Centre", "mL²/12"], ["Thin rod", "End", "mL²/3"], ["Solid disc / cylinder", "Axis", "mR²/2"], ["Ring", "Axis", "mR²"], ["Solid sphere", "Diameter", "2mR²/5"]] },
        { id: "ex", type: "example", title: "Rolling down an incline", question: "Acceleration of a solid cylinder rolling without slip down an incline α.", steps: ["mg sin α − f = ma and fR = (mR²/2)(a/R).", "f = ma/2, so mg sin α = 3ma/2."], answer: "a = (2/3) g sin α" },
      ],
      mcqs: [
        ["EASY", "A wheel of radius 0.5 m rolls without slipping at 10 m/s. Its angular speed is", ["5 rad/s", "20 rad/s", "10 rad/s", "50 rad/s"], "B", "ω = v/R.", "Rolling"],
        ["EASY", "A point at 0.2 m from the axis turns at 10 rad/s. Its centripetal acceleration is", ["2 m/s²", "20 m/s²", "200 m/s²", "0.2 m/s²"], "B", "ω²r = 100 × 0.2.", "Kinematics"],
        ["MEDIUM", "A wheel rolls without slipping at 10 m/s. The speed of the top point of the rim is", ["10 m/s", "20 m/s", "0", "14.1 m/s"], "B", "It is twice as far from the instantaneous centre (the contact point).", "Rolling"],
        ["MEDIUM", "The moment of inertia of a uniform rod of mass m and length L about one end is", ["mL²/12", "mL²/3", "mL²/2", "mL²"], "B", "mL²/12 + m(L/2)².", "Moment of inertia"],
        ["HARD", "A solid cylinder rolls without slipping down an incline of angle α. Its acceleration is", ["g sin α", "(2/3) g sin α", "(1/2) g sin α", "(5/7) g sin α"], "B", "a = g sin α / (1 + I/mR²) with I/mR² = 1/2.", "Rolling dynamics"],
        ["HARD", "A uniform rod of length L, hinged at one end, is released from rest horizontally. Its initial angular acceleration is", ["3g/(2L)", "g/L", "2g/(3L)", "3g/L"], "A", "mg L/2 = (mL²/3) α.", "Rotation about a fixed axis"],
      ],
    },
    "Impulse and momentum (linear and angular) and energy formulations": {
      lesson: [
        { id: "im", type: "formula", label: "Impulse–momentum", expression: "∫ F dt = Δ(mv);  ∫ M dt = Δ(Iω)" },
        { id: "cons", type: "table", caption: "Conservation", headers: ["Quantity", "Conserved when"], rows: [["Linear momentum", "No net external force (collisions, explosions)"], ["Angular momentum", "No net external torque (skater pulling arms in)"], ["Mechanical energy", "Only conservative forces do work"]] },
        { id: "e", type: "formula", label: "Coefficient of restitution", expression: "e = (separation speed) / (approach speed)", note: "e = 1 elastic, e = 0 perfectly inelastic (bodies move together)." },
        { id: "ex", type: "example", title: "Perfectly inelastic collision", question: "A 2 kg ball at 6 m/s hits a 4 kg ball at rest; they stick. Find the common speed and the energy lost.", steps: ["Momentum: 2 × 6 = 6v → v = 2 m/s.", "KE before 36 J, after ½ × 6 × 4 = 12 J."], answer: "2 m/s; 24 J lost" },
      ],
      mcqs: [
        ["EASY", "A constant force of 10 N acts for 3 s. The impulse is", ["30 N·s", "3.3 N·s", "13 N·s", "0.3 N·s"], "A", "F × t.", "Impulse"],
        ["EASY", "Angular momentum of a body is conserved when", ["the net external torque is zero", "the net external force is zero", "there is no friction", "it moves in a straight line"], "A", "Torque is the rate of change of angular momentum.", "Conservation"],
        ["MEDIUM", "A 2 kg ball at 6 m/s hits a 4 kg ball at rest and they stick together. Their common speed is", ["2 m/s", "3 m/s", "4 m/s", "1.5 m/s"], "A", "12 = 6v.", "Collisions"],
        ["MEDIUM", "In that collision, the kinetic energy lost is", ["24 J", "12 J", "36 J", "0"], "A", "36 J before, 12 J after.", "Collisions"],
        ["HARD", "A ball hits an identical ball at rest head-on in a perfectly elastic collision. Afterwards the first ball", ["stops", "moves on at half speed", "rebounds at the same speed", "moves with the second at half speed"], "A", "Equal masses exchange velocities.", "Elastic collisions"],
        ["HARD", "A spinning skater pulls their arms in, halving their moment of inertia. Their angular speed", ["doubles", "halves", "stays the same", "quadruples"], "A", "Iω is conserved.", "Angular momentum"],
      ],
    },
  },

  "Mechanics of Materials": {
    "Stress and strain, elastic constants and their relationships": {
      lesson: [
        { id: "basic", type: "table", caption: "Basics", headers: ["Quantity", "Formula"], rows: [["Normal stress", "σ = P/A"], ["Strain", "ε = δL/L"], ["Hooke's law", "σ = Eε"], ["Axial deformation", "δ = PL/(AE)"], ["Poisson's ratio", "ν = −lateral strain / axial strain"]] },
        { id: "rel", type: "formula", label: "Relations between elastic constants", expression: "E = 2G(1 + ν) = 3K(1 − 2ν);  E = 9KG/(3K + G)", note: "An isotropic material has 2 independent constants; ν ≤ 0.5." },
        { id: "vol", type: "formula", label: "Volumetric strain under uniaxial load", expression: "ε_v = ε(1 − 2ν)" },
        { id: "ex", type: "example", title: "Worked example", question: "A 2 m bar of area 100 mm² carries 10 kN. E = 200 GPa. Find the elongation.", steps: ["δ = PL/(AE) = 10 000 × 2000 / (100 × 200 000).", "Keep units in N and mm (E in N/mm²)."], answer: "1 mm" },
        { id: "trap", type: "callout", variant: "trap", body: "Mixing units is the commonest slip: use N, mm and MPa (= N/mm²) together, and convert GPa to 1000 MPa." },
      ],
      mcqs: [
        ["EASY", "A 2 m bar of area 100 mm² carries 10 kN; E = 200 GPa. Its elongation is", ["1 mm", "0.1 mm", "10 mm", "2 mm"], "A", "10 000 × 2000 / (100 × 200 000).", "Axial deformation"],
        ["EASY", "The theoretical maximum Poisson's ratio of an isotropic material is", ["0.5", "1", "0.25", "0.33"], "A", "Beyond 0.5 the bulk modulus would be negative.", "Poisson's ratio"],
        ["MEDIUM", "E = 200 GPa and ν = 0.25. The shear modulus G is", ["80 GPa", "100 GPa", "75 GPa", "160 GPa"], "A", "G = E / 2(1 + ν) = 200 / 2.5.", "Elastic constants"],
        ["MEDIUM", "An isotropic, linearly elastic material has how many independent elastic constants?", ["2", "3", "4", "21"], "A", "Any two of E, G, K, ν fix the rest.", "Elastic constants"],
        ["HARD", "E = 200 GPa and ν = 0.3. The bulk modulus K is about", ["166.7 GPa", "76.9 GPa", "133.3 GPa", "200 GPa"], "A", "K = E / 3(1 − 2ν) = 200 / 1.2.", "Elastic constants"],
        ["HARD", "A bar under uniaxial tension has axial strain 0.001 and ν = 0.3. Its volumetric strain is", ["0.0004", "0.001", "0.0006", "0.0013"], "A", "ε(1 − 2ν) = 0.001 × 0.4.", "Volumetric strain"],
      ],
    },
    "Stress and strain components transformations in 2D": {
      lesson: [
        { id: "eqs", type: "formula", label: "Stress on a plane at angle θ", expression: "σₙ = (σx + σy)/2 + (σx − σy)/2 cos 2θ + τxy sin 2θ", note: "τ = −(σx − σy)/2 sin 2θ + τxy cos 2θ" },
        { id: "principal", type: "formula", label: "Principal stresses", expression: "σ₁,₂ = (σx + σy)/2 ± √[((σx − σy)/2)² + τxy²];  tan 2θp = 2τxy/(σx − σy)" },
        { id: "facts", type: "table", caption: "Facts", headers: ["Fact", "Detail"], rows: [["Shear on principal planes", "Zero"], ["Max in-plane shear", "(σ₁ − σ₂)/2, on planes at 45° to the principal planes"], ["Invariant", "σx + σy = σ₁ + σ₂"], ["Pure shear τ", "Principal stresses ±τ at 45°"]] },
        { id: "ex", type: "example", title: "Worked example", question: "σx = 80, σy = 20, τxy = 40 MPa. Find σ₁ and σ₂.", steps: ["Centre = 50, R = √(30² + 40²) = 50.", "σ₁ = 50 + 50, σ₂ = 50 − 50."], answer: "100 MPa and 0" },
      ],
      mcqs: [
        ["EASY", "The shear stress on a principal plane is", ["zero", "maximum", "equal to the normal stress", "half the normal stress"], "A", "That is the definition of a principal plane.", "Principal planes"],
        ["EASY", "Under any rotation of axes, σx + σy", ["stays constant", "doubles", "becomes zero", "equals τxy"], "A", "It is a stress invariant.", "Invariants"],
        ["MEDIUM", "σx = 80 MPa, σy = 20 MPa, τxy = 40 MPa. The principal stresses are", ["100 and 0 MPa", "80 and 20 MPa", "90 and 10 MPa", "120 and −20 MPa"], "A", "50 ± 50.", "Principal stresses"],
        ["MEDIUM", "For the same state, the maximum in-plane shear stress is", ["50 MPa", "40 MPa", "30 MPa", "100 MPa"], "A", "R = √(30² + 40²).", "Maximum shear"],
        ["HARD", "In pure shear τ, the principal stresses are", ["+τ and −τ, on planes at 45°", "τ and 0 at 0°", "2τ at 45°", "±τ/2"], "A", "Centre 0, radius τ.", "Pure shear"],
        ["HARD", "A bar carries uniaxial stress 100 MPa. The normal stress on a plane whose normal makes 60° with the bar axis is", ["25 MPa", "50 MPa", "75 MPa", "43.3 MPa"], "A", "σ cos²θ = 100 × 0.25.", "Oblique planes"],
      ],
    },
    "Mohr’s circle for plane stress and plane strain": {
      lesson: [
        { id: "build", type: "text", heading: "Building the circle", body: "Plot normal stress on the horizontal axis and shear on the vertical. The centre is at ((σx + σy)/2, 0) and the radius is R = √[((σx − σy)/2)² + τxy²]. The extreme horizontal points are σ₁ and σ₂; the top and bottom give the maximum in-plane shear R." },
        { id: "angle", type: "callout", variant: "tip", title: "Double the angle", body: "Planes θ apart on the element are 2θ apart on the circle. Principal planes (90° apart) are diametrically opposite." },
        { id: "special", type: "table", caption: "Special cases", headers: ["State", "Circle"], rows: [["Hydrostatic (σx = σy, τ = 0)", "A point: every plane is principal"], ["Uniaxial σ", "Passes through the origin, radius σ/2"], ["Pure shear τ", "Centred at the origin, radius τ"]] },
        { id: "strain", type: "example", title: "Strain circle", question: "εx = 600 με, εy = 200 με, γxy = 300 με. Find ε₁.", steps: ["For strain, plot γ/2: centre 400, radius √(200² + 150²) = 250.", "ε₁ = 400 + 250."], answer: "650 με" },
      ],
      mcqs: [
        ["EASY", "The radius of Mohr's circle for plane stress equals the", ["maximum in-plane shear stress", "largest normal stress", "mean stress", "difference σx − σy"], "A", "Top and bottom of the circle.", "Construction"],
        ["EASY", "For a hydrostatic plane stress state (σx = σy, τ = 0), Mohr's circle is", ["a point", "a circle through the origin", "a circle centred at the origin", "undefined"], "A", "Radius zero.", "Special cases"],
        ["MEDIUM", "For σx = 60 MPa, σy = −40 MPa and τxy = 0, the radius of Mohr's circle is", ["50 MPa", "10 MPa", "100 MPa", "20 MPa"], "A", "(60 − (−40))/2.", "Construction"],
        ["MEDIUM", "Two planes at angle θ on the element are separated on Mohr's circle by", ["2θ", "θ", "θ/2", "90° − θ"], "A", "Angles double on the circle.", "Construction"],
        ["HARD", "For pure shear of 30 MPa, Mohr's circle has", ["centre 0, radius 30 MPa", "centre 30 MPa, radius 0", "centre 30 MPa, radius 30 MPa", "centre 15 MPa, radius 15 MPa"], "A", "σx = σy = 0.", "Special cases"],
        ["HARD", "εx = 600 με, εy = 200 με and γxy = 300 με. The major principal strain is", ["650 με", "600 με", "700 με", "550 με"], "A", "Centre 400, radius √(200² + 150²) = 250.", "Strain circle"],
      ],
    },
    "Thin-walled pressure vessels": {
      lesson: [
        { id: "stresses", type: "table", caption: "Stresses (internal pressure p, diameter d, thickness t)", headers: ["Vessel", "Stress"], rows: [["Cylinder, hoop", "σh = pd / 2t"], ["Cylinder, longitudinal", "σl = pd / 4t"], ["Sphere (all directions)", "σ = pd / 4t"]] },
        { id: "thin", type: "text", heading: "When 'thin' applies", body: "The formulas assume the stress is uniform through the wall, roughly t < d/20. Radial stress is then small compared with σh and σl and is ignored." },
        { id: "vol", type: "formula", label: "Volumetric strain of a thin cylinder", expression: "ε_v = (pd / 4tE)(5 − 4ν)" },
        { id: "ex", type: "example", title: "Worked example", question: "p = 2 MPa, d = 1 m, t = 10 mm. Find the hoop and longitudinal stresses.", steps: ["σh = 2 × 1000 / (2 × 10) = 100 MPa.", "σl = half of that."], answer: "100 MPa and 50 MPa" },
        { id: "trap", type: "callout", variant: "trap", body: "A cylinder fails along its length (the hoop stress is twice the longitudinal). That is why seams along the length need to be stronger." },
      ],
      mcqs: [
        ["EASY", "The hoop stress in a thin cylinder under internal pressure p is", ["pd/2t", "pd/4t", "pd/t", "2pd/t"], "A", "Equilibrium of half the cylinder.", "Hoop stress"],
        ["EASY", "In a thin cylinder, hoop stress / longitudinal stress equals", ["2", "1", "0.5", "4"], "A", "pd/2t ÷ pd/4t.", "Stress ratio"],
        ["MEDIUM", "A thin cylinder with d = 1 m and t = 10 mm holds 2 MPa. The hoop stress is", ["100 MPa", "50 MPa", "200 MPa", "25 MPa"], "A", "2 × 1000 / 20.", "Hoop stress"],
        ["MEDIUM", "A thin sphere of the same d, t and p has a wall stress of", ["50 MPa", "100 MPa", "25 MPa", "200 MPa"], "A", "pd/4t.", "Spheres"],
        ["HARD", "For the cylinder above (hoop 100 MPa, longitudinal 50 MPa), the maximum in-plane shear stress is", ["25 MPa", "50 MPa", "75 MPa", "100 MPa"], "A", "(100 − 50)/2.", "Shear"],
        ["HARD", "The volumetric strain of a thin cylinder under pressure p is", ["(pd/4tE)(5 − 4ν)", "(pd/2tE)(1 − ν)", "(3pd/4tE)(1 − ν)", "(pd/tE)(1 − 2ν)"], "A", "ε_v = 2εh + εl.", "Volumetric strain"],
      ],
    },
    "Shear force and bending moment diagrams": {
      lesson: [
        { id: "rel", type: "formula", label: "Load, shear and moment", expression: "dV/dx = −w,  dM/dx = V", note: "So M is maximum where V is zero (or changes sign)." },
        { id: "cases", type: "table", caption: "Maximum bending moments", headers: ["Beam and load", "M max"], rows: [["Simply supported, central load P", "PL/4"], ["Simply supported, load W at a, b from the ends", "Wab/L"], ["Simply supported, UDL w", "wL²/8"], ["Cantilever, end load P", "PL (at the fixed end)"], ["Cantilever, UDL w", "wL²/2"]] },
        { id: "shapes", type: "text", heading: "Shapes", body: "Between point loads the SFD is flat and the BMD straight. Under a UDL the SFD slopes and the BMD is a parabola. A point load makes the SFD jump by the load." },
        { id: "ex", type: "example", title: "Worked example", question: "A 4 m simply supported beam carries 10 kN/m over its span. Find the maximum bending moment.", steps: ["wL²/8 = 10 × 16 / 8."], answer: "20 kN·m" },
        { id: "tip", type: "callout", variant: "tip", body: "A point of contraflexure is where the bending moment changes sign, usually in overhanging or fixed beams." },
      ],
      mcqs: [
        ["EASY", "The maximum bending moment of a simply supported beam with a central load P is", ["PL/4", "PL/2", "PL/8", "PL"], "A", "Each reaction P/2 times L/2.", "Standard cases"],
        ["EASY", "The bending moment is maximum where the shear force", ["is zero or changes sign", "is maximum", "is constant", "is equal to the load"], "A", "dM/dx = V.", "Relations"],
        ["MEDIUM", "A 4 m simply supported beam carries a UDL of 10 kN/m. The maximum bending moment is", ["20 kN·m", "40 kN·m", "10 kN·m", "80 kN·m"], "A", "wL²/8.", "Standard cases"],
        ["MEDIUM", "A 2 m cantilever carries a UDL of 5 kN/m. The maximum shear force is", ["10 kN", "5 kN", "20 kN", "2.5 kN"], "A", "Total load at the fixed end.", "Cantilevers"],
        ["HARD", "A simply supported beam of span L carries W at distances a and b from the supports. The maximum bending moment is", ["Wab/L", "WL/4", "W(a + b)/2", "Wa²/L"], "A", "R_A = Wb/L, times a.", "Standard cases"],
        ["HARD", "The point where the bending moment changes sign is called the point of", ["contraflexure", "inflexion of shear", "zero shear", "maximum deflection"], "A", "Common in overhanging beams.", "Definitions"],
      ],
    },
    "Bending and shear stresses": {
      lesson: [
        { id: "flex", type: "formula", label: "Flexure formula", expression: "M / I = σ / y = E / R", note: "σ is zero at the neutral axis and largest at the extreme fibre: σmax = M / Z, Z = I / ymax." },
        { id: "sections", type: "table", caption: "Sections", headers: ["Section", "I (about NA)", "Z"], rows: [["Rectangle b × h", "bh³/12", "bh²/6"], ["Circle, diameter d", "πd⁴/64", "πd³/32"]] },
        { id: "shear", type: "formula", label: "Shear stress", expression: "τ = VQ / (I b)", note: "Peak at the neutral axis: 1.5 × average for a rectangle, 4/3 × average for a circle." },
        { id: "ex", type: "example", title: "Worked example", question: "A 100 mm × 200 mm (deep) beam carries M = 20 kN·m. Find σmax.", steps: ["Z = 100 × 200² / 6 = 666 667 mm³.", "σ = 20 × 10⁶ / 666 667."], answer: "30 MPa" },
      ],
      mcqs: [
        ["EASY", "The section modulus of a rectangle b wide and h deep is", ["bh²/6", "bh³/12", "bh²/12", "b²h/6"], "A", "I / (h/2).", "Section modulus"],
        ["EASY", "The bending stress at the neutral axis is", ["zero", "maximum", "equal to the average", "equal to the shear stress"], "A", "y = 0 there.", "Flexure formula"],
        ["MEDIUM", "A 100 mm wide, 200 mm deep beam carries a bending moment of 20 kN·m. The maximum bending stress is", ["30 MPa", "15 MPa", "60 MPa", "20 MPa"], "A", "20 × 10⁶ / 666 667.", "Flexure formula"],
        ["MEDIUM", "In a rectangular section, the maximum shear stress is how many times the average?", ["1.5", "4/3", "2", "1"], "A", "Parabolic distribution.", "Shear stress"],
        ["HARD", "In a solid circular section, the maximum shear stress is how many times the average?", ["4/3", "1.5", "2", "1"], "A", "A standard result.", "Shear stress"],
        ["HARD", "If a rectangular beam's depth is doubled (width unchanged), its bending strength increases by a factor of", ["4", "2", "8", "16"], "A", "Z ∝ h².", "Section modulus"],
      ],
    },
    "Concept of shear centre": {
      lesson: [
        { id: "def", type: "text", heading: "What it is", body: "The shear centre is the point through which a transverse load must pass for the beam to bend without twisting. For sections with two axes of symmetry (I, rectangle, circle) it coincides with the centroid." },
        { id: "where", type: "table", caption: "Where it lies", headers: ["Section", "Shear centre"], rows: [["Doubly symmetric (I, box)", "At the centroid"], ["Channel", "On the axis of symmetry, outside the web, on the side away from the flanges"], ["Angle (equal or unequal)", "Where the two legs meet"], ["T-section", "Where the flange and web centre lines meet"]] },
        { id: "channel", type: "formula", label: "Thin channel (flange width b, flange thickness t_f, depth between flange centre lines h)", expression: "e = b² h² t_f / (4 I)", note: "Measured from the web centre line." },
        { id: "trap", type: "callout", variant: "trap", body: "Loading a channel through its centroid makes it twist as well as bend. Brackets are offset so the load passes through the shear centre." },
      ],
      mcqs: [
        ["EASY", "A load through the shear centre produces", ["bending without twisting", "twisting without bending", "axial stress only", "no stress"], "A", "That defines the shear centre.", "Definition"],
        ["EASY", "For a doubly symmetric I-section, the shear centre coincides with the", ["centroid", "top flange", "web edge", "bottom flange"], "A", "By symmetry.", "Location"],
        ["MEDIUM", "The shear centre of a channel section lies", ["outside the section, on the web side away from the flanges", "at the centroid", "inside the flanges", "at the tip of a flange"], "A", "The flange shear flows form a couple that must be balanced.", "Location"],
        ["MEDIUM", "The shear centre of an equal angle section is at", ["the corner where the legs meet", "the centroid", "the tip of one leg", "the middle of a leg"], "A", "The shear flows in both legs pass through the corner.", "Location"],
        ["HARD", "For a thin channel (flange width b, flange thickness t_f, depth h between flange centre lines), the shear centre lies from the web centre line at", ["b²h²t_f / (4I)", "bh/2", "b/2", "h²t_f / (4I)"], "A", "Balancing the flange shear-flow couple.", "Channel sections"],
        ["HARD", "A transverse load on a channel section passes through the centroid, not the shear centre. The beam will", ["bend and twist", "only bend", "only twist", "neither bend nor twist"], "A", "The offset creates a torque.", "Effects"],
      ],
    },
    "Deflection of beams": {
      lesson: [
        { id: "eq", type: "formula", label: "Elastic curve", expression: "EI d²y/dx² = M(x)", note: "Integrate twice and use support conditions; Macaulay's method handles several loads." },
        { id: "cases", type: "table", caption: "Maximum deflections", headers: ["Beam and load", "δ max", "Slope at end"], rows: [["Cantilever, end load P", "PL³/3EI", "PL²/2EI"], ["Cantilever, UDL w", "wL⁴/8EI", "wL³/6EI"], ["Simply supported, central load P", "PL³/48EI", "PL²/16EI"], ["Simply supported, UDL w", "5wL⁴/384EI", "wL³/24EI"]] },
        { id: "ex", type: "example", title: "Worked example", question: "A 2 m cantilever carries 10 kN at its tip. EI = 2 × 10⁴ kN·m². Find the tip deflection.", steps: ["PL³/3EI = 10 × 8 / (3 × 20 000) m.", "= 0.001333 m."], answer: "1.33 mm" },
        { id: "tip", type: "callout", variant: "tip", body: "Deflection scales as L³ for point loads and L⁴ for distributed loads: doubling the span of a centrally loaded beam multiplies its deflection by 8." },
      ],
      mcqs: [
        ["EASY", "The tip deflection of a cantilever with end load P is", ["PL³/3EI", "PL³/48EI", "PL²/2EI", "5PL³/384EI"], "A", "Standard result.", "Standard cases"],
        ["EASY", "The central deflection of a simply supported beam with a central load P is", ["PL³/48EI", "PL³/3EI", "PL³/8EI", "5PL³/384EI"], "A", "Standard result.", "Standard cases"],
        ["MEDIUM", "The maximum deflection of a simply supported beam with UDL w is", ["5wL⁴/384EI", "wL⁴/8EI", "wL⁴/48EI", "wL⁴/384EI"], "A", "Standard result.", "Standard cases"],
        ["MEDIUM", "If the span of a simply supported beam with a central load is doubled, its deflection becomes", ["8 times", "2 times", "4 times", "16 times"], "A", "δ ∝ L³.", "Scaling"],
        ["HARD", "A 2 m cantilever with EI = 2 × 10⁴ kN·m² carries 10 kN at the tip. The tip deflection is", ["1.33 mm", "4 mm", "0.67 mm", "2.67 mm"], "A", "10 × 8 / 60 000 m.", "Computation"],
        ["HARD", "A simply supported beam carries total load W, first as a UDL and then as a central point load. The ratio of maximum deflections (UDL : point) is", ["5/8", "1", "8/5", "1/2"], "A", "(5WL³/384) ÷ (WL³/48) = 5/8.", "Comparison"],
      ],
    },
    "Torsion of circular shafts": {
      lesson: [
        { id: "eq", type: "formula", label: "Torsion equation", expression: "T / J = τ / r = Gθ / L" },
        { id: "j", type: "table", caption: "Polar moment and maximum stress", headers: ["Shaft", "J", "τmax"], rows: [["Solid, diameter d", "πd⁴/32", "16T / πd³"], ["Hollow, D outside, d inside", "π(D⁴ − d⁴)/32", "16TD / π(D⁴ − d⁴)"]] },
        { id: "power", type: "formula", label: "Power", expression: "P = 2πNT / 60 (N in rpm, T in N·m, P in W)" },
        { id: "ex", type: "example", title: "Worked example", question: "A 50 mm solid shaft carries 1 kN·m. Find τmax.", steps: ["16T/πd³ = 16 × 10⁶ / (π × 125 000)."], answer: "≈ 40.7 MPa" },
        { id: "tip", type: "callout", variant: "tip", body: "Torque capacity grows as d³ and stiffness as d⁴. Shafts in series share the same torque; shafts in parallel share the same twist." },
      ],
      mcqs: [
        ["EASY", "The polar moment of inertia of a solid shaft of diameter d is", ["πd⁴/32", "πd⁴/64", "πd³/16", "πd²/4"], "A", "Twice the diametral I.", "Polar moment"],
        ["EASY", "The maximum shear stress in a solid shaft under torque T is", ["16T/πd³", "32T/πd³", "T/πd²", "8T/πd³"], "A", "Tr/J with r = d/2.", "Shear stress"],
        ["MEDIUM", "A shaft transmits 20 kW at 1200 rpm. The torque is about", ["159 N·m", "16.7 N·m", "318 N·m", "100 N·m"], "A", "60P/(2πN).", "Power"],
        ["MEDIUM", "For the same allowable shear stress, doubling the diameter of a solid shaft multiplies its torque capacity by", ["8", "2", "4", "16"], "A", "T ∝ d³.", "Scaling"],
        ["HARD", "A 50 mm solid shaft carries 1 kN·m. The maximum shear stress is about", ["40.7 MPa", "81.5 MPa", "20.4 MPa", "10.2 MPa"], "A", "16 × 10⁶ / (π × 125 000).", "Shear stress"],
        ["HARD", "A shaft's length and diameter are both doubled under the same torque. Its angle of twist becomes", ["1/8 of the original", "1/2", "2 times", "1/4"], "A", "θ ∝ L/d⁴ = 2/16.", "Angle of twist"],
      ],
    },
    "Euler’s theory of columns": {
      lesson: [
        { id: "euler", type: "formula", label: "Euler's critical load", expression: "P_cr = π²EI / Le²", note: "Use the least I (buckling happens about the weaker axis)." },
        { id: "le", type: "table", caption: "Effective length Le", headers: ["End conditions", "Le"], rows: [["Both ends pinned", "L"], ["One fixed, one free", "2L"], ["Both fixed", "L/2"], ["One fixed, one pinned", "L/√2"]] },
        { id: "slender", type: "text", heading: "Slenderness", body: "Slenderness ratio λ = Le / k, where k = √(I/A) is the least radius of gyration. Euler's formula holds for long, slender columns; short columns fail by crushing, and Rankine's formula bridges the two." },
        { id: "ex", type: "example", title: "Worked example", question: "A 2 m pinned column has E = 200 GPa and I = 10⁶ mm⁴. Find P_cr.", steps: ["π² × 200 000 × 10⁶ / 2000² N.", "= 493 480 N."], answer: "≈ 493.5 kN" },
      ],
      mcqs: [
        ["EASY", "Euler's buckling load for a column pinned at both ends is", ["π²EI/L²", "π²EI/4L²", "4π²EI/L²", "2π²EI/L²"], "A", "Le = L.", "Euler load"],
        ["EASY", "The effective length of a column fixed at one end and free at the other is", ["2L", "L", "L/2", "L/√2"], "A", "It behaves like half of a pinned column of length 2L.", "Effective length"],
        ["MEDIUM", "The buckling load of a fixed–fixed column divided by that of a pinned–pinned column of the same length is", ["4", "2", "1/4", "8"], "A", "Le halves, so P_cr ×4.", "Effective length"],
        ["MEDIUM", "The slenderness ratio of a column is", ["effective length / least radius of gyration", "length / diameter", "area / length", "I / A"], "A", "λ = Le / k.", "Slenderness"],
        ["HARD", "A 2 m pinned column (E = 200 GPa, I = 10⁶ mm⁴) buckles at about", ["493.5 kN", "987 kN", "123.4 kN", "246.7 kN"], "A", "π² × 200 000 × 10⁶ / 4 × 10⁶ N.", "Euler load"],
        ["HARD", "The effective length of a column fixed at one end and pinned at the other is", ["L/√2", "L/2", "L", "2L"], "A", "About 0.7L.", "Effective length"],
      ],
    },
    "Energy methods": {
      lesson: [
        { id: "u", type: "table", caption: "Strain energy", headers: ["Loading", "U"], rows: [["Axial", "P²L / (2AE)"], ["Bending", "∫ M² / (2EI) dx"], ["Torsion", "T²L / (2GJ)"], ["Per unit volume", "σ² / (2E)"]] },
        { id: "cast", type: "formula", label: "Castigliano's theorem", expression: "δ = ∂U / ∂P", note: "The deflection under (and in the direction of) a load P." },
        { id: "impact", type: "text", heading: "Sudden and impact loads", body: "A suddenly applied load produces twice the stress of the same load applied gradually. Proof resilience is the strain energy stored up to the elastic limit; modulus of resilience is that per unit volume, σ²/2E." },
        { id: "ex", type: "example", title: "Castigliano on a cantilever", question: "Tip deflection of a cantilever with end load P.", steps: ["M = Px, U = ∫₀ᴸ P²x² / 2EI dx = P²L³ / 6EI.", "δ = ∂U/∂P."], answer: "PL³ / 3EI" },
      ],
      mcqs: [
        ["EASY", "The strain energy stored in a bar under axial load P is", ["P²L / (2AE)", "PL / AE", "P²L / AE", "PL² / 2AE"], "A", "½ P δ with δ = PL/AE.", "Strain energy"],
        ["EASY", "A suddenly applied load produces a stress how many times that of the same load applied gradually?", ["2", "1", "1.5", "4"], "A", "Energy balance gives twice the static stress.", "Sudden loads"],
        ["MEDIUM", "Castigliano's theorem gives the deflection at a load as", ["∂U/∂P", "U/P", "∂P/∂U", "P/U"], "A", "Partial derivative of strain energy.", "Castigliano"],
        ["MEDIUM", "The modulus of resilience (energy per unit volume up to the elastic limit) is", ["σ²/2E", "σ/E", "Eε²", "σ²/E"], "A", "Area under the elastic part of the curve.", "Resilience"],
        ["HARD", "By Castigliano's theorem, the tip deflection of a cantilever with end load P is", ["PL³/3EI", "PL³/6EI", "PL³/48EI", "PL²/2EI"], "A", "∂/∂P of P²L³/6EI.", "Castigliano"],
        ["HARD", "A bar (A = 100 mm², L = 1 m, E = 200 GPa) carries 20 kN. Its strain energy is", ["10 J", "5 J", "20 J", "1 J"], "A", "(20 000)² × 1000 / (2 × 100 × 200 000) N·mm = 10 000 N·mm.", "Strain energy"],
      ],
    },
    "Thermal stresses": {
      lesson: [
        { id: "free", type: "formula", label: "Free thermal expansion", expression: "δ = α L ΔT" },
        { id: "fixed", type: "formula", label: "Fully restrained bar", expression: "σ = E α ΔT", note: "Independent of length; compressive on heating." },
        { id: "gap", type: "text", heading: "Partial restraint", body: "If the bar can expand by a gap g before touching the supports, only the blocked part produces stress: σ = E (αLΔT − g) / L." },
        { id: "comp", type: "text", heading: "Compound bars", body: "When two materials are fixed together and heated, the one with higher α is held back (compression) and the other is pulled along (tension). Solve with force equilibrium plus equal final lengths." },
        { id: "ex", type: "example", title: "Worked example", question: "Steel: E = 200 GPa, α = 12 × 10⁻⁶ /°C, heated by 50 °C, fully restrained. Find σ.", steps: ["σ = 200 000 × 12 × 10⁻⁶ × 50."], answer: "120 MPa (compressive)" },
      ],
      mcqs: [
        ["EASY", "The thermal stress in a fully restrained bar heated by ΔT is", ["EαΔT", "αΔT", "EαΔT/L", "EΔT"], "A", "The whole free expansion is prevented.", "Restrained bars"],
        ["EASY", "The thermal stress in a fully restrained bar depends on its length", ["no", "yes, linearly", "yes, as L²", "inversely"], "A", "Strain αΔT is independent of L.", "Restrained bars"],
        ["MEDIUM", "A fully restrained steel bar (E = 200 GPa, α = 12 × 10⁻⁶ /°C) is heated by 50 °C. The stress is", ["120 MPa", "60 MPa", "240 MPa", "12 MPa"], "A", "200 000 × 6 × 10⁻⁴.", "Restrained bars"],
        ["MEDIUM", "The same 1 m bar has a 0.2 mm gap before it meets the wall. Heated by 50 °C, its stress is", ["80 MPa", "120 MPa", "40 MPa", "0"], "A", "Free expansion 0.6 mm; 0.4 mm blocked: 200 000 × 0.4/1000.", "Partial restraint"],
        ["HARD", "A restrained bar is heated. The stress in it is", ["compressive", "tensile", "zero", "shear"], "A", "The supports push it back.", "Sign"],
        ["HARD", "A steel–copper compound bar is heated (α of copper > α of steel). The copper is in", ["compression, and the steel in tension", "tension, and the steel in compression", "compression, as is the steel", "no stress"], "A", "Copper wants to grow more and is held back.", "Compound bars"],
      ],
    },
    "Strain gauges and rosettes": {
      lesson: [
        { id: "gf", type: "formula", label: "Gauge factor", expression: "GF = (ΔR / R) / ε", note: "Typically about 2 for metal foil gauges." },
        { id: "why", type: "text", heading: "Why rosettes", body: "A single gauge measures strain in one direction. A plane strain state has three unknowns (εx, εy, γxy), so three gauges at known angles are needed; principal strains then follow from Mohr's circle." },
        { id: "rect", type: "formula", label: "Rectangular rosette (0°, 45°, 90°)", expression: "εx = ε₀,  εy = ε₉₀,  γxy = 2ε₄₅ − ε₀ − ε₉₀" },
        { id: "ex", type: "example", title: "Worked example", question: "ε₀ = 400 με, ε₄₅ = 300 με, ε₉₀ = 100 με. Find γxy.", steps: ["γxy = 2 × 300 − 400 − 100."], answer: "100 με" },
      ],
      mcqs: [
        ["EASY", "The gauge factor of a strain gauge is", ["(ΔR/R) / ε", "ε / (ΔR/R)", "ΔR × ε", "R / ΔR"], "A", "Sensitivity of resistance to strain.", "Gauge factor"],
        ["EASY", "A strain rosette is used to find", ["the complete plane strain state", "temperature", "only the axial strain", "the elastic modulus"], "A", "Three gauges give εx, εy and γxy.", "Rosettes"],
        ["MEDIUM", "A gauge with GF = 2 sees a strain of 500 με. Its fractional change in resistance is", ["0.1%", "0.05%", "1%", "0.01%"], "A", "2 × 500 × 10⁻⁶ = 0.001.", "Gauge factor"],
        ["MEDIUM", "For a 0°/45°/90° rosette, γxy equals", ["2ε₄₅ − ε₀ − ε₉₀", "ε₄₅ − ε₀", "ε₀ + ε₉₀", "2ε₄₅"], "A", "From the strain transformation at 45°.", "Rosettes"],
        ["HARD", "A rectangular rosette reads ε₀ = 400 με, ε₄₅ = 300 με, ε₉₀ = 100 με. γxy is", ["100 με", "200 με", "−100 με", "300 με"], "A", "600 − 500.", "Rosettes"],
        ["HARD", "The minimum number of strain gauges needed to find the principal strains at a point on a surface is", ["3", "2", "1", "4"], "A", "Three unknowns in plane strain.", "Rosettes"],
      ],
    },
    "Mechanical properties of materials, toughness, hardness, impact strength": {
      lesson: [
        { id: "curve", type: "text", heading: "The tensile test", body: "The stress–strain curve shows the proportional limit, yield point, ultimate tensile strength and fracture. Ductility is measured by % elongation or % reduction in area." },
        { id: "props", type: "table", caption: "Properties", headers: ["Property", "Meaning"], rows: [["Resilience", "Energy absorbed elastically (area under the elastic part)"], ["Toughness", "Energy absorbed up to fracture (area under the whole curve)"], ["Hardness", "Resistance to indentation"], ["Impact strength", "Energy absorbed in a sudden blow (Charpy, Izod)"]] },
        { id: "hard", type: "table", caption: "Hardness tests", headers: ["Test", "Indenter"], rows: [["Brinell", "Hardened steel or carbide ball"], ["Vickers", "Diamond square pyramid"], ["Rockwell", "Diamond cone or steel ball; depth-based"]] },
        { id: "ex", type: "example", title: "Worked example", question: "A 50 mm gauge length breaks at 62 mm. Find % elongation.", steps: ["(62 − 50) / 50 × 100."], answer: "24%" },
        { id: "tip", type: "callout", variant: "tip", body: "Tough materials combine strength and ductility; a strong but brittle material has low toughness." },
      ],
      mcqs: [
        ["EASY", "Toughness is represented by the area under the stress–strain curve", ["up to fracture", "up to the elastic limit", "up to yield", "beyond fracture"], "A", "Total energy absorbed.", "Toughness"],
        ["EASY", "Charpy and Izod tests measure", ["impact strength", "hardness", "fatigue strength", "creep"], "A", "Energy absorbed by a notched specimen.", "Impact tests"],
        ["MEDIUM", "The modulus of resilience is the area under the stress–strain curve", ["up to the elastic limit", "up to fracture", "between yield and UTS", "after necking"], "A", "Elastic energy per unit volume.", "Resilience"],
        ["MEDIUM", "The Vickers hardness test uses", ["a diamond square-based pyramid", "a steel ball", "a diamond cone", "a tungsten wedge"], "A", "136° pyramid.", "Hardness"],
        ["HARD", "High toughness needs", ["both high strength and high ductility", "high hardness only", "low ductility", "a low elastic modulus"], "A", "A large area under the full curve.", "Toughness"],
        ["HARD", "A 50 mm gauge length extends to 62 mm at fracture. The percentage elongation is", ["24%", "12%", "19.4%", "62%"], "A", "12/50.", "Ductility"],
      ],
    },
  },
};
