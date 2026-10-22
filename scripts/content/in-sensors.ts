// IN · Measurements (topics not shared with EE), Sensors and Industrial Instrumentation, and Instrument Networks
// and Optical Instrumentation: lessons and practice MCQs (original content).
// Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const IN_SENSORS: Record<string, Record<string, TopicContent>> = {
  "Electrical and Electronic Measurements": {
    "SI units and standards": {
      lesson: [
        { id: "base", type: "text", heading: "SI base units", body: "Seven base units: metre, kilogram, second, ampere, kelvin, mole and candela. Since 2019 all are defined by fixing constants (h, e, k, N_A, c, Δν_Cs, K_cd); the second uses the caesium-133 transition at 9 192 631 770 Hz." },
        { id: "derived", type: "formula", label: "Derived units", expression: "V = kg·m²·s⁻³·A⁻¹;  Ω = kg·m²·s⁻³·A⁻²" },
        { id: "std", type: "table", caption: "Electrical standards", headers: ["Quantity", "Standard"], rows: [["Voltage", "Josephson junction: V = n f/K_J, K_J = 2e/h ≈ 483 597.8 GHz/V"], ["Resistance", "Quantum Hall: R_K = h/e² ≈ 25 812.807 Ω"], ["Frequency, time", "Caesium clock"]] },
      ],
      mcqs: [
        ["EASY", "The SI has how many base units?", ["7", "6", "5", "10"], "A", "m, kg, s, A, K, mol, cd.", "Base units"],
        ["EASY", "The SI second is defined using", ["a caesium-133 transition", "Earth's rotation", "a quartz crystal", "a pendulum"], "A", "Atomic clock.", "Time"],
        ["MEDIUM", "In base units, the volt is", ["kg·m²·s⁻³·A⁻¹", "kg·m·s⁻²·A⁻¹", "kg·m²·s⁻²·A", "A·s"], "A", "Watt per ampere.", "Derived units"],
        ["MEDIUM", "The von Klitzing constant used as the resistance standard is about", ["25 812.8 Ω", "1 Ω", "376.7 Ω", "12 906 Ω"], "A", "h/e².", "Resistance standard"],
        ["HARD", "A Josephson junction irradiated at 483.6 GHz (first step) gives about", ["1 mV", "1 V", "1 µV", "2 mV"], "A", "f/K_J.", "Voltage standard"],
        ["HARD", "One period of the caesium frequency is about", ["108.8 ps", "1.09 ns", "10.9 ps", "9.19 ns"], "A", "1/9.192 GHz.", "Time"],
      ],
    },
    "Uncertainty and weighted regression": {
      lesson: [
        { id: "types", type: "table", caption: "Evaluating uncertainty (GUM)", headers: ["Type", "Basis", "Standard uncertainty"], rows: [["A", "Statistics of repeated readings", "s/√n"], ["B", "Other information (specs, certificates)", "Rectangular ±a: a/√3"]] },
        { id: "comb", type: "formula", label: "Combining and expanding", expression: "u_c = √Σ (cᵢ uᵢ)²;  U = k u_c (k = 2 ≈ 95% confidence)" },
        { id: "wm", type: "formula", label: "Weighted mean", expression: "x̄_w = Σ wᵢ xᵢ / Σ wᵢ,  wᵢ = 1/σᵢ²;  σ_w = 1/√Σ wᵢ", note: "Weighted least squares minimises Σ wᵢ(yᵢ − ŷᵢ)²." },
      ],
      mcqs: [
        ["EASY", "Type A evaluation of uncertainty is based on", ["statistical analysis of repeated readings", "manufacturer's specifications", "calibration certificates only", "expert guesses"], "A", "GUM.", "Types"],
        ["EASY", "A coverage factor of k = 2 corresponds to about", ["95% confidence", "68% confidence", "99.7% confidence", "50% confidence"], "A", "Normal distribution.", "Expanded uncertainty"],
        ["MEDIUM", "16 readings with s = 0.2 give a standard uncertainty of the mean of", ["0.05", "0.2", "0.0125", "0.8"], "A", "0.2/4.", "Type A"],
        ["MEDIUM", "A rectangular tolerance of ±0.1 gives a standard uncertainty of about", ["0.058", "0.1", "0.05", "0.033"], "A", "0.1/√3.", "Type B"],
        ["HARD", "Combining 0.05 and 0.0577 and expanding with k = 2 gives about", ["0.153", "0.108", "0.076", "0.215"], "A", "2√(0.0025 + 0.00333).", "Combined"],
        ["HARD", "10.0 ± 0.1 and 10.3 ± 0.2 have a weighted mean of about", ["10.06", "10.15", "10.2", "10.0"], "A", "Weights 100 and 25.", "Weighted mean"],
      ],
    },
    "Q-meter and megohm measurement": {
      lesson: [
        { id: "q", type: "text", heading: "Q-meter", body: "A coil is tuned to series resonance with a calibrated capacitor; Q = V_C/V_in. L = 1/(ω²C). Distributed capacitance: if resonance needs C₁ at f₁ and C₂ at 2f₁, C_d = (C₁ − 4C₂)/3." },
        { id: "meg", type: "formula", label: "Loss-of-charge method", expression: "R = t / (C ln(V₀/V))" },
        { id: "guard", type: "text", heading: "Guarding", body: "In megohm measurements a guard terminal diverts surface leakage current around the meter, so only volume resistance is measured." },
      ],
      mcqs: [
        ["EASY", "A Q-meter works on the principle of", ["series resonance", "parallel resonance", "bridge balance", "Hall effect"], "A", "Voltage magnification.", "Q-meter"],
        ["EASY", "In megohm measurements, the guard terminal", ["bypasses surface leakage current", "adds resistance", "measures capacitance", "grounds the sample"], "A", "Volume resistance only.", "Guarding"],
        ["MEDIUM", "0.1 V applied produces 25 V across the tuning capacitor. Q is", ["250", "25", "2.5", "2500"], "A", "V_C/V.", "Q-meter"],
        ["MEDIUM", "Resonance at 1 MHz with C = 100 pF implies L of about", ["253 µH", "25.3 µH", "2.53 mH", "100 µH"], "A", "1/(ω²C).", "Inductance"],
        ["HARD", "Resonance needs 460 pF at f₁ and 100 pF at 2f₁. The distributed capacitance is", ["20 pF", "60 pF", "120 pF", "10 pF"], "A", "(460 − 400)/3.", "Distributed capacitance"],
        ["HARD", "A 1 µF capacitor discharges through R from 100 V to 50 V in 60 s. R is about", ["86.6 MΩ", "60 MΩ", "43.3 MΩ", "120 MΩ"], "A", "60/(10⁻⁶ ln 2).", "Loss of charge"],
      ],
    },
    "Current probes and true RMS meters": {
      lesson: [
        { id: "probes", type: "table", caption: "Current probes", headers: ["Probe", "Measures"], rows: [["Clamp-on CT", "AC only"], ["Hall-effect clamp", "AC and DC"], ["Rogowski coil", "AC; output ∝ di/dt, needs an integrator"]] },
        { id: "rms", type: "text", heading: "True RMS vs average responding", body: "Average-responding meters measure the rectified average and multiply by 1.11 (the sine form factor), so they read wrongly on non-sinusoids. True RMS meters compute √(mean of v²). Crest factor = peak/rms (√2 for a sine)." },
      ],
      mcqs: [
        ["EASY", "A clamp meter that measures DC current uses", ["a Hall-effect sensor", "a current transformer", "a Rogowski coil", "a shunt in the clamp"], "A", "Senses static flux.", "Probes"],
        ["EASY", "A Rogowski coil's output is proportional to", ["di/dt", "i", "∫i dt", "i²"], "A", "Air-cored mutual inductance.", "Probes"],
        ["MEDIUM", "An average-responding meter on a ±10 V square wave displays", ["11.1 V", "10 V", "7.07 V", "6.37 V"], "A", "Average 10 × 1.11.", "Form factor"],
        ["MEDIUM", "The crest factor of a sine wave is", ["1.414", "1.11", "1", "1.73"], "A", "Peak/rms.", "Crest factor"],
        ["HARD", "An average-responding meter on a 10 V-peak triangle wave reads with an error of about", ["−3.8%", "+11%", "0%", "−10%"], "A", "Shows 5.55 V; true rms 5.77 V.", "Form factor"],
        ["HARD", "A Rogowski coil with M = 1 µH around 100 A rms at 50 Hz gives a peak output of about", ["44.4 mV", "31.4 mV", "4.44 mV", "0.44 V"], "A", "M × 2π × 50 × 141.4.", "Rogowski"],
      ],
    },
    "Digital energy meters": {
      lesson: [
        { id: "how", type: "text", heading: "How they work", body: "Voltage and current are sampled synchronously by ADCs; a DSP multiplies them sample by sample and accumulates energy E = Σ v i Δt. Output pulses (an LED) at the meter constant, e.g. 3200 imp/kWh, allow calibration." },
        { id: "f", type: "formula", label: "Power from pulses", expression: "P (kW) = 3600 / (constant × seconds per pulse);  average of v·i = V_rms I_rms cos φ" },
      ],
      mcqs: [
        ["EASY", "A digital energy meter finds energy by", ["sampling v and i, multiplying and accumulating", "spinning a disc", "measuring peak current only", "integrating voltage only"], "A", "Digital signal processing.", "Principle"],
        ["EASY", "A meter constant of 3200 imp/kWh means", ["3200 pulses per kWh", "3200 kWh per pulse", "3200 W", "3200 pulses per hour"], "A", "Calibration output.", "Meter constant"],
        ["MEDIUM", "A 2 kW load for 30 min on a 3200 imp/kWh meter produces", ["3200 pulses", "1600 pulses", "6400 pulses", "800 pulses"], "A", "1 kWh.", "Meter constant"],
        ["MEDIUM", "1600 pulses in 15 min (3200 imp/kWh) means a load of", ["2 kW", "0.5 kW", "1 kW", "4 kW"], "A", "0.5 kWh in 0.25 h.", "Meter constant"],
        ["HARD", "Sampled 230 V rms and 10 A rms with current lagging 30° average to a power of about", ["1992 W", "2300 W", "1150 W", "1328 W"], "A", "2300 cos 30°.", "Power"],
        ["HARD", "A 3200 imp/kWh meter blinks every 2 s. The load is about", ["0.56 kW", "1.6 kW", "0.28 kW", "1.12 kW"], "A", "3600/(2 × 3200).", "Pulses"],
      ],
    },
    "Spectrum analyzers": {
      lesson: [
        { id: "types", type: "text", heading: "Types", body: "Swept (superheterodyne) analysers sweep a narrow resolution filter across the span; FFT analysers compute the spectrum of sampled blocks. Resolution bandwidth (RBW) sets how close two tones can be resolved." },
        { id: "rel", type: "formula", label: "Rules of thumb", expression: "noise floor ∝ 10 log(RBW);  sweep time ∝ span/RBW²;  dBm = 10 log(P/1 mW)" },
        { id: "thd", type: "formula", label: "Harmonic distortion", expression: "THD = √(Σ Pₙ)/√P₁ (convert dBc to power ratios)" },
      ],
      mcqs: [
        ["EASY", "The resolution bandwidth of a spectrum analyser determines its", ["frequency resolution", "maximum input power", "display brightness", "input impedance"], "A", "Narrow RBW separates close tones.", "RBW"],
        ["EASY", "dBm is referenced to", ["1 mW", "1 W", "1 µW", "1 V"], "A", "Power ratio.", "Units"],
        ["MEDIUM", "10 mW is", ["10 dBm", "1 dBm", "20 dBm", "0 dBm"], "A", "10 log 10.", "Units"],
        ["MEDIUM", "Reducing RBW from 10 kHz to 1 kHz lowers the displayed noise floor by", ["10 dB", "20 dB", "3 dB", "1 dB"], "A", "10 log 10.", "Noise floor"],
        ["HARD", "Halving the RBW (same span) multiplies the sweep time by about", ["4", "2", "0.5", "8"], "A", "∝ 1/RBW².", "Sweep time"],
        ["HARD", "A 0 dBm fundamental with 2nd and 3rd harmonics at −40 dBm each has a THD of about", ["1.41%", "1%", "2%", "0.01%"], "A", "√(10⁻⁴ + 10⁻⁴).", "Distortion"],
      ],
    },
  },

  "Sensors and Signal Conditioning": {
    "Resistive sensors": {
      lesson: [
        { id: "gf", type: "formula", label: "Strain gauge", expression: "GF = (ΔR/R)/ε  (≈ 2 for metal foil)" },
        { id: "bridge", type: "formula", label: "Bridge output (small strain, excitation V)", expression: "quarter: V GF ε/4;  half: V GF ε/2;  full: V GF ε" },
        { id: "notes", type: "text", heading: "Practical points", body: "A dummy gauge in the adjacent arm compensates temperature. A potentiometer displacement sensor loaded by R_m gives V_o/V = x/(1 + (R_p/R_m) x(1 − x)), so a high meter resistance is needed." },
      ],
      mcqs: [
        ["EASY", "A metal-foil strain gauge has a gauge factor of about", ["2", "100", "0.5", "20"], "A", "Mostly geometric.", "Gauge factor"],
        ["EASY", "A dummy gauge in a bridge is used for", ["temperature compensation", "higher gain", "measuring torque", "reducing excitation"], "A", "Cancels thermal resistance change.", "Compensation"],
        ["MEDIUM", "A 120 Ω gauge (GF = 2) under 500 µε changes by", ["0.12 Ω", "1.2 Ω", "0.06 Ω", "0.012 Ω"], "A", "120 × 0.001.", "Gauge factor"],
        ["MEDIUM", "A quarter bridge at 5 V with GF = 2 and 500 µε gives", ["1.25 mV", "5 mV", "2.5 mV", "0.625 mV"], "A", "5 × 2 × 500 × 10⁻⁶/4.", "Bridge"],
        ["HARD", "The same strain on a full bridge gives", ["5 mV", "1.25 mV", "2.5 mV", "10 mV"], "A", "Four active arms.", "Bridge"],
        ["HARD", "A 1 kΩ potentiometer read by a 10 kΩ meter at half travel has a loading error of about", ["−2.4%", "−10%", "−0.5%", "+2.4%"], "A", "0.5/1.025 = 0.488.", "Loading"],
      ],
    },
    "Capacitive and inductive sensors": {
      lesson: [
        { id: "cap", type: "formula", label: "Capacitive", expression: "C = εA/d;  dC/dd = −εA/d² (non-linear); differential arrangements linearise" },
        { id: "lvdt", type: "text", heading: "LVDT", body: "A primary coil and two opposed secondaries: output voltage is proportional to core displacement over the linear range, with a 180° phase reversal through the null, so a phase-sensitive demodulator gives direction. Ideally zero output at null (a small residual remains)." },
        { id: "eddy", type: "text", heading: "Other inductive sensors", body: "Variable-reluctance pickups and eddy-current proximity probes sense displacement of metal targets without contact." },
      ],
      mcqs: [
        ["EASY", "At its null position, an ideal LVDT outputs", ["zero", "maximum voltage", "the excitation voltage", "DC"], "A", "Secondaries cancel.", "LVDT"],
        ["EASY", "A differential capacitive sensor mainly improves", ["linearity", "cost", "size", "temperature range"], "A", "Opposing changes.", "Capacitive"],
        ["MEDIUM", "Plates of 1 cm² separated by 0.1 mm of air have a capacitance of about", ["8.85 pF", "88.5 pF", "0.885 pF", "885 pF"], "A", "ε₀A/d.", "Capacitive"],
        ["MEDIUM", "Closing that gap from 0.10 to 0.09 mm raises C by about", ["11.1%", "10%", "9.1%", "1%"], "A", "0.10/0.09.", "Non-linearity"],
        ["HARD", "An LVDT with sensitivity 50 mV/mm reads 0.4 V. The displacement is", ["8 mm", "0.8 mm", "20 mm", "2 mm"], "A", "400/50.", "LVDT"],
        ["HARD", "LVDT direction is recovered from", ["the phase of the output relative to excitation", "the output amplitude alone", "the DC offset", "the frequency"], "A", "180° flip at null.", "LVDT"],
      ],
    },
    "Piezoelectric, electromagnetic and Hall-effect sensors": {
      lesson: [
        { id: "piezo", type: "formula", label: "Piezoelectric", expression: "q = d F;  V = q/C;  charge amplifier V_o = −q/C_f;  low cut-off f_L = 1/(2π R_f C_f)", note: "Quartz d ≈ 2.3 pC/N; PZT ≈ 300 pC/N. Charge leaks away, so static forces can't be measured." },
        { id: "hall", type: "formula", label: "Hall effect", expression: "V_H = B I / (n q t)" },
        { id: "em", type: "text", heading: "Electromagnetic sensors", body: "Tachogenerators and moving-coil velocity pickups induce e = Blv (or e ∝ ω), giving output proportional to speed." },
      ],
      mcqs: [
        ["EASY", "Piezoelectric sensors are unsuitable for", ["static force", "vibration", "shock", "dynamic pressure"], "A", "Charge leaks.", "Piezoelectric"],
        ["EASY", "The Hall voltage is proportional to", ["B × I", "B/I", "B only", "I only"], "A", "Lorentz force on carriers.", "Hall effect"],
        ["MEDIUM", "Quartz (d = 2.3 pC/N) under 100 N with 1000 pF total capacitance gives", ["0.23 V", "2.3 V", "23 mV", "230 V"], "A", "230 pC/1 nF.", "Piezoelectric"],
        ["MEDIUM", "230 pC into a charge amplifier with C_f = 100 pF gives", ["−2.3 V", "−0.23 V", "−23 V", "−230 mV"], "A", "−q/C_f.", "Charge amplifier"],
        ["HARD", "B = 0.5 T, I = 10 mA, n = 10²² m⁻³ and t = 1 mm give a Hall voltage of about", ["3.1 mV", "31 mV", "0.31 mV", "0.31 V"], "A", "0.005/(1.6 × 10⁻³ × 10³).", "Hall effect"],
        ["HARD", "A charge amplifier with R_f = 1 GΩ and C_f = 100 pF has a low cut-off of about", ["1.6 Hz", "16 Hz", "0.16 Hz", "160 Hz"], "A", "1/(2π × 0.1 s).", "Charge amplifier"],
      ],
    },
  },

  "Industrial Instrumentation": {
    "Displacement, velocity and acceleration": {
      lesson: [
        { id: "seis", type: "formula", label: "Seismic sensor (r = ω/ωₙ)", expression: "relative/absolute displacement = r²/√((1 − r²)² + (2ζr)²)" },
        { id: "use", type: "table", caption: "Choosing ωₙ", headers: ["Sensor", "Design"], rows: [["Accelerometer", "ωₙ ≫ ω: x_rel = a/ωₙ²"], ["Vibrometer (displacement)", "ωₙ ≪ ω: x_rel ≈ x"]] },
        { id: "other", type: "text", heading: "Other sensors", body: "LVDTs, potentiometers and encoders for displacement; tachogenerators (e.g. 5 V per 1000 rpm) and encoders for speed. ζ ≈ 0.7 flattens the accelerometer response." },
      ],
      mcqs: [
        ["EASY", "An accelerometer's natural frequency should be", ["much higher than the measured frequency", "much lower", "equal to it", "zero"], "A", "Below resonance.", "Accelerometer"],
        ["EASY", "A seismic vibrometer (displacement pickup) has a natural frequency", ["much lower than the measured frequency", "much higher", "equal", "infinite"], "A", "Mass stays still.", "Vibrometer"],
        ["MEDIUM", "An accelerometer with f_n = 1 kHz under 10g (98.1 m/s²) deflects about", ["2.5 µm", "25 µm", "0.25 µm", "98 µm"], "A", "a/ωₙ².", "Accelerometer"],
        ["MEDIUM", "An undamped seismic pickup at r = 3 reads displacement with ratio", ["1.125", "1", "0.89", "9"], "A", "9/8.", "Vibrometer"],
        ["HARD", "An accelerometer with ζ = 0.7 at r = 0.2 has an amplitude error of about", ["0%", "4%", "−10%", "20%"], "A", "√(0.9216 + 0.0784) = 1.", "Damping"],
        ["HARD", "A 5 V per 1000 rpm tachogenerator at 2400 rpm gives", ["12 V", "5 V", "2.4 V", "24 V"], "A", "5 × 2.4.", "Tachogenerator"],
      ],
    },
    "Force, torque, vibration and shock": {
      lesson: [
        { id: "load", type: "text", heading: "Force", body: "Strain-gauge load cells and proving rings: ε = F/(AE)." },
        { id: "torque", type: "formula", label: "Torque on a shaft", expression: "τ = 16T/(πd³);  gauges at ±45° read ε = τ/(2G)" },
        { id: "vib", type: "formula", label: "Vibration", expression: "velocity = ωX;  acceleration = ω²X", note: "Shock needs accelerometers with very high natural frequency and range." },
      ],
      mcqs: [
        ["EASY", "Strain gauges for shaft torque are mounted at", ["45° to the axis", "along the axis", "90° to the axis", "on the bearing"], "A", "Principal strains.", "Torque"],
        ["EASY", "Most load cells use", ["strain gauges", "thermocouples", "Hall sensors", "photodiodes"], "A", "Elastic element.", "Force"],
        ["MEDIUM", "0.1 mm vibration at 50 Hz has a peak velocity of about", ["31.4 mm/s", "5 mm/s", "314 mm/s", "3.14 mm/s"], "A", "2π × 50 × 0.1.", "Vibration"],
        ["MEDIUM", "A 50 mm shaft carrying 500 N·m has a surface shear stress of about", ["20.4 MPa", "40.7 MPa", "10.2 MPa", "2 MPa"], "A", "16T/(πd³).", "Torque"],
        ["HARD", "With G = 80 GPa, the 45° gauges on that shaft read about", ["127 µε", "255 µε", "64 µε", "20 µε"], "A", "τ/(2G).", "Torque"],
        ["HARD", "A steel column (A = 10⁻⁴ m², E = 200 GPa) under 10 kN strains by", ["500 µε", "50 µε", "5000 µε", "200 µε"], "A", "F/(AE).", "Force"],
      ],
    },
    "Pressure measurement": {
      lesson: [
        { id: "units", type: "text", heading: "Units", body: "1 bar = 10⁵ Pa; 1 atm = 101.325 kPa = 760 torr; 1 torr ≈ 133.3 Pa; 10 m of water ≈ 98.1 kPa." },
        { id: "gauges", type: "table", caption: "Gauges", headers: ["Range", "Gauge", "Principle"], rows: [["General", "Manometer, Bourdon tube, diaphragm, bellows", "Hydrostatic / elastic"], ["Vacuum", "McLeod", "Boyle's law compression"], ["Vacuum", "Pirani, thermocouple gauge", "Thermal conductivity"], ["High vacuum", "Ionisation gauge", "Ion current"], ["Very high pressure", "Bridgman", "Manganin resistance change"]] },
        { id: "mcleod", type: "formula", label: "McLeod gauge (h in mm Hg)", expression: "p ≈ a h²/V" },
      ],
      mcqs: [
        ["EASY", "A McLeod gauge works on", ["Boyle's law", "thermal conductivity", "ionisation", "piezoelectricity"], "A", "Compresses a gas sample.", "Vacuum"],
        ["EASY", "A Pirani gauge senses pressure through", ["the gas's thermal conductivity", "Boyle's law", "a Bourdon tube", "ion current"], "A", "Heated wire.", "Vacuum"],
        ["MEDIUM", "A 10 m water column exerts about", ["98.1 kPa", "9.81 kPa", "981 kPa", "1 MPa"], "A", "ρgh.", "Units"],
        ["MEDIUM", "760 torr is about", ["101.3 kPa", "100 kPa", "76 kPa", "133 kPa"], "A", "1 atm.", "Units"],
        ["HARD", "A McLeod gauge with V = 10⁵ mm³, capillary area 1 mm² and h = 20 mm reads about", ["4 × 10⁻³ torr", "4 × 10⁻² torr", "2 × 10⁻⁴ torr", "0.4 torr"], "A", "1 × 400/10⁵ mm Hg.", "McLeod"],
        ["HARD", "Very high pressures are measured by the Bridgman gauge using", ["manganin wire resistance", "thermal conductivity", "a Bourdon tube", "ionisation"], "A", "Resistance rises with pressure.", "High pressure"],
      ],
    },
    "Flow measurement": {
      lesson: [
        { id: "types", type: "table", caption: "Flowmeters", headers: ["Type", "Relation"], rows: [["Variable head (orifice, venturi, nozzle)", "Q ∝ √Δp"], ["Variable area (rotameter)", "Float position ∝ flow"], ["Electromagnetic", "e = B D v (conductive liquids)"], ["Ultrasonic transit time", "Δt = 2Lv cos θ/c²"], ["Turbine", "Q = f/K (K = pulses per litre)"]] },
      ],
      mcqs: [
        ["EASY", "An electromagnetic flowmeter needs the liquid to be", ["electrically conductive", "transparent", "non-conductive", "gaseous"], "A", "Faraday's law.", "Electromagnetic"],
        ["EASY", "A rotameter is a", ["variable-area flowmeter", "variable-head flowmeter", "turbine meter", "vortex meter"], "A", "Float rises in a taper.", "Rotameter"],
        ["MEDIUM", "Quadrupling the differential pressure across an orifice changes the flow by a factor of", ["2", "4", "16", "1.41"], "A", "Q ∝ √Δp.", "Variable head"],
        ["MEDIUM", "B = 0.1 T, D = 0.1 m and v = 2 m/s give an electromagnetic flowmeter EMF of", ["20 mV", "2 mV", "0.2 V", "200 mV"], "A", "BDv.", "Electromagnetic"],
        ["HARD", "A turbine meter with K = 50 pulses/L outputs 200 Hz. The flow is", ["4 L/s", "0.25 L/s", "10 L/s", "40 L/s"], "A", "200/50.", "Turbine"],
        ["HARD", "Transit-time path 0.2 m at 45°, v = 2 m/s, c = 1500 m/s give a time difference of about", ["251 ns", "2.5 µs", "25 ns", "125 ns"], "A", "2 × 0.2 × 2 × 0.707/1500².", "Ultrasonic"],
      ],
    },
    "Temperature measurement": {
      lesson: [
        { id: "tc", type: "text", heading: "Thermocouples", body: "EMF depends on the hot–cold junction difference (Seebeck); a K type gives about 41 µV/°C. Cold-junction compensation adds the reference junction's EMF back." },
        { id: "rtd", type: "formula", label: "RTD and thermistor", expression: "Pt100: R = 100(1 + 0.00385T);  NTC: R = R₀ exp(β(1/T − 1/T₀)) (T in K)" },
        { id: "wires", type: "table", caption: "RTD wiring", headers: ["Wiring", "Lead resistance"], rows: [["2-wire", "Adds directly (error)"], ["3-wire", "Compensated in a bridge"], ["4-wire", "Eliminated (separate sense leads)"]] },
        { id: "other", type: "text", heading: "Other sensors", body: "Radiation pyrometers use Stefan–Boltzmann (∝ T⁴); bolometers sense absorbed radiation as resistance change; IC sensors such as LM35 give 10 mV/°C." },
      ],
      mcqs: [
        ["EASY", "A 4-wire RTD connection eliminates", ["lead-wire resistance", "self-heating", "non-linearity", "cold-junction error"], "A", "Separate current and sense leads.", "RTD"],
        ["EASY", "Thermocouple circuits need", ["cold-junction compensation", "a bridge", "an AC excitation", "a reference RTD only"], "A", "EMF depends on both junctions.", "Thermocouples"],
        ["MEDIUM", "A Pt100 RTD at 100 °C reads", ["138.5 Ω", "100 Ω", "110 Ω", "385 Ω"], "A", "100(1 + 0.385).", "RTD"],
        ["MEDIUM", "A K thermocouple (41 µV/°C) with junctions at 300 °C and 25 °C gives", ["11.3 mV", "12.3 mV", "1.0 mV", "8.2 mV"], "A", "41 × 275 µV.", "Thermocouples"],
        ["HARD", "An NTC with R₂₅ = 10 kΩ and β = 3950 K at 50 °C reads about", ["3.6 kΩ", "5 kΩ", "1.8 kΩ", "27 kΩ"], "A", "10 exp(3950(1/323.15 − 1/298.15)).", "Thermistor"],
        ["HARD", "A 2-wire Pt100 with 2 Ω of total lead resistance reads high by about", ["5.2 °C", "2 °C", "0.5 °C", "10 °C"], "A", "2/0.385.", "RTD"],
      ],
    },
    "Liquid level measurement": {
      lesson: [
        { id: "methods", type: "table", caption: "Methods", headers: ["Method", "Principle"], rows: [["Float, displacer", "Buoyancy"], ["Hydrostatic (DP, bubbler)", "h = Δp/(ρg)"], ["Capacitance probe", "C rises as liquid (ε_r > 1) replaces air"], ["Ultrasonic, radar", "Time of flight: distance = ct/2"], ["Radioactive", "Absorption; non-contact for hostile fluids"]] },
        { id: "ex", type: "example", title: "Ultrasonic", question: "Sensor on top of a 5 m tank; echo after 20 ms in air (c = 343 m/s).", steps: ["Distance = 343 × 0.02/2 = 3.43 m."], answer: "Level ≈ 1.57 m" },
      ],
      mcqs: [
        ["EASY", "Hydrostatic level gauges use", ["h = Δp/(ρg)", "h = ct/2", "h = C/ε", "h = F/k"], "A", "Pressure at the base.", "Hydrostatic"],
        ["EASY", "Ultrasonic level gauges measure", ["echo time of flight", "buoyancy", "capacitance", "resistance"], "A", "Distance = ct/2.", "Ultrasonic"],
        ["MEDIUM", "A water column giving Δp = 19.62 kPa is", ["2 m", "1 m", "4 m", "0.2 m"], "A", "19 620/(1000 × 9.81).", "Hydrostatic"],
        ["MEDIUM", "Oil (SG 0.8) giving Δp = 15.7 kPa is about", ["2.0 m", "1.6 m", "2.5 m", "1.28 m"], "A", "15 700/(800 × 9.81).", "Hydrostatic"],
        ["HARD", "A top-mounted ultrasonic sensor on a 5 m tank hears an echo after 20 ms (c = 343 m/s). The level is about", ["1.57 m", "3.43 m", "6.86 m", "1.72 m"], "A", "5 − 3.43.", "Ultrasonic"],
        ["HARD", "A capacitance level probe's capacitance rises with level because", ["the liquid's permittivity exceeds air's", "the liquid conducts heat", "the tank shrinks", "the liquid's density is high"], "A", "Dielectric replaces air.", "Capacitance"],
      ],
    },
    "Conductivity and viscosity measurement": {
      lesson: [
        { id: "cond", type: "formula", label: "Conductivity", expression: "κ = G × cell constant (L/A);  temperature compensation ≈ 2%/°C to 25 °C" },
        { id: "visc", type: "formula", label: "Viscometers", expression: "falling sphere: µ = 2r²(ρ_s − ρ)g/(9v);  capillary (Hagen–Poiseuille): Q = πr⁴Δp/(8µL)" },
        { id: "rot", type: "text", heading: "Rotational viscometers", body: "A spindle or cylinder rotates in the fluid; the measured torque at a known speed gives viscosity, and also suits non-Newtonian fluids." },
      ],
      mcqs: [
        ["EASY", "Conductivity is conductance multiplied by", ["the cell constant", "the temperature", "the area", "the voltage"], "A", "L/A.", "Conductivity"],
        ["EASY", "A falling-sphere viscometer relies on", ["Stokes' law", "Bernoulli's equation", "Boyle's law", "Ohm's law"], "A", "Terminal velocity.", "Viscosity"],
        ["MEDIUM", "A cell constant of 1 cm⁻¹ and conductance 1.41 mS give a conductivity of", ["1.41 mS/cm", "14.1 mS/cm", "0.141 mS/cm", "1.41 S/cm"], "A", "G × K.", "Conductivity"],
        ["MEDIUM", "1.5 mS/cm at 30 °C, compensated to 25 °C at 2%/°C, is about", ["1.36 mS/cm", "1.65 mS/cm", "1.5 mS/cm", "1.2 mS/cm"], "A", "1.5/1.1.", "Compensation"],
        ["HARD", "A 1 mm-radius steel ball (7800 kg/m³) falls at 0.05 m/s in glycerine (1260 kg/m³). µ is about", ["0.285 Pa·s", "2.85 Pa·s", "0.0285 Pa·s", "1.4 Pa·s"], "A", "2 × 10⁻⁶ × 6540 × 9.81/0.45.", "Falling sphere"],
        ["HARD", "Halving a capillary's radius (same Δp, µ, L) cuts the flow to", ["1/16", "1/4", "1/2", "1/8"], "A", "Q ∝ r⁴.", "Capillary"],
      ],
    },
  },

  "Instrument Networks and Optical Instrumentation": {
    "Multiplexing: FDM and TDM": {
      lesson: [
        { id: "fdm", type: "formula", label: "FDM bandwidth", expression: "B_total = N B + (N − 1) B_guard" },
        { id: "tdm", type: "formula", label: "TDM bit rate", expression: "rate = (bits per frame) × frames/s" },
        { id: "std", type: "table", caption: "Digital hierarchies", headers: ["System", "Rate"], rows: [["T1", "24 × 8 + 1 = 193 bits × 8000 = 1.544 Mbps"], ["E1", "32 × 8 bits × 8000 = 2.048 Mbps"]] },
      ],
      mcqs: [
        ["EASY", "FDM separates channels by", ["frequency", "time slot", "code", "space"], "A", "Each in its own band.", "FDM"],
        ["EASY", "TDM gives each channel", ["a time slot", "a frequency band", "a separate cable", "a code"], "A", "Interleaved samples.", "TDM"],
        ["MEDIUM", "Ten 4 kHz channels with 1 kHz guard bands need", ["49 kHz", "50 kHz", "40 kHz", "45 kHz"], "A", "40 + 9.", "FDM"],
        ["MEDIUM", "A T1 line carries", ["1.544 Mbps", "2.048 Mbps", "64 kbps", "1.536 Mbps"], "A", "193 × 8000.", "TDM"],
        ["HARD", "An E1 line carries", ["2.048 Mbps", "1.544 Mbps", "1.92 Mbps", "8.448 Mbps"], "A", "256 × 8000.", "TDM"],
        ["HARD", "Eight 8-bit channels sampled at 8 kHz plus one framing bit per frame need", ["520 kbps", "512 kbps", "64 kbps", "576 kbps"], "A", "65 × 8000.", "TDM"],
      ],
    },
    "4–20 mA transmitters and sensor networks": {
      lesson: [
        { id: "loop", type: "formula", label: "Current loop", expression: "I = 4 + 16 (x − x_min)/(x_max − x_min) mA;  250 Ω gives 1–5 V" },
        { id: "why", type: "text", heading: "Why 4–20 mA", body: "Current is immune to lead resistance; the 4 mA 'live zero' powers two-wire transmitters and reveals a broken wire (0 mA). HART superimposes FSK (1200/2200 Hz) digital data on the loop; fieldbuses, Modbus and wireless sensor networks carry many signals digitally." },
        { id: "res", type: "formula", label: "Loop resistance limit", expression: "R_max = (V_supply − V_transmitter,min)/20 mA" },
      ],
      mcqs: [
        ["EASY", "The 4 mA live zero lets the system", ["detect a broken loop", "use less power", "transmit faster", "avoid calibration"], "A", "0 mA means a fault.", "Live zero"],
        ["EASY", "HART communication uses", ["FSK superimposed on the 4–20 mA loop", "a separate fibre", "amplitude modulation", "a 0–10 V signal"], "A", "1200/2200 Hz.", "HART"],
        ["MEDIUM", "A 0–100 °C transmitter outputs 12 mA. The temperature is", ["50 °C", "60 °C", "75 °C", "12 °C"], "A", "(12 − 4)/16.", "Scaling"],
        ["MEDIUM", "20 mA through a 250 Ω resistor gives", ["5 V", "1 V", "2.5 V", "4 V"], "A", "IR.", "Scaling"],
        ["HARD", "A 0–10 bar transmitter outputs 15 mA. The pressure is about", ["6.875 bar", "7.5 bar", "6.25 bar", "15 bar"], "A", "11/16 × 10.", "Scaling"],
        ["HARD", "A 24 V supply and a transmitter needing at least 12 V allow a maximum loop resistance of", ["600 Ω", "1200 Ω", "250 Ω", "500 Ω"], "A", "12/0.02.", "Loop resistance"],
      ],
    },
    "Optical sources and detectors": {
      lesson: [
        { id: "src", type: "table", caption: "Sources", headers: ["Source", "Light"], rows: [["LED", "Incoherent, broad spectrum"], ["Laser", "Coherent, narrow linewidth, directional"]] },
        { id: "det", type: "formula", label: "Detectors", expression: "photodiode I = R P,  R = ηλ(µm)/1.24 A/W;  APD I = M R P" },
        { id: "notes", type: "text", heading: "Notes", body: "An LDR's resistance falls as light increases. Photodetectors are square-law devices: output ∝ optical power ∝ field amplitude²." },
      ],
      mcqs: [
        ["EASY", "Laser light is", ["coherent with a narrow linewidth", "incoherent and broadband", "always infrared", "unpolarised and diffuse"], "A", "Stimulated emission.", "Sources"],
        ["EASY", "An LDR's resistance", ["falls as light increases", "rises as light increases", "doesn't change", "depends only on temperature"], "A", "More carriers.", "LDR"],
        ["MEDIUM", "A photodiode with η = 0.8 at 1.55 µm has a responsivity of about", ["1.0 A/W", "0.8 A/W", "1.55 A/W", "0.5 A/W"], "A", "0.8 × 1.55/1.24.", "Responsivity"],
        ["MEDIUM", "1 mW on a detector of 0.5 A/W gives", ["0.5 mA", "2 mA", "0.5 µA", "5 mA"], "A", "RP.", "Responsivity"],
        ["HARD", "Doubling the optical field amplitude on a square-law detector multiplies its output by", ["4", "2", "1.41", "8"], "A", "∝ E².", "Square law"],
        ["HARD", "An APD (gain 50, 0.5 A/W) receiving 1 µW gives", ["25 µA", "0.5 µA", "50 µA", "2.5 µA"], "A", "50 × 0.5 µA.", "APD"],
      ],
    },
    "Interferometry in metrology": {
      lesson: [
        { id: "mich", type: "formula", label: "Michelson interferometer", expression: "moving a mirror by d shifts N = 2d/λ fringes;  d = Nλ/2" },
        { id: "use", type: "text", heading: "Use", body: "Laser interferometers (He–Ne, 632.8 nm) measure length and displacement to fractions of a wavelength and calibrate machine tools and gauge blocks. The source's coherence length must exceed the path difference." },
        { id: "n", type: "formula", label: "Refractive index change in a cell of length L (double pass)", expression: "Δn = N λ/(2L)" },
      ],
      mcqs: [
        ["EASY", "In a Michelson interferometer, one fringe corresponds to a mirror movement of", ["λ/2", "λ", "λ/4", "2λ"], "A", "Path changes by 2d.", "Fringes"],
        ["EASY", "A He–Ne laser emits at", ["632.8 nm", "532 nm", "1550 nm", "850 nm"], "A", "Red line.", "Sources"],
        ["MEDIUM", "1000 fringes at 632.8 nm correspond to a displacement of about", ["0.316 mm", "0.633 mm", "0.158 mm", "1 mm"], "A", "1000 × 316.4 nm.", "Displacement"],
        ["MEDIUM", "A 1 mm displacement at 632.8 nm produces about", ["3161 fringes", "1580 fringes", "6321 fringes", "1000 fringes"], "A", "2 × 10⁻³/632.8 × 10⁻⁹.", "Displacement"],
        ["HARD", "A 10 cm gas cell (double pass) shows 50 fringes at 632.8 nm. Δn is about", ["1.58 × 10⁻⁴", "3.16 × 10⁻⁴", "7.9 × 10⁻⁵", "6.3 × 10⁻⁵"], "A", "50 × 632.8 × 10⁻⁹/0.2.", "Refractive index"],
        ["HARD", "Clear fringes need the source's coherence length to be", ["longer than the path difference", "shorter than λ", "equal to the arm length always", "zero"], "A", "Otherwise visibility drops.", "Coherence"],
      ],
    },
    "Fibre-optic sensing": {
      lesson: [
        { id: "types", type: "text", heading: "Sensing schemes", body: "Intensity-modulated, phase (interferometric) and wavelength (fibre Bragg grating) sensors. Fibres are immune to EMI, lightweight and safe in hazardous areas. Distributed sensing uses backscatter (Rayleigh OTDR, Raman for temperature, Brillouin for strain)." },
        { id: "fbg", type: "formula", label: "Fibre Bragg grating", expression: "λ_B = 2 n_eff Λ;  at 1550 nm ≈ 1.2 pm/µε and ≈ 10 pm/°C" },
        { id: "otdr", type: "formula", label: "OTDR distance", expression: "z = c t/(2n)" },
      ],
      mcqs: [
        ["EASY", "A fibre Bragg grating reflects light at", ["λ_B = 2n_eff Λ", "λ = Λ", "λ = n_eff/Λ", "all wavelengths"], "A", "Bragg condition.", "FBG"],
        ["EASY", "A major advantage of fibre-optic sensors is", ["immunity to electromagnetic interference", "low cost of every type", "no need for light", "large size"], "A", "Dielectric.", "Advantages"],
        ["MEDIUM", "n_eff = 1.447 and Λ = 535 nm give a Bragg wavelength of about", ["1548 nm", "774 nm", "1310 nm", "535 nm"], "A", "2 × 1.447 × 535.", "FBG"],
        ["MEDIUM", "100 µε on an FBG with 1.2 pm/µε shifts it by", ["120 pm", "12 pm", "1.2 nm", "100 pm"], "A", "100 × 1.2.", "Strain"],
        ["HARD", "An FBG at 10 pm/°C shifts by 250 pm. The temperature change is", ["25 °C", "2.5 °C", "250 °C", "10 °C"], "A", "250/10.", "Temperature"],
        ["HARD", "An OTDR echo returns after 10 µs in fibre with n = 1.5. The event is at", ["1 km", "2 km", "0.5 km", "3 km"], "A", "3 × 10⁸ × 10⁻⁵/3.", "OTDR"],
      ],
    },
    "Spectrophotometry and mass spectrometry": {
      lesson: [
        { id: "bl", type: "formula", label: "Beer–Lambert law", expression: "A = log₁₀(I₀/I) = ε l c;  transmittance T = I/I₀" },
        { id: "spec", type: "text", heading: "Spectrophotometers", body: "UV–VIS instruments measure electronic absorption (concentrations of solutes); NIR measures overtone bands (moisture, protein, fat) quickly and non-destructively." },
        { id: "ms", type: "formula", label: "Mass spectrometry (separation by m/z)", expression: "magnetic sector: r = √(2mV/q)/B;  time of flight: t ∝ √(m/z)" },
      ],
      mcqs: [
        ["EASY", "By the Beer–Lambert law, absorbance is proportional to", ["concentration", "1/concentration", "temperature", "wavelength only"], "A", "A = εlc.", "Beer–Lambert"],
        ["EASY", "A mass spectrometer separates ions by", ["mass-to-charge ratio", "colour", "temperature", "refractive index"], "A", "m/z.", "Mass spectrometry"],
        ["MEDIUM", "10% transmittance corresponds to an absorbance of", ["1", "0.1", "2", "0.9"], "A", "log₁₀ 10.", "Beer–Lambert"],
        ["MEDIUM", "ε = 100 L/(mol·cm), l = 1 cm and A = 0.5 give a concentration of", ["5 mmol/L", "50 mmol/L", "0.5 mmol/L", "5 mol/L"], "A", "0.5/100.", "Beer–Lambert"],
        ["HARD", "In a TOF spectrometer, m/z 100 arrives at 10 µs. m/z 400 arrives at", ["20 µs", "40 µs", "14 µs", "80 µs"], "A", "t ∝ √(m/z).", "Time of flight"],
        ["HARD", "Doubling the accelerating voltage in a magnetic-sector instrument changes the ion path radius by", ["√2", "2", "1/2", "4"], "A", "r ∝ √V.", "Magnetic sector"],
      ],
    },
  },
};
