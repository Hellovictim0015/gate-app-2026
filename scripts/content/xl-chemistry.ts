// XL · Chemistry topics: lessons and practice MCQs (original content). Keyed by subject, then topic, exactly as in
// db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const XL_CHEMISTRY: Record<string, Record<string, TopicContent>> = {
  "Atomic Structure and Periodicity": {
    "Planck's quantum theory and the photoelectric effect": {
      lesson: [
        { id: "txt", type: "text", heading: "Quantisation of energy", body: "Planck (1900) explained black-body radiation by assuming energy is emitted or absorbed in discrete quanta E = hν (h = 6.626 × 10⁻³⁴ J s). Einstein (1905) explained the photoelectric effect: light consists of photons; an electron is ejected only if hν exceeds the work function φ, the kinetic energy of photoelectrons depends on frequency (not intensity), and the number of electrons depends on intensity. Threshold frequency ν₀ = φ/h." },
        { id: "f", type: "formula", label: "Relations", expression: "E = hν = hc/λ;  KE_max = hν − φ;  1 eV = 1.602 × 10⁻¹⁹ J" },
        { id: "ex", type: "example", title: "Photon energy", question: "λ = 500 nm; metal with φ = 2.0 eV hit by 4.0 eV photons.", steps: ["E = (6.626 × 10⁻³⁴ × 3 × 10⁸)/(5 × 10⁻⁷) ≈ 3.98 × 10⁻¹⁹ J ≈ 2.48 eV", "KE = 4.0 − 2.0"], answer: "2.48 eV; KE_max = 2.0 eV" },
      ],
      mcqs: [
        ["EASY", "The energy of a photon is given by", ["E = hν", "E = mc", "E = h/λ²", "E = kT"], "A", "Planck.", "Quanta"],
        ["EASY", "In the photoelectric effect, the kinetic energy of photoelectrons depends on the light's", ["frequency", "intensity", "duration", "polarisation"], "A", "Einstein.", "Photoelectric"],
        ["MEDIUM", "A photon of wavelength 500 nm has energy of about", ["2.48 eV", "1.24 eV", "4.96 eV", "0.5 eV"], "A", "1240/500.", "Quanta"],
        ["MEDIUM", "Increasing light intensity above threshold increases", ["the number of photoelectrons", "their maximum kinetic energy", "the work function", "the threshold frequency"], "A", "More photons.", "Photoelectric"],
        ["HARD", "4.0 eV photons on a metal with φ = 2.0 eV eject electrons with maximum KE", ["2.0 eV", "6.0 eV", "4.0 eV", "0.5 eV"], "A", "hν − φ.", "Photoelectric"],
        ["HARD", "The threshold frequency for a metal with φ = 4.14 eV is about", ["1.0 × 10¹⁵ Hz", "1.0 × 10¹² Hz", "4.14 × 10¹⁴ Hz", "6.6 × 10¹⁵ Hz"], "A", "φ/h = 4.14 eV / 4.14 × 10⁻¹⁵ eV s.", "Photoelectric"],
      ],
    },
    "Bohr model versus the quantum mechanical model of hydrogen": {
      lesson: [
        { id: "f", type: "formula", label: "Bohr model of hydrogen", expression: "E_n = −13.6/n² eV;  r_n = 0.529 n² Å;  angular momentum mvr = nh/2π;  1/λ = R_H(1/n₁² − 1/n₂²), R_H = 1.097 × 10⁷ m⁻¹" },
        { id: "cmp", type: "table", caption: "Comparison", headers: ["Bohr model", "Quantum mechanical model"], rows: [["Electrons in fixed circular orbits", "Orbitals: probability distributions (ψ²)"], ["One quantum number n", "Four quantum numbers n, l, m_l, m_s"], ["Exact position and momentum", "Uncertainty principle forbids definite trajectories"], ["Explains H spectrum only", "Applies to multi-electron atoms (with approximations)"], ["Angular momentum nħ", "Angular momentum √(l(l + 1))ħ; s orbitals have zero"]] },
        { id: "ex", type: "example", title: "Balmer line", question: "Transition n = 3 → n = 2.", steps: ["ΔE = 13.6(1/4 − 1/9) = 1.89 eV", "λ = 1240/1.89"], answer: "≈ 656 nm (Hα, red)" },
      ],
      mcqs: [
        ["EASY", "The energy of the hydrogen electron in the n = 2 level is", ["−3.4 eV", "−13.6 eV", "−6.8 eV", "−1.51 eV"], "A", "−13.6/4.", "Bohr"],
        ["EASY", "In the quantum mechanical model electrons occupy", ["orbitals described by probability", "fixed circular orbits", "the nucleus", "straight paths"], "A", "ψ².", "QM model"],
        ["MEDIUM", "The radius of the n = 2 Bohr orbit of hydrogen is", ["2.12 Å", "1.06 Å", "0.529 Å", "4.23 Å"], "A", "0.529 × 4.", "Bohr"],
        ["MEDIUM", "Transitions ending at n = 2 in hydrogen form the", ["Balmer series", "Lyman series", "Paschen series", "Brackett series"], "A", "Visible.", "Spectra"],
        ["HARD", "The n = 3 → 2 transition in hydrogen emits light of about", ["656 nm", "122 nm", "486 nm", "1875 nm"], "A", "1.89 eV.", "Spectra"],
        ["HARD", "A key failure of the Bohr model is that it", ["cannot explain spectra of multi-electron atoms", "predicts the hydrogen spectrum incorrectly", "uses quantised energy", "has a nucleus"], "A", "Limitation.", "Comparison"],
      ],
    },
    "Electronic configuration, Aufbau, Hund's rule and Pauli principle": {
      lesson: [
        { id: "txt", type: "text", heading: "Filling orbitals", body: "Aufbau principle: electrons fill orbitals in order of increasing energy, following the (n + l) rule (lower n + l first; for equal values, lower n first): 1s 2s 2p 3s 3p 4s 3d 4p 5s 4d... Pauli exclusion principle: no two electrons in an atom have the same four quantum numbers, so an orbital holds at most two electrons with opposite spins. Hund's rule of maximum multiplicity: degenerate orbitals are singly occupied with parallel spins before pairing. Exceptions from extra stability of half-filled and filled subshells: Cr [Ar]3d⁵4s¹, Cu [Ar]3d¹⁰4s¹. Cations of transition metals lose 4s electrons first: Fe²⁺ [Ar]3d⁶." },
      ],
      mcqs: [
        ["EASY", "The maximum number of electrons in one orbital is", ["2", "1", "6", "8"], "A", "Pauli.", "Pauli"],
        ["EASY", "Singly filling degenerate orbitals with parallel spins before pairing is", ["Hund's rule", "Pauli principle", "Aufbau principle", "Heisenberg principle"], "A", "Multiplicity.", "Hund"],
        ["MEDIUM", "The ground-state configuration of chromium is", ["[Ar]3d⁵4s¹", "[Ar]3d⁴4s²", "[Ar]3d⁶", "[Ar]3d³4s²4p¹"], "A", "Half-filled.", "Exceptions"],
        ["MEDIUM", "Nitrogen's ground state has how many unpaired electrons?", ["3", "1", "2", "5"], "A", "2p³.", "Hund"],
        ["HARD", "Fe²⁺ has the configuration", ["[Ar]3d⁶", "[Ar]3d⁴4s²", "[Ar]3d⁵4s¹", "[Ar]4s²3d⁶"], "A", "4s lost first.", "Ions"],
        ["HARD", "By the (n + l) rule, which orbital fills first?", ["4s", "3d", "4p", "4d"], "A", "4s: n + l = 4.", "Aufbau"],
      ],
    },
    "Periodic properties: ionisation energy, electron affinity, electronegativity and size": {
      lesson: [
        { id: "tab", type: "table", caption: "Trends", headers: ["Property", "Across a period", "Down a group"], rows: [["Atomic radius", "Decreases (higher Z_eff)", "Increases (new shells)"], ["Ionisation energy", "Generally increases", "Decreases"], ["Electron affinity", "Generally becomes more negative", "Generally less negative"], ["Electronegativity (Pauling)", "Increases (F = 3.98 highest)", "Decreases"], ["Metallic character", "Decreases", "Increases"]] },
        { id: "exc", type: "callout", variant: "note", title: "Notable exceptions", body: "IE: Be > B and N > O (stable 2s² and half-filled 2p³). EA: Cl more negative than F (small size of F causes electron repulsion). Cations are smaller and anions larger than parent atoms; isoelectronic ions shrink with increasing nuclear charge (O²⁻ > F⁻ > Na⁺ > Mg²⁺). Lanthanide contraction makes Zr and Hf similar in size. Slater's rules estimate Z_eff." },
      ],
      mcqs: [
        ["EASY", "The most electronegative element is", ["fluorine", "oxygen", "chlorine", "nitrogen"], "A", "Pauling 3.98.", "Electronegativity"],
        ["EASY", "Atomic radius down a group", ["increases", "decreases", "stays constant", "first falls then rises"], "A", "New shells.", "Size"],
        ["MEDIUM", "Nitrogen has a higher first ionisation energy than oxygen because", ["its half-filled 2p subshell is extra stable", "it has more protons", "it is larger", "oxygen is a metal"], "A", "Exception.", "Ionisation"],
        ["MEDIUM", "The element with the most negative electron affinity is", ["chlorine", "fluorine", "oxygen", "neon"], "A", "F repulsion.", "Electron affinity"],
        ["HARD", "Among the isoelectronic ions O²⁻, F⁻, Na⁺, Mg²⁺ the smallest is", ["Mg²⁺", "O²⁻", "F⁻", "Na⁺"], "A", "Highest Z.", "Size"],
        ["HARD", "The similar sizes of Zr and Hf are due to", ["lanthanide contraction", "inert pair effect", "Hund's rule", "diagonal relationship"], "A", "4f shielding.", "Size"],
      ],
    },
  },

  "Structure and Bonding": {
    "Ionic and covalent bonding": {
      lesson: [
        { id: "txt", type: "text", heading: "Bond types", body: "Ionic bonds form by electron transfer between atoms of very different electronegativity (Δχ > ~1.7), giving non-directional electrostatic attraction, high melting points, and conductivity when molten or dissolved. Covalent bonds share electron pairs; they are directional; polar when Δχ is moderate. Coordinate (dative) bonds: both electrons from one atom (NH₃→BF₃). Fajans' rules: covalent character of an ionic bond increases with small, highly charged cations, large polarisable anions and cations with non-noble-gas configuration (e.g. AgCl more covalent than NaCl; LiI more covalent than LiF). Percent ionic character can be estimated from dipole moments." },
        { id: "ex", type: "example", title: "Ionic character of HCl", question: "μ = 1.03 D, bond length 1.27 Å.", steps: ["Fully ionic μ = 4.8 D/Å × 1.27 Å ≈ 6.1 D", "1.03/6.1"], answer: "≈ 17% ionic" },
      ],
      mcqs: [
        ["EASY", "Ionic bonds form by", ["transfer of electrons", "sharing of electrons equally", "metallic electron sea", "hydrogen bonding"], "A", "Definition.", "Ionic"],
        ["EASY", "The bond in NH₃→BF₃ is a", ["coordinate (dative) bond", "ionic bond", "metallic bond", "van der Waals bond"], "A", "Lone pair donation.", "Covalent"],
        ["MEDIUM", "According to Fajans' rules, covalent character is greatest for", ["small, highly charged cations with large anions", "large cations with small anions", "noble gases", "monovalent cations only"], "A", "Polarisation.", "Fajans"],
        ["MEDIUM", "Which is more covalent?", ["LiI", "LiF", "NaF", "KF"], "A", "Large anion.", "Fajans"],
        ["HARD", "HCl with μ = 1.03 D and bond length 1.27 Å is about what percent ionic?", ["17%", "50%", "83%", "5%"], "A", "1.03/6.1.", "Ionic character"],
        ["HARD", "AgCl is more covalent than NaCl because Ag⁺", ["has an 18-electron outer shell that polarises more", "is larger and softer than Na⁺ in charge", "has a noble-gas configuration", "is less electronegative"], "A", "Pseudo-noble gas.", "Fajans"],
      ],
    },
    "Resonance and dipole moment": {
      lesson: [
        { id: "res", type: "text", heading: "Resonance", body: "When one Lewis structure cannot describe a molecule, the real structure is a resonance hybrid of contributing structures differing only in electron placement (benzene, CO₃²⁻, NO₃⁻, O₃, carboxylate). The hybrid is more stable than any contributor (resonance energy; benzene ~150 kJ mol⁻¹). Bond orders are averaged: in CO₃²⁻ each C–O has bond order 4/3." },
        { id: "dip", type: "text", heading: "Dipole moment", body: "μ = q × d (debye, 1 D = 3.336 × 10⁻³⁰ C m). Molecular dipole is the vector sum of bond dipoles and lone-pair contributions: CO₂, BF₃, CH₄, CCl₄ are non-polar (symmetric); H₂O (1.85 D), NH₃ (1.47 D) are polar; NF₃ (0.23 D) is much less polar than NH₃ because lone-pair and bond dipoles oppose. cis-1,2-dichloroethene is polar, trans is non-polar; p-dichlorobenzene has zero dipole." },
      ],
      mcqs: [
        ["EASY", "Which molecule has zero dipole moment?", ["CO₂", "H₂O", "NH₃", "HCl"], "A", "Linear symmetric.", "Dipole"],
        ["EASY", "The real structure of benzene is a", ["resonance hybrid", "single Kekulé structure", "mixture of two isomers", "radical"], "A", "Delocalisation.", "Resonance"],
        ["MEDIUM", "Each C–O bond order in the carbonate ion is", ["4/3", "1", "2", "3/2"], "A", "Three structures.", "Resonance"],
        ["MEDIUM", "trans-1,2-Dichloroethene has", ["zero dipole moment", "larger dipole than cis", "a dipole of 1.85 D", "a permanent charge"], "A", "Cancellation.", "Dipole"],
        ["HARD", "NF₃ has a much smaller dipole moment than NH₃ because", ["the lone pair dipole opposes the N–F bond dipoles", "F is less electronegative than H", "NF₃ is planar", "NF₃ has no lone pair"], "A", "Vector sum.", "Dipole"],
        ["HARD", "Resonance energy of benzene is roughly", ["150 kJ mol⁻¹", "15 kJ mol⁻¹", "1500 kJ mol⁻¹", "zero"], "A", "From hydrogenation.", "Resonance"],
      ],
    },
    "Bond length, bond angle and bond energy": {
      lesson: [
        { id: "txt", type: "text", heading: "Structural parameters", body: "Bond length decreases with increasing bond order (C–C 154 pm, C=C 134 pm, C≡C 120 pm) and increasing s-character of hybrid orbitals; it increases with atomic size. Bond angles depend on hybridisation and lone-pair repulsion (CH₄ 109.5°, NH₃ 107°, H₂O 104.5°; Bent's rule: more electronegative substituents prefer orbitals with more p character). Bond dissociation energy increases with bond order; average bond enthalpies estimate reaction enthalpies: ΔH ≈ Σ(bonds broken) − Σ(bonds formed)." },
        { id: "ex", type: "example", title: "Reaction enthalpy from bond energies", question: "H₂ + Cl₂ → 2HCl; BE(H–H) 436, BE(Cl–Cl) 243, BE(H–Cl) 431 kJ mol⁻¹.", steps: ["Broken: 436 + 243 = 679", "Formed: 2 × 431 = 862"], answer: "ΔH ≈ −183 kJ mol⁻¹" },
      ],
      mcqs: [
        ["EASY", "The shortest carbon–carbon bond is the", ["triple bond", "double bond", "single bond", "aromatic bond"], "A", "Bond order 3.", "Bond length"],
        ["EASY", "The H–O–H bond angle in water is about", ["104.5°", "109.5°", "120°", "90°"], "A", "Lone pairs.", "Bond angle"],
        ["MEDIUM", "Bond angles decrease in the order CH₄ > NH₃ > H₂O because of", ["increasing lone-pair repulsion", "decreasing electronegativity", "increasing bond length", "hydrogen bonding"], "A", "VSEPR.", "Bond angle"],
        ["MEDIUM", "Greater s-character in a C–H bond makes it", ["shorter", "longer", "weaker", "ionic"], "A", "sp > sp² > sp³.", "Bond length"],
        ["HARD", "Using bond energies 436, 243 and 431 kJ mol⁻¹, ΔH for H₂ + Cl₂ → 2HCl is about", ["−183 kJ mol⁻¹", "+183 kJ mol⁻¹", "−248 kJ mol⁻¹", "−431 kJ mol⁻¹"], "A", "679 − 862.", "Bond energy"],
        ["HARD", "Bent's rule states that more electronegative substituents are bonded through hybrids with", ["more p character", "more s character", "pure s orbitals", "d orbitals"], "A", "Rule.", "Bond angle"],
      ],
    },
    "Hydrogen bonding and van der Waals interactions": {
      lesson: [
        { id: "txt", type: "text", heading: "Weak interactions", body: "A hydrogen bond (≈ 10–40 kJ mol⁻¹) forms between an H attached to a highly electronegative atom (N, O, F) and a lone pair on another such atom. Intermolecular H-bonds raise boiling points (H₂O, HF, NH₃ boil anomalously high), explain ice's open structure (less dense than water) and stabilise protein secondary structure and DNA base pairing (G≡C three, A=T two). Intramolecular H-bonds (o-nitrophenol) lower boiling point and solubility compared with para isomers. Van der Waals forces: dipole–dipole (Keesom), dipole–induced dipole (Debye) and London dispersion (all molecules; grow with polarisability and surface area: n-pentane boils higher than neopentane)." },
      ],
      mcqs: [
        ["EASY", "Water has an unusually high boiling point because of", ["hydrogen bonding", "ionic bonding", "metallic bonding", "covalent network"], "A", "Intermolecular.", "Hydrogen bonding"],
        ["EASY", "The interaction present between all molecules, even non-polar ones, is", ["London dispersion", "hydrogen bonding", "ion–dipole", "covalent bonding"], "A", "Induced dipoles.", "van der Waals"],
        ["MEDIUM", "o-Nitrophenol is more volatile than p-nitrophenol because of", ["intramolecular hydrogen bonding", "higher molar mass", "ionic character", "resonance only"], "A", "Chelation.", "Hydrogen bonding"],
        ["MEDIUM", "G–C base pairs are joined by how many hydrogen bonds?", ["3", "2", "1", "4"], "A", "DNA.", "Hydrogen bonding"],
        ["HARD", "n-Pentane boils higher than neopentane because", ["it has larger surface contact for dispersion forces", "it hydrogen bonds", "it is polar", "it has higher mass"], "A", "Same formula.", "van der Waals"],
        ["HARD", "Ice floats on water because", ["hydrogen bonding creates an open tetrahedral lattice", "ice has fewer molecules", "air is trapped", "ice is non-polar"], "A", "Density.", "Hydrogen bonding"],
      ],
    },
    "Ionic solids, lattice energy and the Born–Haber cycle": {
      lesson: [
        { id: "txt", type: "text", heading: "Lattice energy", body: "Lattice energy U is the energy released when gaseous ions form one mole of ionic solid. It increases with ionic charges and decreases with interionic distance (Born–Landé: U ∝ z⁺z⁻/(r⁺ + r⁻)): MgO ≫ NaCl; LiF > NaF > KF. Ionic radii and radius ratio r⁺/r⁻ determine coordination number (0.414–0.732 octahedral as in NaCl; > 0.732 cubic as in CsCl). The Born–Haber cycle applies Hess's law: ΔH_f = ΔH_sub + IE + ½D + EA + U." },
        { id: "ex", type: "example", title: "NaCl", question: "ΔH_f = −411, ΔH_sub(Na) = 108, IE = 496, ½D(Cl₂) = 121, EA(Cl) = −349 kJ mol⁻¹.", steps: ["U = −411 − (108 + 496 + 121 − 349)", "= −411 − 376"], answer: "U ≈ −787 kJ mol⁻¹" },
      ],
      mcqs: [
        ["EASY", "Lattice energy increases with", ["higher ionic charges", "larger ions", "lower charges", "covalent character only"], "A", "Coulomb.", "Lattice energy"],
        ["EASY", "The Born–Haber cycle is an application of", ["Hess's law", "Boyle's law", "Raoult's law", "Le Chatelier's principle"], "A", "Thermochemical cycle.", "Born–Haber"],
        ["MEDIUM", "Which has the highest lattice energy?", ["MgO", "NaCl", "KCl", "CsI"], "A", "+2/−2.", "Lattice energy"],
        ["MEDIUM", "A radius ratio between 0.414 and 0.732 favours coordination number", ["6", "4", "8", "12"], "A", "NaCl.", "Ionic solids"],
        ["HARD", "Using ΔH_f −411, sublimation 108, IE 496, ½D 121, EA −349 kJ mol⁻¹, the lattice energy of NaCl is", ["−787 kJ mol⁻¹", "−411 kJ mol⁻¹", "−376 kJ mol⁻¹", "+787 kJ mol⁻¹"], "A", "Cycle.", "Born–Haber"],
        ["HARD", "CsCl adopts eight-fold coordination because its radius ratio is", ["greater than 0.732", "below 0.225", "about 0.414", "exactly 0.5"], "A", "Large cation.", "Ionic solids"],
      ],
    },
  },

  "S, p and d Block Elements": {
    "General characteristics of 3d elements": {
      lesson: [
        { id: "txt", type: "text", heading: "Transition metal properties", body: "3d elements (Sc–Zn) have partially filled d subshells in atoms or common ions. Characteristics: variable oxidation states (Mn from +2 to +7), coloured ions (d–d transitions; Cu²⁺ blue, Ti³⁺ purple; Sc³⁺ and Zn²⁺ colourless), paramagnetism with spin-only moment μ = √(n(n + 2)) BM, catalytic activity (Fe in Haber process, V₂O₅ in contact process, Ni in hydrogenation), complex formation, interstitial compounds and alloys, high melting points and densities (metallic bonding with d electrons). Atomic radii change little across the series. Zn, Cd, Hg are often not considered typical transition metals." },
        { id: "ex", type: "example", title: "Magnetic moment", question: "Mn²⁺ (3d⁵, high spin).", steps: ["n = 5", "μ = √(5 × 7) = √35"], answer: "≈ 5.92 BM" },
      ],
      mcqs: [
        ["EASY", "Colour of transition metal ions arises mainly from", ["d–d electronic transitions", "nuclear decay", "vibrations", "s–s transitions"], "A", "Crystal field.", "Colour"],
        ["EASY", "Which ion is colourless?", ["Zn²⁺", "Cu²⁺", "Fe³⁺", "Ni²⁺"], "A", "d¹⁰.", "Colour"],
        ["MEDIUM", "The spin-only magnetic moment of high-spin Mn²⁺ is about", ["5.92 BM", "4.90 BM", "1.73 BM", "3.87 BM"], "A", "√35.", "Magnetism"],
        ["MEDIUM", "The highest oxidation state of manganese is", ["+7", "+4", "+2", "+3"], "A", "MnO₄⁻.", "Oxidation states"],
        ["HARD", "Vanadium pentoxide is used as a catalyst in the", ["contact process for sulphuric acid", "Haber process", "hydrogenation of oils", "Ostwald process"], "A", "SO₂ → SO₃.", "Catalysis"],
        ["HARD", "Ti³⁺ (3d¹) has a spin-only magnetic moment of", ["1.73 BM", "2.83 BM", "0 BM", "3.87 BM"], "A", "√3.", "Magnetism"],
      ],
    },
  },

  "Bioinorganic Chemistry": {
    "Carbonic anhydrase and Cu–Zn superoxide dismutase": {
      lesson: [
        { id: "ca", type: "text", heading: "Carbonic anhydrase", body: "Carbonic anhydrase catalyses CO₂ + H₂O ⇌ HCO₃⁻ + H⁺, essential for CO₂ transport, pH regulation and secretion. The active site has Zn²⁺ bound to three histidine imidazoles and a water molecule; Zn²⁺ lowers the water's pKa (~7) to give a Zn–OH⁻ nucleophile that attacks CO₂; a histidine shuttles protons. It is among the fastest enzymes (k_cat ≈ 10⁶ s⁻¹, near diffusion control). Sulphonamides (acetazolamide) inhibit it." },
        { id: "sod", type: "text", heading: "Cu–Zn superoxide dismutase", body: "SOD protects cells by dismutating superoxide: 2O₂•⁻ + 2H⁺ → H₂O₂ + O₂ (H₂O₂ then removed by catalase). In Cu,Zn-SOD (cytosolic), copper is the redox centre cycling between Cu(II) and Cu(I), while Zn(II) is structural; a bridging histidine (imidazolate) links Cu and Zn. Mn-SOD occurs in mitochondria. Mutations in SOD1 are linked to familial ALS." },
      ],
      mcqs: [
        ["EASY", "The metal at the active site of carbonic anhydrase is", ["zinc", "copper", "iron", "magnesium"], "A", "Zn²⁺.", "Carbonic anhydrase"],
        ["EASY", "Superoxide dismutase converts superoxide into", ["H₂O₂ and O₂", "water only", "hydroxyl radicals", "ozone"], "A", "Dismutation.", "SOD"],
        ["MEDIUM", "In carbonic anhydrase, Zn²⁺ is coordinated by three", ["histidine residues", "cysteine residues", "aspartates", "tyrosines"], "A", "Active site.", "Carbonic anhydrase"],
        ["MEDIUM", "In Cu,Zn-SOD, the redox-active metal is", ["copper", "zinc", "both equally", "neither"], "A", "Cu(II)/Cu(I).", "SOD"],
        ["HARD", "Zn²⁺ in carbonic anhydrase makes catalysis possible by", ["lowering the pKa of bound water to generate a nucleophilic hydroxide", "binding oxygen", "transferring electrons", "forming a Schiff base"], "A", "Mechanism.", "Carbonic anhydrase"],
        ["HARD", "Acetazolamide acts as an inhibitor of", ["carbonic anhydrase", "superoxide dismutase", "catalase", "cytochrome oxidase"], "A", "Sulphonamide.", "Carbonic anhydrase"],
      ],
    },
  },

  "Chemical Equilibria": {
    "Colligative properties: osmotic pressure, boiling-point elevation and freezing-point depression": {
      lesson: [
        { id: "f", type: "formula", label: "Colligative relations", expression: "relative lowering of vapour pressure Δp/p° = x_solute;  ΔT_b = iK_b m;  ΔT_f = iK_f m;  osmotic pressure π = iCRT;  van 't Hoff factor i" },
        { id: "txt", type: "text", heading: "Meaning", body: "Colligative properties depend on the number of solute particles, not their identity. Electrolytes have i > 1 (NaCl ≈ 2, CaCl₂ ≈ 3), associating solutes i < 1 (acetic acid dimers in benzene). Osmosis: solvent flows through a semipermeable membrane into the more concentrated solution; isotonic (0.9% saline), hypotonic (cells swell, haemolysis) and hypertonic (plasmolysis) solutions; reverse osmosis desalination. Osmometry gives molar masses of polymers and proteins." },
        { id: "ex", type: "example", title: "Calculations", question: "0.1 M glucose at 300 K; 0.5 m NaCl in water (K_f = 1.86 K kg mol⁻¹).", steps: ["π = 0.1 × 0.0821 × 300 ≈ 2.46 atm", "ΔT_f = 2 × 1.86 × 0.5 = 1.86 K"], answer: "π ≈ 2.46 atm; freezing point ≈ −1.86 °C" },
      ],
      mcqs: [
        ["EASY", "Colligative properties depend on the", ["number of solute particles", "chemical nature of the solute", "colour of the solution", "solvent only"], "A", "Definition.", "Concept"],
        ["EASY", "Red blood cells placed in a hypotonic solution", ["swell and may burst", "shrink", "remain unchanged", "solidify"], "A", "Water enters.", "Osmosis"],
        ["MEDIUM", "The osmotic pressure of 0.1 M glucose at 300 K is about", ["2.46 atm", "0.246 atm", "24.6 atm", "8.2 atm"], "A", "CRT.", "Osmotic pressure"],
        ["MEDIUM", "The van 't Hoff factor of CaCl₂ (complete dissociation) is", ["3", "2", "1", "4"], "A", "Three ions.", "Concept"],
        ["HARD", "A 0.5 m aqueous NaCl solution (K_f = 1.86) freezes at about", ["−1.86 °C", "−0.93 °C", "−3.72 °C", "0 °C"], "A", "i = 2.", "Freezing point"],
        ["HARD", "Acetic acid in benzene shows a van 't Hoff factor less than 1 because it", ["dimerises", "dissociates", "ionises fully", "polymerises irreversibly"], "A", "Association.", "Concept"],
      ],
    },
    "Ionic equilibria, solubility product and common ion effect": {
      lesson: [
        { id: "txt", type: "text", heading: "Equilibria of ions", body: "Weak acids ionise partially: Ka = [H⁺][A⁻]/[HA]; degree of ionisation α ≈ √(Ka/C) (Ostwald's dilution law); [H⁺] ≈ √(KaC). Water: Kw = [H⁺][OH⁻] = 10⁻¹⁴ at 25 °C; pH + pOH = 14. For a sparingly soluble salt AₓBᵧ, Ksp = [A]ˣ[B]ʸ: AgCl Ksp = s², CaF₂ Ksp = 4s³. Precipitation occurs when the ionic product exceeds Ksp. Common ion effect: adding an ion already in equilibrium suppresses ionisation or solubility (AgCl is less soluble in NaCl solution; NH₄Cl suppresses NH₄OH ionisation in qualitative analysis)." },
        { id: "ex", type: "example", title: "AgCl solubility", question: "Ksp = 1.8 × 10⁻¹⁰; in pure water and in 0.1 M NaCl.", steps: ["Water: s = √(1.8 × 10⁻¹⁰) ≈ 1.34 × 10⁻⁵ M", "0.1 M Cl⁻: s = 1.8 × 10⁻¹⁰/0.1 = 1.8 × 10⁻⁹ M"], answer: "1.34 × 10⁻⁵ M; 1.8 × 10⁻⁹ M" },
      ],
      mcqs: [
        ["EASY", "For AgCl, Ksp equals", ["s²", "4s³", "s", "27s⁴"], "A", "1:1 salt.", "Ksp"],
        ["EASY", "Adding NaCl to a saturated AgCl solution", ["decreases AgCl solubility", "increases AgCl solubility", "has no effect", "dissolves the precipitate"], "A", "Common ion.", "Common ion"],
        ["MEDIUM", "For CaF₂ with solubility s, Ksp is", ["4s³", "s²", "2s²", "27s⁴"], "A", "[Ca][F]².", "Ksp"],
        ["MEDIUM", "pH of 0.01 M HCl is", ["2", "1", "12", "0.01"], "A", "Strong acid.", "pH"],
        ["HARD", "The solubility of AgCl (Ksp 1.8 × 10⁻¹⁰) in 0.1 M NaCl is", ["1.8 × 10⁻⁹ M", "1.34 × 10⁻⁵ M", "1.8 × 10⁻¹¹ M", "0.1 M"], "A", "Ksp/[Cl⁻].", "Common ion"],
        ["HARD", "A precipitate forms when", ["the ionic product exceeds Ksp", "the ionic product equals zero", "Ksp exceeds the ionic product", "pH is 7"], "A", "Condition.", "Ksp"],
      ],
    },
    "Hydrolysis of salts and buffer solutions": {
      lesson: [
        { id: "hyd", type: "text", heading: "Salt hydrolysis", body: "Salts of strong acid–strong base (NaCl) give neutral solutions; weak acid–strong base (CH₃COONa) basic; strong acid–weak base (NH₄Cl) acidic; weak acid–weak base (CH₃COONH₄) depends on Ka vs Kb. For CH₃COO⁻: Kh = Kw/Ka; pH = 7 + ½(pKa + log C)." },
        { id: "buf", type: "text", heading: "Buffers", body: "Buffers resist pH change: a weak acid with its conjugate base (acetate buffer) or weak base with its conjugate acid (NH₄OH/NH₄Cl). Henderson–Hasselbalch: pH = pKa + log([A⁻]/[HA]). Buffer capacity is maximal at pH = pKa (range pKa ± 1). Biological buffers: bicarbonate (blood, pH 7.4), phosphate (intracellular), proteins; Good's buffers (HEPES, Tris) in the laboratory. Applications: enzyme assays, fermentation, food, analytical chemistry." },
        { id: "ex", type: "example", title: "Sodium acetate", question: "0.1 M CH₃COONa; Ka = 1.8 × 10⁻⁵.", steps: ["Kh = 10⁻¹⁴/1.8 × 10⁻⁵ = 5.56 × 10⁻¹⁰", "[OH⁻] = √(5.56 × 10⁻¹¹) ≈ 7.45 × 10⁻⁶ M; pOH ≈ 5.13"], answer: "pH ≈ 8.87" },
      ],
      mcqs: [
        ["EASY", "An aqueous solution of NH₄Cl is", ["acidic", "basic", "neutral", "amphoteric"], "A", "Strong acid–weak base.", "Hydrolysis"],
        ["EASY", "A buffer contains a weak acid and its", ["conjugate base", "strong base only", "strong acid", "salt of a strong acid"], "A", "Definition.", "Buffers"],
        ["MEDIUM", "An acetate buffer with equal acid and salt concentrations has pH equal to", ["pKa", "7", "pKw", "2pKa"], "A", "log 1 = 0.", "Buffers"],
        ["MEDIUM", "Buffer capacity is greatest when", ["pH = pKa", "pH = 7", "pH = 14", "the acid is strong"], "A", "Ratio 1.", "Buffers"],
        ["HARD", "The pH of 0.1 M sodium acetate (Ka 1.8 × 10⁻⁵) is about", ["8.87", "5.13", "7.00", "11.1"], "A", "Hydrolysis.", "Hydrolysis"],
        ["HARD", "The main buffer system of blood plasma is", ["bicarbonate/carbonic acid", "acetate", "Tris", "ammonium"], "A", "pH 7.4.", "Buffers"],
      ],
    },
    "Equilibrium constants Kc, Kp and Kx": {
      lesson: [
        { id: "f", type: "formula", label: "Relations", expression: "Kc = Π[C]^ν (products)/Π[C]^ν (reactants);  Kp = Kc(RT)^Δn;  Kp = Kx P^Δn, so Kx = Kp P^(−Δn);  Δn = moles gaseous products − reactants" },
        { id: "txt", type: "text", heading: "Using equilibrium constants", body: "For homogeneous reactions, Kc uses molar concentrations, Kp partial pressures and Kx mole fractions. K depends only on temperature (van 't Hoff equation); Kx also depends on total pressure unless Δn = 0. Le Chatelier's principle predicts shifts: increasing pressure favours fewer gas moles; adding inert gas at constant volume has no effect. Reaction quotient Q < K: forward shift. Reversing a reaction inverts K; multiplying coefficients raises K to that power." },
        { id: "ex", type: "example", title: "Haber process", question: "N₂ + 3H₂ ⇌ 2NH₃.", steps: ["Δn = 2 − 4 = −2", "Kp = Kc(RT)⁻²"], answer: "Kp = Kc/(RT)²; high pressure favours NH₃" },
      ],
      mcqs: [
        ["EASY", "For H₂ + I₂ ⇌ 2HI, Kp equals", ["Kc", "Kc(RT)", "Kc/(RT)²", "Kc(RT)²"], "A", "Δn = 0.", "Relations"],
        ["EASY", "Equilibrium constants depend only on", ["temperature", "pressure", "concentration", "catalyst"], "A", "K(T).", "Concept"],
        ["MEDIUM", "For N₂ + 3H₂ ⇌ 2NH₃, Δn is", ["−2", "+2", "0", "−4"], "A", "2 − 4.", "Relations"],
        ["MEDIUM", "If Q < K, the reaction", ["proceeds forward", "proceeds backward", "is at equilibrium", "stops"], "A", "Quotient.", "Concept"],
        ["HARD", "Kx for a reaction with Δn ≠ 0", ["depends on total pressure", "is independent of pressure", "equals Kc always", "equals 1"], "A", "Kx = Kp P^−Δn.", "Relations"],
        ["HARD", "If the reaction is reversed, the new equilibrium constant is", ["1/K", "K", "−K", "K²"], "A", "Inversion.", "Concept"],
      ],
    },
  },

  "Reaction Kinetics": {
    "Arrhenius equation, activation energy and catalysis": {
      lesson: [
        { id: "f", type: "formula", label: "Arrhenius equation", expression: "k = A e^(−Ea/RT);  ln(k₂/k₁) = (Ea/R)(1/T₁ − 1/T₂);  plot ln k vs 1/T has slope −Ea/R" },
        { id: "txt", type: "text", heading: "Activation and catalysis", body: "Activation energy is the minimum energy for reactants to reach the transition state; the pre-exponential factor A reflects collision frequency and orientation (collision theory: steric factor). A catalyst provides an alternative pathway with lower Ea, speeding forward and reverse reactions equally without changing ΔG or K. Homogeneous catalysis (acid catalysis, enzymes) vs heterogeneous (surface catalysis, Haber Fe). Enzymes lower Ea by stabilising the transition state; promoters and poisons modify catalysts." },
        { id: "ex", type: "example", title: "Doubling rule", question: "Rate doubles from 300 K to 310 K.", steps: ["Ea = R ln 2/(1/300 − 1/310) = 8.314 × 0.693/1.075 × 10⁻⁴"], answer: "Ea ≈ 53.6 kJ mol⁻¹" },
      ],
      mcqs: [
        ["EASY", "A catalyst increases reaction rate by", ["lowering activation energy", "raising equilibrium constant", "increasing ΔG", "raising temperature"], "A", "Alternative path.", "Catalysis"],
        ["EASY", "A plot of ln k against 1/T has slope", ["−Ea/R", "Ea/R", "A", "−RT"], "A", "Arrhenius.", "Arrhenius"],
        ["MEDIUM", "A catalyst affects the equilibrium constant by", ["not changing it", "increasing it", "decreasing it", "making it 1"], "A", "Both directions.", "Catalysis"],
        ["MEDIUM", "In the Arrhenius equation, A is the", ["pre-exponential (frequency) factor", "activation energy", "rate constant", "temperature"], "A", "Collision frequency.", "Arrhenius"],
        ["HARD", "If the rate doubles between 300 K and 310 K, Ea is about", ["54 kJ mol⁻¹", "5.4 kJ mol⁻¹", "540 kJ mol⁻¹", "0.69 kJ mol⁻¹"], "A", "Calculation.", "Arrhenius"],
        ["HARD", "Iron in the Haber process is an example of", ["heterogeneous catalysis", "homogeneous catalysis", "enzyme catalysis", "autocatalysis"], "A", "Surface.", "Catalysis"],
      ],
    },
    "Reversible and irreversible enzyme inhibition": {
      lesson: [
        { id: "tab", type: "table", caption: "Reversible inhibition", headers: ["Type", "Binding", "Effect on Km and Vmax"], rows: [["Competitive", "Active site (resembles substrate)", "Km apparent = Km(1 + [I]/Ki); Vmax unchanged; overcome by excess substrate (malonate on succinate dehydrogenase)"], ["Non-competitive (pure)", "Elsewhere, to E and ES equally", "Vmax decreases; Km unchanged"], ["Uncompetitive", "ES complex only", "Both Vmax and Km decrease (ratio constant)"], ["Mixed", "E and ES with different affinities", "Vmax decreases; Km changes"]] },
        { id: "irr", type: "text", heading: "Irreversible inhibition", body: "Irreversible inhibitors covalently modify the enzyme: DIFP/organophosphates inactivate serine proteases and acetylcholinesterase; iodoacetamide alkylates cysteines; aspirin acetylates cyclooxygenase; penicillin acylates bacterial transpeptidase. Suicide (mechanism-based) inhibitors are converted by the enzyme into reactive species. Lineweaver–Burk plots distinguish reversible types: competitive lines intersect on the y-axis, non-competitive on the x-axis, uncompetitive are parallel." },
        { id: "ex", type: "example", title: "Competitive inhibitor", question: "Km = 2 mM; [I] = Ki.", steps: ["Km,app = 2(1 + 1)"], answer: "4 mM; Vmax unchanged" },
      ],
      mcqs: [
        ["EASY", "A competitive inhibitor binds to the", ["active site", "ES complex only", "allosteric site only", "product"], "A", "Substrate analogue.", "Competitive"],
        ["EASY", "Penicillin irreversibly inhibits bacterial", ["transpeptidase", "DNA gyrase", "RNA polymerase", "ribosomes"], "A", "Cell wall.", "Irreversible"],
        ["MEDIUM", "Competitive inhibition increases the apparent", ["Km", "Vmax", "kcat", "Ki"], "A", "Vmax same.", "Competitive"],
        ["MEDIUM", "On a Lineweaver–Burk plot, uncompetitive inhibition gives", ["parallel lines", "lines meeting on the y-axis", "lines meeting on the x-axis", "a single line"], "A", "Diagnostic.", "Plots"],
        ["HARD", "With Km = 2 mM and [I] = Ki for a competitive inhibitor, Km,app is", ["4 mM", "2 mM", "1 mM", "3 mM"], "A", "Km(1 + [I]/Ki).", "Competitive"],
        ["HARD", "Organophosphate nerve agents irreversibly inhibit", ["acetylcholinesterase", "carbonic anhydrase", "hexokinase", "lactate dehydrogenase"], "A", "Serine.", "Irreversible"],
      ],
    },
  },

  Thermodynamics: {
    "State and path functions; reversible and irreversible processes": {
      lesson: [
        { id: "txt", type: "text", heading: "Functions and processes", body: "State functions (U, H, S, G, P, V, T) depend only on the state, so their changes are path-independent and their cyclic integrals are zero. Path functions (heat q, work w) depend on how the change occurs. A reversible process proceeds through equilibrium states via infinitesimal changes and can be reversed without net change in the surroundings; it yields maximum work. Irreversible (spontaneous, real) processes occur in finite steps and generate entropy. Isothermal, adiabatic, isobaric and isochoric processes; extensive vs intensive properties." },
        { id: "f", type: "formula", label: "Work of expansion (ideal gas)", expression: "reversible isothermal: w = −nRT ln(V₂/V₁);  irreversible against constant P_ext: w = −P_ext ΔV" },
        { id: "ex", type: "example", title: "Reversible work", question: "1 mol ideal gas doubles its volume reversibly at 300 K.", steps: ["w = −8.314 × 300 × ln 2"], answer: "w ≈ −1.73 kJ (work done by the gas)" },
      ],
      mcqs: [
        ["EASY", "Which is a path function?", ["heat", "enthalpy", "entropy", "internal energy"], "A", "Depends on path.", "Functions"],
        ["EASY", "Temperature and pressure are", ["intensive properties", "extensive properties", "path functions", "constants"], "A", "Independent of amount.", "Properties"],
        ["MEDIUM", "A reversible expansion yields", ["maximum work", "minimum work", "no work", "only heat"], "A", "Equilibrium path.", "Processes"],
        ["MEDIUM", "In an adiabatic process", ["q = 0", "ΔT = 0", "ΔV = 0", "ΔP = 0"], "A", "No heat exchange.", "Processes"],
        ["HARD", "The reversible isothermal work when 1 mol of ideal gas doubles its volume at 300 K is about", ["−1.73 kJ", "−2.49 kJ", "−0.69 kJ", "+1.73 kJ"], "A", "−nRT ln 2.", "Processes"],
        ["HARD", "The cyclic integral of a state function is", ["zero", "positive", "negative", "undefined"], "A", "Exact differential.", "Functions"],
      ],
    },
  },

  "Structure-Reactivity Correlations and Organic Reaction Mechanisms": {
    "Electronic and steric effects; tautomerism": {
      lesson: [
        { id: "tab", type: "table", caption: "Electronic effects", headers: ["Effect", "Description and examples"], rows: [["Inductive (±I)", "Polarisation through σ bonds; −I: NO₂, CN, halogens, COOH; +I: alkyl groups; decreases with distance"], ["Resonance/mesomeric (±M)", "Delocalisation through π systems; +M: OH, OR, NH₂, halogens; −M: NO₂, CHO, COR, CN"], ["Hyperconjugation", "σ(C–H)–π/p overlap; explains alkyl carbocation stability (3° > 2° > 1°) and alkene stability"], ["Electromeric", "Temporary complete shift of π electrons under attack"], ["Steric effects", "Bulky groups hinder approach (neopentyl SN2 very slow), steric inhibition of resonance"]] },
        { id: "taut", type: "text", heading: "Tautomerism", body: "Tautomers are constitutional isomers interconverting by proton migration, usually keto–enol: acetone exists almost entirely as the keto form, whereas acetylacetone has a large enol content (~80% neat) stabilised by intramolecular H-bonding and conjugation; phenol exists as the enol (aromaticity). Other types: imine–enamine, lactam–lactim (important in nucleobases), nitro–aci-nitro." },
      ],
      mcqs: [
        ["EASY", "Alkyl groups exert a", ["+I effect", "−I effect", "−M effect", "no electronic effect"], "A", "Electron releasing.", "Inductive"],
        ["EASY", "Tautomers interconvert by", ["proton migration", "bond rotation only", "breaking C–C bonds", "electron excitation"], "A", "Definition.", "Tautomerism"],
        ["MEDIUM", "Stability of carbocations 3° > 2° > 1° is explained largely by", ["hyperconjugation and +I effect", "−M effect", "hydrogen bonding", "steric repulsion"], "A", "σ donation.", "Hyperconjugation"],
        ["MEDIUM", "The nitro group shows", ["−I and −M effects", "+I and +M effects", "+M only", "no resonance"], "A", "Withdrawing.", "Resonance"],
        ["HARD", "Acetylacetone has high enol content because the enol is stabilised by", ["intramolecular hydrogen bonding and conjugation", "aromaticity", "steric hindrance", "ionisation"], "A", "Chelate.", "Tautomerism"],
        ["HARD", "Neopentyl bromide reacts very slowly by SN2 because of", ["steric hindrance at the β-carbon", "carbocation stability", "−I effect of bromine", "resonance"], "A", "Bulky.", "Steric"],
      ],
    },
    "Addition reactions: Markovnikov rule and the Kharasch effect": {
      lesson: [
        { id: "txt", type: "text", heading: "Electrophilic addition", body: "Alkenes undergo electrophilic addition: H–X adds via a carbocation; Markovnikov's rule — H adds to the carbon with more hydrogens, giving the more stable carbocation (propene + HBr → 2-bromopropane). Rearrangements can occur. Halogens add anti via a cyclic halonium ion (trans-dibromide); acid-catalysed hydration follows Markovnikov; hydroboration–oxidation gives anti-Markovnikov syn addition. Kharasch (peroxide) effect: in the presence of peroxides, HBr (not HCl or HI) adds anti-Markovnikov through a radical chain (Br• adds to give the more stable radical), giving 1-bromopropane. Alkynes add similarly; nucleophilic addition to C=O: HCN, bisulphite, Grignard." },
      ],
      mcqs: [
        ["EASY", "Propene + HBr (no peroxide) gives mainly", ["2-bromopropane", "1-bromopropane", "propane", "1,2-dibromopropane"], "A", "Markovnikov.", "Markovnikov"],
        ["EASY", "The peroxide effect applies to the addition of", ["HBr", "HCl", "HI", "H₂O"], "A", "Kharasch.", "Kharasch"],
        ["MEDIUM", "Propene + HBr in the presence of peroxide gives", ["1-bromopropane", "2-bromopropane", "propan-2-ol", "no reaction"], "A", "Radical.", "Kharasch"],
        ["MEDIUM", "Markovnikov addition is explained by formation of the more stable", ["carbocation", "carbanion", "radical always", "carbene"], "A", "Intermediate.", "Markovnikov"],
        ["HARD", "Bromine adds to cyclohexene to give", ["trans-1,2-dibromocyclohexane", "cis-1,2-dibromocyclohexane", "bromocyclohexane", "1,1-dibromocyclohexane"], "A", "Bromonium ion.", "Stereochemistry"],
        ["HARD", "The Kharasch effect does not occur with HCl because", ["the H–Cl bond is too strong for a radical chain", "Cl is less electronegative", "HCl is a gas", "chlorine radicals are too stable"], "A", "Energetics.", "Kharasch"],
      ],
    },
    "Grignard reagents and their uses": {
      lesson: [
        { id: "txt", type: "text", heading: "Organomagnesium halides", body: "Grignard reagents RMgX are made from alkyl/aryl halides and Mg in dry ether (or THF). The carbon is strongly nucleophilic and basic, so moisture and acidic hydrogens (H₂O, ROH, RCOOH, terminal alkynes) destroy them to give RH. Reactions: with HCHO → 1° alcohol; other aldehydes → 2° alcohols; ketones → 3° alcohols; esters (2 equivalents) → 3° alcohols; CO₂ → carboxylic acids; epoxides → alcohols with two extra carbons; nitriles → ketones after hydrolysis." },
        { id: "ex", type: "example", title: "Synthesis", question: "CH₃MgBr + acetone, then H₃O⁺.", steps: ["Nucleophilic addition to C=O", "Protonation"], answer: "2-methylpropan-2-ol (tertiary alcohol)" },
      ],
      mcqs: [
        ["EASY", "Grignard reagents are prepared in", ["dry ether", "water", "ethanol", "dilute acid"], "A", "Moisture destroys.", "Preparation"],
        ["EASY", "Grignard reagent + formaldehyde, then hydrolysis, gives a", ["primary alcohol", "secondary alcohol", "tertiary alcohol", "ketone"], "A", "HCHO.", "Reactions"],
        ["MEDIUM", "CH₃MgBr with acetone followed by hydrolysis gives", ["2-methylpropan-2-ol", "propan-2-ol", "butan-2-ol", "acetic acid"], "A", "3° alcohol.", "Reactions"],
        ["MEDIUM", "RMgX with CO₂ followed by acid gives a", ["carboxylic acid", "ketone", "aldehyde", "ester"], "A", "Carboxylation.", "Reactions"],
        ["HARD", "RMgX reacting with water produces", ["an alkane RH", "an alcohol ROH", "an ether", "a ketone"], "A", "Protonation.", "Limitations"],
        ["HARD", "Reaction of a Grignard reagent with ethylene oxide gives an alcohol with", ["two more carbons than R", "one more carbon", "the same carbons", "three more carbons"], "A", "Epoxide opening.", "Reactions"],
      ],
    },
    "Chemical tests for functional groups": {
      lesson: [
        { id: "tab", type: "table", caption: "Common tests", headers: ["Group", "Test and observation"], rows: [["Unsaturation", "Br₂ water decolourised; Baeyer's test (cold dilute KMnO₄ purple → brown)"], ["Alcohols", "Lucas test (ZnCl₂/HCl): 3° immediate turbidity, 2° in ~5 min, 1° no turbidity at room temperature; ceric ammonium nitrate"], ["Phenols", "Neutral FeCl₃ gives violet colour"], ["Aldehydes and ketones", "2,4-DNP gives yellow-orange precipitate; Tollens' silver mirror and Fehling's red Cu₂O for aldehydes"], ["Methyl ketones / CH₃CH(OH)–", "Iodoform test: yellow CHI₃"], ["Carboxylic acids", "NaHCO₃ effervescence (CO₂)"], ["Amines", "Hinsberg test distinguishes 1°, 2°, 3°; carbylamine (isocyanide smell) for 1° amines"], ["Amino acids/proteins", "Ninhydrin purple; biuret violet for peptides"], ["Reducing sugars", "Benedict's/Fehling's"]] },
      ],
      mcqs: [
        ["EASY", "Phenols give a violet colour with", ["neutral FeCl₃", "Tollens' reagent", "2,4-DNP", "NaHCO₃"], "A", "Test.", "Phenols"],
        ["EASY", "A silver mirror with Tollens' reagent indicates", ["an aldehyde", "a ketone", "an alcohol", "an amine"], "A", "Oxidation.", "Carbonyls"],
        ["MEDIUM", "Immediate turbidity in the Lucas test indicates a", ["tertiary alcohol", "primary alcohol", "secondary alcohol only after heating", "phenol"], "A", "Carbocation.", "Alcohols"],
        ["MEDIUM", "The iodoform test is positive for", ["acetone", "benzaldehyde", "methanol", "formaldehyde"], "A", "Methyl ketone.", "Iodoform"],
        ["HARD", "The carbylamine test identifies", ["primary amines", "secondary amines", "tertiary amines", "amides"], "A", "Isocyanide.", "Amines"],
        ["HARD", "Effervescence with NaHCO₃ distinguishes carboxylic acids from", ["phenols", "aldehydes only", "amines only", "alkenes only"], "A", "Acidity.", "Acids"],
      ],
    },
  },

  "Chemistry of Biomolecules": {
    "Chemical and enzymatic DNA sequencing": {
      lesson: [
        { id: "txt", type: "text", heading: "Two classical methods", body: "Maxam–Gilbert (chemical) sequencing: end-labelled DNA (³²P) is partially cleaved by base-specific chemical reactions — dimethyl sulphate (G), formic acid (A + G), hydrazine (C + T), hydrazine + NaCl (C) — followed by piperidine cleavage; fragments are resolved on denaturing polyacrylamide gels and read by autoradiography. Sanger (enzymatic, dideoxy chain termination): DNA polymerase extends a primer on the template in the presence of dNTPs and a small amount of 2′,3′-dideoxyNTPs, which lack the 3′-OH and terminate synthesis; fragments ending at each base are separated by size. Modern capillary sequencing uses fluorescently labelled ddNTPs; next-generation methods sequence millions of fragments in parallel." },
      ],
      mcqs: [
        ["EASY", "Sanger sequencing uses", ["dideoxynucleotides as chain terminators", "base-specific chemical cleavage", "restriction enzymes only", "mass spectrometry"], "A", "Enzymatic.", "Sanger"],
        ["EASY", "Maxam–Gilbert sequencing is a", ["chemical cleavage method", "chain termination method", "pyrosequencing method", "nanopore method"], "A", "Chemical.", "Maxam–Gilbert"],
        ["MEDIUM", "Dideoxynucleotides terminate synthesis because they lack a", ["3′-hydroxyl group", "5′-phosphate", "base", "2′-hydroxyl only"], "A", "No extension.", "Sanger"],
        ["MEDIUM", "In Maxam–Gilbert sequencing, dimethyl sulphate modifies mainly", ["guanine", "cytosine", "thymine", "uracil"], "A", "Methylation.", "Maxam–Gilbert"],
        ["HARD", "Hydrazine in the presence of high salt cleaves specifically at", ["C", "T", "A", "G"], "A", "NaCl suppresses T.", "Maxam–Gilbert"],
        ["HARD", "Automated Sanger sequencing distinguishes bases using", ["fluorescently labelled ddNTPs in capillary electrophoresis", "radioactive dNTPs only", "restriction maps", "Southern blots"], "A", "Dye terminators.", "Sanger"],
      ],
    },
    Triglycerides: {
      lesson: [
        { id: "txt", type: "text", heading: "Structure and properties", body: "Triglycerides (triacylglycerols) are esters of glycerol with three fatty acids; simple (same acids) or mixed. Saturated fatty acids (palmitic C16:0, stearic C18:0) give solid fats; unsaturated cis acids (oleic C18:1, linoleic C18:2) give liquid oils. They are the main energy store (~37 kJ g⁻¹). Reactions: hydrolysis by lipases; saponification with alkali gives soap and glycerol; hydrogenation hardens oils (vanaspati; trans fats); rancidity (hydrolytic and oxidative). Analytical constants: saponification value (mg KOH per g fat; higher for shorter chains), iodine value (g I₂ absorbed per 100 g; measures unsaturation), acid value (free fatty acids), Reichert–Meissl value (volatile fatty acids, butter)." },
      ],
      mcqs: [
        ["EASY", "Triglycerides are esters of glycerol with", ["three fatty acids", "one fatty acid and phosphate", "amino acids", "sugars"], "A", "Definition.", "Structure"],
        ["EASY", "Hydrolysis of fats with alkali is called", ["saponification", "hydrogenation", "esterification", "rancidity"], "A", "Soap making.", "Reactions"],
        ["MEDIUM", "The iodine value of a fat measures its", ["degree of unsaturation", "chain length", "free fatty acid content", "moisture"], "A", "Addition of I₂.", "Analysis"],
        ["MEDIUM", "A higher saponification value indicates", ["shorter-chain fatty acids", "longer-chain fatty acids", "more unsaturation", "more glycerol"], "A", "More moles per gram.", "Analysis"],
        ["HARD", "Partial hydrogenation of vegetable oils can produce harmful", ["trans fatty acids", "omega-3 acids", "glycerol", "phospholipids"], "A", "Isomerisation.", "Reactions"],
        ["HARD", "The Reichert–Meissl value is used to detect adulteration of", ["butter", "olive oil", "sugar", "honey"], "A", "Volatile acids.", "Analysis"],
      ],
    },
    "Ion exchange and gel filtration chromatography": {
      lesson: [
        { id: "iex", type: "text", heading: "Ion exchange", body: "Ion-exchange chromatography separates molecules by net charge. Cation exchangers (negatively charged: carboxymethyl CM, sulphopropyl SP) bind positively charged proteins at pH below their pI; anion exchangers (positively charged: DEAE, quaternary ammonium Q) bind proteins at pH above pI. Bound proteins are eluted by increasing salt concentration (gradient) or changing pH. Used for amino acid analysis and protein purification." },
        { id: "gf", type: "text", heading: "Gel filtration (size exclusion)", body: "Porous beads (Sephadex, Sepharose, Superdex) separate by size and shape: large molecules excluded from pores elute first near the void volume V₀; small molecules penetrate pores and elute later (up to total volume V_t). Partition coefficient K_av = (V_e − V₀)/(V_t − V₀). A calibration plot of log M versus V_e (or K_av) estimates native molecular mass. Also used for desalting and buffer exchange." },
      ],
      mcqs: [
        ["EASY", "In gel filtration, the molecules that elute first are", ["the largest", "the smallest", "the most charged", "the most hydrophobic"], "A", "Excluded.", "Gel filtration"],
        ["EASY", "Ion-exchange chromatography separates molecules by", ["charge", "size", "affinity for a ligand", "hydrophobicity"], "A", "Principle.", "Ion exchange"],
        ["MEDIUM", "DEAE-cellulose is an", ["anion exchanger", "cation exchanger", "affinity matrix", "gel filtration medium"], "A", "Positive groups.", "Ion exchange"],
        ["MEDIUM", "A protein with pI 8 at pH 6 binds to a", ["cation exchanger", "anion exchanger", "neither", "both equally"], "A", "Positive charge.", "Ion exchange"],
        ["HARD", "In gel filtration, K_av is defined as", ["(V_e − V₀)/(V_t − V₀)", "V_e/V₀", "V₀/V_t", "(V_t − V_e)/V₀"], "A", "Formula.", "Gel filtration"],
        ["HARD", "Native molecular mass by gel filtration is estimated from a linear plot of", ["log M against elution volume", "M against pI", "M² against time", "log M against charge"], "A", "Calibration.", "Gel filtration"],
      ],
    },
    "Absorption and fluorescence spectroscopy of biomolecules": {
      lesson: [
        { id: "txt", type: "text", heading: "UV–visible absorption", body: "Beer–Lambert law A = εcl. Proteins absorb at 280 nm (Trp, Tyr) and at ~205–220 nm (peptide bond); nucleic acids at 260 nm (bases). Purity ratio A₂₆₀/A₂₈₀ ≈ 1.8 for pure DNA and ≈ 2.0 for RNA; one A₂₆₀ unit ≈ 50 μg/mL dsDNA. Hypochromicity: double-stranded DNA absorbs less than single-stranded; melting increases A₂₆₀ (hyperchromic effect), giving T_m. Coloured cofactors (haem Soret band ~410 nm, flavins, NADH at 340 nm) allow enzyme assays." },
        { id: "fl", type: "text", heading: "Fluorescence", body: "Intrinsic protein fluorescence comes mainly from tryptophan (excitation ~280–295 nm, emission ~330–350 nm); emission blue-shifts in hydrophobic environments, reporting folding and binding. Extrinsic probes (fluorescein, ANS, ethidium bromide with DNA, GFP). FRET between donor and acceptor depends on 1/r⁶ (Förster distance ~2–6 nm), acting as a molecular ruler. Quenching and anisotropy measure binding and dynamics." },
        { id: "ex", type: "example", title: "DNA concentration", question: "A dsDNA sample reads A₂₆₀ = 0.5 (1 cm).", steps: ["0.5 × 50 μg/mL"], answer: "25 μg/mL" },
      ],
      mcqs: [
        ["EASY", "Nucleic acids absorb maximally at", ["260 nm", "280 nm", "340 nm", "410 nm"], "A", "Bases.", "Absorption"],
        ["EASY", "The main source of intrinsic protein fluorescence is", ["tryptophan", "glycine", "alanine", "serine"], "A", "Indole.", "Fluorescence"],
        ["MEDIUM", "A dsDNA sample with A₂₆₀ = 0.5 contains about", ["25 μg/mL", "50 μg/mL", "100 μg/mL", "12.5 μg/mL"], "A", "50 per unit.", "Absorption"],
        ["MEDIUM", "An A₂₆₀/A₂₈₀ ratio of about 1.8 indicates", ["pure DNA", "protein contamination only", "pure RNA", "phenol only"], "A", "Purity.", "Absorption"],
        ["HARD", "Increase in A₂₆₀ on DNA melting is the", ["hyperchromic effect", "hypochromic effect", "Stokes shift", "bathochromic shift"], "A", "Unstacking.", "Absorption"],
        ["HARD", "FRET efficiency depends on donor–acceptor distance as", ["1/r⁶", "1/r²", "r", "1/r"], "A", "Förster.", "Fluorescence"],
      ],
    },
  },
};
