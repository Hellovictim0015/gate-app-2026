// GG · Seismic Methods, Reservoir Geophysics, Geophysical Signal Processing, Geophysical Well Logging and Geophysical
// Inversion topics not shared with other branches: lessons and practice MCQs (original content). Keyed by subject,
// then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const GG_SEISMIC: Record<string, Record<string, TopicContent>> = {
  "Seismic Methods": {
    "Elastic properties and seismic velocities of rocks": {
      lesson: [
        { id: "tab", type: "table", caption: "Typical P-wave velocities (m/s)", headers: ["Material", "Vp"], rows: [["Air", "≈ 330"], ["Water", "≈ 1500"], ["Dry sand / weathered layer", "200–1000"], ["Saturated sand", "1500–2000"], ["Shale", "2000–4000"], ["Sandstone", "2000–4500"], ["Limestone", "3500–6000"], ["Rock salt", "≈ 4500"], ["Granite", "5000–6000"]] },
        { id: "f", type: "formula", label: "Wyllie time-average equation", expression: "1/V = φ/V_f + (1 − φ)/V_m" },
        { id: "ex", type: "example", title: "Porous sandstone", question: "φ = 0.2, V_f = 1500 m/s, V_m = 5500 m/s.", steps: ["1/V = 0.2/1500 + 0.8/5500 = 2.79 × 10⁻⁴ s/m"], answer: "V ≈ 3590 m/s" },
        { id: "fac", type: "callout", variant: "note", body: "Velocity rises with compaction, cementation, depth and age and falls with porosity, fractures and gas. Vp/Vs is ≈ 1.5–2; gas saturation lowers Vp (and Vp/Vs) strongly while barely changing Vs." },
      ],
      mcqs: [
        ["EASY", "P-wave velocity in water is about", ["1500 m/s", "330 m/s", "5000 m/s", "15 m/s"], "A", "Standard.", "Velocities"],
        ["EASY", "Increasing porosity generally makes seismic velocity", ["lower", "higher", "unchanged", "infinite"], "A", "Softer rock.", "Factors"],
        ["MEDIUM", "Using Wyllie's equation with φ = 0.2, V_f = 1500 and V_m = 5500 m/s gives V of about", ["3590 m/s", "4700 m/s", "2500 m/s", "5500 m/s"], "A", "Time average.", "Wyllie"],
        ["MEDIUM", "Gas in pore space mainly reduces", ["Vp", "Vs strongly", "density to zero", "porosity"], "A", "Compressibility.", "Factors"],
        ["HARD", "Rock salt has a Vp of about", ["4500 m/s", "1500 m/s", "2500 m/s", "7000 m/s"], "A", "High and constant.", "Velocities"],
        ["HARD", "The weathered layer typically has velocities of", ["200–1000 m/s", "3000–4000 m/s", "6000 m/s", "1500 m/s exactly"], "A", "Low-velocity layer.", "Velocities"],
      ],
    },
    "Seismic refraction method": {
      lesson: [
        { id: "f", type: "formula", label: "Two-layer relations", expression: "intercept time tᵢ = 2h cos i_c/V₁ → h = tᵢV₁V₂/(2√(V₂² − V₁²));  crossover distance x_c = 2h√[(V₂ + V₁)/(V₂ − V₁)]" },
        { id: "ex", type: "example", title: "Depth to refractor", question: "V₁ = 1000 m/s, V₂ = 3000 m/s, tᵢ = 20 ms.", steps: ["h = 0.02 × 1000 × 3000/(2√8 × 10⁶)"], answer: "≈ 10.6 m (crossover ≈ 30 m)" },
        { id: "dip", type: "text", heading: "Dipping layers and limitations", body: "Reversed profiles give different updip and downdip apparent velocities whose average approximates V₂ and whose difference gives dip. Delay-time, plus–minus and generalised reciprocal methods (GRM) handle irregular refractors. Limitations: hidden (low-velocity) layers and thin 'blind' layers are not detected as first arrivals." },
      ],
      mcqs: [
        ["EASY", "Refraction surveys use", ["first arrivals of head waves", "reflections only", "surface waves", "gravity"], "A", "Critically refracted.", "Method"],
        ["EASY", "Beyond the crossover distance the first arrival is the", ["refracted wave", "direct wave", "reflected wave", "air wave"], "A", "Faster path.", "Method"],
        ["MEDIUM", "V₁ = 1000, V₂ = 3000 m/s and tᵢ = 20 ms give refractor depth of about", ["10.6 m", "30 m", "5 m", "21 m"], "A", "Formula.", "Computation"],
        ["MEDIUM", "Reversed refraction profiles are needed to determine", ["refractor dip", "density", "magnetisation", "resistivity"], "A", "Updip/downdip.", "Dipping layers"],
        ["HARD", "A thin layer that never produces first arrivals is a", ["blind layer", "hidden low-velocity layer", "refractor", "datum"], "A", "Thin, intermediate velocity.", "Limitations"],
        ["HARD", "The generalised reciprocal method is used to", ["interpret irregular refractors", "stack reflections", "migrate data", "compute AVO"], "A", "GRM.", "Methods"],
      ],
    },
    "Seismic reflection method and acquisition": {
      lesson: [
        { id: "f", type: "formula", label: "Reflection relations", expression: "hyperbola t² = t₀² + x²/V²;  fold = (channels × group interval)/(2 × shot interval);  vertical resolution ≈ λ/4;  Fresnel zone radius ≈ (V/2)√(t₀/f)" },
        { id: "acq", type: "text", heading: "Acquisition", body: "Sources: Vibroseis sweeps, explosives on land; air guns at sea. Receivers: geophones (land), hydrophones (marine streamers), ocean-bottom nodes. Split-spread or end-on layouts in 2-D; swath geometries in 3-D. Higher fold improves signal-to-noise; bin size controls lateral sampling." },
        { id: "ex", type: "example", title: "Survey design", question: "240 channels, 25 m group interval, 50 m shot interval; V = 3000 m/s, f = 30 Hz.", steps: ["Fold = 240 × 25/(2 × 50) = 60", "λ = 100 m → resolution ≈ 25 m"], answer: "60-fold; ≈ 25 m vertical resolution" },
      ],
      mcqs: [
        ["EASY", "Marine seismic sources are usually", ["air guns", "dynamite", "Vibroseis trucks", "hammers"], "A", "Offshore.", "Acquisition"],
        ["EASY", "Reflection travel times plotted against offset form a", ["hyperbola", "straight line", "circle", "parabola always"], "A", "t² relation.", "Reflection"],
        ["MEDIUM", "240 channels, 25 m groups and 50 m shot interval give a fold of", ["60", "120", "30", "240"], "A", "Formula.", "Acquisition"],
        ["MEDIUM", "Vertical resolution is approximately", ["a quarter wavelength", "one wavelength", "ten wavelengths", "the Fresnel zone"], "A", "Rayleigh criterion.", "Resolution"],
        ["HARD", "With V = 3000 m/s and f = 30 Hz, the quarter-wavelength resolution is", ["25 m", "100 m", "10 m", "50 m"], "A", "λ = 100 m.", "Resolution"],
        ["HARD", "Lateral resolution before migration is limited by the", ["Fresnel zone", "fold", "sampling rate", "record length"], "A", "First Fresnel zone.", "Resolution"],
      ],
    },
    "Seismic noise and survey design": {
      lesson: [
        { id: "tab", type: "table", caption: "Noise types", headers: ["Noise", "Character"], rows: [["Ground roll", "Rayleigh waves: slow, low frequency, high amplitude"], ["Air wave", "≈ 330 m/s"], ["Multiples", "Repeated reflections (water-bottom, peg-leg)"], ["Direct and refracted waves", "Linear moveout"], ["Random noise", "Wind, traffic, cultural sources"]] },
        { id: "des", type: "text", heading: "Design", body: "Noise (walkaway) tests measure noise velocities and wavelengths to design source and geophone arrays that attenuate ground roll. Receiver spacing must avoid spatial aliasing: Δx < λ_min/2 of the apparent wavelength. f–k filtering, stacking and array forming suppress coherent noise; vertical stacking reduces random noise by √N." },
      ],
      mcqs: [
        ["EASY", "Ground roll consists mainly of", ["Rayleigh waves", "P reflections", "head waves", "air waves only"], "A", "Surface waves.", "Noise"],
        ["EASY", "Stacking N traces improves random-noise signal-to-noise by", ["√N", "N", "N²", "log N"], "A", "Statistics.", "Design"],
        ["MEDIUM", "Noise profiles (walkaway tests) are used to", ["design arrays and spacing", "migrate data", "estimate density", "compute AVO"], "A", "Survey design.", "Design"],
        ["MEDIUM", "Spatial aliasing is avoided if receiver spacing is less than", ["half the minimum apparent wavelength", "one wavelength", "the record length", "the fold"], "A", "Nyquist in space.", "Design"],
        ["HARD", "Coherent linear noise is commonly removed with", ["f–k filtering", "Archie's law", "Bouguer correction", "RTP"], "A", "Dip filtering.", "Processing"],
        ["HARD", "Peg-leg multiples are", ["short-path multiples within layers", "primary reflections", "diffractions", "refractions"], "A", "Interbed.", "Noise"],
      ],
    },
    "CDP stacking, binning and NMO corrections": {
      lesson: [
        { id: "f", type: "formula", label: "NMO and Dix", expression: "Δt_NMO = √(t₀² + x²/V²) − t₀ ≈ x²/(2V²t₀);  Dix: V_int² = (V₂²t₂ − V₁²t₁)/(t₂ − t₁)" },
        { id: "ex", type: "example", title: "Velocities", question: "x = 1000 m, V = 2000 m/s, t₀ = 1 s; Vrms 2000 m/s at 1 s and 2500 m/s at 2 s.", steps: ["Δt = √1.25 − 1 ≈ 0.118 s", "V_int² = (6.25 × 10⁶ × 2 − 4 × 10⁶)/1 = 8.5 × 10⁶"], answer: "NMO ≈ 118 ms; V_int ≈ 2915 m/s" },
        { id: "proc", type: "text", heading: "Stacking workflow", body: "Traces sharing a common midpoint (CMP/CDP gather) are corrected for NMO (the dynamic correction) using stacking velocities from velocity analysis (semblance), then summed. Static corrections remove near-surface weathering and elevation delays (datum statics, refraction statics). DMO accounts for dip. In 3-D, traces are sorted into bins (typically half the receiver and source intervals)." },
      ],
      mcqs: [
        ["EASY", "Traces with a common reflection midpoint form a", ["CMP (CDP) gather", "shot gather", "receiver gather", "VSP"], "A", "Definition.", "Gathers"],
        ["EASY", "Static corrections compensate for", ["near-surface weathering and elevation", "NMO", "migration", "AVO"], "A", "Time shifts.", "Corrections"],
        ["MEDIUM", "With x = 1000 m, V = 2000 m/s and t₀ = 1 s, NMO is about", ["118 ms", "250 ms", "50 ms", "500 ms"], "A", "√1.25 − 1.", "Computation"],
        ["MEDIUM", "NMO correction is a", ["dynamic (time-varying) correction", "static correction", "migration step", "amplitude correction"], "A", "Varies with t₀.", "Corrections"],
        ["HARD", "Dix's equation gives", ["interval velocity from RMS velocities", "RMS from interval velocity only", "density", "attenuation"], "A", "Layer velocity.", "Velocities"],
        ["HARD", "Vrms 2000 m/s at 1 s and 2500 m/s at 2 s imply interval velocity of about", ["2915 m/s", "2250 m/s", "3500 m/s", "2500 m/s"], "A", "Dix.", "Computation"],
      ],
    },
    "Deconvolution and migration": {
      lesson: [
        { id: "dec", type: "text", heading: "Deconvolution", body: "The convolutional model writes a trace as s(t) = w(t) * r(t) + n(t). Deconvolution designs an inverse filter to compress the wavelet (spiking) or remove predictable energy such as short-period multiples (predictive, with a prediction lag), using Wiener–Levinson least squares. It assumes a minimum-phase wavelet and white reflectivity." },
        { id: "mig", type: "table", caption: "Migration", headers: ["Aspect", "Detail"], rows: [["Purpose", "Move dipping events to true positions, collapse diffractions"], ["Effect on dip", "Migrated events steepen and move updip: sin θ_m = tan θ_s"], ["Kirchhoff", "Diffraction summation along hyperbolae"], ["f–k (Stolt)", "Frequency–wavenumber mapping, constant velocity"], ["Finite-difference, RTM", "Wave-equation methods for complex velocity"], ["Time vs depth migration", "Depth migration needed for strong lateral velocity variation"]] },
      ],
      mcqs: [
        ["EASY", "Migration mainly", ["collapses diffractions and repositions dipping reflectors", "removes noise", "corrects statics", "computes AVO"], "A", "Imaging.", "Migration"],
        ["EASY", "Spiking deconvolution aims to", ["compress the wavelet", "stretch the wavelet", "add multiples", "remove statics"], "A", "Resolution.", "Deconvolution"],
        ["MEDIUM", "Predictive deconvolution is used to remove", ["short-period multiples", "ground roll", "static shifts", "diffractions"], "A", "Prediction lag.", "Deconvolution"],
        ["MEDIUM", "After migration, dipping reflectors appear", ["steeper and shifted updip", "flatter and downdip", "unchanged", "removed"], "A", "sin θ_m = tan θ_s.", "Migration"],
        ["HARD", "Standard deconvolution assumes the wavelet is", ["minimum phase", "zero phase", "maximum phase", "random"], "A", "Wiener filter.", "Deconvolution"],
        ["HARD", "Depth migration is preferred over time migration when", ["lateral velocity variations are strong", "the Earth is flat-layered", "velocities are constant", "data are noisy only"], "A", "Ray bending.", "Migration"],
      ],
    },
    "Seismic attributes, bright spots and AVO": {
      lesson: [
        { id: "att", type: "text", heading: "Attributes and DHIs", body: "Complex-trace analysis (Hilbert transform) gives instantaneous amplitude (envelope), phase and frequency; coherence highlights faults. Direct hydrocarbon indicators: bright spots (strong negative reflection at gas-sand top as gas lowers impedance), dim spots, flat spots (horizontal fluid contacts cutting structure) and polarity reversals." },
        { id: "avo", type: "formula", label: "Shuey approximation", expression: "R(θ) ≈ A + B sin²θ (A intercept, B gradient)" },
        { id: "cls", type: "table", caption: "AVO classes of gas sands", headers: ["Class", "Character"], rows: [["I", "High-impedance sand; positive R decreasing with offset"], ["II", "Near-zero R; may reverse polarity"], ["III", "Low-impedance sand; negative R becoming more negative (bright spot)"], ["IV", "Negative R decreasing in magnitude"]] },
      ],
      mcqs: [
        ["EASY", "A bright spot is", ["an anomalously high-amplitude reflection", "a dim reflection", "a static shift", "a refraction"], "A", "DHI.", "DHIs"],
        ["EASY", "A flat spot often marks a", ["fluid contact", "fault", "unconformity", "multiple"], "A", "Horizontal.", "DHIs"],
        ["MEDIUM", "In the Shuey approximation, B is the", ["AVO gradient", "intercept", "velocity", "density"], "A", "sin²θ coefficient.", "AVO"],
        ["MEDIUM", "Instantaneous amplitude is computed using the", ["Hilbert transform", "Fourier series only", "Z-transform", "Laplace transform"], "A", "Envelope.", "Attributes"],
        ["HARD", "Class III AVO anomalies correspond to", ["low-impedance gas sands with increasing negative amplitude", "high-impedance sands", "near-zero contrasts", "carbonates"], "A", "Bright spots.", "AVO"],
        ["HARD", "Coherence attributes are especially useful for mapping", ["faults and channels", "density", "temperature", "magnetisation"], "A", "Discontinuities.", "Attributes"],
      ],
    },
    "Seismic stratigraphy": {
      lesson: [
        { id: "term", type: "table", caption: "Reflection terminations", headers: ["Termination", "Meaning"], rows: [["Onlap", "Strata lap onto an inclined surface (transgression, basin fill)"], ["Downlap", "Inclined strata terminate downdip onto a surface (progradation; downlap surface ≈ MFS)"], ["Toplap", "Termination at the top of clinoforms (non-deposition)"], ["Erosional truncation", "Strata cut by an unconformity"], ["Concordance", "Parallel to the boundary"]] },
        { id: "fac", type: "text", heading: "Seismic facies", body: "Vail, Mitchum and colleagues (1977) defined seismic sequences bounded by unconformities and characterised seismic facies by reflection configuration (parallel, divergent, sigmoid or oblique clinoforms, chaotic, mounded), amplitude, continuity and frequency, linking them to depositional settings and relative sea-level change (coastal onlap)." },
      ],
      mcqs: [
        ["EASY", "Strata terminating against an inclined surface updip show", ["onlap", "downlap", "toplap", "truncation"], "A", "Definition.", "Terminations"],
        ["EASY", "Seismic stratigraphy was formalised by", ["Vail and colleagues (1977)", "Archie", "Wyllie", "Dix"], "A", "AAPG Memoir 26.", "History"],
        ["MEDIUM", "Prograding clinoforms terminating downdip show", ["downlap", "onlap", "truncation", "concordance"], "A", "Progradation.", "Terminations"],
        ["MEDIUM", "Erosional truncation indicates", ["an unconformity", "continuous deposition", "a fluid contact", "a multiple"], "A", "Erosion.", "Terminations"],
        ["HARD", "Chaotic reflection configurations often indicate", ["mass-transport deposits or high-energy chaotic deposition", "uniform shale", "salt-free basins", "flat fluid contacts"], "A", "Seismic facies.", "Facies"],
        ["HARD", "A downlap surface in sequence terms commonly corresponds to the", ["maximum flooding surface", "sequence boundary", "transgressive surface", "basement"], "A", "HST downlaps MFS.", "Terminations"],
      ],
    },
    "VSP, multicomponent seismics and interferometry": {
      lesson: [
        { id: "vsp", type: "text", heading: "Vertical seismic profiling", body: "Sources at the surface and receivers in a borehole record downgoing and upgoing waves. Zero-offset VSP gives accurate time–depth relations (check shots) and interval velocities, identifies multiples, estimates attenuation (Q) and ties seismic to wells; offset and walkaway VSPs image near-well structure and AVO." },
        { id: "mc", type: "table", caption: "Multicomponent and interferometry", headers: ["Technique", "Use"], rows: [["3-C geophones, 4-C ocean-bottom cables", "Record P and S motion"], ["Converted waves (PS)", "Image through gas clouds; lithology"], ["Shear-wave splitting", "Fracture orientation and anisotropy"], ["Seismic interferometry", "Cross-correlate recordings to create virtual sources (ambient noise, virtual-source VSP)"]] },
      ],
      mcqs: [
        ["EASY", "In VSP, receivers are placed", ["in a borehole", "on the surface only", "in the air", "on a ship"], "A", "Vertical profile.", "VSP"],
        ["EASY", "Zero-offset VSP is used mainly for", ["time–depth calibration", "gravity correction", "magnetic mapping", "resistivity"], "A", "Check shots.", "VSP"],
        ["MEDIUM", "Converted PS waves help imaging beneath", ["gas clouds", "dry sand", "salt only", "air"], "A", "S unaffected by gas.", "Multicomponent"],
        ["MEDIUM", "Shear-wave splitting indicates", ["fracture-induced anisotropy", "porosity", "gas only", "temperature"], "A", "Birefringence.", "Multicomponent"],
        ["HARD", "Seismic interferometry creates virtual sources by", ["cross-correlating recordings at receivers", "adding explosives", "migrating data", "stacking shots"], "A", "Green's function retrieval.", "Interferometry"],
        ["HARD", "4-C ocean-bottom recording adds to 3-C geophones a", ["hydrophone", "magnetometer", "gravimeter", "thermometer"], "A", "Pressure sensor.", "Multicomponent"],
      ],
    },
    "Reverse-time migration and time-reversal imaging": {
      lesson: [
        { id: "rtm", type: "text", heading: "Reverse-time migration", body: "RTM solves the full two-way wave equation: the source wavefield is propagated forward in time, the recorded data are propagated backward (reverse time), and an imaging condition (zero-lag cross-correlation of the two wavefields) forms the image. It handles steep dips, turning waves and complex velocity (e.g. subsalt) but is computationally heavy and produces low-frequency artefacts that need filtering." },
        { id: "tr", type: "table", caption: "Related methods", headers: ["Method", "Idea"], rows: [["Kirchhoff migration", "Weighted summation of amplitudes along diffraction travel-time curves computed by ray tracing"], ["Time-reversal imaging", "Time-reversing recorded wavefields refocuses energy at the source (microseismic and source location)"], ["Theoretical basis", "Representation theorems of convolution and correlation type"]] },
      ],
      mcqs: [
        ["EASY", "RTM uses the", ["two-way wave equation", "one-way ray approximation only", "eikonal equation only", "Archie equation"], "A", "Full wavefield.", "RTM"],
        ["EASY", "Kirchhoff migration sums amplitudes along", ["diffraction travel-time curves", "straight lines", "gravity contours", "well logs"], "A", "Diffraction summation.", "Kirchhoff"],
        ["MEDIUM", "The usual RTM imaging condition is", ["zero-lag cross-correlation of source and receiver wavefields", "addition of traces", "amplitude normalisation", "Fourier filtering"], "A", "Claerbout.", "RTM"],
        ["MEDIUM", "RTM is especially valuable for imaging", ["beneath complex salt bodies", "flat layers only", "near-surface statics", "gravity anomalies"], "A", "Complex velocity.", "RTM"],
        ["HARD", "A known drawback of RTM is", ["low-frequency imaging artefacts and high cost", "inability to image steep dips", "no use of velocity", "ignoring amplitudes"], "A", "Backscatter noise.", "RTM"],
        ["HARD", "Time-reversal imaging can locate microseismic events because", ["back-propagated wavefields refocus at the source", "events are always at the surface", "gravity changes", "velocity is zero"], "A", "Reciprocity.", "Time reversal"],
      ],
    },
  },

  "Reservoir Geophysics": {
    "Rock physics and petrophysics": {
      lesson: [
        { id: "g", type: "formula", label: "Gassmann fluid substitution", expression: "K_sat = K_dry + (1 − K_dry/K_m)²/[φ/K_f + (1 − φ)/K_m − K_dry/K_m²];  μ_sat = μ_dry" },
        { id: "rp", type: "text", heading: "Rock physics", body: "Rock physics links elastic properties to porosity, mineralogy, fluids and pressure. Voigt and Reuss averages bound mixture moduli (Hashin–Shtrikman bounds are tighter). Fluids change the bulk modulus but not the shear modulus, so gas lowers Vp and Vp/Vs while Vs rises slightly (lower density). Typical Vp/Vs: sandstone ≈ 1.6–1.7, limestone ≈ 1.9, shale ≈ 1.8–2.2." },
        { id: "pp", type: "callout", variant: "note", body: "Petrophysics: shale volume from gamma ray, I_GR = (GR − GR_min)/(GR_max − GR_min); porosity from density, neutron and sonic logs; saturation from Archie; net-to-gross and pay cut-offs." },
      ],
      mcqs: [
        ["EASY", "In Gassmann's theory, fluid substitution leaves unchanged the", ["shear modulus", "bulk modulus", "density", "P velocity"], "A", "μ independent of fluid.", "Gassmann"],
        ["EASY", "The gamma-ray index is used to estimate", ["shale volume", "porosity directly", "water salinity", "permeability"], "A", "Clay radioactivity.", "Petrophysics"],
        ["MEDIUM", "Gas saturation compared with brine causes Vp/Vs to", ["decrease", "increase", "stay constant", "double"], "A", "Lower K.", "Rock physics"],
        ["MEDIUM", "GR = 75, GR_min = 25 and GR_max = 125 API give I_GR of", ["0.5", "0.25", "0.75", "0.6"], "A", "50/100.", "Petrophysics"],
        ["HARD", "The Voigt average of moduli gives", ["an upper bound", "a lower bound", "the exact value", "the shear modulus only"], "A", "Iso-strain.", "Rock physics"],
        ["HARD", "Typical Vp/Vs for limestone is about", ["1.9", "1.4", "2.8", "1.0"], "A", "Lithology indicator.", "Rock physics"],
      ],
    },
    "Fracture mechanics and the Griffith criterion": {
      lesson: [
        { id: "g", type: "text", heading: "Griffith theory", body: "Griffith (1921) showed that microcracks concentrate stress and that a crack grows when the released elastic energy exceeds the surface energy: σ_t = √(2Eγ/(πa)). In compression, Griffith's criterion gives τ² = 4T(σn + T) and predicts uniaxial compressive strength ≈ 8 × tensile strength." },
        { id: "f", type: "formula", label: "Stress concentration and LEFM", expression: "circular hole, uniaxial far field σ: σ_θ,max = 3σ;  elliptical hole: σ_max = σ(1 + 2a/b);  stress intensity K_I = Yσ√(πa), fracture when K_I ≥ K_IC" },
        { id: "ex", type: "example", title: "Stress intensity", question: "σ = 10 MPa, crack half-length a = 0.01 m, Y = 1.", steps: ["K_I = 10√(π × 0.01)"], answer: "≈ 1.77 MPa√m" },
        { id: "modes", type: "callout", variant: "note", body: "Fracture modes: I opening, II sliding, III tearing. Elastic–plastic fracture mechanics (J-integral, CTOD) treats yielding at crack tips; dynamic fracture speeds are limited by the Rayleigh wave speed. Hydraulic fractures open perpendicular to the minimum principal stress σ₃." },
      ],
      mcqs: [
        ["EASY", "Griffith's theory explains rock strength in terms of", ["microcracks concentrating stress", "grain colour", "magnetism", "porosity only"], "A", "Flaws.", "Griffith"],
        ["EASY", "Mode I fracture is", ["opening (tensile)", "sliding", "tearing", "compression"], "A", "Modes.", "LEFM"],
        ["MEDIUM", "Griffith's criterion predicts compressive strength about", ["8 times the tensile strength", "equal to tensile", "half the tensile", "100 times tensile"], "A", "Classical result.", "Griffith"],
        ["MEDIUM", "The maximum hoop stress at a circular hole under uniaxial stress σ is", ["3σ", "σ", "2σ", "0"], "A", "Kirsch.", "Stress concentration"],
        ["HARD", "σ = 10 MPa, a = 0.01 m and Y = 1 give K_I of about", ["1.77 MPa√m", "17.7 MPa√m", "0.18 MPa√m", "10 MPa√m"], "A", "σ√(πa).", "LEFM"],
        ["HARD", "Hydraulic fractures propagate perpendicular to", ["the minimum principal stress", "the maximum principal stress", "bedding always", "gravity"], "A", "Least resistance.", "Applications"],
      ],
    },
    "Borehole geophysics in groundwater, mineral and oil exploration": {
      lesson: [
        { id: "tab", type: "table", caption: "Applications", headers: ["Field", "Logs and uses"], rows: [["Groundwater", "Resistivity and SP (aquifers, salinity), gamma (clay), caliper, temperature and flowmeter (inflow zones)"], ["Minerals", "Density (gamma–gamma) for ore grade, magnetic susceptibility, spectral gamma for U/Th/K, IP and borehole EM for off-hole conductors"], ["Oil and gas", "Full suite: resistivity, density–neutron–sonic, NMR, formation testers, image logs"]] },
        { id: "eval", type: "text", heading: "Formation evaluation", body: "Lithology and porosity come from density–neutron crossplots (gas causes 'crossover'); saturation from Archie with resistivity; permeability from porosity–permeability transforms or NMR (Timur–Coates). Logs are calibrated with cores and tests." },
      ],
      mcqs: [
        ["EASY", "Flowmeter and temperature logs in water wells identify", ["inflow zones", "magnetic ore", "seismic velocity", "fossils"], "A", "Fluid entry.", "Groundwater"],
        ["EASY", "Spectral gamma logs help in", ["uranium exploration", "oil viscosity", "magnetic mapping", "gravity"], "A", "U, Th, K windows.", "Minerals"],
        ["MEDIUM", "Borehole EM is used to detect", ["off-hole conductors", "porosity", "water salinity only", "density"], "A", "Mineral exploration.", "Minerals"],
        ["MEDIUM", "Density–neutron crossover typically indicates", ["gas", "shale", "salt water", "tight limestone"], "A", "Low neutron, low density.", "Evaluation"],
        ["HARD", "Permeability from NMR logs is often estimated with the", ["Timur–Coates relation", "Archie equation", "Dix equation", "Gardner relation"], "A", "FFI/BVI.", "Evaluation"],
        ["HARD", "In water wells, a low-resistivity zone opposite sand may indicate", ["saline water", "fresh water", "dry sand", "gas"], "A", "Conductive pore fluid.", "Groundwater"],
      ],
    },
  },

  "Geophysical Signal Processing": {
    "Convolution and deconvolution": {
      lesson: [
        { id: "f", type: "formula", label: "Discrete convolution", expression: "y[n] = Σₖ x[k]h[n − k];  output length N + M − 1;  convolution in time ↔ multiplication in frequency" },
        { id: "ex", type: "example", title: "Short sequences", question: "Convolve [1, 2] with [1, 1, 1].", steps: ["[1, 1+2, 1+2, 2]"], answer: "[1, 3, 3, 2]" },
        { id: "dec", type: "text", heading: "Deconvolution", body: "Deconvolution undoes a convolution: dividing spectra (stabilised with a water level), or designing a least-squares Wiener filter by solving Toeplitz normal equations built from the autocorrelation (Levinson recursion). Stable inverse filters require a minimum-phase wavelet." },
      ],
      mcqs: [
        ["EASY", "Convolution in time corresponds in frequency to", ["multiplication", "addition", "division", "differentiation"], "A", "Convolution theorem.", "Convolution"],
        ["EASY", "Convolving sequences of lengths 2 and 3 gives length", ["4", "5", "6", "3"], "A", "N + M − 1.", "Convolution"],
        ["MEDIUM", "[1, 2] * [1, 1, 1] equals", ["[1, 3, 3, 2]", "[1, 2, 2, 1]", "[2, 3, 3, 1]", "[1, 3, 2]"], "A", "Sum of products.", "Convolution"],
        ["MEDIUM", "Wiener filters are designed from the", ["autocorrelation of the input", "gravity data", "Fourier phase only", "maximum amplitude"], "A", "Normal equations.", "Deconvolution"],
        ["HARD", "The Toeplitz system of Wiener filtering is solved efficiently by", ["Levinson recursion", "Gaussian elimination only", "Newton's method", "FFT of noise"], "A", "O(N²).", "Deconvolution"],
        ["HARD", "Spectral division deconvolution is stabilised by adding a", ["water level (white noise)", "large gain", "time shift", "high-pass filter only"], "A", "Avoid division by zero.", "Deconvolution"],
      ],
    },
    "Power spectrum and windowing": {
      lesson: [
        { id: "f", type: "formula", label: "Spectra", expression: "Wiener–Khinchin: power spectrum = Fourier transform of the autocorrelation;  frequency resolution Δf = 1/T;  Nyquist f_N = 1/(2Δt)" },
        { id: "ex", type: "example", title: "Record parameters", question: "T = 4 s, Δt = 4 ms.", steps: ["Δf = 0.25 Hz", "f_N = 125 Hz"], answer: "0.25 Hz resolution, 125 Hz Nyquist" },
        { id: "win", type: "table", caption: "Windows (highest sidelobe)", headers: ["Window", "Character"], rows: [["Rectangular", "Narrowest main lobe, high sidelobes (≈ −13 dB)"], ["Hanning", "≈ −31 dB"], ["Hamming", "≈ −43 dB"], ["Blackman", "Lower sidelobes, wider main lobe"]] },
        { id: "lk", type: "callout", variant: "note", body: "Truncating a record causes spectral leakage; tapered windows reduce leakage at the cost of resolution. Parseval's theorem equates energy in time and frequency." },
      ],
      mcqs: [
        ["EASY", "The power spectrum is the Fourier transform of the", ["autocorrelation", "cross-correlation of noise only", "derivative", "integral"], "A", "Wiener–Khinchin.", "Spectra"],
        ["EASY", "Windowing reduces", ["spectral leakage", "sampling rate", "record length", "signal amplitude only"], "A", "Tapering.", "Windows"],
        ["MEDIUM", "A 4 s record has frequency resolution", ["0.25 Hz", "4 Hz", "2.5 Hz", "0.025 Hz"], "A", "1/T.", "Spectra"],
        ["MEDIUM", "The rectangular window has", ["the narrowest main lobe but highest sidelobes", "the lowest sidelobes", "no main lobe", "infinite length"], "A", "Trade-off.", "Windows"],
        ["HARD", "The Hamming window's highest sidelobe is about", ["−43 dB", "−13 dB", "−31 dB", "−100 dB"], "A", "Comparison.", "Windows"],
        ["HARD", "Parseval's theorem states that", ["energy is the same in time and frequency domains", "phase is conserved", "spectra are real", "noise is white"], "A", "Energy.", "Spectra"],
      ],
    },
    "Hilbert transform, wavelets and time–frequency analysis": {
      lesson: [
        { id: "h", type: "text", heading: "Hilbert transform", body: "The Hilbert transform shifts every frequency component by 90°, producing the quadrature trace. The analytic signal z = x + iH[x] gives the envelope |z|, instantaneous phase and instantaneous frequency. For minimum-phase signals, phase is determined by the amplitude spectrum through a Hilbert relation." },
        { id: "mp", type: "callout", variant: "note", body: "A minimum-phase wavelet has its energy concentrated at the front; for a two-term wavelet (a, b) this requires |a| > |b|. Stable causal filters have their poles inside the unit circle (in the z = e^(iω) convention)." },
        { id: "tf", type: "table", caption: "Time–frequency methods", headers: ["Method", "Property"], rows: [["Short-time Fourier transform", "Fixed window; uncertainty Δt·Δf ≥ 1/(4π)"], ["Continuous wavelet transform", "Scale-dependent windows (e.g. Morlet), multi-resolution"], ["Discrete wavelet transform", "Efficient multi-level decomposition, compression and denoising"], ["S-transform, spectral decomposition", "Thin-bed and attenuation analysis"]] },
      ],
      mcqs: [
        ["EASY", "The Hilbert transform shifts the phase of each frequency by", ["90°", "180°", "45°", "0°"], "A", "Quadrature.", "Hilbert"],
        ["EASY", "Wavelet transforms provide", ["multi-resolution time–frequency analysis", "only frequency content", "only time content", "gravity data"], "A", "Scale.", "Wavelets"],
        ["MEDIUM", "The envelope of a trace is the modulus of the", ["analytic signal", "derivative", "autocorrelation", "integral"], "A", "|x + iH[x]|.", "Hilbert"],
        ["MEDIUM", "A two-term wavelet (a, b) is minimum phase when", ["|a| > |b|", "|a| < |b|", "a = b", "a = 0"], "A", "Front-loaded.", "Minimum phase"],
        ["HARD", "The STFT's limitation is", ["a fixed time–frequency resolution set by the window", "infinite resolution", "no phase information", "it works only on images"], "A", "Uncertainty.", "Time–frequency"],
        ["HARD", "Spectral decomposition in seismic interpretation is used for", ["thin-bed tuning and channel detection", "density estimation", "static corrections", "magnetic reduction"], "A", "Frequency-dependent tuning.", "Time–frequency"],
      ],
    },
  },

  "Geophysical Well Logging": {
    "Induction, temperature, caliper and dipmeter logs": {
      lesson: [
        { id: "tab", type: "table", caption: "Logs", headers: ["Log", "Principle and use"], rows: [["Induction", "Transmitter coils induce ground-loop currents; measures conductivity; works in oil-based or fresh muds; best in low to moderate resistivities"], ["Temperature", "Geothermal gradient, fluid entry, gas expansion cooling, cement top"], ["Caliper", "Hole diameter: enlarged washouts in shales, reduced diameter from mudcake opposite permeable zones; corrections for other logs"], ["Dipmeter", "Pad microresistivity correlation gives formation dip and azimuth (tadpole plots); structural and sedimentary dips"]] },
      ],
      mcqs: [
        ["EASY", "The caliper log measures", ["borehole diameter", "temperature", "radioactivity", "resistivity"], "A", "Mechanical arms.", "Caliper"],
        ["EASY", "Induction logs can be run in", ["non-conductive (oil-based) muds", "only saltwater muds", "air only", "cased holes only"], "A", "No electrode contact.", "Induction"],
        ["MEDIUM", "A caliper reading smaller than bit size often indicates", ["mudcake on permeable formations", "a washout", "a shale cave-in", "a fault"], "A", "Filtrate invasion.", "Caliper"],
        ["MEDIUM", "Dipmeter logs determine", ["formation dip and azimuth", "porosity", "gas saturation", "temperature"], "A", "Pad correlation.", "Dipmeter"],
        ["HARD", "A cooling anomaly on a temperature log can indicate", ["gas entry into the well", "a shale", "a cement plug only", "radioactive minerals"], "A", "Joule–Thomson expansion.", "Temperature"],
        ["HARD", "Induction tools are most accurate in", ["low to moderate resistivity formations", "very high resistivity formations", "air-filled holes only", "metal casing"], "A", "Conductivity measurement.", "Induction"],
      ],
    },
    "NMR relaxation and the CPMG sequence": {
      lesson: [
        { id: "p", type: "text", heading: "Principle", body: "Hydrogen nuclei precess in the tool's static field at the Larmor frequency f = γB₀/2π (42.58 MHz/T). T₁ (longitudinal) relaxation governs polarisation build-up; T₂ (transverse) relaxation governs decay. In the CPMG sequence a 90° pulse is followed by a train of 180° refocusing pulses at echo spacing TE, producing spin echoes whose decaying amplitudes are inverted for a T₂ distribution." },
        { id: "int", type: "table", caption: "Interpretation", headers: ["Quantity", "Meaning"], rows: [["Initial echo amplitude", "Total porosity, largely independent of lithology"], ["T₂ ∝ pore size", "Surface relaxation: 1/T₂ ≈ ρ₂(S/V)"], ["T₂ cut-off", "≈ 33 ms sandstone, ≈ 92 ms carbonate: separates bound (BVI) from free fluid (FFI)"], ["Permeability", "Timur–Coates k = (φ/C)⁴(FFI/BVI)²; SDR uses mean T₂"]] },
      ],
      mcqs: [
        ["EASY", "NMR logs respond mainly to", ["hydrogen in pore fluids", "radioactivity", "iron minerals", "seismic velocity"], "A", "Proton spins.", "Principle"],
        ["EASY", "The CPMG sequence uses a 90° pulse followed by", ["a train of 180° pulses", "a single 45° pulse", "continuous DC", "gamma rays"], "A", "Spin echoes.", "CPMG"],
        ["MEDIUM", "In NMR logs, longer T₂ values indicate", ["larger pores", "smaller pores", "more clay", "lower porosity"], "A", "S/V smaller.", "Interpretation"],
        ["MEDIUM", "The T₂ cut-off separates", ["bound fluid from free fluid", "oil from gas only", "porosity from density", "shale from sand by GR"], "A", "BVI vs FFI.", "Interpretation"],
        ["HARD", "A typical sandstone T₂ cut-off is about", ["33 ms", "3 ms", "330 ms", "92 ms"], "A", "Carbonates ≈ 92 ms.", "Interpretation"],
        ["HARD", "In a 0.05 T static field, the proton Larmor frequency is about", ["2.1 MHz", "21 MHz", "0.21 MHz", "42.6 MHz"], "A", "42.58 × 0.05.", "Principle"],
      ],
    },
  },

  "Geophysical Inversion": {
    "Forward and inverse problems: ill-posedness and non-uniqueness": {
      lesson: [
        { id: "def", type: "text", heading: "Concepts", body: "The forward problem predicts data from a model, d = G(m); the inverse problem estimates m from d. Hadamard's well-posedness requires existence, uniqueness and stability; geophysical inverse problems usually fail one or more (ill-posed). Non-uniqueness arises from null-space components the data cannot see (e.g. equivalent sources in potential fields)." },
        { id: "f", type: "formula", label: "Condition number", expression: "κ = σ_max/σ_min (ratio of largest to smallest singular values); large κ → small data errors cause large model errors" },
        { id: "ex", type: "example", title: "Instability", question: "Singular values 10 and 0.01.", steps: ["κ = 10/0.01"], answer: "1000: highly ill-conditioned" },
      ],
      mcqs: [
        ["EASY", "Predicting data from a known model is the", ["forward problem", "inverse problem", "null problem", "appraisal"], "A", "Definition.", "Concepts"],
        ["EASY", "Hadamard's conditions for a well-posed problem are existence, uniqueness and", ["stability", "linearity", "speed", "smoothness"], "A", "Definition.", "Concepts"],
        ["MEDIUM", "Singular values 10 and 0.01 give a condition number of", ["1000", "100", "0.001", "10"], "A", "Ratio.", "Conditioning"],
        ["MEDIUM", "Model components that produce no data are in the", ["null space", "data space", "range only", "covariance"], "A", "Non-uniqueness.", "Concepts"],
        ["HARD", "A large condition number means", ["small data errors can cause large model errors", "the problem is stable", "the solution is unique", "noise is reduced"], "A", "Ill-conditioned.", "Conditioning"],
        ["HARD", "Potential-field inversion is inherently non-unique because", ["different source distributions give identical external fields", "data are always noisy", "gravity is a vector", "Earth rotates"], "A", "Equivalent layer.", "Concepts"],
      ],
    },
    "Least squares, Lp norms and over- and under-determined problems": {
      lesson: [
        { id: "f", type: "formula", label: "Linear solutions", expression: "overdetermined (N > M): m = (GᵀG)⁻¹Gᵀd;  underdetermined minimum-norm: m = Gᵀ(GGᵀ)⁻¹d;  mixed-determined: damped least squares" },
        { id: "norm", type: "table", caption: "Norms", headers: ["Norm", "Character"], rows: [["L2", "Least squares; optimal for Gaussian errors; sensitive to outliers (estimate of a constant = mean)"], ["L1", "Robust to outliers (estimate = median); sparse solutions"], ["L∞", "Minimax; controls largest residual"], ["Lp via IRLS", "Iteratively reweighted least squares"]] },
        { id: "ex", type: "example", title: "Outlier effect", question: "Estimate a constant from data 1, 2, 3, 10.", steps: ["L2: mean = 4", "L1: median = 2.5"], answer: "L1 resists the outlier" },
      ],
      mcqs: [
        ["EASY", "With more independent data than unknowns, a problem is", ["overdetermined", "underdetermined", "exactly determined", "ill-defined"], "A", "N > M.", "Types"],
        ["EASY", "The L2 estimate of a constant from data is the", ["mean", "median", "mode", "maximum"], "A", "Least squares.", "Norms"],
        ["MEDIUM", "For data 1, 2, 3, 10 the L1 estimate of a constant is", ["2.5", "4", "1", "10"], "A", "Median.", "Norms"],
        ["MEDIUM", "The least-squares solution of an overdetermined system is", ["(GᵀG)⁻¹Gᵀd", "Gᵀ(GGᵀ)⁻¹d", "G⁻¹d always", "Gd"], "A", "Normal equations.", "Solutions"],
        ["HARD", "The minimum-norm solution is appropriate when the problem is", ["underdetermined", "overdetermined", "exactly determined", "non-linear only"], "A", "Infinitely many solutions.", "Solutions"],
        ["HARD", "L1-norm minimisation is often solved by", ["iteratively reweighted least squares or linear programming", "a single matrix inversion", "Fourier transform", "migration"], "A", "IRLS.", "Norms"],
      ],
    },
    "Tikhonov regularisation and SVD in inversion": {
      lesson: [
        { id: "f", type: "formula", label: "Tikhonov regularisation", expression: "minimise ‖Gm − d‖² + λ²‖Lm‖²;  m = (GᵀG + λ²LᵀL)⁻¹Gᵀd;  choose λ by the L-curve or discrepancy principle" },
        { id: "svd", type: "text", heading: "SVD", body: "G = UΣVᵀ. The generalised inverse G† = V_pΣ_p⁻¹U_pᵀ keeps p non-zero (or retained) singular values; truncation discards small ones (truncated SVD). Tikhonov damping applies filter factors σᵢ²/(σᵢ² + λ²). The model resolution matrix R = G†G (identity for perfect resolution) and model covariance describe trade-offs between resolution and variance." },
        { id: "ex", type: "example", title: "Filter factor", question: "σ = 1, λ = 1.", steps: ["1/(1 + 1)"], answer: "0.5: this component is halved" },
      ],
      mcqs: [
        ["EASY", "Tikhonov regularisation adds a penalty on", ["model size or roughness", "data amplitude", "number of data", "noise"], "A", "Stabilisation.", "Tikhonov"],
        ["EASY", "The L-curve is used to choose", ["the regularisation parameter", "the number of data", "the frequency", "the grid size"], "A", "Trade-off.", "Tikhonov"],
        ["MEDIUM", "A perfect model resolution matrix equals", ["the identity matrix", "zero", "the data covariance", "GGᵀ"], "A", "R = I.", "SVD"],
        ["MEDIUM", "Truncated SVD stabilises inversion by", ["discarding small singular values", "adding noise", "increasing κ", "removing data"], "A", "Filtering.", "SVD"],
        ["HARD", "With σ = 1 and λ = 1, the Tikhonov filter factor is", ["0.5", "1", "0", "2"], "A", "σ²/(σ² + λ²).", "Computation"],
        ["HARD", "Increasing λ generally", ["reduces variance but degrades resolution", "improves resolution", "fits data better", "has no effect"], "A", "Trade-off.", "Tikhonov"],
      ],
    },
    "Backus–Gilbert method": {
      lesson: [
        { id: "bg", type: "text", heading: "Averaging kernels", body: "For continuous linear problems dᵢ = ∫Gᵢ(r)m(r)dr, the Backus–Gilbert method seeks unique localised averages of the model rather than the model itself. At each target r₀ it chooses coefficients aᵢ so that the averaging kernel A(r, r₀) = Σaᵢ Gᵢ(r) is as delta-like (narrow) as possible, giving the average ⟨m(r₀)⟩ = Σaᵢdᵢ." },
        { id: "tr", type: "callout", variant: "note", body: "A trade-off curve links resolution (kernel spread) and variance (error magnification): narrower kernels mean noisier averages. The method emphasises appraisal — what the data can and cannot resolve." },
      ],
      mcqs: [
        ["EASY", "The Backus–Gilbert method estimates", ["localised averages of the model", "a single exact model", "data noise", "forward data"], "A", "Appraisal.", "Concept"],
        ["EASY", "The ideal averaging kernel is", ["a delta function at the target point", "a constant", "zero", "a sine wave"], "A", "Perfect resolution.", "Kernels"],
        ["MEDIUM", "Narrowing the averaging kernel generally", ["increases the variance of the estimate", "reduces variance", "removes noise", "has no effect"], "A", "Trade-off.", "Trade-off"],
        ["MEDIUM", "The averaging kernel is built as a linear combination of", ["data kernels Gᵢ(r)", "model parameters", "noise samples", "singular values only"], "A", "A = Σaᵢ Gᵢ.", "Kernels"],
        ["HARD", "The Backus–Gilbert approach is especially suited to", ["continuous linear inverse problems", "discrete non-linear global search", "migration", "AVO"], "A", "Fréchet kernels.", "Concept"],
        ["HARD", "Its main emphasis is on", ["appraising resolution of the data", "fitting data exactly", "speeding up forward models", "removing outliers"], "A", "Appraisal.", "Concept"],
      ],
    },
    "Global optimisation: simulated annealing, genetic algorithms and swarms": {
      lesson: [
        { id: "tab", type: "table", caption: "Methods", headers: ["Method", "Idea"], rows: [["Simulated annealing", "Random moves accepted with Metropolis probability exp(−ΔE/T); slow 'cooling' lowers T to escape local minima"], ["Genetic algorithms", "Population evolves by selection, crossover and mutation"], ["Particle swarm optimisation", "Particles update velocities toward personal and global bests"], ["Monte Carlo / MCMC", "Random sampling of model space; uncertainty estimates"]] },
        { id: "ex", type: "example", title: "Metropolis acceptance", question: "ΔE = 2 (worse model), T = 1.", steps: ["P = e^(−2)"], answer: "≈ 0.135" },
        { id: "use", type: "callout", variant: "note", body: "Global methods need no derivatives and handle multimodal misfits (e.g. receiver functions, resistivity soundings) but require many forward calculations, so they suit few-parameter problems." },
      ],
      mcqs: [
        ["EASY", "Simulated annealing can escape local minima by", ["occasionally accepting worse models", "always rejecting worse models", "using gradients only", "stopping early"], "A", "Metropolis rule.", "Simulated annealing"],
        ["EASY", "Genetic algorithms use", ["selection, crossover and mutation", "gradients", "SVD", "migration"], "A", "Evolution.", "Genetic algorithms"],
        ["MEDIUM", "With ΔE = 2 and T = 1 the Metropolis acceptance probability is about", ["0.135", "0.5", "2", "0.0"], "A", "e⁻².", "Simulated annealing"],
        ["MEDIUM", "Particle swarm optimisation moves particles toward", ["personal and global best positions", "random positions only", "the steepest gradient", "the data"], "A", "Swarm.", "PSO"],
        ["HARD", "Lowering temperature in simulated annealing", ["reduces acceptance of worse models", "increases acceptance", "stops sampling", "changes data"], "A", "Cooling.", "Simulated annealing"],
        ["HARD", "Global optimisation is costly mainly because it needs", ["many forward model evaluations", "matrix inversion only", "no data", "a starting model only"], "A", "Sampling.", "Practicality"],
      ],
    },
    "Bayesian inversion and uncertainty": {
      lesson: [
        { id: "f", type: "formula", label: "Bayes' theorem", expression: "p(m|d) ∝ p(d|m)·p(m);  Gaussian likelihood p(d|m) ∝ exp[−½(d − Gm)ᵀC_d⁻¹(d − Gm)]" },
        { id: "txt", type: "text", heading: "Practice", body: "The posterior combines data likelihood and prior knowledge; the maximum a posteriori (MAP) model generalises regularised least squares. Markov chain Monte Carlo (Metropolis–Hastings) samples the posterior to give uncertainties and correlations. A Laplace (L1) prior promotes sparsity (compressive sensing, LASSO). Misfit statistics (χ² ≈ number of data for correct errors) and hypothesis tests compare models; spatial statistics (variograms, kriging) describe correlated properties." },
      ],
      mcqs: [
        ["EASY", "In Bayesian inversion the posterior is proportional to", ["likelihood × prior", "prior only", "likelihood only", "data/model"], "A", "Bayes.", "Bayes"],
        ["EASY", "MCMC methods are used to", ["sample the posterior distribution", "migrate seismic data", "compute gravity corrections", "filter noise only"], "A", "Uncertainty.", "Sampling"],
        ["MEDIUM", "With correct data errors, the expected χ² misfit is about", ["the number of data", "zero", "one", "the number of model parameters squared"], "A", "Statistics.", "Misfit"],
        ["MEDIUM", "A Gaussian prior with Gaussian likelihood makes the MAP solution equivalent to", ["regularised (damped) least squares", "L1 minimisation", "simulated annealing", "Backus–Gilbert"], "A", "Quadratic objective.", "Bayes"],
        ["HARD", "A Laplace prior promotes", ["sparse models", "smooth models", "large models", "random models"], "A", "L1.", "Sparsity"],
        ["HARD", "Metropolis–Hastings accepts a proposed model with probability based on", ["the ratio of posterior densities", "the data count", "the gradient", "the model norm only"], "A", "Acceptance ratio.", "Sampling"],
      ],
    },
    "Adjoint-state method and PDE-constrained optimisation": {
      lesson: [
        { id: "adj", type: "text", heading: "Adjoint-state method", body: "When data depend on a model through a PDE (e.g. the wave equation), the misfit gradient with respect to all model parameters can be computed with one forward simulation and one adjoint (back-propagated residual) simulation, regardless of the number of parameters. A Lagrangian formulation with the PDE as a constraint yields the adjoint equations." },
        { id: "fwi", type: "table", caption: "Full-waveform inversion", headers: ["Aspect", "Detail"], rows: [["Gradient", "Cross-correlation of forward wavefield and adjoint wavefield (like the RTM imaging condition)"], ["Cycle skipping", "Local minima if the starting model is more than half a cycle in error"], ["Mitigation", "Multiscale inversion from low to high frequencies, good starting models"], ["Cost", "Many wave-equation solves; large-scale computing"]] },
      ],
      mcqs: [
        ["EASY", "The adjoint-state method efficiently computes", ["misfit gradients", "data noise", "forward data only", "singular values"], "A", "Gradient.", "Adjoint"],
        ["EASY", "Full-waveform inversion fits", ["complete recorded waveforms", "only travel times", "only amplitudes at one offset", "gravity data"], "A", "FWI.", "FWI"],
        ["MEDIUM", "Using the adjoint method, the gradient costs roughly", ["one forward and one adjoint simulation", "one simulation per parameter", "no simulations", "a matrix inversion"], "A", "Efficiency.", "Adjoint"],
        ["MEDIUM", "Cycle skipping in FWI occurs when", ["the starting model is too far from the true one", "data are noise-free", "frequencies are too low", "models are too smooth"], "A", "Half-cycle error.", "FWI"],
        ["HARD", "Cycle skipping is mitigated by", ["inverting low frequencies first (multiscale)", "using only high frequencies", "removing the source", "ignoring the starting model"], "A", "Wider basin.", "FWI"],
        ["HARD", "The FWI gradient resembles the RTM image because both", ["cross-correlate forward and back-propagated wavefields", "use ray tracing", "ignore amplitudes", "use gravity"], "A", "Same kernel.", "FWI"],
      ],
    },
  },
};
