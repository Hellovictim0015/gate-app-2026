// ES · Environmental Management and Sustainable Development topics: lessons and practice MCQs (original content).
// Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const ES_MANAGEMENT: Record<string, Record<string, TopicContent>> = {
  "Environmental Management": {
    "Environmental management systems and ISO 14000": {
      lesson: [
        { id: "pdca", type: "text", heading: "EMS cycle", body: "An environmental management system follows Plan–Do–Check–Act: set an environmental policy; identify environmental aspects and their impacts, legal requirements and objectives; implement with resources, training and operational control; monitor, audit and correct; and hold a management review for continual improvement." },
        { id: "iso", type: "table", caption: "ISO 14000 family", headers: ["Standard", "Subject"], rows: [["ISO 14001", "EMS requirements (certifiable)"], ["ISO 14004", "EMS guidance"], ["ISO 14020 series", "Environmental labels and declarations"], ["ISO 14031", "Environmental performance evaluation"], ["ISO 14040/14044", "Life cycle assessment"], ["ISO 14064", "Greenhouse-gas accounting"], ["ISO 19011", "Auditing management systems"]] },
        { id: "sig", type: "formula", label: "Aspect significance", expression: "risk score = severity × likelihood;  an aspect is significant if its score exceeds the chosen threshold" },
      ],
      mcqs: [
        ["EASY", "The certifiable standard for an environmental management system is", ["ISO 14001", "ISO 9001", "ISO 14040", "ISO 26000"], "A", "Requirements standard.", "ISO 14000"],
        ["EASY", "An EMS is built on the cycle", ["Plan–Do–Check–Act", "Reduce–Reuse–Recycle", "Screen–Scope–Appraise", "Input–Output–Waste"], "A", "PDCA.", "EMS"],
        ["MEDIUM", "Life cycle assessment is standardised in", ["ISO 14040 and 14044", "ISO 14001", "ISO 14064", "ISO 19011"], "A", "LCA principles and requirements.", "ISO 14000"],
        ["MEDIUM", "In ISO 14001, a 'boiler stack emission' is an environmental", ["aspect", "impact", "objective", "policy"], "A", "Impact is the change it causes.", "Aspects"],
        ["HARD", "An aspect with severity 4 and likelihood 3 against a threshold of 10 is", ["significant (score 12)", "not significant (score 7)", "significant (score 7)", "not significant (score 12)"], "A", "4 × 3 = 12 > 10.", "Significance"],
        ["HARD", "The EMS element that drives continual improvement at the top level is", ["management review", "document control", "emergency drill", "training record"], "A", "Act step.", "EMS"],
      ],
    },
    "Environmental auditing": {
      lesson: [
        { id: "types", type: "table", caption: "Audit types", headers: ["Audit", "Purpose"], rows: [["Compliance audit", "Check against laws and consent conditions"], ["Waste or pollution-prevention audit", "Find and reduce losses"], ["EMS audit", "Check conformity with ISO 14001"], ["Due-diligence audit", "Liabilities before acquiring a site"], ["Energy and water audits", "Specific consumption and savings"]] },
        { id: "steps", type: "text", heading: "Process", body: "Pre-audit (scope, team, checklists), on-site audit (inspection, interviews, records, sampling) and post-audit (report, corrective action plan, follow-up). In India, every unit needing consent must file an annual Environmental Statement (Form V) under the Environment (Protection) Rules 1986." },
        { id: "mb", type: "formula", label: "Audit arithmetic", expression: "unaccounted loss = inputs − products − identified wastes;  specific consumption = resource used/output;  simple payback = investment/annual saving" },
      ],
      mcqs: [
        ["EASY", "An audit done before buying an industrial site to find liabilities is a", ["due-diligence audit", "energy audit", "EMS audit", "noise audit"], "A", "Pre-acquisition.", "Audit types"],
        ["EASY", "Indian industries file an annual environmental statement in", ["Form V", "Form I", "Form 26", "Form A"], "A", "EP Rules 1986.", "India"],
        ["MEDIUM", "A unit using 5000 m³ of water to make 1000 t of product has a specific consumption of", ["5 m³/t", "0.2 m³/t", "50 m³/t", "5000 m³/t"], "A", "5000/1000.", "Water audit"],
        ["MEDIUM", "The audit stage that prepares checklists and selects the team is the", ["pre-audit stage", "on-site stage", "post-audit stage", "certification stage"], "A", "Planning.", "Process"],
        ["HARD", "Inputs of 1000 kg give 850 kg of product and 120 kg of identified waste. The unaccounted loss is", ["30 kg (3%)", "150 kg (15%)", "120 kg (12%)", "0 kg"], "A", "1000 − 850 − 120.", "Mass balance"],
        ["HARD", "An energy measure costing ₹2 lakh that saves ₹50 000 a year has a simple payback of", ["4 years", "0.25 years", "2.5 years", "40 years"], "A", "200 000/50 000.", "Energy audit"],
      ],
    },
    "Environmental impact assessment": {
      lesson: [
        { id: "stages", type: "text", heading: "EIA process (EIA Notification 2006)", body: "Projects are Category A (appraised centrally by the Expert Appraisal Committee of MoEFCC) or Category B (State-level SEIAA; B1 needs a full EIA, B2 does not). The stages are screening, scoping (terms of reference), public consultation (public hearing and written responses) and appraisal, followed by environmental clearance and post-clearance monitoring." },
        { id: "methods", type: "table", caption: "EIA methods", headers: ["Method", "Feature"], rows: [["Checklists", "Lists of factors to consider"], ["Leopold matrix", "100 actions × 88 environmental characteristics; magnitude and importance scored 1–10"], ["Networks (Sorensen)", "Trace secondary and higher-order impacts"], ["Overlays (McHarg)", "Map layers for siting"], ["Battelle EES", "1000 parameter importance units weighted by environmental quality"]] },
        { id: "bat", type: "formula", label: "Battelle environmental impact units", expression: "EIU = Σ PIUᵢ × EQᵢ;  impact = EIU(with project) − EIU(without)" },
      ],
      mcqs: [
        ["EASY", "The first stage of EIA, deciding whether a project needs one, is", ["screening", "scoping", "appraisal", "monitoring"], "A", "Category check.", "Stages"],
        ["EASY", "Category A projects in India are appraised by the", ["Expert Appraisal Committee at the Centre", "district collector", "municipal corporation", "state pollution board alone"], "A", "MoEFCC.", "India"],
        ["MEDIUM", "The Leopold matrix has cells numbering", ["8800", "1000", "100", "188"], "A", "100 × 88.", "Leopold"],
        ["MEDIUM", "Network methods in EIA are best at identifying", ["indirect, higher-order impacts", "site maps", "cost–benefit ratios", "noise levels"], "A", "Cause–effect chains.", "Methods"],
        ["HARD", "A Battelle parameter with 50 PIU has EQ 0.6 without and 0.4 with a project. The impact is", ["−10 EIU", "+10 EIU", "−20 EIU", "−50 EIU"], "A", "50 × (0.4 − 0.6).", "Battelle"],
        ["HARD", "The EIA stage that fixes the terms of reference for the study is", ["scoping", "screening", "public hearing", "appraisal"], "A", "Defines what to study.", "Stages"],
      ],
    },
    "Life cycle assessment": {
      lesson: [
        { id: "ph", type: "table", caption: "LCA phases (ISO 14040/44)", headers: ["Phase", "Content"], rows: [["Goal and scope", "Purpose, functional unit, system boundary"], ["Inventory (LCI)", "Inputs and outputs per functional unit"], ["Impact assessment (LCIA)", "Classification, characterisation (e.g. GWP), optional normalisation and weighting"], ["Interpretation", "Conclusions, sensitivity, limits"]] },
        { id: "char", type: "formula", label: "Characterisation", expression: "category indicator = Σ massᵢ × characterisation factorᵢ  (e.g. kg CO₂-eq, kg SO₂-eq)" },
        { id: "b", type: "text", heading: "Boundaries", body: "Cradle-to-grave covers extraction to disposal; cradle-to-gate stops at the factory gate; cradle-to-cradle loops materials back. Comparisons are valid only on the same functional unit, e.g. '1000 L of milk delivered' rather than 'one bottle'." },
      ],
      mcqs: [
        ["EASY", "The basis on which LCA compares products is the", ["functional unit", "product price", "company size", "number of parts"], "A", "Same service delivered.", "Scope"],
        ["EASY", "An LCA stopping at the factory gate is", ["cradle-to-gate", "cradle-to-grave", "gate-to-grave", "cradle-to-cradle"], "A", "Boundary.", "Boundaries"],
        ["MEDIUM", "Converting inventory flows into category indicators such as kg CO₂-eq is", ["characterisation", "classification", "interpretation", "scoping"], "A", "LCIA step.", "LCIA"],
        ["MEDIUM", "10 kg SO₂ and 10 kg NOx (factor 0.7) give an acidification potential of", ["17 kg SO₂-eq", "20 kg SO₂-eq", "7 kg SO₂-eq", "13 kg SO₂-eq"], "A", "10 + 7.", "Characterisation"],
        ["HARD", "100 kg CO₂, 2 kg CH₄ (GWP 28) and 0.1 kg N₂O (GWP 265) total", ["182.5 kg CO₂-eq", "102.1 kg CO₂-eq", "156 kg CO₂-eq", "395 kg CO₂-eq"], "A", "100 + 56 + 26.5.", "Characterisation"],
        ["HARD", "A glass bottle with 500 g CO₂ embodied, reused 20 times with 20 g per wash, has a burden per use of", ["45 g CO₂", "520 g CO₂", "25 g CO₂", "20 g CO₂"], "A", "500/20 + 20.", "Functional unit"],
      ],
    },
    "Human health risk assessment": {
      lesson: [
        { id: "steps", type: "text", heading: "Four steps", body: "Hazard identification (can the agent cause harm?), dose–response assessment (slope factor for carcinogens, reference dose RfD for non-carcinogens), exposure assessment (who is exposed, how much and how long) and risk characterisation." },
        { id: "cdi", type: "formula", label: "Chronic daily intake", expression: "CDI = C × IR × EF × ED/(BW × AT)  (mg/kg·day; AT = lifetime for cancer, = ED for non-cancer)" },
        { id: "risk", type: "formula", label: "Risk", expression: "cancer risk = CDI × slope factor (acceptable ≈ 10⁻⁶ to 10⁻⁴);  hazard quotient HQ = CDI/RfD, hazard index HI = ΣHQ (concern if > 1)" },
      ],
      mcqs: [
        ["EASY", "For non-carcinogens, toxicity is described by the", ["reference dose", "slope factor", "LD₅₀ only", "Henry constant"], "A", "Threshold dose.", "Dose–response"],
        ["EASY", "A hazard index above 1 indicates", ["possible concern for non-cancer effects", "certain death", "no risk", "cancer risk of 1"], "A", "Exposure above RfD.", "Risk"],
        ["MEDIUM", "The commonly accepted range of lifetime excess cancer risk is", ["10⁻⁶ to 10⁻⁴", "10⁻² to 10⁻¹", "1 to 10", "10⁻¹² to 10⁻¹⁰"], "A", "Regulatory target.", "Risk"],
        ["MEDIUM", "The averaging time for cancer risk is", ["a lifetime", "the exposure duration only", "one day", "one year"], "A", "Usually 70 years.", "CDI"],
        ["HARD", "Drinking 2 L/day of water with 0.01 mg/L arsenic for 30 of 70 years (BW 70 kg) at slope factor 1.5 gives a cancer risk of about", ["1.8 × 10⁻⁴", "4.3 × 10⁻⁴", "1.2 × 10⁻⁴", "1.8 × 10⁻⁶"], "A", "CDI = 1.22 × 10⁻⁴ mg/kg·d × 1.5.", "Cancer risk"],
        ["HARD", "For the same water and RfD = 3 × 10⁻⁴ mg/kg·day, the hazard quotient is about", ["0.95", "0.41", "2.1", "9.5"], "A", "(0.02/70)/3 × 10⁻⁴.", "Hazard quotient"],
      ],
    },
    "Occupational health and hygiene": {
      lesson: [
        { id: "haz", type: "table", caption: "Occupational hazards", headers: ["Type", "Examples"], rows: [["Physical", "Noise, heat, radiation, vibration"], ["Chemical", "Dusts, solvents, metals"], ["Biological", "Infections in hospitals and sewage work"], ["Ergonomic", "Repetitive strain, lifting"], ["Psychosocial", "Stress, shift work"]] },
        { id: "lim", type: "formula", label: "Exposure limits", expression: "TWA = Σ Cᵢtᵢ/8 h;  mixtures: Σ Cᵢ/TLVᵢ ≤ 1;  noise dose D = Σ Cᵢ/Tᵢ with T = 8/2^((L − 90)/5) h" },
        { id: "ctrl", type: "text", heading: "Hierarchy of controls", body: "Elimination, substitution, engineering controls (enclosure, ventilation), administrative controls (rotation, training) and, last, personal protective equipment. Occupational diseases include silicosis (silica), asbestosis, byssinosis (cotton dust) and coal workers' pneumoconiosis." },
      ],
      mcqs: [
        ["EASY", "The least preferred control in the hierarchy is", ["personal protective equipment", "elimination", "substitution", "engineering controls"], "A", "Last line of defence.", "Controls"],
        ["EASY", "Byssinosis is caused by", ["cotton dust", "silica", "asbestos", "coal dust"], "A", "Textile workers.", "Diseases"],
        ["MEDIUM", "2 h at 100 ppm and 6 h at 20 ppm give an 8-hour TWA of", ["40 ppm", "60 ppm", "30 ppm", "120 ppm"], "A", "(200 + 120)/8.", "TWA"],
        ["MEDIUM", "Toluene at 25 ppm (TLV 50) with xylene at 50 ppm (TLV 100) gives a mixture index of", ["1.0 (at the limit)", "0.5", "1.5", "0.25"], "A", "0.5 + 0.5.", "Mixtures"],
        ["HARD", "With a 90 dB(A), 5 dB exchange rule, 4 h at 95 dB(A) and 4 h at 90 dB(A) give a noise dose of", ["150%", "100%", "75%", "200%"], "A", "4/4 + 4/8.", "Noise dose"],
        ["HARD", "Under the same rule, the permitted daily exposure at 100 dB(A) is", ["2 h", "4 h", "1 h", "0.5 h"], "A", "8/2².", "Noise dose"],
      ],
    },
  },

  "Environmental Law and Policy": {
    "Principles of environmental law": {
      lesson: [
        { id: "pr", type: "table", caption: "Principles", headers: ["Principle", "Meaning"], rows: [["Polluter pays", "The polluter bears the cost of damage and remediation"], ["Precautionary", "Lack of full scientific certainty is no reason to delay preventive action"], ["Sustainable development", "Development that does not compromise future generations"], ["Intergenerational equity", "Resources held in trust for future generations"], ["Public trust doctrine", "The State holds natural resources in trust for the public"], ["Absolute liability", "Hazardous industries liable without exceptions"]] },
        { id: "const", type: "text", heading: "Constitutional basis in India", body: "The 42nd Amendment (1976) added Article 48A (the State shall protect the environment, a Directive Principle) and Article 51A(g) (citizens' fundamental duty to protect it). Courts read the right to a clean environment into Article 21 (right to life). The National Green Tribunal was set up in 2010 to decide environmental cases." },
        { id: "cases", type: "callout", variant: "note", body: "M.C. Mehta v. Union of India (oleum gas leak, 1986) laid down absolute liability; Vellore Citizens' Welfare Forum (1996) adopted the precautionary and polluter-pays principles as part of Indian law; M.C. Mehta v. Kamal Nath (1997) applied the public trust doctrine." },
      ],
      mcqs: [
        ["EASY", "The fundamental duty to protect the environment is in Article", ["51A(g)", "48A", "21", "14"], "A", "Citizens' duty.", "Constitution"],
        ["EASY", "The principle that the polluter bears the cost of damage is the", ["polluter-pays principle", "precautionary principle", "public trust doctrine", "subsidiarity principle"], "A", "Cost internalisation.", "Principles"],
        ["MEDIUM", "Absolute liability for hazardous industries was laid down in", ["M.C. Mehta v. Union of India (oleum gas leak)", "Kesavananda Bharati", "Rylands v. Fletcher", "Vellore Citizens' Welfare Forum"], "A", "1986.", "Cases"],
        ["MEDIUM", "The National Green Tribunal was established in", ["2010", "1986", "1974", "2002"], "A", "NGT Act 2010.", "Institutions"],
        ["HARD", "Unlike strict liability, absolute liability", ["allows no exceptions such as act of God", "needs proof of negligence", "applies only to individuals", "has a cap on compensation"], "A", "No defences.", "Liability"],
        ["HARD", "The public trust doctrine was applied in India in", ["M.C. Mehta v. Kamal Nath", "Vellore Citizens' Welfare Forum", "Bhopal gas case settlement", "Olga Tellis"], "A", "1997.", "Cases"],
      ],
    },
    "Indian environmental legislation": {
      lesson: [
        { id: "acts", type: "table", caption: "Key Acts", headers: ["Act", "Year", "Note"], rows: [["Wild Life (Protection) Act", "1972", "Protected areas, schedules of species"], ["Water (Prevention and Control of Pollution) Act", "1974", "Created CPCB and SPCBs; consent system"], ["Forest (Conservation) Act", "1980", "Diversion of forest land (amended 2023)"], ["Air (Prevention and Control of Pollution) Act", "1981", "Air consents; control areas"], ["Environment (Protection) Act", "1986", "Umbrella law after Bhopal; EIA, noise and waste rules"], ["Public Liability Insurance Act", "1991", "Immediate relief for hazardous accidents"], ["Biological Diversity Act", "2002", "NBA, access and benefit sharing"], ["National Green Tribunal Act", "2010", "Specialised tribunal"]] },
        { id: "cons", type: "text", heading: "Consent mechanism", body: "Industries obtain Consent to Establish (CTE) before construction and Consent to Operate (CTO) before production from the State Pollution Control Board under the Water and Air Acts. Industries are categorised red, orange, green and white by pollution potential." },
      ],
      mcqs: [
        ["EASY", "The CPCB was constituted under the", ["Water Act 1974", "Air Act 1981", "EP Act 1986", "Wild Life Act 1972"], "A", "First pollution law.", "Acts"],
        ["EASY", "The umbrella environmental law enacted after the Bhopal gas tragedy is the", ["Environment (Protection) Act 1986", "Air Act 1981", "Water Cess Act 1977", "Forest Act 1927"], "A", "Framework law.", "Acts"],
        ["MEDIUM", "The EIA Notification and the Noise Rules are issued under the", ["Environment (Protection) Act", "Water Act", "Wild Life Act", "Factories Act only"], "A", "Rule-making powers.", "Acts"],
        ["MEDIUM", "Before starting production, an industry must obtain from the SPCB a", ["Consent to Operate", "Consent to Establish", "forest clearance", "wildlife permit"], "A", "CTO after CTE.", "Consents"],
        ["HARD", "The most polluting industries in the CPCB scheme fall in the", ["red category", "white category", "green category", "orange category"], "A", "Pollution index ≥ 60.", "Categorisation"],
        ["HARD", "Access to biological resources and benefit sharing in India is regulated by the", ["Biological Diversity Act 2002", "Forest Conservation Act 1980", "Air Act 1981", "Public Liability Insurance Act 1991"], "A", "National Biodiversity Authority.", "Acts"],
      ],
    },
    "International environmental treaties": {
      lesson: [
        { id: "tab", type: "table", caption: "Milestones", headers: ["Agreement", "Year", "Subject"], rows: [["Ramsar Convention", "1971", "Wetlands"], ["Stockholm Conference", "1972", "Human environment; UNEP created"], ["CITES", "1973", "Trade in endangered species"], ["Montreal Protocol", "1987", "Ozone-depleting substances"], ["Basel Convention", "1989", "Hazardous waste movement"], ["Rio Earth Summit", "1992", "UNFCCC, CBD, Agenda 21"], ["Kyoto Protocol", "1997", "Binding targets for Annex I; CDM, JI, emissions trading"], ["Stockholm Convention", "2001", "Persistent organic pollutants"], ["Nagoya Protocol", "2010", "Access and benefit sharing"], ["Minamata Convention", "2013", "Mercury"], ["Paris Agreement", "2015", "NDCs; well below 2 °C, pursue 1.5 °C"]] },
        { id: "india", type: "text", heading: "India's climate pledges", body: "India's updated NDC (2022) aims to cut the emissions intensity of GDP by 45% from 2005 levels by 2030 and reach about 50% of installed power capacity from non-fossil sources by 2030, with net-zero emissions by 2070." },
        { id: "int", type: "formula", label: "Intensity targets", expression: "emissions = GDP × intensity;  E₂₀₃₀/E₂₀₀₅ = (GDP₂₀₃₀/GDP₂₀₀₅) × (1 − intensity cut)" },
      ],
      mcqs: [
        ["EASY", "The treaty on wetlands of international importance is the", ["Ramsar Convention", "Basel Convention", "CITES", "Minamata Convention"], "A", "1971.", "Treaties"],
        ["EASY", "Nationally determined contributions are a feature of the", ["Paris Agreement", "Montreal Protocol", "Ramsar Convention", "Basel Convention"], "A", "Bottom-up pledges.", "Climate"],
        ["MEDIUM", "The Clean Development Mechanism was created under the", ["Kyoto Protocol", "Paris Agreement", "Montreal Protocol", "CBD"], "A", "1997.", "Climate"],
        ["MEDIUM", "Persistent organic pollutants are controlled by the", ["Stockholm Convention (2001)", "Rotterdam Convention", "Minamata Convention", "Vienna Convention"], "A", "Dirty dozen.", "Chemicals"],
        ["HARD", "If GDP triples between 2005 and 2030 and emissions intensity falls 45%, emissions in 2030 relative to 2005 are", ["1.65 times", "0.55 times", "3 times", "1.35 times"], "A", "3 × 0.55.", "Intensity targets"],
        ["HARD", "India's stated target year for net-zero emissions is", ["2070", "2050", "2047", "2100"], "A", "Announced at COP26.", "India"],
      ],
    },
  },

  "Energy and Environment": {
    "Energy resources and the energy–environment nexus": {
      lesson: [
        { id: "res", type: "table", caption: "Energy resources", headers: ["Type", "Examples", "Main impacts"], rows: [["Fossil", "Coal, oil, gas", "CO₂, SO₂, NOx, PM, ash, mining damage"], ["Nuclear", "Uranium fission", "Radioactive waste, accident risk"], ["Renewable", "Solar, wind, hydro, biomass, geothermal", "Land use, intermittency, reservoirs"]] },
        { id: "co2", type: "formula", label: "Emissions from a thermal plant", expression: "fuel rate = P/(η × CV);  CO₂ = fuel × carbon fraction × 44/12" },
        { id: "nex", type: "text", heading: "Nexus", body: "Energy, water and land are linked: thermal plants need cooling water, irrigation pumping uses electricity, hydropower and biofuels compete for land and water. Efficiency gains and renewables cut emissions per unit of service. Solar PV generation = capacity × capacity utilisation factor × 8760 h." },
      ],
      mcqs: [
        ["EASY", "A renewable energy source is", ["wind", "coal", "natural gas", "uranium"], "A", "Replenished naturally.", "Resources"],
        ["EASY", "Fly ash is a waste mainly from", ["coal-fired power plants", "wind farms", "solar parks", "hydro plants"], "A", "Mineral matter in coal.", "Impacts"],
        ["MEDIUM", "Burning 1 t of carbon releases CO₂ of about", ["3.67 t", "1 t", "2.33 t", "12 t"], "A", "44/12.", "Emissions"],
        ["MEDIUM", "A 100 MW solar park at a 20% capacity utilisation factor generates per year about", ["175 GWh", "876 GWh", "17.5 GWh", "20 GWh"], "A", "100 × 0.2 × 8760 MWh.", "Solar"],
        ["HARD", "A 1000 MW coal plant at 35% efficiency burning coal of 18 MJ/kg uses coal of about", ["571 t/h", "200 t/h", "1630 t/h", "57 t/h"], "A", "10⁹ × 3600/(0.35 × 18 × 10⁶) kg/h.", "Fuel rate"],
        ["HARD", "With 50% carbon in that coal, CO₂ emitted per kWh is about", ["1.05 kg", "0.57 kg", "2.1 kg", "0.29 kg"], "A", "0.571 kg coal × 0.5 × 44/12.", "Emission factor"],
      ],
    },
  },

  "Sustainable Development": {
    "Sustainable development and the SDGs": {
      lesson: [
        { id: "def", type: "text", heading: "Definition", body: "The Brundtland Report (Our Common Future, 1987) defined sustainable development as development that meets the needs of the present without compromising the ability of future generations to meet their own needs. It balances three pillars: environmental, social and economic. Weak sustainability lets man-made capital substitute for natural capital; strong sustainability does not." },
        { id: "sdg", type: "table", caption: "Selected SDGs (Agenda 2030, adopted 2015: 17 goals, 169 targets)", headers: ["Goal", "Theme"], rows: [["SDG 6", "Clean water and sanitation"], ["SDG 7", "Affordable and clean energy"], ["SDG 11", "Sustainable cities"], ["SDG 12", "Responsible consumption and production"], ["SDG 13", "Climate action"], ["SDG 14", "Life below water"], ["SDG 15", "Life on land"]] },
        { id: "msy", type: "formula", label: "Sustainable harvest (logistic growth)", expression: "maximum sustainable yield MSY = rK/4 at population K/2" },
        { id: "ekc", type: "callout", variant: "note", body: "The environmental Kuznets curve suggests pollution first rises and then falls with income (an inverted U), though it does not hold for every pollutant, notably CO₂." },
      ],
      mcqs: [
        ["EASY", "The widely used definition of sustainable development comes from the", ["Brundtland Report (1987)", "Stockholm Declaration", "Kyoto Protocol", "Montreal Protocol"], "A", "Our Common Future.", "Definition"],
        ["EASY", "The number of Sustainable Development Goals is", ["17", "8", "169", "12"], "A", "Agenda 2030.", "SDGs"],
        ["MEDIUM", "SDG 6 concerns", ["clean water and sanitation", "climate action", "life on land", "quality education"], "A", "Water.", "SDGs"],
        ["MEDIUM", "The environmental Kuznets curve has the shape of", ["an inverted U", "a straight rising line", "an exponential decay", "a U"], "A", "Rise then fall.", "EKC"],
        ["HARD", "A fishery with r = 0.4 per year and carrying capacity 10 000 t has a maximum sustainable yield of", ["1000 t/yr", "4000 t/yr", "2000 t/yr", "500 t/yr"], "A", "0.4 × 10 000/4.", "MSY"],
        ["HARD", "Strong sustainability holds that", ["natural capital cannot be fully replaced by man-made capital", "any capital can substitute for any other", "growth must stop entirely", "only economic output matters"], "A", "Critical natural capital.", "Concepts"],
      ],
    },
    "Carbon pricing, emission trading and ESG": {
      lesson: [
        { id: "inst", type: "table", caption: "Market instruments", headers: ["Instrument", "How it works"], rows: [["Carbon tax", "Fixed price per tonne; quantity varies"], ["Cap-and-trade (ETS)", "Fixed cap on allowances; price set by trading"], ["Offsets (CDM, voluntary)", "Credits from verified reductions elsewhere"], ["India's PAT scheme", "Tradable energy-saving certificates (ESCerts)"], ["India's Carbon Credit Trading Scheme (2023)", "Domestic compliance and offset market"]] },
        { id: "eff", type: "text", heading: "Why trading lowers cost", body: "Firms with low marginal abatement cost cut more and sell allowances; firms with high cost buy them. Total abatement is met at least cost when marginal costs are equal across firms." },
        { id: "esg", type: "text", heading: "ESG and disclosure", body: "Environmental, social and governance criteria guide investors. The GHG Protocol splits emissions into Scope 1 (direct), Scope 2 (purchased electricity and heat) and Scope 3 (value chain). In India, SEBI requires the top 1000 listed companies to file a Business Responsibility and Sustainability Report (BRSR)." },
      ],
      mcqs: [
        ["EASY", "Emissions from purchased electricity are classed as", ["Scope 2", "Scope 1", "Scope 3", "Scope 0"], "A", "GHG Protocol.", "Scopes"],
        ["EASY", "In a cap-and-trade system, the quantity of emissions is", ["fixed by the cap", "set by the tax rate", "unlimited", "set by each firm alone"], "A", "Price floats.", "ETS"],
        ["MEDIUM", "A carbon tax of $50/t on electricity emitting 1 kg CO₂/kWh adds about", ["$0.05 per kWh", "$0.50 per kWh", "$50 per kWh", "$0.005 per kWh"], "A", "50 × 0.001.", "Carbon tax"],
        ["MEDIUM", "SEBI's sustainability disclosure for top listed companies is the", ["BRSR", "Form V", "EIA report", "NDC"], "A", "Business Responsibility and Sustainability Report.", "ESG"],
        ["HARD", "A firm emitting 120 000 t under a 100 000 t cap at $20 per allowance must spend on allowances", ["$400 000", "$2 400 000", "$2 000 000", "$200 000"], "A", "20 000 × 20.", "ETS"],
        ["HARD", "A company buying 10 GWh/yr of grid power at 0.8 kg CO₂/kWh has Scope 2 emissions of", ["8000 t CO₂", "800 t CO₂", "80 000 t CO₂", "8 t CO₂"], "A", "10⁷ kWh × 0.8 kg.", "Scopes"],
      ],
    },
  },
};
