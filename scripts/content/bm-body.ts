// BM · Human Physiology, Medical Imaging, Biomechanics and Biomaterials topics: lessons and practice MCQs (original
// content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const BM_BODY: Record<string, Record<string, TopicContent>> = {
  "Cells and Tissues": {
    "Cells, tissues and organ systems": {
      lesson: [
        { id: "tis", type: "table", caption: "Four basic tissues", headers: ["Tissue", "Function", "Examples"], rows: [["Epithelial", "Covering, lining, secretion", "Skin epidermis, gut lining, glands"], ["Connective", "Support, binding, transport", "Bone, cartilage, blood, tendon, fat"], ["Muscle", "Contraction", "Skeletal, cardiac, smooth"], ["Nervous", "Signalling", "Neurons and glia"]] },
        { id: "cell", type: "text", heading: "The cell", body: "A human cell has a plasma membrane (phospholipid bilayer with proteins), a nucleus holding DNA, mitochondria for ATP, endoplasmic reticulum and Golgi apparatus for protein and lipid processing, lysosomes and a cytoskeleton. Tissues combine into organs and organ systems; the body has roughly 3.7 × 10¹³ cells." },
        { id: "fluid", type: "formula", label: "Body fluids (adult)", expression: "total body water ≈ 60% of mass;  ICF ≈ 2/3, ECF ≈ 1/3 of TBW;  plasma ≈ 1/4 of ECF" },
      ],
      mcqs: [
        ["EASY", "Blood is classified as a", ["connective tissue", "epithelial tissue", "muscle tissue", "nervous tissue"], "A", "Cells in a fluid matrix.", "Tissues"],
        ["EASY", "ATP is produced mainly in the", ["mitochondria", "Golgi apparatus", "lysosomes", "nucleus"], "A", "Oxidative phosphorylation.", "Cell"],
        ["MEDIUM", "The tissue lining the gut and forming glands is", ["epithelial", "connective", "nervous", "skeletal muscle"], "A", "Lining and secretion.", "Tissues"],
        ["MEDIUM", "A 70 kg adult has total body water of about", ["42 L", "28 L", "14 L", "70 L"], "A", "60% of 70.", "Body fluids"],
        ["HARD", "Of that water, the extracellular fluid volume is about", ["14 L", "28 L", "3.5 L", "42 L"], "A", "One-third of 42.", "Body fluids"],
        ["HARD", "The plasma volume of the same adult is about", ["3.5 L", "14 L", "5 L", "1 L"], "A", "One-quarter of ECF.", "Body fluids"],
      ],
    },
    "Homeostasis and feedback control in the body": {
      lesson: [
        { id: "def", type: "text", heading: "Homeostasis", body: "Homeostasis keeps the internal environment (temperature ≈ 37 °C, blood pH 7.35–7.45, fasting glucose ≈ 70–110 mg/dL, blood pressure) within narrow limits. A control loop has a receptor (sensor), a control centre (often the hypothalamus or brainstem) and effectors." },
        { id: "fb", type: "table", caption: "Feedback types", headers: ["Type", "Effect", "Examples"], rows: [["Negative feedback", "Opposes the change; stabilises", "Thermoregulation, insulin–glucagon, baroreflex"], ["Positive feedback", "Amplifies the change; drives to completion", "Oxytocin in labour, blood clotting, LH surge"]] },
        { id: "gain", type: "formula", label: "Feedback gain", expression: "gain = correction/remaining error  (e.g. disturbance 10, residual 1 → gain 9)" },
      ],
      mcqs: [
        ["EASY", "Most homeostatic control in the body uses", ["negative feedback", "positive feedback", "open-loop control", "no feedback"], "A", "Stabilising.", "Feedback"],
        ["EASY", "Normal arterial blood pH is about", ["7.35–7.45", "6.8–7.0", "7.8–8.0", "5.5–6.5"], "A", "Slightly alkaline.", "Set points"],
        ["MEDIUM", "Oxytocin release during childbirth is an example of", ["positive feedback", "negative feedback", "feedforward only", "homeostatic error"], "A", "Contractions amplify release.", "Feedback"],
        ["MEDIUM", "Body temperature is controlled mainly by the", ["hypothalamus", "cerebellum", "thyroid", "kidney"], "A", "Thermostat.", "Control centre"],
        ["HARD", "A disturbance that would raise temperature by 10 °C without control raises it only 1 °C. The feedback gain is", ["9", "10", "0.1", "11"], "A", "Correction 9 / error 1.", "Gain"],
        ["HARD", "A falling blood glucose level is corrected mainly by release of", ["glucagon", "insulin", "ADH", "calcitonin"], "A", "α-cells.", "Glucose control"],
      ],
    },
  },

  "Physiological Systems": {
    "Musculoskeletal system": {
      lesson: [
        { id: "sk", type: "text", heading: "Skeleton and joints", body: "The adult skeleton has 206 bones. Joints are fibrous (sutures), cartilaginous (intervertebral discs) or synovial (freely movable: hinge at elbow and knee, ball-and-socket at hip and shoulder, pivot, saddle, gliding)." },
        { id: "mus", type: "text", heading: "Muscle contraction", body: "Skeletal muscle fibres contain sarcomeres of actin and myosin. A nerve impulse releases acetylcholine at the neuromuscular junction; the action potential releases Ca²⁺ from the sarcoplasmic reticulum, Ca²⁺ binds troponin, tropomyosin moves, and myosin cross-bridges pull actin (sliding filament theory) using ATP. A motor neuron and the fibres it supplies form a motor unit." },
        { id: "f", type: "formula", label: "Muscle mechanics", expression: "maximum force ≈ specific tension (≈ 30 N/cm²) × physiological cross-sectional area;  Hill: (F + a)(v + b) = (F₀ + a)b" },
      ],
      mcqs: [
        ["EASY", "The adult human skeleton has about", ["206 bones", "106 bones", "306 bones", "256 bones"], "A", "Standard count.", "Skeleton"],
        ["EASY", "The hip is a", ["ball-and-socket joint", "hinge joint", "pivot joint", "fibrous joint"], "A", "Multi-axial.", "Joints"],
        ["MEDIUM", "During contraction, Ca²⁺ binds to", ["troponin", "myosin heads directly", "actin only", "acetylcholine receptors"], "A", "Exposes binding sites.", "Contraction"],
        ["MEDIUM", "Slow, fatigue-resistant oxidative fibres are", ["type I", "type IIx", "type IIb", "cardiac only"], "A", "Red fibres.", "Fibre types"],
        ["HARD", "A muscle with a physiological cross-section of 20 cm² and specific tension 30 N/cm² can exert about", ["600 N", "60 N", "1.5 N", "6000 N"], "A", "20 × 30.", "Force"],
        ["HARD", "Hill's force–velocity relation implies that shortening velocity is greatest when the load is", ["zero", "maximal", "equal to F₀/2", "negative"], "A", "Hyperbolic curve.", "Hill"],
      ],
    },
    "Respiratory system": {
      lesson: [
        { id: "str", type: "text", heading: "Structure", body: "Air passes through the conducting zone (nose, trachea, bronchi, bronchioles) to the respiratory zone of about 300–500 million alveoli with roughly 70 m² of surface. Gas exchange is by diffusion (Fick's law) across a thin membrane. Breathing is driven by the diaphragm and controlled by medullary centres responding to CO₂ and H⁺ (central chemoreceptors) and O₂ (carotid and aortic bodies)." },
        { id: "o2", type: "formula", label: "Oxygen transport", expression: "CaO₂ = 1.34 × Hb × SaO₂ + 0.003 × PaO₂ (mL/dL);  alveolar gas equation PAO₂ = FiO₂(P_atm − 47) − PaCO₂/0.8" },
        { id: "curve", type: "callout", variant: "note", body: "The oxyhaemoglobin curve is sigmoid (P₅₀ ≈ 27 mmHg). Higher CO₂, H⁺, temperature and 2,3-BPG shift it right (Bohr effect), unloading O₂ in tissues. Most CO₂ (≈ 70%) travels as bicarbonate." },
      ],
      mcqs: [
        ["EASY", "Gas exchange in the lungs occurs in the", ["alveoli", "trachea", "bronchi", "larynx"], "A", "Respiratory zone.", "Structure"],
        ["EASY", "Most CO₂ is carried in blood as", ["bicarbonate", "dissolved CO₂", "carbaminohaemoglobin only", "carbonic acid gas"], "A", "≈ 70%.", "CO₂ transport"],
        ["MEDIUM", "A right shift of the oxyhaemoglobin curve is caused by", ["higher CO₂ and temperature", "lower temperature", "alkalosis", "lower 2,3-BPG"], "A", "Bohr effect.", "O₂ curve"],
        ["MEDIUM", "Breathing rate responds most strongly in healthy people to changes in", ["arterial CO₂", "arterial O₂ only", "blood glucose", "body temperature"], "A", "Central chemoreceptors.", "Control"],
        ["HARD", "Hb 15 g/dL, SaO₂ 0.98 and PaO₂ 100 mmHg give an arterial O₂ content of about", ["20 mL/dL", "15 mL/dL", "1.3 mL/dL", "25 mL/dL"], "A", "19.7 + 0.3.", "O₂ content"],
        ["HARD", "Breathing room air at sea level with PaCO₂ 40 mmHg gives an alveolar PO₂ of about", ["100 mmHg", "150 mmHg", "160 mmHg", "50 mmHg"], "A", "0.21 × 713 − 50.", "Alveolar gas equation"],
      ],
    },
    "Circulatory system": {
      lesson: [
        { id: "heart", type: "text", heading: "Heart and circuits", body: "The four-chambered heart pumps blood through the pulmonary circuit (right ventricle → lungs → left atrium) and systemic circuit (left ventricle → body → right atrium). The SA node sets the rhythm; impulses pass through the AV node, bundle of His and Purkinje fibres. By the Frank–Starling law, stroke volume rises with end-diastolic filling." },
        { id: "f", type: "formula", label: "Haemodynamics", expression: "Poiseuille Q = πΔPr⁴/(8ηL);  MAP = CO × TPR;  Laplace wall tension T = Pr" },
        { id: "note", type: "callout", variant: "tip", body: "Because flow varies with r⁴, small changes in arteriolar radius control blood flow and resistance strongly." },
      ],
      mcqs: [
        ["EASY", "The natural pacemaker of the heart is the", ["SA node", "AV node", "bundle of His", "Purkinje fibres"], "A", "Fastest intrinsic rate.", "Conduction"],
        ["EASY", "Oxygenated blood returns from the lungs to the", ["left atrium", "right atrium", "right ventricle", "aorta"], "A", "Pulmonary veins.", "Circuits"],
        ["MEDIUM", "The Frank–Starling law states that stroke volume increases with", ["end-diastolic volume", "heart rate only", "afterload", "blood viscosity"], "A", "Preload.", "Frank–Starling"],
        ["MEDIUM", "With MAP 93 mmHg and cardiac output 5 L/min, total peripheral resistance is about", ["18.6 mmHg·min/L", "465 mmHg·min/L", "0.054 mmHg·min/L", "98 mmHg·min/L"], "A", "93/5.", "Resistance"],
        ["HARD", "Halving a vessel's radius at the same pressure gradient changes flow to", ["1/16", "1/2", "1/4", "1/8"], "A", "r⁴.", "Poiseuille"],
        ["HARD", "To double flow at the same pressure gradient, radius must rise by about", ["19%", "50%", "100%", "41%"], "A", "2^(1/4).", "Poiseuille"],
      ],
    },
    "Excretory system": {
      lesson: [
        { id: "neph", type: "text", heading: "Nephron", body: "Each kidney has about a million nephrons. Blood is filtered at the glomerulus into Bowman's capsule; the proximal tubule reabsorbs most water, Na⁺, glucose and amino acids; the loop of Henle builds the medullary concentration gradient; the distal tubule and collecting duct fine-tune Na⁺ (aldosterone) and water (ADH)." },
        { id: "f", type: "formula", label: "Renal clearance", expression: "C = UV/P;  inulin clearance = GFR (≈ 125 mL/min, 180 L/day);  PAH clearance ≈ renal plasma flow (≈ 650 mL/min);  filtration fraction = GFR/RPF" },
        { id: "note", type: "callout", variant: "note", body: "Of about 180 L filtered daily only 1–2 L become urine, so over 99% of filtered water is reabsorbed. Creatinine clearance approximates GFR clinically." },
      ],
      mcqs: [
        ["EASY", "The functional unit of the kidney is the", ["nephron", "alveolus", "neuron", "villus"], "A", "Filtration unit.", "Structure"],
        ["EASY", "Antidiuretic hormone increases", ["water reabsorption in the collecting duct", "glucose excretion", "GFR directly", "sodium excretion"], "A", "Aquaporins.", "Hormones"],
        ["MEDIUM", "GFR is measured most accurately by the clearance of", ["inulin", "glucose", "PAH", "urea"], "A", "Freely filtered, not reabsorbed or secreted.", "Clearance"],
        ["MEDIUM", "With GFR 125 mL/min and RPF 650 mL/min, the filtration fraction is about", ["0.19", "0.52", "5.2", "0.08"], "A", "125/650.", "Clearance"],
        ["HARD", "Urine inulin 30 mg/mL, urine flow 1 mL/min and plasma inulin 0.25 mg/mL give a GFR of", ["120 mL/min", "30 mL/min", "7.5 mL/min", "250 mL/min"], "A", "30 × 1/0.25.", "Clearance"],
        ["HARD", "If 180 L/day is filtered and 1.5 L/day excreted, the fraction of filtrate reabsorbed is about", ["99.2%", "90%", "98%", "1.5%"], "A", "1 − 1.5/180.", "Reabsorption"],
      ],
    },
    "Endocrine system": {
      lesson: [
        { id: "glands", type: "table", caption: "Major hormones", headers: ["Gland", "Hormone", "Main action"], rows: [["Pancreas (β cells)", "Insulin", "Lowers blood glucose"], ["Pancreas (α cells)", "Glucagon", "Raises blood glucose"], ["Thyroid", "T₃, T₄", "Raise metabolic rate"], ["Adrenal cortex", "Cortisol, aldosterone", "Stress response; Na⁺ retention"], ["Adrenal medulla", "Adrenaline", "Fight or flight"], ["Posterior pituitary", "ADH, oxytocin", "Water retention; uterine contraction"], ["Parathyroid", "PTH", "Raises blood Ca²⁺"]] },
        { id: "axis", type: "text", heading: "Hypothalamic–pituitary axes", body: "The hypothalamus releases hormones (TRH, CRH, GnRH) that control the anterior pituitary (TSH, ACTH, LH/FSH), which in turn controls target glands. Target-gland hormones feed back negatively on both. Type 1 diabetes is autoimmune loss of insulin; type 2 is insulin resistance." },
        { id: "f", type: "formula", label: "Hormone elimination", expression: "first-order: C = C₀(½)^(t/t½)" },
      ],
      mcqs: [
        ["EASY", "Insulin is secreted by", ["β cells of the pancreas", "α cells of the pancreas", "the thyroid", "the adrenal medulla"], "A", "Islets of Langerhans.", "Glands"],
        ["EASY", "The hormone that raises blood calcium is", ["parathyroid hormone", "calcitonin", "insulin", "ADH"], "A", "PTH.", "Glands"],
        ["MEDIUM", "High thyroxine levels suppress TSH release by", ["negative feedback", "positive feedback", "feedforward", "no mechanism"], "A", "HPT axis.", "Feedback"],
        ["MEDIUM", "Type 1 diabetes results from", ["autoimmune destruction of β cells", "insulin resistance only", "excess glucagon only", "thyroid failure"], "A", "No insulin.", "Disorders"],
        ["HARD", "A hormone with a 5 min half-life falls after 20 min to", ["1/16 of its level", "1/4 of its level", "1/8 of its level", "1/2 of its level"], "A", "Four half-lives.", "Elimination"],
        ["HARD", "Aldosterone acts on the kidney to", ["retain Na⁺ and excrete K⁺", "excrete Na⁺ and retain K⁺", "increase glucose excretion", "block water reabsorption"], "A", "Distal nephron.", "Hormones"],
      ],
    },
    "Nervous system": {
      lesson: [
        { id: "org", type: "text", heading: "Organisation", body: "The central nervous system (brain and spinal cord) integrates; the peripheral nervous system has somatic and autonomic parts. The sympathetic system (noradrenaline) prepares for fight or flight; the parasympathetic (acetylcholine) supports rest and digestion. A reflex arc runs receptor → sensory neuron → spinal cord → motor neuron → effector." },
        { id: "syn", type: "table", caption: "Neurotransmitters", headers: ["Transmitter", "Typical effect"], rows: [["Glutamate", "Main excitatory transmitter in the brain"], ["GABA", "Main inhibitory transmitter"], ["Acetylcholine", "Neuromuscular junction, parasympathetic"], ["Dopamine", "Movement and reward"], ["Noradrenaline", "Sympathetic, arousal"]] },
        { id: "f", type: "formula", label: "Conduction velocity", expression: "myelinated fibres v ≈ 6 m/s per µm of diameter (saltatory conduction);  unmyelinated v ∝ √d (≈ 0.5–2 m/s)" },
      ],
      mcqs: [
        ["EASY", "The main inhibitory neurotransmitter in the brain is", ["GABA", "glutamate", "dopamine", "acetylcholine"], "A", "Opens Cl⁻ channels.", "Transmitters"],
        ["EASY", "The fight-or-flight response is driven by the", ["sympathetic nervous system", "parasympathetic nervous system", "enteric nervous system only", "cerebellum"], "A", "Noradrenaline.", "Autonomic"],
        ["MEDIUM", "Myelin speeds conduction because the impulse", ["jumps between nodes of Ranvier", "travels in the myelin", "is chemical only", "slows at the axon hillock"], "A", "Saltatory conduction.", "Conduction"],
        ["MEDIUM", "Acetylcholine is the transmitter at the", ["neuromuscular junction", "sympathetic effector organs", "inhibitory brain synapses", "photoreceptor synapse only"], "A", "Skeletal muscle.", "Transmitters"],
        ["HARD", "A myelinated fibre 10 µm in diameter conducts at about", ["60 m/s", "6 m/s", "600 m/s", "1 m/s"], "A", "6 m/s per µm.", "Conduction"],
        ["HARD", "An impulse at that velocity travels 1 m in about", ["17 ms", "1.7 ms", "170 ms", "0.17 ms"], "A", "1/60 s.", "Conduction"],
      ],
    },
    "Gastrointestinal system": {
      lesson: [
        { id: "tract", type: "table", caption: "Digestive tract", headers: ["Region", "Main role"], rows: [["Mouth", "Chewing; salivary amylase starts starch digestion"], ["Stomach", "HCl (pH 1.5–3.5) and pepsin start protein digestion"], ["Small intestine", "Bile and pancreatic enzymes; villi and microvilli absorb nutrients"], ["Large intestine", "Water and electrolyte absorption; gut microbiota"], ["Liver", "Bile, metabolism, detoxification, glycogen storage"]] },
        { id: "horm", type: "text", heading: "Gut hormones", body: "Gastrin stimulates acid secretion; secretin (from duodenal acid) releases bicarbonate-rich pancreatic juice; cholecystokinin (from fats and proteins) causes gall-bladder contraction and enzyme secretion." },
        { id: "f", type: "formula", label: "Gastric emptying", expression: "approximately first-order: fraction remaining = (½)^(t/t½)" },
      ],
      mcqs: [
        ["EASY", "Protein digestion begins in the", ["stomach", "mouth", "large intestine", "oesophagus"], "A", "Pepsin.", "Tract"],
        ["EASY", "Most nutrient absorption occurs in the", ["small intestine", "stomach", "large intestine", "oesophagus"], "A", "Villi.", "Tract"],
        ["MEDIUM", "Bile emulsifies fats and is produced by the", ["liver", "gall bladder", "pancreas", "stomach"], "A", "Stored in gall bladder.", "Organs"],
        ["MEDIUM", "Secretin stimulates the pancreas to release", ["bicarbonate", "insulin", "pepsin", "bile"], "A", "Neutralises acid.", "Hormones"],
        ["HARD", "With a gastric emptying half-time of 60 min, the fraction of a meal left after 120 min is", ["25%", "50%", "12.5%", "0%"], "A", "Two half-times.", "Emptying"],
        ["HARD", "Cholecystokinin release is triggered mainly by", ["fats and proteins in the duodenum", "glucose in the mouth", "acid in the colon", "low blood pressure"], "A", "Gall-bladder contraction.", "Hormones"],
      ],
    },
  },

  "Medical Imaging Systems": {
    "X-ray imaging": {
      lesson: [
        { id: "prod", type: "text", heading: "Production", body: "Electrons accelerated by the tube voltage strike a tungsten anode, producing bremsstrahlung (continuous spectrum) and characteristic lines; only about 1% of the energy becomes X-rays, the rest heat. kVp sets photon energy and penetration; mAs sets photon quantity. A filter removes low-energy photons; a grid reduces scatter reaching the detector." },
        { id: "att", type: "formula", label: "Attenuation", expression: "I = I₀e^(−µx);  half-value layer HVL = 0.693/µ;  maximum photon energy (keV) = kVp;  λ_min (nm) = 1.24/kV" },
        { id: "contrast", type: "callout", variant: "note", body: "Contrast comes mainly from the photoelectric effect (∝ Z³/E³), so bone (high Z) and iodine or barium contrast agents stand out at lower kVp; Compton scatter dominates at higher energy and lowers contrast." },
      ],
      mcqs: [
        ["EASY", "Raising the tube kVp mainly increases", ["photon energy and penetration", "only the number of photons", "focal spot size", "exposure time"], "A", "Beam quality.", "Controls"],
        ["EASY", "Most energy in an X-ray tube is converted into", ["heat", "X-rays", "light", "sound"], "A", "≈ 99%.", "Production"],
        ["MEDIUM", "Bone appears bright on radiographs mainly because of", ["photoelectric absorption by high-Z calcium", "Compton scatter", "pair production", "coherent scatter only"], "A", "Z³ dependence.", "Contrast"],
        ["MEDIUM", "An exposure at 100 kVp produces photons of maximum energy", ["100 keV", "50 keV", "100 MeV", "1 keV"], "A", "Duane–Hunt limit.", "Spectrum"],
        ["HARD", "A beam passing through three half-value layers is reduced to", ["1/8", "1/3", "1/6", "1/9"], "A", "(½)³.", "Attenuation"],
        ["HARD", "An exposure of 80 kVp, 200 mA and 0.5 s produces heat units of", ["8000", "16 000", "800", "40 000"], "A", "80 × 200 × 0.5.", "Tube loading"],
      ],
    },
    "Computed tomography": {
      lesson: [
        { id: "prin", type: "text", heading: "Principle", body: "An X-ray tube and detector array rotate around the patient, measuring line integrals of attenuation from many angles. Images are reconstructed by filtered back-projection or iterative methods. Helical (spiral) CT moves the table continuously; multi-slice detectors cover more length per rotation." },
        { id: "hu", type: "formula", label: "Hounsfield units", expression: "HU = 1000(µ − µ_water)/µ_water;  water 0, air −1000, fat ≈ −100, soft tissue +20 to +60, dense bone up to +1000 or more" },
        { id: "dose", type: "formula", label: "Pitch and dose", expression: "pitch = table travel per rotation/beam collimation;  DLP = CTDI_vol × scan length;  effective dose ≈ k × DLP" },
        { id: "win", type: "callout", variant: "tip", body: "Window level and width map a chosen HU range onto display grey levels (lung, soft-tissue and bone windows)." },
      ],
      mcqs: [
        ["EASY", "On the Hounsfield scale, water is", ["0 HU", "−1000 HU", "+1000 HU", "100 HU"], "A", "Reference.", "Hounsfield"],
        ["EASY", "Air has a CT number of about", ["−1000 HU", "0 HU", "+1000 HU", "−100 HU"], "A", "µ ≈ 0.", "Hounsfield"],
        ["MEDIUM", "A tissue whose attenuation is 5% above water has a CT number of", ["+50 HU", "+5 HU", "+500 HU", "−50 HU"], "A", "1000 × 0.05.", "Hounsfield"],
        ["MEDIUM", "Table travel of 20 mm per rotation with 10 mm collimation gives a pitch of", ["2", "0.5", "10", "200"], "A", "20/10.", "Pitch"],
        ["HARD", "CTDI_vol 10 mGy over a 40 cm scan gives a DLP of", ["400 mGy·cm", "4 mGy·cm", "50 mGy·cm", "4000 mGy·cm"], "A", "10 × 40.", "Dose"],
        ["HARD", "With k = 0.015 mSv per mGy·cm, that scan's effective dose is about", ["6 mSv", "0.6 mSv", "60 mSv", "27 mSv"], "A", "0.015 × 400.", "Dose"],
      ],
    },
    "Single photon emission computed tomography": {
      lesson: [
        { id: "prin", type: "text", heading: "Principle", body: "A gamma-emitting radiopharmaceutical, most often ⁹⁹ᵐTc (140 keV, half-life 6 h, eluted from a ⁹⁹Mo generator), is injected. A rotating gamma camera — parallel-hole collimator, NaI(Tl) scintillation crystal, photomultiplier tubes and Anger position logic — records projections that are reconstructed into tomographic slices of function (perfusion, bone turnover)." },
        { id: "f", type: "formula", label: "Activity", expression: "A = A₀(½)^(t/t½);  1 mCi = 37 MBq" },
        { id: "lim", type: "callout", variant: "note", body: "SPECT resolution (≈ 8–12 mm) is limited by the collimator and worsens with distance from it; attenuation and scatter corrections improve quantitation. Hybrid SPECT/CT adds anatomy." },
      ],
      mcqs: [
        ["EASY", "The most widely used SPECT radionuclide is", ["technetium-99m", "fluorine-18", "carbon-11", "iodine-131 only"], "A", "140 keV gamma.", "Radionuclides"],
        ["EASY", "In a gamma camera the collimator", ["selects photons travelling in particular directions", "amplifies light", "converts gamma rays to electrons", "cools the crystal"], "A", "Defines geometry.", "Camera"],
        ["MEDIUM", "The scintillation crystal in a gamma camera is usually", ["NaI(Tl)", "BGO", "silicon", "lead"], "A", "High light output.", "Camera"],
        ["MEDIUM", "An activity of 20 mCi equals", ["740 MBq", "20 MBq", "370 MBq", "74 MBq"], "A", "20 × 37.", "Units"],
        ["HARD", "After 24 h, a ⁹⁹ᵐTc dose has decayed to", ["1/16", "1/4", "1/24", "1/8"], "A", "Four half-lives.", "Decay"],
        ["HARD", "SPECT spatial resolution degrades mainly with", ["increasing distance from the collimator", "higher photon energy only", "shorter scan time", "smaller patient size"], "A", "Collimator geometry.", "Resolution"],
      ],
    },
    "Positron emission tomography": {
      lesson: [
        { id: "prin", type: "text", heading: "Principle", body: "A positron emitter (¹⁸F, t½ 110 min; ¹¹C 20 min; ¹³N 10 min; ¹⁵O 2 min) emits a positron that annihilates with an electron, producing two 511 keV photons travelling in nearly opposite directions. Rings of detectors (BGO, LSO, LYSO) record coincidences along lines of response; no collimator is needed, so sensitivity is higher than SPECT. ¹⁸F-FDG maps glucose uptake in tumours and brain." },
        { id: "f", type: "formula", label: "Time of flight and SUV", expression: "TOF localisation Δx = cΔt/2;  SUV = tissue activity concentration/(injected activity/body mass)" },
      ],
      mcqs: [
        ["EASY", "Positron annihilation produces two photons of", ["511 keV each", "140 keV each", "1.02 MeV each", "64 keV each"], "A", "Electron rest mass.", "Physics"],
        ["EASY", "The tracer ¹⁸F-FDG measures", ["glucose metabolism", "blood flow only", "bone density", "oxygen in air"], "A", "Glucose analogue.", "Tracers"],
        ["MEDIUM", "PET does not need a physical collimator because it uses", ["coincidence detection", "single-photon counting", "X-ray transmission", "magnetic fields"], "A", "Electronic collimation.", "Detection"],
        ["MEDIUM", "After 220 min, an ¹⁸F dose has decayed to about", ["25%", "50%", "12.5%", "6%"], "A", "Two half-lives.", "Decay"],
        ["HARD", "A timing resolution of 500 ps localises an event along the line of response to about", ["7.5 cm", "15 cm", "0.75 cm", "75 cm"], "A", "3 × 10⁸ × 5 × 10⁻¹⁰/2.", "Time of flight"],
        ["HARD", "A lesion at 15 kBq/mL after 370 MBq in a 74 kg patient has an SUV of about", ["3", "1", "15", "0.3"], "A", "15 000/(370 × 10⁶/74 000).", "SUV"],
      ],
    },
    "Magnetic resonance imaging": {
      lesson: [
        { id: "lar", type: "formula", label: "Larmor precession", expression: "f = (γ/2π)B₀;  for ¹H, γ/2π = 42.58 MHz/T (63.9 MHz at 1.5 T, 127.7 MHz at 3 T)" },
        { id: "relax", type: "formula", label: "Relaxation", expression: "T1 recovery M_z = M₀(1 − e^(−t/T1));  T2 decay M_xy = M₀e^(−t/T2);  T2 < T1" },
        { id: "wt", type: "table", caption: "Weighting", headers: ["Image", "TR", "TE", "Bright"], rows: [["T1-weighted", "Short", "Short", "Fat"], ["T2-weighted", "Long", "Long", "Fluid (CSF, oedema)"], ["Proton density", "Long", "Short", "Proton-rich tissue"]] },
        { id: "enc", type: "text", heading: "Spatial encoding and safety", body: "Gradient coils select a slice and encode position by frequency and phase; data fill k-space and are Fourier transformed. Gadolinium contrast shortens T1. Hazards include ferromagnetic projectiles, implants, RF heating (SAR) and acoustic noise." },
      ],
      mcqs: [
        ["EASY", "MRI images mainly the signal from", ["hydrogen nuclei (protons)", "electrons", "X-ray photons", "positrons"], "A", "Water and fat.", "Physics"],
        ["EASY", "Cerebrospinal fluid appears bright on", ["T2-weighted images", "T1-weighted images", "CT bone windows", "X-ray films"], "A", "Long T2.", "Weighting"],
        ["MEDIUM", "The Larmor frequency of protons at 1.5 T is about", ["63.9 MHz", "42.6 MHz", "127.7 MHz", "15 MHz"], "A", "42.58 × 1.5.", "Larmor"],
        ["MEDIUM", "Gadolinium contrast agents work mainly by", ["shortening T1", "lengthening T1", "absorbing X-rays", "emitting positrons"], "A", "Paramagnetic.", "Contrast"],
        ["HARD", "After a time equal to T1, longitudinal magnetisation has recovered to about", ["63%", "37%", "50%", "86%"], "A", "1 − e^(−1).", "Relaxation"],
        ["HARD", "A gradient of 10 mT/m over 10 cm shifts proton frequency across that distance by about", ["42.6 kHz", "4.26 kHz", "426 kHz", "42.6 MHz"], "A", "42.58 MHz/T × 1 mT.", "Gradients"],
      ],
    },
    "Ultrasound imaging": {
      lesson: [
        { id: "phys", type: "formula", label: "Basics", expression: "λ = c/f (c ≈ 1540 m/s);  depth = ct/2;  acoustic impedance Z = ρc;  intensity reflection R = [(Z₂ − Z₁)/(Z₂ + Z₁)]²" },
        { id: "att", type: "formula", label: "Attenuation and frame rate", expression: "≈ 0.5 dB/(cm·MHz) in soft tissue (round trip counts twice);  PRF_max = c/(2d);  frame rate = PRF/lines per frame" },
        { id: "modes", type: "text", heading: "Transducers and modes", body: "Piezoelectric (PZT) elements transmit and receive pulses of 2–15 MHz. Higher frequency improves resolution but reduces penetration. A-mode shows echo amplitude, B-mode a grey-scale image, M-mode motion over time and Doppler modes show flow. Coupling gel removes air, which reflects almost all sound." },
      ],
      mcqs: [
        ["EASY", "Ultrasound transducers use the", ["piezoelectric effect", "photoelectric effect", "Hall effect", "Seebeck effect"], "A", "PZT.", "Transducers"],
        ["EASY", "Coupling gel is used because air", ["reflects almost all ultrasound", "absorbs gel", "speeds up sound", "improves resolution"], "A", "Impedance mismatch.", "Coupling"],
        ["MEDIUM", "A 5 MHz wave in soft tissue has a wavelength of about", ["0.31 mm", "3.1 mm", "0.031 mm", "31 mm"], "A", "1540/5 × 10⁶.", "Wavelength"],
        ["MEDIUM", "An echo returning after 65 µs comes from a depth of about", ["5 cm", "10 cm", "2.5 cm", "1 cm"], "A", "1540 × 65 × 10⁻⁶/2.", "Depth"],
        ["HARD", "At a soft tissue (Z = 1.63) to bone (Z = 7.8 MRayl) interface, the reflected intensity fraction is about", ["0.43", "0.65", "0.10", "0.99"], "A", "(6.17/9.43)².", "Reflection"],
        ["HARD", "Imaging to 15 cm with 128 lines per frame allows a maximum frame rate of about", ["40 frames/s", "5100 frames/s", "400 frames/s", "4 frames/s"], "A", "1540/(2 × 0.15)/128.", "Frame rate"],
      ],
    },
  },

  Biomechanics: {
    "Statics of joints and free-body diagrams": {
      lesson: [
        { id: "eq", type: "formula", label: "Equilibrium", expression: "ΣF = 0 and ΣM = 0 about any point;  mechanical advantage = effort arm/load arm" },
        { id: "lev", type: "table", caption: "Lever classes in the body", headers: ["Class", "Arrangement", "Example"], rows: [["First", "Fulcrum between effort and load", "Head nodding on the atlas"], ["Second", "Load between fulcrum and effort", "Rising on the toes"], ["Third", "Effort between fulcrum and load", "Elbow flexion by biceps (most common)"]] },
        { id: "ex", type: "example", title: "Elbow flexion", question: "Forearm horizontal holds 50 N at 30 cm from the elbow; forearm weight 15 N acts at 15 cm; biceps inserts 4 cm from the elbow. Find the biceps force.", steps: ["Moments about the elbow: F_m × 4 = 50 × 30 + 15 × 15.", "F_m = (1500 + 225)/4 = 431 N.", "Joint reaction = 431 − 50 − 15 ≈ 366 N (downward on the forearm)."], answer: "≈ 431 N, many times the load held" },
      ],
      mcqs: [
        ["EASY", "Elbow flexion by the biceps is a lever of class", ["third", "first", "second", "fourth"], "A", "Effort between fulcrum and load.", "Levers"],
        ["EASY", "Static equilibrium requires", ["zero net force and zero net moment", "zero net force only", "zero velocity only", "maximum muscle force"], "A", "Two conditions.", "Equilibrium"],
        ["MEDIUM", "Most muscles in the body work at a mechanical advantage that is", ["less than 1", "greater than 1", "exactly 1", "infinite"], "A", "Short effort arms.", "Levers"],
        ["MEDIUM", "In the elbow example, the mechanical advantage of the biceps for the 50 N load is about", ["0.13", "7.5", "1", "0.5"], "A", "4/30.", "Levers"],
        ["HARD", "In the elbow example (50 N at 30 cm, forearm 15 N at 15 cm, biceps at 4 cm), the biceps force is about", ["431 N", "375 N", "65 N", "1725 N"], "A", "(1500 + 225)/4.", "Moments"],
        ["HARD", "In single-leg stance, a 700 N person (583 N above the hip acting 10 cm medially) with abductors at 5 cm has a hip joint force of about", ["1750 N (2.5 BW)", "700 N (1 BW)", "1166 N (1.7 BW)", "3500 N (5 BW)"], "A", "Abductors 1166 N + 583 N.", "Hip"],
      ],
    },
    "Gait analysis": {
      lesson: [
        { id: "cyc", type: "text", heading: "Gait cycle", body: "A gait cycle runs from heel strike to the next heel strike of the same foot. In walking, stance takes about 60% and swing about 40%, with two periods of double support (about 10% each). Events: initial contact, loading response, midstance, terminal stance (heel off), pre-swing (toe off), swing. Running has a flight phase and no double support." },
        { id: "par", type: "formula", label: "Parameters", expression: "speed = stride length × cadence/2 (cadence in steps/min, one stride = two steps);  Froude number Fr = v²/(gL)" },
        { id: "tools", type: "text", heading: "Tools", body: "Optical motion capture with skin markers gives joint angles; force plates record ground reaction forces (a double-humped vertical curve peaking near 1.1–1.2 body weight in walking); EMG shows muscle timing. Walking behaves like an inverted pendulum, which limits speed to about Fr ≈ 1." },
      ],
      mcqs: [
        ["EASY", "In normal walking, the stance phase takes about", ["60% of the gait cycle", "40% of the gait cycle", "90% of the gait cycle", "20% of the gait cycle"], "A", "Swing ≈ 40%.", "Gait cycle"],
        ["EASY", "A feature present in running but not walking is", ["a flight phase", "double support", "heel strike only", "a stance phase"], "A", "Both feet off the ground.", "Running"],
        ["MEDIUM", "Ground reaction forces in gait are measured with", ["force plates", "goniometers", "accelerometers only", "EMG electrodes"], "A", "Kinetics.", "Tools"],
        ["MEDIUM", "The vertical ground reaction force in walking peaks at about", ["1.1–1.2 body weight", "0.5 body weight", "3–5 body weight", "10 body weight"], "A", "Double hump.", "Kinetics"],
        ["HARD", "A stride length of 1.4 m at a cadence of 110 steps/min gives a walking speed of about", ["1.28 m/s", "2.57 m/s", "0.64 m/s", "154 m/s"], "A", "1.4 × 55/60.", "Parameters"],
        ["HARD", "With leg length 0.9 m, the inverted-pendulum limit (Fr = 1) on walking speed is about", ["3.0 m/s", "1.0 m/s", "9.8 m/s", "0.9 m/s"], "A", "√(9.81 × 0.9).", "Froude number"],
      ],
    },
    "Mechanical properties of bone": {
      lesson: [
        { id: "comp", type: "text", heading: "Composition and structure", body: "Bone is a composite of hydroxyapatite mineral (≈ 65–70% by mass) and type I collagen. Cortical (compact) bone is dense (porosity 5–10%) and forms shafts; cancellous (trabecular) bone is porous (50–90%) and fills ends of long bones and vertebrae." },
        { id: "props", type: "table", caption: "Typical properties", headers: ["Property", "Cortical", "Cancellous"], rows: [["Elastic modulus", "≈ 17–20 GPa (longitudinal)", "≈ 0.1–2 GPa"], ["Compressive strength", "≈ 190 MPa", "≈ 2–10 MPa"], ["Tensile strength", "≈ 130 MPa", "—"]] },
        { id: "beh", type: "text", heading: "Behaviour", body: "Bone is anisotropic (stiffest and strongest along the shaft), viscoelastic (stiffer at higher strain rates) and strongest in compression, weakest in shear. By Wolff's law it remodels to the loads it carries; stiff implants cause stress shielding and bone loss. Cancellous bone modulus scales roughly with apparent density squared." },
        { id: "f", type: "formula", label: "Stress and strain", expression: "σ = F/A;  ε = σ/E;  bending σ = My/I" },
      ],
      mcqs: [
        ["EASY", "The main mineral of bone is", ["hydroxyapatite", "calcite", "silica", "magnetite"], "A", "Calcium phosphate.", "Composition"],
        ["EASY", "Bone is strongest under", ["compression", "shear", "torsion", "tension only"], "A", "Typical loading.", "Behaviour"],
        ["MEDIUM", "Wolff's law states that bone", ["remodels according to the loads placed on it", "never changes after growth", "weakens under load", "is isotropic"], "A", "Adaptation.", "Remodelling"],
        ["MEDIUM", "Loss of bone around a much stiffer implant is called", ["stress shielding", "stress concentration", "fatigue", "creep"], "A", "Load bypasses bone.", "Implants"],
        ["HARD", "A cortical area of 350 mm² carrying 2100 N with E = 17 GPa has a strain of about", ["350 µε", "35 µε", "3500 µε", "6 µε"], "A", "6 MPa/17 GPa.", "Stress and strain"],
        ["HARD", "If cancellous modulus scales with density squared, halving apparent density changes modulus to", ["one-quarter", "one-half", "one-eighth", "unchanged"], "A", "(½)².", "Density"],
      ],
    },
    "Mechanics of soft tissues": {
      lesson: [
        { id: "ten", type: "text", heading: "Tendons and ligaments", body: "Parallel collagen fibres give a non-linear stress–strain curve: a toe region as crimped fibres straighten, a linear region (E ≈ 1–1.5 GPa for tendon), then failure at about 50–100 MPa and roughly 8–10% strain." },
        { id: "cart", type: "text", heading: "Cartilage and skin", body: "Articular cartilage is biphasic: a solid matrix of collagen and proteoglycans with 70–80% water. Fluid flow gives creep and stress relaxation and very low friction. Skin is anisotropic (Langer's lines) and highly non-linear." },
        { id: "visc", type: "formula", label: "Viscoelastic models", expression: "Maxwell (spring + dashpot in series): stress relaxation σ = σ₀e^(−t/τ), τ = η/E;  Kelvin–Voigt (in parallel): creep;  standard linear solid combines both" },
      ],
      mcqs: [
        ["EASY", "The initial low-stiffness region of a tendon's stress–strain curve is the", ["toe region", "yield region", "plastic region", "failure region"], "A", "Crimp straightening.", "Tendons"],
        ["EASY", "Articular cartilage is modelled as biphasic because it contains", ["a solid matrix and interstitial water", "two types of bone", "muscle and fat", "air and water"], "A", "70–80% water.", "Cartilage"],
        ["MEDIUM", "Gradual deformation under constant load is", ["creep", "stress relaxation", "hysteresis", "fracture"], "A", "Viscoelastic.", "Viscoelasticity"],
        ["MEDIUM", "The Maxwell model best describes", ["stress relaxation", "creep under constant stress", "elastic behaviour only", "plastic yielding"], "A", "Series spring–dashpot.", "Models"],
        ["HARD", "A Maxwell element with η = 10⁹ Pa·s and E = 10⁸ Pa relaxes to 37% of initial stress in", ["10 s", "1 s", "100 s", "0.1 s"], "A", "τ = η/E.", "Models"],
        ["HARD", "An Achilles tendon (80 mm²) carrying 4000 N with E = 1.2 GPa has a strain of about", ["4.2%", "0.42%", "42%", "50%"], "A", "50 MPa/1200 MPa.", "Tendons"],
      ],
    },
  },

  "Biomaterials and Tissue Engineering": {
    "Classes of biomaterials": {
      lesson: [
        { id: "tab", type: "table", caption: "Biomaterial classes", headers: ["Class", "Examples", "Uses"], rows: [["Metals", "316L stainless steel, Ti-6Al-4V, Co-Cr alloys", "Bone plates, hip stems, stents"], ["Ceramics", "Alumina, zirconia (bioinert); hydroxyapatite, Bioglass (bioactive); TCP (resorbable)", "Femoral heads, coatings, bone grafts"], ["Polymers", "UHMWPE, PMMA, silicone, PLA/PGA", "Joint liners, bone cement, implants, sutures"], ["Carbon-based", "Pyrolytic carbon, graphene, CNTs", "Heart valve leaflets, sensors"], ["Composites", "HA–polymer, carbon-fibre reinforced", "Bone substitutes"]] },
        { id: "mod", type: "text", heading: "Stiffness matching", body: "Moduli: cortical bone ≈ 18 GPa, Ti-6Al-4V ≈ 110 GPa, 316L ≈ 200 GPa, Co-Cr ≈ 220 GPa, alumina ≈ 380 GPa, PMMA ≈ 3 GPa, UHMWPE ≈ 1 GPa. Titanium's lower modulus and excellent corrosion resistance make it preferred for bone implants." },
        { id: "rom", type: "formula", label: "Rule of mixtures (composites)", expression: "upper (Voigt) E = V_fE_f + V_mE_m;  lower (Reuss) 1/E = V_f/E_f + V_m/E_m" },
      ],
      mcqs: [
        ["EASY", "Hip joint liners are commonly made of", ["UHMWPE", "PMMA", "alumina only", "silicone"], "A", "Wear-resistant polymer.", "Polymers"],
        ["EASY", "Bone cement is", ["PMMA", "PLA", "titanium", "hydroxyapatite"], "A", "Acrylic.", "Polymers"],
        ["MEDIUM", "Among common implant metals, the one with modulus closest to bone is", ["Ti-6Al-4V", "316L stainless steel", "Co-Cr alloy", "alumina"], "A", "≈ 110 GPa.", "Metals"],
        ["MEDIUM", "A bioactive ceramic that bonds to bone is", ["hydroxyapatite", "alumina", "zirconia", "UHMWPE"], "A", "Forms apatite bond.", "Ceramics"],
        ["HARD", "30% HA (E = 100 GPa) in a polymer (E = 2 GPa) has a Voigt upper-bound modulus of about", ["31.4 GPa", "2.8 GPa", "51 GPa", "70.6 GPa"], "A", "0.3 × 100 + 0.7 × 2.", "Composites"],
        ["HARD", "Its Reuss lower-bound modulus is about", ["2.8 GPa", "31.4 GPa", "1.4 GPa", "10 GPa"], "A", "1/(0.003 + 0.35).", "Composites"],
      ],
    },
    "Biocompatibility, bioactivity and biodegradation": {
      lesson: [
        { id: "def", type: "text", heading: "Biocompatibility", body: "Biocompatibility is the ability of a material to perform with an appropriate host response in a specific application. On implantation, proteins adsorb within seconds (the Vroman effect describes their exchange), followed by acute and chronic inflammation, a foreign-body reaction with macrophages and giant cells, and often a fibrous capsule. ISO 10993 tests cover cytotoxicity, sensitisation, irritation, genotoxicity, haemocompatibility and implantation." },
        { id: "class", type: "table", caption: "Tissue response", headers: ["Type", "Example", "Interface"], rows: [["Bioinert", "Alumina, titanium", "Thin fibrous layer or direct apposition"], ["Bioactive", "45S5 Bioglass, hydroxyapatite", "Chemical bond to bone"], ["Bioresorbable", "PLA, PGA, TCP", "Replaced by tissue over time"]] },
        { id: "deg", type: "text", heading: "Degradation", body: "Polyesters degrade by hydrolysis of ester bonds; PGA degrades faster than PLA, and amorphous PLGA 50:50 fastest. Metals resist corrosion through passive oxide films (TiO₂, Cr₂O₃); fretting and crevice corrosion release ions." },
        { id: "f", type: "formula", label: "First-order mass loss", expression: "fraction remaining = (½)^(t/t½)" },
      ],
      mcqs: [
        ["EASY", "Biocompatibility testing follows the standard series", ["ISO 10993", "ISO 9001", "IEC 60601", "ISO 14001"], "A", "Biological evaluation.", "Testing"],
        ["EASY", "Titanium resists corrosion because of", ["a passive TiO₂ film", "its high density", "magnetism", "its low melting point"], "A", "Oxide layer.", "Corrosion"],
        ["MEDIUM", "A material that forms a direct chemical bond with bone is", ["bioactive", "bioinert", "cytotoxic", "radiopaque"], "A", "Bioglass.", "Response"],
        ["MEDIUM", "The first event after implanting a material is", ["protein adsorption on its surface", "fibrous capsule formation", "cell division in the implant", "complete degradation"], "A", "Within seconds.", "Host response"],
        ["HARD", "A scaffold with a mass half-life of 6 months retains after 18 months about", ["12.5%", "25%", "33%", "0%"], "A", "Three half-lives.", "Degradation"],
        ["HARD", "Among these polyesters, the fastest to hydrolyse is", ["PLGA 50:50", "PLLA", "PCL", "UHMWPE"], "A", "Amorphous copolymer.", "Degradation"],
      ],
    },
    "Principles of tissue engineering": {
      lesson: [
        { id: "triad", type: "text", heading: "The tissue-engineering triad", body: "Tissue engineering combines cells (autologous, allogeneic, embryonic stem cells, induced pluripotent stem cells, mesenchymal stem cells), scaffolds (temporary three-dimensional supports) and signals (growth factors, mechanical stimulation in bioreactors) to regenerate tissue. Clinical examples include tissue-engineered skin and autologous chondrocyte implantation for cartilage." },
        { id: "req", type: "table", caption: "Scaffold requirements", headers: ["Property", "Reason"], rows: [["Biocompatible and degradable", "Replaced by new tissue"], ["High, interconnected porosity", "Cell migration and nutrient transport (≈ 100–400 µm pores for bone)"], ["Suitable mechanics", "Match the tissue"], ["Surface chemistry", "Cell attachment"]] },
        { id: "f", type: "formula", label: "Design numbers", expression: "porosity = 1 − ρ_scaffold/ρ_material;  diffusion time t ≈ x²/(2D) (O₂ supply limits thick constructs to ≈ 100–200 µm without vessels)" },
      ],
      mcqs: [
        ["EASY", "The three elements of tissue engineering are cells, scaffolds and", ["signals", "electrodes", "antibiotics", "X-rays"], "A", "Growth factors and stimuli.", "Triad"],
        ["EASY", "Cells reprogrammed from adult cells to a pluripotent state are", ["induced pluripotent stem cells", "embryonic stem cells", "red blood cells", "platelets"], "A", "iPSCs.", "Cells"],
        ["MEDIUM", "A major obstacle for thick engineered tissues is", ["vascularisation and oxygen supply", "too much oxygen", "lack of water", "excess stiffness"], "A", "Diffusion limit.", "Challenges"],
        ["MEDIUM", "Seeding 10⁶ cells/cm³ into a 2 cm³ scaffold needs", ["2 × 10⁶ cells", "10⁶ cells", "5 × 10⁵ cells", "2 × 10⁷ cells"], "A", "10⁶ × 2.", "Seeding"],
        ["HARD", "A scaffold of density 0.15 g/cm³ made from a polymer of density 1.25 g/cm³ has a porosity of", ["88%", "12%", "83%", "92%"], "A", "1 − 0.15/1.25.", "Porosity"],
        ["HARD", "With D = 2 × 10⁻⁹ m²/s, oxygen diffuses 200 µm in roughly", ["10 s", "100 s", "1 s", "1000 s"], "A", "(2 × 10⁻⁴)²/(4 × 10⁻⁹).", "Diffusion"],
      ],
    },
    "Biomaterial characterisation: AFM, electron microscopy and FTIR": {
      lesson: [
        { id: "tab", type: "table", caption: "Techniques", headers: ["Technique", "Information"], rows: [["Atomic force microscopy", "Nanoscale topography, roughness, local stiffness (force spectroscopy)"], ["Scanning electron microscopy", "Surface morphology, fibre and pore size; EDS gives elements"], ["Transmission electron microscopy", "Internal structure of thin sections"], ["FTIR spectroscopy", "Functional groups and chemical bonds"], ["X-ray diffraction", "Crystalline phases and crystallinity"], ["Contact angle", "Wettability (< 90°: hydrophilic)"]] },
        { id: "ftir", type: "text", heading: "FTIR bands", body: "O–H stretch ≈ 3300 cm⁻¹; ester C=O ≈ 1750 cm⁻¹ (PLA, PCL); amide I ≈ 1650 cm⁻¹ (proteins, collagen); phosphate ≈ 1030 cm⁻¹ (hydroxyapatite). Non-conductive polymers need a thin gold or carbon coating for SEM." },
        { id: "f", type: "formula", label: "AFM force and wavenumber", expression: "cantilever force F = kΔz;  wavelength (µm) = 10⁴/wavenumber (cm⁻¹)" },
      ],
      mcqs: [
        ["EASY", "Surface morphology of an electrospun mat is usually examined by", ["SEM", "FTIR", "XRD", "NMR only"], "A", "High-resolution imaging.", "Techniques"],
        ["EASY", "FTIR identifies", ["chemical functional groups", "elastic modulus", "pore size directly", "crystal grain size only"], "A", "Vibrational spectra.", "Techniques"],
        ["MEDIUM", "Polymer samples are coated with gold before SEM to", ["make the surface conductive", "increase roughness", "stain proteins", "measure stiffness"], "A", "Prevent charging.", "SEM"],
        ["MEDIUM", "An FTIR band near 1030 cm⁻¹ in a bone graft indicates", ["phosphate groups", "ester carbonyl", "amide I", "O–H stretch"], "A", "Hydroxyapatite.", "FTIR"],
        ["HARD", "An AFM cantilever of k = 0.1 N/m deflected by 10 nm exerts a force of", ["1 nN", "10 nN", "0.1 nN", "1 µN"], "A", "0.1 × 10⁻⁸.", "AFM"],
        ["HARD", "The amide I band at 1650 cm⁻¹ corresponds to a wavelength of about", ["6.1 µm", "0.61 µm", "61 µm", "1.65 µm"], "A", "10⁴/1650.", "FTIR"],
      ],
    },
    "Scaffold fabrication: electrospinning and 3D bioprinting": {
      lesson: [
        { id: "es", type: "text", heading: "Electrospinning", body: "A polymer solution pumped through a needle at 10–30 kV forms a Taylor cone and a jet that whips and dries into nano- to micro-fibres on a grounded collector, mimicking extracellular matrix. Fibre diameter depends on voltage, flow rate, distance, concentration and viscosity; a rotating drum aligns fibres." },
        { id: "bp", type: "table", caption: "3D printing and bioprinting", headers: ["Method", "Feature"], rows: [["Fused deposition modelling", "Melt extrusion of PCL or PLA"], ["Stereolithography", "Light-cured resins, high resolution"], ["Selective laser sintering", "Powder fusion"], ["Extrusion bioprinting", "Cell-laden bioinks (alginate, GelMA); shear stress affects viability"], ["Inkjet and laser-assisted bioprinting", "Droplets of cells at high resolution"]] },
        { id: "other", type: "callout", variant: "note", body: "Conventional methods include solvent casting with salt leaching (porosity ≈ porogen volume fraction), freeze-drying, gas foaming and phase separation." },
      ],
      mcqs: [
        ["EASY", "Electrospinning produces", ["nano- to micro-scale fibres", "solid blocks", "hydrogels only", "metal foams"], "A", "ECM-like mats.", "Electrospinning"],
        ["EASY", "A bioink is", ["a cell-laden printable material", "a printer cartridge dye", "a conductive polymer", "a sterilising agent"], "A", "Bioprinting.", "Bioprinting"],
        ["MEDIUM", "Aligned electrospun fibres are obtained with a", ["rotating drum collector", "flat stationary plate only", "lower voltage only", "salt bath"], "A", "Mechanical alignment.", "Electrospinning"],
        ["MEDIUM", "In salt leaching, the final porosity is set mainly by", ["the volume fraction of salt porogen", "the printing speed", "the electric field", "laser power"], "A", "Porogen removed.", "Conventional"],
        ["HARD", "15 kV applied over a 15 cm tip-to-collector gap gives a nominal field of", ["1 kV/cm", "10 kV/cm", "0.1 kV/cm", "225 kV/cm"], "A", "15/15.", "Electrospinning"],
        ["HARD", "Printing a 10 mm tall construct with 0.2 mm layers needs", ["50 layers", "20 layers", "200 layers", "5 layers"], "A", "10/0.2.", "3D printing"],
      ],
    },
    "Artificial organs": {
      lesson: [
        { id: "tab", type: "table", caption: "Examples", headers: ["Device", "Function"], rows: [["Haemodialyser (artificial kidney)", "Removes solutes and water"], ["Membrane oxygenator (heart–lung machine, ECMO)", "Adds O₂, removes CO₂"], ["Ventricular assist device, total artificial heart", "Pumps blood (continuous-flow LVADs)"], ["Artificial pancreas", "CGM + insulin pump with closed-loop control"], ["Cochlear implant", "Electrically stimulates the auditory nerve"], ["Prosthetic heart valves", "Mechanical (durable, need anticoagulation) or bioprosthetic (limited durability)"]] },
        { id: "f", type: "formula", label: "Performance", expression: "oxygenator O₂ transfer = Q × (C_out − C_in);  pump hydraulic power = ΔP × Q" },
      ],
      mcqs: [
        ["EASY", "A heart–lung machine uses an oxygenator to", ["add oxygen and remove CO₂ from blood", "filter urea", "pace the heart", "deliver insulin"], "A", "Gas exchange.", "Devices"],
        ["EASY", "A cochlear implant stimulates the", ["auditory nerve", "optic nerve", "vagus nerve", "spinal cord"], "A", "Hearing.", "Devices"],
        ["MEDIUM", "Mechanical heart valves require lifelong", ["anticoagulation", "insulin", "dialysis", "pacing"], "A", "Thrombosis risk.", "Valves"],
        ["MEDIUM", "An artificial pancreas combines continuous glucose monitoring with", ["a closed-loop insulin pump", "a dialyser", "an oxygenator", "a pacemaker"], "A", "Automated dosing.", "Devices"],
        ["HARD", "An oxygenator with blood flow 5 L/min raising O₂ content from 150 to 200 mL/L transfers about", ["250 mL O₂/min", "50 mL O₂/min", "1000 mL O₂/min", "25 mL O₂/min"], "A", "5 × 50.", "Oxygenator"],
        ["HARD", "An LVAD pumping 5 L/min against 100 mmHg delivers a hydraulic power of about", ["1.1 W", "11 W", "0.11 W", "500 W"], "A", "13 332 Pa × 8.33 × 10⁻⁵ m³/s.", "Pump power"],
      ],
    },
    "Organoids and organ-on-chip": {
      lesson: [
        { id: "org", type: "text", heading: "Organoids", body: "Organoids are three-dimensional, self-organising structures grown from pluripotent or adult stem cells (e.g. Lgr5⁺ intestinal stem cells) in a matrix such as Matrigel. They reproduce key features of the organ and are used for disease modelling, drug screening and personalised medicine. Limitations: no vasculature, batch variability and necrotic cores beyond about 0.5 mm." },
        { id: "ooc", type: "text", heading: "Organ-on-chip", body: "Microfluidic devices culture living cells in channels that recreate tissue interfaces, flow and mechanical forces — for example a lung-on-chip with an air–blood barrier stretched cyclically to mimic breathing. Flow is laminar (very low Reynolds number), and wall shear stress can be set to physiological values." },
        { id: "f", type: "formula", label: "Wall shear in a wide rectangular channel", expression: "τ = 6µQ/(wh²)  (w width, h height)" },
      ],
      mcqs: [
        ["EASY", "Organoids are grown from", ["stem cells", "red blood cells", "bacteria", "platelets"], "A", "Self-organisation.", "Organoids"],
        ["EASY", "Organ-on-chip devices are based on", ["microfluidics", "X-ray imaging", "nuclear medicine", "MRI"], "A", "Microchannels.", "Organ-on-chip"],
        ["MEDIUM", "A major limitation of current organoids is the lack of", ["vasculature", "cells", "DNA", "any 3D structure"], "A", "Diffusion-limited.", "Limitations"],
        ["MEDIUM", "Flow in organ-on-chip channels is usually", ["laminar", "fully turbulent", "supersonic", "pulsatile only by design"], "A", "Low Reynolds number.", "Flow"],
        ["HARD", "A 1 mm wide, 100 µm high channel with 1 µL/min of medium (µ = 1 mPa·s) has a wall shear stress of about", ["0.01 Pa", "0.1 Pa", "1 Pa", "0.001 Pa"], "A", "6 × 10⁻³ × 1.67 × 10⁻¹¹/(10⁻³ × 10⁻⁸).", "Shear"],
        ["HARD", "Halving the channel height at the same flow rate multiplies the wall shear by", ["4", "2", "8", "1/4"], "A", "τ ∝ 1/h².", "Shear"],
      ],
    },
  },
};
