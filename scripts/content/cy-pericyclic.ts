// CY · Oxidation, Reduction and Pericyclic Reactions and Photochemistry topics: lessons and practice MCQs (original
// content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const CY_PERICYCLIC: Record<string, Record<string, TopicContent>> = {
  Oxidation: {
    "Oxidation of alcohols": {
      lesson: [
        { id: "tab", type: "table", caption: "Oxidants", headers: ["Reagent", "Primary alcohol gives", "Notes"], rows: [["Jones (CrO₃/H₂SO₄, acetone)", "Carboxylic acid", "Strongly acidic; 2° → ketone"], ["PCC, PDC (CH₂Cl₂)", "Aldehyde", "Anhydrous Cr(VI)"], ["Swern (DMSO, (COCl)₂, Et₃N, −78 °C)", "Aldehyde", "Dimethyl sulfide by-product"], ["Dess–Martin periodinane", "Aldehyde", "Mild, neutral, room temperature"], ["TEMPO/NaOCl", "Aldehyde (or acid)", "Catalytic nitroxyl radical"], ["MnO₂", "Allylic/benzylic only", "Selective"], ["Oppenauer", "Ketone from 2° alcohol", "Al(OiPr)₃, acetone; reverse of MPV"]] },
        { id: "t", type: "callout", variant: "note", body: "Tertiary alcohols resist these oxidants because they have no carbinol hydrogen." },
      ],
      mcqs: [
        ["EASY", "PCC oxidises a primary alcohol to", ["an aldehyde", "a carboxylic acid", "a ketone", "an ester"], "A", "Anhydrous, stops at aldehyde.", "Cr(VI)"],
        ["EASY", "Tertiary alcohols are not oxidised by chromic acid because they lack", ["a hydrogen on the carbinol carbon", "an OH group", "β-hydrogens", "a lone pair"], "A", "No C–H to remove.", "Scope"],
        ["MEDIUM", "The Swern oxidation uses", ["DMSO, oxalyl chloride and Et₃N", "CrO₃ and H₂SO₄", "KMnO₄", "OsO₄"], "A", "Activated DMSO.", "Swern"],
        ["MEDIUM", "MnO₂ selectively oxidises", ["allylic and benzylic alcohols", "all primary alcohols", "tertiary alcohols", "alkanes"], "A", "Activated alcohols.", "Selectivity"],
        ["HARD", "Jones reagent oxidises a primary alcohol to", ["a carboxylic acid via the aldehyde hydrate", "an aldehyde only", "an ether", "an alkene"], "A", "Aqueous conditions.", "Cr(VI)"],
        ["HARD", "A foul-smelling by-product of the Swern oxidation is", ["dimethyl sulfide", "hydrogen sulfide", "sulfur dioxide", "thiophenol"], "A", "Me₂S.", "Swern"],
      ],
    },
    "Epoxidation and Baeyer–Villiger oxidation": {
      lesson: [
        { id: "ep", type: "text", heading: "Epoxidation", body: "Peracids such as m-CPBA transfer oxygen to alkenes in a concerted 'butterfly' transition state, so cis-alkenes give cis-epoxides (stereospecific syn addition). Electron-rich alkenes react faster. Electron-poor enones are epoxidised by nucleophilic H₂O₂/NaOH (Weitz–Scheffer). Epoxides open with nucleophiles at the less hindered carbon under basic conditions and at the more substituted carbon under acid." },
        { id: "bv", type: "text", heading: "Baeyer–Villiger", body: "Peracids insert oxygen next to a ketone carbonyl through the Criegee intermediate; the group better able to stabilise positive charge migrates with retention (3° > cyclohexyl ≈ 2° ≈ aryl > 1° > methyl). Cyclic ketones give lactones; aldehydes usually give acids." },
      ],
      mcqs: [
        ["EASY", "m-CPBA converts alkenes into", ["epoxides", "diols directly", "aldehydes", "alkynes"], "A", "Peracid.", "Epoxidation"],
        ["EASY", "Baeyer–Villiger oxidation of cyclohexanone gives", ["a seven-membered lactone (caprolactone)", "adipic acid", "cyclohexanol", "cyclopentanone"], "A", "O inserted.", "Baeyer–Villiger"],
        ["MEDIUM", "Epoxidation of cis-2-butene with m-CPBA gives", ["cis-2,3-dimethyloxirane only", "trans epoxide", "a mixture of both", "butanone"], "A", "Stereospecific.", "Epoxidation"],
        ["MEDIUM", "Acid-catalysed opening of an unsymmetrical epoxide occurs mainly at the", ["more substituted carbon", "less substituted carbon", "oxygen", "neither"], "A", "Cation-like TS.", "Epoxides"],
        ["HARD", "Baeyer–Villiger oxidation of acetophenone gives", ["phenyl acetate", "methyl benzoate", "benzoic acid", "phenol and acetone"], "A", "Phenyl migrates over methyl.", "Baeyer–Villiger"],
        ["HARD", "The key intermediate in the Baeyer–Villiger reaction is the", ["Criegee intermediate", "Meisenheimer complex", "oxaphosphetane", "bromonium ion"], "A", "Peroxy hemiacetal.", "Baeyer–Villiger"],
      ],
    },
    "Hydroboration–oxidation": {
      lesson: [
        { id: "mech", type: "text", heading: "Mechanism and selectivity", body: "BH₃ (as BH₃·THF) adds across C=C in a concerted four-centre transition state: boron goes to the less substituted carbon and H to the more substituted, syn. Oxidation with H₂O₂/NaOH replaces B with OH with retention. Net: anti-Markovnikov, syn addition of water, no rearrangements." },
        { id: "bul", type: "text", heading: "Bulky boranes", body: "9-BBN, disiamylborane and thexylborane improve regioselectivity and stop terminal alkynes at the vinylborane stage (giving aldehydes). Diisopinocampheylborane (Ipc₂BH) from α-pinene effects asymmetric hydroboration (Brown)." },
      ],
      mcqs: [
        ["EASY", "Hydroboration–oxidation of propene gives", ["propan-1-ol", "propan-2-ol", "propanal", "propane"], "A", "Anti-Markovnikov.", "Regiochemistry"],
        ["EASY", "In hydroboration H and B add", ["syn", "anti", "randomly", "to the same carbon"], "A", "Concerted.", "Stereochemistry"],
        ["MEDIUM", "Hydroboration–oxidation of 1-methylcyclohexene gives", ["trans-2-methylcyclohexanol", "cis-2-methylcyclohexanol", "1-methylcyclohexanol", "cyclohexylmethanol"], "A", "Syn H and OH.", "Stereochemistry"],
        ["MEDIUM", "The oxidation step replaces boron with OH with", ["retention of configuration", "inversion", "racemisation", "elimination"], "A", "1,2-shift.", "Oxidation"],
        ["HARD", "Asymmetric hydroboration can use", ["Ipc₂BH derived from α-pinene", "BH₃·THF alone", "9-BBN", "NaBH₄"], "A", "Chiral borane.", "Asymmetric"],
        ["HARD", "Hydroboration of a terminal alkyne with disiamylborane then H₂O₂/NaOH gives", ["an aldehyde", "a methyl ketone", "a carboxylic acid", "an alkane"], "A", "Enol tautomerises.", "Alkynes"],
      ],
    },
    "Dihydroxylation and ozonolysis": {
      lesson: [
        { id: "dih", type: "text", heading: "Dihydroxylation", body: "OsO₄ (catalytic, with NMO as co-oxidant: Upjohn) or cold dilute KMnO₄ give syn-1,2-diols through cyclic esters. Anti diols come from epoxidation followed by acid hydrolysis. Diols are cleaved by NaIO₄ or Pb(OAc)₄ to two carbonyls." },
        { id: "oz", type: "text", heading: "Ozonolysis", body: "O₃ forms a molozonide that rearranges to an ozonide (Criegee). Reductive work-up (Me₂S or Zn/AcOH) gives aldehydes/ketones; oxidative work-up (H₂O₂) gives acids from aldehyde fragments. Ozonolysis locates C=C positions." },
      ],
      mcqs: [
        ["EASY", "OsO₄ with NMO converts alkenes into", ["syn-1,2-diols", "anti-diols", "epoxides", "ketones"], "A", "Osmate ester.", "Dihydroxylation"],
        ["EASY", "Ozonolysis with Me₂S work-up of 2-methylbut-2-ene gives", ["acetone and acetaldehyde", "acetic acid only", "butanone", "propanal and formaldehyde"], "A", "Cleave C=C.", "Ozonolysis"],
        ["MEDIUM", "Anti-1,2-diols are prepared by", ["epoxidation then acid hydrolysis", "OsO₄", "cold KMnO₄", "ozonolysis"], "A", "Backside opening.", "Dihydroxylation"],
        ["MEDIUM", "NaIO₄ cleaves", ["1,2-diols into carbonyl compounds", "ethers", "esters", "alkanes"], "A", "Malaprade.", "Cleavage"],
        ["HARD", "Ozonolysis of cyclohexene with oxidative (H₂O₂) work-up gives", ["adipic acid", "hexanedial", "cyclohexanone", "glutaric acid"], "A", "Ring opened to diacid.", "Ozonolysis"],
        ["HARD", "cis-2-Butene with OsO₄/NMO gives", ["meso-butane-2,3-diol", "racemic butane-2,3-diol", "butanone", "2-butanol"], "A", "Syn addition to cis.", "Stereochemistry"],
      ],
    },
    "Sharpless and Jacobsen asymmetric oxidations": {
      lesson: [
        { id: "tab", type: "table", caption: "Asymmetric oxidations", headers: ["Method", "Substrate", "System"], rows: [["Sharpless epoxidation", "Allylic alcohols", "Ti(OiPr)₄, diethyl tartrate, t-BuOOH"], ["Sharpless dihydroxylation", "Alkenes", "OsO₄ (cat.), cinchona ligands (AD-mix-α/β), K₃Fe(CN)₆"], ["Sharpless aminohydroxylation", "Alkenes", "OsO₄, chloramine-T"], ["Jacobsen–Katsuki epoxidation", "Unfunctionalised cis-alkenes", "Chiral Mn(salen), NaOCl"], ["Shi epoxidation", "trans-Alkenes", "Fructose-derived ketone, Oxone"]] },
        { id: "nob", type: "callout", variant: "note", body: "Sharpless shared the 2001 Nobel Prize with Knowles and Noyori. The tartrate enantiomer chosen (L-(+) or D-(−)) sets which face of the allylic alcohol is epoxidised; the allylic OH is required to bind titanium." },
      ],
      mcqs: [
        ["EASY", "Sharpless asymmetric epoxidation requires the substrate to be an", ["allylic alcohol", "isolated alkene", "alkyne", "arene"], "A", "Binds Ti.", "Sharpless"],
        ["EASY", "The chiral ligand in Sharpless epoxidation is", ["diethyl tartrate", "BINAP", "salen", "proline"], "A", "DET.", "Sharpless"],
        ["MEDIUM", "Jacobsen epoxidation uses a chiral", ["Mn(salen) complex", "Ti tartrate", "Os cinchona complex", "Ru BINAP"], "A", "Salen.", "Jacobsen"],
        ["MEDIUM", "AD-mix-β contains a ligand derived from", ["cinchona alkaloids", "tartaric acid", "proline", "binaphthol"], "A", "(DHQD)₂PHAL.", "Dihydroxylation"],
        ["HARD", "Switching from L-(+)-DET to D-(−)-DET in Sharpless epoxidation", ["gives the opposite enantiomer of epoxide", "stops the reaction", "gives a diol", "gives racemate"], "A", "Face selection.", "Sharpless"],
        ["HARD", "Jacobsen–Katsuki epoxidation works best for", ["cis-disubstituted unfunctionalised alkenes", "allylic alcohols only", "terminal alkynes", "aromatic rings"], "A", "Complements Sharpless.", "Jacobsen"],
      ],
    },
  },

  Reduction: {
    "Catalytic hydrogenation": {
      lesson: [
        { id: "het", type: "text", heading: "Heterogeneous hydrogenation", body: "H₂ with Pd/C, PtO₂ (Adams) or Raney Ni adds syn across C=C on the metal surface. Ease: alkynes > alkenes (less substituted faster) > carbonyls > arenes. Lindlar's catalyst stops alkynes at cis-alkenes; Rosenmund (Pd/BaSO₄, poisoned) reduces acid chlorides to aldehydes. Hydrogenolysis removes benzyl groups." },
        { id: "hom", type: "text", heading: "Homogeneous catalysts", body: "Wilkinson's catalyst RhCl(PPh₃)₃ hydrogenates less hindered alkenes selectively. Crabtree's Ir catalyst handles tetrasubstituted alkenes and is directed by OH groups. Chiral Rh–DIPAMP (Knowles, L-DOPA) and Ru–BINAP (Noyori) give enantioselective hydrogenation." },
      ],
      mcqs: [
        ["EASY", "Catalytic hydrogenation adds H₂ to alkenes", ["syn", "anti", "randomly", "only to one carbon"], "A", "Surface delivery.", "Stereochemistry"],
        ["EASY", "Wilkinson's catalyst is", ["RhCl(PPh₃)₃", "Pd/C", "PtO₂", "RuCl₂(BINAP)"], "A", "Homogeneous Rh(I).", "Homogeneous"],
        ["MEDIUM", "The Rosenmund reduction converts acid chlorides into", ["aldehydes", "alcohols", "alkanes", "esters"], "A", "Poisoned Pd.", "Selectivity"],
        ["MEDIUM", "1,2-Dimethylcyclohexene with H₂/Pt gives mainly", ["cis-1,2-dimethylcyclohexane", "trans-1,2-dimethylcyclohexane", "methylcyclohexane", "no reaction"], "A", "Syn addition.", "Stereochemistry"],
        ["HARD", "The industrial L-DOPA synthesis used asymmetric hydrogenation with a", ["Rh–DIPAMP complex", "Ti tartrate", "Mn salen", "Pd/C"], "A", "Knowles.", "Asymmetric"],
        ["HARD", "Directed hydrogenation by a neighbouring OH group is typical of", ["Crabtree's iridium catalyst", "Raney nickel", "Lindlar catalyst", "Adams catalyst"], "A", "Coordination.", "Homogeneous"],
      ],
    },
    "Hydride reducing agents": {
      lesson: [
        { id: "tab", type: "table", caption: "Hydride reagents", headers: ["Reagent", "Reduces"], rows: [["NaBH₄", "Aldehydes, ketones (not esters, acids, amides)"], ["LiAlH₄", "Aldehydes, ketones, esters, acids, amides (→ amines), nitriles (→ amines), epoxides"], ["DIBAL-H (−78 °C)", "Esters and nitriles → aldehydes"], ["LiAlH(OtBu)₃", "Acid chlorides → aldehydes"], ["NaBH₃CN", "Iminium ions (reductive amination)"], ["BH₃·THF", "Carboxylic acids → alcohols (in presence of esters)"], ["L-Selectride", "Bulky; axial attack-avoiding, gives axial alcohols"]] },
        { id: "mpv", type: "callout", variant: "note", body: "Meerwein–Ponndorf–Verley reduction (Al(OiPr)₃, isopropanol) transfers hydride through a six-membered transition state; it is the reverse of the Oppenauer oxidation." },
      ],
      mcqs: [
        ["EASY", "NaBH₄ reduces", ["aldehydes and ketones", "esters readily", "carboxylic acids", "amides"], "A", "Mild.", "NaBH₄"],
        ["EASY", "LiAlH₄ reduces amides to", ["amines", "alcohols", "aldehydes", "nitriles"], "A", "C=O removed.", "LiAlH₄"],
        ["MEDIUM", "DIBAL-H at −78 °C reduces nitriles to", ["aldehydes after hydrolysis", "primary amines", "carboxylic acids", "alkanes"], "A", "Imine aluminate.", "DIBAL-H"],
        ["MEDIUM", "Reductive amination commonly uses", ["NaBH₃CN", "LiAlH₄", "KMnO₄", "OsO₄"], "A", "Reduces iminium selectively.", "Selectivity"],
        ["HARD", "Borane selectively reduces in the presence of an ester a", ["carboxylic acid", "ketone only", "nitro group", "alkyl halide"], "A", "Electrophilic reductant.", "Selectivity"],
        ["HARD", "L-Selectride reduction of 4-tert-butylcyclohexanone gives mainly the", ["cis (axial OH) alcohol", "trans (equatorial OH) alcohol", "alkane", "alkene"], "A", "Bulky hydride adds equatorially.", "Stereoselectivity"],
      ],
    },
    "Dissolving-metal and low-valent metal reductions": {
      lesson: [
        { id: "dm", type: "text", heading: "Dissolving metals", body: "Alkali metals in liquid ammonia supply solvated electrons. Alkynes give trans-alkenes; arenes undergo Birch reduction to 1,4-cyclohexadienes (an alcohol provides protons); enones give enolates (useful for trapping). The Bouveault–Blanc reduction (Na/EtOH) reduces esters to alcohols; acyloin condensation (Na, aprotic) couples esters." },
        { id: "lv", type: "table", caption: "Other metal reductions", headers: ["System", "Use"], rows: [["Zn(Hg)/HCl", "Clemmensen: C=O → CH₂"], ["Fe or Sn/HCl", "ArNO₂ → ArNH₂"], ["SmI₂", "Ketyl radicals, pinacol coupling, deoxygenation"], ["Low-valent Ti", "McMurry coupling"], ["Mg/Hg", "Pinacol coupling of acetone"]] },
      ],
      mcqs: [
        ["EASY", "Na in liquid NH₃ reduces 2-butyne to", ["trans-2-butene", "cis-2-butene", "butane", "1-butene"], "A", "Radical anion.", "Alkynes"],
        ["EASY", "The Clemmensen reduction uses", ["Zn(Hg) and HCl", "hydrazine and KOH", "LiAlH₄", "H₂/Pd"], "A", "Acidic.", "Clemmensen"],
        ["MEDIUM", "Birch reduction of benzene gives", ["cyclohexa-1,4-diene", "cyclohexa-1,3-diene", "cyclohexene", "cyclohexane"], "A", "Non-conjugated.", "Birch"],
        ["MEDIUM", "Samarium(II) iodide is a", ["one-electron reductant", "two-electron oxidant", "Lewis base", "hydride donor"], "A", "Sm²⁺ → Sm³⁺.", "SmI₂"],
        ["HARD", "Sodium with esters in an aprotic solvent gives", ["α-hydroxy ketones (acyloins)", "alcohols", "ethers", "alkanes"], "A", "Acyloin condensation.", "Esters"],
        ["HARD", "Birch reduction of benzoic acid places the carboxyl group on", ["an sp³ carbon", "a double-bond carbon", "the ring is not reduced", "an exocyclic alkene"], "A", "EWG at sp³.", "Birch"],
      ],
    },
  },

  "Pericyclic Reactions and Photochemistry": {
    "FMO analysis and Woodward–Hoffmann rules": {
      lesson: [
        { id: "fmo", type: "text", heading: "Frontier orbitals", body: "Pericyclic reactions are concerted with cyclic transition states. Allowedness follows from orbital symmetry: in frontier orbital terms, the HOMO of one component must overlap in phase with the LUMO of the other (cycloadditions), or the HOMO's terminal lobes must rotate to bond (electrocyclic). Light promotes an electron, so the excited-state HOMO is the ground-state LUMO and selection rules reverse." },
        { id: "wh", type: "formula", label: "Woodward–Hoffmann generalised rule", expression: "thermally allowed if (4q + 2)s + (4r)a components total odd; photochemical rules are opposite" },
        { id: "tab", type: "table", caption: "Electrocyclic rules", headers: ["π electrons", "Thermal", "Photochemical"], rows: [["4n (4, 8)", "Conrotatory", "Disrotatory"], ["4n + 2 (2, 6)", "Disrotatory", "Conrotatory"]] },
      ],
      mcqs: [
        ["EASY", "Pericyclic reactions proceed through", ["a cyclic concerted transition state", "carbocations", "radicals", "carbanions"], "A", "Definition.", "Concepts"],
        ["EASY", "A thermal 6π electrocyclisation is", ["disrotatory", "conrotatory", "forbidden", "radical"], "A", "4n + 2.", "Rules"],
        ["MEDIUM", "A thermal 4π electrocyclic ring closure is", ["conrotatory", "disrotatory", "forbidden", "stepwise"], "A", "4n.", "Rules"],
        ["MEDIUM", "Under photochemical conditions the selection rules", ["are reversed", "are unchanged", "do not apply", "favour radicals only"], "A", "LUMO becomes HOMO.", "Photochemistry"],
        ["HARD", "The HOMO of butadiene in the ground state is", ["ψ₂", "ψ₁", "ψ₃", "ψ₄"], "A", "Four electrons fill ψ₁, ψ₂.", "FMO"],
        ["HARD", "A [π4s + π2s] cycloaddition has how many suprafacial (4q + 2) components?", ["1, so it is thermally allowed", "2, so it is forbidden", "0", "3"], "A", "Only the 2π component counts.", "Rules"],
      ],
    },
    "Electrocyclic reactions": {
      lesson: [
        { id: "ex", type: "text", heading: "Examples", body: "(2E,4Z,6E)-Octatriene closes thermally (6π disrotatory) to cis-5,6-dimethylcyclohexa-1,3-diene and photochemically (conrotatory) to the trans isomer. cis-3,4-Dimethylcyclobutene opens thermally (4π conrotatory) to (2E,4Z)-hexadiene. Previtamin D formation from 7-dehydrocholesterol is a photochemical 6π ring opening; the Nazarov reaction is a 4π cationic conrotatory closure." },
        { id: "torq", type: "callout", variant: "tip", body: "Draw the termini, decide con- or disrotatory from the rule, then read off whether the substituents end up cis or trans." },
      ],
      mcqs: [
        ["EASY", "Thermal ring opening of cyclobutene to butadiene is", ["conrotatory", "disrotatory", "forbidden", "radical"], "A", "4π.", "Rules"],
        ["EASY", "Vitamin D biosynthesis involves a", ["photochemical 6π electrocyclic ring opening", "Diels–Alder", "Cope rearrangement", "ene reaction"], "A", "UV in skin.", "Examples"],
        ["MEDIUM", "(2E,4Z,6E)-Octatriene thermally gives", ["cis-5,6-dimethylcyclohexa-1,3-diene", "trans-5,6-dimethylcyclohexa-1,3-diene", "a cyclobutene", "no reaction"], "A", "Disrotatory.", "Stereochemistry"],
        ["MEDIUM", "Photochemical closure of the same triene gives the", ["trans product", "cis product", "same product", "cyclobutane"], "A", "Conrotatory.", "Stereochemistry"],
        ["HARD", "cis-3,4-Dimethylcyclobutene opens thermally to", ["(2E,4Z)-hexa-2,4-diene", "(2E,4E)-hexa-2,4-diene", "(2Z,4Z)-hexa-2,4-diene", "1,5-hexadiene"], "A", "Conrotatory.", "Stereochemistry"],
        ["HARD", "The Nazarov cyclisation involves a pentadienyl cation with", ["4π electrons, closing conrotatory", "6π electrons, disrotatory", "2π electrons", "8π electrons"], "A", "Thermal 4π.", "Examples"],
      ],
    },
    "Cycloadditions and the Diels–Alder reaction": {
      lesson: [
        { id: "da", type: "text", heading: "Diels–Alder", body: "A diene in the s-cis conformation reacts with a dienophile in a thermally allowed [4s + 2s] cycloaddition. Normal electron demand: electron-rich diene (HOMO) with electron-poor dienophile (LUMO). The reaction is stereospecific (dienophile geometry retained), prefers the endo adduct (secondary orbital overlap) and gives 'ortho' and 'para' regiochemistry. Lewis acids accelerate it; retro-Diels–Alder occurs at high temperature." },
        { id: "oth", type: "table", caption: "Other cycloadditions", headers: ["Type", "Condition"], rows: [["[2 + 2] of alkenes", "Photochemical (thermally forbidden suprafacially)"], ["Ketene [2 + 2]", "Thermal ([π2s + π2a])"], ["1,3-Dipolar [3 + 2]", "Thermal (azide–alkyne, nitrile oxides, ozone)"], ["Hetero-Diels–Alder", "Thermal, C=O or C=N dienophiles"]] },
      ],
      mcqs: [
        ["EASY", "The Diels–Alder reaction requires the diene in the", ["s-cis conformation", "s-trans conformation", "allene form", "cumulated form"], "A", "Termini close.", "Diels–Alder"],
        ["EASY", "Cyclopentadiene with maleic anhydride gives mainly the", ["endo adduct", "exo adduct", "polymer only", "no reaction"], "A", "Secondary orbital overlap.", "Diels–Alder"],
        ["MEDIUM", "Thermal [2 + 2] cycloaddition of two simple alkenes is", ["symmetry forbidden", "allowed", "very fast", "photochemically forbidden"], "A", "Needs light.", "[2 + 2]"],
        ["MEDIUM", "In a normal-demand Diels–Alder, the dienophile reacts through its", ["LUMO", "HOMO", "SOMO", "core orbitals"], "A", "Electron-poor.", "FMO"],
        ["HARD", "A cis-dienophile gives a cyclohexene with the substituents", ["cis", "trans", "randomly", "on the same carbon"], "A", "Stereospecific.", "Stereochemistry"],
        ["HARD", "Ketenes undergo thermal [2 + 2] cycloadditions because they can react", ["antarafacially through orthogonal π systems", "only photochemically", "by radical chains", "through carbocations"], "A", "[π2s + π2a].", "[2 + 2]"],
      ],
    },
    "Sigmatropic rearrangements: Claisen and Cope": {
      lesson: [
        { id: "def", type: "text", heading: "Sigmatropic shifts", body: "A σ bond migrates across a π system; the order [i,j] counts atoms from each end. [3,3] shifts (Cope, Claisen) go through a chair-like six-membered transition state. Thermal [1,5]-H shifts are suprafacial and fast (cyclopentadienes); [1,3]-H shifts would need antarafacial geometry and are not observed thermally; [1,7]-H shifts are antarafacial thermally (previtamin D → vitamin D)." },
        { id: "tab", type: "table", caption: "[3,3] variants", headers: ["Reaction", "Feature"], rows: [["Cope", "1,5-Hexadiene equilibrium"], ["Oxy-Cope (anionic)", "3-Hydroxy-1,5-diene → δ,ε-unsaturated carbonyl; K alkoxide speeds 10¹⁰–10¹⁷"], ["Claisen", "Allyl vinyl ether → γ,δ-unsaturated carbonyl"], ["Aromatic Claisen", "Allyl aryl ether → o-allylphenol"], ["Ireland–Claisen", "Silyl ketene acetal of allyl ester → acid"], ["Johnson–Claisen", "Orthoester + allylic alcohol → ester"]] },
      ],
      mcqs: [
        ["EASY", "The Cope rearrangement is a", ["[3,3] sigmatropic shift", "[1,5] shift", "[4 + 2] cycloaddition", "6π electrocyclisation"], "A", "1,5-diene.", "Cope"],
        ["EASY", "Allyl phenyl ether on heating gives", ["2-allylphenol", "4-allylphenol only", "phenol and propene", "allylbenzene"], "A", "Aromatic Claisen.", "Claisen"],
        ["MEDIUM", "The Claisen rearrangement of an allyl vinyl ether gives a", ["γ,δ-unsaturated carbonyl compound", "β-hydroxy ketone", "1,3-diene", "cyclohexene"], "A", "[3,3].", "Claisen"],
        ["MEDIUM", "Thermal [1,5]-hydrogen shifts are", ["suprafacial and allowed", "antarafacial only", "forbidden", "photochemical only"], "A", "6-electron.", "H shifts"],
        ["HARD", "The anionic oxy-Cope is dramatically accelerated by", ["a potassium alkoxide (with 18-crown-6)", "strong acid", "light", "radical initiators"], "A", "Weakened C–C.", "Oxy-Cope"],
        ["HARD", "[3,3] sigmatropic shifts generally prefer a", ["chair-like transition state", "boat transition state always", "linear transition state", "planar transition state"], "A", "Stereochemical predictability.", "Stereochemistry"],
      ],
    },
    "Photochemistry of alkenes, arenes and carbonyls": {
      lesson: [
        { id: "basic", type: "text", heading: "Principles", body: "Absorption creates a singlet excited state (S₁) that can fluoresce, undergo intersystem crossing to the triplet (T₁), or react. Grotthuss–Draper law: only absorbed light causes reaction; Stark–Einstein: one photon per molecule in the primary step. Quantum yield Φ = molecules reacted/photons absorbed (chain reactions exceed 1). Benzophenone is a triplet sensitiser." },
        { id: "rx", type: "table", caption: "Typical reactions", headers: ["Chromophore", "Reaction"], rows: [["Alkenes", "cis–trans isomerisation (photostationary state), [2 + 2] dimerisation"], ["Enones", "[2 + 2] with alkenes (de Mayo, cyclobutanes)"], ["Arenes", "ortho, meta, para cycloadditions; benzene → benzvalene/fulvene"], ["Ketones (n→π*)", "Norrish I/II, H-abstraction (benzophenone → benzopinacol)"]] },
      ],
      mcqs: [
        ["EASY", "Quantum yield is defined as", ["molecules reacted per photon absorbed", "photons emitted per second", "energy absorbed per mole", "wavelength per molecule"], "A", "Φ.", "Principles"],
        ["EASY", "Irradiation of benzophenone in isopropanol gives", ["benzopinacol", "benzhydrol only", "benzoic acid", "biphenyl"], "A", "Ketyl radical coupling.", "Carbonyls"],
        ["MEDIUM", "A quantum yield greater than 1 indicates", ["a chain reaction", "fluorescence", "no reaction", "sensitisation only"], "A", "Secondary steps.", "Principles"],
        ["MEDIUM", "Photochemical cis–trans isomerisation reaches a", ["photostationary state", "complete conversion to cis", "thermodynamic equilibrium", "polymer"], "A", "Both absorb.", "Alkenes"],
        ["HARD", "Benzophenone is a good triplet sensitiser because", ["intersystem crossing is nearly quantitative", "it fluoresces strongly", "it has no n→π* transition", "it is ionic"], "A", "Φ_ISC ≈ 1.", "Excited states"],
        ["HARD", "Photochemical [2 + 2] of cyclohexenone with ethylene gives a", ["bicyclo[4.2.0]octanone", "cyclohexanol", "cyclooctenone", "Diels–Alder adduct"], "A", "Cyclobutane fused.", "Enones"],
      ],
    },
    "Norrish reactions and the di-π-methane rearrangement": {
      lesson: [
        { id: "nor", type: "text", heading: "Norrish reactions", body: "Norrish type I: α-cleavage of the excited ketone into acyl and alkyl radicals, followed by decarbonylation or recombination. Norrish type II: intramolecular 1,5-abstraction of a γ-hydrogen through a six-membered transition state, forming a 1,4-biradical that cleaves to an enol (→ ketone) plus alkene, or closes to a cyclobutanol (Yang cyclisation)." },
        { id: "dpm", type: "text", heading: "Di-π-methane rearrangement", body: "Molecules with two π systems on one sp³ carbon (1,4-dienes) rearrange photochemically to vinylcyclopropanes (Zimmerman). β,γ-Unsaturated ketones give the oxa-di-π-methane rearrangement via the triplet, producing cyclopropyl ketones." },
      ],
      mcqs: [
        ["EASY", "Norrish type I involves", ["α-cleavage of the carbonyl compound", "γ-hydrogen abstraction", "cycloaddition", "ionisation"], "A", "Radical pair.", "Norrish"],
        ["EASY", "Norrish type II requires a", ["γ-hydrogen", "α-halogen", "aromatic ring", "carboxylic acid"], "A", "1,5-H transfer.", "Norrish"],
        ["MEDIUM", "Norrish type II of 2-hexanone gives acetone (via its enol) and", ["propene", "ethylene", "butene", "methane"], "A", "Cleave Cα–Cβ.", "Norrish"],
        ["MEDIUM", "The di-π-methane rearrangement gives", ["vinylcyclopropanes", "cyclobutanes", "cyclohexadienes", "alkynes"], "A", "Zimmerman.", "Di-π-methane"],
        ["HARD", "Cyclisation of the Norrish II biradical gives a", ["cyclobutanol (Yang reaction)", "cyclopentanone", "oxetane", "lactone"], "A", "1,4-biradical closure.", "Norrish"],
        ["HARD", "β,γ-Unsaturated ketones undergo the oxa-di-π-methane rearrangement from the", ["triplet state", "singlet state only", "ground state", "cationic state"], "A", "Sensitised.", "Di-π-methane"],
      ],
    },
    "Paternò–Büchi reaction, photo-Curtius and Wolff rearrangements": {
      lesson: [
        { id: "pb", type: "text", heading: "Paternò–Büchi", body: "An excited carbonyl (n,π*) adds to an alkene in a [2 + 2] photocycloaddition to give an oxetane, typically through a 1,4-biradical; e.g. benzophenone + 2-methylpropene." },
        { id: "wc", type: "table", caption: "Photo-rearrangements", headers: ["Reaction", "Change"], rows: [["Wolff rearrangement", "α-Diazoketone → ketene (hν, heat or Ag⁺); trapped by water/alcohols; Arndt–Eistert homologation, ring contraction"], ["Photo-Curtius", "Acyl azide → isocyanate (+ N₂), sometimes via acyl nitrene"], ["Photo-Fries", "Aryl ester → hydroxyaryl ketones (radical pair)"]] },
      ],
      mcqs: [
        ["EASY", "The Paternò–Büchi reaction gives", ["oxetanes", "epoxides", "cyclobutanes", "furans"], "A", "C=O + C=C.", "Paternò–Büchi"],
        ["EASY", "The Wolff rearrangement converts α-diazoketones into", ["ketenes", "nitriles", "amides directly", "alkynes"], "A", "Loss of N₂.", "Wolff"],
        ["MEDIUM", "The Curtius rearrangement of acyl azides gives", ["isocyanates", "nitriles", "amides", "azo compounds"], "A", "N₂ lost.", "Curtius"],
        ["MEDIUM", "Arndt–Eistert homologation relies on the", ["Wolff rearrangement", "Paternò–Büchi reaction", "Norrish I", "Cope rearrangement"], "A", "Ketene + H₂O.", "Wolff"],
        ["HARD", "Photo-Wolff rearrangement of a cyclic α-diazoketone causes", ["ring contraction by one carbon", "ring expansion", "no change in ring size", "ring opening"], "A", "Ketene outside ring.", "Wolff"],
        ["HARD", "In the Paternò–Büchi reaction the reacting carbonyl state is typically", ["n,π*", "π,π* only", "the ground state", "σ,σ*"], "A", "Oxygen-centred radical character.", "Paternò–Büchi"],
      ],
    },
    "Barton nitrite photolysis and Hofmann–Löffler–Freytag reaction": {
      lesson: [
        { id: "bar", type: "text", heading: "Barton nitrite photolysis", body: "An alkyl nitrite (RO–NO) is photolysed to an alkoxy radical and NO. The alkoxy radical abstracts a δ-hydrogen through a six-membered transition state (1,5-H shift); the carbon radical captures NO to give a δ-nitroso alcohol, which tautomerises to an oxime. Barton used it to functionalise the C18 methyl group in steroid synthesis (aldosterone)." },
        { id: "hlf", type: "text", heading: "Hofmann–Löffler–Freytag", body: "An N-haloamine in strong acid is homolysed (heat or light) to an aminium radical, which abstracts a δ-hydrogen; chlorine transfer gives a δ-chloroamine that cyclises with base to a pyrrolidine." },
      ],
      mcqs: [
        ["EASY", "Barton nitrite photolysis generates", ["alkoxy radicals", "carbocations", "carbanions", "carbenes"], "A", "O–N homolysis.", "Barton"],
        ["EASY", "The Hofmann–Löffler–Freytag reaction gives", ["pyrrolidines", "pyridines", "lactones", "epoxides"], "A", "N-heterocycle.", "HLF"],
        ["MEDIUM", "Both reactions rely on hydrogen abstraction from the", ["δ-carbon via a six-membered transition state", "α-carbon", "β-carbon", "solvent"], "A", "1,5-H transfer.", "Mechanism"],
        ["MEDIUM", "The final isolable product of Barton nitrite photolysis is often an", ["oxime", "amine", "ester", "alkene"], "A", "Nitroso tautomerises.", "Barton"],
        ["HARD", "Barton applied nitrite photolysis to synthesise", ["aldosterone acetate", "penicillin", "morphine", "vitamin B12"], "A", "C18 functionalisation.", "Applications"],
        ["HARD", "The HLF reaction starts from an", ["N-haloamine in strong acid", "alkyl nitrite", "acyl azide", "α-diazoketone"], "A", "Aminium radical.", "HLF"],
      ],
    },
  },
};
