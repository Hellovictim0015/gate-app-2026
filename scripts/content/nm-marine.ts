// NM · Thermodynamics and Marine Engineering topics not shared with other branches: lessons and practice MCQs
// (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const NM_MARINE: Record<string, Record<string, TopicContent>> = {
  Thermodynamics: {
    "Combustion and knock in SI and CI engines": {
      lesson: [
        { id: "si", type: "text", heading: "Spark ignition", body: "Stages: ignition lag, flame propagation, after-burning. Knock (detonation) is autoignition of the unburnt end gas ahead of the flame; it is promoted by high compression ratio, advanced timing, hot charge and low-octane fuel, and cured by retarding timing, cooling, turbulence and higher-octane fuel." },
        { id: "ci", type: "text", heading: "Compression ignition", body: "Stages: ignition delay, rapid (premixed) combustion, controlled combustion, after-burning. Diesel knock comes from a long ignition delay that lets too much fuel burn at once; high-cetane fuel, higher charge temperature and good atomisation shorten the delay. Note the opposite fuel needs: SI wants resistance to autoignition, CI wants easy autoignition." },
        { id: "f", type: "formula", label: "Useful relations", expression: "octane number = % iso-octane in a matching iso-octane/n-heptane blend;  crank angle = 6N × time (N in rpm, t in s)" },
      ],
      mcqs: [
        ["EASY", "Knock in SI engines is caused by", ["autoignition of the end gas", "a long ignition delay", "too little fuel", "low compression"], "A", "Detonation.", "SI knock"],
        ["EASY", "Diesel knock is caused mainly by", ["a long ignition delay", "spark timing", "high octane fuel", "lean mixtures"], "A", "Rapid pressure rise.", "CI knock"],
        ["MEDIUM", "A fuel matching a blend of 80% iso-octane and 20% n-heptane has an octane number of", ["80", "20", "100", "60"], "A", "Definition.", "Fuels"],
        ["MEDIUM", "An ignition delay of 2 ms at 1500 rpm spans", ["18° of crank angle", "9°", "36°", "1.5°"], "A", "9000°/s × 0.002 s.", "Delay"],
        ["HARD", "Raising the compression ratio from 8 to 10 raises ideal Otto efficiency from about", ["56.5% to 60.2%", "50% to 55%", "60% to 70%", "40% to 45%"], "A", "1 − r^(−0.4).", "Efficiency"],
        ["HARD", "Diesel knock is reduced by using fuel of", ["higher cetane number", "higher octane number", "lower cetane number", "higher viscosity"], "A", "Shorter delay.", "Fuels"],
      ],
    },
  },

  "Marine Diesel Engines": {
    "Two- and four-stroke marine diesel engines": {
      lesson: [
        { id: "types", type: "table", caption: "Engine classes", headers: ["Type", "Features"], rows: [["Low-speed two-stroke (≈ 60–120 rpm)", "Crosshead, very large bore and stroke, direct drive to the propeller, burns residual fuel"], ["Medium-speed four-stroke (≈ 400–1000 rpm)", "Trunk piston, geared drive or generator sets"]] },
        { id: "p", type: "formula", label: "Power and piston speed", expression: "P = p_m L A (N/60) n_cyl/x  (x = 1 two-stroke, 2 four-stroke);  mean piston speed = 2LN/60" },
        { id: "ch", type: "text", heading: "Crosshead design", body: "The crosshead separates the cylinder from the crankcase so cylinder and system oils stay apart and side thrust is taken by guides, not the piston." },
      ],
      mcqs: [
        ["EASY", "Large ocean-going ships usually use", ["low-speed two-stroke crosshead diesels", "high-speed petrol engines", "steam reciprocating engines", "gas turbines only"], "A", "Direct drive.", "Types"],
        ["EASY", "Medium-speed four-stroke engines usually drive the propeller", ["through a reduction gearbox", "directly", "by belts", "via hydraulic rams"], "A", "Higher rpm.", "Types"],
        ["MEDIUM", "Six cylinders, bore 0.6 m, stroke 2.4 m, p_m = 2 MPa at 100 rpm (two-stroke) give about", ["13.6 MW", "6.8 MW", "27 MW", "2.3 MW"], "A", "2e6 × 2.4 × 0.283 × 1.667 × 6.", "Power"],
        ["MEDIUM", "The mean piston speed is", ["8 m/s", "4 m/s", "2.4 m/s", "16 m/s"], "A", "2 × 2.4 × 100/60.", "Piston speed"],
        ["HARD", "The same engine running four-stroke would give about", ["6.8 MW", "13.6 MW", "27 MW", "3.4 MW"], "A", "Half the power strokes.", "Power"],
        ["HARD", "The crosshead's main advantage is that it", ["separates the cylinder from the crankcase", "raises compression", "removes the need for bearings", "cools the exhaust"], "A", "Oil separation.", "Design"],
      ],
    },
    "Scavenging and turbocharging": {
      lesson: [
        { id: "scav", type: "text", heading: "Scavenging", body: "Two-stroke engines push exhaust out with fresh charge air: cross, loop and uniflow scavenging (uniflow, with an exhaust valve, is the most effective and is used on modern engines)." },
        { id: "tc", type: "text", heading: "Turbocharging", body: "An exhaust-driven turbine drives a compressor that raises charge density, so more fuel can burn per cycle. Constant-pressure and pulse systems are used; an intercooler (charge air cooler) lowers charge temperature and raises density further." },
        { id: "f", type: "formula", label: "Compressor relations", expression: "T₂ = T₁[1 + (r^((γ − 1)/γ) − 1)/η_c];  density ratio = r × T₁/T₂;  power = ṁc_p(T₂ − T₁)" },
      ],
      mcqs: [
        ["EASY", "The most effective two-stroke scavenging arrangement is", ["uniflow", "cross", "loop", "none"], "A", "Exhaust valve at the top.", "Scavenging"],
        ["EASY", "A charge air cooler", ["increases charge density", "reduces engine power", "heats the fuel", "replaces the turbocharger"], "A", "Cooler air is denser.", "Turbocharging"],
        ["MEDIUM", "Compressing air from 1 bar, 25 °C at r = 4 with η_c = 0.8 gives a delivery temperature of about", ["479 K", "443 K", "298 K", "520 K"], "A", "298 + 144.9/0.8.", "Compressor"],
        ["MEDIUM", "Intercooled to 318 K, the charge density rises over ambient by a factor of about", ["3.75", "4", "2.49", "1.5"], "A", "4 × 298/318.", "Density"],
        ["HARD", "Without intercooling, the density ratio is only about", ["2.49", "3.75", "4", "1"], "A", "4 × 298/479.", "Density"],
        ["HARD", "Compressing 20 kg/s through that temperature rise needs about", ["3.6 MW", "1.8 MW", "7.2 MW", "0.36 MW"], "A", "20 × 1.005 × 181.", "Power"],
      ],
    },
    "Fuel, lubricating and cooling systems": {
      lesson: [
        { id: "fuel", type: "text", heading: "Fuel system", body: "Heavy fuel oil passes from bunker tanks to settling and service tanks via purifiers, then through booster pumps and heaters that bring it to injection viscosity (about 10–15 cSt) before the injection pumps." },
        { id: "lube", type: "text", heading: "Lubrication", body: "Crosshead engines use system oil for bearings and separate cylinder oil, whose alkalinity (base number) neutralises sulphuric acid from fuel sulphur." },
        { id: "cool", type: "text", heading: "Cooling", body: "Central cooling: high- and low-temperature fresh-water circuits for jackets, charge air and lube oil, cooled by seawater in a central cooler." },
        { id: "f", type: "formula", label: "Estimates", expression: "fuel per day = SFOC × P × 24;  cooling flow = Q/(c_pΔT)" },
      ],
      mcqs: [
        ["EASY", "Cylinder oil base number is chosen to", ["neutralise acids from fuel sulphur", "raise viscosity", "cool the piston", "clean the turbocharger"], "A", "Alkalinity.", "Lubrication"],
        ["EASY", "Heavy fuel oil is heated before injection to", ["reduce its viscosity", "raise its density", "evaporate water only", "increase sulphur"], "A", "Atomisation.", "Fuel"],
        ["MEDIUM", "A 13.6 MW engine at 170 g/kWh burns per day about", ["55.5 t", "5.5 t", "555 t", "23 t"], "A", "0.17 × 13 600 × 24 kg.", "Fuel"],
        ["MEDIUM", "At 0.8 g/kWh, it uses cylinder oil per day of about", ["261 kg", "26 kg", "2610 kg", "109 kg"], "A", "0.8 × 13 600 × 24 g.", "Lubrication"],
        ["HARD", "Removing 15% of the fuel heat (LCV 40.6 MJ/kg) in the jackets with a 10 K rise needs water of about", ["94 kg/s", "9.4 kg/s", "940 kg/s", "26 kg/s"], "A", "3.9 MW/(4180 × 10).", "Cooling"],
        ["HARD", "In a central cooling system, seawater cools", ["the fresh-water circuits in a central cooler", "the engine jackets directly", "the fuel tanks", "the boiler"], "A", "Less seawater corrosion.", "Cooling"],
      ],
    },
    "Starting, reversing and engine controls": {
      lesson: [
        { id: "start", type: "text", heading: "Starting and reversing", body: "Large diesels start on compressed air (about 25–30 bar) admitted by timed air-start valves, with overlap so the engine starts from any position. Direct-reversing engines shift or electronically retime the camshaft; others use a CPP or gearbox. Rules require receivers for at least 12 consecutive starts of a reversible engine (6 for non-reversible)." },
        { id: "ctrl", type: "text", heading: "Controls and safety", body: "Governors, overspeed trips, oil-mist detectors and crankcase explosion relief valves, slow-down and shut-down functions, and bridge control." },
        { id: "f", type: "formula", label: "Air receiver", expression: "free air released = V(p₁ − p₂)/p_atm (isothermal);  firing interval = 360°/n (two-stroke)" },
      ],
      mcqs: [
        ["EASY", "Reversible main engines must have starting air for at least", ["12 consecutive starts", "3 starts", "100 starts", "1 start"], "A", "Class rule.", "Rules"],
        ["EASY", "Oil-mist detectors guard against", ["crankcase explosions", "fuel leaks", "scavenge fires only", "cavitation"], "A", "Early warning.", "Safety"],
        ["MEDIUM", "A 10 m³ receiver falling from 30 to 15 bar releases free air of about", ["150 m³", "300 m³", "15 m³", "450 m³"], "A", "10 × 15/1.", "Air receiver"],
        ["MEDIUM", "At 10 m³ of free air per start, that allows", ["15 starts", "10 starts", "30 starts", "1.5 starts"], "A", "150/10.", "Air receiver"],
        ["HARD", "A compressor delivering 300 m³/h of free air refills it in", ["0.5 h", "2 h", "5 h", "0.05 h"], "A", "150/300.", "Air receiver"],
        ["HARD", "A six-cylinder two-stroke engine fires every", ["60° of crank angle", "120°", "30°", "720°"], "A", "360°/6.", "Firing"],
      ],
    },
    "Engine power, torque and fuel consumption": {
      lesson: [
        { id: "f", type: "formula", label: "Relations", expression: "P = 2πNT/60;  η_m = BP/IP;  η_bth = 3600/(SFC × LCV)  (SFC in kg/kWh, LCV in kJ/kg)" },
        { id: "tm", type: "text", heading: "Measuring torque", body: "Torsionmeters with strain gauges at 45° to the shaft axis read shear strain γ = 2ε; τ = Gγ and T = τπd³/16 for a solid shaft. Indicator diagrams give indicated power." },
      ],
      mcqs: [
        ["EASY", "Shaft power equals", ["2πNT/60", "T/N", "NT", "πNT"], "A", "Torque × angular speed.", "Power"],
        ["EASY", "Specific fuel consumption is", ["fuel used per unit energy output", "fuel price", "fuel density", "fuel viscosity"], "A", "g/kWh.", "SFC"],
        ["MEDIUM", "13.6 MW at 100 rpm corresponds to a torque of about", ["1.30 MN·m", "13.6 MN·m", "0.13 MN·m", "2.6 MN·m"], "A", "13.6e6 × 60/(2π × 100).", "Torque"],
        ["MEDIUM", "SFC 170 g/kWh with LCV 42.7 MJ/kg means a brake thermal efficiency of about", ["50%", "42%", "60%", "35%"], "A", "3600/(0.17 × 42 700).", "Efficiency"],
        ["HARD", "IP = 15 MW and BP = 13.6 MW give a mechanical efficiency of about", ["0.91", "0.85", "1.1", "0.95"], "A", "13.6/15.", "Efficiency"],
        ["HARD", "A 0.6 m shaft (G = 80 GPa) with 100 με at 45° carries a torque of about", ["679 kN·m", "339 kN·m", "1.36 MN·m", "68 kN·m"], "A", "τ = 16 MPa; T = τπd³/16.", "Torsionmeter"],
      ],
    },
    "Waste heat recovery, EEDI and SEEMP": {
      lesson: [
        { id: "whr", type: "text", heading: "Waste heat recovery", body: "Exhaust-gas economisers make steam; turbo-generators, power turbines, organic Rankine cycles and shaft generators recover further energy." },
        { id: "reg", type: "text", heading: "Regulation (MARPOL Annex VI)", body: "EEDI rates new-ship design CO₂ per tonne-mile; EEXI applies a similar limit to existing ships; SEEMP is the operational efficiency plan, with the CII rating (A–E). Fuel sulphur is capped at 0.5% globally and 0.1% in emission control areas; NOx is limited by Tier standards." },
        { id: "f", type: "formula", label: "Simplified relations", expression: "EEDI ≈ P × SFC × C_F/(capacity × V_ref);  C_F(HFO) ≈ 3.114 t CO₂/t fuel;  WHR = ṁc_pΔT" },
      ],
      mcqs: [
        ["EASY", "EEDI applies to", ["the design efficiency of new ships", "crew training", "ballast water", "garbage"], "A", "Design index.", "Regulation"],
        ["EASY", "SEEMP is", ["a ship energy efficiency management plan", "a propeller type", "a fuel", "a boiler"], "A", "Operational plan.", "Regulation"],
        ["MEDIUM", "P = 10 000 kW, SFC 190 g/kWh, C_F 3.114, capacity 50 000 t and 14 knots give a simplified EEDI of about", ["8.5 g CO₂/t·nm", "85", "0.85", "4.2"], "A", "5.92 × 10⁶/(7 × 10⁵).", "EEDI"],
        ["MEDIUM", "Cooling 30 kg/s of exhaust from 250 to 170 °C (c_p 1.05) recovers about", ["2.5 MW", "25 MW", "0.25 MW", "8 MW"], "A", "30 × 1.05 × 80 kW.", "WHR"],
        ["HARD", "Burning 55.5 t/day of HFO emits CO₂ of about", ["173 t/day", "55.5 t/day", "17 t/day", "350 t/day"], "A", "55.5 × 3.114.", "Emissions"],
        ["HARD", "The global marine fuel sulphur limit outside ECAs is", ["0.5%", "3.5%", "0.1%", "1.5%"], "A", "Since 2020.", "Regulation"],
      ],
    },
  },

  "Marine Turbines and Other Propulsion": {
    "Marine steam turbines": {
      lesson: [
        { id: "types", type: "text", heading: "Types and compounding", body: "Impulse turbines expand steam in nozzles; reaction turbines expand it in moving blades too. Compounding cuts rotor speed: velocity compounding (Curtis) and pressure compounding (Rateau). Reheat raises efficiency and dryness. Construction: rotors, blades, casings, diaphragms and nozzles, labyrinth glands, bearings, sliding feet for expansion; double-reduction gearing to the propeller." },
        { id: "f", type: "formula", label: "Optimum blade speed ratios", expression: "impulse: U/V₁ = cos α/2, η_max = cos²α;  50% reaction: U/V₁ = cos α, η_max = 2cos²α/(1 + cos²α)" },
      ],
      mcqs: [
        ["EASY", "Curtis staging is", ["velocity compounding", "pressure compounding", "reaction staging", "reheat"], "A", "Several moving rows per nozzle.", "Compounding"],
        ["EASY", "Labyrinth glands", ["reduce steam leakage along the shaft", "cool the blades", "lubricate bearings", "drive the gears"], "A", "Throttling seals.", "Construction"],
        ["MEDIUM", "V₁ = 600 m/s at α = 20° gives an optimum impulse blade speed of about", ["282 m/s", "564 m/s", "600 m/s", "141 m/s"], "A", "600 × 0.94/2.", "Impulse"],
        ["MEDIUM", "Its maximum diagram efficiency is about", ["0.88", "0.94", "0.5", "0.97"], "A", "cos² 20°.", "Impulse"],
        ["HARD", "A 50% reaction stage at the same angle can reach about", ["0.94", "0.88", "1.0", "0.75"], "A", "1.766/1.883.", "Reaction"],
        ["HARD", "A 6000 rpm turbine driving a 100 rpm propeller needs a gear ratio of", ["60", "6000", "6", "600"], "A", "6000/100.", "Gearing"],
      ],
    },
    "Marine gas turbines and combined cycles": {
      lesson: [
        { id: "gt", type: "text", heading: "Marine gas turbines", body: "Aero-derivative units (light, compact, fast-starting) and heavy-duty industrial units run on the Brayton cycle; recuperators and intercoolers improve efficiency. Arrangements: CODOG (diesel or gas), CODAG (diesel and gas), COGAG, and COGES (gas turbines with steam bottoming driving generators)." },
        { id: "f", type: "formula", label: "Efficiencies", expression: "ideal Brayton η = 1 − r^(−(γ − 1)/γ);  combined η_cc = η_g + η_s(1 − η_g);  back work ratio = W_c/W_t" },
      ],
      mcqs: [
        ["EASY", "In a CODOG plant the ship runs on", ["either diesels or gas turbines", "both together always", "steam only", "nuclear power"], "A", "Diesel or gas.", "Arrangements"],
        ["EASY", "Aero-derivative gas turbines are valued for", ["low weight and quick starting", "burning coal", "very low speed", "no maintenance"], "A", "Power density.", "Types"],
        ["MEDIUM", "η_g = 0.38 with a steam bottoming cycle of η_s = 0.30 gives a combined efficiency of about", ["0.57", "0.68", "0.38", "0.46"], "A", "0.38 + 0.3 × 0.62.", "Combined cycle"],
        ["MEDIUM", "An ideal Brayton cycle with r = 20 has an efficiency of about", ["0.58", "0.45", "0.95", "0.70"], "A", "1 − 20^(−0.286).", "Brayton"],
        ["HARD", "With T₁ = 300 K and T₃ = 1500 K at r = 20 (ideal), the back work ratio is about", ["0.47", "0.2", "0.8", "0.33"], "A", "406/863.", "Back work"],
        ["HARD", "A recuperator helps most at", ["low pressure ratios with hot exhaust", "very high pressure ratios", "zero load", "low turbine temperature"], "A", "Exhaust hotter than compressor delivery.", "Recuperation"],
      ],
    },
    "Nuclear and electric propulsion": {
      lesson: [
        { id: "nuc", type: "text", heading: "Nuclear propulsion", body: "A pressurised-water reactor heats primary coolant kept liquid under pressure; a steam generator makes secondary steam for turbines. Fission of U-235 releases about 200 MeV per fission (≈ 8.2 × 10¹³ J per kg). Used in submarines, aircraft carriers and icebreakers for endurance." },
        { id: "el", type: "text", heading: "Electric propulsion", body: "Diesel or gas generator sets feed variable-frequency drives and motors (often in pods), giving flexible machinery layout and efficient part-load running by switching sets on and off, at the cost of conversion losses." },
        { id: "f", type: "formula", label: "Relations", expression: "fuel burnt = energy/8.2 × 10¹³ J/kg;  chain efficiency = η_gen η_conv η_motor;  synchronous speed N = 120f/p" },
      ],
      mcqs: [
        ["EASY", "In a PWR, steam for the turbines is raised in", ["a steam generator in the secondary loop", "the reactor core directly", "a diesel engine", "the condenser"], "A", "Two loops.", "Nuclear"],
        ["EASY", "Electric propulsion suits ships with", ["widely varying power demand", "constant full power only", "no generators", "sails"], "A", "Switch gensets.", "Electric"],
        ["MEDIUM", "A 100 MW (thermal) reactor running a year fissions about", ["38 kg of U-235", "3.8 kg", "380 kg", "1 t"], "A", "3.156 × 10¹⁵/8.2 × 10¹³.", "Nuclear"],
        ["MEDIUM", "Generator 0.97, converter 0.98 and motor 0.97 give a chain efficiency of about", ["0.92", "0.97", "0.85", "0.98"], "A", "Product.", "Electric"],
        ["HARD", "10 MW of generated power then delivers at the shaft about", ["9.2 MW", "10 MW", "8.5 MW", "9.7 MW"], "A", "10 × 0.922.", "Electric"],
        ["HARD", "A 4-pole motor on a 50 Hz supply runs at about", ["1500 rpm", "3000 rpm", "750 rpm", "1000 rpm"], "A", "120 × 50/4.", "Electric"],
      ],
    },
  },

  "Marine Boilers": {
    "Fire-tube and water-tube boilers": {
      lesson: [
        { id: "types", type: "table", caption: "Boiler types", headers: ["Type", "Features"], rows: [["Fire-tube (Scotch, Cochran vertical)", "Hot gases inside tubes; large water volume; low pressure"], ["Water-tube (D-type, package)", "Water inside tubes; high pressure and output; quick steaming"], ["Composite", "Oil-fired plus exhaust-gas sections"], ["Double evaporation", "Primary circuit heats secondary steam, protecting the boiler from contaminated feed"]] },
        { id: "f", type: "formula", label: "Performance", expression: "factor of evaporation = (h − h_f)/2257;  equivalent evaporation = m × factor;  efficiency = m(h − h_f)/(m_f × LCV)" },
      ],
      mcqs: [
        ["EASY", "In a fire-tube boiler,", ["hot gases pass through the tubes", "water passes through the tubes", "there are no tubes", "steam passes through the tubes"], "A", "Shell boiler.", "Types"],
        ["EASY", "Water-tube boilers suit", ["high pressures and outputs", "only very low pressure", "small hot-water heating only", "no steam"], "A", "Small drums, thin tubes.", "Types"],
        ["MEDIUM", "Steam at 10 bar dry (h = 2778 kJ/kg) from 60 °C feed (h_f = 251) has a factor of evaporation of about", ["1.12", "1.0", "1.23", "0.89"], "A", "2527/2257.", "Performance"],
        ["MEDIUM", "5 t/h of that steam is an equivalent evaporation of about", ["5.6 t/h", "5 t/h", "4.5 t/h", "6.2 t/h"], "A", "5 × 1.12.", "Performance"],
        ["HARD", "Burning 400 kg/h of fuel (LCV 42 MJ/kg) for it gives an efficiency of about", ["75%", "85%", "65%", "95%"], "A", "12.64/16.8 GJ.", "Efficiency"],
        ["HARD", "A Cochran boiler is a", ["vertical fire-tube boiler", "water-tube boiler", "exhaust gas economiser", "nuclear steam generator"], "A", "Vertical shell.", "Types"],
      ],
    },
    "Boiler mountings, combustion and feed water treatment": {
      lesson: [
        { id: "mount", type: "text", heading: "Mountings", body: "Two safety valves, two water-level gauges, main stop and auxiliary stop valves, feed check valves, blowdown valves, pressure gauge, air vent and soot blowers." },
        { id: "treat", type: "text", heading: "Combustion and water treatment", body: "Good atomisation and controlled excess air give clean combustion. Feed water is deaerated and dosed with oxygen scavengers (sulphite, hydrazine-type) to stop corrosion, phosphate to precipitate hardness, and alkali to keep boiler water pH about 10.5–11.5. Blowdown limits dissolved solids." },
        { id: "f", type: "formula", label: "Blowdown and scavenger", expression: "blowdown fraction of feed = S_feed/S_boiler;  Na₂SO₃ needed ≈ 7.9 kg per kg O₂" },
      ],
      mcqs: [
        ["EASY", "Marine boilers must carry at least", ["two safety valves", "one safety valve", "no gauges", "five water gauges"], "A", "Redundancy.", "Mountings"],
        ["EASY", "A deaerator removes", ["dissolved oxygen", "salt", "oil", "soot"], "A", "Corrosion control.", "Treatment"],
        ["MEDIUM", "Feed at 50 ppm TDS with a boiler limit of 2000 ppm needs blowdown of", ["2.5% of feed", "25%", "40%", "0.25%"], "A", "50/2000.", "Blowdown"],
        ["MEDIUM", "For 5000 kg/h of steam, that blowdown is about", ["128 kg/h", "125 kg/h", "1250 kg/h", "50 kg/h"], "A", "Feed = 5128 kg/h.", "Blowdown"],
        ["HARD", "Sodium sulphite needed to scavenge 1 kg of oxygen is about", ["7.9 kg", "1 kg", "3.9 kg", "16 kg"], "A", "2 × 126/32.", "Scavenger"],
        ["HARD", "Boiler water is kept alkaline mainly to", ["reduce corrosion of steel", "raise steam temperature", "remove oxygen", "increase TDS"], "A", "Protective magnetite.", "Treatment"],
      ],
    },
    "Exhaust gas boilers and auxiliary steam plant": {
      lesson: [
        { id: "egb", type: "text", heading: "Exhaust gas boilers", body: "Economisers on the main engine exhaust raise steam at sea for fuel heating, accommodation and cargo heating. The pinch point (gas temperature minus saturation temperature) limits recovery; gas must stay above the acid dew point (about 130–150 °C) to avoid sulphuric acid corrosion. Soot deposits can cause economiser fires." },
        { id: "aux", type: "text", heading: "Auxiliary steam plant", body: "Oil-fired or composite boilers, steam-to-steam generators (to isolate possibly contaminated cargo-heating coils), dump condensers and drain systems." },
        { id: "f", type: "formula", label: "Heat balance", expression: "Q = ṁ_g c_p ΔT_g = ṁ_s(h − h_f);  pinch = T_g,out − T_sat" },
      ],
      mcqs: [
        ["EASY", "An exhaust gas economiser uses", ["main engine exhaust heat", "fuel oil only", "seawater", "electric heaters"], "A", "Waste heat.", "Exhaust gas boilers"],
        ["EASY", "A steam-to-steam generator", ["isolates contaminated heating circuits from the main boiler", "burns fuel", "cools exhaust", "drives the propeller"], "A", "Secondary steam.", "Auxiliary plant"],
        ["MEDIUM", "25 kg/s of exhaust cooled from 280 to 180 °C (c_p 1.08) gives about", ["2.7 MW", "27 MW", "0.27 MW", "4.9 MW"], "A", "25 × 1.08 × 100 kW.", "Heat balance"],
        ["MEDIUM", "That makes 7 bar steam from 60 °C feed (Δh ≈ 2512 kJ/kg) at about", ["3.9 t/h", "1.1 t/h", "39 t/h", "9.7 t/h"], "A", "1.075 kg/s.", "Heat balance"],
        ["HARD", "Gas leaving at 180 °C with steam saturated at 165 °C gives a pinch of", ["15 K", "180 K", "165 K", "35 K"], "A", "180 − 165.", "Pinch"],
        ["HARD", "Cooling exhaust gas too far risks", ["sulphuric acid dew-point corrosion", "higher efficiency only", "boiler explosion from cold", "loss of feed water"], "A", "Acid condensation.", "Design"],
      ],
    },
  },

  "Engine Dynamics": {
    "Torsional and axial vibration of shafting": {
      lesson: [
        { id: "f", type: "formula", label: "Two-rotor torsional system", expression: "k = GJ_p/L, J_p = πd⁴/32;  ω_n = √[k(J₁ + J₂)/(J₁J₂)];  node at L J₂/(J₁ + J₂) from rotor 1;  critical speed = natural frequency/order" },
        { id: "txt", type: "text", heading: "Practice", body: "Engine firing and propeller blade forces excite torsional, axial (from thrust variation) and lateral (whirling) vibration. Barred speed ranges, tuning (changing inertia or stiffness) and dampers or detuners keep critical speeds away from the service range." },
      ],
      mcqs: [
        ["EASY", "A barred speed range is", ["a range of rpm where continuous running is forbidden due to vibration", "the maximum speed", "idle speed", "a gear ratio"], "A", "Critical speed zone.", "Practice"],
        ["EASY", "Torsional dampers", ["absorb torsional vibration energy", "add thrust", "lubricate shafts", "cool bearings"], "A", "Vibration control.", "Practice"],
        ["MEDIUM", "A 0.5 m shaft 20 m long (G = 80 GPa) has torsional stiffness of about", ["2.45 × 10⁷ N·m/rad", "2.45 × 10⁹", "1.2 × 10⁶", "4.9 × 10⁷"], "A", "80e9 × 6.14e-3/20.", "Stiffness"],
        ["MEDIUM", "With J₁ = 20 000 and J₂ = 5000 kg·m², the natural frequency is about", ["12.5 Hz", "78 Hz", "3.1 Hz", "25 Hz"], "A", "√6136 rad/s.", "Natural frequency"],
        ["HARD", "Sixth-order excitation makes the critical speed about", ["125 rpm", "748 rpm", "75 rpm", "12.5 rpm"], "A", "748 cpm/6.", "Critical speed"],
        ["HARD", "The node lies from the 20 000 kg·m² rotor at", ["4 m", "16 m", "10 m", "2 m"], "A", "20 × 5000/25 000.", "Node"],
      ],
    },
    "Engine rating and propeller matching": {
      lesson: [
        { id: "terms", type: "text", heading: "Ratings", body: "MCR is the maximum continuous rating; the continuous service rating (CSR) is typically 85–90% of MCR. A sea margin (≈ 15%) covers weather and fouling; a light-running margin keeps the engine from becoming heavily loaded as the hull fouls." },
        { id: "f", type: "formula", label: "Propeller law", expression: "P ∝ N³;  N = N_MCR (P/P_MCR)^(1/3);  fuel per distance ∝ V² (roughly)" },
      ],
      mcqs: [
        ["EASY", "Along the propeller curve, power varies with rpm as", ["N³", "N", "N²", "√N"], "A", "Propeller law.", "Matching"],
        ["EASY", "The sea margin allows for", ["weather and hull fouling", "crew numbers", "cargo type", "fuel price"], "A", "Added resistance.", "Ratings"],
        ["MEDIUM", "An engine with MCR 10 MW at 100 rpm needs at 80 rpm about", ["5.1 MW", "8 MW", "6.4 MW", "4 MW"], "A", "10 × 0.8³.", "Propeller law"],
        ["MEDIUM", "At 90% MCR it turns at about", ["96.5 rpm", "90 rpm", "81 rpm", "100 rpm"], "A", "100 × 0.9^(1/3).", "Propeller law"],
        ["HARD", "8 MW in calm water with a 15% sea margin needs about", ["9.2 MW", "8 MW", "6.8 MW", "12 MW"], "A", "8 × 1.15.", "Margins"],
        ["HARD", "Slow steaming at 80% speed cuts fuel per nautical mile to about", ["64%", "80%", "51%", "90%"], "A", "0.8².", "Slow steaming"],
      ],
    },
    "Propulsion plant automation, maintenance and reliability": {
      lesson: [
        { id: "auto", type: "text", heading: "Automation", body: "Alarm and monitoring systems, bridge control and unattended machinery space (UMS) operation, with safety shutdowns. Classification society rules govern machinery construction and surveys (annual, intermediate, and a special survey every five years)." },
        { id: "maint", type: "text", heading: "Maintenance", body: "Planned (time-based) maintenance systems and condition monitoring (vibration analysis, lube-oil analysis, thermography, performance trending)." },
        { id: "f", type: "formula", label: "Reliability", expression: "series: R = ΠRᵢ;  parallel (n units): R = 1 − Π(1 − Rᵢ);  availability = MTBF/(MTBF + MTTR)" },
      ],
      mcqs: [
        ["EASY", "UMS means", ["unattended machinery space operation", "underwater maintenance system", "universal motor standard", "upper main shaft"], "A", "Periodically unmanned engine room.", "Automation"],
        ["EASY", "Condition monitoring decides maintenance from", ["measured equipment condition", "fixed calendar dates only", "crew preference", "fuel price"], "A", "Predictive.", "Maintenance"],
        ["MEDIUM", "Components with reliabilities 0.99, 0.98 and 0.95 in series give", ["0.92", "0.95", "0.99", "0.88"], "A", "Product.", "Reliability"],
        ["MEDIUM", "Two pumps of reliability 0.9 in parallel give", ["0.99", "0.81", "0.9", "1.8"], "A", "1 − 0.1².", "Reliability"],
        ["HARD", "MTBF 1000 h and MTTR 20 h give an availability of about", ["0.98", "0.95", "0.999", "0.8"], "A", "1000/1020.", "Availability"],
        ["HARD", "Class special surveys are held every", ["5 years", "1 year", "10 years", "2.5 years"], "A", "Survey cycle.", "Class rules"],
      ],
    },
  },

  "Marine Auxiliary Machinery and Systems": {
    "Shipboard piping, bilge and ballast systems": {
      lesson: [
        { id: "bilge", type: "text", heading: "Bilge system", body: "Suctions in every watertight compartment with screw-down non-return valves prevent back-flooding; power bilge pumps and an emergency suction are required. SOLAS sizes the bilge main: d = 25 + 1.68√(L(B + D)) mm." },
        { id: "ballast", type: "text", heading: "Ballast system", body: "Ballast pumps and piping trim and stabilise the ship. Under the Ballast Water Management Convention (D-2 standard), ballast is treated (UV, filtration, electrochlorination); exchange by flow-through needs three tank volumes." },
        { id: "f", type: "formula", label: "Bilge pump capacity", expression: "Q ≈ 5.75d²/1000 m³/h (d in mm)" },
      ],
      mcqs: [
        ["EASY", "Bilge suction valves are of the non-return type to", ["prevent back-flooding between compartments", "raise pump speed", "add ballast", "cool pipes"], "A", "Safety.", "Bilge"],
        ["EASY", "The D-2 ballast water standard requires", ["treatment of ballast water", "no ballast", "fresh water only", "doubling ballast"], "A", "BWM Convention.", "Ballast"],
        ["MEDIUM", "L = 150, B = 25 and D = 14 m give a bilge main diameter of about", ["154 mm", "128 mm", "100 mm", "200 mm"], "A", "25 + 1.68√5850.", "Bilge"],
        ["MEDIUM", "That needs a pump capacity of about", ["135 m³/h", "13.5 m³/h", "1350 m³/h", "88 m³/h"], "A", "5.75 × 153.5²/1000.", "Bilge"],
        ["HARD", "Flow-through exchange of a 2000 m³ tank at 500 m³/h takes", ["12 h", "4 h", "8 h", "24 h"], "A", "3 × 2000/500.", "Ballast"],
        ["HARD", "Flow-through ballast exchange requires pumping through", ["three tank volumes", "one volume", "half a volume", "ten volumes"], "A", "≈ 95% exchange.", "Ballast"],
      ],
    },
    "Fuel and lubricating oil purification": {
      lesson: [
        { id: "cent", type: "text", heading: "Centrifuges", body: "A purifier separates water and solids from oil (the gravity disc sets the oil–water interface for the oil's density); a clarifier removes solids only. Heavy fuel is heated (about 98 °C) to lower viscosity. Conventional purifiers handle oil up to about 991 kg/m³; special designs go higher." },
        { id: "f", type: "formula", label: "Separation", expression: "centrifugal acceleration = ω²r;  Stokes settling v = d²Δρ(ω²r)/(18μ)" },
      ],
      mcqs: [
        ["EASY", "A purifier removes from fuel oil", ["water and solids", "only solids", "only sulphur", "only air"], "A", "Three-phase separation.", "Centrifuges"],
        ["EASY", "A clarifier removes", ["solids only", "water only", "sulphur", "viscosity"], "A", "Two-phase.", "Centrifuges"],
        ["MEDIUM", "A bowl at 7000 rpm with 0.15 m radius gives an acceleration of about", ["8200 g", "820 g", "82 g", "82 000 g"], "A", "733² × 0.15/9.81.", "Separation"],
        ["MEDIUM", "Separation is therefore faster than gravity settling by about", ["8200 times", "100 times", "7000 times", "15 times"], "A", "∝ acceleration.", "Separation"],
        ["HARD", "2312 kg/h of HFO at 980 kg/m³ is a purifier throughput of about", ["2360 L/h", "2312 L/h", "980 L/h", "5000 L/h"], "A", "2312/0.98.", "Throughput"],
        ["HARD", "The purifier gravity disc is chosen according to", ["oil density", "bowl speed", "tank size", "sulphur content"], "A", "Interface position.", "Centrifuges"],
      ],
    },
    "Oily water separators and sewage treatment": {
      lesson: [
        { id: "ows", type: "text", heading: "Oily bilge water (MARPOL Annex I)", body: "An oily water separator with a 15 ppm oil-content meter, alarm and automatic stop must be used for bilge discharge; operations are logged in the Oil Record Book." },
        { id: "sew", type: "text", heading: "Sewage (Annex IV)", body: "Biological (aerobic) treatment plants, comminution and disinfection, or holding tanks. Comminuted and disinfected sewage may be discharged more than 3 nm from land, untreated sewage more than 12 nm; treated effluent from approved plants anywhere outside special restrictions." },
        { id: "f", type: "formula", label: "Estimates", expression: "oil discharged = volume × concentration;  tank = persons × flow × days;  BOD removal = (in − out)/in" },
      ],
      mcqs: [
        ["EASY", "Oily bilge water may be discharged only below", ["15 ppm oil", "100 ppm", "1000 ppm", "1 ppm only in port"], "A", "MARPOL Annex I.", "OWS"],
        ["EASY", "Shipboard sewage plants usually use", ["aerobic biological treatment", "boiling", "anaerobic digestion only", "no treatment"], "A", "Bacteria.", "Sewage"],
        ["MEDIUM", "10 m³ discharged at 15 ppm carries oil of", ["0.15 L", "1.5 L", "15 L", "0.015 L"], "A", "10 000 L × 15 × 10⁻⁶.", "OWS"],
        ["MEDIUM", "30 crew at 70 L/person/day need a 3-day holding tank of about", ["6.3 m³", "2.1 m³", "21 m³", "0.63 m³"], "A", "30 × 70 × 3 L.", "Sewage"],
        ["HARD", "Reducing BOD from 300 to 25 mg/L is a removal of about", ["92%", "75%", "83%", "98%"], "A", "275/300.", "Sewage"],
        ["HARD", "Untreated sewage may be discharged only more than", ["12 nm from land", "3 nm", "1 nm", "50 nm"], "A", "Annex IV.", "Sewage"],
      ],
    },
    "Steering gear and deck machinery": {
      lesson: [
        { id: "steer", type: "text", heading: "Steering gear", body: "Electro-hydraulic ram or rotary-vane gears with two power units. SOLAS requires putting the rudder from 35° on one side to 30° on the other in no more than 28 s at maximum draught and service speed, plus emergency steering." },
        { id: "deck", type: "text", heading: "Deck machinery", body: "Windlasses and capstans for anchors, mooring winches, cargo cranes and hatch-cover drives." },
        { id: "f", type: "formula", label: "Estimates", expression: "ram force = torque/arm;  pressure = force/ram area;  anchor-chain pull ≈ (anchor + suspended chain) × 0.87 (buoyancy)" },
      ],
      mcqs: [
        ["EASY", "SOLAS requires the main steering gear to move the rudder from 35° one side to 30° the other within", ["28 s", "60 s", "10 s", "5 min"], "A", "Performance criterion.", "Steering"],
        ["EASY", "Main steering gear must have", ["two power units", "one power unit", "no hydraulics", "manual only"], "A", "Redundancy.", "Steering"],
        ["MEDIUM", "A rudder torque of 615 kN·m on a 1.2 m tiller arm needs a ram force of about", ["513 kN", "738 kN", "256 kN", "615 kN"], "A", "615/1.2.", "Steering"],
        ["MEDIUM", "On a 0.05 m² ram, that force needs a pressure of about", ["10.3 MPa", "1 MPa", "51 MPa", "5 MPa"], "A", "513 kN/0.05.", "Steering"],
        ["HARD", "Swinging 65° in 28 s is an average rate of about", ["2.3°/s", "1.2°/s", "4.6°/s", "0.5°/s"], "A", "65/28.", "Steering"],
        ["HARD", "A 10 t anchor with 200 m of 100 kg/m chain hanging (buoyancy factor 0.87) needs a windlass pull of about", ["256 kN", "294 kN", "174 kN", "87 kN"], "A", "30 t × 0.87 × 9.81.", "Windlass"],
      ],
    },
  },
};
