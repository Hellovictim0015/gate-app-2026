// GG · Gravity, Magnetic, Electrical and Electromagnetic Methods topics: lessons and practice MCQs (original content).
// Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const GG_FIELDS: Record<string, Record<string, TopicContent>> = {
  "Gravity Methods": {
    "Absolute and relative gravity measurements": {
      lesson: [
        { id: "tab", type: "table", caption: "Instruments", headers: ["Type", "Principle"], rows: [["Absolute: free-fall (e.g. FG5)", "Laser interferometry of a falling mass; μGal precision"], ["Absolute: pendulum (historic)", "T = 2π√(L/g)"], ["Relative: spring gravimeters", "Zero-length spring (LaCoste–Romberg), quartz spring (Scintrex); measure differences"], ["Gradiometers", "Gravity gradients in Eötvös (1 E = 10⁻⁹ s⁻²)"], ["Satellite", "GRACE (time-variable gravity), GOCE (gradiometry)"]] },
        { id: "units", type: "text", heading: "Practice", body: "1 Gal = 1 cm/s², 1 mGal = 10⁻⁵ m/s², 1 μGal = 10⁻⁸ m/s². Relative surveys tie to base stations of the absolute network and are corrected for instrument drift (repeat base readings) and Earth tides (up to ≈ 0.3 mGal)." },
      ],
      mcqs: [
        ["EASY", "Spring gravimeters measure", ["relative gravity differences", "absolute gravity", "magnetic field", "seismic velocity"], "A", "Relative.", "Instruments"],
        ["EASY", "1 mGal equals", ["10⁻⁵ m/s²", "10⁻³ m/s²", "1 cm/s²", "10⁻⁸ m/s²"], "A", "Units.", "Units"],
        ["MEDIUM", "Modern absolute gravimeters use", ["a free-falling mass tracked by laser interferometry", "a spring", "a pendulum only", "a magnetometer"], "A", "FG5.", "Instruments"],
        ["MEDIUM", "Repeated readings at a base station correct for", ["instrument drift", "latitude", "terrain", "Bouguer slab"], "A", "Drift.", "Practice"],
        ["HARD", "The Earth-tide gravity effect can reach about", ["0.3 mGal", "30 mGal", "3 Gal", "0.003 μGal"], "A", "Lunisolar.", "Practice"],
        ["HARD", "The GRACE mission measured", ["time-variable gravity (e.g. groundwater, ice mass)", "magnetic anomalies", "seismic waves", "sea temperature"], "A", "Twin satellites.", "Instruments"],
      ],
    },
    "Gravity corrections and the Bouguer anomaly": {
      lesson: [
        { id: "f", type: "formula", label: "Corrections (h in m, ρ in g/cm³)", expression: "free-air +0.3086h mGal;  Bouguer slab −0.04193ρh mGal (= 2πGρh);  combined (ρ = 2.67) ≈ 0.1967h mGal;  terrain correction always added" },
        { id: "ex", type: "example", title: "Station at 100 m", question: "h = 100 m above datum, ρ = 2.67 g/cm³.", steps: ["Free-air +30.86 mGal", "Bouguer −11.20 mGal"], answer: "Net elevation correction ≈ +19.7 mGal" },
        { id: "an", type: "text", heading: "Anomalies", body: "Free-air anomaly = observed − normal + free-air correction; Bouguer anomaly additionally removes the slab and terrain. Bouguer anomalies are strongly negative over mountains (low-density roots) and positive over oceans; isostatic anomalies remove modelled compensation. Moving platforms require an Eötvös correction." },
      ],
      mcqs: [
        ["EASY", "The free-air correction is about", ["0.3086 mGal/m", "0.04193 mGal/m", "1 mGal/m", "3.086 mGal/m"], "A", "Gradient.", "Corrections"],
        ["EASY", "The terrain correction is always", ["added", "subtracted", "zero", "negative"], "A", "Hills and valleys both reduce g.", "Corrections"],
        ["MEDIUM", "For h = 100 m and ρ = 2.67, the Bouguer slab correction is about", ["11.2 mGal", "30.9 mGal", "1.1 mGal", "112 mGal"], "A", "0.04193 × 2.67 × 100.", "Corrections"],
        ["MEDIUM", "Large negative Bouguer anomalies over mountain ranges indicate", ["low-density crustal roots", "dense ore bodies", "oceanic crust", "magnetic rocks"], "A", "Isostasy.", "Anomalies"],
        ["HARD", "The combined elevation factor for ρ = 2.67 is about", ["0.197 mGal/m", "0.309 mGal/m", "0.112 mGal/m", "0.420 mGal/m"], "A", "0.3086 − 0.1119.", "Corrections"],
        ["HARD", "Ship-borne gravity needs an Eötvös correction because of", ["the vessel's motion relative to Earth's rotation", "waves only", "magnetism", "tides only"], "A", "Centrifugal change.", "Corrections"],
      ],
    },
    "Rock densities and their estimation": {
      lesson: [
        { id: "tab", type: "table", caption: "Typical densities (g/cm³)", headers: ["Material", "Density"], rows: [["Unconsolidated sediments", "1.6–2.2"], ["Rock salt", "≈ 2.2"], ["Sandstone, limestone", "2.3–2.7"], ["Granite", "≈ 2.65"], ["Basalt, gabbro", "2.9–3.0"], ["Peridotite", "≈ 3.3"], ["Magnetite / galena", "≈ 5.2 / 7.5"]] },
        { id: "est", type: "text", heading: "Estimation methods", body: "Laboratory measurements on samples; density (gamma–gamma) logs; borehole gravimetry; Nettleton's method, which chooses the Bouguer density that minimises correlation between the anomaly and topography along a profile; Parasnis' regression method; and velocity–density relations such as Gardner's ρ ≈ 0.31 Vp^0.25 (Vp in m/s)." },
      ],
      mcqs: [
        ["EASY", "The average density of continental crust used in Bouguer reduction is", ["2.67 g/cm³", "1.0 g/cm³", "3.3 g/cm³", "5.5 g/cm³"], "A", "Standard.", "Densities"],
        ["EASY", "Rock salt has density about", ["2.2 g/cm³", "3.3 g/cm³", "1.0 g/cm³", "4.5 g/cm³"], "A", "Low density.", "Densities"],
        ["MEDIUM", "Nettleton's method selects the density that", ["minimises correlation of the anomaly with topography", "maximises the anomaly", "matches seismic velocity", "removes the regional"], "A", "Profile method.", "Estimation"],
        ["MEDIUM", "Gardner's relation links density to", ["P-wave velocity", "resistivity", "susceptibility", "porosity only"], "A", "Empirical.", "Estimation"],
        ["HARD", "With Vp = 3000 m/s, Gardner's ρ ≈ 0.31 Vp^0.25 gives about", ["2.3 g/cm³", "3.1 g/cm³", "1.5 g/cm³", "2.9 g/cm³"], "A", "3000^0.25 ≈ 7.4.", "Estimation"],
        ["HARD", "Density logs measure density using", ["gamma-ray scattering (Compton)", "neutron capture", "sonic transit time", "resistivity"], "A", "Gamma–gamma.", "Estimation"],
      ],
    },
    "Regional–residual separation and the equivalent stratum": {
      lesson: [
        { id: "sep", type: "text", heading: "Separation", body: "Observed anomalies combine long-wavelength regional fields from deep or broad sources with short-wavelength residuals from shallow local targets. Methods: graphical smoothing, polynomial (trend-surface) fitting, grid averaging (Griffin), upward continuation, wavelength filtering and second vertical derivatives." },
        { id: "eq", type: "text", heading: "Principle of equivalent stratum", body: "Any potential field observed above all sources can be reproduced exactly by a thin surface layer of appropriate mass (or magnetisation) distribution. Hence infinitely many source distributions fit the same data (non-uniqueness), while the equivalent layer is a practical tool for gridding, continuation and transformation." },
      ],
      mcqs: [
        ["EASY", "Residual anomalies mainly reflect", ["shallow local sources", "deep broad sources", "instrument drift", "tides"], "A", "Short wavelength.", "Separation"],
        ["EASY", "Fitting a low-order polynomial surface estimates the", ["regional field", "residual field", "terrain", "drift"], "A", "Trend surface.", "Separation"],
        ["MEDIUM", "The equivalent stratum principle implies that gravity interpretation is", ["non-unique", "always unique", "independent of density", "impossible"], "A", "Ambiguity.", "Equivalent stratum"],
        ["MEDIUM", "Second vertical derivative maps emphasise", ["shallow, short-wavelength features", "deep regional trends", "instrument noise only", "the geoid"], "A", "High-pass.", "Separation"],
        ["HARD", "An equivalent layer reproduces the observed field only", ["outside (above) the sources", "inside the sources", "at the centre of Earth", "for magnetic data only"], "A", "Harmonic region.", "Equivalent stratum"],
        ["HARD", "Griffin's method computes the regional as", ["an average of values on a circle around each point", "a vertical derivative", "a seismic stack", "a polynomial of degree 10"], "A", "Ring averaging.", "Separation"],
      ],
    },
    "Upward and downward continuation and wavelength filtering": {
      lesson: [
        { id: "f", type: "formula", label: "Continuation in the wavenumber domain", expression: "upward by Δz: multiply spectrum by e^(−|k|Δz);  downward: multiply by e^(+|k|Δz);  nth vertical derivative: multiply by |k|ⁿ" },
        { id: "use", type: "text", heading: "Properties", body: "Upward continuation is stable and smooths the field, attenuating short wavelengths from shallow sources (useful for regional estimation and comparing surveys at different heights). Downward continuation sharpens anomalies but amplifies noise and becomes unstable near sources. Low-, high- and band-pass filters separate anomalies by wavelength; derivative filters enhance edges." },
      ],
      mcqs: [
        ["EASY", "Upward continuation", ["smooths the field", "sharpens the field", "amplifies noise", "adds short wavelengths"], "A", "Low-pass.", "Continuation"],
        ["EASY", "Downward continuation tends to", ["amplify noise", "remove noise", "smooth anomalies", "do nothing"], "A", "Unstable.", "Continuation"],
        ["MEDIUM", "Upward continuation multiplies the spectrum by", ["e^(−|k|Δz)", "e^(+|k|Δz)", "|k|", "1/|k|"], "A", "Decay.", "Continuation"],
        ["MEDIUM", "A wavelength of 10 km upward-continued by 1 km is attenuated by a factor of about", ["e^(−0.63) ≈ 0.53", "e^(−10)", "0.1", "1"], "A", "k = 2π/10 km⁻¹.", "Computation"],
        ["HARD", "The first vertical derivative filter in the wavenumber domain is", ["|k|", "1/|k|", "e^(−|k|)", "k²"], "A", "Spectral derivative.", "Filtering"],
        ["HARD", "Downward continuation becomes unstable when continued", ["below the top of sources", "upward", "by small distances only", "in the space domain only"], "A", "Singularities.", "Continuation"],
      ],
    },
    "Gravity anomalies of simple bodies and depth rules": {
      lesson: [
        { id: "f", type: "formula", label: "Simple bodies", expression: "sphere: Δg = GMz/(x² + z²)^(3/2), z = 1.305 x½;  horizontal cylinder: Δg = 2Gλz/(x² + z²), z = x½;  infinite slab: Δg = 2πGΔρt = 0.04193 Δρ t mGal (Δρ g/cm³, t m)" },
        { id: "ex", type: "example", title: "Depth and slab", question: "A sphere anomaly has half-width 100 m; and a slab of Δρ = 0.5 g/cm³, 100 m thick.", steps: ["z = 1.305 × 100 = 130.5 m", "Δg = 0.04193 × 0.5 × 100"], answer: "≈ 130 m depth; ≈ 2.1 mGal" },
        { id: "g", type: "callout", variant: "note", body: "Gauss's theorem: total excess mass M = (1/2πG) ∬ Δg dA, independent of the source shape and depth; actual mass follows from the density contrast. Half-width depth rules give maximum depths for given shapes." },
      ],
      mcqs: [
        ["EASY", "The gravity anomaly of a buried sphere is maximum", ["directly above its centre", "at infinity", "at half-width", "at the surface edge"], "A", "x = 0.", "Bodies"],
        ["EASY", "The infinite slab anomaly depends on", ["density contrast and thickness only", "depth to the slab", "slab width", "slab colour"], "A", "2πGΔρt.", "Bodies"],
        ["MEDIUM", "A sphere anomaly with half-width 100 m implies a centre depth of about", ["130 m", "100 m", "77 m", "200 m"], "A", "1.305 x½.", "Depth rules"],
        ["MEDIUM", "A slab with Δρ = 0.5 g/cm³ and thickness 100 m produces about", ["2.1 mGal", "21 mGal", "0.21 mGal", "4.2 mGal"], "A", "0.04193 × 50.", "Bodies"],
        ["HARD", "For a horizontal cylinder, depth to the axis equals", ["the half-width", "1.305 × half-width", "half the half-width", "twice the half-width"], "A", "2-D source.", "Depth rules"],
        ["HARD", "Gauss's theorem gives total excess mass from", ["the integral of the anomaly over the survey area", "peak amplitude only", "half-width only", "density alone"], "A", "Shape-independent.", "Mass"],
      ],
    },
  },

  "Magnetic Methods": {
    "Geomagnetic field elements and the IGRF": {
      lesson: [
        { id: "el", type: "formula", label: "Field elements", expression: "H = F cos I;  Z = F sin I;  tan I = Z/H;  dipole: tan I = 2 tan λ (λ = magnetic latitude)" },
        { id: "fld", type: "text", heading: "The main field", body: "Total intensity ranges from ≈ 25,000 nT near the equator to ≈ 65,000 nT near the poles. About 90% is a dipole tilted ≈ 10° from the rotation axis; the rest is non-dipole. The field changes slowly (secular variation, westward drift ≈ 0.2°/yr). The International Geomagnetic Reference Field (IGRF), published by IAGA every 5 years, represents the main field by spherical-harmonic Gauss coefficients (gₙᵐ, hₙᵐ)." },
      ],
      mcqs: [
        ["EASY", "The angle between magnetic and geographic north is the", ["declination", "inclination", "dip pole", "azimuth"], "A", "D.", "Elements"],
        ["EASY", "At the magnetic equator, inclination is", ["0°", "90°", "45°", "180°"], "A", "Horizontal field.", "Elements"],
        ["MEDIUM", "The IGRF is updated every", ["5 years", "1 year", "50 years", "100 years"], "A", "IAGA.", "IGRF"],
        ["MEDIUM", "Total field intensity near the poles is about", ["65,000 nT", "25,000 nT", "1000 nT", "1 T"], "A", "Dipole.", "Field"],
        ["HARD", "At magnetic latitude 30°, a dipole field has inclination of about", ["49°", "30°", "60°", "19°"], "A", "tan I = 2 tan 30°.", "Elements"],
        ["HARD", "The IGRF represents the field using", ["spherical-harmonic Gauss coefficients", "Fourier series in time", "polynomials in latitude only", "Bessel functions"], "A", "gₙᵐ, hₙᵐ.", "IGRF"],
      ],
    },
    Paleomagnetism: {
      lesson: [
        { id: "nrm", type: "table", caption: "Remanence types", headers: ["Type", "Origin"], rows: [["TRM", "Cooling through Curie temperature (magnetite 580 °C, hematite 680 °C)"], ["DRM", "Alignment of detrital grains during deposition"], ["CRM", "Growth of magnetic minerals"], ["VRM", "Slow acquisition in the present field (often overprint)"]] },
        { id: "use", type: "text", heading: "Methods and applications", body: "Stepwise alternating-field or thermal demagnetisation isolates components. Field tests (fold, baked-contact, reversal tests) establish age of magnetisation. Virtual geomagnetic poles define apparent polar wander paths, documenting continental drift (e.g. India's rapid northward motion). The geomagnetic polarity timescale (chrons; Brunhes normal since 0.78 Ma) underpins magnetostratigraphy and sea-floor dating." },
      ],
      mcqs: [
        ["EASY", "Remanence acquired on cooling through the Curie point is", ["TRM", "DRM", "CRM", "VRM"], "A", "Thermoremanent.", "Remanence"],
        ["EASY", "The Curie temperature of magnetite is about", ["580 °C", "680 °C", "100 °C", "1000 °C"], "A", "Magnetite.", "Remanence"],
        ["MEDIUM", "Apparent polar wander paths provide evidence for", ["continental drift", "magnetic reversals only", "isostasy", "core size"], "A", "Plate motion.", "Applications"],
        ["MEDIUM", "Stepwise demagnetisation is used to", ["isolate stable remanence components", "increase magnetisation", "date rocks directly", "measure susceptibility"], "A", "Cleaning.", "Methods"],
        ["HARD", "A positive fold test indicates magnetisation was acquired", ["before folding", "after folding", "during weathering", "in the laboratory"], "A", "Tilt correction.", "Tests"],
        ["HARD", "The present normal polarity chron is the", ["Brunhes", "Matuyama", "Gauss", "Gilbert"], "A", "Since 0.78 Ma.", "Polarity"],
      ],
    },
    "Geodynamo and planetary magnetic fields": {
      lesson: [
        { id: "f", type: "formula", label: "Induction equation", expression: "∂B/∂t = ∇ × (v × B) + η∇²B,  η = 1/(μ₀σ);  magnetic Reynolds number Rm = UL/η;  Ohm's law for a moving conductor J = σ(E + v × B)" },
        { id: "dyn", type: "text", heading: "Dynamo", body: "When Rm ≫ 1, advection dominates and field lines are 'frozen' into the conducting fluid (Alfvén's frozen-flux theorem); a self-sustaining dynamo needs Rm above ≈ 10–100. Without regeneration, the core field would decay by diffusion in ≈ 10⁴–10⁵ years, so convection in the liquid outer core (with rotation, Coriolis forces) must maintain it; reversals are a dynamo property." },
        { id: "pl", type: "table", caption: "Planetary fields", headers: ["Body", "Field"], rows: [["Mercury", "Weak global dynamo field"], ["Venus", "No intrinsic global field"], ["Mars", "No present dynamo; strong crustal remanence"], ["Jupiter", "Strongest planetary field (metallic hydrogen dynamo)"], ["Moon", "Ancient dynamo recorded in rocks"]] },
      ],
      mcqs: [
        ["EASY", "Earth's main field is generated by", ["convection in the liquid outer core", "magnetised crust only", "the Sun", "the inner core alone"], "A", "Geodynamo.", "Dynamo"],
        ["EASY", "Mars today has", ["no global dynamo but crustal remanence", "a strong dynamo", "a field stronger than Jupiter's", "no magnetised rocks"], "A", "Mars Global Surveyor.", "Planets"],
        ["MEDIUM", "For Rm ≫ 1 the field is", ["frozen into the moving fluid", "decaying by diffusion only", "unaffected by flow", "zero"], "A", "Alfvén.", "Induction"],
        ["MEDIUM", "Magnetic diffusivity equals", ["1/(μ₀σ)", "μ₀σ", "σ/μ₀", "μ₀/σ"], "A", "Definition.", "Induction"],
        ["HARD", "Without dynamo action the core field would decay in about", ["10⁴–10⁵ years", "1 year", "10⁹ years", "1 day"], "A", "L²/η.", "Dynamo"],
        ["HARD", "Jupiter's strong field is generated in", ["metallic hydrogen", "an iron core like Earth's only", "its atmosphere", "its moons"], "A", "High-pressure H.", "Planets"],
      ],
    },
    "Magnetic susceptibility and rock magnetism": {
      lesson: [
        { id: "cls", type: "table", caption: "Magnetic behaviour", headers: ["Type", "Examples"], rows: [["Diamagnetic (χ < 0)", "Quartz, calcite, halite, water"], ["Paramagnetic (small χ > 0)", "Biotite, pyroxene, amphibole"], ["Ferrimagnetic", "Magnetite, titanomagnetite, monoclinic pyrrhotite (dominate rock magnetism)"], ["Canted antiferromagnetic", "Hematite"]] },
        { id: "q", type: "formula", label: "Magnetisation and Koenigsberger ratio", expression: "M_induced = χH;  Q = M_remanent/(χF): Q > 1 remanence dominates (e.g. fresh basalts)" },
        { id: "meas", type: "text", heading: "Measurement", body: "Susceptibility meters measure χ on samples and outcrops. Field magnetometers: fluxgate (vector), proton precession (frequency f = γₚF/2π, ≈ 2.1 kHz in a 50,000 nT field) and optically pumped caesium (high sensitivity); SQUIDs in laboratories." },
      ],
      mcqs: [
        ["EASY", "Quartz is", ["diamagnetic", "ferrimagnetic", "paramagnetic", "ferromagnetic"], "A", "Negative χ.", "Behaviour"],
        ["EASY", "Rock magnetic anomalies are dominated by", ["magnetite", "quartz", "calcite", "feldspar"], "A", "Ferrimagnetic.", "Behaviour"],
        ["MEDIUM", "A Koenigsberger ratio Q > 1 means", ["remanent magnetisation dominates", "induced magnetisation dominates", "no magnetisation", "diamagnetism"], "A", "Ratio.", "Q ratio"],
        ["MEDIUM", "Proton precession magnetometers measure", ["total field intensity", "declination only", "inclination only", "gravity"], "A", "Scalar.", "Instruments"],
        ["HARD", "In a 50,000 nT field, proton precession frequency is about", ["2.1 kHz", "21 kHz", "210 Hz", "2.1 MHz"], "A", "42.58 MHz/T × 5 × 10⁻⁵ T.", "Instruments"],
        ["HARD", "Hematite's weak magnetism is due to", ["canted antiferromagnetism", "diamagnetism", "ferrimagnetism like magnetite", "paramagnetism only"], "A", "Spin canting.", "Behaviour"],
      ],
    },
    "Magnetic data corrections": {
      lesson: [
        { id: "tab", type: "table", caption: "Corrections", headers: ["Correction", "Method"], rows: [["Diurnal variation", "Base-station magnetometer or repeated tie lines; avoid magnetic storms"], ["IGRF (regional) removal", "Subtract the main field at each point and date"], ["Heading error and lag (airborne)", "Compensation and parallax corrections"], ["Levelling", "Tie-line adjustment of survey lines"], ["Reduction to pole (RTP)", "Transforms anomalies as if field were vertical, centring them over sources (unstable at low latitudes)"]] },
        { id: "note", type: "callout", variant: "note", body: "Unlike gravity, no elevation or latitude correction of the gravity type is needed, but terrain clearance and topographic sources must be considered in airborne surveys." },
      ],
      mcqs: [
        ["EASY", "Daily variation of the geomagnetic field is removed using", ["a base-station magnetometer", "the Bouguer correction", "terrain correction", "free-air correction"], "A", "Diurnal.", "Corrections"],
        ["EASY", "Subtracting the main field model from total field gives the", ["magnetic anomaly", "gravity anomaly", "geoid", "inclination"], "A", "IGRF removal.", "Corrections"],
        ["MEDIUM", "Surveys are avoided during", ["magnetic storms", "full moon", "rainfall only", "low tide"], "A", "Large transients.", "Corrections"],
        ["MEDIUM", "Reduction to the pole aims to", ["centre anomalies over their sources", "remove diurnal variation", "add terrain", "increase noise"], "A", "Vertical field.", "Transforms"],
        ["HARD", "RTP becomes unstable at", ["low magnetic latitudes", "high latitudes", "the poles", "all latitudes equally"], "A", "Near-horizontal field.", "Transforms"],
        ["HARD", "Tie-line levelling in airborne surveys corrects", ["line-to-line level differences", "IGRF errors", "diurnal only at night", "terrain"], "A", "Crossover differences.", "Corrections"],
      ],
    },
    "Poisson's relation and potential-field transforms": {
      lesson: [
        { id: "f", type: "formula", label: "Poisson's relation", expression: "for uniform density ρ and magnetisation J in the same body: V = −(J/(Gρ)) ∂U/∂α, the magnetic potential is the derivative of the gravity potential along the magnetisation direction" },
        { id: "use", type: "text", heading: "Transforms", body: "Poisson's relation allows pseudogravity transformation of magnetic data (converting to an equivalent gravity field) and joint interpretation: where both anomalies come from the same body, the ratio of J/ρ can be estimated. Other transforms — reduction to pole, continuation and derivatives — exploit the harmonic nature of potential fields." },
      ],
      mcqs: [
        ["EASY", "Poisson's relation links", ["gravity and magnetic potentials of the same body", "seismic and electrical data", "temperature and pressure", "resistivity and porosity"], "A", "Same source.", "Poisson"],
        ["EASY", "Pseudogravity is derived from", ["magnetic data", "seismic data", "resistivity data", "radiometric data"], "A", "Transform.", "Transforms"],
        ["MEDIUM", "Poisson's relation assumes uniform", ["density and magnetisation in the body", "temperature", "porosity", "conductivity"], "A", "Assumption.", "Poisson"],
        ["MEDIUM", "The magnetic potential equals the derivative of the gravity potential", ["in the magnetisation direction", "with time", "vertically always", "with density"], "A", "Directional derivative.", "Poisson"],
        ["HARD", "Joint use of Poisson's relation can estimate the", ["ratio of magnetisation to density contrast", "age of the body", "seismic velocity", "resistivity"], "A", "J/Δρ.", "Applications"],
        ["HARD", "Potential-field transforms are valid because the fields are", ["harmonic outside sources", "random", "time-varying", "non-linear"], "A", "Laplace.", "Transforms"],
      ],
    },
    "Magnetic anomalies of simple bodies": {
      lesson: [
        { id: "dip", type: "text", heading: "Anomaly shapes", body: "Induced anomalies are dipolar and depend on inducing-field inclination: at the magnetic poles a body gives a symmetric positive anomaly; at mid-latitudes a positive peak equatorward of the body with a negative to the poleward side (northern hemisphere); at the magnetic equator a negative anomaly over the body flanked by small positives. A dipole's field falls as 1/r³, a monopole's as 1/r²." },
        { id: "dr", type: "table", caption: "Interpretation rules", headers: ["Method", "Use"], rows: [["Half-width rules", "Depth estimates for spheres, cylinders, dykes"], ["Peters' half-slope method", "Depth to thin dyke ≈ half-slope distance/1.6"], ["Forward modelling", "Polygonal 2-D bodies (Talwani-type)"], ["Remanence", "Can distort or reverse expected shapes"]] },
      ],
      mcqs: [
        ["EASY", "Magnetic anomalies of induced bodies are generally", ["dipolar", "monopolar only", "always positive", "always negative"], "A", "Two poles.", "Shapes"],
        ["EASY", "At the magnetic pole, a vertically magnetised sphere gives an anomaly that is", ["symmetric and positive", "antisymmetric", "negative", "zero"], "A", "Vertical field.", "Shapes"],
        ["MEDIUM", "At the magnetic equator, a body with induced magnetisation produces mainly a", ["negative anomaly over the body", "positive anomaly", "no anomaly", "symmetric high"], "A", "Horizontal field.", "Shapes"],
        ["MEDIUM", "The field of a dipole decays with distance as", ["1/r³", "1/r²", "1/r", "e^(−r)"], "A", "Dipole.", "Shapes"],
        ["HARD", "Peters' half-slope rule for a thin dyke gives depth as", ["half-slope distance divided by 1.6", "half-width × 1.305", "twice the half-width", "peak amplitude"], "A", "Empirical.", "Depth rules"],
        ["HARD", "Strong remanent magnetisation in a direction different from the present field can", ["distort or reverse anomaly shapes", "have no effect", "eliminate anomalies always", "only change amplitude"], "A", "Total magnetisation.", "Interpretation"],
      ],
    },
    "Derivatives, analytic signal and Euler deconvolution": {
      lesson: [
        { id: "der", type: "table", caption: "Enhancements", headers: ["Method", "Effect"], rows: [["Vertical derivative", "Sharpens shallow anomalies"], ["Total horizontal gradient", "Peaks over contacts (edges)"], ["Tilt derivative", "atan(VDR/THDR); zero over edges, normalises amplitude"], ["Analytic signal amplitude", "√[(∂T/∂x)² + (∂T/∂y)² + (∂T/∂z)²]: peaks over edges, largely independent of magnetisation direction"]] },
        { id: "eu", type: "formula", label: "Euler's homogeneity equation", expression: "(x − x₀)∂T/∂x + (y − y₀)∂T/∂y + (z − z₀)∂T/∂z = N(B − T);  magnetic structural index N: 0 contact, 1 dyke/sill edge, 2 horizontal or vertical cylinder, 3 sphere (dipole)" },
      ],
      mcqs: [
        ["EASY", "Vertical derivative maps", ["sharpen shallow features", "smooth anomalies", "remove edges", "add regional"], "A", "High-pass.", "Enhancements"],
        ["EASY", "Euler deconvolution estimates", ["source location and depth", "susceptibility only", "age", "density"], "A", "Homogeneity.", "Euler"],
        ["MEDIUM", "The analytic signal amplitude is largely independent of", ["magnetisation direction", "source depth", "source edges", "data quality"], "A", "Low-latitude advantage.", "Analytic signal"],
        ["MEDIUM", "For a magnetic sphere (dipole) the structural index is", ["3", "0", "1", "2"], "A", "Fall-off rate.", "Euler"],
        ["HARD", "The tilt derivative crosses zero", ["over source edges", "over source centres", "far from sources", "nowhere"], "A", "Edge detector.", "Enhancements"],
        ["HARD", "For a magnetic contact the structural index is", ["0", "1", "2", "3"], "A", "Step.", "Euler"],
      ],
    },
  },

  "Electrical Methods": {
    "Electrical conductivity of rocks and minerals": {
      lesson: [
        { id: "mech", type: "text", heading: "Conduction mechanisms", body: "Electronic conduction in metals and some minerals (native copper ≈ 1.7 × 10⁻⁸ Ω·m, graphite, massive sulphides); electrolytic conduction through pore fluids in most rocks; and surface conduction on clays. Rock-forming silicates and dry rocks are insulators; resistivity falls with porosity, saturation, salinity, clay content and temperature." },
        { id: "tab", type: "table", caption: "Typical resistivities (Ω·m)", headers: ["Material", "Resistivity"], rows: [["Seawater", "≈ 0.2"], ["Clay", "1–100"], ["Fresh groundwater", "10–100"], ["Sand and gravel", "100–several 1000"], ["Igneous and metamorphic rocks", "10³–10⁶"], ["Massive sulphides, graphite", "< 1"]] },
        { id: "ar", type: "formula", label: "Archie's law", expression: "ρ = a ρw φ^(−m) Sw^(−n);  formation factor F = ρ₀/ρw = aφ^(−m)" },
      ],
      mcqs: [
        ["EASY", "Most rocks conduct electricity mainly through", ["pore fluids (electrolytic)", "silicate minerals", "air", "quartz grains"], "A", "Electrolytic.", "Mechanisms"],
        ["EASY", "Seawater has a resistivity of about", ["0.2 Ω·m", "200 Ω·m", "2000 Ω·m", "10⁶ Ω·m"], "A", "Saline.", "Resistivities"],
        ["MEDIUM", "Archie's formation factor for φ = 0.25, m = 2, a = 1 is", ["16", "4", "0.0625", "8"], "A", "0.25⁻².", "Archie"],
        ["MEDIUM", "Increasing clay content generally makes resistivity", ["lower", "higher", "unchanged", "infinite"], "A", "Surface conduction.", "Mechanisms"],
        ["HARD", "With F = 16, ρw = 1 Ω·m and Sw = 1, rock resistivity is", ["16 Ω·m", "1 Ω·m", "0.06 Ω·m", "4 Ω·m"], "A", "ρ = Fρw.", "Archie"],
        ["HARD", "Massive sulphides are good targets for electrical methods because they", ["conduct electronically with very low resistivity", "are insulators", "are non-metallic", "are dry"], "A", "Electronic.", "Mechanisms"],
      ],
    },
    "DC resistivity, apparent resistivity and depth of investigation": {
      lesson: [
        { id: "f", type: "formula", label: "Basic relations", expression: "point source on a half-space: V = ρI/(2πr);  apparent resistivity ρa = K·ΔV/I;  K = 2π/[(1/AM − 1/BM) − (1/AN − 1/BN)]" },
        { id: "ex", type: "example", title: "Wenner reading", question: "Wenner spacing a = 10 m, ΔV/I = 2 Ω.", steps: ["K = 2πa = 62.8 m", "ρa = 62.8 × 2"], answer: "≈ 126 Ω·m" },
        { id: "doi", type: "text", heading: "Apparent resistivity and depth", body: "Over a layered or heterogeneous Earth, ρa is a weighted average depending on electrode geometry; it equals the true resistivity only for a homogeneous ground. Depth of investigation increases with current-electrode separation (roughly a fraction such as 1/4–1/6 of AB, depending on array). The reciprocity theorem states that interchanging current and potential electrodes leaves ρa unchanged." },
      ],
      mcqs: [
        ["EASY", "Apparent resistivity equals true resistivity only for", ["homogeneous ground", "layered ground", "any ground", "conductive ground"], "A", "Definition.", "Apparent resistivity"],
        ["EASY", "Depth of investigation increases with", ["current-electrode spacing", "potential-electrode resistance", "survey time", "frequency"], "A", "Current penetration.", "Depth"],
        ["MEDIUM", "A Wenner array with a = 10 m and ΔV/I = 2 Ω gives ρa of about", ["126 Ω·m", "20 Ω·m", "63 Ω·m", "12.6 Ω·m"], "A", "2πa × R.", "Computation"],
        ["MEDIUM", "The potential at distance r from a surface current source is", ["ρI/(2πr)", "ρI/(4πr)", "ρIr", "I/(ρr)"], "A", "Half-space.", "Basics"],
        ["HARD", "The reciprocity theorem in resistivity states that", ["swapping current and potential electrodes gives the same ρa", "ρa doubles", "polarity reverses", "K becomes zero"], "A", "Reciprocity.", "Theory"],
        ["HARD", "The geometric factor K depends on", ["electrode positions only", "ground resistivity", "current magnitude", "voltage"], "A", "Geometry.", "Basics"],
      ],
    },
    "Electrode arrays": {
      lesson: [
        { id: "tab", type: "table", caption: "Arrays", headers: ["Array", "Geometric factor and use"], rows: [["Wenner (A–M–N–B equal spacing a)", "K = 2πa; strong signal, good vertical resolution"], ["Schlumberger (MN ≪ AB)", "K = π(L² − l²)/(2l), L = AB/2, l = MN/2; efficient VES"], ["Dipole–dipole", "K = πn(n + 1)(n + 2)a; good lateral resolution, IP and ERT, weak signal"], ["Pole–dipole, pole–pole", "Greater depth, need remote electrodes"], ["Gradient", "Fast profiling over large areas"]] },
        { id: "ex", type: "example", title: "Schlumberger factor", question: "AB/2 = 50 m, MN/2 = 1 m.", steps: ["K = π(2500 − 1)/2"], answer: "≈ 3925 m" },
      ],
      mcqs: [
        ["EASY", "In a Wenner array, electrodes are", ["equally spaced", "with MN much smaller than AB", "in two dipoles", "at a remote location"], "A", "Spacing a.", "Arrays"],
        ["EASY", "The Wenner geometric factor is", ["2πa", "πa", "4πa", "πa²"], "A", "Formula.", "Arrays"],
        ["MEDIUM", "The array with best lateral resolution for 2-D imaging and IP is", ["dipole–dipole", "Wenner", "Schlumberger", "pole–pole"], "A", "Separated dipoles.", "Arrays"],
        ["MEDIUM", "With AB/2 = 50 m and MN/2 = 1 m, the Schlumberger K is about", ["3925 m", "314 m", "78.5 m", "7850 m"], "A", "π(L² − l²)/(2l).", "Computation"],
        ["HARD", "A disadvantage of dipole–dipole arrays is", ["weak signal at large separations", "poor lateral resolution", "too many electrodes moved", "no IP capability"], "A", "Low voltage.", "Arrays"],
        ["HARD", "Schlumberger soundings are efficient because", ["only current electrodes are moved for most readings", "no electrodes move", "spacing is constant", "they need no current"], "A", "MN fixed.", "Arrays"],
      ],
    },
    "Vertical electrical sounding and profiling": {
      lesson: [
        { id: "def", type: "text", heading: "Modes", body: "Vertical electrical sounding (VES) expands electrode spacing about a fixed centre to study vertical variation; profiling moves a fixed-spacing array along a line to map lateral variation; electrical resistivity tomography (ERT) combines both in 2-D or 3-D imaging with multi-electrode systems." },
        { id: "types", type: "table", caption: "Three-layer curve types", headers: ["Type", "Resistivity order"], rows: [["H", "ρ₁ > ρ₂ < ρ₃ (minimum)"], ["K", "ρ₁ < ρ₂ > ρ₃ (maximum)"], ["A", "ρ₁ < ρ₂ < ρ₃ (ascending)"], ["Q", "ρ₁ > ρ₂ > ρ₃ (descending)"]] },
        { id: "asy", type: "callout", variant: "note", body: "At small spacing ρa approaches ρ₁; at large spacing it approaches the resistivity of the deepest layer." },
      ],
      mcqs: [
        ["EASY", "VES studies resistivity variation with", ["depth", "time", "lateral distance only", "frequency"], "A", "Expanding spread.", "Modes"],
        ["EASY", "Profiling maps", ["lateral resistivity changes", "depth only", "seismic velocity", "density"], "A", "Fixed spacing.", "Modes"],
        ["MEDIUM", "A three-layer curve with a minimum is", ["H-type", "K-type", "A-type", "Q-type"], "A", "Conductive middle layer.", "Curve types"],
        ["MEDIUM", "A K-type curve indicates a", ["resistive middle layer", "conductive middle layer", "monotonic increase", "monotonic decrease"], "A", "Maximum.", "Curve types"],
        ["HARD", "At very large spacings, ρa tends to the resistivity of the", ["deepest layer", "top layer", "average of all", "middle layer"], "A", "Asymptote.", "Interpretation"],
        ["HARD", "An aquifer of saturated sand between dry topsoil and resistive bedrock often gives a", ["H-type curve", "K-type curve", "A-type curve", "Q-type curve"], "A", "Conductive middle.", "Curve types"],
      ],
    },
    "Interpretation of sounding curves; equivalence and suppression": {
      lesson: [
        { id: "int", type: "text", heading: "Interpretation", body: "Classical curve matching uses master curves and auxiliary point charts; modern interpretation uses forward modelling and inversion. Ghosh's linear filter (1971) computes apparent resistivity from the layer parameters via the resistivity transform by convolution with digital filter coefficients — the basis of fast VES modelling." },
        { id: "eq", type: "table", caption: "Ambiguities", headers: ["Principle", "Statement"], rows: [["Equivalence (H-type conductive layer)", "Only longitudinal conductance S = h/ρ is resolved"], ["Equivalence (K-type resistive layer)", "Only transverse resistance T = hρ is resolved"], ["Suppression", "A thin layer of intermediate resistivity in A- or Q-type sequences may be undetectable"]] },
        { id: "ex", type: "example", title: "Equivalent layers", question: "A conductive layer 10 m thick with ρ = 5 Ω·m. An equivalent alternative?", steps: ["S = 10/5 = 2 S", "20 m of 10 Ω·m also gives S = 2 S"], answer: "Both fit the data equally well" },
      ],
      mcqs: [
        ["EASY", "Interpreting VES curves by comparing with standard curves is", ["curve matching", "stacking", "migration", "deconvolution only"], "A", "Master curves.", "Interpretation"],
        ["EASY", "Linear filter theory for resistivity sounding was introduced by", ["Ghosh", "Archie", "Wenner", "Schlumberger"], "A", "1971.", "Interpretation"],
        ["MEDIUM", "For a thin conductive layer, the resolvable parameter is", ["longitudinal conductance h/ρ", "thickness alone", "resistivity alone", "transverse resistance"], "A", "Equivalence.", "Equivalence"],
        ["MEDIUM", "A layer 10 m thick of 5 Ω·m is equivalent to a layer", ["20 m thick of 10 Ω·m", "20 m of 2.5 Ω·m", "5 m of 10 Ω·m", "10 m of 10 Ω·m"], "A", "Same S.", "Equivalence"],
        ["HARD", "For a resistive middle layer, equivalence preserves", ["transverse resistance hρ", "longitudinal conductance", "thickness only", "ρ only"], "A", "K-type.", "Equivalence"],
        ["HARD", "Suppression refers to", ["undetectable thin intermediate-resistivity layers", "noise removal", "loss of current", "electrode polarisation"], "A", "Masked layer.", "Suppression"],
      ],
    },
    "Induced polarisation and chargeability": {
      lesson: [
        { id: "f", type: "formula", label: "IP parameters", expression: "time domain: M = (1/Vp)∫Vs dt (ms) or Vs/Vp (mV/V);  frequency domain: PFE = 100(ρdc − ρac)/ρac;  metal factor MF = 2π × 10⁵ (ρdc − ρac)/(ρdc·ρac)" },
        { id: "mech", type: "text", heading: "Mechanisms and use", body: "Electrode (grain) polarisation at metallic mineral–electrolyte interfaces makes IP the main method for disseminated sulphides (porphyry copper) that are poor conductors overall. Membrane polarisation in clays causes background IP. Spectral IP and the Cole–Cole model characterise grain size and mineralogy; phase IP measures the phase lag." },
      ],
      mcqs: [
        ["EASY", "IP is especially effective for", ["disseminated sulphides", "groundwater salinity only", "salt domes", "coal thickness"], "A", "Grain polarisation.", "Use"],
        ["EASY", "Time-domain IP measures", ["the decaying voltage after current switch-off", "gravity", "magnetic field", "seismic arrival"], "A", "Overvoltage.", "Parameters"],
        ["MEDIUM", "Percent frequency effect compares resistivity at", ["low (DC) and higher frequencies", "two depths", "two times of day", "two temperatures"], "A", "Dispersion.", "Parameters"],
        ["MEDIUM", "Clay-rich rocks show IP through", ["membrane polarisation", "electrode polarisation", "piezoelectricity", "magnetism"], "A", "Ion selectivity.", "Mechanisms"],
        ["HARD", "Chargeability in time-domain IP is commonly reported in", ["milliseconds or mV/V", "ohm-metres", "nanotesla", "mGal"], "A", "Units.", "Parameters"],
        ["HARD", "The Cole–Cole model describes", ["frequency dependence of complex resistivity", "gravity anomalies", "seismic attenuation only", "magnetic reversals"], "A", "Spectral IP.", "Mechanisms"],
      ],
    },
  },

  "Electromagnetic Methods": {
    "EM induction, in-phase and quadrature response": {
      lesson: [
        { id: "ind", type: "text", heading: "Induction", body: "A time-varying primary field from a transmitter induces eddy currents in subsurface conductors (Faraday's law); these produce a secondary field that lags the primary. The combined field is elliptically polarised, so receivers measure in-phase (real) and quadrature (imaginary) components, or tilt angles (VLF). Phasor diagrams show their relationship." },
        { id: "f", type: "formula", label: "Loop conductor response and skin depth", expression: "induction number α = ωL/R;  secondary/primary ∝ (α² + iα)/(1 + α²);  skin depth δ ≈ 503√(ρ/f) m" },
        { id: "int", type: "callout", variant: "note", body: "Good conductors (large α) give strong in-phase and weak quadrature responses; poor conductors give quadrature-dominated responses. The in-phase/quadrature ratio therefore indicates conductor quality." },
      ],
      mcqs: [
        ["EASY", "EM methods induce currents by", ["time-varying magnetic fields", "direct current injection", "gravity", "seismic waves"], "A", "Faraday.", "Induction"],
        ["EASY", "The secondary field is out of phase with the primary because of", ["the conductor's inductance and resistance", "gravity", "magnetism of rocks only", "noise"], "A", "LR response.", "Induction"],
        ["MEDIUM", "A very good conductor produces a response that is mainly", ["in-phase", "quadrature", "zero", "DC"], "A", "Large α.", "Response"],
        ["MEDIUM", "Skin depth for ρ = 100 Ω·m at 1 Hz is about", ["5 km", "50 m", "500 km", "0.5 m"], "A", "503√100.", "Skin depth"],
        ["HARD", "The combination of primary and phase-shifted secondary fields is", ["elliptically polarised", "linearly polarised always", "circular only", "static"], "A", "Polarisation ellipse.", "Induction"],
        ["HARD", "Skin depth decreases when", ["frequency or conductivity increases", "frequency decreases", "resistivity increases", "distance increases"], "A", "√(ρ/f).", "Skin depth"],
      ],
    },
    "Frequency- and time-domain EM methods": {
      lesson: [
        { id: "fd", type: "table", caption: "Frequency-domain EM", headers: ["System", "Notes"], rows: [["Horizontal loop (Slingram, HLEM)", "Two coils at fixed separation; in-phase and quadrature"], ["Ground conductivity meters (EM31, EM34)", "Low induction number: σa ∝ quadrature/(ωs²)"], ["VLF", "15–30 kHz navigation transmitters; tilt-angle, fracture zones"], ["Airborne (helicopter) FDEM", "Multi-frequency mapping"]] },
        { id: "td", type: "text", heading: "Time-domain EM", body: "The transmitter current is switched off and the decaying secondary field (often dB/dt) is measured during the off-time, avoiding the primary field. Induced currents diffuse downward and outward like a 'smoke ring': early times sample shallow ground, late times deeper. Discrete conductors decay exponentially with time constant τ = L/R — longer τ means a better conductor. Conductive overburden produces strong early responses that mask deeper targets and reduce penetration." },
      ],
      mcqs: [
        ["EASY", "TDEM measurements are made", ["after the transmitter is switched off", "only while the transmitter is on", "without a transmitter", "with DC current"], "A", "Off-time.", "TDEM"],
        ["EASY", "VLF methods use signals from", ["military navigation transmitters", "lightning only", "GPS satellites", "earthquakes"], "A", "15–30 kHz.", "FDEM"],
        ["MEDIUM", "In TDEM, late-time data sample", ["greater depths", "the near surface", "only air", "only overburden"], "A", "Diffusion.", "TDEM"],
        ["MEDIUM", "A longer decay time constant indicates a", ["better conductor", "worse conductor", "resistive host", "magnetic body"], "A", "τ = L/R.", "TDEM"],
        ["HARD", "Conductive overburden in EM surveys", ["masks deeper conductors and limits penetration", "improves resolution", "has no effect", "increases skin depth"], "A", "Shielding.", "Overburden"],
        ["HARD", "Ground conductivity meters operate at low induction number so that", ["quadrature is proportional to apparent conductivity", "in-phase dominates", "skin depth is tiny", "no secondary field exists"], "A", "Linear response.", "FDEM"],
      ],
    },
    "Magnetotellurics and natural-field methods": {
      lesson: [
        { id: "mt", type: "text", heading: "Magnetotellurics", body: "MT uses natural EM fields from ≈ 10⁴ to 10⁻⁴ Hz (lightning above ≈ 1 Hz, magnetospheric currents below). Orthogonal electric (E) and magnetic (H) fields give the impedance Z = E/H; long periods penetrate deeper (skin depth). Tensor impedance with TE and TM modes resolves 2-D structure; AMT uses higher frequencies and CSAMT a controlled source." },
        { id: "f", type: "formula", label: "Apparent resistivity and phase", expression: "ρa = |Z|²/(ωμ₀);  practical: ρa = 0.2T|E/B|² (E in mV/km, B in nT, T in s);  phase = 45° for a uniform half-space" },
        { id: "gds", type: "callout", variant: "note", body: "Telluric methods use E-field ratios only. Geomagnetic depth sounding uses vertical/horizontal magnetic transfer functions; induction (Parkinson) arrows point toward conductors in the Parkinson convention." },
      ],
      mcqs: [
        ["EASY", "Magnetotellurics uses", ["natural electromagnetic fields", "explosives", "artificial gravity", "radioactive sources"], "A", "Passive.", "MT"],
        ["EASY", "Longer MT periods sample", ["greater depths", "shallower depths", "only air", "the same depth"], "A", "Skin depth.", "MT"],
        ["MEDIUM", "For a uniform half-space, the MT phase is", ["45°", "0°", "90°", "180°"], "A", "Diffusion.", "MT"],
        ["MEDIUM", "MT impedance is defined as", ["E/H", "H/E", "E × H", "E + H"], "A", "Definition.", "MT"],
        ["HARD", "In the Parkinson convention, induction arrows point", ["toward conductors", "away from conductors", "north always", "upward"], "A", "Convention.", "GDS"],
        ["HARD", "CSAMT differs from MT in using", ["a controlled artificial source", "only natural fields", "seismic sources", "gravity"], "A", "Higher signal.", "Variants"],
      ],
    },
    "Ground penetrating radar": {
      lesson: [
        { id: "f", type: "formula", label: "Velocity and depth", expression: "v = c/√εr (c = 0.3 m/ns);  depth d = v·t/2 (two-way time t)" },
        { id: "ex", type: "example", title: "Reflector depth", question: "εr = 9, two-way time 100 ns.", steps: ["v = 0.3/3 = 0.1 m/ns", "d = 0.1 × 100/2"], answer: "5 m" },
        { id: "prop", type: "table", caption: "Material properties", headers: ["Material", "εr and penetration"], rows: [["Air", "1 (v = 0.3 m/ns)"], ["Dry sand", "3–5; good penetration (tens of metres)"], ["Wet sand", "20–30"], ["Water", "81"], ["Clay, saline soils", "High attenuation; penetration < 1 m"], ["Ice", "≈ 3–4; excellent penetration"]] },
        { id: "use", type: "callout", variant: "note", body: "GPR uses 10 MHz–2.6 GHz pulses: higher frequency gives better resolution (≈ λ/4) but less depth. Uses include utilities, archaeology, stratigraphy, glaciology and concrete inspection." },
      ],
      mcqs: [
        ["EASY", "GPR reflections arise from contrasts in", ["dielectric permittivity", "density only", "magnetic susceptibility", "radioactivity"], "A", "εr.", "Principles"],
        ["EASY", "GPR penetration is poorest in", ["conductive clays", "dry sand", "ice", "granite"], "A", "Attenuation.", "Properties"],
        ["MEDIUM", "With εr = 9, radar velocity is", ["0.1 m/ns", "0.3 m/ns", "0.033 m/ns", "1 m/ns"], "A", "c/3.", "Computation"],
        ["MEDIUM", "A reflection at 100 ns two-way time with v = 0.1 m/ns lies at", ["5 m", "10 m", "1 m", "50 m"], "A", "vt/2.", "Computation"],
        ["HARD", "Increasing antenna frequency", ["improves resolution but reduces penetration", "increases penetration", "has no effect", "reduces resolution"], "A", "Trade-off.", "Principles"],
        ["HARD", "Water's high relative permittivity of about 81 makes radar velocity in water about", ["0.033 m/ns", "0.3 m/ns", "0.1 m/ns", "0.01 m/ns"], "A", "0.3/9.", "Properties"],
      ],
    },
  },
};
