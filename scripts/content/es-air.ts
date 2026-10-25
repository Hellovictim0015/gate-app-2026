// ES · Air and Noise Pollution and Solid and Hazardous Waste Management topics not shared with other branches: lessons
// and practice MCQs (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const ES_AIR: Record<string, Record<string, TopicContent>> = {
  "Air Pollution": {
    "Atmospheric processes and indoor air pollution": {
      lesson: [
        { id: "proc", type: "text", heading: "Atmospheric processes", body: "Pollutants are transported by wind, diluted by turbulence, transformed chemically (SO₂ → sulphate, NOx → nitrate, VOCs → ozone and secondary organic aerosol) and removed by dry deposition onto surfaces and wet deposition (rainout within clouds, washout below them)." },
        { id: "dep", type: "formula", label: "Dry deposition", expression: "flux F = v_d × C  (v_d = deposition velocity)" },
        { id: "indoor", type: "table", caption: "Indoor pollutants", headers: ["Pollutant", "Source"], rows: [["PM₂.₅, CO", "Biomass and coal chulhas, smoking"], ["Formaldehyde", "Pressed-wood furniture, adhesives"], ["Radon", "Soil gas, building stone"], ["VOCs", "Paints, cleaners"], ["Bioaerosols", "Damp, mould, HVAC systems"]] },
        { id: "box", type: "formula", label: "Well-mixed room", expression: "steady C = C_out + S/Q;  Q = ACH × V;  decay after source stops C/C₀ = e^(−ACH·t)" },
      ],
      mcqs: [
        ["EASY", "Removal of pollutants by falling raindrops below the cloud is", ["washout", "rainout", "dry deposition", "fumigation"], "A", "Below-cloud scavenging.", "Deposition"],
        ["EASY", "Radon indoors comes mainly from", ["soil gas", "gas stoves", "carpets", "printers"], "A", "Radioactive decay of uranium in soil.", "Indoor"],
        ["MEDIUM", "The leading indoor air pollutant in rural Indian kitchens using biomass is", ["PM₂.₅", "radon", "ozone", "asbestos"], "A", "Incomplete combustion.", "Indoor"],
        ["MEDIUM", "With v_d = 0.5 cm/s and C = 50 µg/m³, the dry deposition flux is", ["0.25 µg/m²·s", "25 µg/m²·s", "2.5 µg/m²·s", "0.025 µg/m²·s"], "A", "0.005 m/s × 50.", "Deposition"],
        ["HARD", "A 50 m³ room at 0.5 air changes per hour with a 5 mg/h formaldehyde source has a steady excess concentration of", ["0.2 mg/m³", "0.1 mg/m³", "2.5 mg/m³", "0.05 mg/m³"], "A", "5/(0.5 × 50).", "Box model"],
        ["HARD", "After the source stops, the fraction left after 4 h at 0.5 ACH is about", ["0.14", "0.50", "0.37", "0.02"], "A", "e^(−2).", "Box model"],
      ],
    },
    "Air quality standards, health and visibility effects": {
      lesson: [
        { id: "naaqs", type: "table", caption: "Indian NAAQS 2009 (industrial/residential areas)", headers: ["Pollutant", "Annual", "24-hour (or as stated)"], rows: [["PM₁₀", "60 µg/m³", "100 µg/m³"], ["PM₂.₅", "40 µg/m³", "60 µg/m³"], ["SO₂", "50 µg/m³", "80 µg/m³"], ["NO₂", "40 µg/m³", "80 µg/m³"], ["O₃", "—", "100 µg/m³ (8 h), 180 µg/m³ (1 h)"], ["CO", "—", "2 mg/m³ (8 h), 4 mg/m³ (1 h)"], ["Lead", "0.5 µg/m³", "1.0 µg/m³"], ["Benzene", "5 µg/m³", "—"]] },
        { id: "aqi", type: "formula", label: "AQI sub-index", expression: "I = I_lo + (I_hi − I_lo)(C − B_lo)/(B_hi − B_lo);  overall AQI = worst sub-index (India: 0–50 good … 401–500 severe)" },
        { id: "vis", type: "formula", label: "Visibility (Koschmieder)", expression: "L_v = 3.912/b_ext  (b_ext = extinction coefficient by particles and gases)" },
        { id: "h", type: "text", heading: "Health effects", body: "Fine particles penetrate deep into the lungs and bloodstream, causing respiratory and cardiovascular disease. CO binds haemoglobin about 200–250 times more strongly than oxygen, forming carboxyhaemoglobin. SO₂ and NO₂ irritate airways; ozone damages lung tissue and crops." },
      ],
      mcqs: [
        ["EASY", "The Indian 24-hour standard for PM₂.₅ is", ["60 µg/m³", "100 µg/m³", "40 µg/m³", "25 µg/m³"], "A", "NAAQS 2009.", "Standards"],
        ["EASY", "CO is toxic because it", ["binds haemoglobin far more strongly than oxygen", "dissolves lung tissue", "causes acid rain", "depletes ozone"], "A", "Forms COHb.", "Health"],
        ["MEDIUM", "The overall AQI reported is", ["the highest pollutant sub-index", "the average of all sub-indices", "the PM₁₀ index always", "the sum of sub-indices"], "A", "Worst pollutant.", "AQI"],
        ["MEDIUM", "An extinction coefficient of 0.39 km⁻¹ gives a visual range of about", ["10 km", "3.9 km", "1.5 km", "39 km"], "A", "3.912/0.39.", "Visibility"],
        ["HARD", "With PM₂.₅ breakpoints 61–90 µg/m³ mapping to AQI 101–200, a 24-h PM₂.₅ of 75 µg/m³ has a sub-index of about", ["149", "125", "175", "75"], "A", "101 + 99 × 14/29.", "AQI"],
        ["HARD", "Doubling the extinction coefficient makes the visual range", ["half", "double", "quarter", "unchanged"], "A", "Inverse relation.", "Visibility"],
      ],
    },
  },

  "Particulate Pollutants": {
    "Settling chambers and cyclones": {
      lesson: [
        { id: "stokes", type: "formula", label: "Stokes settling", expression: "v_t = g d² ρ_p/(18µ)  (Re < 1)" },
        { id: "gsc", type: "formula", label: "Gravity settling chamber (laminar)", expression: "η = v_t L W/Q;  smallest particle removed fully d_min = √(18µQ/(gρ_pLW))" },
        { id: "cyc", type: "formula", label: "Cyclone (Lapple)", expression: "d₅₀ = √(9µW/(2πN_eV_iρ_p));  η(d) = 1/(1 + (d₅₀/d)²)" },
        { id: "use", type: "callout", variant: "note", body: "Settling chambers catch only coarse particles (> 50 µm) and serve as pre-cleaners; cyclones are cheap and robust for particles above about 10 µm." },
      ],
      mcqs: [
        ["EASY", "Settling chambers are effective mainly for", ["coarse particles above about 50 µm", "sub-micron particles", "gases", "vapours"], "A", "Gravity only.", "Settling chamber"],
        ["EASY", "In Stokes' law, terminal velocity varies with particle diameter as", ["d²", "d", "√d", "1/d"], "A", "v_t ∝ d².", "Stokes"],
        ["MEDIUM", "A 50 µm particle of density 2000 kg/m³ in air (µ = 1.8 × 10⁻⁵ Pa·s) settles at about", ["0.15 m/s", "1.5 m/s", "0.015 m/s", "0.5 m/s"], "A", "9.81 × 2.5 × 10⁻⁹ × 2000/(3.24 × 10⁻⁴).", "Stokes"],
        ["MEDIUM", "In a chamber 5 m long and 2 m wide treating 2 m³/s, that particle's removal efficiency is about", ["76%", "100%", "38%", "15%"], "A", "0.151 × 10/2.", "Settling chamber"],
        ["HARD", "A cyclone with W = 0.25 m, N_e = 5, V_i = 15 m/s and ρ_p = 1500 kg/m³ has a cut diameter of about", ["7.6 µm", "2.4 µm", "24 µm", "0.76 µm"], "A", "√(9µW/(2πN_eV_iρ_p)).", "Cyclone"],
        ["HARD", "Its collection efficiency for 10 µm particles is about", ["64%", "50%", "90%", "36%"], "A", "1/(1 + 0.757²).", "Cyclone"],
      ],
    },
    "Wet scrubbers and fabric filters": {
      lesson: [
        { id: "ff", type: "formula", label: "Fabric filter (baghouse)", expression: "air-to-cloth ratio = Q/A_cloth (m/min);  bag area = πDL;  cleaning by shaker, reverse air or pulse jet" },
        { id: "sc", type: "text", heading: "Wet scrubbers", body: "Spray towers, packed beds and venturi scrubbers capture particles by impaction on droplets and can absorb gases at the same time. Venturi scrubbers reach high efficiency for fine particles at the cost of high pressure drop, and produce a wastewater sludge." },
        { id: "series", type: "formula", label: "Devices in series", expression: "overall penetration = Π(1 − η_i);  η_overall = 1 − Π(1 − η_i)" },
        { id: "tip", type: "callout", variant: "tip", body: "Baghouses exceed 99% efficiency even for fine dust but suffer at high temperatures and with sticky or moist gases; scrubbers suit hot, moist or explosive dusts." },
      ],
      mcqs: [
        ["EASY", "A pulse-jet baghouse cleans its bags by", ["short bursts of compressed air", "washing with water", "burning the dust", "electric fields"], "A", "Reverse pulse.", "Fabric filter"],
        ["EASY", "Venturi scrubbers achieve high efficiency at the cost of", ["high pressure drop", "low water use", "dry residue only", "low capital cost only"], "A", "High throat velocity.", "Scrubbers"],
        ["MEDIUM", "Treating 10 m³/s at an air-to-cloth ratio of 1.5 m/min needs cloth area of", ["400 m²", "6.7 m²", "900 m²", "150 m²"], "A", "600/1.5.", "Fabric filter"],
        ["MEDIUM", "With bags 0.2 m in diameter and 5 m long, that baghouse needs about", ["128 bags", "64 bags", "400 bags", "32 bags"], "A", "400/(π × 0.2 × 5).", "Fabric filter"],
        ["HARD", "A cyclone (90%) followed by a scrubber (95%) gives an overall efficiency of", ["99.5%", "92.5%", "85.5%", "95%"], "A", "1 − 0.1 × 0.05.", "Series"],
        ["HARD", "With an inlet of 5000 mg/m³, that train emits about", ["25 mg/m³", "250 mg/m³", "50 mg/m³", "2.5 mg/m³"], "A", "5000 × 0.005.", "Series"],
      ],
    },
    "Electrostatic precipitators": {
      lesson: [
        { id: "da", type: "formula", label: "Deutsch–Anderson equation", expression: "η = 1 − exp(−wA/Q)  (w = migration velocity, A = collecting plate area, Q = gas flow)" },
        { id: "how", type: "text", heading: "How an ESP works", body: "A high negative voltage on discharge electrodes creates a corona that charges particles; they migrate to earthed collecting plates and are removed by rapping into hoppers. ESPs handle huge gas volumes at low pressure drop and exceed 99% efficiency, which is why coal power plants use them." },
        { id: "res", type: "callout", variant: "note", body: "Dust resistivity of about 10⁴–10¹⁰ Ω·cm suits ESPs. High-resistivity ash (low-sulphur coal) causes back corona; SO₃ or moisture conditioning lowers it." },
      ],
      mcqs: [
        ["EASY", "In an ESP, particles are collected on", ["earthed collecting plates", "discharge wires", "fabric bags", "water droplets"], "A", "Migrate to plates.", "Principle"],
        ["EASY", "A major advantage of ESPs is", ["low pressure drop at very high gas flows", "removing gases like SO₂", "very low capital cost", "no electricity use"], "A", "Low fan power.", "Principle"],
        ["MEDIUM", "Very high dust resistivity in an ESP leads to", ["back corona", "higher efficiency", "lower voltage needs", "no charging"], "A", "Charge builds on the layer.", "Resistivity"],
        ["MEDIUM", "An ESP with w = 0.1 m/s, A = 5000 m² and Q = 200 m³/s has an efficiency of about", ["91.8%", "99.3%", "75%", "60%"], "A", "1 − e^(−2.5).", "Deutsch–Anderson"],
        ["HARD", "Doubling the plate area of that ESP raises its efficiency to about", ["99.3%", "100%", "95%", "98.0%"], "A", "1 − e^(−5).", "Deutsch–Anderson"],
        ["HARD", "For 99% efficiency at Q = 200 m³/s and w = 0.1 m/s, the plate area needed is about", ["9200 m²", "4600 m²", "2000 m²", "20 000 m²"], "A", "200 ln 100/0.1.", "Deutsch–Anderson"],
      ],
    },
  },

  "Gaseous Pollutants": {
    "Control of SOx, NOx, CO and hydrocarbons": {
      lesson: [
        { id: "fgd", type: "formula", label: "Wet limestone FGD", expression: "CaCO₃ + SO₂ + ½O₂ + 2H₂O → CaSO₄·2H₂O + CO₂  (100 g CaCO₃ and 172 g gypsum per 64 g SO₂)" },
        { id: "nox", type: "table", caption: "NOx control", headers: ["Method", "Principle"], rows: [["Low-NOx burners, staged air, flue-gas recirculation", "Lower peak flame temperature and O₂ (less thermal NOx)"], ["SCR", "4NO + 4NH₃ + O₂ → 4N₂ + 6H₂O over V₂O₅–TiO₂ at 300–400 °C"], ["SNCR", "Urea or NH₃ injected at 900–1100 °C, no catalyst"]] },
        { id: "voc", type: "text", heading: "CO and hydrocarbons", body: "CO and VOCs are destroyed by thermal or catalytic oxidation (time, temperature, turbulence) or flares; VOCs can also be recovered by adsorption on activated carbon or condensation, or degraded in biofilters." },
        { id: "s", type: "formula", label: "SO₂ from fuel sulphur", expression: "SO₂ = 2 × mass of S burned  (64/32)" },
      ],
      mcqs: [
        ["EASY", "The by-product of wet limestone flue-gas desulphurisation is", ["gypsum", "ammonium nitrate", "fly ash", "sulphuric acid only"], "A", "CaSO₄·2H₂O.", "FGD"],
        ["EASY", "SCR reduces NOx using", ["ammonia over a catalyst", "limestone slurry", "activated carbon", "chlorine"], "A", "Selective catalytic reduction.", "NOx"],
        ["MEDIUM", "Low-NOx burners mainly cut", ["thermal NOx by lowering peak flame temperature", "fuel sulphur", "CO₂", "particulates"], "A", "Zeldovich mechanism.", "NOx"],
        ["MEDIUM", "Burning 1000 t/d of coal with 1% sulphur releases SO₂ of", ["20 t/d", "10 t/d", "1 t/d", "64 t/d"], "A", "10 t S × 2.", "SO₂"],
        ["HARD", "Capturing 18 t/d of SO₂ stoichiometrically needs limestone of about", ["28 t/d", "18 t/d", "11.5 t/d", "48 t/d"], "A", "18 × 100/64.", "FGD"],
        ["HARD", "Reducing 30 kg/h of NO (M = 30) by SCR at 1 : 1 molar NH₃ needs ammonia of", ["17 kg/h", "30 kg/h", "8.5 kg/h", "34 kg/h"], "A", "1 kmol/h × 17.", "SCR"],
      ],
    },
    "Vehicular emission control": {
      lesson: [
        { id: "twc", type: "text", heading: "Petrol vehicles", body: "A three-way catalytic converter (Pt, Pd, Rh) oxidises CO and HC to CO₂ and H₂O and reduces NOx to N₂. It works only in a narrow window near the stoichiometric air–fuel ratio (≈ 14.7 : 1, λ = 1), held by an oxygen sensor and closed-loop fuel injection. Evaporative emissions are captured in a charcoal canister." },
        { id: "dsl", type: "table", caption: "Diesel after-treatment", headers: ["Device", "Removes"], rows: [["Diesel oxidation catalyst (DOC)", "CO, HC, soluble organics"], ["Diesel particulate filter (DPF)", "Soot (regenerated by burning)"], ["SCR with urea (DEF)", "NOx"], ["EGR", "NOx (lower combustion temperature)"]] },
        { id: "bs", type: "callout", variant: "note", body: "India moved from BS-IV directly to BS-VI in April 2020, with fuel sulphur cut to 10 ppm so that catalysts and DPFs work." },
        { id: "ef", type: "formula", label: "Fleet emissions", expression: "E = vehicles × km per vehicle × emission factor (g/km)" },
      ],
      mcqs: [
        ["EASY", "A three-way catalyst controls CO, HC and", ["NOx", "SO₂", "CO₂", "lead"], "A", "Three pollutants.", "Catalytic converter"],
        ["EASY", "Soot from diesel engines is trapped by a", ["diesel particulate filter", "charcoal canister", "three-way catalyst", "oxygen sensor"], "A", "DPF.", "Diesel"],
        ["MEDIUM", "A three-way catalyst needs the engine to run near", ["the stoichiometric air–fuel ratio", "very lean mixtures", "very rich mixtures", "any ratio"], "A", "λ ≈ 1.", "Catalytic converter"],
        ["MEDIUM", "BS-VI fuel has a sulphur limit of", ["10 ppm", "50 ppm", "350 ppm", "500 ppm"], "A", "Protects after-treatment.", "Norms"],
        ["HARD", "A car emitting 0.5 g/km of CO and driven 15 000 km/yr emits about", ["7.5 kg CO/yr", "75 kg CO/yr", "0.75 kg CO/yr", "30 kg CO/yr"], "A", "0.5 × 15 000 g.", "Emission factor"],
        ["HARD", "A fleet of 10⁶ vehicles, each running 30 km/day at 0.1 g/km NOx, emits about", ["3 t NOx/day", "30 t NOx/day", "0.3 t NOx/day", "300 t NOx/day"], "A", "3 × 10⁶ g.", "Fleet emissions"],
      ],
    },
  },

  "Air Quality Management": {
    "Emission sources and inventories": {
      lesson: [
        { id: "src", type: "table", caption: "Source types", headers: ["Type", "Example"], rows: [["Point", "Power-plant stack"], ["Line", "Highway traffic"], ["Area", "Residential cooking, brick kilns spread over a city"], ["Mobile", "Vehicles, ships, aircraft"], ["Natural", "Dust storms, volcanoes, forest fires"]] },
        { id: "ef", type: "formula", label: "Emission estimate", expression: "E = A × EF × (1 − ER/100)  (A = activity rate, EF = emission factor, ER = control efficiency %)" },
        { id: "inv", type: "text", heading: "Inventories and apportionment", body: "Bottom-up inventories add up activity × emission factor for every source; top-down estimates use fuel sales or satellite data. Receptor models such as chemical mass balance (CMB) and positive matrix factorisation (PMF) work back from measured composition to source shares." },
      ],
      mcqs: [
        ["EASY", "A highway is treated in dispersion modelling as a", ["line source", "point source", "area source", "volume source only"], "A", "Emissions along a line.", "Sources"],
        ["EASY", "Emissions in an inventory are estimated as activity times", ["emission factor", "wind speed", "population", "stack height"], "A", "E = A × EF.", "Inventories"],
        ["MEDIUM", "Positive matrix factorisation is a", ["receptor model for source apportionment", "dispersion model", "control device", "monitoring instrument"], "A", "Works from measured composition.", "Apportionment"],
        ["MEDIUM", "Burning 100 t/d of fuel oil with 2% sulphur releases SO₂ of", ["4 t/d", "2 t/d", "8 t/d", "1 t/d"], "A", "2 t S × 2.", "Emission estimate"],
        ["HARD", "A plant burning 10⁶ t/yr of coal with a PM emission factor of 10 kg/t and a 99% ESP emits", ["100 t PM/yr", "10 000 t PM/yr", "1000 t PM/yr", "10 t PM/yr"], "A", "10⁶ × 10 × 0.01 kg.", "Emission estimate"],
        ["HARD", "Raising that ESP's efficiency from 99% to 99.5% cuts PM emission by", ["half", "0.5%", "a quarter", "nothing"], "A", "Penetration 1% → 0.5%.", "Control efficiency"],
      ],
    },
    "Atmospheric stability, inversions and mixing height": {
      lesson: [
        { id: "lr", type: "formula", label: "Lapse rates", expression: "dry adiabatic Γ_d ≈ 9.8 °C/km;  ELR > Γ_d: unstable (superadiabatic);  ELR < Γ_d: stable;  temperature rising with height: inversion" },
        { id: "plume", type: "table", caption: "Plume shapes", headers: ["Plume", "Condition"], rows: [["Looping", "Strongly unstable (sunny day)"], ["Coning", "Neutral or slightly stable"], ["Fanning", "Stable inversion at stack level"], ["Lofting", "Inversion below, unstable above"], ["Fumigation", "Unstable below, inversion above (morning)"], ["Trapping", "Inversions above and below"]] },
        { id: "mh", type: "formula", label: "Mixing height and ventilation", expression: "mixing height: where the dry adiabat from the maximum surface temperature meets the ambient profile;  ventilation coefficient = mixing height × mean wind speed" },
        { id: "pas", type: "callout", variant: "note", body: "Pasquill classes run from A (very unstable) to F (stable); radiation inversions form on clear, calm nights, subsidence inversions under high-pressure systems." },
      ],
      mcqs: [
        ["EASY", "The dry adiabatic lapse rate is about", ["9.8 °C per km", "6.5 °C per km", "1 °C per km", "98 °C per km"], "A", "g/c_p.", "Lapse rate"],
        ["EASY", "A fanning plume indicates", ["a stable atmosphere", "strong instability", "neutral conditions", "fumigation"], "A", "Little vertical mixing.", "Plumes"],
        ["MEDIUM", "When the environmental lapse rate exceeds the dry adiabatic rate, the atmosphere is", ["unstable", "stable", "neutral", "an inversion"], "A", "Superadiabatic.", "Stability"],
        ["MEDIUM", "Fumigation brings high ground-level concentrations when", ["a morning inversion breaks up from below", "the night is clear and calm", "winds are very strong", "it rains"], "A", "Pollutants mixed down.", "Plumes"],
        ["HARD", "Ambient air cools at 5 °C/km from 28 °C at the ground; the maximum surface temperature is 32 °C. The mixing height is about", ["830 m", "410 m", "1600 m", "4000 m"], "A", "32 − 9.8z = 28 − 5z → z = 4/4.8 km.", "Mixing height"],
        ["HARD", "With a mean wind of 4 m/s through that layer, the ventilation coefficient is about", ["3300 m²/s", "830 m²/s", "210 m²/s", "6600 m²/s"], "A", "833 × 4.", "Ventilation"],
      ],
    },
    "Gaussian plume dispersion modelling": {
      lesson: [
        { id: "eq", type: "formula", label: "Gaussian plume (with ground reflection)", expression: "C = Q/(2πuσ_yσ_z) · exp(−y²/2σ_y²) · [exp(−(z − H)²/2σ_z²) + exp(−(z + H)²/2σ_z²)]" },
        { id: "glc", type: "formula", label: "Ground-level centreline", expression: "C(x, 0, 0) = Q/(πuσ_yσ_z) · exp(−H²/2σ_z²);  maximum roughly where σ_z = H/√2" },
        { id: "h", type: "text", heading: "Inputs", body: "H is the effective stack height (physical height plus plume rise, from Holland or Briggs formulas). σ_y and σ_z grow with downwind distance and depend on the Pasquill stability class. Wind speed at stack height follows the power law u = u₁₀(z/10)^p." },
      ],
      mcqs: [
        ["EASY", "In the Gaussian plume model, ground-level concentration varies with wind speed as", ["1/u", "u", "u²", "independent of u"], "A", "More dilution.", "Gaussian"],
        ["EASY", "The effective stack height equals the physical height plus", ["plume rise", "mixing height", "σ_z", "the building height"], "A", "H = h_s + Δh.", "Stack height"],
        ["MEDIUM", "For a given σ_y/σ_z ratio, the maximum ground-level concentration occurs roughly where σ_z equals", ["H/√2", "H", "2H", "H/4"], "A", "Setting dC/dσ_z = 0.", "Maximum"],
        ["MEDIUM", "With p = 0.25, the wind speed at 100 m compared with that at 10 m is about", ["1.78 times", "10 times", "2.5 times", "1.25 times"], "A", "10^0.25.", "Wind profile"],
        ["HARD", "Q = 100 g/s, u = 5 m/s, σ_y = 100 m, σ_z = 50 m and H = 100 m give a ground-level centreline concentration of about", ["172 µg/m³", "1273 µg/m³", "86 µg/m³", "17 µg/m³"], "A", "100/(π × 5 × 100 × 50) × e^(−2).", "Gaussian"],
        ["HARD", "For the same Q, u and σ values but a ground-level source (H = 0), the centreline concentration is about", ["1270 µg/m³", "172 µg/m³", "640 µg/m³", "2550 µg/m³"], "A", "Q/(πuσ_yσ_z).", "Gaussian"],
      ],
    },
  },

  "Noise Pollution": {
    "Noise indices: Leq and Ldn": {
      lesson: [
        { id: "leq", type: "formula", label: "Equivalent level", expression: "L_eq = 10 log₁₀[(1/T)Σtᵢ10^(Lᵢ/10)];  adding equal sources: +3 dB per doubling" },
        { id: "ldn", type: "formula", label: "Day–night level", expression: "L_dn = 10 log₁₀[(15 × 10^(L_d/10) + 9 × 10^((L_n + 10)/10))/24]  (10 dB night penalty, 22:00–07:00)" },
        { id: "stat", type: "formula", label: "Statistical indices", expression: "L₁₀, L₅₀, L₉₀ (exceeded 10, 50, 90% of time);  noise climate = L₁₀ − L₉₀;  TNI = 4(L₁₀ − L₉₀) + L₉₀ − 30;  L_NP = L_eq + (L₁₀ − L₉₀)" },
        { id: "std", type: "table", caption: "CPCB ambient noise standards, dB(A) Leq", headers: ["Zone", "Day", "Night"], rows: [["Industrial", "75", "70"], ["Commercial", "65", "55"], ["Residential", "55", "45"], ["Silence", "50", "40"]] },
      ],
      mcqs: [
        ["EASY", "L₉₀ represents the", ["background noise level", "peak noise level", "average of maxima", "night penalty"], "A", "Exceeded 90% of the time.", "Indices"],
        ["EASY", "The CPCB night-time limit in a residential area is", ["45 dB(A)", "55 dB(A)", "70 dB(A)", "40 dB(A)"], "A", "Day 55, night 45.", "Standards"],
        ["MEDIUM", "Two machines of 80 dB each together produce about", ["83 dB", "160 dB", "86 dB", "80 dB"], "A", "80 + 10 log 2.", "Addition"],
        ["MEDIUM", "4 h at 80 dB and 4 h at 70 dB give an 8-hour L_eq of about", ["77.4 dB", "75 dB", "80 dB", "73.5 dB"], "A", "10 log((10⁸ + 10⁷)/2).", "L_eq"],
        ["HARD", "With L_d = 60 dB(A) and L_n = 50 dB(A), L_dn is", ["60 dB(A)", "55 dB(A)", "63 dB(A)", "57 dB(A)"], "A", "(15 × 10⁶ + 9 × 10⁶)/24 = 10⁶.", "L_dn"],
        ["HARD", "With L₁₀ = 75 and L₉₀ = 60 dB(A), the traffic noise index is", ["90", "75", "45", "120"], "A", "4 × 15 + 60 − 30.", "TNI"],
      ],
    },
  },

  "Solid and Hazardous Waste Management": {
    "Integrated solid waste management and Indian rules": {
      lesson: [
        { id: "hier", type: "text", heading: "Waste hierarchy", body: "Integrated solid waste management combines source reduction, reuse, recycling, composting and energy recovery, with sanitary landfilling only for residues. Planning follows the waste from generation and segregation through storage, collection, transfer and transport to processing and disposal." },
        { id: "rules", type: "table", caption: "Indian waste rules", headers: ["Rules", "Key points"], rows: [["Solid Waste Management Rules 2016", "Three-way segregation (wet, dry, domestic hazardous); user fees; bulk generators process wet waste"], ["Plastic Waste Management Rules 2016 (amended)", "EPR; listed single-use items banned from July 2022; carry bags ≥ 120 µm"], ["Bio-Medical Waste Management Rules 2016", "Colour-coded segregation, common treatment facilities"], ["Hazardous and Other Wastes Rules 2016", "Authorisation, manifests, TSDFs"], ["E-Waste (Management) Rules 2022", "EPR targets for producers"], ["Construction and Demolition Waste Rules 2016", "Segregation and recycled aggregates"]] },
        { id: "gen", type: "formula", label: "Generation and collection", expression: "waste (t/d) = per-capita rate × population;  vehicles = daily waste/(payload × trips per vehicle)" },
      ],
      mcqs: [
        ["EASY", "The SWM Rules 2016 require segregation at source into", ["wet, dry and domestic hazardous waste", "paper and plastic only", "metal and glass only", "no categories"], "A", "Three streams.", "Rules"],
        ["EASY", "The least preferred option in the waste hierarchy is", ["landfilling", "source reduction", "reuse", "recycling"], "A", "Bottom of hierarchy.", "Hierarchy"],
        ["MEDIUM", "Under the amended Plastic Waste Management Rules, carry bags must be at least", ["120 µm thick", "50 µm thick", "20 µm thick", "75 µm thick from 1990"], "A", "From 31 Dec 2022.", "Rules"],
        ["MEDIUM", "Extended producer responsibility makes", ["producers responsible for their products after use", "municipalities pay all costs", "consumers burn waste", "landfills accept all waste"], "A", "EPR.", "Policy"],
        ["HARD", "A city of 10 lakh people generating 0.45 kg/person·day produces", ["450 t/d", "45 t/d", "4500 t/d", "0.45 t/d"], "A", "0.45 × 10⁶ kg.", "Generation"],
        ["HARD", "Trucks carrying 6 t and making 3 trips a day are needed for that waste in a number of", ["25", "75", "8", "150"], "A", "450/18.", "Collection"],
      ],
    },
  },

  "Municipal Solid Wastes": {
    "Composting and anaerobic digestion": {
      lesson: [
        { id: "comp", type: "table", caption: "Composting conditions", headers: ["Parameter", "Optimum"], rows: [["C:N ratio", "25–30"], ["Moisture", "50–60%"], ["Temperature", "55–65 °C (thermophilic; kills pathogens)"], ["Oxygen", "Aerobic; turning or forced air"]] },
        { id: "meth", type: "text", heading: "Methods", body: "Windrows are turned periodically; aerated static piles use blowers; in-vessel systems control conditions closely; vermicomposting uses earthworms below 35 °C. Anaerobic digestion of wet waste yields biogas (55–65% CH₄) and digestate." },
        { id: "mix", type: "formula", label: "Blending for C:N", expression: "C:N of mix = (C₁m₁ + C₂m₂)/(N₁m₁ + N₂m₂)" },
        { id: "ch4", type: "formula", label: "Biogas energy", expression: "CH₄ lower heating value ≈ 35.8 MJ/m³;  power = CH₄ volume × LHV × efficiency" },
      ],
      mcqs: [
        ["EASY", "The optimum C:N ratio for composting is about", ["25–30", "5–10", "60–80", "100"], "A", "Balanced growth.", "Composting"],
        ["EASY", "Vermicomposting uses", ["earthworms", "methanogens", "fungi only", "algae"], "A", "Worm castings.", "Methods"],
        ["MEDIUM", "Pathogens in compost are destroyed mainly by", ["thermophilic temperatures of 55–65 °C", "freezing", "adding water", "low oxygen"], "A", "Heat.", "Composting"],
        ["MEDIUM", "Biogas from anaerobic digestion contains methane of about", ["55–65%", "5–10%", "95–100%", "20–30%"], "A", "Rest mostly CO₂.", "Digestion"],
        ["HARD", "Food waste (C 40%, N 2.67%) is mixed with leaves (C 48%, N 0.8%) for C:N = 30. Leaves needed per kg of food waste (dry) are about", ["1.67 kg", "0.6 kg", "3 kg", "1 kg"], "A", "0.40 + 0.48y = 30(0.0267 + 0.008y).", "Blending"],
        ["HARD", "Digesting 50 t/d of waste at 100 m³ biogas/t and 60% CH₄ gives thermal power of about", ["1.24 MW", "12.4 MW", "0.44 MW", "3.0 MW"], "A", "3000 m³ × 35.8 MJ/86 400 s.", "Biogas energy"],
      ],
    },
    "Waste-to-energy technologies": {
      lesson: [
        { id: "tech", type: "table", caption: "Thermal technologies", headers: ["Process", "Oxygen", "Products"], rows: [["Incineration (mass burn, RDF)", "Excess air", "Heat, flue gas, ash"], ["Gasification", "Partial (sub-stoichiometric)", "Syngas (CO + H₂)"], ["Pyrolysis", "None", "Oil, char, gas"], ["Plasma arc", "Controlled", "Syngas, vitrified slag"]] },
        { id: "dul", type: "formula", label: "Dulong's formula", expression: "HHV (kJ/kg) = 337C + 1419(H − O/8) + 93S  (C, H, O, S in mass %)" },
        { id: "india", type: "text", heading: "Indian context", body: "Indian MSW has high moisture and inert content and a low calorific value (often 6–10 MJ/kg), so mass-burn incineration struggles without segregation; refuse-derived fuel from the dry fraction is preferred. Dioxins are controlled by burning above 850 °C for at least 2 s, rapid quenching and activated-carbon injection." },
      ],
      mcqs: [
        ["EASY", "Pyrolysis is thermal decomposition in", ["the absence of oxygen", "excess air", "water", "pure oxygen"], "A", "No combustion.", "Technologies"],
        ["EASY", "Gasification produces mainly", ["syngas (CO and H₂)", "pure CO₂", "compost", "leachate"], "A", "Partial oxidation.", "Technologies"],
        ["MEDIUM", "Indian MSW is hard to incinerate mainly because of its", ["high moisture and low calorific value", "very high plastic content", "high calorific value", "low density"], "A", "Wet organic fraction.", "Indian context"],
        ["MEDIUM", "To limit dioxins, incinerator gases should stay above 850 °C for at least", ["2 s", "0.1 s", "20 min", "2 h"], "A", "Time–temperature rule.", "Emissions"],
        ["HARD", "Waste with C 50%, H 6%, O 32% and S 0.5% has a Dulong HHV of about", ["19.7 MJ/kg", "16.9 MJ/kg", "25.4 MJ/kg", "8.5 MJ/kg"], "A", "16 850 + 2838 + 46.5 kJ/kg.", "Calorific value"],
        ["HARD", "Burning 500 t/d of RDF at 8 MJ/kg with 22% electrical efficiency gives about", ["10 MW", "46 MW", "4.4 MW", "100 MW"], "A", "46.3 MW thermal × 0.22.", "Energy"],
      ],
    },
    "Landfill design and leachate": {
      lesson: [
        { id: "liner", type: "text", heading: "Engineered landfill", body: "A sanitary landfill has a composite liner (1.5 mm HDPE over 0.9 m compacted clay with k ≤ 10⁻⁹ m/s), a leachate collection layer, daily cover, a gas collection system and a final cover. Landfill gas is about 50–55% CH₄ and 40–45% CO₂." },
        { id: "vol", type: "formula", label: "Capacity", expression: "volume = (waste per year × life)/compacted density × (1 + cover fraction)" },
        { id: "wb", type: "formula", label: "Leachate water balance", expression: "percolation = P − runoff − ET − Δstorage;  leakage through liner q = k i A, i = (h + d)/d" },
        { id: "age", type: "callout", variant: "note", body: "Young leachate has BOD/COD > 0.5 (acid phase); old, methanogenic leachate has BOD/COD < 0.1 and is hard to treat biologically." },
      ],
      mcqs: [
        ["EASY", "The main components of landfill gas are", ["methane and carbon dioxide", "oxygen and nitrogen", "hydrogen and helium", "SO₂ and NOx"], "A", "≈ 50 : 45.", "Landfill gas"],
        ["EASY", "The compacted clay liner of a landfill should have permeability of at most about", ["10⁻⁹ m/s", "10⁻⁴ m/s", "10⁻² m/s", "1 m/s"], "A", "Very low.", "Liner"],
        ["MEDIUM", "Old, stabilised landfill leachate typically has a BOD/COD ratio of", ["below 0.1", "above 0.5", "exactly 1", "above 2"], "A", "Refractory organics.", "Leachate"],
        ["MEDIUM", "With 1200 mm rain, 20% runoff and 600 mm ET, percolation through a 10 ha landfill is about", ["36 000 m³/yr", "60 000 m³/yr", "120 000 m³/yr", "3600 m³/yr"], "A", "0.36 m × 10⁵ m².", "Water balance"],
        ["HARD", "450 t/d for 20 years at 0.85 t/m³ plus 15% daily cover needs a volume of about", ["4.4 × 10⁶ m³", "3.9 × 10⁶ m³", "4.4 × 10⁵ m³", "8.8 × 10⁶ m³"], "A", "450 × 365 × 20/0.85 × 1.15.", "Capacity"],
        ["HARD", "A 0.9 m clay liner (k = 10⁻⁹ m/s) under 0.3 m of leachate head leaks per hectare about", ["1.2 m³/day", "12 m³/day", "0.12 m³/day", "0.9 m³/day"], "A", "10⁻⁹ × 1.33 × 10⁴ × 86 400.", "Leakage"],
      ],
    },
    "Circular economy and life-cycle energy analysis": {
      lesson: [
        { id: "ce", type: "text", heading: "Circular economy", body: "A circular economy designs out waste, keeps products and materials in use at their highest value (repair, reuse, remanufacture, recycle) and regenerates natural systems, in contrast to the linear take–make–dispose model. Tools include extended producer responsibility, eco-design, deposit-refund schemes and industrial symbiosis." },
        { id: "lcea", type: "formula", label: "Life-cycle energy", expression: "total = embodied (materials + manufacture + transport) + operational + end-of-life;  energy payback time = embodied energy/annual energy saved or produced" },
        { id: "rec", type: "table", caption: "Energy saving from recycling (approx.)", headers: ["Material", "Saving vs virgin"], rows: [["Aluminium", "≈ 95%"], ["Steel", "≈ 60–75%"], ["Paper", "≈ 40%"], ["Glass", "≈ 25–30%"]] },
      ],
      mcqs: [
        ["EASY", "The linear economy model is", ["take–make–dispose", "reduce–reuse–recycle", "repair–reuse–remanufacture", "design out waste"], "A", "Contrast with circular.", "Circular economy"],
        ["EASY", "Recycling aluminium saves about what share of the energy for primary metal?", ["95%", "25%", "50%", "10%"], "A", "No electrolysis of alumina.", "Recycling"],
        ["MEDIUM", "Energy payback time is embodied energy divided by", ["annual energy produced or saved", "product mass", "lifetime in years", "operating energy per day"], "A", "Definition.", "LCEA"],
        ["MEDIUM", "Using one plant's waste as another's raw material is", ["industrial symbiosis", "landfilling", "incineration", "open dumping"], "A", "Kalundborg example.", "Circular economy"],
        ["HARD", "With primary aluminium at 170 MJ/kg and recycling at 5% of that, each tonne recycled saves about", ["161 500 MJ", "8500 MJ", "170 000 MJ", "16 150 MJ"], "A", "1000 × (170 − 8.5).", "Recycling"],
        ["HARD", "A product with 4000 MJ embodied energy that saves 800 MJ/yr has an energy payback time of", ["5 years", "0.2 years", "3200 years", "50 years"], "A", "4000/800.", "LCEA"],
      ],
    },
  },

  "Hazardous Waste Management": {
    "Hazardous waste characteristics, treatment and disposal": {
      lesson: [
        { id: "char", type: "table", caption: "Hazard characteristics", headers: ["Characteristic", "Typical criterion"], rows: [["Ignitability", "Flash point < 60 °C"], ["Corrosivity", "pH ≤ 2 or ≥ 12.5"], ["Reactivity", "Unstable, explosive, releases toxic gas"], ["Toxicity", "Leachate (TCLP) above limits"]] },
        { id: "trt", type: "text", heading: "Treatment and disposal", body: "Options include neutralisation, chemical oxidation or reduction, stabilisation/solidification with cement or lime, incineration and disposal in a secure landfill at a treatment, storage and disposal facility (TSDF). A manifest system tracks waste from cradle to grave; the Basel Convention controls trans-boundary movement." },
        { id: "dre", type: "formula", label: "Destruction and removal efficiency", expression: "DRE = (W_in − W_out)/W_in × 100;  ≥ 99.99% for principal organic hazardous constituents, 99.9999% for PCBs and dioxins" },
      ],
      mcqs: [
        ["EASY", "A waste with pH 1.5 is hazardous because it is", ["corrosive", "ignitable", "reactive", "infectious"], "A", "pH ≤ 2.", "Characteristics"],
        ["EASY", "Cradle-to-grave tracking of hazardous waste uses a", ["manifest system", "AQI", "Ldn", "TCLP"], "A", "Paper trail.", "Management"],
        ["MEDIUM", "Mixing sludge with cement to immobilise metals is", ["stabilisation/solidification", "incineration", "composting", "air stripping"], "A", "Binds contaminants.", "Treatment"],
        ["MEDIUM", "Trans-boundary movement of hazardous waste is governed by the", ["Basel Convention", "Montreal Protocol", "Kyoto Protocol", "Ramsar Convention"], "A", "1989.", "Policy"],
        ["HARD", "An incinerator fed 100 kg/h of a POHC emits 0.01 kg/h. Its DRE is", ["99.99%", "99.9%", "99%", "99.999%"], "A", "(100 − 0.01)/100.", "DRE"],
        ["HARD", "Neutralising 1 m³ of 0.1 N sulphuric acid needs NaOH of", ["4 kg", "40 kg", "0.4 kg", "8 kg"], "A", "100 eq × 40 g.", "Neutralisation"],
      ],
    },
    "Soil contamination and leaching to groundwater": {
      lesson: [
        { id: "src", type: "text", heading: "Sources and pathways", body: "Leaking underground tanks, landfills, industrial spills, mining and pesticides contaminate soil; rain and irrigation leach soluble contaminants to the water table. LNAPLs (petrol) float on the water table; DNAPLs (chlorinated solvents) sink to the aquifer base." },
        { id: "v", type: "formula", label: "Contaminant travel", expression: "seepage velocity v = Ki/n;  contaminant velocity = v/R, R = 1 + ρ_bK_d/n" },
        { id: "rem", type: "table", caption: "Remediation", headers: ["Method", "Suits"], rows: [["Soil vapour extraction", "Volatile organics in permeable unsaturated soil"], ["Soil washing", "Metals and organics on sandy soil"], ["Pump-and-treat", "Dissolved plumes (slow)"], ["Permeable reactive barrier (zero-valent iron)", "Chlorinated solvents, Cr(VI)"], ["Phytoremediation", "Shallow, low-level metals"]] },
      ],
      mcqs: [
        ["EASY", "Chlorinated solvents such as TCE behave as", ["DNAPLs that sink", "LNAPLs that float", "gases only", "fully soluble salts"], "A", "Denser than water.", "NAPLs"],
        ["EASY", "Soil vapour extraction is suited to", ["volatile organics in the unsaturated zone", "heavy metals below the water table", "radioactive waste", "salts"], "A", "Pulls vapours.", "Remediation"],
        ["MEDIUM", "A permeable reactive barrier of zero-valent iron treats", ["chlorinated solvents", "noise", "SO₂", "pathogens in air"], "A", "Reductive dechlorination.", "Remediation"],
        ["MEDIUM", "With K = 10⁻⁴ m/s, i = 0.01 and n = 0.3, the seepage velocity is about", ["0.29 m/day", "2.9 m/day", "0.029 m/day", "8.6 m/day"], "A", "3.33 × 10⁻⁶ m/s × 86 400.", "Seepage"],
        ["HARD", "A conservative tracer then takes to travel 100 m about", ["350 days", "35 days", "3500 days", "100 days"], "A", "100/0.288.", "Travel time"],
        ["HARD", "A contaminant with R = 5 takes to travel the same 100 m about", ["4.8 years", "1 year", "0.95 years", "24 years"], "A", "5 × 347 days.", "Retardation"],
      ],
    },
    "Biomedical and plastic waste": {
      lesson: [
        { id: "bmw", type: "table", caption: "Bio-Medical Waste Management Rules 2016 colour coding", headers: ["Category", "Waste", "Treatment"], rows: [["Yellow", "Anatomical, soiled dressings, expired drugs", "Incineration, plasma, deep burial"], ["Red", "Contaminated recyclable plastics (tubing, bottles)", "Autoclave/microwave, shred, recycle"], ["White (translucent)", "Sharps", "Puncture-proof containers, autoclave"], ["Blue", "Glassware, metallic implants", "Disinfect, recycle"]] },
        { id: "inc", type: "text", heading: "Treatment rules", body: "Untreated biomedical waste should not be stored beyond 48 hours. Incinerators run the primary chamber at 800 ± 50 °C and the secondary at 1050 ± 50 °C with at least 2 s residence time." },
        { id: "pl", type: "text", heading: "Plastic waste", body: "Resin codes: 1 PET, 2 HDPE, 3 PVC, 4 LDPE, 5 PP, 6 PS, 7 others. Thermoplastics can be recycled mechanically; mixed and multilayer plastics go to co-processing in cement kilns, pyrolysis or road construction. Burning PVC releases HCl and dioxins. Microplastics are an emerging contaminant." },
      ],
      mcqs: [
        ["EASY", "Sharps go into a", ["white translucent puncture-proof container", "yellow bag", "black bag", "blue cardboard box only"], "A", "BMW Rules 2016.", "Colour coding"],
        ["EASY", "Resin code 1 denotes", ["PET", "PVC", "PP", "PS"], "A", "Bottles.", "Plastics"],
        ["MEDIUM", "Anatomical waste is placed in the", ["yellow category", "red category", "blue category", "white category"], "A", "Incinerated.", "Colour coding"],
        ["MEDIUM", "Untreated biomedical waste should not be stored beyond", ["48 hours", "7 days", "30 days", "6 hours"], "A", "Rules limit.", "Rules"],
        ["HARD", "The secondary chamber of a biomedical waste incinerator operates at about", ["1050 °C with 2 s residence", "800 °C with 0.5 s residence", "500 °C with 10 s residence", "1500 °C with 0.1 s residence"], "A", "1050 ± 50 °C.", "Incineration"],
        ["HARD", "Open burning of PVC is especially harmful because it releases", ["HCl and dioxins", "only water vapour", "ozone", "ammonia"], "A", "Chlorine content.", "Plastics"],
      ],
    },
    "E-waste, C&D waste and energy-sector waste": {
      lesson: [
        { id: "ew", type: "text", heading: "E-waste", body: "Discarded electronics contain valuable metals (Cu, Au, Ag, Pd) and hazardous ones (Pb, Hg, Cd, brominated flame retardants). Informal acid leaching and open burning harm workers and soil. The E-Waste (Management) Rules 2022 set producer EPR targets and allow only registered recyclers." },
        { id: "cd", type: "text", heading: "Construction and demolition waste", body: "Concrete, brick, steel and wood from building work. The C&D Waste Rules 2016 require segregation and processing into recycled aggregates, sand substitutes and paver blocks instead of dumping in drains and low-lying land." },
        { id: "en", type: "table", caption: "Energy-sector wastes", headers: ["Waste", "Management"], rows: [["Fly ash (coal plants)", "Bricks, cement, road fills; 100% utilisation mandated"], ["FGD gypsum", "Cement, plasterboard"], ["Spent nuclear fuel", "Reprocessing, vitrification, deep geological storage"], ["Spent Li-ion batteries and PV panels", "Battery Waste Rules 2022; material recovery"]] },
        { id: "ash", type: "formula", label: "Ash generation", expression: "ash = coal burned × ash content;  fly ash ≈ 80% of total ash, bottom ash ≈ 20%" },
      ],
      mcqs: [
        ["EASY", "Brominated flame retardants are a hazard in", ["e-waste plastics", "food waste", "garden waste", "glass"], "A", "Circuit boards and casings.", "E-waste"],
        ["EASY", "C&D waste is best processed into", ["recycled aggregates", "compost", "biogas", "RDF"], "A", "Inert materials.", "C&D waste"],
        ["MEDIUM", "Fly ash from coal power plants is widely used in", ["bricks and cement", "compost", "drinking water treatment only", "fuel cells"], "A", "Pozzolanic.", "Fly ash"],
        ["MEDIUM", "High-level nuclear waste is immobilised by", ["vitrification in glass", "composting", "open burning", "dilution in rivers"], "A", "Glass matrix.", "Nuclear waste"],
        ["HARD", "A plant burning 10⁶ t/yr of coal with 35% ash, 80% of it fly ash, produces fly ash of", ["2.8 × 10⁵ t/yr", "3.5 × 10⁵ t/yr", "7.0 × 10⁴ t/yr", "8.0 × 10⁵ t/yr"], "A", "10⁶ × 0.35 × 0.8.", "Ash"],
        ["HARD", "Printed circuit boards with 250 g of gold per tonne contain in 4 t of boards", ["1 kg of gold", "250 g of gold", "62.5 g of gold", "4 kg of gold"], "A", "4 × 250 g.", "Resource recovery"],
      ],
    },
  },
};
