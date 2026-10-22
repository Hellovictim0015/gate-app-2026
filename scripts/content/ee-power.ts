// EE · Electrical Machines and Power Systems: lessons and practice MCQs (original content).
// Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const EE_POWER: Record<string, Record<string, TopicContent>> = {
  Transformers: {
    "Equivalent circuit and phasor diagram": {
      lesson: [
        { id: "emf", type: "formula", label: "EMF equation and ratios", expression: "E = 4.44 f N Φₘ;  a = N₁/N₂ = V₁/V₂ = I₂/I₁" },
        { id: "eq", type: "text", heading: "Equivalent circuit", body: "Series winding resistances and leakage reactances, plus a shunt magnetising branch (R_c for core loss, X_m for magnetising current). Referred to the primary, secondary impedances are multiplied by a²; in the approximate circuit the shunt branch moves to the terminals." },
        { id: "vf", type: "callout", variant: "note", body: "At a fixed voltage, Φₘ ∝ V/f: running a 50 Hz transformer at 60 Hz lowers the flux; running it at a lower frequency saturates the core." },
        { id: "ex", type: "example", title: "Worked example", question: "2200/220 V transformer; R₂ = 0.02 Ω. Referred to the primary?", steps: ["a = 10.", "a² R₂ = 100 × 0.02."], answer: "2 Ω" },
      ],
      mcqs: [
        ["EASY", "The EMF equation of a transformer is", ["E = 4.44 f N Φₘ", "E = 2.22 f N Φₘ", "E = f N Φₘ", "E = 4.44 N Φₘ / f"], "A", "RMS of a sinusoidal flux linkage.", "EMF equation"],
        ["EASY", "The shunt branch of the equivalent circuit represents", ["core loss and magnetising current", "copper loss", "leakage reactance", "load"], "A", "R_c and X_m.", "Equivalent circuit"],
        ["MEDIUM", "A 2200/220 V transformer has R₂ = 0.02 Ω. Referred to the primary, it is", ["2 Ω", "0.2 Ω", "0.002 Ω", "20 Ω"], "A", "a² R₂ with a = 10.", "Referred impedance"],
        ["MEDIUM", "A 50 Hz primary with 500 turns induces 2220 V. The maximum flux is", ["0.02 Wb", "0.2 Wb", "0.002 Wb", "0.04 Wb"], "A", "2220/(4.44 × 50 × 500).", "EMF equation"],
        ["HARD", "A 50 Hz transformer is run at 60 Hz at the same voltage. Its maximum flux becomes", ["0.833 times", "1.2 times", "unchanged", "1.44 times"], "A", "Φ ∝ V/f.", "Frequency"],
        ["HARD", "An ideal 2200/220 V transformer supplies 10 kVA at 220 V. The primary current is about", ["4.55 A", "45.5 A", "0.455 A", "10 A"], "A", "10 000/2200.", "Ratios"],
      ],
    },
    "Open-circuit and short-circuit tests": {
      lesson: [
        { id: "tests", type: "table", caption: "Tests", headers: ["Test", "Done on", "Gives"], rows: [["Open circuit", "LV side at rated voltage, HV open", "Core loss; R_c and X_m"], ["Short circuit", "HV side at rated current, LV shorted, low voltage", "Full-load copper loss; R_eq, X_eq, Z_eq"]] },
        { id: "f", type: "formula", label: "From the readings", expression: "OC: cos φ₀ = P₀/(V I₀), R_c = V/I_w, X_m = V/I_m;  SC: Z = V/I, R = P/I², X = √(Z² − R²)" },
        { id: "ex", type: "example", title: "Worked example", question: "SC test: 50 V, 10 A, 200 W.", steps: ["Z = 5 Ω, R = 200/100 = 2 Ω.", "X = √(25 − 4)."], answer: "X_eq ≈ 4.58 Ω" },
      ],
      mcqs: [
        ["EASY", "The open-circuit test gives the", ["core loss", "full-load copper loss", "leakage reactance", "regulation directly"], "A", "Copper loss is negligible at no load.", "OC test"],
        ["EASY", "The short-circuit test is usually done on the", ["HV side with the LV side shorted", "LV side with the HV side shorted", "HV side at rated voltage", "LV side at rated voltage"], "A", "Needs only a small voltage and rated current.", "SC test"],
        ["MEDIUM", "An SC test reads 50 V, 10 A and 200 W. X_eq is about", ["4.58 Ω", "5 Ω", "3 Ω", "2 Ω"], "A", "√(5² − 2²).", "SC test"],
        ["MEDIUM", "An OC test reads 220 V, 2 A and 100 W. The no-load power factor is about", ["0.227", "0.45", "0.1", "0.5"], "A", "100/440.", "OC test"],
        ["HARD", "The SC test at rated current shows 400 W. The copper loss at half load is", ["100 W", "200 W", "400 W", "50 W"], "A", "∝ I².", "Copper loss"],
        ["HARD", "For the OC test of 220 V, 2 A and 100 W, X_m is about", ["113 Ω", "484 Ω", "110 Ω", "220 Ω"], "A", "I_w = 0.455 A, I_m = 1.95 A.", "OC test"],
      ],
    },
    "Regulation and efficiency": {
      lesson: [
        { id: "reg", type: "formula", label: "Regulation (per unit)", expression: "≈ ε_r cos φ ± ε_x sin φ  (+ lagging, − leading)" },
        { id: "eff", type: "formula", label: "Efficiency at fraction x of full load", expression: "η = x S cos φ / (x S cos φ + P_i + x² P_cu)", note: "Maximum when x² P_cu = P_i, i.e. x = √(P_i/P_cu)." },
        { id: "ex", type: "example", title: "Worked example", question: "100 kVA; P_i = 1 kW; full-load P_cu = 2 kW; pf 0.8.", steps: ["Full load: 80/(80 + 1 + 2) = 96.4%.", "Maximum efficiency at x = √0.5 = 0.707."], answer: "96.4%; maximum at 70.7 kVA" },
      ],
      mcqs: [
        ["EASY", "A transformer's efficiency is maximum when", ["copper loss equals core loss", "copper loss is zero", "core loss is zero", "it is on no load"], "A", "Variable = constant loss.", "Efficiency"],
        ["EASY", "Voltage regulation can be negative at", ["leading power factor", "lagging power factor", "unity power factor", "no load only"], "A", "Capacitive load raises the voltage.", "Regulation"],
        ["MEDIUM", "A 100 kVA transformer has P_i = 1 kW and full-load P_cu = 2 kW. At full load and 0.8 pf, η is about", ["96.4%", "97.6%", "95%", "98.8%"], "A", "80/83.", "Efficiency"],
        ["MEDIUM", "The same transformer has maximum efficiency at about", ["70.7% load", "50% load", "100% load", "141% load"], "A", "√(1/2).", "Maximum efficiency"],
        ["HARD", "ε_r = 2% and ε_x = 4%. The regulation at 0.8 pf lagging is", ["4%", "6%", "2.4%", "−0.8%"], "A", "1.6 + 2.4.", "Regulation"],
        ["HARD", "For the same transformer at 0.8 pf leading, the regulation is", ["−0.8%", "4%", "0.8%", "−4%"], "A", "1.6 − 2.4.", "Regulation"],
      ],
    },
    "Three-phase transformers: connections, vector groups, parallel operation": {
      lesson: [
        { id: "vg", type: "text", heading: "Vector groups", body: "The clock notation gives the LV phase position relative to HV in 30° steps: Yy0 and Dd0 have no shift; Yd1 and Dy1 put LV 30° behind; Yd11 and Dyn11 put LV 30° ahead." },
        { id: "par", type: "table", caption: "Parallel operation", headers: ["Condition", "If not met"], rows: [["Same voltage ratio", "Circulating current"], ["Same polarity, phase sequence and vector group", "Short circuit"], ["Equal per-unit impedance (on own ratings)", "Load not shared in proportion to ratings"], ["Same X/R ratio", "Different power factors"]] },
        { id: "share", type: "formula", label: "Load sharing", expression: "S₁ / S₂ = Z₂ / Z₁  (ohmic or per unit on a common base)" },
      ],
      mcqs: [
        ["EASY", "Transformers in parallel must have the same", ["phase sequence and vector group", "kVA rating", "number of turns", "cooling method"], "A", "Otherwise a short circuit.", "Parallel operation"],
        ["EASY", "In Dyn11, the LV side", ["leads HV by 30°", "lags HV by 30°", "is in phase with HV", "lags HV by 330°"], "A", "11 o'clock.", "Vector groups"],
        ["MEDIUM", "A star–delta 11 kV/400 V transformer has a per-phase turns ratio of about", ["15.9", "27.5", "9.2", "47.6"], "A", "(11 000/√3)/400.", "Connections"],
        ["MEDIUM", "In vector group Yd1, the LV side", ["lags HV by 30°", "leads HV by 30°", "is in phase", "lags HV by 60°"], "A", "1 o'clock.", "Vector groups"],
        ["HARD", "500 kVA and 250 kVA transformers, both 5% impedance, share 600 kVA as", ["400 and 200 kVA", "300 and 300 kVA", "450 and 150 kVA", "200 and 400 kVA"], "A", "In proportion to ratings when per-unit Z is equal.", "Load sharing"],
        ["HARD", "500 kVA at 4% and 250 kVA at 5% share 600 kVA. The 500 kVA unit carries about", ["429 kVA", "400 kVA", "333 kVA", "480 kVA"], "A", "On 500 kVA base: 4% and 10%; 600 × 10/14.", "Load sharing"],
      ],
    },
    "Auto-transformers": {
      lesson: [
        { id: "what", type: "text", heading: "One winding", body: "Part of the winding is common to both sides, so some power passes conductively. It saves copper and has smaller losses and impedance, but gives no electrical isolation." },
        { id: "f", type: "formula", label: "With k = V_LV/V_HV", expression: "copper (auto)/(two-winding) = 1 − k;  inductive power = (1 − k) S;  conductive power = k S" },
        { id: "ex", type: "example", title: "Worked example", question: "A 10 kVA, 2000/200 V two-winding transformer reconnected as a 2200/2000 V auto-transformer.", steps: ["The 200 V winding carries its rated 50 A.", "Output = 50 × 2200."], answer: "110 kVA" },
      ],
      mcqs: [
        ["EASY", "An auto-transformer has", ["one winding with a common part", "two isolated windings", "no core", "three windings"], "A", "Tapped winding.", "Construction"],
        ["EASY", "The main drawback of an auto-transformer is", ["no electrical isolation", "high copper loss", "poor efficiency", "large size"], "A", "Sides are connected.", "Drawbacks"],
        ["MEDIUM", "A 240/200 V auto-transformer saves what fraction of copper compared with a two-winding unit?", ["83.3%", "16.7%", "50%", "20%"], "A", "k = 5/6.", "Copper saving"],
        ["MEDIUM", "A 12 kVA, 240/200 V auto-transformer transfers inductively", ["2 kVA", "10 kVA", "12 kVA", "6 kVA"], "A", "(1 − 5/6) × 12.", "Power transfer"],
        ["HARD", "A 10 kVA, 2000/200 V transformer connected as a 2200/2000 V auto-transformer is rated", ["110 kVA", "10 kVA", "100 kVA", "11 kVA"], "A", "50 A × 2200 V.", "Rating"],
        ["HARD", "For a 2:1 auto-transformer, copper weight relative to a two-winding unit is", ["0.5", "0.25", "0.67", "2"], "A", "1 − k with k = 0.5.", "Copper saving"],
      ],
    },
  },

  "DC Machines": {
    "Electromechanical energy conversion": {
      lesson: [
        { id: "field", type: "text", heading: "Coupling field", body: "Electrical and mechanical energy exchange through a magnetic field. Force or torque is the derivative of co-energy with displacement; in a linear singly excited system this gives reluctance torque." },
        { id: "t", type: "formula", label: "Singly excited torque", expression: "T = ½ i² dL/dθ" },
        { id: "dc", type: "formula", label: "DC machine", expression: "E = PΦZN/(60A);  T = PΦZI_a/(2πA)", note: "A = 2 for wave windings, A = P for lap." },
        { id: "ex", type: "example", title: "Worked example", question: "4 poles, 400 conductors, wave, 0.02 Wb, 1000 rpm.", steps: ["4 × 0.02 × 400 × 1000/(60 × 2)."], answer: "266.7 V" },
      ],
      mcqs: [
        ["EASY", "Electromechanical energy conversion happens through the", ["magnetic coupling field", "insulation", "commutator only", "brushes only"], "A", "Field stores and exchanges energy.", "Principles"],
        ["EASY", "The torque of a linear singly excited system is", ["½ i² dL/dθ", "i² L", "L di/dt", "½ L i²"], "A", "Co-energy derivative.", "Reluctance torque"],
        ["MEDIUM", "L(θ) = 0.1 + 0.05 cos 2θ H with i = 10 A. The torque at θ = 45° is", ["−5 N·m", "5 N·m", "0", "−10 N·m"], "A", "½ × 100 × (−0.1 sin 90°).", "Reluctance torque"],
        ["MEDIUM", "A 4-pole wave-wound machine (400 conductors, 0.02 Wb) at 1000 rpm generates", ["266.7 V", "133.3 V", "533.3 V", "200 V"], "A", "PΦZN/(60A), A = 2.", "EMF equation"],
        ["HARD", "The same machine lap-wound generates", ["133.3 V", "266.7 V", "66.7 V", "533.3 V"], "A", "A = 4.", "EMF equation"],
        ["HARD", "The wave-wound machine with I_a = 50 A develops a torque of about", ["127 N·m", "64 N·m", "255 N·m", "100 N·m"], "A", "4 × 0.02 × 400 × 50/(2π × 2).", "Torque equation"],
      ],
    },
    "DC generators: types and characteristics": {
      lesson: [
        { id: "types", type: "table", caption: "Types", headers: ["Type", "Field", "Note"], rows: [["Separately excited", "External supply", "E ∝ ΦN"], ["Shunt", "Across armature", "Needs residual flux and R_f below critical"], ["Series", "In series with load", "Voltage rises with load"], ["Compound", "Both", "Cumulative compounding holds voltage up"]] },
        { id: "eq", type: "formula", label: "Shunt generator", expression: "E = V + I_a R_a;  I_a = I_L + I_f" },
        { id: "ex", type: "example", title: "Worked example", question: "Shunt: V = 230 V, I_L = 50 A, R_sh = 115 Ω, R_a = 0.1 Ω.", steps: ["I_f = 2 A, I_a = 52 A.", "E = 230 + 5.2."], answer: "235.2 V" },
      ],
      mcqs: [
        ["EASY", "A self-excited generator needs", ["residual magnetism", "a separate DC supply", "a capacitor", "zero field resistance"], "A", "To start building up.", "Self-excitation"],
        ["EASY", "The terminal voltage of a series generator", ["rises with load", "falls sharply with load", "is constant", "is zero at load"], "A", "Field current = load current.", "Characteristics"],
        ["MEDIUM", "A shunt generator gives 50 A at 230 V; R_sh = 115 Ω, R_a = 0.1 Ω. The generated EMF is", ["235.2 V", "235 V", "230 V", "240.2 V"], "A", "230 + 52 × 0.1.", "Shunt generator"],
        ["MEDIUM", "A shunt generator fails to build up voltage when the field resistance is", ["above the critical resistance", "below the critical resistance", "zero", "equal to R_a"], "A", "Field line misses the OCC.", "Build-up"],
        ["HARD", "A long-shunt compound generator: V = 250 V, I_L = 100 A, R_sh = 125 Ω, R_se = 0.02 Ω, R_a = 0.05 Ω. E is about", ["257.1 V", "257 V", "252 V", "264 V"], "A", "I_a = 102 A; 250 + 102 × 0.07.", "Compound"],
        ["HARD", "A separately excited generator gives 220 V at 1000 rpm. At 1200 rpm with the same field, it gives", ["264 V", "220 V", "183 V", "316.8 V"], "A", "E ∝ N.", "Separately excited"],
      ],
    },
    "DC motors: characteristics": {
      lesson: [
        { id: "eq", type: "formula", label: "Motor equations", expression: "E_b = V − I_a R_a;  N ∝ E_b/Φ;  T ∝ Φ I_a" },
        { id: "types", type: "table", caption: "Characteristics", headers: ["Motor", "Speed", "Torque"], rows: [["Shunt", "Nearly constant", "∝ I_a"], ["Series", "Falls steeply with load; dangerous at no load", "∝ I_a² (unsaturated)"], ["Cumulative compound", "Between the two", "Good starting torque"]] },
        { id: "ex", type: "example", title: "Worked example", question: "Shunt motor 220 V, R_a = 0.5 Ω: 1000 rpm at 20 A. Speed at 40 A?", steps: ["E_b: 210 V → 200 V.", "N₂ = 1000 × 200/210."], answer: "≈ 952 rpm" },
      ],
      mcqs: [
        ["EASY", "A DC series motor should never be started", ["on no load", "on full load", "with a starter", "at low voltage"], "A", "Speed runs away.", "Series motor"],
        ["EASY", "The back EMF of a DC motor is", ["V − I_a R_a", "V + I_a R_a", "I_a R_a", "V"], "A", "KVL in the armature.", "Back EMF"],
        ["MEDIUM", "A 220 V shunt motor (R_a = 0.5 Ω) runs at 1000 rpm on 20 A. At 40 A it runs at about", ["952 rpm", "1000 rpm", "909 rpm", "1048 rpm"], "A", "1000 × 200/210.", "Shunt motor"],
        ["MEDIUM", "Doubling the current of an unsaturated series motor multiplies its torque by", ["4", "2", "1", "8"], "A", "T ∝ I².", "Series motor"],
        ["HARD", "A 220 V shunt motor with R_a = 0.2 Ω draws I_a = 50 A. The power developed is", ["10.5 kW", "11 kW", "10 kW", "0.5 kW"], "A", "E_b I_a = 210 × 50.", "Power"],
        ["HARD", "A 220 V series motor (total R = 0.5 Ω) runs at 800 rpm on 20 A. Unsaturated, at 10 A it runs at about", ["1638 rpm", "1600 rpm", "800 rpm", "400 rpm"], "A", "800 × (215/210) × (20/10).", "Series motor"],
      ],
    },
    "Speed control of DC motors": {
      lesson: [
        { id: "methods", type: "table", caption: "Methods", headers: ["Method", "Range", "Region"], rows: [["Armature voltage (Ward–Leonard, chopper)", "Below base speed", "Constant torque"], ["Field weakening", "Above base speed", "Constant power"], ["Armature resistance", "Below base speed", "Wasteful"]] },
        { id: "start", type: "text", heading: "Starters", body: "At standstill E_b = 0, so I = V/R_a would be huge. A starter adds resistance that is cut out as the motor speeds up." },
        { id: "ex", type: "example", title: "Worked example", question: "220 V, R_a = 0.5 Ω: limit the starting current to 40 A.", steps: ["Total R = 220/40 = 5.5 Ω."], answer: "5 Ω external" },
      ],
      mcqs: [
        ["EASY", "Field weakening gives speeds", ["above base speed", "below base speed", "only at base speed", "in reverse only"], "A", "N ∝ 1/Φ.", "Field control"],
        ["EASY", "A DC motor needs a starter because at start", ["the back EMF is zero", "the field is too strong", "the speed is high", "the voltage is low"], "A", "Current limited only by R_a.", "Starters"],
        ["MEDIUM", "A 220 V motor with R_a = 0.5 Ω must start at 40 A. The starter resistance is", ["5 Ω", "5.5 Ω", "4.5 Ω", "0.5 Ω"], "A", "220/40 − 0.5.", "Starters"],
        ["MEDIUM", "Armature voltage control gives a", ["constant-torque region", "constant-power region", "speed above base", "series characteristic"], "A", "Full flux maintained.", "Armature control"],
        ["HARD", "A 220 V shunt motor (R_a = 0.5 Ω) runs at 1000 rpm on 20 A. The field is cut by 20% at the same torque. The new speed is about", ["1235 rpm", "1250 rpm", "1200 rpm", "1190 rpm"], "A", "I_a = 25 A, E_b = 207.5 V; N ∝ E_b/Φ.", "Field control"],
        ["HARD", "For the same motor at the same torque, the series resistance needed for 800 rpm is", ["2.1 Ω", "2.6 Ω", "1.6 Ω", "0.5 Ω"], "A", "E_b = 168 V; 220 − 20(0.5 + R) = 168.", "Resistance control"],
      ],
    },
    "Losses and efficiency of electric machines": {
      lesson: [
        { id: "losses", type: "table", caption: "Losses", headers: ["Loss", "Depends on"], rows: [["Copper", "I² (variable)"], ["Hysteresis", "f B^1.6 (Steinmetz)"], ["Eddy current", "f² B² t² (reduced by laminations)"], ["Mechanical", "Speed (friction, windage)"]] },
        { id: "eta", type: "formula", label: "Efficiency", expression: "η = output/(output + losses);  maximum when variable loss = constant loss" },
        { id: "sw", type: "text", heading: "Swinburne's test", body: "A no-load test on a DC shunt machine gives the constant losses, so efficiency can be predicted at any load without loading the machine." },
      ],
      mcqs: [
        ["EASY", "Eddy-current loss is reduced by", ["laminating the core", "thicker sheets", "solid cores", "more turns"], "A", "Loss ∝ t².", "Eddy current"],
        ["EASY", "At constant flux density, hysteresis loss is proportional to", ["f", "f²", "1/f", "√f"], "A", "Energy per cycle × cycles.", "Hysteresis"],
        ["MEDIUM", "At constant flux density, eddy loss going from 50 to 60 Hz is multiplied by", ["1.44", "1.2", "1", "0.83"], "A", "(60/50)².", "Eddy current"],
        ["MEDIUM", "A machine runs at maximum efficiency when", ["variable loss equals constant loss", "copper loss is zero", "it is unloaded", "mechanical loss is maximum"], "A", "dη/dx = 0.", "Efficiency"],
        ["HARD", "A motor takes 10 kW; constant losses 500 W and copper loss 400 W. Its efficiency is", ["91%", "95%", "96%", "90%"], "A", "9.1/10.", "Efficiency"],
        ["HARD", "A transformer's voltage and frequency are both raised 20%. Its eddy-current loss becomes", ["1.44 times", "1.2 times", "unchanged", "1.73 times"], "A", "B constant; eddy ∝ f².", "Eddy current"],
      ],
    },
  },

  "Induction Machines": {
    "Principle of operation and types": {
      lesson: [
        { id: "ns", type: "formula", label: "Speeds", expression: "N_s = 120f/P;  s = (N_s − N)/N_s;  rotor frequency = s f" },
        { id: "how", type: "text", heading: "How it works", body: "The stator's three-phase currents make a field rotating at N_s. It induces rotor currents whose torque drags the rotor along, always slightly slower: at N_s nothing would be induced. The rotor MMF rotates at s N_s relative to the rotor, i.e. at N_s relative to the stator." },
        { id: "types", type: "table", caption: "Types", headers: ["Rotor", "Feature"], rows: [["Squirrel cage", "Robust, cheap; no external rotor access"], ["Slip ring (wound)", "External resistance for starting and speed control"]] },
      ],
      mcqs: [
        ["EASY", "The synchronous speed of a 4-pole, 50 Hz motor is", ["1500 rpm", "3000 rpm", "1000 rpm", "750 rpm"], "A", "120 × 50/4.", "Synchronous speed"],
        ["EASY", "External rotor resistance can be added only in a", ["slip-ring motor", "squirrel-cage motor", "synchronous motor", "DC motor"], "A", "Rotor brought out through slip rings.", "Types"],
        ["MEDIUM", "A 6-pole, 50 Hz motor runs at 960 rpm. Its slip is", ["4%", "6%", "2%", "3.3%"], "A", "40/1000.", "Slip"],
        ["MEDIUM", "The rotor current frequency of that motor is", ["2 Hz", "50 Hz", "4 Hz", "48 Hz"], "A", "0.04 × 50.", "Rotor frequency"],
        ["HARD", "A 4-pole, 50 Hz motor has a rotor frequency of 1.5 Hz. It runs at", ["1455 rpm", "1470 rpm", "1500 rpm", "1425 rpm"], "A", "s = 0.03.", "Rotor frequency"],
        ["HARD", "Relative to the stator, the rotor MMF rotates at", ["synchronous speed", "rotor speed", "slip speed", "zero"], "A", "s N_s + N = N_s.", "Principle"],
      ],
    },
    "Equivalent circuit and performance": {
      lesson: [
        { id: "split", type: "formula", label: "Power split", expression: "P_g : P_cu2 : P_mech = 1 : s : (1 − s);  T = P_g/ω_s" },
        { id: "eq", type: "text", heading: "Equivalent circuit", body: "Like a transformer with the rotor branch R₂/s + jX₂ (referred). R₂/s splits into the rotor copper loss R₂ and the load R₂(1 − s)/s." },
        { id: "ex", type: "example", title: "Worked example", question: "Air-gap power 10 kW, slip 4%.", steps: ["Rotor copper loss = 0.04 × 10 kW.", "Mechanical = 0.96 × 10 kW."], answer: "400 W and 9.6 kW" },
      ],
      mcqs: [
        ["EASY", "Air-gap power, rotor copper loss and mechanical power are in the ratio", ["1 : s : (1 − s)", "1 : (1 − s) : s", "s : 1 : (1 − s)", "1 : 1 : s"], "A", "Standard split.", "Power flow"],
        ["EASY", "In the equivalent circuit, the mechanical load is represented by", ["R₂(1 − s)/s", "R₂/s", "sR₂", "X₂/s"], "A", "Part of R₂/s.", "Equivalent circuit"],
        ["MEDIUM", "With air-gap power 10 kW at 4% slip, the rotor copper loss is", ["400 W", "40 W", "9.6 kW", "4 kW"], "A", "s P_g.", "Power flow"],
        ["MEDIUM", "Input 20 kW, stator losses 1 kW, slip 5%. The gross mechanical power is about", ["18.05 kW", "19 kW", "17.1 kW", "18.95 kW"], "A", "0.95 × 19.", "Power flow"],
        ["HARD", "A 4-pole, 50 Hz motor has air-gap power 15 kW. Its torque is about", ["95.5 N·m", "47.7 N·m", "191 N·m", "100 N·m"], "A", "15 000/(2π × 25).", "Torque"],
        ["HARD", "The same motor at 4% slip with 300 W mechanical loss delivers", ["14.1 kW", "14.4 kW", "14.7 kW", "15 kW"], "A", "0.96 × 15 − 0.3.", "Output"],
      ],
    },
    "Torque–speed characteristics": {
      lesson: [
        { id: "t", type: "formula", label: "Torque", expression: "T ∝ s E₂² R₂ / (R₂² + (s X₂)²);  s_max = R₂/X₂;  T/T_max = 2/(s/s_m + s_m/s)" },
        { id: "facts", type: "table", caption: "Facts", headers: ["Quantity", "Depends on"], rows: [["Maximum torque", "V², not R₂"], ["Slip at maximum torque", "R₂/X₂"], ["Torque at small slip", "∝ s"]] },
        { id: "ex", type: "example", title: "Worked example", question: "R₂ = 0.2 Ω, X₂ = 1 Ω. Starting torque / maximum torque?", steps: ["s_m = 0.2.", "2/(1/0.2 + 0.2/1) = 2/5.2."], answer: "≈ 0.385" },
      ],
      mcqs: [
        ["EASY", "The maximum torque of an induction motor does not depend on", ["rotor resistance", "supply voltage", "rotor reactance", "frequency"], "A", "R₂ only moves s_max.", "Maximum torque"],
        ["EASY", "Induction motor torque is proportional to", ["V²", "V", "1/V", "√V"], "A", "E₂ ∝ V.", "Voltage"],
        ["MEDIUM", "With R₂ = 0.2 Ω and X₂ = 1 Ω, maximum torque occurs at a slip of", ["0.2", "1", "0.04", "5"], "A", "R₂/X₂.", "Maximum torque"],
        ["MEDIUM", "A 10% drop in supply voltage makes the torque", ["0.81 times", "0.9 times", "1.1 times", "0.73 times"], "A", "0.9².", "Voltage"],
        ["HARD", "With s_max = 0.2, the ratio of starting to maximum torque is about", ["0.385", "0.2", "0.5", "0.4"], "A", "2/(5 + 0.2).", "Starting torque"],
        ["HARD", "A slip-ring motor has R₂ = 0.2 Ω and X₂ = 1 Ω. For maximum torque at starting, add", ["0.8 Ω", "1 Ω", "0.2 Ω", "1.2 Ω"], "A", "Total R₂ must equal X₂.", "Rotor resistance"],
      ],
    },
    "No-load and blocked-rotor tests": {
      lesson: [
        { id: "tests", type: "table", caption: "Tests", headers: ["Test", "Like", "Gives"], rows: [["No load (rated voltage)", "Transformer OC test", "Core + friction and windage losses; magnetising branch"], ["Blocked rotor (reduced voltage, rated current)", "Transformer SC test", "Equivalent R and X; full-load copper loss"]] },
        { id: "scale", type: "text", heading: "Scaling up", body: "Starting current scales with voltage (I ∝ V) and starting torque with voltage squared." },
        { id: "ex", type: "example", title: "Worked example", question: "Blocked rotor per phase: 100 V, 10 A, 600 W.", steps: ["Z = 10 Ω, R = 6 Ω.", "X = √(100 − 36)."], answer: "R = 6 Ω, X = 8 Ω" },
      ],
      mcqs: [
        ["EASY", "The no-load test of an induction motor gives", ["core and mechanical losses", "rotor copper loss", "full-load torque", "leakage reactance"], "A", "Like the OC test.", "No-load test"],
        ["EASY", "The blocked-rotor test is analogous to the transformer's", ["short-circuit test", "open-circuit test", "polarity test", "load test"], "A", "s = 1, low voltage.", "Blocked rotor"],
        ["MEDIUM", "Blocked rotor per phase: 100 V, 10 A, 600 W. The equivalent reactance is", ["8 Ω", "6 Ω", "10 Ω", "4 Ω"], "A", "√(10² − 6²).", "Blocked rotor"],
        ["MEDIUM", "No-load input is 1 kW and stator copper loss at no load 100 W. Core plus mechanical loss is", ["900 W", "1100 W", "1000 W", "100 W"], "A", "1000 − 100.", "No-load test"],
        ["HARD", "A blocked-rotor test draws 20 A at 50 V. At the rated 400 V, the starting current is about", ["160 A", "20 A", "80 A", "1280 A"], "A", "Scale by 8.", "Scaling"],
        ["HARD", "Starting torque is 10 N·m at 100 V. At 400 V it is", ["160 N·m", "40 N·m", "10 N·m", "80 N·m"], "A", "∝ V².", "Scaling"],
      ],
    },
    "Starting and speed control": {
      lesson: [
        { id: "start", type: "table", caption: "Starting (relative to direct-on-line)", headers: ["Method", "Line current", "Torque"], rows: [["Star–delta", "1/3", "1/3"], ["Auto-transformer, tap x", "x²", "x²"], ["Rotor resistance (slip ring)", "Reduced", "Increased"]] },
        { id: "tst", type: "formula", label: "Starting torque", expression: "T_st / T_fl = (I_st / I_fl)² s_fl" },
        { id: "speed", type: "text", heading: "Speed control", body: "Pole changing, supply frequency with V/f constant (keeps flux constant), stator voltage, rotor resistance, and slip-power recovery for slip-ring motors." },
      ],
      mcqs: [
        ["EASY", "Star–delta starting cuts the line current to", ["1/3 of DOL", "1/√3 of DOL", "1/2 of DOL", "the same as DOL"], "A", "Phase voltage is 1/√3 and the connection adds another 1/√3.", "Star–delta"],
        ["EASY", "V/f control keeps the", ["air-gap flux constant", "slip constant", "current zero", "speed constant"], "A", "Φ ∝ V/f.", "Speed control"],
        ["MEDIUM", "DOL starting torque is 1.5 × full-load torque. With star–delta it is", ["0.5 × full load", "1.5 × full load", "0.866 × full load", "0.75 × full load"], "A", "1/3 of DOL.", "Star–delta"],
        ["MEDIUM", "An auto-transformer starter on the 60% tap draws a line current of", ["0.36 of DOL", "0.6 of DOL", "0.77 of DOL", "0.2 of DOL"], "A", "x².", "Auto-transformer"],
        ["HARD", "DOL starting current is 6 × full load and full-load slip is 4%. T_st/T_fl is", ["1.44", "0.24", "6", "1.2"], "A", "36 × 0.04.", "Starting torque"],
        ["HARD", "The same motor with a star–delta starter has T_st/T_fl of", ["0.48", "1.44", "0.83", "0.16"], "A", "1.44/3.", "Star–delta"],
      ],
    },
    "Single-phase induction motors": {
      lesson: [
        { id: "drf", type: "text", heading: "Double revolving field", body: "A single winding gives a pulsating field, equal to two half-strength fields rotating in opposite directions. At standstill their torques cancel, so the motor isn't self-starting. Slip relative to the backward field is 2 − s." },
        { id: "types", type: "table", caption: "Starting methods", headers: ["Type", "Note"], rows: [["Split phase", "Resistive auxiliary winding; moderate torque"], ["Capacitor start", "High starting torque"], ["Capacitor run", "Better pf and efficiency"], ["Shaded pole", "Small fans; rotates from unshaded to shaded part"]] },
      ],
      mcqs: [
        ["EASY", "A plain single-phase induction motor is", ["not self-starting", "self-starting", "synchronous", "a DC machine"], "A", "Forward and backward torques cancel.", "Starting"],
        ["EASY", "Its behaviour is explained by", ["the double revolving field theory", "Lenz's law alone", "the cross-field theory only", "Ampere's law"], "A", "Two opposite rotating fields.", "Theory"],
        ["MEDIUM", "At s = 0.05, the slip with respect to the backward field is", ["1.95", "0.05", "1.05", "2"], "A", "2 − s.", "Backward field"],
        ["MEDIUM", "The highest starting torque comes from a", ["capacitor-start motor", "split-phase motor", "shaded-pole motor", "capacitor-run motor"], "A", "Near-90° phase split.", "Types"],
        ["HARD", "At 50 Hz and s = 0.05, rotor currents due to the backward field have a frequency of", ["97.5 Hz", "2.5 Hz", "50 Hz", "100 Hz"], "A", "(2 − s) f.", "Backward field"],
        ["HARD", "A shaded-pole motor rotates", ["from the unshaded to the shaded part of the pole", "from the shaded to the unshaded part", "either way at random", "only with a capacitor"], "A", "Flux in the shaded part lags.", "Shaded pole"],
      ],
    },
  },

  "Synchronous Machines": {
    "Cylindrical and salient pole machines": {
      lesson: [
        { id: "cmp", type: "table", caption: "Rotor types", headers: ["", "Cylindrical", "Salient pole"], rows: [["Speed", "High (2 or 4 poles), steam and gas turbines", "Low (many poles), hydro"], ["Air gap", "Uniform: X_d = X_q", "Non-uniform: X_d > X_q"], ["Power", "EV sin δ / X_s", "Adds reluctance term (V²/2)(1/X_q − 1/X_d) sin 2δ"]] },
        { id: "emf", type: "formula", label: "EMF per phase", expression: "E = 4.44 f Φ N K_w;  N_s = 120f/P" },
        { id: "ex", type: "example", title: "Worked example", question: "A 50 Hz hydro generator runs at 300 rpm. Poles?", steps: ["P = 120 × 50/300."], answer: "20" },
      ],
      mcqs: [
        ["EASY", "Salient-pole rotors are used in", ["hydro generators", "steam turbo-generators", "gas turbines", "DC machines"], "A", "Low speed, many poles.", "Rotor types"],
        ["EASY", "In a cylindrical-rotor machine", ["X_d = X_q", "X_d > X_q", "X_d < X_q", "X_q = 0"], "A", "Uniform air gap.", "Reactances"],
        ["MEDIUM", "A 50 Hz generator at 300 rpm has", ["20 poles", "10 poles", "12 poles", "24 poles"], "A", "120f/N.", "Poles"],
        ["MEDIUM", "The reluctance power of a salient-pole machine varies as", ["sin 2δ", "sin δ", "cos δ", "δ²"], "A", "Second harmonic of δ.", "Reluctance power"],
        ["HARD", "X_d = 1.0 pu, X_q = 0.6 pu, V = 1 pu. The peak reluctance power is about", ["0.333 pu", "0.667 pu", "0.5 pu", "0.2 pu"], "A", "½ (1/0.6 − 1).", "Reluctance power"],
        ["HARD", "f = 50 Hz, Φ = 0.05 Wb, 100 turns per phase, K_w = 0.95. The phase EMF is about", ["1055 V", "1110 V", "1000 V", "527 V"], "A", "4.44 × 50 × 0.05 × 100 × 0.95.", "EMF equation"],
      ],
    },
    "Performance and characteristics": {
      lesson: [
        { id: "p", type: "formula", label: "Power–angle (cylindrical, R_a ≈ 0)", expression: "P = (E V / X_s) sin δ;  P_max at δ = 90°" },
        { id: "v", type: "text", heading: "V-curves", body: "At constant power, armature current against field current is V-shaped with its minimum at unity pf. Under-excited motors run lagging; over-excited motors run leading (a synchronous condenser supplies VARs)." },
        { id: "scr", type: "formula", label: "Short-circuit ratio", expression: "SCR = 1 / X_d (pu)" },
      ],
      mcqs: [
        ["EASY", "An over-excited synchronous motor runs at", ["leading power factor", "lagging power factor", "zero speed", "unity power factor"], "A", "Supplies reactive power.", "Excitation"],
        ["EASY", "The bottom of a V-curve corresponds to", ["unity power factor", "zero power factor lagging", "maximum current", "pull-out"], "A", "Minimum armature current.", "V-curves"],
        ["MEDIUM", "E = 1.2 pu, V = 1 pu, X_s = 0.8 pu. The maximum power is", ["1.5 pu", "0.96 pu", "1.2 pu", "2 pu"], "A", "1.2/0.8.", "Power–angle"],
        ["MEDIUM", "The same machine delivering 0.75 pu works at a load angle of", ["30°", "45°", "60°", "90°"], "A", "sin δ = 0.5.", "Power–angle"],
        ["HARD", "A machine with X_d = 0.8 pu has a short-circuit ratio of", ["1.25", "0.8", "1.0", "0.64"], "A", "1/X_d.", "SCR"],
        ["HARD", "A synchronous motor at constant load has its excitation raised beyond the unity-pf value. Its armature current", ["increases and leads the voltage", "decreases and lags", "decreases to zero", "is unchanged"], "A", "Right arm of the V-curve.", "V-curves"],
      ],
    },
    "Voltage regulation": {
      lesson: [
        { id: "def", type: "formula", label: "Regulation", expression: "(E − V)/V;  E = V + I (R_a + jX_s)" },
        { id: "methods", type: "table", caption: "Methods", headers: ["Method", "Result"], rows: [["EMF (synchronous impedance)", "Pessimistic (too high)"], ["MMF (ampere-turn)", "Optimistic (too low)"], ["ZPF (Potier)", "Most accurate"]] },
        { id: "zs", type: "text", heading: "Finding Z_s", body: "Z_s = open-circuit voltage / short-circuit current at the same field current." },
        { id: "ex", type: "example", title: "Worked example", question: "V = 1, I = 1 pu at 0.8 pf lagging, X_s = 1 pu, R_a = 0.", steps: ["E = 1 + j1(0.8 − j0.6) = 1.6 + j0.8.", "|E| = 1.789."], answer: "Regulation ≈ 78.9%" },
      ],
      mcqs: [
        ["EASY", "The EMF method of finding regulation is", ["pessimistic", "optimistic", "exact", "unused"], "A", "Unsaturated Z_s is too high.", "Methods"],
        ["EASY", "Alternator regulation can be negative at", ["leading power factor", "lagging power factor", "unity power factor", "no load"], "A", "Armature reaction magnetises.", "Regulation"],
        ["MEDIUM", "V = 1, I = 1 pu at 0.8 pf lagging, X_s = 1 pu, R_a = 0. The regulation is about", ["78.9%", "41.4%", "60%", "−10.6%"], "A", "|1.6 + j0.8| = 1.789.", "Regulation"],
        ["MEDIUM", "The same machine at unity pf has a regulation of about", ["41.4%", "78.9%", "0%", "100%"], "A", "|1 + j1| = 1.414.", "Regulation"],
        ["HARD", "The same machine at 0.8 pf leading has a regulation of about", ["−10.6%", "10.6%", "−20%", "41.4%"], "A", "|0.4 + j0.8| = 0.894.", "Regulation"],
        ["HARD", "At one field current, the OC phase voltage is 230 V and the SC current 46 A. Z_s is", ["5 Ω", "0.2 Ω", "10 Ω", "2.5 Ω"], "A", "230/46.", "Synchronous impedance"],
      ],
    },
    "Parallel operation of generators": {
      lesson: [
        { id: "sync", type: "table", caption: "Synchronising conditions", headers: ["Match", "Checked by"], rows: [["Voltage magnitude", "Voltmeters"], ["Frequency", "Synchroscope or lamps"], ["Phase sequence", "Lamps (dark-lamp method: all dark together)"], ["Phase angle", "Synchroscope"]] },
        { id: "share", type: "text", heading: "Sharing load", body: "On an infinite bus, the governor (prime-mover input) sets real power through δ; the excitation sets reactive power. Generators with speed droop share load according to their droop characteristics: P = (rating/droop) × (Δf/f₀)." },
      ],
      mcqs: [
        ["EASY", "Before paralleling, the incoming machine must match the bus in", ["phase sequence", "kVA rating", "number of poles", "cooling"], "A", "And voltage, frequency, phase.", "Synchronising"],
        ["EASY", "Raising the excitation of a generator on an infinite bus changes its", ["reactive power", "real power", "frequency", "speed"], "A", "Real power is set by the prime mover.", "Excitation"],
        ["MEDIUM", "Raising the prime-mover input of a generator on an infinite bus changes its", ["real power and load angle", "terminal voltage", "frequency", "reactive power only"], "A", "δ increases.", "Real power"],
        ["MEDIUM", "100 MW and 200 MW generators, both 4% droop, share 240 MW as", ["80 and 160 MW", "120 and 120 MW", "100 and 140 MW", "60 and 180 MW"], "A", "Equal droop: in proportion to ratings.", "Load sharing"],
        ["HARD", "Two 100 MW units with 4% and 5% droop (same no-load frequency) share 150 MW. The 4% unit takes about", ["83.3 MW", "75 MW", "66.7 MW", "90 MW"], "A", "50Δf and 40Δf with 90Δf = 150.", "Load sharing"],
        ["HARD", "In the dark-lamp method, the phase sequence is correct when the lamps", ["brighten and darken together", "go dark one after another", "stay bright", "flicker at double frequency"], "A", "Rotating pattern means wrong sequence.", "Synchronising"],
      ],
    },
    "Starting of synchronous motors": {
      lesson: [
        { id: "why", type: "text", heading: "Not self-starting", body: "The stator field sweeps past the stationary rotor poles at N_s, so the torque alternates and averages zero. The motor must be brought near N_s first; it then runs at exactly N_s = 120f/P." },
        { id: "methods", type: "table", caption: "Starting methods", headers: ["Method", "Note"], rows: [["Damper (amortisseur) windings", "Start as an induction motor; also damp hunting"], ["Pony motor", "Small motor brings it to speed"], ["Variable-frequency supply", "Ramp frequency from zero"]] },
        { id: "field", type: "callout", variant: "tip", body: "During induction starting, the field winding is closed through a resistance, not left open, to avoid dangerous induced voltages." },
      ],
      mcqs: [
        ["EASY", "A synchronous motor is", ["not self-starting", "self-starting", "variable speed by load", "a DC machine"], "A", "Average torque zero at standstill.", "Starting"],
        ["EASY", "Damper windings help with", ["starting and damping hunting", "raising the pf", "field excitation", "cooling only"], "A", "Induction action.", "Damper windings"],
        ["MEDIUM", "The speed of a synchronous motor depends only on", ["supply frequency and poles", "load torque", "excitation", "supply voltage"], "A", "N_s = 120f/P.", "Speed"],
        ["MEDIUM", "An 8-pole, 50 Hz synchronous motor runs at", ["750 rpm", "1500 rpm", "600 rpm", "720 rpm"], "A", "6000/8.", "Speed"],
        ["HARD", "During induction starting, the field winding should be", ["closed through a resistance", "left open", "fed with full DC", "earthed directly to the stator"], "A", "Open field sees high induced voltage.", "Starting"],
        ["HARD", "At standstill on AC supply, the average torque on a synchronous motor's rotor is", ["zero", "maximum", "equal to full-load torque", "negative"], "A", "Alternates each half-cycle.", "Starting"],
      ],
    },
  },

  "Generation, Transmission and Distribution": {
    "Basic concepts of power generation": {
      lesson: [
        { id: "factors", type: "table", caption: "Load factors", headers: ["Factor", "Definition"], rows: [["Load factor", "Average load / maximum demand"], ["Capacity factor", "Average load / plant capacity"], ["Diversity factor", "Sum of individual maximum demands / group maximum demand (≥ 1)"], ["Demand factor", "Maximum demand / connected load (≤ 1)"]] },
        { id: "hydro", type: "formula", label: "Hydro power", expression: "P = ρ g Q H η" },
        { id: "plants", type: "text", heading: "Base and peak", body: "Nuclear and large coal plants carry base load. Hydro, pumped storage and gas turbines start quickly and suit peak load." },
      ],
      mcqs: [
        ["EASY", "The diversity factor is always", ["at least 1", "at most 1", "zero", "negative"], "A", "Maxima don't coincide.", "Factors"],
        ["EASY", "Which plant suits peak load best?", ["Gas turbine", "Nuclear", "Large coal", "Run-of-river base plant"], "A", "Fast start.", "Plants"],
        ["MEDIUM", "Q = 10 m³/s, H = 100 m, η = 0.9. The hydro power is about", ["8.83 MW", "9.81 MW", "88.3 MW", "0.88 MW"], "A", "1000 × 9.81 × 10 × 100 × 0.9.", "Hydro"],
        ["MEDIUM", "Maximum demand is 50 MW and annual energy 219 GWh. The load factor is", ["50%", "25%", "40%", "60%"], "A", "Average 25 MW.", "Load factor"],
        ["HARD", "An 80 MW plant has a 50 MW maximum and 25 MW average load. Its capacity factor is", ["31.25%", "50%", "62.5%", "25%"], "A", "25/80.", "Capacity factor"],
        ["HARD", "Consumers with maximum demands 10, 15 and 20 kW have a group maximum of 30 kW. The diversity factor is", ["1.5", "0.67", "2", "1.33"], "A", "45/30.", "Diversity factor"],
      ],
    },
    "AC and DC transmission": {
      lesson: [
        { id: "hvdc", type: "table", caption: "HVDC vs HVAC", headers: ["HVDC", "HVAC"], rows: [["No reactive power or charging current", "Charging current, Ferranti effect"], ["Links asynchronous systems", "Needs synchronism"], ["Cheaper beyond the break-even distance (~600–800 km overhead, ~50 km cable)", "Cheaper for shorter distances"], ["Costly converters, harmonics", "Simple transformers"]] },
        { id: "loss", type: "formula", label: "Line loss for a given power", expression: "loss ∝ P² R / (V² cos²φ)" },
      ],
      mcqs: [
        ["EASY", "A key advantage of HVDC is that it can", ["connect asynchronous systems", "use transformers directly", "avoid converters", "carry reactive power"], "A", "No frequency link.", "HVDC"],
        ["EASY", "Charging current and the Ferranti effect are absent in", ["DC lines", "AC cables", "long AC lines", "medium AC lines"], "A", "No reactive charging in steady DC.", "HVDC"],
        ["MEDIUM", "Doubling the transmission voltage (same power and pf) makes the line loss", ["a quarter", "half", "double", "unchanged"], "A", "∝ 1/V².", "Losses"],
        ["MEDIUM", "Raising the voltage from 110 to 220 kV, the conductor area needed for the same loss becomes", ["a quarter", "half", "double", "unchanged"], "A", "R can rise four times.", "Conductor"],
        ["HARD", "The same power over the same line at 0.8 pf instead of unity gives losses multiplied by", ["1.5625", "1.25", "0.64", "1.8"], "A", "1/0.8².", "Losses"],
        ["HARD", "For submarine cables, HVDC is usually preferred beyond about", ["50 km", "500 km", "5 km", "1000 km"], "A", "Cable charging current is large.", "Break-even"],
      ],
    },
    "Transmission line models and performance": {
      lesson: [
        { id: "models", type: "table", caption: "Models", headers: ["Line", "Model", "ABCD"], rows: [["Short (< 80 km)", "Series Z", "A = D = 1, B = Z, C = 0"], ["Medium (80–250 km)", "Nominal π or T", "π: A = D = 1 + YZ/2, B = Z"], ["Long", "Distributed (γ, Z_c)", "A = cosh γl, B = Z_c sinh γl"]] },
        { id: "zc", type: "formula", label: "Lossless line", expression: "Z_c = √(L/C);  SIL = V_L² / Z_c" },
        { id: "ferranti", type: "text", heading: "Ferranti effect", body: "On a lightly loaded long line, charging current through the series inductance makes the receiving-end voltage exceed the sending-end voltage." },
      ],
      mcqs: [
        ["EASY", "A short line has", ["A = D = 1 and C = 0", "A = 0", "B = 0", "C = 1"], "A", "Series impedance only.", "Models"],
        ["EASY", "The Ferranti effect means that at light load the receiving-end voltage is", ["higher than the sending-end voltage", "lower than the sending-end voltage", "zero", "equal to the sending-end voltage"], "A", "Charging current in L.", "Ferranti"],
        ["MEDIUM", "A 400 kV line with Z_c = 400 Ω has a surge impedance loading of", ["400 MW", "1000 MW", "160 MW", "4000 MW"], "A", "400²/400.", "SIL"],
        ["MEDIUM", "A nominal-π line has Z = j100 Ω and Y = j0.001 S. A is", ["0.95", "1.05", "1", "0.9"], "A", "1 + YZ/2 = 1 − 0.05.", "ABCD"],
        ["HARD", "A short line with Z = 2 + j4 Ω/phase carries 100 A at 0.8 pf lagging; V_R = 6350 V/phase. The regulation is about", ["6.35%", "3.15%", "5%", "8.4%"], "A", "V_S = 6750 + j200.", "Regulation"],
        ["HARD", "A lossless line has L = 1 mH/km and C = 0.01 µF/km. Z_c is about", ["316 Ω", "100 Ω", "1000 Ω", "31.6 Ω"], "A", "√(10⁻³/10⁻⁸).", "Surge impedance"],
      ],
    },
    Cables: {
      lesson: [
        { id: "f", type: "formula", label: "Single-core cable (conductor r, sheath R)", expression: "C = 2πε l / ln(R/r);  g_max = V / (r ln(R/r));  insulation resistance = ρ ln(R/r) / (2πl)" },
        { id: "opt", type: "text", heading: "Stress and grading", body: "Stress is highest at the conductor surface. For a fixed sheath, g_max is least when ln(R/r) = 1 (R/r = e). Grading (capacitance or intersheath) evens out the stress." },
        { id: "ex", type: "example", title: "Worked example", question: "V = 66 kV, r = 1 cm, R = 2.5 cm.", steps: ["66/(1 × ln 2.5)."], answer: "≈ 72 kV/cm" },
      ],
      mcqs: [
        ["EASY", "In a single-core cable, the dielectric stress is greatest at the", ["conductor surface", "sheath", "middle of the insulation", "armour"], "A", "g ∝ 1/x.", "Stress"],
        ["EASY", "Cable grading aims to", ["make the stress more uniform", "increase capacitance", "reduce the conductor size", "remove the sheath"], "A", "Better use of insulation.", "Grading"],
        ["MEDIUM", "For least conductor-surface stress with a given sheath, R/r should be", ["e", "2", "10", "√2"], "A", "ln(R/r) = 1.", "Optimum"],
        ["MEDIUM", "V = 66 kV, r = 1 cm, R = 2.5 cm. The maximum stress is about", ["72 kV/cm", "26.4 kV/cm", "66 kV/cm", "44 kV/cm"], "A", "66/ln 2.5.", "Stress"],
        ["HARD", "For 100 kV peak and a permitted stress of 50 kV/cm, the most economical conductor radius is", ["2 cm", "5.44 cm", "1 cm", "2.72 cm"], "A", "r = V/g_max when ln(R/r) = 1.", "Optimum"],
        ["HARD", "Doubling a cable's length makes its insulation resistance", ["half", "double", "unchanged", "a quarter"], "A", "Leakage paths in parallel.", "Insulation resistance"],
      ],
    },
    "Series and shunt compensation": {
      lesson: [
        { id: "series", type: "text", heading: "Series capacitors", body: "They cancel part of the line reactance (degree k = X_C/X_L), raising P_max = V_S V_R / X and improving stability. Risk: subsynchronous resonance with turbine shafts." },
        { id: "shunt", type: "table", caption: "Shunt devices", headers: ["Device", "Use"], rows: [["Shunt reactor", "Absorbs VARs at light load; limits overvoltage"], ["Shunt capacitor", "Supplies VARs at heavy load"], ["SVC / STATCOM", "Fast variable VAR control"]] },
        { id: "ex", type: "example", title: "Worked example", question: "X = 0.5 pu, V_S = V_R = 1. Effect of 30% series compensation?", steps: ["X becomes 0.35 pu.", "P_max: 2 → 1/0.35."], answer: "≈ 2.86 pu" },
      ],
      mcqs: [
        ["EASY", "Shunt reactors are switched in at", ["light load to limit overvoltage", "heavy load", "faults only", "starting"], "A", "Absorb charging VARs.", "Shunt reactors"],
        ["EASY", "Series capacitors increase a line's", ["power transfer capability", "reactance", "charging current", "resistance"], "A", "Lower net X.", "Series compensation"],
        ["MEDIUM", "50% series compensation multiplies the maximum power transfer by", ["2", "1.5", "0.5", "4"], "A", "X halves.", "Series compensation"],
        ["MEDIUM", "A 100 Ω line with 40% series compensation has a net reactance of", ["60 Ω", "40 Ω", "140 Ω", "100 Ω"], "A", "100 − 40.", "Series compensation"],
        ["HARD", "A known risk of series compensation is", ["subsynchronous resonance", "Ferranti effect", "corona", "skin effect"], "A", "LC resonance below 50 Hz.", "Risks"],
        ["HARD", "X = 0.5 pu and V_S = V_R = 1 pu. With 30% series compensation, P_max is about", ["2.86 pu", "2 pu", "2.6 pu", "1.4 pu"], "A", "1/0.35.", "Series compensation"],
      ],
    },
    "Insulators and electric field distribution": {
      lesson: [
        { id: "why", type: "text", heading: "Unequal voltage", body: "Shunt capacitance from each link to the tower means the unit nearest the line conductor carries the most voltage. With m = shunt/self capacitance, V₂ = V₁(1 + m) and V₃ = V₂ + m(V₁ + V₂)." },
        { id: "eff", type: "formula", label: "String efficiency", expression: "η = V_string / (n × V_unit nearest the conductor)" },
        { id: "fix", type: "callout", variant: "tip", body: "Guard (grading) rings, longer cross-arms and capacitance grading improve string efficiency." },
        { id: "ex", type: "example", title: "Worked example", question: "3 units, m = 0.1.", steps: ["V₂ = 1.1V₁, V₃ = 1.31V₁, total 3.41V₁.", "η = 3.41/(3 × 1.31)."], answer: "≈ 86.8%" },
      ],
      mcqs: [
        ["EASY", "In a suspension string, the highest voltage is across the unit", ["nearest the line conductor", "nearest the cross-arm", "in the middle", "all equal"], "A", "It carries every shunt current.", "Distribution"],
        ["EASY", "A guard ring", ["improves string efficiency", "reduces line current", "adds insulators", "earths the line"], "A", "Equalises the voltage.", "Guard ring"],
        ["MEDIUM", "In a 3-unit string with m = 0.1, the unit nearest the conductor carries about what share of the voltage?", ["38.4%", "33.3%", "29.3%", "50%"], "A", "1.31/3.41.", "Distribution"],
        ["MEDIUM", "That string's efficiency is about", ["86.8%", "90%", "77%", "95%"], "A", "3.41/(3 × 1.31).", "String efficiency"],
        ["HARD", "On a 33 kV line (19.05 kV to earth), the same string's bottom unit has about", ["7.32 kV", "6.35 kV", "5.59 kV", "11 kV"], "A", "19.05 × 1.31/3.41.", "Distribution"],
        ["HARD", "With no shunt capacitance (m = 0), the string efficiency is", ["100%", "0%", "50%", "86.8%"], "A", "Voltage shared equally.", "String efficiency"],
      ],
    },
    "Distribution systems": {
      lesson: [
        { id: "types", type: "table", caption: "Layouts", headers: ["System", "Feature"], rows: [["Radial", "Simple; one fault cuts all downstream"], ["Ring main", "Fed from both ends; more reliable"], ["Interconnected", "Most reliable"]] },
        { id: "drop", type: "formula", label: "Uniformly loaded distributor (total current I, total resistance R)", expression: "fed at one end: drop = IR/2;  fed equally at both ends: drop at the middle = IR/8" },
        { id: "design", type: "text", heading: "Design basis", body: "Feeders are sized for current-carrying capacity; distributors for voltage drop. Kelvin's law gives the most economical conductor: annual cost of capital equals annual cost of energy lost." },
      ],
      mcqs: [
        ["EASY", "The main advantage of a ring main is", ["reliability", "lower cost", "fewer conductors", "simpler protection"], "A", "Two feeds.", "Layouts"],
        ["EASY", "Kelvin's law sets the conductor size where the annual capital charge equals the", ["annual cost of energy lost", "voltage drop", "line insulation cost", "peak demand"], "A", "Economic size.", "Kelvin's law"],
        ["MEDIUM", "A uniformly loaded distributor fed at one end carries 200 A in total with total resistance 0.1 Ω. The end drop is", ["10 V", "20 V", "5 V", "2.5 V"], "A", "IR/2.", "Voltage drop"],
        ["MEDIUM", "The same distributor fed equally at both ends has a maximum drop of", ["2.5 V", "5 V", "10 V", "1.25 V"], "A", "IR/8.", "Voltage drop"],
        ["HARD", "A distributor with loop resistance 0.2 Ω/km has 100 A at 200 m and 50 A at 400 m from the feed. The drop at the far end is", ["8 V", "6 V", "10 V", "12 V"], "A", "150 × 0.04 + 50 × 0.04.", "Concentrated loads"],
        ["HARD", "Distributors (unlike feeders) are designed mainly for", ["voltage drop", "current capacity", "short-circuit rating", "corona"], "A", "Consumers need a steady voltage.", "Design"],
      ],
    },
  },

  "Power System Analysis": {
    "Per-unit quantities": {
      lesson: [
        { id: "base", type: "formula", label: "Base impedance", expression: "Z_base = kV² / MVA (three-phase, line kV)" },
        { id: "change", type: "formula", label: "Change of base", expression: "Z_new = Z_old (kV_old/kV_new)² (MVA_new/MVA_old)" },
        { id: "why", type: "text", heading: "Why per unit", body: "A transformer's per-unit impedance is the same from either side, machine values fall in narrow ranges, and √3 factors disappear." },
      ],
      mcqs: [
        ["EASY", "The three-phase base impedance is", ["kV²/MVA", "MVA/kV²", "kV/MVA", "kV × MVA"], "A", "Line kV, three-phase MVA.", "Base"],
        ["EASY", "A transformer's per-unit impedance referred to either side is", ["the same", "larger on the HV side", "larger on the LV side", "zero"], "A", "Bases scale with the turns ratio.", "Transformers"],
        ["MEDIUM", "The base impedance for 11 kV and 100 MVA is", ["1.21 Ω", "121 Ω", "0.121 Ω", "12.1 Ω"], "A", "121/100.", "Base"],
        ["MEDIUM", "A generator of 0.2 pu on 50 MVA, 11 kV becomes, on 100 MVA, 11 kV,", ["0.4 pu", "0.1 pu", "0.2 pu", "0.8 pu"], "A", "× 100/50.", "Change of base"],
        ["HARD", "0.1 pu on 20 MVA, 33 kV becomes, on 100 MVA, 30 kV, about", ["0.605 pu", "0.5 pu", "0.413 pu", "0.121 pu"], "A", "0.1 × (33/30)² × 5.", "Change of base"],
        ["HARD", "A 50 Ω line at 132 kV on a 100 MVA base is about", ["0.287 pu", "0.379 pu", "2.87 pu", "0.0287 pu"], "A", "50/174.24.", "Per unit"],
      ],
    },
    "Bus admittance matrix": {
      lesson: [
        { id: "rule", type: "formula", label: "Building Y_bus", expression: "Y_ii = sum of admittances at bus i (including shunts);  Y_ij = −y_ij" },
        { id: "props", type: "text", heading: "Properties", body: "Y_bus is sparse and symmetric (without phase-shifting transformers). Adding a line between i and j changes only Y_ii, Y_jj, Y_ij and Y_ji. Z_bus = Y_bus⁻¹ is full." },
        { id: "ex", type: "example", title: "Worked example", question: "Lines: 1–2 y = −j10, 1–3 −j5, 2–3 −j4.", steps: ["Y₁₁ = −j15, Y₂₂ = −j14, Y₃₃ = −j9.", "Y₁₂ = j10, Y₁₃ = j5, Y₂₃ = j4."], answer: "Y_bus built" },
      ],
      mcqs: [
        ["EASY", "An off-diagonal element Y_ij of Y_bus is", ["−y_ij", "y_ij", "the sum at bus i", "zero always"], "A", "Negative of the branch admittance.", "Building"],
        ["EASY", "For a large power system, Y_bus is", ["sparse", "full", "diagonal", "singular always"], "A", "Each bus has few neighbours.", "Properties"],
        ["MEDIUM", "Lines 1–2 (−j10), 1–3 (−j5) and 2–3 (−j4). Y₁₁ is", ["−j15", "−j10", "j15", "−j19"], "A", "−j10 − j5.", "Building"],
        ["MEDIUM", "In the same system, Y₃₃ is", ["−j9", "−j5", "−j4", "j9"], "A", "−j5 − j4.", "Building"],
        ["HARD", "A line with z = j0.1 pu and total charging j0.2 pu (π model) joins buses 1 and 2. Y₁₁ is", ["−j9.9", "−j10", "−j10.1", "−j9.8"], "A", "−j10 + j0.1.", "Line charging"],
        ["HARD", "Adding a line between buses 2 and 3 changes how many elements of Y_bus?", ["4", "2", "3", "9"], "A", "Y₂₂, Y₃₃, Y₂₃, Y₃₂.", "Properties"],
      ],
    },
    "Gauss–Seidel and Newton–Raphson load flow": {
      lesson: [
        { id: "bus", type: "table", caption: "Bus types", headers: ["Bus", "Known", "Unknown"], rows: [["Slack", "|V|, δ", "P, Q"], ["PV (generator)", "P, |V|", "Q, δ"], ["PQ (load)", "P, Q", "|V|, δ"]] },
        { id: "gs", type: "formula", label: "Gauss–Seidel update", expression: "V_i = (1/Y_ii) [ (P_i − jQ_i)/V_i* − Σ_{j≠i} Y_ij V_j ]" },
        { id: "cmp", type: "table", caption: "Methods", headers: ["", "Gauss–Seidel", "Newton–Raphson"], rows: [["Convergence", "Linear; acceleration factor ≈ 1.6", "Quadratic; few iterations"], ["Work per iteration", "Small", "Jacobian of size 2(n − 1) − m (polar, m PV buses)"]] },
      ],
      mcqs: [
        ["EASY", "At the slack bus, the known quantities are", ["|V| and δ", "P and Q", "P and |V|", "Q and δ"], "A", "It balances P and Q.", "Bus types"],
        ["EASY", "At a PQ bus, the unknowns are", ["|V| and δ", "P and Q", "P and δ", "Q and |V|"], "A", "Load bus.", "Bus types"],
        ["MEDIUM", "Newton–Raphson load flow converges", ["quadratically", "linearly", "never", "only for radial systems"], "A", "Uses the Jacobian.", "Newton–Raphson"],
        ["MEDIUM", "A 10-bus system has 1 slack and 3 PV buses. The polar NR Jacobian is", ["15 × 15", "18 × 18", "20 × 20", "12 × 12"], "A", "2 × 9 − 3.", "Jacobian"],
        ["HARD", "A typical acceleration factor for Gauss–Seidel is about", ["1.6", "0.5", "3", "1"], "A", "Over-relaxation.", "Gauss–Seidel"],
        ["HARD", "Slack V₁ = 1∠0°, line z = j0.1 pu, PQ bus 2 load 0.5 + j0.2 pu, V₂⁰ = 1. The first GS estimate of V₂ is", ["0.98 − j0.05", "1.02 − j0.05", "0.98 + j0.05", "0.95 − j0.02"], "A", "(−0.5 + j0.2 − j10)/(−j10).", "Gauss–Seidel"],
      ],
    },
    "Economic load dispatch": {
      lesson: [
        { id: "rule", type: "formula", label: "Without losses", expression: "dC₁/dP₁ = dC₂/dP₂ = … = λ,  ΣP = load" },
        { id: "loss", type: "formula", label: "With losses", expression: "L_i (dC_i/dP_i) = λ;  penalty factor L_i = 1 / (1 − ∂P_L/∂P_i)" },
        { id: "ex", type: "example", title: "Worked example", question: "IC₁ = 0.2P₁ + 40, IC₂ = 0.25P₂ + 30 (Rs/MWh), load 180 MW.", steps: ["0.2P₁ + 40 = 0.25(180 − P₁) + 30.", "0.45P₁ = 35."], answer: "P₁ ≈ 77.8 MW, P₂ ≈ 102.2 MW, λ ≈ 55.6" },
      ],
      mcqs: [
        ["EASY", "Ignoring losses, economic dispatch makes the units'", ["incremental costs equal", "outputs equal", "total costs equal", "efficiencies equal"], "A", "Equal λ.", "Principle"],
        ["EASY", "The penalty factor of a unit is", ["1/(1 − ∂P_L/∂P_i)", "1 − ∂P_L/∂P_i", "∂P_L/∂P_i", "P_L/P_i"], "A", "Accounts for losses.", "Penalty factor"],
        ["MEDIUM", "IC₁ = 0.2P₁ + 40 and IC₂ = 0.25P₂ + 30 with a 180 MW load. P₁ is about", ["77.8 MW", "102.2 MW", "90 MW", "60 MW"], "A", "0.45P₁ = 35.", "Dispatch"],
        ["MEDIUM", "In the same case, λ is about", ["55.6 Rs/MWh", "40 Rs/MWh", "60 Rs/MWh", "70 Rs/MWh"], "A", "0.2 × 77.8 + 40.", "Dispatch"],
        ["HARD", "Losses are P_L = 0.001 P₁² MW. At P₁ = 100 MW, the penalty factor of unit 1 is", ["1.25", "1.2", "0.8", "1.1"], "A", "∂P_L/∂P₁ = 0.2.", "Penalty factor"],
        ["HARD", "With that penalty factor and IC₁ = 0.2P₁ + 40, unit 1's effective incremental cost at 100 MW is", ["75 Rs/MWh", "60 Rs/MWh", "48 Rs/MWh", "80 Rs/MWh"], "A", "1.25 × 60.", "Penalty factor"],
      ],
    },
    "Voltage and frequency control": {
      lesson: [
        { id: "loops", type: "table", caption: "Two loops", headers: ["Loop", "Controls", "By"], rows: [["P–f", "Frequency, tie-line flow", "Governor, AGC"], ["Q–V", "Voltage", "Excitation, tap changers, VAR devices"]] },
        { id: "droop", type: "formula", label: "Static frequency drop", expression: "Δf = −ΔP / β;  β = D + 1/R (per unit)" },
        { id: "agc", type: "text", heading: "AGC", body: "Integral control of the area control error (ACE = ΔP_tie + B Δf) drives the steady-state frequency error to zero." },
        { id: "ex", type: "example", title: "Worked example", question: "500 MW unit, 5% droop, 50 Hz; load rises 50 MW.", steps: ["Δf = 0.05 × 50 Hz × 50/500."], answer: "0.25 Hz drop" },
      ],
      mcqs: [
        ["EASY", "System frequency is mainly tied to", ["real power balance", "reactive power", "voltage", "power factor"], "A", "P–f loop.", "Loops"],
        ["EASY", "Bus voltage is mainly tied to", ["reactive power", "real power", "frequency", "load angle only"], "A", "Q–V loop.", "Loops"],
        ["MEDIUM", "A 500 MW, 5% droop unit at 50 Hz picks up 50 MW. The frequency falls by", ["0.25 Hz", "2.5 Hz", "0.5 Hz", "0.025 Hz"], "A", "0.05 × 50 × 0.1.", "Droop"],
        ["MEDIUM", "An area has R = 0.05 pu and D = 1 pu. A 0.021 pu load rise lowers 50 Hz by", ["0.05 Hz", "0.5 Hz", "0.021 Hz", "1.05 Hz"], "A", "β = 21; Δf = 0.001 pu.", "Droop"],
        ["HARD", "With integral control (AGC), the steady-state frequency error after a load step is", ["zero", "ΔP/β", "ΔP R", "infinite"], "A", "Integral action.", "AGC"],
        ["HARD", "The area control error combines", ["tie-line power and frequency deviations", "voltage and reactive power", "load and generation costs", "fault and load currents"], "A", "ACE = ΔP_tie + BΔf.", "AGC"],
      ],
    },
    "Power factor correction": {
      lesson: [
        { id: "why", type: "text", heading: "Why correct", body: "A low power factor means more current for the same real power: bigger losses (∝ 1/pf²), poorer voltage, and less kW from the same kVA. Shunt capacitors supply the reactive power locally." },
        { id: "f", type: "formula", label: "Capacitor size", expression: "Q_C = P (tan φ₁ − tan φ₂);  per-phase C = Q_phase / (ω V_phase²)" },
        { id: "ex", type: "example", title: "Worked example", question: "500 kW from 0.7 to 0.9 pf lagging.", steps: ["tan φ₁ = 1.020, tan φ₂ = 0.484.", "500 × 0.536."], answer: "≈ 268 kVAR" },
      ],
      mcqs: [
        ["EASY", "A low power factor increases", ["line current and losses", "real power", "frequency", "voltage"], "A", "I = P/(V pf).", "Effects"],
        ["EASY", "Static capacitors for pf correction are connected", ["in shunt", "in series", "in the neutral", "across the generator field"], "A", "Supply VARs locally.", "Capacitors"],
        ["MEDIUM", "Raising 500 kW from 0.7 to 0.9 pf lagging needs about", ["268 kVAR", "510 kVAR", "242 kVAR", "100 kVAR"], "A", "500(1.020 − 0.484).", "Capacitor size"],
        ["MEDIUM", "For the same kW, improving pf from 0.7 to 0.9 cuts line losses by about", ["39.5%", "22%", "60%", "10%"], "A", "1 − (0.7/0.9)².", "Losses"],
        ["HARD", "A delta-connected 300 kVAR bank at 415 V, 50 Hz needs per-phase capacitance of about", ["1848 µF", "5545 µF", "616 µF", "185 µF"], "A", "100 kVAR at 415 V per phase.", "Capacitor size"],
        ["HARD", "A 1000 kVA transformer supplies 700 kW at 0.7 pf. After correcting to unity, it can supply an extra", ["300 kW", "700 kW", "0 kW", "429 kW"], "A", "1000 − 700.", "Released capacity"],
      ],
    },
    "Symmetrical components": {
      lesson: [
        { id: "def", type: "formula", label: "Sequence components (a = 1∠120°)", expression: "I₀ = (I_a + I_b + I_c)/3;  I₁ = (I_a + a I_b + a² I_c)/3;  I₂ = (I_a + a² I_b + a I_c)/3" },
        { id: "facts", type: "table", caption: "Facts", headers: ["Fact", "Why"], rows: [["1 + a + a² = 0", "Balanced unit phasors"], ["I_n = 3I₀", "Zero-sequence currents add in the neutral"], ["No I₀ in delta or ungrounded-star lines", "No return path"], ["A balanced positive set has I₀ = I₂ = 0", "Only I₁"]] },
        { id: "ex", type: "example", title: "Worked example", question: "I_a = 10 A, I_b = I_c = 0.", steps: ["Each formula gives I_a/3."], answer: "I₀ = I₁ = I₂ = 3.33 A" },
      ],
      mcqs: [
        ["EASY", "1 + a + a² equals", ["0", "1", "3", "−1"], "A", "Three balanced unit phasors.", "Operator a"],
        ["EASY", "The neutral current equals", ["3I₀", "I₀", "I₁ + I₂", "√3 I₀"], "A", "Zero-sequence currents add.", "Neutral"],
        ["MEDIUM", "I_a = 10 A, I_b = I_c = 0. Each sequence current is", ["3.33 A", "10 A", "5.77 A", "0"], "A", "I_a/3.", "Components"],
        ["MEDIUM", "In a balanced positive-sequence set,", ["I₀ = I₂ = 0", "I₁ = 0", "I₀ = I₁", "all three are equal"], "A", "Only positive sequence.", "Components"],
        ["HARD", "I_a = 10∠0°, I_b = 10∠180°, I_c = 0. |I₁| is about", ["5.77 A", "3.33 A", "10 A", "6.67 A"], "A", "(10 − 10a)/3 = 5 − j2.89.", "Components"],
        ["HARD", "The line currents of a delta-connected load contain zero-sequence current of", ["zero", "3I₀", "I₀", "√3 I₀"], "A", "No return path.", "Zero sequence"],
      ],
    },
    "Symmetrical and unsymmetrical faults": {
      lesson: [
        { id: "f", type: "table", caption: "Fault currents (prefault E, fault impedance Z_f)", headers: ["Fault", "Current"], rows: [["Three-phase", "E / Z₁"], ["Single line-to-ground", "3E / (Z₁ + Z₂ + Z₀ + 3Z_f)"], ["Line-to-line", "√3 E / (Z₁ + Z₂)"], ["Double line-to-ground", "Z₂ ∥ (Z₀ + 3Z_f) in series with Z₁"]] },
        { id: "mva", type: "formula", label: "Fault level", expression: "Fault MVA = base MVA / Z_pu" },
        { id: "note", type: "callout", variant: "note", body: "SLG faults are the most common; three-phase faults are usually the most severe. A neutral impedance Z_n appears as 3Z_n in the zero-sequence path." },
        { id: "ex", type: "example", title: "Worked example", question: "Z₁ = Z₂ = 0.2, Z₀ = 0.1 pu, E = 1.", steps: ["3φ: 1/0.2 = 5.", "SLG: 3/0.5 = 6.", "LL: √3/0.4 ≈ 4.33."], answer: "5, 6 and 4.33 pu" },
      ],
      mcqs: [
        ["EASY", "The most common fault on overhead lines is", ["single line-to-ground", "three-phase", "line-to-line", "double line-to-ground"], "A", "Insulator flashover to earth.", "Fault types"],
        ["EASY", "Usually the most severe fault is the", ["three-phase fault", "SLG fault", "LL fault", "open conductor"], "A", "Balanced, full voltage.", "Fault types"],
        ["MEDIUM", "A three-phase fault behind 0.2 pu on a 100 MVA base has a fault level of", ["500 MVA", "20 MVA", "200 MVA", "100 MVA"], "A", "100/0.2.", "Fault level"],
        ["MEDIUM", "With Z₁ = Z₂ = 0.2 and Z₀ = 0.1 pu, an SLG fault current is", ["6 pu", "5 pu", "4.33 pu", "3 pu"], "A", "3/0.5.", "SLG"],
        ["HARD", "For the same machine, a line-to-line fault current is about", ["4.33 pu", "5 pu", "2.5 pu", "8.66 pu"], "A", "√3/0.4.", "LL"],
        ["HARD", "The same machine is earthed through Z_n = 0.05 pu. The SLG fault current becomes about", ["4.62 pu", "6 pu", "5.45 pu", "3.33 pu"], "A", "3/(0.5 + 0.15).", "SLG"],
      ],
    },
  },

  "Protection and Stability": {
    "Overcurrent protection": {
      lesson: [
        { id: "psm", type: "formula", label: "Plug setting multiplier", expression: "PSM = relay current / (plug setting × relay rated current)" },
        { id: "idmt", type: "formula", label: "IDMT standard inverse", expression: "t = 0.14 × TMS / (PSM^0.02 − 1)" },
        { id: "grade", type: "text", heading: "Grading", body: "Relays nearer the source are set slower by a grading margin (about 0.3–0.4 s), so the relay nearest the fault trips first." },
        { id: "ex", type: "example", title: "Worked example", question: "CT 400/5, plug 125%, fault 5000 A, TMS 0.2.", steps: ["Relay current 62.5 A; pickup 6.25 A → PSM 10.", "t = 0.14 × 0.2/(10^0.02 − 1)."], answer: "≈ 0.59 s" },
      ],
      mcqs: [
        ["EASY", "IDMT stands for", ["inverse definite minimum time", "instantaneous definite maximum time", "inverse direct minimum trip", "independent definite minimum time"], "A", "Characteristic name.", "IDMT"],
        ["EASY", "The plug setting of an overcurrent relay sets its", ["pickup current", "operating time only", "CT ratio", "direction"], "A", "Current tap.", "Settings"],
        ["MEDIUM", "CT 400/5, plug 125%, fault 5000 A. The PSM is", ["10", "12.5", "8", "62.5"], "A", "62.5/6.25.", "PSM"],
        ["MEDIUM", "A standard inverse relay at PSM 10 and TMS 1 operates in about", ["2.97 s", "1.5 s", "0.3 s", "10 s"], "A", "0.14/(10^0.02 − 1).", "IDMT"],
        ["HARD", "The same relay with TMS 0.2 operates in about", ["0.59 s", "2.97 s", "0.2 s", "1.2 s"], "A", "0.2 × 2.97.", "IDMT"],
        ["HARD", "A typical grading margin between successive overcurrent relays is", ["0.3–0.4 s", "3–4 s", "0.01 s", "1 cycle"], "A", "Breaker time plus overshoot and errors.", "Grading"],
      ],
    },
    "Differential protection": {
      lesson: [
        { id: "idea", type: "text", heading: "Principle", body: "Compare the currents entering and leaving the protected zone: a difference means an internal fault. It is unit protection, fast and selective, but gives no backup for external faults." },
        { id: "bias", type: "text", heading: "Biased (percentage) relay", body: "Operates when |I₁ − I₂| exceeds slope × (I₁ + I₂)/2, so CT mismatch and tap changing during heavy through-faults don't cause tripping." },
        { id: "tx", type: "table", caption: "Transformer differential", headers: ["Issue", "Remedy"], rows: [["30° phase shift (star–delta)", "CTs in delta on the star side, star on the delta side"], ["Magnetising inrush", "Second-harmonic restraint"], ["Current ratio mismatch", "CT ratios chosen to balance, interposing CTs"]] },
      ],
      mcqs: [
        ["EASY", "A differential relay responds to the", ["difference of currents into and out of the zone", "voltage magnitude", "impedance to the fault", "direction of power"], "A", "Kirchhoff's current law on the zone.", "Principle"],
        ["EASY", "Transformer inrush current is kept from tripping the differential relay by", ["second-harmonic restraint", "a time delay of 5 s", "a fuse", "a directional element"], "A", "Inrush is rich in second harmonic.", "Inrush"],
        ["MEDIUM", "For a star–delta transformer, the CTs on the star side are connected in", ["delta", "star", "open delta", "zigzag"], "A", "Cancels the 30° shift and zero sequence.", "CT connections"],
        ["MEDIUM", "A biased relay with 10% slope sees 5 A and 4.5 A. It", ["operates", "restrains", "is undefined", "trips only after 1 s"], "A", "0.5 A > 0.1 × 4.75 A.", "Biased relay"],
        ["HARD", "A delta–star 11/132 kV transformer has 2000/5 CTs on the LV side. For balance, the HV (star-side, delta-connected) CTs should be about", ["166.7 : 2.89", "166.7 : 5", "2000 : 5", "289 : 5"], "A", "HV current 166.7 A; delta CTs multiply by √3.", "CT ratios"],
        ["HARD", "Differential protection is called unit protection because it", ["responds only to faults inside its zone", "protects one unit of time", "uses one CT", "backs up the next zone"], "A", "Through-faults are ignored.", "Principle"],
      ],
    },
    "Directional and distance protection": {
      lesson: [
        { id: "dir", type: "text", heading: "Directional relays", body: "Compare current with a polarising voltage and trip only for fault current flowing in one direction, as needed on ring mains and parallel feeders." },
        { id: "types", type: "table", caption: "Distance relays (measure Z = V/I)", headers: ["Type", "Use"], rows: [["Impedance", "Circle at the origin; needs a directional unit"], ["Mho", "Inherently directional; long lines, resists power swings"], ["Reactance", "Ignores arc resistance; short lines"]] },
        { id: "zones", type: "table", caption: "Zones", headers: ["Zone", "Reach", "Time"], rows: [["1", "80–90% of the line", "Instantaneous"], ["2", "~120–150%", "0.3–0.5 s"], ["3", "Backup for the next line", "~1 s"]] },
        { id: "sec", type: "formula", label: "Secondary setting", expression: "Z_sec = Z_primary × (CT ratio / PT ratio)" },
      ],
      mcqs: [
        ["EASY", "A distance relay measures", ["impedance V/I", "current only", "voltage only", "frequency"], "A", "Proportional to distance.", "Distance relays"],
        ["EASY", "A mho relay is inherently", ["directional", "non-directional", "a reactance relay", "an overcurrent relay"], "A", "Circle through the origin.", "Mho"],
        ["MEDIUM", "For short lines where arc resistance matters, the best choice is a", ["reactance relay", "mho relay", "impedance relay", "overcurrent relay"], "A", "Measures only X.", "Reactance"],
        ["MEDIUM", "Zone 1 of a distance relay usually covers", ["80–90% of the line", "100% of the line", "50% of the line", "the next line"], "A", "Avoids overreach.", "Zones"],
        ["HARD", "A 10 Ω line with zone 1 at 80%, CT 500/1 and PT 132 kV/110 V needs a secondary setting of about", ["3.33 Ω", "8 Ω", "19.2 Ω", "4.17 Ω"], "A", "8 × 500/1200.", "Settings"],
        ["HARD", "Long heavily loaded lines prone to power swings are best protected by", ["mho relays", "reactance relays", "plain impedance relays", "fuses"], "A", "Small area on the R–X plane.", "Mho"],
      ],
    },
    "Circuit breakers": {
      lesson: [
        { id: "arc", type: "text", heading: "Arc interruption", body: "AC arcs are cleared at a current zero, if the dielectric recovers faster than the restriking voltage rises. Restriking transient: f = 1/(2π√LC), peak ≈ 2V_m, RRRV ≈ peak / (π√LC)." },
        { id: "media", type: "table", caption: "Interrupting media", headers: ["Medium", "Typical use"], rows: [["SF₆", "EHV"], ["Vacuum", "Medium voltage (up to ~33 kV)"], ["Air blast, oil", "Older designs"]] },
        { id: "rate", type: "formula", label: "Ratings", expression: "making current (peak) = 2.55 × symmetrical breaking current (rms)" },
        { id: "chop", type: "formula", label: "Current chopping", expression: "½ L i² = ½ C v² → v = i √(L/C)" },
      ],
      mcqs: [
        ["EASY", "The most common interrupting medium for EHV breakers is", ["SF₆", "vacuum", "air at atmospheric pressure", "mineral oil"], "A", "Excellent dielectric and arc quenching.", "Media"],
        ["EASY", "An AC arc is extinguished at", ["a current zero", "peak current", "peak voltage", "any instant"], "A", "Natural zero.", "Arc"],
        ["MEDIUM", "A breaker rated 40 kA (rms symmetrical) breaking has a making current of", ["102 kA peak", "40 kA peak", "56.6 kA peak", "80 kA peak"], "A", "2.55 × 40.", "Ratings"],
        ["MEDIUM", "L = 1 mH and C = 0.01 µF give a restriking frequency of about", ["50.3 kHz", "5 kHz", "503 kHz", "159 kHz"], "A", "1/(2π√10⁻¹¹).", "Restriking voltage"],
        ["HARD", "With V_m = 100 kV and the same L and C, the average RRRV is about", ["20 kV/µs", "10 kV/µs", "2 kV/µs", "200 kV/µs"], "A", "200 kV in π√LC ≈ 9.93 µs.", "RRRV"],
        ["HARD", "Chopping 5 A with L = 0.1 H and C = 0.01 µF can produce about", ["15.8 kV", "1.58 kV", "158 kV", "5 kV"], "A", "5 √(10⁷).", "Current chopping"],
      ],
    },
    "Stability and the equal area criterion": {
      lesson: [
        { id: "swing", type: "formula", label: "Swing equation", expression: "(2H/ω_s) d²δ/dt² = P_m − P_e;  P_e = P_max sin δ;  H = stored energy / MVA rating" },
        { id: "eac", type: "text", heading: "Equal area criterion", body: "For one machine against an infinite bus, the system stays stable if the decelerating area after clearing can equal the accelerating area during the fault. The steady-state limit is δ = 90°." },
        { id: "cc", type: "formula", label: "Critical clearing (P_e = 0 during fault, same line before and after)", expression: "cos δ_c = (π − 2δ₀) sin δ₀ − cos δ₀;  t_c = √(4H(δ_c − δ₀)/(ω_s P_m))" },
        { id: "ex", type: "example", title: "Worked example", question: "P_m = 0.5 P_max, so δ₀ = 30°.", steps: ["cos δ_c = (2π/3)(0.5) − 0.866 = 0.181."], answer: "δ_c ≈ 79.6°" },
      ],
      mcqs: [
        ["EASY", "The equal area criterion is used to judge", ["transient stability of one machine against an infinite bus", "steady-state voltage", "load flow convergence", "harmonic distortion"], "A", "Energy balance of the swing.", "Equal area"],
        ["EASY", "The steady-state stability limit occurs at a load angle of", ["90°", "45°", "180°", "0°"], "A", "Peak of P sin δ.", "Steady state"],
        ["MEDIUM", "E = 1.2 pu, V = 1 pu, X = 0.6 pu. The maximum power is", ["2 pu", "1.2 pu", "0.72 pu", "1.67 pu"], "A", "1.2/0.6.", "Power–angle"],
        ["MEDIUM", "A 100 MVA machine storing 500 MJ has an inertia constant of", ["5 s", "0.2 s", "50 s", "500 s"], "A", "500/100.", "Inertia"],
        ["HARD", "P_m = 0.5 P_max, P_e = 0 during the fault, same line after clearing. The critical clearing angle is about", ["79.6°", "90°", "60°", "150°"], "A", "cos δ_c = 0.181.", "Critical clearing"],
        ["HARD", "For the same case with H = 5 s, f = 50 Hz and P_m = 1 pu, the critical clearing time is about", ["0.235 s", "0.5 s", "0.1 s", "1 s"], "A", "√(20 × 0.865/314.16).", "Critical clearing"],
      ],
    },
  },
};
