// CY · Heterocyclic Compounds, Biomolecules and Experimental Techniques in Organic Chemistry topics: lessons and
// practice MCQs (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const CY_NATURAL: Record<string, Record<string, TopicContent>> = {
  "Heterocyclic Compounds": {
    "Nomenclature of heterocycles": {
      lesson: [
        { id: "hw", type: "text", heading: "Hantzsch–Widman system", body: "Heteroatom prefixes are oxa (O), thia (S) and aza (N), cited in that priority order (O > S > N) and numbered from the highest-priority heteroatom so that heteroatoms get the lowest locants. A stem gives ring size and saturation." },
        { id: "tab", type: "table", caption: "Stems for nitrogen-free and nitrogen rings", headers: ["Ring size", "Unsaturated", "Saturated"], rows: [["3", "-irene / -irine (N)", "-irane / -iridine (N): oxirane, aziridine"], ["4", "-ete", "-etane / -etidine (N): oxetane, azetidine"], ["5", "-ole", "-olane / -olidine (N): oxolane (THF), pyrrolidine"], ["6", "-ine: azine (pyridine)", "-ane / -inane: oxane, azinane (piperidine)"]] },
        { id: "tr", type: "callout", variant: "note", body: "Trivial names are retained for common rings: furan, pyrrole, thiophene, pyridine, indole, quinoline, imidazole, purine. In fused names such as benzo[b]thiophene the letter marks the fused bond." },
      ],
      mcqs: [
        ["EASY", "The Hantzsch–Widman name of ethylene oxide is", ["oxirane", "oxetane", "oxolane", "oxane"], "A", "Three-membered.", "Stems"],
        ["EASY", "Among heteroatom prefixes, the highest priority is", ["oxa", "thia", "aza", "phospha"], "A", "O > S > N.", "Priority"],
        ["MEDIUM", "Tetrahydrofuran is systematically called", ["oxolane", "oxetane", "oxane", "furanane"], "A", "Saturated five-ring.", "Stems"],
        ["MEDIUM", "A saturated four-membered ring containing nitrogen is", ["azetidine", "aziridine", "pyrrolidine", "azete"], "A", "-etidine.", "Stems"],
        ["HARD", "In 1,3-thiazole, the sulfur atom is numbered 1 because", ["S outranks N in heteroatom priority", "S is heavier", "N must be position 3 by convention", "alphabetical order"], "A", "O > S > N.", "Numbering"],
        ["HARD", "Piperidine is the saturated form of", ["pyridine", "pyrrole", "pyran", "piperazine"], "A", "Six-membered N ring.", "Trivial names"],
      ],
    },
    "Furan, pyrrole and thiophene": {
      lesson: [
        { id: "aro", type: "text", heading: "Aromaticity and reactivity", body: "Each ring contributes a heteroatom lone pair to a 6π aromatic sextet, making the carbons electron-rich. Electrophilic substitution occurs at C2 (more resonance forms for the σ complex) and rates follow pyrrole > furan > thiophene > benzene. Aromaticity follows thiophene > pyrrole > furan; furan behaves as a diene in Diels–Alder reactions." },
        { id: "syn", type: "table", caption: "Syntheses and properties", headers: ["Topic", "Detail"], rows: [["Paal–Knorr", "1,4-Dicarbonyl + acid (furan), + NH₃/amine (pyrrole), + P₂S₅ (thiophene)"], ["Knorr pyrrole", "α-Aminoketone + β-ketoester"], ["Pyrrole acidity", "N–H pKa ≈ 17.5; very weak base (conjugate acid pKa ≈ −3.8)"], ["Acid sensitivity", "Pyrrole and furan polymerise in strong acid; use mild electrophiles (Vilsmeier, acetyl nitrate)"]] },
      ],
      mcqs: [
        ["EASY", "Electrophilic substitution in pyrrole occurs mainly at", ["C2", "C3", "N", "C2 and C3 equally"], "A", "Three resonance forms.", "Reactivity"],
        ["EASY", "Pyrrole is a very weak base because the nitrogen lone pair", ["is part of the aromatic sextet", "is absent", "is in an sp³ orbital", "is protonated"], "A", "Delocalised.", "Basicity"],
        ["MEDIUM", "The order of reactivity toward electrophiles is", ["pyrrole > furan > thiophene > benzene", "benzene > thiophene > furan > pyrrole", "furan > pyrrole > benzene > thiophene", "thiophene > pyrrole > furan > benzene"], "A", "N best donor.", "Reactivity"],
        ["MEDIUM", "The Paal–Knorr synthesis starts from", ["1,4-dicarbonyl compounds", "1,3-dicarbonyl compounds", "α-haloketones", "nitriles"], "A", "Cyclodehydration.", "Synthesis"],
        ["HARD", "The most aromatic of the three five-membered heterocycles is", ["thiophene", "furan", "pyrrole", "all equal"], "A", "S least electronegative donor.", "Aromaticity"],
        ["HARD", "Furan readily acts as a diene because", ["it has the lowest aromatic stabilisation of the three", "it is non-aromatic", "oxygen is basic", "it has 8π electrons"], "A", "Diels–Alder with maleic anhydride.", "Aromaticity"],
      ],
    },
    Pyridine: {
      lesson: [
        { id: "prop", type: "text", heading: "Properties", body: "Pyridine is aromatic with the nitrogen lone pair in an sp² orbital in the ring plane, so it is basic (conjugate acid pKa ≈ 5.2). The electronegative nitrogen makes the ring electron-poor: electrophilic substitution is very slow and occurs at C3; nucleophilic substitution occurs at C2 and C4." },
        { id: "rx", type: "table", caption: "Reactions and syntheses", headers: ["Reaction", "Outcome"], rows: [["Chichibabin", "NaNH₂ → 2-aminopyridine"], ["N-Oxide formation", "Activates C4 for nitration, then deoxygenation (PCl₃)"], ["Hantzsch synthesis", "β-Ketoester (2), aldehyde, NH₃ → dihydropyridine → pyridine"], ["Nitration", "Very harsh, gives 3-nitropyridine"]] },
      ],
      mcqs: [
        ["EASY", "The conjugate acid of pyridine has a pKa of about", ["5.2", "−3.8", "10.6", "15.7"], "A", "Moderate base.", "Basicity"],
        ["EASY", "Electrophilic substitution in pyridine occurs at", ["C3", "C2", "C4", "N only"], "A", "Avoids N⁺ resonance form.", "Reactivity"],
        ["MEDIUM", "The Chichibabin reaction gives", ["2-aminopyridine", "3-aminopyridine", "pyridine N-oxide", "piperidine"], "A", "NaNH₂.", "Nucleophilic substitution"],
        ["MEDIUM", "Pyridine is more basic than pyrrole because its lone pair", ["is not part of the aromatic sextet", "is in a p orbital", "is delocalised", "is absent"], "A", "sp² in-plane.", "Basicity"],
        ["HARD", "Nitration at C4 of pyridine is achieved via the", ["N-oxide", "pyridinium salt", "Chichibabin product", "dihydropyridine"], "A", "O donates to C4.", "N-Oxides"],
        ["HARD", "The Hantzsch pyridine synthesis first gives a", ["1,4-dihydropyridine", "piperidine", "pyridine N-oxide", "pyrrole"], "A", "Then oxidised.", "Synthesis"],
      ],
    },
    Indole: {
      lesson: [
        { id: "rx", type: "text", heading: "Reactivity", body: "Indole is a benzo-fused pyrrole. Unlike pyrrole, electrophiles attack C3, because the resulting cation is stabilised by nitrogen without disrupting the benzene ring. Examples: Vilsmeier formylation gives indole-3-carbaldehyde; Mannich reaction gives gramine. N–H pKa ≈ 17." },
        { id: "syn", type: "table", caption: "Syntheses", headers: ["Method", "Starting materials"], rows: [["Fischer indole", "Arylhydrazone + acid ([3,3] sigmatropic step, NH₃ lost)"], ["Bischler", "α-Arylaminoketone"], ["Reissert", "o-Nitrotoluene + diethyl oxalate"], ["Leimgruber–Batcho", "o-Nitrotoluene + DMF acetal, then reduction"]] },
        { id: "nat", type: "callout", variant: "note", body: "The indole ring occurs in tryptophan, serotonin, melatonin, indigo and many alkaloids." },
      ],
      mcqs: [
        ["EASY", "Indole undergoes electrophilic substitution mainly at", ["C3", "C2", "N1", "C5"], "A", "Benzene ring kept intact.", "Reactivity"],
        ["EASY", "The amino acid containing an indole ring is", ["tryptophan", "tyrosine", "histidine", "proline"], "A", "Side chain.", "Natural"],
        ["MEDIUM", "The Fischer indole synthesis starts from", ["an arylhydrazone", "an aniline and an alkyne", "a 1,4-diketone", "a nitrile"], "A", "Phenylhydrazine + ketone.", "Synthesis"],
        ["MEDIUM", "The Mannich reaction of indole gives", ["gramine", "tryptamine", "indigo", "skatole"], "A", "3-(dimethylaminomethyl)indole.", "Reactivity"],
        ["HARD", "The key bond-forming step of the Fischer indole synthesis is a", ["[3,3] sigmatropic rearrangement", "Diels–Alder", "6π electrocyclisation", "radical cyclisation"], "A", "Ene-hydrazine.", "Synthesis"],
        ["HARD", "The Leimgruber–Batcho synthesis starts from", ["o-nitrotoluene", "phenylhydrazine", "aniline", "indoline"], "A", "Enamine then reduction.", "Synthesis"],
      ],
    },
    "Quinoline and isoquinoline": {
      lesson: [
        { id: "rx", type: "text", heading: "Reactivity", body: "Quinoline and isoquinoline are benzo-fused pyridines (conjugate acid pKa ≈ 4.9 and 5.4). Electrophiles attack the benzene ring at C5 and C8; nucleophiles attack the pyridine ring at C2 and C4 of quinoline and C1 of isoquinoline." },
        { id: "syn", type: "table", caption: "Syntheses", headers: ["Method", "Product"], rows: [["Skraup", "Aniline + glycerol + H₂SO₄ + oxidant → quinoline (acrolein in situ)"], ["Doebner–Miller", "Aniline + α,β-unsaturated carbonyl → quinolines"], ["Friedländer", "o-Aminobenzaldehyde + ketone → quinoline"], ["Combes", "Aniline + 1,3-diketone → quinoline"], ["Bischler–Napieralski", "β-Arylethylamide + POCl₃ → 3,4-dihydroisoquinoline"], ["Pictet–Spengler", "β-Arylethylamine + aldehyde → tetrahydroisoquinoline"], ["Pomeranz–Fritsch", "Benzaldehyde + aminoacetal → isoquinoline"]] },
      ],
      mcqs: [
        ["EASY", "The Skraup synthesis gives", ["quinoline", "isoquinoline", "indole", "pyridine"], "A", "Aniline + glycerol.", "Synthesis"],
        ["EASY", "Electrophilic substitution in quinoline occurs mainly at", ["C5 and C8", "C2 and C4", "C3 only", "N"], "A", "Benzene ring.", "Reactivity"],
        ["MEDIUM", "The Bischler–Napieralski reaction gives", ["3,4-dihydroisoquinolines", "quinolines", "indoles", "pyrroles"], "A", "POCl₃ cyclisation.", "Synthesis"],
        ["MEDIUM", "Glycerol in the Skraup synthesis is converted in situ into", ["acrolein", "acetone", "glyceraldehyde", "propene"], "A", "Dehydration.", "Synthesis"],
        ["HARD", "Nucleophiles attack isoquinoline preferentially at", ["C1", "C3", "C5", "C8"], "A", "Adjacent to N, benzylic.", "Reactivity"],
        ["HARD", "The Pictet–Spengler reaction yields", ["tetrahydroisoquinolines (or tetrahydro-β-carbolines)", "quinolines", "pyridines", "indoles"], "A", "Iminium cyclisation.", "Synthesis"],
      ],
    },
  },

  Biomolecules: {
    "Carbohydrates: mono- and disaccharides": {
      lesson: [
        { id: "mono", type: "text", heading: "Monosaccharides", body: "Aldohexoses have four stereocentres (2⁴ = 16 stereoisomers, 8 D-sugars). D/L is set by the stereocentre farthest from C1. Glucose cyclises to a pyranose; the anomers α (OH axial at C1, [α] = +112°) and β ([α] = +18.7°) interconvert in water (mutarotation) to an equilibrium of about 36 : 64 ([α] = +52.7°). Epimers differ at one centre (glucose/mannose at C2, glucose/galactose at C4)." },
        { id: "rx", type: "table", caption: "Reactions and disaccharides", headers: ["Item", "Detail"], rows: [["Osazone", "Phenylhydrazine reacts at C1 and C2: glucose, mannose and fructose give the same osazone"], ["Kiliani–Fischer", "Chain extension by one carbon"], ["Ruff / Wohl", "Chain shortening by one carbon"], ["Maltose", "Glc α(1→4) Glc, reducing"], ["Lactose", "Gal β(1→4) Glc, reducing"], ["Sucrose", "Glc α(1→2)β Fru, non-reducing"]] },
      ],
      mcqs: [
        ["EASY", "Sucrose is a non-reducing sugar because", ["both anomeric carbons are in the glycosidic bond", "it has no OH groups", "it is a monosaccharide", "it is a ketone"], "A", "No free hemiacetal.", "Disaccharides"],
        ["EASY", "An aldohexose has how many stereoisomers?", ["16", "8", "4", "32"], "A", "2⁴.", "Stereochemistry"],
        ["MEDIUM", "Glucose and mannose differ in configuration at", ["C2", "C3", "C4", "C5"], "A", "Epimers.", "Stereochemistry"],
        ["MEDIUM", "Glucose, mannose and fructose give the same", ["osazone", "specific rotation", "melting point", "pyranose"], "A", "C1, C2 involved.", "Reactions"],
        ["HARD", "Using [α] = +112° (α) and +18.7° (β), equilibrium [α] = +52.7° corresponds to a β fraction of about", ["64%", "36%", "50%", "90%"], "A", "(112 − 52.7)/(112 − 18.7).", "Mutarotation"],
        ["HARD", "Lactose consists of", ["galactose β(1→4) glucose", "glucose α(1→4) glucose", "glucose α(1→2) fructose", "glucose β(1→4) glucose"], "A", "Milk sugar.", "Disaccharides"],
      ],
    },
    "Amino acids: physicochemical properties": {
      lesson: [
        { id: "zw", type: "text", heading: "Zwitterions and pI", body: "Amino acids exist as zwitterions (H₃N⁺–CHR–COO⁻) near neutral pH. The isoelectric point is the pH of zero net charge: the average of the two pKa values flanking the neutral species." },
        { id: "pi", type: "formula", label: "Isoelectric point", expression: "neutral side chain: pI = (pKa₁ + pKa₂)/2;  acidic: average of the two lowest pKa;  basic: average of the two highest" },
        { id: "ex", type: "example", title: "Glycine and lysine", question: "Glycine pKa 2.34, 9.60; lysine pKa 2.18, 8.95, 10.53. Find pI.", steps: ["Glycine: (2.34 + 9.60)/2 = 5.97", "Lysine (basic): (8.95 + 10.53)/2 = 9.74"], answer: "5.97 and 9.74" },
        { id: "gen", type: "callout", variant: "note", body: "All protein amino acids except glycine are chiral and have the L configuration (S except cysteine, which is R). The ninhydrin test gives Ruhemann's purple (proline gives yellow)." },
      ],
      mcqs: [
        ["EASY", "The only achiral standard amino acid is", ["glycine", "alanine", "proline", "serine"], "A", "R = H.", "Stereochemistry"],
        ["EASY", "At its isoelectric point an amino acid", ["has no net charge", "is fully protonated", "is fully deprotonated", "is insoluble always"], "A", "Definition.", "pI"],
        ["MEDIUM", "Glycine (pKa 2.34 and 9.60) has a pI of", ["5.97", "4.68", "7.00", "11.94"], "A", "Average.", "pI"],
        ["MEDIUM", "Ninhydrin gives a yellow colour (not purple) with", ["proline", "glycine", "alanine", "lysine"], "A", "Secondary amine.", "Tests"],
        ["HARD", "Lysine (pKa 2.18, 8.95, 10.53) has a pI of about", ["9.74", "5.57", "6.36", "10.53"], "A", "Two highest.", "pI"],
        ["HARD", "L-Cysteine has the R configuration because", ["sulfur raises the side chain's CIP priority above COOH", "it is a D-amino acid", "it is achiral", "it has two stereocentres"], "A", "CH₂SH > COOH.", "Stereochemistry"],
      ],
    },
    "Peptide synthesis": {
      lesson: [
        { id: "str", type: "text", heading: "Strategy", body: "Peptide bonds form between a protected amine and an activated, protected carboxyl. Coupling agents: DCC or EDC with HOBt (suppresses racemisation through oxazolone formation), HATU, PyBOP. N-protection: Boc (acid-labile) or Fmoc (base-labile); side chains carry orthogonal protecting groups." },
        { id: "spps", type: "text", heading: "Merrifield solid-phase synthesis", body: "The C-terminal residue is anchored to a resin; cycles of deprotection, washing and coupling build the chain from C to N; excess reagents are washed away; final cleavage (HF or TFA) releases the peptide. Merrifield received the 1984 Nobel Prize." },
        { id: "y", type: "formula", label: "Cumulative yield", expression: "yield = pⁿ for n couplings;  0.99²⁰ ≈ 82%,  0.98²⁰ ≈ 67%" },
      ],
      mcqs: [
        ["EASY", "Solid-phase peptide synthesis was developed by", ["Merrifield", "Sanger", "Edman", "Fischer"], "A", "Nobel 1984.", "SPPS"],
        ["EASY", "In SPPS the chain grows from the", ["C-terminus to the N-terminus", "N-terminus to the C-terminus", "middle outward", "side chains"], "A", "C anchored.", "SPPS"],
        ["MEDIUM", "HOBt is added to DCC couplings to", ["suppress racemisation", "remove Fmoc", "cleave the resin", "oxidise cysteine"], "A", "Active ester.", "Coupling"],
        ["MEDIUM", "Number of distinct tripeptides from one each of Gly, Ala and Val is", ["6", "3", "9", "27"], "A", "3!.", "Sequences"],
        ["HARD", "Twenty couplings at 99% each give an overall yield of about", ["82%", "99%", "67%", "20%"], "A", "0.99²⁰.", "Yield"],
        ["HARD", "Racemisation during coupling mainly occurs via", ["oxazolone (azlactone) formation", "β-elimination", "radical abstraction", "SN2"], "A", "Acidic α-H.", "Coupling"],
      ],
    },
    "Protein sequencing and structure": {
      lesson: [
        { id: "seq", type: "table", caption: "Sequencing tools", headers: ["Method", "Function"], rows: [["Sanger (FDNB)", "Labels N-terminal residue"], ["Edman (PITC)", "Removes N-terminal residues one at a time as PTH derivatives"], ["Dansyl chloride", "Fluorescent N-terminal label"], ["Carboxypeptidase", "C-terminal residues"], ["Trypsin", "Cleaves after Lys, Arg"], ["Chymotrypsin", "Cleaves after Phe, Tyr, Trp"], ["CNBr", "Cleaves after Met"]] },
        { id: "str", type: "text", heading: "Levels of structure", body: "Primary: sequence. Secondary: α-helix (3.6 residues per turn, 1.5 Å rise, 5.4 Å pitch, i → i+4 hydrogen bonds) and β-sheets. Tertiary: 3D fold (disulfides, hydrophobic effect). Quaternary: subunit assembly. The peptide bond is planar (partial double bond, trans); allowed φ/ψ angles are mapped on the Ramachandran plot." },
      ],
      mcqs: [
        ["EASY", "Edman degradation uses", ["phenyl isothiocyanate", "FDNB", "CNBr", "trypsin"], "A", "PITC.", "Sequencing"],
        ["EASY", "Trypsin cleaves peptide bonds on the C-side of", ["lysine and arginine", "phenylalanine", "methionine", "proline"], "A", "Basic residues.", "Sequencing"],
        ["MEDIUM", "Cyanogen bromide cleaves after", ["methionine", "cysteine", "lysine", "tryptophan"], "A", "Homoserine lactone.", "Sequencing"],
        ["MEDIUM", "An α-helix has how many residues per turn?", ["3.6", "2", "5.4", "10"], "A", "Pauling.", "Structure"],
        ["HARD", "The pitch of an α-helix is about", ["5.4 Å", "1.5 Å", "3.6 Å", "10 Å"], "A", "3.6 × 1.5.", "Structure"],
        ["HARD", "The peptide bond is planar because of", ["partial C=N double-bond character", "steric hindrance only", "hydrogen bonding", "disulfide bonds"], "A", "Amide resonance.", "Structure"],
      ],
    },
    "Nucleic acids": {
      lesson: [
        { id: "comp", type: "text", heading: "Components", body: "Nucleotides contain a base, a pentose (ribose in RNA, 2′-deoxyribose in DNA) and phosphate. Purines: adenine, guanine; pyrimidines: cytosine, thymine (DNA), uracil (RNA). Phosphodiester bonds link 3′ and 5′ carbons; sequences are written 5′ → 3′." },
        { id: "dna", type: "text", heading: "Double helix", body: "B-DNA is a right-handed antiparallel double helix, ~10.5 base pairs per turn, 3.4 Å rise, 20 Å diameter. A pairs with T (2 hydrogen bonds), G with C (3 hydrogen bonds), so GC-rich DNA melts at higher temperature. Chargaff's rules: A = T, G = C." },
      ],
      mcqs: [
        ["EASY", "Uracil replaces thymine in", ["RNA", "DNA", "proteins", "lipids"], "A", "Base composition.", "Components"],
        ["EASY", "G–C base pairs have how many hydrogen bonds?", ["3", "2", "1", "4"], "A", "Stronger pair.", "Pairing"],
        ["MEDIUM", "If DNA contains 30% adenine, the guanine content is", ["20%", "30%", "40%", "70%"], "A", "A = T = 30; G = C = 20.", "Chargaff"],
        ["MEDIUM", "Adenine and guanine are", ["purines", "pyrimidines", "pentoses", "nucleosides"], "A", "Bicyclic.", "Components"],
        ["HARD", "DNA with higher GC content has a", ["higher melting temperature", "lower melting temperature", "same melting temperature", "single strand only"], "A", "Three H-bonds, stacking.", "Stability"],
        ["HARD", "The rise per base pair in B-DNA is about", ["3.4 Å", "1.5 Å", "10 Å", "20 Å"], "A", "Stacking distance.", "Structure"],
      ],
    },
    "Lipids and steroids": {
      lesson: [
        { id: "lip", type: "text", heading: "Lipids", body: "Triglycerides are glycerol triesters of fatty acids; saponification gives soap and glycerol. The saponification number (mg KOH per g fat) falls as chain length rises; the iodine value (g I₂ per 100 g) measures unsaturation. Phospholipids form bilayers; natural unsaturated fatty acids are mostly cis." },
        { id: "ster", type: "text", heading: "Steroids", body: "Steroids share the tetracyclic cyclopentanoperhydrophenanthrene nucleus (rings A–C six-membered, D five-membered; 17 ring carbons). Cholesterol (C₂₇) has a 3β-OH and a C5–C6 double bond. Biosynthesis: squalene → 2,3-oxidosqualene → lanosterol → cholesterol. Rings are usually trans-fused (5α series)." },
      ],
      mcqs: [
        ["EASY", "Saponification of a fat gives glycerol and", ["soap (fatty acid salts)", "esters", "amino acids", "sugars"], "A", "Base hydrolysis.", "Lipids"],
        ["EASY", "The iodine value measures", ["degree of unsaturation", "chain length", "acidity", "molecular mass only"], "A", "I₂ addition.", "Lipids"],
        ["MEDIUM", "The steroid nucleus contains rings of size", ["6, 6, 6 and 5", "6, 6, 5 and 5", "5, 5, 5 and 6", "6, 6, 6 and 6"], "A", "A–D.", "Steroids"],
        ["MEDIUM", "Cholesterol contains how many carbons?", ["27", "30", "21", "19"], "A", "C₂₇.", "Steroids"],
        ["HARD", "The first cyclic intermediate in animal sterol biosynthesis is", ["lanosterol", "cycloartenol", "squalene", "mevalonate"], "A", "From oxidosqualene.", "Biosynthesis"],
        ["HARD", "A fat with shorter fatty acid chains has a", ["higher saponification number", "lower saponification number", "higher iodine value necessarily", "zero saponification number"], "A", "More moles per gram.", "Lipids"],
      ],
    },
    "Terpenoids and carotenoids": {
      lesson: [
        { id: "iso", type: "text", heading: "Isoprene rule", body: "Terpenoids are built from C₅ isoprene units, usually joined head-to-tail, from isopentenyl and dimethylallyl pyrophosphate (mevalonate or MEP pathways). Geranyl PP (C₁₀) and farnesyl PP (C₁₅) are key precursors; squalene forms by tail-to-tail joining of two farnesyl units." },
        { id: "cls", type: "table", caption: "Classes", headers: ["Class", "Carbons", "Example"], rows: [["Monoterpenes", "10", "Menthol, limonene, citral, camphor"], ["Sesquiterpenes", "15", "Farnesol, zingiberene"], ["Diterpenes", "20", "Retinol, taxol core, abietic acid"], ["Triterpenes", "30", "Squalene, lanosterol"], ["Tetraterpenes", "40", "β-Carotene, lycopene"]] },
        { id: "car", type: "callout", variant: "note", body: "Carotenoids are long conjugated polyenes (β-carotene: 11 conjugated C=C), absorbing in the blue (~450 nm) and appearing orange. Oxidative cleavage of β-carotene gives two retinal (vitamin A) units." },
      ],
      mcqs: [
        ["EASY", "Monoterpenes contain how many carbons?", ["10", "5", "15", "20"], "A", "Two isoprenes.", "Classes"],
        ["EASY", "β-Carotene is a", ["tetraterpene", "monoterpene", "sesquiterpene", "steroid"], "A", "C₄₀.", "Classes"],
        ["MEDIUM", "Squalene is formed by tail-to-tail joining of two", ["farnesyl pyrophosphate units", "geranyl pyrophosphates", "isoprene molecules", "mevalonates"], "A", "C₃₀.", "Biosynthesis"],
        ["MEDIUM", "Menthol is a", ["monoterpene", "sesquiterpene", "diterpene", "triterpene"], "A", "C₁₀.", "Examples"],
        ["HARD", "Carotenoids are coloured because of", ["extended conjugation lowering the π→π* energy", "metal ions", "n→σ* transitions", "fluorescence only"], "A", "Long polyene.", "Carotenoids"],
        ["HARD", "Central cleavage of β-carotene gives two molecules of", ["retinal", "geraniol", "farnesol", "cholesterol"], "A", "Vitamin A aldehyde.", "Carotenoids"],
      ],
    },
    Alkaloids: {
      lesson: [
        { id: "def", type: "text", heading: "Alkaloids", body: "Alkaloids are basic nitrogenous natural products, mostly from plants and derived from amino acids. They are extracted as salts with dilute acid, liberated with base and identified by reagents such as Dragendorff's and Mayer's." },
        { id: "tab", type: "table", caption: "Examples by ring system", headers: ["Ring system", "Example"], rows: [["Pyridine–pyrrolidine", "Nicotine"], ["Tropane", "Atropine, cocaine"], ["Quinoline", "Quinine"], ["Isoquinoline", "Papaverine, morphine (phenanthrene-type)"], ["Indole", "Reserpine, strychnine"], ["Purine", "Caffeine, theobromine"]] },
        { id: "str", type: "callout", variant: "note", body: "Hofmann exhaustive methylation (repeated N-methylation and elimination) removes nitrogen stepwise and was used to determine the skeletons of many alkaloids." },
      ],
      mcqs: [
        ["EASY", "Nicotine contains a pyridine ring and a", ["pyrrolidine ring", "piperidine ring", "quinoline ring", "indole ring"], "A", "Structure.", "Examples"],
        ["EASY", "Caffeine has a", ["purine skeleton", "tropane skeleton", "indole skeleton", "steroid skeleton"], "A", "Methylxanthine.", "Examples"],
        ["MEDIUM", "Quinine is based on a", ["quinoline ring", "pyrrole ring", "purine", "tropane"], "A", "Antimalarial.", "Examples"],
        ["MEDIUM", "Atropine and cocaine share the", ["tropane skeleton", "isoquinoline skeleton", "purine skeleton", "indole skeleton"], "A", "Bicyclic amine.", "Examples"],
        ["HARD", "Hofmann exhaustive methylation is used in alkaloid chemistry to", ["remove nitrogen and reveal the carbon skeleton", "add nitrogen", "oxidise rings", "form salts"], "A", "Degradation.", "Structure determination"],
        ["HARD", "Alkaloids are commonly extracted from plants with", ["dilute aqueous acid", "pure hexane only", "strong oxidants", "molten salts"], "A", "Basic nitrogen forms salts.", "Isolation"],
      ],
    },
  },

  "Experimental Techniques in Organic Chemistry": {
    "Structure determination by UV, IR and NMR": {
      lesson: [
        { id: "uv", type: "text", heading: "UV-visible", body: "π→π* bands shift to longer wavelength with conjugation. Woodward–Fieser rules: acyclic/heteroannular diene 214 nm, homoannular diene 253 nm, plus 5 nm per alkyl substituent or ring residue, 5 nm per exocyclic C=C and 30 nm per extra conjugated C=C; α,β-unsaturated ketones start at 215 nm." },
        { id: "ir", type: "table", caption: "IR and ¹H NMR landmarks", headers: ["Feature", "Value"], rows: [["O–H (alcohol, H-bonded)", "3200–3600 cm⁻¹ broad"], ["C≡N, C≡C", "≈ 2250, 2150 cm⁻¹"], ["C=O ketone / ester / amide", "≈ 1715 / 1740 / 1650 cm⁻¹"], ["¹H: aldehyde CHO", "9–10 ppm"], ["¹H: aromatic", "6.5–8 ppm"], ["¹H: COOH", "10–12 ppm (exchanges with D₂O)"]] },
        { id: "nmr", type: "formula", label: "NMR", expression: "δ (ppm) = Δν (Hz)/spectrometer frequency (MHz);  n equivalent neighbours → n + 1 lines" },
      ],
      mcqs: [
        ["EASY", "A strong IR band near 1715 cm⁻¹ indicates a", ["ketone C=O", "O–H", "C≡N", "C–H"], "A", "Carbonyl.", "IR"],
        ["EASY", "An ethyl group gives a ¹H NMR triplet and a", ["quartet", "doublet", "singlet", "septet"], "A", "n + 1.", "NMR"],
        ["MEDIUM", "A signal 1200 Hz from TMS on a 400 MHz spectrometer is at", ["3.0 ppm", "0.33 ppm", "4.8 ppm", "1.2 ppm"], "A", "1200/400.", "NMR"],
        ["MEDIUM", "Adding D₂O makes which signal disappear?", ["O–H", "aromatic C–H", "CH₃", "aldehyde C–H"], "A", "Exchange.", "NMR"],
        ["HARD", "An acyclic diene with two alkyl substituents has a predicted λmax of", ["224 nm", "214 nm", "253 nm", "244 nm"], "A", "214 + 2 × 5.", "UV"],
        ["HARD", "The isopropyl CH proton (neighbouring two CH₃) appears as a", ["septet", "quartet", "triplet", "sextet"], "A", "6 + 1.", "NMR"],
      ],
    },
    "Mass spectrometry of organic compounds": {
      lesson: [
        { id: "basic", type: "text", heading: "Spectrum features", body: "Electron ionisation (70 eV) forms the molecular ion M⁺•, which fragments. The base peak is the most intense (100%). Nitrogen rule: an odd nominal molecular mass means an odd number of nitrogens. The M + 1 peak (¹³C, 1.1% per carbon) estimates carbon count. Soft ionisation (ESI, CI, MALDI) gives [M + H]⁺ with little fragmentation." },
        { id: "iso", type: "table", caption: "Patterns", headers: ["Feature", "Signature"], rows: [["One Cl", "M : M + 2 ≈ 3 : 1"], ["One Br", "M : M + 2 ≈ 1 : 1"], ["Two Br", "M : M + 2 : M + 4 ≈ 1 : 2 : 1"], ["McLafferty rearrangement", "γ-H transfer to C=O, alkene lost (e.g. m/z 58 from 2-hexanone)"], ["α-Cleavage", "Acylium (m/z 43 for CH₃CO⁺), iminium ions"], ["Benzyl", "Tropylium m/z 91"]] },
        { id: "hr", type: "callout", variant: "note", body: "High-resolution MS distinguishes ions of the same nominal mass: CO 27.9949, N₂ 28.0061, C₂H₄ 28.0313." },
      ],
      mcqs: [
        ["EASY", "The most intense peak in a mass spectrum is the", ["base peak", "molecular ion always", "M + 1 peak", "metastable peak"], "A", "100%.", "Features"],
        ["EASY", "A 1 : 1 M : M + 2 pattern indicates one", ["bromine atom", "chlorine atom", "sulfur atom", "nitrogen atom"], "A", "⁷⁹Br/⁸¹Br.", "Isotopes"],
        ["MEDIUM", "A molecular ion at m/z 73 suggests the compound contains", ["an odd number of nitrogen atoms", "no nitrogen", "two nitrogens", "a halogen"], "A", "Nitrogen rule.", "Nitrogen rule"],
        ["MEDIUM", "A peak at m/z 91 in alkylbenzenes is the", ["tropylium ion", "phenyl ion", "acylium ion", "molecular ion"], "A", "C₇H₇⁺.", "Fragments"],
        ["HARD", "An M + 1 peak 6.6% of M suggests about how many carbons?", ["6", "3", "12", "66"], "A", "6.6/1.1.", "Isotopes"],
        ["HARD", "High resolution separates CO, N₂ and C₂H₄ because their exact masses", ["differ in the second or third decimal place", "are identical", "differ by 1 unit", "depend on charge only"], "A", "Mass defects.", "HRMS"],
      ],
    },
    Polarimetry: {
      lesson: [
        { id: "f", type: "formula", label: "Specific rotation", expression: "[α] = α/(l · c),  l in dm, c in g mL⁻¹;  ee (optical purity) = [α]obs/[α]pure × 100" },
        { id: "ex", type: "example", title: "Optical purity", question: "A solution of 0.05 g mL⁻¹ in a 1 dm tube rotates light +2.6°. The pure enantiomer has [α] = +104°. Find [α] and ee.", steps: ["[α] = 2.6/(1 × 0.05) = +52°", "ee = 52/104 = 50%"], answer: "+52°, 50% ee (75 : 25)" },
        { id: "gen", type: "text", heading: "Practical points", body: "Measurements use the sodium D line (589 nm) at a stated temperature and solvent. Dextrorotatory (+) and laevorotatory (−) signs are unrelated to R/S. Racemates and meso compounds are optically inactive. Optical rotatory dispersion and circular dichroism extend polarimetry across wavelengths (Cotton effect)." },
      ],
      mcqs: [
        ["EASY", "A racemic mixture shows an optical rotation of", ["zero", "+180°", "the same as one enantiomer", "twice one enantiomer"], "A", "Cancellation.", "Basics"],
        ["EASY", "The standard wavelength for specific rotation is", ["589 nm (sodium D line)", "254 nm", "656 nm", "1064 nm"], "A", "Na D.", "Basics"],
        ["MEDIUM", "α = +2.6° in a 1 dm tube at 0.05 g mL⁻¹ gives [α] of", ["+52°", "+2.6°", "+13°", "+130°"], "A", "2.6/0.05.", "Specific rotation"],
        ["MEDIUM", "The sign of rotation is", ["not predictable from R/S labels", "always + for R", "always − for S", "zero for chiral molecules"], "A", "Independent.", "Basics"],
        ["HARD", "A sample with [α] = +52° when the pure enantiomer has +104° has an ee of", ["50%", "52%", "75%", "100%"], "A", "52/104.", "Optical purity"],
        ["HARD", "The Cotton effect is observed in", ["ORD and CD near an absorption band", "IR only", "mass spectra", "NMR coupling"], "A", "Chiroptical.", "ORD/CD"],
      ],
    },
  },
};
