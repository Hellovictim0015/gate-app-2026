// PH · Measurements, Mathematical Physics, Classical Mechanics and Statistical Mechanics topics not shared with other
// branches: lessons and practice MCQs (original content). Keyed by subject, then topic, exactly as in
// db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const PH_MECHANICS: Record<string, Record<string, TopicContent>> = {
  "Measurements and Error Analysis": {
    "Units, dimensions and dimensional analysis": {
      lesson: [
        { id: "si", type: "text", heading: "SI units", body: "The seven SI base units are metre, kilogram, second, ampere, kelvin, mole and candela. Every physical quantity has dimensions in terms of M, L, T, I, Θ, N and J; equations must be dimensionally homogeneous." },
        { id: "dims", type: "table", caption: "Useful dimensions", headers: ["Quantity", "Dimensions"], rows: [["Force", "MLT⁻²"], ["Energy", "ML²T⁻²"], ["Planck constant h", "ML²T⁻¹"], ["Gravitational constant G", "M⁻¹L³T⁻²"], ["Pressure", "ML⁻¹T⁻²"]] },
        { id: "pi", type: "formula", label: "Buckingham π theorem", expression: "n variables with k independent dimensions form n − k dimensionless groups" },
      ],
      mcqs: [
        ["EASY", "The number of SI base units is", ["7", "5", "3", "10"], "A", "m, kg, s, A, K, mol, cd.", "SI"],
        ["EASY", "Planck's constant has the dimensions of", ["angular momentum", "energy", "force", "power"], "A", "ML²T⁻¹.", "Dimensions"],
        ["MEDIUM", "The dimensions of G are", ["M⁻¹L³T⁻²", "ML³T⁻²", "M⁻¹L²T⁻²", "MLT⁻²"], "A", "From F = Gm₁m₂/r².", "Dimensions"],
        ["MEDIUM", "If drag F depends on ρ, v and d only, dimensional analysis gives F ∝", ["ρv²d²", "ρvd", "ρv²d", "ρ²vd²"], "A", "Match M, L, T.", "Dimensional analysis"],
        ["HARD", "Five variables involving three independent dimensions form dimensionless groups numbering", ["2", "3", "5", "8"], "A", "5 − 3.", "Buckingham"],
        ["HARD", "The Planck length √(ħG/c³) is about", ["1.6 × 10⁻³⁵ m", "1.6 × 10⁻¹⁵ m", "1.6 × 10⁻²⁵ m", "1.6 × 10⁻⁴⁵ m"], "A", "Combine constants.", "Dimensional analysis"],
      ],
    },
    "Least count and significant figures": {
      lesson: [
        { id: "lc", type: "formula", label: "Least count", expression: "vernier: LC = 1 MSD − 1 VSD = MSD/n;  screw gauge: LC = pitch/number of circular divisions;  corrected reading = observed − zero error" },
        { id: "sf", type: "text", heading: "Significant figures", body: "Non-zero digits and zeros between them are significant; leading zeros are not; trailing zeros after a decimal point are. In multiplication and division keep the fewest significant figures of the data; in addition and subtraction keep the fewest decimal places." },
      ],
      mcqs: [
        ["EASY", "A vernier with 1 mm main-scale divisions and 10 vernier divisions has a least count of", ["0.1 mm", "1 mm", "0.01 mm", "0.5 mm"], "A", "1/10 mm.", "Least count"],
        ["EASY", "The number of significant figures in 0.00340 is", ["3", "5", "2", "6"], "A", "Leading zeros excluded.", "Significant figures"],
        ["MEDIUM", "A screw gauge with 0.5 mm pitch and 50 divisions has a least count of", ["0.01 mm", "0.1 mm", "0.05 mm", "0.001 mm"], "A", "0.5/50.", "Least count"],
        ["MEDIUM", "2.5 × 3.42 reported to correct significant figures is", ["8.6", "8.55", "8.550", "9"], "A", "Two s.f.", "Significant figures"],
        ["HARD", "12.11 + 0.3 reported correctly is", ["12.4", "12.41", "12", "12.410"], "A", "One decimal place.", "Significant figures"],
        ["HARD", "A screw gauge reads 5.32 mm with a positive zero error of 0.02 mm. The corrected reading is", ["5.30 mm", "5.34 mm", "5.32 mm", "5.12 mm"], "A", "Subtract zero error.", "Zero error"],
      ],
    },
    "Two-probe and four-probe resistance measurement": {
      lesson: [
        { id: "cmp", type: "text", heading: "Why four probes", body: "A two-probe measurement includes lead and contact resistances in series with the sample. The four-probe (Kelvin) method passes current through outer contacts and measures voltage with inner contacts that carry negligible current, removing those errors — essential for low resistances and semiconductors." },
        { id: "f", type: "formula", label: "Collinear four-point probe", expression: "thin film: sheet resistance R_s = (π/ln 2)(V/I) ≈ 4.532 V/I;  resistivity ρ = R_s t;  semi-infinite bulk: ρ = 2πs V/I (probe spacing s)" },
      ],
      mcqs: [
        ["EASY", "The four-probe method mainly eliminates", ["contact and lead resistance", "temperature effects", "the need for current", "sample thickness"], "A", "Separate voltage leads.", "Principle"],
        ["EASY", "In a four-probe setup, current flows through the", ["outer probes", "inner probes", "all probes equally", "no probes"], "A", "Inner probes sense voltage.", "Principle"],
        ["MEDIUM", "A 1 Ω sample with 2 Ω contact resistance at each of two contacts reads in two-probe mode", ["5 Ω", "1 Ω", "3 Ω", "2 Ω"], "A", "1 + 2 + 2.", "Two-probe error"],
        ["MEDIUM", "Sheet resistance is expressed in", ["Ω per square", "Ω·m", "S/m", "Ω/m"], "A", "Ω/□.", "Units"],
        ["HARD", "A thin film gives V/I = 10 Ω on a collinear four-point probe. Its sheet resistance is about", ["45.3 Ω/□", "10 Ω/□", "31.4 Ω/□", "6.9 Ω/□"], "A", "4.532 × 10.", "Sheet resistance"],
        ["HARD", "If that film is 200 nm thick, its resistivity is about", ["9.1 × 10⁻⁶ Ω·m", "9.1 × 10⁻⁸ Ω·m", "4.5 × 10⁻⁶ Ω·m", "2 × 10⁻⁶ Ω·m"], "A", "45.3 × 2 × 10⁻⁷.", "Resistivity"],
      ],
    },
    "DC power supply design": {
      lesson: [
        { id: "blk", type: "text", heading: "Blocks", body: "A linear DC supply has a transformer, a rectifier (half-wave, centre-tap or bridge), a reservoir capacitor filter and a regulator (Zener shunt, linear IC such as 78xx, or a switching regulator). The rectifier diodes must withstand the peak inverse voltage." },
        { id: "f", type: "formula", label: "Design relations", expression: "peak V_m = √2 V_rms − diode drops;  ripple ΔV ≈ I/(fC) half-wave, I/(2fC) full-wave;  linear regulator efficiency ≈ V_out/V_in" },
        { id: "tip", type: "callout", variant: "tip", body: "A 7805 needs about 2 V of headroom, so its input must stay above about 7 V including ripple troughs." },
      ],
      mcqs: [
        ["EASY", "The capacitor after a rectifier serves to", ["reduce ripple", "raise the frequency", "isolate the mains", "regulate current"], "A", "Reservoir.", "Filtering"],
        ["EASY", "A full-wave rectifier on 50 Hz mains produces ripple at", ["100 Hz", "50 Hz", "25 Hz", "200 Hz"], "A", "Two pulses per cycle.", "Rectifiers"],
        ["MEDIUM", "A 7805 regulator typically needs a minimum input of about", ["7 V", "5 V", "12 V", "3.3 V"], "A", "Dropout ≈ 2 V.", "Regulators"],
        ["MEDIUM", "A linear regulator producing 5 V from 12 V has an efficiency of about", ["42%", "58%", "100%", "24%"], "A", "5/12.", "Efficiency"],
        ["HARD", "A full-wave supply delivering 0.5 A on 50 Hz mains with C = 2200 µF has ripple of about", ["2.3 V", "4.5 V", "0.23 V", "1.1 V"], "A", "0.5/(100 × 2.2 × 10⁻³).", "Ripple"],
        ["HARD", "A 12 V rms secondary with a bridge rectifier (two 0.7 V drops) gives a peak of about", ["15.6 V", "17.0 V", "12 V", "16.3 V"], "A", "16.97 − 1.4.", "Rectifiers"],
      ],
    },
    "Lock-in amplifiers": {
      lesson: [
        { id: "prin", type: "text", heading: "Phase-sensitive detection", body: "A lock-in amplifier multiplies the input by a reference at the modulation frequency and low-pass filters the product, giving a DC output proportional to the in-phase signal amplitude. Noise at other frequencies averages out, so tiny signals buried in noise can be measured. Modulating the experiment (e.g. with a chopper) moves the signal away from 1/f noise." },
        { id: "f", type: "formula", label: "Outputs", expression: "X = A cos φ, Y = A sin φ;  R = √(X² + Y²), θ = tan⁻¹(Y/X);  equivalent noise bandwidth for one RC stage = 1/(4τ)" },
      ],
      mcqs: [
        ["EASY", "A lock-in amplifier detects signals at", ["the reference frequency", "all frequencies equally", "DC only", "the mains frequency"], "A", "Phase-sensitive.", "Principle"],
        ["EASY", "Optical experiments often use a chopper with a lock-in to", ["modulate the signal away from low-frequency noise", "heat the sample", "increase light intensity", "remove the need for a detector"], "A", "Avoid 1/f noise.", "Principle"],
        ["MEDIUM", "A single-phase lock-in reading a signal with 60° phase offset shows", ["half the amplitude", "the full amplitude", "zero", "twice the amplitude"], "A", "cos 60°.", "Phase"],
        ["MEDIUM", "Lengthening the time constant τ makes the noise bandwidth", ["narrower", "wider", "unchanged", "infinite"], "A", "ENBW = 1/(4τ).", "Bandwidth"],
        ["HARD", "With X = 3 µV and Y = 4 µV, the signal magnitude and phase are", ["5 µV, 53°", "7 µV, 37°", "5 µV, 37°", "1 µV, 53°"], "A", "R = 5, tan⁻¹(4/3).", "Outputs"],
        ["HARD", "With τ = 1 s (ENBW 0.25 Hz) and input noise 10 nV/√Hz, the output noise is about", ["5 nV", "10 nV", "2.5 nV", "40 nV"], "A", "10 × √0.25.", "Noise"],
      ],
    },
  },

  "Mathematical Physics": {
    "Tensors: covariant and contravariant components": {
      lesson: [
        { id: "tr", type: "formula", label: "Transformation laws", expression: "contravariant A′ⁱ = (∂x′ⁱ/∂xʲ)Aʲ;  covariant A′ᵢ = (∂xʲ/∂x′ⁱ)Aⱼ;  mixed tensors transform with one factor per index" },
        { id: "ops", type: "text", heading: "Operations", body: "The metric tensor gᵢⱼ lowers indices (gⁱʲ raises them). Contracting an upper with a lower index reduces rank by 2. A rank-r tensor in n dimensions has nʳ components; a rank-2 tensor splits into symmetric (n(n + 1)/2 components) and antisymmetric (n(n − 1)/2) parts. Examples: inertia, stress and the electromagnetic field tensor." },
        { id: "id", type: "formula", label: "Identities", expression: "δᵢᵢ = n;  ε_ijk ε_ijk = 6 (3D);  ε_ijk ε_imn = δ_jm δ_kn − δ_jn δ_km" },
      ],
      mcqs: [
        ["EASY", "Contracting a pair of indices reduces the rank of a tensor by", ["2", "1", "3", "0"], "A", "One upper and one lower.", "Operations"],
        ["EASY", "The metric tensor is used to", ["raise and lower indices", "differentiate tensors", "rotate axes only", "compute determinants only"], "A", "Index gymnastics.", "Metric"],
        ["MEDIUM", "A rank-3 tensor in 4 dimensions has components numbering", ["64", "12", "81", "16"], "A", "4³.", "Components"],
        ["MEDIUM", "In 3D, a symmetric rank-2 tensor has independent components numbering", ["6", "9", "3", "4"], "A", "n(n + 1)/2.", "Components"],
        ["HARD", "In 3D, δᵢᵢ equals", ["3", "1", "9", "0"], "A", "Trace of identity.", "Identities"],
        ["HARD", "In 3D, ε_ijk ε_ijk equals", ["6", "3", "9", "27"], "A", "Six non-zero terms.", "Identities"],
      ],
    },
  },

  "Classical Mechanics": {
    "D'Alembert's principle and Lagrange's equations": {
      lesson: [
        { id: "da", type: "text", heading: "D'Alembert's principle", body: "Treating −mẍ as an inertial force turns dynamics into statics: the virtual work of applied forces plus inertial forces vanishes for virtual displacements consistent with ideal constraints. With generalised coordinates qᵢ this yields Lagrange's equations." },
        { id: "le", type: "formula", label: "Lagrange's equations", expression: "L = T − V;  d/dt(∂L/∂q̇ᵢ) − ∂L/∂qᵢ = 0;  degrees of freedom = 3N − (number of holonomic constraints)" },
        { id: "ex", type: "table", caption: "Examples", headers: ["System", "Result"], rows: [["Simple pendulum", "θ̈ + (g/l) sin θ = 0"], ["Atwood machine", "a = (m₁ − m₂)g/(m₁ + m₂)"], ["Particle on a sphere", "2 degrees of freedom"], ["Free rigid body", "6 degrees of freedom"]] },
      ],
      mcqs: [
        ["EASY", "The Lagrangian is", ["T − V", "T + V", "V − T", "TV"], "A", "Definition.", "Lagrangian"],
        ["EASY", "A free rigid body has degrees of freedom numbering", ["6", "3", "9", "12"], "A", "3 translation + 3 rotation.", "Degrees of freedom"],
        ["MEDIUM", "A particle constrained to the surface of a sphere has degrees of freedom numbering", ["2", "3", "1", "0"], "A", "θ and φ.", "Degrees of freedom"],
        ["MEDIUM", "Two particles joined by a rigid massless rod have degrees of freedom numbering", ["5", "6", "4", "3"], "A", "6 − 1.", "Degrees of freedom"],
        ["HARD", "An Atwood machine with 3 kg and 1 kg masses accelerates at about", ["4.9 m/s²", "9.8 m/s²", "2.45 m/s²", "7.4 m/s²"], "A", "2g/4.", "Applications"],
        ["HARD", "For a simple pendulum, Lagrange's equation gives", ["θ̈ + (g/l) sin θ = 0", "θ̈ − (g/l) θ = 0", "θ̇ = g/l", "θ̈ + gl sin θ = 0"], "A", "L = ½ml²θ̇² + mgl cos θ.", "Applications"],
      ],
    },
    "Hamilton's principle and the calculus of variations": {
      lesson: [
        { id: "hp", type: "text", heading: "Hamilton's principle", body: "The actual motion makes the action S = ∫L dt stationary among paths with fixed endpoints; stationarity is equivalent to Lagrange's equations." },
        { id: "el", type: "formula", label: "Euler–Lagrange equation", expression: "J = ∫ f(x, y, y′) dx stationary ⇒ ∂f/∂y − d/dx(∂f/∂y′) = 0;  if f has no explicit x: f − y′∂f/∂y′ = constant (Beltrami)" },
        { id: "ex", type: "table", caption: "Classic problems", headers: ["Problem", "Solution"], rows: [["Shortest path in a plane", "Straight line"], ["Brachistochrone", "Cycloid"], ["Minimal surface of revolution", "Catenary"], ["Fermat's principle", "Laws of reflection and refraction"]] },
      ],
      mcqs: [
        ["EASY", "Hamilton's principle states that the action is", ["stationary", "always zero", "maximised always", "equal to energy"], "A", "δS = 0.", "Principle"],
        ["EASY", "The curve of fastest descent under gravity is the", ["cycloid", "straight line", "parabola", "catenary"], "A", "Brachistochrone.", "Classic problems"],
        ["MEDIUM", "For f = y′², the Euler–Lagrange equation gives", ["y″ = 0", "y′ = 0", "y = 0", "y″ = y"], "A", "Straight line.", "Euler–Lagrange"],
        ["MEDIUM", "The surface of revolution of minimum area between two rings is generated by a", ["catenary", "circle", "cycloid", "parabola"], "A", "Soap film.", "Classic problems"],
        ["HARD", "When f does not depend explicitly on x, a first integral is", ["f − y′∂f/∂y′ = constant", "∂f/∂y = 0", "y′ = constant always", "f = 0"], "A", "Beltrami identity.", "Euler–Lagrange"],
        ["HARD", "Snell's law can be derived from", ["Fermat's principle of least time", "Newton's third law", "Hooke's law", "Gauss's law"], "A", "Variational optics.", "Classic problems"],
      ],
    },
    "Symmetries and conservation laws": {
      lesson: [
        { id: "cyc", type: "formula", label: "Cyclic coordinates", expression: "if L does not depend on q, then p = ∂L/∂q̇ is conserved" },
        { id: "noe", type: "table", caption: "Noether's theorem", headers: ["Symmetry", "Conserved quantity"], rows: [["Time translation", "Energy (Hamiltonian)"], ["Space translation", "Linear momentum"], ["Rotation", "Angular momentum"]] },
        { id: "ex", type: "callout", variant: "note", body: "For a central force, φ is cyclic and L_z = mr²φ̇ is conserved. A particle with potential V(y) only conserves p_x. In a magnetic field the conserved momentum is the canonical momentum p = mv + qA." },
      ],
      mcqs: [
        ["EASY", "Invariance under time translation implies conservation of", ["energy", "linear momentum", "angular momentum", "charge"], "A", "Noether.", "Noether"],
        ["EASY", "A coordinate absent from the Lagrangian is called", ["cyclic", "holonomic", "canonical", "rheonomic"], "A", "Ignorable.", "Cyclic coordinates"],
        ["MEDIUM", "For a central force, the conserved quantity from rotational symmetry is", ["angular momentum mr²φ̇", "linear momentum", "radial velocity", "kinetic energy only"], "A", "φ cyclic.", "Central forces"],
        ["MEDIUM", "A particle moving in a potential V(y) conserves", ["p_x and p_z", "p_y", "all momentum components", "nothing"], "A", "x and z cyclic.", "Cyclic coordinates"],
        ["HARD", "For a charged particle in a uniform magnetic field with A depending only on y, the conserved momentum along x is", ["mẋ + qA_x", "mẋ", "qA_x", "mẏ"], "A", "Canonical momentum.", "Electromagnetism"],
        ["HARD", "Rotational symmetry about z only gives conservation of", ["L_z", "L_x and L_y", "total linear momentum", "energy only"], "A", "One rotation axis.", "Noether"],
      ],
    },
    "Central forces and the Kepler problem": {
      lesson: [
        { id: "red", type: "formula", label: "Reduction", expression: "reduced mass µ = m₁m₂/(m₁ + m₂);  V_eff(r) = V(r) + l²/(2µr²)" },
        { id: "kep", type: "formula", label: "Kepler problem", expression: "orbit r = p/(1 + e cos θ);  E = −GMm/(2a);  T² = 4π²a³/(GM);  areal speed dA/dt = l/(2µ)" },
        { id: "txt", type: "text", heading: "Orbits", body: "e = 0 circle, 0 < e < 1 ellipse (E < 0), e = 1 parabola (E = 0), e > 1 hyperbola. Circular speed √(GM/r); escape speed √(2GM/R) (11.2 km/s for Earth). For bound inverse-square orbits, the virial theorem gives ⟨T⟩ = −⟨V⟩/2." },
      ],
      mcqs: [
        ["EASY", "Kepler's second law reflects conservation of", ["angular momentum", "energy", "linear momentum", "mass"], "A", "Equal areas.", "Kepler"],
        ["EASY", "The reduced mass of two equal masses m is", ["m/2", "2m", "m", "m²"], "A", "m²/2m.", "Reduction"],
        ["MEDIUM", "An orbit with negative total energy in an inverse-square field is", ["an ellipse (or circle)", "a parabola", "a hyperbola", "a straight line"], "A", "Bound.", "Orbits"],
        ["MEDIUM", "Escape speed exceeds circular orbital speed at the same radius by a factor of", ["√2", "2", "1/√2", "4"], "A", "√(2GM/r)/√(GM/r).", "Orbits"],
        ["HARD", "A planet with semi-major axis 4 AU around the Sun has a period of", ["8 years", "4 years", "16 years", "2 years"], "A", "T² = a³.", "Kepler"],
        ["HARD", "By the virial theorem for a bound inverse-square orbit, ⟨T⟩ equals", ["−⟨V⟩/2", "−⟨V⟩", "⟨V⟩", "2⟨V⟩"], "A", "Power-law potentials.", "Virial"],
      ],
    },
    "Small oscillations and normal modes": {
      lesson: [
        { id: "m", type: "formula", label: "Method", expression: "expand about equilibrium: T = ½ q̇ᵀTq̇, V = ½ qᵀVq;  normal frequencies from det(V − ω²T) = 0;  number of modes = degrees of freedom" },
        { id: "ex", type: "table", caption: "Examples", headers: ["System", "Normal frequencies"], rows: [["Two masses m between three springs k (wall–m–m–wall)", "√(k/m), √(3k/m)"], ["Two pendulums coupled by a spring k", "√(g/l), √(g/l + 2k/m)"], ["Linear triatomic O–C–O (stretching)", "√(k/m_O), √((k/m_O)(1 + 2m_O/m_C))"]] },
        { id: "beat", type: "callout", variant: "note", body: "Exciting one coupled pendulum transfers energy back and forth at the beat frequency equal to the difference of the normal-mode frequencies." },
      ],
      mcqs: [
        ["EASY", "The number of normal modes equals the number of", ["degrees of freedom", "springs", "masses squared", "constraints"], "A", "Eigenvalue problem.", "Method"],
        ["EASY", "In the in-phase mode of two identical spring-coupled pendulums, the coupling spring is", ["unstretched", "maximally stretched", "compressed only", "removed"], "A", "Frequency √(g/l).", "Coupled pendulums"],
        ["MEDIUM", "For wall–m–m–wall with three identical springs k, the normal frequencies are", ["√(k/m) and √(3k/m)", "√(k/m) and √(2k/m)", "√(2k/m) and √(3k/m)", "√(k/2m) and √(k/m)"], "A", "In-phase and out-of-phase.", "Examples"],
        ["MEDIUM", "Energy transfer between coupled pendulums occurs at the", ["beat frequency", "sum frequency", "zero frequency", "mean frequency only"], "A", "Difference of modes.", "Beats"],
        ["HARD", "For CO₂ (O = 16, C = 12), the asymmetric-to-symmetric stretch frequency ratio is about", ["1.91", "1.41", "1.73", "2.00"], "A", "√(1 + 32/12).", "Molecules"],
        ["HARD", "The ratio of the two normal frequencies for wall–m–m–wall is", ["√3", "√2", "2", "3"], "A", "√(3k/m)/√(k/m).", "Examples"],
      ],
    },
    "Rigid body dynamics and Euler angles": {
      lesson: [
        { id: "it", type: "formula", label: "Inertia tensor", expression: "I_ij = Σ m(r²δ_ij − x_i x_j);  L = Iω;  T = ½ωᵀIω;  parallel axis: I = I_cm + Md²" },
        { id: "mom", type: "table", caption: "Moments of inertia", headers: ["Body", "Axis", "I"], rows: [["Solid sphere", "Diameter", "(2/5)MR²"], ["Thin hoop", "Symmetry axis", "MR²"], ["Disc", "Symmetry axis", "(1/2)MR²"], ["Rod", "Centre, ⊥", "ML²/12"], ["Rod", "End, ⊥", "ML²/3"]] },
        { id: "eu", type: "text", heading: "Euler angles and the free symmetric top", body: "Rotations are orthogonal transformations (det +1) parametrised by Euler angles (φ, θ, ψ). For a torque-free symmetric top (I₁ = I₂), ω precesses about the body symmetry axis at Ω = ω₃(I₃ − I₁)/I₁; Euler predicted Earth's free wobble this way." },
      ],
      mcqs: [
        ["EASY", "The moment of inertia of a solid sphere about a diameter is", ["(2/5)MR²", "(1/2)MR²", "MR²", "(2/3)MR²"], "A", "Standard.", "Moments"],
        ["EASY", "Rotation matrices are orthogonal with determinant", ["+1", "−1", "0", "2"], "A", "Proper rotations.", "Transformations"],
        ["MEDIUM", "A rod of mass M and length L about an end has I =", ["ML²/3", "ML²/12", "ML²", "ML²/2"], "A", "Parallel axis.", "Moments"],
        ["MEDIUM", "The number of Euler angles needed to specify orientation is", ["3", "2", "4", "6"], "A", "φ, θ, ψ.", "Euler angles"],
        ["HARD", "A 2 kg solid sphere of radius 0.1 m has I about a diameter of", ["0.008 kg·m²", "0.02 kg·m²", "0.004 kg·m²", "0.08 kg·m²"], "A", "0.4 × 2 × 0.01.", "Moments"],
        ["HARD", "For a flat disc (I₃ = 2I₁) spinning freely, the body-frame precession rate equals", ["ω₃", "2ω₃", "ω₃/2", "0"], "A", "(I₃ − I₁)/I₁ = 1.", "Free top"],
      ],
    },
    "Hamilton's equations": {
      lesson: [
        { id: "h", type: "formula", label: "Hamiltonian mechanics", expression: "H = Σpq̇ − L;  q̇ = ∂H/∂p, ṗ = −∂H/∂q;  2n first-order equations for n degrees of freedom" },
        { id: "txt", type: "text", heading: "Meaning", body: "For time-independent constraints and velocity-independent potentials, H = T + V is the energy. Phase-space volume is conserved (Liouville's theorem). For a charged particle, H = (p − qA)²/(2m) + qφ." },
        { id: "ho", type: "formula", label: "Harmonic oscillator", expression: "H = p²/(2m) + ½mω²x²;  phase-space orbit is an ellipse of area 2πE/ω" },
      ],
      mcqs: [
        ["EASY", "Hamilton's equations give for q̇", ["∂H/∂p", "−∂H/∂q", "∂L/∂q", "p/H"], "A", "Canonical equations.", "Equations"],
        ["EASY", "For n degrees of freedom, Hamilton's formulation has first-order equations numbering", ["2n", "n", "n²", "3n"], "A", "q and p.", "Equations"],
        ["MEDIUM", "For H = p²/2m + mgx, ṗ equals", ["−mg", "p/m", "mg", "0"], "A", "−∂H/∂x.", "Equations"],
        ["MEDIUM", "Liouville's theorem states that phase-space volume is", ["conserved", "always increasing", "always decreasing", "quantised"], "A", "Incompressible flow.", "Liouville"],
        ["HARD", "An oscillator with E = 1 J and ω = 2 rad/s encloses a phase-space area of", ["π J·s", "2π J·s", "π/2 J·s", "4π J·s"], "A", "2πE/ω.", "Phase space"],
        ["HARD", "For a charged particle, the Hamiltonian kinetic term is", ["(p − qA)²/(2m)", "p²/(2m) + qA", "(p + qφ)²/(2m)", "p·A/m"], "A", "Minimal coupling.", "Electromagnetism"],
      ],
    },
    "Canonical transformations and Poisson brackets": {
      lesson: [
        { id: "pb", type: "formula", label: "Poisson bracket", expression: "{f, g} = Σ(∂f/∂qᵢ ∂g/∂pᵢ − ∂f/∂pᵢ ∂g/∂qᵢ);  {q, p} = 1;  df/dt = {f, H} + ∂f/∂t" },
        { id: "can", type: "text", heading: "Canonical transformations", body: "A transformation (q, p) → (Q, P) is canonical if it preserves Hamilton's equations, equivalently {Q, P} = 1. Generating functions F₁(q, Q, t), …, F₄ produce them. Examples: Q = p, P = −q; Q = q², P = p/(2q). Action–angle variables make H depend only on the actions." },
        { id: "ang", type: "callout", variant: "note", body: "Angular momentum components satisfy {L_x, L_y} = L_z (cyclic), mirroring the quantum commutators." },
      ],
      mcqs: [
        ["EASY", "The fundamental Poisson bracket {q, p} equals", ["1", "0", "−1", "iħ"], "A", "Canonical pair.", "Brackets"],
        ["EASY", "A quantity with no explicit time dependence is conserved iff its bracket with H is", ["zero", "one", "H", "negative"], "A", "df/dt = {f, H}.", "Conservation"],
        ["MEDIUM", "{L_x, L_y} equals", ["L_z", "0", "−L_z", "L²"], "A", "Cyclic relation.", "Angular momentum"],
        ["MEDIUM", "The transformation Q = p, P = −q is", ["canonical", "not canonical", "the identity", "time-dependent"], "A", "{Q, P} = 1.", "Canonical"],
        ["HARD", "{x, p_x²} equals", ["2p_x", "p_x", "0", "2x"], "A", "∂x/∂x · 2p_x.", "Brackets"],
        ["HARD", "{L_z, x} with L_z = xp_y − yp_x equals", ["y", "−y", "x", "0"], "A", "−(∂L_z/∂p_x)(∂x/∂x) = y.", "Brackets"],
      ],
    },
    "Special relativity: Lorentz transformations": {
      lesson: [
        { id: "lt", type: "formula", label: "Lorentz transformation", expression: "x′ = γ(x − vt), t′ = γ(t − vx/c²);  γ = 1/√(1 − v²/c²);  interval s² = c²t² − x² is invariant" },
        { id: "eff", type: "table", caption: "Effects", headers: ["Effect", "Formula"], rows: [["Time dilation", "Δt = γΔτ"], ["Length contraction", "L = L₀/γ"], ["Velocity addition", "u = (u′ + v)/(1 + u′v/c²)"], ["Relativity of simultaneity", "Δt′ = −γvΔx/c² for Δt = 0"]] },
      ],
      mcqs: [
        ["EASY", "Moving clocks run", ["slow", "fast", "at the same rate", "backwards"], "A", "Time dilation.", "Effects"],
        ["EASY", "The quantity invariant under Lorentz transformations is the", ["spacetime interval", "time interval", "length", "velocity of the frame"], "A", "c²t² − x².", "Invariants"],
        ["MEDIUM", "At v = 0.6c, γ equals", ["1.25", "1.67", "0.8", "1.6"], "A", "1/0.8.", "Lorentz factor"],
        ["MEDIUM", "A 10 m rod moving at 0.8c along its length measures", ["6 m", "8 m", "10 m", "16.7 m"], "A", "γ = 5/3.", "Length contraction"],
        ["HARD", "Two objects each moving at 0.5c towards each other have a relative speed of", ["0.8c", "c", "0.5c", "0.75c"], "A", "1/(1 + 0.25).", "Velocity addition"],
        ["HARD", "A muon with proper lifetime 2.2 µs moving at γ = 10 lives in the lab about", ["22 µs", "2.2 µs", "0.22 µs", "220 µs"], "A", "γτ.", "Time dilation"],
      ],
    },
    "Relativistic kinematics and mass–energy equivalence": {
      lesson: [
        { id: "f", type: "formula", label: "Energy and momentum", expression: "E = γmc², p = γmv, E² = (pc)² + (mc²)²;  kinetic energy K = (γ − 1)mc²;  photons E = pc" },
        { id: "use", type: "text", heading: "Uses", body: "Four-momentum is conserved in collisions and decays and its square is invariant, which gives thresholds and decay kinematics. Mass defects of nuclei release binding energy E = Δmc². The relativistic Doppler factor is √((1 + β)/(1 − β)) for approach." },
      ],
      mcqs: [
        ["EASY", "The rest energy of an electron is about", ["0.511 MeV", "938 MeV", "1 eV", "13.6 eV"], "A", "mₑc².", "Rest energy"],
        ["EASY", "For a photon, E equals", ["pc", "mc²γ with m ≠ 0", "½pc", "p²/2m"], "A", "Massless.", "Photons"],
        ["MEDIUM", "A proton with kinetic energy equal to its rest energy (938 MeV) has speed", ["0.866c", "0.5c", "0.707c", "0.99c"], "A", "γ = 2.", "Kinematics"],
        ["MEDIUM", "Converting 1 g of mass entirely to energy releases about", ["9 × 10¹³ J", "9 × 10¹⁶ J", "3 × 10⁸ J", "9 × 10¹⁰ J"], "A", "10⁻³ × 9 × 10¹⁶.", "Mass–energy"],
        ["HARD", "An electron with kinetic energy 1 MeV has momentum pc of about", ["1.42 MeV", "1.51 MeV", "1.00 MeV", "0.51 MeV"], "A", "√(1.511² − 0.511²).", "Kinematics"],
        ["HARD", "A source approaching at 0.6c has its frequency multiplied by", ["2", "1.25", "1.6", "0.5"], "A", "√(1.6/0.4).", "Doppler"],
      ],
    },
  },

  "Thermodynamics and Statistical Mechanics": {
    "Microstates, macrostates and phase space": {
      lesson: [
        { id: "def", type: "text", heading: "Counting states", body: "A macrostate (N, V, E, …) can be realised by Ω microstates. Classically, a microstate is a point in 6N-dimensional phase space, and each quantum state occupies a cell of volume h³ per particle. The equilibrium macrostate is the one with the most microstates." },
        { id: "s", type: "formula", label: "Boltzmann entropy", expression: "S = k ln Ω;  N two-state systems: Ω(n) = C(N, n), total 2ᴺ;  isothermal doubling of volume: ΔS = Nk ln 2" },
      ],
      mcqs: [
        ["EASY", "Boltzmann's entropy formula is", ["S = k ln Ω", "S = kΩ", "S = Ω/k", "S = ln(kΩ)"], "A", "Statistical entropy.", "Entropy"],
        ["EASY", "Phase space for N particles in 3D has dimensions numbering", ["6N", "3N", "N", "2N"], "A", "Positions and momenta.", "Phase space"],
        ["MEDIUM", "Four coins have microstates with exactly two heads numbering", ["6", "4", "2", "16"], "A", "C(4, 2).", "Counting"],
        ["MEDIUM", "The entropy of the macrostate 'all 100 coins heads' is", ["0", "100k ln 2", "k", "k ln 100"], "A", "Ω = 1.", "Counting"],
        ["HARD", "Doubling the volume of one mole of ideal gas isothermally raises its entropy by about", ["5.76 J/K", "8.31 J/K", "2.88 J/K", "11.5 J/K"], "A", "R ln 2.", "Entropy"],
        ["HARD", "Doubling Ω for a system changes S by", ["k ln 2", "2S", "S/2", "k"], "A", "Logarithm.", "Entropy"],
      ],
    },
    "Microcanonical, canonical and grand canonical ensembles": {
      lesson: [
        { id: "tab", type: "table", caption: "Ensembles", headers: ["Ensemble", "Fixed", "Probability"], rows: [["Microcanonical", "N, V, E", "All accessible states equally likely"], ["Canonical", "N, V, T", "pᵢ = e^(−βEᵢ)/Z"], ["Grand canonical", "µ, V, T", "pᵢ ∝ e^(−β(Eᵢ − µNᵢ))"]] },
        { id: "fl", type: "formula", label: "Fluctuations", expression: "⟨(ΔE)²⟩ = kT²C_V in the canonical ensemble;  relative fluctuation ~ 1/√N, so ensembles agree in the thermodynamic limit" },
      ],
      mcqs: [
        ["EASY", "The canonical ensemble keeps fixed", ["N, V and T", "N, V and E", "µ, V and T", "P, T and N"], "A", "System in a heat bath.", "Ensembles"],
        ["EASY", "Particle-number fluctuations are allowed in the", ["grand canonical ensemble", "canonical ensemble", "microcanonical ensemble", "no ensemble"], "A", "Exchanges particles.", "Ensembles"],
        ["MEDIUM", "For a two-level system (0, ε) at kT = ε, the probability of the upper level is about", ["0.27", "0.50", "0.37", "0.73"], "A", "1/(1 + e).", "Canonical"],
        ["MEDIUM", "Energy fluctuations in the canonical ensemble are related to the", ["heat capacity", "pressure", "chemical potential", "volume"], "A", "kT²C_V.", "Fluctuations"],
        ["HARD", "For N = 10²⁰ particles, relative energy fluctuations are of order", ["10⁻¹⁰", "10⁻²⁰", "10⁻⁵", "1"], "A", "1/√N.", "Fluctuations"],
        ["HARD", "The ratio of populations of two levels ε apart at kT = ε is", ["e⁻¹", "1/2", "e", "1"], "A", "Boltzmann factor.", "Canonical"],
      ],
    },
    "Partition function and thermodynamic quantities": {
      lesson: [
        { id: "z", type: "formula", label: "From Z to thermodynamics", expression: "Z = Σe^(−βEᵢ);  F = −kT ln Z;  U = −∂ln Z/∂β;  S = (U − F)/T;  P = −(∂F/∂V)_T;  C_V = ∂U/∂T" },
        { id: "comb", type: "text", heading: "Combining systems", body: "For N independent distinguishable particles Z = zᴺ; for indistinguishable ones Z = zᴺ/N!. Equipartition gives ½kT per quadratic degree of freedom classically, so a diatomic ideal gas near room temperature has C_V = (5/2)R." },
      ],
      mcqs: [
        ["EASY", "The Helmholtz free energy is related to Z by", ["F = −kT ln Z", "F = kT Z", "F = ln Z", "F = −Z/kT"], "A", "Bridge equation.", "Relations"],
        ["EASY", "Each quadratic degree of freedom contributes, classically, an average energy of", ["½kT", "kT", "3/2 kT", "2kT"], "A", "Equipartition.", "Equipartition"],
        ["MEDIUM", "The molar C_V of a diatomic ideal gas near room temperature is about", ["20.8 J/mol·K", "12.5 J/mol·K", "29.1 J/mol·K", "8.3 J/mol·K"], "A", "(5/2)R.", "Equipartition"],
        ["MEDIUM", "For N indistinguishable independent particles, Z equals", ["zᴺ/N!", "zᴺ", "Nz", "z/N!"], "A", "Gibbs factor.", "Combining"],
        ["HARD", "For a two-level system (0, ε) at kT = ε, the mean energy is about", ["0.27ε", "0.5ε", "0.37ε", "0.73ε"], "A", "εe⁻¹/(1 + e⁻¹).", "Two-level"],
        ["HARD", "The mean energy is obtained from Z as", ["−∂ln Z/∂β", "∂Z/∂T", "−kT ln Z", "Z/β"], "A", "Derivative of log.", "Relations"],
      ],
    },
    "Maxwell–Boltzmann, Fermi–Dirac and Bose–Einstein statistics": {
      lesson: [
        { id: "occ", type: "formula", label: "Mean occupancy", expression: "n(ε) = 1/(e^((ε − µ)/kT) + a);  a = +1 Fermi–Dirac, −1 Bose–Einstein, 0 Maxwell–Boltzmann" },
        { id: "txt", type: "text", heading: "When each applies", body: "Fermions (half-integer spin) obey FD with at most one particle per state; bosons (integer spin) obey BE; MB is the classical limit when e^((ε − µ)/kT) ≫ 1, i.e. low density or high temperature. Photons and phonons are bosons with µ = 0." },
      ],
      mcqs: [
        ["EASY", "Electrons obey", ["Fermi–Dirac statistics", "Bose–Einstein statistics", "Maxwell–Boltzmann only", "no statistics"], "A", "Spin ½.", "Particles"],
        ["EASY", "The chemical potential of photons is", ["0", "kT", "negative infinity", "hν"], "A", "Number not conserved.", "Photons"],
        ["MEDIUM", "At ε = µ, the Fermi–Dirac occupancy is", ["1/2", "1", "0", "1/e"], "A", "1/(1 + 1).", "Fermi–Dirac"],
        ["MEDIUM", "All three statistics agree when", ["e^((ε − µ)/kT) ≫ 1", "T → 0", "density is very high", "ε = µ"], "A", "Classical limit.", "Limits"],
        ["HARD", "At ε − µ = kT, the Bose–Einstein occupancy is about", ["0.58", "0.27", "0.37", "1.00"], "A", "1/(e − 1).", "Bose–Einstein"],
        ["HARD", "At ε − µ = kT, the Fermi–Dirac occupancy is about", ["0.27", "0.58", "0.37", "0.50"], "A", "1/(e + 1).", "Fermi–Dirac"],
      ],
    },
    "Degenerate Fermi gas": {
      lesson: [
        { id: "ef", type: "formula", label: "Fermi energy", expression: "E_F = (ħ²/2m)(3π²n)^(2/3);  T_F = E_F/k;  mean energy at T = 0 is (3/5)E_F;  density of states g(E) ∝ √E" },
        { id: "txt", type: "text", heading: "Consequences", body: "At T ≪ T_F only electrons within ~kT of E_F can be excited, so the electronic heat capacity C = (π²/2)Nk(T/T_F) is small and linear in T. Degeneracy pressure, independent of temperature, supports white dwarfs and neutron stars." },
      ],
      mcqs: [
        ["EASY", "At absolute zero, a Fermi gas fills states up to the", ["Fermi energy", "ground state only", "infinite energy", "thermal energy kT"], "A", "Pauli exclusion.", "Fermi energy"],
        ["EASY", "White dwarfs are supported against gravity by", ["electron degeneracy pressure", "radiation pressure", "nuclear fusion", "magnetic fields"], "A", "Pauli principle.", "Applications"],
        ["MEDIUM", "The electronic heat capacity of a metal at low T is proportional to", ["T", "T³", "constant", "1/T"], "A", "Sommerfeld.", "Heat capacity"],
        ["MEDIUM", "The mean energy of a free-electron gas at T = 0 is", ["(3/5)E_F", "E_F", "(1/2)E_F", "(3/2)kT"], "A", "Average over √E.", "Fermi energy"],
        ["HARD", "Copper (n = 8.5 × 10²⁸ m⁻³) has a Fermi energy of about", ["7.0 eV", "0.7 eV", "70 eV", "3.5 eV"], "A", "(ħ²/2m)(3π²n)^(2/3).", "Fermi energy"],
        ["HARD", "Its Fermi temperature is about", ["8 × 10⁴ K", "8 × 10² K", "8 × 10⁶ K", "300 K"], "A", "E_F/k.", "Fermi energy"],
      ],
    },
    "Black-body radiation and Planck's law": {
      lesson: [
        { id: "pl", type: "formula", label: "Planck's law", expression: "u(ν) dν = (8πhν³/c³) dν/(e^(hν/kT) − 1);  low-frequency limit gives Rayleigh–Jeans (u ∝ ν²T)" },
        { id: "laws", type: "formula", label: "Consequences", expression: "Wien λ_max T = 2.898 × 10⁻³ m·K;  Stefan–Boltzmann j = σT⁴ (σ = 5.67 × 10⁻⁸ W/m²·K⁴);  photon density ∝ T³" },
        { id: "uv", type: "callout", variant: "note", body: "Classical equipartition predicted infinite energy at high frequency (the ultraviolet catastrophe); Planck's quantisation E = nhν removed it." },
      ],
      mcqs: [
        ["EASY", "Wien's displacement law states that λ_max is", ["inversely proportional to T", "proportional to T", "independent of T", "proportional to T⁴"], "A", "λ_max T = const.", "Wien"],
        ["EASY", "The ultraviolet catastrophe arose from", ["the Rayleigh–Jeans law", "Planck's law", "Wien's law", "Stefan's law"], "A", "Classical equipartition.", "History"],
        ["MEDIUM", "Doubling the temperature of a black body multiplies radiated power by", ["16", "2", "4", "8"], "A", "T⁴.", "Stefan–Boltzmann"],
        ["MEDIUM", "The Sun (≈ 5800 K) has λ_max near", ["500 nm", "50 nm", "5 µm", "2 µm"], "A", "2.898 × 10⁻³/5800.", "Wien"],
        ["HARD", "The cosmic microwave background (2.725 K) peaks near", ["1.06 mm", "1.06 µm", "10.6 cm", "0.1 mm"], "A", "2.898 × 10⁻³/2.725.", "Wien"],
        ["HARD", "The number density of black-body photons scales as", ["T³", "T⁴", "T", "T²"], "A", "Photon gas.", "Photon gas"],
      ],
    },
    "Bose–Einstein condensation": {
      lesson: [
        { id: "tc", type: "formula", label: "Condensation temperature (ideal gas)", expression: "kT_c = (2πħ²/m)(n/2.612)^(2/3);  below T_c: N₀/N = 1 − (T/T_c)^(3/2)" },
        { id: "txt", type: "text", heading: "Physics", body: "Below T_c a macroscopic fraction of bosons occupies the single lowest state. Liquid ⁴He becomes superfluid at the λ-point (2.17 K; the ideal-gas estimate gives about 3.1 K). Dilute atomic BECs were made in 1995 (Cornell, Wieman, Ketterle). Photons do not condense because their number is not conserved." },
      ],
      mcqs: [
        ["EASY", "Bose–Einstein condensation occurs for", ["bosons", "fermions", "electrons only", "photons in a black body"], "A", "Integer spin.", "Basics"],
        ["EASY", "The first dilute-gas atomic BEC was achieved in", ["1995", "1924", "1970", "2010"], "A", "Rubidium.", "History"],
        ["MEDIUM", "The λ-transition of liquid ⁴He occurs at about", ["2.17 K", "4.2 K", "0.1 K", "77 K"], "A", "Superfluidity.", "Helium"],
        ["MEDIUM", "Photons in a cavity do not form a BEC because", ["their number is not conserved", "they are fermions", "they have mass", "they cannot be cooled"], "A", "µ = 0.", "Photons"],
        ["HARD", "At T = T_c/2, the condensate fraction of an ideal Bose gas is about", ["0.65", "0.50", "0.35", "0.88"], "A", "1 − 0.5^1.5.", "Condensate fraction"],
        ["HARD", "T_c depends on number density as", ["n^(2/3)", "n", "n^(1/3)", "n²"], "A", "Formula.", "Condensation temperature"],
      ],
    },
    "Phase transitions and critical phenomena": {
      lesson: [
        { id: "cls", type: "text", heading: "Classification", body: "In first-order transitions (melting, boiling), first derivatives of the free energy jump: there is latent heat and a volume change. In continuous (second-order) transitions (ferromagnet at T_c, superfluid ⁴He), first derivatives are continuous while response functions diverge or jump. An order parameter vanishes above T_c." },
        { id: "cc", type: "formula", label: "Clausius–Clapeyron and Gibbs phase rule", expression: "dP/dT = L/(TΔv);  F = C − P + 2 (degrees of freedom)" },
        { id: "crit", type: "formula", label: "Landau theory and exponents", expression: "F = a(T − T_c)m² + bm⁴ ⇒ m ∝ (T_c − T)^β with mean-field β = 1/2;  universality: exponents depend only on dimension and symmetry" },
      ],
      mcqs: [
        ["EASY", "Boiling of water at 1 atm is a", ["first-order transition", "second-order transition", "continuous transition", "glass transition"], "A", "Latent heat.", "Classification"],
        ["EASY", "At the triple point of a pure substance, the degrees of freedom number", ["0", "1", "2", "3"], "A", "F = 1 − 3 + 2.", "Phase rule"],
        ["MEDIUM", "The mean-field (Landau) exponent β for the order parameter is", ["1/2", "1", "1/8", "0"], "A", "m ∝ (T_c − T)^(1/2).", "Landau"],
        ["MEDIUM", "Universality means critical exponents depend mainly on", ["dimension and symmetry", "material details", "T_c value", "sample size"], "A", "Renormalisation.", "Universality"],
        ["HARD", "For water at 373 K (L = 2.26 × 10⁶ J/kg, Δv = 1.67 m³/kg), dP/dT is about", ["3.6 kPa/K", "36 kPa/K", "0.36 kPa/K", "1.0 kPa/K"], "A", "L/(TΔv).", "Clausius–Clapeyron"],
        ["HARD", "In a continuous transition, the latent heat is", ["zero", "maximal", "negative", "infinite"], "A", "No jump in entropy.", "Classification"],
      ],
    },
  },
};
