// MT · Ironmaking, Steelmaking, forming and welding, and Materials Science topics not shared with other branches:
// lessons and practice MCQs (original content). Keyed by subject, then topic, exactly as in
// db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const MT_PROCESSING: Record<string, Record<string, TopicContent>> = {
  Ironmaking: {
    "Blast furnace reactions and thermodynamics": {
      lesson: [
        { id: "zones", type: "text", heading: "Reduction in stages", body: "Fe₂O₃ → Fe₃O₄ → FeO → Fe as the burden descends. Indirect reduction by CO (FeO + CO = Fe + CO₂) occurs in the upper shaft. Direct reduction (FeO + C = Fe + CO) occurs lower down, combining indirect reduction with the Boudouard (solution-loss) reaction C + CO₂ = 2CO, which is favoured above about 1000 K." },
        { id: "eq", type: "formula", label: "Gas equilibrium", expression: "FeO + CO = Fe + CO₂:  K = p_CO₂/p_CO  ⇒  minimum CO fraction = 1/(1 + K)" },
        { id: "bg", type: "callout", variant: "note", body: "The Baur–Glaessner diagram plots equilibrium %CO against T for each oxide stage, and the Rist diagram follows oxygen exchange between gas and burden. Because FeO → Fe needs excess CO, the gas leaving that stage can carry only a limited amount of CO₂." },
      ],
      mcqs: [
        ["EASY", "Indirect reduction in the blast furnace is reduction by", ["CO gas", "solid carbon", "hydrogen only", "slag"], "A", "FeO + CO = Fe + CO₂.", "Reactions"],
        ["EASY", "The Boudouard (solution-loss) reaction is", ["C + CO₂ = 2CO", "2CO + O₂ = 2CO₂", "FeO + C = Fe + CO", "CaCO₃ = CaO + CO₂"], "A", "Carbon gasification.", "Reactions"],
        ["MEDIUM", "If K = p_CO₂/p_CO = 0.5 for FeO + CO = Fe + CO₂, the equilibrium gas holds CO of", ["66.7%", "33.3%", "50%", "80%"], "A", "1/(1 + 0.5).", "Equilibrium"],
        ["MEDIUM", "Reducing Fe₂O₃ to make 1 t of iron removes oxygen of about", ["430 kg", "286 kg", "573 kg", "143 kg"], "A", "1.5 × (1000/55.85) × 16.", "Stoichiometry"],
        ["HARD", "With K = 0.5, reducing 1 mol of FeO needs at least how much CO entering?", ["3 mol", "1 mol", "1.5 mol", "2 mol"], "A", "1/(x − 1) = 0.5.", "Equilibrium"],
        ["HARD", "With ΔG° = 170 700 − 174.5T J for C + CO₂ = 2CO, the reaction becomes favourable above about", ["978 K", "1173 K", "700 K", "1500 K"], "A", "170 700/174.5.", "Boudouard"],
      ],
    },
    "Blast furnace heat and material balance": {
      lesson: [
        { id: "bal", type: "text", heading: "Balances", body: "Iron balance fixes the ore rate. Silica and lime balances, with the chosen basicity (CaO/SiO₂ ≈ 1–1.2), fix the flux and slag. Carbon balance links coke rate to the carbon in hot metal and top gas. Heat balance covers reduction, melting, slag formation and losses." },
        { id: "eta", type: "formula", label: "Top-gas utilisation", expression: "η_CO = CO₂/(CO + CO₂)" },
        { id: "ex", type: "example", title: "Worked example", question: "Burden SiO₂ 120 kg/thm, 0.5% Si in hot metal, basicity 1.1, limestone 56% CaO.", steps: ["Si in metal uses 5 × 60.08/28.09 = 10.7 kg SiO₂.", "Slag SiO₂ 109.3 kg needs CaO 120.2 kg."], answer: "Limestone ≈ 215 kg/thm" },
      ],
      mcqs: [
        ["EASY", "Slag basicity is usually expressed as", ["CaO/SiO₂", "SiO₂/CaO", "FeO/CaO", "Al₂O₃/MgO"], "A", "Binary basicity.", "Slag"],
        ["EASY", "Top-gas utilisation η_CO is", ["CO₂/(CO + CO₂)", "CO/CO₂", "CO/(CO + CO₂)", "CO₂/N₂"], "A", "Gas efficiency.", "Top gas"],
        ["MEDIUM", "Hot metal with 94% Fe from ore with 60% Fe (99% iron recovery) needs ore of about", ["1582 kg/thm", "1567 kg/thm", "1000 kg/thm", "1667 kg/thm"], "A", "940/(0.6 × 0.99).", "Iron balance"],
        ["MEDIUM", "In the worked example, the SiO₂ reporting to slag is about", ["109.3 kg/thm", "120 kg/thm", "10.7 kg/thm", "98.6 kg/thm"], "A", "120 − 10.7.", "Silica balance"],
        ["HARD", "The limestone needed is about", ["215 kg/thm", "120 kg/thm", "196 kg/thm", "236 kg/thm"], "A", "120.2/0.56.", "Flux"],
        ["HARD", "A top gas with CO/CO₂ = 1.5 has a utilisation of", ["0.40", "0.60", "0.67", "0.25"], "A", "1/(1 + 1.5).", "Top gas"],
      ],
    },
    "Sinter, pellets and metallurgical coke": {
      lesson: [
        { id: "agg", type: "table", caption: "Burden preparation", headers: ["Product", "Made by", "Key tests"], rows: [["Sinter", "Fines plus coke breeze and flux fired on a travelling grate", "Tumbler index, RDI, reducibility"], ["Pellets", "Fine concentrate with bentonite (≈ 0.5–1%) balled and indurated", "Cold crushing strength, swelling, reducibility"], ["Coke", "Coking coal carbonised in ovens", "Proximate analysis, M40/M10, CSR/CRI"]] },
        { id: "coke", type: "text", heading: "Roles of coke", body: "Coke is the fuel and reductant and, as the only solid in the lower furnace, it supports the burden and keeps it permeable. Good coke has high fixed carbon, low ash and sulphur, and high strength after reaction (CSR)." },
      ],
      mcqs: [
        ["EASY", "The usual binder for iron ore pellets is", ["bentonite", "coke breeze", "limestone", "tar"], "A", "Clay binder.", "Pellets"],
        ["EASY", "In the lower blast furnace, coke also serves to", ["support the burden and keep it permeable", "form slag", "supply iron", "oxidise carbon"], "A", "Coke grid.", "Coke"],
        ["MEDIUM", "Coke with 2% moisture, 1.5% volatile matter and 13% ash has fixed carbon of", ["83.5%", "85%", "87%", "98.5%"], "A", "100 − 16.5.", "Proximate analysis"],
        ["MEDIUM", "A coke rate of 500 kg/thm then supplies fixed carbon of about", ["418 kg/thm", "500 kg/thm", "435 kg/thm", "65 kg/thm"], "A", "500 × 0.835.", "Coke rate"],
        ["HARD", "That coke brings ash to the slag of", ["65 kg/thm", "13 kg/thm", "83.5 kg/thm", "7.5 kg/thm"], "A", "500 × 0.13.", "Coke rate"],
        ["HARD", "Coke strength after reaction (CSR) measures strength after", ["reaction with CO₂", "quenching in water", "crushing", "storage"], "A", "Solution-loss conditions.", "Coke tests"],
      ],
    },
    "Alternative ironmaking: DRI and smelting reduction": {
      lesson: [
        { id: "dri", type: "text", heading: "Direct reduction", body: "Solid ore is reduced below its melting point to sponge iron (DRI). Gas-based shafts (MIDREX, HYL) use reformed natural gas or hydrogen; coal-based rotary kilns (SL/RN) use non-coking coal. DRI is reactive, so it is passivated or hot-briquetted (HBI) and mostly melted in EAFs." },
        { id: "sr", type: "text", heading: "Smelting reduction", body: "COREX pre-reduces ore in a shaft and melts it in a melter-gasifier fed with non-coking coal and oxygen, so no coke ovens are needed. FINEX and HIsmelt are related routes." },
        { id: "met", type: "formula", label: "Metallisation and hydrogen demand", expression: "metallisation = Fe_metallic/Fe_total;  Fe₂O₃ + 3H₂ → 2Fe + 3H₂O" },
      ],
      mcqs: [
        ["EASY", "MIDREX is a", ["gas-based shaft direct reduction process", "coal-based rotary kiln", "blast furnace", "smelting reduction process"], "A", "Reformed gas.", "DRI"],
        ["EASY", "COREX avoids", ["coke ovens, using non-coking coal", "oxygen", "iron ore", "slag"], "A", "Melter-gasifier.", "Smelting reduction"],
        ["MEDIUM", "DRI with 92% total Fe and 85% metallic Fe has a metallisation of about", ["92.4%", "85%", "92%", "7.6%"], "A", "85/92.", "Metallisation"],
        ["MEDIUM", "Reducing Fe₂O₃ with hydrogen needs, per tonne of iron, about", ["54 kg H₂", "27 kg H₂", "108 kg H₂", "36 kg H₂"], "A", "1.5 × 17.9 kmol × 2.016.", "Hydrogen"],
        ["HARD", "That hydrogen occupies about", ["602 Nm³", "301 Nm³", "1204 Nm³", "54 Nm³"], "A", "26.9 kmol × 22.4.", "Hydrogen"],
        ["HARD", "DRI is hot-briquetted (HBI) mainly to", ["limit reoxidation and make it safe to ship", "raise its carbon", "melt it", "remove gangue"], "A", "Reactive sponge.", "DRI"],
      ],
    },
  },

  Steelmaking: {
    "Structure and properties of slags": {
      lesson: [
        { id: "net", type: "text", heading: "Slag structure", body: "Silica and P₂O₅ are network formers (SiO₄⁴⁻ tetrahedra). Basic oxides (CaO, MgO, FeO, MnO) donate O²⁻ and break the network, lowering viscosity. Al₂O₃ is amphoteric." },
        { id: "bas", type: "formula", label: "Basicity", expression: "V = %CaO/%SiO₂ (or (CaO + MgO)/(SiO₂ + Al₂O₃)); optical basicity Λ for multi-component slags" },
        { id: "props", type: "text", heading: "Properties", body: "A refining slag needs enough basicity for dephosphorisation and desulphurisation, enough fluidity at operating temperature, and the right FeO content." },
      ],
      mcqs: [
        ["EASY", "In slags, SiO₂ acts as a", ["network former", "network modifier", "basic oxide", "reducing agent"], "A", "Silicate tetrahedra.", "Structure"],
        ["EASY", "CaO in a silicate slag", ["breaks the network by supplying O²⁻", "forms the network", "is amphoteric", "raises viscosity sharply"], "A", "Basic oxide.", "Structure"],
        ["MEDIUM", "A slag with 45% CaO and 15% SiO₂ has a basicity of", ["3", "0.33", "1.5", "60"], "A", "45/15.", "Basicity"],
        ["MEDIUM", "Oxidising 0.5% Si from 100 t of hot metal makes SiO₂ of about", ["1.07 t", "0.5 t", "0.23 t", "2.14 t"], "A", "0.5 × 60.08/28.09.", "Slag mass"],
        ["HARD", "Holding basicity at 3 needs lime (90% CaO) of about", ["3.57 t", "3.21 t", "1.07 t", "2.89 t"], "A", "3 × 1.07/0.9.", "Lime addition"],
        ["HARD", "Al₂O₃ in steelmaking slags behaves as", ["an amphoteric oxide", "a strong base", "a network modifier only", "a reducing agent"], "A", "Former or modifier by basicity.", "Structure"],
      ],
    },
    "Thermodynamics and kinetics of refining": {
      lesson: [
        { id: "cond", type: "table", caption: "Favourable conditions", headers: ["Reaction", "Favoured by"], rows: [["Dephosphorisation", "High basicity, high FeO (oxidising), low temperature"], ["Desulphurisation", "High basicity, low oxygen (reducing), high temperature"], ["Decarburisation", "Oxygen supply; low p_CO"]] },
        { id: "co", type: "formula", label: "Carbon–oxygen equilibrium (1600 °C, p_CO = 1 atm)", expression: "[%C][%O] ≈ 0.0025" },
        { id: "kin", type: "formula", label: "First-order mass-transfer kinetics", expression: "ln(C₀/C) = kt" },
      ],
      mcqs: [
        ["EASY", "Dephosphorisation is favoured by", ["high basicity, high FeO and low temperature", "low basicity", "reducing conditions", "very high temperature"], "A", "Oxidising basic slag.", "Conditions"],
        ["EASY", "Desulphurisation is favoured by", ["reducing conditions and high basicity", "high FeO", "low temperature", "acid slag"], "A", "Low oxygen.", "Conditions"],
        ["MEDIUM", "At 0.05% C, the equilibrium dissolved oxygen is about", ["0.05%", "0.005%", "0.5%", "0.0025%"], "A", "0.0025/0.05.", "C–O equilibrium"],
        ["MEDIUM", "At 0.5% C, it is about", ["0.005%", "0.05%", "0.5%", "0.0005%"], "A", "0.0025/0.5.", "C–O equilibrium"],
        ["HARD", "Decarburising 100 t from 4.0% to 0.05% C (all to CO) needs oxygen of about", ["3690 Nm³", "7370 Nm³", "1840 Nm³", "5270 Nm³"], "A", "3950/12 × 0.5 × 22.4.", "Oxygen demand"],
        ["HARD", "With k = 0.1 per min, lowering S from 0.1% to 0.01% takes about", ["23 min", "10 min", "46 min", "90 min"], "A", "ln 10/0.1.", "Kinetics"],
      ],
    },
    "Basic oxygen and electric arc furnace steelmaking": {
      lesson: [
        { id: "bof", type: "text", heading: "Basic oxygen furnace", body: "High-purity oxygen is blown through a lance onto hot metal (often with bottom stirring). Oxidation of C, Si, Mn and P supplies the heat, so no fuel is needed and 20–25% scrap is added as coolant. Tap-to-tap time is about 40 min." },
        { id: "eaf", type: "text", heading: "Electric arc furnace", body: "Graphite electrodes melt scrap and DRI with an arc, using about 350–450 kWh/t plus chemical energy from oxygen and carbon. A foamy slag shields the arc, protecting the walls and improving efficiency." },
        { id: "f", type: "formula", label: "EAF sizing", expression: "power-on time = energy per heat/transformer power" },
      ],
      mcqs: [
        ["EASY", "The BOF process blows", ["high-purity oxygen", "air", "argon only", "steam"], "A", "LD process.", "BOF"],
        ["EASY", "EAF electrodes are made of", ["graphite", "copper", "tungsten", "steel"], "A", "Consumable.", "EAF"],
        ["MEDIUM", "A 100 t EAF heat at 400 kWh/t needs", ["40 MWh", "4 MWh", "400 MWh", "0.4 MWh"], "A", "100 × 400 kWh.", "EAF"],
        ["MEDIUM", "With an 80 MW transformer fully used, the power-on time is about", ["30 min", "60 min", "15 min", "50 min"], "A", "40/80 h.", "EAF"],
        ["HARD", "At 1.5 kg/t, electrode consumption for that heat is", ["150 kg", "15 kg", "1.5 t", "60 kg"], "A", "100 × 1.5.", "EAF"],
        ["HARD", "Foamy slag in an EAF", ["shields the arc and improves energy efficiency", "raises electrode wear", "lowers yield", "stops decarburisation"], "A", "Arc coverage.", "EAF"],
      ],
    },
    "Deoxidation, degassing and argon stirring": {
      lesson: [
        { id: "deox", type: "text", heading: "Deoxidation", body: "Strong oxide formers remove dissolved oxygen: Al (strongest) > Si > Mn. Fully killed steels (Al or Si) show no CO evolution in the mould; semi-killed and rimmed steels keep some." },
        { id: "al", type: "formula", label: "Aluminium deoxidation", expression: "2[Al] + 3[O] = (Al₂O₃):  54 kg Al removes 48 kg O" },
        { id: "sv", type: "formula", label: "Sieverts' law (degassing)", expression: "[H] = k√p_H₂;  [N] = k′√p_N₂" },
        { id: "ar", type: "text", heading: "Argon stirring", body: "Ladle stirring evens out temperature and composition and floats inclusions; vacuum degassers (RH, VD, VOD) lower p_H₂ and p_N₂." },
      ],
      mcqs: [
        ["EASY", "Of Al, Si and Mn, the strongest deoxidiser is", ["Al", "Si", "Mn", "they are equal"], "A", "Most stable oxide.", "Deoxidation"],
        ["EASY", "A fully killed steel", ["evolves no CO during solidification", "rims vigorously", "has high oxygen", "is undeoxidised"], "A", "Definition.", "Deoxidation"],
        ["MEDIUM", "Lowering oxygen from 0.050% to 0.003% in 100 t needs Al of about (no residual)", ["52.9 kg", "47 kg", "35.2 kg", "105.8 kg"], "A", "47 × 54/48.", "Aluminium"],
        ["MEDIUM", "Under Sieverts' law, dropping p_H₂ from 1 atm to 1 torr multiplies [H] by about", ["0.036", "0.0013", "0.5", "0.27"], "A", "√(1/760).", "Sieverts"],
        ["HARD", "Steel with 25 ppm H at 1 atm would hold, at 1 torr, about", ["0.9 ppm", "0.03 ppm", "12.5 ppm", "5 ppm"], "A", "25 × 0.0363.", "Sieverts"],
        ["HARD", "Halving p_H₂ changes dissolved hydrogen by a factor of", ["0.707", "0.5", "0.25", "1"], "A", "√0.5.", "Sieverts"],
      ],
    },
    "Desulphurisation and inclusion control": {
      lesson: [
        { id: "rx", type: "formula", label: "Slag desulphurisation", expression: "(CaO) + [S] = (CaS) + [O];  L_S = (%S)/[%S]" },
        { id: "bal", type: "formula", label: "Sulphur balance", expression: "W_m([S]₀ − [S]) = W_s(%S)_slag" },
        { id: "inc", type: "text", heading: "Inclusion control", body: "Calcium treatment turns solid Al₂O₃ clusters into liquid calcium aluminates, which float and do not clog nozzles. It also turns elongated MnS stringers into globular CaS, as do rare-earth additions, improving transverse ductility." },
      ],
      mcqs: [
        ["EASY", "Desulphurisation by slag is favoured by", ["low dissolved oxygen", "high FeO", "acid slag", "low temperature"], "A", "[O] is a product.", "Desulphurisation"],
        ["EASY", "Calcium treatment of Al-killed steel", ["converts alumina to liquid calcium aluminates", "adds sulphur", "raises oxygen", "forms MnS stringers"], "A", "Clog prevention.", "Inclusions"],
        ["MEDIUM", "100 t of steel lowered from 0.020% to 0.005% S into 1 t of slag gives (%S) of", ["1.5%", "0.15%", "15%", "0.5%"], "A", "15 kg/1000 kg.", "Sulphur balance"],
        ["MEDIUM", "The sulphur partition ratio is then", ["300", "30", "3000", "75"], "A", "1.5/0.005.", "Partition"],
        ["HARD", "With L_S = 300, reaching 0.002% S from 0.020% needs slag of about", ["3 t", "1 t", "6 t", "0.3 t"], "A", "18 kg/(0.6%).", "Sulphur balance"],
        ["HARD", "Ca or rare-earth treatment improves transverse ductility by", ["making sulphides globular instead of elongated", "adding MnS", "raising sulphur", "coarsening grains"], "A", "Shape control.", "Inclusions"],
      ],
    },
    "Stainless steelmaking": {
      lesson: [
        { id: "why", type: "text", heading: "The chromium problem", body: "Stainless steel needs at least 10.5% Cr, but blowing oxygen to remove carbon also oxidises chromium. Lowering p_CO favours carbon removal over chromium loss. AOD (argon–oxygen decarburisation) dilutes CO with argon; VOD does it under vacuum." },
        { id: "sch", type: "formula", label: "Schaeffler equivalents", expression: "Cr_eq = Cr + Mo + 1.5Si + 0.5Nb;  Ni_eq = Ni + 30C + 0.5Mn" },
        { id: "ex", type: "example", title: "AOD dilution", question: "Blowing O₂ with argon at Ar:O₂ = 3:1; each O₂ makes 2 CO.", steps: ["Gas out: 2 CO + 3 Ar."], answer: "p_CO = 0.4 atm" },
      ],
      mcqs: [
        ["EASY", "In AOD refining, argon", ["lowers p_CO to favour carbon over chromium removal", "adds chromium", "raises carbon", "oxidises nickel"], "A", "Dilution.", "AOD"],
        ["EASY", "The minimum chromium for stainless behaviour is about", ["10.5%", "5%", "18%", "25%"], "A", "Passive film.", "Composition"],
        ["MEDIUM", "18.5% Cr, 0.5% Si (no Mo, Nb) gives Cr_eq of", ["19.25", "18.5", "19", "20.0"], "A", "18.5 + 0.75.", "Schaeffler"],
        ["MEDIUM", "9% Ni, 0.05% C and 1.5% Mn give Ni_eq of", ["11.25", "10.5", "9", "12"], "A", "9 + 1.5 + 0.75.", "Schaeffler"],
        ["HARD", "Ar:O₂ = 3:1 at 1 atm gives a CO partial pressure of", ["0.4 atm", "0.25 atm", "0.67 atm", "0.75 atm"], "A", "2/(2 + 3).", "AOD"],
        ["HARD", "VOD achieves low p_CO by", ["applying vacuum", "adding argon only", "adding nitrogen", "raising temperature"], "A", "Vacuum oxygen decarburisation.", "VOD"],
      ],
    },
    "Continuous casting": {
      lesson: [
        { id: "parts", type: "text", heading: "The caster", body: "Ladle → tundish → water-cooled oscillating copper mould (mould powder lubricates and insulates) → secondary spray cooling → withdrawal and straightening rolls. Thin-slab casters (50–90 mm) feed rolling mills directly." },
        { id: "shell", type: "formula", label: "Shell growth and metallurgical length", expression: "d = k√t;  L = V(D/2k)²" },
        { id: "def", type: "text", heading: "Defects", body: "Centreline segregation and porosity, surface and internal cracks, oscillation marks and breakouts. Electromagnetic stirring and soft reduction reduce centreline segregation." },
      ],
      mcqs: [
        ["EASY", "Mould oscillation in continuous casting", ["prevents the shell sticking to the mould", "cools the tundish", "adds alloys", "cuts the strand"], "A", "Negative strip.", "Mould"],
        ["EASY", "Electromagnetic stirring helps by", ["reducing centreline segregation", "raising casting speed alone", "adding oxygen", "removing scale"], "A", "Equiaxed core.", "Defects"],
        ["MEDIUM", "With k = 25 mm/√min, a 200 mm slab solidifies fully in", ["16 min", "64 min", "8 min", "4 min"], "A", "(100/25)².", "Solidification"],
        ["MEDIUM", "At 1.5 m/min, the metallurgical length is", ["24 m", "16 m", "12 m", "36 m"], "A", "1.5 × 16.", "Metallurgical length"],
        ["HARD", "A 0.8 m mould at 1.5 m/min gives a shell at mould exit of about", ["18.3 mm", "25 mm", "13.3 mm", "30 mm"], "A", "25√0.533.", "Shell growth"],
        ["HARD", "A 1.5 m × 0.2 m slab at 1.5 m/min (7.8 t/m³) casts about", ["3.5 t/min", "2.3 t/min", "0.45 t/min", "5.2 t/min"], "A", "0.3 × 1.5 × 7.8.", "Throughput"],
      ],
    },
  },

  "Casting, Forming and Joining Processes": {
    "Defects in metal forming": {
      lesson: [
        { id: "tab", type: "table", caption: "Common defects", headers: ["Process", "Defects"], rows: [["Rolling", "Edge cracks, alligatoring, wavy edges, centre buckles"], ["Forging", "Laps, cold shuts, internal bursts"], ["Extrusion and drawing", "Centre burst (chevron cracks), surface (fir-tree) cracks, pipe"], ["Sheet forming", "Wrinkling, tearing, earing, orange peel, Lüders bands, springback"]] },
        { id: "aniso", type: "formula", label: "Plastic anisotropy (r = width strain/thickness strain)", expression: "r̄ = (r₀ + 2r₄₅ + r₉₀)/4;  Δr = (r₀ + r₉₀ − 2r₄₅)/2" },
        { id: "note", type: "text", heading: "Causes and remedies", body: "Centre burst comes from low reduction per pass with a large die angle. Lüders bands come from yield-point elongation and are removed by temper rolling. Orange peel comes from coarse grains. Ears form at 0° and 90° when Δr > 0, and higher r̄ improves deep drawability." },
      ],
      mcqs: [
        ["EASY", "Lüders bands (stretcher strains) in low-carbon steel sheet are prevented by", ["temper rolling", "annealing at high temperature", "coarse grains", "adding sulphur"], "A", "Removes the yield point.", "Sheet defects"],
        ["EASY", "Orange peel on formed sheet is caused by", ["coarse grains", "fine grains", "lubricant", "high r̄"], "A", "Surface roughening.", "Sheet defects"],
        ["MEDIUM", "r₀ = 1.8, r₄₅ = 1.2 and r₉₀ = 2.2 give r̄ of", ["1.6", "1.73", "1.2", "0.8"], "A", "(1.8 + 2.4 + 2.2)/4.", "Anisotropy"],
        ["MEDIUM", "Their planar anisotropy Δr is", ["0.8", "1.6", "−0.8", "0.4"], "A", "(1.8 + 2.2 − 2.4)/2.", "Anisotropy"],
        ["HARD", "With Δr > 0, deep-drawn cups form ears at", ["0° and 90° to the rolling direction", "45° only", "no angle", "random angles"], "A", "Earing pattern.", "Earing"],
        ["HARD", "Centre burst in extrusion and drawing is promoted by", ["low reduction per pass with a large die angle", "high reduction with a small die angle", "good lubrication", "hot working"], "A", "Tensile centre stress.", "Bulk defects"],
      ],
    },
    "Welding metallurgy and weld defects": {
      lesson: [
        { id: "zones", type: "text", heading: "Weld zones", body: "The fusion zone solidifies epitaxially from the base metal. The heat-affected zone (HAZ) has coarse-grained, fine-grained and partially transformed regions; in hardenable steels it may form martensite, and in precipitation-hardened Al alloys it softens." },
        { id: "ce", type: "formula", label: "IIW carbon equivalent and heat input", expression: "CE = C + Mn/6 + (Cr + Mo + V)/5 + (Ni + Cu)/15;  H = ηVI/v" },
        { id: "def", type: "table", caption: "Defects", headers: ["Defect", "Cause"], rows: [["Hydrogen (cold) cracking", "Hydrogen + hard HAZ + restraint; preheat if CE > ~0.45"], ["Solidification (hot) cracking", "Low-melting films (S, P) and shrinkage strain"], ["Porosity", "Dissolved gas, especially H in Al welds"], ["Lack of fusion, undercut, slag inclusions", "Technique and parameters"]] },
      ],
      mcqs: [
        ["EASY", "The heat-affected zone is the region that", ["is not melted but has its microstructure changed", "is fully melted", "lies outside the joint", "is the filler wire"], "A", "Definition.", "Weld zones"],
        ["EASY", "Hydrogen-induced cold cracking needs hydrogen, a susceptible microstructure and", ["tensile stress", "low carbon", "a high-r̄ sheet", "slow cooling"], "A", "Three factors.", "Cold cracking"],
        ["MEDIUM", "C 0.2, Mn 1.2, Cr 0.3, Mo 0.1, Ni 0.3 and Cu 0.15 give a carbon equivalent of about", ["0.51", "0.40", "0.60", "0.45"], "A", "0.2 + 0.2 + 0.08 + 0.03.", "Carbon equivalent"],
        ["MEDIUM", "25 V, 200 A, 5 mm/s travel and 80% efficiency give a heat input of", ["0.8 kJ/mm", "1 kJ/mm", "0.2 kJ/mm", "8 kJ/mm"], "A", "0.8 × 5000/5 J/mm.", "Heat input"],
        ["HARD", "A steel with CE ≈ 0.51 generally needs", ["preheating to avoid cold cracking", "no special care", "quenching after welding", "a higher hydrogen consumable"], "A", "Above about 0.45.", "Carbon equivalent"],
        ["HARD", "The main cause of porosity in aluminium welds is", ["hydrogen", "nitrogen", "carbon monoxide", "sulphur"], "A", "Large solubility drop on freezing.", "Porosity"],
      ],
    },
  },

  "Bonding and Structure": {
    "Classification of materials and chemical bonding": {
      lesson: [
        { id: "cls", type: "text", heading: "Classes", body: "Metals, ceramics, polymers and composites, plus semiconductors and biomaterials, differ mainly in their bonding." },
        { id: "bonds", type: "table", caption: "Bond types", headers: ["Bond", "Nature", "Example"], rows: [["Ionic", "Electron transfer, non-directional", "NaCl, MgO"], ["Covalent", "Shared electrons, directional", "Diamond, Si, SiC"], ["Metallic", "Delocalised electron sea", "Cu, Fe"], ["Secondary", "Van der Waals and hydrogen bonds (weakest)", "Between polymer chains, ice"]] },
        { id: "ion", type: "formula", label: "Percent ionic character (Pauling)", expression: "%IC = [1 − exp(−0.25(X_A − X_B)²)] × 100" },
      ],
      mcqs: [
        ["EASY", "Metallic bonding involves", ["delocalised valence electrons", "electron transfer between ions", "directional shared pairs", "hydrogen bonds"], "A", "Electron sea.", "Bonds"],
        ["EASY", "The weakest of these bonds are", ["secondary (van der Waals) bonds", "ionic bonds", "covalent bonds", "metallic bonds"], "A", "Dipole interactions.", "Bonds"],
        ["MEDIUM", "NaCl (X: Na 0.93, Cl 3.16) has an ionic character of about", ["71%", "50%", "90%", "29%"], "A", "1 − e^(−1.243).", "Ionic character"],
        ["MEDIUM", "SiC (X: Si 1.90, C 2.55) has an ionic character of about", ["10%", "30%", "1%", "50%"], "A", "1 − e^(−0.106).", "Ionic character"],
        ["HARD", "The Coulomb force between Na⁺ and Cl⁻ 0.28 nm apart is about", ["2.9 × 10⁻⁹ N", "8.2 × 10⁻¹⁹ N", "2.9 × 10⁻¹² N", "1.6 × 10⁻⁹ N"], "A", "e²/(4πε₀r²).", "Bond force"],
        ["HARD", "The equilibrium interatomic spacing is where", ["the net force is zero and the energy is minimum", "the attractive force is largest", "the energy is zero", "the repulsive energy is zero"], "A", "dE/dr = 0.", "Bond energy"],
      ],
    },
    "Structures of metals, ionic and covalent solids": {
      lesson: [
        { id: "tab", type: "table", caption: "Metallic structures", headers: ["Structure", "Atoms per cell", "CN", "APF", "a in terms of R"], rows: [["FCC", "4", "12", "0.74", "2√2 R"], ["BCC", "2", "8", "0.68", "4R/√3"], ["HCP", "6", "12", "0.74", "a = 2R"]] },
        { id: "rho", type: "formula", label: "Theoretical density", expression: "ρ = nA/(V_c N_A)" },
        { id: "other", type: "text", heading: "Ionic and covalent solids", body: "Ionic solids such as rock salt (NaCl), CsCl and fluorite (CaF₂) pack ions by size and charge. Covalent solids such as diamond cubic (Si, Ge, C) have CN 4 and a low APF of 0.34." },
      ],
      mcqs: [
        ["EASY", "The atomic packing factor of FCC is", ["0.74", "0.68", "0.52", "0.34"], "A", "Close packed.", "Packing"],
        ["EASY", "The coordination number of BCC is", ["8", "12", "6", "4"], "A", "Body diagonal neighbours.", "Coordination"],
        ["MEDIUM", "FCC copper (R = 0.128 nm, A = 63.55) has a density of about", ["8.90 g/cm³", "7.90 g/cm³", "8.96 kg/m³", "4.45 g/cm³"], "A", "4A/(a³N_A), a = 0.362 nm.", "Density"],
        ["MEDIUM", "BCC iron (R = 0.124 nm, A = 55.85) has a density of about", ["7.90 g/cm³", "8.90 g/cm³", "7.0 g/cm³", "3.95 g/cm³"], "A", "2A/(a³N_A), a = 0.2864 nm.", "Density"],
        ["HARD", "The diamond cubic structure has an APF of about", ["0.34", "0.52", "0.68", "0.74"], "A", "8 atoms, a = 8R/√3.", "Packing"],
        ["HARD", "The conventional HCP cell contains", ["6 atoms", "2 atoms", "4 atoms", "12 atoms"], "A", "12/6 + 2/2 + 3.", "Atoms per cell"],
      ],
    },
  },

  Polymers: {
    "Molecular weight and degree of polymerisation": {
      lesson: [
        { id: "avg", type: "formula", label: "Averages", expression: "M_n = Σxᵢ Mᵢ (number fractions);  M_w = Σwᵢ Mᵢ (weight fractions);  PDI = M_w/M_n ≥ 1" },
        { id: "dp", type: "formula", label: "Degree of polymerisation", expression: "DP = M_n/m (m = repeat-unit molar mass)" },
        { id: "ex", type: "example", title: "Worked example", question: "Three chains of 10 000 g/mol and one of 50 000 g/mol.", steps: ["M_n = 80 000/4 = 20 000.", "M_w = (3 × 10⁸ + 2.5 × 10⁹)/80 000."], answer: "M_w = 35 000; PDI = 1.75" },
      ],
      mcqs: [
        ["EASY", "For any polydisperse polymer", ["M_w > M_n", "M_w < M_n", "M_w = M_n", "M_n = 0"], "A", "Heavy chains weigh more in M_w.", "Averages"],
        ["EASY", "Degree of polymerisation is", ["M_n divided by the repeat-unit molar mass", "M_w × M_n", "the number of chains", "the chain length in metres"], "A", "Repeat units per chain.", "DP"],
        ["MEDIUM", "In the worked example, M_n is", ["20 000 g/mol", "35 000 g/mol", "30 000 g/mol", "10 000 g/mol"], "A", "80 000/4.", "Averages"],
        ["MEDIUM", "Its M_w is", ["35 000 g/mol", "20 000 g/mol", "50 000 g/mol", "30 000 g/mol"], "A", "Weight average.", "Averages"],
        ["HARD", "Its polydispersity index is", ["1.75", "1.5", "2.5", "0.57"], "A", "35 000/20 000.", "PDI"],
        ["HARD", "Polyethylene (C₂H₄, 28.05 g/mol) with M_n = 20 000 has a DP of about", ["713", "357", "1426", "28"], "A", "20 000/28.05.", "DP"],
      ],
    },
    "Thermoplastics, thermosets and copolymers": {
      lesson: [
        { id: "types", type: "table", caption: "Polymer types", headers: ["Type", "Structure", "Behaviour", "Examples"], rows: [["Thermoplastic", "Linear or branched", "Softens on heating, recyclable", "PE, PP, PVC, PS, nylon"], ["Thermoset", "Densely crosslinked", "Does not melt; chars", "Epoxy, phenolic"], ["Elastomer", "Lightly crosslinked", "Large recoverable strain", "Vulcanised rubber"]] },
        { id: "co", type: "text", heading: "Copolymers", body: "Random, alternating, block (SBS, a thermoplastic elastomer) and graft (ABS) arrangements of two repeat units. Average repeat-unit mass = Σfᵢmᵢ (mole fractions)." },
      ],
      mcqs: [
        ["EASY", "Thermosets cannot be remelted because they are", ["crosslinked", "linear", "crystalline", "low in molecular weight"], "A", "Network.", "Types"],
        ["EASY", "Vulcanisation of rubber forms", ["sulphur crosslinks", "chain scission", "crystallites", "plasticiser"], "A", "Elastomer.", "Elastomers"],
        ["MEDIUM", "An ethylene–propylene copolymer with M_n = 100 000 and DP = 3000 has an average repeat-unit mass of about", ["33.3 g/mol", "28 g/mol", "42 g/mol", "35 g/mol"], "A", "100 000/3000.", "Copolymers"],
        ["MEDIUM", "Its ethylene mole fraction is about (28.05 and 42.08 g/mol)", ["0.62", "0.38", "0.5", "0.79"], "A", "(42.08 − 33.33)/14.03.", "Copolymers"],
        ["HARD", "SBS behaves as a thermoplastic elastomer because it is a", ["block copolymer", "random copolymer", "thermoset", "homopolymer"], "A", "Glassy PS domains crosslink physically.", "Copolymers"],
        ["HARD", "ABS is an example of a", ["graft copolymer", "alternating copolymer", "thermoset", "homopolymer"], "A", "Rubber grafted with SAN.", "Copolymers"],
      ],
    },
    "Crystallinity of polymers": {
      lesson: [
        { id: "f", type: "formula", label: "Percent crystallinity from density", expression: "%C = ρ_c(ρ_s − ρ_a)/[ρ_s(ρ_c − ρ_a)] × 100" },
        { id: "fact", type: "text", heading: "What raises crystallinity", body: "Linear chains, regular tacticity (isotactic or syndiotactic), small side groups and slow cooling. Chain-folded lamellae grow into spherulites. Higher crystallinity raises density, stiffness, strength and opacity." },
      ],
      mcqs: [
        ["EASY", "Atactic polypropylene has", ["low crystallinity", "very high crystallinity", "a network structure", "no glass transition"], "A", "Irregular side groups.", "Factors"],
        ["EASY", "Chain branching", ["lowers crystallinity", "raises crystallinity", "has no effect", "forms crosslinks"], "A", "Poor packing.", "Factors"],
        ["MEDIUM", "PE with ρ_c = 1.00, ρ_a = 0.85 and a sample of 0.95 g/cm³ is about", ["70% crystalline", "67%", "50%", "95%"], "A", "1.00 × 0.10/(0.95 × 0.15).", "Crystallinity"],
        ["MEDIUM", "A sample of 0.92 g/cm³ is about", ["51% crystalline", "47%", "70%", "92%"], "A", "0.07/(0.92 × 0.15).", "Crystallinity"],
        ["HARD", "60% crystallinity corresponds to a density of about", ["0.934 g/cm³", "0.94 g/cm³", "0.91 g/cm³", "0.96 g/cm³"], "A", "0.85/(1 − 0.6 × 0.15).", "Crystallinity"],
        ["HARD", "In melt-crystallised polymers, chain-folded lamellae are arranged in", ["spherulites", "dendrites", "Widmanstätten plates", "martensite laths"], "A", "Radial lamellae.", "Morphology"],
      ],
    },
  },

  Ceramics: {
    "Radius ratio and ceramic crystal structures": {
      lesson: [
        { id: "rr", type: "table", caption: "Radius ratio r_c/r_a and coordination", headers: ["r_c/r_a", "CN", "Geometry"], rows: [["< 0.155", "2", "Linear"], ["0.155–0.225", "3", "Triangular"], ["0.225–0.414", "4", "Tetrahedral"], ["0.414–0.732", "6", "Octahedral"], ["0.732–1.0", "8", "Cubic"]] },
        { id: "rules", type: "text", heading: "Rules", body: "A cation is stable when it touches all its anion neighbours, which sets the minimum ratio (octahedral: √2 − 1 = 0.414; cubic: √3 − 1 = 0.732). Electroneutrality fixes the ratio of coordination numbers: in CaF₂, Ca has CN 8 and F has CN 4." },
      ],
      mcqs: [
        ["EASY", "Ceramic structures must satisfy", ["electrical neutrality", "metallic bonding", "a single coordination number", "zero porosity"], "A", "Charge balance.", "Rules"],
        ["EASY", "A radius ratio between 0.414 and 0.732 gives a coordination number of", ["6", "4", "8", "3"], "A", "Octahedral.", "Radius ratio"],
        ["MEDIUM", "NaCl (Na⁺ 0.102, Cl⁻ 0.181 nm) has r_c/r_a ≈ 0.56, so CN =", ["6", "8", "4", "12"], "A", "Rock salt.", "Radius ratio"],
        ["MEDIUM", "CsCl (Cs⁺ 0.170, Cl⁻ 0.181 nm) has CN =", ["8", "6", "4", "12"], "A", "0.94.", "Radius ratio"],
        ["HARD", "ZnS (Zn²⁺ 0.074, S²⁻ 0.184 nm) has CN =", ["4", "6", "8", "3"], "A", "0.40.", "Radius ratio"],
        ["HARD", "The critical radius ratio for octahedral coordination is", ["√2 − 1", "√3 − 1", "0.155", "1"], "A", "Cation touching four anions in a plane.", "Geometry"],
      ],
    },
    "Defects in ceramics: Schottky, Frenkel and non-stoichiometry": {
      lesson: [
        { id: "types", type: "table", caption: "Defects", headers: ["Defect", "Description", "Example"], rows: [["Schottky", "Cation–anion vacancy pair", "NaCl, KCl"], ["Frenkel", "Cation moves to an interstitial site", "AgCl, AgBr"], ["Non-stoichiometry", "Mixed valence with vacancies", "Fe₁₋ₓO (Fe³⁺ + cation vacancies)"], ["Aliovalent doping", "Charge-compensating vacancies", "CaCl₂ in NaCl, Y₂O₃ in ZrO₂"]] },
        { id: "eq", type: "formula", label: "Equilibrium Schottky defects", expression: "n_s = N exp(−Q_s/(2kT))" },
      ],
      mcqs: [
        ["EASY", "A Schottky defect is", ["a cation–anion vacancy pair", "a cation in an interstitial site", "a substitutional impurity", "a dislocation"], "A", "Charge-neutral pair.", "Types"],
        ["EASY", "A Frenkel defect is", ["a cation displaced to an interstitial site", "an anion–cation vacancy pair", "a grain boundary", "a stacking fault"], "A", "Vacancy–interstitial pair.", "Types"],
        ["MEDIUM", "In Fe₀.₉₅O, the fraction of iron present as Fe³⁺ is about", ["10.5%", "5%", "15%", "0.95%"], "A", "Fe³⁺ = 0.1 of 0.95.", "Non-stoichiometry"],
        ["MEDIUM", "With Q_s = 2.3 eV at 1000 K, the Schottky defect fraction is about", ["1.6 × 10⁻⁶", "2.5 × 10⁻¹²", "1.6 × 10⁻³", "10⁻²⁰"], "A", "exp(−2.3/(2 × 0.08617)).", "Equilibrium"],
        ["HARD", "Each Ca²⁺ dissolved in NaCl creates", ["one Na⁺ vacancy", "one Cl⁻ vacancy", "two Na⁺ vacancies", "no defect"], "A", "Charge balance.", "Doping"],
        ["HARD", "Each Y₂O₃ unit dissolved in ZrO₂ creates", ["one oxygen vacancy", "two oxygen vacancies", "one zirconium vacancy", "no vacancy"], "A", "Two Y³⁺ replace two Zr⁴⁺.", "Doping"],
      ],
    },
  },

  Composites: {
    "Reinforcements and matrices": {
      lesson: [
        { id: "types", type: "table", caption: "Constituents", headers: ["", "Options"], rows: [["Reinforcement", "Continuous or chopped fibres (glass, carbon, aramid), whiskers, particles"], ["Matrix", "Polymer (PMC), metal (MMC), ceramic (CMC: mainly for toughness)"]] },
        { id: "lc", type: "formula", label: "Critical fibre length", expression: "l_c = σ_f d/(2τ_c)" },
        { id: "eff", type: "text", heading: "Efficiency", body: "The matrix transfers load to the fibres through shear at the interface and protects them. Fibres much longer than l_c (more than about 15 l_c) act nearly as continuous: for l > l_c the mean fibre stress is σ_f(1 − l_c/2l). Krenchel orientation factors are 1 for aligned fibres, 3/8 for random in-plane and 1/5 for random 3D." },
      ],
      mcqs: [
        ["EASY", "Kevlar is an", ["aramid fibre", "glass fibre", "carbon fibre", "boron fibre"], "A", "Aromatic polyamide.", "Reinforcements"],
        ["EASY", "In a fibre composite, the matrix", ["transfers load to the fibres and protects them", "carries most of the load", "is always ceramic", "must be stiffer than the fibre"], "A", "Shear transfer.", "Matrix"],
        ["MEDIUM", "Carbon fibre (σ_f = 3500 MPa, d = 7 μm) with τ_c = 50 MPa has l_c of", ["245 μm", "490 μm", "122 μm", "35 μm"], "A", "3500 × 7/100.", "Critical length"],
        ["MEDIUM", "The Krenchel orientation factor for random in-plane fibres is", ["3/8", "1", "1/5", "1/2"], "A", "Planar random.", "Orientation"],
        ["HARD", "Fibres of length 15 l_c reach about what fraction of continuous-fibre stress?", ["0.97", "0.93", "0.5", "1"], "A", "1 − 1/30.", "Efficiency"],
        ["HARD", "Within 5% of continuous behaviour needs fibres at least", ["10 l_c long", "5 l_c long", "2 l_c long", "20 l_c long"], "A", "1 − 1/(2n) = 0.95.", "Efficiency"],
      ],
    },
    "Isostrain and isostress loading": {
      lesson: [
        { id: "f", type: "formula", label: "Rules of mixtures", expression: "isostrain (along fibres): E_c = E_fV_f + E_mV_m;  isostress (across fibres): 1/E_c = V_f/E_f + V_m/E_m" },
        { id: "load", type: "formula", label: "Load shared by fibres (isostrain)", expression: "F_f/F_c = E_fV_f/(E_fV_f + E_mV_m)" },
        { id: "note", type: "callout", variant: "tip", body: "The two rules bound the modulus: isostrain gives the upper bound and isostress the lower bound." },
      ],
      mcqs: [
        ["EASY", "Loading a continuous-fibre composite along the fibres is the", ["isostrain condition", "isostress condition", "shear condition", "unloaded state"], "A", "Equal strains.", "Conditions"],
        ["EASY", "The isostress rule gives the modulus's", ["lower bound", "upper bound", "exact value always", "shear modulus"], "A", "Series model.", "Bounds"],
        ["MEDIUM", "Glass (70 GPa) in epoxy (3 GPa) at V_f = 0.6 has a longitudinal modulus of", ["43.2 GPa", "7.05 GPa", "36.5 GPa", "73 GPa"], "A", "42 + 1.2.", "Isostrain"],
        ["MEDIUM", "Its transverse modulus is about", ["7.05 GPa", "43.2 GPa", "4.8 GPa", "12 GPa"], "A", "1/(0.6/70 + 0.4/3).", "Isostress"],
        ["HARD", "The share of longitudinal load carried by the fibres is about", ["97%", "60%", "86%", "40%"], "A", "42/43.2.", "Load sharing"],
        ["HARD", "A longitudinal modulus of 30 GPa needs V_f of about", ["0.40", "0.43", "0.30", "0.60"], "A", "(30 − 3)/67.", "Isostrain"],
      ],
    },
  },

  "Magnetic Properties": {
    "Types of magnetism": {
      lesson: [
        { id: "types", type: "table", caption: "Magnetic behaviour", headers: ["Type", "Susceptibility", "Examples"], rows: [["Diamagnetic", "Small, negative", "Cu, Bi, Ag"], ["Paramagnetic", "Small, positive; Curie law χ = C/T", "Al, Pt"], ["Ferromagnetic", "Very large; domains; lost above Curie T", "Fe, Co, Ni"], ["Antiferromagnetic", "Antiparallel equal moments; Néel T", "MnO, NiO"], ["Ferrimagnetic", "Unequal antiparallel moments", "Ferrites, Fe₃O₄"]] },
        { id: "ms", type: "formula", label: "Saturation magnetisation", expression: "M_s = (moments per volume) × n_B μ_B,  μ_B = 9.274 × 10⁻²⁴ A·m²" },
        { id: "fe3o4", type: "text", heading: "Magnetite", body: "In Fe₃O₄ the Fe³⁺ moments on tetrahedral and octahedral sites cancel, leaving 4 μ_B per formula unit from Fe²⁺. The cubic cell (a = 0.839 nm) has 8 formula units." },
      ],
      mcqs: [
        ["EASY", "Diamagnetic materials have a susceptibility that is", ["small and negative", "small and positive", "very large", "zero"], "A", "Induced opposing moment.", "Types"],
        ["EASY", "Ferrites are", ["ferrimagnetic", "diamagnetic", "antiferromagnetic", "paramagnetic"], "A", "Unequal sublattices.", "Types"],
        ["MEDIUM", "Nickel (0.6 μ_B per atom, 9.14 × 10²⁸ atoms/m³) has M_s of about", ["5.1 × 10⁵ A/m", "1.7 × 10⁶ A/m", "5.1 × 10³ A/m", "8.5 × 10⁵ A/m"], "A", "0.6 × 9.274e-24 × 9.14e28.", "Saturation"],
        ["MEDIUM", "The net moment per Fe₃O₄ formula unit is", ["4 μ_B", "14 μ_B", "0", "5 μ_B"], "A", "Fe²⁺ only.", "Magnetite"],
        ["HARD", "Fe₃O₄ then has M_s of about", ["5.0 × 10⁵ A/m", "1.0 × 10⁶ A/m", "2.5 × 10⁵ A/m", "6.3 × 10⁴ A/m"], "A", "32 μ_B/(0.839 nm)³.", "Magnetite"],
        ["HARD", "A paramagnet with χ = 3 × 10⁻⁴ at 300 K has, at 600 K,", ["1.5 × 10⁻⁴", "6 × 10⁻⁴", "3 × 10⁻⁴", "7.5 × 10⁻⁵"], "A", "Curie law.", "Paramagnetism"],
      ],
    },
  },
};
