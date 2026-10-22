// EE · Engineering Mathematics (topics not shared with ME), Electric Circuits, Electromagnetic Fields,
// Signals and Systems: lessons and practice MCQs (original content).
// Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const EE_BASICS: Record<string, Record<string, TopicContent>> = {
  "Differential Equations": {
    "Method of variation of parameters": {
      lesson: [
        { id: "idea", type: "text", heading: "When to use it", body: "For y″ + p(x)y′ + q(x)y = r(x) when the homogeneous solutions y₁, y₂ are known but r(x) is not a polynomial, exponential or sinusoid (e.g. sec x, tan x, eˣ/x), so undetermined coefficients fails." },
        { id: "formula", type: "formula", label: "Particular solution (W = y₁y₂′ − y₂y₁′)", expression: "y_p = −y₁ ∫ (y₂ r / W) dx + y₂ ∫ (y₁ r / W) dx" },
        { id: "ex", type: "example", title: "Worked example", question: "y″ + y = sec x", steps: ["y₁ = cos x, y₂ = sin x, W = 1.", "−cos x ∫ sin x sec x dx = cos x ln|cos x|.", "sin x ∫ cos x sec x dx = x sin x."], answer: "y_p = cos x ln|cos x| + x sin x" },
      ],
      mcqs: [
        ["EASY", "Variation of parameters needs", ["the two homogeneous solutions", "a polynomial forcing term", "constant r(x)", "a first-order equation"], "A", "It varies the constants of y₁ and y₂.", "Method"],
        ["EASY", "The Wronskian of cos x and sin x is", ["1", "0", "−1", "cos 2x"], "A", "cos²x + sin²x.", "Wronskian"],
        ["MEDIUM", "The Wronskian of eˣ and e²ˣ is", ["e³ˣ", "eˣ", "2e³ˣ", "0"], "A", "eˣ · 2e²ˣ − e²ˣ · eˣ.", "Wronskian"],
        ["MEDIUM", "A particular solution of y″ + y = sec x is", ["cos x ln|cos x| + x sin x", "x cos x", "sin x ln|sin x|", "tan x"], "A", "Use y₁ = cos x, y₂ = sin x, W = 1.", "Particular solution"],
        ["HARD", "A particular solution of y″ − 2y′ + y = eˣ/x is", ["x eˣ ln|x|", "eˣ ln|x|", "x² eˣ", "eˣ/x²"], "A", "y₁ = eˣ, y₂ = x eˣ, W = e²ˣ; the extra −x eˣ is homogeneous.", "Particular solution"],
        ["HARD", "A particular solution of y″ + y = tan x is", ["−cos x ln|sec x + tan x|", "sin x ln|cos x|", "x tan x", "−x cos x"], "A", "The sin x parts cancel, leaving the log term.", "Particular solution"],
      ],
    },
  },

  "Complex Variables": {
    "Residue theorem": {
      lesson: [
        { id: "res", type: "table", caption: "Finding residues", headers: ["Pole", "Residue"], rows: [["Simple pole at a", "lim (z − a) f(z)"], ["f = p/q, simple zero of q at a", "p(a)/q′(a)"], ["Pole of order m", "(1/(m − 1)!) dᵐ⁻¹/dzᵐ⁻¹ [(z − a)ᵐ f(z)] at z = a"], ["Any isolated singularity", "Coefficient of 1/(z − a) in the Laurent series"]] },
        { id: "thm", type: "formula", label: "Residue theorem", expression: "∮_C f(z) dz = 2πi × (sum of residues inside C)" },
        { id: "ex", type: "example", title: "Worked example", question: "∮ sin z / z⁴ dz around |z| = 1.", steps: ["sin z / z⁴ = 1/z³ − 1/(6z) + …", "Residue at 0 = −1/6."], answer: "2πi(−1/6) = −πi/3" },
      ],
      mcqs: [
        ["EASY", "The residue of 1/(z − 2) at z = 2 is", ["1", "0", "2", "1/2"], "A", "Coefficient of 1/(z − 2).", "Residues"],
        ["EASY", "By the residue theorem, ∮_C f dz equals", ["2πi × sum of residues inside C", "sum of residues", "πi × sum of residues", "0 always"], "A", "Statement of the theorem.", "Theorem"],
        ["MEDIUM", "The residue of eᶻ/z² at z = 0 is", ["1", "0", "1/2", "e"], "A", "eᶻ/z² = 1/z² + 1/z + …", "Residues"],
        ["MEDIUM", "The residue of 1/(z² + 1) at z = i is", ["−i/2", "i/2", "1/2", "−1/2"], "A", "1/(2i).", "Residues"],
        ["HARD", "∮ dz / (z(z − 1)) around |z| = 2 equals", ["0", "2πi", "−2πi", "4πi"], "A", "Residues −1 and 1 cancel.", "Contour integrals"],
        ["HARD", "∮ sin z / z⁴ dz around |z| = 1 equals", ["−πi/3", "πi/3", "2πi", "0"], "A", "Residue −1/6.", "Contour integrals"],
      ],
    },
  },

  "Probability and Statistics": {
    "Correlation and regression": {
      lesson: [
        { id: "r", type: "formula", label: "Correlation coefficient", expression: "r = cov(x, y) / (σₓ σᵧ),  −1 ≤ r ≤ 1" },
        { id: "lines", type: "table", caption: "Regression lines", headers: ["Line", "Equation", "Slope"], rows: [["y on x", "y − ȳ = b_yx (x − x̄)", "b_yx = r σᵧ/σₓ"], ["x on y", "x − x̄ = b_xy (y − ȳ)", "b_xy = r σₓ/σᵧ"]] },
        { id: "facts", type: "callout", variant: "tip", body: "r² = b_yx × b_xy; r takes the common sign of the two slopes; both lines pass through (x̄, ȳ)." },
        { id: "ex", type: "example", title: "Worked example", question: "x: 1, 2, 3, 4, 5;  y: 2, 4, 5, 4, 5. Line of y on x?", steps: ["x̄ = 3, ȳ = 4.", "Σ(x − x̄)(y − ȳ) = 6, Σ(x − x̄)² = 10, so b = 0.6."], answer: "y = 0.6x + 2.2" },
      ],
      mcqs: [
        ["EASY", "The correlation coefficient always lies between", ["−1 and 1", "0 and 1", "−∞ and ∞", "0 and ∞"], "A", "Cauchy–Schwarz.", "Correlation"],
        ["EASY", "Both regression lines pass through", ["(x̄, ȳ)", "the origin", "(0, ȳ)", "(x̄, 0)"], "A", "The point of means.", "Regression"],
        ["MEDIUM", "If b_yx = 0.8 and b_xy = 0.2, then r is", ["0.4", "0.16", "1.0", "0.5"], "A", "√(0.8 × 0.2).", "Correlation"],
        ["MEDIUM", "For x: 1, 2, 3, 4, 5 and y: 2, 4, 5, 4, 5, the slope of y on x is", ["0.6", "0.8", "1.0", "0.5"], "A", "6/10.", "Regression"],
        ["HARD", "The regression lines are 3x + 2y = 26 and 6x + y = 31. The means (x̄, ȳ) are", ["(4, 7)", "(7, 4)", "(2, 10)", "(5, 5.5)"], "A", "Solve the two lines together.", "Regression"],
        ["HARD", "For the same lines (the first is y on x), the correlation coefficient is", ["−0.5", "0.5", "−0.25", "0.25"], "A", "b_yx = −3/2, b_xy = −1/6; r² = 1/4, sign negative.", "Correlation"],
      ],
    },
  },

  "Electric Circuits": {
    "Network elements and sources": {
      lesson: [
        { id: "el", type: "table", caption: "Elements", headers: ["Element", "Law", "Energy", "Can't change instantly"], rows: [["R", "v = Ri", "Dissipates i²R", "—"], ["L", "v = L di/dt", "½ L i²", "Current"], ["C", "i = C dv/dt", "½ C v²", "Voltage"]] },
        { id: "src", type: "text", heading: "Sources", body: "An ideal voltage source has zero internal resistance; an ideal current source has infinite internal resistance. Dependent sources (VCVS, VCCS, CCVS, CCCS) take their value from a voltage or current elsewhere in the circuit." },
        { id: "m", type: "formula", label: "Coupled coils", expression: "M = k √(L₁L₂);  series aiding L₁ + L₂ + 2M;  series opposing L₁ + L₂ − 2M" },
        { id: "ex", type: "example", title: "Worked example", question: "L₁ = 4 mH, L₂ = 9 mH, k = 0.5. Series aiding inductance?", steps: ["M = 0.5 × √36 = 3 mH.", "4 + 9 + 6."], answer: "19 mH" },
      ],
      mcqs: [
        ["EASY", "An ideal voltage source has an internal resistance of", ["zero", "infinity", "1 Ω", "the load resistance"], "A", "Terminal voltage never sags.", "Sources"],
        ["EASY", "The current through an inductor cannot change", ["instantaneously", "direction", "in steady state", "with frequency"], "A", "v = L di/dt would be infinite.", "Inductor"],
        ["MEDIUM", "A 2 µF capacitor charged to 100 V stores", ["0.01 J", "0.02 J", "0.1 J", "200 µJ"], "A", "½ × 2 × 10⁻⁶ × 100².", "Energy"],
        ["MEDIUM", "Coils of 4 mH and 9 mH with coupling coefficient 0.5 have a mutual inductance of", ["3 mH", "6 mH", "1.5 mH", "6.5 mH"], "A", "0.5 × √36.", "Mutual inductance"],
        ["HARD", "The same coils connected in series aiding give a total inductance of", ["19 mH", "13 mH", "7 mH", "16 mH"], "A", "4 + 9 + 2 × 3.", "Mutual inductance"],
        ["HARD", "Capacitors of 2 µF and 3 µF in series give", ["1.2 µF", "5 µF", "6 µF", "0.83 µF"], "A", "(2 × 3)/(2 + 3).", "Combinations"],
      ],
    },
    "Nodal and mesh analysis": {
      lesson: [
        { id: "count", type: "table", caption: "How many equations", headers: ["Method", "Based on", "Unknowns"], rows: [["Nodal", "KCL", "n − 1 node voltages"], ["Mesh", "KVL", "b − n + 1 mesh currents (planar circuits)"]] },
        { id: "super", type: "text", heading: "Supernode and supermesh", body: "A voltage source between two non-reference nodes makes them a supernode: write one KCL for both, plus the source equation. A current source shared by two meshes makes a supermesh in the same way." },
        { id: "ex", type: "example", title: "Worked example", question: "10 V source through 2 Ω to node A; A has two 4 Ω resistors to ground.", steps: ["(V − 10)/2 + V/4 + V/4 = 0.", "V(0.5 + 0.5) = 5."], answer: "V_A = 5 V" },
      ],
      mcqs: [
        ["EASY", "Nodal analysis is based on", ["KCL", "KVL", "Ohm's law only", "Faraday's law"], "A", "Currents at each node sum to zero.", "Nodal"],
        ["EASY", "A circuit with 5 nodes needs how many nodal equations?", ["4", "5", "3", "6"], "A", "n − 1.", "Nodal"],
        ["MEDIUM", "A network has 8 branches and 5 nodes. The number of independent loops is", ["4", "3", "5", "13"], "A", "b − n + 1.", "Mesh"],
        ["MEDIUM", "A 10 V source feeds node A through 2 Ω; node A has two 4 Ω resistors to ground. V_A is", ["5 V", "6.67 V", "4 V", "2.5 V"], "A", "(V − 10)/2 + V/2 = 0.", "Nodal"],
        ["HARD", "Mesh 1 has a 10 V source and 2 Ω; mesh 2 has 4 Ω; the meshes share 4 Ω. The mesh 1 current is", ["2.5 A", "1.25 A", "1.67 A", "5 A"], "A", "6I₁ − 4I₂ = 10, −4I₁ + 8I₂ = 0.", "Mesh"],
        ["HARD", "A 12 V source feeds node V through 2 Ω. From V to ground are a 4 Ω resistor (current Iₓ) and a dependent source drawing 2Iₓ. V is", ["4.8 V", "6 V", "8 V", "3.6 V"], "A", "(12 − V)/2 = V/4 + 2V/4.", "Dependent sources"],
      ],
    },
    "Network theorems": {
      lesson: [
        { id: "th", type: "table", caption: "Theorems", headers: ["Theorem", "Use"], rows: [["Thevenin", "Any linear two-terminal network = V_th in series with R_th"], ["Norton", "= I_N in parallel with R_th; V_th = I_N R_th"], ["Superposition", "Response = sum of responses to each independent source alone (not for power)"], ["Maximum power transfer", "DC: R_L = R_th, P_max = V_th²/(4R_th). AC: Z_L = Z_th*"]] },
        { id: "off", type: "callout", variant: "tip", title: "Turning sources off", body: "Independent voltage sources become short circuits; independent current sources become open circuits. Dependent sources stay." },
        { id: "ex", type: "example", title: "Worked example", question: "12 V source with 6 Ω in series; 3 Ω across the output terminals.", steps: ["V_th = 12 × 3/9 = 4 V.", "R_th = 6 ∥ 3 = 2 Ω.", "P_max = 16/8."], answer: "4 V, 2 Ω, P_max = 2 W" },
      ],
      mcqs: [
        ["EASY", "For maximum power transfer in a DC circuit, R_L equals", ["R_th", "2R_th", "R_th/2", "zero"], "A", "Matched load.", "Maximum power"],
        ["EASY", "When finding R_th, independent voltage sources are replaced by", ["short circuits", "open circuits", "their internal capacitance", "current sources"], "A", "Zero volts.", "Thevenin"],
        ["MEDIUM", "A 12 V source with 6 Ω in series has 3 Ω across the output. V_th is", ["4 V", "8 V", "12 V", "6 V"], "A", "Voltage divider.", "Thevenin"],
        ["MEDIUM", "For the same network, the maximum power to a load is", ["2 W", "4 W", "8 W", "1 W"], "A", "4²/(4 × 2).", "Maximum power"],
        ["HARD", "Superposition cannot be used directly to find", ["power", "voltage", "current", "node potentials"], "A", "Power is not linear in the sources.", "Superposition"],
        ["HARD", "An AC source has V_th = 10 V rms and Z_th = 3 + j4 Ω. The maximum power to a load is about", ["8.33 W", "5 W", "6.25 W", "20 W"], "A", "Z_L = 3 − j4; V²/(4R).", "Maximum power"],
      ],
    },
    "Transient response of DC and AC networks": {
      lesson: [
        { id: "first", type: "formula", label: "First-order circuits", expression: "x(t) = x(∞) + [x(0⁺) − x(∞)] e^(−t/τ);  τ = RC or L/R" },
        { id: "dc", type: "text", heading: "In DC steady state", body: "A capacitor acts as an open circuit and an inductor as a short circuit." },
        { id: "second", type: "table", caption: "Series RLC (α = R/2L, ω₀ = 1/√LC)", headers: ["Case", "Condition", "Response"], rows: [["Overdamped", "α > ω₀", "Two real roots"], ["Critically damped", "α = ω₀", "Fastest without overshoot"], ["Underdamped", "α < ω₀", "Decaying oscillation"]] },
        { id: "ex", type: "example", title: "Worked example", question: "10 V step into R = 1 kΩ, C = 1 µF, uncharged. v_C at 1 ms?", steps: ["τ = 1 ms.", "10(1 − e⁻¹)."], answer: "6.32 V" },
      ],
      mcqs: [
        ["EASY", "The time constant of an RL circuit is", ["L/R", "RL", "R/L", "1/(RL)"], "A", "Seconds.", "Time constant"],
        ["EASY", "In DC steady state, a capacitor behaves like", ["an open circuit", "a short circuit", "a resistor", "a voltage source of zero"], "A", "No current once charged.", "Steady state"],
        ["MEDIUM", "A 10 V step charges an uncharged 1 µF through 1 kΩ. The capacitor voltage after 1 ms is", ["6.32 V", "3.68 V", "10 V", "5 V"], "A", "10(1 − e⁻¹).", "RC"],
        ["MEDIUM", "An 8 V step drives R = 4 Ω and L = 2 H in series. The current at t = 0.5 s is about", ["1.26 A", "2 A", "0.74 A", "1.5 A"], "A", "2(1 − e⁻¹).", "RL"],
        ["HARD", "A series RLC circuit with R = 4 Ω, L = 1 H and C = 0.25 F is", ["critically damped", "overdamped", "underdamped", "undamped"], "A", "α = 2 = ω₀.", "Second order"],
        ["HARD", "A 10 µF capacitor charged to 20 V discharges through 100 kΩ. It reaches 10 V after about", ["0.693 s", "1 s", "0.5 s", "2 s"], "A", "τ ln 2 with τ = 1 s.", "RC"],
      ],
    },
    "Sinusoidal steady-state analysis": {
      lesson: [
        { id: "z", type: "table", caption: "Impedances", headers: ["Element", "Z", "Current vs voltage"], rows: [["R", "R", "In phase"], ["L", "jωL", "Lags by 90°"], ["C", "1/(jωC)", "Leads by 90°"]] },
        { id: "p", type: "formula", label: "Average power", expression: "P = V_rms I_rms cos φ = (V_m I_m / 2) cos φ" },
        { id: "ex", type: "example", title: "Worked example", question: "R = 3 Ω and X_L = 4 Ω in series across 100 V rms.", steps: ["|Z| = 5 Ω, I = 20 A.", "pf = 3/5 = 0.6 lagging; P = I²R."], answer: "I = 20 A, P = 1200 W" },
      ],
      mcqs: [
        ["EASY", "The impedance of an inductor is", ["jωL", "1/(jωL)", "ωL", "−jωL"], "A", "Phasor form.", "Impedance"],
        ["EASY", "In a pure capacitor, the current", ["leads the voltage by 90°", "lags the voltage by 90°", "is in phase", "leads by 45°"], "A", "i = C dv/dt.", "Phase"],
        ["MEDIUM", "R = 3 Ω and X_L = 4 Ω in series across 100 V rms draw", ["20 A", "14.3 A", "25 A", "33.3 A"], "A", "100/5.", "Phasors"],
        ["MEDIUM", "The same circuit consumes", ["1200 W", "2000 W", "1600 W", "1000 W"], "A", "20² × 3.", "Power"],
        ["HARD", "R = 10 Ω, L = 0.1 H and C = 100 µF in series at ω = 100 rad/s have |Z| of about", ["90.6 Ω", "10 Ω", "110 Ω", "100.5 Ω"], "A", "X_L = 10, X_C = 100: √(10² + 90²).", "Impedance"],
        ["HARD", "v = 100 sin ωt V and i = 10 sin(ωt − 30°) A. The average power is about", ["433 W", "500 W", "866 W", "250 W"], "A", "(100 × 10/2) cos 30°.", "Power"],
      ],
    },
    Resonance: {
      lesson: [
        { id: "f0", type: "formula", label: "Series resonance", expression: "ω₀ = 1/√(LC);  Q = ω₀L/R = (1/R)√(L/C);  BW = ω₀/Q = R/L (rad/s)" },
        { id: "cmp", type: "table", caption: "Series vs parallel", headers: ["", "Series", "Parallel"], rows: [["Impedance at resonance", "Minimum (= R)", "Maximum"], ["Line current", "Maximum", "Minimum"], ["Magnification", "V_L = V_C = Q × V", "Branch currents = Q × line current"]] },
        { id: "ex", type: "example", title: "Worked example", question: "L = 10 mH, C = 1 µF, R = 10 Ω in series.", steps: ["ω₀ = 10⁴ rad/s → f₀ ≈ 1592 Hz.", "Q = 10⁴ × 0.01/10 = 10.", "BW = R/L = 1000 rad/s ≈ 159 Hz."], answer: "f₀ ≈ 1592 Hz, Q = 10, BW ≈ 159 Hz" },
      ],
      mcqs: [
        ["EASY", "At series resonance, the impedance is", ["minimum and equal to R", "maximum", "zero", "purely inductive"], "A", "X_L and X_C cancel.", "Series resonance"],
        ["EASY", "At parallel resonance, the line current is", ["minimum", "maximum", "zero always", "infinite"], "A", "Impedance is maximum.", "Parallel resonance"],
        ["MEDIUM", "L = 10 mH and C = 1 µF resonate at about", ["1592 Hz", "10 kHz", "159 Hz", "15.9 kHz"], "A", "10⁴/(2π).", "Resonant frequency"],
        ["MEDIUM", "With R = 10 Ω in series, the quality factor is", ["10", "100", "1", "0.1"], "A", "ω₀L/R = 100/10.", "Q factor"],
        ["HARD", "The bandwidth of the same circuit is about", ["159 Hz", "1592 Hz", "1000 Hz", "15.9 Hz"], "A", "R/(2πL).", "Bandwidth"],
        ["HARD", "With 5 V applied at resonance, the voltage across the capacitor is", ["50 V", "5 V", "0.5 V", "500 V"], "A", "Q × V.", "Magnification"],
      ],
    },
    "Two-port networks": {
      lesson: [
        { id: "params", type: "table", caption: "Parameter sets", headers: ["Set", "Equations", "Reciprocal if", "Symmetric if"], rows: [["Z", "V = Z I", "z₁₂ = z₂₁", "z₁₁ = z₂₂"], ["Y", "I = Y V", "y₁₂ = y₂₁", "y₁₁ = y₂₂"], ["h", "V₁ = h₁₁I₁ + h₁₂V₂; I₂ = h₂₁I₁ + h₂₂V₂", "h₁₂ = −h₂₁", "Δh = 1"], ["ABCD", "V₁ = AV₂ − BI₂; I₁ = CV₂ − DI₂", "AD − BC = 1", "A = D"]] },
        { id: "conn", type: "text", heading: "Interconnections", body: "Series connection adds Z; parallel adds Y; cascade multiplies ABCD matrices. Y = Z⁻¹." },
        { id: "ex", type: "example", title: "T network", question: "Series arms 2 Ω and 2 Ω, shunt arm 4 Ω.", steps: ["z₁₁ = 2 + 4 = 6, z₂₂ = 6.", "z₁₂ = z₂₁ = 4."], answer: "Z = [6 4; 4 6]" },
      ],
      mcqs: [
        ["EASY", "In ABCD parameters, a reciprocal network satisfies", ["AD − BC = 1", "A = D", "B = C", "AD + BC = 0"], "A", "Reciprocity condition.", "ABCD"],
        ["EASY", "Cascaded two-ports are easiest to handle with", ["ABCD parameters", "Z parameters", "Y parameters", "h parameters"], "A", "Multiply the matrices.", "Interconnections"],
        ["MEDIUM", "A T network has series arms of 2 Ω each and a 4 Ω shunt arm. z₁₁ is", ["6 Ω", "4 Ω", "2 Ω", "8 Ω"], "A", "Port 2 open: 2 + 4.", "Z parameters"],
        ["MEDIUM", "A network is symmetric in Z parameters if", ["z₁₁ = z₂₂", "z₁₂ = z₂₁", "z₁₁ = z₁₂", "z₂₁ = 0"], "A", "Ports are interchangeable.", "Z parameters"],
        ["HARD", "A series 2 Ω followed by a shunt admittance of 0.5 S has A equal to", ["2", "1", "0.5", "3"], "A", "[1 2; 0 1][1 0; 0.5 1] = [2 2; 0.5 1].", "ABCD"],
        ["HARD", "For z₁₁ = z₂₂ = 6 Ω and z₁₂ = z₂₁ = 4 Ω, y₁₁ is", ["0.3 S", "0.167 S", "0.2 S", "0.5 S"], "A", "z₂₂/Δz = 6/20.", "Conversion"],
      ],
    },
    "Three-phase circuits and star–delta transformation": {
      lesson: [
        { id: "conn", type: "table", caption: "Balanced connections", headers: ["Connection", "Voltage", "Current"], rows: [["Star (Y)", "V_L = √3 V_ph", "I_L = I_ph"], ["Delta (Δ)", "V_L = V_ph", "I_L = √3 I_ph"]] },
        { id: "p", type: "formula", label: "Three-phase power", expression: "P = √3 V_L I_L cos φ;  star–delta (balanced): R_Y = R_Δ / 3" },
        { id: "2w", type: "formula", label: "Two-wattmeter method", expression: "P = W₁ + W₂;  tan φ = √3 (W₁ − W₂)/(W₁ + W₂)", note: "One reading is zero at pf 0.5; one goes negative below pf 0.5." },
        { id: "ex", type: "example", title: "Worked example", question: "Balanced star load of 10 Ω per phase on a 400 V line.", steps: ["V_ph = 400/√3 ≈ 231 V; I = 23.1 A.", "P = 3 × 23.1² × 10."], answer: "16 kW" },
      ],
      mcqs: [
        ["EASY", "In a balanced star connection, the line voltage is", ["√3 times the phase voltage", "equal to the phase voltage", "3 times the phase voltage", "phase voltage/√3"], "A", "Phasor difference of two phases.", "Connections"],
        ["EASY", "Three 30 Ω resistors in delta are equivalent to a star of", ["10 Ω each", "90 Ω each", "30 Ω each", "15 Ω each"], "A", "R_Δ/3.", "Star–delta"],
        ["MEDIUM", "A balanced star load of 10 Ω per phase on a 400 V line takes", ["16 kW", "48 kW", "9.2 kW", "27.7 kW"], "A", "3 × (230.9)²/10.", "Power"],
        ["MEDIUM", "A balanced delta load of 10 Ω per phase on a 400 V line draws a line current of about", ["69.3 A", "40 A", "23.1 A", "120 A"], "A", "√3 × 400/10.", "Connections"],
        ["HARD", "Two wattmeters read 10 kW and 5 kW on a balanced load. The power factor is", ["0.866", "0.5", "0.707", "0.6"], "A", "tan φ = √3 × 5/15 → φ = 30°.", "Two-wattmeter"],
        ["HARD", "In the two-wattmeter method, one wattmeter reads zero when the power factor is", ["0.5", "0", "1", "0.866"], "A", "φ = 60°.", "Two-wattmeter"],
      ],
    },
    "Complex power and power factor": {
      lesson: [
        { id: "s", type: "formula", label: "Complex power", expression: "S = V I* = P + jQ;  |S| in VA, P in W, Q in VAR;  pf = P/|S|" },
        { id: "corr", type: "formula", label: "Power factor correction", expression: "Q_C = P (tan φ₁ − tan φ₂);  C = Q_C / (ω V²)" },
        { id: "sign", type: "text", heading: "Signs", body: "Inductive loads absorb reactive power (Q > 0, lagging pf); capacitors supply it (Q < 0, leading pf)." },
        { id: "ex", type: "example", title: "Worked example", question: "10 kW at 0.8 pf lagging.", steps: ["|S| = 10/0.8 = 12.5 kVA.", "Q = √(12.5² − 10²) = 7.5 kVAR."], answer: "A 7.5 kVAR capacitor makes it unity pf" },
      ],
      mcqs: [
        ["EASY", "Reactive power is measured in", ["VAR", "W", "VA", "J"], "A", "Volt-ampere reactive.", "Units"],
        ["EASY", "An induction motor load usually has a power factor that is", ["lagging", "leading", "exactly unity", "zero"], "A", "Inductive.", "Power factor"],
        ["MEDIUM", "A 10 kW load at 0.8 pf lagging draws reactive power of", ["7.5 kVAR", "6 kVAR", "12.5 kVAR", "8 kVAR"], "A", "12.5 kVA × 0.6.", "Complex power"],
        ["MEDIUM", "V = 100∠0° V and I = 5∠−30° A. The real power is about", ["433 W", "500 W", "250 W", "866 W"], "A", "S = VI* = 500∠30°.", "Complex power"],
        ["HARD", "Raising a 10 kW load from 0.8 to 0.95 pf lagging needs a capacitor bank of about", ["4.21 kVAR", "7.5 kVAR", "3.29 kVAR", "2.5 kVAR"], "A", "10(0.75 − 0.329).", "Correction"],
        ["HARD", "The capacitance that supplies 7.5 kVAR at 230 V, 50 Hz is about", ["451 µF", "45 µF", "142 µF", "1.42 mF"], "A", "7500/(314.16 × 230²).", "Correction"],
      ],
    },
  },

  "Electromagnetic Fields": {
    "Coulomb's law, field intensity and flux density": {
      lesson: [
        { id: "law", type: "formula", label: "Coulomb's law", expression: "F = q₁q₂ / (4πε r²);  1/(4πε₀) ≈ 9 × 10⁹ N·m²/C²" },
        { id: "ed", type: "text", heading: "E and D", body: "Field intensity E = F/q (V/m). Flux density D = εE (C/m²) depends only on the free charge, not on the medium. In a medium of relative permittivity εᵣ, forces and fields from given charges fall by εᵣ." },
        { id: "ex", type: "example", title: "Worked example", question: "Two 1 µC charges 1 m apart in vacuum.", steps: ["9 × 10⁹ × 10⁻¹² / 1²."], answer: "9 mN" },
      ],
      mcqs: [
        ["EASY", "The Coulomb force between two point charges varies as", ["1/r²", "1/r", "r", "1/r³"], "A", "Inverse square law.", "Coulomb's law"],
        ["EASY", "The SI unit of electric flux density D is", ["C/m²", "V/m", "C/m", "F/m"], "A", "Charge per area.", "Units"],
        ["MEDIUM", "Two 1 µC charges 1 m apart in vacuum repel with a force of", ["9 mN", "9 N", "0.9 mN", "90 mN"], "A", "9 × 10⁹ × 10⁻¹².", "Coulomb's law"],
        ["MEDIUM", "The field 3 m from a 1 nC point charge in vacuum is", ["1 V/m", "3 V/m", "9 V/m", "0.33 V/m"], "A", "9 × 10⁹ × 10⁻⁹/9.", "Field intensity"],
        ["HARD", "Both charges are doubled and their distance halved. The force becomes", ["16 times", "4 times", "8 times", "unchanged"], "A", "×4 from charges, ×4 from distance.", "Coulomb's law"],
        ["HARD", "The same charges placed in a medium with εᵣ = 4 feel a force", ["one-quarter of that in vacuum", "four times that in vacuum", "half that in vacuum", "unchanged"], "A", "F ∝ 1/ε.", "Media"],
      ],
    },
    "Gauss's law and divergence": {
      lesson: [
        { id: "gauss", type: "formula", label: "Gauss's law", expression: "∮ D · dS = Q_enclosed;  point form ∇ · D = ρᵥ" },
        { id: "use", type: "text", heading: "Using it", body: "Pick a closed surface where D is constant and normal (sphere, cylinder, pillbox). Inside a uniformly charged sphere, E = ρ r/(3ε₀) grows linearly with r; outside it falls as 1/r²." },
        { id: "ex", type: "example", title: "Worked example", question: "D = 3x² aₓ + 2y a_y C/m². Charge density at (1, 1, 0)?", steps: ["∇ · D = 6x + 2."], answer: "8 C/m³" },
      ],
      mcqs: [
        ["EASY", "Gauss's law relates the flux through a closed surface to", ["the charge enclosed", "the current enclosed", "the surface area only", "the potential"], "A", "∮ D·dS = Q.", "Gauss's law"],
        ["EASY", "The point form of Gauss's law is", ["∇ · D = ρᵥ", "∇ × E = 0", "∇ · B = 0", "∇ × H = J"], "A", "Divergence of D.", "Point form"],
        ["MEDIUM", "D = 3x² aₓ + 2y a_y C/m². The charge density at (1, 1, 0) is", ["8 C/m³", "5 C/m³", "6 C/m³", "2 C/m³"], "A", "6x + 2.", "Divergence"],
        ["MEDIUM", "A closed surface encloses +5 µC and −2 µC. The net flux of D through it is", ["3 µC", "7 µC", "5 µC", "0"], "A", "Net enclosed charge.", "Gauss's law"],
        ["HARD", "Inside a uniformly charged sphere of radius a, the field at r = a/2 is what fraction of the surface field?", ["1/2", "1/4", "2", "1"], "A", "E ∝ r inside.", "Applications"],
        ["HARD", "For A = xy aₓ + yz a_y + zx a_z, ∇ · A at (1, 2, 3) is", ["6", "11", "3", "0"], "A", "y + z + x.", "Divergence"],
      ],
    },
    "Fields and potentials of charge distributions": {
      lesson: [
        { id: "tab", type: "table", caption: "Standard results (vacuum)", headers: ["Source", "E"], rows: [["Point charge q", "q/(4πε₀r²)"], ["Infinite line λ", "λ/(2πε₀r)"], ["Infinite sheet σ", "σ/(2ε₀), independent of distance"], ["Charged shell", "Outside: like a point charge; inside: 0"]] },
        { id: "v", type: "formula", label: "Potential", expression: "V = q/(4πε₀r);  E = −∇V;  W = q (V_B − V_A)" },
        { id: "ex", type: "example", title: "Worked example", question: "V = 2x² + 3y volts. E at (1, 1)?", steps: ["E = −(4x aₓ + 3 a_y) = −4aₓ − 3a_y.", "|E| = √(16 + 9)."], answer: "5 V/m" },
      ],
      mcqs: [
        ["EASY", "The field of an infinite sheet of charge", ["does not depend on distance", "falls as 1/r", "falls as 1/r²", "is zero"], "A", "σ/(2ε₀).", "Sheet"],
        ["EASY", "Inside a charged conducting spherical shell, the field is", ["zero", "maximum", "q/(4πε₀r²)", "uniform and non-zero"], "A", "No enclosed charge.", "Shell"],
        ["MEDIUM", "The potential 0.5 m from a 2 nC point charge is", ["36 V", "18 V", "72 V", "9 V"], "A", "9 × 10⁹ × 2 × 10⁻⁹/0.5.", "Potential"],
        ["MEDIUM", "Doubling the distance from an infinite line charge makes the field", ["half", "a quarter", "double", "unchanged"], "A", "E ∝ 1/r.", "Line charge"],
        ["HARD", "V = 2x² + 3y volts. The field magnitude at (1, 1) is", ["5 V/m", "7 V/m", "4 V/m", "3 V/m"], "A", "|−4aₓ − 3a_y|.", "Gradient"],
        ["HARD", "Moving a 2 µC charge from a point at 10 V to a point at 50 V takes", ["80 µJ", "20 µJ", "100 µJ", "40 µJ"], "A", "qΔV.", "Work"],
      ],
    },
    "Dielectrics and capacitance": {
      lesson: [
        { id: "caps", type: "table", caption: "Capacitance", headers: ["Configuration", "C"], rows: [["Parallel plates", "εA/d"], ["Isolated sphere", "4πεa"], ["Concentric spheres", "4πε ab/(b − a)"], ["Coaxial cable (per length)", "2πε / ln(b/a)"]] },
        { id: "bc", type: "text", heading: "Boundary conditions", body: "At a dielectric boundary without free surface charge, tangential E and normal D are continuous. Layered dielectrics between plates act like capacitors in series; side-by-side dielectrics act in parallel." },
        { id: "ex", type: "example", title: "Worked example", question: "Plates 0.01 m², 1 mm apart, air.", steps: ["8.854 × 10⁻¹² × 0.01 / 10⁻³."], answer: "88.5 pF" },
      ],
      mcqs: [
        ["EASY", "Filling a capacitor with a dielectric of εᵣ = 5 multiplies its capacitance by", ["5", "1/5", "25", "√5"], "A", "C ∝ ε.", "Dielectrics"],
        ["EASY", "At a charge-free dielectric boundary, which is continuous?", ["Normal D", "Normal E", "Tangential D", "Polarisation"], "A", "Also tangential E.", "Boundary conditions"],
        ["MEDIUM", "Parallel plates of 0.01 m², 1 mm apart in air, have a capacitance of about", ["88.5 pF", "8.85 pF", "885 pF", "8.85 nF"], "A", "ε₀A/d.", "Parallel plate"],
        ["MEDIUM", "An isolated sphere of radius 9 cm in air has a capacitance of", ["10 pF", "1 pF", "100 pF", "9 pF"], "A", "0.09/(9 × 10⁹).", "Sphere"],
        ["HARD", "Two layers, each half the gap, with εᵣ = 2 and εᵣ = 4 fill a parallel-plate capacitor. Its capacitance relative to air is about", ["2.67 times", "3 times", "6 times", "1.5 times"], "A", "Series: 1/(0.5/2 + 0.5/4).", "Layered dielectrics"],
        ["HARD", "A coaxial cable with ln(b/a) = 1 and air dielectric has a capacitance per metre of about", ["55.6 pF", "8.85 pF", "27.8 pF", "111 pF"], "A", "2πε₀.", "Coaxial"],
      ],
    },
    "Biot–Savart's law, Ampere's law and curl": {
      lesson: [
        { id: "res", type: "table", caption: "Standard results", headers: ["Source", "B"], rows: [["Long straight wire", "µ₀I/(2πr)"], ["Centre of a circular loop", "µ₀I/(2a)"], ["Long solenoid (n turns/m)", "µ₀nI inside"]] },
        { id: "amp", type: "formula", label: "Ampere's law", expression: "∮ H · dl = I_enclosed;  point form ∇ × H = J" },
        { id: "ex", type: "example", title: "Worked example", question: "10 A wire; field at 5 cm?", steps: ["2 × 10⁻⁷ × 10 / 0.05."], answer: "40 µT" },
      ],
      mcqs: [
        ["EASY", "Ampere's circuital law states", ["∮ H · dl = I_enclosed", "∮ E · dl = 0", "∮ D · dS = Q", "∮ B · dS = 0"], "A", "Integral form.", "Ampere's law"],
        ["EASY", "The magnetic field of a long straight wire varies with distance as", ["1/r", "1/r²", "r", "constant"], "A", "µ₀I/(2πr).", "Straight wire"],
        ["MEDIUM", "A long wire carries 10 A. The flux density 5 cm away is", ["40 µT", "4 µT", "400 µT", "20 µT"], "A", "2 × 10⁻⁷ × 10/0.05.", "Straight wire"],
        ["MEDIUM", "A circular loop of radius 10 cm carries 5 A. B at its centre is about", ["31.4 µT", "62.8 µT", "10 µT", "3.14 µT"], "A", "µ₀I/(2a).", "Loop"],
        ["HARD", "A long solenoid with 1000 turns/m carries 2 A. B inside is about", ["2.51 mT", "1.26 mT", "25.1 mT", "0.25 mT"], "A", "4π × 10⁻⁷ × 2000.", "Solenoid"],
        ["HARD", "H = y aₓ A/m. The current density is", ["−a_z A/m²", "a_z A/m²", "aₓ A/m²", "0"], "A", "∇ × H: z-component ∂H_y/∂x − ∂Hₓ/∂y = −1.", "Curl"],
      ],
    },
    "Faraday's law and Lorentz force": {
      lesson: [
        { id: "far", type: "formula", label: "Faraday's law", expression: "e = −N dΦ/dt;  motional emf e = B l v" },
        { id: "lor", type: "formula", label: "Lorentz force", expression: "F = q (E + v × B);  force on a conductor F = B I l sin θ" },
        { id: "lenz", type: "callout", variant: "note", title: "Lenz's law", body: "The minus sign: the induced current opposes the change in flux that causes it." },
        { id: "ex", type: "example", title: "Worked example", question: "100 turns; flux falls from 5 mWb to 1 mWb in 0.1 s.", steps: ["100 × 4 × 10⁻³ / 0.1."], answer: "4 V" },
      ],
      mcqs: [
        ["EASY", "The minus sign in Faraday's law expresses", ["Lenz's law", "Coulomb's law", "Ohm's law", "Gauss's law"], "A", "Opposes the change.", "Lenz"],
        ["EASY", "A charge moving parallel to B feels a magnetic force of", ["zero", "qvB", "maximum", "qE"], "A", "v × B = 0.", "Lorentz force"],
        ["MEDIUM", "A 0.5 m rod moves at 10 m/s perpendicular to B = 0.2 T. The emf is", ["1 V", "10 V", "0.1 V", "2 V"], "A", "Blv.", "Motional emf"],
        ["MEDIUM", "100 turns see the flux fall from 5 mWb to 1 mWb in 0.1 s. The emf is", ["4 V", "0.4 V", "40 V", "6 V"], "A", "NΔΦ/Δt.", "Faraday's law"],
        ["HARD", "A 0.4 m conductor carrying 5 A sits at 30° to B = 0.5 T. The force is", ["0.5 N", "1 N", "0.87 N", "0.25 N"], "A", "BIl sin 30°.", "Force on conductor"],
        ["HARD", "An electron (m = 9.11 × 10⁻³¹ kg) moves at 10⁶ m/s perpendicular to B = 0.01 T. Its orbit radius is about", ["0.57 mm", "5.7 mm", "57 µm", "5.7 cm"], "A", "mv/(qB).", "Lorentz force"],
      ],
    },
    "Self and mutual inductance": {
      lesson: [
        { id: "def", type: "formula", label: "Inductance", expression: "L = NΦ/I = N²/ℛ;  solenoid L = µN²A/l;  M = k√(L₁L₂)" },
        { id: "coax", type: "formula", label: "Coaxial line (per metre, external)", expression: "L = (µ/2π) ln(b/a)" },
        { id: "e", type: "formula", label: "Stored energy", expression: "W = ½ L I²" },
        { id: "ex", type: "example", title: "Worked example", question: "Air-core solenoid: 1000 turns, A = 10 cm², l = 50 cm.", steps: ["4π × 10⁻⁷ × 10⁶ × 10⁻³ / 0.5."], answer: "2.51 mH" },
      ],
      mcqs: [
        ["EASY", "The inductance of a coil is proportional to", ["N²", "N", "1/N", "√N"], "A", "N²/ℛ.", "Self inductance"],
        ["EASY", "Perfect coupling between two coils means k =", ["1", "0", "0.5", "∞"], "A", "All flux links both.", "Coupling"],
        ["MEDIUM", "An air-core solenoid with 1000 turns, A = 10 cm² and l = 50 cm has an inductance of about", ["2.51 mH", "25.1 mH", "1.26 mH", "0.25 mH"], "A", "µ₀N²A/l.", "Solenoid"],
        ["MEDIUM", "A 0.5 H inductor carrying 4 A stores", ["4 J", "2 J", "8 J", "1 J"], "A", "½ × 0.5 × 16.", "Energy"],
        ["HARD", "A coaxial line with a = 1 mm and b = 4 mm has an inductance per metre of about", ["0.277 µH", "0.139 µH", "2.77 µH", "0.8 µH"], "A", "2 × 10⁻⁷ ln 4.", "Coaxial"],
        ["HARD", "L₁ = 0.2 H, L₂ = 0.8 H and M = 0.3 H give a coupling coefficient of", ["0.75", "0.3", "0.5", "0.94"], "A", "0.3/√0.16.", "Coupling"],
      ],
    },
    "Magnetic circuits: MMF and reluctance": {
      lesson: [
        { id: "an", type: "table", caption: "Analogy", headers: ["Magnetic", "Electric"], rows: [["MMF = NI (ampere-turns)", "EMF"], ["Flux Φ", "Current"], ["Reluctance ℛ = l/(µA)", "Resistance"]] },
        { id: "gap", type: "text", heading: "Air gaps", body: "Reluctances in series add. Because µᵣ of iron is large, even a thin air gap often has more reluctance than the whole iron path." },
        { id: "ex", type: "example", title: "Worked example", question: "Core: l = 0.5 m, µᵣ = 1000, A = 10 cm²; 500 turns, 1 A.", steps: ["ℛ = 0.5/(4π × 10⁻⁷ × 1000 × 10⁻³) ≈ 3.98 × 10⁵ A/Wb.", "Φ = 500/ℛ."], answer: "≈ 1.26 mWb" },
      ],
      mcqs: [
        ["EASY", "Reluctance in a magnetic circuit is analogous to", ["resistance", "current", "voltage", "capacitance"], "A", "Opposes flux.", "Analogy"],
        ["EASY", "The unit of MMF is the", ["ampere-turn", "weber", "tesla", "henry"], "A", "NI.", "Units"],
        ["MEDIUM", "A core with l = 0.5 m, µᵣ = 1000 and A = 10 cm² carries 500 turns at 1 A. The flux is about", ["1.26 mWb", "0.63 mWb", "2.51 mWb", "12.6 mWb"], "A", "500/(3.98 × 10⁵).", "Flux"],
        ["MEDIUM", "A 1 mm air gap of area 10 cm² has a reluctance of about", ["7.96 × 10⁵ A/Wb", "7.96 × 10³ A/Wb", "3.98 × 10⁵ A/Wb", "1.26 × 10⁶ A/Wb"], "A", "10⁻³/(4π × 10⁻⁷ × 10⁻³).", "Air gap"],
        ["HARD", "Adding that 1 mm gap to the same core (500 AT) reduces the flux to about", ["0.42 mWb", "1.26 mWb", "0.63 mWb", "0.84 mWb"], "A", "500/(3.98 + 7.96) × 10⁵.", "Air gap"],
        ["HARD", "Doubling a core's cross-sectional area (same length and material) makes its reluctance", ["half", "double", "a quarter", "unchanged"], "A", "ℛ = l/(µA).", "Reluctance"],
      ],
    },
  },

  "Signals and Systems": {
    "Continuous and discrete time signals": {
      lesson: [
        { id: "cls", type: "table", caption: "Classes", headers: ["Class", "Test"], rows: [["Energy signal", "0 < E < ∞ (then P = 0)"], ["Power signal", "0 < P < ∞ (then E = ∞)"], ["Periodic sum", "Period = LCM of periods (if the ratio is rational)"], ["cos(ω₀n)", "Periodic only if ω₀/2π is rational"]] },
        { id: "ops", type: "text", heading: "Shifting and scaling", body: "For y(t) = x(at − b), solve at − b = (old time) to find where y lives: shift first by b, then compress by a. The impulse sifts: ∫ x(t) δ(t − t₀) dt = x(t₀)." },
        { id: "ex", type: "example", title: "Worked example", question: "x(t) is non-zero on [0, 4]. Where is x(2t − 2) non-zero?", steps: ["0 ≤ 2t − 2 ≤ 4."], answer: "1 ≤ t ≤ 3" },
      ],
      mcqs: [
        ["EASY", "∫ x(t) δ(t − t₀) dt equals", ["x(t₀)", "x(0)", "1", "δ(t₀)"], "A", "Sifting property.", "Impulse"],
        ["EASY", "An energy signal has an average power of", ["zero", "infinity", "its energy", "one"], "A", "Finite energy over infinite time.", "Energy and power"],
        ["MEDIUM", "The fundamental period of cos(2πt/3) + sin(2πt/4) is", ["12", "7", "3", "4"], "A", "LCM of 3 and 4.", "Periodicity"],
        ["MEDIUM", "x[n] = cos(0.5n) is", ["not periodic", "periodic with N = 4π", "periodic with N = 2", "periodic with N = 12"], "A", "0.5/2π is irrational.", "Periodicity"],
        ["HARD", "x(t) is non-zero on [0, 4]. x(2t − 2) is non-zero on", ["[1, 3]", "[−1, 1]", "[2, 6]", "[0, 2]"], "A", "0 ≤ 2t − 2 ≤ 4.", "Transformations"],
        ["HARD", "The energy of e^(−2t) u(t) is", ["1/4", "1/2", "1", "∞"], "A", "∫ e^(−4t) dt from 0 to ∞.", "Energy"],
      ],
    },
    "LTI and causal systems": {
      lesson: [
        { id: "props", type: "table", caption: "System properties", headers: ["Property", "LTI test"], rows: [["Causal", "h(t) = 0 for t < 0"], ["BIBO stable", "∫ |h(t)| dt < ∞ (Σ|h[n]| < ∞)"], ["Memoryless", "h(t) = K δ(t)"]] },
        { id: "conv", type: "formula", label: "Convolution", expression: "y(t) = x(t) * h(t) = ∫ x(τ) h(t − τ) dτ" },
        { id: "check", type: "text", heading: "Checking a system", body: "Linear: superposition holds (y = x² fails; y = t x(t) passes). Time-invariant: a shift in the input only shifts the output (y = t x(t) fails because t multiplies)." },
        { id: "ex", type: "example", title: "Worked example", question: "x[n] = {1, 2, 1}, h[n] = {1, 1}, both starting at n = 0.", steps: ["y[0] = 1, y[1] = 2 + 1, y[2] = 1 + 2, y[3] = 1."], answer: "{1, 3, 3, 1}" },
      ],
      mcqs: [
        ["EASY", "An LTI system is completely described by its", ["impulse response", "step size", "input", "power"], "A", "Output = input * h.", "LTI"],
        ["EASY", "A causal LTI system has", ["h(t) = 0 for t < 0", "h(t) = 0 for t > 0", "h(0) = 0", "h(t) even"], "A", "No response before the input.", "Causality"],
        ["MEDIUM", "y(t) = t x(t) is", ["linear and time-variant", "linear and time-invariant", "non-linear and time-invariant", "non-linear and time-variant"], "A", "The factor t changes with time.", "Properties"],
        ["MEDIUM", "h[n] = (0.5)ⁿ u[n] describes a system that is", ["stable", "unstable", "non-causal", "memoryless"], "A", "Σ|h| = 2.", "Stability"],
        ["HARD", "u(t) * u(t) equals", ["t u(t)", "u(t)", "δ(t)", "t² u(t)"], "A", "Integral of the step.", "Convolution"],
        ["HARD", "x[n] = {1, 2, 1} and h[n] = {1, 1} (both from n = 0). Their convolution is", ["{1, 3, 3, 1}", "{1, 2, 1, 1}", "{1, 3, 1}", "{2, 3, 2}"], "A", "Polynomial product (1 + 2z + z²)(1 + z).", "Convolution"],
      ],
    },
    "Fourier series of periodic signals": {
      lesson: [
        { id: "fs", type: "formula", label: "Exponential form", expression: "x(t) = Σ c_k e^(jkω₀t);  power = Σ |c_k|² (Parseval)" },
        { id: "sym", type: "table", caption: "Symmetry", headers: ["Symmetry", "Terms present"], rows: [["Even", "dc and cosines"], ["Odd", "Sines only"], ["Half-wave", "Odd harmonics only"]] },
        { id: "sq", type: "example", title: "Square wave ±A", question: "Fourier series?", steps: ["Odd and half-wave symmetric: odd sine harmonics.", "(4A/π)[sin ω₀t + (1/3) sin 3ω₀t + (1/5) sin 5ω₀t + …]"], answer: "Fundamental amplitude 4A/π" },
      ],
      mcqs: [
        ["EASY", "An even periodic signal has Fourier terms in", ["dc and cosines only", "sines only", "odd harmonics only", "no harmonics"], "A", "Sines are odd.", "Symmetry"],
        ["EASY", "Half-wave symmetry means only", ["odd harmonics", "even harmonics", "dc", "the fundamental"], "A", "x(t + T/2) = −x(t).", "Symmetry"],
        ["MEDIUM", "A ±1 square wave has a fundamental of amplitude", ["4/π", "2/π", "1", "π/4"], "A", "4A/π.", "Square wave"],
        ["MEDIUM", "x(t) = 3 + 4 cos ω₀t has an average power of", ["17", "25", "11", "7"], "A", "9 + 16/2.", "Parseval"],
        ["HARD", "In a square wave, the third harmonic's amplitude relative to the fundamental is", ["1/3", "1/9", "1/2", "3"], "A", "Falls as 1/k.", "Square wave"],
        ["HARD", "x(t) = cos 2t + sin 3t has a fundamental frequency of", ["1 rad/s", "2 rad/s", "3 rad/s", "6 rad/s"], "A", "GCD of 2 and 3.", "Periodicity"],
      ],
    },
    "Fourier transform": {
      lesson: [
        { id: "pairs", type: "table", caption: "Pairs", headers: ["x(t)", "X(ω)"], rows: [["δ(t)", "1"], ["e^(−at) u(t), a > 0", "1/(a + jω)"], ["Rectangular pulse", "Sinc"], ["x(t − t₀)", "e^(−jωt₀) X(ω)"]] },
        { id: "props", type: "text", heading: "Key properties", body: "Convolution in time ↔ multiplication in frequency. Parseval: energy = (1/2π) ∫ |X(ω)|² dω. Duality swaps time and frequency shapes. The DTFT is periodic in ω with period 2π." },
        { id: "ex", type: "example", title: "Worked example", question: "|X(ω)| for e^(−2t) u(t) at ω = 2.", steps: ["X = 1/(2 + jω).", "1/√(4 + 4)."], answer: "≈ 0.354" },
      ],
      mcqs: [
        ["EASY", "The Fourier transform of δ(t) is", ["1", "0", "2πδ(ω)", "1/jω"], "A", "All frequencies equally.", "Pairs"],
        ["EASY", "Convolution in time corresponds to", ["multiplication in frequency", "convolution in frequency", "addition in frequency", "differentiation in frequency"], "A", "Convolution property.", "Properties"],
        ["MEDIUM", "The Fourier transform of e^(−2t) u(t) is", ["1/(2 + jω)", "1/(2 − jω)", "2/(4 + ω²)", "e^(−2ω)"], "A", "Standard pair.", "Pairs"],
        ["MEDIUM", "The Fourier transform of x(t − 3) is", ["e^(−j3ω) X(ω)", "e^(j3ω) X(ω)", "X(ω − 3)", "3X(ω)"], "A", "Time shift.", "Properties"],
        ["HARD", "For e^(−2t) u(t), |X(ω)| at ω = 2 is about", ["0.354", "0.25", "0.5", "0.125"], "A", "1/√8.", "Magnitude"],
        ["HARD", "The energy of e^(−t) u(t), found by Parseval, is", ["1/2", "1", "1/4", "2"], "A", "(1/2π) ∫ dω/(1 + ω²) = 1/2.", "Parseval"],
      ],
    },
    "Sampling theorem": {
      lesson: [
        { id: "nyq", type: "formula", label: "Nyquist", expression: "f_s ≥ 2 f_max  (Nyquist rate = 2 f_max)" },
        { id: "alias", type: "text", heading: "Aliasing", body: "Sampling below the Nyquist rate folds high frequencies down: a tone f₀ appears at |f₀ − k f_s| for the k that brings it into [0, f_s/2]. An anti-aliasing low-pass filter before sampling prevents this." },
        { id: "band", type: "callout", variant: "tip", body: "Multiplying signals adds their bandwidths: x²(t) has twice the bandwidth of x(t)." },
        { id: "ex", type: "example", title: "Worked example", question: "A 7 kHz tone sampled at 10 kHz.", steps: ["|7 − 10| = 3 kHz."], answer: "Appears at 3 kHz" },
      ],
      mcqs: [
        ["EASY", "A signal band-limited to 4 kHz has a Nyquist rate of", ["8 kHz", "4 kHz", "2 kHz", "16 kHz"], "A", "2 f_max.", "Nyquist"],
        ["EASY", "Sampling below the Nyquist rate causes", ["aliasing", "quantisation noise", "clipping", "jitter"], "A", "Spectra overlap.", "Aliasing"],
        ["MEDIUM", "x(t) = cos 200πt + cos 600πt has a Nyquist rate of", ["600 Hz", "300 Hz", "400 Hz", "1200 Hz"], "A", "f_max = 300 Hz.", "Nyquist"],
        ["MEDIUM", "A 7 kHz tone sampled at 10 kHz appears at", ["3 kHz", "7 kHz", "17 kHz", "5 kHz"], "A", "|7 − 10|.", "Aliasing"],
        ["HARD", "The Nyquist rate of [sin(100πt)/(πt)]² is", ["200 Hz", "100 Hz", "50 Hz", "400 Hz"], "A", "Bandwidth doubles from 50 to 100 Hz.", "Bandwidth"],
        ["HARD", "x(t) is band-limited to 200 Hz. The Nyquist rate of x(t) cos(2π × 1000 t) is", ["2400 Hz", "2000 Hz", "400 Hz", "1600 Hz"], "A", "Highest frequency 1200 Hz.", "Modulation"],
      ],
    },
    "Laplace transform": {
      lesson: [
        { id: "pairs", type: "table", caption: "Pairs", headers: ["x(t)", "X(s)"], rows: [["δ(t)", "1"], ["u(t)", "1/s"], ["t u(t)", "1/s²"], ["e^(−at) u(t)", "1/(s + a)"], ["sin ωt u(t)", "ω/(s² + ω²)"]] },
        { id: "thm", type: "formula", label: "Limit theorems", expression: "x(0⁺) = lim s→∞ sX(s);  x(∞) = lim s→0 sX(s)", note: "The final value theorem needs all poles of sX(s) in the left half-plane." },
        { id: "ex", type: "example", title: "Worked example", question: "Inverse of 1/((s + 1)(s + 2)).", steps: ["Partial fractions: 1/(s + 1) − 1/(s + 2)."], answer: "(e^(−t) − e^(−2t)) u(t)" },
      ],
      mcqs: [
        ["EASY", "The Laplace transform of u(t) is", ["1/s", "1", "s", "1/s²"], "A", "Standard pair.", "Pairs"],
        ["EASY", "The Laplace transform of e^(−3t) u(t) is", ["1/(s + 3)", "1/(s − 3)", "3/s", "e^(−3s)"], "A", "Standard pair.", "Pairs"],
        ["MEDIUM", "The final value of x(t) for X(s) = 10/(s(s + 2)) is", ["5", "10", "0", "2"], "A", "lim s→0 of 10/(s + 2).", "Final value"],
        ["MEDIUM", "The initial value of x(t) for X(s) = (2s + 1)/(s² + 3s + 2) is", ["2", "0.5", "1", "0"], "A", "lim s→∞ of sX(s).", "Initial value"],
        ["HARD", "The inverse Laplace transform of 1/((s + 1)(s + 2)) is", ["e^(−t) − e^(−2t)", "e^(−t) + e^(−2t)", "e^(−2t) − e^(−t)", "t e^(−t)"], "A", "Partial fractions.", "Inverse"],
        ["HARD", "Applying the final value theorem to X(s) = 1/(s(s − 1)) is", ["invalid, since x(t) grows without bound", "valid and gives −1", "valid and gives 0", "valid and gives 1"], "A", "Pole at s = 1 in the right half-plane.", "Final value"],
      ],
    },
    "Z-transform": {
      lesson: [
        { id: "pairs", type: "table", caption: "Pairs", headers: ["x[n]", "X(z)", "ROC"], rows: [["δ[n]", "1", "All z"], ["u[n]", "z/(z − 1)", "|z| > 1"], ["aⁿ u[n]", "z/(z − a)", "|z| > |a|"], ["−aⁿ u[−n − 1]", "z/(z − a)", "|z| < |a|"]] },
        { id: "stab", type: "text", heading: "Causality and stability", body: "A causal sequence has an ROC outside its outermost pole. A causal LTI system is stable when all poles lie inside the unit circle (the ROC includes |z| = 1). A delay of k samples multiplies X(z) by z⁻ᵏ." },
        { id: "fv", type: "formula", label: "Final value", expression: "x(∞) = lim z→1 (z − 1) X(z)" },
      ],
      mcqs: [
        ["EASY", "The Z-transform of δ[n] is", ["1", "z", "z/(z − 1)", "0"], "A", "Only n = 0.", "Pairs"],
        ["EASY", "The Z-transform of u[n] is", ["z/(z − 1), |z| > 1", "z/(z − 1), |z| < 1", "1/(z − 1), all z", "1"], "A", "Geometric series.", "Pairs"],
        ["MEDIUM", "The ROC of (0.5)ⁿ u[n] is", ["|z| > 0.5", "|z| < 0.5", "|z| > 2", "all z"], "A", "Right-sided: outside the pole.", "ROC"],
        ["MEDIUM", "A causal system with poles at z = 0.5 and z = 2 is", ["unstable", "stable", "marginally stable", "non-causal"], "A", "Pole outside the unit circle.", "Stability"],
        ["HARD", "For causal X(z) = z/((z − 1)(z − 0.5)), x(∞) is", ["2", "1", "0.5", "0"], "A", "lim (z − 1)X(z) = 1/0.5.", "Final value"],
        ["HARD", "X(z) = 1/(1 − 0.5z⁻¹) with ROC |z| < 0.5 corresponds to", ["−(0.5)ⁿ u[−n − 1]", "(0.5)ⁿ u[n]", "(0.5)ⁿ u[−n]", "−(2)ⁿ u[n]"], "A", "Left-sided sequence.", "Inverse"],
      ],
    },
    "RMS and average values of periodic waveforms": {
      lesson: [
        { id: "tab", type: "table", caption: "Standard waveforms (peak V_m)", headers: ["Waveform", "Average", "RMS"], rows: [["Sine (full-wave rectified average)", "2V_m/π", "V_m/√2"], ["Half-wave rectified sine", "V_m/π", "V_m/2"], ["Square ±V_m", "0 (|v|: V_m)", "V_m"], ["Triangle or sawtooth", "V_m/2 (0 to V_m ramp)", "V_m/√3"]] },
        { id: "comp", type: "formula", label: "Mixed waveform", expression: "V_rms = √(V₀² + V₁rms² + V₂rms² + …)" },
        { id: "ff", type: "text", heading: "Form and peak factors", body: "Form factor = rms/average (1.11 for a sine); peak factor = peak/rms (1.414 for a sine)." },
        { id: "ex", type: "example", title: "Worked example", question: "v = 10 + 10√2 sin ωt.", steps: ["dc part 10; ac rms 10.", "√(100 + 100)."], answer: "14.14 V" },
      ],
      mcqs: [
        ["EASY", "A sine wave with a 10 V peak has an rms value of", ["7.07 V", "6.37 V", "10 V", "5 V"], "A", "10/√2.", "Sine"],
        ["EASY", "The form factor of a sine wave is about", ["1.11", "1.414", "0.637", "1"], "A", "0.707/0.637.", "Form factor"],
        ["MEDIUM", "A half-wave rectified sine with peak V_m has an rms value of", ["V_m/2", "V_m/√2", "V_m/π", "2V_m/π"], "A", "Half the energy of a full sine.", "Rectified"],
        ["MEDIUM", "v = 10 + 10√2 sin ωt has an rms value of about", ["14.14 V", "20 V", "10 V", "17.3 V"], "A", "√(10² + 10²).", "Mixed"],
        ["HARD", "A sawtooth rising linearly from 0 to 3 V has an rms value of about", ["1.73 V", "1.5 V", "2.12 V", "3 V"], "A", "3/√3.", "Sawtooth"],
        ["HARD", "A 0–10 V pulse train with 25% duty cycle has an rms value of", ["5 V", "2.5 V", "7.07 V", "10 V"], "A", "10√0.25.", "Pulse"],
      ],
    },
  },
};
