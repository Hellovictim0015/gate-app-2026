// AE · Flight Mechanics and Space Dynamics topics, and the one Engineering Mathematics topic not shared with
// other branches: lessons and practice MCQs (original content). Keyed by subject, then topic, exactly as in
// db/data/gate2027-syllabus.json. ISA sea level: 288.15 K, 101 325 Pa, 1.225 kg/m³; μ_earth = 3.986 × 10¹⁴ m³/s².
import type { TopicContent } from "./types";

export const AE_FLIGHT: Record<string, Record<string, TopicContent>> = {
  "Differential Equations": {
    "Classification of partial differential equations": {
      lesson: [
        { id: "disc", type: "formula", label: "Second-order linear PDE A u_xx + B u_xy + C u_yy + … = 0", expression: "B² − 4AC < 0: elliptic;  = 0: parabolic;  > 0: hyperbolic" },
        { id: "types", type: "table", caption: "Prototypes", headers: ["Type", "Equation", "Physics"], rows: [["Elliptic", "u_xx + u_yy = 0", "Steady potential flow, steady conduction"], ["Parabolic", "u_t = α u_xx", "Diffusion, unsteady conduction"], ["Hyperbolic", "u_tt = c² u_xx", "Waves, supersonic flow"]] },
        { id: "mixed", type: "callout", variant: "tip", body: "When A, B, C depend on position the type can change: the Tricomi equation y u_xx + u_yy = 0 is elliptic for y > 0 and hyperbolic for y < 0, just as transonic flow is subsonic in one region and supersonic in another." },
      ],
      mcqs: [
        ["EASY", "Laplace's equation u_xx + u_yy = 0 is", ["elliptic", "parabolic", "hyperbolic", "first order"], "A", "B² − 4AC = −4.", "Types"],
        ["EASY", "The one-dimensional heat equation u_t = α u_xx is", ["parabolic", "elliptic", "hyperbolic", "nonlinear"], "A", "B² − 4AC = 0.", "Types"],
        ["MEDIUM", "u_xx + 4u_xy + 4u_yy = 0 is", ["parabolic", "elliptic", "hyperbolic", "undefined"], "A", "16 − 16 = 0.", "Discriminant"],
        ["MEDIUM", "u_xx − 2u_xy − 3u_yy = 0 is", ["hyperbolic", "parabolic", "elliptic", "mixed"], "A", "4 + 12 = 16 > 0.", "Discriminant"],
        ["HARD", "The Tricomi equation y u_xx + u_yy = 0 is hyperbolic where", ["y < 0", "y > 0", "y = 1", "everywhere"], "A", "B² − 4AC = −4y.", "Mixed type"],
        ["HARD", "Steady supersonic small-perturbation flow (M > 1) is governed by an equation that is", ["hyperbolic", "elliptic", "parabolic", "algebraic"], "A", "(1 − M²)φ_xx + φ_yy = 0 with 1 − M² < 0.", "Aerodynamics"],
      ],
    },
  },

  "Atmosphere and Aircraft Basics": {
    "Standard atmosphere and pressure altitude": {
      lesson: [
        { id: "isa", type: "formula", label: "Troposphere (0–11 km), lapse rate 6.5 K/km", expression: "T = 288.15 − 0.0065h;  p/p₀ = (T/T₀)^5.256;  ρ/ρ₀ = (T/T₀)^4.256" },
        { id: "strat", type: "formula", label: "Lower stratosphere (11–20 km), isothermal at 216.65 K", expression: "p = p₁₁ exp[−g(h − 11 000)/(RT)],  RT/g ≈ 6.34 km" },
        { id: "alt", type: "text", heading: "Altitudes", body: "Geometric altitude is height above sea level. Pressure altitude is the ISA altitude having the measured pressure (what an altimeter set to 1013.25 hPa shows); density altitude is the ISA altitude having the actual density, which sets aircraft performance." },
      ],
      mcqs: [
        ["EASY", "The ISA temperature lapse rate in the troposphere is", ["6.5 K/km", "9.8 K/km", "2 K/km", "zero"], "A", "Standard value.", "ISA"],
        ["EASY", "Pressure altitude is", ["the standard-atmosphere altitude with the same pressure", "height above the ground", "height above the runway", "the altitude with the same density"], "A", "Altimeter at 1013.25 hPa.", "Altitudes"],
        ["MEDIUM", "ISA temperature at 5 km is about", ["255.7 K", "288.2 K", "216.7 K", "250 K"], "A", "288.15 − 32.5.", "ISA"],
        ["MEDIUM", "The ISA temperature in the lower stratosphere is", ["216.65 K", "288.15 K", "250 K", "196 K"], "A", "Isothermal layer.", "ISA"],
        ["HARD", "The ISA density ratio at 5 km is about", ["0.60", "0.53", "0.89", "0.75"], "A", "0.8872^4.256.", "ISA"],
        ["HARD", "In the isothermal stratosphere, pressure falls by a factor e every", ["≈ 6.3 km", "≈ 11 km", "≈ 1 km", "≈ 20 km"], "A", "RT/g = 287 × 216.65/9.81.", "Stratosphere"],
      ],
    },
    "Airspeeds: indicated, calibrated, equivalent and true": {
      lesson: [
        { id: "chain", type: "text", heading: "From IAS to TAS", body: "Indicated airspeed (IAS), corrected for instrument and position errors, gives calibrated airspeed (CAS); corrected for compressibility, it gives equivalent airspeed (EAS); corrected for density, it gives true airspeed (TAS)." },
        { id: "eas", type: "formula", label: "Equivalent airspeed", expression: "½ρ₀V_E² = ½ρV²  ⇒  V_E = V√σ,  σ = ρ/ρ₀" },
        { id: "note", type: "callout", variant: "note", body: "Since dynamic pressure fixes the aerodynamic forces, stall occurs at the same EAS at every altitude, while TAS grows with height." },
      ],
      mcqs: [
        ["EASY", "Equivalent airspeed relates to true airspeed by", ["V_E = V√σ", "V_E = V/σ", "V_E = Vσ", "V_E = V"], "A", "Equal dynamic pressure.", "EAS"],
        ["EASY", "IAS corrected for instrument and position errors is", ["calibrated airspeed", "true airspeed", "equivalent airspeed", "ground speed"], "A", "CAS.", "Chain"],
        ["MEDIUM", "TAS 200 m/s at σ = 0.25 corresponds to an EAS of", ["100 m/s", "50 m/s", "200 m/s", "400 m/s"], "A", "200 × 0.5.", "EAS"],
        ["MEDIUM", "EAS 100 m/s at σ = 0.5 corresponds to a TAS of about", ["141 m/s", "71 m/s", "200 m/s", "100 m/s"], "A", "100/√0.5.", "TAS"],
        ["HARD", "Dynamic pressure at an EAS of 100 m/s is", ["6125 Pa", "12 250 Pa", "3063 Pa", "61 250 Pa"], "A", "½ × 1.225 × 10⁴.", "Dynamic pressure"],
        ["HARD", "At low speeds and low altitudes, CAS and EAS are nearly equal because", ["the compressibility correction is negligible", "density is constant", "position error is zero", "TAS equals EAS"], "A", "Small Mach number.", "Chain"],
      ],
    },
    "Aircraft configuration, controls and flight instruments": {
      lesson: [
        { id: "ctrl", type: "table", caption: "Primary controls", headers: ["Surface", "Motion", "Axis"], rows: [["Elevator", "Pitch", "Lateral (y)"], ["Ailerons", "Roll", "Longitudinal (x)"], ["Rudder", "Yaw", "Normal (z)"]] },
        { id: "inst", type: "table", caption: "Pitot–static and gyro instruments", headers: ["Instrument", "Senses"], rows: [["Altimeter", "Static pressure"], ["Airspeed indicator", "Pitot minus static pressure"], ["Vertical speed indicator", "Rate of change of static pressure (calibrated leak)"], ["Turn and bank indicator", "Rate gyro plus ball inclinometer"]] },
        { id: "asi", type: "formula", label: "Airspeed indicator (incompressible)", expression: "V = √(2(p₀ − p)/ρ₀)" },
      ],
      mcqs: [
        ["EASY", "The elevator controls", ["pitch", "roll", "yaw", "thrust"], "A", "Tailplane surface.", "Controls"],
        ["EASY", "An altimeter senses", ["static pressure", "pitot pressure", "temperature", "angular rate"], "A", "Pressure altitude.", "Instruments"],
        ["MEDIUM", "Ailerons rotate the airplane about its", ["longitudinal axis", "lateral axis", "normal axis", "wing chord"], "A", "Roll.", "Controls"],
        ["MEDIUM", "The vertical speed indicator responds to", ["the rate of change of static pressure", "pitot pressure", "total temperature", "gyro precession"], "A", "Calibrated leak.", "Instruments"],
        ["HARD", "A pitot–static difference of 6125 Pa gives an indicated airspeed of", ["100 m/s", "70.7 m/s", "141 m/s", "50 m/s"], "A", "√(2 × 6125/1.225).", "Airspeed indicator"],
        ["HARD", "The turn and bank indicator combines", ["a rate gyroscope and a ball inclinometer", "a barometer and a thermometer", "two pitot tubes", "an accelerometer and a compass"], "A", "Turn rate and slip.", "Instruments"],
      ],
    },
    "Aerodynamic forces and moments, angle of attack and sideslip": {
      lesson: [
        { id: "coef", type: "formula", label: "Coefficients (q = ½ρV²)", expression: "L = qSC_L;  D = qSC_D;  M = qScC_m" },
        { id: "angles", type: "text", heading: "Angles and axes", body: "Lift acts normal and drag parallel to the free stream. Angle of attack α is between the body x axis (or chord) and the relative wind in the plane of symmetry; sideslip β is the angle of the velocity out of that plane. Body-axis moments are rolling L, pitching M and yawing N." },
        { id: "rot", type: "formula", label: "Body-axis normal and axial forces", expression: "N = L cos α + D sin α;  A = D cos α − L sin α" },
      ],
      mcqs: [
        ["EASY", "Lift is defined", ["perpendicular to the free stream", "along the chord", "along the free stream", "perpendicular to the chord"], "A", "Wind axes.", "Definitions"],
        ["EASY", "Sideslip is the angle between the velocity vector and", ["the plane of symmetry", "the horizon", "the chord line", "the wing span"], "A", "β.", "Angles"],
        ["MEDIUM", "q = 6125 Pa, S = 20 m² and C_L = 0.5 give a lift of", ["61.25 kN", "122.5 kN", "30.6 kN", "6.1 kN"], "A", "6125 × 20 × 0.5.", "Coefficients"],
        ["MEDIUM", "The pitching moment coefficient uses as reference length the", ["mean aerodynamic chord", "span", "fuselage length", "tail arm"], "A", "M = qScC_m.", "Coefficients"],
        ["HARD", "L = 1000 N and D = 100 N at α = 10° give a normal force of about", ["1002 N", "985 N", "1100 N", "900 N"], "A", "984.8 + 17.4.", "Body axes"],
        ["HARD", "The axial force in that case is about", ["−75 N", "75 N", "98 N", "−174 N"], "A", "98.5 − 173.6.", "Body axes"],
      ],
    },
    "High-lift devices": {
      lesson: [
        { id: "types", type: "table", caption: "Devices", headers: ["Device", "Effect"], rows: [["Plain and split flaps", "Add camber: higher C_L at a given α"], ["Slotted and Fowler flaps", "Camber plus slot energy (and area for Fowler)"], ["Slats and leading-edge flaps", "Delay stall to a higher α"], ["Boundary-layer control", "Suction or blowing keeps flow attached"]] },
        { id: "vs", type: "formula", label: "Stall speed", expression: "V_s = √(2W/(ρSC_Lmax))" },
      ],
      mcqs: [
        ["EASY", "Leading-edge slats mainly", ["delay stall to a higher angle of attack", "reduce wing area", "increase drag only", "reduce camber"], "A", "Energise the boundary layer.", "Devices"],
        ["EASY", "A Fowler flap increases", ["both camber and wing area", "only thickness", "only sweep", "only span"], "A", "Slides aft.", "Devices"],
        ["MEDIUM", "W = 50 kN, S = 25 m², sea level, C_Lmax = 1.5 give a stall speed of about", ["46.7 m/s", "36.9 m/s", "57.1 m/s", "40 m/s"], "A", "√(100 000/45.94).", "Stall speed"],
        ["MEDIUM", "Raising C_Lmax to 2.4 with flaps lowers it to about", ["36.9 m/s", "29.2 m/s", "46.7 m/s", "41.3 m/s"], "A", "V_s ∝ 1/√C_Lmax.", "Stall speed"],
        ["HARD", "To cut stall speed by 20%, C_Lmax must rise by about", ["56%", "20%", "25%", "44%"], "A", "1/0.8² = 1.5625.", "Stall speed"],
        ["HARD", "Trailing-edge flaps shift the C_L–α curve", ["upward, with zero-lift α more negative", "downward", "to a steeper slope only", "nowhere"], "A", "Added camber.", "Flaps"],
      ],
    },
  },

  "Airplane Performance": {
    "Drag polar and lift curve": {
      lesson: [
        { id: "polar", type: "formula", label: "Parabolic drag polar", expression: "C_D = C_D0 + KC_L²,  K = 1/(πeAR)" },
        { id: "ld", type: "formula", label: "Best lift-to-drag ratio", expression: "C_L* = √(C_D0/K);  (L/D)_max = 1/(2√(KC_D0))" },
        { id: "slope", type: "formula", label: "Finite-wing lift slope", expression: "a = a₀/(1 + a₀/(πeAR)),  C_L = a(α − α_L0)" },
        { id: "ex", type: "example", title: "Worked example", question: "C_D0 = 0.02, AR = 8, e = 0.8.", steps: ["K = 1/(π × 6.4) = 0.0497.", "(L/D)_max = 1/(2√(0.000995))."], answer: "≈ 15.9 at C_L ≈ 0.63" },
      ],
      mcqs: [
        ["EASY", "Induced drag coefficient varies as", ["C_L²", "C_L", "1/C_L", "√C_L"], "A", "KC_L².", "Polar"],
        ["EASY", "A positively cambered airfoil has a zero-lift angle of attack that is", ["negative", "positive", "zero", "90°"], "A", "Lifts at α = 0.", "Lift curve"],
        ["MEDIUM", "AR = 8 and e = 0.8 give K of about", ["0.0497", "0.0398", "0.125", "0.0625"], "A", "1/(π × 6.4).", "Polar"],
        ["MEDIUM", "With C_D0 = 0.02, the maximum L/D is about", ["15.9", "12.5", "25", "31.7"], "A", "1/(2√0.000995).", "L/D"],
        ["HARD", "It occurs at C_L of about", ["0.63", "0.40", "1.0", "0.32"], "A", "√(0.02/0.0497).", "L/D"],
        ["HARD", "With a₀ = 2π per rad, the wing lift-curve slope is about", ["4.79 per rad", "6.28 per rad", "3.14 per rad", "5.5 per rad"], "A", "6.283/1.3125.", "Lift slope"],
      ],
    },
    "Steady level flight and minimum drag": {
      lesson: [
        { id: "eq", type: "formula", label: "Steady level flight", expression: "L = W, T = D;  D = qSC_D0 + KW²/(qS)" },
        { id: "md", type: "formula", label: "Minimum drag", expression: "D_min = 2W√(KC_D0) = W/(L/D)_max;  V_md = √((2W/(ρS))√(K/C_D0))" },
        { id: "mp", type: "text", heading: "Minimum power", body: "Power required P = DV is least at C_L = √(3C_D0/K), where induced drag is three times parasite drag; V_mp = 3^(−1/4) V_md ≈ 0.76 V_md. At minimum drag the two drags are equal." },
      ],
      mcqs: [
        ["EASY", "In steady level flight", ["L = W and T = D", "L = D and T = W", "T = 0", "L = 0"], "A", "Equilibrium.", "Equations"],
        ["EASY", "At minimum drag, induced drag equals", ["parasite drag", "zero", "twice parasite drag", "thrust squared"], "A", "dD/dV = 0.", "Minimum drag"],
        ["MEDIUM", "W = 50 kN, C_D0 = 0.02 and K = 0.05 give a minimum drag of about", ["3.16 kN", "2.5 kN", "5 kN", "1.58 kN"], "A", "2W√0.001.", "Minimum drag"],
        ["MEDIUM", "With S = 25 m² at sea level, the minimum-drag speed is about", ["71.9 m/s", "54.6 m/s", "60 m/s", "90 m/s"], "A", "√(100 000/(30.625 × 0.632)).", "V_md"],
        ["HARD", "The minimum-power speed is about", ["0.76 V_md", "1.32 V_md", "0.5 V_md", "V_md"], "A", "3^(−1/4).", "Minimum power"],
        ["HARD", "At minimum power, induced drag is", ["three times parasite drag", "equal to parasite drag", "one third of parasite drag", "zero"], "A", "C_L² = 3C_D0/K.", "Minimum power"],
      ],
    },
    "Climb, descent and ceilings": {
      lesson: [
        { id: "roc", type: "formula", label: "Climb", expression: "rate of climb = (T − D)V/W = excess power/W;  sin γ = (T − D)/W" },
        { id: "glide", type: "formula", label: "Power-off glide", expression: "tan γ = 1/(L/D);  ground distance = h(L/D)" },
        { id: "ceil", type: "text", heading: "Ceilings", body: "Excess power falls with altitude. The absolute ceiling has zero maximum rate of climb; the service ceiling has 0.5 m/s (100 ft/min)." },
      ],
      mcqs: [
        ["EASY", "At the absolute ceiling, the maximum rate of climb is", ["zero", "0.5 m/s", "5 m/s", "maximum"], "A", "No excess power.", "Ceilings"],
        ["EASY", "The service ceiling corresponds to a maximum climb rate of", ["0.5 m/s (100 ft/min)", "zero", "5 m/s", "10 m/s"], "A", "Practical limit.", "Ceilings"],
        ["MEDIUM", "W = 50 kN, T = 8 kN, D = 4 kN at 80 m/s give a rate of climb of", ["6.4 m/s", "3.2 m/s", "12.8 m/s", "8 m/s"], "A", "4000 × 80/50 000.", "Rate of climb"],
        ["MEDIUM", "Gliding with L/D = 15 from 2 km covers about", ["30 km", "15 km", "7.5 km", "2 km"], "A", "2 × 15.", "Glide"],
        ["HARD", "The climb angle in the first case is about", ["4.6°", "8°", "2.3°", "0.08°"], "A", "asin 0.08.", "Climb angle"],
        ["HARD", "The flattest glide occurs at", ["maximum L/D", "maximum C_L", "minimum C_L", "minimum power"], "A", "tan γ = D/L.", "Glide"],
      ],
    },
    "Range and endurance": {
      lesson: [
        { id: "jet", type: "formula", label: "Jet (Breguet), TSFC c_t", expression: "R = (V/c_t)(L/D) ln(W₀/W₁);  E = (1/c_t)(L/D) ln(W₀/W₁)" },
        { id: "best", type: "table", caption: "Best aerodynamic condition", headers: ["", "Jet", "Propeller"], rows: [["Max range", "max √C_L/C_D (C_L = √(C_D0/3K))", "max L/D"], ["Max endurance", "max L/D", "max C_L^1.5/C_D"]] },
        { id: "ex", type: "example", title: "Worked example", question: "Jet at 250 m/s, c_t = 0.6 per hour, L/D = 15, W₀/W₁ = 1.25.", steps: ["ln 1.25 = 0.2231; c_t = 1/6000 per second.", "R = 250 × 6000 × 15 × 0.2231 m."], answer: "≈ 5020 km; endurance ≈ 5.6 h" },
      ],
      mcqs: [
        ["EASY", "Maximum endurance of a jet occurs at", ["maximum L/D", "maximum C_L^1.5/C_D", "maximum √C_L/C_D", "minimum C_L"], "A", "Least thrust, least fuel flow.", "Jet"],
        ["EASY", "Maximum range of a propeller aircraft occurs at", ["maximum L/D", "maximum √C_L/C_D", "maximum C_L", "stall"], "A", "Breguet for props.", "Propeller"],
        ["MEDIUM", "In the worked example, the range is about", ["5020 km", "3350 km", "7500 km", "1255 km"], "A", "Breguet.", "Breguet"],
        ["MEDIUM", "Its endurance is about", ["5.6 h", "3.7 h", "8.3 h", "1.25 h"], "A", "6000 × 15 × 0.2231 s.", "Endurance"],
        ["HARD", "Maximum jet range occurs at C_L =", ["√(C_D0/(3K))", "√(C_D0/K)", "√(3C_D0/K)", "C_D0/K"], "A", "Max √C_L/C_D.", "Jet"],
        ["HARD", "Raising W₀/W₁ from 1.25 to 1.5 multiplies Breguet range by about", ["1.82", "1.2", "1.5", "2.25"], "A", "ln 1.5/ln 1.25.", "Breguet"],
      ],
    },
    "Turning flight, load factor and the V–n diagram": {
      lesson: [
        { id: "turn", type: "formula", label: "Level coordinated turn at bank φ", expression: "n = L/W = 1/cos φ;  R = V²/(g√(n² − 1));  ω = g√(n² − 1)/V" },
        { id: "vn", type: "text", heading: "V–n diagram", body: "The flight envelope is bounded by stall curves n = (V/V_s)² (positive and negative), the limit load factors and the dive speed. The manoeuvring (corner) speed V_A = V_s√n_max is where stall and the structural limit meet: the tightest, fastest turn." },
        { id: "stall", type: "formula", label: "Stall in a turn", expression: "V_s,turn = V_s√n" },
      ],
      mcqs: [
        ["EASY", "The load factor in a level 60° banked turn is", ["2", "1.5", "1.15", "4"], "A", "1/cos 60°.", "Load factor"],
        ["EASY", "On a V–n diagram, the manoeuvring speed is where", ["the stall curve meets the limit load factor", "drag is minimum", "the dive speed is reached", "n = 1"], "A", "Corner point.", "V–n diagram"],
        ["MEDIUM", "A 60° banked turn at 100 m/s has a radius of about", ["589 m", "1019 m", "340 m", "1180 m"], "A", "10⁴/(9.81 × 1.732).", "Turn"],
        ["MEDIUM", "Its turn rate is about", ["9.7°/s", "5.6°/s", "17°/s", "1°/s"], "A", "0.17 rad/s.", "Turn"],
        ["HARD", "V_s = 40 m/s and n_max = 4 give a manoeuvring speed of", ["80 m/s", "160 m/s", "56.6 m/s", "40 m/s"], "A", "40√4.", "V–n diagram"],
        ["HARD", "The same airplane stalls in a 60° banked turn at about", ["56.6 m/s", "40 m/s", "80 m/s", "46.2 m/s"], "A", "40√2.", "Stall in turns"],
      ],
    },
    "Take-off and landing": {
      lesson: [
        { id: "speeds", type: "text", heading: "Speeds", body: "Lift-off at about 1.2 V_s and approach or touchdown at about 1.3 V_s give a stall margin. Near the ground, ground effect reduces induced drag." },
        { id: "roll", type: "formula", label: "Ground roll (mean net force F)", expression: "s = V_LO²/(2a),  a = Fg/W,  F = T − D − μ(W − L)" },
        { id: "scale", type: "formula", label: "Scaling", expression: "s ≈ 1.44W²/(gρSC_LmaxT)  ⇒  s ∝ W²/(ρC_LmaxT)" },
      ],
      mcqs: [
        ["EASY", "Lift-off speed is typically about", ["1.2 V_s", "0.8 V_s", "2 V_s", "V_s"], "A", "Stall margin.", "Speeds"],
        ["EASY", "Ground effect", ["reduces induced drag", "increases induced drag", "has no effect", "reduces lift slope to zero"], "A", "Downwash restricted.", "Ground effect"],
        ["MEDIUM", "V_LO = 60 m/s with W = 50 kN and a net force of 15 kN gives a ground roll of about", ["612 m", "306 m", "1224 m", "400 m"], "A", "a = 2.94 m/s².", "Ground roll"],
        ["MEDIUM", "A 10% heavier airplane needs a ground roll about", ["21% longer", "10% longer", "5% longer", "33% longer"], "A", "s ∝ W².", "Scaling"],
        ["HARD", "Taking off where σ = 0.8 (thrust unchanged) lengthens the roll by", ["25%", "20%", "12%", "56%"], "A", "s ∝ 1/ρ.", "Scaling"],
        ["HARD", "With T = 15 kN and rolling friction μ = 0.02 (lift and drag neglected), the roll is about", ["655 m", "612 m", "700 m", "580 m"], "A", "Net 14 kN, a = 2.75 m/s².", "Ground roll"],
      ],
    },
    "Effect of head, tail and cross winds": {
      lesson: [
        { id: "comp", type: "formula", label: "Wind at angle θ to the runway or track", expression: "headwind = V_w cos θ;  crosswind = V_w sin θ;  ground speed = TAS − headwind" },
        { id: "wca", type: "formula", label: "Wind correction angle", expression: "sin(WCA) = crosswind/TAS" },
        { id: "eff", type: "text", heading: "Effects", body: "A headwind shortens take-off and landing rolls (s ∝ (V − V_w)²) and cuts range; a tailwind does the opposite. Endurance, being a time, is unaffected by a steady wind; the best-range speed rises in a headwind." },
      ],
      mcqs: [
        ["EASY", "A tailwind", ["increases ground speed", "reduces ground speed", "has no effect on ground speed", "increases stall speed"], "A", "GS = TAS + V_w.", "Components"],
        ["EASY", "Endurance in a steady wind is", ["unchanged", "longer in a headwind", "shorter in a tailwind", "zero"], "A", "Time aloft depends on fuel flow.", "Effects"],
        ["MEDIUM", "A 20 m/s wind 30° off the runway gives a crosswind of", ["10 m/s", "17.3 m/s", "20 m/s", "5 m/s"], "A", "20 sin 30°.", "Components"],
        ["MEDIUM", "A 10 m/s crosswind at TAS 50 m/s needs a wind correction angle of about", ["11.5°", "5.7°", "20°", "11.3°"], "A", "asin 0.2.", "WCA"],
        ["HARD", "A 10 m/s headwind with V_LO = 60 m/s cuts the ground roll to about", ["69% of its still-air value", "83%", "50%", "90%"], "A", "(50/60)².", "Take-off"],
        ["HARD", "Flying 5 h at TAS 100 m/s into a 20 m/s headwind covers", ["1440 km", "1800 km", "2160 km", "1000 km"], "A", "80 × 18 000 m.", "Range"],
      ],
    },
  },

  "Static Stability": {
    "Longitudinal static stability and the neutral point": {
      lesson: [
        { id: "crit", type: "text", heading: "Criteria", body: "For a statically stable, trimmable airplane, C_m,α < 0 (a nose-up gust produces a restoring nose-down moment) and C_m0 > 0 (so trim occurs at positive lift)." },
        { id: "np", type: "formula", label: "Stick-fixed neutral point (fraction of chord)", expression: "h_n = h_ac + V_H η (a_t/a)(1 − dε/dα),  V_H = l_t S_t/(S c̄)" },
        { id: "sm", type: "formula", label: "Static margin", expression: "SM = h_n − h;  C_m,α = −a · SM" },
      ],
      mcqs: [
        ["EASY", "Longitudinal static stability requires", ["dC_m/dα < 0", "dC_m/dα > 0", "C_m0 < 0", "dC_L/dα < 0"], "A", "Restoring moment.", "Criteria"],
        ["EASY", "The static margin is", ["h_n − h_cg", "h_cg − h_ac", "h_ac − h_n", "V_H"], "A", "CG ahead of NP.", "Static margin"],
        ["MEDIUM", "l_t = 5 m, S_t = 4 m², S = 20 m² and c̄ = 1.5 m give a tail volume ratio of", ["0.667", "1.5", "0.2", "0.333"], "A", "20/30.", "Tail volume"],
        ["MEDIUM", "h_ac = 0.25, V_H = 0.6, η = 1, a_t/a = 0.8 and dε/dα = 0.4 put the neutral point at", ["0.538c", "0.25c", "0.73c", "0.43c"], "A", "0.25 + 0.6 × 0.8 × 0.6.", "Neutral point"],
        ["HARD", "With the CG at 0.30c and a = 5 per rad, C_m,α is about", ["−1.19 per rad", "−0.24 per rad", "1.19 per rad", "−2.69 per rad"], "A", "−5 × 0.238.", "Static margin"],
        ["HARD", "If the CG moves aft of the neutral point, the airplane becomes", ["statically unstable in pitch", "more stable", "directionally unstable", "unable to roll"], "A", "Negative static margin.", "Criteria"],
      ],
    },
    "Stick-free stability, hinge moments and stick forces": {
      lesson: [
        { id: "ch", type: "formula", label: "Elevator hinge moment", expression: "C_h = C_h0 + b₁α_t + b₂δ_e;  H = C_h q_t S_e c_e" },
        { id: "free", type: "formula", label: "Free elevator", expression: "δ_float = −(b₁/b₂)α_t;  tail lift slope × (1 − τ b₁/b₂)" },
        { id: "txt", type: "text", heading: "Consequences", body: "A floating elevator reduces tail effectiveness, so the stick-free neutral point lies ahead of the stick-fixed one. The pilot feels stick force F = G·H (G = gearing). Horn and aerodynamic balance reduce b₁ and b₂; a trim tab sets the hinge moment, and hence the stick force, to zero at the trim speed." },
      ],
      mcqs: [
        ["EASY", "A trim tab is used to", ["reduce the stick force to zero", "increase the stall speed", "add dihedral", "raise the ceiling"], "A", "Zero hinge moment at trim.", "Tabs"],
        ["EASY", "Compared with stick-fixed, the stick-free neutral point is", ["further forward (less stable)", "further aft", "the same", "at the tail"], "A", "Floating elevator.", "Stick-free"],
        ["MEDIUM", "b₁ = −0.1, b₂ = −0.25 and α_t = 4° give a floating angle of", ["−1.6°", "1.6°", "−10°", "−0.4°"], "A", "−(b₁/b₂)α_t.", "Float"],
        ["MEDIUM", "With τ = 0.5, the free-elevator factor on tail effectiveness is", ["0.8", "0.6", "1.2", "0.5"], "A", "1 − 0.5 × 0.4.", "Float"],
        ["HARD", "C_h = −0.01, q_t = 5000 Pa, S_e = 2 m² and c_e = 0.3 m give a hinge moment of magnitude", ["30 N·m", "300 N·m", "3 N·m", "15 N·m"], "A", "0.01 × 5000 × 0.6.", "Hinge moment"],
        ["HARD", "With a gearing of 2 rad/m, the stick force is about", ["60 N", "15 N", "30 N", "120 N"], "A", "F = G·H.", "Stick force"],
      ],
    },
    "Directional static stability": {
      lesson: [
        { id: "crit", type: "text", heading: "Weathercock stability", body: "Directional stability requires C_n,β > 0: in sideslip, a yawing moment turns the nose into the relative wind. The vertical tail is the main stabilising contributor; the fuselage (especially forward of the CG) is destabilising." },
        { id: "vt", type: "formula", label: "Vertical-tail contribution", expression: "C_n,β,v = V_v η_v a_v (1 + dσ/dβ),  V_v = l_v S_v/(S b)" },
      ],
      mcqs: [
        ["EASY", "Directional static stability requires", ["C_n,β > 0", "C_n,β < 0", "C_l,β > 0", "C_m,α > 0"], "A", "Weathercock.", "Criteria"],
        ["EASY", "The fuselage's contribution to directional stability is usually", ["destabilising", "strongly stabilising", "zero", "the largest stabilising term"], "A", "Side force ahead of CG.", "Contributions"],
        ["MEDIUM", "l_v = 6 m, S_v = 3 m², S = 20 m² and b = 10 m give a vertical-tail volume ratio of", ["0.09", "0.9", "0.18", "0.3"], "A", "18/200.", "Tail volume"],
        ["MEDIUM", "With a_v = 3 per rad and η_v(1 + dσ/dβ) = 1, the tail contribution is", ["0.27 per rad", "0.09 per rad", "3 per rad", "0.03 per rad"], "A", "0.09 × 3.", "Tail contribution"],
        ["HARD", "Adding a fuselage contribution of −0.10 per rad leaves a total of about", ["0.0030 per degree", "0.17 per degree", "0.0047 per degree", "−0.0017 per degree"], "A", "0.17/57.3.", "Total"],
        ["HARD", "Which change increases directional stability?", ["A longer tail arm or a dorsal fin", "A longer nose", "Removing the fin", "Moving the fin forward"], "A", "Larger V_v.", "Design"],
      ],
    },
    "Lateral static stability: dihedral and sweep": {
      lesson: [
        { id: "crit", type: "text", heading: "Dihedral effect", body: "Lateral stability requires C_l,β < 0: in a sideslip the airplane rolls away from the slip. Dihedral, sweepback, a high wing and a tall fin above the CG are stabilising; anhedral and a low wing are destabilising." },
        { id: "dih", type: "formula", label: "Dihedral contribution (taper ratio λ)", expression: "C_l,β ≈ −(aΓ/6)(1 + 2λ)/(1 + λ)" },
        { id: "mode", type: "callout", variant: "note", body: "Balance matters: strong lateral but weak directional stability gives Dutch roll; strong directional but weak lateral stability gives spiral divergence. High-wing swept transports use anhedral to cut excess dihedral effect." },
      ],
      mcqs: [
        ["EASY", "Lateral static stability requires", ["C_l,β < 0", "C_l,β > 0", "C_n,β < 0", "C_m,α > 0"], "A", "Dihedral effect.", "Criteria"],
        ["EASY", "Sweepback", ["increases the dihedral effect", "removes the dihedral effect", "makes the wing directionally unstable", "has no lateral effect"], "A", "Effective dihedral.", "Sweep"],
        ["MEDIUM", "Compared with a low wing, a high wing is laterally", ["more stable", "less stable", "neutral", "unstable"], "A", "Fuselage cross-flow.", "Wing position"],
        ["MEDIUM", "a = 5 per rad, Γ = 5° and λ = 1 give C_l,β of about", ["−0.109 per rad", "−0.073 per rad", "−0.436 per rad", "0.109 per rad"], "A", "−(5 × 0.0873)/4.", "Dihedral"],
        ["HARD", "With λ = 0.5 instead, it is about", ["−0.097 per rad", "−0.109 per rad", "−0.073 per rad", "−0.145 per rad"], "A", "(2/1.5)/6 factor.", "Dihedral"],
        ["HARD", "Strong directional and weak lateral stability tends to cause", ["spiral divergence", "Dutch roll", "phugoid", "short-period instability"], "A", "Slow divergent spiral.", "Balance"],
      ],
    },
  },

  "Flight Dynamics": {
    "Rigid-body equations of motion and Euler angles": {
      lesson: [
        { id: "eom", type: "formula", label: "Body-axis equations", expression: "F = m(V̇ + ω × V);  M = Iω̇ + ω × Iω" },
        { id: "euler", type: "formula", label: "Euler angles (yaw ψ, pitch θ, roll φ: 3-2-1)", expression: "φ̇ = p + (q sin φ + r cos φ) tan θ;  θ̇ = q cos φ − r sin φ;  ψ̇ = (q sin φ + r cos φ)/cos θ" },
        { id: "dec", type: "text", heading: "Decoupling", body: "Six degrees of freedom need 12 states. For small perturbations about symmetric wings-level flight, the longitudinal set (u, w, q, θ) decouples from the lateral-directional set (v, p, r, φ, ψ). The Euler rates are singular at θ = ±90° (gimbal lock), so simulations often use quaternions." },
      ],
      mcqs: [
        ["EASY", "The standard aircraft Euler-angle sequence is", ["yaw, pitch, roll (3-2-1)", "roll, pitch, yaw (1-2-3)", "pitch, yaw, roll", "any order"], "A", "ψ, θ, φ.", "Euler angles"],
        ["EASY", "The Euler-angle kinematic equations become singular at", ["θ = ±90°", "φ = ±90°", "ψ = 0", "θ = 0"], "A", "tan θ and 1/cos θ.", "Gimbal lock"],
        ["MEDIUM", "φ = 30°, θ = 0, q = 0.1 rad/s and r = 0.2 rad/s give θ̇ of about", ["−0.013 rad/s", "0.087 rad/s", "0.1 rad/s", "−0.1 rad/s"], "A", "0.0866 − 0.1.", "Kinematics"],
        ["MEDIUM", "In the same state, ψ̇ is about", ["0.223 rad/s", "0.2 rad/s", "0.05 rad/s", "0.173 rad/s"], "A", "0.05 + 0.173.", "Kinematics"],
        ["HARD", "Small-perturbation longitudinal motion about wings-level flight involves", ["u, w, q and θ", "v, p and r", "φ and ψ", "all twelve states"], "A", "Symmetric motion.", "Decoupling"],
        ["HARD", "A full 6-DOF rigid-body simulation (positions included) has", ["12 states", "6 states", "9 states", "18 states"], "A", "Velocities, rates, angles, positions.", "States"],
      ],
    },
    "Longitudinal modes: short period and phugoid": {
      lesson: [
        { id: "modes", type: "table", caption: "Modes", headers: ["Mode", "Character"], rows: [["Short period", "Fast, well damped; α and q vary, speed nearly constant"], ["Phugoid", "Slow, lightly damped; speed and height exchange at nearly constant α"]] },
        { id: "lanc", type: "formula", label: "Lanchester phugoid", expression: "ω_p = √2 g/U;  T = π√2 U/g;  ζ_p ≈ 1/(√2 (L/D))" },
        { id: "sp", type: "formula", label: "Second-order mode", expression: "s² + 2ζω_n s + ω_n² = 0;  ω_d = ω_n√(1 − ζ²)" },
      ],
      mcqs: [
        ["EASY", "The phugoid exchanges", ["kinetic and potential energy at nearly constant α", "roll and yaw", "α and q at constant speed", "thrust and drag"], "A", "Speed–height oscillation.", "Phugoid"],
        ["EASY", "The short-period mode mainly involves", ["angle of attack and pitch rate", "speed and altitude", "roll and yaw", "sideslip"], "A", "Fast pitch mode.", "Short period"],
        ["MEDIUM", "At U = 100 m/s, the Lanchester phugoid period is about", ["45 s", "4.5 s", "90 s", "14 s"], "A", "π√2 × 100/9.81.", "Phugoid"],
        ["MEDIUM", "With L/D = 15, its damping ratio is about", ["0.047", "0.15", "0.47", "0.0047"], "A", "1/(√2 × 15).", "Phugoid"],
        ["HARD", "A short period with ω_n = 3 rad/s and ζ = 0.5 has a damped period of about", ["2.42 s", "2.09 s", "1.21 s", "4.2 s"], "A", "2π/2.598.", "Short period"],
        ["HARD", "Doubling flight speed changes the phugoid period by a factor of", ["2", "0.5", "√2", "4"], "A", "T ∝ U.", "Phugoid"],
      ],
    },
    "Lateral-directional modes": {
      lesson: [
        { id: "modes", type: "table", caption: "Modes", headers: ["Mode", "Character"], rows: [["Roll subsidence", "Fast first-order convergence of roll rate, τ = −1/L_p"], ["Spiral", "Slow real root, stable or mildly divergent"], ["Dutch roll", "Oscillatory coupled yaw and roll"]] },
        { id: "roll", type: "formula", label: "Roll response to aileron step", expression: "ṗ = L_p p + L_δa δ_a  ⇒  p_ss = −L_δa δ_a/L_p" },
        { id: "spiral", type: "text", heading: "Spiral condition", body: "The spiral mode is stable when L_β N_r > L_r N_β; a divergent root λ doubles the amplitude in ln 2/λ." },
      ],
      mcqs: [
        ["EASY", "The roll subsidence mode is", ["a fast non-oscillatory convergence", "a slow oscillation", "a pitch oscillation", "always divergent"], "A", "First order.", "Roll"],
        ["EASY", "Dutch roll is", ["a coupled yaw–roll oscillation", "a pure pitch oscillation", "a speed oscillation", "a structural mode"], "A", "Lateral-directional.", "Dutch roll"],
        ["MEDIUM", "L_p = −2 per s gives a roll time constant of", ["0.5 s", "2 s", "1 s", "0.25 s"], "A", "−1/L_p.", "Roll"],
        ["MEDIUM", "With L_δa = 4 per s² and δ_a = 0.1 rad, the steady roll rate is", ["0.2 rad/s", "0.8 rad/s", "0.4 rad/s", "0.05 rad/s"], "A", "0.4/2.", "Roll"],
        ["HARD", "A spiral root of +0.02 per s doubles the bank angle in about", ["35 s", "50 s", "14 s", "69 s"], "A", "ln 2/0.02.", "Spiral"],
        ["HARD", "Dutch roll roots −0.2 ± 1.5j have a damping ratio of about", ["0.13", "0.2", "0.5", "0.03"], "A", "0.2/1.513.", "Dutch roll"],
      ],
    },
  },

  "Space Dynamics": {
    "Central force motion and Kepler's laws": {
      lesson: [
        { id: "orbit", type: "formula", label: "Conic orbit", expression: "r = p/(1 + e cos θ),  p = h²/μ;  h = r²θ̇ = constant" },
        { id: "kepler", type: "table", caption: "Kepler's laws", headers: ["Law", "Statement"], rows: [["First", "Orbits are ellipses with the attracting body at a focus"], ["Second", "Equal areas in equal times (angular momentum is conserved)"], ["Third", "T = 2π√(a³/μ)"]] },
        { id: "energy", type: "formula", label: "Energy and vis-viva", expression: "ε = −μ/(2a);  v² = μ(2/r − 1/a)" },
      ],
      mcqs: [
        ["EASY", "Kepler's second law expresses conservation of", ["angular momentum", "linear momentum", "mass", "charge"], "A", "Constant areal rate.", "Kepler"],
        ["EASY", "Kepler's third law states that T² is proportional to", ["a³", "a²", "a", "1/a"], "A", "T = 2π√(a³/μ).", "Kepler"],
        ["MEDIUM", "A circular orbit of radius 7000 km has a period of about", ["97 min", "90 min", "120 min", "24 h"], "A", "2π√(a³/μ) ≈ 5830 s.", "Period"],
        ["MEDIUM", "An orbit with perigee radius 7000 km and apogee radius 9000 km has eccentricity", ["0.125", "0.25", "0.0625", "0.78"], "A", "2000/16 000.", "Ellipse"],
        ["HARD", "In that orbit, the perigee-to-apogee speed ratio is about", ["1.29", "1.13", "0.78", "1.65"], "A", "r_a/r_p.", "Angular momentum"],
        ["HARD", "A geostationary orbit (T = 86 164 s) has a radius of about", ["42 164 km", "35 786 km", "6378 km", "26 560 km"], "A", "(μT²/4π²)^(1/3).", "Period"],
      ],
    },
    "Orbital and escape velocity": {
      lesson: [
        { id: "v", type: "formula", label: "Circular and escape speeds", expression: "v_c = √(μ/r);  v_esc = √(2μ/r) = √2 v_c" },
        { id: "traj", type: "table", caption: "Trajectories by energy", headers: ["Energy", "Trajectory"], rows: [["ε < 0", "Ellipse (circle)"], ["ε = 0", "Parabola (escape speed)"], ["ε > 0", "Hyperbola: v∞² = v² − v_esc²"]] },
      ],
      mcqs: [
        ["EASY", "Escape speed equals", ["√2 times the circular speed", "twice the circular speed", "the circular speed", "half the circular speed"], "A", "√(2μ/r).", "Escape"],
        ["EASY", "A parabolic trajectory has total specific energy", ["zero", "negative", "positive", "infinite"], "A", "Exactly escape speed.", "Energy"],
        ["MEDIUM", "Circular speed at Earth's surface radius (6378 km) is about", ["7.91 km/s", "11.2 km/s", "7.55 km/s", "9.81 km/s"], "A", "√(μ/R).", "Circular speed"],
        ["MEDIUM", "Circular speed at r = 7000 km is about", ["7.55 km/s", "7.91 km/s", "10.7 km/s", "6.9 km/s"], "A", "√(3.986e14/7e6).", "Circular speed"],
        ["HARD", "Perigee speed for r_p = 7000 km and r_a = 9000 km is about", ["8.00 km/s", "7.55 km/s", "6.22 km/s", "8.5 km/s"], "A", "Vis-viva with a = 8000 km.", "Vis-viva"],
        ["HARD", "Leaving the surface at 12 km/s gives a hyperbolic excess speed of about", ["4.4 km/s", "0.8 km/s", "1.2 km/s", "12 km/s"], "A", "√(144 − 125) km/s.", "Hyperbola"],
      ],
    },
    "Hohmann transfer": {
      lesson: [
        { id: "def", type: "text", heading: "Hohmann transfer", body: "The minimum two-impulse transfer between coplanar circular orbits: one tangential burn at r₁ enters an ellipse with perigee r₁ and apogee r₂, and a second burn at r₂ circularises." },
        { id: "dv", type: "formula", label: "Impulses and time", expression: "a_t = (r₁ + r₂)/2;  Δv₁ = √(μ/r₁)(√(2r₂/(r₁ + r₂)) − 1);  Δv₂ = √(μ/r₂)(1 − √(2r₁/(r₁ + r₂)));  t = π√(a_t³/μ)" },
        { id: "ex", type: "example", title: "Worked example", question: "r₁ = 7000 km to r₂ = 14 000 km.", steps: ["a_t = 10 500 km.", "Δv₁ ≈ 1.17 km/s, Δv₂ ≈ 0.98 km/s."], answer: "Total ≈ 2.15 km/s; transfer ≈ 89 min" },
      ],
      mcqs: [
        ["EASY", "A Hohmann transfer uses", ["two tangential impulses", "one radial impulse", "continuous low thrust", "three plane changes"], "A", "Perigee and apogee burns.", "Definition"],
        ["EASY", "The semi-major axis of the transfer ellipse is", ["(r₁ + r₂)/2", "r₂ − r₁", "√(r₁r₂)", "r₁ + r₂"], "A", "Perigee + apogee over 2.", "Transfer orbit"],
        ["MEDIUM", "For r₁ = 7000 km and r₂ = 14 000 km, the first impulse is about", ["1.17 km/s", "0.98 km/s", "2.15 km/s", "7.55 km/s"], "A", "8.71 − 7.55 km/s.", "Impulses"],
        ["MEDIUM", "The second impulse is about", ["0.98 km/s", "1.17 km/s", "5.34 km/s", "0.5 km/s"], "A", "5.34 − 4.36 km/s.", "Impulses"],
        ["HARD", "The total Δv is about", ["2.15 km/s", "1.17 km/s", "3.1 km/s", "0.19 km/s"], "A", "1.17 + 0.98.", "Impulses"],
        ["HARD", "The transfer takes about", ["89 min", "178 min", "45 min", "97 min"], "A", "Half the ellipse period.", "Time of flight"],
      ],
    },
  },
};
