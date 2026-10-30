// CY · Types of Organic Reactions and Organic Synthesis topics: lessons and practice MCQs (original content). Keyed by
// subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const CY_SYNTHESIS: Record<string, Record<string, TopicContent>> = {
  "Types of Reactions": {
    "Nucleophilic substitution: SN1 and SN2": {
      lesson: [
        { id: "cmp", type: "table", caption: "SN1 versus SN2", headers: ["Feature", "SN2", "SN1"], rows: [["Rate law", "k[RX][Nu]", "k[RX]"], ["Substrate", "Methyl > 1° > 2° (3° no)", "3° > 2° (allylic, benzylic)"], ["Stereochemistry", "Inversion (backside attack)", "Racemisation (planar cation)"], ["Rearrangement", "No", "Possible"], ["Solvent", "Polar aprotic", "Polar protic"]] },
        { id: "lg", type: "text", heading: "Leaving groups and nucleophiles", body: "Good leaving groups are weak bases: I⁻ > Br⁻ > Cl⁻ ≫ F⁻; sulfonates (OTs, OMs, OTf) are excellent. Steric hindrance slows SN2 dramatically (relative rates CH₃Br ≈ 30, EtBr 1, i-PrBr ≈ 0.03, t-BuBr ≈ 0; neopentyl very slow)." },
      ],
      mcqs: [
        ["EASY", "SN2 reactions occur with", ["inversion of configuration", "retention", "racemisation", "no stereochemical consequence"], "A", "Walden inversion.", "Stereochemistry"],
        ["EASY", "The best leaving group among halides is", ["I⁻", "F⁻", "Cl⁻", "Br⁻"], "A", "Weakest base.", "Leaving groups"],
        ["MEDIUM", "Doubling the nucleophile concentration in an SN1 reaction", ["does not change the rate", "doubles the rate", "halves the rate", "quadruples the rate"], "A", "Rate = k[RX].", "Kinetics"],
        ["MEDIUM", "tert-Butyl bromide in water reacts mainly by", ["SN1", "SN2", "E2 only", "radical substitution"], "A", "Stable cation.", "Substrates"],
        ["HARD", "Neopentyl bromide reacts very slowly by SN2 because of", ["steric hindrance from the adjacent tert-butyl group", "carbocation instability", "a poor leaving group", "resonance"], "A", "β-branching.", "Substrates"],
        ["HARD", "Rearranged products in a substitution suggest", ["a carbocation (SN1) pathway", "a concerted SN2", "a radical chain only", "no reaction"], "A", "Hydride/alkyl shifts.", "Mechanism"],
      ],
    },
    "Aromatic substitution": {
      lesson: [
        { id: "eas", type: "text", heading: "Electrophilic aromatic substitution", body: "An electrophile adds to give an arenium (σ) complex, which loses H⁺. Nitration (NO₂⁺ from HNO₃/H₂SO₄), halogenation (Br₂/FeBr₃), sulfonation (reversible), Friedel–Crafts alkylation (rearrangements, polyalkylation) and acylation (no rearrangement; product deactivated)." },
        { id: "dir", type: "table", caption: "Substituent effects", headers: ["Group", "Effect", "Orientation"], rows: [["–OH, –NH₂, –OR, alkyl", "Activating", "ortho/para"], ["–X (halogens)", "Deactivating", "ortho/para"], ["–NO₂, –CN, –COR, –CF₃, –SO₃H", "Deactivating", "meta"]] },
        { id: "nas", type: "callout", variant: "note", body: "Nucleophilic aromatic substitution needs electron-withdrawing groups ortho/para to the leaving group (addition–elimination through a Meisenheimer complex; F⁻ leaves fastest) or very strong bases via benzyne (elimination–addition)." },
      ],
      mcqs: [
        ["EASY", "The electrophile in aromatic nitration is", ["NO₂⁺", "NO₃⁻", "HNO₂", "NO"], "A", "Nitronium ion.", "EAS"],
        ["EASY", "A nitro group directs incoming electrophiles to the", ["meta position", "ortho/para positions", "ipso position", "side chain"], "A", "Deactivating.", "Directing effects"],
        ["MEDIUM", "Friedel–Crafts acylation avoids polysubstitution because the product is", ["deactivated", "activated", "insoluble", "aromatic only"], "A", "Ketone withdraws.", "Friedel–Crafts"],
        ["MEDIUM", "Halogens on a benzene ring are", ["deactivating but ortho/para directing", "activating and meta directing", "activating and ortho/para", "deactivating and meta"], "A", "Inductive vs resonance.", "Directing effects"],
        ["HARD", "Nucleophilic aromatic substitution by addition–elimination is fastest when the leaving group is", ["F", "I", "Br", "Cl"], "A", "Addition is rate-limiting.", "NAS"],
        ["HARD", "Chlorobenzene with NaNH₂ in liquid NH₃ reacts via", ["benzyne", "a Meisenheimer complex", "a carbocation", "radical chain"], "A", "Elimination–addition.", "NAS"],
      ],
    },
    "Addition to C=C and C=O bonds": {
      lesson: [
        { id: "cc", type: "text", heading: "Additions to alkenes", body: "HX adds with Markovnikov orientation via the more stable carbocation; HBr with peroxides adds anti-Markovnikov by a radical chain. Br₂ adds anti through a bromonium ion. Oxymercuration gives Markovnikov alcohols without rearrangement; hydroboration–oxidation gives anti-Markovnikov, syn addition." },
        { id: "co", type: "text", heading: "Additions to carbonyls", body: "Nucleophiles add to C=O (aldehydes > ketones): Grignard reagents, cyanide (cyanohydrins), alcohols (hemiacetals and acetals), primary amines (imines), secondary amines (enamines), ylides (Wittig). α,β-Unsaturated carbonyls accept hard nucleophiles (RLi) at C=O (1,2) and soft ones (cuprates, enolates) at the β-carbon (1,4, Michael)." },
      ],
      mcqs: [
        ["EASY", "HBr adds to propene (no peroxides) to give mainly", ["2-bromopropane", "1-bromopropane", "1,2-dibromopropane", "propane"], "A", "Markovnikov.", "Alkenes"],
        ["EASY", "Aldehydes are generally more reactive to nucleophiles than ketones because they are", ["less hindered and more electrophilic", "more hindered", "aromatic", "less polar"], "A", "One H substituent.", "Carbonyls"],
        ["MEDIUM", "HBr with peroxides adds to propene to give", ["1-bromopropane", "2-bromopropane", "propanol", "no reaction"], "A", "Radical anti-Markovnikov.", "Alkenes"],
        ["MEDIUM", "A secondary amine with a ketone forms an", ["enamine", "imine", "amide", "oxime"], "A", "No N–H to lose.", "Carbonyls"],
        ["HARD", "A Gilman cuprate adds to cyclohexenone mainly", ["1,4 (conjugate)", "1,2", "to the oxygen", "not at all"], "A", "Soft nucleophile.", "Conjugate addition"],
        ["HARD", "Bromination of cyclohexene gives", ["trans-1,2-dibromocyclohexane", "cis-1,2-dibromocyclohexane", "bromocyclohexane", "1,3-dibromide"], "A", "Bromonium, anti.", "Alkenes"],
      ],
    },
    "Elimination reactions": {
      lesson: [
        { id: "tab", type: "table", caption: "Mechanisms", headers: ["Type", "Features"], rows: [["E1", "Carbocation; Zaitsev product; competes with SN1"], ["E2", "Concerted, anti-periplanar H and LG; strong base"], ["E1cB", "Carbanion first; poor leaving group, acidic β-H (aldol dehydration)"], ["Syn (Ei)", "Cope (amine oxide), ester pyrolysis, Chugaev"]] },
        { id: "reg", type: "text", heading: "Regiochemistry", body: "Small bases (EtO⁻) give the more substituted Zaitsev alkene; bulky bases (t-BuO⁻) and quaternary ammonium (Hofmann) eliminations give the less substituted alkene. In cyclohexanes, E2 needs trans-diaxial H and leaving group." },
      ],
      mcqs: [
        ["EASY", "E2 elimination requires the H and leaving group to be", ["anti-periplanar", "syn-coplanar only", "geminal", "on non-adjacent carbons"], "A", "Orbital overlap.", "E2"],
        ["EASY", "The Zaitsev product is the", ["more substituted alkene", "less substituted alkene", "alkane", "alcohol"], "A", "Thermodynamic.", "Regiochemistry"],
        ["MEDIUM", "2-Bromobutane with potassium tert-butoxide gives mainly", ["1-butene", "trans-2-butene", "cis-2-butene", "butane"], "A", "Bulky base, Hofmann.", "Regiochemistry"],
        ["MEDIUM", "Dehydration of an aldol under basic conditions proceeds by", ["E1cB", "E2 only", "E1", "SN1"], "A", "Enolate intermediate.", "E1cB"],
        ["HARD", "The Cope elimination of an amine oxide proceeds", ["syn, through a cyclic transition state", "anti", "via a carbocation", "via a carbanion"], "A", "Ei.", "Syn eliminations"],
        ["HARD", "In menthyl chloride, E2 gives only the less substituted alkene because", ["only that β-H can be trans-diaxial to Cl", "the base is bulky", "carbocations rearrange", "it is E1"], "A", "Conformational requirement.", "E2"],
      ],
    },
    "Reactive intermediates": {
      lesson: [
        { id: "tab", type: "table", caption: "Intermediates", headers: ["Species", "Structure and stability"], rows: [["Carbocation", "sp², planar; 3° > 2° > 1°; allylic/benzylic stabilised; rearranges"], ["Carbanion", "Pyramidal; stabilised by electron-withdrawing groups"], ["Radical", "Near planar; 3° > 2° > 1°; allylic/benzylic"], ["Carbene", "Singlet (stereospecific cyclopropanation) or triplet"], ["Nitrene", "Formed in Curtius/Hofmann-type processes"], ["Aryne (benzyne)", "Strained triple bond; trapped by furan"]] },
        { id: "gen", type: "text", heading: "Generation", body: "Dichlorocarbene forms from CHCl₃ and base; Simmons–Smith (CH₂I₂/Zn–Cu) delivers a carbenoid; diazomethane photolysis gives CH₂. Benzyne forms from aryl halides with NaNH₂ or from anthranilic acid by diazotisation." },
      ],
      mcqs: [
        ["EASY", "The most stable carbocation among these is", ["tertiary", "secondary", "primary", "methyl"], "A", "Hyperconjugation.", "Carbocations"],
        ["EASY", "Dichlorocarbene is generated from", ["chloroform and strong base", "CCl₄ and light only", "CH₂Cl₂ and acid", "HCl and Zn"], "A", "α-elimination.", "Carbenes"],
        ["MEDIUM", "Singlet carbenes add to cis-alkenes to give", ["cis-cyclopropanes (stereospecific)", "mixtures", "trans products", "no addition"], "A", "Concerted.", "Carbenes"],
        ["MEDIUM", "A carbanion is stabilised by an adjacent", ["carbonyl group", "alkyl group", "hydrogen", "nothing"], "A", "Resonance.", "Carbanions"],
        ["HARD", "The Simmons–Smith reagent is", ["CH₂I₂ with Zn–Cu", "CHCl₃ with NaOH", "CH₂N₂ with light only", "CH₃Li"], "A", "Carbenoid.", "Carbenes"],
        ["HARD", "Benzyne is commonly trapped by", ["furan in a Diels–Alder reaction", "water", "oxygen", "hexane"], "A", "Diene trap.", "Arynes"],
      ],
    },
    "Molecular rearrangements": {
      lesson: [
        { id: "tab", type: "table", caption: "Rearrangements", headers: ["Name", "Change"], rows: [["Wagner–Meerwein", "Carbocation alkyl/hydride shift"], ["Pinacol", "1,2-diol → ketone (pinacol → pinacolone)"], ["Beckmann", "Oxime → amide (group anti to OH migrates); cyclohexanone oxime → caprolactam"], ["Hofmann", "Amide → amine with one carbon fewer (isocyanate)"], ["Curtius, Lossen, Schmidt", "Via isocyanates"], ["Baeyer–Villiger", "Ketone → ester; migration 3° > 2° ≈ aryl > 1° > CH₃"], ["Favorskii", "α-Haloketone → acid derivative (ring contraction)"], ["Benzilic acid", "Benzil → benzilic acid"]] },
      ],
      mcqs: [
        ["EASY", "The Hofmann rearrangement converts amides into", ["amines with one carbon fewer", "nitriles", "esters", "alcohols"], "A", "Isocyanate.", "Hofmann"],
        ["EASY", "The Beckmann rearrangement converts oximes into", ["amides", "amines", "ketones", "nitro compounds"], "A", "Acid catalysed.", "Beckmann"],
        ["MEDIUM", "Pinacol rearrangement of 2,3-dimethylbutane-2,3-diol gives", ["3,3-dimethylbutan-2-one", "2,3-dimethylbut-2-ene", "acetone", "tert-butanol"], "A", "Methyl shift.", "Pinacol"],
        ["MEDIUM", "Nylon-6 monomer caprolactam is made by Beckmann rearrangement of", ["cyclohexanone oxime", "cyclopentanone oxime", "benzamide", "adipic acid"], "A", "Industrial.", "Beckmann"],
        ["HARD", "In Baeyer–Villiger oxidation of tert-butyl methyl ketone, the group that migrates is", ["tert-butyl", "methyl", "neither", "both equally"], "A", "Migratory aptitude.", "Baeyer–Villiger"],
        ["HARD", "Favorskii rearrangement of 2-chlorocyclohexanone with alkoxide gives", ["a cyclopentanecarboxylate ester", "cycloheptanone", "phenol", "cyclohexene"], "A", "Ring contraction.", "Favorskii"],
      ],
    },
    "Radical decarboxylation and deoxygenation: Barton, Barton–McCombie and Hunsdiecker": {
      lesson: [
        { id: "tab", type: "table", caption: "Radical reactions", headers: ["Reaction", "Transformation"], rows: [["Barton decarboxylation", "Thiohydroxamate (Barton) ester → R• + CO₂ → R–H (Bu₃SnH) or R–X"], ["Barton–McCombie deoxygenation", "Alcohol → xanthate/thiocarbonyl → R–H with Bu₃SnH/AIBN"], ["Hunsdiecker", "Silver carboxylate + Br₂ → R–Br + CO₂ (one carbon fewer)"]] },
        { id: "chain", type: "text", heading: "Chain mechanism", body: "AIBN initiates; tributyltin radicals attack sulfur, releasing alkyl radicals that abstract H from Bu₃SnH, regenerating the chain carrier. Kochi's variant of the Hunsdiecker uses Pb(OAc)₄ and LiCl." },
      ],
      mcqs: [
        ["EASY", "The Hunsdiecker reaction converts silver carboxylates into", ["alkyl halides with one carbon fewer", "ketones", "alcohols", "esters"], "A", "Decarboxylative bromination.", "Hunsdiecker"],
        ["EASY", "A common radical initiator is", ["AIBN", "LDA", "DMSO", "TBAF"], "A", "Azo initiator.", "Chain"],
        ["MEDIUM", "Barton–McCombie deoxygenation replaces an alcohol OH with", ["H", "Br", "OTs", "CN"], "A", "Via thiocarbonyl.", "Barton–McCombie"],
        ["MEDIUM", "In tin hydride chains, the hydrogen donor is", ["Bu₃SnH", "AIBN", "Br₂", "Ag⁺"], "A", "Weak Sn–H bond.", "Chain"],
        ["HARD", "Silver butanoate with Br₂ gives", ["1-bromopropane", "1-bromobutane", "2-bromobutane", "butanoyl bromide"], "A", "Loses CO₂.", "Hunsdiecker"],
        ["HARD", "Barton decarboxylation proceeds through", ["alkyl radicals formed after CO₂ loss", "carbocations", "carbanions", "carbenes"], "A", "Radical.", "Barton"],
      ],
    },
  },

  "Organic Synthesis": {
    "Alkenes and alkynes": {
      lesson: [
        { id: "prep", type: "text", heading: "Preparation", body: "Alkenes come from eliminations and the Wittig reaction; alkynes from double dehydrohalogenation. Lindlar hydrogenation (Pd/CaCO₃, quinoline) gives cis-alkenes; Na in liquid NH₃ gives trans-alkenes." },
        { id: "rx", type: "text", heading: "Alkyne chemistry", body: "Terminal alkynes are acidic (pKa ≈ 25); their acetylide anions alkylate primary halides. Hydration with HgSO₄/H₂SO₄ gives methyl ketones (Markovnikov); hydroboration–oxidation of terminal alkynes gives aldehydes. Ozonolysis cleaves C=C into carbonyls." },
        { id: "dbe", type: "formula", label: "Degree of unsaturation", expression: "DBE = C − H/2 + N/2 + 1 (halogens count as H)" },
      ],
      mcqs: [
        ["EASY", "Lindlar's catalyst reduces alkynes to", ["cis-alkenes", "trans-alkenes", "alkanes", "alcohols"], "A", "Poisoned Pd.", "Reductions"],
        ["EASY", "Na in liquid NH₃ reduces alkynes to", ["trans-alkenes", "cis-alkenes", "alkanes", "aldehydes"], "A", "Dissolving metal.", "Reductions"],
        ["MEDIUM", "HgSO₄/H₂SO₄ hydration of 1-butyne gives", ["butan-2-one", "butanal", "butan-1-ol", "but-1-ene"], "A", "Markovnikov.", "Alkynes"],
        ["MEDIUM", "Hydroboration–oxidation of 1-butyne gives", ["butanal", "butan-2-one", "butanoic acid", "butane"], "A", "Anti-Markovnikov.", "Alkynes"],
        ["HARD", "C₆H₁₀ has a degree of unsaturation of", ["2", "1", "3", "4"], "A", "6 − 5 + 1.", "DBE"],
        ["HARD", "Terminal alkynes can be alkylated after deprotonation because their pKa is about", ["25", "50", "10", "4"], "A", "sp C–H.", "Alkynes"],
      ],
    },
    Arenes: {
      lesson: [
        { id: "side", type: "text", heading: "Side-chain chemistry", body: "Hot KMnO₄ oxidises alkylbenzenes with at least one benzylic H to benzoic acids (tert-butylbenzene resists). NBS brominates benzylic positions. Friedel–Crafts acylation followed by Clemmensen or Wolff–Kishner reduction gives n-alkylbenzenes without rearrangement." },
        { id: "birch", type: "text", heading: "Birch reduction and diazonium salts", body: "Na/NH₃/ROH reduces arenes to 1,4-cyclohexadienes: electron-donating groups end up on a double-bond carbon (anisole → 1-methoxycyclohexa-1,4-diene); electron-withdrawing groups on an sp³ carbon. Arenediazonium salts (from ArNH₂ + HNO₂ at 0–5 °C) give ArCl, ArBr, ArCN (Sandmeyer), ArF (Balz–Schiemann), ArI (KI), ArH (H₃PO₂) and azo dyes." },
      ],
      mcqs: [
        ["EASY", "Toluene with hot KMnO₄ gives", ["benzoic acid", "benzaldehyde", "phenol", "no reaction"], "A", "Side-chain oxidation.", "Side chains"],
        ["EASY", "The Sandmeyer reaction converts ArN₂⁺ to ArCl using", ["CuCl", "KI", "HBF₄", "H₃PO₂"], "A", "Copper(I).", "Diazonium"],
        ["MEDIUM", "tert-Butylbenzene with hot KMnO₄", ["does not oxidise (no benzylic H)", "gives benzoic acid", "gives phenol", "gives acetone"], "A", "Needs benzylic H.", "Side chains"],
        ["MEDIUM", "Aryl fluorides are made from diazonium salts by the", ["Balz–Schiemann reaction", "Sandmeyer reaction", "Gattermann–Koch reaction", "Hunsdiecker reaction"], "A", "ArN₂⁺BF₄⁻ heating.", "Diazonium"],
        ["HARD", "Birch reduction of anisole gives", ["1-methoxycyclohexa-1,4-diene", "3-methoxycyclohexa-1,4-diene", "methoxycyclohexane", "phenol"], "A", "EDG on the double bond.", "Birch"],
        ["HARD", "n-Propylbenzene is best made from benzene by", ["propanoyl chloride/AlCl₃ then Clemmensen reduction", "1-chloropropane/AlCl₃", "propene/H⁺", "Grignard reagent"], "A", "Avoids rearrangement.", "Friedel–Crafts"],
      ],
    },
    "Alcohols and phenols": {
      lesson: [
        { id: "alc", type: "text", heading: "Alcohols", body: "Grignard addition gives 1° alcohols from formaldehyde, 2° from other aldehydes, 3° from ketones and from esters (two equivalents). Alcohols become halides with SOCl₂ or PBr₃, tosylates with TsCl, and are inverted via the Mitsunobu reaction. Williamson ether synthesis needs a primary halide (SN2)." },
        { id: "phe", type: "text", heading: "Phenols", body: "Phenols (pKa ≈ 10) are activated toward electrophiles. Kolbe–Schmitt carboxylation gives salicylic acid; Reimer–Tiemann (CHCl₃/NaOH, via dichlorocarbene) gives salicylaldehyde; Fries rearrangement converts aryl esters to hydroxyaryl ketones. Ethers are cleaved by HI." },
      ],
      mcqs: [
        ["EASY", "A Grignard reagent with formaldehyde gives a", ["primary alcohol", "secondary alcohol", "tertiary alcohol", "ketone"], "A", "One carbon added.", "Grignard"],
        ["EASY", "The Reimer–Tiemann reaction of phenol gives", ["salicylaldehyde", "salicylic acid", "benzoquinone", "anisole"], "A", "Dichlorocarbene.", "Phenols"],
        ["MEDIUM", "A Grignard reagent with an ester (excess) gives a", ["tertiary alcohol", "ketone only", "primary alcohol", "carboxylic acid"], "A", "Double addition.", "Grignard"],
        ["MEDIUM", "The Mitsunobu reaction converts a secondary alcohol to an ester with", ["inversion of configuration", "retention", "racemisation", "elimination"], "A", "SN2 on activated oxygen.", "Alcohols"],
        ["HARD", "Williamson synthesis of tert-butyl methyl ether should use", ["potassium tert-butoxide and methyl iodide", "sodium methoxide and tert-butyl bromide", "tert-butanol and methanol with acid only", "methane and tert-butyl peroxide"], "A", "Avoid E2 on 3° halide.", "Ethers"],
        ["HARD", "Kolbe–Schmitt carboxylation of sodium phenoxide gives", ["salicylic acid", "benzoic acid", "phenyl formate", "catechol"], "A", "CO₂ under pressure.", "Phenols"],
      ],
    },
    "Aldehydes and ketones": {
      lesson: [
        { id: "rx", type: "table", caption: "Key reactions", headers: ["Reaction", "Outcome"], rows: [["Aldol", "β-Hydroxy carbonyl / enone"], ["Cannizzaro", "Non-enolisable aldehyde → alcohol + carboxylate"], ["Haloform", "Methyl ketone + I₂/NaOH → CHI₃ + carboxylate"], ["Wittig", "C=O → C=C"], ["Clemmensen / Wolff–Kishner", "C=O → CH₂ (acid / base)"], ["Reductive amination", "C=O + amine → amine"], ["Acetal formation", "Protection, stable to base"]] },
        { id: "test", type: "callout", variant: "note", body: "Tollens' and Fehling's reagents oxidise aldehydes, distinguishing them from ketones. Crossed aldol reactions between two enolisable aldehydes give up to four products." },
      ],
      mcqs: [
        ["EASY", "The iodoform test is positive for", ["methyl ketones", "all aldehydes", "tertiary alcohols", "carboxylic acids"], "A", "CH₃CO– group.", "Tests"],
        ["EASY", "Tollens' reagent distinguishes", ["aldehydes from ketones", "alkenes from alkanes", "acids from esters", "phenols from alcohols"], "A", "Silver mirror.", "Tests"],
        ["MEDIUM", "Benzaldehyde with concentrated NaOH undergoes", ["Cannizzaro reaction", "aldol condensation", "haloform reaction", "Wittig reaction"], "A", "No α-H.", "Cannizzaro"],
        ["MEDIUM", "Wolff–Kishner reduction converts C=O to CH₂ under", ["basic conditions (hydrazine, KOH)", "acidic conditions (Zn/Hg, HCl)", "neutral hydrogenation", "oxidising conditions"], "A", "Hydrazone.", "Reductions"],
        ["HARD", "A crossed aldol between two different enolisable aldehydes can give products numbering up to", ["4", "2", "1", "8"], "A", "Two enolates × two electrophiles.", "Aldol"],
        ["HARD", "Acetone with I₂/NaOH gives iodoform and", ["acetate", "formate", "ethanol", "propanoate"], "A", "Haloform cleavage.", "Haloform"],
      ],
    },
    "Carboxylic acids and their derivatives": {
      lesson: [
        { id: "ord", type: "text", heading: "Reactivity", body: "Acyl derivatives react by nucleophilic acyl substitution through a tetrahedral intermediate; reactivity: acyl chloride > anhydride > thioester > ester > amide > carboxylate. Fischer esterification is an equilibrium (K ≈ 4); saponification is irreversible. DIBAL-H reduces esters to aldehydes at −78 °C." },
        { id: "cc", type: "table", caption: "C–C bond forming reactions", headers: ["Reaction", "Product"], rows: [["Claisen condensation", "β-Keto ester"], ["Dieckmann condensation", "Cyclic β-keto ester (1,6-diester → 5-ring)"], ["Malonic ester synthesis", "Substituted acetic acids"], ["Hell–Volhard–Zelinsky", "α-Bromo acid"], ["Arndt–Eistert", "Homologated acid (+1 CH₂)"]] },
      ],
      mcqs: [
        ["EASY", "The most reactive carboxylic acid derivative is the", ["acyl chloride", "amide", "ester", "anhydride"], "A", "Best leaving group.", "Reactivity"],
        ["EASY", "Saponification of an ester gives", ["a carboxylate salt and alcohol", "an aldehyde", "a ketone", "an amide"], "A", "Base hydrolysis.", "Hydrolysis"],
        ["MEDIUM", "DIBAL-H at −78 °C reduces esters to", ["aldehydes", "primary alcohols", "alkanes", "ethers"], "A", "Stable hemiacetal aluminate.", "Reductions"],
        ["MEDIUM", "Dieckmann condensation of diethyl adipate gives a ring of size", ["5", "6", "4", "7"], "A", "1,6-diester.", "Condensations"],
        ["HARD", "With K = 4, Fischer esterification of equimolar acid and alcohol reaches conversion of", ["67%", "50%", "80%", "97%"], "A", "x²/(1 − x)² = 4.", "Fischer"],
        ["HARD", "Using a 10-fold excess of alcohol (K = 4) raises acid conversion to about", ["97%", "80%", "67%", "100%"], "A", "Solve x²/[(1 − x)(10 − x)] = 4.", "Fischer"],
      ],
    },
    "Halides, nitro compounds and amines": {
      lesson: [
        { id: "no2", type: "text", heading: "Nitro compounds", body: "Nitroarenes are reduced to anilines by Sn/HCl, Fe/HCl or H₂/Pd, and to hydroxylamines by Zn/NH₄Cl. Nitroalkanes have acidic α-H (pKa ≈ 10) and undergo the Henry reaction; the Nef reaction converts nitronates into carbonyls." },
        { id: "am", type: "table", caption: "Amines", headers: ["Topic", "Detail"], rows: [["Gabriel synthesis", "Phthalimide → pure primary amines"], ["Reductive amination", "Carbonyl + amine + NaBH₃CN"], ["Hofmann elimination", "Exhaustive methylation, least substituted alkene"], ["Hinsberg test", "1°: sulfonamide soluble in alkali; 2°: insoluble; 3°: no reaction"], ["Carbylamine test", "1° amines + CHCl₃/KOH → foul-smelling isocyanide"]] },
      ],
      mcqs: [
        ["EASY", "Nitrobenzene with Sn/HCl gives", ["aniline", "phenol", "benzoic acid", "azobenzene only"], "A", "Six-electron reduction.", "Nitro"],
        ["EASY", "Gabriel synthesis produces", ["primary amines", "secondary amines", "tertiary amines", "amides only"], "A", "No over-alkylation.", "Amines"],
        ["MEDIUM", "In the Hinsberg test, a secondary amine gives a sulfonamide that is", ["insoluble in alkali", "soluble in alkali", "no reaction", "coloured"], "A", "No N–H left.", "Tests"],
        ["MEDIUM", "The carbylamine test is positive for", ["primary amines", "secondary amines", "tertiary amines", "amides"], "A", "Isocyanide.", "Tests"],
        ["HARD", "Nitroarenes reduced with Zn/NH₄Cl give", ["N-arylhydroxylamines", "anilines", "azo compounds", "nitroso compounds only"], "A", "Mild reduction.", "Nitro"],
        ["HARD", "The Nef reaction converts nitronate salts into", ["aldehydes or ketones", "amines", "nitriles", "alkenes"], "A", "Acid hydrolysis.", "Nitro"],
      ],
    },
    "Main-group reagents: Mg, Li, Cu, B, Zn, P, S, Sn and Si": {
      lesson: [
        { id: "tab", type: "table", caption: "Reagents", headers: ["Element", "Reagents and uses"], rows: [["Mg, Li", "Grignard and organolithium additions (1,2); strong bases"], ["Cu", "Gilman cuprates: 1,4-addition, coupling with halides, acid chlorides → ketones"], ["B", "Hydroboration; boronic acids in Suzuki coupling"], ["Zn", "Reformatsky (β-hydroxy esters), Simmons–Smith, Negishi"], ["P", "Wittig (unstabilised → Z, stabilised → E), Horner–Wadsworth–Emmons (E)"], ["S", "Corey–Chaykovsky: sulfonium ylide → epoxide; sulfoxonium + enone → cyclopropane"], ["Sn", "Stille coupling, Bu₃SnH radical chemistry"], ["Si", "Silyl protecting groups, Peterson olefination, Hosomi–Sakurai allylation"]] },
      ],
      mcqs: [
        ["EASY", "Organocuprates add to α,β-unsaturated ketones", ["1,4 (conjugate)", "1,2", "at oxygen", "not at all"], "A", "Soft.", "Copper"],
        ["EASY", "The Reformatsky reaction uses", ["zinc and an α-bromo ester", "magnesium", "lithium", "tin hydride"], "A", "Zinc enolate.", "Zinc"],
        ["MEDIUM", "Unstabilised Wittig ylides give mainly", ["Z-alkenes", "E-alkenes", "alkanes", "epoxides"], "A", "Kinetic oxaphosphetane.", "Phosphorus"],
        ["MEDIUM", "Dimethylsulfonium methylide reacts with ketones to give", ["epoxides", "cyclopropanes", "alkenes", "alcohols only"], "A", "Corey–Chaykovsky.", "Sulfur"],
        ["HARD", "The Horner–Wadsworth–Emmons reaction typically gives", ["E-alkenes", "Z-alkenes", "alkynes", "aldehydes"], "A", "Stabilised phosphonate.", "Phosphorus"],
        ["HARD", "Dimethylsulfoxonium methylide with an enone gives", ["a cyclopropane", "an epoxide", "an alcohol", "a lactone"], "A", "Conjugate addition then closure.", "Sulfur"],
      ],
    },
    "Palladium-catalysed cross-coupling reactions": {
      lesson: [
        { id: "cyc", type: "text", heading: "Catalytic cycle", body: "Pd(0) undergoes oxidative addition into Ar–X (I > OTf ≈ Br ≫ Cl), transmetallation with an organometallic partner, and reductive elimination to form the C–C bond, regenerating Pd(0). The Heck reaction instead uses alkene insertion and β-hydride elimination. Heck, Negishi and Suzuki shared the 2010 Nobel Prize." },
        { id: "tab", type: "table", caption: "Couplings", headers: ["Reaction", "Nucleophilic partner"], rows: [["Suzuki", "Boronic acids/esters (base)"], ["Stille", "Organostannanes"], ["Negishi", "Organozinc"], ["Kumada", "Grignard (Ni or Pd)"], ["Hiyama", "Organosilanes (fluoride activation)"], ["Sonogashira", "Terminal alkyne with CuI"], ["Heck", "Alkene (no transmetallation)"], ["Tsuji–Trost", "Nucleophile attacking π-allyl Pd"]] },
      ],
      mcqs: [
        ["EASY", "The Suzuki reaction couples aryl halides with", ["boronic acids", "stannanes", "Grignard reagents", "alkenes"], "A", "Organoboron.", "Couplings"],
        ["EASY", "The Sonogashira reaction forms a bond between an aryl halide and a", ["terminal alkyne", "alkene", "boronic acid", "silane"], "A", "Cu co-catalyst.", "Couplings"],
        ["MEDIUM", "The first step of a Pd cross-coupling cycle is", ["oxidative addition", "reductive elimination", "transmetallation", "β-hydride elimination"], "A", "Pd(0) into Ar–X.", "Mechanism"],
        ["MEDIUM", "The Heck reaction differs from Suzuki in having no", ["transmetallation step", "palladium", "oxidative addition", "base"], "A", "Insertion instead.", "Mechanism"],
        ["HARD", "Aryl halide reactivity in oxidative addition follows", ["I > Br > Cl", "Cl > Br > I", "Br > I > Cl", "all equal"], "A", "Bond strength.", "Mechanism"],
        ["HARD", "Organosilanes in the Hiyama coupling are activated by", ["fluoride", "copper iodide", "zinc", "light"], "A", "Pentacoordinate silicate.", "Couplings"],
      ],
    },
    "Olefin metathesis, McMurry coupling and Buchwald–Hartwig amination": {
      lesson: [
        { id: "met", type: "text", heading: "Olefin metathesis", body: "Grubbs (Ru) and Schrock (Mo) carbenes exchange alkene partners via metallacyclobutanes. Ring-closing metathesis (RCM) of terminal dienes releases ethylene, which drives the reaction: hepta-1,6-diene gives cyclopentene, octa-1,7-diene gives cyclohexene. Cross metathesis and ring-opening metathesis polymerisation (ROMP) are related." },
        { id: "mm", type: "text", heading: "McMurry and Buchwald–Hartwig", body: "Low-valent titanium (TiCl₃/LiAlH₄ or TiCl₄/Zn) reductively couples two carbonyls to an alkene via a pinacolate (acetone → tetramethylethylene). Buchwald–Hartwig amination couples aryl halides with amines using Pd, bulky phosphines and strong base (NaOtBu)." },
      ],
      mcqs: [
        ["EASY", "Ring-closing metathesis of a terminal diene releases", ["ethylene", "hydrogen", "CO", "water"], "A", "Entropic driving force.", "Metathesis"],
        ["EASY", "Buchwald–Hartwig amination forms", ["C–N bonds", "C–C bonds", "C–O bonds only", "N–N bonds"], "A", "Aryl amines.", "Buchwald–Hartwig"],
        ["MEDIUM", "McMurry coupling of acetone gives", ["2,3-dimethylbut-2-ene", "propene", "pinacolone", "acetone dimer alcohol only"], "A", "Two C=O → C=C.", "McMurry"],
        ["MEDIUM", "Metathesis proceeds through a", ["metallacyclobutane", "π-allyl complex", "carbocation", "radical pair"], "A", "Chauvin.", "Metathesis"],
        ["HARD", "RCM of octa-1,7-diene gives", ["cyclohexene", "cyclopentene", "cyclooctene", "cycloheptene"], "A", "8 − 2 carbons in ring.", "Metathesis"],
        ["HARD", "McMurry reagents are based on", ["low-valent titanium", "palladium(0)", "ruthenium carbenes", "copper(I)"], "A", "TiCl₃/LiAlH₄.", "McMurry"],
      ],
    },
    "Named reactions: Baylis–Hillman, Henry, Ritter, Sakurai, Tebbe, Pauson–Khand and Nazarov": {
      lesson: [
        { id: "tab", type: "table", caption: "Reactions", headers: ["Reaction", "Transformation"], rows: [["Baylis–Hillman", "Activated alkene + aldehyde (DABCO) → α-methylene-β-hydroxy carbonyl"], ["Henry (nitroaldol)", "Nitroalkane + aldehyde → β-nitro alcohol"], ["Ritter", "Nitrile + carbocation (from alcohol/alkene + acid) → amide"], ["Hosomi–Sakurai", "Allylsilane + carbonyl (Lewis acid) → homoallylic alcohol"], ["Tebbe olefination", "Ti methylidene converts C=O (even esters) to C=CH₂"], ["Pauson–Khand", "Alkyne + alkene + CO (Co₂(CO)₈) → cyclopentenone"], ["Nazarov cyclisation", "Divinyl ketone + acid → cyclopentenone (4π conrotatory)"]] },
      ],
      mcqs: [
        ["EASY", "The Henry reaction is also called the", ["nitroaldol reaction", "nitro-Mannich", "Michael reaction", "Cannizzaro reaction"], "A", "Nitroalkane + aldehyde.", "Henry"],
        ["EASY", "The Pauson–Khand reaction gives", ["cyclopentenones", "cyclohexenones", "lactams", "furans"], "A", "[2 + 2 + 1].", "Pauson–Khand"],
        ["MEDIUM", "The Baylis–Hillman reaction is catalysed by", ["DABCO", "Pd(0)", "AlCl₃", "LDA"], "A", "Tertiary amine.", "Baylis–Hillman"],
        ["MEDIUM", "The Ritter reaction forms", ["amides from nitriles and carbocations", "esters", "nitro compounds", "alkenes"], "A", "Nitrilium ion.", "Ritter"],
        ["HARD", "The Nazarov cyclisation is a", ["4π conrotatory electrocyclisation", "6π disrotatory electrocyclisation", "[4 + 2] cycloaddition", "radical cyclisation"], "A", "Pentadienyl cation.", "Nazarov"],
        ["HARD", "Unlike Wittig reagents, the Tebbe reagent can methylenate", ["esters", "only aldehydes", "only alkenes", "amines"], "A", "Ti alkylidene.", "Tebbe"],
      ],
    },
    "Retrosynthesis, disconnections and synthons": {
      lesson: [
        { id: "con", type: "text", heading: "Concepts", body: "Retrosynthesis works backwards from the target by disconnections (imagined bond cleavages) to synthons — idealised charged fragments — and their real synthetic equivalents (e.g. the 'CH₃CO⁻' synthon via a dithiane). Functional group interconversion (FGI) prepares bonds for disconnection." },
        { id: "pat", type: "table", caption: "Patterns", headers: ["Target feature", "Disconnection"], rows: [["1,3-Dioxygenated", "Aldol / Claisen"], ["1,5-Dicarbonyl", "Michael addition"], ["Cyclohexenone", "Robinson annulation"], ["Cyclohexene", "Diels–Alder"], ["1,2-Difunctional", "Umpolung or epoxide opening"]] },
        { id: "y", type: "formula", label: "Overall yield", expression: "linear sequence: Πyields;  convergent routes shorten the longest linear sequence and raise overall yield" },
      ],
      mcqs: [
        ["EASY", "An idealised fragment produced by a disconnection is a", ["synthon", "reagent", "catalyst", "protecting group"], "A", "Definition.", "Concepts"],
        ["EASY", "A cyclohexene ring suggests a disconnection by", ["Diels–Alder", "aldol", "Wittig", "Grignard"], "A", "[4 + 2].", "Patterns"],
        ["MEDIUM", "A 1,5-dicarbonyl compound is best disconnected by a", ["Michael addition", "Diels–Alder", "Claisen rearrangement", "Wittig"], "A", "Conjugate addition.", "Patterns"],
        ["MEDIUM", "A cyclohexenone fused to a ring suggests", ["Robinson annulation", "Birch reduction", "Hofmann elimination", "ozonolysis"], "A", "Michael + aldol.", "Patterns"],
        ["HARD", "A 10-step linear synthesis at 90% per step gives an overall yield of about", ["35%", "90%", "59%", "10%"], "A", "0.9¹⁰.", "Yields"],
        ["HARD", "A convergent route whose longest branch has 6 steps at 90% gives about", ["53%", "35%", "90%", "66%"], "A", "0.9⁶.", "Yields"],
      ],
    },
    "Atom economy, green chemistry and umpolung": {
      lesson: [
        { id: "ae", type: "formula", label: "Metrics", expression: "atom economy = M(product)/ΣM(reactants) × 100;  E-factor = mass of waste/mass of product" },
        { id: "gc", type: "text", heading: "Green chemistry", body: "Anastas and Warner's twelve principles favour preventing waste, high atom economy (additions and Diels–Alder ≈ 100%; Wittig poor because of Ph₃PO), catalysis over stoichiometric reagents, safer solvents and renewable feedstocks." },
        { id: "um", type: "text", heading: "Umpolung", body: "Umpolung reverses normal polarity: 1,3-dithianes (Corey–Seebach) are acyl anion equivalents after deprotonation; cyanide-catalysed benzoin condensation and nitroalkane anions are other examples." },
      ],
      mcqs: [
        ["EASY", "A Diels–Alder reaction has an atom economy of", ["100%", "50%", "about 25%", "0%"], "A", "All atoms incorporated.", "Atom economy"],
        ["EASY", "The E-factor measures", ["waste per mass of product", "energy use", "yield", "reaction rate"], "A", "Sheldon.", "Metrics"],
        ["MEDIUM", "A 1,3-dithiane deprotonated with BuLi serves as an", ["acyl anion equivalent", "electrophile", "oxidant", "protecting group for amines"], "A", "Corey–Seebach.", "Umpolung"],
        ["MEDIUM", "The Wittig reaction has poor atom economy mainly because of", ["triphenylphosphine oxide by-product", "loss of CO₂", "water formation", "catalyst cost"], "A", "M = 278.", "Atom economy"],
        ["HARD", "Making ethyl acetate (88) from acetic acid (60) and ethanol (46) has an atom economy of about", ["83%", "100%", "57%", "45%"], "A", "88/106.", "Atom economy"],
        ["HARD", "A process making 2 kg of product with 10 kg of waste has an E-factor of", ["5", "0.2", "12", "20"], "A", "10/2.", "Metrics"],
      ],
    },
    "Chemo-, regio- and stereoselectivity": {
      lesson: [
        { id: "def", type: "table", caption: "Kinds of selectivity", headers: ["Selectivity", "Example"], rows: [["Chemoselectivity", "NaBH₄ reduces a ketone but not an ester; LiAlH₄ reduces both"], ["Regioselectivity", "Markovnikov vs anti-Markovnikov hydration; 1,2 vs 1,4 addition"], ["Diastereoselectivity", "Felkin–Anh addition, cyclohexanone reductions"], ["Enantioselectivity", "Chiral catalysts (Sharpless, Noyori)"]] },
        { id: "luche", type: "callout", variant: "note", body: "Luche conditions (NaBH₄/CeCl₃ in methanol) reduce enones 1,2 to allylic alcohols, whereas NaBH₄ alone can give conjugate reduction." },
      ],
      mcqs: [
        ["EASY", "Reducing a ketone in the presence of an ester with NaBH₄ shows", ["chemoselectivity", "regioselectivity", "enantioselectivity", "no selectivity"], "A", "Different functional groups.", "Chemoselectivity"],
        ["EASY", "Markovnikov versus anti-Markovnikov addition is a matter of", ["regioselectivity", "chemoselectivity", "enantioselectivity", "atom economy"], "A", "Orientation.", "Regioselectivity"],
        ["MEDIUM", "Luche reduction of an enone gives mainly", ["the allylic alcohol (1,2)", "the saturated ketone (1,4)", "an alkane", "an ester"], "A", "CeCl₃ hardens borohydride.", "Regioselectivity"],
        ["MEDIUM", "LiAlH₄ reduces esters to", ["primary alcohols", "aldehydes", "ethers", "no reaction"], "A", "Strong hydride.", "Chemoselectivity"],
        ["HARD", "A reaction giving one enantiomer in excess using a chiral catalyst shows", ["enantioselectivity", "chemoselectivity", "regioselectivity", "diastereospecificity only"], "A", "Definition.", "Enantioselectivity"],
        ["HARD", "Selective reduction of an aldehyde over a ketone can use", ["sodium triacetoxyborohydride, NaBH(OAc)₃", "LiAlH₄ in excess", "H₂/Pd at high pressure", "Na/NH₃"], "A", "Mild, bulky hydride reduces aldehydes much faster.", "Chemoselectivity"],
      ],
    },
    "Protecting groups": {
      lesson: [
        { id: "tab", type: "table", caption: "Common protecting groups", headers: ["Group protected", "Protecting group", "Removal"], rows: [["Alcohol", "TBS / TBDPS silyl ethers", "Fluoride (TBAF) or acid"], ["Alcohol", "Benzyl ether", "H₂, Pd/C"], ["Alcohol", "THP, MOM", "Aqueous acid"], ["Carbonyl", "Acetal / ketal", "Aqueous acid"], ["Amine", "Boc", "TFA (acid)"], ["Amine", "Cbz", "H₂, Pd/C"], ["Amine", "Fmoc", "Piperidine (base)"], ["Carboxylic acid", "Methyl, benzyl, t-butyl esters", "Base, H₂/Pd, acid respectively"]] },
        { id: "orth", type: "callout", variant: "tip", body: "Orthogonal protecting groups can be removed independently (e.g. Fmoc by base and Boc by acid in peptide synthesis)." },
      ],
      mcqs: [
        ["EASY", "TBS ethers are cleaved by", ["fluoride (TBAF)", "hydrogenation", "piperidine", "Na/NH₃"], "A", "Strong Si–F bond.", "Alcohols"],
        ["EASY", "Acetals protect carbonyls against", ["bases and nucleophiles", "aqueous acid", "nothing", "oxidation only"], "A", "Stable to base.", "Carbonyls"],
        ["MEDIUM", "The Fmoc group is removed by", ["piperidine", "TFA", "H₂/Pd", "TBAF"], "A", "Base-labile.", "Amines"],
        ["MEDIUM", "The Boc group is removed by", ["trifluoroacetic acid", "piperidine", "H₂/Pd", "NaOH"], "A", "Acid-labile.", "Amines"],
        ["HARD", "Benzyl ethers and Cbz groups are both removed by", ["catalytic hydrogenolysis", "fluoride", "base", "ozonolysis"], "A", "H₂, Pd/C.", "Orthogonality"],
        ["HARD", "Fmoc and Boc are described as orthogonal because they are removed by", ["different conditions (base vs acid)", "the same reagent", "light only", "enzymes only"], "A", "Independent removal.", "Orthogonality"],
      ],
    },
    "Asymmetric synthesis and organocatalysis": {
      lesson: [
        { id: "str", type: "table", caption: "Strategies", headers: ["Approach", "Example"], rows: [["Resolution", "Diastereomeric salts; enzymatic kinetic resolution with lipases (max 50% yield)"], ["Dynamic kinetic resolution", "Racemising substrate allows up to 100% yield"], ["Chiral pool", "Amino acids, sugars, terpenes"], ["Chiral auxiliaries", "Evans oxazolidinones"], ["Desymmetrisation", "Enzymatic hydrolysis of meso diesters"], ["Asymmetric catalysis", "Noyori BINAP–Ru hydrogenation; organocatalysis (proline, MacMillan imidazolidinones)"]] },
        { id: "f", type: "formula", label: "Enantiomeric ratio", expression: "er = (1 + ee)/2 : (1 − ee)/2  (98% ee ≈ 99 : 1)" },
        { id: "nob", type: "callout", variant: "note", body: "List and MacMillan received the 2021 Nobel Prize for asymmetric organocatalysis." },
      ],
      mcqs: [
        ["EASY", "Classical kinetic resolution gives a maximum yield of one enantiomer of", ["50%", "100%", "25%", "75%"], "A", "Half the racemate.", "Resolution"],
        ["EASY", "Proline-catalysed reactions are examples of", ["organocatalysis", "metal catalysis", "enzymatic catalysis", "photocatalysis"], "A", "Small organic molecule.", "Organocatalysis"],
        ["MEDIUM", "Dynamic kinetic resolution can exceed 50% yield because the substrate", ["racemises during the reaction", "is achiral", "is a meso compound", "does not react"], "A", "In-situ racemisation.", "Resolution"],
        ["MEDIUM", "Evans oxazolidinones are used as", ["chiral auxiliaries", "protecting groups", "oxidants", "Lewis acids"], "A", "Removable chiral control.", "Auxiliaries"],
        ["HARD", "A product with 98% ee has an enantiomeric ratio of", ["99 : 1", "98 : 2", "49 : 1", "90 : 10"], "A", "(1 + 0.98)/2.", "ee"],
        ["HARD", "Noyori's asymmetric hydrogenation uses", ["Ru–BINAP complexes", "proline", "OsO₄", "Ti(OiPr)₄/DET"], "A", "Nobel 2001.", "Catalysis"],
      ],
    },
    "Enolates, enamines and silyl enol ethers": {
      lesson: [
        { id: "enol", type: "text", heading: "Enolate formation", body: "LDA at −78 °C deprotonates the less hindered α-position irreversibly, giving the kinetic enolate; weaker bases at higher temperature give the more substituted thermodynamic enolate. Enolates react at carbon with soft electrophiles (alkyl halides) and at oxygen with hard ones (silyl chlorides)." },
        { id: "oth", type: "table", caption: "Enolate equivalents", headers: ["Equivalent", "Feature"], rows: [["Enamines (Stork)", "Mild, monoalkylation/acylation; hydrolysed back to ketones"], ["Silyl enol ethers", "Mukaiyama aldol with Lewis acids (TiCl₄)"], ["Boron enolates", "Z-enolates give syn aldols via Zimmerman–Traxler chair TS"]] },
      ],
      mcqs: [
        ["EASY", "LDA at −78 °C forms the", ["kinetic (less substituted) enolate", "thermodynamic enolate", "enol ether", "carbocation"], "A", "Bulky, irreversible.", "Enolates"],
        ["EASY", "Stork enamine chemistry uses enamines as", ["enolate equivalents", "electrophiles", "oxidants", "protecting groups for acids"], "A", "Nucleophilic carbon.", "Enamines"],
        ["MEDIUM", "2-Methylcyclohexanone with LDA at −78 °C is deprotonated at", ["C6 (less substituted)", "C2 (more substituted)", "the methyl group", "oxygen only"], "A", "Kinetic.", "Enolates"],
        ["MEDIUM", "The Mukaiyama aldol uses", ["silyl enol ethers with Lewis acids", "free enolates with base", "enamines with acid", "Grignard reagents"], "A", "TiCl₄.", "Silyl enol ethers"],
        ["HARD", "Z-boron enolates give mainly", ["syn aldols", "anti aldols", "racemic mixtures always", "no aldol"], "A", "Zimmerman–Traxler.", "Boron enolates"],
        ["HARD", "Enolates react with TMSCl at", ["oxygen", "carbon", "the carbonyl carbon", "hydrogen"], "A", "Hard electrophile, strong Si–O.", "Ambident"],
      ],
    },
    "Stereoselective addition to C=O: Cram, Prelog and Felkin–Anh": {
      lesson: [
        { id: "fa", type: "text", heading: "Felkin–Anh model", body: "For a carbonyl next to a stereocentre, the largest α-substituent is placed perpendicular to the C=O; the nucleophile approaches along the Bürgi–Dunitz trajectory (≈ 107°) past the smallest substituent. This predicts the major diastereomer in Grignard and hydride additions." },
        { id: "chel", type: "text", heading: "Cram chelation and Prelog's rule", body: "When the α-substituent is an alkoxy group and the metal can chelate (Mg²⁺, Zn²⁺, Ti⁴⁺), the carbonyl and alkoxy oxygen lock together and the nucleophile adds from the less hindered face — often the anti-Felkin product. Prelog's rule predicts the configuration of products from nucleophilic addition to α-keto esters of chiral alcohols." },
      ],
      mcqs: [
        ["EASY", "In the Felkin–Anh model the largest α-substituent is oriented", ["perpendicular to the C=O", "eclipsing the C=O", "anti to the nucleophile always", "in the carbonyl plane"], "A", "σ* alignment.", "Felkin–Anh"],
        ["EASY", "Nucleophiles approach a carbonyl at the Bürgi–Dunitz angle of about", ["107°", "90°", "180°", "60°"], "A", "Obtuse.", "Felkin–Anh"],
        ["MEDIUM", "Cram's chelation model applies when the α-substituent is", ["an alkoxy group with a chelating metal", "a methyl group", "hydrogen", "a halogen with Li⁺ only"], "A", "Five-membered chelate.", "Chelation"],
        ["MEDIUM", "Chelation control often gives the", ["anti-Felkin product", "Felkin product", "racemate", "elimination product"], "A", "Locked conformation.", "Chelation"],
        ["HARD", "In the Felkin–Anh model the nucleophile passes closest to the", ["smallest α-substituent", "largest α-substituent", "medium substituent", "carbonyl oxygen"], "A", "Least hindrance.", "Felkin–Anh"],
        ["HARD", "Prelog's rule concerns addition to", ["α-keto esters of chiral alcohols", "simple aldehydes", "alkenes", "amides"], "A", "Remote stereocentre.", "Prelog"],
      ],
    },
    "Asymmetric aldol reactions": {
      lesson: [
        { id: "evans", type: "text", heading: "Evans aldol", body: "N-Acyloxazolidinones form Z-boron enolates (Bu₂BOTf, Et₃N) that react with aldehydes through a Zimmerman–Traxler chair, giving 'Evans syn' aldols with very high diastereoselectivity; the auxiliary is then cleaved." },
        { id: "pro", type: "text", heading: "Proline catalysis", body: "L-Proline catalyses direct aldol reactions (e.g. acetone with aromatic aldehydes) via an enamine; the carboxylic acid directs the aldehyde through hydrogen bonding (List–Barbas), giving good enantioselectivity without metals." },
      ],
      mcqs: [
        ["EASY", "Evans aldol reactions use", ["oxazolidinone chiral auxiliaries", "proline", "Pd catalysts", "lipases"], "A", "Auxiliary control.", "Evans"],
        ["EASY", "Proline catalyses aldol reactions via", ["an enamine intermediate", "a carbocation", "a radical", "a metal enolate"], "A", "Organocatalysis.", "Proline"],
        ["MEDIUM", "Evans boron aldols typically give", ["syn aldols", "anti aldols", "racemic products", "alkenes"], "A", "Z-enolate.", "Evans"],
        ["MEDIUM", "The Zimmerman–Traxler model describes a", ["chair-like six-membered transition state", "linear transition state", "radical pair", "four-membered ring"], "A", "Metal-bridged.", "Models"],
        ["HARD", "In proline catalysis, the carboxylic acid group", ["directs the aldehyde by hydrogen bonding", "is a leaving group", "is not involved", "forms an ester"], "A", "Bifunctional.", "Proline"],
        ["HARD", "Evans aldols commonly form the boron enolate with", ["Bu₂BOTf and Et₃N", "LDA alone", "TiCl₄ only", "NaH"], "A", "Soft enolisation.", "Evans"],
      ],
    },
  },
};
