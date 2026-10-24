// MT · Physical Metallurgy topics not shared with other branches: lessons and practice MCQs (original content).
// Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json. k = 8.617 × 10⁻⁵ eV/K, R = 8.314 J/mol·K.
import type { TopicContent } from "./types";

export const MT_PHYSICAL: Record<string, Record<string, TopicContent>> = {
  "Materials Characterisation": {
    "X-ray diffraction and Bragg's law": {
      lesson: [
        { id: "bragg", type: "formula", label: "Bragg's law and cubic spacing", expression: "nλ = 2d sin θ;  d_hkl = a/√(h² + k² + l²)" },
        { id: "rules", type: "table", caption: "Reflections present (cubic)", headers: ["Lattice", "Rule", "First peaks"], rows: [["Simple cubic", "All hkl", "100, 110, 111"], ["BCC", "h + k + l even", "110, 200, 211"], ["FCC", "h, k, l all odd or all even", "111, 200, 220"]] },
        { id: "sch", type: "formula", label: "Scherrer crystallite size", expression: "t = Kλ/(β cos θ),  K ≈ 0.9, β = peak breadth in radians" },
      ],
      mcqs: [
        ["EASY", "Bragg's law is", ["nλ = 2d sin θ", "nλ = d sin θ", "λ = 2d cos θ", "nλ = d/sin θ"], "A", "Constructive interference.", "Bragg"],
        ["EASY", "The first diffraction peak of an FCC metal is from", ["(111)", "(100)", "(110)", "(200)"], "A", "All odd.", "Selection rules"],
        ["MEDIUM", "Aluminium (FCC, a = 0.405 nm) with Cu Kα (0.1542 nm) gives the (111) peak at 2θ of about", ["38.5°", "19.3°", "44.7°", "32.0°"], "A", "d = 0.2338 nm.", "Bragg"],
        ["MEDIUM", "Which reflection is absent for a BCC lattice?", ["(111)", "(110)", "(200)", "(211)"], "A", "h + k + l odd.", "Selection rules"],
        ["HARD", "A peak at θ = 19.25° with breadth 0.5° (K = 0.9) indicates crystallites of about", ["17 nm", "8 nm", "34 nm", "170 nm"], "A", "0.9 × 0.1542/(0.008727 × 0.944).", "Scherrer"],
        ["HARD", "BCC iron (a = 0.2866 nm) gives the (110) peak with Cu Kα at 2θ of about", ["44.7°", "38.5°", "65°", "22.3°"], "A", "d = 0.2027 nm.", "Bragg"],
      ],
    },
    "Optical and electron microscopy": {
      lesson: [
        { id: "res", type: "formula", label: "Resolution and electron wavelength", expression: "d = 0.61λ/NA;  λ_e ≈ 1.226/√V nm (non-relativistic, V in volts)" },
        { id: "sem", type: "table", caption: "SEM signals", headers: ["Signal", "Information"], rows: [["Secondary electrons", "Surface topography"], ["Backscattered electrons", "Atomic-number (composition) contrast"], ["Characteristic X-rays (EDS/WDS)", "Elemental composition"]] },
        { id: "tem", type: "text", heading: "TEM", body: "Transmission electron microscopy images dislocations, precipitates and interfaces in thin foils, and gives selected-area diffraction patterns. Useful magnification of any microscope ≈ eye resolution (0.2 mm)/instrument resolution." },
      ],
      mcqs: [
        ["EASY", "Topographic contrast in an SEM comes mainly from", ["secondary electrons", "backscattered electrons", "transmitted electrons", "Auger electrons"], "A", "Low-energy surface electrons.", "SEM"],
        ["EASY", "Energy-dispersive spectroscopy (EDS) gives", ["elemental composition", "crystal size", "surface roughness", "hardness"], "A", "Characteristic X-rays.", "SEM"],
        ["MEDIUM", "Light of 550 nm with NA = 1.4 resolves about", ["0.24 μm", "0.55 μm", "0.39 μm", "2.4 μm"], "A", "0.61 × 550/1.4 nm.", "Resolution"],
        ["MEDIUM", "100 kV electrons have a non-relativistic wavelength of about", ["0.0039 nm", "0.039 nm", "0.39 nm", "0.12 nm"], "A", "1.226/√10⁵.", "Electron wavelength"],
        ["HARD", "With 0.24 μm resolution, the useful magnification is about", ["830×", "83×", "8300×", "240×"], "A", "0.2 mm/0.24 μm.", "Magnification"],
        ["HARD", "Backscattered-electron images are brighter where", ["average atomic number is higher", "the surface is rougher", "the sample is thinner", "atomic number is lower"], "A", "More backscattering.", "SEM"],
      ],
    },
  },

  "Crystal Structure and Defects": {
    "Point defects and their equilibrium concentration": {
      lesson: [
        { id: "eq", type: "formula", label: "Equilibrium vacancies", expression: "n_v/N = exp(−Q_v/kT)" },
        { id: "types", type: "text", heading: "Point defects in metals", body: "Vacancies, self-interstitials, and substitutional or interstitial solutes. Vacancies are thermodynamically stable because they raise configurational entropy." },
        { id: "hr", type: "table", caption: "Hume-Rothery rules for extensive substitutional solubility", headers: ["Factor", "Requirement"], rows: [["Atomic size", "Radii differ by less than about 15%"], ["Crystal structure", "Same"], ["Electronegativity", "Similar"], ["Valence", "Similar (higher-valence solute dissolves more)"]] },
      ],
      mcqs: [
        ["EASY", "The equilibrium vacancy concentration", ["rises exponentially with temperature", "falls with temperature", "is independent of temperature", "is zero at equilibrium"], "A", "Arrhenius.", "Vacancies"],
        ["EASY", "Hume-Rothery rules require atomic radii to differ by less than about", ["15%", "5%", "30%", "50%"], "A", "Size factor.", "Solid solubility"],
        ["MEDIUM", "Copper with Q_v = 0.9 eV at 1357 K has a vacancy fraction of about", ["4.5 × 10⁻⁴", "4.5 × 10⁻⁶", "7.6 × 10⁻¹⁶", "10⁻²"], "A", "exp(−7.70).", "Vacancies"],
        ["MEDIUM", "With 8.4 × 10²⁸ atoms/m³, that is about", ["3.8 × 10²⁵ vacancies/m³", "3.8 × 10²³ /m³", "8.4 × 10²⁴ /m³", "6.4 × 10¹³ /m³"], "A", "8.4e28 × 4.5e-4.", "Vacancies"],
        ["HARD", "A vacancy fraction of 10⁻⁴ at 1200 K implies Q_v of about", ["0.95 eV", "0.5 eV", "1.9 eV", "0.1 eV"], "A", "kT ln 10⁴.", "Vacancies"],
        ["HARD", "The same copper at 300 K has a vacancy fraction of about", ["8 × 10⁻¹⁶", "4.5 × 10⁻⁴", "10⁻⁸", "10⁻³⁰"], "A", "exp(−34.8).", "Vacancies"],
      ],
    },
    "Interfaces: coherent, semi-coherent and incoherent": {
      lesson: [
        { id: "types", type: "table", caption: "Interphase boundaries", headers: ["Interface", "Structure", "Energy"], rows: [["Coherent", "Planes continuous across; only elastic strain", "Lowest (≲ 200 mJ/m²)"], ["Semi-coherent", "Misfit dislocations relieve strain", "Intermediate"], ["Incoherent", "No matching (misfit δ ≳ 0.25)", "Highest (≈ 500–1000 mJ/m²)"]] },
        { id: "mis", type: "formula", label: "Misfit and dislocation spacing", expression: "δ = (d_β − d_α)/d_α;  misfit-dislocation spacing D = b/δ;  low-angle grain boundary: D = b/θ" },
        { id: "note", type: "text", heading: "Grain boundaries", body: "Low-angle boundaries are dislocation arrays; high-angle boundaries are disordered and of higher energy. Coherent twin boundaries have very low energy. Early precipitates such as GP zones are coherent." },
      ],
      mcqs: [
        ["EASY", "The lowest-energy interphase boundary is", ["coherent", "semi-coherent", "incoherent", "a free surface"], "A", "Continuous lattice.", "Interfaces"],
        ["EASY", "Semi-coherent interfaces contain", ["misfit dislocations", "no defects", "vacancies only", "voids"], "A", "Accommodate misfit.", "Interfaces"],
        ["MEDIUM", "A misfit of 0.02 with b = 0.25 nm gives misfit dislocations every", ["12.5 nm", "5 nm", "25 nm", "0.5 nm"], "A", "0.25/0.02.", "Misfit"],
        ["MEDIUM", "A 1° low-angle boundary with b = 0.25 nm has dislocations every about", ["14.3 nm", "0.25 nm", "1.4 nm", "143 nm"], "A", "b/0.01745.", "Grain boundaries"],
        ["HARD", "Interfaces generally become incoherent when the misfit exceeds about", ["0.25", "0.01", "0.05", "1"], "A", "Dislocations every few planes.", "Interfaces"],
        ["HARD", "GP zones in Al–Cu alloys are", ["fully coherent", "incoherent", "semi-coherent only", "liquid"], "A", "Solute clusters on matrix planes.", "Precipitates"],
      ],
    },
  },

  "Diffusion in Solids": {
    "Atomic mechanisms and temperature dependence of diffusion": {
      lesson: [
        { id: "mech", type: "text", heading: "Mechanisms", body: "Substitutional atoms move by the vacancy mechanism; small atoms (C, N, H) move between interstitial sites, much faster. Short-circuit paths are faster still: surface > grain boundary > lattice, and grain-boundary diffusion matters most at low temperature because its activation energy is lower." },
        { id: "arr", type: "formula", label: "Temperature dependence", expression: "D = D₀ exp(−Q/RT);  Q = R ln(D₂/D₁)/(1/T₁ − 1/T₂);  diffusion distance ≈ √(Dt)" },
      ],
      mcqs: [
        ["EASY", "Carbon in iron diffuses by the", ["interstitial mechanism", "vacancy mechanism", "ring mechanism", "grain-boundary mechanism only"], "A", "Small solute.", "Mechanisms"],
        ["EASY", "The usual order of diffusivities is", ["surface > grain boundary > lattice", "lattice > grain boundary > surface", "grain boundary > surface > lattice", "all equal"], "A", "Open paths.", "Short circuits"],
        ["MEDIUM", "C in γ-Fe (D₀ = 2.3 × 10⁻⁵ m²/s, Q = 148 kJ/mol) at 1173 K has D of about", ["5.9 × 10⁻¹² m²/s", "5.9 × 10⁻¹⁰ m²/s", "2.3 × 10⁻⁵ m²/s", "1.5 × 10⁻¹⁴ m²/s"], "A", "2.3e-5 × e^(−15.18).", "Arrhenius"],
        ["MEDIUM", "D = 10⁻¹⁴ m²/s at 800 K and 10⁻¹² m²/s at 1000 K give Q of about", ["153 kJ/mol", "38 kJ/mol", "306 kJ/mol", "77 kJ/mol"], "A", "R ln 100/0.00025.", "Activation energy"],
        ["HARD", "With D = 5.9 × 10⁻¹² m²/s for 1 h, the characteristic diffusion distance is about", ["0.15 mm", "1.5 mm", "0.015 mm", "15 μm²"], "A", "√(2.1 × 10⁻⁸ m²).", "Distance"],
        ["HARD", "Grain-boundary diffusion becomes relatively more important at", ["lower temperatures", "higher temperatures", "the melting point", "no temperature"], "A", "Lower activation energy.", "Short circuits"],
      ],
    },
    "Fick's second law and carburising": {
      lesson: [
        { id: "erf", type: "formula", label: "Semi-infinite solid, constant surface concentration", expression: "(C_x − C₀)/(C_s − C₀) = 1 − erf(x/(2√(Dt)))" },
        { id: "rule", type: "text", heading: "Consequences", body: "A given concentration penetrates to a depth ∝ √(Dt): doubling the depth needs four times the time; equal Dt gives equal profiles at different temperatures." },
        { id: "ex", type: "example", title: "Worked example", question: "Steel with 0.2% C carburised at C_s = 1.0%; reach 0.5% C at 0.5 mm with D = 1.6 × 10⁻¹¹ m²/s.", steps: ["(0.5 − 0.2)/0.8 = 0.375, so erf z = 0.625 and z ≈ 0.63.", "t = (x/2z)²/D."], answer: "≈ 10 000 s (2.8 h)" },
      ],
      mcqs: [
        ["EASY", "Carburising with a fixed surface carbon content follows", ["an error-function profile", "a linear profile", "an exponential rise", "a constant concentration"], "A", "Fick's second law.", "Solution"],
        ["EASY", "The depth reached by a given concentration scales as", ["√(Dt)", "Dt", "D/t", "t²"], "A", "Diffusion length.", "Scaling"],
        ["MEDIUM", "In the worked example, z = x/(2√(Dt)) is about", ["0.63", "0.375", "0.5", "1.0"], "A", "erf z = 0.625.", "Solution"],
        ["MEDIUM", "The time needed is about", ["2.8 h", "1.4 h", "5.6 h", "0.7 h"], "A", "(0.0005/1.25)²/1.6 × 10⁻¹¹ s.", "Carburising"],
        ["HARD", "Reaching the same 0.5% C at 1.0 mm needs about", ["11 h", "5.6 h", "2.8 h", "22 h"], "A", "Four times as long.", "Scaling"],
        ["HARD", "In the same treatment, the carbon content where z = 0.5 is about", ["0.58%", "0.50%", "0.38%", "0.68%"], "A", "0.2 + 0.8(1 − erf 0.5).", "Solution"],
      ],
    },
    "Kirkendall effect and uphill diffusion": {
      lesson: [
        { id: "kirk", type: "text", heading: "Kirkendall effect", body: "In a Cu–brass couple, inert markers move because Zn diffuses faster than Cu. Unequal fluxes give a net vacancy flux, which can leave Kirkendall porosity on the side of the faster diffuser. This proved the vacancy mechanism." },
        { id: "dk", type: "formula", label: "Darken's equations", expression: "D̃ = x_B D_A + x_A D_B;  marker velocity v = (D_A − D_B) ∂x_A/∂x" },
        { id: "up", type: "text", heading: "Uphill diffusion", body: "The true driving force is the chemical-potential gradient: J = −Mc ∂μ/∂x. Atoms can therefore flow against a concentration gradient, as in Darken's Fe–Si–C couple and inside a spinodal (d²G/dx² < 0, effective D < 0)." },
      ],
      mcqs: [
        ["EASY", "The Kirkendall effect provided evidence for", ["the vacancy mechanism", "interstitial diffusion only", "grain-boundary diffusion", "ring exchange"], "A", "Marker movement.", "Kirkendall"],
        ["EASY", "Uphill diffusion is driven by", ["a chemical-potential gradient", "a concentration gradient", "gravity", "applied stress only"], "A", "True driving force.", "Uphill"],
        ["MEDIUM", "x_A = 0.3, D_A = 5 × 10⁻¹⁴ and D_B = 2 × 10⁻¹⁴ m²/s give an interdiffusion coefficient of", ["4.1 × 10⁻¹⁴ m²/s", "2.9 × 10⁻¹⁴ m²/s", "3.5 × 10⁻¹⁴ m²/s", "7 × 10⁻¹⁴ m²/s"], "A", "0.7 × 5 + 0.3 × 2.", "Darken"],
        ["MEDIUM", "With ∂x_A/∂x = 10⁴ m⁻¹, the marker velocity is", ["3 × 10⁻¹⁰ m/s", "7 × 10⁻¹⁰ m/s", "3 × 10⁻¹⁴ m/s", "4.1 × 10⁻¹⁰ m/s"], "A", "3 × 10⁻¹⁴ × 10⁴.", "Darken"],
        ["HARD", "Kirkendall porosity forms on the side of", ["the faster-diffusing species", "the slower-diffusing species", "the markers only", "neither side"], "A", "Vacancies flow towards it.", "Kirkendall"],
        ["HARD", "Inside a spinodal, the effective diffusion coefficient is", ["negative", "positive and large", "zero", "infinite"], "A", "d²G/dx² < 0.", "Uphill"],
      ],
    },
  },

  "Phase Transformations": {
    "Driving force and homogeneous nucleation": {
      lesson: [
        { id: "dg", type: "formula", label: "Driving force for solidification", expression: "ΔG_v ≈ ΔH_f ΔT/T_m (per unit volume)" },
        { id: "nuc", type: "formula", label: "Critical nucleus", expression: "r* = 2γ/ΔG_v;  ΔG* = 16πγ³/(3ΔG_v²)  ⇒  r* ∝ 1/ΔT, ΔG* ∝ 1/ΔT²" },
        { id: "ex", type: "example", title: "Worked example (nickel)", question: "ΔH_f = 2.53 × 10⁹ J/m³, γ = 0.255 J/m², T_m = 1728 K, ΔT = 319 K.", steps: ["ΔG_v = 2.53e9 × 319/1728 = 4.67 × 10⁸ J/m³.", "r* = 2 × 0.255/4.67e8."], answer: "r* ≈ 1.09 nm; ΔG* ≈ 1.27 × 10⁻¹⁸ J" },
      ],
      mcqs: [
        ["EASY", "The critical nucleus radius varies with undercooling as", ["1/ΔT", "ΔT", "1/ΔT²", "ΔT²"], "A", "r* = 2γ/ΔG_v.", "Nucleation"],
        ["EASY", "The nucleation barrier ΔG* varies as", ["1/ΔT²", "1/ΔT", "ΔT", "ΔT²"], "A", "∝ 1/ΔG_v².", "Nucleation"],
        ["MEDIUM", "In the nickel example, ΔG_v is about", ["4.67 × 10⁸ J/m³", "2.53 × 10⁹ J/m³", "4.67 × 10⁶ J/m³", "1.38 × 10⁸ J/m³"], "A", "2.53e9 × 319/1728.", "Driving force"],
        ["MEDIUM", "The critical radius is about", ["1.09 nm", "0.55 nm", "10.9 nm", "2.2 nm"], "A", "0.51/4.67e8 m.", "Nucleation"],
        ["HARD", "The nucleation barrier is about", ["1.27 × 10⁻¹⁸ J", "1.27 × 10⁻²¹ J", "4.2 × 10⁻¹⁹ J", "1.27 × 10⁻¹⁵ J"], "A", "16πγ³/(3ΔG_v²).", "Nucleation"],
        ["HARD", "Doubling the undercooling changes ΔG* by a factor of", ["1/4", "1/2", "2", "4"], "A", "∝ 1/ΔT².", "Scaling"],
      ],
    },
    "Heterogeneous nucleation": {
      lesson: [
        { id: "s", type: "formula", label: "Spherical-cap nucleus on a substrate", expression: "ΔG*_het = ΔG*_hom S(θ),  S(θ) = (2 + cos θ)(1 − cos θ)²/4;  γ_LM = γ_SM + γ_SL cos θ" },
        { id: "txt", type: "text", heading: "Meaning", body: "Mould walls, inclusions and inoculant particles lower the barrier because part of the interface is replaced. The critical radius is unchanged, but fewer atoms are needed. Inoculants (TiB₂ in Al, FeSi in cast iron) refine the grain size." },
      ],
      mcqs: [
        ["EASY", "For a contact angle of 180°, S(θ) is", ["1 (no help from the substrate)", "0", "0.5", "0.25"], "A", "Non-wetting.", "Shape factor"],
        ["EASY", "Inoculants are added to castings to", ["refine the grain size", "coarsen grains", "raise the melting point", "remove gas"], "A", "More nuclei.", "Inoculation"],
        ["MEDIUM", "S(60°) is about", ["0.156", "0.5", "0.013", "0.75"], "A", "2.5 × 0.25/4.", "Shape factor"],
        ["MEDIUM", "S(90°) is", ["0.5", "0.156", "1", "0.25"], "A", "Hemisphere.", "Shape factor"],
        ["HARD", "S(30°) is about", ["0.013", "0.156", "0.13", "0.0013"], "A", "2.866 × 0.018/4.", "Shape factor"],
        ["HARD", "Compared with homogeneous nucleation, the critical radius for heterogeneous nucleation is", ["the same", "smaller", "larger", "zero"], "A", "Same curvature.", "Critical radius"],
      ],
    },
    "Growth kinetics and the Avrami equation": {
      lesson: [
        { id: "jmak", type: "formula", label: "Johnson–Mehl–Avrami–Kolmogorov", expression: "f = 1 − exp(−ktⁿ);  ln[−ln(1 − f)] = ln k + n ln t" },
        { id: "c", type: "text", heading: "C-curve behaviour", body: "Nucleation needs undercooling, while growth needs diffusion. Their product makes the overall rate highest at an intermediate temperature, giving the C-shaped curves of TTT diagrams. The rate is often quoted as 1/t₀.₅." },
      ],
      mcqs: [
        ["EASY", "A plot of fraction transformed against time is typically", ["S-shaped (sigmoidal)", "linear", "exponential decay", "a step"], "A", "JMAK.", "Kinetics"],
        ["EASY", "The overall transformation rate is highest at", ["an intermediate undercooling", "zero undercooling", "the largest undercooling", "the melting point"], "A", "Nucleation × growth.", "C-curve"],
        ["MEDIUM", "k = 0.01 min⁻³ and n = 3 give f at 2 min of about", ["0.077", "0.5", "0.02", "0.25"], "A", "1 − e^(−0.08).", "Avrami"],
        ["MEDIUM", "Half-transformation occurs at about", ["4.1 min", "3.0 min", "6.7 min", "2.0 min"], "A", "(ln 2/0.01)^(1/3).", "Avrami"],
        ["HARD", "f = 0.2 at 10 s and 0.8 at 20 s give an Avrami exponent of about", ["2.85", "2", "4", "1.5"], "A", "(0.476 + 1.5)/ln 2.", "Avrami"],
        ["HARD", "With k = 0.01 min⁻³ and n = 3, 95% transformation takes about", ["6.7 min", "4.1 min", "9.5 min", "5 min"], "A", "(ln 20/0.01)^(1/3).", "Avrami"],
      ],
    },
    "Alloy solidification and constitutional supercooling": {
      lesson: [
        { id: "k", type: "formula", label: "Partitioning and Scheil equation", expression: "k = C_s/C_l;  C_s = kC₀(1 − f_s)^(k − 1)" },
        { id: "cs", type: "formula", label: "Constitutional supercooling criterion (planar front stable when)", expression: "G/R ≥ ΔT₀/D_L,  ΔT₀ = mC₀(1 − k)/k" },
        { id: "morph", type: "text", heading: "Interface morphology", body: "As G/R falls, the front breaks down from planar to cellular to dendritic. At steady state for a planar front, the solid forms at C₀ and the liquid at the interface is C₀/k." },
      ],
      mcqs: [
        ["EASY", "A planar solidification front is favoured by", ["a high G/R ratio", "a low G/R ratio", "high solute content", "a fast growth rate"], "A", "No supercooled zone.", "Morphology"],
        ["EASY", "With k < 1, the solidifying solid", ["rejects solute into the liquid", "absorbs solute from the liquid", "has the same composition as the liquid", "has no solute"], "A", "Partitioning.", "Partitioning"],
        ["MEDIUM", "k = 0.2, C₀ = 2 wt% and liquidus slope m = 3 K/wt% give ΔT₀ of", ["24 K", "6 K", "30 K", "4.8 K"], "A", "3 × 2 × 0.8/0.2.", "Freezing range"],
        ["MEDIUM", "With D_L = 3 × 10⁻⁹ m²/s and R = 10⁻⁵ m/s, the minimum gradient for a planar front is", ["80 K/mm", "8 K/mm", "800 K/mm", "24 K/mm"], "A", "24 × 10⁻⁵/3 × 10⁻⁹ K/m.", "Criterion"],
        ["HARD", "Scheil gives the solid forming at f_s = 0.5 a composition of about", ["0.70 wt%", "0.40 wt%", "1.0 wt%", "2.0 wt%"], "A", "0.4 × 0.5^(−0.8).", "Scheil"],
        ["HARD", "At steady-state planar growth, the liquid at the interface holds", ["10 wt%", "2 wt%", "0.4 wt%", "24 wt%"], "A", "C₀/k.", "Steady state"],
      ],
    },
    "Eutectic and peritectic solidification": {
      lesson: [
        { id: "eut", type: "text", heading: "Eutectics", body: "The two phases grow cooperatively as lamellae, or as rods when the minor phase is below about 30% by volume. Spacing follows λ²R = constant. Al–Si eutectic is modified with Na or Sr to make the Si fibrous and fine." },
        { id: "per", type: "text", heading: "Peritectics", body: "L + α → β proceeds slowly because β envelops α and further reaction needs diffusion through it, so peritectic alloys rarely reach equilibrium. In Fe–C: L (0.53% C) + δ (0.09% C) → γ (0.17% C) at 1495 °C." },
        { id: "lam", type: "formula", label: "Eutectic spacing", expression: "λ ∝ R^(−1/2)" },
      ],
      mcqs: [
        ["EASY", "Eutectic lamellar spacing varies with growth rate as", ["R^(−1/2)", "R", "R²", "independent of R"], "A", "λ²R = constant.", "Eutectic"],
        ["EASY", "Peritectic reactions are often incomplete because", ["the product layer envelops the primary phase", "they are too fast", "no liquid takes part", "they need no diffusion"], "A", "Diffusion barrier.", "Peritectic"],
        ["MEDIUM", "λ = 2 μm at R = 10⁻⁵ m/s becomes, at 4 × 10⁻⁵ m/s,", ["1 μm", "0.5 μm", "4 μm", "1.41 μm"], "A", "λ ∝ R^(−1/2).", "Eutectic"],
        ["MEDIUM", "A Pb–50 Sn alloy (α 18.3, eutectic 61.9 wt% Sn) contains eutectic microconstituent of about", ["0.73", "0.27", "0.50", "0.81"], "A", "(50 − 18.3)/(61.9 − 18.3).", "Lever rule"],
        ["HARD", "Just above the Fe–C peritectic, an alloy of 0.17% C has a δ fraction of about", ["0.82", "0.18", "0.5", "0.36"], "A", "(0.53 − 0.17)/(0.53 − 0.09).", "Peritectic"],
        ["HARD", "Sodium or strontium is added to Al–Si alloys to", ["modify the eutectic silicon into a fine fibrous form", "raise the melting point", "remove hydrogen", "coarsen the silicon plates"], "A", "Modification.", "Eutectic"],
      ],
    },
    "Cast structures and segregation": {
      lesson: [
        { id: "zones", type: "text", heading: "Ingot zones", body: "A fine equiaxed chill zone at the mould wall, columnar grains growing against the heat flow, and a central equiaxed zone." },
        { id: "seg", type: "text", heading: "Segregation", body: "Microsegregation (coring) between dendrite arms is removed by homogenisation. Macrosegregation (normal, inverse, A- and V-segregates, centreline) is over the whole casting and cannot be removed by heat treatment." },
        { id: "f", type: "formula", label: "Useful relations", expression: "Chvorinov: t = B(V/A)²;  SDAS λ ∝ t_f^(1/3);  residual segregation = exp(−4π²Dt/λ²)" },
      ],
      mcqs: [
        ["EASY", "The fine equiaxed zone at the mould wall is the", ["chill zone", "columnar zone", "central equiaxed zone", "pipe"], "A", "Rapid nucleation.", "Zones"],
        ["EASY", "Coring is removed by", ["homogenisation annealing", "quenching", "cold work", "shot peening"], "A", "Diffusion.", "Segregation"],
        ["MEDIUM", "Making the local solidification time 8 times longer changes the secondary dendrite arm spacing by a factor of", ["2", "8", "4", "1.41"], "A", "λ ∝ t^(1/3).", "SDAS"],
        ["MEDIUM", "By Chvorinov, a cube twice the size takes", ["4 times as long", "twice as long", "8 times as long", "the same time"], "A", "(V/A) doubles.", "Chvorinov"],
        ["HARD", "With λ = 50 μm and D = 10⁻¹³ m²/s, reducing segregation to 1% takes about", ["0.8 h", "8 h", "0.08 h", "3 h"], "A", "λ² ln 100/(4π²D).", "Homogenisation"],
        ["HARD", "Halving the dendrite arm spacing cuts the homogenisation time by a factor of", ["4", "2", "8", "1.41"], "A", "t ∝ λ².", "Homogenisation"],
      ],
    },
    "Precipitation and coarsening": {
      lesson: [
        { id: "seq", type: "text", heading: "Age hardening", body: "Solution treat, quench to a supersaturated solid solution, then age. In Al–Cu the sequence is GP zones → θ″ → θ′ → θ (CuAl₂), with peak strength from fine coherent or semi-coherent precipitates. Overageing coarsens them and strength falls." },
        { id: "lsw", type: "formula", label: "Coarsening (LSW) and Gibbs–Thomson", expression: "r³ − r₀³ = kt;  C(r) = C∞ exp(2γV_m/(rRT))" },
        { id: "ost", type: "callout", variant: "note", body: "Ostwald ripening: small particles, with higher solubility, dissolve while large ones grow, lowering the total interfacial energy." },
      ],
      mcqs: [
        ["EASY", "In Al–Cu ageing, the first precipitates to form are", ["GP zones", "θ (CuAl₂)", "θ′", "oxides"], "A", "Coherent clusters.", "Sequence"],
        ["EASY", "During coarsening", ["small particles dissolve and large ones grow", "all particles shrink", "all particles grow equally", "particles stay fixed"], "A", "Ostwald ripening.", "Coarsening"],
        ["MEDIUM", "r₀ = 10 nm growing to 20 nm in 10 h gives an LSW rate constant of", ["700 nm³/h", "1 nm/h", "800 nm³/h", "100 nm³/h"], "A", "(8000 − 1000)/10.", "Coarsening"],
        ["MEDIUM", "After 100 h, the radius is about", ["41 nm", "100 nm", "30 nm", "64 nm"], "A", "(1000 + 70 000)^(1/3).", "Coarsening"],
        ["HARD", "γ = 0.2 J/m², V_m = 10⁻⁵ m³/mol, r = 10 nm and T = 500 K raise solubility by a factor of about", ["1.10", "1.01", "2.7", "1.5"], "A", "exp(0.096).", "Gibbs–Thomson"],
        ["HARD", "Overageing lowers strength because", ["precipitates coarsen and are bypassed more easily", "precipitates dissolve completely", "grains refine", "dislocation density rises"], "A", "Larger spacing.", "Ageing"],
      ],
    },
    "Eutectoid and martensitic transformations": {
      lesson: [
        { id: "pb", type: "text", heading: "Diffusional products", body: "Austenite → pearlite (ferrite + cementite lamellae, finer at larger undercooling) near the eutectoid; bainite (upper, lower) forms at lower temperatures as ferrite plates with carbides." },
        { id: "mart", type: "text", heading: "Martensite", body: "A diffusionless shear transformation to body-centred tetragonal martensite: c/a ≈ 1 + 0.045(wt% C). It forms athermally between M_s and M_f." },
        { id: "f", type: "formula", label: "Andrews M_s and Koistinen–Marburger", expression: "M_s (°C) = 539 − 423C − 30.4Mn − 17.7Ni − 12.1Cr − 7.5Mo;  f = 1 − exp(−0.011(M_s − T))" },
      ],
      mcqs: [
        ["EASY", "The martensitic transformation is", ["diffusionless", "diffusion-controlled", "a eutectic reaction", "a precipitation reaction"], "A", "Shear.", "Martensite"],
        ["EASY", "Pearlite consists of", ["lamellae of ferrite and cementite", "martensite and austenite", "graphite and ferrite", "bainite plates"], "A", "Eutectoid product.", "Pearlite"],
        ["MEDIUM", "A steel with 0.4% C and 0.8% Mn has M_s of about", ["345 °C", "539 °C", "370 °C", "250 °C"], "A", "539 − 169 − 24.", "Andrews"],
        ["MEDIUM", "Martensite with 0.8% C has c/a of about", ["1.036", "1.0", "1.08", "1.36"], "A", "1 + 0.045 × 0.8.", "Tetragonality"],
        ["HARD", "Quenching that 0.4% C steel to 25 °C gives martensite of about", ["97%", "63%", "80%", "100%"], "A", "1 − e^(−3.53).", "Koistinen–Marburger"],
        ["HARD", "A plain 1.0% C steel quenched to 25 °C retains austenite of about", ["37%", "3%", "10%", "63%"], "A", "M_s = 116 °C; e^(−1.0).", "Retained austenite"],
      ],
    },
    "Glass transition in ceramics and polymers": {
      lesson: [
        { id: "tg", type: "text", heading: "Glass transition", body: "On cooling an amorphous material, specific volume versus temperature changes slope at T_g, where viscosity reaches about 10¹² Pa·s and the supercooled liquid becomes a glass. Faster cooling gives a higher T_g. For polymers T_g ≈ 0.5–0.67 T_m (K)." },
        { id: "factors", type: "table", caption: "Raising or lowering T_g", headers: ["Raises T_g", "Lowers T_g"], rows: [["Stiff backbones, bulky or polar side groups", "Flexible chains"], ["Crosslinking", "Plasticisers"], ["Higher molecular weight", "Lower molecular weight"]] },
        { id: "vft", type: "formula", label: "Vogel–Fulcher–Tammann viscosity", expression: "η = A exp(B/(T − T₀))" },
      ],
      mcqs: [
        ["EASY", "The glass transition appears as", ["a change of slope in specific volume vs temperature", "a sharp drop in volume", "a melting peak", "crystallisation"], "A", "No latent heat.", "Glass transition"],
        ["EASY", "Plasticisers", ["lower T_g", "raise T_g", "crosslink chains", "raise crystallinity"], "A", "Increase chain mobility.", "Factors"],
        ["MEDIUM", "A polymer with T_m = 540 K has T_g of roughly", ["360 K", "540 K", "180 K", "270 K"], "A", "≈ 2/3 T_m.", "Estimate"],
        ["MEDIUM", "At T_g, the viscosity of a glass-former is about", ["10¹² Pa·s", "10³ Pa·s", "1 Pa·s", "10²⁰ Pa·s"], "A", "Conventional definition.", "Viscosity"],
        ["HARD", "Cooling a glass-former faster", ["raises the observed T_g", "lowers T_g", "has no effect", "crystallises it"], "A", "Falls out of equilibrium earlier.", "Kinetics"],
        ["HARD", "VFT with A = 10⁻⁴ Pa·s, B = 5000 K and T₀ = 500 K gives at 800 K a viscosity of about", ["1.7 × 10³ Pa·s", "1.7 × 10⁷ Pa·s", "10¹² Pa·s", "17 Pa·s"], "A", "10⁻⁴ × e^(16.7).", "Viscosity"],
      ],
    },
  },

  "Heat Treatment": {
    "TTT and CCT diagrams": {
      lesson: [
        { id: "ttt", type: "text", heading: "TTT diagrams", body: "Isothermal transformation diagrams show the start and finish of austenite decomposition at constant temperature: C-curves with a nose (≈ 550 °C for eutectoid steel), pearlite above, bainite below, and M_s and M_f lines." },
        { id: "cct", type: "text", heading: "CCT diagrams", body: "For continuous cooling, the curves lie lower and to the right. The critical cooling rate is the slowest that just misses the nose, giving fully martensitic structure. Alloying elements (Mn, Cr, Mo, Ni) shift the curves right and lower the critical cooling rate." },
        { id: "rate", type: "formula", label: "Average cooling rate", expression: "rate = ΔT/Δt" },
      ],
      mcqs: [
        ["EASY", "A TTT diagram describes transformation at", ["constant temperature", "constant cooling rate", "constant pressure only", "constant stress"], "A", "Isothermal.", "TTT"],
        ["EASY", "Compared with TTT curves, CCT curves lie", ["lower and to the right", "higher and to the left", "in the same place", "only at room temperature"], "A", "Less time at each T.", "CCT"],
        ["MEDIUM", "To avoid a nose at 550 °C reached 1 s after passing 727 °C, the critical cooling rate is about", ["177 °C/s", "550 °C/s", "727 °C/s", "1.8 °C/s"], "A", "(727 − 550)/1.", "Critical rate"],
        ["MEDIUM", "Cooling from 850 °C to 500 °C in 10 s averages", ["35 °C/s", "85 °C/s", "50 °C/s", "3.5 °C/s"], "A", "350/10.", "Cooling rate"],
        ["HARD", "Adding Cr and Mo to steel", ["shifts the curves right and lowers the critical cooling rate", "shifts them left", "raises the critical cooling rate", "removes the bainite region"], "A", "Higher hardenability.", "Alloying"],
        ["HARD", "Holding isothermally just above M_s until transformation is complete gives", ["bainite (austempering)", "martensite", "coarse pearlite", "retained austenite only"], "A", "Below the nose.", "Isothermal treatments"],
      ],
    },
    "Annealing, normalising, hardening and tempering": {
      lesson: [
        { id: "tab", type: "table", caption: "Treatments for steel", headers: ["Treatment", "Cooling", "Result"], rows: [["Full annealing", "Furnace cooling", "Coarse pearlite, soft"], ["Normalising", "Still air", "Fine pearlite, refined grains"], ["Hardening", "Quench", "Martensite"], ["Tempering", "Reheat below A₁", "Tempered martensite, tougher"]] },
        { id: "aust", type: "text", heading: "Austenitising", body: "Hypoeutectoid steels are hardened from about 30–50 °C above A₃; hypereutectoid steels from 30–50 °C above A₁ (not above A_cm), keeping some cementite and avoiding coarse grains and retained austenite. Tempered-martensite embrittlement occurs near 250–400 °C." },
        { id: "hj", type: "formula", label: "Hollomon–Jaffe tempering parameter", expression: "P = T(C + log t),  C ≈ 20, T in K, t in h" },
      ],
      mcqs: [
        ["EASY", "Normalising cools the steel in", ["still air", "the furnace", "water", "oil"], "A", "Faster than annealing.", "Treatments"],
        ["EASY", "Full annealing cools the steel", ["slowly in the furnace", "in water", "in brine", "in air"], "A", "Coarse pearlite.", "Treatments"],
        ["MEDIUM", "A hypereutectoid steel is normally hardened from", ["about 30–50 °C above A₁", "above A_cm", "below A₁", "the melting point"], "A", "Retain some cementite.", "Austenitising"],
        ["MEDIUM", "Tempering at 873 K for 1 h gives a Hollomon–Jaffe parameter of", ["17 460", "873", "18 333", "20"], "A", "873 × (20 + 0).", "Hollomon–Jaffe"],
        ["HARD", "The same tempering effect at 823 K needs about", ["16 h", "2 h", "1 h", "100 h"], "A", "log t = 17 460/823 − 20.", "Hollomon–Jaffe"],
        ["HARD", "Tempered-martensite embrittlement occurs around", ["250–400 °C", "600–700 °C", "100 °C", "800 °C"], "A", "Carbide films.", "Embrittlement"],
      ],
    },
    Hardenability: {
      lesson: [
        { id: "def", type: "text", heading: "Hardenability", body: "Hardenability is the ability to form martensite to a depth, not the maximum hardness (which depends mainly on carbon). The Jominy end-quench test measures hardness against distance from a water-quenched end." },
        { id: "di", type: "formula", label: "Ideal critical diameter (Grossmann)", expression: "D_I = D_I,base(C, grain size) × f_Mn × f_Cr × f_Mo × …" },
        { id: "h", type: "text", heading: "Quench severity", body: "Grossmann H: brine about 2–5, still water about 1, oil about 0.3–0.5. A bar is hardened through when its centre reaches 50% martensite. Tiny boron additions (≈ 0.001–0.003%) raise hardenability markedly." },
      ],
      mcqs: [
        ["EASY", "Hardenability measures", ["the depth to which martensite can be formed", "the maximum hardness", "the tensile strength", "the toughness"], "A", "Depth of hardening.", "Definition"],
        ["EASY", "Hardenability is measured by the", ["Jominy end-quench test", "Charpy test", "Brinell test", "creep test"], "A", "End quench.", "Testing"],
        ["MEDIUM", "D_I,base = 5.5 mm with f_Mn = 3.67 and f_Cr = 2.08 gives D_I of about", ["42 mm", "11 mm", "20 mm", "7.6 mm"], "A", "5.5 × 3.67 × 2.08.", "Grossmann"],
        ["MEDIUM", "Compared with oil, still water has a quench severity H that is", ["higher (about 1 vs 0.3–0.5)", "lower", "the same", "zero"], "A", "Faster heat removal.", "Quench severity"],
        ["HARD", "Very small additions of which element markedly raise hardenability?", ["Boron", "Sulphur", "Lead", "Phosphorus"], "A", "Segregates to austenite grain boundaries.", "Alloying"],
        ["HARD", "A section is usually called through-hardened when its centre has", ["50% martensite", "100% martensite", "no pearlite at all", "only bainite"], "A", "Grossmann criterion.", "Criterion"],
      ],
    },
    "Surface hardening": {
      lesson: [
        { id: "tab", type: "table", caption: "Methods", headers: ["Method", "Principle"], rows: [["Carburising", "Diffuse C at ≈ 900–950 °C, then quench and temper"], ["Nitriding", "Diffuse N at ≈ 500–550 °C; hard nitrides of Al, Cr, Mo; no quench"], ["Carbonitriding", "C and N together, lower temperature"], ["Induction and flame hardening", "Heat only the surface and quench; no composition change"]] },
        { id: "skin", type: "formula", label: "Induction skin depth", expression: "δ = 503√(ρ/(μ_r f)) m" },
        { id: "case", type: "formula", label: "Case depth (diffusion)", expression: "x = k√t" },
      ],
      mcqs: [
        ["EASY", "Nitriding needs no quench because", ["hardness comes from fine nitrides formed at low temperature", "it forms martensite in air", "it melts the surface", "it adds carbon"], "A", "Precipitation hardening.", "Nitriding"],
        ["EASY", "Induction hardening", ["does not change surface composition", "adds carbon", "adds nitrogen", "melts the steel"], "A", "Thermal only.", "Induction"],
        ["MEDIUM", "With ρ = 10⁻⁶ Ω·m and μ_r = 1 at 10 kHz, the skin depth is about", ["5.0 mm", "0.5 mm", "1.6 mm", "16 mm"], "A", "503√(10⁻¹⁰).", "Skin depth"],
        ["MEDIUM", "At 100 kHz it is about", ["1.6 mm", "5.0 mm", "0.5 mm", "0.16 mm"], "A", "δ ∝ 1/√f.", "Skin depth"],
        ["HARD", "A 1 mm case in 4 h becomes a 2 mm case in", ["16 h", "8 h", "4 h", "32 h"], "A", "x ∝ √t.", "Case depth"],
        ["HARD", "Nitriding steels contain elements such as", ["Al, Cr and Mo", "S and P", "Pb and Bi", "Ni and Cu only"], "A", "Strong nitride formers.", "Nitriding"],
      ],
    },
    "Recovery, recrystallisation and grain growth": {
      lesson: [
        { id: "stages", type: "table", caption: "Annealing of cold-worked metal", headers: ["Stage", "What happens"], rows: [["Recovery", "Dislocations rearrange (polygonisation); stresses relieved; no new grains"], ["Recrystallisation", "New strain-free grains nucleate and grow; strength drops"], ["Grain growth", "Boundaries migrate to lower boundary energy"]] },
        { id: "tr", type: "text", heading: "Recrystallisation temperature", body: "About 0.3–0.5 T_m (often taken as 0.4 T_m). More prior cold work lowers it and gives finer recrystallised grains. Working above it is hot working: lead (T_m 600 K) is hot-worked at room temperature." },
        { id: "gg", type: "formula", label: "Grain growth", expression: "d² − d₀² = kt" },
      ],
      mcqs: [
        ["EASY", "During recovery,", ["dislocations rearrange but no new grains form", "new grains form", "grains grow rapidly", "the metal melts"], "A", "Polygonisation.", "Stages"],
        ["EASY", "The recrystallisation temperature is roughly", ["0.4 T_m", "0.9 T_m", "0.1 T_m", "T_m"], "A", "Rule of thumb.", "Recrystallisation"],
        ["MEDIUM", "Copper (T_m = 1358 K) recrystallises at roughly", ["543 K", "1358 K", "136 K", "900 K"], "A", "0.4 × 1358.", "Recrystallisation"],
        ["MEDIUM", "Deforming lead at room temperature is", ["hot working", "cold working", "impossible", "warm forging only"], "A", "0.4 × 600 = 240 K.", "Hot working"],
        ["HARD", "d₀ = 10 μm growing to 20 μm in 30 min (n = 2) reaches, after 120 min,", ["36 μm", "40 μm", "80 μm", "28 μm"], "A", "√(100 + 4 × 300).", "Grain growth"],
        ["HARD", "Heavier prior cold work gives", ["a lower recrystallisation temperature and finer grains", "a higher recrystallisation temperature", "coarser grains", "no recrystallisation"], "A", "More stored energy.", "Recrystallisation"],
      ],
    },
    "Heat treatment of cast irons and aluminium alloys": {
      lesson: [
        { id: "ci", type: "table", caption: "Cast irons", headers: ["Iron", "Carbon form", "How"], rows: [["Grey", "Graphite flakes", "Slow cooling, Si"], ["Ductile (SG)", "Graphite nodules", "Mg or Ce treatment"], ["White", "Cementite", "Fast cooling, low Si"], ["Malleable", "Temper-carbon rosettes", "Annealing white iron"], ["Austempered ductile (ADI)", "Ausferrite matrix", "Austempering SG iron"]] },
        { id: "ce", type: "formula", label: "Cast-iron carbon equivalent", expression: "CE = C + (Si + P)/3 (eutectic at CE ≈ 4.3)" },
        { id: "al", type: "text", heading: "Aluminium alloys", body: "Heat-treatable series 2xxx, 6xxx and 7xxx are solution treated, quenched and aged (T4 natural ageing, T6 artificial ageing). Non-heat-treatable 1xxx, 3xxx and 5xxx are strengthened by cold work (H tempers)." },
      ],
      mcqs: [
        ["EASY", "Spheroidal-graphite (ductile) iron is made by adding", ["magnesium", "sulphur", "phosphorus", "lead"], "A", "Nodulariser.", "Cast irons"],
        ["EASY", "Malleable iron is produced by", ["annealing white iron", "quenching grey iron", "adding Mg", "cold working"], "A", "Temper carbon.", "Cast irons"],
        ["MEDIUM", "3.4% C, 2.1% Si and 0.1% P give a carbon equivalent of about", ["4.13", "5.6", "3.4", "4.3"], "A", "3.4 + 2.2/3.", "Carbon equivalent"],
        ["MEDIUM", "Which aluminium series is not heat-treatable?", ["5xxx", "2xxx", "6xxx", "7xxx"], "A", "Al–Mg, strain hardened.", "Aluminium"],
        ["HARD", "The T6 temper means", ["solution treated and artificially aged", "naturally aged", "strain hardened", "annealed"], "A", "Peak ageing.", "Aluminium"],
        ["HARD", "Austempered ductile iron has a matrix of", ["ausferrite (acicular ferrite and high-carbon austenite)", "pearlite", "martensite", "ferrite only"], "A", "Austempering.", "Cast irons"],
      ],
    },
  },

  Corrosion: {
    "Forms of corrosion": {
      lesson: [
        { id: "forms", type: "table", caption: "Forms", headers: ["Form", "Feature"], rows: [["Uniform", "Even attack"], ["Galvanic", "Dissimilar metals; worst with small anode, large cathode"], ["Crevice and pitting", "Local attack where oxygen is depleted or films break"], ["Intergranular", "Sensitised stainless steel: Cr₂₃C₆ at boundaries after 500–800 °C"], ["Selective leaching", "Dezincification of brass"], ["Erosion", "Flow removes protective films"], ["Stress-corrosion cracking", "Stress + specific environment (Cl⁻ for austenitic SS, NH₃ for brass)"], ["Hydrogen embrittlement", "Absorbed hydrogen in high-strength steels"]] },
        { id: "cpr", type: "formula", label: "Corrosion penetration rate", expression: "CPR (mm/y) = 87.6W/(ρAt),  W in mg, ρ in g/cm³, A in cm², t in h;  from current: rate = iM/(nFρ)" },
      ],
      mcqs: [
        ["EASY", "Dezincification of brass is an example of", ["selective leaching", "uniform corrosion", "erosion", "galvanic corrosion"], "A", "Zn removed.", "Forms"],
        ["EASY", "Intergranular corrosion of sensitised stainless steel is caused by", ["chromium carbide at grain boundaries", "sulphide inclusions", "hydrogen", "nickel depletion"], "A", "Cr-depleted zones.", "Forms"],
        ["MEDIUM", "Steel (ρ = 7.87) losing 7.87 kg from 1 m² in a year corrodes at about", ["1.0 mm/y", "0.1 mm/y", "10 mm/y", "7.87 mm/y"], "A", "87.6 × 7.87e6/(7.87 × 10⁴ × 8760).", "Rate"],
        ["MEDIUM", "A corrosion current of 1 A/m² on iron corresponds to about", ["1.16 mm/y", "0.116 mm/y", "11.6 mm/y", "0.58 mm/y"], "A", "iM/(2Fρ) per year.", "Rate"],
        ["HARD", "Galvanic attack is most severe with", ["a small anode and a large cathode", "a large anode and a small cathode", "equal areas", "no electrolyte"], "A", "High anodic current density.", "Galvanic"],
        ["HARD", "Austenitic stainless steels are especially prone to stress-corrosion cracking in", ["chloride solutions", "ammonia", "pure water", "dry air"], "A", "Specific environment.", "SCC"],
      ],
    },
    "Corrosion prevention": {
      lesson: [
        { id: "methods", type: "text", heading: "Methods", body: "Material selection and design (avoid crevices, galvanic couples), coatings (paint; galvanising, which is sacrificial; tin plate, which is noble), inhibitors, cathodic protection (sacrificial Zn, Mg or Al anodes, or impressed current) and anodic protection (for passivating metals)." },
        { id: "anode", type: "formula", label: "Sacrificial anode mass", expression: "m = ItM/(nF u),  u = utilisation efficiency" },
        { id: "crit", type: "callout", variant: "note", body: "Steel is considered cathodically protected at −0.85 V versus a Cu/CuSO₄ reference electrode." },
      ],
      mcqs: [
        ["EASY", "Galvanising protects steel by", ["sacrificial (cathodic) protection from zinc", "a noble barrier only", "anodic protection", "inhibiting oxygen"], "A", "Zn corrodes first.", "Coatings"],
        ["EASY", "An impressed-current system protects a structure by", ["making it the cathode with an external supply", "making it the anode", "coating it", "heating it"], "A", "Cathodic protection.", "Cathodic protection"],
        ["MEDIUM", "Zinc anodes delivering 0.5 A for 10 years consume about", ["53 kg", "27 kg", "107 kg", "5.3 kg"], "A", "1.58 × 10⁸ C × 65.38/(2F).", "Anodes"],
        ["MEDIUM", "At 90% utilisation, the zinc needed is about", ["59 kg", "48 kg", "53 kg", "64 kg"], "A", "53.5/0.9.", "Anodes"],
        ["HARD", "Magnesium anodes for the same duty at 50% efficiency need about", ["40 kg", "20 kg", "53 kg", "10 kg"], "A", "19.9/0.5.", "Anodes"],
        ["HARD", "The usual protection criterion for buried steel is", ["−0.85 V vs Cu/CuSO₄", "0 V vs SHE", "+0.85 V vs Cu/CuSO₄", "−0.44 V vs SHE"], "A", "Standard criterion.", "Criterion"],
      ],
    },
  },
};
