// EE · Analog and Digital Electronics, Power Electronics: lessons and practice MCQs (original content).
// Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const EE_ELECTRONICS: Record<string, Record<string, TopicContent>> = {
  "Analog Electronics": {
    "Diode circuits: clipping, clamping, rectifiers": {
      lesson: [
        { id: "rect", type: "table", caption: "Rectifiers (ideal diodes, peak V_m)", headers: ["Circuit", "V_dc", "Ripple factor", "PIV"], rows: [["Half-wave", "V_m/π", "1.21", "V_m"], ["Full-wave centre-tap", "2V_m/π", "0.482", "2V_m"], ["Bridge", "2V_m/π", "0.482", "V_m"]] },
        { id: "filter", type: "formula", label: "Capacitor filter ripple (peak to peak)", expression: "V_r ≈ I_dc/(f C) half-wave;  I_dc/(2 f C) full-wave" },
        { id: "clip", type: "text", heading: "Clippers and clampers", body: "A clipper cuts the waveform beyond a level (diode drop plus any bias). A clamper keeps the shape but shifts the DC level: an ideal positive clamper moves a ±V_m sine to swing from 0 to 2V_m." },
      ],
      mcqs: [
        ["EASY", "The ripple factor of a half-wave rectifier is about", ["1.21", "0.482", "0.1", "2"], "A", "Large AC content.", "Rectifiers"],
        ["EASY", "Each diode of a bridge rectifier must withstand a PIV of", ["V_m", "2V_m", "V_m/2", "√2 V_m"], "A", "Two diodes share the reverse voltage.", "Rectifiers"],
        ["MEDIUM", "An ideal bridge rectifier with V_m = 20 V gives V_dc of about", ["12.73 V", "6.37 V", "20 V", "14.14 V"], "A", "2 × 20/π.", "Rectifiers"],
        ["MEDIUM", "A full-wave rectifier at 50 Hz with C = 1000 µF supplies 100 mA. The ripple is about", ["1 V p-p", "2 V p-p", "0.5 V p-p", "0.1 V p-p"], "A", "0.1/(2 × 50 × 10⁻³).", "Filters"],
        ["HARD", "An ideal positive clamper fed with 10 sin ωt gives an output swinging between", ["0 and 20 V", "−10 and 10 V", "0 and 10 V", "−20 and 0 V"], "A", "Shifted up by V_m.", "Clampers"],
        ["HARD", "A shunt silicon diode in series with a 3 V battery clips a 10 V-peak input at about", ["3.7 V", "3 V", "10 V", "0.7 V"], "A", "3 + 0.7.", "Clippers"],
      ],
    },
    "Amplifiers: biasing, equivalent circuits, frequency response": {
      lesson: [
        { id: "bias", type: "text", heading: "Voltage-divider bias", body: "The most stable BJT bias: V_B from the divider, V_E = V_B − 0.7, I_E = V_E/R_E, almost independent of β." },
        { id: "small", type: "formula", label: "Small-signal (hybrid-π)", expression: "g_m = I_C / V_T;  r_π = β / g_m;  CE gain ≈ −g_m R_C (R_E bypassed)" },
        { id: "freq", type: "text", heading: "Frequency response", body: "Coupling and bypass capacitors set the lower cut-off; device capacitances set the upper one. The Miller effect multiplies the base–collector capacitance: C_M = C_µ(1 + |A_v|)." },
        { id: "ex", type: "example", title: "Worked example", question: "V_CC = 12 V, R₁ = 40 kΩ, R₂ = 10 kΩ, R_E = 1 kΩ, R_C = 4 kΩ, β large.", steps: ["V_B = 2.4 V, V_E = 1.7 V, I_E = 1.7 mA.", "V_C = 12 − 6.8 = 5.2 V."], answer: "I_C ≈ 1.7 mA, V_CE ≈ 3.5 V" },
      ],
      mcqs: [
        ["EASY", "The most stable common BJT biasing is", ["voltage-divider bias", "fixed bias", "collector-to-base bias", "no bias"], "A", "Emitter feedback.", "Biasing"],
        ["EASY", "The transconductance of a BJT is", ["I_C/V_T", "V_T/I_C", "β I_C", "I_B/V_T"], "A", "Exponential law.", "Small signal"],
        ["MEDIUM", "V_CC = 12 V, R₁ = 40 kΩ, R₂ = 10 kΩ, R_E = 1 kΩ, large β. I_E is", ["1.7 mA", "2.4 mA", "1 mA", "3 mA"], "A", "(2.4 − 0.7)/1 kΩ.", "Biasing"],
        ["MEDIUM", "At I_C = 1 mA and V_T = 25 mV, g_m is", ["40 mS", "25 mS", "4 mS", "400 mS"], "A", "1/25.", "Small signal"],
        ["HARD", "With I_C = 1.7 mA, V_T = 25 mV and R_C = 4 kΩ (R_E bypassed), the CE gain is about", ["−272", "−160", "−68", "−4"], "A", "−0.068 × 4000.", "Gain"],
        ["HARD", "C_µ = 2 pF and A_v = −99. The Miller input capacitance is", ["200 pF", "198 pF", "2 pF", "100 pF"], "A", "2(1 + 99).", "Miller effect"],
      ],
    },
    "Feedback amplifiers and oscillators": {
      lesson: [
        { id: "fb", type: "formula", label: "Negative feedback", expression: "A_f = A / (1 + Aβ);  bandwidth × (1 + Aβ)" },
        { id: "topo", type: "text", heading: "Topologies", body: "Series mixing at the input raises input resistance; shunt mixing lowers it. Voltage sampling at the output lowers output resistance; current sampling raises it. Feedback also cuts distortion and gain sensitivity." },
        { id: "osc", type: "table", caption: "Oscillators (Barkhausen: Aβ = 1 at 0° or 360°)", headers: ["Type", "Frequency", "Gain needed"], rows: [["RC phase shift", "1/(2πRC√6)", "≥ 29"], ["Wien bridge", "1/(2πRC)", "≥ 3"], ["Colpitts", "1/(2π√(L C_eq)), C_eq = C₁C₂/(C₁ + C₂)", "C₂/C₁"], ["Hartley", "1/(2π√((L₁ + L₂ + 2M)C))", "L₁/L₂"]] },
      ],
      mcqs: [
        ["EASY", "The Barkhausen criterion for oscillation is", ["|Aβ| = 1 with 0° loop phase", "|Aβ| = 0", "|Aβ| < 1 with 180° phase", "A = β"], "A", "Self-sustaining loop.", "Oscillators"],
        ["EASY", "Negative feedback", ["reduces gain and widens bandwidth", "raises gain and narrows bandwidth", "causes oscillation", "raises distortion"], "A", "Gain–bandwidth trade.", "Feedback"],
        ["MEDIUM", "A = 1000 and β = 0.01 give a closed-loop gain of about", ["90.9", "100", "1000", "9.09"], "A", "1000/11.", "Feedback"],
        ["MEDIUM", "A Wien bridge oscillator needs an amplifier gain of at least", ["3", "29", "1", "10"], "A", "β = 1/3 at f₀.", "Wien bridge"],
        ["HARD", "An RC phase-shift oscillator with R = 10 kΩ and C = 10 nF runs at about", ["650 Hz", "1592 Hz", "160 Hz", "3.9 kHz"], "A", "1/(2πRC√6).", "Phase shift"],
        ["HARD", "A Colpitts oscillator with L = 10 µH and C₁ = C₂ = 200 pF runs at about", ["5.03 MHz", "3.56 MHz", "2.52 MHz", "7.1 MHz"], "A", "C_eq = 100 pF.", "Colpitts"],
      ],
    },
    "Operational amplifiers": {
      lesson: [
        { id: "ideal", type: "text", heading: "Ideal op-amp", body: "Infinite gain and input resistance, zero output resistance. With negative feedback the inputs sit at the same voltage (virtual short) and draw no current." },
        { id: "circ", type: "table", caption: "Circuits", headers: ["Circuit", "Output"], rows: [["Inverting", "−(R_f/R₁) V_in"], ["Non-inverting", "(1 + R_f/R₁) V_in"], ["Summing", "−R_f Σ(V_k/R_k)"], ["Integrator", "−(1/RC) ∫ V_in dt"], ["Differentiator", "−RC dV_in/dt"]] },
        { id: "limits", type: "formula", label: "Real limits", expression: "closed-loop bandwidth = GBW / gain;  full-power f_max = SR / (2π V_m)" },
      ],
      mcqs: [
        ["EASY", "With negative feedback, an ideal op-amp's input terminals are at", ["the same voltage", "opposite voltages", "the supply voltages", "zero current and unequal voltage"], "A", "Virtual short.", "Ideal op-amp"],
        ["EASY", "The non-inverting amplifier gain is", ["1 + R_f/R₁", "−R_f/R₁", "R_f/R₁", "R₁/R_f"], "A", "Divider feedback.", "Circuits"],
        ["MEDIUM", "An inverting amplifier with R_f = 100 kΩ and R₁ = 10 kΩ, fed 0.5 V, gives", ["−5 V", "5 V", "−0.5 V", "5.5 V"], "A", "−10 × 0.5.", "Inverting"],
        ["MEDIUM", "An op-amp with 1 MHz GBW set to a gain of 100 has a bandwidth of", ["10 kHz", "100 kHz", "1 MHz", "1 kHz"], "A", "10⁶/100.", "GBW"],
        ["HARD", "With a slew rate of 0.5 V/µs, a 10 V-peak sine is undistorted up to about", ["7.96 kHz", "50 kHz", "15.9 kHz", "796 Hz"], "A", "0.5 × 10⁶/(2π × 10).", "Slew rate"],
        ["HARD", "A summing amplifier with R_f = 10 kΩ has 1 V via 10 kΩ and 2 V via 5 kΩ. The output is", ["−5 V", "−3 V", "5 V", "−4 V"], "A", "−(1 + 4).", "Summing"],
      ],
    },
    "Active filters: Sallen–Key and Butterworth": {
      lesson: [
        { id: "bw", type: "formula", label: "Butterworth", expression: "|H(jω)| = 1/√(1 + (ω/ω_c)^(2n))", note: "Maximally flat passband; −3 dB at ω_c; roll-off 20n dB/decade." },
        { id: "sk", type: "text", heading: "Sallen–Key", body: "A two-pole section using one op-amp. With equal R and C, f₀ = 1/(2πRC) and Q = 1/(3 − K), where K is the amplifier gain. K = 1.586 gives Q = 0.707 (Butterworth); K ≥ 3 makes it oscillate." },
        { id: "ex", type: "example", title: "Worked example", question: "Third-order Butterworth at 2ω_c.", steps: ["1 + 2⁶ = 65.", "10 log 65."], answer: "≈ 18.1 dB attenuation" },
      ],
      mcqs: [
        ["EASY", "A Butterworth response is", ["maximally flat in the passband", "equiripple in the passband", "linear-phase exactly", "maximally steep"], "A", "No ripple.", "Butterworth"],
        ["EASY", "An n-th order low-pass filter rolls off at", ["20n dB/decade", "6 dB/decade", "20 dB/decade always", "40n dB/decade"], "A", "Each pole adds 20.", "Roll-off"],
        ["MEDIUM", "An equal-component Sallen–Key filter with R = 10 kΩ and C = 10 nF has f₀ of about", ["1592 Hz", "159 Hz", "10 kHz", "15.9 kHz"], "A", "1/(2πRC).", "Sallen–Key"],
        ["MEDIUM", "An equal-component Sallen–Key with K = 1.586 has Q of about", ["0.707", "0.5", "1", "2.41"], "A", "1/(3 − 1.586).", "Sallen–Key"],
        ["HARD", "A third-order Butterworth filter attenuates a signal at 2ω_c by about", ["18.1 dB", "12 dB", "6 dB", "9 dB"], "A", "10 log(1 + 64).", "Butterworth"],
        ["HARD", "An equal-component Sallen–Key section becomes unstable when K reaches", ["3", "1", "1.586", "2"], "A", "Q → ∞.", "Sallen–Key"],
      ],
    },
    "VCOs and timers": {
      lesson: [
        { id: "555", type: "table", caption: "555 timer", headers: ["Mode", "Timing"], rows: [["Monostable", "T = 1.1 RC"], ["Astable high time", "0.693 (R_A + R_B) C"], ["Astable low time", "0.693 R_B C"], ["Astable frequency", "1.44 / ((R_A + 2R_B) C)"]] },
        { id: "thr", type: "text", heading: "Inside the 555", body: "Two comparators at 2/3 V_CC and 1/3 V_CC drive a flip-flop; in astable mode the capacitor swings between 1/3 and 2/3 of V_CC." },
        { id: "vco", type: "text", heading: "VCOs", body: "A voltage-controlled oscillator's output frequency varies with its control voltage; it is the heart of a phase-locked loop." },
      ],
      mcqs: [
        ["EASY", "A 555 monostable gives a pulse width of", ["1.1 RC", "0.693 RC", "RC", "1.44 RC"], "A", "Charge to 2/3 V_CC.", "Monostable"],
        ["EASY", "A VCO's output frequency is set by", ["its input (control) voltage", "its load only", "the supply current only", "temperature only"], "A", "Voltage-to-frequency.", "VCO"],
        ["MEDIUM", "A 555 monostable with R = 10 kΩ and C = 10 µF gives a pulse of", ["0.11 s", "0.069 s", "1.1 s", "0.01 s"], "A", "1.1 × 10⁴ × 10⁻⁵.", "Monostable"],
        ["MEDIUM", "A 555 astable with R_A = 1 kΩ, R_B = 10 kΩ and C = 0.1 µF runs at about", ["686 Hz", "1309 Hz", "1440 Hz", "343 Hz"], "A", "1.44/(21 kΩ × 0.1 µF).", "Astable"],
        ["HARD", "The duty cycle of that astable is about", ["52.4%", "47.6%", "50%", "90.9%"], "A", "11/21.", "Astable"],
        ["HARD", "In a 555 astable on V_CC = 9 V, the capacitor voltage swings between", ["3 V and 6 V", "0 and 9 V", "0 and 6 V", "4.5 V and 9 V"], "A", "1/3 and 2/3 of V_CC.", "Thresholds"],
      ],
    },
    "Schmitt triggers": {
      lesson: [
        { id: "what", type: "text", heading: "Hysteresis", body: "A comparator with positive feedback has two thresholds, so noise near one level can't make the output chatter. It turns slow or noisy inputs into clean square waves." },
        { id: "inv", type: "formula", label: "Inverting Schmitt (feedback divider R₁ from output, R₂ to ground)", expression: "thresholds = ± V_sat R₂/(R₁ + R₂);  hysteresis = 2 V_sat R₂/(R₁ + R₂)" },
        { id: "non", type: "formula", label: "Non-inverting Schmitt (input R₁, feedback R₂)", expression: "thresholds = ± V_sat R₁/R₂" },
      ],
      mcqs: [
        ["EASY", "A Schmitt trigger has", ["hysteresis", "infinite gain without feedback", "no thresholds", "a single threshold"], "A", "Positive feedback.", "Hysteresis"],
        ["EASY", "A common use of a Schmitt trigger is", ["squaring up noisy signals", "amplifying audio linearly", "rectifying AC", "storing charge"], "A", "Clean switching.", "Uses"],
        ["MEDIUM", "An inverting Schmitt with ±12 V saturation, R₁ = 10 kΩ (from output) and R₂ = 2 kΩ (to ground) switches at", ["±2 V", "±12 V", "±2.4 V", "±1 V"], "A", "12 × 2/12.", "Thresholds"],
        ["MEDIUM", "Its hysteresis width is", ["4 V", "2 V", "24 V", "0 V"], "A", "Difference of thresholds.", "Hysteresis"],
        ["HARD", "A non-inverting Schmitt with input R₁ = 10 kΩ, feedback R₂ = 50 kΩ and ±10 V saturation switches at", ["±2 V", "±10 V", "±5 V", "±1.67 V"], "A", "10 × 10/50.", "Thresholds"],
        ["HARD", "A 5 V-peak sine drives a Schmitt with ±2 V thresholds. The rising switch happens at a phase of about", ["23.6°", "30°", "11.5°", "66.4°"], "A", "sin⁻¹(2/5).", "Switching"],
      ],
    },
    "Sample and hold circuits": {
      lesson: [
        { id: "why", type: "text", heading: "Why", body: "An ADC such as a successive-approximation type needs its input steady during conversion. A switch charges a hold capacitor (sample), then opens (hold)." },
        { id: "specs", type: "table", caption: "Specifications", headers: ["Spec", "Meaning"], rows: [["Acquisition time", "Time to charge C to within the error band"], ["Aperture time", "Delay in opening the switch"], ["Droop rate", "I_leak / C during hold"]] },
        { id: "trade", type: "callout", variant: "tip", body: "A larger hold capacitor droops less but takes longer to acquire: t_acq ≈ RC ln(1/error)." },
      ],
      mcqs: [
        ["EASY", "A sample-and-hold keeps the ADC input constant during", ["conversion", "sampling only", "power-up", "display"], "A", "Prevents conversion errors.", "Purpose"],
        ["EASY", "Droop in the hold mode is caused by", ["leakage current discharging the capacitor", "switch resistance", "too much gain", "the clock"], "A", "dV/dt = I/C.", "Droop"],
        ["MEDIUM", "10 nA leakage into a 1 nF hold capacitor droops at", ["10 V/s", "1 V/s", "10 mV/s", "100 V/s"], "A", "10⁻⁸/10⁻⁹.", "Droop"],
        ["MEDIUM", "A larger hold capacitor gives", ["less droop but longer acquisition", "more droop and faster acquisition", "no change", "lower accuracy always"], "A", "Trade-off.", "Design"],
        ["HARD", "Holding for 100 µs with 10 nA into 100 pF changes the voltage by", ["10 mV", "1 mV", "100 mV", "1 V"], "A", "10⁻⁸ × 10⁻⁴/10⁻¹⁰.", "Droop"],
        ["HARD", "Acquiring through 100 Ω into 1 nF to within 0.1% takes about", ["0.69 µs", "0.1 µs", "6.9 µs", "0.3 µs"], "A", "RC ln 1000.", "Acquisition"],
      ],
    },
  },

  "Digital Electronics": {
    "Combinational logic circuits": {
      lesson: [
        { id: "adders", type: "table", caption: "Adders", headers: ["Circuit", "Sum", "Carry"], rows: [["Half adder", "A ⊕ B", "AB"], ["Full adder", "A ⊕ B ⊕ C", "AB + BC + CA"]] },
        { id: "univ", type: "text", heading: "Universal gates", body: "NAND and NOR can each build any logic function. XOR needs four 2-input NAND gates. Decoders, encoders, comparators and code converters are other standard blocks; K-maps minimise them." },
        { id: "ripple", type: "text", heading: "Ripple-carry adders", body: "An n-bit ripple adder chains n full adders; the worst-case delay is about n carry delays. Carry-look-ahead removes the chain." },
      ],
      mcqs: [
        ["EASY", "The universal gates are", ["NAND and NOR", "AND and OR", "XOR and XNOR", "NOT and AND"], "A", "Each alone is complete.", "Universal gates"],
        ["EASY", "The carry of a half adder is", ["AB", "A ⊕ B", "A + B", "A'B"], "A", "1 only when both are 1.", "Adders"],
        ["MEDIUM", "The sum output of a full adder is", ["A ⊕ B ⊕ C", "AB + C", "A + B + C", "ABC"], "A", "Odd parity.", "Adders"],
        ["MEDIUM", "The minimum number of 2-input NAND gates for an XOR is", ["4", "3", "5", "2"], "A", "Standard construction.", "Universal gates"],
        ["HARD", "F(A, B, C) = Σm(0, 2, 5, 7) simplifies to", ["A ⊙ C (XNOR)", "A ⊕ C", "B ⊙ C", "A'B' + AB"], "A", "True when A = C.", "Minimisation"],
        ["HARD", "An 8-bit ripple-carry adder with 10 ns carry delay per stage has a worst-case delay of about", ["80 ns", "10 ns", "40 ns", "160 ns"], "A", "Carry passes 8 stages.", "Ripple carry"],
      ],
    },
    "Multiplexers and demultiplexers": {
      lesson: [
        { id: "mux", type: "text", heading: "Multiplexers", body: "A 2ⁿ : 1 mux has n select lines. It can implement any function of n variables directly, or of n + 1 variables by feeding the last variable (or its complement, 0 or 1) to the data inputs." },
        { id: "demux", type: "text", heading: "Demultiplexers", body: "A demux sends one input to one of 2ⁿ outputs; a decoder with an enable input is the same circuit." },
        { id: "ex", type: "example", title: "Worked example", question: "4:1 mux, S₁S₀ = AB; I₀ = C, I₁ = C', I₂ = 0, I₃ = 1.", steps: ["F = A'B'C + A'BC' + AB."], answer: "Σm(1, 2, 6, 7)" },
      ],
      mcqs: [
        ["EASY", "An 8:1 multiplexer has how many select lines?", ["3", "8", "2", "4"], "A", "2³ = 8.", "Multiplexers"],
        ["EASY", "A demultiplexer routes", ["one input to one of many outputs", "many inputs to one output", "inputs to memory", "clock pulses only"], "A", "Opposite of a mux.", "Demultiplexers"],
        ["MEDIUM", "How many 4:1 multiplexers build a 16:1 multiplexer?", ["5", "4", "8", "3"], "A", "Four in the first level, one in the second.", "Multiplexers"],
        ["MEDIUM", "A 3-variable function can be built with a single", ["4:1 multiplexer", "2:1 multiplexer", "decoder only", "flip-flop"], "A", "Two selects, third variable on the data lines.", "Multiplexers"],
        ["HARD", "A 4:1 mux with S₁S₀ = AB and inputs I₀ = C, I₁ = C', I₂ = 0, I₃ = 1 gives", ["Σm(1, 2, 6, 7)", "Σm(0, 3, 6, 7)", "Σm(1, 2, 4, 5)", "Σm(1, 3, 6, 7)"], "A", "A'B'C + A'BC' + AB.", "Function synthesis"],
        ["HARD", "A 2:1 mux with select A, I₀ = 0 and I₁ = B implements", ["AB", "A + B", "A ⊕ B", "A'B"], "A", "Output B only when A = 1.", "Function synthesis"],
      ],
    },
    "Sequential logic circuits": {
      lesson: [
        { id: "ff", type: "table", caption: "Flip-flops", headers: ["Type", "Next state Q⁺"], rows: [["SR", "S + R'Q (S = R = 1 not allowed)"], ["JK", "JQ' + K'Q (toggles on J = K = 1)"], ["D", "D"], ["T", "T ⊕ Q"]] },
        { id: "cnt", type: "table", caption: "Counters and registers", headers: ["Circuit", "Flip-flops", "States"], rows: [["Mod-N counter", "⌈log₂ N⌉", "N"], ["Ring counter", "n", "n"], ["Johnson counter", "n", "2n"]] },
        { id: "ripple", type: "formula", label: "Ripple counter speed", expression: "f_max ≈ 1 / (n × t_pd)" },
      ],
      mcqs: [
        ["EASY", "A JK flip-flop with J = K = 1", ["toggles", "sets", "resets", "holds"], "A", "Q⁺ = Q'.", "Flip-flops"],
        ["EASY", "The characteristic equation of a D flip-flop is", ["Q⁺ = D", "Q⁺ = D'", "Q⁺ = D ⊕ Q", "Q⁺ = DQ"], "A", "Copies the input.", "Flip-flops"],
        ["MEDIUM", "A mod-10 counter needs at least", ["4 flip-flops", "3 flip-flops", "10 flip-flops", "5 flip-flops"], "A", "2⁴ ≥ 10.", "Counters"],
        ["MEDIUM", "A 4-bit Johnson counter has how many states?", ["8", "4", "16", "15"], "A", "2n.", "Johnson"],
        ["HARD", "A 4-bit ripple counter with 25 ns per flip-flop runs at up to", ["10 MHz", "40 MHz", "2.5 MHz", "25 MHz"], "A", "1/(4 × 25 ns).", "Ripple counter"],
        ["HARD", "A 3-bit ring counter starts at 100. After 4 clocks it holds", ["010", "100", "001", "110"], "A", "100 → 010 → 001 → 100 → 010.", "Ring counter"],
      ],
    },
    "A/D and D/A converters": {
      lesson: [
        { id: "dac", type: "text", heading: "DACs", body: "Weighted-resistor DACs need a wide range of resistors; the R–2R ladder uses only two values. Resolution (one LSB) = V_ref / 2ⁿ." },
        { id: "adc", type: "table", caption: "ADC types", headers: ["Type", "Speed", "Note"], rows: [["Flash", "Fastest", "2ⁿ − 1 comparators"], ["Successive approximation", "n clock cycles", "Needs sample-and-hold"], ["Counter (ramp)", "Up to 2ⁿ cycles", "Slow, variable"], ["Dual slope", "Slowest", "Accurate, noise rejecting"]] },
        { id: "snr", type: "formula", label: "Ideal quantisation SNR", expression: "SNR ≈ 6.02n + 1.76 dB;  quantisation error ±½ LSB" },
      ],
      mcqs: [
        ["EASY", "The fastest ADC type is", ["flash", "successive approximation", "dual slope", "counter"], "A", "All comparisons at once.", "ADC types"],
        ["EASY", "An n-bit flash ADC needs", ["2ⁿ − 1 comparators", "n comparators", "2ⁿ comparators", "n² comparators"], "A", "One per threshold.", "Flash"],
        ["MEDIUM", "An 8-bit DAC with V_ref = 10 V has a resolution of about", ["39.1 mV", "10 mV", "78 mV", "3.9 mV"], "A", "10/256.", "DAC"],
        ["MEDIUM", "A 10-bit SAR ADC with a 1 MHz clock converts in about", ["10 µs", "1 µs", "1024 µs", "100 µs"], "A", "One bit per clock.", "SAR"],
        ["HARD", "The ideal SNR of a 12-bit converter is about", ["74 dB", "72 dB", "60 dB", "96 dB"], "A", "6.02 × 12 + 1.76.", "SNR"],
        ["HARD", "A 4-bit R–2R DAC with V_ref = 16 V receives 1011. Its output magnitude is", ["11 V", "13 V", "8 V", "5.5 V"], "A", "16 × 11/16.", "R–2R"],
      ],
    },
  },

  "Power Electronics": {
    "Power devices: thyristor, MOSFET, IGBT": {
      lesson: [
        { id: "dev", type: "table", caption: "Devices", headers: ["Device", "Control", "Note"], rows: [["Thyristor (SCR)", "Gate pulse turns on; can't turn off by gate", "Highest ratings; line or forced commutation"], ["MOSFET", "Voltage-controlled", "Fastest switching; lower voltage"], ["IGBT", "Voltage-controlled gate, bipolar conduction", "Medium speed, high power"]] },
        { id: "scr", type: "text", heading: "SCR terms", body: "Latching current (needed just after turn-on, with the gate still on) is larger than holding current (needed to stay on). di/dt is limited by series inductance; dv/dt by an RC snubber." },
        { id: "ex", type: "example", title: "Gate pulse width", question: "200 V DC across an SCR in series with L = 0.1 H; latching current 50 mA.", steps: ["i = Vt/L.", "t = 0.05 × 0.1 / 200."], answer: "25 µs minimum" },
      ],
      mcqs: [
        ["EASY", "For an SCR, latching current is", ["greater than holding current", "less than holding current", "equal to holding current", "zero"], "A", "Needed to establish conduction.", "SCR"],
        ["EASY", "A power MOSFET is", ["voltage-controlled", "current-controlled", "a thyristor", "a diode"], "A", "Insulated gate.", "MOSFET"],
        ["MEDIUM", "Which device switches fastest?", ["MOSFET", "SCR", "GTO", "IGBT"], "A", "Majority carriers only.", "Comparison"],
        ["MEDIUM", "An SCR is protected against high dv/dt by", ["an RC snubber", "a series inductor", "a fuse", "a heat sink"], "A", "Slows the voltage rise.", "Protection"],
        ["HARD", "An SCR in series with 0.1 H across 200 V DC has a 50 mA latching current. The minimum gate pulse is", ["25 µs", "2.5 µs", "250 µs", "50 µs"], "A", "IL/V.", "Gate pulse"],
        ["HARD", "To keep di/dt below 50 A/µs from a 500 V supply, the series inductance must be at least", ["10 µH", "1 µH", "100 µH", "25 µH"], "A", "500/(50 × 10⁶).", "Protection"],
      ],
    },
    "DC–DC converters: buck, boost, buck–boost": {
      lesson: [
        { id: "gain", type: "table", caption: "Ideal CCM gains (duty ratio D)", headers: ["Converter", "V_o/V_in"], rows: [["Buck", "D"], ["Boost", "1/(1 − D)"], ["Buck–boost", "−D/(1 − D)"]] },
        { id: "ripple", type: "formula", label: "Buck inductor ripple", expression: "ΔI_L = (V_in − V_o) D / (L f)" },
        { id: "ex", type: "example", title: "Worked example", question: "Buck: 48 V in, D = 0.25, L = 100 µH, f = 50 kHz.", steps: ["V_o = 12 V.", "ΔI = 36 × 0.25/(10⁻⁴ × 5 × 10⁴)."], answer: "12 V, ripple 1.8 A" },
      ],
      mcqs: [
        ["EASY", "The ideal buck converter output is", ["D V_in", "V_in/(1 − D)", "−D V_in/(1 − D)", "V_in/D"], "A", "Average of the chopped input.", "Buck"],
        ["EASY", "The ideal boost converter output is", ["V_in/(1 − D)", "D V_in", "(1 − D) V_in", "V_in D²"], "A", "Inductor volt-second balance.", "Boost"],
        ["MEDIUM", "A buck converter from 48 V at D = 0.25 gives", ["12 V", "36 V", "64 V", "24 V"], "A", "0.25 × 48.", "Buck"],
        ["MEDIUM", "Boosting 12 V to 48 V needs D of", ["0.75", "0.25", "0.8", "4"], "A", "1/(1 − D) = 4.", "Boost"],
        ["HARD", "A buck–boost from 24 V at D = 0.6 gives an output magnitude of", ["36 V", "14.4 V", "60 V", "16 V"], "A", "24 × 0.6/0.4.", "Buck–boost"],
        ["HARD", "Buck: 48 V in, 12 V out, L = 100 µH, f = 50 kHz. The inductor ripple is", ["1.8 A", "0.6 A", "3.6 A", "0.9 A"], "A", "36 × 0.25/5.", "Ripple"],
      ],
    },
    "Uncontrolled rectifiers": {
      lesson: [
        { id: "vdc", type: "table", caption: "Average output (V_m = phase peak, V_L = line rms)", headers: ["Rectifier", "V_dc", "Ripple frequency"], rows: [["1φ half-wave", "V_m/π", "f"], ["1φ full-wave / bridge", "2V_m/π = 0.9 V_rms", "2f"], ["3φ half-wave", "3√3 V_m/(2π) = 1.17 V_ph", "3f"], ["3φ bridge", "3√3 V_m/π = 1.35 V_L", "6f"]] },
        { id: "cond", type: "text", heading: "Conduction", body: "In a three-phase bridge, each diode conducts for 120° and a new pair takes over every 60°." },
      ],
      mcqs: [
        ["EASY", "A three-phase bridge rectifier on 50 Hz has a ripple frequency of", ["300 Hz", "150 Hz", "100 Hz", "50 Hz"], "A", "Six pulses per cycle.", "Ripple"],
        ["EASY", "A single-phase full-wave rectifier gives V_dc =", ["2V_m/π", "V_m/π", "V_m", "3V_m/π"], "A", "Average of |sin|.", "Single phase"],
        ["MEDIUM", "A three-phase bridge on a 415 V line gives about", ["560 V", "485 V", "586 V", "280 V"], "A", "1.35 × 415.", "Three phase"],
        ["MEDIUM", "A single-phase bridge on 230 V rms gives about", ["207 V", "230 V", "325 V", "104 V"], "A", "0.9 × 230.", "Single phase"],
        ["HARD", "A three-phase half-wave rectifier with 230 V phase voltage gives about", ["269 V", "311 V", "207 V", "538 V"], "A", "1.17 × 230.", "Three phase"],
        ["HARD", "Each diode of a three-phase bridge conducts for", ["120°", "60°", "180°", "90°"], "A", "Pairs change every 60°.", "Conduction"],
      ],
    },
    "Thyristor-controlled converters": {
      lesson: [
        { id: "vdc", type: "table", caption: "Average output (continuous current, firing angle α)", headers: ["Converter", "V_dc"], rows: [["1φ full converter", "(2V_m/π) cos α"], ["1φ semiconverter", "(V_m/π)(1 + cos α)"], ["3φ full converter", "(3√3 V_m/π) cos α = 1.35 V_L cos α"]] },
        { id: "inv", type: "text", heading: "Inversion", body: "With α > 90°, a full converter's average voltage reverses while current keeps its direction, so power flows from the DC side to the AC side. A semiconverter can't invert." },
        { id: "comm", type: "text", heading: "Commutation", body: "AC-fed converters use line (natural) commutation. DC-fed thyristor circuits need forced commutation: voltage-commutated (a charged capacitor reverse-biases the SCR) or current-commutated (a resonant pulse drives its current to zero)." },
        { id: "overlap", type: "formula", label: "Overlap drop (3φ bridge)", expression: "ΔV = 3 ω L_s I_d / π" },
      ],
      mcqs: [
        ["EASY", "A full converter with α > 90° works as", ["an inverter", "a rectifier", "a chopper", "a cycloconverter"], "A", "V_dc negative.", "Inversion"],
        ["EASY", "AC-fed phase-controlled converters use", ["line (natural) commutation", "forced commutation always", "gate turn-off", "no commutation"], "A", "Supply reverses the voltage.", "Commutation"],
        ["MEDIUM", "A 1φ full converter on 230 V at α = 60° gives about", ["103.5 V", "207 V", "155.3 V", "179 V"], "A", "0.9 × 230 × 0.5.", "Single phase"],
        ["MEDIUM", "A 1φ semiconverter on 230 V at α = 60° gives about", ["155.3 V", "103.5 V", "207 V", "51.8 V"], "A", "(325.3/π)(1.5).", "Semiconverter"],
        ["HARD", "A 3φ full converter on 415 V at α = 30° gives about", ["485 V", "560 V", "280 V", "420 V"], "A", "1.35 × 415 × 0.866.", "Three phase"],
        ["HARD", "A 3φ bridge with L_s = 1 mH at 50 Hz carrying 100 A loses about how much voltage to overlap?", ["30 V", "10 V", "94 V", "15 V"], "A", "3 × 314.16 × 10⁻³ × 100/π.", "Overlap"],
      ],
    },
    "Bidirectional AC–DC voltage source converters": {
      lesson: [
        { id: "what", type: "text", heading: "PWM rectifier (active front end)", body: "A voltage source converter behind line inductors acts as a boost rectifier. It draws near-sinusoidal current at any chosen power factor and lets power flow either way, which suits regenerative drives and grid-tied systems." },
        { id: "pq", type: "formula", label: "Power flow (per phase, reactance X)", expression: "P = V_s V_c sin δ / X", note: "Power flows from the leading to the lagging voltage; reactive power follows the magnitude difference." },
        { id: "vdc", type: "formula", label: "Minimum DC link (sine PWM, linear)", expression: "V_dc ≥ 2 V_LL,peak / √3" },
      ],
      mcqs: [
        ["EASY", "A VSC-based PWM rectifier allows power to flow", ["in both directions", "only from AC to DC", "only from DC to AC", "only at unity pf lagging"], "A", "Regeneration possible.", "Bidirectional"],
        ["EASY", "Its DC-link voltage must be", ["higher than the peak AC line voltage", "lower than the AC rms", "zero", "equal to the phase rms"], "A", "Boost operation.", "DC link"],
        ["MEDIUM", "Power flows from the AC supply into the converter when the converter's voltage", ["lags the supply voltage", "leads the supply voltage", "is in phase with it", "is zero"], "A", "From leading to lagging.", "Power flow"],
        ["MEDIUM", "Unity power factor operation is reached by controlling the converter voltage's", ["magnitude and angle", "frequency only", "DC current only", "harmonic content only"], "A", "Sets P and Q.", "Control"],
        ["HARD", "V_s = V_c = 230 V per phase, X = 2 Ω and δ = 10°. The power per phase is about", ["4.59 kW", "26.4 kW", "13.8 kW", "2.3 kW"], "A", "230² sin 10°/2.", "Power flow"],
        ["HARD", "On a 415 V line, a sine-PWM converter in the linear range needs a DC link of at least about", ["678 V", "587 V", "560 V", "830 V"], "A", "2 × 586.9/√3.", "DC link"],
      ],
    },
    "Line-current harmonics": {
      lesson: [
        { id: "1ph", type: "formula", label: "1φ converter with smooth I_d (square-wave current)", expression: "I_n = 4 I_d / (nπ√2) for odd n;  THD ≈ 48.3%" },
        { id: "3ph", type: "formula", label: "3φ six-pulse bridge", expression: "harmonics n = 6k ± 1 (5, 7, 11, 13 …) with I_n = I₁/n;  I₁ = (√6/π) I_d ≈ 0.78 I_d;  THD ≈ 31%" },
        { id: "pulse", type: "text", heading: "Pulse number", body: "A p-pulse converter produces line harmonics of order kp ± 1, so a 12-pulse converter starts at the 11th. The fundamental is displaced by α from the voltage." },
      ],
      mcqs: [
        ["EASY", "A six-pulse converter's line-current harmonics are of order", ["6k ± 1", "3k", "2k", "all odd n"], "A", "5, 7, 11, 13 …", "Six pulse"],
        ["EASY", "The lowest harmonic in a 12-pulse converter's line current is the", ["11th", "5th", "3rd", "13th"], "A", "12 − 1.", "Pulse number"],
        ["MEDIUM", "A 1φ converter carries a smooth 10 A DC. The fundamental line current is about", ["9.0 A rms", "10 A rms", "12.7 A rms", "7.8 A rms"], "A", "4 × 10/(π√2).", "Single phase"],
        ["MEDIUM", "In a six-pulse converter, the 5th harmonic is what fraction of the fundamental?", ["20%", "5%", "14.3%", "25%"], "A", "1/5.", "Six pulse"],
        ["HARD", "The THD of a square-wave line current is about", ["48.3%", "31.1%", "100%", "21%"], "A", "√(1/0.9² − 1).", "THD"],
        ["HARD", "A three-phase bridge with I_d = 100 A has a fundamental line current of about", ["78 A rms", "81.6 A rms", "90 A rms", "100 A rms"], "A", "(√6/π) × 100.", "Three phase"],
      ],
    },
    "Power factor and distortion factor of rectifiers": {
      lesson: [
        { id: "pf", type: "formula", label: "Power factor with harmonics", expression: "PF = (I₁/I_rms) × cos φ₁ = distortion factor × displacement factor;  DF = 1/√(1 + THD²)" },
        { id: "tab", type: "table", caption: "Converters (smooth I_d)", headers: ["Converter", "Distortion factor", "Displacement factor"], rows: [["1φ full", "0.9", "cos α"], ["3φ full", "3/π ≈ 0.955", "cos α"], ["1φ semi", "(2√2/π) cos(α/2) / √((π − α)/π)", "cos(α/2)"]] },
        { id: "ex", type: "example", title: "Worked example", question: "1φ full converter at α = 30°.", steps: ["PF = 0.9 × cos 30°."], answer: "≈ 0.78" },
      ],
      mcqs: [
        ["EASY", "With non-sinusoidal current, PF equals", ["distortion factor × displacement factor", "cos α only", "THD × cos φ", "I₁/I_d"], "A", "Both effects.", "Definition"],
        ["EASY", "The displacement factor of a full converter is", ["cos α", "cos(α/2)", "sin α", "1"], "A", "Fundamental lags by α.", "Displacement"],
        ["MEDIUM", "A 1φ full converter at α = 30° has a PF of about", ["0.78", "0.87", "0.9", "0.45"], "A", "0.9 × 0.866.", "Single phase"],
        ["MEDIUM", "A 3φ full converter at α = 0 has a PF of about", ["0.955", "0.9", "1", "0.827"], "A", "3/π.", "Three phase"],
        ["HARD", "A current with 48.3% THD has a distortion factor of about", ["0.9", "0.52", "0.955", "0.707"], "A", "1/√(1 + 0.233).", "Distortion factor"],
        ["HARD", "A 1φ semiconverter at α = 60° (smooth I_d) has a PF of about", ["0.827", "0.45", "0.78", "0.9"], "A", "DF 0.955 × cos 30°.", "Semiconverter"],
      ],
    },
    "Inverters and sinusoidal PWM": {
      lesson: [
        { id: "sq", type: "table", caption: "Square-wave fundamentals", headers: ["Inverter", "Fundamental rms"], rows: [["1φ half bridge", "0.45 V_dc"], ["1φ full bridge", "0.9 V_dc"], ["3φ 180° mode, line", "0.78 V_dc"]] },
        { id: "spwm", type: "formula", label: "Sine PWM", expression: "m_a = V_control/V_tri;  phase fundamental peak = m_a V_dc/2 (linear for m_a ≤ 1);  carrier f = m_f × f₁" },
        { id: "qs", type: "text", heading: "Quasi-square wave", body: "With pulse width d per half-cycle, the n-th harmonic is ∝ sin(nd/2). d = 120° removes the third harmonic." },
        { id: "csi", type: "text", heading: "VSI vs CSI", body: "A VSI has a stiff DC voltage (capacitor) and needs anti-parallel diodes; a CSI has a stiff DC current (inductor)." },
      ],
      mcqs: [
        ["EASY", "A voltage source inverter is fed from a stiff", ["DC voltage (capacitor)", "DC current (inductor)", "AC voltage", "battery current source"], "A", "Defines the output voltage.", "VSI"],
        ["EASY", "Sine PWM is linear for", ["m_a ≤ 1", "m_a > 1", "m_f < 1", "any m_a"], "A", "Beyond that: overmodulation.", "SPWM"],
        ["MEDIUM", "A 1φ full-bridge square-wave inverter on 220 V DC gives a fundamental of about", ["198 V rms", "220 V rms", "99 V rms", "280 V rms"], "A", "0.9 × 220.", "Square wave"],
        ["MEDIUM", "A 3φ sine-PWM inverter with V_dc = 600 V and m_a = 0.8 gives a fundamental line voltage of about", ["294 V rms", "240 V rms", "416 V rms", "170 V rms"], "A", "Phase peak 240 V; × √3/√2.", "SPWM"],
        ["HARD", "In a quasi-square wave inverter, the third harmonic is removed by a pulse width of", ["120°", "60°", "90°", "150°"], "A", "sin(3d/2) = 0.", "Harmonic elimination"],
        ["HARD", "With m_f = 21 at 50 Hz, the carrier frequency is", ["1050 Hz", "2100 Hz", "21 Hz", "525 Hz"], "A", "21 × 50.", "SPWM"],
      ],
    },
  },
};
