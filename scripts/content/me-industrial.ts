// ME · Materials, Manufacturing and Industrial Engineering, part 2: metrology, automation and industrial engineering
// (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const ME_INDUSTRIAL: Record<string, Record<string, TopicContent>> = {
  "Metrology and Inspection": {
    "Limits, fits and tolerances": {
      lesson: [
        { id: "terms", type: "table", caption: "Terms", headers: ["Term", "Meaning"], rows: [["Tolerance", "Upper limit − lower limit"], ["Hole-basis system", "Hole's lower deviation is zero (H holes); shafts vary"], ["Allowance", "Minimum clearance (or maximum interference)"], ["Tolerance unit", "i = 0.45 ∛D + 0.001 D (μm, D in mm)"]] },
        { id: "fits", type: "table", caption: "Fits", headers: ["Fit", "Condition"], rows: [["Clearance", "Smallest hole > largest shaft"], ["Interference", "Largest hole < smallest shaft"], ["Transition", "May give clearance or interference"]] },
        { id: "ex", type: "example", title: "Worked example", question: "Hole 50.000–50.025, shaft 49.950–49.975 mm. Find the clearances.", steps: ["Max clearance = 50.025 − 49.950 = 0.075 mm.", "Min clearance = 50.000 − 49.975 = 0.025 mm."], answer: "0.075 and 0.025 mm: a clearance fit" },
        { id: "tip", type: "callout", variant: "tip", body: "H7/g6 and H7/f7 are clearance fits; H7/k6 is transition; H7/p6 and H7/s6 are interference fits." },
      ],
      mcqs: [
        ["EASY", "In the hole-basis system, the hole's lower deviation is", ["zero", "maximum", "negative", "equal to the tolerance"], "A", "H-holes start at basic size.", "Hole basis"],
        ["EASY", "In an interference fit, the shaft is", ["always larger than the hole", "always smaller than the hole", "sometimes larger", "the same size"], "A", "Definition.", "Fits"],
        ["MEDIUM", "Hole 50.000–50.025 mm and shaft 49.950–49.975 mm. The maximum clearance is", ["0.075 mm", "0.025 mm", "0.050 mm", "0.100 mm"], "A", "50.025 − 49.950.", "Clearances"],
        ["MEDIUM", "The fit Ø50 H7/g6 is a", ["clearance fit", "interference fit", "transition fit", "press fit"], "A", "g-shafts lie below basic size.", "Fits"],
        ["HARD", "Hole 25.000–25.021 mm and shaft 25.022–25.035 mm. The maximum interference is", ["0.035 mm", "0.001 mm", "0.014 mm", "0.021 mm"], "A", "25.035 − 25.000.", "Interference"],
        ["HARD", "For D = 27 mm, the standard tolerance unit is about", ["1.38 μm", "0.45 μm", "2.7 μm", "13.8 μm"], "A", "0.45 × 3 + 0.027.", "Tolerance unit"],
      ],
    },
    "Linear and angular measurements": {
      lesson: [
        { id: "lc", type: "table", caption: "Least count", headers: ["Instrument", "Least count"], rows: [["Vernier", "1 MSD − 1 VSD (e.g. 10 VSD = 9 MSD → 0.1 mm)"], ["Micrometer", "Pitch / divisions on thimble (0.5/50 = 0.01 mm)"]] },
        { id: "sine", type: "formula", label: "Sine bar", expression: "sin θ = h / L", note: "Slip gauges of height h under one roller; accuracy falls above about 45°." },
        { id: "other", type: "table", caption: "Other tools", headers: ["Tool", "Use"], rows: [["Slip gauges", "Built up by wringing to any height"], ["Angle gauges", "Combine to form angles"], ["Autocollimator", "Small angular deviations, straightness, flatness"], ["Bevel protractor", "General angles"]] },
        { id: "ex", type: "example", title: "Worked example", question: "200 mm sine bar with 50 mm of slip gauges. Find θ.", steps: ["sin θ = 0.25."], answer: "≈ 14.48°" },
      ],
      mcqs: [
        ["EASY", "A micrometer with 0.5 mm pitch and 50 thimble divisions has a least count of", ["0.01 mm", "0.02 mm", "0.005 mm", "0.1 mm"], "A", "0.5 / 50.", "Least count"],
        ["EASY", "A vernier with 10 VSD = 9 MSD (1 MSD = 1 mm) has a least count of", ["0.1 mm", "0.01 mm", "0.9 mm", "1 mm"], "A", "1 − 0.9.", "Least count"],
        ["MEDIUM", "A 200 mm sine bar is set with 50 mm of slip gauges. The angle is about", ["14.5°", "25°", "11.5°", "30°"], "A", "sin⁻¹ 0.25.", "Sine bar"],
        ["MEDIUM", "Slip gauges are joined together by", ["wringing", "gluing", "clamping", "magnets"], "A", "Molecular adhesion of flat faces.", "Slip gauges"],
        ["HARD", "Sine bars become inaccurate at large angles because", ["errors in h affect θ more as θ grows", "the rollers wear", "slip gauges shrink", "cos θ grows"], "A", "dθ = dh / (L cos θ).", "Sine bar"],
        ["HARD", "An autocollimator is used to measure", ["small angular deviations, straightness and flatness", "surface roughness", "hardness", "thread pitch"], "A", "Reflected beam displacement.", "Autocollimator"],
      ],
    },
    Comparators: {
      lesson: [
        { id: "idea", type: "text", heading: "Comparison, not absolute measurement", body: "A comparator shows how far a part differs from a master or slip-gauge setting, magnifying small differences." },
        { id: "types", type: "table", caption: "Types", headers: ["Type", "Example", "Feature"], rows: [["Mechanical", "Dial indicator, lever comparator", "Simple, robust"], ["Optical", "Optical lever", "High magnification"], ["Pneumatic", "Back-pressure gauge", "Non-contact, high magnification"], ["Electrical", "LVDT", "Linear output near null; easy to record"]] },
        { id: "mag", type: "formula", label: "Lever magnification", expression: "Magnification = long arm / short arm" },
      ],
      mcqs: [
        ["EASY", "A comparator measures", ["the difference from a standard", "absolute length directly", "temperature", "hardness"], "A", "Comparison with a master.", "Principle"],
        ["EASY", "An LVDT is a", ["electrical comparator", "mechanical comparator", "pneumatic comparator", "optical flat"], "A", "Linear variable differential transformer.", "Types"],
        ["MEDIUM", "A key advantage of pneumatic comparators is", ["non-contact measurement with high magnification", "no need for a master", "very low cost", "direct digital output only"], "A", "Air jets sense the gap.", "Types"],
        ["MEDIUM", "A lever comparator with arms of 50 mm and 2 mm has a magnification of", ["25", "100", "52", "48"], "A", "50 / 2.", "Magnification"],
        ["HARD", "The output of an LVDT is linear", ["over a limited range around the null position", "over its whole stroke", "only at the ends", "never"], "A", "It saturates far from null.", "LVDT"],
        ["HARD", "A dial indicator is a", ["mechanical comparator", "pneumatic comparator", "interferometer", "CMM"], "A", "Rack, pinion and gears.", "Types"],
      ],
    },
    Interferometry: {
      lesson: [
        { id: "idea", type: "text", heading: "Using light waves as a ruler", body: "An optical flat on a surface, lit with monochromatic light, forms dark and bright bands where the air gap causes interference. Each successive fringe corresponds to a change in gap of half a wavelength." },
        { id: "eq", type: "formula", label: "Height from fringes", expression: "Δh = n × λ / 2" },
        { id: "read", type: "table", caption: "Reading the fringes", headers: ["Pattern", "Surface"], rows: [["Straight, parallel, equally spaced", "Flat (slight wedge)"], ["Curved fringes", "Convex or concave"], ["Concentric rings", "Spherical"]] },
        { id: "ex", type: "example", title: "Worked example", question: "λ = 0.6 μm and 4 fringes across a part. Find the height difference.", steps: ["4 × 0.3 μm."], answer: "1.2 μm" },
      ],
      mcqs: [
        ["EASY", "Interferometry relies on", ["interference of light waves", "magnetism", "eddy currents", "air pressure"], "A", "Path differences of light.", "Principle"],
        ["EASY", "Each fringe seen under an optical flat represents a height change of", ["λ/2", "λ", "2λ", "λ/4"], "A", "Light crosses the gap twice.", "Fringes"],
        ["MEDIUM", "With λ = 0.6 μm, 4 fringes correspond to a height difference of", ["1.2 μm", "2.4 μm", "0.6 μm", "4 μm"], "A", "4 × λ/2.", "Fringes"],
        ["MEDIUM", "Straight, parallel, equally spaced fringes indicate a", ["flat surface", "convex surface", "concave surface", "rough surface"], "A", "A uniform wedge of air.", "Fringes"],
        ["HARD", "With helium light (λ = 0.5876 μm), 10 fringes correspond to about", ["2.94 μm", "5.88 μm", "1.47 μm", "0.59 μm"], "A", "10 × 0.2938.", "Fringes"],
        ["HARD", "Curved fringes under an optical flat indicate a surface that is", ["convex or concave", "perfectly flat", "parallel", "tilted only"], "A", "The gap isn't a uniform wedge.", "Fringes"],
      ],
    },
    "Form and finish measurement": {
      lesson: [
        { id: "form", type: "text", heading: "Form", body: "Straightness, flatness, roundness and cylindricity describe the shape. Roundness is judged with a rotating spindle and a reference circle (least squares, minimum zone, minimum circumscribed or maximum inscribed)." },
        { id: "finish", type: "table", caption: "Surface finish parameters", headers: ["Parameter", "Meaning"], rows: [["Ra", "Arithmetic mean deviation from the centre line"], ["Rz", "Average peak-to-valley height"], ["Cut-off length", "Filters waviness out of roughness"]] },
        { id: "tri", type: "formula", label: "Triangular (turned) profile", expression: "Ra = h / 4;  in turning h = f²/(8r), so Ra ≈ f²/(32r)" },
        { id: "ex", type: "example", title: "Worked example", question: "f = 0.2 mm/rev, nose radius 0.8 mm. Estimate Ra.", steps: ["0.04 / (32 × 0.8) mm = 0.0015625 mm."], answer: "≈ 1.56 μm" },
      ],
      mcqs: [
        ["EASY", "Ra is the", ["arithmetic mean deviation of the profile", "maximum peak height", "wavelength of waviness", "form error"], "A", "Definition.", "Surface finish"],
        ["EASY", "Roundness is measured with a", ["roundness tester (rotating spindle)", "vernier caliper", "slip gauge", "hardness tester"], "A", "Radial deviations around a circle.", "Form"],
        ["MEDIUM", "A triangular profile has peak-to-valley height 8 μm. Its Ra is", ["2 μm", "4 μm", "8 μm", "1 μm"], "A", "h/4.", "Surface finish"],
        ["MEDIUM", "Rz is", ["the average peak-to-valley height", "the arithmetic mean deviation", "the root-mean-square deviation", "the skewness"], "A", "Definition.", "Surface finish"],
        ["HARD", "Turning with f = 0.2 mm/rev and nose radius 0.8 mm gives an ideal Ra of about", ["1.56 μm", "6.25 μm", "3.12 μm", "0.78 μm"], "A", "f²/(32r).", "Surface finish"],
        ["HARD", "The cut-off length in surface measurement", ["separates roughness from waviness", "sets the stylus force", "fixes the magnification", "measures form"], "A", "It is a filter wavelength.", "Surface finish"],
      ],
    },
    "Alignment and testing methods": {
      lesson: [
        { id: "idea", type: "text", heading: "Machine tool alignment tests", body: "Acceptance tests (systematised by Schlesinger) check that a machine's slides, spindles and tables are straight, parallel and square. A machine can't make parts more accurate than its own geometry." },
        { id: "tools", type: "table", caption: "Tools", headers: ["Tool", "Checks"], rows: [["Dial indicator", "Spindle run-out, parallelism"], ["Test mandrel", "Spindle axis alignment along its length"], ["Spirit level", "Levelness of beds and tables"], ["Try square / square", "Squareness"], ["Autocollimator", "Straightness of long guideways"]] },
        { id: "level", type: "formula", label: "Spirit level reading", expression: "Height difference = sensitivity (mm/m) × divisions × length (m)" },
        { id: "ex", type: "example", title: "Worked example", question: "A 0.02 mm/m level shows 3 divisions over a 2 m bed.", steps: ["0.02 × 3 × 2."], answer: "0.12 mm" },
      ],
      mcqs: [
        ["EASY", "Alignment tests on machine tools use", ["dial gauges, test mandrels and spirit levels", "hardness testers", "CMMs only", "micrometers only"], "A", "Standard kit.", "Tools"],
        ["EASY", "Spindle run-out is checked with a", ["dial indicator", "spirit level", "vernier", "slip gauge"], "A", "Rotate and read the variation.", "Run-out"],
        ["MEDIUM", "Machine tool alignment tests are associated with", ["Schlesinger", "Taylor", "Merchant", "Chvorinov"], "A", "He standardised them.", "History"],
        ["MEDIUM", "Squareness between two surfaces is checked using", ["a square with a dial indicator", "a spirit level alone", "an optical flat", "a sine bar alone"], "A", "Reference square.", "Squareness"],
        ["HARD", "A 0.02 mm/m spirit level shows 3 divisions over a 2 m bed. The height difference is", ["0.12 mm", "0.06 mm", "0.04 mm", "0.24 mm"], "A", "0.02 × 3 × 2.", "Spirit level"],
        ["HARD", "A test mandrel in the spindle is used to check", ["spindle axis alignment and run-out along its length", "surface finish", "hardness", "motor power"], "A", "Readings at two points show tilt.", "Mandrels"],
      ],
    },
    "Tolerance analysis in manufacturing and assembly": {
      lesson: [
        { id: "methods", type: "table", caption: "Stack-up methods", headers: ["Method", "Total tolerance", "Assumption"], rows: [["Worst case", "T = Σ Tᵢ", "Every part at its limit at once"], ["Statistical (RSS)", "T = √(Σ Tᵢ²)", "Independent, normally distributed dimensions"]] },
        { id: "gap", type: "text", heading: "Assembly gap", body: "Gap = enclosing dimension − sum of enclosed dimensions. Its tolerance (worst case) is the sum of all the tolerances, whether the dimensions add or subtract." },
        { id: "ex", type: "example", title: "Worked example", question: "Housing 50 ± 0.1; parts 20 ± 0.05 and 29 ± 0.05. Find the gap range.", steps: ["Nominal gap = 50 − 49 = 1.", "Worst-case tolerance = 0.1 + 0.05 + 0.05 = 0.2."], answer: "0.8 to 1.2 mm" },
      ],
      mcqs: [
        ["EASY", "In a worst-case tolerance stack, the tolerances", ["add", "are averaged", "cancel", "multiply"], "A", "All at their limits together.", "Worst case"],
        ["EASY", "Compared with worst case, the RSS method gives a total tolerance that is", ["smaller", "larger", "the same", "zero"], "A", "Unlikely that all are at limits.", "RSS"],
        ["MEDIUM", "Three parts of ±0.02, ±0.03 and ±0.06 mm stack up. The worst-case tolerance is", ["±0.11 mm", "±0.07 mm", "±0.06 mm", "±0.036 mm"], "A", "Sum.", "Worst case"],
        ["MEDIUM", "For the same three parts, the RSS tolerance is", ["±0.07 mm", "±0.11 mm", "±0.049 mm", "±0.06 mm"], "A", "√(4 + 9 + 36) × 0.01.", "RSS"],
        ["HARD", "A housing of 50 ± 0.1 mm holds parts of 20 ± 0.05 and 29 ± 0.05 mm. The worst-case gap ranges from", ["0.8 to 1.2 mm", "0.9 to 1.1 mm", "0.95 to 1.05 mm", "1 to 1.2 mm"], "A", "1 ± 0.2.", "Assembly gap"],
        ["HARD", "The RSS method assumes the dimensions are", ["independent and normally distributed", "all at their maximum", "perfectly correlated", "uniformly at their minimum"], "A", "Statistical combination.", "RSS"],
      ],
    },
    "Principle of coordinate- measuring machine (CMM)": {
      lesson: [
        { id: "idea", type: "text", heading: "How a CMM works", body: "A probe moves along three perpendicular axes and records the coordinates of points it touches on the part. Software fits geometric features (planes, circles, cylinders) to those points and reports sizes, positions and form errors relative to datums." },
        { id: "points", type: "table", caption: "Minimum points to define a feature", headers: ["Feature", "Points"], rows: [["Line", "2"], ["Circle", "3"], ["Plane", "3"], ["Sphere", "4"], ["Cylinder", "5"]] },
        { id: "probe", type: "table", caption: "Probes and structure", headers: ["Item", "Note"], rows: [["Touch-trigger probe", "Records a point on contact"], ["Scanning probe", "Collects many points continuously"], ["Probe radius compensation", "The contact is on the ball surface, not its centre"], ["Bridge structure", "The most common CMM layout"]] },
      ],
      mcqs: [
        ["EASY", "A CMM measures", ["coordinates of points on a part in 3D", "hardness", "surface finish only", "temperature"], "A", "Features are computed from points.", "Principle"],
        ["EASY", "The minimum number of points to define a circle is", ["3", "2", "4", "5"], "A", "Three non-collinear points.", "Features"],
        ["MEDIUM", "A touch-trigger probe", ["records a point when it contacts the surface", "scans continuously without contact", "measures hardness", "needs a laser"], "A", "Switch triggers on deflection.", "Probes"],
        ["MEDIUM", "The minimum number of points to define a sphere is", ["4", "3", "2", "6"], "A", "Centre (3) + radius (1).", "Features"],
        ["HARD", "Probe radius compensation is needed because", ["contact happens on the ball's surface, not at its centre", "the probe heats up", "the machine axes are curved", "the part is magnetic"], "A", "The recorded centre is offset by the radius.", "Probes"],
        ["HARD", "The most common CMM construction is the", ["bridge type", "cantilever type", "horizontal arm", "gantry only for small parts"], "A", "Good rigidity and access.", "Structure"],
      ],
    },
  },

  "Computer Aided Manufacturing and Automation": {
    "Basic concepts of CAD/CAM and their integration tools": {
      lesson: [
        { id: "models", type: "table", caption: "Geometric modelling", headers: ["Model", "Stores"], rows: [["Wireframe", "Edges only: ambiguous"], ["Surface", "Faces without volume"], ["Solid: CSG", "Boolean operations on primitives"], ["Solid: B-rep", "Faces, edges and vertices with topology"]] },
        { id: "int", type: "table", caption: "Integration", headers: ["Tool", "Role"], rows: [["CAM", "Turns geometry into tool paths and NC code"], ["CAPP", "Computer-aided process planning"], ["IGES / STEP", "Neutral formats for exchanging CAD data"], ["CIM", "Links design, planning and production by computer"]] },
        { id: "tf", type: "formula", label: "2D rotation by θ (counter-clockwise)", expression: "x′ = x cos θ − y sin θ,  y′ = x sin θ + y cos θ", note: "Homogeneous coordinates use 3 × 3 matrices in 2D (4 × 4 in 3D) so translation is a matrix product too." },
      ],
      mcqs: [
        ["EASY", "IGES and STEP are", ["neutral CAD data exchange formats", "CNC codes", "programming languages", "machine tools"], "A", "Move models between systems.", "Integration"],
        ["EASY", "Constructive solid geometry builds solids by", ["Boolean operations on primitives", "listing edges only", "scanning parts", "extruding text"], "A", "Union, difference, intersection.", "Modelling"],
        ["MEDIUM", "A boundary representation (B-rep) model stores", ["faces, edges and vertices", "only primitives", "only points", "only volumes"], "A", "Topology plus geometry.", "Modelling"],
        ["MEDIUM", "CAPP stands for", ["computer-aided process planning", "computer-aided part programming", "central automated production plant", "CAD and parts planning"], "A", "Plans operations from the design.", "Integration"],
        ["HARD", "In 3D, homogeneous transformation matrices are", ["4 × 4", "3 × 3", "2 × 2", "6 × 6"], "A", "Extra coordinate allows translation.", "Transformations"],
        ["HARD", "Rotating the point (1, 0) by 90° counter-clockwise about the origin gives", ["(0, 1)", "(0, −1)", "(−1, 0)", "(1, 1)"], "A", "x′ = 0, y′ = 1.", "Transformations"],
      ],
    },
    "NC/CNC machines and CNC programming": {
      lesson: [
        { id: "codes", type: "table", caption: "Common codes", headers: ["Code", "Meaning"], rows: [["G00", "Rapid positioning"], ["G01", "Linear interpolation (feed)"], ["G02 / G03", "Circular interpolation clockwise / counter-clockwise"], ["G90 / G91", "Absolute / incremental coordinates"], ["M03 / M05", "Spindle on clockwise / spindle stop"], ["M30", "End of program and rewind"]] },
        { id: "loop", type: "text", heading: "Open and closed loop", body: "Open-loop CNC drives stepper motors without checking position. Closed-loop CNC uses feedback from encoders or scales to correct position errors." },
        { id: "blu", type: "formula", label: "Basic length unit (stepper drive)", expression: "BLU = lead / steps per revolution" },
        { id: "ex", type: "example", title: "Worked example", question: "200 steps/rev motor on a 5 mm lead screw.", steps: ["5 / 200."], answer: "0.025 mm per step" },
      ],
      mcqs: [
        ["EASY", "G01 commands", ["linear interpolation", "rapid traverse", "circular interpolation", "dwell"], "A", "Straight line at feed rate.", "G codes"],
        ["EASY", "M03 means", ["spindle on, clockwise", "spindle stop", "coolant on", "program end"], "A", "Standard M code.", "M codes"],
        ["MEDIUM", "G02 commands", ["circular interpolation clockwise", "circular interpolation counter-clockwise", "linear interpolation", "rapid move"], "A", "Standard G code.", "G codes"],
        ["MEDIUM", "G91 sets", ["incremental coordinates", "absolute coordinates", "metric units", "inch units"], "A", "Moves are relative.", "G codes"],
        ["HARD", "A 200 step/rev stepper drives a 5 mm lead screw. The BLU is", ["0.025 mm", "0.05 mm", "0.0025 mm", "0.25 mm"], "A", "5/200.", "BLU"],
        ["HARD", "A closed-loop CNC system uses", ["position feedback from encoders or scales", "stepper motors only, no feedback", "manual control", "punched tape only"], "A", "Errors are corrected.", "Control"],
      ],
    },
    "Pneumatic, electro-pneumatic, and hydraulic actuators for automation": {
      lesson: [
        { id: "compare", type: "table", caption: "Actuators", headers: ["Type", "Strengths", "Weaknesses"], rows: [["Pneumatic", "Fast, clean, cheap", "Low force; compressible air"], ["Hydraulic", "Very high force, stiff", "Leaks, heavier, costlier"], ["Electro-pneumatic", "Solenoid valves give electrical control", "Needs air supply"]] },
        { id: "force", type: "formula", label: "Cylinder force", expression: "Extend: F = p π D²/4;  retract: F = p π (D² − d²)/4", note: "d: rod diameter." },
        { id: "valve", type: "text", heading: "Valve notation", body: "A 5/2 valve has 5 ports and 2 positions, the usual choice for a double-acting cylinder. A solenoid turns an electrical signal into valve movement." },
        { id: "ex", type: "example", title: "Worked example", question: "50 mm bore at 6 bar (0.6 MPa). Find the extending force.", steps: ["Area = π × 50²/4 = 1963.5 mm².", "F = 0.6 × 1963.5."], answer: "≈ 1178 N" },
      ],
      mcqs: [
        ["EASY", "For very high forces, the preferred actuator is", ["hydraulic", "pneumatic", "electro-pneumatic", "spring"], "A", "Oil at high pressure.", "Actuators"],
        ["EASY", "Pneumatic actuators use", ["compressed air", "oil", "water", "steam"], "A", "Definition.", "Actuators"],
        ["MEDIUM", "A 50 mm bore cylinder at 6 bar extends with a force of about", ["1178 N", "300 N", "11 780 N", "589 N"], "A", "0.6 MPa × 1963.5 mm².", "Cylinder force"],
        ["MEDIUM", "A 5/2 valve has", ["5 ports and 2 positions", "2 ports and 5 positions", "5 positions", "2 ports"], "A", "Notation: ports/positions.", "Valves"],
        ["HARD", "The same cylinder with a 20 mm rod retracts with a force of about", ["990 N", "1178 N", "188 N", "1500 N"], "A", "0.6 × π(2500 − 400)/4.", "Cylinder force"],
        ["HARD", "In an electro-pneumatic system, a solenoid valve", ["converts an electrical signal into valve movement", "compresses air", "measures pressure", "stores energy"], "A", "Electrical control of air.", "Valves"],
      ],
    },
    "Programmable logic controllers": {
      lesson: [
        { id: "scan", type: "text", heading: "Scan cycle", body: "A PLC repeatedly reads all inputs, executes the program, then updates all outputs. One full pass is a scan, typically a few milliseconds." },
        { id: "ladder", type: "table", caption: "Ladder logic", headers: ["Element", "Logic"], rows: [["Contacts in series", "AND"], ["Contacts in parallel", "OR"], ["Normally closed contact", "NOT"], ["Seal-in (latch)", "Output contact in parallel with the start button"]] },
        { id: "ex", type: "example", title: "Start–stop circuit", question: "A motor must run when Start is pressed and keep running until Stop is pressed.", steps: ["Start (NO) in parallel with the motor's own contact (seal-in).", "That branch in series with Stop (NC) and the motor coil."], answer: "A seal-in rung" },
      ],
      mcqs: [
        ["EASY", "PLCs are most commonly programmed in", ["ladder logic", "assembly language only", "G-code", "HTML"], "A", "Resembles relay diagrams.", "Programming"],
        ["EASY", "Contacts in series in a ladder rung perform", ["AND", "OR", "NOT", "XOR"], "A", "All must close.", "Logic"],
        ["MEDIUM", "Contacts in parallel perform", ["OR", "AND", "NOT", "NAND"], "A", "Any one closes the path.", "Logic"],
        ["MEDIUM", "The order of a PLC scan is", ["read inputs, execute program, update outputs", "update outputs, read inputs, execute", "execute, read inputs, update outputs", "random"], "A", "Standard scan cycle.", "Scan cycle"],
        ["HARD", "A seal-in (latching) circuit places", ["the output's own contact in parallel with the start button", "the stop button in parallel with the start button", "two outputs in series", "a timer in series with stop"], "A", "Keeps the coil energised after Start is released.", "Ladder logic"],
        ["HARD", "In a start–stop rung, the stop button is wired as a", ["normally closed contact in series", "normally open contact in parallel", "normally open contact in series", "timer"], "A", "Opening it breaks the rung.", "Ladder logic"],
      ],
    },
  },

  "Production Planning and Control": {
    "Work study": {
      lesson: [
        { id: "parts", type: "table", caption: "Work study", headers: ["Part", "Goal", "Tools"], rows: [["Method study", "Find the best way to do the job", "Process charts, therbligs (Gilbreth)"], ["Work measurement", "Set the time for the job", "Time study, work sampling, PMTS (MTM)"]] },
        { id: "time", type: "formula", label: "Standard time", expression: "Normal time = observed time × rating;  standard time = normal time × (1 + allowance)" },
        { id: "ex", type: "example", title: "Worked example", question: "Observed 2 min, rating 110%, allowance 10%.", steps: ["Normal = 2 × 1.1 = 2.2 min.", "Standard = 2.2 × 1.1."], answer: "2.42 min" },
      ],
      mcqs: [
        ["EASY", "Work study consists of", ["method study and work measurement", "time study and costing", "planning and control", "quality and reliability"], "A", "Definition.", "Work study"],
        ["EASY", "A rating factor is used to", ["normalise the observed time", "add allowances", "set the wage rate", "count units"], "A", "Adjusts for the worker's pace.", "Rating"],
        ["MEDIUM", "Observed time 2 min, rating 110%, allowance 10%. The standard time is", ["2.42 min", "2.2 min", "2.4 min", "2.0 min"], "A", "2 × 1.1 × 1.1.", "Standard time"],
        ["MEDIUM", "Therbligs were developed by", ["Gilbreth", "Taylor", "Gantt", "Deming"], "A", "Elemental motions.", "Method study"],
        ["HARD", "Normal time is 4 min and allowances are 15% of normal time. The standard time is", ["4.6 min", "4.15 min", "4.7 min", "3.4 min"], "A", "4 × 1.15.", "Standard time"],
        ["HARD", "MTM is an example of", ["a predetermined motion time system", "a forecasting model", "a scheduling rule", "a quality chart"], "A", "Standard times for basic motions.", "Work measurement"],
      ],
    },
    Productivity: {
      lesson: [
        { id: "def", type: "formula", label: "Productivity", expression: "Productivity = output / input" },
        { id: "kinds", type: "table", caption: "Measures", headers: ["Measure", "Uses"], rows: [["Partial", "One input (e.g. units per labour hour)"], ["Multifactor", "Several inputs (labour + material)"], ["Total", "All inputs"]] },
        { id: "change", type: "text", heading: "Change in productivity", body: "New / old productivity − 1. If output rises 10% and input falls 10%, productivity rises by 1.1/0.9 − 1 ≈ 22.2%." },
      ],
      mcqs: [
        ["EASY", "Productivity is", ["output / input", "input / output", "output − input", "output × input"], "A", "Definition.", "Definition"],
        ["EASY", "200 units are made in 40 labour hours. Labour productivity is", ["5 units/h", "8000 units·h", "0.2 units/h", "40 units/h"], "A", "200/40.", "Partial productivity"],
        ["MEDIUM", "Output rises 20% with the same inputs. Productivity rises by", ["20%", "10%", "40%", "0%"], "A", "Input unchanged.", "Change"],
        ["MEDIUM", "Output worth ₹10 000 uses labour ₹2000 and materials ₹3000. The multifactor productivity is", ["2", "5", "3.33", "0.5"], "A", "10 000/5000.", "Multifactor"],
        ["HARD", "Output rises 10% while input falls 10%. Productivity rises by about", ["22.2%", "20%", "10%", "0%"], "A", "1.1/0.9.", "Change"],
        ["HARD", "Partial productivity considers", ["a single input", "all inputs", "only output", "profit"], "A", "e.g. labour only.", "Partial productivity"],
      ],
    },
    "Forecasting models": {
      lesson: [
        { id: "models", type: "table", caption: "Models", headers: ["Model", "Forecast"], rows: [["Simple moving average", "Mean of the last n demands"], ["Weighted moving average", "Weighted mean, recent periods weighted more"], ["Exponential smoothing", "F_{t+1} = F_t + α (D_t − F_t)"], ["Linear regression", "y = a + bx fitted by least squares"]] },
        { id: "alpha", type: "callout", variant: "tip", body: "A larger α reacts faster to changes but also to noise; a smaller α gives a smoother forecast." },
        { id: "err", type: "table", caption: "Error measures", headers: ["Measure", "Formula"], rows: [["MAD", "Mean of |error|"], ["Bias", "Mean of error"], ["MSE", "Mean of error²"]] },
        { id: "ex", type: "example", title: "Worked example", question: "F = 100, actual D = 120, α = 0.2.", steps: ["100 + 0.2 × 20."], answer: "104" },
      ],
      mcqs: [
        ["EASY", "Simple exponential smoothing forecasts", ["F_{t+1} = F_t + α(D_t − F_t)", "F_{t+1} = D_t", "F_{t+1} = αF_t", "F_{t+1} = (D_t + F_t)/2 always"], "A", "Standard formula.", "Exponential smoothing"],
        ["EASY", "The 3-period moving average of 10, 12 and 14 is", ["12", "14", "36", "13"], "A", "36/3.", "Moving average"],
        ["MEDIUM", "Forecast 100, actual 120, α = 0.2. The next forecast is", ["104", "120", "116", "100"], "A", "100 + 0.2 × 20.", "Exponential smoothing"],
        ["MEDIUM", "A higher smoothing constant α makes the forecast", ["more responsive to recent demand", "smoother", "unchanged", "always equal to the mean"], "A", "More weight on the latest error.", "Exponential smoothing"],
        ["HARD", "Forecast errors are 5, −3 and 4. The MAD is", ["4", "2", "6", "12"], "A", "(5 + 3 + 4)/3.", "Errors"],
        ["HARD", "Data points (1, 2), (2, 4), (3, 6) give a regression slope of", ["2", "1", "4", "0"], "A", "Perfect line y = 2x.", "Regression"],
      ],
    },
    "Aggregate production planning": {
      lesson: [
        { id: "idea", type: "text", heading: "What it plans", body: "Total output, workforce and inventory for product families over the medium term (about 3–18 months), before detailed scheduling." },
        { id: "strat", type: "table", caption: "Strategies", headers: ["Strategy", "How", "Main cost"], rows: [["Chase", "Production follows demand: hire and fire", "Hiring and firing"], ["Level", "Constant production; inventory absorbs swings", "Holding inventory (and backorders)"], ["Mixed", "Overtime, subcontracting, part-time staff", "A blend"]] },
        { id: "ex", type: "example", title: "Level plan", question: "Demand 100, 200, 300 over three months. Level rate and month-1 ending inventory?", steps: ["Rate = 600/3 = 200 per month.", "Month 1: 200 − 100 = 100 in stock."], answer: "200 per month; 100 units" },
      ],
      mcqs: [
        ["EASY", "A chase strategy", ["matches production to demand by varying the workforce", "keeps production constant", "uses only inventory", "ignores demand"], "A", "Production chases demand.", "Strategies"],
        ["EASY", "A level strategy", ["keeps production constant and uses inventory as a buffer", "hires and fires every month", "matches demand exactly", "uses only subcontracting"], "A", "Smooth output.", "Strategies"],
        ["MEDIUM", "Demand over 3 months is 100, 200 and 300. The level production rate is", ["200 per month", "100 per month", "300 per month", "600 per month"], "A", "600/3.", "Level plan"],
        ["MEDIUM", "With that level plan, inventory at the end of month 1 is", ["100", "0", "200", "−100"], "A", "200 made, 100 sold.", "Level plan"],
        ["HARD", "The main cost of a pure chase strategy is", ["hiring and firing", "holding inventory", "backorders", "overtime only"], "A", "Workforce changes.", "Strategies"],
        ["HARD", "Aggregate planning covers a horizon of about", ["3 to 18 months", "1 day", "10 years", "1 hour"], "A", "Medium term.", "Horizon"],
      ],
    },
    Scheduling: {
      lesson: [
        { id: "rules", type: "table", caption: "Single-machine rules", headers: ["Rule", "Optimises"], rows: [["SPT (shortest processing time)", "Mean flow time, mean waiting"], ["EDD (earliest due date)", "Maximum lateness"], ["Moore–Hodgson", "Number of tardy jobs"]] },
        { id: "johnson", type: "text", heading: "Johnson's rule (two machines in series)", body: "Find the smallest time in the list. If it is on machine 1, put that job as early as possible; if on machine 2, as late as possible. Remove the job and repeat. This minimises the makespan." },
        { id: "ex", type: "example", title: "Johnson's rule", question: "Job A: M1 3, M2 6. Job B: M1 5, M2 2. Find the sequence and makespan.", steps: ["Smallest time is B on M2 (2) → B last; A first.", "M1: A 0–3, B 3–8. M2: A 3–9, B 9–11."], answer: "A then B; makespan 11" },
      ],
      mcqs: [
        ["EASY", "The SPT rule minimises", ["mean flow time", "maximum lateness", "number of tardy jobs", "makespan on two machines"], "A", "Short jobs first.", "Rules"],
        ["EASY", "The EDD rule minimises", ["maximum lateness", "mean flow time", "machine idle time", "inventory"], "A", "Earliest due date first.", "Rules"],
        ["MEDIUM", "Jobs of 4, 2 and 6 hours are sequenced by SPT. The mean flow time is about", ["6.67 h", "6 h", "12 h", "4 h"], "A", "Completions 2, 6, 12 → 20/3.", "SPT"],
        ["MEDIUM", "In Johnson's rule, if the smallest time is on machine 1, that job is placed", ["as early as possible", "as late as possible", "in the middle", "anywhere"], "A", "Gets machine 2 started sooner.", "Johnson's rule"],
        ["HARD", "Job A (M1 3, M2 6) and job B (M1 5, M2 2) are sequenced by Johnson's rule. The makespan is", ["11", "13", "16", "9"], "A", "A first, B last.", "Johnson's rule"],
        ["HARD", "Moore's (Hodgson's) algorithm minimises", ["the number of tardy jobs", "mean flow time", "maximum lateness", "total processing time"], "A", "Drops the longest job when a job would be late.", "Rules"],
      ],
    },
    "Materials requirement planning": {
      lesson: [
        { id: "inputs", type: "table", caption: "MRP inputs", headers: ["Input", "Gives"], rows: [["Master production schedule", "When end items are needed"], ["Bill of materials", "Components per item"], ["Inventory records", "On hand and scheduled receipts"]] },
        { id: "net", type: "formula", label: "Net requirement", expression: "Net = gross requirement − on hand − scheduled receipts" },
        { id: "lt", type: "text", heading: "Lead time offsetting", body: "Planned order releases are placed one lead time before they are needed. MRP handles dependent-demand items; lot-for-lot orders exactly the net requirement each period." },
        { id: "ex", type: "example", title: "BOM explosion", question: "Each A needs 2 B; each B needs 3 C. How many C for 10 A?", steps: ["B = 20.", "C = 60."], answer: "60" },
      ],
      mcqs: [
        ["EASY", "MRP uses", ["the MPS, the bill of materials and inventory records", "only past demand", "only sales forecasts", "only capacity data"], "A", "Three inputs.", "Inputs"],
        ["EASY", "MRP is meant for", ["dependent-demand items", "independent-demand items only", "services only", "final products only"], "A", "Component needs derive from end items.", "Scope"],
        ["MEDIUM", "Gross requirement 100, on hand 30 and scheduled receipts 20. The net requirement is", ["50", "70", "80", "150"], "A", "100 − 30 − 20.", "Net requirement"],
        ["MEDIUM", "Each A needs 2 B and each B needs 3 C. For 10 A, the number of C needed is", ["60", "30", "20", "50"], "A", "10 × 2 × 3.", "BOM explosion"],
        ["HARD", "An item needed in week 6 has a 2-week lead time. Its planned order release is in week", ["4", "6", "8", "2"], "A", "Offset by the lead time.", "Lead time"],
        ["HARD", "Lot-for-lot ordering means", ["ordering exactly the net requirement each period", "ordering the EOQ", "ordering a fixed batch", "ordering once a year"], "A", "No leftover inventory.", "Lot sizing"],
      ],
    },
    "Six sigma": {
      lesson: [
        { id: "dmaic", type: "text", heading: "DMAIC", body: "Define, Measure, Analyse, Improve, Control: the six sigma improvement cycle. A six sigma process (allowing a 1.5σ drift) makes about 3.4 defects per million opportunities." },
        { id: "cap", type: "formula", label: "Process capability", expression: "Cp = (USL − LSL) / 6σ;  Cpk = min(USL − μ, μ − LSL) / 3σ", note: "Cp = 1 means the spread equals the tolerance; Cpk < Cp when the process is off-centre." },
        { id: "dpmo", type: "formula", label: "Defects per million opportunities", expression: "DPMO = defects / (units × opportunities per unit) × 10⁶" },
        { id: "ex", type: "example", title: "Worked example", question: "USL 10.06, LSL 9.94, σ = 0.01, mean 10.02. Find Cp and Cpk.", steps: ["Cp = 0.12/0.06 = 2.", "Cpk = min(0.04, 0.08)/0.03 = 1.33."], answer: "Cp = 2, Cpk ≈ 1.33" },
      ],
      mcqs: [
        ["EASY", "DMAIC stands for", ["Define, Measure, Analyse, Improve, Control", "Design, Make, Assemble, Inspect, Correct", "Define, Monitor, Act, Inspect, Check", "Detect, Measure, Adjust, Improve, Control"], "A", "Six sigma cycle.", "DMAIC"],
        ["EASY", "A six sigma process produces about", ["3.4 defects per million opportunities", "6 defects per hundred", "zero defects", "1 defect per thousand"], "A", "With the 1.5σ shift.", "Six sigma"],
        ["MEDIUM", "USL = 10.06, LSL = 9.94 and σ = 0.01. Cp is", ["2", "1", "1.33", "6"], "A", "0.12/0.06.", "Capability"],
        ["MEDIUM", "For the same process centred at 10.02, Cpk is about", ["1.33", "2", "0.67", "1"], "A", "(10.06 − 10.02)/0.03.", "Capability"],
        ["HARD", "5 defects are found in 500 units, each with 4 opportunities. The DPMO is", ["2500", "10 000", "1250", "5000"], "A", "5/2000 × 10⁶.", "DPMO"],
        ["HARD", "Cp = 1 means", ["the process spread equals the tolerance width", "zero defects", "the process is off-centre", "six sigma quality"], "A", "6σ = USL − LSL.", "Capability"],
      ],
    },
    "Lean manufacturing": {
      lesson: [
        { id: "waste", type: "text", heading: "Eliminate waste", body: "Lean targets the seven wastes: transport, inventory, motion, waiting, over-production, over-processing and defects. Production is pulled by demand rather than pushed by forecasts." },
        { id: "tools", type: "table", caption: "Lean tools", headers: ["Tool", "Purpose"], rows: [["Kanban", "Pull signal to produce or move"], ["JIT", "Make what's needed, when it's needed"], ["SMED", "Single-minute exchange of die: fast changeovers"], ["Poka-yoke", "Mistake-proofing"], ["5S", "Sort, Set in order, Shine, Standardise, Sustain"], ["Kaizen", "Continuous small improvements"]] },
        { id: "takt", type: "formula", label: "Takt time", expression: "Takt = available time / demand" },
        { id: "kanban", type: "formula", label: "Number of kanbans", expression: "N = D L (1 + α) / C", note: "D demand rate, L lead time, α safety factor, C container size." },
      ],
      mcqs: [
        ["EASY", "A kanban is a", ["pull signal", "push schedule", "quality chart", "forecast"], "A", "Authorises production or movement.", "Kanban"],
        ["EASY", "Poka-yoke means", ["mistake-proofing", "quick changeover", "workplace tidiness", "continuous improvement"], "A", "Japanese term.", "Tools"],
        ["MEDIUM", "480 minutes are available and demand is 240 units. The takt time is", ["2 min", "0.5 min", "240 min", "4 min"], "A", "480/240.", "Takt time"],
        ["MEDIUM", "SMED aims to", ["reduce changeover time", "increase batch size", "add inspection", "forecast demand"], "A", "Single-minute exchange of die.", "Tools"],
        ["HARD", "Demand 100/h, lead time 2 h, safety factor 0.1, container 20. The number of kanbans is", ["11", "10", "20", "12"], "A", "100 × 2 × 1.1/20.", "Kanban"],
        ["HARD", "The 5S are", ["Sort, Set in order, Shine, Standardise, Sustain", "Speed, Safety, Service, Style, Saving", "Six sigma steps", "Supply, Store, Ship, Sell, Service"], "A", "Workplace organisation.", "5S"],
      ],
    },
    "Inventory Control – deterministic models": {
      lesson: [
        { id: "eoq", type: "formula", label: "Economic order quantity", expression: "EOQ = √(2DS / H)", note: "D annual demand, S cost per order, H holding cost per unit per year. At EOQ, ordering cost = holding cost." },
        { id: "cost", type: "formula", label: "Minimum total annual cost (excluding purchase)", expression: "TC* = √(2DSH)" },
        { id: "epq", type: "formula", label: "Economic production quantity (production rate p, demand rate d)", expression: "EPQ = √(2DS / [H (1 − d/p)])" },
        { id: "ex", type: "example", title: "Worked example", question: "D = 1200/yr, S = ₹50, H = ₹3/unit/yr.", steps: ["EOQ = √(120 000/3) = 200.", "Orders per year = 1200/200 = 6."], answer: "200 units, 6 orders" },
      ],
      mcqs: [
        ["EASY", "The EOQ formula is", ["√(2DS/H)", "√(DS/H)", "2DS/H", "√(2DH/S)"], "A", "Wilson's formula.", "EOQ"],
        ["EASY", "At the EOQ,", ["annual ordering cost equals annual holding cost", "holding cost is zero", "ordering cost is zero", "purchase cost is minimum"], "A", "Property of the optimum.", "EOQ"],
        ["MEDIUM", "D = 1200/yr, S = ₹50 and H = ₹3/unit/yr. The EOQ is", ["200", "100", "400", "283"], "A", "√40 000.", "EOQ"],
        ["MEDIUM", "With that EOQ, the number of orders per year is", ["6", "12", "4", "200"], "A", "1200/200.", "EOQ"],
        ["HARD", "D = 1200/yr, p = 2400/yr, S = ₹50, H = ₹3. The EPQ is about", ["283", "200", "400", "141"], "A", "√(120 000/1.5).", "EPQ"],
        ["HARD", "The minimum total annual ordering + holding cost for D = 1200, S = ₹50, H = ₹3 is", ["₹600", "₹300", "₹1200", "₹200"], "A", "√(2DSH).", "EOQ"],
      ],
    },
    "Safety stock": {
      lesson: [
        { id: "why", type: "text", heading: "Why carry it", body: "Safety stock protects against variability in demand and lead time, so that stock-outs happen only rarely (as set by the service level)." },
        { id: "eq", type: "formula", label: "Safety stock and reorder point", expression: "SS = z σ_L,  σ_L = σ_d √L;  ROP = d L + SS" },
        { id: "z", type: "table", caption: "Service level", headers: ["Service level", "z"], rows: [["90%", "1.28"], ["95%", "1.65"], ["99%", "2.33"]] },
        { id: "ex", type: "example", title: "Worked example", question: "σ_d = 10 units/day, L = 4 days, 95% service.", steps: ["σ_L = 10 × √4 = 20.", "SS = 1.65 × 20."], answer: "33 units" },
      ],
      mcqs: [
        ["EASY", "Safety stock protects against", ["variability in demand and lead time", "ordering cost", "holding cost", "price discounts"], "A", "Buffer for uncertainty.", "Purpose"],
        ["EASY", "The reorder point equals", ["demand during lead time + safety stock", "EOQ + safety stock", "safety stock only", "EOQ / 2"], "A", "dL + SS.", "Reorder point"],
        ["MEDIUM", "Demand 20/day, lead time 5 days, safety stock 30. The reorder point is", ["130", "100", "150", "30"], "A", "100 + 30.", "Reorder point"],
        ["MEDIUM", "σ_d = 10/day, L = 4 days and z = 1.65. The safety stock is", ["33", "66", "16.5", "40"], "A", "1.65 × 10 × 2.", "Safety stock"],
        ["HARD", "Raising the service level from 95% to 99%", ["increases the safety stock", "decreases it", "leaves it unchanged", "eliminates it"], "A", "z rises from 1.65 to 2.33.", "Service level"],
        ["HARD", "σ_d = 5 units/day and L = 9 days. The standard deviation of lead-time demand is", ["15", "45", "5", "3"], "A", "5 × √9.", "Variability"],
      ],
    },
    "Inventory control systems": {
      lesson: [
        { id: "sys", type: "table", caption: "Review systems", headers: ["System", "Rule", "Safety stock covers"], rows: [["Continuous review (Q system)", "Order a fixed Q when stock hits the ROP", "Lead time L"], ["Periodic review (P system)", "Every R days, order up to a target level", "R + L (needs more)"], ["Two-bin", "Reorder when the first bin empties", "A simple continuous system"]] },
        { id: "class", type: "table", caption: "Classification", headers: ["Scheme", "Basis"], rows: [["ABC", "Annual usage value (A: ~10–20% of items, ~70–80% of value)"], ["VED", "Criticality: vital, essential, desirable"], ["FSN", "Movement: fast, slow, non-moving"]] },
        { id: "target", type: "formula", label: "Periodic review order-up-to level", expression: "T = d (R + L) + SS" },
        { id: "ex", type: "example", title: "Worked example", question: "d = 10/day, R = 7, L = 3, SS = 20.", steps: ["10 × 10 + 20."], answer: "120 units" },
      ],
      mcqs: [
        ["EASY", "ABC analysis classifies items by", ["annual usage value", "criticality", "movement speed", "weight"], "A", "Value-based.", "ABC"],
        ["EASY", "The two-bin system is a form of", ["continuous review", "periodic review", "MRP", "JIT"], "A", "Reorder when one bin empties.", "Systems"],
        ["MEDIUM", "Compared with continuous review, periodic review needs", ["more safety stock", "less safety stock", "no safety stock", "the same safety stock"], "A", "It must cover R + L.", "Systems"],
        ["MEDIUM", "In ABC analysis, A items are typically", ["about 10–20% of items but 70–80% of value", "most items but little value", "obsolete items", "equal in value to C items"], "A", "Pareto principle.", "ABC"],
        ["HARD", "Periodic review with d = 10/day, R = 7 days, L = 3 days and SS = 20 has an order-up-to level of", ["120", "100", "70", "50"], "A", "10 × 10 + 20.", "Periodic review"],
        ["HARD", "VED classification is based on", ["criticality", "annual value", "movement", "supplier"], "A", "Vital, essential, desirable.", "Classification"],
      ],
    },
    "Quality and reliability concepts for product lifecycle analysis": {
      lesson: [
        { id: "charts", type: "table", caption: "Control charts", headers: ["Chart", "Monitors"], rows: [["X̄ and R", "Process mean and range (variables)"], ["p", "Fraction defective"], ["c", "Defects per unit"]] },
        { id: "rel", type: "table", caption: "Reliability", headers: ["Quantity", "Formula"], rows: [["Constant failure rate", "R(t) = e^(−λt),  MTBF = 1/λ"], ["Series system", "R = R₁ R₂ …"], ["Parallel system", "R = 1 − (1 − R₁)(1 − R₂) …"], ["Availability", "MTBF / (MTBF + MTTR)"]] },
        { id: "bath", type: "text", heading: "Bathtub curve", body: "Failure rate is high early (infant mortality), flat during useful life (random failures, constant λ), and rises again with wear-out." },
        { id: "ex", type: "example", title: "Worked example", question: "λ = 0.002 per hour. Find R at 100 h.", steps: ["e^(−0.2)."], answer: "≈ 0.819" },
      ],
      mcqs: [
        ["EASY", "In the middle of the bathtub curve, the failure rate is", ["constant", "decreasing", "increasing", "zero"], "A", "Useful-life period.", "Bathtub curve"],
        ["EASY", "A component with λ = 0.001 per hour has an MTBF of", ["1000 h", "100 h", "0.001 h", "10 000 h"], "A", "1/λ.", "MTBF"],
        ["MEDIUM", "Components with reliabilities 0.9 and 0.8 in series give a system reliability of", ["0.72", "0.98", "0.85", "0.8"], "A", "Product.", "Series"],
        ["MEDIUM", "The same components in parallel give", ["0.98", "0.72", "0.9", "1.7"], "A", "1 − 0.1 × 0.2.", "Parallel"],
        ["HARD", "With λ = 0.002 per hour, the reliability at 100 hours is about", ["0.819", "0.8", "0.98", "0.2"], "A", "e^(−0.2).", "Reliability"],
        ["HARD", "MTBF 900 h and MTTR 100 h give an availability of", ["0.9", "0.1", "0.89", "1"], "A", "900/1000.", "Availability"],
      ],
    },
  },

  "Operations Research": {
    "Linear programming and the simplex method": {
      lesson: [
        { id: "idea", type: "text", heading: "Linear programming", body: "Maximise or minimise a linear objective subject to linear constraints and non-negative variables. If an optimum exists, it occurs at a corner point of the feasible region." },
        { id: "simplex", type: "table", caption: "Simplex method (maximisation)", headers: ["Step", "Rule"], rows: [["Standard form", "Add slack variables to ≤ constraints (surplus and artificial for ≥)"], ["Entering variable", "Most negative coefficient in the objective row"], ["Leaving variable", "Minimum ratio test (RHS / positive pivot column entry)"], ["Optimal", "No negative coefficients left in the objective row"]] },
        { id: "dual", type: "text", heading: "Duality", body: "Every LP has a dual: m primal constraints become m dual variables, and n primal variables become n dual constraints. At the optimum, both objectives are equal." },
        { id: "ex", type: "example", title: "Graphical solution", question: "Max Z = 3x + 2y with x + y ≤ 4, x ≤ 2, x, y ≥ 0.", steps: ["Corners: (0,0), (2,0), (2,2), (0,4).", "Z = 0, 6, 10, 8."], answer: "Z = 10 at (2, 2)" },
      ],
      mcqs: [
        ["EASY", "The optimum of a linear program (if one exists) occurs at", ["a corner point of the feasible region", "the centre of the region", "any interior point", "the origin always"], "A", "Fundamental theorem of LP.", "Graphical method"],
        ["EASY", "A slack variable is added to", ["a ≤ constraint", "a ≥ constraint", "the objective", "an equality"], "A", "Takes up unused resource.", "Standard form"],
        ["MEDIUM", "Max Z = 3x + 2y subject to x + y ≤ 4, x ≤ 2, x, y ≥ 0. The optimum Z is", ["10", "8", "12", "6"], "A", "At (2, 2).", "Graphical method"],
        ["MEDIUM", "In the simplex method for maximisation, the entering variable has", ["the most negative coefficient in the objective row", "the smallest RHS", "the largest RHS", "a zero coefficient"], "A", "Biggest improvement per unit.", "Simplex"],
        ["HARD", "The leaving variable is chosen by", ["the minimum ratio test", "the largest coefficient", "the most negative RHS", "random choice"], "A", "Keeps the solution feasible.", "Simplex"],
        ["HARD", "A primal LP with m constraints and n variables has a dual with", ["m variables and n constraints", "n variables and m constraints", "m variables and m constraints", "the same size"], "A", "Roles swap.", "Duality"],
      ],
    },
    "Transportation and assignment problems": {
      lesson: [
        { id: "tp", type: "table", caption: "Transportation problem", headers: ["Idea", "Detail"], rows: [["Balanced", "Total supply = total demand; otherwise add a dummy row or column"], ["Initial solution", "North-west corner, least cost, Vogel's approximation (usually best)"], ["Optimality test", "MODI (u–v) method"], ["Basic cells", "m + n − 1; fewer means degeneracy"]] },
        { id: "ap", type: "text", heading: "Assignment problem", body: "Assign n jobs to n workers one-to-one at minimum cost. The Hungarian method subtracts row and column minima and covers zeros with the fewest lines until n lines are needed." },
        { id: "ex", type: "example", title: "Worked example", question: "Costs: A–1: 4, A–2: 8, B–1: 6, B–2: 5. Minimum-cost assignment?", steps: ["A–1, B–2: 4 + 5 = 9.", "A–2, B–1: 8 + 6 = 14."], answer: "9" },
      ],
      mcqs: [
        ["EASY", "A transportation problem with m sources and n destinations has how many basic variables?", ["m + n − 1", "m + n", "m × n", "m − n"], "A", "One equation is redundant.", "Transportation"],
        ["EASY", "The Hungarian method solves", ["assignment problems", "transportation problems", "queuing problems", "PERT networks"], "A", "Kőnig–Egerváry based.", "Assignment"],
        ["MEDIUM", "A problem with 3 sources and 4 destinations has a basic feasible solution with", ["6 allocations", "7 allocations", "12 allocations", "4 allocations"], "A", "3 + 4 − 1.", "Transportation"],
        ["MEDIUM", "Supply is 100 and demand 80. To balance the problem you add", ["a dummy destination of 20", "a dummy source of 20", "nothing", "20 to every cell"], "A", "Absorbs the excess supply.", "Balancing"],
        ["HARD", "Costs A–1 = 4, A–2 = 8, B–1 = 6, B–2 = 5. The minimum assignment cost is", ["9", "14", "10", "11"], "A", "A–1 and B–2.", "Assignment"],
        ["HARD", "The initial solution closest to optimal is usually given by", ["Vogel's approximation method", "the north-west corner rule", "random allocation", "the column minimum alone"], "A", "It uses penalty costs.", "Transportation"],
      ],
    },
    "Network flow models": {
      lesson: [
        { id: "models", type: "table", caption: "Network problems", headers: ["Problem", "Method"], rows: [["Shortest path", "Dijkstra's algorithm (non-negative arcs)"], ["Minimum spanning tree", "Kruskal (add cheapest edge without a cycle) or Prim"], ["Maximum flow", "Augmenting paths (Ford–Fulkerson)"]] },
        { id: "mfmc", type: "formula", label: "Max-flow min-cut theorem", expression: "Maximum flow from source to sink = capacity of the minimum cut" },
        { id: "mst", type: "callout", variant: "tip", body: "A spanning tree on n nodes always has n − 1 edges." },
        { id: "ex", type: "example", title: "Max flow", question: "S→A 10, S→B 5, A→T 4, B→T 8, A→B 6. Find the maximum flow.", steps: ["Cut {S,A,B} | {T}: A→T + B→T = 4 + 8 = 12.", "Other cuts are 15, so the minimum cut is 12."], answer: "12" },
      ],
      mcqs: [
        ["EASY", "The max-flow min-cut theorem states that the maximum flow equals", ["the capacity of the minimum cut", "the sum of all capacities", "the largest arc capacity", "the number of arcs"], "A", "Ford–Fulkerson.", "Max flow"],
        ["EASY", "Dijkstra's algorithm finds", ["shortest paths (non-negative arc lengths)", "maximum flow", "minimum spanning trees", "critical paths"], "A", "Label-setting algorithm.", "Shortest path"],
        ["MEDIUM", "A minimum spanning tree on n nodes has", ["n − 1 edges", "n edges", "n + 1 edges", "n(n − 1)/2 edges"], "A", "Any spanning tree does.", "Spanning trees"],
        ["MEDIUM", "Arcs A→B 4, A→C 2, C→B 1, B→D 5, C→D 8. The shortest path from A to D has length", ["8", "9", "10", "7"], "A", "A–C–B–D = 2 + 1 + 5.", "Shortest path"],
        ["HARD", "Capacities S→A 10, S→B 5, A→T 4, B→T 8, A→B 6. The maximum flow from S to T is", ["12", "15", "9", "10"], "A", "Minimum cut into T: 4 + 8.", "Max flow"],
        ["HARD", "Kruskal's algorithm adds edges in", ["increasing order of weight, skipping any that make a cycle", "decreasing order of weight", "random order", "order of node number"], "A", "Greedy MST.", "Spanning trees"],
      ],
    },
    "Simple queuing models": {
      lesson: [
        { id: "mm1", type: "table", caption: "M/M/1 queue (arrival rate λ, service rate μ, ρ = λ/μ < 1)", headers: ["Measure", "Formula"], rows: [["Utilisation", "ρ = λ/μ"], ["Number in system", "L = ρ/(1 − ρ)"], ["Number in queue", "Lq = ρ²/(1 − ρ)"], ["Time in system", "W = 1/(μ − λ)"], ["Time in queue", "Wq = ρ/(μ − λ)"], ["P(system empty)", "1 − ρ"]] },
        { id: "little", type: "formula", label: "Little's law", expression: "L = λ W;  Lq = λ Wq" },
        { id: "ex", type: "example", title: "Worked example", question: "λ = 4 per hour, μ = 5 per hour.", steps: ["ρ = 0.8.", "L = 0.8/0.2 = 4; W = 1/(5 − 4) = 1 h.", "Check Little: L = λW = 4 × 1."], answer: "L = 4, W = 1 h" },
      ],
      mcqs: [
        ["EASY", "Little's law states", ["L = λW", "L = μW", "W = λL", "L = λ/μ"], "A", "Holds for any stable queue.", "Little's law"],
        ["EASY", "The server utilisation of an M/M/1 queue is", ["λ/μ", "μ/λ", "λ − μ", "1/μ"], "A", "Fraction of time busy.", "Utilisation"],
        ["MEDIUM", "λ = 4/h and μ = 5/h. The average number in the system is", ["4", "3.2", "0.8", "5"], "A", "ρ/(1 − ρ) = 0.8/0.2.", "M/M/1"],
        ["MEDIUM", "For the same queue, the average time in the system is", ["1 h", "0.8 h", "0.2 h", "4 h"], "A", "1/(μ − λ).", "M/M/1"],
        ["HARD", "For the same queue, the average number waiting in the queue is", ["3.2", "4", "0.64", "0.8"], "A", "ρ²/(1 − ρ) = 0.64/0.2.", "M/M/1"],
        ["HARD", "For the same queue, the probability that the system is empty is", ["0.2", "0.8", "0", "0.5"], "A", "1 − ρ.", "M/M/1"],
      ],
    },
    "PERT and CPM": {
      lesson: [
        { id: "cp", type: "text", heading: "Critical path", body: "The critical path is the longest path through the network; its activities have zero total float, and delaying any of them delays the project. Total float = LS − ES = LF − EF." },
        { id: "pert", type: "formula", label: "PERT activity time (optimistic a, most likely m, pessimistic b)", expression: "tₑ = (a + 4m + b)/6,  σ = (b − a)/6", note: "Project variance = sum of variances along the critical path." },
        { id: "crash", type: "text", heading: "Crashing", body: "To shorten the project, crash the critical activity with the lowest cost slope first, and keep checking that the critical path hasn't changed." },
        { id: "ex", type: "example", title: "Worked example", question: "A (3) → B (4) and A → C (2); D (5) follows both B and C. Find the project length and C's float.", steps: ["A–B–D = 12; A–C–D = 10: critical path 12.", "C: ES = 3, LF = 7 (D's latest start), LS = 5.", "Float = 5 − 3."], answer: "12; float 2" },
      ],
      mcqs: [
        ["EASY", "The critical path is the", ["longest path, with zero-float activities", "shortest path", "path with the most activities", "cheapest path"], "A", "It sets the project duration.", "Critical path"],
        ["EASY", "The PERT expected time is", ["(a + 4m + b)/6", "(a + m + b)/3", "(a + b)/2", "m"], "A", "Beta distribution approximation.", "PERT"],
        ["MEDIUM", "a = 2, m = 5 and b = 14. The expected time and standard deviation are", ["6 and 2", "7 and 2", "6 and 12", "5 and 2"], "A", "36/6 and 12/6.", "PERT"],
        ["MEDIUM", "A (3) precedes B (4) and C (2); D (5) follows B and C. The project duration is", ["12", "10", "14", "9"], "A", "A–B–D.", "Critical path"],
        ["HARD", "In that network, the total float of activity C is", ["2", "0", "3", "4"], "A", "LS 5 − ES 3.", "Float"],
        ["HARD", "A project has expected length 30 days and critical-path variance 9. The probability of finishing within 33 days is about", ["0.84", "0.5", "0.16", "0.98"], "A", "z = (33 − 30)/3 = 1.", "PERT probability"],
      ],
    },
  },
};
