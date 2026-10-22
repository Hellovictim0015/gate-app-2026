// IN · topics not shared with ME, EE, EC or CS in Engineering Mathematics, Electricity and Magnetism, Circuits and
// Machines, Signals, Control, Analog and Digital Electronics: lessons and practice MCQs (original content).
// Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const IN_CORE: Record<string, Record<string, TopicContent>> = {
  "Numerical Methods": {
    "Backpropagation for neural networks": {
      lesson: [
        { id: "neuron", type: "formula", label: "A neuron", expression: "z = w·x + b;  y = σ(z);  sigmoid σ(z) = 1/(1 + e^(−z)), σ′ = σ(1 − σ)" },
        { id: "bp", type: "text", heading: "Backpropagation", body: "The loss is propagated backwards with the chain rule to get ∂L/∂w for every weight; gradient descent then updates w ← w − η ∂L/∂w. For one sigmoid neuron with L = ½(y − t)², ∂L/∂w = (y − t) σ′(z) x." },
        { id: "ex", type: "example", title: "Worked example", question: "x = 1, w = 0.5, b = 0, target 1, η = 0.5.", steps: ["z = 0.5, y = 0.6225.", "∂L/∂w = (0.6225 − 1)(0.6225)(0.3775)(1) ≈ −0.0887.", "w ← 0.5 + 0.5 × 0.0887."], answer: "w ≈ 0.544" },
      ],
      mcqs: [
        ["EASY", "Backpropagation computes gradients using", ["the chain rule", "matrix inversion", "Fourier transforms", "random search"], "A", "Layer by layer.", "Principle"],
        ["EASY", "Gradient descent updates a weight as", ["w ← w − η ∂L/∂w", "w ← w + η ∂L/∂w", "w ← η w", "w ← ∂L/∂w"], "A", "Downhill step.", "Gradient descent"],
        ["MEDIUM", "The sigmoid's derivative when its output is 0.5 is", ["0.25", "0.5", "1", "0"], "A", "σ(1 − σ).", "Activation"],
        ["MEDIUM", "The ReLU derivative for z > 0 is", ["1", "0", "z", "0.5"], "A", "max(0, z).", "Activation"],
        ["HARD", "A sigmoid neuron with x = 1, w = 0.5, b = 0 and target 1 (L = ½(y − t)²) has ∂L/∂w of about", ["−0.089", "−0.378", "0.235", "−0.5"], "A", "(0.6225 − 1) × 0.2350.", "Gradient"],
        ["HARD", "With η = 0.5, that weight updates to about", ["0.544", "0.456", "0.689", "0.5"], "A", "0.5 + 0.0443.", "Update"],
      ],
    },
  },

  "Electromagnetic Fields": {
    "Electric and magnetic dipoles": {
      lesson: [
        { id: "e", type: "formula", label: "Electric dipole (p = qd)", expression: "far field: V = p cos θ/(4πε₀r²);  E ∝ 1/r³;  torque τ = p × E;  energy U = −p·E" },
        { id: "m", type: "formula", label: "Magnetic dipole (m = NIA)", expression: "torque τ = m × B;  energy U = −m·B;  field ∝ 1/r³" },
      ],
      mcqs: [
        ["EASY", "Far from a dipole, its field falls as", ["1/r³", "1/r²", "1/r", "1/r⁴"], "A", "Charges nearly cancel.", "Dipoles"],
        ["EASY", "A current loop's magnetic moment is", ["I × area", "I/area", "B × area", "I × length"], "A", "m = IA.", "Magnetic dipole"],
        ["MEDIUM", "±1 nC charges 1 mm apart form a dipole moment of", ["10⁻¹² C·m", "10⁻⁹ C·m", "10⁻⁶ C·m", "10⁻¹⁵ C·m"], "A", "qd.", "Electric dipole"],
        ["MEDIUM", "A 100-turn coil of 0.01 m² carrying 2 A has a magnetic moment of", ["2 A·m²", "0.02 A·m²", "200 A·m²", "20 A·m²"], "A", "NIA.", "Magnetic dipole"],
        ["HARD", "That coil in 0.5 T with its moment perpendicular to B feels a torque of", ["1 N·m", "0.5 N·m", "2 N·m", "0"], "A", "mB sin 90°.", "Torque"],
        ["HARD", "A dipole of 10⁻¹² C·m gives an on-axis potential at 0.1 m of about", ["0.9 V", "9 V", "0.09 V", "90 V"], "A", "9 × 10⁹ × 10⁻¹²/0.01.", "Potential"],
      ],
    },
    "B–H curve and magnetic materials": {
      lesson: [
        { id: "loop", type: "text", heading: "Hysteresis loop", body: "Ferromagnetic B–H curves saturate and show hysteresis: retentivity (B left at H = 0) and coercivity (H needed to cancel B). Soft materials (narrow loop) suit transformer cores; hard materials (wide loop) make permanent magnets." },
        { id: "f", type: "formula", label: "Relations", expression: "µ_r = B/(µ₀H);  hysteresis loss = loop area × f × volume ∝ B_max^1.6 (Steinmetz)" },
        { id: "types", type: "table", caption: "Material types", headers: ["Type", "µ_r"], rows: [["Diamagnetic", "Slightly below 1"], ["Paramagnetic", "Slightly above 1"], ["Ferromagnetic", "≫ 1; paramagnetic above the Curie temperature"]] },
      ],
      mcqs: [
        ["EASY", "Permanent magnets need materials with", ["high coercivity and retentivity", "low coercivity", "µ_r < 1", "no hysteresis"], "A", "Hard magnetic materials.", "Materials"],
        ["EASY", "Above its Curie temperature, a ferromagnet becomes", ["paramagnetic", "diamagnetic", "superconducting", "harder"], "A", "Domains vanish.", "Curie temperature"],
        ["MEDIUM", "B = 1 T at H = 800 A/m means µ_r of about", ["995", "1250", "800", "100"], "A", "1/(4π × 10⁻⁷ × 800).", "Permeability"],
        ["MEDIUM", "A loop enclosing 200 J/m³ per cycle at 50 Hz in 0.01 m³ of core loses", ["100 W", "10 W", "1000 W", "2 W"], "A", "200 × 50 × 0.01.", "Hysteresis loss"],
        ["HARD", "Raising B_max from 1.0 to 1.2 T multiplies Steinmetz hysteresis loss by about", ["1.34", "1.2", "1.44", "1.73"], "A", "1.2^1.6.", "Steinmetz"],
        ["HARD", "Diamagnetic materials have relative permeability", ["slightly less than 1", "slightly more than 1", "much greater than 1", "zero"], "A", "Weakly repelled.", "Materials"],
      ],
    },
  },

  "Electric Circuits": {
    "Miller's theorem": {
      lesson: [
        { id: "thm", type: "formula", label: "Miller's theorem (gain K = V₂/V₁)", expression: "Z₁ = Z/(1 − K);  Z₂ = Z K/(K − 1)" },
        { id: "cap", type: "formula", label: "For a feedback capacitor", expression: "C_in = C(1 − K);  C_out = C(1 − 1/K)", note: "An inverting amplifier (K negative) multiplies input capacitance; a follower (K ≈ 1) almost removes it (bootstrapping)." },
      ],
      mcqs: [
        ["EASY", "In an inverting amplifier, the Miller effect", ["increases the input capacitance", "removes all capacitance", "reduces the gain only", "increases output resistance"], "A", "C(1 + |K|).", "Miller effect"],
        ["EASY", "By Miller's theorem, the input-side impedance is", ["Z/(1 − K)", "Z(1 − K)", "ZK", "Z/K"], "A", "Current through Z.", "Theorem"],
        ["MEDIUM", "A 5 pF feedback capacitor across a stage with K = −49 gives an input capacitance of", ["250 pF", "245 pF", "5 pF", "0.1 pF"], "A", "5 × 50.", "Miller effect"],
        ["MEDIUM", "A 100 kΩ feedback resistor across a stage with K = −99 appears at the input as", ["1 kΩ", "100 kΩ", "10 MΩ", "99 kΩ"], "A", "100k/100.", "Theorem"],
        ["HARD", "The same 5 pF capacitor (K = −49) appears at the output as about", ["5.1 pF", "250 pF", "4.9 pF", "0.1 pF"], "A", "5(1 + 1/49).", "Output side"],
        ["HARD", "A 10 pF capacitor around a follower with K = 0.9 gives an input capacitance of", ["1 pF", "10 pF", "19 pF", "0.9 pF"], "A", "10(1 − 0.9).", "Bootstrapping"],
      ],
    },
    "Passive filters and locus diagrams": {
      lesson: [
        { id: "rc", type: "formula", label: "First-order RC filters", expression: "f_c = 1/(2πRC);  low-pass |H| = 1/√(1 + (f/f_c)²);  high-pass |H| = (f/f_c)/√(1 + (f/f_c)²)" },
        { id: "rlc", type: "text", heading: "RLC filters", body: "Series RLC gives band-pass (across R) or band-stop responses centred on 1/(2π√LC). First-order filters roll off at 20 dB/decade." },
        { id: "locus", type: "text", heading: "Locus diagrams", body: "With fixed V and X in a series RL circuit, varying R moves the current phasor tip on a semicircle of diameter V/X." },
      ],
      mcqs: [
        ["EASY", "An RC low-pass filter's cut-off is", ["1/(2πRC)", "2πRC", "1/(RC)", "RC/2π"], "A", "−3 dB point.", "RC filter"],
        ["EASY", "At the cut-off frequency, a first-order filter's gain is", ["0.707", "0.5", "1", "0.1"], "A", "−3 dB.", "RC filter"],
        ["MEDIUM", "R = 1 kΩ and C = 0.1 µF give a cut-off of about", ["1592 Hz", "159 Hz", "10 kHz", "15.9 kHz"], "A", "1/(2π × 10⁻⁴).", "RC filter"],
        ["MEDIUM", "At ten times its cut-off, a first-order low-pass has a gain of about", ["0.0995", "0.707", "0.5", "0.01"], "A", "1/√101.", "Roll-off"],
        ["HARD", "In series RL with fixed V and X, varying R moves the current along a", ["semicircle of diameter V/X", "straight line", "full circle of radius V/R", "parabola"], "A", "Locus diagram.", "Locus"],
        ["HARD", "An RC high-pass at half its cut-off frequency has a gain of about", ["0.447", "0.5", "0.707", "0.894"], "A", "0.5/√1.25.", "High-pass"],
      ],
    },
  },

  "Machine Drives and Sensing": {
    "Permanent magnet synchronous machines": {
      lesson: [
        { id: "what", type: "text", heading: "PMSM", body: "Magnets on the rotor replace the field winding; the machine runs at synchronous speed N_s = 120f/P. Surface-mounted magnets give non-salient behaviour; interior magnets add reluctance torque. BLDC motors are PM machines with trapezoidal back EMF." },
        { id: "torque", type: "formula", label: "Torque (non-salient, dq frame)", expression: "T = (3/2)(P/2) λ_m i_q;  back EMF ∝ speed", note: "Maximum torque per ampere in a surface PMSM uses i_d = 0 (field-oriented control)." },
      ],
      mcqs: [
        ["EASY", "A PMSM runs at", ["synchronous speed", "a slip below synchronous", "any speed independent of frequency", "twice synchronous speed"], "A", "Rotor locks to the field.", "PMSM"],
        ["EASY", "The rotor field of a PMSM comes from", ["permanent magnets", "a DC field winding", "induced rotor currents", "a commutator"], "A", "No field losses.", "PMSM"],
        ["MEDIUM", "An 8-pole PMSM fed at 100 Hz runs at", ["1500 rpm", "3000 rpm", "750 rpm", "1200 rpm"], "A", "120 × 100/8.", "Speed"],
        ["MEDIUM", "A back-EMF constant of 0.1 V/(rad/s) at 1000 rad/s gives", ["100 V", "10 V", "1000 V", "0.1 V"], "A", "k_e ω.", "Back EMF"],
        ["HARD", "P = 8, λ_m = 0.1 Wb and i_q = 10 A give a torque of", ["6 N·m", "3 N·m", "12 N·m", "1.5 N·m"], "A", "1.5 × 4 × 0.1 × 10.", "Torque"],
        ["HARD", "For maximum torque per ampere in a surface PMSM, the d-axis current is set to", ["zero", "equal to i_q", "negative maximum", "rated current"], "A", "No reluctance torque to use.", "Control"],
      ],
    },
    "Rotor position, speed and current sensing": {
      lesson: [
        { id: "pos", type: "table", caption: "Position and speed sensors", headers: ["Sensor", "Note"], rows: [["Hall sensors", "Coarse (60° electrical) commutation for BLDC"], ["Incremental encoder", "PPR pulses; quadrature decoding gives 4× resolution"], ["Absolute encoder", "n bits: 360°/2ⁿ"], ["Resolver", "Rugged analog sin/cos output"]] },
        { id: "speed", type: "formula", label: "Speed from pulses", expression: "N (rpm) = 60 f_pulses / PPR" },
        { id: "cur", type: "text", heading: "Current sensing", body: "Shunt resistors (cheap, lossy, not isolated), Hall-effect sensors (isolated, AC and DC) and current transformers (AC only)." },
      ],
      mcqs: [
        ["EASY", "Quadrature decoding of an incremental encoder multiplies resolution by", ["4", "2", "8", "1"], "A", "Both edges of both channels.", "Encoders"],
        ["EASY", "A current transformer measures", ["AC only", "DC only", "both AC and DC", "voltage only"], "A", "Needs changing flux.", "Current sensing"],
        ["MEDIUM", "A 1000 PPR encoder giving 5000 pulses/s means a speed of", ["300 rpm", "5 rpm", "3000 rpm", "50 rpm"], "A", "60 × 5000/1000.", "Speed"],
        ["MEDIUM", "A 12-bit absolute encoder resolves about", ["0.088°", "0.35°", "1.4°", "0.022°"], "A", "360/4096.", "Encoders"],
        ["HARD", "A 1 mΩ shunt carrying 50 A drops and dissipates", ["50 mV and 2.5 W", "50 mV and 50 W", "0.5 V and 2.5 W", "5 mV and 0.25 W"], "A", "IR and I²R.", "Shunts"],
        ["HARD", "A 1024 PPR encoder with quadrature decoding resolves about", ["0.088°", "0.35°", "0.176°", "0.044°"], "A", "360/4096.", "Encoders"],
      ],
    },
    "PWM control of drives": {
      lesson: [
        { id: "pwm", type: "formula", label: "PWM basics", expression: "D = t_on/T;  unipolar average = D V_dc;  bipolar H-bridge average = (2D − 1) V_dc" },
        { id: "ripple", type: "formula", label: "Current ripple (chopper into inductive load)", expression: "ΔI = V_dc D(1 − D)/(L f_s)" },
        { id: "vf", type: "text", heading: "Trade-offs and V/f", body: "Higher switching frequency cuts current ripple but raises switching loss. Induction and PM drives keep V/f constant below base speed to hold flux constant." },
      ],
      mcqs: [
        ["EASY", "A chopper with duty ratio D on V_dc gives an average output of", ["D V_dc", "V_dc/D", "(1 − D) V_dc", "V_dc/(1 − D)"], "A", "Averaging.", "PWM"],
        ["EASY", "Raising the PWM switching frequency", ["reduces ripple but raises switching losses", "raises ripple", "removes all losses", "changes the average voltage"], "A", "Trade-off.", "PWM"],
        ["MEDIUM", "48 V at 25% duty gives an average of", ["12 V", "36 V", "24 V", "6 V"], "A", "0.25 × 48.", "PWM"],
        ["MEDIUM", "A 24 V H-bridge with bipolar PWM at D = 0.75 applies an average of", ["12 V", "18 V", "6 V", "24 V"], "A", "(2 × 0.75 − 1) × 24.", "H-bridge"],
        ["HARD", "48 V, D = 0.25, L = 1 mH and f_s = 20 kHz give a current ripple of", ["0.45 A", "0.6 A", "0.9 A", "0.15 A"], "A", "48 × 0.1875/20.", "Ripple"],
        ["HARD", "A V/f drive rated 400 V at 50 Hz applies at 30 Hz about", ["240 V", "400 V", "300 V", "133 V"], "A", "400 × 30/50.", "V/f control"],
      ],
    },
  },

  "Signals and Systems": {
    "Correlation of signals": {
      lesson: [
        { id: "def", type: "formula", label: "Correlation", expression: "R_xy(τ) = ∫ x(t) y(t + τ) dt;  discrete R_xx[k] = Σ x[n] x[n + k]" },
        { id: "props", type: "text", heading: "Properties", body: "R_xx(0) is the energy of an energy signal and the largest value. Correlation equals convolution with a time-reversed signal. The Fourier transform of the autocorrelation is the energy spectral density |X(f)|². A cross-correlation peak locates a time delay." },
        { id: "rect", type: "example", title: "Rectangular pulse", question: "Autocorrelation of a pulse of amplitude A and width T.", steps: ["Overlap grows then shrinks linearly."], answer: "Triangle of width 2T, peak A²T" },
      ],
      mcqs: [
        ["EASY", "For an energy signal, R_xx(0) equals", ["its energy", "zero", "its mean", "its peak value"], "A", "∫ x² dt.", "Properties"],
        ["EASY", "The Fourier transform of an energy signal's autocorrelation is its", ["energy spectral density", "phase spectrum", "impulse response", "group delay"], "A", "|X(f)|².", "Properties"],
        ["MEDIUM", "x[n] = {1, 2, 3} has R_xx[0] =", ["14", "6", "9", "12"], "A", "1 + 4 + 9.", "Discrete"],
        ["MEDIUM", "The same sequence has R_xx[1] =", ["8", "14", "3", "11"], "A", "1·2 + 2·3.", "Discrete"],
        ["HARD", "y(t) = x(t − 5). The cross-correlation R_xy(τ) peaks at", ["τ = 5", "τ = −5", "τ = 0", "τ = 10"], "A", "Delay estimation.", "Time delay"],
        ["HARD", "The autocorrelation of a pulse of amplitude A and width T is a triangle with peak", ["A²T over width 2T", "AT over width T", "A² over width T", "A²T over width T"], "A", "Full overlap at τ = 0.", "Rectangular pulse"],
      ],
    },
  },

  "Control Systems": {
    "Time-delay systems and the role of sensing": {
      lesson: [
        { id: "delay", type: "formula", label: "Dead time", expression: "e^(−sτ): |·| = 1, phase = −ωτ;  Padé (1st order) ≈ (1 − sτ/2)/(1 + sτ/2)", note: "Delay erodes phase margin: the loop goes unstable when ωτ reaches the phase margin (in radians)." },
        { id: "fopdt", type: "text", heading: "Process models", body: "Many processes are modelled as first order plus dead time, K e^(−θs)/(τs + 1)." },
        { id: "sense", type: "text", heading: "Role of sensing", body: "With high loop gain, the closed loop follows 1/H: the output can only be as accurate as the sensor in the feedback path. Sensor lag adds to loop phase lag." },
      ],
      mcqs: [
        ["EASY", "A pure time delay τ adds a phase of", ["−ωτ", "+ωτ", "−90°", "0"], "A", "Linear in frequency.", "Dead time"],
        ["EASY", "The magnitude of e^(−jωτ) is", ["1", "τ", "ωτ", "0"], "A", "Pure delay.", "Dead time"],
        ["MEDIUM", "A 0.1 s delay at 5 rad/s adds a phase lag of about", ["28.6°", "0.5°", "57.3°", "5°"], "A", "0.5 rad.", "Dead time"],
        ["MEDIUM", "The first-order Padé approximation of e^(−sτ) is", ["(1 − sτ/2)/(1 + sτ/2)", "1/(1 + sτ)", "1 − sτ", "(1 + sτ)/(1 − sτ)"], "A", "All-pass.", "Padé"],
        ["HARD", "A loop with 45° phase margin at ω_gc = 2 rad/s tolerates added dead time of up to about", ["0.39 s", "0.79 s", "22.5 s", "0.2 s"], "A", "(π/4)/2.", "Delay margin"],
        ["HARD", "In a high-gain loop, a sensor reading 2% high (H = 1.02) makes the output", ["about 2% low", "about 2% high", "exact", "unstable"], "A", "Output ≈ r/H.", "Sensing"],
      ],
    },
  },

  "Process Control and Actuators": {
    "Control valves": {
      lesson: [
        { id: "kv", type: "formula", label: "Valve sizing", expression: "Q (m³/h) = K_v √(ΔP (bar)/SG);  US: Q (gpm) = C_v √(ΔP (psi)/SG)" },
        { id: "char", type: "table", caption: "Inherent characteristics (lift x from 0 to 1)", headers: ["Type", "Relative flow f"], rows: [["Linear", "f = x"], ["Equal percentage", "f = R^(x − 1), R = rangeability"], ["Quick opening", "Most flow at small lift"]] },
        { id: "fail", type: "text", heading: "Fail-safe action", body: "Air-to-open valves close on air failure (fail-closed), used for fuel lines; air-to-close valves open on failure, used for cooling water." },
      ],
      mcqs: [
        ["EASY", "A fuel supply valve is usually", ["air-to-open (fail closed)", "air-to-close (fail open)", "manual only", "always open"], "A", "Safe on air failure.", "Fail-safe"],
        ["EASY", "In an equal-percentage valve, equal lift increments give", ["equal percentage changes in flow", "equal flow changes", "no change", "full flow at small lift"], "A", "Exponential characteristic.", "Characteristics"],
        ["MEDIUM", "K_v = 10 with a 4 bar drop on water passes", ["20 m³/h", "40 m³/h", "10 m³/h", "2.5 m³/h"], "A", "10 × 2.", "Sizing"],
        ["MEDIUM", "An equal-percentage valve with rangeability 50 at half lift passes about", ["14% of maximum flow", "50%", "2%", "71%"], "A", "50^(−0.5).", "Characteristics"],
        ["HARD", "A linear valve at half lift passes", ["50% of maximum flow", "14%", "71%", "25%"], "A", "f = x.", "Characteristics"],
        ["HARD", "To pass 30 m³/h of water at 2.25 bar, the valve needs K_v of", ["20", "13.3", "45", "30"], "A", "30/1.5.", "Sizing"],
      ],
    },
    "Servo motors and stepper motors": {
      lesson: [
        { id: "step", type: "formula", label: "Stepper motors", expression: "step angle = 360°/steps per rev;  variable reluctance: (N_s − N_r) 360°/(N_s N_r);  rpm = step rate × step angle/6" },
        { id: "use", type: "text", heading: "Use", body: "Steppers give open-loop position control; half-stepping halves the step angle. Servo motors (DC or AC) have low inertia and run in closed loop, often modelled as K/(s(τs + 1))." },
      ],
      mcqs: [
        ["EASY", "A stepper motor is commonly used for", ["open-loop position control", "constant-speed pumps", "power generation", "rectification"], "A", "Counts steps.", "Steppers"],
        ["EASY", "Half-stepping makes the step angle", ["half", "double", "unchanged", "a quarter"], "A", "Alternate one and two phases.", "Steppers"],
        ["MEDIUM", "A 200 step/rev motor has a step angle of", ["1.8°", "0.9°", "3.6°", "7.5°"], "A", "360/200.", "Step angle"],
        ["MEDIUM", "A variable-reluctance stepper with 12 stator and 8 rotor teeth steps by", ["15°", "30°", "7.5°", "45°"], "A", "4 × 360/96.", "Step angle"],
        ["HARD", "A 1.8° stepper driven at 1000 steps/s turns at", ["300 rpm", "1800 rpm", "30 rpm", "600 rpm"], "A", "1000 × 1.8/6.", "Speed"],
        ["HARD", "A servo with G = 10/(s(0.1s + 1)) in unity feedback has ζ of", ["0.5", "0.707", "1", "0.25"], "A", "s² + 10s + 100: ωₙ = 10.", "Servo"],
      ],
    },
    "On-off control and PID tuning": {
      lesson: [
        { id: "onoff", type: "text", heading: "On-off control", body: "The output switches fully on or off around the set point with a differential gap, so the variable cycles within the gap. Integral windup happens when an actuator saturates while the integral keeps growing." },
        { id: "zn", type: "table", caption: "Ziegler–Nichols (ultimate gain K_u, period P_u)", headers: ["Controller", "K_p", "T_i", "T_d"], rows: [["P", "0.5K_u", "—", "—"], ["PI", "0.45K_u", "P_u/1.2", "—"], ["PID", "0.6K_u", "P_u/2", "P_u/8"]] },
      ],
      mcqs: [
        ["EASY", "On-off control makes the controlled variable", ["cycle within a dead band", "settle exactly", "drift without bound", "never change"], "A", "Two-position action.", "On-off"],
        ["EASY", "Integral windup occurs when", ["the actuator saturates", "the gain is low", "derivative is used", "there is no error"], "A", "Integral keeps accumulating.", "Windup"],
        ["MEDIUM", "K_u = 10 and P_u = 4 s give a Ziegler–Nichols PID gain of", ["6", "5", "4.5", "10"], "A", "0.6K_u.", "Ziegler–Nichols"],
        ["MEDIUM", "The same test gives PID T_i and T_d of", ["2 s and 0.5 s", "4 s and 1 s", "3.3 s and 0", "1 s and 0.25 s"], "A", "P_u/2 and P_u/8.", "Ziegler–Nichols"],
        ["HARD", "The same test gives PI settings of", ["K_p = 4.5, T_i = 3.33 s", "K_p = 6, T_i = 2 s", "K_p = 5, T_i = 4 s", "K_p = 4.5, T_i = 2 s"], "A", "0.45K_u, P_u/1.2.", "Ziegler–Nichols"],
        ["HARD", "G = K/(s + 1)³ reaches sustained oscillation at K_u =", ["8", "4", "3", "27"], "A", "Routh on s³ + 3s² + 3s + 1 + K.", "Ultimate gain"],
      ],
    },
    "Cascade, feedforward and ratio control": {
      lesson: [
        { id: "cas", type: "text", heading: "Cascade control", body: "An inner (secondary) loop, which must be faster, rejects disturbances entering it before they reach the outer (primary) variable." },
        { id: "ff", type: "formula", label: "Feedforward", expression: "G_ff = −G_d/G_p", note: "Needs a measured disturbance and a good model; combined with feedback for unmeasured disturbances." },
        { id: "ratio", type: "text", heading: "Ratio control", body: "Keeps a controlled flow in fixed proportion to a measured 'wild' flow, e.g. fuel-to-air." },
      ],
      mcqs: [
        ["EASY", "In cascade control, the inner loop should be", ["faster than the outer loop", "slower than the outer loop", "open loop", "identical to the outer loop"], "A", "Disturbance rejection.", "Cascade"],
        ["EASY", "Feedforward control requires", ["measurement of the disturbance", "integral action", "an on-off valve", "no model"], "A", "Acts before the error appears.", "Feedforward"],
        ["MEDIUM", "G_d = 2/(5s + 1) and G_p = 4/(5s + 1) give a feedforward controller of", ["−0.5", "−2", "0.5", "−1"], "A", "−G_d/G_p.", "Feedforward"],
        ["MEDIUM", "A 1 : 3 ratio (controlled : wild) with a wild flow of 30 sets the controlled flow to", ["10", "90", "30", "3"], "A", "30/3.", "Ratio"],
        ["HARD", "G_d = 1/(2s + 1) and G_p = 2/(4s + 1) give a feedforward controller", ["−0.5(4s + 1)/(2s + 1)", "−2(2s + 1)/(4s + 1)", "−0.5", "−(4s + 1)"], "A", "Lead-lag.", "Feedforward"],
        ["HARD", "Feedforward alone cannot correct", ["unmeasured disturbances and model errors", "measured disturbances", "set-point changes in principle", "any disturbance"], "A", "No feedback.", "Feedforward"],
      ],
    },
    "Supervisory control, DCS and PLC": {
      lesson: [
        { id: "plc", type: "text", heading: "PLC", body: "A rugged controller for discrete and sequential logic. Each scan reads inputs, executes the program (often ladder logic: series contacts = AND, parallel = OR), then updates outputs; worst-case response is about two scans." },
        { id: "dcs", type: "text", heading: "DCS and SCADA", body: "A distributed control system spreads controllers across a continuous process plant with many loops and shared operator stations. SCADA supervises and collects data over wide areas (pipelines, grids)." },
      ],
      mcqs: [
        ["EASY", "The most common PLC language is", ["ladder logic", "assembly only", "SQL", "HTML"], "A", "Relay-style.", "PLC"],
        ["EASY", "SCADA is mainly used for", ["supervisory monitoring and control over wide areas", "single-loop PID only", "analog filtering", "power factor correction"], "A", "Pipelines, grids.", "SCADA"],
        ["MEDIUM", "A PLC scan cycle runs in the order", ["read inputs, execute program, update outputs", "update outputs, read inputs, execute", "execute, read inputs, update outputs", "random order"], "A", "Standard scan.", "PLC"],
        ["MEDIUM", "Two normally open contacts in series in ladder logic implement", ["AND", "OR", "NOT", "XOR"], "A", "Both must close.", "Ladder"],
        ["HARD", "With a 10 ms scan, the worst-case response to an input change is about", ["20 ms", "10 ms", "5 ms", "100 ms"], "A", "Missed just after input read.", "Scan time"],
        ["HARD", "A DCS is best suited to", ["continuous process plants with many control loops", "a single conveyor interlock", "household appliances", "manual valves"], "A", "Distributed loops.", "DCS"],
      ],
    },
  },

  "Analog Electronics": {
    "Instrumentation amplifier": {
      lesson: [
        { id: "three", type: "formula", label: "Three-op-amp in-amp", expression: "G = (1 + 2R/R_g)(R₃/R₂)", note: "Integrated parts use a single gain resistor, e.g. G = 1 + 49.4 kΩ/R_g." },
        { id: "why", type: "text", heading: "Why use one", body: "Very high input impedance and CMRR, with gain set by one resistor: ideal for bridge and sensor outputs riding on a common-mode voltage. Input-referred CM error = V_cm/CMRR." },
      ],
      mcqs: [
        ["EASY", "The main strengths of an instrumentation amplifier are", ["high CMRR and input impedance", "high output impedance", "low gain only", "power amplification"], "A", "Sensor interfacing.", "Purpose"],
        ["EASY", "Its gain is usually set by", ["a single resistor R_g", "a capacitor", "the supply voltage", "the load"], "A", "Matched internal resistors.", "Gain"],
        ["MEDIUM", "R = 10 kΩ, R_g = 1 kΩ and a unity-gain difference stage give", ["21", "11", "20", "10"], "A", "1 + 20.", "Gain"],
        ["MEDIUM", "With G = 1 + 49.4 kΩ/R_g, R_g = 494 Ω gives", ["101", "100", "50", "11"], "A", "1 + 100.", "Gain"],
        ["HARD", "For G = 100 with R = 10 kΩ and a unity difference stage, R_g must be about", ["202 Ω", "100 Ω", "404 Ω", "2 kΩ"], "A", "2R/(G − 1).", "Gain"],
        ["HARD", "A 2.5 V common-mode bridge signal with 100 dB CMRR gives an input-referred error of", ["25 µV", "2.5 mV", "250 µV", "2.5 µV"], "A", "2.5/10⁵.", "CMRR"],
      ],
    },
    "Precision rectifiers": {
      lesson: [
        { id: "idea", type: "text", heading: "Superdiode", body: "Putting the diode inside an op-amp's feedback loop divides its drop by the open-loop gain, so millivolt signals rectify accurately. Full-wave versions give an absolute-value circuit." },
        { id: "avg", type: "formula", label: "Average of a rectified sine (peak V_m)", expression: "half-wave V_m/π;  full-wave 2V_m/π" },
        { id: "lim", type: "text", heading: "Limitation", body: "At high frequency, slew rate and recovery from saturation limit accuracy." },
      ],
      mcqs: [
        ["EASY", "A precision rectifier can rectify signals smaller than", ["a diode drop", "1 V only", "the supply voltage only", "nothing"], "A", "Superdiode.", "Purpose"],
        ["EASY", "In a superdiode, the effective diode drop is", ["V_d divided by the open-loop gain", "V_d", "2V_d", "zero exactly"], "A", "Feedback.", "Principle"],
        ["MEDIUM", "A 0.7 V diode inside a loop with gain 10⁵ acts like a drop of", ["7 µV", "0.7 mV", "70 µV", "0.7 V"], "A", "0.7/10⁵.", "Principle"],
        ["MEDIUM", "A full-wave precision rectifier on a 100 mV-peak sine gives an average of about", ["63.7 mV", "31.8 mV", "70.7 mV", "100 mV"], "A", "2V_m/π.", "Average"],
        ["HARD", "A half-wave precision rectifier on the same sine gives about", ["31.8 mV", "63.7 mV", "50 mV", "15.9 mV"], "A", "V_m/π.", "Average"],
        ["HARD", "At high frequencies, precision rectifiers are limited mainly by", ["op-amp slew rate and saturation recovery", "diode reverse breakdown", "resistor tolerance", "thermal noise"], "A", "Output must jump past V_d.", "Limitation"],
      ],
    },
    "Comparators and multivibrators": {
      lesson: [
        { id: "comp", type: "text", heading: "Comparators", body: "An open-loop op-amp or dedicated comparator saturates to one rail or the other depending on which input is higher." },
        { id: "astable", type: "formula", label: "Op-amp astable (β = R₂/(R₁ + R₂))", expression: "T = 2RC ln((1 + β)/(1 − β));  β = 0.5 gives T ≈ 2.2RC" },
        { id: "types", type: "table", caption: "Multivibrators", headers: ["Type", "Stable states"], rows: [["Astable", "None (free-running)"], ["Monostable", "One (555: T = 1.1RC)"], ["Bistable", "Two (flip-flop)"]] },
      ],
      mcqs: [
        ["EASY", "A comparator usually runs the op-amp", ["open loop, so the output saturates", "with negative feedback", "as a follower", "as an integrator"], "A", "Decision device.", "Comparators"],
        ["EASY", "An astable multivibrator has", ["no stable state", "one stable state", "two stable states", "three stable states"], "A", "Free-running.", "Types"],
        ["MEDIUM", "An op-amp astable with β = 0.5, R = 10 kΩ and C = 0.1 µF runs at about", ["455 Hz", "1 kHz", "227 Hz", "910 Hz"], "A", "T = 2.197 ms.", "Astable"],
        ["MEDIUM", "A bistable multivibrator has", ["two stable states", "none", "one", "infinitely many"], "A", "Flip-flop.", "Types"],
        ["HARD", "For an op-amp astable period of exactly 2RC, β must be about", ["0.462", "0.5", "0.333", "0.632"], "A", "(e − 1)/(e + 1).", "Astable"],
        ["HARD", "A 555 monostable with R = 100 kΩ and C = 10 µF gives a pulse of", ["1.1 s", "0.69 s", "1 s", "11 s"], "A", "1.1RC.", "Monostable"],
      ],
    },
    "Phase-locked loops": {
      lesson: [
        { id: "parts", type: "text", heading: "Structure", body: "A phase detector compares input and VCO phases; a loop filter smooths the error; the VCO moves its frequency to cancel it. Capture range (acquiring lock) is no wider than lock range (holding it)." },
        { id: "synth", type: "formula", label: "Frequency synthesiser", expression: "f_out = N f_ref  (channel spacing = f_ref)" },
        { id: "err", type: "formula", label: "First-order loop", expression: "loop gain K = K_d K_o;  steady phase error = Δω/K" },
        { id: "uses", type: "text", heading: "Uses", body: "FM demodulation (the VCO control voltage tracks the modulation), clock recovery and frequency synthesis." },
      ],
      mcqs: [
        ["EASY", "A PLL consists of a phase detector, a loop filter and", ["a VCO", "a rectifier", "a transformer", "an ADC"], "A", "Feedback loop.", "Structure"],
        ["EASY", "The capture range of a PLL is", ["no wider than its lock range", "always wider than its lock range", "unrelated to lock range", "zero"], "A", "Acquiring is harder.", "Ranges"],
        ["MEDIUM", "A synthesiser with f_ref = 100 kHz and N = 250 outputs", ["25 MHz", "2.5 MHz", "250 MHz", "400 Hz"], "A", "N f_ref.", "Synthesiser"],
        ["MEDIUM", "That synthesiser tunes in steps of", ["100 kHz", "250 kHz", "25 MHz", "1 kHz"], "A", "One count of N.", "Synthesiser"],
        ["HARD", "K_o = 2π × 10 kHz/V and K_d = 0.5 V/rad; a 1 kHz frequency offset leaves a phase error of about", ["0.2 rad", "0.1 rad", "2 rad", "0.02 rad"], "A", "2π × 1000/(2π × 5000).", "Phase error"],
        ["HARD", "Used as an FM demodulator, a PLL's output is taken from", ["the VCO control voltage", "the VCO output", "the phase detector input", "the reference oscillator"], "A", "Tracks frequency deviation.", "Uses"],
      ],
    },
    "Noise in electronic circuits": {
      lesson: [
        { id: "types", type: "table", caption: "Noise sources", headers: ["Noise", "Formula / feature"], rows: [["Thermal (Johnson)", "v_n = √(4kTRB)"], ["Shot", "i_n = √(2qIB)"], ["Flicker (1/f)", "Dominates at low frequency"]] },
        { id: "nf", type: "formula", label: "Noise figure", expression: "F = SNR_in/SNR_out;  Friis: F = F₁ + (F₂ − 1)/G₁ + …" },
        { id: "bw", type: "text", heading: "Bandwidth", body: "White noise voltage grows with √B, so limiting bandwidth to what the signal needs reduces noise." },
      ],
      mcqs: [
        ["EASY", "Thermal noise voltage depends on", ["resistance, temperature and bandwidth", "current only", "frequency only", "supply voltage"], "A", "√(4kTRB).", "Thermal noise"],
        ["EASY", "Flicker (1/f) noise dominates at", ["low frequencies", "high frequencies", "all frequencies equally", "only in resistors at RF"], "A", "1/f spectrum.", "Flicker noise"],
        ["MEDIUM", "A 1 kΩ resistor at 300 K over 10 kHz has a noise voltage of about", ["0.41 µV", "4.1 µV", "0.13 µV", "41 nV"], "A", "√(4kTRB).", "Thermal noise"],
        ["MEDIUM", "1 mA of current over 1 MHz has a shot-noise current of about", ["17.9 nA", "1.79 nA", "179 nA", "0.57 nA"], "A", "√(2qIB).", "Shot noise"],
        ["HARD", "A first stage (F = 2, G = 10) followed by a stage with F = 5 has an overall noise figure of about", ["3.8 dB", "3 dB", "7 dB", "5.4 dB"], "A", "2 + 4/10 = 2.4.", "Friis"],
        ["HARD", "Quadrupling the bandwidth multiplies thermal noise voltage by", ["2", "4", "16", "1.41"], "A", "√B.", "Bandwidth"],
      ],
    },
    "Interference, shielding and grounding": {
      lesson: [
        { id: "coupling", type: "table", caption: "Coupling paths", headers: ["Path", "Mechanism", "Remedy"], rows: [["Conductive", "Shared ground impedance", "Separate returns, single-point ground"], ["Capacitive", "Electric field: i = C dV/dt", "Electrostatic shield, distance"], ["Inductive", "Magnetic field: v = M di/dt", "Twisted pairs, smaller loops, distance"]] },
        { id: "ground", type: "text", heading: "Grounding", body: "Single-point grounding suits low frequencies; multipoint grounding suits high frequencies. Ground loops form when a circuit is earthed at two points at different potentials. Low-frequency cable shields are grounded at one end, normally at the signal source." },
      ],
      mcqs: [
        ["EASY", "Twisted-pair wiring mainly reduces", ["inductive (magnetic) coupling", "conductive coupling", "thermal noise", "shot noise"], "A", "Loops cancel.", "Inductive coupling"],
        ["EASY", "Ground loops produce interference because of", ["potential differences between ground points", "high resistance wires", "shielding", "twisted pairs"], "A", "Circulating currents.", "Grounding"],
        ["MEDIUM", "10 pF of stray capacitance from 230 V, 50 Hz into a 1 MΩ input couples about", ["0.72 V", "72 mV", "7.2 V", "2.3 mV"], "A", "ωCRV.", "Capacitive coupling"],
        ["MEDIUM", "A 1 µH mutual inductance with di/dt = 10⁶ A/s induces", ["1 V", "1 mV", "10 V", "0.1 V"], "A", "M di/dt.", "Inductive coupling"],
        ["HARD", "Single-point grounding is preferred at", ["low frequencies", "high frequencies", "RF only", "DC only, never AC"], "A", "Ground impedance is low then.", "Grounding"],
        ["HARD", "A low-frequency instrumentation cable shield should normally be grounded", ["at one end, at the signal source", "at both ends", "nowhere", "at the midpoint"], "A", "Avoids ground loops.", "Shielding"],
      ],
    },
  },

  "Digital Electronics": {
    "Logic families: TTL, ECL and CMOS": {
      lesson: [
        { id: "nm", type: "formula", label: "Noise margins and fan-out", expression: "NM_H = V_OH − V_IH;  NM_L = V_IL − V_OL;  fan-out = I_OL/I_IL (or I_OH/I_IH, take the lesser)" },
        { id: "cmp", type: "table", caption: "Families", headers: ["Family", "Feature"], rows: [["TTL", "5 V; V_OH 2.4, V_IH 2.0, V_IL 0.8, V_OL 0.4"], ["ECL", "Non-saturating: fastest, high power"], ["CMOS", "Near-zero static power, wide supply range"]] },
        { id: "spp", type: "formula", label: "Figure of merit", expression: "speed–power product = t_pd × P" },
      ],
      mcqs: [
        ["EASY", "The fastest logic family is", ["ECL", "CMOS", "TTL", "RTL"], "A", "Transistors never saturate.", "Families"],
        ["EASY", "The lowest static power is drawn by", ["CMOS", "ECL", "TTL", "DTL"], "A", "Complementary pairs.", "Families"],
        ["MEDIUM", "Standard TTL has noise margins of", ["0.4 V", "0.8 V", "1.2 V", "2 V"], "A", "2.4 − 2.0 and 0.8 − 0.4.", "Noise margins"],
        ["MEDIUM", "I_OL = 16 mA and I_IL = 1.6 mA give a fan-out of", ["10", "16", "1.6", "100"], "A", "16/1.6.", "Fan-out"],
        ["HARD", "t_pd = 10 ns at 10 mW gives a speed–power product of", ["100 pJ", "1 nJ", "10 pJ", "1 pJ"], "A", "10⁻⁸ × 10⁻².", "Figure of merit"],
        ["HARD", "A 3.3 V CMOS gate with V_OH 3.2, V_IH 2.0, V_IL 0.8, V_OL 0.1 has a worst-case noise margin of", ["0.7 V", "1.2 V", "0.8 V", "1.9 V"], "A", "Lesser of 1.2 and 0.7.", "Noise margins"],
      ],
    },
  },

  "Data Acquisition and Embedded Systems": {
    "Analog multiplexers and programmable gain amplifiers": {
      lesson: [
        { id: "mux", type: "text", heading: "Analog multiplexers", body: "Let one ADC serve many channels; each channel gets the ADC rate divided by the number of channels. On-resistance and input capacitance set settling time (about 9.2 time constants to settle to 0.01%); charge injection and crosstalk add errors." },
        { id: "pga", type: "text", heading: "Programmable gain amplifiers", body: "A PGA switches gain (e.g. 1, 2, 4, 8, 16) so small signals use the ADC's full range without overflowing." },
      ],
      mcqs: [
        ["EASY", "An analog multiplexer lets one ADC", ["serve many input channels", "convert faster", "skip sampling", "store data"], "A", "Channel switching.", "Multiplexers"],
        ["EASY", "A programmable gain amplifier is used to", ["match the signal to the ADC's full scale", "filter noise only", "isolate grounds", "store samples"], "A", "Use the ADC range.", "PGA"],
        ["MEDIUM", "A 100 kS/s ADC scanning 8 channels gives each channel", ["12.5 kS/s", "800 kS/s", "100 kS/s", "8 kS/s"], "A", "100/8.", "Scan rate"],
        ["MEDIUM", "A 0–0.5 V signal into a 0–5 V ADC with PGA gains 1, 2, 4, 8, 16 should use gain", ["8", "16", "4", "10"], "A", "Largest without overflow.", "PGA"],
        ["HARD", "R_on = 100 Ω and C_in = 100 pF settle to 0.01% in about", ["92 ns", "10 ns", "920 ns", "46 ns"], "A", "ln(10⁴) ≈ 9.2 time constants.", "Settling"],
        ["HARD", "R_on = 100 Ω feeding a 1 MΩ ADC input causes a loading error of about", ["0.01%", "1%", "0.1%", "10%"], "A", "100/10⁶.", "Loading"],
      ],
    },
    "ADC and DAC specifications": {
      lesson: [
        { id: "res", type: "formula", label: "Resolution and quantisation", expression: "LSB = FS/2ⁿ;  max error ±½ LSB;  rms quantisation noise = LSB/√12" },
        { id: "enob", type: "formula", label: "Dynamic performance", expression: "SQNR = 6.02n + 1.76 dB;  ENOB = (SINAD − 1.76)/6.02" },
        { id: "lin", type: "text", heading: "Linearity", body: "DNL is each code width's deviation from 1 LSB; DNL below −1 LSB means missing codes. INL is the deviation of the transfer curve from a straight line. Settling time limits DAC update rate." },
      ],
      mcqs: [
        ["EASY", "The maximum quantisation error of an ideal ADC is", ["±½ LSB", "±1 LSB", "±2 LSB", "zero"], "A", "Rounding.", "Quantisation"],
        ["EASY", "Effective number of bits is", ["(SINAD − 1.76)/6.02", "SINAD/6.02", "6.02n + 1.76", "n − 1"], "A", "From measured SINAD.", "ENOB"],
        ["MEDIUM", "A 12-bit ADC with a 5 V range has an LSB of about", ["1.22 mV", "0.61 mV", "2.44 mV", "4.88 mV"], "A", "5/4096.", "Resolution"],
        ["MEDIUM", "A measured SINAD of 62 dB means ENOB of about", ["10.0", "12", "8", "10.6"], "A", "60.24/6.02.", "ENOB"],
        ["HARD", "That 12-bit, 5 V ADC has rms quantisation noise of about", ["0.35 mV", "1.22 mV", "0.61 mV", "0.12 mV"], "A", "1.22/√12.", "Quantisation"],
        ["HARD", "Missing codes in an ADC occur when DNL is", ["below −1 LSB", "above +1 LSB only", "zero", "between ±½ LSB"], "A", "A code has zero width.", "Linearity"],
      ],
    },
    "Microprocessors, microcontrollers and interfacing": {
      lesson: [
        { id: "mcu", type: "text", heading: "MCU vs MPU", body: "A microcontroller integrates CPU, memory and peripherals (timers, ADC, UART, SPI, I²C) on one chip; a microprocessor needs external memory and I/O. n address lines reach 2ⁿ locations." },
        { id: "io", type: "table", caption: "Interfaces", headers: ["Interface", "Wires / note"], rows: [["UART", "TX, RX; 8N1 frame = 10 bits per byte"], ["SPI", "SCLK, MOSI, MISO, CS; fast, full duplex"], ["I²C", "SDA, SCL; addressed bus"]] },
        { id: "timer", type: "formula", label: "Timer overflow", expression: "overflow time = 2ⁿ / f_timer" },
      ],
      mcqs: [
        ["EASY", "Compared with a microprocessor, a microcontroller has", ["on-chip memory and peripherals", "no CPU", "no I/O", "only external memory"], "A", "System on a chip.", "MCU"],
        ["EASY", "I²C uses", ["two wires (SDA and SCL)", "four wires", "one wire", "eight wires"], "A", "Shared bus.", "Interfaces"],
        ["MEDIUM", "16 address lines can address", ["64 KB", "16 KB", "1 MB", "256 bytes"], "A", "2¹⁶ bytes.", "Memory"],
        ["MEDIUM", "A UART at 9600 baud with 8N1 framing carries about", ["960 characters/s", "1200 characters/s", "9600 characters/s", "800 characters/s"], "A", "10 bits per character.", "UART"],
        ["HARD", "A 16-bit timer clocked at 1 MHz overflows every", ["65.536 ms", "16 ms", "1 ms", "655 ms"], "A", "65 536 µs.", "Timers"],
        ["HARD", "A 32 KB chip mapped into the upper half of a 64 KB space is selected by", ["A15", "A0", "A14", "A7"], "A", "Top address bit.", "Decoding"],
      ],
    },
    "Data acquisition, virtual instrumentation and IoT": {
      lesson: [
        { id: "chain", type: "text", heading: "DAQ chain", body: "Sensor → signal conditioning → anti-aliasing filter → multiplexer → sample-and-hold → ADC → processor. Each channel must be sampled above twice its bandwidth." },
        { id: "vi", type: "text", heading: "Virtual instrumentation and IoT", body: "Virtual instruments (e.g. LabVIEW) implement instrument functions in software on general hardware. IoT nodes send sensor data over networks, often by publish–subscribe protocols such as MQTT." },
        { id: "rate", type: "formula", label: "Data rate", expression: "channels × samples/s × bits per sample" },
      ],
      mcqs: [
        ["EASY", "The anti-aliasing filter is placed", ["before the sampler/ADC", "after the ADC", "in the processor", "at the display"], "A", "Removes high frequencies first.", "DAQ chain"],
        ["EASY", "A virtual instrument", ["defines instrument functions in software on general hardware", "has no software", "is a mechanical meter", "only displays data"], "A", "e.g. LabVIEW.", "Virtual instrumentation"],
        ["MEDIUM", "16 channels at 1 kS/s each with 16-bit samples need", ["256 kbit/s", "16 kbit/s", "1 Mbit/s", "32 kbit/s"], "A", "16 × 1000 × 16.", "Data rate"],
        ["MEDIUM", "A sensor signal up to 2 kHz must be sampled at least at", ["4 kS/s", "2 kS/s", "1 kS/s", "8 kS/s"], "A", "Nyquist.", "Sampling"],
        ["HARD", "An IoT node sends 20 bytes every 10 s. Its average data rate is", ["16 bit/s", "2 bit/s", "200 bit/s", "160 bit/s"], "A", "160 bits/10 s.", "Data rate"],
        ["HARD", "MQTT follows a", ["publish–subscribe model", "request–response model only", "token ring", "circuit-switched model"], "A", "Broker-based.", "IoT"],
      ],
    },
    "AI in instrumentation": {
      lesson: [
        { id: "uses", type: "text", heading: "Uses", body: "Learning the inverse of a non-linear sensor characteristic (linearisation), fitting calibration curves, auto-tuning and classifying signals (e.g. fault detection) with k-NN, SVMs or neural networks." },
        { id: "fit", type: "formula", label: "Least-squares line", expression: "slope = Σ(x − x̄)(y − ȳ)/Σ(x − x̄)²;  intercept = ȳ − slope × x̄" },
        { id: "eval", type: "formula", label: "Classifier metrics", expression: "precision = TP/(TP + FP);  recall = TP/(TP + FN)", note: "Overfitting = fitting the training noise and generalising poorly; check on held-out data." },
      ],
      mcqs: [
        ["EASY", "AI-based sensor linearisation learns", ["the inverse of the sensor's non-linear characteristic", "the sensor's power supply", "the display format", "the sampling rate"], "A", "Map output back to measurand.", "Linearisation"],
        ["EASY", "Overfitting means a model", ["fits training noise and generalises poorly", "is too simple", "has no parameters", "always generalises well"], "A", "Validate on new data.", "Overfitting"],
        ["MEDIUM", "Calibration points (0, 0.1), (1, 2.1), (2, 3.9), (3, 6.1) give a least-squares slope of", ["1.98", "2.0", "2.1", "1.9"], "A", "9.9/5.", "Calibration"],
        ["MEDIUM", "The same fit has an intercept of about", ["0.08", "0.1", "0", "0.15"], "A", "3.05 − 1.98 × 1.5.", "Calibration"],
        ["HARD", "A 3-nearest-neighbour classifier sees neighbours labelled A, B, A. It predicts", ["A", "B", "a tie", "neither"], "A", "Majority vote.", "Classification"],
        ["HARD", "TP = 40, FP = 10 and FN = 20 give a recall of about", ["0.67", "0.8", "0.57", "0.33"], "A", "40/60.", "Metrics"],
      ],
    },
  },
};
