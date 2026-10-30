// CY · Main Group, Transition Metal, f-Block and Organometallic Chemistry topics not shared with other branches:
// lessons and practice MCQs (original content). Keyed by subject, then topic, exactly as in
// db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const CY_INORGANIC: Record<string, Record<string, TopicContent>> = {
  "Main Group Elements": {
    "VSEPR and shapes of molecules": {
      lesson: [
        { id: "rule", type: "text", heading: "VSEPR", body: "Electron domains (bonds and lone pairs) around a central atom arrange to minimise repulsion; repulsion order lone pair–lone pair > lone pair–bond pair > bond pair–bond pair, so lone pairs compress bond angles (CH₄ 109.5°, NH₃ 107°, H₂O 104.5°). Lone pairs occupy equatorial positions in trigonal bipyramids." },
        { id: "tab", type: "table", caption: "Shapes with lone pairs", headers: ["Domains (bond + lone)", "Example", "Shape"], rows: [["4 + 1", "SF₄", "See-saw"], ["3 + 2", "ClF₃", "T-shaped"], ["2 + 3", "XeF₂, I₃⁻", "Linear"], ["5 + 1", "BrF₅", "Square pyramidal"], ["4 + 2", "XeF₄", "Square planar"], ["7 + 0", "IF₇", "Pentagonal bipyramidal"]] },
      ],
      mcqs: [
        ["EASY", "The shape of XeF₄ is", ["square planar", "tetrahedral", "see-saw", "octahedral"], "A", "Two lone pairs trans.", "Shapes"],
        ["EASY", "The shape of NH₃ is", ["trigonal pyramidal", "trigonal planar", "T-shaped", "tetrahedral"], "A", "One lone pair.", "Shapes"],
        ["MEDIUM", "SF₄ has a shape described as", ["see-saw", "square planar", "tetrahedral", "trigonal pyramidal"], "A", "Equatorial lone pair.", "Shapes"],
        ["MEDIUM", "ClF₃ has lone pairs numbering", ["2", "1", "3", "0"], "A", "T-shaped.", "Lone pairs"],
        ["HARD", "The bond angle order CH₄ > NH₃ > H₂O arises because", ["lone pairs repel more than bonding pairs", "atoms get larger", "electronegativity falls", "hybridisation becomes sp²"], "A", "VSEPR.", "Angles"],
        ["HARD", "I₃⁻ is linear because the central I has", ["three equatorial lone pairs", "no lone pairs", "two axial lone pairs", "one lone pair"], "A", "Trigonal bipyramidal domains.", "Shapes"],
      ],
    },
    "Hydrides, halides, oxides and oxoacids": {
      lesson: [
        { id: "hyd", type: "text", heading: "Hydrides and oxides", body: "Hydrides are ionic (NaH), covalent (CH₄, H₂O) or metallic (PdHₓ). H-bonding raises boiling points of HF, H₂O and NH₃ above trends. Oxides are acidic (SO₃, P₄O₁₀), basic (Na₂O, CaO) or amphoteric (Al₂O₃, ZnO)." },
        { id: "ox", type: "formula", label: "Pauling's rules for oxoacids OₚE(OH)_q", expression: "pKa₁ ≈ 8 − 5p (p = O atoms not bonded to H);  successive pKa rise by ≈ 5" },
        { id: "p", type: "callout", variant: "note", body: "Only O–H hydrogens are acidic: H₃PO₃ (one P–H) is diprotic and H₃PO₂ (two P–H) is monoprotic." },
      ],
      mcqs: [
        ["EASY", "Al₂O₃ is", ["amphoteric", "strictly acidic", "strictly basic", "neutral"], "A", "Reacts with acids and bases.", "Oxides"],
        ["EASY", "Water's unusually high boiling point among group 16 hydrides is due to", ["hydrogen bonding", "its large mass", "ionic bonding", "metallic bonding"], "A", "Anomaly.", "Hydrides"],
        ["MEDIUM", "H₃PO₃ is", ["diprotic", "triprotic", "monoprotic", "not acidic"], "A", "One P–H bond.", "Oxoacids"],
        ["MEDIUM", "By Pauling's rule, H₃PO₄ (p = 1) has pKa₁ about", ["3", "8", "−2", "−7"], "A", "8 − 5.", "Oxoacids"],
        ["HARD", "By Pauling's rule, HClO₄ (p = 3) has pKa about", ["−7", "−2", "3", "8"], "A", "8 − 15.", "Oxoacids"],
        ["HARD", "H₃PO₂ is", ["monoprotic", "diprotic", "triprotic", "non-acidic"], "A", "Two P–H bonds.", "Oxoacids"],
      ],
    },
    "Boranes, carboranes and Wade's rules": {
      lesson: [
        { id: "b2h6", type: "text", heading: "Electron-deficient bonding", body: "Diborane has four terminal B–H bonds and two bridging B–H–B three-centre two-electron bonds. Larger boranes are polyhedral clusters described by Lipscomb's styx numbers or, more simply, Wade's rules." },
        { id: "wade", type: "formula", label: "Wade's rules", expression: "skeletal electron pairs (SEP): each BH contributes 2 e⁻, each extra H 1 e⁻, plus charge;  SEP = n + 1 closo, n + 2 nido, n + 3 arachno, n + 4 hypho (n = vertices)" },
        { id: "carb", type: "callout", variant: "note", body: "Each CH unit contributes 3 skeletal electrons, so C₂B₁₀H₁₂ is a closo icosahedral carborane isoelectronic with B₁₂H₁₂²⁻." },
      ],
      mcqs: [
        ["EASY", "Diborane contains bridging bonds that are", ["three-centre two-electron", "two-centre two-electron", "ionic", "four-centre"], "A", "Electron deficient.", "Bonding"],
        ["EASY", "The number of bridging hydrogens in B₂H₆ is", ["2", "4", "6", "1"], "A", "Banana bonds.", "Bonding"],
        ["MEDIUM", "B₆H₆²⁻ with 7 skeletal pairs is", ["closo", "nido", "arachno", "hypho"], "A", "n + 1.", "Wade"],
        ["MEDIUM", "A CH unit in a carborane contributes skeletal electrons numbering", ["3", "2", "1", "4"], "A", "C has one more electron than B.", "Carboranes"],
        ["HARD", "B₅H₉ is", ["nido", "closo", "arachno", "hypho"], "A", "10 + 4 = 14 e⁻ = 7 pairs = n + 2.", "Wade"],
        ["HARD", "B₄H₁₀ is", ["arachno", "nido", "closo", "hypho"], "A", "8 + 6 = 14 e⁻ = n + 3.", "Wade"],
      ],
    },
    "Silicones, silicates, boron nitride, borazine and phosphazenes": {
      lesson: [
        { id: "sil", type: "table", caption: "Silicate classes (SiO₄ tetrahedra sharing corners)", headers: ["Shared O per Si", "Type", "Formula unit"], rows: [["0", "Orthosilicate", "SiO₄⁴⁻"], ["1", "Pyrosilicate", "Si₂O₇⁶⁻"], ["2", "Rings and single chains", "(SiO₃)ₙ²ⁿ⁻"], ["3", "Sheets", "(Si₂O₅)ₙ²ⁿ⁻"], ["4", "Framework", "SiO₂"]] },
        { id: "inorg", type: "text", heading: "Inorganic polymers and analogues", body: "Silicones (R₂SiO)ₙ form by hydrolysis of R₂SiCl₂ and are thermally stable, water-repellent polymers. Borazine B₃N₃H₆ ('inorganic benzene') is isoelectronic with benzene but more reactive because B–N bonds are polar. Hexagonal BN resembles graphite but is a white insulator; cubic BN is diamond-hard. Phosphazenes (NPCl₂)ₙ form rings and polymers." },
      ],
      mcqs: [
        ["EASY", "Borazine is called inorganic", ["benzene", "graphite", "rubber", "silica"], "A", "Isoelectronic.", "Borazine"],
        ["EASY", "Silicones are made by hydrolysis of", ["R₂SiCl₂", "SiO₂", "SiC", "SiH₄ only"], "A", "Condensation.", "Silicones"],
        ["MEDIUM", "Hexagonal boron nitride is", ["a white, insulating, graphite-like solid", "a metallic conductor", "diamond-hard", "a liquid"], "A", "No delocalised π conduction.", "Boron nitride"],
        ["MEDIUM", "Borazine is more reactive than benzene because its B–N bonds are", ["polar", "longer and non-polar", "triple bonds", "ionic"], "A", "Electronegativity difference.", "Borazine"],
        ["HARD", "A single-chain silicate has a charge per Si of", ["−2", "−4", "−1", "0"], "A", "(SiO₃)²⁻.", "Silicates"],
        ["HARD", "Sheet silicates have an Si : O ratio of", ["2 : 5", "1 : 4", "1 : 3", "1 : 2"], "A", "Si₂O₅.", "Silicates"],
      ],
    },
    "Isolobal analogy": {
      lesson: [
        { id: "def", type: "text", heading: "Hoffmann's isolobal analogy", body: "Two fragments are isolobal if their frontier orbitals have similar number, symmetry, energy and occupancy. A d⁷ ML₅ fragment such as Mn(CO)₅ (one electron short of 18) is isolobal with CH₃ (one short of an octet); Fe(CO)₄ ↔ CH₂; Co(CO)₃ ↔ CH." },
        { id: "use", type: "callout", variant: "tip", body: "The analogy predicts structures: Mn₂(CO)₁₀ resembles ethane, and (CO)₉Co₃CH resembles tetrahedrane." },
      ],
      mcqs: [
        ["EASY", "The isolobal analogy was introduced by", ["Roald Hoffmann", "Linus Pauling", "Alfred Werner", "Henry Taube"], "A", "Nobel 1981.", "History"],
        ["EASY", "Mn(CO)₅ is isolobal with", ["CH₃", "CH₂", "CH", "CH₄"], "A", "One short of closed shell.", "Examples"],
        ["MEDIUM", "Fe(CO)₄ is isolobal with", ["CH₂", "CH₃", "CH", "C"], "A", "Two short.", "Examples"],
        ["MEDIUM", "By isolobal reasoning, Mn₂(CO)₁₀ is analogous to", ["ethane", "ethene", "ethyne", "methane"], "A", "Two CH₃ joined.", "Predictions"],
        ["HARD", "Co(CO)₃ is isolobal with", ["CH", "CH₃", "CH₂", "BH"], "A", "Three short.", "Examples"],
        ["HARD", "Isolobal fragments share frontier orbitals similar in", ["number, symmetry, energy and occupancy", "mass", "colour", "oxidation state only"], "A", "Definition.", "Definition"],
      ],
    },
    "Allotropes of carbon, phosphorus and sulfur": {
      lesson: [
        { id: "c", type: "table", caption: "Carbon", headers: ["Allotrope", "Structure"], rows: [["Diamond", "sp³ network, hardest, insulating"], ["Graphite", "sp² layers 3.35 Å apart, conducting"], ["C₆₀ fullerene", "12 pentagons and 20 hexagons"], ["Graphene, nanotubes", "Single sheets and rolled sheets"]] },
        { id: "ps", type: "text", heading: "Phosphorus and sulfur", body: "White phosphorus (tetrahedral P₄, 60° angles, strained) is reactive and stored under water; red phosphorus is polymeric; black phosphorus is layered and most stable. Sulfur exists as rhombic α-S₈ (stable below 95.5 °C), monoclinic β-S₈ and amorphous plastic sulfur." },
      ],
      mcqs: [
        ["EASY", "The most reactive allotrope of phosphorus is", ["white phosphorus", "red phosphorus", "black phosphorus", "violet phosphorus"], "A", "Strained P₄.", "Phosphorus"],
        ["EASY", "Graphite conducts electricity because of", ["delocalised π electrons", "ionic bonds", "free protons", "sp³ bonding"], "A", "sp² layers.", "Carbon"],
        ["MEDIUM", "C₆₀ contains pentagons numbering", ["12", "20", "6", "60"], "A", "Euler.", "Carbon"],
        ["MEDIUM", "The P–P–P angle in white phosphorus is", ["60°", "90°", "109.5°", "120°"], "A", "Tetrahedron faces.", "Phosphorus"],
        ["HARD", "Rhombic sulfur converts to monoclinic sulfur above about", ["95.5 °C", "119 °C", "445 °C", "0 °C"], "A", "Transition temperature.", "Sulfur"],
        ["HARD", "C₆₀ contains hexagons numbering", ["20", "12", "30", "32"], "A", "Truncated icosahedron.", "Carbon"],
      ],
    },
    "Noble gas compounds and interhalogens": {
      lesson: [
        { id: "xe", type: "text", heading: "Noble gas compounds", body: "Bartlett (1962) made the first noble-gas compound by analogy with O₂⁺PtF₆⁻, since Xe and O₂ have similar ionisation energies. Xenon fluorides and oxides follow VSEPR: XeF₂ linear, XeF₄ square planar, XeF₆ distorted octahedral, XeO₃ pyramidal (Xe +6), XeO₄ tetrahedral (+8)." },
        { id: "ih", type: "table", caption: "Interhalogens", headers: ["Type", "Example", "Shape"], rows: [["XY", "ICl", "Linear"], ["XY₃", "ClF₃", "T-shaped"], ["XY₅", "BrF₅", "Square pyramidal"], ["XY₇", "IF₇", "Pentagonal bipyramidal"]] },
      ],
      mcqs: [
        ["EASY", "The first noble-gas compound was made by", ["Neil Bartlett", "Linus Pauling", "Ramsay", "Lewis"], "A", "1962.", "History"],
        ["EASY", "XeF₂ is", ["linear", "bent", "square planar", "tetrahedral"], "A", "Three lone pairs.", "Shapes"],
        ["MEDIUM", "The oxidation state of Xe in XeO₃ is", ["+6", "+3", "+8", "+4"], "A", "3 × 2.", "Oxidation states"],
        ["MEDIUM", "IF₇ has the shape", ["pentagonal bipyramidal", "octahedral", "capped prism", "square antiprism"], "A", "Seven bonds.", "Interhalogens"],
        ["HARD", "Bartlett reasoned that Xe could be oxidised by PtF₆ because", ["Xe and O₂ have similar ionisation energies", "Xe is very electronegative", "PtF₆ is a weak oxidant", "Xe has d electrons"], "A", "≈ 12 eV.", "History"],
        ["HARD", "The oxidation state of Xe in XeO₄ is", ["+8", "+6", "+4", "+2"], "A", "4 × 2.", "Oxidation states"],
      ],
    },
    "Acid–base concepts: Lewis, Brønsted and HSAB": {
      lesson: [
        { id: "def", type: "table", caption: "Definitions", headers: ["Concept", "Acid", "Base"], rows: [["Arrhenius", "Gives H⁺ in water", "Gives OH⁻"], ["Brønsted–Lowry", "Proton donor", "Proton acceptor"], ["Lewis", "Electron-pair acceptor", "Electron-pair donor"]] },
        { id: "hsab", type: "text", heading: "HSAB (Pearson)", body: "Hard acids (small, highly charged, weakly polarisable: H⁺, Li⁺, Mg²⁺, Al³⁺, Fe³⁺) prefer hard bases (F⁻, OH⁻, H₂O, NH₃); soft acids (large, polarisable: Ag⁺, Hg²⁺, Pt²⁺, Cu⁺) prefer soft bases (I⁻, R₂S, CO, PR₃). This explains why Al and Ti occur as oxides and Hg, Pb as sulfides, and why AgI is far less soluble than AgF." },
        { id: "lev", type: "callout", variant: "note", body: "Water levels strong acids (HCl, HBr, HClO₄ all appear as H₃O⁺); differentiating solvents such as acetic acid reveal their relative strengths." },
      ],
      mcqs: [
        ["EASY", "A Lewis acid is an", ["electron-pair acceptor", "electron-pair donor", "proton donor only", "OH⁻ donor"], "A", "Definition.", "Definitions"],
        ["EASY", "By HSAB, Ag⁺ is a", ["soft acid", "hard acid", "hard base", "soft base"], "A", "Polarisable.", "HSAB"],
        ["MEDIUM", "AgI is far less soluble than AgF because", ["Ag⁺ and I⁻ are both soft", "F⁻ is soft", "AgF is covalent", "I⁻ is hard"], "A", "Soft–soft.", "HSAB"],
        ["MEDIUM", "Mercury occurs in nature mainly as", ["HgS", "HgO", "HgF₂", "HgCO₃"], "A", "Soft–soft.", "HSAB"],
        ["HARD", "Water cannot distinguish HCl from HClO₄ because of the", ["levelling effect", "common-ion effect", "salt effect", "hydrolysis"], "A", "Both fully ionised.", "Solvents"],
        ["HARD", "Which is a hard base?", ["F⁻", "I⁻", "PR₃", "CO"], "A", "Small, non-polarisable.", "HSAB"],
      ],
    },
  },

  "Transition Metals": {
    "Coordination compounds: structure and isomerism": {
      lesson: [
        { id: "iso", type: "table", caption: "Isomerism", headers: ["Type", "Example"], rows: [["Ionisation", "[Co(NH₃)₅Br]SO₄ / [Co(NH₃)₅SO₄]Br"], ["Hydrate", "[Cr(H₂O)₆]Cl₃ / [Cr(H₂O)₅Cl]Cl₂·H₂O"], ["Linkage", "–NO₂ (nitro) / –ONO (nitrito)"], ["Coordination", "[Co(NH₃)₆][Cr(CN)₆] / [Cr(NH₃)₆][Co(CN)₆]"], ["Geometric", "cis/trans, fac/mer"], ["Optical", "Δ/Λ tris-chelates, cis-[Co(en)₂Cl₂]⁺"]] },
        { id: "count", type: "text", heading: "Counting stereoisomers", body: "Square planar MA₂B₂: cis and trans. Octahedral MA₄B₂: cis and trans; MA₃B₃: fac and mer; M(AA)₃: Δ and Λ. [Co(en)₂Cl₂]⁺ has three stereoisomers: trans plus a chiral pair of cis forms." },
      ],
      mcqs: [
        ["EASY", "–NO₂ versus –ONO coordination is", ["linkage isomerism", "ionisation isomerism", "optical isomerism", "hydrate isomerism"], "A", "Ambidentate ligand.", "Isomerism"],
        ["EASY", "Square planar [PtCl₂(NH₃)₂] has geometric isomers numbering", ["2", "1", "3", "4"], "A", "cis and trans.", "Counting"],
        ["MEDIUM", "Octahedral MA₃B₃ has isomers named", ["fac and mer", "cis and trans only", "Δ and Λ", "R and S"], "A", "Arrangement of three ligands.", "Counting"],
        ["MEDIUM", "[Co(en)₃]³⁺ is", ["chiral (Δ and Λ forms)", "achiral", "square planar", "linear"], "A", "Propeller.", "Optical"],
        ["HARD", "[Co(en)₂Cl₂]⁺ has stereoisomers numbering", ["3", "2", "4", "1"], "A", "trans + cis pair.", "Counting"],
        ["HARD", "[Co(NH₃)₅Br]SO₄ and [Co(NH₃)₅SO₄]Br are", ["ionisation isomers", "linkage isomers", "hydrate isomers", "coordination isomers"], "A", "Different ions released.", "Isomerism"],
      ],
    },
    "Crystal field theory, CFSE and Jahn–Teller distortion": {
      lesson: [
        { id: "split", type: "formula", label: "Splitting", expression: "octahedral: t₂g at −0.4Δₒ, e_g at +0.6Δₒ;  tetrahedral: Δ_t ≈ (4/9)Δₒ (e below t₂);  1 cm⁻¹ ≈ 0.01196 kJ/mol" },
        { id: "spec", type: "text", heading: "Spectrochemical series and spin states", body: "I⁻ < Br⁻ < Cl⁻ < F⁻ < OH⁻ < H₂O < NH₃ < en < NO₂⁻ < CN⁻ < CO. High-spin complexes form when Δ < pairing energy P (weak-field ligands), low-spin when Δ > P. Tetrahedral complexes are almost always high spin." },
        { id: "jt", type: "callout", variant: "note", body: "Jahn–Teller distortion occurs for orbitally degenerate e_g configurations — d⁹ (Cu²⁺), high-spin d⁴ (Cr²⁺, Mn³⁺) and low-spin d⁷ — usually as tetragonal elongation." },
      ],
      mcqs: [
        ["EASY", "Strong-field ligands such as CN⁻ tend to give", ["low-spin complexes", "high-spin complexes", "tetrahedral complexes", "no splitting"], "A", "Large Δ.", "Spin states"],
        ["EASY", "Tetrahedral splitting is about what fraction of octahedral splitting?", ["4/9", "1/2", "2/3", "1"], "A", "Fewer ligands, poorer overlap.", "Splitting"],
        ["MEDIUM", "The CFSE of an octahedral d³ ion is", ["−1.2Δₒ", "−0.4Δₒ", "−0.6Δₒ", "0"], "A", "3 × −0.4.", "CFSE"],
        ["MEDIUM", "A strong Jahn–Teller distortion is expected for", ["Cu²⁺ (d⁹)", "Cr³⁺ (d³)", "Ni²⁺ octahedral (d⁸)", "Zn²⁺ (d¹⁰)"], "A", "Degenerate e_g.", "Jahn–Teller"],
        ["HARD", "[Ti(H₂O)₆]³⁺ absorbing at 20 300 cm⁻¹ has Δₒ of about", ["243 kJ/mol", "24.3 kJ/mol", "2430 kJ/mol", "203 kJ/mol"], "A", "× 0.01196.", "Spectra"],
        ["HARD", "The CFSE of high-spin octahedral Fe²⁺ (d⁶) is", ["−0.4Δₒ", "−2.4Δₒ", "−1.2Δₒ", "0"], "A", "t₂g⁴e_g²: −1.6 + 1.2.", "CFSE"],
      ],
    },
    "Ligand field and MO theory of complexes": {
      lesson: [
        { id: "sig", type: "text", heading: "σ bonding", body: "In an octahedral MO diagram, six ligand σ SALCs (a₁g + e_g + t₁u) combine with metal s, d(e_g) and p orbitals; the metal t₂g set is non-bonding in σ-only complexes. Δₒ is the gap between t₂g and the antibonding e_g*." },
        { id: "pi", type: "table", caption: "π effects", headers: ["Ligand type", "Effect on t₂g", "Δₒ", "Examples"], rows: [["π donor", "Raised (antibonding)", "Smaller", "Halides, OH⁻"], ["π acceptor", "Lowered (bonding)", "Larger", "CO, CN⁻, PR₃, bpy"]] },
      ],
      mcqs: [
        ["EASY", "In σ-only octahedral complexes, the t₂g orbitals are", ["non-bonding", "strongly bonding", "strongly antibonding", "absent"], "A", "No σ overlap.", "σ bonding"],
        ["EASY", "π-acceptor ligands make Δₒ", ["larger", "smaller", "unchanged", "zero"], "A", "t₂g lowered.", "π effects"],
        ["MEDIUM", "Halide ligands are weak field partly because they are", ["π donors", "π acceptors", "neutral", "very large only"], "A", "Raise t₂g.", "π effects"],
        ["MEDIUM", "CO is a strong-field ligand because it is a good", ["π acceptor", "π donor", "σ acceptor only", "anion"], "A", "Back-bonding.", "π effects"],
        ["HARD", "The six ligand σ SALCs in O_h span", ["a₁g + e_g + t₁u", "t₂g + e_g", "a₁g + t₂g + t₁u", "t₁g + t₂u"], "A", "Match metal s, d, p.", "σ bonding"],
        ["HARD", "In an MO picture, Δₒ is the gap between", ["t₂g and e_g*", "a₁g and t₁u", "e_g and a₁g*", "ligand and metal cores"], "A", "Frontier orbitals.", "σ bonding"],
      ],
    },
    "Metal–metal multiple bonds": {
      lesson: [
        { id: "re", type: "text", heading: "Quadruple bonds", body: "Cotton (1964) showed that [Re₂Cl₈]²⁻ contains a Re–Re quadruple bond (σ²π⁴δ²), 2.24 Å long. The δ bond, from face-to-face d_xy overlap, enforces the eclipsed conformation of the Cl atoms. Mo₂(O₂CCH₃)₄ and Cr₂(O₂CCH₃)₄(H₂O)₂ also have quadruple bonds." },
        { id: "f", type: "formula", label: "Bond order", expression: "bond order = (bonding − antibonding electrons)/2 in the σ, π, δ, δ*, π*, σ* manifold" },
      ],
      mcqs: [
        ["EASY", "[Re₂Cl₈]²⁻ contains a metal–metal bond of order", ["4", "3", "2", "1"], "A", "σ²π⁴δ².", "Quadruple bonds"],
        ["EASY", "The quadruple bond was identified by", ["F. A. Cotton", "Werner", "Wilkinson", "Grubbs"], "A", "1964.", "History"],
        ["MEDIUM", "The eclipsed geometry of [Re₂Cl₈]²⁻ is required by the", ["δ bond", "σ bond", "π bonds", "ionic attraction"], "A", "d_xy overlap.", "Structure"],
        ["MEDIUM", "Each Re in [Re₂Cl₈]²⁻ has d-electron count", ["4", "5", "3", "6"], "A", "Re(III).", "Counting"],
        ["HARD", "Adding one electron to [Re₂Cl₈]²⁻ (into δ*) gives a bond order of", ["3.5", "4", "3", "4.5"], "A", "σ²π⁴δ²δ*¹.", "Bond order"],
        ["HARD", "A configuration σ²π⁴δ²δ*² has bond order", ["3", "4", "2", "3.5"], "A", "(8 − 2)/2.", "Bond order"],
      ],
    },
    "Term symbols, Orgel and Tanabe–Sugano diagrams": {
      lesson: [
        { id: "terms", type: "table", caption: "Free-ion ground terms", headers: ["dⁿ", "Ground term", "Splitting in O_h"], rows: [["d¹, d⁹", "²D", "T₂g + E_g"], ["d², d⁸", "³F", "A₂g + T₂g + T₁g (plus ³P → T₁g)"], ["d³, d⁷", "⁴F", "A₂g + T₂g + T₁g"], ["d⁴, d⁶", "⁵D", "E_g + T₂g"], ["d⁵", "⁶S", "A₁g"]] },
        { id: "diag", type: "text", heading: "Diagrams", body: "Orgel diagrams show weak-field, spin-allowed terms; Tanabe–Sugano diagrams plot all terms (E/B against Δ/B) for both high- and low-spin regimes. d³ Cr³⁺ shows three spin-allowed bands (⁴A₂g → ⁴T₂g, ⁴T₁g(F), ⁴T₁g(P)), the first equal to Δₒ. High-spin d⁵ (Mn²⁺) has no spin-allowed d–d bands and is very pale." },
      ],
      mcqs: [
        ["EASY", "The free-ion ground term of d¹ is", ["²D", "³F", "⁴F", "⁶S"], "A", "L = 2, S = ½.", "Terms"],
        ["EASY", "Tanabe–Sugano diagrams plot E/B against", ["Δ/B", "temperature", "wavelength", "magnetic moment"], "A", "Ligand field strength.", "Diagrams"],
        ["MEDIUM", "High-spin Mn²⁺ complexes are very pale because", ["no spin-allowed d–d transitions exist", "they absorb strongly", "they are d⁰", "they are tetrahedral"], "A", "⁶S ground state.", "Spectra"],
        ["MEDIUM", "Octahedral Cr³⁺ shows spin-allowed d–d bands numbering", ["3", "1", "2", "0"], "A", "From ⁴A₂g.", "Spectra"],
        ["HARD", "The d² configuration has microstates numbering", ["45", "10", "100", "20"], "A", "C(10, 2).", "Terms"],
        ["HARD", "For octahedral Cr³⁺, the lowest-energy spin-allowed band directly gives", ["Δₒ", "B", "the pairing energy", "the nephelauxetic ratio"], "A", "⁴A₂g → ⁴T₂g.", "Spectra"],
      ],
    },
    "Nephelauxetic effect and charge-transfer spectra": {
      lesson: [
        { id: "neph", type: "text", heading: "Nephelauxetic effect", body: "Interelectron repulsion (Racah B) is smaller in complexes than in free ions because metal d electrons delocalise onto ligands ('cloud expanding'). β = B_complex/B_free; the nephelauxetic series runs F⁻ < H₂O < NH₃ < en < Cl⁻ < CN⁻ < Br⁻ < I⁻, i.e. more covalent ligands lower β more." },
        { id: "ct", type: "table", caption: "Charge-transfer bands (ε ≈ 10³–10⁵)", headers: ["Type", "Example"], rows: [["LMCT (ligand → metal)", "MnO₄⁻ (purple), CrO₄²⁻ (yellow) — d⁰ metals"], ["MLCT (metal → ligand)", "[Ru(bpy)₃]²⁺, [Fe(phen)₃]²⁺"]] },
      ],
      mcqs: [
        ["EASY", "The intense purple colour of permanganate arises from", ["ligand-to-metal charge transfer", "d–d transitions", "MLCT", "vibrational overtones"], "A", "Mn(VII) is d⁰.", "Charge transfer"],
        ["EASY", "Charge-transfer bands are typically", ["much more intense than d–d bands", "weaker than d–d bands", "absent in complexes", "spin-forbidden"], "A", "Allowed.", "Charge transfer"],
        ["MEDIUM", "The nephelauxetic effect reflects", ["reduced interelectron repulsion in complexes", "larger Δₒ", "spin–orbit coupling", "Jahn–Teller distortion"], "A", "Cloud expansion.", "Nephelauxetic"],
        ["MEDIUM", "[Ru(bpy)₃]²⁺'s visible absorption is mainly", ["MLCT", "LMCT", "d–d", "intraligand IR"], "A", "Ru(II) to bpy π*.", "Charge transfer"],
        ["HARD", "A Cr³⁺ complex with B = 700 cm⁻¹ (free ion 918 cm⁻¹) has β of about", ["0.76", "1.31", "0.24", "0.50"], "A", "700/918.", "Nephelauxetic"],
        ["HARD", "Among these, the strongest nephelauxetic effect (lowest β) is caused by", ["I⁻", "F⁻", "H₂O", "NH₃"], "A", "Most covalent.", "Nephelauxetic"],
      ],
    },
    "Magnetic properties of complexes": {
      lesson: [
        { id: "so", type: "formula", label: "Spin-only moment", expression: "µ_s.o. = √(n(n + 2)) µ_B:  n = 1, 2, 3, 4, 5 → 1.73, 2.83, 3.87, 4.90, 5.92 µ_B" },
        { id: "txt", type: "text", heading: "Interpreting moments", body: "Moments distinguish spin states: [Fe(H₂O)₆]²⁺ (high-spin d⁶, 4 unpaired, ≈ 4.9 µ_B) versus [Fe(CN)₆]⁴⁻ (low-spin d⁶, diamagnetic). Orbital contributions raise moments for ions with T ground terms; spin-crossover complexes switch spin state with temperature or pressure." },
      ],
      mcqs: [
        ["EASY", "The spin-only moment for one unpaired electron is about", ["1.73 µ_B", "2.83 µ_B", "1 µ_B", "0"], "A", "√3.", "Spin-only"],
        ["EASY", "[Fe(CN)₆]⁴⁻ is", ["diamagnetic", "strongly paramagnetic", "ferromagnetic", "high spin"], "A", "Low-spin d⁶.", "Examples"],
        ["MEDIUM", "A measured moment of 3.87 µ_B indicates unpaired electrons numbering", ["3", "2", "4", "5"], "A", "√15.", "Spin-only"],
        ["MEDIUM", "High-spin [Fe(H₂O)₆]²⁺ has a spin-only moment near", ["4.9 µ_B", "0", "2.8 µ_B", "5.9 µ_B"], "A", "Four unpaired.", "Examples"],
        ["HARD", "High-spin Mn²⁺ has a spin-only moment of about", ["5.92 µ_B", "4.90 µ_B", "3.87 µ_B", "1.73 µ_B"], "A", "Five unpaired.", "Spin-only"],
        ["HARD", "A complex switching between high and low spin with temperature shows", ["spin crossover", "Jahn–Teller distortion", "charge transfer", "ferromagnetism"], "A", "Δ ≈ P.", "Phenomena"],
      ],
    },
    "Substitution and redox mechanisms of complexes": {
      lesson: [
        { id: "sub", type: "text", heading: "Substitution", body: "Mechanisms are dissociative (D), associative (A) or interchange (I_d, I_a). Square-planar Pt(II) substitutions are associative and governed by the trans effect (CO, CN⁻, C₂H₄ > PR₃, H⁻ > I⁻ > Br⁻ > Cl⁻ > NH₃ > H₂O), used to make cisplatin from [PtCl₄]²⁻. Complexes are inert (Taube: t½ > 1 min) or labile; octahedral d³ and low-spin d⁶ are inert." },
        { id: "et", type: "text", heading: "Electron transfer", body: "Outer-sphere electron transfer occurs without bond change (Marcus theory). Inner-sphere transfer uses a bridging ligand, as in Taube's [Co(NH₃)₅Cl]²⁺ + Cr²⁺ reaction where Cl⁻ moves to chromium. Tris-chelates racemise by Ray–Dutt (rhombic) or Bailar (trigonal) twists." },
      ],
      mcqs: [
        ["EASY", "Substitution in square-planar Pt(II) complexes is usually", ["associative", "dissociative", "radical", "photochemical only"], "A", "Five-coordinate intermediate.", "Substitution"],
        ["EASY", "The trans effect is used to synthesise", ["cisplatin", "ferrocene", "Wilkinson's catalyst", "Grignard reagents"], "A", "Selective substitution.", "Trans effect"],
        ["MEDIUM", "Octahedral Cr³⁺ complexes are", ["inert", "labile", "always tetrahedral", "diamagnetic"], "A", "d³ high CFAE.", "Lability"],
        ["MEDIUM", "In Taube's Co(III)–Cr(II) reaction, chloride transfer proves an", ["inner-sphere mechanism", "outer-sphere mechanism", "associative substitution", "photochemical path"], "A", "Bridging ligand.", "Electron transfer"],
        ["HARD", "Racemisation of tris-chelates without bond breaking can occur by", ["Bailar or Ray–Dutt twists", "β-hydride elimination", "oxidative addition", "Berry pseudorotation only"], "A", "Twist mechanisms.", "Mechanisms"],
        ["HARD", "Which ligand has the strongest trans effect?", ["CO", "NH₃", "H₂O", "Cl⁻"], "A", "π acceptor.", "Trans effect"],
      ],
    },
  },

  "Lanthanides and Actinides": {
    "Lanthanide contraction and separation": {
      lesson: [
        { id: "con", type: "text", heading: "Lanthanide contraction", body: "Poor shielding by 4f electrons makes Ln³⁺ radii shrink from La³⁺ (≈ 103 pm) to Lu³⁺ (≈ 86 pm). As a result Zr and Hf (and Nb/Ta) have almost identical radii and are hard to separate, and basicity of Ln(OH)₃ decreases across the series." },
        { id: "sep", type: "text", heading: "Separation and oxidation states", body: "Lanthanides are recovered from monazite and bastnäsite and separated by ion-exchange chromatography (complexing eluents such as EDTA or citrate; smaller, heavier ions bind complexing agents more strongly and elute first) or solvent extraction with tributyl phosphate. +3 dominates; Ce⁴⁺ (f⁰) is a strong oxidant and Eu²⁺ (f⁷) a reductant. Actinides show more oxidation states (U +3 to +6)." },
      ],
      mcqs: [
        ["EASY", "The lanthanide contraction is caused by", ["poor shielding by 4f electrons", "relativistic expansion", "large nuclear size", "d-electron pairing"], "A", "Diffuse f orbitals.", "Contraction"],
        ["EASY", "The most common oxidation state of lanthanides is", ["+3", "+2", "+4", "+6"], "A", "Ln³⁺.", "Oxidation states"],
        ["MEDIUM", "Zr and Hf are hard to separate because of", ["the lanthanide contraction", "their different charges", "radioactivity", "different group numbers"], "A", "Similar radii.", "Contraction"],
        ["MEDIUM", "Ce⁴⁺ is a good oxidant because it", ["readily gains an electron to Ce³⁺", "is f⁷", "is very large", "is basic"], "A", "Ce⁴⁺ is f⁰.", "Oxidation states"],
        ["HARD", "In ion-exchange separation with a complexing eluent, the lanthanides that elute first are", ["the heavier, smaller ions", "the lighter, larger ions", "random", "La³⁺ always"], "A", "Stronger complexes.", "Separation"],
        ["HARD", "Uranium commonly shows oxidation states", ["+3 to +6", "only +3", "only +2", "+1 to +2"], "A", "5f participation.", "Actinides"],
      ],
    },
    "Spectral and magnetic properties of f-block ions": {
      lesson: [
        { id: "spec", type: "text", heading: "Spectra", body: "4f orbitals are shielded by 5s and 5p, so f–f transitions are sharp, weak and nearly independent of ligands; colours depend little on environment. Eu³⁺ (red) and Tb³⁺ (green) luminescence is used in phosphors and displays; Gd³⁺ (f⁷) is used in MRI contrast agents." },
        { id: "mag", type: "formula", label: "Magnetic moments", expression: "Russell–Saunders J is a good quantum number: µ_eff = g_J√(J(J + 1)) µ_B,  g_J = 1 + [J(J + 1) + S(S + 1) − L(L + 1)]/[2J(J + 1)]" },
      ],
      mcqs: [
        ["EASY", "f–f absorption bands are", ["sharp and weak", "broad and intense", "absent", "charge-transfer"], "A", "Shielded 4f.", "Spectra"],
        ["EASY", "MRI contrast agents commonly use", ["Gd³⁺", "La³⁺", "Lu³⁺", "Ce⁴⁺"], "A", "Seven unpaired electrons.", "Applications"],
        ["MEDIUM", "Lanthanide magnetic moments are calculated from", ["J (spin–orbit coupled)", "spin only", "L only", "Δₒ"], "A", "Strong spin–orbit.", "Magnetism"],
        ["MEDIUM", "Green luminescence in phosphors often comes from", ["Tb³⁺", "Eu³⁺", "Gd³⁺", "La³⁺"], "A", "Tb³⁺ green, Eu³⁺ red.", "Applications"],
        ["HARD", "Gd³⁺ (⁸S₇/₂) has µ_eff of about", ["7.9 µ_B", "5.9 µ_B", "3.6 µ_B", "10.6 µ_B"], "A", "2√(63/4).", "Magnetism"],
        ["HARD", "Nd³⁺ (⁴I₉/₂) has µ_eff of about", ["3.6 µ_B", "3.9 µ_B", "7.9 µ_B", "2.5 µ_B"], "A", "g = 8/11.", "Magnetism"],
      ],
    },
  },

  Organometallics: {
    "18-electron rule": {
      lesson: [
        { id: "count", type: "text", heading: "Counting electrons", body: "Add the metal's group-number valence electrons (neutral method) and electrons donated by ligands: CO, PR₃ 2; H, Cl, alkyl 1; η⁵-C₅H₅ 5; η⁶-C₆H₆ 6; M–M bond 1 each. Stable diamagnetic complexes of mid transition metals usually reach 18." },
        { id: "ex", type: "table", caption: "Examples", headers: ["Complex", "Count"], rows: [["Cr(CO)₆", "6 + 12 = 18"], ["Fe(CO)₅", "8 + 10 = 18"], ["Ni(CO)₄", "10 + 8 = 18"], ["Ferrocene", "8 + 5 + 5 = 18"], ["Mn₂(CO)₁₀", "7 + 10 + 1 = 18 per Mn"], ["Vaska's IrCl(CO)(PPh₃)₂", "16 (square planar d⁸)"], ["V(CO)₆", "17"]] },
      ],
      mcqs: [
        ["EASY", "Fe(CO)₅ has a valence electron count of", ["18", "16", "17", "20"], "A", "8 + 10.", "Counting"],
        ["EASY", "A carbonyl ligand donates", ["2 electrons", "1 electron", "3 electrons", "5 electrons"], "A", "Lone pair.", "Counting"],
        ["MEDIUM", "Square-planar d⁸ complexes such as Vaska's complex usually have", ["16 electrons", "18 electrons", "14 electrons", "20 electrons"], "A", "Common exception.", "Exceptions"],
        ["MEDIUM", "V(CO)₆ has a count of", ["17", "18", "16", "19"], "A", "5 + 12.", "Exceptions"],
        ["HARD", "Cr(η⁶-C₆H₆)(CO)₃ has a count of", ["18", "16", "20", "15"], "A", "6 + 6 + 6.", "Counting"],
        ["HARD", "Mn₂(CO)₁₀ achieves 18 electrons per Mn by", ["a Mn–Mn bond", "bridging carbonyls", "losing CO", "a negative charge"], "A", "7 + 10 + 1.", "Counting"],
      ],
    },
    "Metal carbonyls, alkyls, olefins, carbenes and metallocenes": {
      lesson: [
        { id: "co", type: "text", heading: "Carbonyls", body: "CO σ-donates and π-accepts (back-bonding into CO π*), weakening the C–O bond: free CO 2143 cm⁻¹; terminal M–CO ≈ 1850–2120; bridging ≈ 1700–1850. More electron-rich metals back-bond more: [V(CO)₆]⁻ ≈ 1860 < Cr(CO)₆ ≈ 2000 < [Mn(CO)₆]⁺ ≈ 2090 cm⁻¹." },
        { id: "oth", type: "table", caption: "Other ligands", headers: ["Class", "Feature"], rows: [["Alkene", "Dewar–Chatt–Duncanson σ donation + π back-donation (Zeise's salt)"], ["Alkyl", "Unstable if β-H allows β-hydride elimination"], ["Fischer carbene", "Electrophilic carbon, low-valent metal, π-donor substituent"], ["Schrock carbene (alkylidene)", "Nucleophilic carbon, high-valent early metal"], ["Metallocene", "Ferrocene: sandwich, aromatic Friedel–Crafts chemistry"]] },
      ],
      mcqs: [
        ["EASY", "π back-bonding into CO lowers the", ["C–O stretching frequency", "metal oxidation state", "number of CO ligands", "M–C bond strength"], "A", "Populates π*.", "Carbonyls"],
        ["EASY", "Ferrocene contains iron sandwiched between two", ["cyclopentadienyl rings", "benzene rings", "CO ligands", "carbenes"], "A", "Sandwich.", "Metallocenes"],
        ["MEDIUM", "Bridging CO ligands absorb near", ["1700–1850 cm⁻¹", "2143 cm⁻¹", "2200–2300 cm⁻¹", "1000 cm⁻¹"], "A", "Lower than terminal.", "Carbonyls"],
        ["MEDIUM", "Alkene bonding to metals is described by the", ["Dewar–Chatt–Duncanson model", "VSEPR model", "Hückel model", "Born–Haber cycle"], "A", "Donation + back-donation.", "Alkenes"],
        ["HARD", "Among [V(CO)₆]⁻, Cr(CO)₆ and [Mn(CO)₆]⁺, the highest ν(CO) belongs to", ["[Mn(CO)₆]⁺", "[V(CO)₆]⁻", "Cr(CO)₆", "all equal"], "A", "Least back-bonding.", "Carbonyls"],
        ["HARD", "A carbene complex with a nucleophilic carbon on a high-valent early metal is a", ["Schrock carbene", "Fischer carbene", "N-heterocyclic carbene only", "free carbene"], "A", "Alkylidene.", "Carbenes"],
      ],
    },
    "Fluxionality in organometallic complexes": {
      lesson: [
        { id: "def", type: "text", heading: "Fluxional molecules", body: "Fluxional complexes rearrange rapidly among equivalent structures on the NMR time scale. Fe(CO)₅ shows one ¹³C signal at room temperature because axial and equatorial CO exchange by Berry pseudorotation; in (η¹-C₅H₅)(η⁵-C₅H₅)Fe(CO)₂, the σ-bonded ring 'whizzes' by 1,2-shifts." },
        { id: "vt", type: "formula", label: "Coalescence (two equal sites)", expression: "exchange rate at coalescence k_c = πΔν/√2" },
      ],
      mcqs: [
        ["EASY", "At room temperature Fe(CO)₅ shows ¹³C signals numbering", ["1", "2", "5", "3"], "A", "Fast exchange.", "Examples"],
        ["EASY", "Axial–equatorial exchange in trigonal bipyramids occurs by", ["Berry pseudorotation", "Bailar twist", "β-hydride elimination", "oxidative addition"], "A", "Mechanism.", "Mechanisms"],
        ["MEDIUM", "Cooling a fluxional molecule in NMR usually", ["separates averaged signals", "merges signals", "removes all signals", "has no effect"], "A", "Slow exchange.", "Variable-temperature NMR"],
        ["MEDIUM", "Ring whizzing of an η¹-C₅H₅ group proceeds by", ["1,2-metallotropic shifts", "ring opening", "dissociation", "oxidative addition"], "A", "Sigmatropic shifts.", "Examples"],
        ["HARD", "Two equal signals 100 Hz apart coalesce when the exchange rate is about", ["222 s⁻¹", "100 s⁻¹", "71 s⁻¹", "628 s⁻¹"], "A", "πΔν/√2.", "Coalescence"],
        ["HARD", "Fluxionality is defined relative to the time scale of", ["the observing technique", "chemical reaction yield", "crystal growth", "human perception"], "A", "NMR vs IR.", "Concept"],
      ],
    },
    "Oxidative addition, reductive elimination and insertion": {
      lesson: [
        { id: "oa", type: "text", heading: "Oxidative addition and reductive elimination", body: "Oxidative addition of A–B raises the metal's oxidation state and coordination number by two and its electron count by two (Vaska's Ir(I), 16 e⁻ + H₂ → Ir(III) dihydride, 18 e⁻). Reductive elimination is the reverse, forming C–C or C–H bonds, favoured for cis ligands and high oxidation states." },
        { id: "ins", type: "text", heading: "Insertion and elimination", body: "Migratory insertion: CO inserts into M–R to form an acyl (1,1-insertion); alkenes insert into M–H or M–R (1,2-insertion). β-Hydride elimination, the reverse of alkene insertion, needs a β-H and a vacant cis site. Transmetallation moves organic groups between metals (as in cross-coupling)." },
      ],
      mcqs: [
        ["EASY", "Oxidative addition raises the metal oxidation state by", ["2", "1", "0", "4"], "A", "Two new X ligands.", "Oxidative addition"],
        ["EASY", "Insertion of CO into a metal–alkyl bond gives a metal", ["acyl", "hydride", "carbene", "alkoxide"], "A", "Migratory insertion.", "Insertion"],
        ["MEDIUM", "β-Hydride elimination requires", ["a β-hydrogen and a vacant cis site", "a trans ligand only", "an 18-electron complex", "no β-hydrogen"], "A", "Syn-coplanar.", "Elimination"],
        ["MEDIUM", "Reductive elimination is favoured when the eliminating groups are", ["cis", "trans", "bridging", "absent"], "A", "Concerted.", "Reductive elimination"],
        ["HARD", "Vaska's complex adds H₂ to give Ir with oxidation state and electron count", ["+3 and 18", "+1 and 16", "+3 and 16", "+2 and 17"], "A", "OA.", "Oxidative addition"],
        ["HARD", "Neopentyl and methyl metal complexes are relatively stable because they", ["lack β-hydrogens", "are cationic", "have bulky CO", "are 20-electron"], "A", "No β-H elimination.", "Elimination"],
      ],
    },
    "Homogeneous catalysis": {
      lesson: [
        { id: "tab", type: "table", caption: "Key processes", headers: ["Process", "Catalyst", "Notes"], rows: [["Hydrogenation", "Wilkinson's RhCl(PPh₃)₃", "OA of H₂, alkene insertion, RE"], ["Hydroformylation", "Co₂(CO)₈ or Rh–phosphine", "Alkene + CO + H₂ → aldehydes (linear/branched)"], ["Methanol carbonylation", "Monsanto [Rh(CO)₂I₂]⁻; Cativa Ir", "MeOH + CO → CH₃COOH; OA of MeI rate-limiting (Rh)"], ["Olefin metathesis", "Grubbs Ru, Schrock Mo", "Metallacyclobutane (Chauvin); Nobel 2005"], ["Wacker oxidation", "PdCl₂/CuCl₂, O₂", "Ethylene → acetaldehyde; O from water"]] },
      ],
      mcqs: [
        ["EASY", "Wilkinson's catalyst is used for", ["alkene hydrogenation", "polymerisation of ethylene", "ammonia synthesis", "Wacker oxidation"], "A", "RhCl(PPh₃)₃.", "Hydrogenation"],
        ["EASY", "The Monsanto process makes", ["acetic acid", "acetaldehyde", "methanol", "ethylene glycol"], "A", "Carbonylation.", "Carbonylation"],
        ["MEDIUM", "In the Wacker process, the oxygen in acetaldehyde comes from", ["water", "O₂ directly", "CuCl₂", "PdCl₂"], "A", "Nucleophilic attack of H₂O.", "Wacker"],
        ["MEDIUM", "Hydroformylation of propene gives", ["butanal and 2-methylpropanal", "propanal only", "propanol", "acetone"], "A", "Linear and branched.", "Hydroformylation"],
        ["HARD", "The oxidation state of Rh in the Monsanto catalyst [Rh(CO)₂I₂]⁻ is", ["+1", "+3", "0", "−1"], "A", "Two I⁻, one negative charge.", "Carbonylation"],
        ["HARD", "Olefin metathesis proceeds through a", ["metallacyclobutane", "metallacyclopentane", "η³-allyl", "acyl intermediate"], "A", "Chauvin mechanism.", "Metathesis"],
      ],
    },
    "Heterogeneous catalysis: Fischer–Tropsch and Ziegler–Natta": {
      lesson: [
        { id: "ft", type: "text", heading: "Fischer–Tropsch synthesis", body: "Syngas (CO + H₂) over Fe or Co gives hydrocarbons by surface CH₂ polymerisation. The product distribution follows Anderson–Schulz–Flory statistics, W_n = n(1 − α)²α^(n−1), where α is the chain-growth probability." },
        { id: "zn", type: "text", heading: "Ziegler–Natta polymerisation", body: "TiCl₄ with AlEt₃ (or MgCl₂-supported catalysts) polymerises ethylene and propylene at low pressure. The Cossee–Arlman mechanism involves alkene coordination at a vacant Ti site and migratory insertion into Ti–C, giving stereoregular (isotactic) polypropylene." },
      ],
      mcqs: [
        ["EASY", "Fischer–Tropsch synthesis converts", ["CO and H₂ to hydrocarbons", "N₂ and H₂ to NH₃", "ethylene to polyethylene", "methanol to acetic acid"], "A", "Syngas.", "Fischer–Tropsch"],
        ["EASY", "Ziegler–Natta catalysts are based on", ["TiCl₄ and AlEt₃", "Pd and Cu", "Rh and iodide", "V₂O₅"], "A", "Polymerisation.", "Ziegler–Natta"],
        ["MEDIUM", "The Cossee–Arlman mechanism involves", ["alkene coordination and insertion into Ti–C", "radical chain growth", "ionic polymerisation only", "oxidative addition of H₂"], "A", "Vacant site.", "Ziegler–Natta"],
        ["MEDIUM", "Ziegler–Natta polypropylene is valuable because it is", ["isotactic", "atactic", "fully branched", "cross-linked"], "A", "Stereoregular.", "Ziegler–Natta"],
        ["HARD", "With chain-growth probability α = 0.8, the ASF mass fraction of C₅ is about", ["0.082", "0.20", "0.33", "0.008"], "A", "5 × 0.04 × 0.8⁴.", "ASF"],
        ["HARD", "For α = 0.8, the ASF mass fraction peaks near carbon number", ["4–5", "1", "10", "20"], "A", "−1/ln α ≈ 4.5.", "ASF"],
      ],
    },
  },
};
