// PH · Quantum Mechanics and Atomic and Molecular Physics topics: lessons and practice MCQs (original content). Keyed
// by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const PH_QUANTUM: Record<string, Record<string, TopicContent>> = {
  "Quantum Mechanics": {
    "Wave–particle duality and the wavefunction": {
      lesson: [
        { id: "dual", type: "formula", label: "Duality", expression: "de Broglie λ = h/p (electron through V volts: λ ≈ 1.226/√V nm);  photoelectric K_max = hν − φ;  Compton Δλ = (h/mₑc)(1 − cos θ), h/mₑc = 2.43 pm" },
        { id: "born", type: "text", heading: "The wavefunction", body: "ψ(x, t) carries all information about a state; |ψ|² dx is the probability of finding the particle in dx (Born rule), so ψ must be normalised: ∫|ψ|² dx = 1. Electron diffraction (Davisson–Germer) confirmed matter waves." },
      ],
      mcqs: [
        ["EASY", "The de Broglie wavelength is", ["h/p", "p/h", "hp", "h/E"], "A", "Matter waves.", "Duality"],
        ["EASY", "|ψ(x)|² is interpreted as a", ["probability density", "energy density", "charge", "velocity"], "A", "Born rule.", "Wavefunction"],
        ["MEDIUM", "Electrons accelerated through 100 V have wavelength about", ["0.12 nm", "1.2 nm", "0.012 nm", "12 nm"], "A", "1.226/√100.", "de Broglie"],
        ["MEDIUM", "The Compton shift at 90° scattering is about", ["2.43 pm", "4.86 pm", "1.21 pm", "0"], "A", "h/mₑc.", "Compton"],
        ["HARD", "ψ = A x on [0, 1] (zero elsewhere) is normalised when A equals", ["√3", "1", "√2", "3"], "A", "A²/3 = 1.", "Normalisation"],
        ["HARD", "ψ = A e^(−|x|) on the real line is normalised when A equals", ["1", "1/2", "√2", "2"], "A", "A² × 1 = 1.", "Normalisation"],
      ],
    },
    "Uncertainty principle": {
      lesson: [
        { id: "hup", type: "formula", label: "Uncertainty relations", expression: "ΔxΔp ≥ ħ/2;  generally σ_Aσ_B ≥ |⟨[A, B]⟩|/2;  energy–time ΔEΔt ≳ ħ/2 (natural linewidth Δν ≈ 1/(4πτ))" },
        { id: "txt", type: "text", heading: "Meaning", body: "Uncertainty is a property of states, not of measuring devices: no state has both sharp position and sharp momentum since [x, p] = iħ. Gaussian wave packets saturate the bound. Confinement raises kinetic energy, explaining atomic sizes and zero-point energy." },
      ],
      mcqs: [
        ["EASY", "The position–momentum uncertainty relation is", ["ΔxΔp ≥ ħ/2", "ΔxΔp = 0", "ΔxΔp ≤ ħ", "Δx = Δp"], "A", "Heisenberg.", "Relations"],
        ["EASY", "A state saturating the uncertainty bound is a", ["Gaussian wave packet", "plane wave", "delta function in x", "standing wave in a box"], "A", "Minimum uncertainty.", "Relations"],
        ["MEDIUM", "The commutator [x, p] equals", ["iħ", "0", "−iħ", "ħ"], "A", "Canonical.", "Commutators"],
        ["MEDIUM", "A state with lifetime 10 ns has a natural linewidth of about", ["8 MHz", "80 MHz", "0.8 MHz", "16 MHz"], "A", "1/(4πτ).", "Energy–time"],
        ["HARD", "An electron confined to Δx = 0.1 nm has Δp at least about", ["5.3 × 10⁻²⁵ kg·m/s", "5.3 × 10⁻²⁴ kg·m/s", "1.1 × 10⁻²⁴ kg·m/s", "5.3 × 10⁻²⁷ kg·m/s"], "A", "ħ/(2Δx).", "Confinement"],
        ["HARD", "The corresponding kinetic energy scale (Δp)²/2m is about", ["0.95 eV", "9.5 eV", "0.095 eV", "95 eV"], "A", "Atomic scale.", "Confinement"],
      ],
    },
    "Operators and the Hilbert-space formalism": {
      lesson: [
        { id: "op", type: "text", heading: "Postulates", body: "States are vectors |ψ⟩ in a Hilbert space; observables are Hermitian operators with real eigenvalues and orthogonal eigenvectors. Measuring A yields an eigenvalue aₙ with probability |⟨aₙ|ψ⟩|² and leaves the state in |aₙ⟩. Commuting observables share eigenvectors and can be known simultaneously. Time evolution is unitary, U = e^(−iHt/ħ)." },
        { id: "f", type: "formula", label: "Useful results", expression: "⟨A⟩ = ⟨ψ|A|ψ⟩;  p = −iħ d/dx has eigenfunctions e^(ikx) with eigenvalue ħk;  [x, p²] = 2iħp;  Ehrenfest: d⟨p⟩/dt = −⟨dV/dx⟩" },
      ],
      mcqs: [
        ["EASY", "Observables are represented by", ["Hermitian operators", "unitary operators only", "arbitrary matrices", "scalars"], "A", "Real eigenvalues.", "Postulates"],
        ["EASY", "Two observables can be measured simultaneously with arbitrary precision if their operators", ["commute", "anticommute", "are unitary", "are inverses"], "A", "Shared eigenbasis.", "Commutators"],
        ["MEDIUM", "The eigenfunction of p = −iħ d/dx with eigenvalue ħk is", ["e^(ikx)", "sin kx", "x", "e^(−kx²)"], "A", "Plane wave.", "Momentum"],
        ["MEDIUM", "[x, p²] equals", ["2iħp", "iħ", "0", "−2iħx"], "A", "[x, p]p + p[x, p].", "Commutators"],
        ["HARD", "For |ψ⟩ = (3|1⟩ + 4i|2⟩)/5, the probability of finding state |2⟩ is", ["0.64", "0.36", "0.8", "0.16"], "A", "|4i/5|².", "Measurement"],
        ["HARD", "If |1⟩ and |2⟩ have energies 1 and 4 units, ⟨E⟩ for that state is", ["2.92", "2.5", "3.4", "1.6"], "A", "0.36 + 0.64 × 4.", "Expectation"],
      ],
    },
    "Time-independent Schrödinger equation": {
      lesson: [
        { id: "tise", type: "formula", label: "Equation", expression: "−(ħ²/2m)ψ″ + Vψ = Eψ;  stationary states Ψ = ψ e^(−iEt/ħ);  free particle ψ = e^(ikx), E = ħ²k²/2m" },
        { id: "bc", type: "text", heading: "Conditions and properties", body: "ψ is continuous everywhere and ψ′ is continuous where V is finite. Bound states have discrete energies; in one dimension they are non-degenerate and the n-th state has n − 1 nodes. Superpositions of stationary states oscillate at frequencies (Eₘ − Eₙ)/h." },
        { id: "j", type: "formula", label: "Probability current", expression: "j = (ħ/m) Im(ψ*ψ′);  for ψ = Ae^(ikx), j = |A|²ħk/m" },
      ],
      mcqs: [
        ["EASY", "Stationary states have time dependence", ["e^(−iEt/ħ)", "e^(−Et)", "cos(Et)", "none"], "A", "Separation.", "Stationary states"],
        ["EASY", "Where V is finite, ψ and ψ′ must be", ["continuous", "zero", "discontinuous", "imaginary"], "A", "Boundary conditions.", "Conditions"],
        ["MEDIUM", "In one dimension, the third bound state has nodes numbering", ["2", "3", "1", "0"], "A", "n − 1.", "Nodes"],
        ["MEDIUM", "One-dimensional bound states are", ["non-degenerate", "doubly degenerate", "infinitely degenerate", "continuous"], "A", "Wronskian argument.", "Properties"],
        ["HARD", "The probability current of ψ = Ae^(ikx) is", ["|A|²ħk/m", "0", "|A|²k", "ħk/m²"], "A", "Plane wave.", "Current"],
        ["HARD", "A superposition of states with energies E₁ and E₂ has |Ψ|² oscillating at frequency", ["(E₂ − E₁)/h", "(E₁ + E₂)/h", "E₁/h", "0"], "A", "Beat.", "Superposition"],
      ],
    },
    "Step potential and tunnelling": {
      lesson: [
        { id: "step", type: "formula", label: "Potential step (E > V₀)", expression: "R = [(k₁ − k₂)/(k₁ + k₂)]², T = 1 − R, k₂ = √(2m(E − V₀))/ħ;  E < V₀: total reflection with evanescent decay length 1/κ" },
        { id: "bar", type: "formula", label: "Thick barrier", expression: "T ≈ 16(E/V₀)(1 − E/V₀) e^(−2κa) ≈ e^(−2κa), κ = √(2m(V₀ − E))/ħ" },
        { id: "app", type: "callout", variant: "note", body: "Tunnelling explains alpha decay, field emission, the scanning tunnelling microscope and tunnel diodes; T is extremely sensitive to barrier width." },
      ],
      mcqs: [
        ["EASY", "A quantum particle with E > V₀ at a step is", ["partly reflected", "never reflected", "always reflected", "absorbed"], "A", "Wave mismatch.", "Step"],
        ["EASY", "The scanning tunnelling microscope relies on", ["quantum tunnelling", "diffraction", "photoemission", "Compton scattering"], "A", "Current ∝ e^(−2κd).", "Applications"],
        ["MEDIUM", "Doubling a thick barrier's width changes T to roughly", ["T²", "2T", "T/2", "√T"], "A", "Exponential.", "Barrier"],
        ["MEDIUM", "Alpha decay is explained by", ["tunnelling through the Coulomb barrier", "beta emission", "electron capture", "fission"], "A", "Gamow.", "Applications"],
        ["HARD", "At a step with E = 2V₀, the reflection probability is about", ["0.029", "0.17", "0.5", "0.0"], "A", "k₂ = k₁/√2.", "Step"],
        ["HARD", "An electron with V₀ − E = 1 eV meets a 1 nm barrier. T ≈ e^(−2κa) is about", ["3.6 × 10⁻⁵", "3.6 × 10⁻³", "0.36", "3.6 × 10⁻¹⁰"], "A", "κ = 5.1 × 10⁹ m⁻¹.", "Barrier"],
      ],
    },
    "Finite square well": {
      lesson: [
        { id: "sol", type: "text", heading: "Bound states", body: "Inside the well ψ oscillates; outside it decays as e^(−κ|x|). Matching ψ and ψ′ gives transcendental equations (k tan(ka/2) = κ for even states) solved graphically. A one-dimensional well always has at least one bound state; energies lie below the corresponding infinite-well values because the wavefunction leaks into the barriers." },
        { id: "n", type: "formula", label: "Number of bound states (width L, depth V₀)", expression: "N = ⌈L√(2mV₀)/(πħ)⌉" },
      ],
      mcqs: [
        ["EASY", "A one-dimensional finite well always has at least", ["one bound state", "two bound states", "no bound states", "infinitely many bound states"], "A", "Even ground state.", "Bound states"],
        ["EASY", "Outside a finite well, a bound-state wavefunction", ["decays exponentially", "oscillates", "grows", "is zero exactly"], "A", "Classically forbidden.", "Wavefunctions"],
        ["MEDIUM", "Finite-well energies compared with those of an infinite well of the same width are", ["lower", "higher", "equal", "zero"], "A", "Leakage lengthens wavelength.", "Energies"],
        ["MEDIUM", "Making a finite well deeper", ["adds bound states", "removes bound states", "has no effect", "makes energies positive"], "A", "N grows with √V₀.", "Bound states"],
        ["HARD", "An electron well of depth 10 eV and width 1 nm holds bound states numbering", ["6", "5", "3", "10"], "A", "⌈5.16⌉.", "Counting"],
        ["HARD", "For even states, the matching condition is", ["k tan(ka/2) = κ", "k cot(ka/2) = κ", "k = κ", "tan(ka) = 0"], "A", "Odd: −k cot(ka/2) = κ.", "Matching"],
      ],
    },
    "Particle in a box (one and three dimensions)": {
      lesson: [
        { id: "1d", type: "formula", label: "One dimension", expression: "Eₙ = n²h²/(8mL²), ψₙ = √(2/L) sin(nπx/L);  electron in L = 1 nm: E₁ ≈ 0.376 eV" },
        { id: "3d", type: "formula", label: "Cubic box", expression: "E = (h²/8mL²)(n_x² + n_y² + n_z²);  degeneracy = number of (n_x, n_y, n_z) giving the same sum" },
      ],
      mcqs: [
        ["EASY", "Particle-in-a-box energies scale with quantum number as", ["n²", "n", "√n", "1/n²"], "A", "Standing waves.", "1D"],
        ["EASY", "The ground-state energy of a box is", ["non-zero", "zero", "negative", "infinite"], "A", "Zero-point energy.", "1D"],
        ["MEDIUM", "In a cubic box, the level with n_x² + n_y² + n_z² = 6 is", ["3-fold degenerate", "non-degenerate", "6-fold degenerate", "2-fold degenerate"], "A", "Permutations of (1, 1, 2).", "3D"],
        ["MEDIUM", "In a cubic box, the level from (1, 2, 3) is", ["6-fold degenerate", "3-fold degenerate", "1-fold", "9-fold"], "A", "3! permutations.", "3D"],
        ["HARD", "An electron in a 1 nm box has ground-state energy about", ["0.38 eV", "3.8 eV", "0.038 eV", "1.5 eV"], "A", "h²/8mL².", "1D"],
        ["HARD", "The photon emitted in its n = 2 → 1 transition has wavelength about", ["1100 nm", "550 nm", "3300 nm", "110 nm"], "A", "ΔE = 3E₁ = 1.13 eV.", "Transitions"],
      ],
    },
    "Delta-function potentials": {
      lesson: [
        { id: "att", type: "formula", label: "Attractive delta V = −αδ(x)", expression: "one bound state: ψ ∝ e^(−κ|x|), κ = mα/ħ², E = −mα²/(2ħ²);  ψ′ jumps by −(2mα/ħ²)ψ(0)" },
        { id: "scat", type: "formula", label: "Scattering", expression: "T = 1/(1 + mα²/(2ħ²E));  same for attractive and repulsive deltas" },
        { id: "dbl", type: "callout", variant: "note", body: "A double attractive delta has a symmetric bound state always and an antisymmetric one only if the wells are far enough apart; the splitting models a covalent bond." },
      ],
      mcqs: [
        ["EASY", "A single attractive delta potential has bound states numbering", ["1", "0", "2", "infinitely many"], "A", "Exactly one.", "Bound states"],
        ["EASY", "A repulsive delta potential has bound states numbering", ["0", "1", "2", "infinite"], "A", "No well.", "Bound states"],
        ["MEDIUM", "At a delta potential, the wavefunction is continuous but its derivative", ["jumps", "is continuous", "is zero", "diverges"], "A", "Integrate the TISE.", "Matching"],
        ["MEDIUM", "A double attractive delta always has a bound state that is", ["symmetric", "antisymmetric", "unbound", "degenerate"], "A", "Ground state.", "Double delta"],
        ["HARD", "The transmission through a delta barrier at E = mα²/(2ħ²) is", ["1/2", "1", "1/4", "0"], "A", "1/(1 + 1).", "Scattering"],
        ["HARD", "Doubling α makes the bound-state energy", ["four times more negative", "twice as negative", "unchanged", "half"], "A", "∝ α².", "Bound states"],
      ],
    },
    "Harmonic oscillator and degeneracy": {
      lesson: [
        { id: "ho", type: "formula", label: "1D oscillator", expression: "Eₙ = (n + ½)ħω;  a†|n⟩ = √(n + 1)|n + 1⟩, a|n⟩ = √n|n − 1⟩;  ground ⟨x²⟩ = ħ/(2mω)" },
        { id: "3d", type: "formula", label: "3D isotropic oscillator", expression: "E_N = (N + 3/2)ħω, N = n_x + n_y + n_z;  degeneracy (N + 1)(N + 2)/2" },
        { id: "txt", type: "callout", variant: "note", body: "Eigenfunctions are Hermite polynomials times a Gaussian, alternating in parity. Degeneracy reflects symmetry: the 3D oscillator's is larger than rotational symmetry alone requires." },
      ],
      mcqs: [
        ["EASY", "The ground-state energy of a quantum oscillator is", ["½ħω", "0", "ħω", "3/2 ħω"], "A", "Zero-point energy.", "1D"],
        ["EASY", "Oscillator energy levels are", ["equally spaced", "spaced as n²", "spaced as 1/n²", "continuous"], "A", "ħω steps.", "1D"],
        ["MEDIUM", "a†|3⟩ equals", ["2|4⟩", "√3|4⟩", "4|4⟩", "√3|2⟩"], "A", "√(n + 1).", "Ladder operators"],
        ["MEDIUM", "With ħω = 0.1 eV, the n = 2 level has energy", ["0.25 eV", "0.2 eV", "0.3 eV", "0.15 eV"], "A", "2.5ħω.", "1D"],
        ["HARD", "The N = 2 level of the 3D isotropic oscillator is degenerate with multiplicity", ["6", "3", "4", "9"], "A", "3 × 4/2.", "Degeneracy"],
        ["HARD", "The N = 3 level of the 3D isotropic oscillator has degeneracy", ["10", "6", "8", "12"], "A", "4 × 5/2.", "Degeneracy"],
      ],
    },
    "Central potentials and the hydrogen atom": {
      lesson: [
        { id: "cp", type: "text", heading: "Central potentials", body: "For V(r), ψ = R(r)Y_lm(θ, φ); the radial equation contains the centrifugal term l(l + 1)ħ²/(2mr²). The number of radial nodes is n − l − 1." },
        { id: "h", type: "formula", label: "Hydrogen-like atoms", expression: "Eₙ = −13.6 Z²/n² eV;  degeneracy n² (2n² with spin);  a₀ = 0.529 Å;  1s: most probable r = a₀, ⟨r⟩ = 1.5a₀" },
      ],
      mcqs: [
        ["EASY", "The ground-state energy of hydrogen is", ["−13.6 eV", "−3.4 eV", "−54.4 eV", "0"], "A", "n = 1.", "Hydrogen"],
        ["EASY", "Ignoring spin, the n = 3 level of hydrogen is degenerate with multiplicity", ["9", "3", "18", "6"], "A", "n².", "Degeneracy"],
        ["MEDIUM", "The ground-state energy of He⁺ is", ["−54.4 eV", "−13.6 eV", "−27.2 eV", "−108.8 eV"], "A", "Z² = 4.", "Hydrogen-like"],
        ["MEDIUM", "A 4s orbital has radial nodes numbering", ["3", "4", "0", "1"], "A", "n − l − 1.", "Nodes"],
        ["HARD", "The mean radius of the hydrogen 1s state is", ["1.5a₀", "a₀", "2a₀", "0.5a₀"], "A", "⟨r⟩ = 3a₀/2.", "Radial"],
        ["HARD", "The most probable electron–proton distance in the 1s state is", ["a₀", "1.5a₀", "0", "2a₀"], "A", "Maximum of r²|R|².", "Radial"],
      ],
    },
    "Orbital and spin angular momentum": {
      lesson: [
        { id: "l", type: "formula", label: "Angular momentum", expression: "L²|l, m⟩ = l(l + 1)ħ²|l, m⟩, L_z|l, m⟩ = mħ|l, m⟩, m = −l, …, l;  [L_x, L_y] = iħL_z" },
        { id: "s", type: "text", heading: "Spin", body: "Spin is intrinsic angular momentum with half-integer values allowed. For spin ½, S² = ¾ħ² and S = (ħ/2)σ with Pauli matrices σ_x, σ_y, σ_z (σᵢ² = I, eigenvalues ±1). The Stern–Gerlach experiment splits a silver beam into two." },
      ],
      mcqs: [
        ["EASY", "For given l, m takes a number of values equal to", ["2l + 1", "l", "2l", "l + 1"], "A", "−l to l.", "Quantum numbers"],
        ["EASY", "The Stern–Gerlach experiment with silver atoms gives beams numbering", ["2", "3", "1", "4"], "A", "Spin ½.", "Spin"],
        ["MEDIUM", "The magnitude of L for l = 2 is", ["√6 ħ", "2ħ", "6ħ", "√2 ħ"], "A", "√(l(l + 1)).", "Magnitude"],
        ["MEDIUM", "The eigenvalues of σ_x are", ["±1", "±ħ", "0 and 1", "±i"], "A", "Pauli matrix.", "Spin"],
        ["HARD", "For l = 1, m = 1, the angle between L and the z-axis is", ["45°", "30°", "60°", "0°"], "A", "cos θ = 1/√2.", "Vector model"],
        ["HARD", "S² for a spin-½ particle equals", ["(3/4)ħ²", "(1/4)ħ²", "ħ²", "(1/2)ħ²"], "A", "s(s + 1)ħ².", "Spin"],
      ],
    },
    "Addition of angular momenta": {
      lesson: [
        { id: "add", type: "formula", label: "Rules", expression: "j = |j₁ − j₂|, …, j₁ + j₂;  total states (2j₁ + 1)(2j₂ + 1);  coefficients ⟨j₁m₁; j₂m₂|jm⟩ are Clebsch–Gordan coefficients" },
        { id: "ls", type: "formula", label: "Spin–orbit expectation", expression: "⟨L·S⟩ = ½[j(j + 1) − l(l + 1) − s(s + 1)]ħ²" },
        { id: "ex", type: "callout", variant: "note", body: "Two spin-½ particles combine into a triplet (S = 1, symmetric) and a singlet (S = 0, antisymmetric)." },
      ],
      mcqs: [
        ["EASY", "Two spin-½ particles combine to total spin", ["0 or 1", "1/2 only", "1 only", "0, 1 or 2"], "A", "Singlet + triplet.", "Spins"],
        ["EASY", "Combining l = 1 with s = ½ gives j =", ["3/2 and 1/2", "1 and 0", "3/2 only", "1/2 only"], "A", "|l − s| to l + s.", "Rules"],
        ["MEDIUM", "The singlet state of two spins is", ["antisymmetric", "symmetric", "three-fold degenerate", "unbound"], "A", "S = 0.", "Spins"],
        ["MEDIUM", "Combining j₁ = 1 and j₂ = 1 gives total j values", ["0, 1 and 2", "1 and 2", "0 and 2", "2 only"], "A", "Triangle rule.", "Rules"],
        ["HARD", "For l = 1, s = ½, j = 3/2, ⟨L·S⟩ equals", ["ħ²/2", "−ħ²", "ħ²", "0"], "A", "½(15/4 − 2 − 3/4).", "Spin–orbit"],
        ["HARD", "For l = 1, s = ½, j = 1/2, ⟨L·S⟩ equals", ["−ħ²", "ħ²/2", "−ħ²/2", "0"], "A", "½(3/4 − 2 − 3/4).", "Spin–orbit"],
      ],
    },
    "Variational method": {
      lesson: [
        { id: "pr", type: "formula", label: "Variational principle", expression: "for any trial |ψ⟩: E₀ ≤ ⟨ψ|H|ψ⟩/⟨ψ|ψ⟩;  minimise over parameters for the best upper bound" },
        { id: "ex", type: "table", caption: "Examples", headers: ["Problem and trial", "Result"], rows: [["Harmonic oscillator, Gaussian", "Exact ½ħω"], ["Hydrogen, Gaussian", "−(8/3π)13.6 ≈ −11.5 eV (exact −13.6)"], ["Helium, screened hydrogenic Z_eff = 27/16", "−(27/16)² × 27.2 ≈ −77.5 eV (experiment −79.0 eV)"]] },
      ],
      mcqs: [
        ["EASY", "The variational method gives for the ground-state energy", ["an upper bound", "a lower bound", "the exact value always", "no bound"], "A", "Variational principle.", "Principle"],
        ["EASY", "A Gaussian trial function for the harmonic oscillator gives", ["the exact ground energy", "a poor estimate", "zero", "a lower bound"], "A", "Exact form.", "Examples"],
        ["MEDIUM", "Adding more parameters to a trial function can make the estimate", ["lower or equal (closer to E₀)", "higher", "below E₀", "undefined"], "A", "Larger trial space.", "Principle"],
        ["MEDIUM", "In the helium variational calculation, the optimal Z_eff is", ["27/16", "2", "1", "16/27"], "A", "Screening.", "Helium"],
        ["HARD", "That helium estimate of the ground energy is about", ["−77.5 eV", "−108.8 eV", "−54.4 eV", "−79.0 eV"], "A", "(27/16)² × 27.2.", "Helium"],
        ["HARD", "A Gaussian trial for hydrogen gives a ground energy of about", ["−11.5 eV", "−13.6 eV", "−15.2 eV", "−6.8 eV"], "A", "(8/3π) × 13.6.", "Hydrogen"],
      ],
    },
    "Time-independent perturbation theory": {
      lesson: [
        { id: "nd", type: "formula", label: "Non-degenerate", expression: "Eₙ⁽¹⁾ = ⟨n|H′|n⟩;  Eₙ⁽²⁾ = Σ_{m≠n} |⟨m|H′|n⟩|²/(Eₙ − Eₘ) (always negative for the ground state)" },
        { id: "deg", type: "text", heading: "Degenerate case", body: "Within a degenerate level, diagonalise H′ in the degenerate subspace; its eigenvalues are the first-order shifts. Example: the linear Stark effect splits hydrogen n = 2 by ±3eEa₀." },
        { id: "ex", type: "callout", variant: "note", body: "A charged oscillator in a field E (H′ = −qEx) has zero first-order shift and second-order shift −q²E²/(2mω²), which is also exact." },
      ],
      mcqs: [
        ["EASY", "The first-order energy correction is", ["⟨n|H′|n⟩", "Σ|⟨m|H′|n⟩|²", "0 always", "⟨n|H|n⟩"], "A", "Expectation of H′.", "Non-degenerate"],
        ["EASY", "The second-order correction to the ground-state energy is always", ["negative (or zero)", "positive", "zero", "imaginary"], "A", "Denominators negative.", "Second order"],
        ["MEDIUM", "For degenerate levels, one must first", ["diagonalise H′ in the degenerate subspace", "ignore H′", "use second order only", "change the potential"], "A", "Good basis.", "Degenerate"],
        ["MEDIUM", "A constant perturbation V₀ over half of an infinite well shifts every level at first order by", ["V₀/2", "V₀", "0", "2V₀"], "A", "Probability ½ in each half.", "Examples"],
        ["HARD", "The first-order shift of an oscillator in a uniform field (H′ = −qEx) is", ["0", "−qE", "qE²", "½ħω"], "A", "⟨x⟩ = 0.", "Examples"],
        ["HARD", "The linear Stark shifts of hydrogen n = 2 are", ["0, 0 and ±3eEa₀", "±eEa₀ only", "all zero", "±6eEa₀"], "A", "Mixing of 2s and 2p₀.", "Degenerate"],
      ],
    },
    "Scattering and the Born approximation": {
      lesson: [
        { id: "cs", type: "formula", label: "Cross-sections", expression: "dσ/dΩ = |f(θ)|²;  first Born f(θ) = −(m/2πħ²)∫e^(iq·r)V(r) d³r, q = 2k sin(θ/2);  optical theorem σ_tot = (4π/k) Im f(0)" },
        { id: "ex", type: "text", heading: "Examples", body: "For a Yukawa potential βe^(−µr)/r, f = −2mβ/(ħ²(µ² + q²)); letting µ → 0 gives the Rutherford result dσ/dΩ ∝ 1/sin⁴(θ/2). Low-energy scattering from a hard sphere of radius a is pure s-wave with σ = 4πa², four times the geometric area." },
      ],
      mcqs: [
        ["EASY", "The differential cross-section equals", ["|f(θ)|²", "f(θ)", "Im f(0)", "4πf"], "A", "Definition.", "Cross-sections"],
        ["EASY", "The Born approximation is most reliable for", ["weak potentials or high energies", "very strong potentials", "bound states", "zero energy only"], "A", "First-order.", "Born"],
        ["MEDIUM", "The momentum transfer at scattering angle 60° equals", ["k", "2k", "k/2", "0"], "A", "2k sin 30°.", "Kinematics"],
        ["MEDIUM", "The optical theorem relates the total cross-section to", ["Im f(0)", "Re f(π)", "|f|² at 90°", "the phase of f"], "A", "Unitarity.", "Theorems"],
        ["HARD", "Rutherford scattering at 90° compared with 180° is more probable by a factor of", ["4", "2", "16", "1"], "A", "1/sin⁴(θ/2): 4 vs 1.", "Rutherford"],
        ["HARD", "Low-energy scattering from a hard sphere of radius a has σ =", ["4πa²", "πa²", "2πa²", "0"], "A", "s-wave limit.", "Hard sphere"],
      ],
    },
  },

  "Atomic and Molecular Physics": {
    "Spectra of one- and many-electron atoms": {
      lesson: [
        { id: "ryd", type: "formula", label: "Hydrogen-like spectra", expression: "1/λ = RZ²(1/n₁² − 1/n₂²), R = 1.097 × 10⁷ m⁻¹;  Lyman (n₁ = 1, UV), Balmer (2, visible), Paschen (3, IR)" },
        { id: "many", type: "text", heading: "Many-electron atoms", body: "In alkali atoms the valence electron sees a partly screened nucleus: E = −13.6/(n − δ_l)² eV with quantum defect δ_l largest for penetrating s orbitals. Helium has singlet (para) and triplet (ortho) systems. Characteristic X-rays follow Moseley's law √ν ∝ (Z − σ), with Kα ≈ 10.2(Z − 1)² eV." },
      ],
      mcqs: [
        ["EASY", "The visible hydrogen lines belong to the", ["Balmer series", "Lyman series", "Paschen series", "Brackett series"], "A", "n₁ = 2.", "Series"],
        ["EASY", "Quantum defects are largest for", ["s orbitals", "d orbitals", "f orbitals", "p orbitals"], "A", "Penetration.", "Alkali atoms"],
        ["MEDIUM", "The series limit of the Balmer series is about", ["365 nm", "656 nm", "91 nm", "122 nm"], "A", "4/R.", "Series"],
        ["MEDIUM", "The Lyman series limit is about", ["91 nm", "122 nm", "365 nm", "656 nm"], "A", "1/R.", "Series"],
        ["HARD", "The Hα line (3 → 2) has wavelength about", ["656 nm", "486 nm", "434 nm", "589 nm"], "A", "R(1/4 − 1/9).", "Series"],
        ["HARD", "Moseley's law gives the Kα energy of copper (Z = 29) as about", ["8.0 keV", "4.0 keV", "16 keV", "0.8 keV"], "A", "10.2 × 28² eV.", "X-rays"],
      ],
    },
    "L–S and j–j coupling": {
      lesson: [
        { id: "ls", type: "text", heading: "Coupling schemes", body: "In light atoms (Russell–Saunders, L–S coupling) orbital angular momenta add to L, spins to S, then J = L + S; levels are labelled ²ˢ⁺¹L_J. In heavy atoms spin–orbit coupling dominates, so each electron's jᵢ forms first and the jᵢ add to J (j–j coupling)." },
        { id: "hund", type: "table", caption: "Hund's rules (ground term)", headers: ["Rule", "Statement"], rows: [["1", "Maximise S"], ["2", "Then maximise L"], ["3", "J = |L − S| if the shell is less than half full, L + S if more than half full"]] },
        { id: "ex", type: "callout", variant: "note", body: "Examples: C (2p²) ³P₀; N (2p³) ⁴S₃/₂; O (2p⁴) ³P₂. The p² configuration gives terms ¹S, ¹D and ³P. Landé interval rule: E(J) − E(J − 1) ∝ J." },
      ],
      mcqs: [
        ["EASY", "L–S coupling applies best to", ["light atoms", "heavy atoms", "nuclei", "molecules only"], "A", "Weak spin–orbit.", "Coupling"],
        ["EASY", "Hund's first rule says the ground term has", ["maximum S", "minimum S", "maximum J", "L = 0"], "A", "Exchange.", "Hund's rules"],
        ["MEDIUM", "The ground term of carbon (2p²) is", ["³P₀", "³P₂", "¹D₂", "¹S₀"], "A", "Less than half full: J = |L − S|.", "Hund's rules"],
        ["MEDIUM", "The ground term of oxygen (2p⁴) is", ["³P₂", "³P₀", "¹D₂", "⁴S₃/₂"], "A", "More than half full.", "Hund's rules"],
        ["HARD", "The number of states (M_L, M_S combinations) in the ³P term is", ["9", "3", "6", "5"], "A", "(2L + 1)(2S + 1).", "Terms"],
        ["HARD", "The terms arising from an np² configuration are", ["¹S, ¹D and ³P", "³S, ³D and ¹P", "¹P, ³P and ¹D", "²P only"], "A", "Pauli principle.", "Terms"],
      ],
    },
    "Fine and hyperfine structure": {
      lesson: [
        { id: "fine", type: "text", heading: "Fine structure", body: "Spin–orbit coupling, relativistic kinetic energy and the Darwin term split levels by amounts ∝ α²Z⁴/n³ (α ≈ 1/137). The sodium D doublet (589.0 and 589.6 nm) is the classic example. QED adds the Lamb shift (≈ 1057 MHz between 2S₁/₂ and 2P₁/₂ in hydrogen)." },
        { id: "hfs", type: "formula", label: "Hyperfine structure", expression: "F = J + I (nuclear spin);  F = |J − I|, …, J + I;  hydrogen 1s F = 1 ↔ 0 gives the 21 cm (1420 MHz) line, ΔE ≈ 5.9 × 10⁻⁶ eV" },
      ],
      mcqs: [
        ["EASY", "The 21 cm hydrogen line comes from", ["hyperfine splitting of the ground state", "the Balmer series", "the Lamb shift", "fine structure of n = 2"], "A", "Electron–proton spin flip.", "Hyperfine"],
        ["EASY", "Fine structure scales with the fine-structure constant as", ["α²", "α", "α³", "1/α"], "A", "Relativistic correction.", "Fine structure"],
        ["MEDIUM", "The Lamb shift is explained by", ["quantum electrodynamics", "spin–orbit coupling", "nuclear size only", "the Zeeman effect"], "A", "Vacuum fluctuations.", "Lamb shift"],
        ["MEDIUM", "J = 1/2 combined with I = 3/2 gives F values", ["1 and 2", "1/2 and 3/2", "0, 1 and 2", "2 only"], "A", "|J − I| to J + I.", "Hyperfine"],
        ["HARD", "The 21 cm transition energy is about", ["5.9 × 10⁻⁶ eV", "5.9 × 10⁻³ eV", "1.4 × 10⁻⁶ eV", "10.2 eV"], "A", "h × 1.42 GHz.", "Hyperfine"],
        ["HARD", "The sodium D-line splitting is about", ["0.6 nm", "6 nm", "0.06 nm", "60 nm"], "A", "589.0/589.6.", "Fine structure"],
      ],
    },
    "Zeeman, Paschen–Back and Stark effects": {
      lesson: [
        { id: "z", type: "formula", label: "Zeeman effect", expression: "ΔE = g_J µ_B B m_J;  g_J = 1 + [J(J + 1) + S(S + 1) − L(L + 1)]/[2J(J + 1)];  µ_B = 5.79 × 10⁻⁵ eV/T" },
        { id: "txt", type: "text", heading: "Regimes", body: "For S = 0 (normal Zeeman effect) every line splits into three components separated by µ_B B (≈ 14 GHz/T). With spin (anomalous effect) the pattern depends on g_J. In strong fields L and S decouple (Paschen–Back). An electric field gives the Stark effect: linear for degenerate hydrogen levels, quadratic otherwise." },
      ],
      mcqs: [
        ["EASY", "The normal Zeeman effect splits a line into", ["three components", "two components", "four components", "six components"], "A", "Δm = 0, ±1.", "Zeeman"],
        ["EASY", "Splitting of spectral lines in an electric field is the", ["Stark effect", "Zeeman effect", "Raman effect", "Compton effect"], "A", "Definition.", "Stark"],
        ["MEDIUM", "In very strong magnetic fields, L and S decouple. This is the", ["Paschen–Back effect", "anomalous Zeeman effect", "Lamb shift", "Stark effect"], "A", "Strong field.", "Paschen–Back"],
        ["MEDIUM", "The Landé g-factor of ²S₁/₂ is", ["2", "2/3", "4/3", "1"], "A", "L = 0.", "Landé"],
        ["HARD", "The Landé g-factor of ²P₃/₂ is", ["4/3", "2/3", "2", "1"], "A", "1 + (15/4 + 3/4 − 2)/(15/2).", "Landé"],
        ["HARD", "The normal Zeeman splitting at 1 T corresponds to a frequency of about", ["14 GHz", "1.4 GHz", "140 GHz", "28 GHz"], "A", "eB/4πm.", "Zeeman"],
      ],
    },
    "Electric dipole selection rules": {
      lesson: [
        { id: "rules", type: "table", caption: "Electric dipole (E1) rules", headers: ["Quantity", "Rule"], rows: [["Single electron l", "Δl = ±1 (parity must change)"], ["m", "Δm = 0, ±1"], ["S", "ΔS = 0"], ["L", "ΔL = 0, ±1 (L = 0 ↔ 0 forbidden)"], ["J", "ΔJ = 0, ±1 (J = 0 ↔ 0 forbidden)"]] },
        { id: "mol", type: "text", heading: "Molecules and forbidden lines", body: "Pure rotational transitions need a permanent dipole (ΔJ = ±1); vibrational transitions need a changing dipole (Δv = ±1 in the harmonic limit); Raman transitions follow ΔJ = 0, ±2. Forbidden transitions make metastable states, e.g. hydrogen 2s decays by two-photon emission." },
      ],
      mcqs: [
        ["EASY", "Electric dipole transitions require Δl =", ["±1", "0", "±2", "any value"], "A", "Photon carries one unit.", "Rules"],
        ["EASY", "The hydrogen 2s state is metastable because 2s → 1s is", ["dipole forbidden", "too fast", "allowed but weak in energy", "a magnetic transition only"], "A", "Δl = 0.", "Forbidden"],
        ["MEDIUM", "Which transition is allowed?", ["3d → 2p", "3d → 1s", "2s → 1s", "3p → 2p"], "A", "Δl = ±1.", "Rules"],
        ["MEDIUM", "Electric dipole transitions require the parity to", ["change", "stay the same", "double", "vanish"], "A", "Odd operator.", "Rules"],
        ["HARD", "The rotational Raman selection rule for linear molecules is", ["ΔJ = 0, ±2", "ΔJ = ±1", "ΔJ = ±3", "no restriction"], "A", "Two-photon.", "Molecules"],
        ["HARD", "Homonuclear diatomics such as N₂ show no pure rotational absorption because they", ["lack a permanent dipole", "do not rotate", "are too heavy", "have no electrons"], "A", "Symmetric.", "Molecules"],
      ],
    },
    "Rotational and vibrational spectra of diatomic molecules": {
      lesson: [
        { id: "rot", type: "formula", label: "Rigid rotor", expression: "E_J = BJ(J + 1), B = h/(8π²cI) cm⁻¹;  absorption lines at 2B(J + 1), spaced 2B;  I = µr²" },
        { id: "vib", type: "formula", label: "Vibration", expression: "ν̃ = (1/2πc)√(k/µ);  anharmonic (Morse) levels converge, allowing overtones;  rovibrational P (ΔJ = −1) and R (ΔJ = +1) branches, no Q branch for simple diatomics" },
      ],
      mcqs: [
        ["EASY", "Rotational absorption lines of a rigid rotor are spaced by", ["2B", "B", "4B", "B/2"], "A", "Differences of BJ(J + 1).", "Rotation"],
        ["EASY", "A diatomic's vibrational frequency increases with", ["bond force constant", "reduced mass", "bond length", "temperature"], "A", "√(k/µ).", "Vibration"],
        ["MEDIUM", "Overtones appear in vibrational spectra because of", ["anharmonicity", "rotation", "electron spin", "nuclear spin"], "A", "Morse potential.", "Vibration"],
        ["MEDIUM", "A diatomic rovibrational band usually lacks the", ["Q branch", "P branch", "R branch", "band origin"], "A", "ΔJ = 0 forbidden.", "Rovibrational"],
        ["HARD", "HCl with B ≈ 10.6 cm⁻¹ has rotational lines spaced about", ["21 cm⁻¹", "10.6 cm⁻¹", "42 cm⁻¹", "5.3 cm⁻¹"], "A", "2B.", "Rotation"],
        ["HARD", "CO (ν̃ = 2143 cm⁻¹, µ = 6.86 u) has a force constant of about", ["1860 N/m", "186 N/m", "18 600 N/m", "500 N/m"], "A", "(2πcν̃)²µ.", "Vibration"],
      ],
    },
    "Electronic spectra and the Franck–Condon principle": {
      lesson: [
        { id: "fc", type: "text", heading: "Franck–Condon principle", body: "Electronic transitions are fast compared with nuclear motion, so they are vertical on a potential-energy diagram; vibrational band intensities are proportional to the overlap |⟨v′|v″⟩|². This produces vibrational progressions in absorption and emission." },
        { id: "d", type: "formula", label: "Dissociation energy", expression: "D₀ = D_e − ½hcω̃ (zero-point correction);  Birge–Sponer extrapolation from converging levels" },
        { id: "fl", type: "callout", variant: "note", body: "Fluorescence is red-shifted from absorption (Stokes shift) and comes from the lowest excited state (Kasha's rule); phosphorescence is slow triplet emission." },
      ],
      mcqs: [
        ["EASY", "In the Franck–Condon picture, electronic transitions are", ["vertical", "horizontal", "slow compared with vibration", "forbidden"], "A", "Nuclei frozen.", "Franck–Condon"],
        ["EASY", "Phosphorescence is slow because it involves", ["a spin-forbidden triplet–singlet transition", "a fast allowed transition", "nuclear motion only", "rotations"], "A", "ΔS ≠ 0.", "Emission"],
        ["MEDIUM", "Vibrational band intensities in electronic spectra depend on", ["overlap of vibrational wavefunctions", "rotational constants only", "nuclear spin", "the Zeeman effect"], "A", "Franck–Condon factors.", "Franck–Condon"],
        ["MEDIUM", "Kasha's rule states that fluorescence occurs from", ["the lowest excited state of a given multiplicity", "the highest excited state", "the ground state", "any state equally"], "A", "Fast internal conversion.", "Emission"],
        ["HARD", "H₂ with D_e = 4.75 eV and ω̃ = 4400 cm⁻¹ has D₀ of about", ["4.48 eV", "4.75 eV", "5.02 eV", "4.20 eV"], "A", "Subtract 0.27 eV.", "Dissociation"],
        ["HARD", "If the excited-state equilibrium bond is much longer, the absorption spectrum shows", ["a long vibrational progression", "a single 0–0 line", "no absorption", "only rotational lines"], "A", "Displaced curves.", "Franck–Condon"],
      ],
    },
    "Raman spectroscopy": {
      lesson: [
        { id: "pr", type: "text", heading: "Principle", body: "Raman scattering is inelastic light scattering: Stokes lines lie at lower frequency (molecule gains energy), anti-Stokes lines at higher. A mode is Raman active if it changes the polarisability. For molecules with a centre of symmetry, modes are either IR or Raman active but not both (mutual exclusion), e.g. the CO₂ symmetric stretch is Raman active only." },
        { id: "f", type: "formula", label: "Relations", expression: "anti-Stokes/Stokes intensity ≈ e^(−hcν̃/kT) (times a ν⁴ factor);  rotational Raman ΔJ = ±2, first lines at 6B then spaced 4B;  Stokes wavenumber = ν̃₀ − ν̃_vib" },
      ],
      mcqs: [
        ["EASY", "Stokes Raman lines appear at", ["lower frequency than the laser", "higher frequency", "the same frequency", "zero frequency"], "A", "Energy given to molecule.", "Principle"],
        ["EASY", "A vibration is Raman active if it changes the molecule's", ["polarisability", "dipole moment only", "mass", "charge"], "A", "Selection rule.", "Activity"],
        ["MEDIUM", "The symmetric stretch of CO₂ is", ["Raman active but IR inactive", "IR active but Raman inactive", "active in both", "inactive in both"], "A", "Mutual exclusion.", "Activity"],
        ["MEDIUM", "At room temperature, anti-Stokes lines are", ["weaker than Stokes lines", "stronger than Stokes lines", "equal in strength", "absent always"], "A", "Few excited molecules.", "Intensity"],
        ["HARD", "A 1000 cm⁻¹ mode at 300 K has an anti-Stokes/Stokes Boltzmann ratio of about", ["0.008", "0.08", "0.8", "0.0008"], "A", "e^(−4.8).", "Intensity"],
        ["HARD", "With a 532 nm laser, a 1000 cm⁻¹ Stokes line appears at about", ["562 nm", "504 nm", "542 nm", "632 nm"], "A", "1/(18 797 − 1000) cm.", "Wavelength"],
      ],
    },
    "NMR and ESR spectroscopy": {
      lesson: [
        { id: "nmr", type: "formula", label: "NMR", expression: "ν = γB/2π (¹H: 42.58 MHz/T);  chemical shift δ in ppm;  coupling to n equivalent spin-½ neighbours gives n + 1 lines (binomial intensities)" },
        { id: "esr", type: "formula", label: "ESR", expression: "hν = gµ_B B (g ≈ 2.0023 → 28 GHz/T; X-band ≈ 9.5 GHz at 0.34 T);  hyperfine with n equivalent nuclei of spin I gives 2nI + 1 lines" },
      ],
      mcqs: [
        ["EASY", "ESR detects", ["unpaired electrons", "nuclear spins only", "vibrations", "rotations"], "A", "Electron spin resonance.", "ESR"],
        ["EASY", "In ¹H NMR, a proton with three equivalent neighbouring protons gives", ["a quartet", "a triplet", "a doublet", "a singlet"], "A", "n + 1.", "NMR"],
        ["MEDIUM", "The ¹H resonance in a 9.4 T magnet is about", ["400 MHz", "42.6 MHz", "9.4 MHz", "600 MHz"], "A", "42.58 × 9.4.", "NMR"],
        ["MEDIUM", "A free-electron ESR line in X-band (≈ 9.5 GHz) occurs near", ["0.34 T", "3.4 T", "0.034 T", "1 T"], "A", "≈ 28 GHz/T.", "ESR"],
        ["HARD", "The methyl radical (three equivalent ¹H) shows ESR lines numbering", ["4", "3", "6", "8"], "A", "2nI + 1 = 4.", "Hyperfine"],
        ["HARD", "A nitroxide radical with one ¹⁴N (I = 1) shows ESR lines numbering", ["3", "2", "4", "1"], "A", "2I + 1.", "Hyperfine"],
      ],
    },
    "X-ray and Mössbauer spectroscopy": {
      lesson: [
        { id: "xr", type: "text", heading: "X-ray spectroscopy", body: "Inner-shell vacancies produce characteristic Kα, Kβ lines (Moseley's law) and sharp absorption edges; X-ray photoelectron spectroscopy measures core binding energies, sensitive to chemical state." },
        { id: "mb", type: "text", heading: "Mössbauer effect", body: "Nuclei bound in a solid can emit and absorb γ-rays without recoil, giving lines as narrow as the natural width (⁵⁷Fe: 14.4 keV, Γ ≈ 4.7 × 10⁻⁹ eV). Moving the source at mm/s scans the energy by Doppler shifts, revealing isomer shifts (s-electron density), quadrupole splitting (field gradients) and magnetic hyperfine sextets." },
        { id: "f", type: "formula", label: "Scales", expression: "free-atom recoil E_R = E²/(2Mc²);  Doppler shift ΔE = (v/c)E" },
      ],
      mcqs: [
        ["EASY", "The common Mössbauer isotope is", ["⁵⁷Fe", "¹²C", "¹H", "²³⁵U"], "A", "14.4 keV line.", "Mössbauer"],
        ["EASY", "Mössbauer spectra are scanned by", ["moving the source (Doppler shift)", "changing temperature only", "varying magnetic field only", "rotating a grating"], "A", "mm/s velocities.", "Mössbauer"],
        ["MEDIUM", "A magnetically split ⁵⁷Fe Mössbauer spectrum has lines numbering", ["6", "2", "4", "8"], "A", "Allowed Δm transitions.", "Hyperfine"],
        ["MEDIUM", "X-ray photoelectron spectroscopy measures", ["core-electron binding energies", "nuclear spins", "vibrational frequencies", "magnetic moments only"], "A", "XPS.", "X-ray"],
        ["HARD", "The free-atom recoil energy for the 14.4 keV ⁵⁷Fe γ-ray is about", ["2 meV", "2 eV", "2 µeV", "20 meV"], "A", "E²/(2Mc²).", "Recoil"],
        ["HARD", "A source velocity of 1 mm/s shifts the 14.4 keV line by about", ["4.8 × 10⁻⁸ eV", "4.8 × 10⁻⁵ eV", "4.8 eV", "1.4 × 10⁻⁹ eV"], "A", "(v/c)E.", "Doppler"],
      ],
    },
  },
};
