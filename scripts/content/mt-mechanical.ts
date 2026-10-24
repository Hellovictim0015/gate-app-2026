// MT · Mechanical Behaviour of Materials topics not shared with other branches: lessons and practice MCQs (original
// content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const MT_MECHANICAL: Record<string, Record<string, TopicContent>> = {
  "Mechanics of Materials": {
    "Plastic deformation by slip and twinning": {
      lesson: [
        { id: "sys", type: "table", caption: "Principal slip systems", headers: ["Structure", "Slip system", "Number"], rows: [["FCC", "{111}⟨110⟩", "12"], ["BCC", "{110}⟨111⟩ (also {112}, {123})", "12 (up to 48)"], ["HCP", "(0001)⟨112̄0⟩ basal", "3"]] },
        { id: "schmid", type: "formula", label: "Schmid's law", expression: "τ_R = σ cos φ cos λ;  slip when τ_R = τ_CRSS;  polycrystal: σ_y ≈ Mτ_CRSS (Taylor M ≈ 3.06 for FCC)" },
        { id: "twin", type: "text", heading: "Twinning", body: "A region of the crystal shears into a mirror image across the twin plane. It gives limited strain but reorients grains for further slip, and is common in BCC and HCP metals at low temperature or high strain rate." },
      ],
      mcqs: [
        ["EASY", "The slip system of FCC metals is", ["{111}⟨110⟩", "{110}⟨111⟩", "(0001)⟨112̄0⟩", "{100}⟨100⟩"], "A", "Close-packed planes and directions.", "Slip systems"],
        ["EASY", "In a twinned region, the lattice is", ["a mirror image of the parent across the twin plane", "amorphous", "rotated by 90°", "unchanged"], "A", "Mirror symmetry.", "Twinning"],
        ["MEDIUM", "σ = 50 MPa with φ = λ = 45° gives a resolved shear stress of", ["25 MPa", "50 MPa", "35.4 MPa", "12.5 MPa"], "A", "50 × 0.5.", "Schmid"],
        ["MEDIUM", "A BCC crystal loaded along [010], slipping on (110)[1̄11], has a Schmid factor of about", ["0.41", "0.5", "0.27", "0.71"], "A", "(1/√2)(1/√3).", "Schmid"],
        ["HARD", "With τ_CRSS = 30 MPa, that crystal yields at about", ["73.5 MPa", "60 MPa", "30 MPa", "42.4 MPa"], "A", "30/0.408.", "Schmid"],
        ["HARD", "An FCC polycrystal with τ_CRSS = 20 MPa yields at about", ["61 MPa", "40 MPa", "20 MPa", "122 MPa"], "A", "3.06 × 20.", "Taylor factor"],
      ],
    },
  },

  "Dislocation Theory": {
    "Edge, screw and mixed dislocations": {
      lesson: [
        { id: "types", type: "table", caption: "Dislocation types", headers: ["Type", "Burgers vector vs line", "Motion"], rows: [["Edge", "Perpendicular", "Glides on one plane; climbs by vacancy diffusion"], ["Screw", "Parallel", "Can cross-slip onto any plane containing b"], ["Mixed", "At an angle", "Edge and screw components"]] },
        { id: "b", type: "formula", label: "Burgers vectors", expression: "FCC: b = (a/2)⟨110⟩, |b| = a/√2;  BCC: b = (a/2)⟨111⟩, |b| = a√3/2" },
        { id: "or", type: "formula", label: "Orowan equation", expression: "γ̇ = ρbv̄" },
      ],
      mcqs: [
        ["EASY", "For an edge dislocation, the Burgers vector is", ["perpendicular to the line", "parallel to the line", "zero", "along the slip-plane normal"], "A", "Definition.", "Types"],
        ["EASY", "Only screw dislocations can", ["cross-slip", "climb", "glide", "form loops"], "A", "Any plane contains b.", "Motion"],
        ["MEDIUM", "Copper (FCC, a = 0.3615 nm) has |b| of about", ["0.256 nm", "0.361 nm", "0.181 nm", "0.313 nm"], "A", "a/√2.", "Burgers vector"],
        ["MEDIUM", "α-iron (BCC, a = 0.2866 nm) has |b| of about", ["0.248 nm", "0.287 nm", "0.203 nm", "0.143 nm"], "A", "a√3/2.", "Burgers vector"],
        ["HARD", "ρ = 10¹² m⁻², b = 0.25 nm and v̄ = 1 μm/s give a shear strain rate of", ["2.5 × 10⁻⁴ s⁻¹", "2.5 × 10⁻⁶ s⁻¹", "2.5 × 10⁻² s⁻¹", "10⁻⁴ s⁻¹"], "A", "10¹² × 2.5e-10 × 10⁻⁶.", "Orowan"],
        ["HARD", "Climb of edge dislocations requires", ["diffusion of vacancies", "a high strain rate", "cross-slip", "twinning"], "A", "Non-conservative motion.", "Motion"],
      ],
    },
    "Stress fields and energy of dislocations": {
      lesson: [
        { id: "field", type: "formula", label: "Stress fields", expression: "screw: τ_θz = Gb/(2πr);  edge: σ ∝ Gb/(2π(1 − ν)r)" },
        { id: "energy", type: "formula", label: "Line energy and force", expression: "E ≈ Gb²/2 per unit length (edge/screw = 1/(1 − ν));  Peach–Koehler F = τb per unit length" },
        { id: "frank", type: "callout", variant: "tip", body: "Because energy ∝ b², a dislocation splits when b₁² > b₂² + b₃² (Frank's rule), and the shortest lattice vectors are the usual Burgers vectors." },
      ],
      mcqs: [
        ["EASY", "The energy per unit length of a dislocation is proportional to", ["b²", "b", "1/b", "√b"], "A", "Gb²/2.", "Energy"],
        ["EASY", "A shear stress τ exerts on a dislocation a force per unit length of", ["τb", "τ/b", "Gb", "τb²"], "A", "Peach–Koehler.", "Force"],
        ["MEDIUM", "Copper (G = 48 GPa, b = 0.256 nm) has a line energy of about", ["1.6 × 10⁻⁹ J/m", "1.6 × 10⁻¹⁹ J/m", "3.1 × 10⁻⁹ J/m", "6.1 × 10⁻⁹ J/m"], "A", "48e9 × (0.256e-9)²/2.", "Energy"],
        ["MEDIUM", "The shear stress 10 nm from a screw dislocation in copper is about", ["196 MPa", "1.96 GPa", "19.6 MPa", "48 MPa"], "A", "Gb/(2πr).", "Stress field"],
        ["HARD", "Per atomic length (b), that line energy is about", ["2.5 eV", "0.25 eV", "25 eV", "1 eV"], "A", "1.57e-9 × 0.256e-9 J.", "Energy"],
        ["HARD", "With ν = 1/3, an edge dislocation's energy exceeds a screw's by a factor of", ["1.5", "1", "3", "0.67"], "A", "1/(1 − ν).", "Energy"],
      ],
    },
    "Dislocation sources, multiplication and interactions": {
      lesson: [
        { id: "fr", type: "formula", label: "Frank–Read source", expression: "τ ≈ Gb/L (pinned segment of length L)" },
        { id: "mult", type: "text", heading: "Multiplication", body: "Frank–Read and cross-slip sources raise the dislocation density from about 10¹⁰–10¹² m⁻² (annealed) to 10¹⁵–10¹⁶ m⁻² (heavily cold-worked). Intersections create jogs and kinks." },
        { id: "react", type: "text", heading: "Reactions", body: "Burgers vectors add vectorially, and a reaction is favourable if it lowers Σb². In FCC, Lomer–Cottrell locks form sessile barriers that contribute to strong work hardening." },
      ],
      mcqs: [
        ["EASY", "A Frank–Read source", ["multiplies dislocations", "annihilates vacancies", "nucleates grains", "forms twins"], "A", "Bowing loop.", "Sources"],
        ["EASY", "In a dislocation reaction, the Burgers vectors must", ["sum to the same total", "all be equal", "be perpendicular", "vanish"], "A", "Conservation.", "Reactions"],
        ["MEDIUM", "A Frank–Read source with L = 1 μm in copper (G = 48 GPa, b = 0.256 nm) operates at about", ["12 MPa", "1.2 MPa", "123 MPa", "48 MPa"], "A", "Gb/L.", "Sources"],
        ["MEDIUM", "The reaction (a/2)[101] + (a/2)[011̄] gives", ["(a/2)[110]", "(a/2)[112]", "a[100]", "(a/2)[1̄10]"], "A", "Add components.", "Reactions"],
        ["HARD", "That reaction changes Σb² from", ["a² to a²/2 (favourable)", "a²/2 to a² (unfavourable)", "a² to a²", "a²/2 to a²/4"], "A", "Each (a/2)⟨110⟩ has b² = a²/2.", "Reactions"],
        ["HARD", "Lomer–Cottrell locks are", ["sessile barriers that raise work hardening", "glissile partials", "vacancy clusters", "twin boundaries"], "A", "Cannot glide.", "Interactions"],
      ],
    },
    "Partial dislocations and stacking faults": {
      lesson: [
        { id: "diss", type: "formula", label: "Shockley dissociation in FCC", expression: "(a/2)[1̄10] → (a/6)[2̄11] + (a/6)[1̄21̄];  b² : a²/2 → a²/6 + a²/6" },
        { id: "sep", type: "formula", label: "Equilibrium partial separation (approximate)", expression: "d ≈ Gb_p²/(2πγ_SF),  |b_p| = a/√6" },
        { id: "sfe", type: "text", heading: "Stacking-fault energy", body: "Low γ_SF (brass, austenitic stainless steel) gives widely split dislocations that cross-slip with difficulty: planar slip, high work hardening and easy twinning. High γ_SF (Al) gives narrow splitting and easy cross-slip. Frank partials (a/3)⟨111⟩ are sessile." },
      ],
      mcqs: [
        ["EASY", "A Shockley partial dislocation", ["bounds a stacking fault", "has b = a⟨100⟩", "cannot glide", "exists only in BCC"], "A", "Glissile partial.", "Partials"],
        ["EASY", "Metals with low stacking-fault energy", ["cross-slip with difficulty", "cross-slip easily", "never twin", "have no partials"], "A", "Wide splitting.", "SFE"],
        ["MEDIUM", "For copper (a = 0.3615 nm), |b_p| is about", ["0.148 nm", "0.256 nm", "0.209 nm", "0.0602 nm"], "A", "a/√6.", "Partials"],
        ["MEDIUM", "Dissociation changes the total b² by a factor of", ["2/3", "1/2", "1", "4/3"], "A", "(a²/3)/(a²/2).", "Partials"],
        ["HARD", "With G = 48 GPa and γ_SF = 45 mJ/m², the partials in copper separate by about", ["3.7 nm", "0.37 nm", "37 nm", "1.2 nm"], "A", "48e9 × 2.18e-20/(2π × 0.045).", "Separation"],
        ["HARD", "Tripling the stacking-fault energy (other things equal) changes the separation by a factor of", ["1/3", "3", "1/9", "1"], "A", "d ∝ 1/γ.", "Separation"],
      ],
    },
  },

  "Strengthening Mechanisms": {
    "Work hardening": {
      lesson: [
        { id: "hol", type: "formula", label: "Hollomon equation and necking", expression: "σ = Kεⁿ;  necking at ε = n;  UTS = Knⁿ e^(−n)" },
        { id: "taylor", type: "formula", label: "Taylor hardening", expression: "τ = τ₀ + αGb√ρ" },
        { id: "cw", type: "formula", label: "Cold work", expression: "%CW = (A₀ − A_d)/A₀ × 100" },
      ],
      mcqs: [
        ["EASY", "Necking in tension begins when the true strain equals", ["the strain-hardening exponent n", "1", "the yield strain", "zero"], "A", "Considère criterion.", "Necking"],
        ["EASY", "Cold work strengthens a metal by", ["raising the dislocation density", "removing dislocations", "growing grains", "dissolving precipitates"], "A", "Dislocation interactions.", "Mechanism"],
        ["MEDIUM", "K = 530 MPa and n = 0.26 give a true stress at ε = 0.1 of about", ["291 MPa", "530 MPa", "138 MPa", "373 MPa"], "A", "530 × 0.1^0.26.", "Hollomon"],
        ["MEDIUM", "Drawing a 10 mm rod to 8 mm is about", ["36% cold work", "20% cold work", "64% cold work", "25% cold work"], "A", "1 − 0.64.", "Cold work"],
        ["HARD", "That material has an engineering UTS of about", ["288 MPa", "373 MPa", "530 MPa", "250 MPa"], "A", "530 × 0.26^0.26 × e^(−0.26).", "UTS"],
        ["HARD", "Raising ρ from 10¹² to 10¹⁴ m⁻² in copper (α = 0.3, G = 48 GPa, b = 0.256 nm) adds shear strength of about", ["33 MPa", "3.7 MPa", "330 MPa", "37 MPa"], "A", "αGb(10⁷ − 10⁶).", "Taylor"],
      ],
    },
    "Grain-boundary strengthening: Hall–Petch": {
      lesson: [
        { id: "hp", type: "formula", label: "Hall–Petch relation", expression: "σ_y = σ₀ + k d^(−1/2)" },
        { id: "why", type: "text", heading: "Why it works", body: "Grain boundaries block slip, so dislocations pile up and the stress must rise to pass slip into the next grain. Grain refinement is the only common mechanism that raises both strength and toughness (and lowers the DBTT). Below about 10–20 nm the trend reverses." },
        { id: "astm", type: "formula", label: "ASTM grain size number", expression: "N = 2^(n − 1) grains per in² at 100×" },
      ],
      mcqs: [
        ["EASY", "Hall–Petch says yield strength varies with grain size as", ["d^(−1/2)", "d", "d²", "1/d²"], "A", "Pile-up model.", "Hall–Petch"],
        ["EASY", "Grain refinement", ["raises both strength and toughness", "raises strength but lowers toughness", "lowers strength", "has no effect"], "A", "Unique benefit.", "Effect"],
        ["MEDIUM", "σ₀ = 70 MPa, k = 0.74 MPa·m^½ and d = 25 μm give σ_y of", ["218 MPa", "148 MPa", "440 MPa", "100 MPa"], "A", "70 + 0.74/0.005.", "Hall–Petch"],
        ["MEDIUM", "With d = 4 μm, it is", ["440 MPa", "218 MPa", "370 MPa", "255 MPa"], "A", "70 + 0.74/0.002.", "Hall–Petch"],
        ["HARD", "σ_y = 200 MPa at 64 μm and 250 MPa at 16 μm give k of", ["0.4 MPa·m^½", "0.2 MPa·m^½", "0.8 MPa·m^½", "50 MPa·m^½"], "A", "50/(250 − 125) m^(−½).", "Hall–Petch"],
        ["HARD", "An ASTM grain size number of 7 means, at 100×,", ["64 grains per in²", "128 grains per in²", "7 grains per in²", "49 grains per in²"], "A", "2⁶.", "ASTM"],
      ],
    },
    "Solid-solution strengthening": {
      lesson: [
        { id: "mech", type: "text", heading: "Mechanisms", body: "Solute atoms distort the lattice (size misfit) and change local stiffness (modulus misfit), hindering dislocations. Interstitial C and N in BCC iron give strong, asymmetric (tetragonal) distortions and strengthen much more than substitutional solutes." },
        { id: "f", type: "formula", label: "Scaling", expression: "misfit ε = (r_s − r)/r;  Fleischer: Δτ ∝ Gε^(3/2)c^(1/2);  Labusch: Δτ ∝ c^(2/3)" },
        { id: "cott", type: "text", heading: "Cottrell atmospheres", body: "Interstitials collect at dislocations and pin them, giving the sharp yield point and Lüders bands of low-carbon steel. Strain ageing re-pins dislocations after straining." },
      ],
      mcqs: [
        ["EASY", "Carbon in α-iron strengthens strongly because", ["it causes an asymmetric (tetragonal) distortion", "it is a large substitutional atom", "it forms vacancies", "it lowers the modulus"], "A", "Octahedral interstitial.", "Interstitials"],
        ["EASY", "The sharp yield point of low-carbon steel comes from", ["Cottrell atmospheres pinning dislocations", "twinning", "precipitates", "grain growth"], "A", "Solute pinning.", "Yield point"],
        ["MEDIUM", "Zn (r = 0.133 nm) in Cu (r = 0.128 nm) has a size misfit of about", ["3.9%", "0.5%", "39%", "1.3%"], "A", "0.005/0.128.", "Misfit"],
        ["MEDIUM", "If 1% solute adds 30 MPa and Δσ ∝ √c, 4% solute adds", ["60 MPa", "120 MPa", "30 MPa", "48 MPa"], "A", "× √4.", "Scaling"],
        ["HARD", "Under Labusch scaling, quadrupling c multiplies Δτ by about", ["2.52", "2", "4", "1.59"], "A", "4^(2/3).", "Scaling"],
        ["HARD", "Strain ageing", ["restores a yield point after straining and ageing", "removes all solute", "softens the steel", "refines grains"], "A", "Re-pinning.", "Strain ageing"],
      ],
    },
    "Precipitation and dispersion strengthening": {
      lesson: [
        { id: "mech", type: "table", caption: "Particle–dislocation interaction", headers: ["Mechanism", "When", "Trend"], rows: [["Shearing (cutting)", "Small, coherent particles", "Δτ rises with √(fr)"], ["Orowan bypass", "Large or incoherent particles", "Δτ ≈ Gb/L, falls as particles coarsen"]] },
        { id: "or", type: "formula", label: "Orowan stress", expression: "Δτ ≈ Gb/L;  Δσ ≈ MΔτ" },
        { id: "ods", type: "text", heading: "Dispersions", body: "Peak strength lies at the changeover from cutting to bypass. Oxide dispersions (ODS alloys) are non-shearable and do not coarsen or dissolve, so they keep strength to high temperature." },
      ],
      mcqs: [
        ["EASY", "Small coherent precipitates are usually", ["sheared by dislocations", "bypassed by Orowan looping", "invisible to dislocations", "dissolved by stress"], "A", "Cutting.", "Mechanisms"],
        ["EASY", "Orowan bypassing leaves", ["dislocation loops around the particles", "sheared particles", "twins", "voids"], "A", "Looping.", "Orowan"],
        ["MEDIUM", "Aluminium (G = 26 GPa, b = 0.286 nm) with particles 100 nm apart has an Orowan stress of about", ["74 MPa", "7.4 MPa", "740 MPa", "26 MPa"], "A", "Gb/L.", "Orowan"],
        ["MEDIUM", "Halving the spacing to 50 nm gives about", ["149 MPa", "37 MPa", "74 MPa", "297 MPa"], "A", "∝ 1/L.", "Orowan"],
        ["HARD", "With a Taylor factor of 3.06, the 100 nm case adds tensile strength of about", ["228 MPa", "74 MPa", "24 MPa", "456 MPa"], "A", "3.06 × 74.4.", "Taylor"],
        ["HARD", "ODS alloys keep strength at high temperature because", ["oxide particles neither coarsen nor dissolve", "grains grow", "they are single crystals", "they have no dislocations"], "A", "Stable dispersion.", "Dispersions"],
      ],
    },
  },

  Fracture: {
    "Griffith theory": {
      lesson: [
        { id: "g", type: "formula", label: "Griffith criterion (plane stress)", expression: "σ_f = √(2Eγ_s/(πa));  Orowan for metals: replace γ_s by γ_s + γ_p" },
        { id: "kt", type: "formula", label: "Stress concentration at an elliptical crack tip", expression: "K_t = 1 + 2√(a/ρ)" },
        { id: "theory", type: "text", heading: "Why real strength is low", body: "The theoretical cohesive strength is about E/10. Real brittle solids fail far lower because tiny flaws concentrate stress, and fracture strength falls as 1/√a." },
      ],
      mcqs: [
        ["EASY", "By Griffith, fracture stress varies with crack length as", ["1/√a", "1/a", "√a", "a"], "A", "Energy balance.", "Griffith"],
        ["EASY", "The theoretical cohesive strength of a solid is roughly", ["E/10", "E", "E/1000", "E/2"], "A", "Bond rupture.", "Theory"],
        ["MEDIUM", "Glass (E = 70 GPa, γ_s = 1 J/m²) with a 1 μm surface crack fails at about", ["211 MPa", "2.1 GPa", "21 MPa", "7 GPa"], "A", "√(1.4e11/(π × 10⁻⁶)).", "Griffith"],
        ["MEDIUM", "A crack four times longer gives about", ["106 MPa", "53 MPa", "211 MPa", "422 MPa"], "A", "÷ √4.", "Griffith"],
        ["HARD", "A crack with a = 1 μm and tip radius 0.5 nm has K_t of about", ["90", "45", "2000", "9"], "A", "1 + 2√2000.", "Stress concentration"],
        ["HARD", "For metals, Orowan modified Griffith's equation by", ["adding plastic work γ_p to the surface energy", "removing E", "using a instead of √a", "ignoring cracks"], "A", "γ_p ≫ γ_s.", "Orowan"],
      ],
    },
    "Linear elastic fracture mechanics and fracture toughness": {
      lesson: [
        { id: "k", type: "formula", label: "Stress intensity factor", expression: "K = Yσ√(πa);  fracture when K = K_IC;  a_c = (1/π)(K_IC/(Yσ))²" },
        { id: "valid", type: "formula", label: "Plane-strain validity and energy release rate", expression: "B, a ≥ 2.5(K_IC/σ_y)²;  G = K²(1 − ν²)/E (plane strain)" },
        { id: "note", type: "text", heading: "Meaning", body: "K_IC is the lowest (plane-strain) toughness and a true material property. Thin sections fail at higher apparent K_c because of plane stress." },
      ],
      mcqs: [
        ["EASY", "The stress intensity factor is", ["K = Yσ√(πa)", "K = σa", "K = σ/√a", "K = Eσ"], "A", "LEFM.", "Definitions"],
        ["EASY", "K_IC is measured under", ["plane strain", "plane stress", "pure shear", "creep"], "A", "Thick specimens.", "Validity"],
        ["MEDIUM", "K_IC = 50 MPa√m, σ = 300 MPa and Y = 1 give a critical crack of about", ["8.8 mm", "2.8 mm", "17.7 mm", "88 mm"], "A", "(1/π)(1/6)² m.", "Critical crack"],
        ["MEDIUM", "With σ_y = 1000 MPa, a valid plane-strain test needs thickness of at least", ["6.25 mm", "2.5 mm", "62.5 mm", "0.6 mm"], "A", "2.5 × 0.05² m.", "Validity"],
        ["HARD", "With E = 210 GPa and ν = 0.3, G_IC is about", ["10.8 kJ/m²", "11.9 kJ/m²", "1.1 kJ/m²", "108 kJ/m²"], "A", "(50e6)² × 0.91/2.1e11.", "Energy release rate"],
        ["HARD", "With a 2 mm crack (Y = 1), the same steel fractures at about", ["631 MPa", "300 MPa", "1000 MPa", "446 MPa"], "A", "50/√(π × 0.002).", "LEFM"],
      ],
    },
    "Ductile–brittle transition and fractography": {
      lesson: [
        { id: "dbtt", type: "text", heading: "Ductile–brittle transition", body: "BCC and HCP metals change from ductile to brittle (cleavage) fracture as temperature falls; FCC metals do not. Charpy impact energy is plotted against temperature, and the DBTT is often taken at the mid-point of the upper and lower shelves. Finer grains and Ni lower the DBTT; C, P and irradiation raise it." },
        { id: "fit", type: "formula", label: "Common curve fit", expression: "E(T) = A + B tanh((T − T₀)/C)" },
        { id: "frac", type: "table", caption: "Fractography", headers: ["Feature", "Mechanism"], rows: [["Dimples", "Ductile microvoid coalescence"], ["River patterns, flat facets", "Cleavage"], ["Grain-shaped facets", "Intergranular fracture"], ["Beach marks, striations", "Fatigue"]] },
      ],
      mcqs: [
        ["EASY", "Which metals show no ductile–brittle transition?", ["FCC metals", "BCC metals", "HCP metals", "all ferritic steels"], "A", "Many slip systems, no thermal barrier.", "DBTT"],
        ["EASY", "River patterns on a fracture surface indicate", ["cleavage", "ductile dimples", "fatigue striations", "creep cavities"], "A", "Brittle transgranular.", "Fractography"],
        ["MEDIUM", "Upper shelf 120 J and lower shelf 10 J put the mid-point criterion at", ["65 J", "55 J", "60 J", "110 J"], "A", "(120 + 10)/2.", "DBTT"],
        ["MEDIUM", "With A = 65 J, B = 55 J, T₀ = −20 °C and C = 15 °C, the energy at 0 °C is about", ["113 J", "65 J", "120 J", "90 J"], "A", "65 + 55 tanh(1.33).", "Curve fit"],
        ["HARD", "The same curve gives at −35 °C about", ["23 J", "10 J", "42 J", "65 J"], "A", "65 − 55 tanh 1.", "Curve fit"],
        ["HARD", "Grain refinement", ["lowers the DBTT", "raises the DBTT", "removes the upper shelf", "has no effect"], "A", "Shorter cleavage paths.", "DBTT"],
      ],
    },
    "Toughening mechanisms in ceramics": {
      lesson: [
        { id: "mech", type: "table", caption: "Toughening mechanisms", headers: ["Mechanism", "How it works"], rows: [["Transformation toughening", "Tetragonal → monoclinic ZrO₂ near the crack expands (≈ 3–5%) and squeezes it shut"], ["Microcracking", "Absorbs energy around the crack"], ["Crack deflection", "Particles or grains divert the crack"], ["Crack bridging", "Fibres, whiskers or grains span the crack wake"]] },
        { id: "weib", type: "formula", label: "Weibull statistics", expression: "P_s = exp[−(σ/σ₀)^m];  size effect σ₂/σ₁ = (V₁/V₂)^(1/m)" },
        { id: "note", type: "text", heading: "R-curve", body: "Bridging and transformation make toughness rise as the crack grows (R-curve behaviour). A higher Weibull modulus m means less scatter in strength." },
      ],
      mcqs: [
        ["EASY", "Transformation toughening in zirconia relies on", ["tetragonal-to-monoclinic transformation with volume expansion", "melting at the crack tip", "grain growth", "glass formation"], "A", "Crack closure stresses.", "Mechanisms"],
        ["EASY", "A higher Weibull modulus means", ["less scatter in strength", "lower average strength", "more flaws", "higher porosity"], "A", "Narrow distribution.", "Weibull"],
        ["MEDIUM", "With m = 10 and σ₀ = 400 MPa, the survival probability at 300 MPa is about", ["0.945", "0.75", "0.056", "0.5"], "A", "exp(−0.75¹⁰).", "Weibull"],
        ["MEDIUM", "With m = 10, a part 10 times larger in volume has a characteristic strength of about", ["79% of the original", "10%", "126%", "50%"], "A", "10^(−0.1).", "Size effect"],
        ["HARD", "For 1% failure probability (m = 10, σ₀ = 400 MPa) the design stress is about", ["253 MPa", "396 MPa", "40 MPa", "300 MPa"], "A", "400 × (0.01005)^0.1.", "Weibull"],
        ["HARD", "Whisker-reinforced ceramics are toughened mainly by", ["crack bridging and deflection", "transformation", "solid-solution strengthening", "work hardening"], "A", "Wake mechanisms.", "Mechanisms"],
      ],
    },
  },

  Fatigue: {
    "Low-cycle fatigue and the Coffin–Manson law": {
      lesson: [
        { id: "cm", type: "formula", label: "Strain–life relation", expression: "Δε/2 = (σ_f′/E)(2N_f)^b + ε_f′(2N_f)^c  (Basquin elastic + Coffin–Manson plastic)" },
        { id: "txt", type: "text", heading: "Low-cycle fatigue", body: "At high strain amplitudes (lives below about 10⁴ cycles), plastic strain controls life, with c ≈ −0.5 to −0.7. The transition life is where elastic and plastic amplitudes are equal. Annealed metals cyclically harden; cold-worked metals cyclically soften." },
      ],
      mcqs: [
        ["EASY", "Low-cycle fatigue life is governed mainly by", ["plastic strain amplitude", "elastic stress only", "creep", "corrosion"], "A", "High strains.", "LCF"],
        ["EASY", "The Coffin–Manson law relates", ["plastic strain amplitude to life", "stress to crack growth rate", "K to crack length", "hardness to strength"], "A", "Δε_p/2 = ε_f′(2N)^c.", "Coffin–Manson"],
        ["MEDIUM", "ε_f′ = 0.5, c = −0.6 and Δε_p/2 = 0.005 give a life of about", ["1080 cycles", "2150 cycles", "100 cycles", "10 000 cycles"], "A", "2N = 0.01^(−1/0.6).", "Coffin–Manson"],
        ["MEDIUM", "Halving the plastic strain amplitude raises life by a factor of about", ["3.2", "2", "1.5", "4"], "A", "2^(1/0.6).", "Coffin–Manson"],
        ["HARD", "σ_f′/E = 0.005, b = −0.1, ε_f′ = 0.5 and c = −0.6 give a transition life of", ["5000 cycles", "10 000 cycles", "1000 cycles", "500 cycles"], "A", "(2N)^0.5 = 100.", "Transition life"],
        ["HARD", "Under strain-controlled cycling, a cold-worked metal usually", ["cyclically softens", "cyclically hardens", "does not change", "becomes amorphous"], "A", "Dislocation rearrangement.", "Cyclic behaviour"],
      ],
    },
    "Fatigue crack growth: the Paris law": {
      lesson: [
        { id: "paris", type: "formula", label: "Paris law (region II)", expression: "da/dN = C(ΔK)^m,  ΔK = YΔσ√(πa)" },
        { id: "life", type: "formula", label: "Life for m ≠ 2", expression: "N = [a₀^(1 − m/2) − a_f^(1 − m/2)]/[C(YΔσ√π)^m (m/2 − 1)]" },
        { id: "reg", type: "text", heading: "Regions", body: "Region I near the threshold ΔK_th (no growth below it), region II stable power-law growth, region III fast growth as K_max approaches K_IC. The final crack size comes from K_IC." },
      ],
      mcqs: [
        ["EASY", "The Paris law describes", ["stable crack growth in region II", "crack initiation", "the threshold region only", "final fracture"], "A", "Power law.", "Regions"],
        ["EASY", "Below ΔK_th, fatigue cracks", ["do not grow significantly", "grow fastest", "always fracture", "close permanently"], "A", "Threshold.", "Regions"],
        ["MEDIUM", "C = 10⁻¹¹ (m/cycle, MPa√m) and m = 3 at ΔK = 20 MPa√m give da/dN of", ["8 × 10⁻⁸ m/cycle", "2 × 10⁻¹⁰ m/cycle", "8 × 10⁻⁵ m/cycle", "6 × 10⁻¹⁰ m/cycle"], "A", "10⁻¹¹ × 8000.", "Paris"],
        ["MEDIUM", "K_IC = 60 MPa√m at σ_max = 100 MPa (Y = 1) gives a final crack of about", ["115 mm", "36 mm", "11.5 mm", "360 mm"], "A", "(1/π)(0.6)² m.", "Final crack"],
        ["HARD", "With Δσ = 100 MPa growing from 1 mm to 10 mm, the life is about", ["7.8 × 10⁵ cycles", "7.8 × 10³ cycles", "3.9 × 10⁵ cycles", "1.6 × 10⁶ cycles"], "A", "2 × 21.6/(10⁻¹¹ × 177.2³).", "Life"],
        ["HARD", "Doubling Δσ with m = 3 changes the life by a factor of", ["1/8", "1/2", "1/4", "1/3"], "A", "N ∝ Δσ^(−m).", "Life"],
      ],
    },
  },

  "High Temperature Deformation": {
    "Creep mechanisms and deformation maps": {
      lesson: [
        { id: "stages", type: "text", heading: "Creep curve", body: "Primary (decreasing rate), secondary or steady state (minimum, constant rate) and tertiary (accelerating to rupture). Creep matters above about 0.4 T_m." },
        { id: "mech", type: "table", caption: "Mechanisms", headers: ["Mechanism", "Rate dependence"], rows: [["Dislocation (power-law) creep", "σⁿ, n ≈ 3–8"], ["Nabarro–Herring (lattice diffusion)", "σ/d²"], ["Coble (grain-boundary diffusion)", "σ/d³"], ["Grain-boundary sliding", "Accommodates diffusion creep"]] },
        { id: "map", type: "text", heading: "Deformation-mechanism maps", body: "Ashby maps plot σ/G against T/T_m and show which mechanism dominates. Coarse grains, or single-crystal turbine blades with no transverse boundaries, suppress diffusion creep and boundary sliding." },
      ],
      mcqs: [
        ["EASY", "The minimum creep rate occurs in", ["secondary (steady-state) creep", "primary creep", "tertiary creep", "elastic loading"], "A", "Balance of hardening and recovery.", "Creep curve"],
        ["EASY", "Creep becomes significant above about", ["0.4 T_m", "0.1 T_m", "0.9 T_m", "room temperature for all metals"], "A", "Thermally activated.", "Temperature"],
        ["MEDIUM", "Doubling the grain size changes the Coble creep rate by a factor of", ["1/8", "1/4", "1/2", "8"], "A", "∝ d⁻³.", "Diffusion creep"],
        ["MEDIUM", "Doubling the grain size changes the Nabarro–Herring rate by a factor of", ["1/4", "1/8", "1/2", "4"], "A", "∝ d⁻².", "Diffusion creep"],
        ["HARD", "For nickel (T_m = 1728 K), creep becomes important above about", ["690 K", "1728 K", "173 K", "1200 K"], "A", "0.4 × 1728.", "Temperature"],
        ["HARD", "Single-crystal turbine blades improve creep life mainly by", ["eliminating grain boundaries", "raising the modulus", "adding dislocations", "lowering density"], "A", "No boundary diffusion or sliding.", "Design"],
      ],
    },
    "Creep rate, stress exponent and rupture life": {
      lesson: [
        { id: "pl", type: "formula", label: "Power-law creep", expression: "ε̇ = Aσⁿ exp(−Q/RT);  n = Δln ε̇/Δln σ;  Q = R ln(ε̇₂/ε̇₁)/(1/T₁ − 1/T₂)" },
        { id: "lm", type: "formula", label: "Larson–Miller parameter", expression: "LMP = T(C + log t_r),  C ≈ 20, T in K, t_r in h" },
        { id: "mg", type: "formula", label: "Monkman–Grant relation", expression: "ε̇_min t_r = constant" },
      ],
      mcqs: [
        ["EASY", "Steady-state creep rate typically follows", ["a power law in stress and an Arrhenius law in temperature", "a linear law in temperature", "an exponential decay in stress", "no dependence on stress"], "A", "ε̇ = Aσⁿe^(−Q/RT).", "Power law"],
        ["EASY", "The Larson–Miller parameter combines", ["temperature and rupture time", "stress and strain", "grain size and hardness", "load and area"], "A", "Time–temperature trade.", "Larson–Miller"],
        ["MEDIUM", "Doubling stress from 50 to 100 MPa raises the rate from 10⁻⁸ to 3.2 × 10⁻⁷ s⁻¹, so n is", ["5", "4", "3.2", "32"], "A", "log 32/log 2.", "Stress exponent"],
        ["MEDIUM", "Rates of 10⁻⁸ at 900 K and 10⁻⁶ s⁻¹ at 1000 K give Q of about", ["345 kJ/mol", "38 kJ/mol", "172 kJ/mol", "690 kJ/mol"], "A", "R ln 100/(1.11 × 10⁻⁴).", "Activation energy"],
        ["HARD", "Rupture in 1000 h at 1000 K (C = 20) matches, at 1100 K, a life of about", ["8 h", "100 h", "0.8 h", "80 h"], "A", "log t = 23 000/1100 − 20.", "Larson–Miller"],
        ["HARD", "With ε̇_min t_r = 0.01, a minimum rate of 10⁻⁷ s⁻¹ gives a rupture life of about", ["28 h", "2.8 h", "280 h", "10 h"], "A", "10⁵ s.", "Monkman–Grant"],
      ],
    },
  },
};
