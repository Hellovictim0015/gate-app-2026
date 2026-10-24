// NM · Resistance and Propulsion, Ship Manoeuvring and Motions, Ship Structures and Strength, and Oceanography,
// Offshore and Ports topics not shared with other branches: lessons and practice MCQs (original content). Keyed by
// subject, then topic, exactly as in db/data/gate2027-syllabus.json. Seawater ρ = 1025 kg/m³.
import type { TopicContent } from "./types";

export const NM_SHIP: Record<string, Record<string, TopicContent>> = {
  "Resistance and Propulsion": {
    "Components of ship resistance": {
      lesson: [
        { id: "comp", type: "text", heading: "Components", body: "Total calm-water resistance = frictional + residuary (wave-making plus viscous pressure or form resistance) + air and appendage resistance; in a seaway, added resistance in waves. Slow, full ships are dominated by friction; fast, fine ships by wave-making." },
        { id: "f", type: "formula", label: "Resistance and effective power", expression: "R_T = ½ρSV²C_T;  P_E = R_T V;  1 knot = 0.5144 m/s" },
      ],
      mcqs: [
        ["EASY", "Effective power is", ["total resistance × ship speed", "shaft power", "engine power", "thrust × propeller speed"], "A", "P_E = R_T V.", "Power"],
        ["EASY", "For slow, full-form ships the largest resistance component is usually", ["frictional resistance", "wave-making resistance", "air resistance", "appendage resistance"], "A", "Low Froude number.", "Components"],
        ["MEDIUM", "S = 5000 m², V = 8 m/s and C_T = 0.003 give a total resistance of about", ["492 kN", "246 kN", "984 kN", "61 kN"], "A", "0.5 × 1025 × 5000 × 64 × 0.003.", "Resistance"],
        ["MEDIUM", "The effective power is then about", ["3.9 MW", "0.49 MW", "7.9 MW", "1.9 MW"], "A", "492 kN × 8 m/s.", "Power"],
        ["HARD", "With C_T constant, doubling speed multiplies effective power by", ["8", "4", "2", "16"], "A", "R ∝ V², P ∝ V³.", "Power"],
        ["HARD", "8 m/s is about", ["15.6 knots", "8 knots", "4.1 knots", "29.6 knots"], "A", "8/0.5144.", "Units"],
      ],
    },
    "Frictional resistance, form factor and roughness": {
      lesson: [
        { id: "ittc", type: "formula", label: "ITTC-1957 correlation line", expression: "C_F = 0.075/(log₁₀Re − 2)²,  Re = VL/ν" },
        { id: "form", type: "text", heading: "Form factor and roughness", body: "The three-dimensional hull has more viscous resistance than a flat plate: C_V = (1 + k)C_F, with k found from low-speed tests (Prohaska's method). A roughness or correlation allowance (≈ 0.0004) is added for the ship. Fouling raises friction substantially." },
      ],
      mcqs: [
        ["EASY", "The ITTC-1957 line gives", ["the frictional resistance coefficient", "wave-making resistance", "propeller efficiency", "wake fraction"], "A", "Model–ship correlation line.", "ITTC"],
        ["EASY", "Hull fouling", ["increases frictional resistance", "reduces resistance", "has no effect", "only affects stability"], "A", "Roughness.", "Roughness"],
        ["MEDIUM", "A 150 m ship at 8 m/s (ν = 1.19 × 10⁻⁶ m²/s) has C_F of about", ["0.00153", "0.00309", "0.0153", "0.0005"], "A", "Re ≈ 1.0 × 10⁹.", "ITTC"],
        ["MEDIUM", "Its 6 m model at 1.6 m/s (ν = 1.14 × 10⁻⁶) has C_F of about", ["0.00309", "0.00153", "0.0062", "0.0012"], "A", "Re ≈ 8.4 × 10⁶.", "ITTC"],
        ["HARD", "With k = 0.2, the ship's viscous resistance coefficient is about", ["0.00184", "0.00153", "0.00309", "0.0020"], "A", "1.2 × 0.00153.", "Form factor"],
        ["HARD", "The form factor is usually found by", ["Prohaska's method from low-speed tests", "sea trials only", "propeller tests", "inclining experiments"], "A", "C_T/C_F vs Fn⁴/C_F.", "Form factor"],
      ],
    },
    "Froude's method and model testing": {
      lesson: [
        { id: "hyp", type: "text", heading: "Froude's hypothesis", body: "Total resistance splits into frictional (scaled by Reynolds number) and residuary (scaled by Froude number). Run the model at the same Froude number, subtract its frictional part, keep C_R, and add the ship's frictional part plus a correlation allowance. Turbulence stimulators trip the model's boundary layer; tank-wall blockage corrections apply." },
        { id: "f", type: "formula", label: "Extrapolation", expression: "C_R = C_Tm − C_Fm;  C_Ts = C_R + C_Fs + C_A;  Fn = V/√(gL)" },
      ],
      mcqs: [
        ["EASY", "Froude's hypothesis states that residuary resistance coefficient is the same for model and ship at equal", ["Froude number", "Reynolds number", "speed", "displacement"], "A", "Wave-making similarity.", "Froude"],
        ["EASY", "Trip wires or studs on models", ["stimulate turbulent flow", "reduce wave-making", "add displacement", "measure thrust"], "A", "Avoid laminar flow.", "Model tests"],
        ["MEDIUM", "C_Tm = 0.0050 and C_Fm = 0.0031 give C_R of", ["0.0019", "0.0081", "0.0031", "0.0050"], "A", "Difference.", "Extrapolation"],
        ["MEDIUM", "With C_Fs = 0.00153 and C_A = 0.0004, C_Ts is about", ["0.00383", "0.0050", "0.00343", "0.0023"], "A", "0.0019 + 0.00153 + 0.0004.", "Extrapolation"],
        ["HARD", "For S = 5000 m² at 8 m/s, the predicted ship resistance is about", ["628 kN", "492 kN", "820 kN", "314 kN"], "A", "0.5 × 1025 × 5000 × 64 × 0.00383.", "Prediction"],
        ["HARD", "A 150 m ship at 8 m/s has a Froude number of about", ["0.21", "0.67", "0.05", "2.1"], "A", "8/√(9.81 × 150).", "Froude number"],
      ],
    },
    "Propeller geometry and theories": {
      lesson: [
        { id: "geom", type: "text", heading: "Geometry", body: "Diameter, pitch (advance per revolution of the blade helix), pitch ratio P/D, number of blades, blade area ratio, rake and skew. Apparent slip = 1 − V/(Pn)." },
        { id: "ow", type: "formula", label: "Open-water coefficients", expression: "J = V_A/(nD);  K_T = T/(ρn²D⁴);  K_Q = Q/(ρn²D⁵);  η₀ = JK_T/(2πK_Q)" },
        { id: "mom", type: "formula", label: "Momentum (actuator-disc) theory", expression: "C_T = T/(½ρAV_A²);  ideal efficiency η_i = 2/(1 + √(1 + C_T))" },
      ],
      mcqs: [
        ["EASY", "Propeller pitch is", ["the advance per revolution of the blade helix", "blade thickness", "the number of blades", "hub diameter"], "A", "Screw analogy.", "Geometry"],
        ["EASY", "The advance coefficient J is", ["V_A/(nD)", "nD/V_A", "T/(ρn²D⁴)", "P/D"], "A", "Definition.", "Coefficients"],
        ["MEDIUM", "J = 0.6, K_T = 0.2 and K_Q = 0.03 give an open-water efficiency of about", ["0.64", "0.53", "0.75", "0.32"], "A", "0.12/0.1885.", "Efficiency"],
        ["MEDIUM", "With D = 5 m and n = 2 rev/s, that K_T means a thrust of about", ["513 kN", "256 kN", "102 kN", "1025 kN"], "A", "0.2 × 1025 × 4 × 625.", "Thrust"],
        ["HARD", "The actuator-disc ideal efficiency at V_A = 6 m/s is about", ["0.78", "0.64", "0.90", "0.50"], "A", "C_T = 1.41.", "Momentum theory"],
        ["HARD", "Pitch 4 m at 2 rev/s with the ship at 6 m/s gives an apparent slip of", ["25%", "33%", "75%", "6%"], "A", "1 − 6/8.", "Slip"],
      ],
    },
    "Hull–propeller interaction and propulsive efficiency": {
      lesson: [
        { id: "f", type: "formula", label: "Interaction factors", expression: "V_A = V(1 − w);  R = T(1 − t);  η_H = (1 − t)/(1 − w);  η_D = η₀η_Hη_R;  P_D = P_E/η_D;  P_S = P_D/η_S" },
        { id: "txt", type: "text", heading: "Meaning", body: "The wake fraction w reflects the slower water behind the hull; thrust deduction t reflects the extra resistance from the propeller's suction on the hull. Hull efficiency is often above 1. Self-propulsion tests find these factors." },
      ],
      mcqs: [
        ["EASY", "The wake fraction accounts for", ["the reduced inflow speed behind the hull", "propeller cavitation", "air resistance", "shaft losses"], "A", "V_A < V.", "Wake"],
        ["EASY", "Thrust deduction means that", ["thrust needed exceeds bare-hull resistance", "thrust is less than resistance", "the propeller loses blades", "wake disappears"], "A", "Propeller suction on hull.", "Thrust deduction"],
        ["MEDIUM", "w = 0.25 and t = 0.2 give a hull efficiency of about", ["1.07", "0.94", "0.8", "1.25"], "A", "0.8/0.75.", "Hull efficiency"],
        ["MEDIUM", "At 8 m/s, that wake gives a propeller advance speed of", ["6 m/s", "8 m/s", "2 m/s", "10.7 m/s"], "A", "8 × 0.75.", "Wake"],
        ["HARD", "With η₀ = 0.6 and η_R = 1.02, η_D is about", ["0.65", "0.60", "0.72", "0.57"], "A", "0.6 × 1.067 × 1.02.", "Propulsive efficiency"],
        ["HARD", "P_E = 4 MW with that η_D and η_S = 0.98 needs shaft power of about", ["6.25 MW", "6.13 MW", "4.08 MW", "2.6 MW"], "A", "4/0.653/0.98.", "Power"],
      ],
    },
    "Propeller cavitation": {
      lesson: [
        { id: "types", type: "text", heading: "Types and effects", body: "Tip-vortex cavitation usually appears first, then sheet, bubble and cloud cavitation. Effects: thrust breakdown, blade erosion, noise and pressure pulses that excite hull vibration. More blade area, skew and careful pitch distribution reduce it." },
        { id: "f", type: "formula", label: "Design checks", expression: "σ₀.₇R = (p_a + ρgh − p_v)/(½ρV_R²),  V_R² = V_A² + (0.7πnD)²;  Keller: A_E/A₀ = (1.3 + 0.3Z)T/[(p₀ − p_v)D²] + k" },
      ],
      mcqs: [
        ["EASY", "The type of propeller cavitation that usually appears first is", ["tip-vortex cavitation", "root cavitation", "hub corrosion", "face cavitation always"], "A", "Low pressure in tip vortex.", "Types"],
        ["EASY", "Increasing blade area ratio", ["reduces cavitation by lowering blade loading", "increases cavitation", "has no effect", "removes thrust"], "A", "Lower pressure difference.", "Design"],
        ["MEDIUM", "At 4 m shaft immersion, p₀ − p_v is about (p_v = 1.7 kPa)", ["140 kPa", "101 kPa", "40 kPa", "180 kPa"], "A", "101.3 + 40.2 − 1.7.", "Pressure"],
        ["MEDIUM", "V_A = 6 m/s, n = 2 rev/s and D = 5 m give σ₀.₇R of about", ["0.53", "1.05", "0.26", "5.3"], "A", "139 800/(512.5 × 519.6).", "Cavitation number"],
        ["HARD", "Keller's formula with Z = 4, T = 500 kN and k = 0.2 needs A_E/A₀ of about", ["0.56", "0.36", "0.76", "0.2"], "A", "1.25 × 10⁶/(139 800 × 25) + 0.2.", "Blade area"],
        ["HARD", "Blade skew mainly helps by", ["reducing pressure pulses and vibration", "raising thrust", "lowering pitch", "increasing cavitation"], "A", "Gradual entry into wake.", "Design"],
      ],
    },
    "Propeller design, series and unconventional propellers": {
      lesson: [
        { id: "des", type: "text", heading: "Design", body: "Systematic series (e.g. Wageningen B-series) and B_p–δ charts give optimum diameter and pitch; behind the hull, the optimum diameter is a few percent smaller. Open-water and self-propulsion tests confirm the design. Propellers are usually nickel–aluminium bronze. Blade-passing frequency Z·n must avoid hull resonances." },
        { id: "bp", type: "formula", label: "Taylor coefficients (imperial units)", expression: "B_p = N√P/V_A^2.5;  δ = ND/V_A  (N in rpm, P in hp, V_A in knots, D in ft)" },
        { id: "types", type: "table", caption: "Unconventional propulsors", headers: ["Type", "Use"], rows: [["Controllable-pitch propeller", "Change pitch for manoeuvring and load"], ["Ducted (Kort nozzle)", "High thrust at low speed (tugs, trawlers)"], ["Contra-rotating", "Recovers rotational losses"], ["Podded drives", "Azimuthing, excellent manoeuvrability"], ["Waterjets", "Fast craft"], ["Voith–Schneider", "Vertical-axis thrust in any direction"]] },
      ],
      mcqs: [
        ["EASY", "A controllable-pitch propeller allows", ["changing blade pitch in service", "changing diameter", "removing blades at sea", "zero friction"], "A", "Hub mechanism.", "Types"],
        ["EASY", "Kort nozzles are best suited to", ["high thrust at low speed, such as tugs", "fast ferries", "submarines only", "sailing yachts"], "A", "Ducted propeller.", "Types"],
        ["MEDIUM", "N = 120 rpm, P = 10 000 hp and V_A = 12 knots give B_p of about", ["24", "100", "2.4", "120"], "A", "120 × 100/12^2.5.", "Taylor"],
        ["MEDIUM", "With δ = 200, the propeller diameter is", ["20 ft", "10 ft", "200 ft", "16 ft"], "A", "200 × 12/120.", "Taylor"],
        ["HARD", "A 4-bladed propeller at 120 rpm has a blade-passing frequency of", ["8 Hz", "2 Hz", "480 Hz", "4 Hz"], "A", "4 × 2 rev/s.", "Vibration"],
        ["HARD", "Podded propulsion mainly improves", ["manoeuvrability by azimuthing", "fuel density", "hull strength", "stability at large angles"], "A", "Steerable thrust.", "Types"],
      ],
    },
  },

  "Ship Manoeuvring and Motions": {
    "Manoeuvring equations and course stability": {
      lesson: [
        { id: "eq", type: "text", heading: "Equations", body: "Linearised sway–yaw equations use hydrodynamic derivatives (Y_v, Y_r, N_v, N_r, Y_δ, N_δ) found from captive model tests (PMM, rotating arm) or CFD. A ship is course (straight-line) stable when the stability criterion from these derivatives is positive." },
        { id: "nom", type: "formula", label: "Nomoto first-order model", expression: "T ṙ + r = Kδ;  steady r = Kδ;  r(t) = Kδ(1 − e^(−t/T));  turning radius ≈ V/r" },
      ],
      mcqs: [
        ["EASY", "The Nomoto model represents yaw response as", ["first order: Tṙ + r = Kδ", "zero order", "fourth order", "purely static"], "A", "Gain and time constant.", "Nomoto"],
        ["EASY", "Hydrodynamic derivatives are commonly measured with", ["planar motion mechanisms or rotating arms", "inclining experiments", "hydrometers", "echo sounders"], "A", "Captive tests.", "Derivatives"],
        ["MEDIUM", "K = 0.1 s⁻¹ and 10° of rudder give a steady turning rate of about", ["0.0175 rad/s", "1 rad/s", "0.1 rad/s", "0.00175 rad/s"], "A", "0.1 × 0.1745.", "Nomoto"],
        ["MEDIUM", "At 8 m/s, that gives a turning radius of about", ["458 m", "80 m", "1000 m", "229 m"], "A", "8/0.01745.", "Turning"],
        ["HARD", "With T = 20 s, the turning rate after 40 s has reached about", ["86% of steady", "63%", "95%", "50%"], "A", "1 − e⁻².", "Nomoto"],
        ["HARD", "A directionally unstable ship shows in the spiral test", ["a hysteresis loop", "a straight line through the origin", "no response", "constant heel"], "A", "Multiple states at zero rudder.", "Course stability"],
      ],
    },
    "Definitive manoeuvres and sea trials": {
      lesson: [
        { id: "man", type: "table", caption: "Definitive manoeuvres", headers: ["Manoeuvre", "Measures"], rows: [["Turning circle", "Advance, transfer, tactical diameter"], ["Zig-zag (10/10, 20/20)", "Overshoot angles, initial turning"], ["Spiral and reverse spiral", "Course stability"], ["Pull-out", "Course stability"], ["Crash stop", "Track reach and head reach"]] },
        { id: "imo", type: "text", heading: "IMO manoeuvring standards", body: "Advance ≤ 4.5L, tactical diameter ≤ 5L, track reach in a crash stop ≤ 15L (with allowance for large ships), and limits on zig-zag overshoot angles." },
      ],
      mcqs: [
        ["EASY", "Overshoot angles are measured in the", ["zig-zag manoeuvre", "turning circle", "inclining experiment", "speed trial"], "A", "Kempf test.", "Manoeuvres"],
        ["EASY", "The spiral test checks", ["course stability", "propeller efficiency", "hull strength", "fuel consumption"], "A", "Dieudonné.", "Manoeuvres"],
        ["MEDIUM", "For a 200 m ship, IMO limits the tactical diameter to", ["1000 m", "900 m", "3000 m", "200 m"], "A", "5L.", "IMO"],
        ["MEDIUM", "Its advance limit is", ["900 m", "1000 m", "450 m", "3000 m"], "A", "4.5L.", "IMO"],
        ["HARD", "Its crash-stop track reach limit is", ["3000 m", "1000 m", "900 m", "1500 m"], "A", "15L.", "IMO"],
        ["HARD", "A measured tactical diameter of 900 m for this ship is", ["acceptable (4.5L < 5L)", "unacceptable", "exactly at the advance limit only", "irrelevant"], "A", "900/200.", "IMO"],
      ],
    },
    "Rudder hydrodynamics and design": {
      lesson: [
        { id: "f", type: "formula", label: "Rudder forces", expression: "L = ½ρA V_R²C_L;  Fujii: C_N = [6.13Λ/(Λ + 2.25)] sin δ;  stock torque = F_N × (x_cp − x_stock)" },
        { id: "txt", type: "text", heading: "Design", body: "Rudders stall near 35°. Placing the stock about 20–30% of chord aft of the leading edge (balance) cuts torque. Rudders in the propeller race see higher speed and work better. Types: spade, semi-balanced (horn), and high-lift (flapped, Schilling). Class rules give minimum areas, e.g. A ≈ (LT/100)[1 + 25(B/L)²]." },
      ],
      mcqs: [
        ["EASY", "A balanced rudder", ["reduces the steering torque needed", "increases rudder drag only", "has no stock", "cannot stall"], "A", "Stock near centre of pressure.", "Design"],
        ["EASY", "A rudder behind the propeller is more effective because", ["it sees the faster propeller race", "it is heavier", "it has more area", "it is deeper"], "A", "Higher inflow speed.", "Design"],
        ["MEDIUM", "A 30 m² rudder at 10 m/s with C_L = 1.0 produces lift of about", ["1.54 MN", "0.77 MN", "3.1 MN", "154 kN"], "A", "0.5 × 1025 × 30 × 100.", "Forces"],
        ["MEDIUM", "With the centre of pressure 0.4 m behind the stock, the torque is about", ["615 kN·m", "1540 kN·m", "308 kN·m", "62 kN·m"], "A", "1.54 MN × 0.4 m.", "Torque"],
        ["HARD", "Fujii's formula with Λ = 1.5 at δ = 20° gives C_N of about", ["0.84", "2.45", "0.42", "1.0"], "A", "2.452 × sin 20°.", "Forces"],
        ["HARD", "For L = 150 m, T = 10 m and B = 25 m, the rule minimum rudder area is about", ["25 m²", "15 m²", "38 m²", "10 m²"], "A", "15(1 + 25 × 0.0278).", "Area"],
      ],
    },
    "Wave spectra and encounter frequency": {
      lesson: [
        { id: "spec", type: "text", heading: "Irregular seas", body: "A seaway is a sum of many regular waves described by a spectrum (Pierson–Moskowitz for fully developed seas, JONSWAP for fetch-limited). Wave heights follow a Rayleigh distribution. Trochoidal (Gerstner) waves describe steep regular waves." },
        { id: "f", type: "formula", label: "Statistics and encounter", expression: "H_s = 4√m₀;  T_z = 2π√(m₀/m₂);  P(H > h) = exp(−2h²/H_s²);  ω_e = ω − (ω²V/g) cos μ (μ = 180° in head seas)" },
      ],
      mcqs: [
        ["EASY", "Significant wave height is approximately", ["the mean of the highest one-third of waves", "the highest wave", "the mean wave", "the swell height"], "A", "H₁/₃.", "Statistics"],
        ["EASY", "Heading into the waves, encounter frequency is", ["higher than the wave frequency", "lower", "equal", "zero"], "A", "Meeting waves faster.", "Encounter"],
        ["MEDIUM", "ω = 0.6 rad/s at 8 m/s in head seas gives ω_e of about", ["0.89 rad/s", "0.31 rad/s", "0.6 rad/s", "1.2 rad/s"], "A", "0.6 + 0.36 × 8/9.81.", "Encounter"],
        ["MEDIUM", "In following seas it is about", ["0.31 rad/s", "0.89 rad/s", "0.6 rad/s", "0"], "A", "0.6 − 0.29.", "Encounter"],
        ["HARD", "A spectrum with m₀ = 1 m² has H_s of", ["4 m", "2 m", "1 m", "8 m"], "A", "4√1.", "Statistics"],
        ["HARD", "The chance that a wave exceeds H_s is about", ["13.5%", "33%", "50%", "1%"], "A", "e⁻².", "Rayleigh"],
      ],
    },
    "Ship motions in waves": {
      lesson: [
        { id: "dof", type: "text", heading: "Six degrees of freedom", body: "Surge, sway, heave (translations) and roll, pitch, yaw (rotations). Heave and pitch couple, as do sway, roll and yaw. Response amplitude operators (RAOs) give motion per unit wave amplitude; resonance at natural periods gives large motions, slamming, green water, added resistance and motion sickness." },
        { id: "f", type: "formula", label: "Natural periods", expression: "heave: T = 2π√[(m + a)/(ρgA_WP)];  roll: T = 2πk/√(g·GM);  response = RAO × wave amplitude" },
      ],
      mcqs: [
        ["EASY", "The rotational ship motions are", ["roll, pitch and yaw", "surge, sway and heave", "heave and surge only", "trim and list"], "A", "Rotations.", "DOF"],
        ["EASY", "A response amplitude operator gives", ["motion amplitude per unit wave amplitude", "ship speed", "wave height", "hull weight"], "A", "Transfer function.", "RAO"],
        ["MEDIUM", "m = 10 000 t, added mass 10 000 t and A_WP = 3000 m² give a heave period of about", ["5.1 s", "3.6 s", "10.2 s", "16 s"], "A", "2π√(2 × 10⁷/3.02 × 10⁷).", "Heave"],
        ["MEDIUM", "k = 10 m and GM = 1.5 m give a roll period of about", ["16.4 s", "8.2 s", "5.1 s", "25 s"], "A", "2π × 10/√(14.7).", "Roll"],
        ["HARD", "An RAO of 1.2 in 2 m amplitude waves gives a motion amplitude of", ["2.4 m", "1.2 m", "1.67 m", "3.2 m"], "A", "1.2 × 2.", "RAO"],
        ["HARD", "Heave and pitch are coupled mainly because the hull is", ["longitudinally asymmetric", "symmetric port–starboard", "wall-sided", "floating"], "A", "Fore–aft differences.", "Coupling"],
      ],
    },
    "Motion stabilisers": {
      lesson: [
        { id: "types", type: "table", caption: "Roll stabilisers", headers: ["Type", "Feature"], rows: [["Bilge keels", "Passive damping, simple and cheap"], ["Passive anti-roll tanks (U-tube, free-surface)", "Tuned to the roll period"], ["Active fin stabilisers", "Lift-producing fins; need speed (lift ∝ V²)"], ["Active tanks, gyro stabilisers", "Work at low speed"], ["Rudder roll stabilisation", "Uses the rudder's rolling moment"]] },
        { id: "f", type: "formula", label: "Fin moment", expression: "fin lift L = ½ρAV²C_L;  roll moment = 2L × arm;  equivalent heel = moment/(Δ·GM)" },
      ],
      mcqs: [
        ["EASY", "Bilge keels reduce roll by", ["adding damping", "adding propulsion", "lowering G", "raising buoyancy"], "A", "Vortex shedding.", "Passive"],
        ["EASY", "Fin stabilisers become ineffective", ["at low speed", "at high speed", "in calm water only", "at night"], "A", "Lift ∝ V².", "Active"],
        ["MEDIUM", "A 5 m² fin at 10 m/s with C_L = 1 produces lift of about", ["256 kN", "51 kN", "512 kN", "25.6 kN"], "A", "0.5 × 1025 × 5 × 100.", "Fins"],
        ["MEDIUM", "Two such fins on a 12 m arm give a roll moment of about", ["6.15 MN·m", "3.07 MN·m", "0.51 MN·m", "12.3 MN·m"], "A", "2 × 256 × 12 kN·m.", "Fins"],
        ["HARD", "On a 20 000 t ship with GM 1 m, that moment equals a heel of about", ["1.8°", "18°", "0.18°", "5°"], "A", "6.15/196.2 rad.", "Effect"],
        ["HARD", "Passive anti-roll tanks are designed", ["with a natural period tuned to the ship's roll period", "to stay empty", "to increase GM only", "for pitch"], "A", "Phase lag.", "Passive"],
      ],
    },
    "Seakeeping prediction methods": {
      lesson: [
        { id: "meth", type: "table", caption: "Methods", headers: ["Method", "Basis"], rows: [["Strip theory", "Sum of 2D sections; slender hulls, moderate speed, frequency domain"], ["Panel (BEM) methods", "3D potential flow with Green functions"], ["FEM, CFD", "Field solutions incl. viscosity and nonlinearity"], ["Model tests", "Regular and irregular waves in basins"]] },
        { id: "hpmv", type: "text", heading: "High-performance vehicles", body: "Planing craft, hydrofoils, catamarans and SWATH craft behave differently: SWATH's small waterplane gives long natural periods and low motions." },
      ],
      mcqs: [
        ["EASY", "Strip theory computes ship motions by", ["summing two-dimensional section properties", "full 3D CFD only", "model tests only", "inclining tests"], "A", "Slender-body approach.", "Strip theory"],
        ["EASY", "Panel (BEM) methods discretise", ["the hull surface into panels", "the whole fluid volume", "the propeller only", "the deck"], "A", "Boundary elements.", "BEM"],
        ["MEDIUM", "A BEM model with 2000 panels has an influence matrix of", ["4 million entries", "2000 entries", "8 billion entries", "40 000 entries"], "A", "2000².", "BEM"],
        ["MEDIUM", "Direct solution of that system takes on the order of", ["8 × 10⁹ operations", "4 × 10⁶", "2000", "10¹²"], "A", "N³.", "BEM"],
        ["HARD", "With the same mass, a SWATH with waterplane 400 m² versus a monohull's 3000 m² has a heave period longer by about", ["2.7×", "7.5×", "1.4×", "0.37×"], "A", "√(3000/400).", "SWATH"],
        ["HARD", "Strip theory is least reliable for", ["high speeds and low length-to-beam ratios", "slender ships at moderate speed", "head seas", "small motions"], "A", "Assumption limits.", "Strip theory"],
      ],
    },
  },

  "Ship Structures and Strength": {
    "Ship structural systems and materials": {
      lesson: [
        { id: "sys", type: "text", heading: "Framing systems", body: "Transverse framing (closely spaced frames) suits small ships; longitudinal framing (stiffeners along the ship) suits large ships, where longitudinal strength governs, such as tankers; combined systems use longitudinal bottom and deck with transverse sides. Double bottoms, bulkheads, decks, superstructures, hatch covers and machinery foundations complete the structure." },
        { id: "mat", type: "text", heading: "Materials", body: "Mild steel grade A (yield 235 MPa), higher-tensile steels AH32 and AH36 (315 and 355 MPa, with material factors about 0.78 and 0.72), and aluminium for light craft; welded construction. Higher-tensile steel allows thinner plating, roughly with √k in bending." },
      ],
      mcqs: [
        ["EASY", "Large tankers usually use", ["longitudinal framing", "only transverse framing", "no framing", "timber frames"], "A", "Longitudinal strength.", "Framing"],
        ["EASY", "AH36 steel has a minimum yield strength of about", ["355 MPa", "235 MPa", "500 MPa", "100 MPa"], "A", "Grade name.", "Materials"],
        ["MEDIUM", "The ratio 235/355 is about", ["0.66", "0.72", "1.51", "0.5"], "A", "Yield ratio.", "Materials"],
        ["MEDIUM", "Using the rule factor k = 0.72, bending-governed plate thickness falls to about", ["85% of mild steel", "72%", "52%", "100%"], "A", "√0.72.", "Materials"],
        ["HARD", "A double bottom provides", ["damage protection, tank space and strength", "only accommodation", "only propulsion", "stability at large angles only"], "A", "Multi-purpose.", "Structure"],
        ["HARD", "Combined framing typically uses", ["longitudinal bottom and deck with transverse sides", "transverse everything", "no deck", "longitudinal bulkheads only"], "A", "Isherwood-type.", "Framing"],
      ],
    },
    "Loads on ships and longitudinal strength": {
      lesson: [
        { id: "load", type: "text", heading: "Loads", body: "Unequal distributions of weight and buoyancy along the hull give a load curve q = b − w, whose integral is shear force and whose double integral is bending moment. Waves add hogging (crest amidships) and sagging (trough amidships) moments; a standard wave of height L/20 was used in classical calculations." },
        { id: "ex", type: "example", title: "Worked example", question: "100 m box, buoyancy 100 t/m; weight 150 t/m over the middle 40 m and 66.7 t/m over the ends.", steps: ["Ends have a surplus of 33.3 t/m; shear at 30 m = 1000 t.", "BM amidships = 15 000 + 20 000 − 10 000."], answer: "25 000 t·m (sagging)" },
      ],
      mcqs: [
        ["EASY", "Hogging occurs when a wave crest is", ["amidships", "at the ends", "absent", "under the bow only"], "A", "Ends unsupported.", "Wave loads"],
        ["EASY", "Bending moment is the integral of", ["shear force", "load", "deflection", "slope"], "A", "dM/dx = V.", "Beam theory"],
        ["MEDIUM", "In the worked example, shear at 30 m from an end is", ["1000 t", "3000 t", "500 t", "0"], "A", "33.3 × 30.", "Shear"],
        ["MEDIUM", "The maximum bending moment is", ["25 000 t·m", "15 000 t·m", "35 000 t·m", "10 000 t·m"], "A", "At midships.", "Bending"],
        ["HARD", "That moment is", ["sagging", "hogging", "torsional", "zero"], "A", "Weight concentrated amidships.", "Bending"],
        ["HARD", "The classical standard wave for a 100 m ship is", ["5 m high", "10 m high", "1 m high", "20 m high"], "A", "L/20.", "Wave loads"],
      ],
    },
    "Hull girder bending and section modulus": {
      lesson: [
        { id: "f", type: "formula", label: "Beam theory", expression: "σ = M/Z,  Z = I/y;  neutral axis z̄ = ΣAz/ΣA;  shear τ = Qm/(It)" },
        { id: "txt", type: "text", heading: "Design", body: "Deck and bottom, furthest from the neutral axis, carry the highest bending stresses; required Z = M/σ_allow. Open-deck ships such as container ships also need torsional strength because wide hatches leave little closed section." },
      ],
      mcqs: [
        ["EASY", "Hull girder bending stress equals", ["M/Z", "M × Z", "Z/M", "M/I"], "A", "Section modulus.", "Bending"],
        ["EASY", "The highest bending stresses act in the", ["deck and bottom", "neutral axis", "side shell at mid-depth", "bulkheads"], "A", "Furthest from NA.", "Bending"],
        ["MEDIUM", "M = 25 000 t·m and Z = 1.5 m³ give a stress of about", ["164 MPa", "16.7 MPa", "245 MPa", "37 MPa"], "A", "245.25 MN·m/1.5.", "Stress"],
        ["MEDIUM", "Deck 1 m² at 10 m, bottom 1.2 m² at 0 and sides 0.4 m² centred at 5 m put the neutral axis at about", ["4.6 m", "5 m", "3.8 m", "6.2 m"], "A", "12/2.6.", "Neutral axis"],
        ["HARD", "With an allowable stress of 175 MPa, that moment needs Z of about", ["1.40 m³", "1.5 m³", "0.14 m³", "14 m³"], "A", "245.25/175.", "Design"],
        ["HARD", "Torsional strength is a key concern in", ["container ships with wide hatches", "tankers", "submarines only", "tugs"], "A", "Open sections.", "Torsion"],
      ],
    },
    "Stiffened plates and local strength": {
      lesson: [
        { id: "buck", type: "formula", label: "Plate buckling", expression: "σ_cr = kπ²E/[12(1 − ν²)] × (t/b)², k = 4 (long plate, simply supported);  Johnson–Ostenfeld: σ_c = σ_y(1 − σ_y/(4σ_e)) when σ_e > σ_y/2" },
        { id: "stiff", type: "formula", label: "Stiffener under lateral pressure", expression: "M = psl²/12 (fixed ends);  plating stress ∝ p(b/t)²" },
        { id: "txt", type: "text", heading: "Grillages", body: "Plating, stiffeners and girders work together as grillages; local strength checks cover plating, stiffeners, brackets and connections." },
      ],
      mcqs: [
        ["EASY", "Elastic plate buckling stress varies as", ["(t/b)²", "t/b", "b/t", "(b/t)²"], "A", "Plate slenderness.", "Buckling"],
        ["EASY", "The Johnson–Ostenfeld correction is used when", ["the elastic buckling stress exceeds half the yield", "the plate is very thin", "there is no load", "the plate is in tension"], "A", "Inelastic buckling.", "Buckling"],
        ["MEDIUM", "b = 800 mm, t = 15 mm and E = 206 GPa give an elastic buckling stress of about", ["262 MPa", "131 MPa", "524 MPa", "65 MPa"], "A", "744 700 × (15/800)².", "Buckling"],
        ["MEDIUM", "With σ_y = 235 MPa, Johnson–Ostenfeld reduces that to about", ["182 MPa", "235 MPa", "262 MPa", "118 MPa"], "A", "235(1 − 235/1047).", "Buckling"],
        ["HARD", "p = 100 kPa on stiffeners at 0.8 m spacing and 3 m span (fixed) gives an end moment of", ["60 kN·m", "90 kN·m", "30 kN·m", "720 kN·m"], "A", "100 × 0.8 × 9/12.", "Stiffeners"],
        ["HARD", "Doubling plate thickness raises elastic buckling stress by", ["4×", "2×", "8×", "√2×"], "A", "∝ t².", "Buckling"],
      ],
    },
    "Ultimate strength, vibration and fatigue of hulls": {
      lesson: [
        { id: "us", type: "text", heading: "Ultimate strength and reliability", body: "Ultimate hull-girder strength follows progressive collapse of stiffened panels (Smith's method). Reliability analysis gives a safety index β with failure probability P_f = Φ(−β)." },
        { id: "vib", type: "text", heading: "Vibration", body: "Hull girder modes (2-node vertical lowest), springing and whipping from waves, and excitation from engines and propellers (blade-passing frequency Z·n) must avoid resonance." },
        { id: "fat", type: "formula", label: "Fatigue (Palmgren–Miner)", expression: "D = Σnᵢ/Nᵢ ≤ 1;  life ∝ 1/D" },
      ],
      mcqs: [
        ["EASY", "Miner's rule predicts fatigue failure when", ["Σn/N reaches 1", "stress is zero", "one cycle occurs", "D = 0.1"], "A", "Cumulative damage.", "Fatigue"],
        ["EASY", "A larger reliability index β means", ["a lower probability of failure", "a higher probability of failure", "no change", "more vibration"], "A", "P_f = Φ(−β).", "Reliability"],
        ["MEDIUM", "β = 3.5 corresponds to a failure probability of about", ["2.3 × 10⁻⁴", "2.3 × 10⁻²", "0.035", "10⁻⁹"], "A", "Φ(−3.5).", "Reliability"],
        ["MEDIUM", "10⁵ cycles (N = 10⁶) and 2 × 10⁴ cycles (N = 10⁵) give damage of", ["0.3", "0.12", "1.2", "0.03"], "A", "0.1 + 0.2.", "Fatigue"],
        ["HARD", "At that damage rate, the fatigue life is about", ["3.3 times the period considered", "0.3 times", "10 times", "the same"], "A", "1/0.3.", "Fatigue"],
        ["HARD", "A 4-bladed propeller at 90 rpm excites the hull at", ["6 Hz", "1.5 Hz", "360 Hz", "4 Hz"], "A", "4 × 1.5 rev/s.", "Vibration"],
      ],
    },
  },

  "Oceanography, Offshore and Ports": {
    "Properties of seawater": {
      lesson: [
        { id: "props", type: "table", caption: "Typical values", headers: ["Property", "Value"], rows: [["Salinity", "≈ 35 PSU"], ["Density", "≈ 1025 kg/m³ (rises with salinity and pressure, falls with temperature)"], ["Speed of sound", "≈ 1500 m/s"], ["Freezing point", "≈ −1.9 °C"], ["Kinematic viscosity (15 °C)", "≈ 1.19 × 10⁻⁶ m²/s"]] },
        { id: "f", type: "formula", label: "Simple relations", expression: "p = ρgh (≈ 1 atm per 10 m);  depth by echo = c t/2;  ρ ≈ ρ₀[1 − α(T − T₀) + β(S − S₀)]" },
      ],
      mcqs: [
        ["EASY", "The average salinity of seawater is about", ["35 PSU", "3.5 PSU", "350 PSU", "0.35 PSU"], "A", "35 g/kg.", "Properties"],
        ["EASY", "Sound travels in seawater at about", ["1500 m/s", "340 m/s", "3000 m/s", "150 m/s"], "A", "Typical value.", "Properties"],
        ["MEDIUM", "At 1000 m depth, hydrostatic pressure is about", ["10 MPa", "1 MPa", "100 MPa", "0.1 MPa"], "A", "1025 × 9.81 × 1000.", "Pressure"],
        ["MEDIUM", "An echo returning after 2 s means a depth of", ["1500 m", "3000 m", "750 m", "340 m"], "A", "1500 × 2/2.", "Echo sounding"],
        ["HARD", "With α = 2 × 10⁻⁴/K and β = 7.6 × 10⁻⁴/PSU, warming 10 K and adding 1 PSU changes 1025 kg/m³ to about", ["1023.7 kg/m³", "1025.8 kg/m³", "1027 kg/m³", "1020 kg/m³"], "A", "1025(1 − 0.002 + 0.00076).", "Density"],
        ["HARD", "Seawater freezes at about", ["−1.9 °C", "0 °C", "−10 °C", "4 °C"], "A", "Salt depresses freezing.", "Properties"],
      ],
    },
    "Tides and wind waves": {
      lesson: [
        { id: "tide", type: "text", heading: "Tides", body: "The Moon's and Sun's gravity raise tides; the Moon's effect is about 2.2 times the Sun's. Spring tides (large range) occur at new and full moon, neap tides at quarter moons. Semidiurnal tides repeat every 12.42 h (half a lunar day of 24.84 h)." },
        { id: "wave", type: "formula", label: "Wind-wave growth", expression: "fetch-limited (JONSWAP): gH_s/U² = 0.0016(gF/U²)^½;  fully developed (Pierson–Moskowitz): H_s ≈ 0.21U²/g" },
        { id: "txt", type: "text", heading: "Wind waves", body: "Wave size depends on wind speed, fetch and duration. Swell is long-period waves that have left their generating area." },
      ],
      mcqs: [
        ["EASY", "Spring tides occur at", ["new and full moon", "quarter moons", "midnight only", "the equinoxes only"], "A", "Sun and Moon aligned.", "Tides"],
        ["EASY", "A semidiurnal tide has a period of about", ["12.42 h", "24 h", "6 h", "1 h"], "A", "Half a lunar day.", "Tides"],
        ["MEDIUM", "A 20 m/s wind over a 100 km fetch gives (fetch-limited) H_s of about", ["3.2 m", "8.6 m", "1 m", "20 m"], "A", "0.0016 × 49.5 × 400/9.81.", "Wind waves"],
        ["MEDIUM", "Fully developed, the same wind gives H_s of about", ["8.6 m", "3.2 m", "4 m", "21 m"], "A", "0.21 × 400/9.81.", "Wind waves"],
        ["HARD", "A lunar day lasts about", ["24.84 h", "24 h", "12.42 h", "29.5 days"], "A", "Moon advances in orbit.", "Tides"],
        ["HARD", "The Moon's tide-raising force relative to the Sun's is about", ["2.2 times", "0.46 times", "equal", "100 times"], "A", "Closer distance.", "Tides"],
      ],
    },
    "Ports, harbours and dredging": {
      lesson: [
        { id: "struct", type: "text", heading: "Port structures", body: "Breakwaters (rubble-mound, vertical caisson) shelter harbours. Berths include quays, jetties and liquid-bulk berths with breasting dolphins (absorbing berthing energy) and mooring dolphins. Channels and basins are dredged with cutter-suction, trailing-suction hopper, grab or bucket dredgers." },
        { id: "f", type: "formula", label: "Design relations", expression: "channel depth = draught + squat + wave allowance + under-keel clearance;  Hudson armour weight W = ρ_r gH³/[K_D Δ³ cot α],  Δ = ρ_r/ρ_w − 1" },
      ],
      mcqs: [
        ["EASY", "A breasting dolphin", ["absorbs the berthing energy of a ship", "lights the harbour", "dredges the channel", "stores oil"], "A", "Fendered structure.", "Structures"],
        ["EASY", "A trailing-suction hopper dredger", ["sucks sediment while sailing and stores it in a hopper", "uses a grab only", "drills rock", "builds breakwaters"], "A", "TSHD.", "Dredging"],
        ["MEDIUM", "Draught 14 m, squat 1.0 m, UKC 10% of draught and wave allowance 0.6 m need a channel depth of", ["17 m", "15 m", "16.4 m", "20 m"], "A", "14 + 1 + 1.4 + 0.6.", "Channels"],
        ["MEDIUM", "Dredging 4 Mm³ with a 10 000 m³ hopper making 4 loads a day takes", ["100 days", "40 days", "400 days", "25 days"], "A", "4 × 10⁶/40 000.", "Dredging"],
        ["HARD", "Hudson with ρ_r = 2650 kg/m³, H = 4 m, K_D = 4 and cot α = 2 gives armour units of about", ["5.3 t", "53 t", "1.3 t", "10.6 t"], "A", "52 kN/9.81.", "Breakwaters"],
        ["HARD", "By Hudson's formula, armour weight varies with design wave height as", ["H³", "H", "H²", "√H"], "A", "Cubic.", "Breakwaters"],
      ],
    },
  },
};
