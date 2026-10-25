// BM · Sensors, Bioinstrumentation and Medical Equipment topics not shared with other branches: lessons and practice
// MCQs (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const BM_INSTRUMENTATION: Record<string, Record<string, TopicContent>> = {
  "Sensors and Signal Conditioning": {
    "Electrochemical and optical sensors": {
      lesson: [
        { id: "types", type: "table", caption: "Electrochemical sensors", headers: ["Type", "Measures", "Example"], rows: [["Potentiometric", "Voltage at zero current", "pH glass electrode, ion-selective electrodes, ISFET"], ["Amperometric", "Current at fixed potential", "Clark O₂ electrode, glucose oxidase biosensor"], ["Conductometric", "Conductance", "Urea and electrolyte sensors"]] },
        { id: "nernst", type: "formula", label: "Nernst response", expression: "E = E⁰ + (2.303RT/nF) log a;  slope 59.2 mV/decade at 25 °C, 61.5 mV at 37 °C (n = 1)" },
        { id: "opt", type: "text", heading: "Optical sensors", body: "Photodiodes and phototransistors convert light to current; fibre-optic sensors measure pressure, temperature and oxygen in vivo; absorbance sensors follow Beer–Lambert A = εlc; surface plasmon resonance and fluorescence detect binding in biosensors." },
      ],
      mcqs: [
        ["EASY", "A pH glass electrode is a", ["potentiometric sensor", "amperometric sensor", "conductometric sensor", "thermal sensor"], "A", "Voltage at zero current.", "Types"],
        ["EASY", "The Clark electrode measures", ["dissolved oxygen", "pH", "temperature", "sodium"], "A", "Amperometric O₂ reduction.", "Types"],
        ["MEDIUM", "An ideal pH electrode at 25 °C changes its output by", ["59.2 mV per pH unit", "1 mV per pH unit", "592 mV per pH unit", "29.6 mV per pH unit"], "A", "Nernst slope.", "Nernst"],
        ["MEDIUM", "An amperometric glucose sensor of sensitivity 2 nA/mM at 6 mM glucose gives", ["12 nA", "3 nA", "8 nA", "0.33 nA"], "A", "2 × 6.", "Amperometric"],
        ["HARD", "Blood pH falling from 7.4 to 7.0 changes an ideal electrode's voltage at 25 °C by about", ["23.7 mV", "59.2 mV", "4.0 mV", "237 mV"], "A", "0.4 × 59.2.", "Nernst"],
        ["HARD", "The Nernst slope of a Ca²⁺-selective electrode at 25 °C is about", ["29.6 mV per decade", "59.2 mV per decade", "118 mV per decade", "14.8 mV per decade"], "A", "n = 2 halves the slope.", "Nernst"],
      ],
    },
    "Lasers in sensing and therapy": {
      lesson: [
        { id: "prin", type: "text", heading: "Principle", body: "A laser amplifies light by stimulated emission in a medium with population inversion inside an optical resonator. Laser light is monochromatic, coherent and highly collimated, so it can be focused to very high power densities." },
        { id: "types", type: "table", caption: "Medical lasers", headers: ["Laser", "Wavelength", "Use"], rows: [["CO₂", "10.6 µm", "Cutting and ablation (absorbed by water)"], ["Nd:YAG", "1064 nm", "Deep coagulation, endoscopy"], ["Argon ion", "488/514 nm", "Retinal photocoagulation"], ["ArF excimer", "193 nm", "Corneal reshaping (LASIK, PRK)"], ["He–Ne", "632.8 nm", "Aiming beams, alignment"]] },
        { id: "f", type: "formula", label: "Useful relations", expression: "photon energy E = hc/λ (eV ≈ 1240/λ in nm);  fluence = power × time/area;  laser Doppler shift Δf = 2v cos θ/λ" },
      ],
      mcqs: [
        ["EASY", "Laser light is produced by", ["stimulated emission", "spontaneous emission only", "thermal radiation", "fluorescence decay only"], "A", "LASER.", "Principle"],
        ["EASY", "The laser used for corneal reshaping in LASIK is the", ["ArF excimer laser", "CO₂ laser", "Nd:YAG laser", "He–Ne laser"], "A", "193 nm.", "Types"],
        ["MEDIUM", "The CO₂ laser cuts tissue well because its 10.6 µm light is strongly absorbed by", ["water", "haemoglobin only", "melanin only", "bone mineral"], "A", "Infrared absorption.", "Types"],
        ["MEDIUM", "A photon from a 632.8 nm He–Ne laser has an energy of about", ["1.96 eV", "0.51 eV", "3.9 eV", "19.6 eV"], "A", "1240/632.8.", "Photon energy"],
        ["HARD", "A 10 W beam applied for 0.5 s over 0.1 cm² delivers a fluence of", ["50 J/cm²", "5 J/cm²", "0.5 J/cm²", "500 J/cm²"], "A", "10 × 0.5/0.1.", "Fluence"],
        ["HARD", "Red cells moving at 1 mm/s along a 780 nm beam (θ = 0) give a laser Doppler shift of about", ["2.6 kHz", "1.3 kHz", "26 Hz", "260 kHz"], "A", "2 × 10⁻³/780 × 10⁻⁹.", "Laser Doppler"],
      ],
    },
  },

  Bioinstrumentation: {
    "Origin of biopotentials and electrodes": {
      lesson: [
        { id: "rest", type: "formula", label: "Membrane potentials", expression: "Nernst E = (RT/zF) ln(C_out/C_in) ≈ 61.5 log₁₀(C_out/C_in) mV at 37 °C (z = 1);  Goldman–Hodgkin–Katz combines several ions" },
        { id: "ap", type: "text", heading: "Action potential", body: "The resting potential (about −70 to −90 mV) is set mainly by K⁺. A threshold stimulus opens Na⁺ channels; Na⁺ influx depolarises the cell to about +30 mV; K⁺ efflux then repolarises it. Absolute and relative refractory periods limit firing rate. Summed activity of many cells gives surface biopotentials such as the ECG and EEG." },
        { id: "el", type: "text", heading: "Electrodes", body: "Ag/AgCl electrodes are nearly non-polarisable, with a stable half-cell potential and low motion artefact, and are standard for surface recording. Polarisable electrodes (e.g. platinum) behave capacitively. Electrode gel lowers skin impedance; needle and microelectrodes record from muscles and single cells." },
      ],
      mcqs: [
        ["EASY", "The resting membrane potential is determined mainly by", ["potassium ions", "sodium ions", "calcium ions", "chloride only"], "A", "High K⁺ permeability.", "Resting potential"],
        ["EASY", "The standard electrode for surface ECG is", ["Ag/AgCl", "platinum", "copper", "stainless steel needle"], "A", "Non-polarisable.", "Electrodes"],
        ["MEDIUM", "The rising phase of a nerve action potential is due to", ["sodium influx", "potassium efflux", "chloride influx", "calcium efflux"], "A", "Na⁺ channels open.", "Action potential"],
        ["MEDIUM", "Electrode gel is used mainly to", ["reduce electrode–skin impedance", "increase motion artefact", "raise the half-cell potential", "insulate the skin"], "A", "Better contact.", "Electrodes"],
        ["HARD", "With K⁺ at 5 mM outside and 140 mM inside, the K⁺ Nernst potential at 37 °C is about", ["−89 mV", "+89 mV", "−61 mV", "−140 mV"], "A", "61.5 log(5/140).", "Nernst"],
        ["HARD", "With Na⁺ at 145 mM outside and 12 mM inside, the Na⁺ Nernst potential is about", ["+67 mV", "−67 mV", "+145 mV", "+30 mV"], "A", "61.5 log(145/12).", "Nernst"],
      ],
    },
    "Electrocardiography (ECG)": {
      lesson: [
        { id: "waves", type: "table", caption: "ECG waves", headers: ["Feature", "Meaning", "Normal"], rows: [["P wave", "Atrial depolarisation", "< 0.12 s"], ["PR interval", "AV conduction", "0.12–0.20 s"], ["QRS complex", "Ventricular depolarisation", "< 0.12 s"], ["T wave", "Ventricular repolarisation", "—"]] },
        { id: "leads", type: "text", heading: "Leads", body: "A 12-lead ECG has three bipolar limb leads (I, II, III), three augmented unipolar limb leads (aVR, aVL, aVF) and six chest leads (V1–V6). Einthoven's law: lead II = lead I + lead III. Signals are about 1 mV; diagnostic bandwidth is about 0.05–100 Hz. High CMRR, a right-leg drive and shielding suppress mains interference." },
        { id: "hr", type: "formula", label: "Heart rate", expression: "HR = 60/RR (s);  at 25 mm/s, HR ≈ 1500/(small squares between R waves)" },
      ],
      mcqs: [
        ["EASY", "The QRS complex represents", ["ventricular depolarisation", "atrial depolarisation", "ventricular repolarisation", "atrial repolarisation only"], "A", "Large muscle mass.", "Waves"],
        ["EASY", "A standard ECG has how many leads?", ["12", "3", "6", "10"], "A", "Limb + augmented + chest.", "Leads"],
        ["MEDIUM", "An RR interval of 0.8 s corresponds to a heart rate of", ["75 bpm", "80 bpm", "48 bpm", "60 bpm"], "A", "60/0.8.", "Heart rate"],
        ["MEDIUM", "On paper at 25 mm/s, 20 small squares between R waves gives a heart rate of", ["75 bpm", "50 bpm", "100 bpm", "125 bpm"], "A", "1500/20.", "Heart rate"],
        ["HARD", "If lead I is 0.5 mV and lead III is 0.7 mV, lead II by Einthoven's law is", ["1.2 mV", "0.2 mV", "0.35 mV", "−0.2 mV"], "A", "II = I + III.", "Einthoven"],
        ["HARD", "Rejecting 50 Hz interference common to both ECG inputs relies mainly on high", ["common-mode rejection ratio", "input offset voltage", "slew rate", "output impedance"], "A", "Differential amplifier.", "Amplifier"],
      ],
    },
    "EEG, EMG and evoked potentials": {
      lesson: [
        { id: "eeg", type: "table", caption: "EEG rhythms", headers: ["Band", "Frequency (Hz)", "State"], rows: [["Delta", "0.5–4", "Deep sleep"], ["Theta", "4–8", "Drowsiness"], ["Alpha", "8–13", "Relaxed, eyes closed"], ["Beta", "13–30", "Alert, active thinking"], ["Gamma", "> 30", "Cognitive processing"]] },
        { id: "sig", type: "text", heading: "Signal features", body: "EEG is 10–100 µV, recorded with the 10–20 electrode system. Surface EMG is 0.1–5 mV with energy up to about 500 Hz; needle EMG extends higher. Evoked potentials (visual, auditory brainstem, somatosensory) are tiny responses buried in EEG and are extracted by averaging many stimulus-locked sweeps." },
        { id: "f", type: "formula", label: "Key relations", expression: "nerve conduction velocity = distance between stimulation sites/latency difference;  averaging N sweeps improves SNR by √N" },
      ],
      mcqs: [
        ["EASY", "The alpha rhythm (8–13 Hz) is most prominent when a person is", ["relaxed with eyes closed", "in deep sleep", "solving a hard problem", "exercising"], "A", "Occipital.", "EEG"],
        ["EASY", "Scalp EEG amplitudes are typically", ["10–100 µV", "1–5 mV", "1–5 V", "0.1–1 µV"], "A", "Very small.", "EEG"],
        ["MEDIUM", "Evoked potentials are separated from background EEG by", ["signal averaging", "high-pass filtering only", "amplitude clipping", "rectification"], "A", "Time-locked averaging.", "Evoked potentials"],
        ["MEDIUM", "Surface EMG with content up to 500 Hz needs a sampling rate of at least", ["1000 Hz", "500 Hz", "250 Hz", "50 Hz"], "A", "Nyquist.", "EMG"],
        ["HARD", "Stimulating a nerve at two points 0.2 m apart gives latencies of 4 ms and 8 ms. The conduction velocity is", ["50 m/s", "25 m/s", "100 m/s", "5 m/s"], "A", "0.2/0.004.", "Conduction velocity"],
        ["HARD", "Averaging 100 sweeps improves the signal-to-noise ratio of an evoked potential by a factor of", ["10", "100", "50", "2"], "A", "√100.", "Averaging"],
      ],
    },
    "ERG, EOG, GSR and PCG": {
      lesson: [
        { id: "tab", type: "table", caption: "Other bioelectric and biophysical signals", headers: ["Signal", "Origin", "Use"], rows: [["ERG", "Retina's response to light (a-wave photoreceptors, b-wave inner retina)", "Retinal disease"], ["EOG", "Corneo-retinal potential (≈ 20 µV per degree of gaze)", "Eye-movement tracking, sleep studies"], ["GSR (electrodermal activity)", "Sweat-gland activity changing skin conductance", "Arousal, stress, polygraph"], ["PCG", "Heart sounds and murmurs", "Valve disease"]] },
        { id: "pcg", type: "text", heading: "Heart sounds", body: "S1 is closure of the mitral and tricuspid (AV) valves at the start of systole; S2 is closure of the aortic and pulmonary valves at the start of diastole. S3 and S4 are faint filling sounds. Heart sounds lie roughly between 20 and 200 Hz; murmurs extend higher." },
      ],
      mcqs: [
        ["EASY", "The first heart sound (S1) is caused by closure of the", ["mitral and tricuspid valves", "aortic and pulmonary valves", "foramen ovale", "coronary valves"], "A", "AV valves.", "PCG"],
        ["EASY", "Galvanic skin response reflects activity of", ["sweat glands", "skeletal muscle", "the retina", "heart valves"], "A", "Sympathetic.", "GSR"],
        ["MEDIUM", "The electro-oculogram arises from the", ["corneo-retinal potential", "optic nerve action potentials", "lens movement", "eyelid muscles only"], "A", "Eye as a dipole.", "EOG"],
        ["MEDIUM", "The ERG b-wave mainly reflects activity of", ["inner retinal cells (bipolar and Müller cells)", "photoreceptors only", "the optic nerve", "the cornea"], "A", "a-wave is photoreceptors.", "ERG"],
        ["HARD", "An EOG change of 300 µV at 20 µV per degree means a gaze shift of about", ["15°", "6°", "30°", "1.5°"], "A", "300/20.", "EOG"],
        ["HARD", "A skin resistance of 200 kΩ corresponds to a skin conductance of", ["5 µS", "0.5 µS", "200 µS", "50 µS"], "A", "1/(2 × 10⁵ Ω).", "GSR"],
      ],
    },
    "Blood pressure measurement": {
      lesson: [
        { id: "ind", type: "text", heading: "Indirect methods", body: "In the auscultatory method, a cuff is inflated above systolic pressure and slowly deflated; the first Korotkoff sound marks systolic pressure and their disappearance (phase V) marks diastolic. Oscillometric monitors find mean arterial pressure at maximum cuff oscillation and estimate systolic and diastolic from it. Cuff width should be about 40% of arm circumference." },
        { id: "dir", type: "text", heading: "Direct method", body: "An arterial catheter connects through saline to a strain-gauge pressure transducer. The catheter–transducer system must have a high natural frequency and suitable damping (about 0.6–0.7) to reproduce the waveform. The transducer is levelled with the heart (phlebostatic axis)." },
        { id: "f", type: "formula", label: "Relations", expression: "MAP ≈ DBP + (SBP − DBP)/3;  pulse pressure = SBP − DBP;  1 mmHg = 133.3 Pa;  hydrostatic error = ρgh" },
      ],
      mcqs: [
        ["EASY", "Systolic pressure in the auscultatory method is taken at", ["the first Korotkoff sound", "disappearance of sounds", "maximum cuff oscillation", "full cuff inflation"], "A", "Phase I.", "Auscultatory"],
        ["EASY", "Oscillometric monitors measure most directly the", ["mean arterial pressure", "systolic pressure", "diastolic pressure", "venous pressure"], "A", "Maximum oscillation.", "Oscillometric"],
        ["MEDIUM", "A cuff that is too narrow for the arm tends to", ["overestimate blood pressure", "underestimate blood pressure", "have no effect", "stop Korotkoff sounds"], "A", "Needs more pressure to occlude.", "Errors"],
        ["MEDIUM", "For 120/80 mmHg, the mean arterial pressure is about", ["93 mmHg", "100 mmHg", "40 mmHg", "107 mmHg"], "A", "80 + 40/3.", "MAP"],
        ["HARD", "A transducer placed 10 cm below the heart reads too high by about (ρ = 1060 kg/m³)", ["7.8 mmHg", "10 mmHg", "0.78 mmHg", "78 mmHg"], "A", "1060 × 9.81 × 0.1/133.3.", "Hydrostatic error"],
        ["HARD", "An under-damped catheter–transducer system tends to", ["overshoot and exaggerate systolic pressure", "flatten the waveform", "read diastolic too high only", "remove the dicrotic notch always"], "A", "Ringing.", "Direct method"],
      ],
    },
    "Blood flow and volume measurement": {
      lesson: [
        { id: "em", type: "formula", label: "Electromagnetic flowmeter", expression: "induced emf e = Bdv  (B field, d vessel diameter, v mean velocity);  flow Q = vπd²/4" },
        { id: "us", type: "formula", label: "Doppler ultrasound", expression: "Δf = 2f₀v cos θ/c  (c ≈ 1540 m/s in tissue)" },
        { id: "pleth", type: "text", heading: "Plethysmography", body: "Plethysmographs measure volume changes: strain-gauge (limb circumference), impedance (volume changes alter conductance) and photoplethysmography (optical absorption, as in pulse oximeters). Transit-time ultrasound and indicator-dilution methods also measure flow." },
      ],
      mcqs: [
        ["EASY", "An electromagnetic flowmeter works on", ["Faraday's law of induction", "the Doppler effect", "Beer–Lambert law", "Ohm's law only"], "A", "Moving conductor.", "Electromagnetic"],
        ["EASY", "Photoplethysmography detects blood volume changes by", ["optical absorption", "magnetic induction", "ionising radiation", "heat conduction"], "A", "Light.", "Plethysmography"],
        ["MEDIUM", "Doppler flow measurement is most accurate when the beam-to-flow angle is", ["small (below about 60°)", "exactly 90°", "180° only", "irrelevant"], "A", "cos θ near 1.", "Doppler"],
        ["MEDIUM", "Blood at 0.2 m/s in a 5 mm vessel flows at about", ["0.24 L/min", "2.4 L/min", "0.024 L/min", "24 L/min"], "A", "0.2 × π/4 × (0.005)² × 60 000.", "Flow"],
        ["HARD", "With B = 0.02 T, d = 5 mm and v = 0.2 m/s, the flowmeter emf is", ["20 µV", "200 µV", "2 µV", "20 mV"], "A", "0.02 × 0.005 × 0.2.", "Electromagnetic"],
        ["HARD", "A 5 MHz beam at 60° to blood moving at 0.5 m/s gives a Doppler shift of about", ["1.6 kHz", "3.2 kHz", "0.8 kHz", "16 kHz"], "A", "2 × 5 × 10⁶ × 0.5 × 0.5/1540.", "Doppler"],
      ],
    },
    "Body temperature measurement": {
      lesson: [
        { id: "sens", type: "table", caption: "Temperature sensors", headers: ["Sensor", "Principle", "Feature"], rows: [["Thermistor (NTC)", "R = R₀exp[β(1/T − 1/T₀)]", "Very sensitive, non-linear"], ["RTD (Pt100)", "R = R₀(1 + αT), α = 0.00385/°C", "Linear, stable"], ["Thermocouple", "Seebeck voltage", "Small, wide range"], ["Infrared (tympanic, forehead)", "Radiated power ∝ T⁴", "Non-contact, fast"]] },
        { id: "site", type: "text", heading: "Sites", body: "Core temperature (≈ 37 °C) is best measured in the pulmonary artery, oesophagus, bladder or rectum; oral, axillary and tympanic readings are convenient but differ slightly. Clinical thermometers need about 0.1 °C accuracy." },
      ],
      mcqs: [
        ["EASY", "An NTC thermistor's resistance with rising temperature", ["falls", "rises", "stays constant", "becomes zero"], "A", "Negative coefficient.", "Thermistor"],
        ["EASY", "Non-contact ear thermometers detect", ["infrared radiation", "ultrasound", "magnetic fields", "electrical impedance"], "A", "Radiation.", "Infrared"],
        ["MEDIUM", "The sensor with the most linear resistance–temperature curve is the", ["platinum RTD", "NTC thermistor", "PTC thermistor", "photodiode"], "A", "Pt100.", "RTD"],
        ["MEDIUM", "A Pt100 RTD at 37 °C has a resistance of about", ["114.2 Ω", "103.7 Ω", "137 Ω", "100 Ω"], "A", "100(1 + 0.00385 × 37).", "RTD"],
        ["HARD", "A 10 kΩ (25 °C) thermistor with β = 3950 K has at 37 °C a resistance of about", ["6.0 kΩ", "8.0 kΩ", "16.7 kΩ", "4.0 kΩ"], "A", "10 exp[3950(1/310.15 − 1/298.15)].", "Thermistor"],
        ["HARD", "Radiated power from skin rising from 310 K to 311 K increases by about", ["1.3%", "0.3%", "4%", "13%"], "A", "(311/310)⁴.", "Infrared"],
      ],
    },
    "Respiratory measurements": {
      lesson: [
        { id: "vol", type: "table", caption: "Lung volumes (adult, approx.)", headers: ["Quantity", "Value"], rows: [["Tidal volume (TV)", "0.5 L"], ["Inspiratory reserve volume (IRV)", "3.0 L"], ["Expiratory reserve volume (ERV)", "1.1 L"], ["Residual volume (RV)", "1.2 L"], ["Vital capacity VC = TV + IRV + ERV", "4.6 L"], ["Total lung capacity TLC = VC + RV", "5.8 L"]] },
        { id: "f", type: "formula", label: "Ventilation", expression: "minute ventilation = TV × rate;  alveolar ventilation = (TV − dead space) × rate;  helium dilution: C₁V₁ = C₂(V₁ + FRC)" },
        { id: "inst", type: "text", heading: "Instruments", body: "Spirometers record volumes and FEV₁/FVC (below 0.7 suggests obstruction). Pneumotachographs measure flow from the pressure drop across a fixed resistance (Fleisch type). Residual volume and FRC cannot be measured by spirometry and need helium dilution, nitrogen washout or body plethysmography." },
      ],
      mcqs: [
        ["EASY", "Vital capacity equals", ["TV + IRV + ERV", "TV + RV", "TLC + RV", "ERV + RV"], "A", "Maximum exhaled after maximum inhalation.", "Volumes"],
        ["EASY", "A volume that a spirometer cannot measure is the", ["residual volume", "tidal volume", "vital capacity", "inspiratory reserve volume"], "A", "Stays in lungs.", "Volumes"],
        ["MEDIUM", "A pneumotachograph measures airflow from", ["pressure drop across a known resistance", "temperature change", "sound", "CO₂ concentration"], "A", "Fleisch.", "Instruments"],
        ["MEDIUM", "Tidal volume 0.5 L at 12 breaths/min gives a minute ventilation of", ["6 L/min", "24 L/min", "0.5 L/min", "12 L/min"], "A", "0.5 × 12.", "Ventilation"],
        ["HARD", "With 150 mL dead space, the alveolar ventilation is", ["4.2 L/min", "6.0 L/min", "1.8 L/min", "7.8 L/min"], "A", "(0.5 − 0.15) × 12.", "Ventilation"],
        ["HARD", "A 2 L spirometer with 10% helium falls to 6% after equilibrating with the lungs. FRC is about", ["1.33 L", "3.33 L", "0.8 L", "2.0 L"], "A", "2 × (10 − 6)/6.", "Helium dilution"],
      ],
    },
    "Cardiac output measurement": {
      lesson: [
        { id: "def", type: "formula", label: "Definitions", expression: "CO = SV × HR;  cardiac index = CO/body surface area;  ejection fraction = SV/EDV" },
        { id: "fick", type: "formula", label: "Fick principle", expression: "CO = V̇O₂/(CaO₂ − CvO₂)" },
        { id: "dil", type: "formula", label: "Indicator and thermodilution", expression: "CO = dose/∫C dt (dye);  Stewart–Hamilton: CO = V_i(T_b − T_i)K/∫ΔT_b dt (cold saline via pulmonary artery catheter)" },
        { id: "note", type: "callout", variant: "note", body: "Non-invasive estimates use echocardiography, impedance cardiography and pulse-contour analysis." },
      ],
      mcqs: [
        ["EASY", "Cardiac output equals stroke volume times", ["heart rate", "blood pressure", "ejection fraction", "body surface area"], "A", "CO = SV × HR.", "Definitions"],
        ["EASY", "Thermodilution cardiac output uses an injection of", ["cold saline", "radioactive tracer", "air", "contrast dye into the brain"], "A", "Pulmonary artery catheter.", "Thermodilution"],
        ["MEDIUM", "Stroke volume 70 mL at 72 bpm gives a cardiac output of about", ["5.0 L/min", "7.2 L/min", "0.5 L/min", "50 L/min"], "A", "0.07 × 72.", "Definitions"],
        ["MEDIUM", "An ejection fraction with SV = 70 mL and EDV = 120 mL is about", ["58%", "42%", "70%", "171%"], "A", "70/120.", "Ejection fraction"],
        ["HARD", "O₂ uptake 250 mL/min with arterial and venous O₂ contents of 200 and 150 mL/L gives by Fick a cardiac output of", ["5 L/min", "1.25 L/min", "12.5 L/min", "0.2 L/min"], "A", "250/50.", "Fick"],
        ["HARD", "A cardiac output of 5 L/min in a patient with body surface area 1.7 m² gives a cardiac index of about", ["2.9 L/min·m²", "8.5 L/min·m²", "0.34 L/min·m²", "5 L/min·m²"], "A", "5/1.7.", "Cardiac index"],
      ],
    },
    "Pulse oximetry": {
      lesson: [
        { id: "prin", type: "text", heading: "Principle", body: "Oxyhaemoglobin absorbs more infrared light (≈ 940 nm) and deoxyhaemoglobin more red light (≈ 660 nm). A pulse oximeter shines both through a finger or ear lobe and uses only the pulsatile (AC) part of the absorbance to isolate arterial blood." },
        { id: "f", type: "formula", label: "Ratio of ratios", expression: "R = (AC₆₆₀/DC₆₆₀)/(AC₉₄₀/DC₉₄₀);  empirical SpO₂ ≈ 110 − 25R (%)" },
        { id: "err", type: "callout", variant: "note", body: "Errors arise with carbon monoxide poisoning (COHb reads as oxyhaemoglobin, overestimating SpO₂), methaemoglobin, motion, poor perfusion, ambient light and nail polish. Normal SpO₂ is 95–100%." },
      ],
      mcqs: [
        ["EASY", "Pulse oximeters typically use wavelengths near", ["660 nm and 940 nm", "400 nm and 500 nm", "10.6 µm and 1064 nm", "193 nm and 248 nm"], "A", "Red and infrared.", "Principle"],
        ["EASY", "Normal arterial oxygen saturation is about", ["95–100%", "70–80%", "50–60%", "100–110%"], "A", "Healthy range.", "Clinical"],
        ["MEDIUM", "Pulse oximeters isolate arterial blood by using", ["the pulsatile (AC) component", "only the DC component", "venous congestion", "X-ray absorption"], "A", "Arterial pulsation.", "Principle"],
        ["MEDIUM", "In carbon monoxide poisoning a pulse oximeter tends to", ["overestimate saturation", "underestimate saturation", "read zero", "read exactly true values"], "A", "COHb absorbs like HbO₂ at 660 nm.", "Errors"],
        ["HARD", "Red AC/DC of 0.01 and IR AC/DC of 0.02 give R and SpO₂ of about", ["0.5 and 97.5%", "2 and 60%", "0.5 and 85%", "1 and 97.5%"], "A", "110 − 25 × 0.5.", "Calculation"],
        ["HARD", "A ratio of ratios R = 1 corresponds to an SpO₂ of about", ["85%", "97.5%", "100%", "60%"], "A", "110 − 25.", "Calculation"],
      ],
    },
  },

  "Medical Equipment and Safety": {
    "Cardiac pacemakers": {
      lesson: [
        { id: "types", type: "text", heading: "Types", body: "Fixed-rate (asynchronous) pacemakers fire regardless of the heart's activity; demand pacemakers sense intrinsic beats and pace only when needed. Dual-chamber pacemakers sense and pace atria and ventricles; rate-responsive units raise the rate with activity. Leadless pacemakers sit inside the right ventricle." },
        { id: "code", type: "table", caption: "NBG code letters", headers: ["Position", "Meaning", "Letters"], rows: [["I", "Chamber paced", "O, A, V, D"], ["II", "Chamber sensed", "O, A, V, D"], ["III", "Response to sensing", "O, T, I, D"], ["IV", "Rate modulation", "O, R"]] },
        { id: "f", type: "formula", label: "Pulse energy and battery life", expression: "E = V²t/R per pulse (typ. 2.5–5 V, 0.4–0.5 ms);  life ≈ battery capacity/mean current (lithium–iodine cells)" },
      ],
      mcqs: [
        ["EASY", "A pacemaker that paces only when no natural beat occurs is a", ["demand pacemaker", "fixed-rate pacemaker", "defibrillator", "ventilator"], "A", "Inhibited by sensed beats.", "Types"],
        ["EASY", "Implanted pacemakers are commonly powered by", ["lithium–iodine batteries", "lead–acid batteries", "mains power", "solar cells"], "A", "Long life.", "Power"],
        ["MEDIUM", "The code VVI means", ["pacing and sensing the ventricle, inhibited by sensed beats", "pacing both chambers with triggered response", "pacing the atrium only", "no sensing at all"], "A", "NBG code.", "Code"],
        ["MEDIUM", "A dual-chamber, dual-response pacemaker is coded", ["DDD", "VOO", "AAI", "VVT"], "A", "D in all three.", "Code"],
        ["HARD", "A 5 V, 0.5 ms pulse into 500 Ω delivers an energy of", ["25 µJ", "2.5 µJ", "250 µJ", "5 mJ"], "A", "25 × 0.0005/500.", "Energy"],
        ["HARD", "A 1 A·h battery supplying an average 10 µA lasts about", ["11 years", "1.1 years", "110 years", "4 months"], "A", "10⁵ h.", "Battery life"],
      ],
    },
    Defibrillators: {
      lesson: [
        { id: "prin", type: "text", heading: "Principle", body: "A defibrillator charges a capacitor and discharges it through the chest to depolarise the whole myocardium at once, ending ventricular fibrillation so the sinus node can resume. Biphasic waveforms succeed at lower energies (≈ 120–200 J) than monophasic ones (≈ 360 J). Cardioversion of atrial fibrillation or flutter is synchronised to the R wave to avoid the vulnerable T wave." },
        { id: "f", type: "formula", label: "Energy and current", expression: "stored energy E = ½CV²;  peak current ≈ V/R_chest (transthoracic impedance ≈ 50–100 Ω)" },
        { id: "types", type: "callout", variant: "note", body: "Automated external defibrillators (AEDs) analyse rhythm and advise shocks; implantable cardioverter-defibrillators (ICDs) deliver 5–40 J internally." },
      ],
      mcqs: [
        ["EASY", "Defibrillation is used to treat", ["ventricular fibrillation", "bradycardia", "hypertension", "asthma"], "A", "Chaotic rhythm.", "Use"],
        ["EASY", "Energy in a defibrillator is stored in a", ["capacitor", "inductor only", "battery directly applied", "resistor"], "A", "½CV².", "Principle"],
        ["MEDIUM", "Cardioversion shocks are synchronised to the", ["R wave", "T wave", "P wave", "U wave"], "A", "Avoid the vulnerable period.", "Cardioversion"],
        ["MEDIUM", "Compared with monophasic shocks, biphasic shocks", ["succeed at lower energy", "need higher energy", "are not used clinically", "are always synchronised"], "A", "More efficient.", "Waveforms"],
        ["HARD", "A 32 µF capacitor charged to 5 kV stores", ["400 J", "80 J", "800 J", "160 J"], "A", "0.5 × 32 × 10⁻⁶ × 25 × 10⁶.", "Energy"],
        ["HARD", "2000 V across a 50 Ω chest gives a peak current of", ["40 A", "4 A", "400 A", "0.4 A"], "A", "2000/50.", "Current"],
      ],
    },
    "Mechanical ventilators": {
      lesson: [
        { id: "modes", type: "table", caption: "Common modes", headers: ["Mode", "Feature"], rows: [["Volume control", "Set tidal volume; pressure varies"], ["Pressure control", "Set inspiratory pressure; volume varies"], ["SIMV", "Mandatory breaths synchronised with spontaneous ones"], ["Pressure support", "Patient-triggered breaths boosted by set pressure"], ["CPAP and PEEP", "Positive pressure keeps alveoli open"]] },
        { id: "f", type: "formula", label: "Respiratory mechanics", expression: "compliance C = V_T/(P_plateau − PEEP);  resistance R = (P_peak − P_plateau)/flow;  time constant τ = RC" },
        { id: "set", type: "callout", variant: "tip", body: "Lung-protective ventilation uses tidal volumes of about 6–8 mL/kg of ideal body weight and an I:E ratio near 1:2." },
      ],
      mcqs: [
        ["EASY", "PEEP stands for", ["positive end-expiratory pressure", "peak expiratory effort pressure", "pulmonary end-expiratory perfusion", "pressure equalisation of expiratory phase"], "A", "Keeps alveoli open.", "Terms"],
        ["EASY", "In volume-control ventilation, the clinician sets the", ["tidal volume", "airway pressure only", "patient's own rate only", "blood oxygen"], "A", "Pressure varies.", "Modes"],
        ["MEDIUM", "At 7 mL/kg, the tidal volume for a 70 kg ideal body weight is", ["490 mL", "700 mL", "70 mL", "350 mL"], "A", "70 × 7.", "Settings"],
        ["MEDIUM", "At 20 breaths/min and I:E = 1:2, the inspiratory time is", ["1 s", "2 s", "3 s", "0.5 s"], "A", "3 s cycle, one-third.", "Settings"],
        ["HARD", "A 500 mL breath with plateau pressure 20 and PEEP 5 cmH₂O gives a compliance of about", ["33 mL/cmH₂O", "25 mL/cmH₂O", "100 mL/cmH₂O", "20 mL/cmH₂O"], "A", "500/15.", "Compliance"],
        ["HARD", "With airway resistance 10 cmH₂O/(L/s) and that compliance, the time constant is about", ["0.33 s", "3.3 s", "0.033 s", "33 s"], "A", "10 × 0.0333 L/cmH₂O.", "Time constant"],
      ],
    },
    Haemodialysis: {
      lesson: [
        { id: "prin", type: "text", heading: "Principle", body: "Blood and dialysate flow counter-currently on either side of a semi-permeable membrane. Small solutes such as urea and creatinine diffuse into the dialysate; excess water is removed by ultrafiltration driven by transmembrane pressure. Heparin prevents clotting in the extracorporeal circuit. Peritoneal dialysis uses the peritoneum as the membrane." },
        { id: "f", type: "formula", label: "Adequacy", expression: "clearance K = Q_b(C_in − C_out)/C_in;  Kt/V ≥ 1.2 per session;  urea reduction ratio URR = (pre − post)/pre ≥ 65%;  UF rate = K_UF × TMP" },
      ],
      mcqs: [
        ["EASY", "Urea is removed in haemodialysis mainly by", ["diffusion", "ultrafiltration only", "osmosis into blood", "active transport"], "A", "Concentration gradient.", "Principle"],
        ["EASY", "Excess fluid is removed in haemodialysis by", ["ultrafiltration", "diffusion of urea", "heparin", "countercurrent heating"], "A", "Pressure-driven.", "Principle"],
        ["MEDIUM", "Blood and dialysate flow in opposite directions to", ["maintain a concentration gradient along the membrane", "reduce clotting", "lower blood pressure", "save dialysate cost only"], "A", "Countercurrent.", "Design"],
        ["MEDIUM", "Pre- and post-dialysis urea of 100 and 30 mg/dL give a URR of", ["70%", "30%", "77%", "130%"], "A", "70/100.", "Adequacy"],
        ["HARD", "Blood flow 300 mL/min with urea falling from 100 to 30 across the dialyser gives a clearance of", ["210 mL/min", "90 mL/min", "300 mL/min", "70 mL/min"], "A", "300 × 70/100.", "Clearance"],
        ["HARD", "With that clearance for 240 min and urea volume V = 40 L, Kt/V is about", ["1.26", "0.53", "2.1", "12.6"], "A", "0.21 × 240/40.", "Adequacy"],
      ],
    },
    "Electrical safety and isolation": {
      lesson: [
        { id: "thr", type: "table", caption: "Effects of 50/60 Hz current through the body (≈ 1 s)", headers: ["Current", "Effect"], rows: [["≈ 1 mA", "Threshold of perception"], ["10–20 mA", "Let-go current exceeded; sustained contraction"], ["≈ 100–300 mA", "Ventricular fibrillation"], ["> 1 A", "Sustained myocardial contraction, burns"]] },
        { id: "micro", type: "text", heading: "Macroshock and microshock", body: "Macroshock enters through the skin; microshock flows directly to the heart through catheters or pacing leads, where even about 100 µA can cause fibrillation. Standards (IEC 60601) therefore limit patient leakage current to about 10 µA for cardiac-type (CF) applied parts. Isolation transformers, optical isolators, isolated amplifiers, equipotential grounding and ground-fault interrupters protect patients." },
        { id: "cls", type: "callout", variant: "note", body: "Equipment classes: Class I (protective earth), Class II (double insulation). Applied-part types: B, BF (floating) and CF (cardiac, strictest)." },
      ],
      mcqs: [
        ["EASY", "The threshold of perception for 50 Hz current is about", ["1 mA", "100 mA", "1 A", "1 µA"], "A", "Tingling.", "Thresholds"],
        ["EASY", "Current delivered directly to the heart via a catheter causes", ["microshock", "macroshock", "static discharge", "no risk"], "A", "Bypasses skin.", "Microshock"],
        ["MEDIUM", "The strictest applied-part type for direct cardiac connection is", ["CF", "B", "BF", "Class II"], "A", "Cardiac floating.", "Standards"],
        ["MEDIUM", "Optical isolators protect patients by", ["breaking the electrical path while passing the signal", "increasing leakage current", "grounding the patient directly", "raising the supply voltage"], "A", "Light link.", "Isolation"],
        ["HARD", "230 V across dry skin of 100 kΩ drives a current of about", ["2.3 mA", "230 mA", "23 mA", "0.23 mA"], "A", "230/10⁵.", "Ohm's law"],
        ["HARD", "The same voltage across wet skin of 1 kΩ gives about", ["230 mA, enough to cause fibrillation", "2.3 mA, only perception", "23 mA, just above let-go", "2.3 A, no effect"], "A", "230/1000.", "Ohm's law"],
      ],
    },
    "Regulation of medical devices": {
      lesson: [
        { id: "india", type: "text", heading: "India", body: "Medical devices are regulated under the Medical Devices Rules 2017 (under the Drugs and Cosmetics Act 1940) by the Central Drugs Standard Control Organisation (CDSCO). Devices fall into risk classes A (low), B (low–moderate), C (moderate–high) and D (high)." },
        { id: "intl", type: "table", caption: "Classification elsewhere", headers: ["Region", "Classes", "Notes"], rows: [["USA (FDA)", "I, II, III", "510(k) clearance for most Class II; PMA for Class III"], ["European Union (MDR 2017/745)", "I, IIa, IIb, III", "Notified bodies, CE marking"]] },
        { id: "std", type: "text", heading: "Key standards", body: "ISO 13485 (quality management for device makers), ISO 14971 (risk management, risk = probability × severity), IEC 60601 (electrical safety of medical electrical equipment) and ISO 10993 (biocompatibility testing)." },
      ],
      mcqs: [
        ["EASY", "Medical devices in India are regulated by", ["CDSCO", "FSSAI", "BIS alone", "TRAI"], "A", "Under the Medical Devices Rules 2017.", "India"],
        ["EASY", "The quality management standard for medical device manufacturers is", ["ISO 13485", "ISO 14001", "ISO 9001 only", "ISO 27001"], "A", "Device-specific QMS.", "Standards"],
        ["MEDIUM", "An implantable pacemaker in India falls in risk class", ["D", "A", "B", "C"], "A", "Highest risk.", "Classification"],
        ["MEDIUM", "Biocompatibility testing of device materials follows", ["ISO 10993", "IEC 60601", "ISO 14971", "ISO 13485"], "A", "Biological evaluation.", "Standards"],
        ["HARD", "In the USA, high-risk Class III devices usually require", ["premarket approval (PMA)", "only 510(k) notification", "no review", "self-certification"], "A", "Clinical evidence.", "USA"],
        ["HARD", "ISO 14971 defines risk as a combination of", ["probability of harm and its severity", "cost and price", "device size and weight", "battery life and power"], "A", "Risk management.", "Standards"],
      ],
    },
  },
};
