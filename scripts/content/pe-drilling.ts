// PE · Petroleum Exploration, Well Drilling Technology, and Rock and Fluid Properties topics: lessons and practice
// MCQs (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json. Oilfield units
// are used where the industry uses them (ppg, psi, ft, bbl; P_hyd = 0.052 × MW × TVD).
import type { TopicContent } from "./types";

export const PE_DRILLING: Record<string, Record<string, TopicContent>> = {
  "Petroleum Geology and Exploration": {
    "Clastic and carbonate reservoir rocks": {
      lesson: [
        { id: "types", type: "table", caption: "Reservoir and seal rocks", headers: ["Rock", "Kind", "Notes"], rows: [["Sandstone (quartz arenite, arkose, greywacke)", "Clastic", "Intergranular porosity, typically 10–30%"], ["Limestone, dolomite", "Carbonate (non-clastic)", "Vugs, fractures; Dunham classes (mudstone … grainstone)"], ["Shale", "Clastic, fine", "Source rock or seal"], ["Evaporites (salt, anhydrite)", "Chemical", "Excellent seals"]] },
        { id: "pack", type: "formula", label: "Porosity of uniform spheres", expression: "cubic: 1 − π/6 = 47.6%;  rhombohedral: 1 − π/(3√2) = 26.0%" },
        { id: "dol", type: "text", heading: "Dolomitisation", body: "2CaCO₃ + Mg²⁺ → CaMg(CO₃)₂ + Ca²⁺ shrinks the solid volume by about 12–13%, creating porosity. Good sorting raises porosity; cementation and compaction reduce it." },
      ],
      mcqs: [
        ["EASY", "Sandstone is a", ["clastic rock", "carbonate rock", "evaporite", "igneous rock"], "A", "Made of detrital grains.", "Types"],
        ["EASY", "Rock salt and anhydrite commonly act as", ["seals", "source rocks", "reservoirs", "basement"], "A", "Very low permeability.", "Seals"],
        ["MEDIUM", "Dolomitisation of limestone reduces solid volume by about", ["12–13%", "1%", "50%", "30%"], "A", "Molar volume change.", "Carbonates"],
        ["MEDIUM", "Compared with poorly sorted sand, well-sorted sand has", ["higher porosity", "lower porosity", "no porosity", "the same porosity"], "A", "Fines do not fill the pores.", "Sorting"],
        ["HARD", "Uniform spheres in cubic packing have porosity of", ["47.6%", "26.0%", "39.5%", "33.3%"], "A", "1 − π/6.", "Packing"],
        ["HARD", "In rhombohedral packing, porosity is", ["26.0%", "47.6%", "36%", "18%"], "A", "1 − π/(3√2).", "Packing"],
      ],
    },
    "Origin, migration and accumulation of petroleum": {
      lesson: [
        { id: "ker", type: "table", caption: "Kerogen types", headers: ["Type", "Origin", "Generates"], rows: [["I", "Lacustrine algae", "Oil"], ["II", "Marine plankton", "Oil and gas"], ["III", "Terrestrial plants", "Gas (and coal)"]] },
        { id: "win", type: "text", heading: "Maturation and migration", body: "The oil window is about 60–120 °C (vitrinite reflectance Ro ≈ 0.6–1.3%), with gas at higher maturity. Primary migration expels hydrocarbons from the source; secondary migration moves them by buoyancy through carrier beds to a trap. A working petroleum system needs source, reservoir, seal, trap and the right timing." },
        { id: "trap", type: "table", caption: "Traps", headers: ["Type", "Examples"], rows: [["Structural", "Anticline, fault, salt dome"], ["Stratigraphic", "Pinch-out, reef, unconformity"], ["Combination", "Both"]] },
      ],
      mcqs: [
        ["EASY", "Type III kerogen is mainly", ["gas-prone", "oil-prone", "inert", "lacustrine"], "A", "Woody organic matter.", "Kerogen"],
        ["EASY", "An anticline is a", ["structural trap", "stratigraphic trap", "source rock", "seal"], "A", "Folded beds.", "Traps"],
        ["MEDIUM", "With a 25 °C surface and 30 °C/km gradient, the oil window (60–120 °C) lies at about", ["1.2–3.2 km", "2–4 km", "0.5–1.5 km", "3–6 km"], "A", "(60 − 25)/30 to (120 − 25)/30.", "Maturation"],
        ["MEDIUM", "The oil window corresponds to vitrinite reflectance of about", ["0.6–1.3%", "0.1–0.3%", "2–4%", "5%"], "A", "Maturity indicator.", "Maturation"],
        ["HARD", "A 100 m oil column (800 kg/m³) in water (1050 kg/m³) exerts buoyancy pressure at its top of about", ["245 kPa", "785 kPa", "1030 kPa", "25 kPa"], "A", "250 × 9.81 × 100.", "Accumulation"],
        ["HARD", "A sand body pinching out updip into shale forms a", ["stratigraphic trap", "structural trap", "fault trap", "salt dome"], "A", "Change in lithology.", "Traps"],
      ],
    },
    "Petroleum exploration methods": {
      lesson: [
        { id: "meth", type: "table", caption: "Methods", headers: ["Method", "Measures", "Use"], rows: [["Gravity", "Density contrasts (Bouguer anomaly)", "Basin shape; salt domes give negative anomalies"], ["Magnetic", "Susceptibility contrasts", "Depth to basement"], ["Seismic reflection", "Acoustic impedance contrasts", "Main tool: structure and stratigraphy"]] },
        { id: "seis", type: "formula", label: "Seismic relations", expression: "depth = Vt/2 (two-way time t);  R = (Z₂ − Z₁)/(Z₂ + Z₁), Z = ρV;  vertical resolution ≈ λ/4 = V/(4f)" },
        { id: "boug", type: "formula", label: "Bouguer slab correction", expression: "Δg = 2πGρh ≈ 0.0419 ρ(g/cm³) h(m) mGal" },
      ],
      mcqs: [
        ["EASY", "The most widely used petroleum exploration method is", ["seismic reflection", "magnetic survey", "gravity survey", "radiometric survey"], "A", "Detailed subsurface images.", "Methods"],
        ["EASY", "A salt dome usually produces a gravity anomaly that is", ["negative", "positive", "zero", "magnetic"], "A", "Salt is less dense.", "Gravity"],
        ["MEDIUM", "A reflector at 2 s two-way time with V = 3000 m/s lies at", ["3000 m", "6000 m", "1500 m", "2000 m"], "A", "3000 × 2/2.", "Seismic"],
        ["MEDIUM", "Layers with Z = 5500 and 8400 (kg/m³·m/s × 10³) give a reflection coefficient of about", ["0.21", "0.65", "0.34", "0.05"], "A", "2900/13 900.", "Seismic"],
        ["HARD", "At 30 Hz and 3000 m/s, the vertical resolution is about", ["25 m", "100 m", "50 m", "10 m"], "A", "λ/4.", "Resolution"],
        ["HARD", "The Bouguer correction for 100 m of rock of density 2.67 g/cm³ is about", ["11.2 mGal", "1.1 mGal", "112 mGal", "26.7 mGal"], "A", "0.0419 × 2.67 × 100.", "Gravity"],
      ],
    },
    "Resource classification and volumetric evaluation": {
      lesson: [
        { id: "prms", type: "text", heading: "PRMS classification", body: "Reserves are discovered, commercial and recoverable: proved (1P), proved + probable (2P), proved + probable + possible (3P). Contingent resources are discovered but not yet commercial; prospective resources are undiscovered." },
        { id: "vol", type: "formula", label: "Volumetric in-place estimates (field units)", expression: "N = 7758Ahφ(1 − S_w)/B_oi STB;  G = 43 560Ahφ(1 − S_w)/B_gi scf  (A in acres, h in ft, B_g in ft³/scf)" },
        { id: "rec", type: "formula", label: "Recoverable volume", expression: "reserves = in-place × recovery factor" },
      ],
      mcqs: [
        ["EASY", "Proved reserves are also called", ["1P", "2P", "3P", "contingent"], "A", "Highest confidence.", "Classification"],
        ["EASY", "Prospective resources are", ["undiscovered", "producing", "proved", "abandoned"], "A", "Not yet found.", "Classification"],
        ["MEDIUM", "A = 640 acres, h = 50 ft, φ = 0.2, S_w = 0.25 and B_oi = 1.25 give an OOIP of about", ["29.8 MMSTB", "37.2 MMSTB", "3.0 MMSTB", "49.7 MMSTB"], "A", "7758 × 640 × 50 × 0.2 × 0.75/1.25.", "Volumetrics"],
        ["MEDIUM", "At 30% recovery, the reserves are about", ["8.9 MMSTB", "29.8 MMSTB", "20.9 MMSTB", "3.0 MMSTB"], "A", "0.3 × 29.8.", "Recovery"],
        ["HARD", "The same rock holding gas with B_gi = 0.005 ft³/scf holds about", ["41.8 Bcf", "4.2 Bcf", "418 Bcf", "8.4 Bcf"], "A", "43 560 × 640 × 50 × 0.15/0.005.", "Volumetrics"],
        ["HARD", "In SI, 1 km² × 20 m × φ 0.2 × S_o 0.75 with B_o = 1.25 holds stock-tank oil of", ["2.4 × 10⁶ m³", "3.0 × 10⁶ m³", "4.0 × 10⁶ m³", "2.4 × 10⁵ m³"], "A", "10⁶ × 20 × 0.15/1.25.", "Volumetrics"],
      ],
    },
  },

  "Drilling Systems": {
    "Well planning and drilling methods": {
      lesson: [
        { id: "meth", type: "text", heading: "Methods", body: "Rotary drilling (rotary table or top drive, with downhole motors where needed) has replaced cable-tool (percussion) drilling. A well plan sets the trajectory, casing points, mud weights, bits and hydraulics, using the pore-pressure and fracture-gradient profile as the mud-weight window." },
        { id: "hyd", type: "formula", label: "Hydrostatic pressure", expression: "P (psi) = 0.052 × MW (ppg) × TVD (ft);  SI: P = ρgh;  normal pore gradient ≈ 0.465 psi/ft" },
        { id: "ob", type: "callout", variant: "tip", body: "Mud weight must stay above pore pressure (with an overbalance, often 200–500 psi) and below fracture pressure." },
      ],
      mcqs: [
        ["EASY", "Modern oil wells are drilled mainly by", ["rotary drilling", "cable-tool drilling", "auger drilling", "jetting only"], "A", "Rotating bit with circulation.", "Methods"],
        ["EASY", "Casing setting depths are chosen mainly from", ["pore-pressure and fracture-gradient profiles", "the rig height", "bit size only", "surface temperature"], "A", "Mud-weight window.", "Planning"],
        ["MEDIUM", "10 ppg mud at 10 000 ft TVD exerts", ["5200 psi", "4650 psi", "520 psi", "10 400 psi"], "A", "0.052 × 10 × 10 000.", "Hydrostatics"],
        ["MEDIUM", "Pore pressure 4650 psi at 10 000 ft with 200 psi overbalance needs a mud weight of about", ["9.33 ppg", "8.94 ppg", "10 ppg", "9.0 ppg"], "A", "4850/520.", "Hydrostatics"],
        ["HARD", "1200 kg/m³ mud at 3000 m exerts about", ["35.3 MPa", "3.53 MPa", "29.4 MPa", "353 MPa"], "A", "1200 × 9.81 × 3000.", "Hydrostatics"],
        ["HARD", "A normal pore gradient of 0.465 psi/ft equals a mud weight of about", ["8.94 ppg", "8.33 ppg", "9.5 ppg", "10 ppg"], "A", "0.465/0.052.", "Hydrostatics"],
      ],
    },
    "Drilling rigs and rig systems": {
      lesson: [
        { id: "sys", type: "table", caption: "Rig systems", headers: ["System", "Components"], rows: [["Power", "Engines, generators"], ["Hoisting", "Drawworks, crown and travelling blocks, drilling line"], ["Rotating", "Top drive or kelly and rotary table"], ["Circulating", "Mud pumps, standpipe, shakers, pits"], ["Well control", "BOP stack (annular and ram preventers), choke manifold"]] },
        { id: "blk", type: "formula", label: "Block and tackle (n lines, efficiency E)", expression: "fast line F_f = W/(En);  dead line = W/n;  derrick load = W + F_f + W/n;  hook hp = Wv/33 000" },
        { id: "pump", type: "formula", label: "Triplex pump output", expression: "bbl/stroke = 0.000243 d² L e  (d, L in inches)" },
      ],
      mcqs: [
        ["EASY", "The blowout preventer belongs to the", ["well control system", "hoisting system", "power system", "rotating system"], "A", "Pressure control.", "Systems"],
        ["EASY", "The drawworks is part of the", ["hoisting system", "circulating system", "rotating system", "well control system"], "A", "Winch for the drilling line.", "Systems"],
        ["MEDIUM", "A 300 000 lbf hook load on 8 lines with E = 0.841 gives a fast-line tension of about", ["44.6 klbf", "37.5 klbf", "35.6 klbf", "300 klbf"], "A", "300 000/(0.841 × 8).", "Hoisting"],
        ["MEDIUM", "The derrick load is then about", ["382 klbf", "300 klbf", "345 klbf", "420 klbf"], "A", "300 + 44.6 + 37.5.", "Hoisting"],
        ["HARD", "Lifting 300 000 lbf at 60 ft/min needs hook horsepower of about", ["545 hp", "182 hp", "1090 hp", "54 hp"], "A", "300 000 × 60/33 000.", "Power"],
        ["HARD", "A triplex pump with 6 in liners, 12 in stroke and 95% efficiency delivers about", ["0.100 bbl/stroke", "0.033 bbl/stroke", "0.30 bbl/stroke", "0.010 bbl/stroke"], "A", "0.000243 × 36 × 12 × 0.95.", "Pumps"],
      ],
    },
    "Drill bits": {
      lesson: [
        { id: "types", type: "table", caption: "Bit types", headers: ["Bit", "Action", "Formations"], rows: [["Milled-tooth roller cone", "Crushing and gouging", "Soft"], ["Tungsten carbide insert (TCI)", "Crushing", "Medium to hard"], ["PDC (fixed cutter)", "Shearing", "Soft to medium-hard, high ROP"], ["Natural or impregnated diamond", "Grinding", "Very hard, abrasive"]] },
        { id: "hyd", type: "formula", label: "Bit hydraulics (field units)", expression: "ΔP_b = MW q²/(12 032 C_d² A_t²);  v_n = 0.3208 q/A_t (ft/s);  HHP = ΔP q/1714" },
        { id: "cost", type: "formula", label: "Drilling cost per foot", expression: "C = [C_b + C_r(t_b + t_t)]/ΔD" },
      ],
      mcqs: [
        ["EASY", "PDC bits remove rock mainly by", ["shearing", "crushing", "percussion", "grinding only"], "A", "Fixed cutters.", "Types"],
        ["EASY", "Hard formations are usually drilled with", ["TCI roller-cone or diamond bits", "milled-tooth bits", "drag bits only", "jetting"], "A", "Wear resistance.", "Types"],
        ["MEDIUM", "Three 12/32 in nozzles give a total flow area of about", ["0.331 in²", "0.110 in²", "0.442 in²", "1.0 in²"], "A", "3 × π/4 × 0.375².", "Hydraulics"],
        ["MEDIUM", "At 400 gpm, the jet velocity is about", ["387 ft/s", "129 ft/s", "290 ft/s", "1210 ft/s"], "A", "0.3208 × 400/0.331.", "Hydraulics"],
        ["HARD", "With 10 ppg mud and C_d = 0.95, the bit pressure drop is about", ["1340 psi", "450 psi", "2680 psi", "670 psi"], "A", "10 × 160 000/(12 032 × 0.9025 × 0.1098).", "Hydraulics"],
        ["HARD", "Bit $5000, rig $1000/h, 20 h drilling, 8 h trip and 500 ft drilled cost", ["$66 per ft", "$50 per ft", "$56 per ft", "$40 per ft"], "A", "(5000 + 28 000)/500.", "Cost"],
      ],
    },
    "Drill string design": {
      lesson: [
        { id: "parts", type: "text", heading: "Components", body: "Top drive (or kelly), drill pipe, heavy-weight drill pipe (a transition zone) and drill collars in the BHA, with stabilisers, jars and MWD tools. Collars supply weight on bit; the neutral point is kept within the collars so that drill pipe is never in compression." },
        { id: "bf", type: "formula", label: "Buoyancy and collar length", expression: "BF = 1 − MW/65.5;  L_c = WOB × SF/(w_c BF)" },
        { id: "dp", type: "formula", label: "Maximum drill-pipe length", expression: "L_dp = [(0.9P_t − MOP)/BF − W_c]/w_dp" },
      ],
      mcqs: [
        ["EASY", "Weight on bit is supplied mainly by", ["drill collars", "drill pipe", "the kelly", "casing"], "A", "Heavy BHA.", "Components"],
        ["EASY", "The neutral point is kept in the drill collars to", ["avoid putting drill pipe in compression", "save mud", "raise torque", "lengthen trips"], "A", "Pipe buckling.", "Design"],
        ["MEDIUM", "In 10 ppg mud, the buoyancy factor is about", ["0.847", "0.153", "0.9", "1.15"], "A", "1 − 10/65.5.", "Buoyancy"],
        ["MEDIUM", "WOB 40 000 lbf with SF 1.15 and 150 lb/ft collars needs a collar length of about", ["362 ft", "267 ft", "307 ft", "400 ft"], "A", "46 000/(150 × 0.847).", "Collars"],
        ["HARD", "With P_t = 500 000 lbf, MOP = 100 000 lbf and 20 lb/ft pipe, the maximum pipe length is about", ["17 900 ft", "20 600 ft", "22 500 ft", "15 000 ft"], "A", "[(450 000 − 100 000)/0.847 − 54 300]/20.", "Pipe length"],
        ["HARD", "Heavy-weight drill pipe is run", ["between the collars and the drill pipe", "only at surface", "below the bit", "inside the casing only"], "A", "Stiffness transition.", "Components"],
      ],
    },
    "Casing design": {
      lesson: [
        { id: "str", type: "table", caption: "Casing strings", headers: ["String", "Purpose"], rows: [["Conductor", "Prevents washout near surface"], ["Surface", "Protects fresh-water aquifers; anchors the BOP"], ["Intermediate", "Isolates troublesome or abnormally pressured zones"], ["Production", "Encloses the completion"], ["Liner", "Hangs from the previous casing, not run to surface"]] },
        { id: "f", type: "formula", label: "Loads and ratings", expression: "burst (Barlow): P_b = 0.875 × 2Y_p t/D;  collapse load (evacuated) = 0.052 MW TVD;  tension = w L BF" },
        { id: "df", type: "text", heading: "Design factors", body: "Typical minimums: burst 1.1, collapse 1.125, tension 1.6–1.8. Burst governs near surface and collapse near the bottom." },
      ],
      mcqs: [
        ["EASY", "Surface casing is set mainly to", ["protect fresh-water aquifers and anchor the BOP", "produce oil", "hang the liner", "support the derrick"], "A", "Shallow string.", "Strings"],
        ["EASY", "A liner", ["is not run back to surface", "is always cemented to surface", "is the first string", "replaces the conductor"], "A", "Hung from casing.", "Strings"],
        ["MEDIUM", "N-80 casing (9.625 in OD, 0.472 in wall) has a Barlow burst rating of about", ["6870 psi", "7850 psi", "3920 psi", "80 000 psi"], "A", "0.875 × 2 × 80 000 × 0.472/9.625.", "Burst"],
        ["MEDIUM", "Fully evacuated casing at 8000 ft with 10 ppg mud outside sees a collapse load of", ["4160 psi", "5200 psi", "3640 psi", "8000 psi"], "A", "0.052 × 10 × 8000.", "Collapse"],
        ["HARD", "With a collapse design factor of 1.125, the required rating is about", ["4680 psi", "4160 psi", "3700 psi", "5200 psi"], "A", "4160 × 1.125.", "Collapse"],
        ["HARD", "8000 ft of 47 lb/ft casing in 10 ppg mud with a tension factor of 1.8 needs a rating of about", ["573 klbf", "376 klbf", "319 klbf", "677 klbf"], "A", "47 × 8000 × 0.847 × 1.8.", "Tension"],
      ],
    },
  },

  "Drilling Fluids and Cementing": {
    "Drilling fluid functions and rheology": {
      lesson: [
        { id: "fn", type: "text", heading: "Functions and types", body: "Carry cuttings, control formation pressure, cool and lubricate the bit, build a thin filter cake, support the hole and suspend cuttings when circulation stops. Water-based, oil-based and synthetic-based muds; barite is the usual weighting agent." },
        { id: "bing", type: "formula", label: "Rheology from a viscometer (θ₆₀₀, θ₃₀₀)", expression: "PV = θ₆₀₀ − θ₃₀₀ (cP);  YP = θ₃₀₀ − PV (lbf/100 ft²);  AV = θ₆₀₀/2;  n = 3.32 log(θ₆₀₀/θ₃₀₀)" },
        { id: "bar", type: "formula", label: "Barite to raise mud weight", expression: "lb/bbl = 1470(W₂ − W₁)/(35 − W₂)" },
      ],
      mcqs: [
        ["EASY", "A primary function of drilling fluid is to", ["carry cuttings and control formation pressure", "dissolve the rock", "cement the casing", "produce oil"], "A", "Hole cleaning and well control.", "Functions"],
        ["EASY", "The usual weighting agent is", ["barite", "bentonite", "lime", "salt"], "A", "Dense BaSO₄.", "Additives"],
        ["MEDIUM", "θ₆₀₀ = 60 and θ₃₀₀ = 40 give PV and YP of", ["20 cP and 20 lbf/100 ft²", "40 and 20", "20 and 40", "30 and 10"], "A", "60 − 40; 40 − 20.", "Bingham"],
        ["MEDIUM", "The power-law index n is about", ["0.585", "1.5", "0.4", "0.67"], "A", "3.32 log 1.5.", "Power law"],
        ["HARD", "Raising 10 ppg mud to 12 ppg needs barite of about", ["128 lb/bbl", "64 lb/bbl", "147 lb/bbl", "84 lb/bbl"], "A", "1470 × 2/23.", "Weighting"],
        ["HARD", "The apparent viscosity of that mud is", ["30 cP", "20 cP", "60 cP", "40 cP"], "A", "θ₆₀₀/2.", "Rheology"],
      ],
    },
    "Solids control equipment": {
      lesson: [
        { id: "eq", type: "table", caption: "Equipment, in order", headers: ["Device", "Removes"], rows: [["Shale shaker", "Coarse cuttings (screens; API 200 mesh ≈ 74 μm)"], ["Desander (hydrocyclone)", "About 45–74 μm and larger"], ["Desilter (hydrocyclone)", "About 15–44 μm"], ["Centrifuge", "Down to 2–5 μm; recovers barite in weighted mud"], ["Degasser", "Entrained gas"]] },
        { id: "lgs", type: "formula", label: "Low-gravity solids in an unweighted water mud", expression: "f_s = (MW − 8.33)/(ρ_s − 8.33), ρ_s ≈ 21.7 ppg (SG 2.6)" },
        { id: "dil", type: "formula", label: "Dilution", expression: "water to add = V(c₁/c₂ − 1) (no discard)" },
      ],
      mcqs: [
        ["EASY", "The first solids-control device in the flow line is the", ["shale shaker", "centrifuge", "desilter", "degasser"], "A", "Coarse removal.", "Equipment"],
        ["EASY", "Desilters typically remove particles of about", ["15–44 μm", "> 500 μm", "< 1 μm", "1–2 mm"], "A", "Small hydrocyclones.", "Equipment"],
        ["MEDIUM", "An unweighted 9.5 ppg water mud contains low-gravity solids of about", ["8.8% by volume", "14% by volume", "2% by volume", "25% by volume"], "A", "1.17/13.34.", "Solids"],
        ["MEDIUM", "Cutting low-gravity solids from 8% to 5% in 1000 bbl by dilution alone needs water of", ["600 bbl", "375 bbl", "300 bbl", "1600 bbl"], "A", "1000(8/5 − 1).", "Dilution"],
        ["HARD", "An API 200-mesh screen removes particles larger than about", ["74 μm", "200 μm", "20 μm", "2 μm"], "A", "Standard cut size.", "Screens"],
        ["HARD", "In weighted mud, a centrifuge is used to", ["recover barite and discard fine low-gravity solids", "remove gas", "add bentonite", "cool the mud"], "A", "Density separation.", "Equipment"],
      ],
    },
    "Oil-well cementing": {
      lesson: [
        { id: "fn", type: "text", heading: "Purpose and practice", body: "Primary cementing fills the annulus to isolate zones, support the casing and protect it from corrosion. Squeeze cementing repairs channels or perforations; cement plugs abandon or sidetrack wells. API Class G and H are the standard oil-well cements (≈ 15.8 ppg slurry)." },
        { id: "add", type: "table", caption: "Additives", headers: ["Additive", "Example"], rows: [["Accelerator", "CaCl₂"], ["Retarder", "Lignosulphonates"], ["Extender", "Bentonite, pozzolan"], ["Weighting", "Barite, hematite"], ["Fluid-loss control and dispersants", "Polymers"]] },
        { id: "vol", type: "formula", label: "Volumes (field units)", expression: "annular capacity (bbl/ft) = (D_h² − D_c²)/1029.4;  sacks = slurry ft³/yield" },
      ],
      mcqs: [
        ["EASY", "Calcium chloride in cement slurry acts as an", ["accelerator", "retarder", "extender", "weighting agent"], "A", "Faster setting.", "Additives"],
        ["EASY", "Lignosulphonates in cement act as", ["retarders", "accelerators", "weighting agents", "fluid-loss agents only"], "A", "Slower setting for deep hot wells.", "Additives"],
        ["MEDIUM", "A 12.25 in hole around 9.625 in casing has an annular capacity of about", ["0.0558 bbl/ft", "0.146 bbl/ft", "0.090 bbl/ft", "0.0284 bbl/ft"], "A", "(150.06 − 92.64)/1029.4.", "Volumes"],
        ["MEDIUM", "Cementing 1000 ft of it with 20% excess using 1.15 ft³/sack Class G needs about", ["327 sacks", "272 sacks", "67 sacks", "390 sacks"], "A", "66.9 bbl × 5.615/1.15.", "Volumes"],
        ["HARD", "Displacing inside 8.835 in ID casing to 8000 ft needs about", ["607 bbl", "446 bbl", "758 bbl", "303 bbl"], "A", "8.835²/1029.4 × 8000.", "Displacement"],
        ["HARD", "Squeeze cementing is used to", ["repair channels or seal perforations", "set the conductor", "weight up mud", "drill out the shoe"], "A", "Remedial cementing.", "Practice"],
      ],
    },
  },

  "Drilling Problems and Advanced Drilling": {
    "Well control, stuck pipe and lost circulation": {
      lesson: [
        { id: "kick", type: "text", heading: "Kicks", body: "Warning signs: pit gain, increased return flow, flow with pumps off, a drilling break and lower pump pressure. Shut in, record SIDPP and SICP, then kill by the driller's method or wait-and-weight." },
        { id: "kill", type: "formula", label: "Kill sheet", expression: "KMW = OMW + SIDPP/(0.052 TVD);  ICP = SCR + SIDPP;  FCP = SCR × KMW/OMW" },
        { id: "stuck", type: "formula", label: "Stuck pipe", expression: "differential sticking force = μΔP A;  free point L = 735 294 e w/F  (e in in, w in lb/ft, F in lbf)" },
        { id: "lc", type: "text", heading: "Lost circulation", body: "Mud enters fractures, vugs or highly permeable zones. Remedies: lower mud weight or ECD, lost-circulation material, cement plugs." },
      ],
      mcqs: [
        ["EASY", "A gain in pit volume while drilling indicates", ["a possible kick", "lost circulation", "a stuck pipe", "bit wear"], "A", "Formation fluid entering.", "Kicks"],
        ["EASY", "Differential sticking happens when", ["overbalanced mud presses the string against a permeable zone", "the hole caves in", "the bit balls up", "the pipe twists off"], "A", "Filter-cake contact.", "Stuck pipe"],
        ["MEDIUM", "OMW 10 ppg, SIDPP 520 psi and TVD 10 000 ft give a kill mud weight of", ["11 ppg", "10.5 ppg", "12 ppg", "10.05 ppg"], "A", "10 + 520/520.", "Kill sheet"],
        ["MEDIUM", "With an 800 psi slow-circulation rate pressure, the initial circulating pressure is", ["1320 psi", "800 psi", "520 psi", "880 psi"], "A", "800 + 520.", "Kill sheet"],
        ["HARD", "The final circulating pressure is", ["880 psi", "1320 psi", "800 psi", "727 psi"], "A", "800 × 11/10.", "Kill sheet"],
        ["HARD", "20 in of stretch under a 40 000 lbf overpull on 19.5 lb/ft pipe puts the free point at about", ["7170 ft", "3590 ft", "14 340 ft", "1000 ft"], "A", "735 294 × 20 × 19.5/40 000.", "Free point"],
      ],
    },
    "Directional drilling tools and surveys": {
      lesson: [
        { id: "tools", type: "text", heading: "Tools", body: "Positive-displacement mud motors with a bent housing (slide to steer, rotate to hold), rotary steerable systems, whipstocks, and MWD for real-time inclination and azimuth." },
        { id: "geo", type: "formula", label: "Build section", expression: "R = 5729.6/BUR (ft, BUR in °/100 ft);  ΔTVD = R sin I;  ΔHD = R(1 − cos I)" },
        { id: "surv", type: "text", heading: "Survey calculation", body: "Tangential, balanced tangential, average-angle, radius-of-curvature and minimum-curvature methods. Minimum curvature is the industry standard. Average angle: ΔTVD = ΔMD cos Ī, ΔH = ΔMD sin Ī." },
      ],
      mcqs: [
        ["EASY", "Inclination and azimuth are sent to surface while drilling by", ["MWD", "a wireline gyro only", "the shale shaker", "the BOP"], "A", "Measurement while drilling.", "Tools"],
        ["EASY", "The industry-standard survey calculation method is", ["minimum curvature", "tangential", "average angle", "balanced tangential"], "A", "Accurate arc model.", "Surveys"],
        ["MEDIUM", "A build rate of 3°/100 ft gives a radius of curvature of about", ["1910 ft", "5730 ft", "955 ft", "3000 ft"], "A", "5729.6/3.", "Build section"],
        ["MEDIUM", "Building from vertical to 60° at that rate gives a horizontal departure of about", ["955 ft", "1654 ft", "1910 ft", "500 ft"], "A", "1910(1 − cos 60°).", "Build section"],
        ["HARD", "The TVD gained during that build is about", ["1654 ft", "955 ft", "2000 ft", "1910 ft"], "A", "1910 sin 60°.", "Build section"],
        ["HARD", "A 100 ft course from 10° to 14° inclination (constant azimuth) adds TVD of about (average angle)", ["97.8 ft", "100 ft", "20.8 ft", "96.6 ft"], "A", "100 cos 12°.", "Surveys"],
      ],
    },
    "Horizontal, multilateral, extended-reach and slim wells": {
      lesson: [
        { id: "types", type: "table", caption: "Well types", headers: ["Well", "Feature"], rows: [["Horizontal", "Long reservoir contact, low drawdown, less coning"], ["Multilateral", "Several branches from one bore; TAML levels 1–6 (6: pressure-sealed junction)"], ["Extended reach", "Horizontal displacement/TVD > 2; torque, drag and hole cleaning limit it"], ["Slim hole", "Most of the well drilled smaller than 7 in; less cost, mud and cuttings"]] },
        { id: "drag", type: "formula", label: "Drag in a straight inclined section (soft string)", expression: "drag = μ w_b L sin I" },
      ],
      mcqs: [
        ["EASY", "TAML level 6 multilateral junctions are", ["pressure-sealed", "open-hole", "uncemented", "single-bore"], "A", "Highest level.", "Multilateral"],
        ["EASY", "An extended-reach well typically has HD/TVD of more than", ["2", "0.5", "1", "10"], "A", "Definition.", "ERD"],
        ["MEDIUM", "HD = 10 km at TVD = 2.5 km gives a ratio of", ["4", "2.5", "0.25", "12.5"], "A", "10/2.5.", "ERD"],
        ["MEDIUM", "μ = 0.3, buoyed weight 25 lb/ft, 80° inclination over 5000 ft gives a drag of about", ["36.9 klbf", "6.5 klbf", "37.5 klbf", "125 klbf"], "A", "0.3 × 25 × 5000 × sin 80°.", "Drag"],
        ["HARD", "A 6 in slim hole instead of 8.5 in cuts cuttings volume by about", ["50%", "30%", "71%", "15%"], "A", "(6/8.5)² ≈ 0.50.", "Slim hole"],
        ["HARD", "Horizontal wells reduce water and gas coning because they", ["produce at lower drawdown", "raise drawdown", "remove the aquifer", "increase viscosity"], "A", "Spread inflow.", "Horizontal"],
      ],
    },
    "Managed pressure, underbalanced and intelligent drilling": {
      lesson: [
        { id: "mpd", type: "formula", label: "Bottomhole pressure in MPD", expression: "BHP = P_hyd + APL + SBP;  ECD = MW + APL/(0.052 TVD)" },
        { id: "txt", type: "text", heading: "Techniques", body: "Managed pressure drilling uses a rotating control device and surface choke to hold BHP nearly constant within narrow windows, adding surface backpressure when the pumps stop. Underbalanced drilling keeps BHP below pore pressure to cut formation damage and raise ROP, while producing during drilling. Intelligent drilling and completion combine LWD imaging and geosteering, wired pipe, and downhole interval-control valves and sensors." },
      ],
      mcqs: [
        ["EASY", "Managed pressure drilling aims to", ["keep bottomhole pressure nearly constant", "drill without mud", "maximise mud weight", "avoid casing"], "A", "Narrow windows.", "MPD"],
        ["EASY", "A key benefit of underbalanced drilling is", ["less formation damage", "no need for pressure control", "higher mud weight", "no rotating control device"], "A", "Fluids do not invade.", "UBD"],
        ["MEDIUM", "10 ppg mud with 300 psi annular friction at 10 000 ft gives an ECD of about", ["10.58 ppg", "10.3 ppg", "11 ppg", "10.03 ppg"], "A", "10 + 300/520.", "ECD"],
        ["MEDIUM", "When the pumps stop, holding the same BHP needs surface backpressure of", ["300 psi", "0", "520 psi", "150 psi"], "A", "Replace lost friction.", "MPD"],
        ["HARD", "Drilling 200 psi underbalanced against 5000 psi pore pressure at 10 000 ft needs an equivalent density of about", ["9.23 ppg", "9.62 ppg", "8.33 ppg", "10 ppg"], "A", "4800/520.", "UBD"],
        ["HARD", "In MPD and UBD, returns are diverted to the choke by a", ["rotating control device", "shale shaker", "mud motor", "liner hanger"], "A", "Seals around the rotating pipe.", "Equipment"],
      ],
    },
  },

  "Rock and Fluid Properties": {
    "Porosity, permeability and saturation": {
      lesson: [
        { id: "def", type: "formula", label: "Definitions", expression: "φ = V_p/V_b;  S_o + S_w + S_g = 1;  1 darcy ≈ 0.987 × 10⁻¹² m²" },
        { id: "kc", type: "formula", label: "Kozeny–Carman and Klinkenberg", expression: "k = φ³d²/[180(1 − φ)²];  k_g = k_L(1 + b/p̄)" },
        { id: "avg", type: "formula", label: "Layered averages", expression: "parallel (layers along flow): k = Σkᵢhᵢ/Σhᵢ;  series: k = ΣLᵢ/Σ(Lᵢ/kᵢ)" },
        { id: "note", type: "text", heading: "Porosity types", body: "Effective porosity counts only interconnected pores; total porosity includes isolated ones. Primary porosity forms with deposition; secondary comes from dissolution or fracturing." },
      ],
      mcqs: [
        ["EASY", "Effective porosity counts", ["interconnected pores only", "all pores", "isolated pores only", "grain volume"], "A", "Flow-relevant.", "Porosity"],
        ["EASY", "Fluid saturations in a pore space satisfy", ["S_o + S_w + S_g = 1", "S_o = S_w", "S_w = 1 always", "S_o + S_g = 1 always"], "A", "Fill the pores.", "Saturation"],
        ["MEDIUM", "A core 2.54 cm across and 5 cm long with 20 cm³ of grains has porosity of about", ["21%", "25%", "79%", "16%"], "A", "V_b = 25.3 cm³.", "Porosity"],
        ["MEDIUM", "Liquid permeability 50 mD with b = 1 atm at p̄ = 2 atm gives a gas permeability of", ["75 mD", "50 mD", "100 mD", "25 mD"], "A", "50 × 1.5.", "Klinkenberg"],
        ["HARD", "Kozeny–Carman with d = 100 μm and φ = 0.2 gives about", ["0.70 D", "7 D", "0.07 D", "70 D"], "A", "0.008 × 10⁻⁸/115.2 m².", "Kozeny–Carman"],
        ["HARD", "Beds of 100 mD (2 m) and 10 mD (3 m) in series give an average of about", ["15.6 mD", "46 mD", "55 mD", "31.6 mD"], "A", "5/(0.02 + 0.3).", "Averages"],
      ],
    },
    "Capillary pressure, wettability and relative permeability": {
      lesson: [
        { id: "pc", type: "formula", label: "Capillary pressure", expression: "P_c = 2σ cos θ/r;  height above free-water level h = P_c/(Δρ g);  Leverett J = (P_c/σ cos θ)√(k/φ)" },
        { id: "wet", type: "text", heading: "Wettability", body: "Contact angle below 90° (measured through water) means water-wet; above 90°, oil-wet. Craig's rules: in water-wet rock the k_ro = k_rw crossover lies above S_w = 0.5 and connate water is above 20–25%." },
        { id: "corey", type: "formula", label: "Corey relative permeability", expression: "S* = (S_w − S_wc)/(1 − S_wc − S_or);  k_rw = k_rw°S*^n_w;  k_ro = k_ro°(1 − S*)^n_o" },
      ],
      mcqs: [
        ["EASY", "A contact angle (through water) below 90° indicates", ["water-wet rock", "oil-wet rock", "neutral wettability always", "gas-wet rock"], "A", "Water spreads.", "Wettability"],
        ["EASY", "In water-wet rock, the relative-permeability crossover lies", ["above S_w = 0.5", "below S_w = 0.5", "at S_w = 0", "at S_w = 1"], "A", "Craig's rule.", "Wettability"],
        ["MEDIUM", "r = 10 μm, σ = 0.03 N/m and θ = 0 give a capillary pressure of", ["6 kPa", "0.6 kPa", "60 kPa", "3 kPa"], "A", "2 × 0.03/10⁻⁵.", "Capillary pressure"],
        ["MEDIUM", "With Δρ = 250 kg/m³, that P_c corresponds to a height above FWL of about", ["2.45 m", "24.5 m", "0.245 m", "6 m"], "A", "6000/(250 × 9.81).", "Saturation height"],
        ["HARD", "S_wc = 0.2, S_or = 0.2, S_w = 0.5, k_rw° = 0.3 and n_w = 2 give k_rw of", ["0.075", "0.15", "0.3", "0.0375"], "A", "0.3 × 0.5².", "Corey"],
        ["HARD", "With k_ro° = 0.8 and n_o = 2, k_ro there is", ["0.2", "0.4", "0.8", "0.1"], "A", "0.8 × 0.5².", "Corey"],
      ],
    },
    "Coring and core analysis": {
      lesson: [
        { id: "cor", type: "text", heading: "Coring", body: "Conventional coring with a core barrel; sidewall cores by percussion or rotary tools; pressure and sponge coring preserve fluids." },
        { id: "rca", type: "table", caption: "Core analysis", headers: ["Analysis", "Measures"], rows: [["Routine (RCA)", "Porosity (helium, Boyle's law), permeability (gas permeameter), saturations (Dean–Stark), grain density"], ["Special (SCAL)", "Capillary pressure, relative permeability, wettability, electrical properties"]] },
        { id: "f", type: "formula", label: "Helium porosimeter and gas permeameter", expression: "P₁V₁ = P₂(V₁ + V_c − V_g);  k = 2q₀p₀μL/[A(p₁² − p₂²)]" },
      ],
      mcqs: [
        ["EASY", "Dean–Stark extraction measures", ["fluid saturations", "permeability", "grain size", "wettability"], "A", "Distils water.", "RCA"],
        ["EASY", "A helium porosimeter finds grain volume using", ["Boyle's law", "Darcy's law", "Archie's law", "Stokes' law"], "A", "Gas expansion.", "RCA"],
        ["MEDIUM", "V₁ = 50 cm³ at 100 psia expands into a 40 cm³ cell holding a core, ending at 70 psia. The grain volume is about", ["18.6 cm³", "21.4 cm³", "40 cm³", "28.6 cm³"], "A", "90 − 5000/70.", "Porosimeter"],
        ["MEDIUM", "With bulk volume 25.3 cm³, the porosity is about", ["27%", "73%", "19%", "35%"], "A", "(25.3 − 18.6)/25.3.", "Porosity"],
        ["HARD", "q₀ = 1 cm³/s at 1 atm, μ = 0.018 cP, L = 5 cm, A = 5.07 cm², p₁ = 2 atm and p₂ = 1 atm give k of about", ["11.8 mD", "118 mD", "1.2 mD", "5.9 mD"], "A", "0.18/(5.07 × 3) D.", "Gas permeameter"],
        ["HARD", "Relative permeability and capillary pressure are measured in", ["special core analysis (SCAL)", "routine core analysis", "mud logging", "well testing only"], "A", "SCAL.", "SCAL"],
      ],
    },
    "Reservoir fluid PVT properties": {
      lesson: [
        { id: "defs", type: "table", caption: "PVT properties", headers: ["Property", "Meaning"], rows: [["B_o", "Reservoir bbl of oil per STB (> 1, dissolved gas)"], ["R_s", "Solution gas, scf/STB (constant above the bubble point)"], ["B_g", "Reservoir ft³ per scf of gas"], ["B_t", "Two-phase factor below the bubble point"], ["z", "Gas deviation factor"]] },
        { id: "f", type: "formula", label: "Relations", expression: "B_g = 0.02827 zT/p (ft³/scf, T in °R, p in psia);  ρ_g = pM/(zRT);  M = 28.97 γ_g;  B_t = B_o + (R_si − R_s)B_g/5.615" },
      ],
      mcqs: [
        ["EASY", "The oil formation volume factor exceeds 1 because", ["the reservoir oil holds dissolved gas and is hot", "oil shrinks at depth", "water is mixed in", "it is a gas"], "A", "Shrinks on production.", "B_o"],
        ["EASY", "Above the bubble point, solution GOR", ["stays constant", "rises with pressure", "falls with pressure", "is zero"], "A", "All gas dissolved.", "R_s"],
        ["MEDIUM", "p = 2000 psia, T = 640 °R and z = 0.85 give B_g of about", ["0.00769 ft³/scf", "0.0769 ft³/scf", "0.00077 ft³/scf", "0.0153 ft³/scf"], "A", "0.02827 × 0.85 × 640/2000.", "B_g"],
        ["MEDIUM", "Gas at 20 MPa, 373 K, M = 0.02 kg/mol and z = 0.9 has density of about", ["143 kg/m³", "129 kg/m³", "14.3 kg/m³", "160 kg/m³"], "A", "pM/(zRT).", "Density"],
        ["HARD", "B_o = 1.25, R_si = 600, R_s = 450 scf/STB and B_g = 0.0077 ft³/scf give B_t of about", ["1.46", "1.25", "2.1", "1.33"], "A", "1.25 + 150 × 0.0077/5.615.", "B_t"],
        ["HARD", "A gas of specific gravity 0.7 has a molar mass of about", ["20.3 g/mol", "28.97 g/mol", "16 g/mol", "41.4 g/mol"], "A", "0.7 × 28.97.", "Gas gravity"],
      ],
    },
    "Phase behaviour of hydrocarbon systems": {
      lesson: [
        { id: "pt", type: "text", heading: "Phase envelope", body: "A P–T diagram shows bubble-point and dew-point curves meeting at the critical point, with the cricondenbar (highest pressure) and cricondentherm (highest temperature) of the two-phase region." },
        { id: "types", type: "table", caption: "Reservoir fluid types", headers: ["Type", "Reservoir temperature"], rows: [["Black oil, volatile oil", "Below the critical temperature"], ["Retrograde gas condensate", "Between critical temperature and cricondentherm"], ["Wet gas", "Above cricondentherm; liquid forms at the separator"], ["Dry gas", "No liquid at reservoir or surface"]] },
        { id: "kay", type: "formula", label: "Kay's rule and flash", expression: "T_pc = Σyᵢ T_ci;  p_pc = Σyᵢ p_ci;  Rachford–Rice: Σ zᵢ(Kᵢ − 1)/[1 + V(Kᵢ − 1)] = 0" },
      ],
      mcqs: [
        ["EASY", "A retrograde gas-condensate reservoir is at a temperature", ["between the critical temperature and the cricondentherm", "below the critical temperature", "above the cricondentherm", "at the bubble point"], "A", "Liquid drops out on depletion.", "Fluid types"],
        ["EASY", "A dry gas", ["forms no liquid in the reservoir or at surface", "forms liquid at the separator", "is retrograde", "is black oil"], "A", "Definition.", "Fluid types"],
        ["MEDIUM", "80% C₁ (343 °R) and 20% C₂ (549.8 °R) give a pseudo-critical temperature of about", ["384 °R", "446 °R", "343 °R", "550 °R"], "A", "0.8 × 343 + 0.2 × 549.8.", "Kay's rule"],
        ["MEDIUM", "With p_c 667.8 and 707.8 psia, the pseudo-critical pressure is about", ["676 psia", "688 psia", "668 psia", "708 psia"], "A", "0.8 × 667.8 + 0.2 × 707.8.", "Kay's rule"],
        ["HARD", "z = (0.5, 0.5) with K = (3, 0.2) gives a vapour fraction of", ["0.375", "0.5", "0.625", "0.25"], "A", "Rachford–Rice.", "Flash"],
        ["HARD", "At 640 °R that mixture has a pseudo-reduced temperature of about", ["1.67", "1.16", "1.87", "0.6"], "A", "640/384.4.", "Corresponding states"],
      ],
    },
  },
};
