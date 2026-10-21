// ME · Applied Mechanics and Design, part 2: Theory of Machines, Vibrations, Machine Design (original content).
// Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const ME_DESIGN: Record<string, Record<string, TopicContent>> = {
  "Theory of Machines": {
    "Displacement, velocity and acceleration analysis of plane mechanisms": {
      lesson: [
        { id: "dof", type: "formula", label: "Degrees of freedom (Grübler / Kutzbach)", expression: "F = 3(n − 1) − 2j − h", note: "n links, j lower pairs, h higher pairs. A four-bar has F = 3 × 3 − 2 × 4 = 1." },
        { id: "grashof", type: "text", heading: "Grashof's criterion", body: "With shortest link s, longest l and the others p, q: if s + l ≤ p + q, at least one link can rotate fully. Fixing the link next to the shortest gives a crank–rocker; fixing the shortest gives a double crank; fixing the link opposite the shortest gives a double rocker." },
        { id: "ic", type: "table", caption: "Velocity tools", headers: ["Tool", "Statement"], rows: [["Relative velocity", "v_BA = ω × AB, perpendicular to AB"], ["Number of instantaneous centres", "n(n − 1)/2"], ["Kennedy's theorem", "The three ICs of three bodies lie on a straight line"], ["Coriolis acceleration", "2vω, for a slider on a rotating link"]] },
        { id: "ex", type: "example", title: "Worked example", question: "A slider moves at 2 m/s along a link rotating at 5 rad/s. Find the Coriolis acceleration.", steps: ["a_c = 2vω = 2 × 2 × 5."], answer: "20 m/s²" },
      ],
      mcqs: [
        ["EASY", "A four-bar linkage (4 links, 4 turning pairs) has how many degrees of freedom?", ["1", "2", "0", "3"], "A", "3(4 − 1) − 2 × 4 = 1.", "Mobility"],
        ["EASY", "A mechanism with 6 links has how many instantaneous centres?", ["15", "12", "6", "30"], "A", "6 × 5 / 2.", "Instantaneous centres"],
        ["MEDIUM", "In a Grashof four-bar, fixing the shortest link gives a", ["double-crank mechanism", "crank–rocker", "double-rocker", "slider–crank"], "A", "Both links adjacent to it can rotate fully.", "Grashof's criterion"],
        ["MEDIUM", "Kennedy's theorem states that the three instantaneous centres of three bodies in relative plane motion", ["lie on a straight line", "form an equilateral triangle", "coincide", "lie on a circle"], "A", "The theorem of three centres.", "Instantaneous centres"],
        ["HARD", "A slider moves at 2 m/s along a link rotating at 5 rad/s. The Coriolis acceleration is", ["20 m/s²", "10 m/s²", "50 m/s²", "2.5 m/s²"], "A", "2vω.", "Coriolis"],
        ["HARD", "A 100 mm crank turns at 300 rpm. The speed of the crank pin is about", ["3.14 m/s", "31.4 m/s", "1.57 m/s", "0.31 m/s"], "A", "ω = 31.4 rad/s; v = ωr.", "Velocity"],
      ],
    },
    "Dynamic analysis of linkages": {
      lesson: [
        { id: "dal", type: "text", heading: "D'Alembert's principle", body: "Add an inertia force −ma (and inertia torque −Iα) to each moving link; the problem then becomes one of static equilibrium. The inertia force acts opposite to the acceleration." },
        { id: "piston", type: "formula", label: "Piston acceleration in a slider–crank (n = connecting rod / crank)", expression: "a = ω² r (cos θ + cos 2θ / n)", note: "Primary part ω²r cos θ, secondary part ω²r cos 2θ / n." },
        { id: "ex", type: "example", title: "Worked example", question: "ω = 100 rad/s, r = 0.05 m, n = 4. Find the piston acceleration at θ = 0° and 90°.", steps: ["θ = 0: 10 000 × 0.05 × (1 + 0.25) = 625 m/s².", "θ = 90°: 10 000 × 0.05 × (0 − 1/4) = −125 m/s²."], answer: "625 m/s² and 125 m/s² (towards the crank)" },
      ],
      mcqs: [
        ["EASY", "D'Alembert's principle turns a dynamics problem into one of", ["statics, by adding inertia forces", "kinematics only", "energy conservation", "pure rotation"], "A", "Inertia forces balance the applied forces.", "D'Alembert"],
        ["EASY", "The inertia force on a body acts", ["opposite to its acceleration", "along its velocity", "along its acceleration", "perpendicular to its velocity"], "A", "−ma.", "Inertia force"],
        ["MEDIUM", "At the inner dead centre (θ = 0), the piston acceleration of a slider–crank is", ["ω²r(1 + 1/n)", "ω²r(1 − 1/n)", "ω²r", "zero"], "A", "cos 0 + cos 0 / n.", "Piston acceleration"],
        ["MEDIUM", "With ω = 100 rad/s, r = 0.05 m and n = 4, the piston acceleration at θ = 0 is", ["625 m/s²", "500 m/s²", "125 m/s²", "750 m/s²"], "A", "500 × 1.25.", "Piston acceleration"],
        ["HARD", "For the same slider–crank at θ = 90°, the magnitude of the piston acceleration is", ["125 m/s²", "0", "500 m/s²", "625 m/s²"], "A", "Only the secondary term remains: ω²r/n.", "Piston acceleration"],
        ["HARD", "The primary unbalanced force of a reciprocating mass m is", ["m ω² r cos θ", "m ω² r cos 2θ", "m ω² r / n", "m ω r"], "A", "From the primary part of the acceleration.", "Inertia force"],
      ],
    },
    Cams: {
      lesson: [
        { id: "motions", type: "table", caption: "Follower motions", headers: ["Motion", "Feature"], rows: [["Uniform velocity", "Infinite acceleration at the start and end: only for slow cams"], ["Simple harmonic (SHM)", "Smooth velocity; acceleration jumps at the ends"], ["Uniform acceleration / retardation", "Lowest peak acceleration"], ["Cycloidal", "Acceleration starts and ends at zero: no jerk spikes; best for high speed"]] },
        { id: "shm", type: "formula", label: "SHM: rise h over cam angle β at speed ω", expression: "v_max = πhω / (2β),  a_max = π²hω² / (2β²)" },
        { id: "pa", type: "text", heading: "Pressure angle", body: "The pressure angle is between the follower's direction of motion and the normal to the cam profile at contact. Large pressure angles cause side thrust and jamming; a bigger base circle reduces it." },
        { id: "ex", type: "example", title: "Worked example", question: "SHM rise of 20 mm over 90° at 10 rad/s. Find v_max.", steps: ["β = π/2.", "v_max = π × 20 × 10 / (2 × π/2) = 200 mm/s."], answer: "200 mm/s" },
      ],
      mcqs: [
        ["EASY", "Which follower motion has theoretically infinite acceleration at the start and end of the rise?", ["Uniform velocity", "SHM", "Cycloidal", "Uniform acceleration"], "A", "Velocity jumps instantly.", "Follower motions"],
        ["EASY", "Cycloidal motion is preferred for high-speed cams because", ["acceleration has no sudden jumps", "it gives the largest lift", "it is easiest to make", "velocity is constant"], "A", "Acceleration starts and ends at zero.", "Follower motions"],
        ["MEDIUM", "The pressure angle of a cam is the angle between", ["the follower's motion and the normal to the cam profile", "the cam axis and the follower", "two successive profile points", "the base circle and the pitch curve"], "A", "Definition.", "Pressure angle"],
        ["MEDIUM", "An SHM follower rises 20 mm over 90° of cam rotation at 10 rad/s. The maximum velocity is", ["200 mm/s", "100 mm/s", "400 mm/s", "20 mm/s"], "A", "πhω/(2β) with β = π/2.", "SHM"],
        ["HARD", "For the same follower, the maximum acceleration is", ["4 m/s²", "2 m/s²", "8 m/s²", "0.4 m/s²"], "A", "π²hω²/(2β²) = 4000 mm/s².", "SHM"],
        ["HARD", "To reduce the pressure angle of a cam, the designer should", ["increase the base circle radius", "increase the lift", "reduce the base circle radius", "increase the speed"], "A", "A larger cam gives a gentler profile.", "Pressure angle"],
      ],
    },
    "Gears and gear trains": {
      lesson: [
        { id: "basics", type: "table", caption: "Gear basics", headers: ["Term", "Relation"], rows: [["Module", "m = d / z"], ["Circular pitch", "p = πm"], ["Speed ratio", "N₁/N₂ = z₂/z₁"], ["Law of gearing", "Common normal at contact passes through the fixed pitch point"]] },
        { id: "trains", type: "text", heading: "Gear trains", body: "In a simple train, idlers change the direction but not the ratio. In a compound train, the ratio is the product of the individual ratios. In an epicyclic train, use the relative-speed (tabular) method." },
        { id: "epi", type: "formula", label: "Epicyclic with the ring fixed (sun input, carrier output)", expression: "N_carrier = N_sun × z_sun / (z_sun + z_ring)" },
        { id: "ex", type: "example", title: "Worked example", question: "Sun 30 teeth, ring 90 teeth fixed, sun at 400 rpm. Find the carrier speed.", steps: ["400 × 30 / (30 + 90)."], answer: "100 rpm (same direction as the sun)" },
      ],
      mcqs: [
        ["EASY", "The module of a gear is", ["pitch diameter / number of teeth", "number of teeth / pitch diameter", "circular pitch × π", "addendum / dedendum"], "A", "m = d/z.", "Basics"],
        ["EASY", "A 20-tooth pinion at 300 rpm drives a 60-tooth gear. The gear turns at", ["100 rpm", "900 rpm", "300 rpm", "60 rpm"], "A", "300 × 20/60.", "Speed ratio"],
        ["MEDIUM", "A gear has module 4 mm and 25 teeth. Its pitch diameter is", ["100 mm", "29 mm", "6.25 mm", "50 mm"], "A", "d = mz.", "Basics"],
        ["MEDIUM", "In a compound train, a 20-tooth gear drives a 40-tooth gear, and a 25-tooth gear on the same shaft drives a 50-tooth gear. With 1000 rpm in, the output is", ["250 rpm", "500 rpm", "4000 rpm", "125 rpm"], "A", "Ratio 2 × 2 = 4.", "Compound trains"],
        ["HARD", "An epicyclic train has a 30-tooth sun and a fixed 90-tooth ring. With the sun at 400 rpm, the carrier turns at", ["100 rpm", "133 rpm", "300 rpm", "1200 rpm"], "A", "400 × 30/120.", "Epicyclic trains"],
        ["HARD", "The law of gearing requires the common normal at the point of contact to always pass through", ["the fixed pitch point", "the centre of the larger gear", "the base circle", "the tip of the tooth"], "A", "This keeps the speed ratio constant.", "Law of gearing"],
      ],
    },
    "Flywheels and governors": {
      lesson: [
        { id: "roles", type: "table", caption: "Flywheel vs governor", headers: ["Device", "Controls"], rows: [["Flywheel", "Speed fluctuation within one cycle (stores and releases energy)"], ["Governor", "Mean speed over many cycles (adjusts the fuel or steam supply)"]] },
        { id: "fw", type: "formula", label: "Flywheel", expression: "ΔE = I ω² Cs,  Cs = (ωmax − ωmin) / ω" },
        { id: "gov", type: "table", caption: "Governor terms", headers: ["Term", "Meaning"], rows: [["Watt governor height", "h = g / ω² (≈ 895/N² m, N in rpm)"], ["Isochronous", "Same speed at every radius: zero range"], ["Sensitive", "Small speed change gives a large sleeve movement"], ["Hunting", "Continuous over-correction by an over-sensitive governor"]] },
        { id: "ex", type: "example", title: "Worked example", question: "I = 10 kg·m², mean ω = 100 rad/s, ΔE = 2000 J. Find Cs.", steps: ["Cs = ΔE / (Iω²) = 2000 / (10 × 10 000)."], answer: "0.02" },
      ],
      mcqs: [
        ["EASY", "The function of a flywheel is to", ["reduce speed fluctuation within a cycle", "keep the mean speed constant over many cycles", "increase engine power", "balance reciprocating masses"], "A", "It stores energy when there is excess and releases it when short.", "Flywheel"],
        ["EASY", "A governor controls", ["the mean speed, by varying the fuel supply", "fluctuation within each cycle", "the engine's torque directly", "the crank angle"], "A", "It acts over many cycles.", "Governor"],
        ["MEDIUM", "The height of a Watt governor running at 60 rpm is about", ["0.248 m", "0.5 m", "0.0248 m", "2.48 m"], "A", "h = g/ω² = 9.81/(2π)².", "Watt governor"],
        ["MEDIUM", "An isochronous governor has", ["the same equilibrium speed at all sleeve positions", "the largest range of speed", "no sleeve", "infinite stability"], "A", "Zero speed range.", "Governor terms"],
        ["HARD", "A flywheel has I = 10 kg·m², mean speed 100 rad/s and maximum energy fluctuation 2000 J. The coefficient of fluctuation of speed is", ["0.02", "0.2", "0.002", "0.04"], "A", "2000 / (10 × 100²).", "Flywheel"],
        ["HARD", "An over-sensitive governor tends to", ["hunt", "be isochronous", "stop the engine", "run at constant speed"], "A", "It keeps overshooting the correction.", "Governor terms"],
      ],
    },
    "Balancing of reciprocating and rotating masses": {
      lesson: [
        { id: "rot", type: "table", caption: "Rotating masses", headers: ["Balance", "Condition"], rows: [["Static", "Σ m r = 0 (force polygon closes)"], ["Dynamic", "Σ m r = 0 and Σ m r l = 0 (force and couple polygons close)"], ["Masses in different planes", "Needs balancing masses in at least two planes"]] },
        { id: "recip", type: "formula", label: "Reciprocating mass", expression: "Primary force m ω² r cos θ;  secondary force m ω² r cos 2θ / n", note: "The secondary force varies at twice crank speed." },
        { id: "ex", type: "example", title: "Worked example", question: "1 kg at 0.1 m rotates at 1000 rpm. Find the unbalanced force.", steps: ["ω = 2π × 1000 / 60 = 104.7 rad/s.", "F = m r ω² = 1 × 0.1 × 104.7²."], answer: "≈ 1096 N" },
        { id: "tip", type: "callout", variant: "tip", body: "Unbalanced force grows with ω²: doubling the speed quadruples it." },
      ],
      mcqs: [
        ["EASY", "Static balance of rotating masses requires", ["Σ m r = 0", "Σ m r l = 0 only", "Σ m = 0", "Σ r = 0"], "A", "No net centrifugal force.", "Rotating masses"],
        ["EASY", "Complete (dynamic) balance requires", ["both the force and the couple polygons to close", "only the force polygon to close", "only the couple polygon to close", "equal masses"], "A", "No net force and no net couple.", "Rotating masses"],
        ["MEDIUM", "A 2 kg mass at 0.2 m radius is balanced by a mass at 0.1 m radius opposite it. That mass is", ["4 kg", "1 kg", "2 kg", "0.4 kg"], "A", "m × 0.1 = 2 × 0.2.", "Rotating masses"],
        ["MEDIUM", "The secondary unbalanced force of a reciprocating engine varies at", ["twice the crank speed", "crank speed", "half the crank speed", "four times the crank speed"], "A", "It contains cos 2θ.", "Reciprocating masses"],
        ["HARD", "1 kg at 0.1 m radius rotates at 1000 rpm. The unbalanced force is about", ["1096 N", "104.7 N", "10.47 N", "548 N"], "A", "0.1 × 104.7².", "Rotating masses"],
        ["HARD", "Masses rotating in several planes can be dynamically balanced by", ["masses in at least two planes", "a single mass in any plane", "a flywheel", "a counterweight on the crank only"], "A", "One plane can fix the force but not the couple.", "Rotating masses"],
      ],
    },
    Gyroscope: {
      lesson: [
        { id: "c", type: "formula", label: "Gyroscopic couple", expression: "C = I ω ωp", note: "I: rotor MI, ω: spin, ωp: precession, all in SI (N·m)." },
        { id: "effects", type: "table", caption: "Effects on vehicles", headers: ["Motion", "Effect"], rows: [["Aeroplane turning", "Nose raised or lowered, depending on the turn and rotor direction"], ["Ship steering", "Bow and stern raised or lowered"], ["Ship pitching", "Ship turns (yaws) left or right"], ["Ship rolling (rotor along the ship)", "No gyroscopic effect: precession axis is the spin axis"]] },
        { id: "ex", type: "example", title: "Worked example", question: "An aircraft engine (I = 20 kg·m², 300 rad/s) turns at 0.2 rad/s. Find the couple.", steps: ["C = 20 × 300 × 0.2."], answer: "1200 N·m" },
      ],
      mcqs: [
        ["EASY", "The gyroscopic couple is", ["I ω ωp", "I ω²", "I ωp²", "½ I ω²"], "A", "Rate of change of angular momentum due to precession.", "Gyroscopic couple"],
        ["EASY", "The SI unit of gyroscopic couple is", ["N·m", "kg·m²", "rad/s", "N"], "A", "It is a moment.", "Gyroscopic couple"],
        ["MEDIUM", "A rotor with I = 0.5 kg·m² spins at 200 rad/s and precesses at 1 rad/s. The gyroscopic couple is", ["100 N·m", "200 N·m", "50 N·m", "400 N·m"], "A", "0.5 × 200 × 1.", "Gyroscopic couple"],
        ["MEDIUM", "If the rotor's moment of inertia is doubled (same speeds), the gyroscopic couple", ["doubles", "halves", "quadruples", "is unchanged"], "A", "C ∝ I.", "Gyroscopic couple"],
        ["HARD", "An aircraft engine with I = 20 kg·m² spins at 300 rad/s while the plane turns at 0.2 rad/s. The gyroscopic couple is", ["1200 N·m", "600 N·m", "6000 N·m", "120 N·m"], "A", "20 × 300 × 0.2.", "Aeroplanes"],
        ["HARD", "A ship's turbine rotor is along the ship's length. When the ship rolls, the gyroscopic effect is", ["none", "pitching", "steering", "both pitching and steering"], "A", "Rolling is about the same axis as the spin.", "Ships"],
      ],
    },
  },

  Vibrations: {
    "Free and forced vibration (single and two degrees of freedom)": {
      lesson: [
        { id: "free", type: "formula", label: "Undamped natural frequency", expression: "ωn = √(k/m) = √(g/δst),  fn = ωn / 2π" },
        { id: "springs", type: "table", caption: "Springs", headers: ["Arrangement", "Equivalent stiffness"], rows: [["Parallel", "k₁ + k₂"], ["Series", "k₁k₂ / (k₁ + k₂)"]] },
        { id: "forced", type: "formula", label: "Forced response (r = ω/ωn)", expression: "X = (F₀/k) / √[(1 − r²)² + (2ζr)²]", note: "The magnification factor is X / (F₀/k)." },
        { id: "two", type: "text", heading: "Two degrees of freedom", body: "A system with two independent coordinates has two natural frequencies and two mode shapes. A free–free system (no ground spring) has one zero frequency: rigid-body motion." },
        { id: "ex", type: "example", title: "Worked example", question: "A mass sags 10 mm under its own weight on a spring. Find fn.", steps: ["ωn = √(9.81/0.01) = 31.3 rad/s.", "fn = 31.3 / 2π."], answer: "≈ 4.98 Hz" },
      ],
      mcqs: [
        ["EASY", "A 2 kg mass on an 800 N/m spring has a natural frequency of", ["20 rad/s", "400 rad/s", "40 rad/s", "10 rad/s"], "A", "√(800/2).", "Natural frequency"],
        ["EASY", "Two identical springs of stiffness k in series have an equivalent stiffness of", ["k/2", "2k", "k", "k²"], "A", "k·k/(k + k).", "Springs"],
        ["MEDIUM", "A spring–mass system has a static deflection of 10 mm. Its natural frequency is about", ["4.98 Hz", "31.3 Hz", "9.81 Hz", "1.59 Hz"], "A", "√(g/δ)/2π.", "Natural frequency"],
        ["MEDIUM", "A two-degree-of-freedom system has how many natural frequencies?", ["2", "1", "3", "4"], "A", "One per degree of freedom.", "Two DOF"],
        ["HARD", "Two equal masses m are joined by a spring k and are otherwise free. The natural frequencies are", ["0 and √(2k/m)", "√(k/m) and √(3k/m)", "√(k/m) and √(2k/m)", "0 and √(k/m)"], "A", "Rigid-body mode and the out-of-phase mode with reduced mass m/2.", "Two DOF"],
        ["HARD", "An undamped system is forced at half its natural frequency. The magnification factor is", ["1.33", "2", "0.75", "4"], "A", "1/(1 − 0.25).", "Forced vibration"],
      ],
    },
    "Damping estimation and effects": {
      lesson: [
        { id: "cc", type: "formula", label: "Critical damping and damping ratio", expression: "c_c = 2√(km) = 2mωn,  ζ = c / c_c" },
        { id: "cases", type: "table", caption: "Cases", headers: ["ζ", "Behaviour"], rows: [["< 1 (underdamped)", "Decaying oscillation at ωd = ωn√(1 − ζ²)"], ["= 1 (critical)", "Fastest return without oscillation"], ["> 1 (overdamped)", "Slow return, no oscillation"]] },
        { id: "log", type: "formula", label: "Logarithmic decrement", expression: "δ = ln(xₙ / xₙ₊₁) = 2πζ / √(1 − ζ²) ≈ 2πζ" },
        { id: "ex", type: "example", title: "Worked example", question: "Successive amplitudes are 10 mm and 5 mm. Estimate ζ.", steps: ["δ = ln 2 = 0.693.", "ζ = δ / √(4π² + δ²) ≈ 0.11."], answer: "≈ 0.11" },
      ],
      mcqs: [
        ["EASY", "The critical damping coefficient of a spring–mass system is", ["2√(km)", "√(km)", "√(k/m)", "2km"], "A", "2mωn.", "Critical damping"],
        ["EASY", "A system with ζ > 1 is", ["overdamped and does not oscillate", "underdamped", "critically damped", "undamped"], "A", "It creeps back to equilibrium.", "Damping cases"],
        ["MEDIUM", "m = 1 kg, k = 100 N/m and c = 4 N·s/m. The damping ratio is", ["0.2", "0.04", "0.4", "2"], "A", "c_c = 20; 4/20.", "Damping ratio"],
        ["MEDIUM", "ωn = 10 rad/s and ζ = 0.6. The damped natural frequency is", ["8 rad/s", "6 rad/s", "10 rad/s", "4 rad/s"], "A", "10√(1 − 0.36).", "Damped frequency"],
        ["HARD", "Successive peak amplitudes are 10 mm and 5 mm. The damping ratio is about", ["0.11", "0.69", "0.22", "0.05"], "A", "δ = ln 2; ζ ≈ δ/2π.", "Logarithmic decrement"],
        ["HARD", "A critically damped system, displaced and released, returns to equilibrium", ["in the shortest time without oscillating", "after one oscillation", "never", "slower than an overdamped one"], "A", "That is why instruments are made near-critically damped.", "Damping cases"],
      ],
    },
    "Vibration isolation and transmissibility": {
      lesson: [
        { id: "tr", type: "formula", label: "Transmissibility", expression: "TR = √[1 + (2ζr)²] / √[(1 − r²)² + (2ζr)²]" },
        { id: "rules", type: "table", caption: "What TR tells you", headers: ["Frequency ratio r", "Effect"], rows: [["r < √2", "TR > 1: the mount amplifies"], ["r = √2", "TR = 1 for every ζ"], ["r > √2", "TR < 1: isolation; more damping now makes it worse"]] },
        { id: "ex", type: "example", title: "Designing a mount", question: "A machine runs at 1500 rpm. With an undamped mount, what static deflection gives TR = 0.1?", steps: ["1/(r² − 1) = 0.1 → r² = 11.", "ω = 157.1 rad/s → ωn = 157.1/√11 = 47.4 rad/s.", "δ = g/ωn² = 9.81 / 2245."], answer: "≈ 4.4 mm" },
        { id: "tip", type: "callout", variant: "tip", body: "Isolation needs a soft mount: a low natural frequency compared with the running speed. Some damping is still useful to pass through resonance during start-up." },
      ],
      mcqs: [
        ["EASY", "Vibration isolation is achieved when the frequency ratio r is", ["greater than √2", "less than 1", "equal to 1", "less than √2"], "A", "Only then TR < 1.", "Isolation"],
        ["EASY", "At r = √2, the transmissibility is", ["1", "0", "∞", "0.5"], "A", "For any damping.", "Transmissibility"],
        ["MEDIUM", "For an undamped mount at r = 3, the transmissibility is", ["0.125", "0.33", "0.11", "1.125"], "A", "1/(9 − 1).", "Transmissibility"],
        ["MEDIUM", "For r > √2, increasing the damping", ["increases the transmissibility", "decreases the transmissibility", "has no effect", "makes TR zero"], "A", "Damping hurts isolation above √2.", "Isolation"],
        ["HARD", "A machine at 1500 rpm needs TR = 0.1 with an undamped mount. The required static deflection is about", ["4.4 mm", "0.44 mm", "44 mm", "2.2 mm"], "A", "r² = 11, ωn = 47.4 rad/s, δ = g/ωn².", "Mount design"],
        ["HARD", "For an undamped mount at r = 2, the transmissibility is", ["0.333", "0.25", "0.5", "1"], "A", "1/(4 − 1).", "Transmissibility"],
      ],
    },
    Resonance: {
      lesson: [
        { id: "def", type: "text", heading: "Resonance", body: "When the forcing frequency equals the natural frequency (r = 1), the amplitude of an undamped system grows without limit; with damping it is limited only by damping. The response lags the force by 90° at resonance." },
        { id: "mf", type: "formula", label: "Amplitude at resonance", expression: "Magnification factor = 1 / (2ζ)", note: "Peak response is at r = √(1 − 2ζ²), slightly below 1." },
        { id: "ex", type: "example", title: "Worked example", question: "A machine on springs has ωn = 50 rad/s. At what speed does it resonate?", steps: ["N = 50 × 60 / 2π."], answer: "≈ 477 rpm" },
        { id: "trap", type: "callout", variant: "trap", body: "A machine that runs above resonance passes through it every start and stop. Run up quickly, or add enough damping to keep that transient amplitude small." },
      ],
      mcqs: [
        ["EASY", "Resonance occurs when the forcing frequency equals", ["the natural frequency", "twice the natural frequency", "the damped frequency squared", "zero"], "A", "r = 1.", "Definition"],
        ["EASY", "At resonance, the amplitude of a damped system is limited by", ["damping", "mass", "stiffness", "the forcing frequency"], "A", "The inertia and spring terms cancel.", "Definition"],
        ["MEDIUM", "With ζ = 0.05, the magnification factor at resonance is", ["10", "20", "5", "0.1"], "A", "1/(2 × 0.05).", "Magnification"],
        ["MEDIUM", "At resonance, the displacement lags the exciting force by", ["90°", "0°", "180°", "45°"], "A", "Standard result for r = 1.", "Phase"],
        ["HARD", "For a damped system, the peak amplitude occurs at a frequency ratio of", ["√(1 − 2ζ²)", "1", "√2", "1/(2ζ)"], "A", "Slightly below the natural frequency.", "Peak response"],
        ["HARD", "A machine on springs has ωn = 50 rad/s. It resonates at about", ["477 rpm", "50 rpm", "300 rpm", "3000 rpm"], "A", "50 × 60/2π.", "Resonance speed"],
      ],
    },
    "Critical speeds of shafts": {
      lesson: [
        { id: "def", type: "text", heading: "Whirling", body: "A rotor's centre of mass is never exactly on the shaft axis. At the critical (whirling) speed, the speed equals the natural frequency of transverse vibration and the deflection grows large. Above it, the centre of mass moves back towards the bearing axis (self-centring)." },
        { id: "wc", type: "formula", label: "Critical speed", expression: "ωc = √(k/m) = √(g/δ)", note: "δ is the static deflection of the shaft under the rotor's weight." },
        { id: "dunk", type: "formula", label: "Dunkerley's method (several loads)", expression: "1/f² = 1/f₁² + 1/f₂² + …" },
        { id: "ex", type: "example", title: "Worked example", question: "A rotor deflects the shaft by 1 mm. Find the critical speed.", steps: ["ωc = √(9.81/0.001) = 99.05 rad/s.", "N = 99.05 × 60 / 2π."], answer: "≈ 946 rpm" },
      ],
      mcqs: [
        ["EASY", "The critical speed of a shaft equals", ["the natural frequency of its transverse vibration", "its torsional natural frequency", "the speed at maximum power", "half its natural frequency"], "A", "Whirling resonance.", "Definition"],
        ["EASY", "Whirling of a shaft is caused by", ["the rotor's centre of mass being off the shaft axis", "torsional load", "bearing friction alone", "axial thrust"], "A", "Eccentricity creates a rotating force.", "Cause"],
        ["MEDIUM", "A rotor deflects its shaft by 1 mm statically. The critical speed is about", ["946 rpm", "99 rpm", "9810 rpm", "300 rpm"], "A", "√(9810) rad/s ≈ 99 rad/s.", "Critical speed"],
        ["MEDIUM", "Well above the critical speed, the rotor's centre of mass", ["moves towards the bearing axis", "moves farther from the axis", "stays at the same eccentricity", "becomes unstable always"], "A", "Self-centring.", "Behaviour"],
        ["HARD", "Loads alone give natural frequencies of 30 Hz and 40 Hz. By Dunkerley's method the combined frequency is", ["24 Hz", "70 Hz", "35 Hz", "50 Hz"], "A", "1/f² = 1/900 + 1/1600.", "Dunkerley"],
        ["HARD", "If a shaft's stiffness is quadrupled (same rotor), its critical speed", ["doubles", "quadruples", "halves", "is unchanged"], "A", "ωc ∝ √k.", "Critical speed"],
      ],
    },
    "Control systems: PID controller, transfer function": {
      lesson: [
        { id: "tf", type: "text", heading: "Transfer function", body: "The transfer function is the Laplace transform of the output divided by that of the input, with zero initial conditions. With forward path G and feedback H, the closed loop is G / (1 + GH)." },
        { id: "second", type: "formula", label: "Standard second-order system", expression: "ωn² / (s² + 2ζωn s + ωn²)" },
        { id: "pid", type: "table", caption: "PID actions", headers: ["Action", "Main effect"], rows: [["Proportional (P)", "Faster response, but leaves a steady-state error"], ["Integral (I)", "Removes steady-state error; can add overshoot"], ["Derivative (D)", "Adds damping; reduces overshoot"]] },
        { id: "fv", type: "formula", label: "Final value theorem", expression: "lim t→∞ y(t) = lim s→0 s Y(s)" },
        { id: "ex", type: "example", title: "Worked example", question: "Find ωn and ζ for 25 / (s² + 6s + 25).", steps: ["ωn² = 25 → ωn = 5.", "2ζωn = 6 → ζ = 0.6."], answer: "ωn = 5 rad/s, ζ = 0.6" },
      ],
      mcqs: [
        ["EASY", "With unity feedback, the closed-loop transfer function of G is", ["G / (1 + G)", "G / (1 − G)", "1 / (1 + G)", "G"], "A", "H = 1.", "Closed loop"],
        ["EASY", "Integral action in a controller", ["eliminates steady-state error", "adds damping", "reduces rise time only", "has no effect on accuracy"], "A", "It keeps acting while any error remains.", "PID"],
        ["MEDIUM", "For 25 / (s² + 6s + 25), the natural frequency and damping ratio are", ["5 rad/s and 0.6", "25 rad/s and 0.3", "5 rad/s and 0.3", "6 rad/s and 0.5"], "A", "ωn² = 25, 2ζωn = 6.", "Second-order systems"],
        ["MEDIUM", "The steady-state value of the unit-step response of 10 / (s + 5) is", ["2", "10", "0.5", "5"], "A", "Final value: s × (1/s) × 10/(s + 5) at s = 0.", "Final value theorem"],
        ["HARD", "Derivative action in a PID controller mainly", ["adds damping and reduces overshoot", "removes steady-state error", "increases steady-state gain", "slows the response"], "A", "It reacts to the rate of change of error.", "PID"],
        ["HARD", "A type-0 unity-feedback system has position error constant Kp = 9. Its steady-state error to a unit step is", ["0.1", "0.9", "1/9", "0"], "A", "1/(1 + Kp).", "Steady-state error"],
      ],
    },
  },

  "Machine Design": {
    "Design for static and dynamic loading": {
      lesson: [
        { id: "fos", type: "formula", label: "Factor of safety", expression: "N = failure stress / working stress", note: "Failure stress is yield for ductile parts, ultimate for brittle ones." },
        { id: "kt", type: "table", caption: "Stress concentration", headers: ["Factor", "Meaning"], rows: [["Kt (theoretical)", "Peak / nominal stress; depends only on geometry"], ["q (notch sensitivity)", "0 (insensitive) to 1 (fully sensitive)"], ["Kf (fatigue)", "1 + q (Kt − 1)"]] },
        { id: "static", type: "text", heading: "Static vs fatigue", body: "Under static load, a ductile part yields locally at a notch and redistributes stress, so Kt is usually ignored; for brittle parts it is applied. Under fluctuating load, notches start fatigue cracks, so Kf is always applied." },
        { id: "se", type: "formula", label: "Endurance limit (steel)", expression: "Se′ ≈ 0.5 Sut;  Se = ka kb kc … Se′", note: "Surface, size, load and other modifying factors reduce it." },
        { id: "ex", type: "example", title: "Worked example", question: "Kt = 2 and q = 0.8. Find Kf.", steps: ["Kf = 1 + 0.8 × (2 − 1)."], answer: "1.8" },
      ],
      mcqs: [
        ["EASY", "The factor of safety is", ["failure stress / working stress", "working stress / failure stress", "load / area", "ultimate / yield"], "A", "Definition.", "Factor of safety"],
        ["EASY", "The theoretical stress concentration factor Kt depends on", ["geometry only", "material only", "load only", "temperature"], "A", "It comes from elasticity of the shape.", "Stress concentration"],
        ["MEDIUM", "Kt = 2 and notch sensitivity q = 0.8. The fatigue stress concentration factor is", ["1.8", "1.6", "2.4", "2"], "A", "1 + q(Kt − 1).", "Stress concentration"],
        ["MEDIUM", "For a ductile part under static load, stress concentration is usually", ["ignored, because local yielding redistributes stress", "doubled", "applied as Kt", "applied as Kf"], "A", "Yielding relieves the peak.", "Static loading"],
        ["HARD", "A steel has Sut = 600 MPa. Its estimated endurance limit for a polished test specimen is", ["300 MPa", "600 MPa", "200 MPa", "450 MPa"], "A", "About 0.5 Sut.", "Endurance limit"],
        ["HARD", "With Se′ = 300 MPa, surface factor 0.8, size factor 0.85 and load factor 1, the corrected endurance limit is", ["204 MPa", "240 MPa", "255 MPa", "300 MPa"], "A", "300 × 0.8 × 0.85.", "Endurance limit"],
      ],
    },
    "Failure theories": {
      lesson: [
        { id: "theories", type: "table", caption: "Theories of failure", headers: ["Theory", "Fails when", "Use for"], rows: [["Max principal stress (Rankine)", "σ₁ = Sut", "Brittle materials"], ["Max shear stress (Tresca)", "(σmax − σmin)/2 = Sy/2", "Ductile, conservative"], ["Distortion energy (von Mises)", "√(σ₁² − σ₁σ₂ + σ₂²) = Sy", "Ductile, most accurate"]] },
        { id: "shear", type: "table", caption: "Yield strength in shear", headers: ["Theory", "Ssy"], rows: [["Tresca", "0.5 Sy"], ["von Mises", "0.577 Sy"]] },
        { id: "ex", type: "example", title: "Worked example", question: "σ₁ = 100 MPa, σ₂ = −50 MPa. Find the von Mises stress.", steps: ["√(100² − (100)(−50) + 50²) = √(10 000 + 5000 + 2500)."], answer: "≈ 132.3 MPa" },
        { id: "trap", type: "callout", variant: "trap", body: "In plane stress, include σ₃ = 0 when finding the maximum shear stress: (σmax − σmin)/2 uses the largest and smallest of all three." },
      ],
      mcqs: [
        ["EASY", "The theory of failure best suited to brittle materials is", ["maximum principal stress", "maximum shear stress", "distortion energy", "maximum strain energy"], "A", "Brittle parts fail in tension.", "Theories"],
        ["EASY", "The theory that best predicts yielding of ductile materials is", ["distortion energy (von Mises)", "maximum principal stress", "maximum principal strain", "Coulomb–Mohr"], "A", "It matches test data most closely.", "Theories"],
        ["MEDIUM", "By von Mises, the shear yield strength is about", ["0.577 Sy", "0.5 Sy", "Sy", "0.707 Sy"], "A", "1/√3.", "Shear yield"],
        ["MEDIUM", "σ₁ = 100 MPa, σ₂ = −50 MPa, σ₃ = 0. The maximum shear stress is", ["75 MPa", "50 MPa", "25 MPa", "150 MPa"], "A", "(100 − (−50))/2.", "Tresca"],
        ["HARD", "For σ₁ = 100 MPa and σ₂ = −50 MPa (plane stress), the von Mises stress is about", ["132 MPa", "150 MPa", "112 MPa", "87 MPa"], "A", "√17 500.", "von Mises"],
        ["HARD", "By Tresca, a steel with Sy = 250 MPa yields in pure shear at", ["125 MPa", "144 MPa", "250 MPa", "177 MPa"], "A", "0.5 Sy.", "Shear yield"],
      ],
    },
    "Fatigue strength and the S-N diagram": {
      lesson: [
        { id: "sn", type: "text", heading: "The S–N diagram", body: "Alternating stress amplitude is plotted against the number of cycles to failure (log scale). Steels flatten out at the endurance limit (around 10⁶ cycles): below it, life is effectively infinite. Aluminium alloys have no clear endurance limit." },
        { id: "stresses", type: "formula", label: "Mean and alternating stress", expression: "σm = (σmax + σmin)/2,  σa = (σmax − σmin)/2" },
        { id: "lines", type: "table", caption: "Mean-stress criteria (factor of safety N)", headers: ["Criterion", "Equation"], rows: [["Soderberg", "σa/Se + σm/Sy = 1/N (most conservative)"], ["Goodman", "σa/Se + σm/Sut = 1/N"], ["Gerber", "Nσa/Se + (Nσm/Sut)² = 1"]] },
        { id: "ex", type: "example", title: "Worked example", question: "Se = 200 MPa, Sut = 600 MPa, σm = 150 MPa. Allowed σa by Goodman (N = 1)?", steps: ["σa = Se (1 − σm/Sut) = 200 × 0.75."], answer: "150 MPa" },
      ],
      mcqs: [
        ["EASY", "The endurance limit is the stress amplitude", ["below which a part can survive indefinitely", "at which the part yields", "at the ultimate strength", "at 1000 cycles"], "A", "The flat part of the S–N curve for steels.", "Endurance limit"],
        ["EASY", "Which material typically has no distinct endurance limit?", ["Aluminium alloys", "Plain carbon steel", "Alloy steel", "Titanium alloys"], "A", "Its S–N curve keeps falling.", "Endurance limit"],
        ["MEDIUM", "A stress cycles between 200 MPa and −50 MPa. The mean and alternating stresses are", ["75 and 125 MPa", "125 and 75 MPa", "150 and 50 MPa", "100 and 100 MPa"], "A", "(200 − 50)/2 and (200 + 50)/2.", "Stress components"],
        ["MEDIUM", "The Soderberg line uses which strength for the mean-stress axis?", ["Yield strength", "Ultimate strength", "Endurance limit", "Shear strength"], "A", "That is why it is the most conservative.", "Mean-stress criteria"],
        ["HARD", "Se = 200 MPa, Sut = 600 MPa and σm = 150 MPa. By Goodman (N = 1), the allowable alternating stress is", ["150 MPa", "100 MPa", "200 MPa", "175 MPa"], "A", "200 (1 − 150/600).", "Goodman"],
        ["HARD", "The most conservative of the Gerber, Goodman and Soderberg criteria is", ["Soderberg", "Goodman", "Gerber", "They are identical"], "A", "It uses yield instead of ultimate strength.", "Mean-stress criteria"],
      ],
    },
    "Bolted, riveted and welded joints": {
      lesson: [
        { id: "rivet", type: "table", caption: "Riveted joint failure modes (pitch p, rivet d, plate t)", headers: ["Mode", "Strength"], rows: [["Tearing of plate", "(p − d) t σt"], ["Shearing of rivet", "(π/4) d² τ × shear planes"], ["Crushing", "d t σc"], ["Efficiency", "Least strength / (p t σt)"]] },
        { id: "weld", type: "formula", label: "Fillet weld", expression: "Throat t = 0.707 s;  strength P = 0.707 s L τ", note: "s is the leg size, L the weld length." },
        { id: "bolt", type: "text", heading: "Bolted joints", body: "Bolts are sized on the tensile stress area of the thread. Preload clamps the joint so it does not separate under service load, which also cuts the fluctuating stress the bolt sees and so improves fatigue life." },
        { id: "ex", type: "example", title: "Worked example", question: "Fillet weld, leg 10 mm, length 100 mm, τ = 100 MPa. Find the load capacity.", steps: ["0.707 × 10 × 100 × 100 N."], answer: "≈ 70.7 kN" },
      ],
      mcqs: [
        ["EASY", "The throat thickness of a fillet weld with leg size s is", ["0.707 s", "s", "0.5 s", "1.414 s"], "A", "s cos 45°.", "Welds"],
        ["EASY", "The efficiency of a riveted joint is", ["least joint strength / strength of the solid plate", "rivet strength / plate strength", "plate thickness / rivet diameter", "pitch / diameter"], "A", "Definition.", "Riveted joints"],
        ["MEDIUM", "A fillet weld has leg 10 mm and length 100 mm. With τ = 100 MPa, it carries about", ["70.7 kN", "100 kN", "141 kN", "50 kN"], "A", "0.707 × 10 × 100 × 100 N.", "Welds"],
        ["MEDIUM", "A 20 mm rivet in single shear with τ = 80 MPa carries about", ["25.1 kN", "50.3 kN", "12.6 kN", "32 kN"], "A", "(π/4) × 400 × 80 N.", "Riveted joints"],
        ["HARD", "Pitch 60 mm, rivet 20 mm, plate 10 mm, σt = 100 MPa. If tearing is the weakest mode, the joint efficiency is", ["66.7%", "33.3%", "75%", "50%"], "A", "(60 − 20)/60.", "Riveted joints"],
        ["HARD", "Bolt preload is used mainly to", ["keep the joint from separating and improve fatigue life", "reduce the bolt's tensile area", "allow the joint to slip", "make disassembly easier"], "A", "Clamped joints carry fluctuations mostly through the members.", "Bolted joints"],
      ],
    },
    Shafts: {
      lesson: [
        { id: "eq", type: "table", caption: "Combined bending (M) and torsion (T)", headers: ["Quantity", "Formula", "Used with"], rows: [["Equivalent torque", "Te = √(M² + T²)", "Max shear stress: τ = 16Te / πd³"], ["Equivalent moment", "Me = ½[M + √(M² + T²)]", "Max normal stress: σ = 32Me / πd³"]] },
        { id: "stiff", type: "text", heading: "Strength and stiffness", body: "Size the shaft for strength, then check stiffness: angle of twist (often limited to about 0.25° per metre) and lateral deflection at gears and bearings. Keyways and shoulders add stress concentration." },
        { id: "ex", type: "example", title: "Worked example", question: "M = 3 kN·m, T = 4 kN·m, τallow = 50 MPa. Find d.", steps: ["Te = 5 kN·m.", "d³ = 16 × 5 × 10⁶ / (π × 50) = 509 296 mm³.", "d ≈ 79.9 mm."], answer: "≈ 80 mm" },
      ],
      mcqs: [
        ["EASY", "The equivalent twisting moment for a shaft under M and T is", ["√(M² + T²)", "M + T", "½(M + T)", "M² + T²"], "A", "Used with the maximum shear stress theory.", "Combined loading"],
        ["EASY", "The equivalent bending moment for a shaft under M and T is", ["½[M + √(M² + T²)]", "√(M² + T²)", "M + T", "M − T"], "A", "Used with the maximum normal stress theory.", "Combined loading"],
        ["MEDIUM", "M = 3 kN·m and T = 4 kN·m. The equivalent twisting moment is", ["5 kN·m", "7 kN·m", "3.5 kN·m", "1 kN·m"], "A", "√(9 + 16).", "Combined loading"],
        ["MEDIUM", "For the same loads, the equivalent bending moment is", ["4 kN·m", "5 kN·m", "3 kN·m", "8 kN·m"], "A", "½(3 + 5).", "Combined loading"],
        ["HARD", "With Te = 5 kN·m and τallow = 50 MPa, the required solid shaft diameter is about", ["80 mm", "60 mm", "100 mm", "50 mm"], "A", "d³ = 16Te/(πτ) ≈ 509 000 mm³.", "Sizing"],
        ["HARD", "Designing a shaft for rigidity means limiting", ["the angle of twist and lateral deflection", "the ultimate strength", "the number of keys", "the surface hardness"], "A", "Stiffness, not strength.", "Stiffness"],
      ],
    },
    "Gears and belt drives": {
      lesson: [
        { id: "lewis", type: "formula", label: "Lewis bending equation (gear tooth)", expression: "Ft = σ b m Y", note: "b face width, m module, Y Lewis form factor. Dynamic and wear loads (Buckingham) are checked as well." },
        { id: "belt", type: "table", caption: "Belt drives", headers: ["Quantity", "Formula"], rows: [["Tension ratio", "T₁/T₂ = e^(μθ)"], ["Power", "(T₁ − T₂) v"], ["Centrifugal tension", "Tc = m v² (m per unit length)"], ["Maximum power", "When Tc = Tmax/3, i.e. v = √(Tmax / 3m)"]] },
        { id: "ex", type: "example", title: "Worked example", question: "T₁ = 1000 N, T₂ = 400 N, v = 10 m/s. Find the power.", steps: ["(1000 − 400) × 10 W."], answer: "6 kW" },
      ],
      mcqs: [
        ["EASY", "The Lewis equation gives a gear tooth's", ["bending strength", "wear strength", "dynamic load", "efficiency"], "A", "The tooth treated as a cantilever.", "Gears"],
        ["EASY", "The power transmitted by a belt is", ["(T₁ − T₂) v", "(T₁ + T₂) v", "T₁ v", "T₁T₂ v"], "A", "Net pull times speed.", "Belts"],
        ["MEDIUM", "T₁ = 1000 N, T₂ = 400 N and v = 10 m/s. The power is", ["6 kW", "14 kW", "10 kW", "4 kW"], "A", "600 × 10 W.", "Belts"],
        ["MEDIUM", "A belt transmits maximum power when the centrifugal tension equals", ["Tmax/3", "Tmax/2", "Tmax", "2Tmax/3"], "A", "Differentiate power with respect to v.", "Belts"],
        ["HARD", "Tmax = 1500 N and the belt mass is 0.5 kg/m. The speed for maximum power is about", ["31.6 m/s", "54.8 m/s", "17.3 m/s", "10 m/s"], "A", "√(1500 / 1.5).", "Belts"],
        ["HARD", "σ = 100 MPa, face width 40 mm, module 4 mm and Y = 0.3. The Lewis beam strength is", ["4800 N", "12 000 N", "1200 N", "48 000 N"], "A", "100 × 40 × 4 × 0.3.", "Gears"],
      ],
    },
    "Rolling and sliding contact bearings": {
      lesson: [
        { id: "life", type: "formula", label: "Rolling bearing life", expression: "L₁₀ = (C / P)ᵃ million revolutions", note: "a = 3 for ball bearings, 10/3 for roller bearings. L₁₀: 90% of bearings survive." },
        { id: "sliding", type: "table", caption: "Sliding (journal) bearings", headers: ["Idea", "Detail"], rows: [["Hydrodynamic lubrication", "Shaft rotation drags oil into a wedge that lifts it"], ["Sommerfeld number", "S = (r/c)² μN / P: used with design charts"], ["Petroff's equation", "Friction of a lightly loaded, concentric bearing"]] },
        { id: "ex", type: "example", title: "Worked example", question: "A ball bearing has C/P = 2. Find its L₁₀ life.", steps: ["2³ = 8."], answer: "8 million revolutions" },
        { id: "tip", type: "callout", variant: "tip", body: "Life is very sensitive to load: doubling the load on a ball bearing cuts its life to one-eighth." },
      ],
      mcqs: [
        ["EASY", "The load–life exponent for ball bearings is", ["3", "10/3", "2", "1"], "A", "L = (C/P)³.", "Bearing life"],
        ["EASY", "The L₁₀ life of a bearing is the life that", ["90% of bearings reach or exceed", "10% reach", "every bearing reaches", "the average bearing reaches"], "A", "10% may fail before it.", "Bearing life"],
        ["MEDIUM", "A ball bearing has C/P = 2. Its rated life is", ["8 million revolutions", "2 million", "4 million", "16 million"], "A", "2³.", "Bearing life"],
        ["MEDIUM", "If the load on a ball bearing is doubled, its life becomes", ["1/8 of the original", "1/2", "1/4", "2 times"], "A", "L ∝ 1/P³.", "Bearing life"],
        ["HARD", "The Sommerfeld number is used in the design of", ["hydrodynamic journal bearings", "ball bearings", "thrust washers", "gears"], "A", "It combines viscosity, speed, load and clearance.", "Sliding bearings"],
        ["HARD", "A roller bearing has C/P = 2. Its rated life is about", ["10.1 million revolutions", "8 million", "6.7 million", "12 million"], "A", "2^(10/3).", "Bearing life"],
      ],
    },
    "Brakes, clutches and springs": {
      lesson: [
        { id: "clutch", type: "table", caption: "Friction clutch torque (one friction surface, axial force W)", headers: ["Assumption", "Torque"], rows: [["Uniform pressure (new clutch)", "(2/3) μ W (R₁³ − R₂³)/(R₁² − R₂²)"], ["Uniform wear (worn clutch)", "μ W (R₁ + R₂)/2"]] },
        { id: "band", type: "formula", label: "Band brake", expression: "T₁/T₂ = e^(μθ);  braking torque = (T₁ − T₂) r" },
        { id: "spring", type: "table", caption: "Helical springs (mean diameter D, wire d, n active coils)", headers: ["Quantity", "Formula"], rows: [["Spring index", "C = D/d"], ["Shear stress", "τ = 8PDK / πd³ (K: Wahl factor)"], ["Deflection", "δ = 8PD³n / (G d⁴)"], ["Springs in series", "k = k₁k₂/(k₁ + k₂)"]] },
        { id: "ex", type: "example", title: "Worked example", question: "P = 100 N, D = 40 mm, d = 5 mm, n = 10, G = 80 GPa. Find the deflection.", steps: ["8 × 100 × 40³ × 10 / (80 000 × 5⁴).", "= 512 × 10⁶ / 50 × 10⁶."], answer: "10.24 mm" },
        { id: "trap", type: "callout", variant: "trap", body: "Uniform wear gives the lower torque, so it is the safer assumption for design." },
      ],
      mcqs: [
        ["EASY", "The spring index is", ["D/d", "d/D", "n/d", "G/E"], "A", "Mean coil diameter over wire diameter.", "Springs"],
        ["EASY", "For a friction clutch, which assumption gives the smaller (safer) torque?", ["Uniform wear", "Uniform pressure", "Both give the same", "Neither"], "A", "Wear concentrates the pressure at the inner radius.", "Clutches"],
        ["MEDIUM", "A single-plate clutch (both sides effective) has μ = 0.3, W = 4 kN, R₁ = 0.15 m and R₂ = 0.1 m. By uniform wear, it transmits", ["300 N·m", "150 N·m", "600 N·m", "75 N·m"], "A", "2 × 0.3 × 4000 × 0.125.", "Clutches"],
        ["MEDIUM", "Springs of stiffness 100 N/mm and 300 N/mm in series have an equivalent stiffness of", ["75 N/mm", "400 N/mm", "200 N/mm", "150 N/mm"], "A", "100 × 300 / 400.", "Springs"],
        ["HARD", "A helical spring (P = 100 N, D = 40 mm, d = 5 mm, n = 10, G = 80 GPa) deflects", ["10.24 mm", "5.12 mm", "20.48 mm", "2.56 mm"], "A", "8PD³n / (Gd⁴).", "Springs"],
        ["HARD", "A band brake has μ = 0.25 and a 270° wrap. The tension ratio T₁/T₂ is about", ["3.25", "1.97", "2.72", "4.81"], "A", "e^(0.25 × 4.712).", "Brakes"],
      ],
    },
  },
};
