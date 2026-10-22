// EE · Control Systems and Electrical and Electronic Measurements: lessons and practice MCQs (original content).
// Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const EE_CONTROL: Record<string, Record<string, TopicContent>> = {
  "Control Systems": {
    "Mathematical modelling of systems": {
      lesson: [
        { id: "mech", type: "formula", label: "Mass–spring–damper", expression: "m ẍ + b ẋ + k x = f  ⇒  X(s)/F(s) = 1/(ms² + bs + k);  ωₙ = √(k/m), ζ = b/(2√(km))" },
        { id: "analogy", type: "table", caption: "Analogies", headers: ["Mechanical", "Force–voltage", "Force–current"], rows: [["Force f", "Voltage", "Current"], ["Mass m", "Inductance L", "Capacitance C"], ["Damping b", "Resistance R", "Conductance 1/R"], ["Spring k", "Elastance 1/C", "1/L"]] },
        { id: "rc", type: "text", heading: "Electrical example", body: "An RC low-pass network has V_o/V_i = 1/(1 + sRC). An armature-controlled DC motor gives θ/V = K / (s[(Js + b)(Ls + R) + K²])." },
      ],
      mcqs: [
        ["EASY", "In the force–voltage analogy, mass corresponds to", ["inductance", "capacitance", "resistance", "conductance"], "A", "Both store kinetic-type energy with current/velocity.", "Analogies"],
        ["EASY", "In the force–current analogy, mass corresponds to", ["capacitance", "inductance", "resistance", "elastance"], "A", "Velocity ↔ voltage.", "Analogies"],
        ["MEDIUM", "m = 1, b = 4, k = 8. The natural frequency is about", ["2.83 rad/s", "8 rad/s", "4 rad/s", "2 rad/s"], "A", "√8.", "Mass–spring–damper"],
        ["MEDIUM", "An RC low-pass network has the transfer function", ["1/(1 + sRC)", "sRC/(1 + sRC)", "1 + sRC", "RC/s"], "A", "Capacitor voltage over input.", "Electrical"],
        ["HARD", "In the force–voltage analogy, the spring constant k corresponds to", ["1/C", "C", "L", "1/L"], "A", "Elastance.", "Analogies"],
        ["HARD", "For m = 1, b = 4, k = 8, the damping ratio is about", ["0.707", "0.5", "1", "0.25"], "A", "4/(2√8).", "Mass–spring–damper"],
      ],
    },
    "Feedback and transfer functions": {
      lesson: [
        { id: "tf", type: "text", heading: "Transfer function", body: "The ratio of the Laplace transforms of output and input with all initial conditions zero. It is also the Laplace transform of the impulse response. Poles are the roots of the denominator; the type is the number of open-loop poles at the origin." },
        { id: "cl", type: "formula", label: "Negative feedback", expression: "T = G / (1 + GH);  sensitivity of T to G: S = 1/(1 + GH)" },
        { id: "why", type: "callout", variant: "tip", body: "Feedback lowers gain but cuts sensitivity to plant changes and disturbances, and can widen bandwidth; it can also destabilise." },
      ],
      mcqs: [
        ["EASY", "A transfer function is defined with", ["zero initial conditions", "any initial conditions", "unit initial conditions", "a step input only"], "A", "Linear, relaxed system.", "Definition"],
        ["EASY", "The closed-loop transfer function with negative feedback is", ["G/(1 + GH)", "G/(1 − GH)", "GH/(1 + G)", "1/(1 + GH)"], "A", "Standard result.", "Feedback"],
        ["MEDIUM", "G = 10/(s + 1) with unity feedback has a DC closed-loop gain of", ["10/11", "10", "1", "1/11"], "A", "10/(s + 11) at s = 0.", "Feedback"],
        ["MEDIUM", "For the same loop at DC, the sensitivity of T to G is about", ["0.091", "0.91", "10", "1"], "A", "1/(1 + 10).", "Sensitivity"],
        ["HARD", "G = K/(s(s + 2)) with unity feedback has the characteristic equation", ["s² + 2s + K = 0", "s² + 2s = 0", "s² + K = 0", "s² + 2Ks + 1 = 0"], "A", "1 + G = 0.", "Characteristic equation"],
        ["HARD", "A system's impulse response is 2e^(−3t). Its transfer function is", ["2/(s + 3)", "2/(s − 3)", "3/(s + 2)", "2s/(s + 3)"], "A", "Laplace transform of h(t).", "Definition"],
      ],
    },
    "Block diagrams and signal flow graphs": {
      lesson: [
        { id: "rules", type: "table", caption: "Block reduction", headers: ["Connection", "Equivalent"], rows: [["Cascade", "G₁G₂"], ["Parallel", "G₁ + G₂"], ["Negative feedback", "G/(1 + GH)"]] },
        { id: "mason", type: "formula", label: "Mason's gain formula", expression: "T = Σ P_k Δ_k / Δ;  Δ = 1 − Σ L + Σ (non-touching pairs) − …", note: "Δ_k is Δ with the loops touching path k removed." },
        { id: "ex", type: "example", title: "Worked example", question: "Loops L₁ = −2 and L₂ = −3 (non-touching); one forward path P = 10 touching only L₁.", steps: ["Δ = 1 + 5 + 6 = 12.", "Δ₁ = 1 − L₂ = 4."], answer: "T = 40/12 ≈ 3.33" },
      ],
      mcqs: [
        ["EASY", "Blocks in cascade combine by", ["multiplication", "addition", "subtraction", "division"], "A", "Signals pass through each.", "Block reduction"],
        ["EASY", "Mason's gain formula gives", ["the overall gain of a signal flow graph", "the number of loops", "the poles only", "the steady-state error"], "A", "Direct from the graph.", "Mason"],
        ["MEDIUM", "Blocks of gain 2 and 3 in parallel (both added) give", ["5", "6", "1", "1.5"], "A", "Sum.", "Block reduction"],
        ["MEDIUM", "G = 1/(s + 1) with feedback H = 2 gives", ["1/(s + 3)", "1/(s + 2)", "2/(s + 3)", "1/(s − 1)"], "A", "1/(s + 1 + 2).", "Feedback"],
        ["HARD", "Non-touching loops of −2 and −3, and one forward path of gain 10 touching both, give T =", ["0.833", "10", "1.67", "3.33"], "A", "Δ = 12, Δ₁ = 1.", "Mason"],
        ["HARD", "Same loops, but the forward path touches only the −2 loop. T is about", ["3.33", "0.833", "2.5", "10"], "A", "Δ₁ = 1 + 3 = 4; 40/12.", "Mason"],
      ],
    },
    "Transient response": {
      lesson: [
        { id: "std", type: "formula", label: "Standard second-order system", expression: "ωₙ² / (s² + 2ζωₙ s + ωₙ²);  ω_d = ωₙ √(1 − ζ²)" },
        { id: "spec", type: "table", caption: "Step-response specifications (0 < ζ < 1)", headers: ["Quantity", "Formula"], rows: [["Peak overshoot", "e^(−πζ/√(1 − ζ²))"], ["Peak time", "π/ω_d"], ["Settling time (2%)", "4/(ζωₙ)"], ["Rise time", "(π − cos⁻¹ζ)/ω_d"]] },
        { id: "first", type: "text", heading: "First order", body: "1/(τs + 1) reaches 63.2% of its final value in one time constant τ and settles (2%) in about 4τ." },
        { id: "ex", type: "example", title: "Worked example", question: "16/(s² + 4s + 16).", steps: ["ωₙ = 4, ζ = 0.5.", "M_p = 16.3%, t_p = π/3.46 = 0.907 s, t_s = 2 s."], answer: "16.3%, 0.907 s, 2 s" },
      ],
      mcqs: [
        ["EASY", "Peak overshoot depends only on", ["the damping ratio", "the natural frequency", "the gain", "the input size"], "A", "e^(−πζ/√(1−ζ²)).", "Overshoot"],
        ["EASY", "A first-order system reaches 63.2% of its final value in", ["one time constant", "two time constants", "four time constants", "half a time constant"], "A", "1 − e⁻¹.", "First order"],
        ["MEDIUM", "With ζ = 0.5, the peak overshoot is about", ["16.3%", "4.3%", "30%", "50%"], "A", "e^(−π/√3).", "Overshoot"],
        ["MEDIUM", "16/(s² + 4s + 16) has a 2% settling time of", ["2 s", "1 s", "4 s", "0.5 s"], "A", "4/(ζωₙ) = 4/2.", "Settling time"],
        ["HARD", "The same system has a peak time of about", ["0.907 s", "0.785 s", "1.81 s", "0.605 s"], "A", "π/(4 × 0.866).", "Peak time"],
        ["HARD", "For 10% peak overshoot, ζ is about", ["0.59", "0.5", "0.707", "0.45"], "A", "ln 0.1 = −2.303; ζ = 2.303/√(π² + 2.303²).", "Overshoot"],
      ],
    },
    "Steady-state errors": {
      lesson: [
        { id: "k", type: "table", caption: "Error constants (unity feedback)", headers: ["Input", "Constant", "Error"], rows: [["Step", "K_p = lim G(s)", "1/(1 + K_p)"], ["Ramp", "K_v = lim s G(s)", "1/K_v"], ["Parabola (t²/2)", "K_a = lim s² G(s)", "1/K_a"]] },
        { id: "type", type: "table", caption: "By system type", headers: ["Type", "Step", "Ramp", "Parabola"], rows: [["0", "Finite", "∞", "∞"], ["1", "0", "Finite", "∞"], ["2", "0", "0", "Finite"]] },
        { id: "ex", type: "example", title: "Worked example", question: "G = 20/(s(s + 4)), unit ramp.", steps: ["K_v = 20/4 = 5."], answer: "e_ss = 0.2" },
      ],
      mcqs: [
        ["EASY", "A type-1 system's steady-state error to a step is", ["zero", "finite", "infinite", "one"], "A", "Integrator in the loop.", "Type"],
        ["EASY", "The type of a system is the number of", ["open-loop poles at the origin", "closed-loop zeros", "right-half-plane poles", "feedback loops"], "A", "Integrators.", "Type"],
        ["MEDIUM", "G = 10/((s + 1)(s + 2)) gives a unit-step error of about", ["0.167", "0.1", "0.5", "0"], "A", "K_p = 5; 1/6.", "Step"],
        ["MEDIUM", "G = 20/(s(s + 4)) gives a unit-ramp error of", ["0.2", "0.05", "5", "0"], "A", "K_v = 5.", "Ramp"],
        ["HARD", "G = K/(s(s + 5)). For ramp error ≤ 0.05, K must be at least", ["100", "20", "50", "250"], "A", "K/5 ≥ 20.", "Ramp"],
        ["HARD", "G = 10(s + 2)/(s²(s + 5)) gives a parabolic-input (t²/2) error of", ["0.25", "0.5", "4", "0"], "A", "K_a = 20/5 = 4.", "Parabola"],
      ],
    },
    "Routh–Hurwitz criterion": {
      lesson: [
        { id: "rule", type: "text", heading: "The test", body: "Build the Routh array from the characteristic polynomial. The number of sign changes in the first column equals the number of right-half-plane roots. A missing or negative coefficient already means instability." },
        { id: "special", type: "table", caption: "Special cases", headers: ["Case", "Remedy"], rows: [["Zero in the first column", "Replace with small ε and continue"], ["Whole row of zeros", "Differentiate the auxiliary polynomial; roots symmetric about the origin (e.g. ±jω)"]] },
        { id: "ex", type: "example", title: "Worked example", question: "s³ + 2s² + 3s + K.", steps: ["s¹ row: (6 − K)/2.", "Stable for 0 < K < 6.", "At K = 6: auxiliary 2s² + 6 = 0 → s = ±j√3."], answer: "0 < K < 6; oscillates at √3 rad/s" },
      ],
      mcqs: [
        ["EASY", "In the Routh array, the number of right-half-plane roots equals the number of", ["sign changes in the first column", "zeros in the first column", "rows", "positive entries"], "A", "Routh's result.", "Rule"],
        ["EASY", "s³ + 2s + 5 = 0 (no s² term) is", ["not stable", "stable", "marginally stable for sure", "always oscillatory at 2 rad/s"], "A", "A missing coefficient fails the necessary condition.", "Necessary condition"],
        ["MEDIUM", "s³ + 2s² + 3s + K = 0 is stable for", ["0 < K < 6", "K > 6", "0 < K < 3", "K > 0"], "A", "(6 − K)/2 > 0.", "Range of K"],
        ["MEDIUM", "At the limiting K, that system oscillates at", ["√3 rad/s", "3 rad/s", "√6 rad/s", "2 rad/s"], "A", "2s² + 6 = 0.", "Auxiliary polynomial"],
        ["HARD", "s³ + s² + 2s + 8 = 0 has how many right-half-plane roots?", ["2", "1", "0", "3"], "A", "First column 1, 1, −6, 8.", "Rule"],
        ["HARD", "G = K/(s(s + 1)(s + 3)) with unity feedback is stable for", ["0 < K < 12", "0 < K < 3", "0 < K < 4", "K > 12"], "A", "s³ + 4s² + 3s + K: 12 − K > 0.", "Range of K"],
      ],
    },
    "Nyquist criterion": {
      lesson: [
        { id: "rule", type: "formula", label: "Nyquist criterion", expression: "Z = N + P", note: "N = clockwise encirclements of −1 + j0 by G(jω)H(jω); P = open-loop RHP poles; Z = closed-loop RHP poles (need Z = 0)." },
        { id: "margins", type: "table", caption: "Margins", headers: ["Margin", "Definition"], rows: [["Gain margin", "1/|GH| at the phase crossover (∠GH = −180°)"], ["Phase margin", "180° + ∠GH at the gain crossover (|GH| = 1)"]] },
        { id: "ex", type: "example", title: "Worked example", question: "G = K/(s(s + 1)(s + 2)).", steps: ["Phase −180° at ω = √2, where |G| = K/6.", "Marginal at K = 6."], answer: "At K = 2, GM = 3" },
      ],
      mcqs: [
        ["EASY", "The Nyquist criterion counts encirclements of", ["−1 + j0", "the origin", "+1 + j0", "j1"], "A", "Roots of 1 + GH.", "Rule"],
        ["EASY", "An open-loop stable system is closed-loop stable if its Nyquist plot", ["does not encircle −1", "encircles −1 once", "passes through the origin", "is a circle"], "A", "P = 0 needs N = 0.", "Rule"],
        ["MEDIUM", "P = 1 and the plot encircles −1 once counter-clockwise. The closed loop has how many RHP poles?", ["0", "1", "2", "−1"], "A", "N = −1, Z = 0.", "Rule"],
        ["MEDIUM", "The Nyquist plot crosses the negative real axis at −0.25. The gain margin is", ["4", "0.25", "−4", "1.25"], "A", "1/0.25.", "Gain margin"],
        ["HARD", "G = 2/(s(s + 1)(s + 2)) has a gain margin of", ["3", "6", "2", "1.5"], "A", "|G(j√2)| = 2/6.", "Gain margin"],
        ["HARD", "G = 2/(s + 1) has a phase margin of", ["120°", "60°", "90°", "180°"], "A", "|G| = 1 at ω = √3, phase −60°.", "Phase margin"],
      ],
    },
    "Bode plots": {
      lesson: [
        { id: "slopes", type: "table", caption: "Asymptotes", headers: ["Factor", "Magnitude slope", "Phase"], rows: [["K", "0 dB/dec at 20 log K", "0°"], ["1/s", "−20 dB/dec, through 0 dB at ω = 1", "−90°"], ["1/(1 + s/ω_c)", "−20 dB/dec after ω_c", "0 → −90°, −45° at ω_c"], ["1 + s/ω_c", "+20 dB/dec after ω_c", "0 → +90°"]] },
        { id: "k", type: "text", heading: "Reading gain", body: "K/s crosses 0 dB at ω = K. Each pole adds −20 dB/decade from its corner frequency onwards; each zero adds +20 dB/decade." },
        { id: "ex", type: "example", title: "Worked example", question: "1000/(s(s + 10)(s + 100)).", steps: ["Below 10: −20 dB/dec.", "10 to 100: −40 dB/dec.", "Above 100: −60 dB/dec."], answer: "Slopes −20, −40, −60" },
      ],
      mcqs: [
        ["EASY", "Each simple pole adds a magnitude slope of", ["−20 dB/decade", "+20 dB/decade", "−40 dB/decade", "−6 dB/decade"], "A", "Past its corner.", "Slopes"],
        ["EASY", "A pole at the origin contributes a phase of", ["−90° at all frequencies", "0°", "−180°", "−45°"], "A", "1/(jω).", "Phase"],
        ["MEDIUM", "G = 10/s crosses 0 dB at", ["10 rad/s", "1 rad/s", "0.1 rad/s", "100 rad/s"], "A", "|10/ω| = 1.", "Gain crossover"],
        ["MEDIUM", "G = 100/(s + 10) has a low-frequency gain of", ["20 dB", "40 dB", "10 dB", "0 dB"], "A", "100/10 = 10.", "Gain"],
        ["HARD", "1000/(s(s + 10)(s + 100)) has what slope between 10 and 100 rad/s?", ["−40 dB/decade", "−20 dB/decade", "−60 dB/decade", "0 dB/decade"], "A", "Origin pole plus the pole at 10.", "Slopes"],
        ["HARD", "10(s + 1)/(s(s + 10)) has corner frequencies at", ["1 and 10 rad/s", "10 rad/s only", "0 and 1 rad/s", "1 rad/s only"], "A", "Zero at 1, pole at 10.", "Corners"],
      ],
    },
    "Root locus": {
      lesson: [
        { id: "rules", type: "table", caption: "Rules", headers: ["Item", "Rule"], rows: [["Branches", "Number of open-loop poles; start at poles (K = 0), end at zeros or infinity"], ["Real axis", "To the left of an odd number of poles + zeros"], ["Asymptote angles", "(2q + 1) 180° / (P − Z)"], ["Centroid", "(Σ poles − Σ zeros) / (P − Z)"], ["Breakaway", "dK/ds = 0"], ["jω crossing", "From the Routh array"]] },
        { id: "ex", type: "example", title: "Worked example", question: "K/(s(s + 2)(s + 4)).", steps: ["Centroid −2; angles 60°, 180°, 300°.", "K = −(s³ + 6s² + 8s); 3s² + 12s + 8 = 0 → s = −0.845.", "Routh: crosses jω at K = 48, ω = √8."], answer: "Breakaway −0.845; K_max = 48" },
      ],
      mcqs: [
        ["EASY", "Root-locus branches start at", ["open-loop poles", "open-loop zeros", "closed-loop zeros", "the origin"], "A", "K = 0.", "Rules"],
        ["EASY", "The number of root-locus branches equals the number of", ["open-loop poles (when P ≥ Z)", "zeros", "asymptotes", "breakaway points"], "A", "One per closed-loop pole.", "Rules"],
        ["MEDIUM", "K/(s(s + 2)(s + 4)) has asymptotes meeting at", ["−2", "−6", "−3", "0"], "A", "(0 − 2 − 4)/3.", "Centroid"],
        ["MEDIUM", "Its asymptotes make angles of", ["60°, 180° and 300°", "90° and 270°", "45° and 135°", "0° and 180°"], "A", "(2q + 1)180°/3.", "Asymptotes"],
        ["HARD", "Its breakaway point is about", ["−0.845", "−3.15", "−1", "−2"], "A", "3s² + 12s + 8 = 0, take the root in (0, −2).", "Breakaway"],
        ["HARD", "It crosses the imaginary axis at K =", ["48", "24", "8", "64"], "A", "6 × 8.", "jω crossing"],
      ],
    },
    "Lag, lead and lead–lag compensators": {
      lesson: [
        { id: "cmp", type: "table", caption: "Compensators", headers: ["Type", "Effect", "Like a"], rows: [["Lead", "Adds phase; better phase margin and speed; wider bandwidth", "High-pass filter"], ["Lag", "Raises low-frequency gain; smaller steady-state error; narrower bandwidth", "Low-pass filter"], ["Lead–lag", "Both", "Band-stop shaping"]] },
        { id: "lead", type: "formula", label: "Lead (1 + aTs)/(1 + Ts), a > 1", expression: "sin φ_m = (a − 1)/(a + 1);  at ω_m = 1/(T√a)" },
        { id: "ex", type: "example", title: "Worked example", question: "Lead network with a = 3, T = 0.1 s.", steps: ["sin φ_m = 2/4 → φ_m = 30°.", "ω_m = 1/(0.1√3)."], answer: "30° at ≈ 5.77 rad/s" },
      ],
      mcqs: [
        ["EASY", "A lead compensator mainly improves", ["transient response and phase margin", "steady-state error only", "noise rejection", "DC gain only"], "A", "Adds phase near crossover.", "Lead"],
        ["EASY", "A lag compensator mainly improves", ["steady-state accuracy", "speed of response", "bandwidth", "phase margin directly"], "A", "Higher low-frequency gain.", "Lag"],
        ["MEDIUM", "A lead network with a = 3 gives a maximum phase lead of", ["30°", "45°", "60°", "19.5°"], "A", "sin⁻¹(2/4).", "Lead"],
        ["MEDIUM", "With a = 3 and T = 0.1 s, the maximum lead occurs at about", ["5.77 rad/s", "10 rad/s", "3.33 rad/s", "17.3 rad/s"], "A", "1/(T√a).", "Lead"],
        ["HARD", "For a maximum lead of 45°, a must be about", ["5.83", "3", "2.41", "10"], "A", "(1 + sin 45°)/(1 − sin 45°).", "Lead"],
        ["HARD", "In frequency terms, a lead compensator behaves like a", ["high-pass filter", "low-pass filter", "band-stop filter", "all-pass filter"], "A", "Gain rises with frequency.", "Lead"],
      ],
    },
    "P, PI and PID controllers": {
      lesson: [
        { id: "terms", type: "table", caption: "Actions", headers: ["Action", "Effect"], rows: [["P (K_p)", "Reduces but doesn't remove error in a type-0 loop"], ["I (K_i/s)", "Adds a pole at the origin: removes step error; can reduce stability"], ["D (K_d s)", "Adds damping; anticipates error; amplifies noise"]] },
        { id: "pid", type: "formula", label: "PID", expression: "C(s) = K_p + K_i/s + K_d s = (K_d s² + K_p s + K_i)/s", note: "Two zeros and one pole at the origin." },
        { id: "ex", type: "example", title: "Worked example", question: "Plant 1/(s(s + 2)) with PD control K_p + K_d s; want ωₙ = 4, ζ = 0.75.", steps: ["s² + (2 + K_d)s + K_p = s² + 6s + 16."], answer: "K_p = 16, K_d = 4" },
      ],
      mcqs: [
        ["EASY", "Integral action removes", ["steady-state error to a step", "overshoot", "noise", "delay"], "A", "Raises the type.", "Integral"],
        ["EASY", "Derivative action mainly improves", ["damping", "steady-state error", "DC gain", "type number"], "A", "Responds to rate of change.", "Derivative"],
        ["MEDIUM", "A PI controller raises the system type by", ["1", "2", "0", "3"], "A", "One pole at the origin.", "PI"],
        ["MEDIUM", "An ideal PID controller adds how many zeros?", ["2", "1", "3", "0"], "A", "K_d s² + K_p s + K_i.", "PID"],
        ["HARD", "Plant 1/(s + 1) with proportional gain K = 9 has a unit-step error of", ["0.1", "0.9", "0", "0.11"], "A", "1/(1 + 9).", "P control"],
        ["HARD", "Plant 1/(s(s + 2)) with PD control is to have ωₙ = 4 and ζ = 0.75. K_d is", ["4", "6", "16", "2"], "A", "2 + K_d = 6.", "PD control"],
      ],
    },
    "State-space models": {
      lesson: [
        { id: "eq", type: "formula", label: "State equations", expression: "ẋ = Ax + Bu,  y = Cx + Du;  G(s) = C(sI − A)⁻¹B + D" },
        { id: "stm", type: "formula", label: "Solution", expression: "x(t) = e^(At) x(0) + ∫ e^(A(t−τ)) B u(τ) dτ;  e^(At) = L⁻¹[(sI − A)⁻¹]" },
        { id: "tests", type: "table", caption: "Tests", headers: ["Property", "Full rank needed"], rows: [["Controllability", "[B  AB  A²B …]"], ["Observability", "[C; CA; CA² …]"]] },
        { id: "ex", type: "example", title: "Worked example", question: "A = [0 1; −2 −3].", steps: ["|sI − A| = s² + 3s + 2.", "Eigenvalues −1 and −2.", "φ₁₁(t) = 2e^(−t) − e^(−2t)."], answer: "Poles at −1 and −2" },
      ],
      mcqs: [
        ["EASY", "The poles of a state-space system are the", ["eigenvalues of A", "entries of B", "rows of C", "elements of D"], "A", "|sI − A| = 0.", "Poles"],
        ["EASY", "Controllability is tested with the matrix", ["[B AB A²B …]", "[C; CA; CA² …]", "A + B", "C(sI − A)⁻¹"], "A", "Kalman test.", "Controllability"],
        ["MEDIUM", "A = [0 1; −2 −3] has eigenvalues", ["−1 and −2", "1 and 2", "−1 and −3", "0 and −3"], "A", "s² + 3s + 2.", "Eigenvalues"],
        ["MEDIUM", "With that A, B = [0; 1], C = [1 0], D = 0, the transfer function is", ["1/(s² + 3s + 2)", "s/(s² + 3s + 2)", "(s + 3)/(s² + 3s + 2)", "1/(s + 1)"], "A", "Companion form.", "Transfer function"],
        ["HARD", "For the same A, the (1, 1) element of e^(At) is", ["2e^(−t) − e^(−2t)", "e^(−t) − e^(−2t)", "e^(−t) + e^(−2t)", "−2e^(−t) + 2e^(−2t)"], "A", "L⁻¹ of (s + 3)/((s + 1)(s + 2)).", "State transition"],
        ["HARD", "A = [−1 0; 0 −2], B = [1; 0]. The system is", ["not controllable", "controllable", "unstable", "not defined"], "A", "[B AB] = [1 −1; 0 0] has rank 1.", "Controllability"],
      ],
    },
  },

  "Electrical and Electronic Measurements": {
    Bridges: {
      lesson: [
        { id: "which", type: "table", caption: "Which bridge", headers: ["Bridge", "Measures"], rows: [["Wheatstone", "Medium resistance (balance R₁R₄ = R₂R₃)"], ["Kelvin double", "Low resistance (< 1 Ω)"], ["Maxwell", "Inductance of medium-Q coils (L = R₂R₃C₁)"], ["Hay", "Inductance of high-Q coils"], ["Schering", "Capacitance and dissipation factor"], ["Wien", "Frequency: f = 1/(2πRC)"]] },
        { id: "ex", type: "example", title: "Worked example", question: "Wheatstone with ratio arms P = 100 Ω, Q = 1000 Ω and S = 47 Ω at balance.", steps: ["R/S = P/Q."], answer: "R = 4.7 Ω" },
      ],
      mcqs: [
        ["EASY", "Resistances below 1 Ω are best measured with a", ["Kelvin double bridge", "Wheatstone bridge", "Schering bridge", "Wien bridge"], "A", "Removes lead and contact resistance.", "Kelvin"],
        ["EASY", "Capacitance and loss angle are measured with a", ["Schering bridge", "Hay bridge", "Kelvin bridge", "Maxwell bridge"], "A", "High-voltage capacitors too.", "Schering"],
        ["MEDIUM", "A Wheatstone bridge balances with P = 100 Ω, Q = 1000 Ω and S = 47 Ω. R is", ["4.7 Ω", "470 Ω", "47 Ω", "0.47 Ω"], "A", "PS/Q.", "Wheatstone"],
        ["MEDIUM", "For high-Q coils (Q > 10), the preferred bridge is", ["Hay", "Maxwell", "Wien", "De Sauty"], "A", "Series RC arm suits high Q.", "Hay"],
        ["HARD", "A Wien bridge with R = 10 kΩ and C = 10 nF balances at about", ["1592 Hz", "159 Hz", "10 kHz", "15.9 kHz"], "A", "1/(2πRC).", "Wien"],
        ["HARD", "A Maxwell L–C bridge balances with R₂ = 1 kΩ, R₃ = 2 kΩ and C₁ = 0.5 µF. L is", ["1 H", "2 H", "0.5 H", "10 H"], "A", "R₂R₃C₁.", "Maxwell"],
      ],
    },
    Potentiometers: {
      lesson: [
        { id: "idea", type: "text", heading: "Null method", body: "A potentiometer balances the unknown EMF against a known drop along a uniform wire. At balance no current flows from the unknown source, so its internal resistance doesn't matter. It is first standardised against a standard cell." },
        { id: "f", type: "formula", label: "Measurement", expression: "E = E_std × l / l_std;  current: I = V_balance / R_standard" },
        { id: "ac", type: "text", heading: "AC potentiometers", body: "Polar types read magnitude and angle directly; coordinate types read in-phase and quadrature parts." },
      ],
      mcqs: [
        ["EASY", "At balance, a potentiometer draws from the source under test", ["no current", "full-scale current", "half the current", "a large current"], "A", "Null method.", "Principle"],
        ["EASY", "A DC potentiometer is standardised with a", ["standard cell", "battery only", "Zener diode only", "thermocouple"], "A", "Known EMF.", "Standardisation"],
        ["MEDIUM", "A 1.0186 V standard cell balances at 50.93 cm; an unknown balances at 75 cm. The unknown is", ["1.5 V", "0.69 V", "1.0186 V", "2 V"], "A", "1.0186 × 75/50.93.", "Measurement"],
        ["MEDIUM", "A 10 m wire has 2 V across it. A 1.5 V source balances at", ["7.5 m", "5 m", "3 m", "6.67 m"], "A", "0.2 V/m.", "Measurement"],
        ["HARD", "A potentiometer reads 0.5 V across a 0.1 Ω standard resistor. The current is", ["5 A", "0.05 A", "50 A", "0.5 A"], "A", "V/R.", "Current measurement"],
        ["HARD", "A coordinate AC potentiometer reads 3 V in phase and 4 V in quadrature. The voltage is", ["5 V at 53.1°", "7 V at 45°", "5 V at 36.9°", "1 V at 53.1°"], "A", "√(9 + 16), tan⁻¹(4/3).", "AC potentiometer"],
      ],
    },
    "Measurement of voltage, current, power, energy and power factor": {
      lesson: [
        { id: "inst", type: "table", caption: "Instruments", headers: ["Type", "Use", "Reads"], rows: [["PMMC", "DC only; linear scale", "Average"], ["Moving iron", "AC and DC; square-law scale", "RMS"], ["Electrodynamometer", "Wattmeters; AC and DC", "True power"], ["Induction", "Energy meters (AC)", "kWh"]] },
        { id: "ext", type: "formula", label: "Range extension (meter R_m, multiplying factor m)", expression: "shunt R_sh = R_m/(m − 1);  series multiplier R_s = V/I_fs − R_m" },
        { id: "em", type: "text", heading: "Energy meters", body: "The meter constant (revolutions per kWh) links disc revolutions to energy: revolutions = constant × kWh." },
      ],
      mcqs: [
        ["EASY", "A PMMC instrument is used for", ["DC only", "AC only", "both AC and DC rms", "power"], "A", "Torque reverses with AC.", "PMMC"],
        ["EASY", "A moving-iron instrument reads", ["rms values", "average values", "peak values", "only DC"], "A", "Torque ∝ i².", "Moving iron"],
        ["MEDIUM", "A 1 mA, 100 Ω meter is extended to 1 A. The shunt is about", ["0.1 Ω", "1 Ω", "0.01 Ω", "10 Ω"], "A", "100/999.", "Shunts"],
        ["MEDIUM", "The same meter made into a 10 V voltmeter needs a series resistance of", ["9900 Ω", "10 000 Ω", "9000 Ω", "99 900 Ω"], "A", "10/10⁻³ − 100.", "Multipliers"],
        ["HARD", "A meter of 600 rev/kWh on a 2 kW load turns how many times in 6 minutes?", ["120", "1200", "60", "200"], "A", "0.2 kWh × 600.", "Energy meter"],
        ["HARD", "A PMMC voltmeter across a half-wave rectified sine of 10 V peak reads about", ["3.18 V", "5 V", "7.07 V", "6.37 V"], "A", "Average = V_m/π.", "PMMC"],
      ],
    },
    "Instrument transformers": {
      lesson: [
        { id: "ct", type: "text", heading: "CTs and PTs", body: "A CT works into a near short circuit; its secondary must never be opened under load (dangerous voltage and core saturation). A PT works into a high impedance, like a lightly loaded transformer." },
        { id: "err", type: "formula", label: "Ratio error", expression: "(K_n − R)/R × 100%,  K_n = nominal ratio, R = actual ratio" },
        { id: "use", type: "formula", label: "Readings", expression: "actual = reading × CT ratio × PT ratio;  burden Z = VA / I²" },
      ],
      mcqs: [
        ["EASY", "A CT secondary must never be", ["open-circuited under load", "short-circuited", "earthed", "connected to an ammeter"], "A", "No opposing MMF: high voltage.", "CT"],
        ["EASY", "A PT operates with its secondary", ["nearly open-circuited", "short-circuited", "carrying full load current", "unearthed always"], "A", "High-impedance burden.", "PT"],
        ["MEDIUM", "A 500/5 CT gives 4.9 A for 500 A. Its ratio error is about", ["−2%", "2%", "−1%", "0.98%"], "A", "Actual ratio 102.04.", "Ratio error"],
        ["MEDIUM", "A 15 VA CT burden at 5 A corresponds to an impedance of", ["0.6 Ω", "3 Ω", "75 Ω", "0.2 Ω"], "A", "15/25.", "Burden"],
        ["HARD", "An 11 000/110 V PT gives 109 V for 11 000 V. Its ratio error is about", ["−0.91%", "0.91%", "−1%", "1.1%"], "A", "Actual ratio 100.92.", "Ratio error"],
        ["HARD", "A wattmeter with a 100/5 CT and a 6600/110 V PT reads 400 W. The actual power is", ["480 kW", "24 kW", "48 kW", "8 kW"], "A", "400 × 20 × 60.", "Readings"],
      ],
    },
    "Digital voltmeters and multimeters": {
      lesson: [
        { id: "types", type: "table", caption: "DVM types", headers: ["Type", "Feature"], rows: [["Ramp", "Simple; poor noise immunity"], ["Dual-slope integrating", "Accurate; rejects mains noise; slow"], ["Successive approximation", "Fast; needs sample-and-hold"]] },
        { id: "dual", type: "formula", label: "Dual-slope", expression: "V_in = V_ref × T₂/T₁", note: "Choosing T₁ as a multiple of 20 ms rejects 50 Hz pickup." },
        { id: "digits", type: "text", heading: "Digits", body: "A 3½-digit meter counts to 1999; resolution of an n-digit display is 1/10ⁿ of full scale (e.g. 1 mV on the 2 V range for 3½ digits)." },
      ],
      mcqs: [
        ["EASY", "A dual-slope DVM is noted for", ["rejecting power-line noise", "very high speed", "low cost only", "measuring frequency"], "A", "Integration averages the noise.", "Dual-slope"],
        ["EASY", "A 3½-digit display can show up to", ["1999", "999", "9999", "19 999"], "A", "Half digit is 0 or 1.", "Digits"],
        ["MEDIUM", "A 3½-digit meter on its 2 V range resolves", ["1 mV", "10 mV", "0.1 mV", "2 mV"], "A", "1.999 V full count.", "Resolution"],
        ["MEDIUM", "A 4-digit display has a resolution of", ["0.0001 of full scale", "0.001", "0.01", "0.00001"], "A", "1/10⁴.", "Resolution"],
        ["HARD", "A dual-slope DVM integrates for 100 ms; discharge with a 1 V reference takes 50 ms. V_in is", ["0.5 V", "2 V", "1 V", "0.05 V"], "A", "1 × 50/100.", "Dual-slope"],
        ["HARD", "An integration time that is a multiple of 20 ms rejects", ["50 Hz interference", "DC offsets", "thermal noise", "1 kHz signals"], "A", "Whole cycles average to zero.", "Dual-slope"],
      ],
    },
    "Phase, time and frequency measurement": {
      lesson: [
        { id: "counter", type: "text", heading: "Counters", body: "Frequency mode counts input cycles during a gate time; period mode counts a reference clock during one input period, which is more accurate at low frequencies. Both have a ±1 count error." },
        { id: "liss", type: "formula", label: "Lissajous figures", expression: "f_y / f_x = (tangencies with a horizontal line) / (tangencies with a vertical line);  phase: sin φ = y₀ / y_max" },
        { id: "time", type: "formula", label: "Phase from time delay", expression: "φ = 360° × Δt / T" },
      ],
      mcqs: [
        ["EASY", "Low frequencies are measured more accurately in", ["period mode", "frequency mode", "totalise mode", "ratio mode only"], "A", "±1 count matters less.", "Counters"],
        ["EASY", "A counter with a 1 s gate counts 1000. The frequency is", ["1 kHz", "1 Hz", "1 MHz", "100 Hz"], "A", "Counts per second.", "Counters"],
        ["MEDIUM", "Measuring 50 Hz with a 1 s gate, the ±1 count error is", ["2%", "0.2%", "1%", "5%"], "A", "1/50.", "Counters"],
        ["MEDIUM", "The horizontal input is 1 kHz; the Lissajous figure touches a horizontal line 3 times and a vertical line 2 times. The vertical input is", ["1.5 kHz", "667 Hz", "3 kHz", "2 kHz"], "A", "f_y/f_x = 3/2.", "Lissajous"],
        ["HARD", "An ellipse has y-intercept 3 cm and maximum height 6 cm. The phase difference is", ["30°", "60°", "45°", "90°"], "A", "sin⁻¹(0.5).", "Lissajous"],
        ["HARD", "Two 50 Hz waves are 2 ms apart. Their phase difference is", ["36°", "72°", "18°", "100°"], "A", "360 × 2/20.", "Phase"],
      ],
    },
    Oscilloscopes: {
      lesson: [
        { id: "parts", type: "text", heading: "Basics", body: "A sawtooth time base sweeps the beam horizontally; triggering starts each sweep at the same point of the signal. A 10:1 probe divides the signal by 10 and raises the input impedance; it must be compensated." },
        { id: "bw", type: "formula", label: "Bandwidth and rise time", expression: "t_r ≈ 0.35 / BW;  displayed t_r = √(t_signal² + t_scope²)" },
        { id: "read", type: "example", title: "Reading the screen", question: "A sine spans 4 divisions peak to peak at 2 V/div.", steps: ["V_pp = 8 V, V_m = 4 V.", "V_rms = 4/√2."], answer: "≈ 2.83 V" },
      ],
      mcqs: [
        ["EASY", "The time base of an oscilloscope produces a", ["sawtooth", "square wave", "sine wave", "triangle with equal slopes"], "A", "Linear sweep and fast flyback.", "Time base"],
        ["EASY", "A 10:1 probe", ["attenuates by 10 and raises input impedance", "amplifies by 10", "removes DC", "changes the time base"], "A", "Less loading.", "Probes"],
        ["MEDIUM", "A 100 MHz oscilloscope has a rise time of about", ["3.5 ns", "35 ns", "0.35 ns", "10 ns"], "A", "0.35/10⁸.", "Bandwidth"],
        ["MEDIUM", "A 4 ns edge viewed on a scope with a 3 ns rise time appears as about", ["5 ns", "7 ns", "4 ns", "1 ns"], "A", "√(16 + 9).", "Rise time"],
        ["HARD", "A sine spans 4 divisions peak to peak at 2 V/div. Its rms value is about", ["2.83 V", "5.66 V", "4 V", "8 V"], "A", "8/(2√2).", "Measurement"],
        ["HARD", "One cycle spans 5 divisions at 0.2 ms/div. The frequency is", ["1 kHz", "5 kHz", "200 Hz", "2 kHz"], "A", "T = 1 ms.", "Measurement"],
      ],
    },
    "Error analysis": {
      lesson: [
        { id: "terms", type: "table", caption: "Terms", headers: ["Term", "Meaning"], rows: [["Accuracy", "Closeness to the true value"], ["Precision", "Repeatability of readings"], ["Systematic error", "Consistent bias (instrument, environment)"], ["Random error", "Scatter; reduced by averaging"]] },
        { id: "lim", type: "formula", label: "Limiting error", expression: "error at reading = (full scale / reading) × % of full scale" },
        { id: "comb", type: "formula", label: "Combining errors (worst case)", expression: "x = a^m b^n → δx/x = |m| δa/a + |n| δb/b;  sums add absolute errors;  probable error = 0.6745σ" },
      ],
      mcqs: [
        ["EASY", "Random errors are reduced by", ["averaging many readings", "calibration only", "a larger scale", "changing the instrument type"], "A", "They scatter both ways.", "Random errors"],
        ["EASY", "Precision refers to", ["repeatability", "closeness to the true value", "resolution only", "range"], "A", "Not the same as accuracy.", "Terms"],
        ["MEDIUM", "A 0–150 V meter has ±1% of full-scale accuracy. At 75 V the possible error is", ["±2%", "±1%", "±0.5%", "±1.5%"], "A", "1.5 V of 75 V.", "Limiting error"],
        ["MEDIUM", "P = VI with V within ±1% and I within ±2%. P is within", ["±3%", "±2%", "±1%", "±2.24%"], "A", "Add relative errors.", "Combining errors"],
        ["HARD", "P = I²R with I within ±1% and R within ±0.5%. P is within", ["±2.5%", "±1.5%", "±2%", "±1%"], "A", "2 × 1 + 0.5.", "Combining errors"],
        ["HARD", "Readings have a standard deviation of 0.3. The probable error of one reading is about", ["0.20", "0.30", "0.45", "0.10"], "A", "0.6745 × 0.3.", "Statistics"],
      ],
    },
  },
};
