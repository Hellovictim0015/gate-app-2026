// XE · Food Products Technology topics: lessons and practice MCQs (original content). Keyed by subject, then topic,
// exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const XE_FOOD_PRODUCTS: Record<string, Record<string, TopicContent>> = {
  "Food Products Technology": {
    "Thermal processing: blanching, pasteurisation and sterilisation": {
      lesson: [
        { id: "tab", type: "table", caption: "Heat treatments", headers: ["Process", "Conditions and purpose"], rows: [["Blanching", "Brief hot water/steam treatment before freezing, drying or canning; inactivates enzymes (peroxidase as indicator), expels air"], ["Pasteurisation of milk", "LTLT 63 °C for 30 min or HTST 72 °C for 15 s; verified by negative alkaline phosphatase test"], ["Retort sterilisation", "≈ 121 °C; commercial sterility; low-acid foods (pH > 4.6) need a 12D botulinum process"], ["UHT", "135–150 °C for 2–5 s with aseptic packaging; shelf-stable milk"]] },
        { id: "hp", type: "text", heading: "Heat penetration", body: "Process times are based on heat penetration to the slowest-heating 'cold spot' (geometric centre for conduction-heating foods, lower for convection) and calculated with general or formula (Ball) methods using F₀ values." },
      ],
      mcqs: [
        ["EASY", "HTST pasteurisation of milk uses", ["72 °C for 15 s", "63 °C for 30 s", "121 °C for 15 min", "100 °C for 1 h"], "A", "Standard.", "Pasteurisation"],
        ["EASY", "Blanching mainly", ["inactivates enzymes", "sterilises food", "adds flavour", "dries food"], "A", "Pretreatment.", "Blanching"],
        ["MEDIUM", "Adequate milk pasteurisation is confirmed by a negative", ["alkaline phosphatase test", "iodine test", "Baudouin test", "peroxide test"], "A", "Indicator enzyme.", "Pasteurisation"],
        ["MEDIUM", "UHT milk is processed at about", ["135–150 °C for a few seconds", "63 °C for 30 min", "72 °C for 15 s", "100 °C for 1 min"], "A", "Ultra-high temperature.", "Sterilisation"],
        ["HARD", "The enzyme commonly used to check blanching adequacy is", ["peroxidase", "amylase", "lipase", "invertase"], "A", "Heat-stable indicator.", "Blanching"],
        ["HARD", "In a conduction-heating can, the cold spot is at the", ["geometric centre", "top surface", "bottom edge", "seam"], "A", "Slowest heating.", "Heat penetration"],
      ],
    },
    "Chilling and freezing of foods": {
      lesson: [
        { id: "ch", type: "text", heading: "Chilling", body: "Chilling (≈ 0–5 °C) slows microbial growth and respiration. Controlled- and modified-atmosphere storage (low O₂, high CO₂) further extends fruit and vegetable life. Tropical produce suffers chilling injury below critical temperatures (banana below ≈ 13 °C)." },
        { id: "fz", type: "table", caption: "Freezing practice", headers: ["Item", "Notes"], rows: [["Frozen storage", "≈ −18 °C or below"], ["Methods", "Air blast, plate, IQF fluidised bed, cryogenic (N₂, CO₂)"], ["Freezer burn", "Surface dehydration by sublimation; prevented by tight packaging"], ["Quality", "Small crystals and stable low temperatures preserve texture"]] },
      ],
      mcqs: [
        ["EASY", "Frozen foods are commonly stored at", ["−18 °C or below", "0 °C", "4 °C", "−2 °C"], "A", "Standard.", "Freezing"],
        ["EASY", "Freezer burn is caused by", ["surface sublimation of ice", "microbial growth", "browning only", "overheating"], "A", "Dehydration.", "Freezing"],
        ["MEDIUM", "Bananas stored below about 13 °C suffer", ["chilling injury", "freezing", "sprouting", "fermentation"], "A", "Tropical produce.", "Chilling"],
        ["MEDIUM", "Controlled-atmosphere storage typically uses", ["low O₂ and elevated CO₂", "high O₂", "pure nitrogen only", "ozone only"], "A", "Reduced respiration.", "Chilling"],
        ["HARD", "Cryogenic freezing commonly uses", ["liquid nitrogen or CO₂", "brine", "ammonia only", "ice"], "A", "Very fast.", "Freezing"],
        ["HARD", "IQF of peas is usually performed in a", ["fluidised-bed freezer", "plate freezer", "cold store", "retort"], "A", "Individual particles.", "Freezing"],
      ],
    },
    "Dehydration and intermediate moisture foods": {
      lesson: [
        { id: "aw", type: "formula", label: "Water activity", expression: "a_w = p/p₀ = ERH/100" },
        { id: "txt", type: "text", heading: "Drying", body: "Sorption isotherms (BET, GAB models; hysteresis between adsorption and desorption) relate moisture content and a_w. Drying shows a constant-rate period (surface moisture) and falling-rate periods (internal diffusion). Dryers include tray, tunnel, drum, fluidised-bed, spray and freeze dryers. Case hardening is a dry impermeable surface formed by too-rapid drying." },
        { id: "imf", type: "callout", variant: "note", body: "Intermediate moisture foods (a_w ≈ 0.6–0.9: jams, dried fruits, some sausages) are stabilised with humectants (sugar, salt, glycerol) plus acidity and preservatives." },
      ],
      mcqs: [
        ["EASY", "Water activity is the ratio of", ["vapour pressure of food water to that of pure water", "moisture to dry matter", "water to protein", "humidity to temperature"], "A", "Definition.", "Water activity"],
        ["EASY", "Humectants such as glycerol are used in", ["intermediate moisture foods", "frozen foods", "carbonated drinks", "milk powder only"], "A", "Lower a_w.", "IMF"],
        ["MEDIUM", "Intermediate moisture foods have a_w of about", ["0.6–0.9", "0.1–0.3", "0.95–1.0", "0"], "A", "Range.", "IMF"],
        ["MEDIUM", "The falling-rate drying period is controlled by", ["internal moisture diffusion", "surface evaporation only", "air humidity only", "radiation only"], "A", "Mechanism.", "Drying"],
        ["HARD", "A dry hard outer layer that slows further drying is", ["case hardening", "freezer burn", "retrogradation", "syneresis"], "A", "Defect.", "Drying"],
        ["HARD", "The monolayer moisture content is estimated using the", ["BET equation", "Arrhenius equation", "Plank equation", "Bond law"], "A", "Sorption.", "Isotherms"],
      ],
    },
    "Preservatives, additives and hurdle technology": {
      lesson: [
        { id: "pres", type: "table", caption: "Preservatives", headers: ["Agent", "Use"], rows: [["Class I (salt, sugar, vinegar, spices)", "Traditional preservation"], ["Sodium benzoate", "Acid foods (pH < 4.5): juices, squashes, pickles"], ["Sorbic acid/sorbates", "Moulds and yeasts (cheese, bakery)"], ["Sulphur dioxide / metabisulphite", "Coloured fruit products, wines; anti-browning"], ["Nitrite", "Cured meats: colour, flavour, anti-Clostridium"], ["Propionates", "Bread (anti-rope, anti-mould)"]] },
        { id: "hur", type: "text", heading: "Additives and hurdles", body: "Additives (emulsifiers, stabilisers, colours, flavours, sweeteners, antioxidants) are identified by INS numbers and permitted at FSSAI limits. Hurdle technology (Leistner) combines several mild barriers — a_w, pH, temperature, preservatives, redox potential, competitive flora — so that microbes cannot overcome them all, preserving quality better than one severe treatment." },
      ],
      mcqs: [
        ["EASY", "Sodium benzoate is most effective in", ["acidic foods", "alkaline foods", "frozen foods only", "dry powders"], "A", "Undissociated acid.", "Preservatives"],
        ["EASY", "Nitrite is used mainly in", ["cured meats", "fruit juices", "bread", "milk"], "A", "Curing.", "Preservatives"],
        ["MEDIUM", "Sorbates are particularly effective against", ["moulds and yeasts", "spore-formers only", "viruses", "insects"], "A", "Antimycotic.", "Preservatives"],
        ["MEDIUM", "Calcium propionate in bread prevents", ["mould and rope", "staling", "browning", "rancidity"], "A", "Bakery.", "Preservatives"],
        ["HARD", "Hurdle technology relies on", ["combining several mild preservation factors", "a single severe heat treatment", "irradiation only", "freezing only"], "A", "Leistner.", "Hurdles"],
        ["HARD", "SO₂ is used in fruit products partly because it", ["inhibits enzymatic and non-enzymatic browning", "adds sweetness", "increases a_w", "sterilises cans"], "A", "Reducing agent.", "Preservatives"],
      ],
    },
    "Non-thermal and novel processing technologies": {
      lesson: [
        { id: "tab", type: "table", caption: "Technologies", headers: ["Technology", "Principle and use"], rows: [["High-pressure processing (HPP)", "100–600 MPa isostatic pressure; inactivates vegetative cells (not spores); juices, guacamole"], ["Pulsed electric field (PEF)", "20–80 kV/cm pulses cause electroporation; pumpable liquids"], ["Irradiation", "γ (⁶⁰Co), e-beam, X-ray: < 1 kGy sprout inhibition and disinfestation; 1–10 kGy pathogen reduction; > 10 kGy sterilisation; Radura symbol"], ["Microwave (2450 MHz)", "Dielectric heating by dipole rotation; uneven heating"], ["Radio-frequency (27.12 MHz)", "Deeper penetration; tempering, disinfestation"], ["Infrared", "Surface heating"], ["Ultrasonication, cold plasma, UV, ozone", "Emerging decontamination methods"]] },
      ],
      mcqs: [
        ["EASY", "HPP inactivates mainly", ["vegetative microorganisms", "bacterial spores", "all enzymes completely", "toxins"], "A", "Spores resistant.", "HPP"],
        ["EASY", "Domestic microwave ovens operate at", ["2450 MHz", "27.12 MHz", "50 Hz", "10 GHz"], "A", "ISM band.", "Microwave"],
        ["MEDIUM", "PEF inactivates microbes by", ["electroporation of cell membranes", "heating to 121 °C", "freezing", "drying"], "A", "Membrane damage.", "PEF"],
        ["MEDIUM", "Low-dose irradiation (< 1 kGy) is used for", ["sprout inhibition and insect disinfestation", "full sterilisation", "pasteurising milk", "browning"], "A", "Dose ranges.", "Irradiation"],
        ["HARD", "The international symbol on irradiated food is the", ["Radura", "Agmark", "ISI mark", "Green dot"], "A", "Labelling.", "Irradiation"],
        ["HARD", "Radio-frequency heating penetrates deeper than microwave heating because", ["its wavelength is much longer", "it uses higher power", "it is infrared", "it ionises water"], "A", "Lower frequency.", "RF"],
      ],
    },
    "Food packaging": {
      lesson: [
        { id: "mat", type: "table", caption: "Materials", headers: ["Material", "Notes"], rows: [["Glass", "Inert, impermeable, fragile, heavy"], ["Metal", "Tinplate, tin-free steel, aluminium; lacquered cans"], ["Paper and board", "Cartons; combined with plastics and foil in laminates"], ["Plastics", "LDPE, HDPE, PP, PET; barrier layers PVDC and EVOH (excellent O₂ barrier when dry)"], ["Multilayer laminates", "Aseptic cartons: paperboard + PE + aluminium foil"]] },
        { id: "sys", type: "text", heading: "Systems", body: "Aseptic packaging fills commercially sterile product into separately sterilised containers (H₂O₂) in a sterile zone. Modified atmosphere packaging (CO₂, N₂) and vacuum packaging slow spoilage; active packaging (oxygen scavengers, ethylene absorbers, antimicrobials) and intelligent packaging (time–temperature indicators) add functions. Barrier properties are expressed as OTR and WVTR. Migration of additives and microplastics from packaging are food-safety concerns." },
      ],
      mcqs: [
        ["EASY", "Aseptic cartons are typically made of", ["paperboard, polyethylene and aluminium foil", "glass", "tinplate", "PVC only"], "A", "Laminate.", "Materials"],
        ["EASY", "MAP stands for", ["modified atmosphere packaging", "metal aseptic packaging", "microwave active packaging", "multi-layer acid packaging"], "A", "Gas flushing.", "Systems"],
        ["MEDIUM", "An excellent oxygen-barrier polymer (when dry) is", ["EVOH", "LDPE", "PP", "PS"], "A", "Hydroxyl groups.", "Materials"],
        ["MEDIUM", "Oxygen scavengers are an example of", ["active packaging", "intelligent packaging", "aseptic packaging", "vacuum packaging"], "A", "Interacts with product.", "Systems"],
        ["HARD", "WVTR measures", ["water vapour transmission rate", "weight of packaging", "wet strength", "wrap tension"], "A", "Barrier.", "Properties"],
        ["HARD", "Packaging materials in aseptic systems are commonly sterilised with", ["hydrogen peroxide", "chlorine gas", "ethanol only", "UV only"], "A", "H₂O₂.", "Systems"],
      ],
    },
    "Cereal processing: rice, wheat and maize": {
      lesson: [
        { id: "rice", type: "text", heading: "Rice", body: "Paddy is cleaned, dehusked (husk ≈ 20%) to brown rice and polished to remove bran (≈ 8–10%); head rice yield is a key quality measure. Parboiling (soaking, steaming, drying) gelatinises starch, reduces breakage, improves milling yield and drives B vitamins into the endosperm." },
        { id: "tab", type: "table", caption: "Wheat and maize", headers: ["Process", "Notes"], rows: [["Wheat conditioning (tempering)", "Adjust moisture to toughen bran and mellow endosperm"], ["Break rolls", "Corrugated rolls open the kernel"], ["Reduction rolls", "Smooth rolls reduce middlings to flour"], ["Extraction rate", "≈ 70–75% for refined flour (maida); higher for atta"], ["Maize dry milling", "Grits, meal, flour; degermination"], ["Maize wet milling", "Steeping in SO₂ solution separates starch, gluten, germ (oil) and fibre"]] },
      ],
      mcqs: [
        ["EASY", "Rice husk is about what fraction of paddy?", ["20%", "5%", "50%", "70%"], "A", "Hull.", "Rice"],
        ["EASY", "Parboiling of paddy involves", ["soaking, steaming and drying", "frying", "fermenting", "freezing"], "A", "Hydrothermal.", "Rice"],
        ["MEDIUM", "Wheat break rolls are", ["corrugated", "smooth", "rubber-coated", "perforated"], "A", "Open the grain.", "Wheat"],
        ["MEDIUM", "Parboiled rice has better nutrition because", ["water-soluble vitamins migrate into the endosperm", "bran is added back", "protein increases tenfold", "fat is removed"], "A", "Migration.", "Rice"],
        ["HARD", "Maize wet milling uses steeping in", ["dilute SO₂ solution", "hexane", "brine", "ethanol"], "A", "Loosens protein matrix.", "Maize"],
        ["HARD", "Conditioning of wheat before milling aims to", ["toughen bran and mellow endosperm", "remove gluten", "gelatinise starch", "kill yeast"], "A", "Clean separation.", "Wheat"],
      ],
    },
    "Bakery and extruded products": {
      lesson: [
        { id: "bk", type: "table", caption: "Bakery", headers: ["Product", "Key points"], rows: [["Bread", "Strong flour, water, yeast, salt; mixing develops gluten; fermentation and proofing; baking ≈ 220 °C; crust browning by Maillard"], ["Biscuits", "Soft flour; hard-dough and short-dough types; high sugar and fat"], ["Cakes", "Chemical leavening (sodium bicarbonate + acid → CO₂)"]] },
        { id: "ex", type: "text", heading: "Extrusion cooking", body: "High-temperature short-time extrusion (single or twin screw) cooks and shears starch under pressure; sudden pressure drop at the die flashes water to steam, expanding (puffing) the product — ready-to-eat snacks and breakfast cereals. High-moisture extrusion of plant proteins with a cooling die produces fibrous meat analogues; plant-based milks (soy, oat, almond) use soaking, grinding, enzyme treatment and homogenisation." },
      ],
      mcqs: [
        ["EASY", "Bread dough rises because of", ["CO₂ produced by yeast", "steam from fat", "air from mixing only", "baking soda only"], "A", "Fermentation.", "Bakery"],
        ["EASY", "Cakes are usually leavened by", ["chemical leavening agents", "yeast only", "lactic acid bacteria", "nitrogen"], "A", "Baking powder.", "Bakery"],
        ["MEDIUM", "Extruded snacks expand at the die because", ["superheated water flashes to steam on pressure release", "fat melts", "sugar crystallises", "starch retrogrades"], "A", "Puffing.", "Extrusion"],
        ["MEDIUM", "Bread-making flour should be", ["strong (high-protein) flour", "soft low-protein flour", "rice flour", "starch only"], "A", "Gluten.", "Bakery"],
        ["HARD", "Fibrous meat analogues are produced by", ["high-moisture extrusion with a cooling die", "freeze drying", "spray drying", "baking"], "A", "Alignment.", "Extrusion"],
        ["HARD", "Short-dough biscuits differ from hard-dough biscuits by having", ["high fat and sugar with little gluten development", "more water and gluten", "yeast leavening", "no sugar"], "A", "Tender texture.", "Bakery"],
      ],
    },
    "Pulse and oilseed processing": {
      lesson: [
        { id: "pl", type: "text", heading: "Pulses", body: "Dehulling and splitting into dal by dry (oil/water pretreatment, drying, milling) or wet methods; yields ≈ 70–75%. Soaking, germination and cooking reduce anti-nutrients." },
        { id: "oil", type: "table", caption: "Oilseeds and oil refining", headers: ["Step", "Purpose"], rows: [["Mechanical expelling", "Screw press extraction"], ["Solvent extraction", "Hexane extracts residual oil from cake; desolventiser–toaster"], ["Degumming", "Removes phospholipids (lecithin)"], ["Neutralisation (alkali refining)", "Removes free fatty acids as soapstock"], ["Bleaching", "Bleaching earth removes pigments"], ["Deodorisation", "Steam stripping under vacuum at high temperature"], ["Hydrogenation / interesterification", "Modify melting behaviour (vanaspati); partial hydrogenation forms trans fats"]] },
      ],
      mcqs: [
        ["EASY", "The common solvent for oilseed extraction is", ["hexane", "ethanol", "water", "acetone"], "A", "Industry standard.", "Oilseeds"],
        ["EASY", "Splitting pulses into dal requires", ["dehulling", "fermentation", "hydrogenation", "deodorisation"], "A", "Remove husk.", "Pulses"],
        ["MEDIUM", "Free fatty acids are removed from crude oil by", ["alkali neutralisation", "bleaching", "deodorisation only", "degumming"], "A", "Soapstock.", "Refining"],
        ["MEDIUM", "Lecithin is a by-product of", ["degumming", "bleaching", "hydrogenation", "winterisation"], "A", "Phospholipids.", "Refining"],
        ["HARD", "Deodorisation removes volatiles by", ["steam stripping under vacuum at high temperature", "filtration", "alkali", "cooling"], "A", "Steam distillation.", "Refining"],
        ["HARD", "Vanaspati is produced by", ["hydrogenation of vegetable oils", "solvent extraction", "bleaching", "fermentation"], "A", "Hardened fat.", "Processing"],
      ],
    },
    "Fruit and vegetable products": {
      lesson: [
        { id: "tab", type: "table", caption: "Products", headers: ["Product", "Key points"], rows: [["Fruit juices", "Extraction, enzymatic clarification (pectinase), filtration, concentration (evaporation with aroma recovery, freeze concentration, RO)"], ["Jam", "Fruit pulp + sugar; finished at ≈ 68 °Brix"], ["Jelly", "Clear pectin-rich extract + sugar + acid; ≈ 65 °Brix; alcohol test for pectin"], ["Marmalade", "Citrus jelly with suspended peel shreds"], ["Squash", "≥ 25% juice and ≈ 40% TSS with preservative"], ["Candied fruit", "Gradual sugar impregnation"], ["Tomato products", "Puree, paste, ketchup, sauce (concentrated pulp)"], ["Potato chips", "Frying ≈ 170–190 °C; low reducing sugars to limit browning and acrylamide"], ["Pickles", "Salt, oil, vinegar or lactic fermentation"]] },
        { id: "brix", type: "callout", variant: "note", body: "Total soluble solids are measured in °Brix with a refractometer. Pectin, sugar (≈ 65%) and acid (pH ≈ 3) must be balanced for gel formation." },
      ],
      mcqs: [
        ["EASY", "Total soluble solids are measured with a", ["refractometer", "lactometer", "pH meter", "hydrometer for alcohol"], "A", "°Brix.", "Measurement"],
        ["EASY", "Marmalade contains", ["citrus peel shreds", "no sugar", "tomato pulp", "vinegar"], "A", "Definition.", "Products"],
        ["MEDIUM", "Jam is typically finished at about", ["68 °Brix", "30 °Brix", "90 °Brix", "10 °Brix"], "A", "End point.", "Products"],
        ["MEDIUM", "Fruit juices are clarified using", ["pectinase enzymes", "lipase", "protease only", "amylase only"], "A", "Break pectin.", "Juices"],
        ["HARD", "Potatoes for chips should have low reducing sugars to reduce", ["browning and acrylamide", "oil uptake only", "crispness", "starch"], "A", "Maillard.", "Products"],
        ["HARD", "The alcohol test in jelly making indicates", ["pectin content", "sugar content", "acidity", "colour"], "A", "Clot formation.", "Products"],
      ],
    },
    "Dairy products": {
      lesson: [
        { id: "milk", type: "text", heading: "Milk", body: "Cow milk is ≈ 87% water, ≈ 4% fat, ≈ 3.3% protein (≈ 80% casein), ≈ 4.8% lactose and ≈ 0.7% ash. Processing includes clarification, cream separation, standardisation, homogenisation and pasteurisation or UHT treatment." },
        { id: "tab", type: "table", caption: "Products", headers: ["Product", "Notes"], rows: [["Butter", "Churning cream causes phase inversion; ≥ 80% fat"], ["Ghee", "Clarified butter fat (≈ 99.5% fat); flavour from lactones and Maillard products"], ["Ice cream", "Overrun = (volume of ice cream − volume of mix)/volume of mix × 100 (≈ 80–100%)"], ["Cheese", "Rennet coagulation, whey drainage, ripening"], ["Paneer", "Acid (citric) coagulation of hot milk"], ["Milk powder, condensed milk", "Evaporation and spray drying"]] },
        { id: "ex", type: "example", title: "Overrun", question: "1 L of mix yields 1.9 L of ice cream.", steps: ["(1.9 − 1)/1 × 100"], answer: "90% overrun" },
      ],
      mcqs: [
        ["EASY", "The main protein of milk is", ["casein", "albumin", "gluten", "zein"], "A", "≈ 80%.", "Milk"],
        ["EASY", "Butter must contain at least about", ["80% fat", "50% fat", "99% fat", "30% fat"], "A", "Standard.", "Products"],
        ["MEDIUM", "Paneer is made by", ["acid coagulation of hot milk", "rennet and ripening", "fermentation with yeast", "spray drying"], "A", "Citric acid.", "Products"],
        ["MEDIUM", "Butter formation during churning involves", ["phase inversion of the emulsion", "starch gelatinisation", "fermentation", "evaporation"], "A", "O/W to W/O.", "Products"],
        ["HARD", "1 L of mix giving 1.9 L of ice cream has an overrun of", ["90%", "190%", "47%", "10%"], "A", "Formula.", "Ice cream"],
        ["HARD", "Lactose content of cow milk is about", ["4.8%", "1%", "10%", "0.5%"], "A", "Composition.", "Milk"],
      ],
    },
    "Meat, poultry and fish processing": {
      lesson: [
        { id: "rig", type: "text", heading: "Post-mortem changes", body: "After slaughter (stunning, bleeding, dressing), glycolysis lowers muscle pH to ≈ 5.5 and ATP depletion causes rigor mortis; ageing (conditioning) then tenderises meat by proteolysis. Rapid pH fall while hot gives PSE (pale, soft, exudative) meat; pre-slaughter stress depleting glycogen gives DFD (dark, firm, dry) meat with high pH." },
        { id: "tab", type: "table", caption: "Processing", headers: ["Operation", "Notes"], rows: [["Curing", "Salt and nitrite: pink colour, flavour, inhibition of C. botulinum"], ["Smoking", "Phenolic compounds give flavour and antimicrobial/antioxidant effects; PAH concerns"], ["Poultry processing", "Scalding, defeathering, evisceration, chilling"], ["Fish", "Freshness by TVB-N, trimethylamine, K-value; surimi from washed minced fish"]] },
      ],
      mcqs: [
        ["EASY", "Rigor mortis is caused by", ["ATP depletion in muscle", "bacterial growth", "freezing", "curing"], "A", "Actomyosin.", "Post-mortem"],
        ["EASY", "Curing of meat uses salt and", ["nitrite", "sugar only", "vinegar", "citric acid"], "A", "Curing agents.", "Processing"],
        ["MEDIUM", "PSE meat results from", ["rapid post-mortem pH fall while the carcass is hot", "high ultimate pH", "freezing", "smoking"], "A", "Protein denaturation.", "Quality"],
        ["MEDIUM", "Fish freshness is often assessed by", ["total volatile basic nitrogen and TMA", "iodine value", "Brix", "overrun"], "A", "Spoilage amines.", "Fish"],
        ["HARD", "DFD meat is associated with", ["pre-slaughter stress and high ultimate pH", "rapid pH fall", "excess glycogen", "curing"], "A", "Glycogen depletion.", "Quality"],
        ["HARD", "Surimi is made from", ["washed minced fish protein", "chicken skin", "beef fat", "fish bones"], "A", "Myofibrillar protein gel.", "Fish"],
      ],
    },
    "Tea, coffee, cocoa and spices": {
      lesson: [
        { id: "tea", type: "table", caption: "Beverages", headers: ["Product", "Processing"], rows: [["Black tea", "Withering, rolling (orthodox or CTC), fermentation (enzymatic oxidation of catechins to theaflavins and thearubigins), drying"], ["Green tea", "Steaming or pan-firing inactivates polyphenol oxidase; no fermentation"], ["Coffee", "Wet or dry cherry processing; roasting develops flavour (Maillard, chlorogenic acid breakdown); instant coffee by extraction and spray/freeze drying; decaffeination with supercritical CO₂"], ["Cocoa", "Bean fermentation, drying, roasting, winnowing; nibs → liquor → butter and powder (alkalisation/Dutching); conching and tempering of chocolate"]] },
        { id: "sp", type: "text", heading: "Spices", body: "Cleaning, drying and grinding (cryogenic grinding preserves volatile oils). Essential oils are obtained by steam distillation; oleoresins (capsaicin, curcumin, piperine) by solvent extraction." },
      ],
      mcqs: [
        ["EASY", "Green tea differs from black tea in that it is", ["not fermented", "fermented longer", "roasted", "smoked"], "A", "PPO inactivated.", "Tea"],
        ["EASY", "Essential oils of spices are commonly obtained by", ["steam distillation", "hexane extraction", "pressing", "fermentation"], "A", "Volatiles.", "Spices"],
        ["MEDIUM", "Theaflavins in black tea form during", ["fermentation (enzymatic oxidation)", "withering", "drying only", "packing"], "A", "Oxidation of catechins.", "Tea"],
        ["MEDIUM", "Coffee can be decaffeinated using", ["supercritical CO₂", "nitrogen gas", "steam only", "salt"], "A", "Green solvent.", "Coffee"],
        ["HARD", "Cryogenic grinding of spices helps to", ["retain volatile flavour compounds", "increase moisture", "add colour", "sterilise"], "A", "Low temperature.", "Spices"],
        ["HARD", "Alkalisation (Dutching) of cocoa", ["darkens colour and mellows flavour", "increases acidity", "removes fat", "adds sugar"], "A", "pH increase.", "Cocoa"],
      ],
    },
    "Food waste utilisation": {
      lesson: [
        { id: "tab", type: "table", caption: "By-products", headers: ["Waste", "Uses"], rows: [["Citrus peel, apple pomace", "Pectin (acid extraction, alcohol precipitation), dietary fibre, essential oils"], ["Rice bran", "Rice bran oil after stabilisation to inactivate lipase"], ["Rice husk", "Fuel, silica, building materials"], ["Sugarcane bagasse", "Fuel, paper, biochemicals"], ["Whey", "Whey protein concentrates, lactose, beverages"], ["Fruit and vegetable waste", "Biogas, compost, animal feed"], ["Biopolymer residues", "Edible films and packaging (starch, protein, chitosan)"]] },
      ],
      mcqs: [
        ["EASY", "Pectin is commonly extracted from", ["citrus peel and apple pomace", "rice husk", "bagasse", "whey"], "A", "Rich sources.", "By-products"],
        ["EASY", "Whey is a by-product of", ["cheese and paneer making", "oil refining", "rice milling", "tea processing"], "A", "Dairy.", "By-products"],
        ["MEDIUM", "Rice bran must be stabilised quickly to", ["inactivate lipase and prevent rancidity", "add colour", "increase protein", "remove husk"], "A", "FFA rise.", "By-products"],
        ["MEDIUM", "Pectin is precipitated from extracts using", ["alcohol", "salt", "sugar", "water"], "A", "Insoluble in ethanol.", "By-products"],
        ["HARD", "Chitosan for edible films is obtained from", ["crustacean shells", "rice husk", "whey", "citrus peel"], "A", "Deacetylated chitin.", "By-products"],
        ["HARD", "Whey protein concentrates are produced mainly by", ["ultrafiltration", "distillation", "fermentation", "hydrogenation"], "A", "Membranes.", "By-products"],
      ],
    },
    "Food safety, quality standards and HACCP": {
      lesson: [
        { id: "reg", type: "table", caption: "Regulation and standards", headers: ["Body / scheme", "Role"], rows: [["FSSAI (FSS Act 2006)", "Integrated Indian food law replacing PFA (1954), FPO and others"], ["AGMARK", "Grading of agricultural produce"], ["BIS", "Indian Standards (ISI mark)"], ["Codex Alimentarius (FAO/WHO, 1963)", "International food standards"], ["ISO 22000", "Food safety management systems"]] },
        { id: "haccp", type: "text", heading: "HACCP", body: "Seven principles: conduct hazard analysis; determine critical control points (CCPs); establish critical limits; monitor CCPs; take corrective actions; verify; keep records. HACCP builds on prerequisite programmes such as GMP, GHP and plant sanitation (cleaning-in-place with caustic, acid and sanitiser cycles) and supports traceability." },
      ],
      mcqs: [
        ["EASY", "HACCP has how many principles?", ["7", "5", "10", "3"], "A", "Codex.", "HACCP"],
        ["EASY", "India's apex food regulator is", ["FSSAI", "BIS", "AGMARK", "APEDA"], "A", "FSS Act 2006.", "Regulation"],
        ["MEDIUM", "The first HACCP principle is", ["conduct a hazard analysis", "keep records", "verify", "set critical limits"], "A", "Order.", "HACCP"],
        ["MEDIUM", "Codex Alimentarius is run jointly by", ["FAO and WHO", "WTO and IMF", "BIS and FSSAI", "UNESCO"], "A", "International standards.", "Regulation"],
        ["HARD", "The FSS Act 2006 replaced the", ["Prevention of Food Adulteration Act, 1954", "Factories Act", "Essential Commodities Act entirely", "Consumer Protection Act"], "A", "Integration.", "Regulation"],
        ["HARD", "Cleaning-in-place typically uses sequential", ["caustic, acid and sanitiser circulation", "manual scrubbing only", "steam only", "solvent washes"], "A", "CIP.", "Sanitation"],
      ],
    },
  },
};
