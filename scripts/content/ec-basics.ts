// EC · topics not shared with ME, EE or CS in Engineering Mathematics, Networks, Signals and Systems,
// Electronic Devices, Analog Circuits and Digital Circuits: lessons and practice MCQs (original content).
// Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const EC_BASICS: Record<string, Record<string, TopicContent>> = {
  "Linear Algebra": {
    "Vector spaces, basis and linear independence": {
      lesson: [
        { id: "ind", type: "text", heading: "Independence and span", body: "Vectors are linearly independent if the only combination giving zero has all coefficients zero. n vectors in ℝⁿ are independent exactly when the matrix they form has a non-zero determinant. Any set containing the zero vector is dependent." },
        { id: "basis", type: "text", heading: "Basis and dimension", body: "A basis is an independent set that spans the space; every basis has the same number of vectors, the dimension. A subspace must contain zero and be closed under addition and scaling." },
        { id: "rn", type: "formula", label: "Rank–nullity", expression: "rank(A) + nullity(A) = number of columns of A" },
        { id: "ex", type: "example", title: "Worked example", question: "For which k are (1, k, 0), (0, 1, k), (k, 0, 1) dependent?", steps: ["det = 1(1) − k(0 − k²) + 0 = 1 + k³.", "1 + k³ = 0."], answer: "k = −1" },
      ],
      mcqs: [
        ["EASY", "The largest number of linearly independent vectors in ℝ³ is", ["3", "2", "4", "infinite"], "A", "Dimension 3.", "Dimension"],
        ["EASY", "Any set that contains the zero vector is", ["linearly dependent", "linearly independent", "a basis", "orthogonal"], "A", "1·0 = 0 is a non-trivial combination.", "Independence"],
        ["MEDIUM", "The vectors (1, 0, 1), (0, 1, 1) and (1, 1, 2) are", ["linearly dependent", "linearly independent", "orthonormal", "a basis of ℝ³"], "A", "The third is the sum of the first two.", "Independence"],
        ["MEDIUM", "The subspace {(x, y, z) : x + y + z = 0} has dimension", ["2", "1", "3", "0"], "A", "One constraint in ℝ³.", "Dimension"],
        ["HARD", "A 4 × 6 matrix has rank 3. Its null space has dimension", ["3", "1", "2", "4"], "A", "6 − 3.", "Rank–nullity"],
        ["HARD", "(1, k, 0), (0, 1, k) and (k, 0, 1) are linearly dependent for k =", ["−1", "1", "0", "2"], "A", "det = 1 + k³.", "Independence"],
      ],
    },
  },

  "Complex Variables": {
    "Sequences, series and convergence tests": {
      lesson: [
        { id: "std", type: "table", caption: "Standard series", headers: ["Series", "Converges when"], rows: [["Geometric Σ arⁿ", "|r| < 1, sum a/(1 − r)"], ["p-series Σ 1/nᵖ", "p > 1 (harmonic p = 1 diverges)"], ["Alternating Σ (−1)ⁿ bₙ", "bₙ decreasing to 0"]] },
        { id: "tests", type: "text", heading: "Tests", body: "Ratio test: L = lim |aₙ₊₁/aₙ|; converges if L < 1, diverges if L > 1. Root test uses lim |aₙ|^(1/n) the same way. If the terms don't tend to zero, the series diverges." },
        { id: "radius", type: "formula", label: "Radius of convergence of Σ aₙ zⁿ", expression: "R = lim |aₙ / aₙ₊₁|  (converges for |z| < R)" },
      ],
      mcqs: [
        ["EASY", "The harmonic series Σ 1/n", ["diverges", "converges to 1", "converges to 2", "converges to ln 2"], "A", "p = 1.", "p-series"],
        ["EASY", "Σ 1/n²", ["converges", "diverges", "oscillates", "is undefined"], "A", "p = 2 > 1.", "p-series"],
        ["MEDIUM", "Σ (1/3)ⁿ from n = 0 equals", ["3/2", "1/2", "3", "2/3"], "A", "1/(1 − 1/3).", "Geometric"],
        ["MEDIUM", "Σ zⁿ/2ⁿ has a radius of convergence of", ["2", "1/2", "1", "∞"], "A", "Geometric in z/2.", "Radius"],
        ["HARD", "By the ratio test, Σ n!/nⁿ", ["converges", "diverges", "is inconclusive", "oscillates"], "A", "Ratio → 1/e < 1.", "Ratio test"],
        ["HARD", "Σ zⁿ/n! has a radius of convergence of", ["∞", "1", "e", "0"], "A", "Ratio → 0 for every z: it is eᶻ.", "Radius"],
      ],
    },
  },

  "Probability and Statistics": {
    "Exponential distribution and joint probability": {
      lesson: [
        { id: "exp", type: "formula", label: "Exponential (rate λ)", expression: "f(x) = λ e^(−λx), x ≥ 0;  mean 1/λ;  variance 1/λ²;  P(X > t) = e^(−λt)" },
        { id: "mem", type: "callout", variant: "tip", title: "Memoryless", body: "P(X > s + t | X > s) = P(X > t). For independent exponentials, P(X < Y) = λ_X/(λ_X + λ_Y)." },
        { id: "joint", type: "text", heading: "Joint distributions", body: "A joint pdf f(x, y) integrates to 1; marginals come from integrating out the other variable. X and Y are independent when f(x, y) = f_X(x) f_Y(y). P(A ∩ B) = P(A) P(B | A)." },
      ],
      mcqs: [
        ["EASY", "An exponential random variable with λ = 2 has mean", ["0.5", "2", "4", "0.25"], "A", "1/λ.", "Exponential"],
        ["EASY", "The exponential distribution is", ["memoryless", "symmetric", "bounded above", "discrete"], "A", "Past waiting doesn't matter.", "Exponential"],
        ["MEDIUM", "Lifetimes are exponential with λ = 0.5 per hour. P(lifetime > 2 h) is about", ["0.368", "0.632", "0.5", "0.135"], "A", "e⁻¹.", "Exponential"],
        ["MEDIUM", "An exponential variable with mean 3 has variance", ["9", "3", "1/9", "6"], "A", "(1/λ)².", "Exponential"],
        ["HARD", "f(x, y) = 4xy on the unit square. P(X < 0.5, Y < 0.5) is", ["0.0625", "0.25", "0.125", "0.5"], "A", "(0.5²)(0.5²).", "Joint pdf"],
        ["HARD", "X and Y are independent exponentials with rates 1 and 2. P(X < Y) is", ["1/3", "2/3", "1/2", "1/4"], "A", "λ_X/(λ_X + λ_Y).", "Competing exponentials"],
      ],
    },
  },

  "Electric Circuits": {
    "Star–delta transformation and reciprocity": {
      lesson: [
        { id: "dy", type: "formula", label: "Delta → star", expression: "R_a = R_ab R_ca / (R_ab + R_bc + R_ca)  (and cyclically);  balanced: R_Y = R_Δ/3" },
        { id: "yd", type: "formula", label: "Star → delta", expression: "R_ab = (R_a R_b + R_b R_c + R_c R_a) / R_c  (and cyclically)" },
        { id: "rec", type: "text", heading: "Reciprocity", body: "In a linear, bilateral network with one independent source, swapping the positions of an ideal voltage source and an ideal ammeter leaves the ammeter reading unchanged. Dependent sources usually break reciprocity." },
      ],
      mcqs: [
        ["EASY", "A balanced delta of 30 Ω resistors is equivalent to a star of", ["10 Ω each", "90 Ω each", "30 Ω each", "15 Ω each"], "A", "R_Δ/3.", "Star–delta"],
        ["EASY", "The reciprocity theorem applies to", ["linear bilateral networks", "all non-linear networks", "networks with dependent sources only", "only DC circuits with diodes"], "A", "Needs symmetry of the network.", "Reciprocity"],
        ["MEDIUM", "A delta has R_ab = 10 Ω, R_bc = 20 Ω and R_ca = 30 Ω. The star arm R_a is", ["5 Ω", "10 Ω", "3.33 Ω", "6 Ω"], "A", "10 × 30/60.", "Delta to star"],
        ["MEDIUM", "A star has R_a = 2 Ω, R_b = 3 Ω and R_c = 6 Ω. The delta arm R_ab is", ["6 Ω", "11 Ω", "18 Ω", "5 Ω"], "A", "(6 + 18 + 12)/6.", "Star to delta"],
        ["HARD", "A bridge has A–B 10 Ω, A–D 20 Ω, B–C 30 Ω, D–C 40 Ω and B–D 50 Ω. The resistance between A and C is about", ["23.9 Ω", "25 Ω", "28.6 Ω", "20 Ω"], "A", "Unbalanced: solve by nodes or a Δ–Y step.", "Unbalanced bridge"],
        ["HARD", "A 10 V source in branch 1 drives 2 A in branch 2. A 20 V source placed in branch 2 drives, in branch 1,", ["4 A", "2 A", "1 A", "8 A"], "A", "Reciprocity and linearity.", "Reciprocity"],
      ],
    },
    "Circuit analysis using Laplace transform": {
      lesson: [
        { id: "elem", type: "table", caption: "s-domain elements", headers: ["Element", "Impedance", "Initial condition"], rows: [["R", "R", "—"], ["L", "sL", "Series source L i(0⁻)"], ["C", "1/(sC)", "Series source v(0⁻)/s"]] },
        { id: "how", type: "text", heading: "Method", body: "Transform the sources, use impedances with KVL/KCL or theorems, solve for the response in s, then use partial fractions to invert. The initial and final value theorems check the answer." },
        { id: "ex", type: "example", title: "Worked example", question: "10 V step into R = 5 Ω and L = 1 H in series.", steps: ["I(s) = 10/(s(s + 5)) = 2/s − 2/(s + 5).", "i(t) = 2(1 − e^(−5t))."], answer: "Final current 2 A" },
      ],
      mcqs: [
        ["EASY", "In the s-domain, an inductor with initial current i(0) is", ["sL in series with a source L i(0)", "1/(sL) only", "sL in parallel with L i(0)", "L/s"], "A", "From v = L di/dt.", "Elements"],
        ["EASY", "The s-domain impedance of a capacitor is", ["1/(sC)", "sC", "C/s", "s/C"], "A", "From i = C dv/dt.", "Elements"],
        ["MEDIUM", "A 10 V step drives R = 5 Ω and L = 1 H in series. The final current is", ["2 A", "10 A", "0.5 A", "0"], "A", "lim sI(s) = 10/5.", "Final value"],
        ["MEDIUM", "A series RLC circuit has impedance", ["R + sL + 1/(sC)", "R + 1/(sL) + sC", "RsLC", "R + sL + sC"], "A", "Series impedances add.", "Impedance"],
        ["HARD", "A 1 µF capacitor charged to 10 V discharges through 1 kΩ. The current after 1 ms is about", ["3.68 mA", "10 mA", "6.32 mA", "1.35 mA"], "A", "10 mA × e⁻¹.", "Transient"],
        ["HARD", "R = 2 Ω in series with L = 1 H, all in parallel with C = 1 F, has Z(s) with poles at", ["s = −1 (double)", "s = −2 and 0", "s = ±j", "s = −1 and −2"], "A", "Z = (s + 2)/(s² + 2s + 1).", "Driving-point impedance"],
      ],
    },
  },

  "Signals and Systems": {
    "Frequency response, group delay and phase delay": {
      lesson: [
        { id: "defs", type: "formula", label: "Delays (H(jω) = |H| e^(jθ(ω)))", expression: "phase delay τ_p = −θ(ω)/ω;  group delay τ_g = −dθ/dω" },
        { id: "dist", type: "text", heading: "Distortionless transmission", body: "Needs constant |H| and linear phase θ = −ωt₀ over the signal band; then every component is delayed by t₀ and τ_p = τ_g = t₀. An all-pass filter has |H| = 1 but a frequency-dependent delay." },
        { id: "ex", type: "example", title: "Worked example", question: "H = 1/(1 + jω) at ω = 1.", steps: ["θ = −tan⁻¹ω.", "τ_g = 1/(1 + ω²) = 0.5 s; τ_p = (π/4)/1 = 0.785 s."], answer: "0.5 s and 0.785 s" },
      ],
      mcqs: [
        ["EASY", "Group delay is defined as", ["−dθ/dω", "−θ/ω", "|H(jω)|", "dθ/dt"], "A", "Delay of the envelope.", "Definitions"],
        ["EASY", "Distortionless transmission needs", ["constant magnitude and linear phase", "constant phase", "zero delay", "rising magnitude"], "A", "Every component delayed equally.", "Distortionless"],
        ["MEDIUM", "H = 1/(1 + jω) has a group delay at ω = 1 rad/s of", ["0.5 s", "1 s", "0.785 s", "2 s"], "A", "1/(1 + ω²).", "Group delay"],
        ["MEDIUM", "The same system's phase delay at ω = 1 rad/s is about", ["0.785 s", "0.5 s", "1 s", "1.57 s"], "A", "tan⁻¹(1)/1.", "Phase delay"],
        ["HARD", "The all-pass H(s) = (1 − s)/(1 + s) has a group delay at ω = 0 of", ["2 s", "1 s", "0", "0.5 s"], "A", "θ = −2 tan⁻¹ω.", "All-pass"],
        ["HARD", "h(t) = δ(t − 3). The phase delay for cos 2t is", ["3 s", "6 s", "1.5 s", "2 s"], "A", "Output cos(2t − 6); pure delay.", "Delay"],
      ],
    },
    "DTFT and DFT": {
      lesson: [
        { id: "dtft", type: "text", heading: "DTFT", body: "X(e^(jω)) = Σ x[n] e^(−jωn) is continuous in ω and periodic with period 2π. The N-point DFT samples it at ω = 2πk/N." },
        { id: "dft", type: "formula", label: "DFT", expression: "X[k] = Σₙ x[n] W_N^(kn),  W_N = e^(−j2π/N);  resolution = f_s/N" },
        { id: "props", type: "text", heading: "Properties", body: "Multiplying DFTs gives circular convolution; zero-padding to N ≥ L + M − 1 makes it linear. A radix-2 FFT needs about (N/2) log₂N complex multiplications instead of N²." },
        { id: "ex", type: "example", title: "Worked example", question: "4-point DFT of {1, 2, 3, 4}.", steps: ["X[0] = 10.", "X[1] = 1 − 2j − 3 + 4j = −2 + 2j.", "X[2] = −2, X[3] = −2 − 2j."], answer: "{10, −2 + 2j, −2, −2 − 2j}" },
      ],
      mcqs: [
        ["EASY", "The DTFT of a sequence is periodic in ω with period", ["2π", "π", "N", "1"], "A", "e^(−jωn) repeats every 2π.", "DTFT"],
        ["EASY", "A radix-2 FFT needs on the order of", ["N log₂ N operations", "N² operations", "N operations", "2ᴺ operations"], "A", "Divide and conquer.", "FFT"],
        ["MEDIUM", "The 4-point DFT of {1, 1, 1, 1} is", ["{4, 0, 0, 0}", "{1, 1, 1, 1}", "{0, 0, 0, 4}", "{4, 4, 4, 4}"], "A", "Only the DC bin.", "DFT"],
        ["MEDIUM", "A 256-point DFT at f_s = 8 kHz has a bin spacing of", ["31.25 Hz", "32 Hz", "3.125 Hz", "62.5 Hz"], "A", "8000/256.", "Resolution"],
        ["HARD", "For x = {1, 2, 3, 4}, the 4-point DFT value X[1] is", ["−2 + 2j", "−2 − 2j", "10", "2 − 2j"], "A", "Σ x[n](−j)ⁿ.", "DFT"],
        ["HARD", "The 3-point circular convolution of {1, 2, 3} with {1, 1, 1} is", ["{6, 6, 6}", "{1, 3, 6}", "{1, 3, 6, 5, 3}", "{3, 3, 3}"], "A", "Each output sums every sample.", "Circular convolution"],
      ],
    },
    "FIR and IIR filter design": {
      lesson: [
        { id: "cmp", type: "table", caption: "FIR vs IIR", headers: ["", "FIR", "IIR"], rows: [["Stability", "Always stable", "Must check poles"], ["Phase", "Exactly linear if h is symmetric", "Non-linear"], ["Order for a given spec", "Higher", "Lower"], ["Design", "Windows, frequency sampling", "From analog prototypes"]] },
        { id: "bil", type: "formula", label: "Bilinear transform", expression: "s = (2/T)(1 − z⁻¹)/(1 + z⁻¹);  prewarp Ω = (2/T) tan(ω/2)", note: "No aliasing, but frequencies are warped. Impulse invariance aliases, so it suits only band-limited (low-pass, band-pass) designs." },
        { id: "lp", type: "text", heading: "Linear-phase FIR", body: "A symmetric FIR of length N delays every frequency by (N − 1)/2 samples. Windows trade main-lobe width against side-lobe level (rectangular → Hamming → Blackman)." },
      ],
      mcqs: [
        ["EASY", "FIR filters are always", ["stable", "unstable", "minimum phase", "recursive"], "A", "No feedback poles.", "FIR"],
        ["EASY", "An FIR filter has linear phase when its impulse response is", ["symmetric or antisymmetric", "causal only", "infinite", "exponential"], "A", "Mirror symmetry.", "Linear phase"],
        ["MEDIUM", "With T = 1, the bilinear transform maps ω = π/2 to an analog frequency of", ["2 rad/s", "1.57 rad/s", "1 rad/s", "π rad/s"], "A", "2 tan(π/4).", "Bilinear"],
        ["MEDIUM", "A symmetric FIR filter of length 11 delays signals by", ["5 samples", "11 samples", "5.5 samples", "10 samples"], "A", "(N − 1)/2.", "Linear phase"],
        ["HARD", "y[n] = (x[n] + x[n − 1] + x[n − 2])/3 has a gain at ω = 2π/3 of", ["0", "1", "1/3", "2/3"], "A", "1 + e^(−jω) + e^(−j2ω) = 0 there.", "Moving average"],
        ["HARD", "Impulse invariance is unsuitable for high-pass filters because of", ["aliasing", "frequency warping", "instability", "linear phase"], "A", "The analog response isn't band-limited.", "Impulse invariance"],
      ],
    },
  },

  "Semiconductor Physics": {
    "Energy bands in solids": {
      lesson: [
        { id: "form", type: "text", heading: "How bands form", body: "When atoms come together their discrete levels split (Pauli exclusion) into bands. The valence band is nearly full and the conduction band nearly empty; the gap between them is E_g. In metals the bands overlap." },
        { id: "gaps", type: "table", caption: "Band gaps at 300 K", headers: ["Material", "E_g (eV)"], rows: [["Ge", "0.66"], ["Si", "1.12"], ["GaAs", "1.42"], ["GaN", "3.4"], ["SiO₂ (insulator)", "≈ 9"]] },
        { id: "lambda", type: "formula", label: "Photon energy", expression: "λ (µm) = 1.24 / E (eV)", note: "E_g falls slightly as temperature rises." },
      ],
      mcqs: [
        ["EASY", "The band gap of silicon at room temperature is about", ["1.12 eV", "0.66 eV", "1.42 eV", "3.4 eV"], "A", "Standard value.", "Band gaps"],
        ["EASY", "In metals, the valence and conduction bands", ["overlap", "are separated by 1 eV", "are separated by 9 eV", "don't exist"], "A", "Free electrons always available.", "Band formation"],
        ["MEDIUM", "Silicon cannot absorb light beyond a wavelength of about", ["1.1 µm", "0.87 µm", "1.55 µm", "0.5 µm"], "A", "1.24/1.12.", "Cut-off"],
        ["MEDIUM", "A 620 nm photon carries an energy of", ["2 eV", "1 eV", "3 eV", "0.62 eV"], "A", "1.24/0.62.", "Photon energy"],
        ["HARD", "As temperature rises, a semiconductor's band gap", ["decreases slightly", "increases sharply", "stays exactly constant", "becomes zero"], "A", "Lattice expansion and phonons.", "Temperature"],
        ["HARD", "GaN (E_g = 3.4 eV) emits at about", ["365 nm", "873 nm", "620 nm", "1.1 µm"], "A", "1.24/3.4 µm.", "Photon energy"],
      ],
    },
    "Intrinsic and extrinsic semiconductors": {
      lesson: [
        { id: "dop", type: "table", caption: "Doping silicon", headers: ["Dopant", "Group", "Type", "Majority carriers"], rows: [["P, As, Sb", "V (donor)", "n-type", "Electrons"], ["B, Al, Ga", "III (acceptor)", "p-type", "Holes"]] },
        { id: "mass", type: "formula", label: "Mass action law", expression: "n p = nᵢ²;  n-type: n ≈ N_D, p = nᵢ²/N_D;  compensated: net doping |N_D − N_A|" },
        { id: "ex", type: "example", title: "Worked example", question: "Si with N_D = 10¹⁶ cm⁻³, nᵢ = 1.5 × 10¹⁰ cm⁻³.", steps: ["n = 10¹⁶.", "p = 2.25 × 10²⁰/10¹⁶."], answer: "p = 2.25 × 10⁴ cm⁻³" },
      ],
      mcqs: [
        ["EASY", "Phosphorus in silicon acts as", ["a donor (n-type)", "an acceptor (p-type)", "an insulator", "a deep trap only"], "A", "Group V.", "Doping"],
        ["EASY", "The majority carriers in p-type silicon are", ["holes", "electrons", "ions", "photons"], "A", "Acceptors create holes.", "Doping"],
        ["MEDIUM", "Si with N_D = 10¹⁶ cm⁻³ and nᵢ = 1.5 × 10¹⁰ cm⁻³ has a hole concentration of", ["2.25 × 10⁴ cm⁻³", "1.5 × 10¹⁰ cm⁻³", "10¹⁶ cm⁻³", "2.25 × 10²⁰ cm⁻³"], "A", "nᵢ²/N_D.", "Mass action"],
        ["MEDIUM", "In thermal equilibrium, the product np equals", ["nᵢ²", "N_D N_A", "nᵢ", "zero"], "A", "Mass action law.", "Mass action"],
        ["HARD", "Si doped with N_D = 10¹⁶ and N_A = 4 × 10¹⁶ cm⁻³ (nᵢ = 1.5 × 10¹⁰) has an electron concentration of", ["7.5 × 10³ cm⁻³", "10¹⁶ cm⁻³", "2.25 × 10⁴ cm⁻³", "3 × 10¹⁶ cm⁻³"], "A", "p = 3 × 10¹⁶; n = nᵢ²/p.", "Compensation"],
        ["HARD", "In an intrinsic semiconductor with equal effective masses, the Fermi level lies", ["at mid-gap", "at the conduction band edge", "at the valence band edge", "above the conduction band"], "A", "n = p.", "Fermi level"],
      ],
    },
    "Equilibrium carrier concentration": {
      lesson: [
        { id: "eq", type: "formula", label: "Carrier densities", expression: "n = N_c e^(−(E_c − E_F)/kT);  p = N_v e^(−(E_F − E_v)/kT);  nᵢ = √(N_c N_v) e^(−E_g/2kT)" },
        { id: "ef", type: "formula", label: "Fermi level position", expression: "E_F − E_i = kT ln(n/nᵢ)  (kT ≈ 0.0259 eV at 300 K)" },
        { id: "note", type: "text", heading: "Trends", body: "Doping n-type moves E_F towards E_c; p-type towards E_v. A wider band gap means exponentially fewer intrinsic carriers." },
      ],
      mcqs: [
        ["EASY", "The intrinsic carrier concentration varies with band gap as", ["e^(−E_g/2kT)", "e^(−E_g/kT)", "E_g²", "1/E_g"], "A", "Square root of the np product.", "Intrinsic density"],
        ["EASY", "In n-type material, the Fermi level moves towards the", ["conduction band", "valence band", "mid-gap", "vacuum level"], "A", "More electrons.", "Fermi level"],
        ["MEDIUM", "Si with N_D = 10¹⁶ cm⁻³ (nᵢ = 1.5 × 10¹⁰) has E_F − E_i of about", ["0.347 eV", "0.56 eV", "0.2 eV", "0.026 eV"], "A", "0.0259 ln(6.67 × 10⁵).", "Fermi level"],
        ["MEDIUM", "n = p = nᵢ holds in", ["intrinsic material", "heavily doped n-type", "p-type", "a forward-biased junction"], "A", "No net doping.", "Intrinsic density"],
        ["HARD", "E_F is 0.2 eV below E_c and N_c = 2.8 × 10¹⁹ cm⁻³ at 300 K. n is about", ["1.24 × 10¹⁶ cm⁻³", "2.8 × 10¹⁹ cm⁻³", "1.24 × 10¹² cm⁻³", "5 × 10¹⁷ cm⁻³"], "A", "N_c e^(−0.2/0.0259).", "Carrier density"],
        ["HARD", "Materials A (E_g = 1.1 eV) and B (E_g = 1.4 eV) have equal N_c and N_v. At 300 K, nᵢ(A)/nᵢ(B) is about", ["330", "18", "5.8", "11"], "A", "e^(0.3/(2 × 0.0259)).", "Intrinsic density"],
      ],
    },
    "Direct and indirect band-gap semiconductors": {
      lesson: [
        { id: "def", type: "table", caption: "Band-gap types", headers: ["Type", "Band edges", "Examples", "Light emission"], rows: [["Direct", "CB minimum and VB maximum at the same k", "GaAs, InP, GaN", "Efficient: LEDs, lasers"], ["Indirect", "At different k", "Si, Ge", "Weak: needs a phonon for momentum"]] },
        { id: "abs", type: "text", heading: "Absorption", body: "Direct-gap materials absorb strongly just above the band edge; indirect-gap materials absorb weakly there, so silicon detectors and solar cells must be thicker." },
      ],
      mcqs: [
        ["EASY", "GaAs is a", ["direct band-gap semiconductor", "indirect band-gap semiconductor", "metal", "insulator"], "A", "Efficient emitter.", "Types"],
        ["EASY", "Silicon is a", ["indirect band-gap semiconductor", "direct band-gap semiconductor", "metal", "superconductor"], "A", "Poor light emitter.", "Types"],
        ["MEDIUM", "LEDs are made mainly from", ["direct band-gap materials", "indirect band-gap materials", "metals", "insulators"], "A", "Radiative recombination.", "Applications"],
        ["MEDIUM", "In an indirect transition, the missing momentum comes from", ["phonons", "photons only", "the electric field", "dopant ions"], "A", "Lattice vibrations.", "Transitions"],
        ["HARD", "Near the band edge, the absorption coefficient is higher in", ["direct-gap materials", "indirect-gap materials", "both equally", "neither"], "A", "No phonon needed.", "Absorption"],
        ["HARD", "Silicon solar cells are thicker than GaAs cells mainly because silicon", ["absorbs weakly near its band edge", "has a larger band gap", "is a metal", "has no holes"], "A", "Indirect gap.", "Absorption"],
      ],
    },
    "Drift, diffusion, mobility and resistivity": {
      lesson: [
        { id: "j", type: "formula", label: "Current density", expression: "J_n = q n µ_n E + q D_n dn/dx;  J_p = q p µ_p E − q D_p dp/dx" },
        { id: "sig", type: "formula", label: "Conductivity and Einstein relation", expression: "σ = q(nµ_n + pµ_p) = 1/ρ;  v_d = µE;  D/µ = kT/q" },
        { id: "mob", type: "text", heading: "Mobility", body: "Lattice (phonon) scattering lowers mobility as temperature rises; ionised-impurity scattering lowers it as doping rises. In silicon µ_n ≈ 1350 and µ_p ≈ 480 cm²/V·s." },
        { id: "ex", type: "example", title: "Worked example", question: "n-Si, N_D = 10¹⁶ cm⁻³, µ_n = 1350 cm²/V·s.", steps: ["σ = 1.6 × 10⁻¹⁹ × 10¹⁶ × 1350 = 2.16 S/cm."], answer: "ρ ≈ 0.46 Ω·cm" },
      ],
      mcqs: [
        ["EASY", "Drift current is caused by", ["an electric field", "a concentration gradient", "light only", "a temperature gradient only"], "A", "Diffusion comes from gradients.", "Drift"],
        ["EASY", "The Einstein relation is", ["D/µ = kT/q", "Dµ = kT/q", "D = µq/kT", "D/µ = q/kT"], "A", "Links diffusion and mobility.", "Einstein relation"],
        ["MEDIUM", "With µ_n = 1350 cm²/V·s at 300 K, D_n is about", ["35 cm²/s", "52 cm²/s", "13.5 cm²/s", "1350 cm²/s"], "A", "0.0259 × 1350.", "Einstein relation"],
        ["MEDIUM", "n-Si with N_D = 10¹⁶ cm⁻³ and µ_n = 1350 cm²/V·s has a resistivity of about", ["0.46 Ω·cm", "4.6 Ω·cm", "0.046 Ω·cm", "2.16 Ω·cm"], "A", "1/(qnµ).", "Resistivity"],
        ["HARD", "Electrons with µ = 1350 cm²/V·s in a 1000 V/cm field drift at", ["1.35 × 10⁶ cm/s", "1.35 × 10⁴ cm/s", "1.35 × 10⁸ cm/s", "1350 cm/s"], "A", "µE.", "Drift velocity"],
        ["HARD", "Electron density falls linearly from 10¹⁶ cm⁻³ to 0 over 1 µm with D_n = 35 cm²/s. The diffusion current density is", ["560 A/cm²", "56 A/cm²", "5.6 A/cm²", "5600 A/cm²"], "A", "q D (10²⁰ cm⁻⁴).", "Diffusion current"],
      ],
    },
    "Generation, recombination and the continuity equation": {
      lesson: [
        { id: "rec", type: "formula", label: "Excess carriers", expression: "Δp(t) = Δp₀ e^(−t/τ);  steady state with uniform generation: Δp = G τ" },
        { id: "len", type: "formula", label: "Diffusion length", expression: "L = √(D τ);  injected carriers decay as Δp(x) = Δp₀ e^(−x/L)" },
        { id: "eqs", type: "text", heading: "Governing equations", body: "The continuity equation tracks carriers: ∂p/∂t = −(1/q) ∂J_p/∂x + G − R. Poisson's equation links potential to charge: d²V/dx² = −ρ/ε." },
      ],
      mcqs: [
        ["EASY", "The minority-carrier diffusion length is", ["√(Dτ)", "Dτ", "D/τ", "√(D/τ)"], "A", "Distance travelled before recombining.", "Diffusion length"],
        ["EASY", "Poisson's equation relates the potential to the", ["charge density", "current density", "mobility", "temperature"], "A", "d²V/dx² = −ρ/ε.", "Poisson"],
        ["MEDIUM", "D_p = 10 cm²/s and τ_p = 1 µs give a diffusion length of about", ["31.6 µm", "10 µm", "3.16 µm", "100 µm"], "A", "√(10⁻⁵) cm.", "Diffusion length"],
        ["MEDIUM", "After two lifetimes, the excess carriers left are about", ["13.5%", "36.8%", "50%", "5%"], "A", "e⁻².", "Recombination"],
        ["HARD", "With L = 31.6 µm, injected holes fall to 10% of their edge value at about", ["72.8 µm", "31.6 µm", "63.2 µm", "100 µm"], "A", "L ln 10.", "Diffusion length"],
        ["HARD", "Uniform generation of 10²⁰ cm⁻³ s⁻¹ with τ = 1 µs gives a steady excess density of", ["10¹⁴ cm⁻³", "10²⁰ cm⁻³", "10⁸ cm⁻³", "10²⁶ cm⁻³"], "A", "Gτ.", "Generation"],
      ],
    },
  },

  "Semiconductor Devices": {
    "P-N junction": {
      lesson: [
        { id: "vbi", type: "formula", label: "Built-in potential", expression: "V_bi = (kT/q) ln(N_A N_D / nᵢ²)" },
        { id: "w", type: "formula", label: "Depletion width and capacitance (abrupt)", expression: "W = √(2ε(V_bi + V_R)(1/N_A + 1/N_D)/q);  C_j = εA/W ∝ (V_bi + V_R)^(−1/2)" },
        { id: "diode", type: "formula", label: "Diode equation", expression: "I = I_s (e^(V/ηV_T) − 1);  r_d = ηV_T / I", note: "Current rises tenfold every ≈ 60 mV (η = 1). Depletion lies mostly in the lightly doped side." },
      ],
      mcqs: [
        ["EASY", "Reverse bias makes the depletion region", ["wider", "narrower", "disappear", "unchanged"], "A", "More uncovered charge.", "Depletion"],
        ["EASY", "At 1 mA and V_T = 26 mV, a diode's dynamic resistance is", ["26 Ω", "2.6 Ω", "260 Ω", "1 kΩ"], "A", "V_T/I.", "Dynamic resistance"],
        ["MEDIUM", "N_A = N_D = 10¹⁶ cm⁻³ and nᵢ = 1.5 × 10¹⁰ cm⁻³ give a built-in potential of about", ["0.695 V", "0.347 V", "0.9 V", "1.12 V"], "A", "0.0259 ln(4.44 × 10¹¹).", "Built-in potential"],
        ["MEDIUM", "With η = 1 at 300 K, diode current rises tenfold for every", ["≈ 60 mV", "≈ 26 mV", "≈ 100 mV", "≈ 0.7 V"], "A", "V_T ln 10.", "Diode equation"],
        ["HARD", "An abrupt junction has V_bi = 0.7 V. Raising reverse bias from 0 to 2.1 V makes C_j", ["half", "a quarter", "double", "unchanged"], "A", "(V_bi + V_R) rises fourfold.", "Junction capacitance"],
        ["HARD", "In a junction with N_A = 10¹⁸ and N_D = 10¹⁵ cm⁻³, the depletion region lies mostly in the", ["n side", "p side", "both equally", "metal contacts"], "A", "Lighter doping, wider depletion.", "Depletion"],
      ],
    },
    "Zener diode": {
      lesson: [
        { id: "mech", type: "table", caption: "Breakdown", headers: ["Mechanism", "When", "Temperature coefficient"], rows: [["Zener (tunnelling)", "Heavy doping, V_Z below ~5 V", "Negative"], ["Avalanche (impact ionisation)", "Lighter doping, V_Z above ~6 V", "Positive"]] },
        { id: "reg", type: "formula", label: "Shunt regulator", expression: "I_R = (V_in − V_Z)/R;  I_Z = I_R − I_L" },
        { id: "ex", type: "example", title: "Worked example", question: "V_in = 12 V, V_Z = 5 V, R = 100 Ω, load 100 Ω.", steps: ["I_R = 70 mA; I_L = 50 mA."], answer: "I_Z = 20 mA" },
      ],
      mcqs: [
        ["EASY", "Zener (tunnelling) breakdown dominates in", ["heavily doped junctions with low V_Z", "lightly doped junctions", "forward bias", "metals"], "A", "Thin depletion layer.", "Mechanisms"],
        ["EASY", "Avalanche breakdown voltage has a temperature coefficient that is", ["positive", "negative", "zero", "random"], "A", "More scattering at higher T.", "Mechanisms"],
        ["MEDIUM", "V_in = 12 V, V_Z = 5 V, R = 100 Ω and a 100 Ω load. The Zener current is", ["20 mA", "70 mA", "50 mA", "120 mA"], "A", "70 − 50 mA.", "Regulator"],
        ["MEDIUM", "A 5.1 V Zener carrying 20 mA dissipates", ["102 mW", "51 mW", "255 mW", "20 mW"], "A", "V × I.", "Power"],
        ["HARD", "In the same regulator, with I_Z(min) = 5 mA, the smallest load resistance that still regulates is about", ["76.9 Ω", "100 Ω", "71.4 Ω", "50 Ω"], "A", "I_L(max) = 65 mA.", "Regulator"],
        ["HARD", "If the load is removed, the Zener dissipates", ["350 mW", "250 mW", "100 mW", "840 mW"], "A", "5 V × 70 mA.", "Power"],
      ],
    },
    BJT: {
      lesson: [
        { id: "modes", type: "table", caption: "Modes", headers: ["Mode", "B–E", "B–C"], rows: [["Active", "Forward", "Reverse"], ["Saturation", "Forward", "Forward"], ["Cut-off", "Reverse", "Reverse"]] },
        { id: "rel", type: "formula", label: "Current relations", expression: "I_C = β I_B;  I_E = (β + 1) I_B;  α = β/(β + 1)" },
        { id: "early", type: "text", heading: "Early effect", body: "Base-width modulation makes I_C rise slightly with V_CE, modelled by an output resistance r_o = V_A/I_C." },
      ],
      mcqs: [
        ["EASY", "In the active region, the B–E and B–C junctions are", ["forward and reverse biased", "both forward biased", "both reverse biased", "reverse and forward biased"], "A", "Amplifier operation.", "Modes"],
        ["EASY", "α in terms of β is", ["β/(β + 1)", "(β + 1)/β", "β − 1", "1/β"], "A", "I_C/I_E.", "Relations"],
        ["MEDIUM", "β = 99 corresponds to α =", ["0.99", "0.9", "0.999", "1.01"], "A", "99/100.", "Relations"],
        ["MEDIUM", "I_B = 20 µA and β = 100 give I_E =", ["2.02 mA", "2 mA", "1.98 mA", "0.2 mA"], "A", "101 × 20 µA.", "Relations"],
        ["HARD", "V_A = 100 V and I_C = 1 mA give an output resistance of", ["100 kΩ", "10 kΩ", "1 MΩ", "100 Ω"], "A", "V_A/I_C.", "Early effect"],
        ["HARD", "In saturation, the B–E and B–C junctions are", ["both forward biased", "both reverse biased", "forward and reverse", "reverse and forward"], "A", "V_CE ≈ 0.2 V.", "Modes"],
      ],
    },
    "MOS capacitor": {
      lesson: [
        { id: "regions", type: "table", caption: "p-type substrate", headers: ["Gate voltage", "Region", "Capacitance"], rows: [["Negative", "Accumulation (holes at surface)", "≈ C_ox"], ["Small positive", "Depletion", "Falls"], ["Above threshold", "Inversion (electron layer)", "Low f: back to C_ox; high f: stays at minimum"]] },
        { id: "cox", type: "formula", label: "Oxide capacitance and inversion", expression: "C_ox = ε_ox / t_ox;  strong inversion at surface potential 2φ_F, φ_F = (kT/q) ln(N_A/nᵢ)" },
      ],
      mcqs: [
        ["EASY", "A MOS capacitor on p-type silicon inverts when the gate is made", ["sufficiently positive", "negative", "zero", "floating"], "A", "Attracts electrons.", "Regions"],
        ["EASY", "The oxide capacitance per unit area is", ["ε_ox/t_ox", "t_ox/ε_ox", "ε_ox t_ox", "q/t_ox"], "A", "Parallel-plate formula.", "C_ox"],
        ["MEDIUM", "t_ox = 10 nm with ε_ox = 3.45 × 10⁻¹³ F/cm gives C_ox of about", ["345 nF/cm²", "34.5 nF/cm²", "3.45 µF/cm²", "3.45 nF/cm²"], "A", "3.45 × 10⁻¹³/10⁻⁶ cm.", "C_ox"],
        ["MEDIUM", "At high frequency in inversion, the measured capacitance", ["stays near its minimum", "returns to C_ox", "becomes zero", "becomes infinite"], "A", "Minority carriers can't follow.", "C–V curve"],
        ["HARD", "For N_A = 10¹⁶ cm⁻³ (nᵢ = 1.5 × 10¹⁰), strong inversion needs a surface potential of about", ["0.695 V", "0.347 V", "1.12 V", "0.26 V"], "A", "2 × 0.0259 ln(6.67 × 10⁵).", "Inversion"],
        ["HARD", "In accumulation, the MOS capacitance is about", ["C_ox", "zero", "the depletion capacitance only", "2C_ox"], "A", "Charge sits at the oxide surface.", "C–V curve"],
      ],
    },
    "MOSFET and scaling": {
      lesson: [
        { id: "id", type: "formula", label: "Square-law nMOS", expression: "linear: I_D = µC_ox (W/L)[(V_GS − V_t)V_DS − V_DS²/2];  saturation (V_DS ≥ V_GS − V_t): I_D = ½ µC_ox (W/L)(V_GS − V_t)²" },
        { id: "gm", type: "formula", label: "Transconductance", expression: "g_m = 2 I_D / (V_GS − V_t) = √(2 µC_ox (W/L) I_D)" },
        { id: "scale", type: "table", caption: "Constant-field scaling by κ", headers: ["Quantity", "Factor"], rows: [["Dimensions, voltages", "1/κ"], ["Doping", "κ"], ["Gate delay", "1/κ"], ["Power per device", "1/κ²"], ["Power density", "1"]] },
      ],
      mcqs: [
        ["EASY", "An nMOS transistor saturates when", ["V_DS ≥ V_GS − V_t", "V_DS < V_GS − V_t", "V_GS < V_t", "V_DS = 0"], "A", "Channel pinches off.", "Regions"],
        ["EASY", "Constant-field scaling keeps which quantity constant?", ["Power density", "Gate delay", "Supply voltage", "Device area"], "A", "Power and area both fall by κ².", "Scaling"],
        ["MEDIUM", "µC_ox = 200 µA/V², W/L = 10 and V_GS − V_t = 0.5 V give a saturation current of", ["250 µA", "500 µA", "125 µA", "1 mA"], "A", "½ × 200 × 10 × 0.25 µA.", "Saturation"],
        ["MEDIUM", "The same device has g_m of", ["1 mA/V", "0.5 mA/V", "2 mA/V", "0.25 mA/V"], "A", "2 × 250 µA/0.5 V.", "Transconductance"],
        ["HARD", "The same device at V_DS = 0.1 V (linear region) carries", ["90 µA", "100 µA", "250 µA", "45 µA"], "A", "2 mA/V² × (0.05 − 0.005).", "Linear region"],
        ["HARD", "Under constant-field scaling with κ = 2, the power per device becomes", ["1/4", "1/2", "1/8", "unchanged"], "A", "V/κ × I/κ.", "Scaling"],
      ],
    },
    "LED, photodiode and solar cell": {
      lesson: [
        { id: "dev", type: "table", caption: "Optoelectronic devices", headers: ["Device", "Bias", "Key relation"], rows: [["LED", "Forward", "λ = 1.24/E_g µm"], ["Photodiode", "Reverse", "Responsivity R = ηλ(µm)/1.24 A/W"], ["Solar cell", "None (fourth quadrant)", "P_max = FF × V_oc × I_sc"]] },
        { id: "voc", type: "formula", label: "Open-circuit voltage", expression: "V_oc = V_T ln(I_L/I₀ + 1)", note: "Ten times more light raises V_oc by V_T ln 10 ≈ 60 mV." },
      ],
      mcqs: [
        ["EASY", "A photodiode is normally operated in", ["reverse bias", "forward bias", "breakdown", "saturation"], "A", "Photocurrent ∝ light.", "Photodiode"],
        ["EASY", "A solar cell delivers power while working in the", ["fourth quadrant of its I–V curve", "first quadrant", "third quadrant only", "breakdown region"], "A", "Positive V, negative I.", "Solar cell"],
        ["MEDIUM", "A photodiode with 80% quantum efficiency at 0.85 µm has a responsivity of about", ["0.55 A/W", "0.85 A/W", "0.68 A/W", "1.06 A/W"], "A", "0.8 × 0.85/1.24.", "Responsivity"],
        ["MEDIUM", "A cell with V_oc = 0.6 V, I_sc = 3 A and FF = 0.75 gives a maximum power of", ["1.35 W", "1.8 W", "2.4 W", "0.45 W"], "A", "0.75 × 1.8.", "Solar cell"],
        ["HARD", "That cell under 10 W of incident light has an efficiency of", ["13.5%", "18%", "7.5%", "1.35%"], "A", "1.35/10.", "Efficiency"],
        ["HARD", "Making the light ten times stronger raises a cell's V_oc by about", ["60 mV", "26 mV", "0.6 V", "6 mV"], "A", "V_T ln 10.", "Open-circuit voltage"],
      ],
    },
  },

  "Analog Electronics": {
    "Current mirrors": {
      lesson: [
        { id: "basic", type: "text", heading: "Basic mirror", body: "A diode-connected transistor sets V_BE (or V_GS) for a reference current; a matched transistor with the same voltage copies it. MOS mirrors scale by (W/L)₂/(W/L)₁." },
        { id: "beta", type: "formula", label: "BJT mirror with finite β", expression: "I_out = I_ref / (1 + 2/β)" },
        { id: "ro", type: "text", heading: "Output resistance", body: "A simple mirror has r_o = V_A/I_out, so its output current changes with output voltage. Cascode and Wilson mirrors raise the output resistance greatly." },
      ],
      mcqs: [
        ["EASY", "A basic current mirror", ["copies a reference current", "copies a reference voltage", "amplifies voltage", "rectifies AC"], "A", "Matched transistors.", "Principle"],
        ["EASY", "A cascode current mirror mainly increases the", ["output resistance", "reference current", "supply voltage", "noise"], "A", "Shields the output device.", "Cascode"],
        ["MEDIUM", "A BJT mirror with β = 100 gives I_out/I_ref of about", ["0.980", "0.990", "1.02", "0.5"], "A", "1/(1 + 0.02).", "Finite β"],
        ["MEDIUM", "A MOS mirror with (W/L)₂ = 3(W/L)₁ and I_ref = 100 µA outputs", ["300 µA", "100 µA", "33 µA", "900 µA"], "A", "Ratio of aspect ratios.", "MOS mirror"],
        ["HARD", "A reference set by V_CC = 10 V through R = 9.3 kΩ (V_BE = 0.7 V) is", ["1 mA", "1.08 mA", "0.93 mA", "10 mA"], "A", "9.3/9.3 kΩ.", "Reference"],
        ["HARD", "A simple mirror with V_A = 50 V at 1 mA sees its output voltage rise by 5 V. Its current rises by about", ["0.1 mA", "0.01 mA", "1 mA", "0.5 mA"], "A", "ΔV/r_o with r_o = 50 kΩ.", "Output resistance"],
      ],
    },
    "Differential amplifiers": {
      lesson: [
        { id: "gains", type: "formula", label: "BJT pair (tail resistance R_EE, collector R_C)", expression: "A_d (differential output) = g_m R_C;  single-ended A_d = g_m R_C/2;  A_cm (single-ended) ≈ R_C/(2R_EE)" },
        { id: "cmrr", type: "formula", label: "Common-mode rejection", expression: "CMRR = |A_d/A_cm|;  in dB: 20 log CMRR" },
        { id: "tip", type: "callout", variant: "tip", body: "A current-source tail (very large R_EE) gives a high CMRR." },
      ],
      mcqs: [
        ["EASY", "An ideal differential amplifier rejects", ["common-mode signals", "differential signals", "all signals", "DC only"], "A", "Amplifies the difference.", "Principle"],
        ["EASY", "CMRR is defined as", ["|A_d/A_cm|", "|A_cm/A_d|", "A_d × A_cm", "A_d − A_cm"], "A", "Larger is better.", "CMRR"],
        ["MEDIUM", "Each transistor carries 1 mA (V_T = 25 mV) and R_C = 5 kΩ. The differential-output gain is", ["200", "100", "400", "40"], "A", "g_m R_C = 0.04 × 5000.", "Gain"],
        ["MEDIUM", "A_d = 100 and A_cm = 0.01 give a CMRR of", ["80 dB", "40 dB", "100 dB", "60 dB"], "A", "20 log 10⁴.", "CMRR"],
        ["HARD", "With R_C = 5 kΩ, R_EE = 50 kΩ and g_m = 40 mS, the single-ended CMRR is about", ["66 dB", "80 dB", "46 dB", "40 dB"], "A", "(100)/(0.05) = 2000.", "CMRR"],
        ["HARD", "The CMRR of a differential pair is improved most by", ["replacing R_EE with a current source", "lowering R_C", "removing the tail", "raising V_T"], "A", "Raises R_EE.", "CMRR"],
      ],
    },
    "Dominant-pole compensation and phase margin": {
      lesson: [
        { id: "why", type: "text", heading: "Why compensate", body: "An op-amp has several poles; with feedback the loop can reach −180° while the gain is still above 1. A dominant pole makes the gain fall to 1 before the second pole adds much phase." },
        { id: "miller", type: "formula", label: "Miller compensation", expression: "ω_t = g_m1 / C_c;  phase margin ≈ 90° − tan⁻¹(ω_t/p₂)", note: "Miller compensation splits the poles: the dominant pole moves down and the second moves up." },
        { id: "pm", type: "table", caption: "Two-pole loop", headers: ["Second pole p₂", "Phase margin"], rows: [["= ω_t", "45°"], ["≈ 1.73 ω_t", "60°"], ["≫ ω_t", "→ 90°"]] },
      ],
      mcqs: [
        ["EASY", "Dominant-pole compensation is used to", ["ensure stability with enough phase margin", "raise the DC gain", "remove offset", "increase slew rate always"], "A", "Gain crosses 1 before extra phase.", "Purpose"],
        ["EASY", "Miller compensation causes", ["pole splitting", "pole merging", "zero cancellation only", "no change in poles"], "A", "Poles move apart.", "Miller"],
        ["MEDIUM", "g_m1 = 1 mS and C_c = 10 pF give a unity-gain frequency of about", ["15.9 MHz", "100 MHz", "1.59 MHz", "10 MHz"], "A", "10⁸ rad/s.", "Unity-gain frequency"],
        ["MEDIUM", "A two-pole loop whose second pole sits at the unity-gain frequency has a phase margin of", ["45°", "60°", "90°", "30°"], "A", "90° − 45°.", "Phase margin"],
        ["HARD", "For a 60° phase margin, the second pole should be at about", ["1.73 ω_t", "ω_t", "3 ω_t", "0.58 ω_t"], "A", "tan⁻¹(ω_t/p₂) = 30°.", "Phase margin"],
        ["HARD", "An op-amp with DC gain 10⁵ and dominant pole at 10 Hz has a unity-gain frequency of", ["1 MHz", "100 kHz", "10 MHz", "10 kHz"], "A", "Gain × pole.", "GBW"],
      ],
    },
  },

  "Digital Electronics": {
    "Static CMOS logic gates": {
      lesson: [
        { id: "struct", type: "text", heading: "Complementary networks", body: "An nMOS pull-down network (PDN) and its dual pMOS pull-up network (PUN). Series nMOS ↔ parallel pMOS. NAND: series nMOS, parallel pMOS; NOR: parallel nMOS, series pMOS. An N-input gate uses 2N transistors and is always inverting." },
        { id: "power", type: "formula", label: "Dynamic power", expression: "P = α C V_DD² f" },
        { id: "why", type: "callout", variant: "tip", body: "NAND is preferred to NOR: NOR stacks slow pMOS devices (holes are less mobile) in series." },
      ],
      mcqs: [
        ["EASY", "A static CMOS 2-input NAND uses how many transistors?", ["4", "2", "6", "8"], "A", "2N.", "NAND"],
        ["EASY", "In a CMOS NAND gate, the nMOS transistors are in", ["series", "parallel", "series–parallel", "cascode"], "A", "Output low only if all inputs high.", "NAND"],
        ["MEDIUM", "A static CMOS gate for F = (A(B + C))' needs how many transistors?", ["6", "4", "8", "3"], "A", "Three inputs, 2N.", "Complex gates"],
        ["MEDIUM", "C = 10 fF, V_DD = 1 V, f = 1 GHz and α = 0.1 give a dynamic power of", ["1 µW", "10 µW", "0.1 µW", "1 mW"], "A", "0.1 × 10⁻¹⁴ × 1 × 10⁹.", "Power"],
        ["HARD", "Halving V_DD at the same frequency cuts dynamic power to", ["1/4", "1/2", "1/8", "unchanged"], "A", "∝ V².", "Power"],
        ["HARD", "CMOS designers prefer NAND to NOR mainly because NOR has", ["series pMOS transistors, which are slow", "series nMOS transistors", "more static power", "no pull-up network"], "A", "Hole mobility is lower.", "Design"],
      ],
    },
    "Finite state machines and timing": {
      lesson: [
        { id: "fsm", type: "table", caption: "FSMs", headers: ["Type", "Output depends on"], rows: [["Moore", "Present state only"], ["Mealy", "Present state and inputs"]] },
        { id: "setup", type: "formula", label: "Timing", expression: "setup: T_clk ≥ t_cq + t_logic + t_setup − t_skew;  hold: t_cq(min) + t_logic(min) ≥ t_hold + t_skew" },
        { id: "states", type: "text", heading: "State encoding", body: "N states need ⌈log₂ N⌉ flip-flops in binary encoding (N in one-hot). A Mealy detector usually needs fewer states than the Moore version." },
      ],
      mcqs: [
        ["EASY", "A Moore machine's outputs depend on", ["the present state only", "inputs only", "state and inputs", "the clock only"], "A", "Mealy uses inputs too.", "FSM types"],
        ["EASY", "An FSM with 10 states needs at least", ["4 flip-flops", "3 flip-flops", "10 flip-flops", "5 flip-flops"], "A", "2⁴ ≥ 10.", "Encoding"],
        ["MEDIUM", "t_cq = 2 ns, t_logic = 5 ns and t_setup = 1 ns give a maximum clock of", ["125 MHz", "200 MHz", "142.9 MHz", "100 MHz"], "A", "1/8 ns.", "Setup"],
        ["MEDIUM", "t_cq(min) = 1 ns, t_logic(min) = 0.5 ns and t_hold = 2 ns. The hold constraint is", ["violated", "met", "met with 0.5 ns slack", "irrelevant"], "A", "1.5 < 2.", "Hold"],
        ["HARD", "Same setup path as before, but the capturing clock arrives 1 ns later. The maximum clock becomes about", ["142.9 MHz", "125 MHz", "111 MHz", "200 MHz"], "A", "T ≥ 8 − 1 ns.", "Clock skew"],
        ["HARD", "An overlapping Mealy detector for the sequence 101 needs how many states?", ["3", "4", "2", "5"], "A", "Moore needs 4.", "Sequence detector"],
      ],
    },
    "Semiconductor memories: ROM, SRAM, DRAM": {
      lesson: [
        { id: "types", type: "table", caption: "Memories", headers: ["Type", "Cell", "Notes"], rows: [["SRAM", "6 transistors", "Fast, no refresh; caches"], ["DRAM", "1 transistor + 1 capacitor", "Dense; must be refreshed"], ["ROM / PROM / EPROM / EEPROM / flash", "Varies", "Non-volatile"]] },
        { id: "org", type: "formula", label: "Organisation", expression: "2ⁿ words need n address lines;  chips = (total bits)/(bits per chip)" },
        { id: "ref", type: "text", heading: "Refresh", body: "Every DRAM row must be refreshed within the refresh period, so with R rows a row is refreshed every period/R." },
      ],
      mcqs: [
        ["EASY", "DRAM cells need", ["periodic refresh", "no power", "six transistors", "ultraviolet erasure"], "A", "Capacitor charge leaks.", "DRAM"],
        ["EASY", "A standard SRAM cell uses", ["6 transistors", "1 transistor and 1 capacitor", "2 transistors", "4 capacitors"], "A", "Cross-coupled inverters plus access devices.", "SRAM"],
        ["MEDIUM", "A 64K × 8 memory needs how many address lines?", ["16", "8", "64", "13"], "A", "2¹⁶ = 64K.", "Organisation"],
        ["MEDIUM", "How many 256K × 4 chips make a 1M × 8 memory?", ["8", "4", "16", "2"], "A", "4 in depth × 2 in width.", "Organisation"],
        ["HARD", "A DRAM with 8192 rows and a 64 ms refresh period refreshes one row about every", ["7.8 µs", "64 µs", "0.78 µs", "8 ms"], "A", "64 ms/8192.", "Refresh"],
        ["HARD", "Which keeps its data with the power off?", ["Flash", "SRAM", "DRAM", "A register file"], "A", "Floating-gate storage.", "Volatility"],
      ],
    },
  },
};
