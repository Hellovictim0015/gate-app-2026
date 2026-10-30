// CY · Quantum Chemistry, Chemical Bonding, Group Theory, Spectroscopy and Chemical Thermodynamics topics not shared
// with other branches: lessons and practice MCQs (original content). Keyed by subject, then topic, exactly as in
// db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const CY_PHYSICAL: Record<string, Record<string, TopicContent>> = {
  "Quantum Chemistry": {
    "Radial and angular distribution functions": {
      lesson: [
        { id: "rdf", type: "formula", label: "Radial distribution", expression: "P(r) = r²R_nl(r)²;  radial nodes = n − l − 1;  angular nodes = l;  total nodes = n − 1" },
        { id: "max", type: "text", heading: "Where the electron is", body: "For hydrogen-like 1s, P(r) peaks at a₀/Z. For orbitals with l = n − 1 (1s, 2p, 3d, …) the maximum lies at n²a₀/Z. Angular parts are spherical harmonics: s orbitals are spherical, p orbitals have one nodal plane, d orbitals two." },
        { id: "f", type: "formula", label: "1s probability within a₀", expression: "P(r < a₀) = 1 − 5e⁻² ≈ 0.32" },
      ],
      mcqs: [
        ["EASY", "The radial distribution function is", ["r²R²", "R²", "rR", "R/r"], "A", "Shell volume 4πr²dr.", "Definitions"],
        ["EASY", "A 3p orbital has angular nodes numbering", ["1", "2", "0", "3"], "A", "l = 1.", "Nodes"],
        ["MEDIUM", "A 4d orbital has radial nodes numbering", ["1", "2", "0", "3"], "A", "4 − 2 − 1.", "Nodes"],
        ["MEDIUM", "The radial maximum of a hydrogen 2p electron is at", ["4a₀", "2a₀", "a₀", "9a₀"], "A", "n²a₀ for l = n − 1.", "Maxima"],
        ["HARD", "The most probable radius of the 1s electron in He⁺ is", ["a₀/2", "a₀", "2a₀", "a₀/4"], "A", "a₀/Z.", "Maxima"],
        ["HARD", "The probability of finding a hydrogen 1s electron within a₀ is about", ["0.32", "0.50", "0.68", "0.14"], "A", "1 − 5e⁻².", "Probability"],
      ],
    },
    "Multi-electron atoms, Pauli principle and Slater determinants": {
      lesson: [
        { id: "orb", type: "text", heading: "Orbital approximation", body: "Each electron is assigned a one-electron orbital and the total wavefunction must be antisymmetric under exchange of any two electrons (Pauli principle). A Slater determinant built from spin-orbitals guarantees this; a determinant for N electrons has N! terms. Electron–electron repulsion is handled as screening." },
        { id: "sl", type: "formula", label: "Slater's rules (for ns, np electrons)", expression: "Z_eff = Z − S;  same group 0.35 (1s: 0.30);  shell n − 1: 0.85;  shells ≤ n − 2: 1.00" },
        { id: "au", type: "callout", variant: "note", body: "Atomic units: energy in hartrees (1 E_h = 27.2 eV), length in bohr (a₀ = 0.529 Å)." },
      ],
      mcqs: [
        ["EASY", "The Pauli principle requires the total electronic wavefunction to be", ["antisymmetric under electron exchange", "symmetric under exchange", "real", "spherical"], "A", "Fermions.", "Pauli"],
        ["EASY", "One hartree equals about", ["27.2 eV", "13.6 eV", "1 eV", "0.529 eV"], "A", "Atomic unit of energy.", "Units"],
        ["MEDIUM", "A Slater determinant for 3 electrons expands into terms numbering", ["6", "3", "9", "27"], "A", "3!.", "Slater determinants"],
        ["MEDIUM", "Swapping two rows of a Slater determinant", ["changes its sign", "leaves it unchanged", "makes it zero", "doubles it"], "A", "Antisymmetry.", "Slater determinants"],
        ["HARD", "By Slater's rules, a 2p electron in nitrogen has Z_eff of about", ["3.9", "5.2", "7.0", "2.6"], "A", "7 − (2 × 0.85 + 4 × 0.35).", "Slater's rules"],
        ["HARD", "By Slater's rules, the 3s electron of sodium has Z_eff of about", ["2.2", "1.0", "8.8", "3.5"], "A", "11 − (8 × 0.85 + 2).", "Slater's rules"],
      ],
    },
  },

  "Chemical Bonding": {
    "Born–Oppenheimer approximation and valence bond theory of H₂": {
      lesson: [
        { id: "bo", type: "text", heading: "Born–Oppenheimer approximation", body: "Because nuclei are ~1836 times heavier than electrons per proton mass, electronic motion is solved with nuclei fixed, giving a potential energy curve U(R) on which nuclei then move. This underlies bond lengths, vibrational frequencies and the Franck–Condon principle." },
        { id: "vb", type: "text", heading: "Valence bond theory", body: "Heitler and London wrote the H₂ bond as a spin-paired combination of atomic orbitals, ψ = φ_A(1)φ_B(2) + φ_A(2)φ_B(1), with a singlet spin function. The exchange integral gives most of the binding; adding ionic terms improves the result. H₂ has bond length 0.74 Å and dissociation energy ≈ 4.5 eV." },
      ],
      mcqs: [
        ["EASY", "The Born–Oppenheimer approximation separates", ["electronic and nuclear motion", "spin and orbital motion", "core and valence electrons", "translation and rotation"], "A", "Mass ratio.", "Born–Oppenheimer"],
        ["EASY", "The proton is heavier than the electron by a factor of about", ["1836", "137", "100", "10⁶"], "A", "Mass ratio.", "Born–Oppenheimer"],
        ["MEDIUM", "In the Heitler–London treatment, the H₂ bond requires the electron spins to be", ["paired (singlet)", "parallel (triplet)", "absent", "unrelated"], "A", "Antisymmetric spin.", "Valence bond"],
        ["MEDIUM", "The equilibrium bond length of H₂ is about", ["0.74 Å", "1.06 Å", "0.53 Å", "1.54 Å"], "A", "Experimental.", "H₂"],
        ["HARD", "Most of the H₂ binding energy in VB theory comes from the", ["exchange integral", "Coulomb integral", "overlap integral alone", "nuclear repulsion"], "A", "Resonance between structures.", "Valence bond"],
        ["HARD", "Improving the Heitler–London function by adding ionic structures accounts for", ["electron correlation of both electrons on one atom", "spin–orbit coupling", "nuclear motion", "relativistic effects"], "A", "H⁺H⁻ terms.", "Valence bond"],
      ],
    },
    "LCAO-MO theory of H₂⁺ and H₂": {
      lesson: [
        { id: "mo", type: "formula", label: "LCAO molecular orbitals", expression: "ψ± = (φ_A ± φ_B)/√(2 ± 2S);  E± = (α ± β)/(1 ± S) (β < 0, so ψ₊ is bonding)" },
        { id: "bo", type: "formula", label: "Bond order", expression: "bond order = (bonding − antibonding electrons)/2;  H₂⁺ ½, H₂ 1, He₂⁺ ½, He₂ 0" },
        { id: "lim", type: "callout", variant: "note", body: "Simple MO theory for H₂ puts both electrons in σ_g and so includes 50% ionic character at all distances, giving the wrong dissociation limit; configuration interaction fixes this." },
      ],
      mcqs: [
        ["EASY", "The bond order of H₂ is", ["1", "½", "0", "2"], "A", "Two bonding electrons.", "Bond order"],
        ["EASY", "He₂ is not stable because its bond order is", ["0", "½", "1", "2"], "A", "Two bonding, two antibonding.", "Bond order"],
        ["MEDIUM", "The bond order of H₂⁺ is", ["½", "1", "0", "3/2"], "A", "One bonding electron.", "Bond order"],
        ["MEDIUM", "The bonding MO in LCAO is", ["the in-phase combination φ_A + φ_B", "the out-of-phase combination", "a pure atomic orbital", "a d orbital"], "A", "Constructive overlap.", "LCAO"],
        ["HARD", "With overlap S = 0.6, the normalisation constant of the bonding MO is about", ["0.56", "0.71", "0.45", "1"], "A", "1/√3.2.", "LCAO"],
        ["HARD", "Simple MO theory gives the wrong dissociation limit for H₂ because it", ["keeps 50% ionic character at all distances", "ignores the nucleus", "has no bonding orbital", "uses d orbitals"], "A", "No correlation.", "Limitations"],
      ],
    },
    Hybridisation: {
      lesson: [
        { id: "tab", type: "table", caption: "Hybrid orbitals", headers: ["Hybrid", "Geometry", "Angle", "s character"], rows: [["sp", "Linear", "180°", "50%"], ["sp²", "Trigonal planar", "120°", "33%"], ["sp³", "Tetrahedral", "109.5°", "25%"], ["sp³d", "Trigonal bipyramidal", "90°, 120°", "—"], ["sp³d²", "Octahedral", "90°", "—"]] },
        { id: "f", type: "formula", label: "Angle and s character (Coulson)", expression: "for equivalent spⁿ hybrids, cos θ = −1/n" },
        { id: "use", type: "callout", variant: "tip", body: "Greater s character makes bonds shorter and C–H bonds more acidic: ethyne (sp, pKa ≈ 25) > ethene > ethane." },
      ],
      mcqs: [
        ["EASY", "The carbon atoms in ethyne are", ["sp hybridised", "sp² hybridised", "sp³ hybridised", "unhybridised"], "A", "Linear.", "Types"],
        ["EASY", "An sp³d² centre has geometry", ["octahedral", "tetrahedral", "trigonal bipyramidal", "square pyramidal always"], "A", "Six domains.", "Types"],
        ["MEDIUM", "The s character of an sp² hybrid is", ["33%", "25%", "50%", "67%"], "A", "One s in three.", "s character"],
        ["MEDIUM", "The most acidic C–H bond among ethane, ethene and ethyne is in", ["ethyne", "ethene", "ethane", "all equal"], "A", "Highest s character.", "Acidity"],
        ["HARD", "Coulson's relation gives the angle between equivalent sp³ hybrids as about", ["109.5°", "104.5°", "120°", "90°"], "A", "cos θ = −1/3.", "Coulson"],
        ["HARD", "Water's 104.5° angle corresponds to O–H bonding hybrids of about", ["sp⁴", "sp³", "sp²", "sp"], "A", "n = −1/cos 104.5° ≈ 4.", "Coulson"],
      ],
    },
    "MO diagrams of homo- and heteronuclear diatomics": {
      lesson: [
        { id: "ord", type: "text", heading: "Orbital order", body: "For Li₂–N₂, s–p mixing places σ₂p above π₂p; for O₂ and F₂, σ₂p lies below π₂p. O₂ has two unpaired electrons in degenerate π* orbitals, explaining its paramagnetism; B₂ is also paramagnetic." },
        { id: "bo", type: "table", caption: "Bond orders", headers: ["Species", "Bond order", "Unpaired e⁻"], rows: [["N₂", "3", "0"], ["O₂", "2", "2"], ["O₂⁺", "2.5", "1"], ["O₂⁻", "1.5", "1"], ["O₂²⁻", "1", "0"], ["NO", "2.5", "1"], ["CO", "3", "0"]] },
        { id: "het", type: "callout", variant: "note", body: "In heteronuclear diatomics (CO, NO, HF), the more electronegative atom's orbitals lie lower, so bonding MOs have more of its character." },
      ],
      mcqs: [
        ["EASY", "O₂ is paramagnetic because it has", ["two unpaired π* electrons", "no unpaired electrons", "a triple bond", "d electrons"], "A", "Hund's rule in π*.", "O₂"],
        ["EASY", "The bond order of N₂ is", ["3", "2", "2.5", "1"], "A", "Triple bond.", "Bond order"],
        ["MEDIUM", "The bond order of O₂⁺ is", ["2.5", "2", "1.5", "3"], "A", "Remove a π* electron.", "Bond order"],
        ["MEDIUM", "CO is isoelectronic with", ["N₂", "O₂", "NO", "F₂"], "A", "14 electrons.", "Heteronuclear"],
        ["HARD", "Which species has the longest O–O bond?", ["O₂²⁻", "O₂⁺", "O₂", "O₂⁻"], "A", "Lowest bond order (1).", "Bond order"],
        ["HARD", "s–p mixing raises σ₂p above π₂p in", ["B₂, C₂ and N₂", "O₂ and F₂", "all diatomics", "none"], "A", "Small s–p gap.", "Orbital order"],
      ],
    },
    "Hückel theory of conjugated π systems": {
      lesson: [
        { id: "ass", type: "text", heading: "Assumptions", body: "Only π orbitals are treated; Coulomb integrals equal α, resonance integrals between neighbours equal β (negative) and all other interactions and overlaps are zero. The secular determinant gives MO energies α + xβ." },
        { id: "tab", type: "table", caption: "Results", headers: ["Molecule", "π MO energies"], rows: [["Ethene", "α ± β"], ["Allyl", "α ± √2β, α"], ["Butadiene", "α ± 1.618β, α ± 0.618β"], ["Benzene", "α ± 2β, α ± β (each doubly degenerate)"], ["Cyclobutadiene", "α ± 2β, α (doubly degenerate) — antiaromatic"]] },
        { id: "del", type: "formula", label: "Delocalisation energy", expression: "E_deloc = E_π(conjugated) − E_π(isolated double bonds);  butadiene 0.472β, benzene 2β" },
      ],
      mcqs: [
        ["EASY", "In Hückel theory, β is", ["negative", "positive", "zero", "imaginary"], "A", "Bonding stabilisation.", "Assumptions"],
        ["EASY", "Hückel's rule says planar cyclic conjugated systems with 4n + 2 π electrons are", ["aromatic", "antiaromatic", "non-planar", "unstable"], "A", "Benzene.", "Aromaticity"],
        ["MEDIUM", "The HOMO of butadiene lies at", ["α + 0.618β", "α + 1.618β", "α − 0.618β", "α"], "A", "Second bonding MO.", "Butadiene"],
        ["MEDIUM", "Cyclobutadiene is", ["antiaromatic", "aromatic", "non-conjugated", "ionic"], "A", "4 π electrons.", "Aromaticity"],
        ["HARD", "The delocalisation energy of butadiene is", ["0.472β", "2β", "β", "0"], "A", "4.472β − 4β.", "Delocalisation"],
        ["HARD", "The HOMO–LUMO gap of butadiene in Hückel theory is", ["1.236|β|", "2|β|", "0.618|β|", "3.236|β|"], "A", "2 × 0.618.", "Butadiene"],
      ],
    },
  },

  "Group Theory": {
    "Symmetry elements, operations and point groups": {
      lesson: [
        { id: "el", type: "table", caption: "Symmetry elements", headers: ["Element", "Operation"], rows: [["E", "Identity"], ["Cₙ", "Rotation by 360°/n"], ["σ (σ_h, σ_v, σ_d)", "Reflection"], ["i", "Inversion"], ["Sₙ", "Rotation then reflection perpendicular to the axis"]] },
        { id: "pg", type: "table", caption: "Point groups", headers: ["Molecule", "Point group"], rows: [["H₂O", "C₂v"], ["NH₃", "C₃v"], ["BF₃, PCl₅", "D₃h"], ["CH₄", "T_d"], ["SF₆", "O_h"], ["Benzene", "D₆h"], ["CO₂", "D∞h"], ["HCl", "C∞v"], ["Staggered ethane", "D₃d"], ["trans-N₂F₂", "C₂h"]] },
        { id: "chir", type: "callout", variant: "note", body: "A molecule is chiral iff it has no improper rotation axis Sₙ (including σ = S₁ and i = S₂)." },
      ],
      mcqs: [
        ["EASY", "The point group of water is", ["C₂v", "C₃v", "D₂h", "T_d"], "A", "C₂ and two σv.", "Point groups"],
        ["EASY", "The point group of methane is", ["T_d", "O_h", "D₄h", "C₃v"], "A", "Tetrahedral.", "Point groups"],
        ["MEDIUM", "The point group of BF₃ is", ["D₃h", "C₃v", "D₃d", "C₃h"], "A", "Planar with C₃ and σh.", "Point groups"],
        ["MEDIUM", "A molecule is chiral if it lacks", ["any improper rotation axis Sₙ", "a C₂ axis", "an inversion centre only", "the identity"], "A", "Definition.", "Chirality"],
        ["HARD", "The order of the O_h point group is", ["48", "24", "12", "6"], "A", "Octahedral.", "Group order"],
        ["HARD", "Staggered ethane belongs to", ["D₃d", "D₃h", "C₃v", "D₃"], "A", "Inversion centre.", "Point groups"],
      ],
    },
    "Group multiplication tables, classes and representations": {
      lesson: [
        { id: "ax", type: "text", heading: "Groups", body: "Symmetry operations form a group: closure, associativity, identity and inverses. The multiplication table lists products; conjugate operations form classes (in C₃v: {E}, {2C₃}, {3σv})." },
        { id: "rep", type: "formula", label: "Representations", expression: "number of irreducible representations = number of classes;  Σdᵢ² = h (order);  characters are constant within a class" },
      ],
      mcqs: [
        ["EASY", "The number of irreducible representations equals the number of", ["classes", "symmetry elements", "atoms", "bonds"], "A", "Great orthogonality.", "Representations"],
        ["EASY", "The order of the C₂v group is", ["4", "2", "6", "8"], "A", "E, C₂, σv, σv′.", "Groups"],
        ["MEDIUM", "C₃v has classes numbering", ["3", "6", "2", "4"], "A", "E, 2C₃, 3σv.", "Classes"],
        ["MEDIUM", "The irreducible representations of C₃v have dimensions", ["1, 1 and 2", "1, 2 and 3", "1, 1, 1 and 1", "2, 2 and 2"], "A", "1 + 1 + 4 = 6.", "Representations"],
        ["HARD", "T_d (order 24) has irreducible representations of dimensions", ["1, 1, 2, 3 and 3", "1, 1, 2 and 4", "1, 2, 3 and 4", "1, 1, 1, 3 and 3"], "A", "1 + 1 + 4 + 9 + 9.", "Representations"],
        ["HARD", "Characters of operations in the same class are", ["equal", "opposite in sign", "unrelated", "always zero"], "A", "Trace invariant.", "Characters"],
      ],
    },
    "Character tables and reduction of representations": {
      lesson: [
        { id: "red", type: "formula", label: "Reduction formula", expression: "nᵢ = (1/h) Σ_classes g_c χ_Γ(c) χᵢ(c)" },
        { id: "mul", type: "text", heading: "Reading character tables", body: "Mulliken labels: A and B are one-dimensional (symmetric or antisymmetric to the principal axis), E two-dimensional, T three-dimensional; subscripts g/u for inversion, primes for σ_h. The right-hand columns show how x, y, z, rotations and quadratic functions transform." },
        { id: "c2v", type: "table", caption: "C₂v character table", headers: ["", "E", "C₂", "σv(xz)", "σv′(yz)", "Functions"], rows: [["A₁", "1", "1", "1", "1", "z, x², y², z²"], ["A₂", "1", "1", "−1", "−1", "R_z, xy"], ["B₁", "1", "−1", "1", "−1", "x, R_y, xz"], ["B₂", "1", "−1", "−1", "1", "y, R_x, yz"]] },
      ],
      mcqs: [
        ["EASY", "Mulliken symbol E denotes a representation of dimension", ["2", "1", "3", "0"], "A", "Doubly degenerate.", "Mulliken"],
        ["EASY", "The subscript g means the function is", ["symmetric under inversion", "antisymmetric under inversion", "symmetric under C₂", "degenerate"], "A", "Gerade.", "Mulliken"],
        ["MEDIUM", "In C₂v, the z coordinate transforms as", ["A₁", "A₂", "B₁", "B₂"], "A", "Character table.", "Functions"],
        ["MEDIUM", "The character of the identity in any representation equals its", ["dimension", "order", "number of classes", "trace of C₂"], "A", "Identity matrix.", "Characters"],
        ["HARD", "In C₂v, Γ = (4, 0, 2, 2) reduces to", ["2A₁ + B₁ + B₂", "A₁ + A₂ + B₁ + B₂", "2A₁ + 2B₁", "4A₁"], "A", "Reduction formula.", "Reduction"],
        ["HARD", "In C₂v, Γ = (3, −1, 1, 1) reduces to", ["A₁ + B₁ + B₂", "2A₁ + B₁", "A₁ + A₂ + B₂", "3A₁"], "A", "This is Γ_xyz.", "Reduction"],
      ],
    },
    "Symmetry of vibrational modes and IR/Raman activity": {
      lesson: [
        { id: "count", type: "formula", label: "Counting modes", expression: "3N − 6 vibrations (non-linear), 3N − 5 (linear);  Γ_vib = Γ_3N − Γ_trans − Γ_rot" },
        { id: "rules", type: "text", heading: "Activity rules", body: "A mode is IR active if it transforms like x, y or z, and Raman active if it transforms like a quadratic function (x², xy, …). In molecules with an inversion centre no mode is both (mutual exclusion)." },
        { id: "ex", type: "table", caption: "Examples", headers: ["Molecule", "Modes"], rows: [["H₂O (C₂v)", "2A₁ + B₂ — all IR and Raman active"], ["CO₂ (D∞h)", "Σg⁺ (Raman), Σu⁺ and Πu (IR)"], ["CH₄ (T_d)", "A₁ + E + 2T₂ — only the two T₂ are IR active"], ["NH₃ (C₃v)", "2A₁ + 2E — all active"]] },
      ],
      mcqs: [
        ["EASY", "A non-linear molecule of N atoms has vibrational modes numbering", ["3N − 6", "3N − 5", "3N", "N − 1"], "A", "Subtract translations and rotations.", "Counting"],
        ["EASY", "A mode is IR active if it transforms like", ["x, y or z", "x² or xy", "R_z only", "the totally symmetric only"], "A", "Dipole change.", "Rules"],
        ["MEDIUM", "CO₂ has vibrational modes numbering", ["4", "3", "6", "9"], "A", "3 × 3 − 5.", "Counting"],
        ["MEDIUM", "In a centrosymmetric molecule, a mode cannot be", ["both IR and Raman active", "IR active", "Raman active", "degenerate"], "A", "Mutual exclusion.", "Rules"],
        ["HARD", "The number of IR-active fundamental bands of CH₄ is", ["2", "4", "9", "1"], "A", "Two T₂ modes.", "Examples"],
        ["HARD", "Benzene (C₆H₆) has vibrational modes numbering", ["30", "36", "33", "24"], "A", "3 × 12 − 6.", "Counting"],
      ],
    },
    "SALCs and symmetry-based hybrid orbitals": {
      lesson: [
        { id: "salc", type: "text", heading: "Symmetry-adapted linear combinations", body: "Ligand or peripheral-atom orbitals are combined into SALCs belonging to irreducible representations (using projection operators). Only central-atom orbitals of the same symmetry can combine with them, which builds MO diagrams quickly." },
        { id: "hyb", type: "table", caption: "Γσ and hybrids", headers: ["Geometry", "Γσ", "Hybrid"], rows: [["Tetrahedral (T_d)", "A₁ + T₂", "sp³ (or sd³)"], ["Trigonal planar (D₃h)", "A₁′ + E′", "sp²"], ["Octahedral (O_h)", "A₁g + E_g + T₁u", "d²sp³"], ["Pyramidal (C₃v)", "A₁ + E", "sp³-like"]] },
        { id: "h2o", type: "callout", variant: "note", body: "For H₂O, the two H 1s orbitals form SALCs of A₁ and B₂ symmetry, matching O 2s/2p_z and 2p_y respectively." },
      ],
      mcqs: [
        ["EASY", "SALCs combine with central-atom orbitals of", ["the same symmetry", "any symmetry", "higher energy only", "opposite parity always"], "A", "Non-zero overlap.", "SALCs"],
        ["EASY", "SALCs are generated using", ["projection operators", "Slater's rules", "the Nernst equation", "Hund's rules"], "A", "Group theory.", "SALCs"],
        ["MEDIUM", "In methane, the four H 1s orbitals span", ["A₁ + T₂", "A₁ + E + T₂", "T₁ + T₂", "2A₁ + E"], "A", "Reduction in T_d.", "Methane"],
        ["MEDIUM", "In H₂O, the H 1s SALCs have symmetries", ["A₁ and B₂", "A₁ and A₂", "B₁ and B₂", "A₂ and B₁"], "A", "C₂v.", "Water"],
        ["HARD", "For trigonal planar σ bonding (D₃h), Γσ reduces to", ["A₁′ + E′", "A₁′ + A₂″ + E′", "E′ + E″", "A₂′ + E′"], "A", "Matches s, p_x, p_y.", "Hybrids"],
        ["HARD", "Octahedral σ bonding uses central orbitals of symmetry", ["A₁g + E_g + T₁u (d²sp³)", "T₂g only", "A₁g + T₂g", "E_g only"], "A", "Γσ for O_h.", "Hybrids"],
      ],
    },
  },

  Spectroscopy: {
    "Line broadening and line shapes": {
      lesson: [
        { id: "mech", type: "table", caption: "Broadening mechanisms", headers: ["Mechanism", "Shape", "Width"], rows: [["Natural (lifetime)", "Lorentzian", "Δν = 1/(2πτ)"], ["Collisional (pressure)", "Lorentzian", "∝ collision rate"], ["Doppler", "Gaussian", "Δν_D = (ν₀/c)√(8kT ln 2/m)"]] },
        { id: "shape", type: "text", heading: "Line shapes", body: "Lorentzian lines have broad wings falling as 1/Δν²; Gaussian lines fall off much faster. Combined broadening gives a Voigt profile. For a Gaussian, FWHM = 2.355σ." },
      ],
      mcqs: [
        ["EASY", "Doppler broadening produces a line shape that is", ["Gaussian", "Lorentzian", "rectangular", "triangular"], "A", "Velocity distribution.", "Mechanisms"],
        ["EASY", "Lifetime broadening produces a line shape that is", ["Lorentzian", "Gaussian", "sinc", "square"], "A", "Exponential decay.", "Mechanisms"],
        ["MEDIUM", "Compared with a Gaussian of equal width, a Lorentzian has", ["broader wings", "narrower wings", "no wings", "a flat top"], "A", "1/Δν².", "Shapes"],
        ["MEDIUM", "Doppler width increases with", ["higher temperature and lower mass", "lower temperature", "higher mass", "pressure"], "A", "√(T/m).", "Doppler"],
        ["HARD", "A state with lifetime 1 ns has a natural linewidth of about", ["160 MHz", "1 GHz", "16 MHz", "1.6 GHz"], "A", "1/(2πτ).", "Natural"],
        ["HARD", "The Na D line (589 nm) at 500 K has a Doppler FWHM of about", ["1.7 GHz", "170 MHz", "17 GHz", "17 MHz"], "A", "(ν₀/c)√(8kT ln 2/m).", "Doppler"],
      ],
    },
    "Beer–Lambert law and the Jablonski diagram": {
      lesson: [
        { id: "bl", type: "formula", label: "Beer–Lambert law", expression: "A = −log₁₀(I/I₀) = εcl  (ε in M⁻¹cm⁻¹, c in M, l in cm)" },
        { id: "jab", type: "text", heading: "Jablonski diagram", body: "After absorption to S₁ or higher, molecules relax by vibrational relaxation and internal conversion to the lowest vibrational level of S₁ (Kasha). From there they may fluoresce (ns), undergo intersystem crossing to T₁, and phosphoresce (ms–s) or decay non-radiatively." },
      ],
      mcqs: [
        ["EASY", "An absorbance of 1 corresponds to transmittance", ["10%", "1%", "50%", "90%"], "A", "10⁻¹.", "Beer–Lambert"],
        ["EASY", "Phosphorescence originates from", ["a triplet state", "the singlet S₁ directly", "the ground state", "vibrational levels only"], "A", "Spin-forbidden.", "Jablonski"],
        ["MEDIUM", "A transition between states of different spin multiplicity without emission is", ["intersystem crossing", "internal conversion", "fluorescence", "vibrational relaxation"], "A", "Jablonski.", "Jablonski"],
        ["MEDIUM", "Fluorescence lifetimes are typically", ["nanoseconds", "seconds", "picoseconds only", "hours"], "A", "Allowed emission.", "Jablonski"],
        ["HARD", "A 10⁻⁴ M solution in a 1 cm cell has A = 0.5. Its ε is", ["5000 M⁻¹cm⁻¹", "500 M⁻¹cm⁻¹", "50 000 M⁻¹cm⁻¹", "0.5 M⁻¹cm⁻¹"], "A", "A/(cl).", "Beer–Lambert"],
        ["HARD", "25% transmittance corresponds to absorbance of about", ["0.60", "0.25", "1.39", "0.40"], "A", "−log 0.25.", "Beer–Lambert"],
      ],
    },
    "Transition moments, extinction coefficient and oscillator strength": {
      lesson: [
        { id: "tm", type: "formula", label: "Transition moment", expression: "µ_fi = ⟨f|µ|i⟩;  intensity ∝ |µ_fi|²;  zero by symmetry ⇒ forbidden" },
        { id: "osc", type: "formula", label: "Oscillator strength", expression: "f = 4.32 × 10⁻⁹ ∫ε(ν̃) dν̃  (ε in M⁻¹cm⁻¹, ν̃ in cm⁻¹);  f ≈ 1 for strongly allowed bands" },
        { id: "typ", type: "table", caption: "Typical ε_max", headers: ["Transition", "ε_max (M⁻¹cm⁻¹)"], rows: [["Allowed π → π*", "10⁴–10⁵"], ["n → π*", "10–100"], ["Laporte-forbidden d–d", "1–100"], ["Spin-forbidden", "< 1"]] },
      ],
      mcqs: [
        ["EASY", "A transition is electric-dipole forbidden when", ["the transition moment integral is zero", "ε is large", "f ≈ 1", "it is in the visible"], "A", "Symmetry.", "Transition moments"],
        ["EASY", "Intensity is proportional to", ["|µ_fi|²", "µ_fi", "1/µ_fi", "the energy only"], "A", "Fermi's rule.", "Transition moments"],
        ["MEDIUM", "d–d bands in centrosymmetric complexes are weak because they are", ["Laporte forbidden", "spin allowed and strong", "charge-transfer", "vibrational"], "A", "g → g.", "Selection"],
        ["MEDIUM", "A strongly allowed transition has oscillator strength near", ["1", "10⁻⁵", "0", "100"], "A", "Fully allowed.", "Oscillator strength"],
        ["HARD", "A band with ε_max = 10⁴ M⁻¹cm⁻¹ and effective width 5000 cm⁻¹ has f about", ["0.22", "2.2", "0.022", "22"], "A", "4.32 × 10⁻⁹ × 5 × 10⁷.", "Oscillator strength"],
        ["HARD", "n → π* bands typically have ε_max of", ["10–100 M⁻¹cm⁻¹", "10⁵ M⁻¹cm⁻¹", "10⁷ M⁻¹cm⁻¹", "exactly 0"], "A", "Symmetry-forbidden.", "Typical values"],
      ],
    },
  },

  "Chemical Thermodynamics": {
    "Thermochemistry and standard states": {
      lesson: [
        { id: "ss", type: "text", heading: "Standard states", body: "The standard state is the pure substance at 1 bar (solutes at 1 M or unit molality, ideal behaviour); ΔfH° of elements in their reference forms is zero. Hess's law lets enthalpies of reaction be built from formation or combustion data." },
        { id: "f", type: "formula", label: "Relations", expression: "ΔrH° = ΣνΔfH°(products) − ΣνΔfH°(reactants);  ΔH = ΔU + Δn_gRT;  Kirchhoff: ΔH(T₂) = ΔH(T₁) + ΔC_p(T₂ − T₁)" },
      ],
      mcqs: [
        ["EASY", "The standard enthalpy of formation of O₂(g) is", ["0", "−393.5 kJ/mol", "+498 kJ/mol", "undefined"], "A", "Reference element.", "Standard states"],
        ["EASY", "Hess's law follows because enthalpy is a", ["state function", "path function", "form of work", "intensive quantity only"], "A", "Path independence.", "Hess"],
        ["MEDIUM", "Kirchhoff's law relates the change of ΔH with temperature to", ["ΔC_p", "ΔS", "ΔG", "K"], "A", "d(ΔH)/dT = ΔC_p.", "Kirchhoff"],
        ["MEDIUM", "With ΔC_p = 10 J/K, raising T by 100 K changes ΔH by", ["+1 kJ", "+10 kJ", "+0.1 kJ", "−1 kJ"], "A", "10 × 100 J.", "Kirchhoff"],
        ["HARD", "With ΔfH°(CO₂) = −393.5, ΔfH°(H₂O, l) = −285.8 and ΔfH°(CH₄) = −74.8 kJ/mol, ΔcH°(CH₄) is", ["−890.3 kJ/mol", "−604.5 kJ/mol", "−754.1 kJ/mol", "−965.1 kJ/mol"], "A", "Hess's law.", "Hess"],
        ["HARD", "For CH₄ + 2O₂ → CO₂ + 2H₂O(l) at 298 K, ΔH − ΔU is about", ["−5.0 kJ/mol", "+5.0 kJ/mol", "−2.5 kJ/mol", "0"], "A", "Δn_g = −2; −2RT.", "ΔH and ΔU"],
      ],
    },
    "Third law and absolute entropy": {
      lesson: [
        { id: "th", type: "text", heading: "Third law", body: "The entropy of a perfect crystal approaches zero at 0 K, so absolute entropies can be measured: S(T) = ∫₀ᵀ C_p/T dT + Σ ΔH_trans/T_trans, using the Debye T³ law below the lowest measurements." },
        { id: "res", type: "formula", label: "Residual entropy and transitions", expression: "S_res = R ln W per mole (CO: R ln 2 ≈ 5.76 J/K·mol; ice: R ln 1.5 ≈ 3.37);  ΔS_trans = ΔH_trans/T_trans;  Trouton ΔS_vap ≈ 85–88 J/K·mol" },
      ],
      mcqs: [
        ["EASY", "The third law states that a perfect crystal at 0 K has entropy", ["zero", "R ln 2", "infinite", "negative"], "A", "Single microstate.", "Third law"],
        ["EASY", "Trouton's rule gives entropies of vaporisation of about", ["85–88 J/K·mol", "8–9 J/K·mol", "850 J/K·mol", "0"], "A", "Many liquids.", "Trouton"],
        ["MEDIUM", "Residual entropy in solid CO arises from", ["random CO/OC orientations", "vibrations", "electronic excitation", "nuclear spin only"], "A", "Two orientations.", "Residual entropy"],
        ["MEDIUM", "The residual entropy of CO is about", ["5.76 J/K·mol", "3.37 J/K·mol", "8.31 J/K·mol", "0"], "A", "R ln 2.", "Residual entropy"],
        ["HARD", "Melting ice (ΔH = 6.01 kJ/mol at 273.15 K) has ΔS of about", ["22.0 J/K·mol", "6.0 J/K·mol", "109 J/K·mol", "2.2 J/K·mol"], "A", "6010/273.15.", "Transitions"],
        ["HARD", "Vaporising water (40.7 kJ/mol at 373 K) has ΔS of about", ["109 J/K·mol", "85 J/K·mol", "40.7 J/K·mol", "22 J/K·mol"], "A", "Above Trouton (H-bonding).", "Transitions"],
      ],
    },
    "Thermodynamics of mixing": {
      lesson: [
        { id: "ideal", type: "formula", label: "Ideal mixing", expression: "Δ_mixG = nRTΣxᵢ ln xᵢ;  Δ_mixS = −nRΣxᵢ ln xᵢ;  Δ_mixH = 0;  Δ_mixV = 0" },
        { id: "reg", type: "text", heading: "Non-ideal (regular) solutions", body: "A regular solution has ideal entropy of mixing but Δ_mixH = nwx_Ax_B. If w > 2RT, the free-energy curve develops two minima and the mixture separates into two phases." },
      ],
      mcqs: [
        ["EASY", "Ideal mixing has enthalpy of mixing", ["zero", "negative", "positive", "infinite"], "A", "No interactions change.", "Ideal"],
        ["EASY", "Mixing of ideal gases is driven by", ["entropy", "enthalpy", "volume change", "work"], "A", "ΔS > 0.", "Ideal"],
        ["MEDIUM", "Equimolar ideal mixing gives a molar entropy of mixing of", ["R ln 2", "R", "2R", "R/2"], "A", "−R(2 × ½ ln ½).", "Ideal"],
        ["MEDIUM", "A regular solution separates into two phases when the interaction parameter w exceeds", ["2RT", "RT/2", "0", "RT ln 2"], "A", "Spinodal criterion.", "Regular solutions"],
        ["HARD", "Equimolar ideal mixing at 298 K gives Δ_mixG per mole of about", ["−1.72 kJ", "−5.76 kJ", "+1.72 kJ", "−0.86 kJ"], "A", "RT ln ½.", "Ideal"],
        ["HARD", "Mixing 1 mol N₂ with 3 mol H₂ ideally gives Δ_mixS of about", ["18.7 J/K", "5.76 J/K", "23.0 J/K", "11.5 J/K"], "A", "−4R(¼ ln ¼ + ¾ ln ¾).", "Ideal"],
      ],
    },
    "Temperature and pressure dependence of equilibrium constants": {
      lesson: [
        { id: "vh", type: "formula", label: "van 't Hoff equation", expression: "d ln K/dT = ΔH°/(RT²);  ln(K₂/K₁) = −(ΔH°/R)(1/T₂ − 1/T₁)" },
        { id: "p", type: "text", heading: "Pressure", body: "K_p for ideal gases is independent of pressure, but K_x = K_p P^(−Δn) changes, so compositions shift as Le Chatelier predicts: raising pressure favours the side with fewer gas moles. Inert gas added at constant volume has no effect." },
      ],
      mcqs: [
        ["EASY", "For an exothermic reaction, raising temperature makes K", ["smaller", "larger", "unchanged", "zero"], "A", "van 't Hoff.", "Temperature"],
        ["EASY", "For ideal gases, K_p depends on", ["temperature only", "pressure only", "both T and P", "the amount of catalyst"], "A", "Standard state.", "Pressure"],
        ["MEDIUM", "For N₂ + 3H₂ ⇌ 2NH₃, raising total pressure", ["increases the yield of NH₃", "decreases the yield", "has no effect", "changes K_p"], "A", "Fewer moles of gas.", "Pressure"],
        ["MEDIUM", "Adding an inert gas at constant volume to an equilibrium gas mixture", ["does not shift it", "shifts it right", "shifts it left", "doubles K"], "A", "Partial pressures unchanged.", "Pressure"],
        ["HARD", "With ΔH° = −50 kJ/mol, heating from 300 K to 350 K changes K by a factor of about", ["0.057", "17.5", "0.57", "0.0057"], "A", "exp[−(ΔH/R)(1/350 − 1/300)].", "van 't Hoff"],
        ["HARD", "If K doubles between 300 K and 310 K, ΔH° is about", ["+54 kJ/mol", "−54 kJ/mol", "+5.4 kJ/mol", "+540 kJ/mol"], "A", "R ln 2/(1/300 − 1/310).", "van 't Hoff"],
      ],
    },
  },
};
