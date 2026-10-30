// PH · Solid State Physics and Nuclear and Particle Physics topics not shared with other branches: lessons and practice
// MCQs (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const PH_SOLIDS: Record<string, Record<string, TopicContent>> = {
  "Solid State Physics": {
    "Crystal lattices and Miller indices": {
      lesson: [
        { id: "lat", type: "text", heading: "Lattices", body: "There are 7 crystal systems and 14 Bravais lattices. A crystal is a lattice plus a basis. The reciprocal lattice of FCC is BCC and vice versa; Bragg peaks correspond to reciprocal lattice vectors." },
        { id: "cub", type: "table", caption: "Cubic lattices", headers: ["Lattice", "Atoms per cell", "Coordination", "Packing fraction"], rows: [["Simple cubic", "1", "6", "0.52"], ["BCC", "2", "8", "0.68"], ["FCC", "4", "12", "0.74"]] },
        { id: "mi", type: "formula", label: "Miller indices", expression: "take intercepts in units of a, b, c, invert, clear fractions → (hkl);  cubic spacing d_hkl = a/√(h² + k² + l²)" },
      ],
      mcqs: [
        ["EASY", "The number of Bravais lattices in three dimensions is", ["14", "7", "32", "230"], "A", "Bravais.", "Lattices"],
        ["EASY", "An FCC unit cell contains atoms numbering", ["4", "2", "1", "8"], "A", "8 × 1/8 + 6 × 1/2.", "Cubic lattices"],
        ["MEDIUM", "The coordination number of BCC is", ["8", "6", "12", "4"], "A", "Body centre to corners.", "Cubic lattices"],
        ["MEDIUM", "A plane with intercepts 2a, 3b and ∞ has Miller indices", ["(3 2 0)", "(2 3 0)", "(1/2 1/3 0)", "(6 0 0)"], "A", "Reciprocals ½, ⅓, 0 × 6.", "Miller indices"],
        ["HARD", "The (111) spacing of a cubic crystal with a = 0.4 nm is about", ["0.231 nm", "0.4 nm", "0.693 nm", "0.133 nm"], "A", "a/√3.", "Spacing"],
        ["HARD", "The packing fraction of BCC is about", ["0.68", "0.74", "0.52", "0.34"], "A", "√3π/8.", "Packing"],
      ],
    },
    "Lattice vibrations and phonons": {
      lesson: [
        { id: "mono", type: "formula", label: "Monatomic chain", expression: "ω = 2√(K/M)|sin(ka/2)|;  maximum 2√(K/M) at k = π/a (zone boundary);  sound speed v = a√(K/M) as k → 0" },
        { id: "di", type: "text", heading: "Diatomic chain and phonons", body: "With two atoms per cell there are acoustic and optical branches separated by a gap at the zone boundary. In 3D, a crystal with p atoms per primitive cell has 3 acoustic and 3p − 3 optical branches, 3pN modes in all. The quantum of lattice vibration is the phonon, energy ħω." },
      ],
      mcqs: [
        ["EASY", "The quantum of lattice vibration is the", ["phonon", "photon", "magnon", "exciton"], "A", "Quasiparticle.", "Phonons"],
        ["EASY", "At long wavelengths, acoustic phonons travel at the", ["speed of sound", "speed of light", "Fermi velocity", "zero speed"], "A", "Linear dispersion.", "Dispersion"],
        ["MEDIUM", "The maximum frequency of a monatomic chain is", ["2√(K/M)", "√(K/M)", "4√(K/M)", "√(2K/M)"], "A", "At k = π/a.", "Dispersion"],
        ["MEDIUM", "At the zone boundary, the group velocity of a monatomic chain is", ["zero", "maximal", "the speed of light", "negative infinity"], "A", "dω/dk = 0.", "Dispersion"],
        ["HARD", "NaCl (2 atoms per primitive cell) has optical branches numbering", ["3", "6", "1", "0"], "A", "3p − 3.", "Branches"],
        ["HARD", "A crystal with p atoms per primitive cell has acoustic branches numbering", ["3", "3p", "p", "3p − 3"], "A", "Always 3.", "Branches"],
      ],
    },
    "Heat capacity of solids: Einstein and Debye models": {
      lesson: [
        { id: "dp", type: "text", heading: "Classical limit", body: "At high temperature, equipartition gives the Dulong–Petit value C = 3R ≈ 24.9 J/mol·K. At low temperature heat capacity falls because vibrational modes freeze out." },
        { id: "mod", type: "table", caption: "Models", headers: ["Model", "Assumption", "Low-T behaviour"], rows: [["Einstein", "All atoms vibrate at one frequency ω_E", "Falls exponentially (too fast)"], ["Debye", "Acoustic continuum up to a cutoff ω_D (θ_D = ħω_D/k)", "C = (12π⁴/5)Nk(T/θ_D)³ — the T³ law"]] },
        { id: "met", type: "callout", variant: "note", body: "Metals at low T have C = γT + βT³: the linear term comes from conduction electrons." },
      ],
      mcqs: [
        ["EASY", "The Dulong–Petit molar heat capacity of a solid is about", ["3R", "R", "3R/2", "0"], "A", "Equipartition.", "Classical"],
        ["EASY", "The Debye model predicts low-temperature heat capacity proportional to", ["T³", "T", "e^(−1/T)", "constant"], "A", "Acoustic phonons.", "Debye"],
        ["MEDIUM", "The Einstein model fails at low T because its heat capacity falls", ["exponentially, too fast", "as T³", "linearly", "not at all"], "A", "Single frequency.", "Einstein"],
        ["MEDIUM", "At low T, doubling the temperature of an insulator multiplies its heat capacity by", ["8", "2", "4", "16"], "A", "T³.", "Debye"],
        ["HARD", "At T = θ_D/10, the Debye molar heat capacity is about", ["1.9 J/mol·K", "24.9 J/mol·K", "0.19 J/mol·K", "19 J/mol·K"], "A", "1944 × 10⁻³.", "Debye"],
        ["HARD", "In a metal at very low T, the term in C linear in T comes from", ["conduction electrons", "optical phonons", "magnons always", "nuclear spins"], "A", "Sommerfeld γ.", "Metals"],
      ],
    },
    "Free electron theory": {
      lesson: [
        { id: "drude", type: "formula", label: "Drude model", expression: "σ = ne²τ/m;  mobility µ = eτ/m;  Wiedemann–Franz κ/(σT) = L = 2.44 × 10⁻⁸ W·Ω/K²" },
        { id: "som", type: "text", heading: "Sommerfeld model", body: "Treating conduction electrons as a Fermi gas explains the small electronic heat capacity and paramagnetism. Only electrons near E_F take part in conduction; they move at the Fermi velocity v_F = √(2E_F/m), and the mean free path is ℓ = v_Fτ." },
      ],
      mcqs: [
        ["EASY", "In the Drude model, conductivity is", ["ne²τ/m", "nm/(e²τ)", "neτ", "e²/(nτ)"], "A", "Drift.", "Drude"],
        ["EASY", "The Wiedemann–Franz law relates thermal conductivity to", ["electrical conductivity and temperature", "density only", "magnetic field", "lattice spacing"], "A", "κ/σT = L.", "Wiedemann–Franz"],
        ["MEDIUM", "The Fermi velocity for E_F = 7 eV is about", ["1.6 × 10⁶ m/s", "1.6 × 10⁵ m/s", "3 × 10⁸ m/s", "1.6 × 10⁴ m/s"], "A", "√(2E/m).", "Sommerfeld"],
        ["MEDIUM", "Copper with σ = 5.9 × 10⁷ S/m at 300 K has, by Wiedemann–Franz, κ about", ["430 W/m·K", "43 W/m·K", "4300 W/m·K", "4.3 W/m·K"], "A", "L σ T.", "Wiedemann–Franz"],
        ["HARD", "Copper (n = 8.5 × 10²⁸ m⁻³, ρ = 1.7 × 10⁻⁸ Ω·m) has a relaxation time of about", ["2.5 × 10⁻¹⁴ s", "2.5 × 10⁻¹² s", "2.5 × 10⁻¹⁶ s", "2.5 × 10⁻¹⁰ s"], "A", "m/(ne²ρ).", "Drude"],
        ["HARD", "Its mean free path (v_F = 1.57 × 10⁶ m/s) is about", ["39 nm", "0.39 nm", "3.9 µm", "3.9 nm"], "A", "v_Fτ.", "Sommerfeld"],
      ],
    },
    "Nearly free electron model and band gaps": {
      lesson: [
        { id: "bloch", type: "formula", label: "Bloch's theorem", expression: "ψ_k(r) = e^(ik·r)u_k(r) with u_k periodic;  a weak potential opens gaps E_g = 2|U_G| at zone boundaries k = nπ/a" },
        { id: "mass", type: "formula", label: "Effective mass", expression: "1/m* = (1/ħ²) d²E/dk²;  group velocity v = (1/ħ) dE/dk (zero at band edges)" },
        { id: "fill", type: "text", heading: "Band filling", body: "Each band holds 2N electrons (N cells, two spins). Partly filled bands give metals; full bands separated by a large gap give insulators, by a small gap semiconductors. Divalent metals conduct because bands overlap." },
      ],
      mcqs: [
        ["EASY", "Bloch functions are plane waves multiplied by", ["a lattice-periodic function", "a Gaussian", "a decaying exponential", "a constant only"], "A", "Bloch theorem.", "Bloch"],
        ["EASY", "Each band can hold, for N unit cells,", ["2N electrons", "N electrons", "4N electrons", "N/2 electrons"], "A", "Spin degeneracy.", "Filling"],
        ["MEDIUM", "In the nearly free electron model, gaps open at", ["Brillouin-zone boundaries", "the zone centre only", "random k", "the Fermi level always"], "A", "Bragg reflection.", "Gaps"],
        ["MEDIUM", "A Fourier component U_G = 0.5 eV of the potential produces a gap of", ["1 eV", "0.5 eV", "0.25 eV", "2 eV"], "A", "2|U_G|.", "Gaps"],
        ["HARD", "If the band curvature d²E/dk² doubles, the effective mass", ["halves", "doubles", "is unchanged", "becomes negative"], "A", "m* ∝ 1/curvature.", "Effective mass"],
        ["HARD", "Divalent metals such as Mg conduct because", ["bands overlap", "they have an odd number of electrons", "they have no gaps", "phonons carry charge"], "A", "Overlap.", "Filling"],
      ],
    },
    "Hall effect": {
      lesson: [
        { id: "f", type: "formula", label: "Hall relations", expression: "R_H = 1/(nq) (negative for electrons);  V_H = IB/(nqt);  Hall mobility µ = σ|R_H|" },
        { id: "use", type: "text", heading: "Uses", body: "The sign of the Hall voltage reveals whether holes or electrons carry current; its size gives carrier density. Hall sensors measure magnetic fields and current. In semiconductors, combining Hall and resistivity data gives mobility." },
      ],
      mcqs: [
        ["EASY", "The sign of the Hall coefficient reveals the", ["type of charge carrier", "temperature", "band gap", "lattice type"], "A", "Electrons or holes.", "Uses"],
        ["EASY", "The Hall coefficient is", ["1/(nq)", "nq", "n/q", "q/n"], "A", "Definition.", "Relations"],
        ["MEDIUM", "For copper (n = 8.5 × 10²⁸ m⁻³), R_H is about", ["−7.3 × 10⁻¹¹ m³/C", "−7.3 × 10⁻⁵ m³/C", "+7.3 × 10⁻¹¹ m³/C", "−1.2 × 10⁻²⁸ m³/C"], "A", "−1/(ne).", "Relations"],
        ["MEDIUM", "The Hall voltage is larger in semiconductors than metals because", ["carrier density is much lower", "mobility is zero", "charge is larger", "they are thicker"], "A", "∝ 1/n.", "Uses"],
        ["HARD", "An n-type sample (n = 10²² m⁻³, t = 0.5 mm) with I = 1 mA and B = 0.5 T gives V_H about", ["0.62 mV", "6.2 mV", "0.062 mV", "62 mV"], "A", "IB/(net).", "Calculation"],
        ["HARD", "If that sample has σ = 100 S/m, its Hall mobility is about", ["0.062 m²/V·s", "0.62 m²/V·s", "6.2 m²/V·s", "0.0062 m²/V·s"], "A", "σ/(ne).", "Mobility"],
      ],
    },
    "Metal–semiconductor junctions": {
      lesson: [
        { id: "sb", type: "formula", label: "Schottky barrier (n-type, ideal)", expression: "φ_B = φ_m − χ;  rectifying when φ_m > φ_s;  thermionic current J = A*T² e^(−qφ_B/kT)(e^(qV/kT) − 1)" },
        { id: "oh", type: "text", heading: "Ohmic and rectifying contacts", body: "Ohmic contacts are made with φ_m < φ_s on n-type or, more commonly, by heavy doping so carriers tunnel through a thin barrier. Schottky diodes are majority-carrier devices: no minority charge storage, fast switching and a forward drop of about 0.2–0.4 V. Real barriers are often pinned by surface states." },
      ],
      mcqs: [
        ["EASY", "Schottky diodes switch fast because they", ["are majority-carrier devices", "store minority carriers", "have large capacitance", "use avalanche breakdown"], "A", "No storage.", "Schottky"],
        ["EASY", "Ohmic contacts are usually made by", ["heavy doping under the metal", "light doping", "insulating layers", "removing the metal"], "A", "Tunnelling.", "Ohmic"],
        ["MEDIUM", "A metal on n-type semiconductor forms a rectifying contact when", ["φ_m > φ_s", "φ_m < φ_s", "φ_m = 0", "χ = 0"], "A", "Depletion forms.", "Schottky"],
        ["MEDIUM", "Typical Schottky forward drop compared with a silicon p–n diode is", ["lower", "higher", "the same", "zero"], "A", "≈ 0.3 V vs 0.7 V.", "Schottky"],
        ["HARD", "Gold (φ_m = 5.1 eV) on n-Si (χ = 4.05 eV) has an ideal barrier of about", ["1.05 eV", "9.15 eV", "4.05 eV", "0.55 eV"], "A", "φ_m − χ.", "Barrier"],
        ["HARD", "Raising the barrier by 0.1 eV at 300 K reduces the saturation current to about", ["2%", "10%", "50%", "0.2%"], "A", "e^(−0.1/0.0259).", "Thermionic"],
      ],
    },
    "Dielectric properties and ferroelectricity": {
      lesson: [
        { id: "pol", type: "text", heading: "Polarisation", body: "P = ε₀χE, ε_r = 1 + χ. Mechanisms, from fastest to slowest: electronic, ionic, orientational (dipolar, with Debye relaxation) and space-charge. Loss is described by tan δ." },
        { id: "cm", type: "formula", label: "Clausius–Mossotti", expression: "(ε_r − 1)/(ε_r + 2) = Nα/(3ε₀)" },
        { id: "fe", type: "text", heading: "Ferroelectrics", body: "Ferroelectrics (BaTiO₃, PZT) have a spontaneous polarisation reversible by a field, giving P–E hysteresis. Above the Curie temperature they are paraelectric with χ = C/(T − T_c) (Curie–Weiss). All ferroelectrics are piezoelectric." },
      ],
      mcqs: [
        ["EASY", "Ferroelectrics show hysteresis between", ["polarisation and electric field", "magnetisation and field", "strain and temperature", "current and voltage"], "A", "P–E loop.", "Ferroelectrics"],
        ["EASY", "The fastest polarisation mechanism is", ["electronic", "orientational", "space-charge", "ionic"], "A", "Electron clouds.", "Mechanisms"],
        ["MEDIUM", "Above its Curie temperature, a ferroelectric's susceptibility follows", ["C/(T − T_c)", "C/T", "C(T − T_c)", "a constant"], "A", "Curie–Weiss.", "Ferroelectrics"],
        ["MEDIUM", "Every ferroelectric is also", ["piezoelectric", "ferromagnetic", "superconducting", "metallic"], "A", "Non-centrosymmetric.", "Ferroelectrics"],
        ["HARD", "If Nα/(3ε₀) = 0.25, Clausius–Mossotti gives ε_r =", ["2", "1.25", "4", "1.5"], "A", "(ε − 1)/(ε + 2) = 0.25.", "Clausius–Mossotti"],
        ["HARD", "With C = 1.5 × 10⁵ K, 30 K above T_c the susceptibility is", ["5000", "500", "50 000", "4.5 × 10⁶"], "A", "C/(T − T_c).", "Curie–Weiss"],
      ],
    },
    "Diamagnetism and paramagnetism": {
      lesson: [
        { id: "dia", type: "text", heading: "Diamagnetism", body: "All materials respond to a field with induced currents opposing it: χ is small, negative (~−10⁻⁵) and temperature independent. Superconductors are perfect diamagnets (χ = −1)." },
        { id: "para", type: "formula", label: "Paramagnetism", expression: "Curie law χ = C/T with C = nµ₀µ_eff²/(3k);  µ_eff = g√(J(J + 1)) µ_B;  conduction electrons give weak, T-independent Pauli paramagnetism" },
        { id: "ex", type: "callout", variant: "note", body: "For Fe³⁺ (S = 5/2, L = 0), µ_eff = 2√(35/4) µ_B ≈ 5.9 µ_B." },
      ],
      mcqs: [
        ["EASY", "Diamagnetic susceptibility is", ["small and negative", "large and positive", "temperature dependent as 1/T", "zero"], "A", "Lenz.", "Diamagnetism"],
        ["EASY", "A superconductor in the Meissner state has χ =", ["−1", "0", "+1", "∞"], "A", "Perfect diamagnet.", "Diamagnetism"],
        ["MEDIUM", "Curie's law states paramagnetic susceptibility varies as", ["1/T", "T", "constant", "e^(−T)"], "A", "Thermal disorder.", "Paramagnetism"],
        ["MEDIUM", "Pauli paramagnetism of conduction electrons is", ["nearly temperature independent", "∝ 1/T", "∝ T", "negative"], "A", "Only electrons near E_F.", "Paramagnetism"],
        ["HARD", "A Curie paramagnet with χ = 3 × 10⁻⁴ at 300 K has at 150 K χ =", ["6 × 10⁻⁴", "1.5 × 10⁻⁴", "3 × 10⁻⁴", "1.2 × 10⁻³"], "A", "1/T.", "Paramagnetism"],
        ["HARD", "The effective moment of Fe³⁺ (S = 5/2, L = 0) is about", ["5.9 µ_B", "5.0 µ_B", "2.5 µ_B", "4.9 µ_B"], "A", "2√(S(S + 1)).", "Effective moment"],
      ],
    },
    "Ferromagnetism, antiferromagnetism and ferrimagnetism": {
      lesson: [
        { id: "tab", type: "table", caption: "Ordered magnets", headers: ["Type", "Order", "High-T susceptibility"], rows: [["Ferromagnet", "Parallel moments below T_C (Fe 1043 K)", "C/(T − θ), θ > 0"], ["Antiferromagnet", "Antiparallel equal moments below T_N", "C/(T + θ); maximum at T_N"], ["Ferrimagnet", "Antiparallel unequal sublattices (ferrites, Fe₃O₄)", "Curie–Weiss-like, net moment"]] },
        { id: "dom", type: "text", heading: "Domains and hysteresis", body: "Exchange interaction (Weiss molecular field) aligns moments; to reduce magnetostatic energy a ferromagnet splits into domains separated by walls. B–H hysteresis gives remanence and coercivity: soft magnets (low coercivity) for transformers, hard magnets for permanent magnets." },
      ],
      mcqs: [
        ["EASY", "Magnetite (Fe₃O₄) is a", ["ferrimagnet", "diamagnet", "antiferromagnet", "superconductor"], "A", "Unequal sublattices.", "Types"],
        ["EASY", "Transformer cores use", ["soft magnetic materials", "hard magnetic materials", "diamagnets", "superconductors"], "A", "Low hysteresis loss.", "Applications"],
        ["MEDIUM", "An antiferromagnet's susceptibility is maximal at the", ["Néel temperature", "Curie temperature", "absolute zero", "melting point"], "A", "Cusp at T_N.", "Antiferromagnetism"],
        ["MEDIUM", "Magnetic domains form mainly to reduce", ["magnetostatic energy", "exchange energy", "thermal energy", "lattice strain only"], "A", "Closure domains.", "Domains"],
        ["HARD", "A Curie–Weiss fit χ = C/(T + 50 K) indicates", ["antiferromagnetic interactions", "ferromagnetic interactions", "no interactions", "diamagnetism"], "A", "Negative Weiss θ.", "Curie–Weiss"],
        ["HARD", "Above the Curie temperature, iron is", ["paramagnetic", "ferromagnetic", "diamagnetic", "antiferromagnetic"], "A", "Disorder wins.", "Ferromagnetism"],
      ],
    },
    Superconductivity: {
      lesson: [
        { id: "prop", type: "text", heading: "Properties", body: "Below T_c resistance vanishes and magnetic flux is expelled (Meissner effect). Type I superconductors lose superconductivity at a single critical field H_c(T) = H_c(0)[1 − (T/T_c)²]; type II have H_c1 < H < H_c2 where quantised vortices penetrate (mixed state)." },
        { id: "th", type: "formula", label: "Theory", expression: "London depth λ_L = √(m/(µ₀ne²));  BCS gap 2Δ(0) ≈ 3.53 kT_c;  isotope effect T_c ∝ M^(−1/2);  flux quantum Φ₀ = h/2e ≈ 2.07 × 10⁻¹⁵ Wb" },
        { id: "cp", type: "callout", variant: "note", body: "BCS theory: phonon-mediated attraction binds electrons into Cooper pairs (charge 2e), which condense into a coherent state; Josephson effects arise from pair tunnelling." },
      ],
      mcqs: [
        ["EASY", "Expulsion of magnetic flux from a superconductor is the", ["Meissner effect", "Hall effect", "Josephson effect", "Zeeman effect"], "A", "Perfect diamagnetism.", "Properties"],
        ["EASY", "In BCS theory, electrons form", ["Cooper pairs", "excitons", "polarons", "magnons"], "A", "Paired electrons.", "BCS"],
        ["MEDIUM", "Type II superconductors in the mixed state contain", ["quantised flux vortices", "no flux at all", "uniform full penetration", "ferromagnetic domains"], "A", "Abrikosov lattice.", "Types"],
        ["MEDIUM", "The flux quantum h/2e is about", ["2.07 × 10⁻¹⁵ Wb", "4.14 × 10⁻¹⁵ Wb", "1 Wb", "2.07 × 10⁻¹⁰ Wb"], "A", "Pair charge 2e.", "Flux quantisation"],
        ["HARD", "At T = T_c/2, a type I critical field is", ["0.75 H_c(0)", "0.5 H_c(0)", "0.25 H_c(0)", "H_c(0)"], "A", "1 − ¼.", "Critical field"],
        ["HARD", "Niobium (T_c = 9.2 K) has a BCS gap 2Δ of about", ["2.8 meV", "0.8 meV", "28 meV", "0.28 meV"], "A", "3.53kT_c.", "BCS"],
      ],
    },
  },

  "Nuclear and Particle Physics": {
    "Nuclear size, binding energy and moments": {
      lesson: [
        { id: "size", type: "formula", label: "Size and binding", expression: "R = r₀A^(1/3), r₀ ≈ 1.2 fm (constant density ≈ 2.3 × 10¹⁷ kg/m³);  B = (Zm_H + Nm_n − M_atom)c², 1 u = 931.5 MeV/c²" },
        { id: "be", type: "text", heading: "Binding curve and moments", body: "Binding energy per nucleon rises steeply for light nuclei, peaks near 8.8 MeV around ⁵⁶Fe–⁶²Ni and falls slowly for heavy nuclei, so fusion of light and fission of heavy nuclei release energy. Magnetic moments are measured in nuclear magnetons µ_N = eħ/2m_p; a non-zero electric quadrupole moment signals a deformed nucleus." },
      ],
      mcqs: [
        ["EASY", "Nuclear radius scales with mass number as", ["A^(1/3)", "A", "A²", "√A"], "A", "Constant density.", "Size"],
        ["EASY", "Binding energy per nucleon is greatest near", ["iron and nickel", "hydrogen", "uranium", "helium"], "A", "Peak of curve.", "Binding"],
        ["MEDIUM", "A non-zero electric quadrupole moment indicates a nucleus that is", ["deformed", "spherical", "unbound", "magic"], "A", "Non-spherical charge.", "Moments"],
        ["MEDIUM", "The radius of ²⁷Al is about", ["3.6 fm", "1.2 fm", "32 fm", "0.36 fm"], "A", "1.2 × 3.", "Size"],
        ["HARD", "The binding energy of ⁴He (atomic mass 4.002603 u) is about", ["28.3 MeV", "7.1 MeV", "2.2 MeV", "56 MeV"], "A", "0.0304 u × 931.5.", "Binding"],
        ["HARD", "A nucleus with A = 216 has radius about", ["7.2 fm", "3.6 fm", "14.4 fm", "1.2 fm"], "A", "1.2 × 6.", "Size"],
      ],
    },
    "Semi-empirical mass formula": {
      lesson: [
        { id: "f", type: "formula", label: "Weizsäcker formula", expression: "B = a_vA − a_sA^(2/3) − a_cZ(Z − 1)/A^(1/3) − a_a(A − 2Z)²/A ± δ;  a_v ≈ 15.8, a_s ≈ 18.3, a_c ≈ 0.714, a_a ≈ 23.2 MeV, δ ≈ 12/√A" },
        { id: "use", type: "text", heading: "Uses", body: "Volume, surface, Coulomb, asymmetry and pairing terms describe the liquid-drop picture. Minimising mass at fixed A gives the valley of stability Z₀ ≈ A/(2 + 0.0154A^(2/3)). The Coulomb–surface balance explains fission of heavy nuclei (spontaneous when Z²/A ≳ 49)." },
      ],
      mcqs: [
        ["EASY", "The volume term is proportional to", ["A", "A^(2/3)", "Z²", "1/A"], "A", "Saturation.", "Terms"],
        ["EASY", "Even–even nuclei are extra stable because of the", ["pairing term", "Coulomb term", "surface term", "volume term"], "A", "+δ.", "Terms"],
        ["MEDIUM", "The asymmetry term penalises", ["unequal numbers of protons and neutrons", "large volume", "surface area", "pairing"], "A", "(A − 2Z)².", "Terms"],
        ["MEDIUM", "Fission of heavy nuclei is driven by the competition between", ["Coulomb and surface terms", "volume and pairing", "asymmetry and pairing", "volume and surface only"], "A", "Liquid drop.", "Fission"],
        ["HARD", "The SEMF gives ⁵⁶Fe a binding energy per nucleon of about", ["8.8 MeV", "7.6 MeV", "9.8 MeV", "6.5 MeV"], "A", "≈ 491 MeV/56.", "Calculation"],
        ["HARD", "The most stable Z for A = 200 is about", ["79", "100", "85", "70"], "A", "200/(2 + 0.0154 × 34.2).", "Valley of stability"],
      ],
    },
    "Nuclear shell model": {
      lesson: [
        { id: "magic", type: "text", heading: "Magic numbers", body: "Nuclei with 2, 8, 20, 28, 50, 82 or 126 protons or neutrons are especially stable. Mayer and Jensen reproduced these numbers by adding a strong spin–orbit term to a mean-field potential, splitting each level into j = l ± ½ with j = l + ½ lower." },
        { id: "gs", type: "text", heading: "Ground-state spins", body: "Even–even nuclei have Jᵖ = 0⁺. For odd-A nuclei the spin and parity come from the last unpaired nucleon: ¹⁷O (extra neutron in 1d₅/₂) is 5/2⁺; ¹⁵N (proton hole in 1p₁/₂) is 1/2⁻. Parity = (−1)^l." },
      ],
      mcqs: [
        ["EASY", "Which is a magic number?", ["82", "40", "64", "100"], "A", "Shell closure.", "Magic numbers"],
        ["EASY", "The ground state of an even–even nucleus has Jᵖ =", ["0⁺", "1⁺", "0⁻", "1/2⁺"], "A", "Pairing.", "Ground states"],
        ["MEDIUM", "The shell model reproduces magic numbers only with a strong", ["spin–orbit interaction", "Coulomb term", "pairing term only", "tensor force only"], "A", "Mayer–Jensen.", "Shell model"],
        ["MEDIUM", "²⁰⁸Pb is", ["doubly magic", "singly magic", "not magic", "unstable"], "A", "Z = 82, N = 126.", "Magic numbers"],
        ["HARD", "The ground state of ¹⁷O is", ["5/2⁺", "1/2⁻", "3/2⁺", "0⁺"], "A", "Neutron in 1d₅/₂.", "Ground states"],
        ["HARD", "The ground state of ¹⁵N is", ["1/2⁻", "3/2⁻", "5/2⁺", "1/2⁺"], "A", "Hole in 1p₁/₂.", "Ground states"],
      ],
    },
    "Nuclear force and the deuteron": {
      lesson: [
        { id: "force", type: "text", heading: "Properties of the nuclear force", body: "It is strong, short-ranged (~1–2 fm), nearly charge independent, saturating, spin dependent, has a tensor component and a repulsive core below ~0.5 fm. Yukawa explained its range by pion exchange: range ≈ ħ/(m_πc) ≈ 1.4 fm." },
        { id: "d", type: "text", heading: "The deuteron", body: "The deuteron is the only bound two-nucleon system: binding energy 2.224 MeV, Jᵖ = 1⁺, mostly ³S₁ with ~4% ³D₁ admixture (hence its small quadrupole moment, evidence of the tensor force). There is no bound dineutron or diproton." },
      ],
      mcqs: [
        ["EASY", "The range of the nuclear force is about", ["1–2 fm", "1 nm", "1 Å", "1 mm"], "A", "Short range.", "Properties"],
        ["EASY", "The deuteron binding energy is about", ["2.2 MeV", "28 MeV", "8 MeV", "0.5 MeV"], "A", "Weakly bound.", "Deuteron"],
        ["MEDIUM", "The deuteron's quadrupole moment shows the nuclear force has a", ["tensor component", "long range", "Coulomb origin", "zero spin dependence"], "A", "D-state admixture.", "Deuteron"],
        ["MEDIUM", "The deuteron's spin–parity is", ["1⁺", "0⁺", "1⁻", "1/2⁺"], "A", "Triplet S-wave.", "Deuteron"],
        ["HARD", "Yukawa's pion-exchange estimate of the range (m_π ≈ 140 MeV/c²) is about", ["1.4 fm", "0.14 fm", "14 fm", "0.5 fm"], "A", "197/140 fm.", "Yukawa"],
        ["HARD", "The minimum photon energy to break up a deuteron is about", ["2.2 MeV", "1.1 MeV", "4.4 MeV", "0.5 MeV"], "A", "Binding energy.", "Deuteron"],
      ],
    },
    "Alpha decay": {
      lesson: [
        { id: "q", type: "formula", label: "Energetics", expression: "Q = (M_parent − M_daughter − M_He)c²;  K_α ≈ Q(A − 4)/A (rest goes to recoil)" },
        { id: "gn", type: "text", heading: "Tunnelling and lifetimes", body: "Gamow explained alpha decay as tunnelling through the Coulomb barrier. Because the transmission depends exponentially on Z/√Q, half-lives vary enormously with small changes in energy (Geiger–Nuttall law). Each α decay lowers A by 4 and Z by 2." },
      ],
      mcqs: [
        ["EASY", "Alpha decay reduces mass number by", ["4", "2", "1", "0"], "A", "He nucleus.", "Changes"],
        ["EASY", "Alpha decay is explained by", ["quantum tunnelling", "beta emission", "fission", "Compton scattering"], "A", "Gamow.", "Theory"],
        ["MEDIUM", "The Geiger–Nuttall law relates half-life to", ["alpha energy", "neutron number only", "temperature", "chemical state"], "A", "Exponential sensitivity.", "Lifetimes"],
        ["MEDIUM", "²³⁸U → ²⁰⁶Pb involves alpha decays numbering", ["8", "6", "10", "4"], "A", "ΔA = 32.", "Decay chains"],
        ["HARD", "For A = 226 and Q = 5 MeV, the alpha kinetic energy is about", ["4.91 MeV", "5.00 MeV", "4.80 MeV", "0.09 MeV"], "A", "5 × 222/226.", "Energetics"],
        ["HARD", "The same chain ²³⁸U → ²⁰⁶Pb involves β⁻ decays numbering", ["6", "8", "10", "4"], "A", "92 − 16 = 76 → 82.", "Decay chains"],
      ],
    },
    "Beta decay and gamma transitions": {
      lesson: [
        { id: "b", type: "text", heading: "Beta decay", body: "β⁻: n → p + e⁻ + ν̄; β⁺: p → n + e⁺ + ν; electron capture. The continuous electron spectrum led Pauli to propose the neutrino. Fermi's theory treats it as a weak interaction; allowed transitions are Fermi (ΔJ = 0) or Gamow–Teller (ΔJ = 0, ±1). Wu's 1957 experiment showed parity violation." },
        { id: "q", type: "formula", label: "Q-values (atomic masses)", expression: "β⁻: Q = (M_P − M_D)c²;  β⁺: Q = (M_P − M_D − 2mₑ)c² (needs > 1.022 MeV);  EC: Q = (M_P − M_D)c²" },
        { id: "g", type: "text", heading: "Gamma transitions", body: "Excited nuclei emit γ-rays with multipolarities E1, M1, E2, …; internal conversion ejects an atomic electron instead. Long-lived excited states are isomers." },
      ],
      mcqs: [
        ["EASY", "The neutrino was proposed to explain", ["the continuous beta spectrum", "alpha decay", "fission", "gamma rays"], "A", "Pauli.", "Beta decay"],
        ["EASY", "Parity violation in beta decay was shown by", ["Wu's experiment", "Rutherford's experiment", "Stern–Gerlach", "Michelson–Morley"], "A", "1957.", "Symmetry"],
        ["MEDIUM", "β⁺ decay requires the atomic mass difference to exceed", ["1.022 MeV", "0.511 MeV", "0", "2.2 MeV"], "A", "2mₑc².", "Q-values"],
        ["MEDIUM", "Emission of an atomic electron instead of a γ-ray is", ["internal conversion", "electron capture", "pair production", "Auger effect only"], "A", "Competes with γ.", "Gamma"],
        ["HARD", "Free neutron decay releases about", ["0.78 MeV", "1.29 MeV", "0.51 MeV", "2.2 MeV"], "A", "939.565 − 938.272 − 0.511.", "Q-values"],
        ["HARD", "A Gamow–Teller allowed transition can have", ["ΔJ = 0, ±1 (not 0 → 0)", "ΔJ = 0 only", "ΔJ = ±2", "any ΔJ"], "A", "Spin flip.", "Selection rules"],
      ],
    },
    "Rutherford scattering": {
      lesson: [
        { id: "f", type: "formula", label: "Rutherford cross-section", expression: "dσ/dΩ = (zZe²/(16πε₀K))² / sin⁴(θ/2);  closest approach (head-on) d = zZ × 1.44 MeV·fm/K;  impact parameter b = (d/2) cot(θ/2)" },
        { id: "txt", type: "text", heading: "Significance", body: "Geiger and Marsden's large-angle α scattering from gold showed a small, dense nucleus. Deviations from the Rutherford formula at high energy, when the α reaches the nuclear surface, measure nuclear size." },
      ],
      mcqs: [
        ["EASY", "Rutherford scattering revealed the existence of the", ["atomic nucleus", "electron", "neutron", "quark"], "A", "Gold foil.", "History"],
        ["EASY", "The Rutherford cross-section varies with angle as", ["1/sin⁴(θ/2)", "sin²θ", "cos θ", "1/θ"], "A", "Coulomb.", "Formula"],
        ["MEDIUM", "Doubling the α kinetic energy changes the cross-section at fixed angle by a factor of", ["1/4", "1/2", "2", "4"], "A", "∝ 1/K².", "Formula"],
        ["MEDIUM", "Deviations from Rutherford's formula at high energy reveal", ["nuclear size", "electron mass", "neutrino mass", "atomic radius"], "A", "Nuclear force contact.", "Significance"],
        ["HARD", "A 5 MeV α on gold (Z = 79) has head-on closest approach about", ["45 fm", "4.5 fm", "450 fm", "23 fm"], "A", "1.44 × 2 × 79/5.", "Closest approach"],
        ["HARD", "Scattering at 60° compared with 90° is more probable by a factor of", ["4", "2", "8", "16"], "A", "sin⁴45°/sin⁴30°.", "Angular dependence"],
      ],
    },
    "Nuclear reactions and Q-value": {
      lesson: [
        { id: "q", type: "formula", label: "Q-value and threshold", expression: "Q = (Σm_initial − Σm_final)c²;  endoergic threshold (target at rest, non-relativistic) E_th = −Q(1 + m_projectile/m_target)" },
        { id: "cons", type: "text", heading: "Conservation and mechanisms", body: "Reactions conserve charge, nucleon number, energy, momentum, angular momentum and parity. Low-energy reactions often proceed through a compound nucleus (Bohr) that forgets how it formed; fast reactions can be direct (stripping, pickup). Cross-sections are quoted in barns (10⁻²⁸ m²)." },
      ],
      mcqs: [
        ["EASY", "A reaction with negative Q-value is", ["endoergic", "exoergic", "elastic", "impossible"], "A", "Needs energy.", "Q-value"],
        ["EASY", "One barn equals", ["10⁻²⁸ m²", "10⁻¹⁵ m²", "10⁻³⁰ m²", "10⁻²⁴ m²"], "A", "Unit of cross-section.", "Units"],
        ["MEDIUM", "Bohr's compound-nucleus model assumes the compound nucleus", ["forgets how it was formed", "remembers the projectile direction", "decays instantly without equilibrating", "is always stable"], "A", "Independence hypothesis.", "Mechanisms"],
        ["MEDIUM", "In ¹⁴N(α, p)¹⁷O, the conserved nucleon number total is", ["18", "17", "14", "21"], "A", "14 + 4.", "Conservation"],
        ["HARD", "⁷Li(p, n)⁷Be with Q = −1.64 MeV has a threshold proton energy of about", ["1.87 MeV", "1.64 MeV", "1.41 MeV", "3.28 MeV"], "A", "1.64(1 + 1/7).", "Threshold"],
        ["HARD", "¹⁴N(α, p)¹⁷O with Q = −1.19 MeV has an α threshold of about", ["1.53 MeV", "1.19 MeV", "4.76 MeV", "0.85 MeV"], "A", "1.19(1 + 4/14).", "Threshold"],
      ],
    },
    "Fission and fusion": {
      lesson: [
        { id: "fis", type: "text", heading: "Fission", body: "Thermal-neutron fission of ²³⁵U releases about 200 MeV and 2–3 neutrons, allowing a chain reaction controlled by the multiplication factor k (k = 1 critical). Most energy appears as kinetic energy of fission fragments." },
        { id: "fus", type: "text", heading: "Fusion", body: "Light nuclei release energy by fusing: D + T → ⁴He (3.5 MeV) + n (14.1 MeV), total 17.6 MeV. The Coulomb barrier requires very high temperatures; ignition needs the Lawson criterion nτ ≳ 10²⁰ s/m³ (D–T). The Sun burns hydrogen by the pp chain, releasing 26.7 MeV per helium nucleus." },
      ],
      mcqs: [
        ["EASY", "Fission of one ²³⁵U nucleus releases about", ["200 MeV", "2 MeV", "17.6 MeV", "2 GeV"], "A", "Standard.", "Fission"],
        ["EASY", "D–T fusion releases about", ["17.6 MeV", "200 MeV", "2.2 MeV", "26.7 MeV"], "A", "He + n.", "Fusion"],
        ["MEDIUM", "In D–T fusion, the neutron carries about", ["14.1 MeV", "3.5 MeV", "8.8 MeV", "17.6 MeV"], "A", "Momentum sharing.", "Fusion"],
        ["MEDIUM", "A reactor is critical when the multiplication factor k is", ["1", "0", "2.4", "greater than 2"], "A", "Steady chain.", "Fission"],
        ["HARD", "Complete fission of 1 kg of ²³⁵U releases about", ["8 × 10¹³ J", "8 × 10¹⁰ J", "8 × 10¹⁶ J", "3 × 10¹⁴ J"], "A", "200 MeV × N_A/0.235.", "Energy"],
        ["HARD", "Producing 1 W thermal from fission needs about", ["3 × 10¹⁰ fissions/s", "3 × 10⁶ fissions/s", "3 × 10¹⁵ fissions/s", "6 × 10²³ fissions/s"], "A", "1/(200 MeV in J).", "Energy"],
      ],
    },
    "Particle accelerators": {
      lesson: [
        { id: "types", type: "table", caption: "Accelerators", headers: ["Type", "Principle"], rows: [["Van de Graaff / tandem", "Electrostatic potential"], ["Linac", "RF cavities in a straight line"], ["Cyclotron", "Constant B and RF at f = qB/(2πm) (non-relativistic)"], ["Synchrocyclotron", "RF frequency falls as γ rises"], ["Synchrotron", "B and RF ramped together; fixed radius"]] },
        { id: "f", type: "formula", label: "Key relations", expression: "cyclotron K_max = q²B²R²/(2m);  head-on collider √s = 2E;  fixed target √s ≈ √(2mc²E) for E ≫ mc²;  synchrotron radiation loss ∝ γ⁴/R²" },
      ],
      mcqs: [
        ["EASY", "In a non-relativistic cyclotron, the orbital frequency", ["is independent of particle speed", "rises with speed", "falls with speed", "is zero"], "A", "f = qB/2πm.", "Cyclotron"],
        ["EASY", "Colliding beams are preferred over fixed targets because they", ["give much higher centre-of-mass energy", "are cheaper", "need no magnets", "produce no radiation"], "A", "√s.", "Colliders"],
        ["MEDIUM", "Synchrotron radiation losses grow with γ as", ["γ⁴", "γ", "γ²", "γ⁰"], "A", "Electrons lose most.", "Synchrotron"],
        ["MEDIUM", "A proton cyclotron with B = 1.5 T runs at about", ["23 MHz", "2.3 MHz", "230 MHz", "42 MHz"], "A", "eB/(2πm).", "Cyclotron"],
        ["HARD", "That cyclotron with extraction radius 0.5 m gives protons of about", ["27 MeV", "2.7 MeV", "270 MeV", "54 MeV"], "A", "(eBR)²/2m.", "Cyclotron"],
        ["HARD", "A 7 TeV proton on a fixed proton target gives √s of about", ["115 GeV", "14 TeV", "7 TeV", "1.1 TeV"], "A", "√(2 × 0.938 × 7000) GeV.", "Kinematics"],
      ],
    },
    "Radiation detectors": {
      lesson: [
        { id: "tab", type: "table", caption: "Detector types", headers: ["Detector", "Feature"], rows: [["Ionisation chamber", "Collects primary ions; dose rate"], ["Proportional counter", "Gas gain, output ∝ energy"], ["Geiger–Müller", "Full avalanche, counts only"], ["NaI(Tl) scintillator + PMT", "Efficient γ detection, moderate resolution (~7% at 662 keV)"], ["HPGe semiconductor", "Best γ energy resolution (≈ 3 eV per e–h pair)"], ["Cherenkov", "Light when v > c/n"]] },
        { id: "f", type: "formula", label: "Resolution and Cherenkov threshold", expression: "statistical ΔE/E ∝ 1/√N (N = E/w);  Cherenkov threshold β > 1/n" },
      ],
      mcqs: [
        ["EASY", "The best energy resolution for γ-rays is obtained with", ["high-purity germanium detectors", "Geiger–Müller tubes", "ionisation chambers", "NaI(Tl) scintillators"], "A", "Many carriers.", "Types"],
        ["EASY", "A Geiger–Müller counter gives", ["counts without energy information", "precise energy spectra", "particle mass", "track images"], "A", "Full avalanche.", "Types"],
        ["MEDIUM", "Cherenkov radiation is emitted when a charged particle moves faster than", ["light in that medium", "light in vacuum", "sound", "electrons in the medium"], "A", "v > c/n.", "Cherenkov"],
        ["MEDIUM", "In water (n = 1.33), the Cherenkov threshold is β ≈", ["0.75", "0.50", "0.33", "0.90"], "A", "1/1.33.", "Cherenkov"],
        ["HARD", "A 1 MeV γ fully absorbed in germanium (2.96 eV per pair) creates about", ["3.4 × 10⁵ pairs", "3.4 × 10³ pairs", "3.4 × 10⁷ pairs", "1 × 10⁶ pairs"], "A", "10⁶/2.96.", "Resolution"],
        ["HARD", "The kinetic-energy threshold for electrons to emit Cherenkov light in water is about", ["0.26 MeV", "0.51 MeV", "0.05 MeV", "1.0 MeV"], "A", "(γ − 1)mc² with γ = 1.52.", "Cherenkov"],
      ],
    },
    "Classification of elementary particles": {
      lesson: [
        { id: "tab", type: "table", caption: "Standard Model particles", headers: ["Group", "Members"], rows: [["Quarks (spin ½)", "u, d, s, c, b, t"], ["Leptons (spin ½)", "e, µ, τ and their neutrinos"], ["Gauge bosons", "Photon (EM), W± and Z (weak), 8 gluons (strong)"], ["Scalar", "Higgs boson"]] },
        { id: "had", type: "text", heading: "Hadrons and interactions", body: "Hadrons are baryons (qqq, half-integer spin, e.g. p, n, Λ) and mesons (qq̄, integer spin, e.g. π, K). Typical lifetimes: strong decays ~10⁻²³ s, electromagnetic ~10⁻¹⁶ s, weak ≳ 10⁻¹³ s. The weak force's short range ≈ ħ/(M_Wc) ≈ 2 × 10⁻³ fm reflects the heavy W (80.4 GeV)." },
      ],
      mcqs: [
        ["EASY", "The pion is a", ["meson", "baryon", "lepton", "gauge boson"], "A", "Quark–antiquark.", "Hadrons"],
        ["EASY", "The muon is a", ["lepton", "baryon", "meson", "quark"], "A", "Heavy electron.", "Leptons"],
        ["MEDIUM", "The mediators of the weak interaction are", ["W± and Z bosons", "gluons", "photons", "pions"], "A", "Massive bosons.", "Interactions"],
        ["MEDIUM", "Baryons have spin that is", ["half-integer", "integer", "always zero", "always 1"], "A", "Three quarks.", "Hadrons"],
        ["HARD", "A decay with lifetime ~10⁻²³ s is typically mediated by the", ["strong interaction", "weak interaction", "electromagnetic interaction", "gravitational interaction"], "A", "Fastest.", "Lifetimes"],
        ["HARD", "The range of the weak interaction estimated from M_W ≈ 80 GeV is about", ["2.5 × 10⁻³ fm", "1.4 fm", "0.25 fm", "25 fm"], "A", "197/80 400 fm.", "Range"],
      ],
    },
    "Quark model": {
      lesson: [
        { id: "q", type: "table", caption: "Quark content", headers: ["Hadron", "Quarks", "Charge"], rows: [["Proton", "uud", "+1"], ["Neutron", "udd", "0"], ["π⁺", "ud̄", "+1"], ["K⁺", "us̄", "+1"], ["Λ⁰", "uds", "0"], ["Ω⁻", "sss", "−1"], ["Δ⁺⁺", "uuu", "+2"]] },
        { id: "col", type: "text", heading: "Colour and confinement", body: "Quarks carry charges +2/3 (u, c, t) or −1/3 (d, s, b) and baryon number 1/3. Gell-Mann's eightfold way predicted the Ω⁻. States like Δ⁺⁺ (uuu, spin 3/2) need an extra quantum number, colour, to satisfy Pauli; quarks are confined in colourless hadrons, while their coupling weakens at short distance (asymptotic freedom)." },
      ],
      mcqs: [
        ["EASY", "The proton's quark content is", ["uud", "udd", "uds", "uuu"], "A", "Charge +1.", "Content"],
        ["EASY", "The charge of an up quark is", ["+2/3", "−1/3", "+1", "+1/3"], "A", "Standard.", "Charges"],
        ["MEDIUM", "The Ω⁻ baryon consists of", ["sss", "uds", "ddd", "uus"], "A", "Strangeness −3.", "Content"],
        ["MEDIUM", "Colour was introduced partly to reconcile Δ⁺⁺ (uuu) with", ["the Pauli principle", "charge conservation", "energy conservation", "parity"], "A", "Symmetric otherwise.", "Colour"],
        ["HARD", "The Σ⁺ (uus) has charge", ["+1", "0", "+2", "−1"], "A", "2/3 + 2/3 − 1/3.", "Charges"],
        ["HARD", "Quarks interact more weakly at very short distances. This is", ["asymptotic freedom", "confinement", "chiral symmetry", "isospin"], "A", "Running coupling.", "QCD"],
      ],
    },
    "Conservation laws and discrete symmetries": {
      lesson: [
        { id: "abs", type: "text", heading: "Always conserved", body: "Energy, momentum, angular momentum, electric charge, baryon number and lepton number (each lepton flavour separately in the Standard Model, apart from neutrino oscillations)." },
        { id: "part", type: "table", caption: "Partially conserved", headers: ["Quantity", "Conserved by", "Violated by"], rows: [["Strangeness", "Strong, EM", "Weak (ΔS = ±1)"], ["Isospin", "Strong", "EM, weak"], ["Parity P, charge conjugation C", "Strong, EM", "Weak"], ["CP", "Almost all", "Weak (neutral kaons, B mesons)"], ["CPT", "All (theorem)", "—"]] },
        { id: "iso", type: "callout", variant: "note", body: "Isospin multiplets have 2I + 1 members: nucleon (I = ½: p, n), pion (I = 1: π⁺, π⁰, π⁻), Δ (I = 3/2: four states)." },
      ],
      mcqs: [
        ["EASY", "Baryon number is", ["always conserved", "violated by the strong force", "violated by EM", "not defined"], "A", "No proton decay seen.", "Conserved"],
        ["EASY", "Parity is violated by the", ["weak interaction", "strong interaction", "electromagnetic interaction", "gravity"], "A", "Wu.", "Discrete symmetries"],
        ["MEDIUM", "The decay p → e⁺ + π⁰ is forbidden by conservation of", ["baryon number", "charge", "energy", "angular momentum"], "A", "B = 1 → 0.", "Conservation checks"],
        ["MEDIUM", "CP violation was first observed in", ["neutral kaon decays", "beta decay of cobalt", "muon decay", "proton decay"], "A", "1964.", "CP"],
        ["HARD", "π⁻ + p → K⁰ + Λ conserves strangeness because", ["K⁰ (+1) and Λ (−1) sum to zero", "both have S = 0", "strangeness is never conserved", "the pion carries strangeness"], "A", "Associated production.", "Conservation checks"],
        ["HARD", "The Δ isospin multiplet (I = 3/2) contains states numbering", ["4", "3", "2", "6"], "A", "2I + 1.", "Isospin"],
      ],
    },
  },
};
