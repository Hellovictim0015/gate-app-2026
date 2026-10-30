// XE · Food Chemistry and Nutrition, Food Microbiology and Food Engineering topics not shared with other branches:
// lessons and practice MCQs (original content). Keyed by subject, then topic, exactly as in
// db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const XE_FOOD: Record<string, Record<string, TopicContent>> = {
  "Food Chemistry and Nutrition": {
    "Carbohydrates in foods: structure and functionality": {
      lesson: [
        { id: "tab", type: "table", caption: "Food carbohydrates", headers: ["Class", "Examples and functions"], rows: [["Monosaccharides", "Glucose, fructose, galactose: reducing sugars, sweetness, browning"], ["Disaccharides", "Sucrose (non-reducing), lactose, maltose"], ["Oligosaccharides", "Raffinose, stachyose (flatulence in pulses), FOS (prebiotic)"], ["Starch", "Amylose (linear α-1,4) and amylopectin (branched α-1,6); thickening, gelling"], ["Cellulose", "β-1,4 glucan; insoluble dietary fibre"], ["Pectin", "Galacturonan; high-methoxyl gels with > 55% sugar at pH ≈ 3; low-methoxyl gels with Ca²⁺"], ["Gums", "Guar, xanthan, carrageenan: thickeners and stabilisers"]] },
        { id: "sw", type: "callout", variant: "note", body: "Relative sweetness (sucrose = 1): fructose ≈ 1.7, glucose ≈ 0.7, lactose ≈ 0.2. Dietary fibre (soluble and insoluble) resists human digestion." },
      ],
      mcqs: [
        ["EASY", "Sucrose is a", ["non-reducing disaccharide", "reducing monosaccharide", "polysaccharide", "protein"], "A", "Glycosidic link of both anomeric carbons.", "Sugars"],
        ["EASY", "Cellulose consists of glucose linked by", ["β-1,4 bonds", "α-1,4 bonds", "α-1,6 bonds", "peptide bonds"], "A", "Indigestible.", "Polysaccharides"],
        ["MEDIUM", "The branch points in amylopectin are", ["α-1,6 linkages", "β-1,4 linkages", "α-1,4 only", "disulphide bonds"], "A", "Branched.", "Starch"],
        ["MEDIUM", "The sweetest common natural sugar is", ["fructose", "glucose", "lactose", "maltose"], "A", "≈ 1.7.", "Sugars"],
        ["HARD", "High-methoxyl pectin forms gels with", ["high sugar (> 55%) at low pH (≈ 3)", "calcium at neutral pH", "salt only", "no sugar at pH 7"], "A", "Jam making.", "Pectin"],
        ["HARD", "Flatulence from pulses is caused mainly by", ["raffinose-family oligosaccharides", "cellulose", "starch", "sucrose"], "A", "Colonic fermentation.", "Oligosaccharides"],
      ],
    },
    "Starch gelatinisation and retrogradation": {
      lesson: [
        { id: "gel", type: "text", heading: "Gelatinisation", body: "Heating starch in excess water (typically 55–75 °C) makes granules absorb water and swell, lose crystallinity and birefringence (Maltese cross), and leach amylose, sharply raising viscosity. Pasting curves (RVA, Brabender) record pasting temperature, peak viscosity, breakdown and setback." },
        { id: "ret", type: "text", heading: "Retrogradation", body: "On cooling and storage, starch chains re-associate: amylose quickly, amylopectin slowly. Retrogradation causes bread staling, syneresis of gels and formation of resistant starch; it is fastest near refrigeration temperatures (≈ 4 °C). Modified starches (cross-linked, pregelatinised, acid-thinned, substituted) tailor stability." },
      ],
      mcqs: [
        ["EASY", "Starch gelatinisation involves", ["granule swelling and loss of crystallinity on heating in water", "freezing", "fermentation", "browning"], "A", "Definition.", "Gelatinisation"],
        ["EASY", "Bread staling is mainly due to", ["starch retrogradation", "gelatinisation", "Maillard reaction", "protein denaturation"], "A", "Recrystallisation.", "Retrogradation"],
        ["MEDIUM", "Loss of the Maltese cross under polarised light indicates", ["gelatinisation", "retrogradation", "hydrolysis", "dextrinisation"], "A", "Crystallinity lost.", "Gelatinisation"],
        ["MEDIUM", "Retrogradation is fastest at about", ["refrigeration temperature (≈ 4 °C)", "room temperature", "freezer temperature", "100 °C"], "A", "Nucleation favoured.", "Retrogradation"],
        ["HARD", "In a pasting curve, setback reflects", ["re-association (retrogradation) of amylose on cooling", "peak swelling", "gelatinisation onset", "enzyme activity"], "A", "Viscosity rise on cooling.", "Pasting"],
        ["HARD", "Water separation from a starch gel on storage is", ["syneresis", "gelatinisation", "dextrinisation", "caramelisation"], "A", "Network contraction.", "Retrogradation"],
      ],
    },
    "Food proteins: classification and denaturation": {
      lesson: [
        { id: "cls", type: "table", caption: "Osborne classification", headers: ["Class", "Solubility and examples"], rows: [["Albumins", "Water (egg albumin, whey proteins)"], ["Globulins", "Dilute salt (legume proteins)"], ["Glutelins", "Dilute acid/alkali (glutenin)"], ["Prolamins", "Aqueous alcohol (gliadin, zein)"]] },
        { id: "den", type: "text", heading: "Denaturation and functionality", body: "Denaturation by heat, pH, solvents or shear unfolds secondary, tertiary and quaternary structure without breaking peptide bonds, changing solubility and functionality. Functional properties include solubility, water binding, gelation, emulsification and foaming. Casein precipitates at its isoelectric point (pH ≈ 4.6), forming curd; gliadin and glutenin form the viscoelastic gluten network in wheat dough." },
      ],
      mcqs: [
        ["EASY", "Denaturation disrupts", ["higher-order protein structure but not peptide bonds", "peptide bonds", "amino acid sequence", "nothing"], "A", "Unfolding.", "Denaturation"],
        ["EASY", "Gluten is formed from", ["gliadin and glutenin", "casein and whey", "albumin and globulin", "zein and starch"], "A", "Wheat proteins.", "Proteins"],
        ["MEDIUM", "Casein precipitates at pH of about", ["4.6", "7.0", "2.0", "9.0"], "A", "Isoelectric point.", "Proteins"],
        ["MEDIUM", "Proteins soluble in aqueous alcohol are", ["prolamins", "albumins", "globulins", "glutelins"], "A", "Osborne.", "Classification"],
        ["HARD", "Egg white foams owe their stability to", ["surface denaturation of proteins at the air–water interface", "starch", "fat", "sugar alone"], "A", "Functional property.", "Functionality"],
        ["HARD", "Zein, the main corn protein, is a", ["prolamin", "albumin", "glutelin", "globulin"], "A", "Alcohol soluble.", "Classification"],
      ],
    },
    "Food lipids: rancidity and oxidation": {
      lesson: [
        { id: "ran", type: "table", caption: "Rancidity", headers: ["Type", "Mechanism and examples"], rows: [["Hydrolytic", "Lipase or heat with water releases free fatty acids (butyric acid in butter)"], ["Oxidative", "Free-radical autoxidation of unsaturated fats: initiation, propagation, termination → hydroperoxides → aldehydes and ketones (off-flavours)"], ["Thermal polymerisation", "Repeated frying forms polymers and polar compounds"]] },
        { id: "q", type: "text", heading: "Quality indices and control", body: "Peroxide value (primary oxidation), anisidine value and TBA (secondary products), acid value (free fatty acids), iodine value (unsaturation), saponification value (chain length). Antioxidants (BHA, BHT, TBHQ, tocopherols), chelators, low oxygen and cool, dark storage slow oxidation. Hydrogenation hardens oils but partial hydrogenation forms trans fats." },
      ],
      mcqs: [
        ["EASY", "Hydrolytic rancidity produces", ["free fatty acids", "hydroperoxides only", "trans fats", "starch"], "A", "Lipase action.", "Rancidity"],
        ["EASY", "The iodine value measures", ["degree of unsaturation", "free fatty acids", "chain length", "peroxides"], "A", "I₂ addition.", "Indices"],
        ["MEDIUM", "Primary products of lipid autoxidation are", ["hydroperoxides", "aldehydes", "free fatty acids", "glycerol"], "A", "Peroxide value.", "Oxidation"],
        ["MEDIUM", "A natural antioxidant in vegetable oils is", ["tocopherol", "BHT", "TBHQ", "sodium benzoate"], "A", "Vitamin E.", "Control"],
        ["HARD", "Partial hydrogenation of oils is undesirable because it forms", ["trans fatty acids", "omega-3 acids", "cholesterol", "free glycerol"], "A", "Isomerisation.", "Processing"],
        ["HARD", "The secondary oxidation products are measured by", ["anisidine value or TBA test", "iodine value", "saponification value", "acid value only"], "A", "Aldehydes.", "Indices"],
      ],
    },
    "Food pigments and flavours": {
      lesson: [
        { id: "pig", type: "table", caption: "Pigments", headers: ["Pigment", "Behaviour"], rows: [["Chlorophyll", "Mg-porphyrin; acid heating forms olive-brown pheophytin"], ["Carotenoids", "Fat-soluble (β-carotene, lycopene); provitamin A; oxidise in light and air"], ["Anthocyanins", "Water-soluble flavonoids; red at low pH, purple/blue at higher pH"], ["Betalains", "Nitrogenous pigments of beetroot"], ["Myoglobin", "Meat colour: oxymyoglobin (red), metmyoglobin (brown), nitrosyl myoglobin (cured pink)"], ["Curcumin", "Yellow pigment of turmeric"], ["Tannins", "Astringency, browning"]] },
        { id: "fl", type: "text", heading: "Flavours", body: "Esters give fruity notes (isoamyl acetate: banana), aldehydes (benzaldehyde: almond; vanillin), ketones (diacetyl: butter), terpenes (limonene: citrus) and Maillard/Strecker products give roasted notes. Essential oils carry spice flavours." },
      ],
      mcqs: [
        ["EASY", "The red pigment of tomato is", ["lycopene", "chlorophyll", "anthocyanin", "curcumin"], "A", "Carotenoid.", "Pigments"],
        ["EASY", "Anthocyanins are", ["water-soluble", "fat-soluble", "insoluble", "proteins"], "A", "Flavonoids.", "Pigments"],
        ["MEDIUM", "Green vegetables turn olive-brown on acid heating due to", ["pheophytin formation", "carotenoid loss", "anthocyanin oxidation", "Maillard reaction"], "A", "Mg lost.", "Pigments"],
        ["MEDIUM", "The butter-like flavour compound is", ["diacetyl", "limonene", "vanillin", "benzaldehyde"], "A", "Ketone.", "Flavours"],
        ["HARD", "The pink colour of cured meat is due to", ["nitrosyl myoglobin", "metmyoglobin", "oxymyoglobin", "bilirubin"], "A", "Nitrite.", "Pigments"],
        ["HARD", "Beetroot colour comes from", ["betalains", "anthocyanins", "carotenoids", "chlorophyll"], "A", "Nitrogenous pigments.", "Pigments"],
      ],
    },
    "Balanced diet and protein quality": {
      lesson: [
        { id: "en", type: "formula", label: "Energy values", expression: "carbohydrate 4 kcal/g, protein 4 kcal/g, fat 9 kcal/g, alcohol 7 kcal/g;  PER = weight gain (g)/protein intake (g)" },
        { id: "aa", type: "text", heading: "Essential nutrients", body: "Nine essential amino acids (His, Ile, Leu, Lys, Met, Phe, Thr, Trp, Val) must come from food. Cereals are limited in lysine, pulses in methionine; combining them (cereal–pulse) complements protein quality. Essential fatty acids are linoleic (ω-6) and α-linolenic (ω-3). Protein quality measures: PER (casein ≈ 2.5), biological value, net protein utilisation, chemical score, PDCAAS and DIAAS. ICMR–NIN dietary guidelines define balanced diets." },
        { id: "ex", type: "example", title: "Energy of a snack", question: "50 g carbohydrate, 20 g protein, 10 g fat.", steps: ["200 + 80 + 90"], answer: "370 kcal" },
      ],
      mcqs: [
        ["EASY", "Fat provides about", ["9 kcal/g", "4 kcal/g", "7 kcal/g", "2 kcal/g"], "A", "Energy density.", "Energy"],
        ["EASY", "The limiting amino acid in cereals is usually", ["lysine", "methionine", "leucine", "glycine"], "A", "Cereal protein.", "Protein quality"],
        ["MEDIUM", "50 g carbohydrate, 20 g protein and 10 g fat provide", ["370 kcal", "320 kcal", "410 kcal", "280 kcal"], "A", "4/4/9.", "Energy"],
        ["MEDIUM", "An essential ω-3 fatty acid is", ["α-linolenic acid", "oleic acid", "stearic acid", "palmitic acid"], "A", "Essential.", "Fatty acids"],
        ["HARD", "A rat gaining 30 g on 12 g protein has a PER of", ["2.5", "0.4", "3.6", "1.5"], "A", "30/12.", "Protein quality"],
        ["HARD", "Cereal–pulse combinations improve protein quality because", ["their limiting amino acids complement each other", "they add fat", "they remove fibre", "they increase starch"], "A", "Lysine and methionine.", "Protein quality"],
      ],
    },
    "Vitamins and minerals in nutrition": {
      lesson: [
        { id: "tab", type: "table", caption: "Deficiencies", headers: ["Nutrient", "Deficiency disease"], rows: [["Vitamin A", "Night blindness, xerophthalmia"], ["Vitamin D", "Rickets, osteomalacia"], ["Thiamine (B₁)", "Beriberi"], ["Niacin (B₃)", "Pellagra"], ["Vitamin B₁₂ / folate", "Megaloblastic (pernicious) anaemia; folate: neural tube defects"], ["Vitamin C", "Scurvy"], ["Iodine", "Goitre"], ["Iron", "Anaemia"]] },
        { id: "co", type: "text", heading: "Roles", body: "Fat-soluble vitamins (A, D, E, K) are stored in the body; water-soluble ones (B-complex, C) are not. Many B vitamins form coenzymes (NAD from niacin, FAD from riboflavin, TPP from thiamine). Minerals act as cofactors and structural components (Ca, P in bone; Fe in haemoglobin; Zn in enzymes). Vitamin C is the most heat- and oxygen-labile vitamin and is used as a processing-loss indicator." },
      ],
      mcqs: [
        ["EASY", "Scurvy results from deficiency of", ["vitamin C", "vitamin D", "vitamin A", "iron"], "A", "Ascorbic acid.", "Deficiency"],
        ["EASY", "A fat-soluble vitamin is", ["vitamin D", "vitamin C", "thiamine", "niacin"], "A", "ADEK.", "Classification"],
        ["MEDIUM", "Beriberi is caused by deficiency of", ["thiamine", "riboflavin", "niacin", "vitamin B₁₂"], "A", "B₁.", "Deficiency"],
        ["MEDIUM", "Pellagra is linked to deficiency of", ["niacin", "thiamine", "vitamin C", "iodine"], "A", "B₃.", "Deficiency"],
        ["HARD", "The coenzyme FAD is derived from", ["riboflavin", "niacin", "thiamine", "folate"], "A", "B₂.", "Coenzymes"],
        ["HARD", "The vitamin most commonly used to indicate processing losses is", ["vitamin C", "vitamin A", "vitamin K", "vitamin D"], "A", "Most labile.", "Processing"],
      ],
    },
    "Anti-nutrients, nutraceuticals and functional foods": {
      lesson: [
        { id: "an", type: "table", caption: "Anti-nutrients", headers: ["Factor", "Effect and removal"], rows: [["Trypsin inhibitors (soy)", "Impair protein digestion; destroyed by heat"], ["Phytates", "Bind Fe, Zn, Ca; reduced by soaking, germination, fermentation"], ["Oxalates", "Bind calcium"], ["Tannins", "Reduce protein digestibility"], ["Lectins", "Haemagglutination; heat-labile"], ["Goitrogens", "Interfere with iodine uptake (brassicas)"], ["Cyanogenic glycosides", "Cassava; removed by processing"]] },
        { id: "nu", type: "text", heading: "Nutraceuticals", body: "Nutraceuticals and functional foods provide health benefits beyond basic nutrition: lycopene, omega-3 fatty acids, phytosterols, polyphenols, dietary fibre, probiotics and prebiotics. Food supplements deliver concentrated nutrients. Nutrigenomics studies how diet interacts with genes." },
      ],
      mcqs: [
        ["EASY", "Trypsin inhibitors in soybeans are inactivated by", ["heat", "freezing", "salting", "drying only"], "A", "Proteins.", "Anti-nutrients"],
        ["EASY", "Phytates reduce the absorption of", ["minerals such as iron and zinc", "vitamins A and D", "carbohydrates", "water"], "A", "Chelation.", "Anti-nutrients"],
        ["MEDIUM", "Germination and fermentation reduce", ["phytate content", "protein content to zero", "vitamin C", "starch only"], "A", "Phytase activity.", "Anti-nutrients"],
        ["MEDIUM", "Cyanogenic glycosides are a concern in", ["cassava", "rice", "wheat", "milk"], "A", "Linamarin.", "Anti-nutrients"],
        ["HARD", "A food providing health benefits beyond basic nutrition is a", ["functional food", "staple", "adulterant", "anti-nutrient"], "A", "Definition.", "Nutraceuticals"],
        ["HARD", "Nutrigenomics studies", ["interactions between nutrients and gene expression", "food packaging", "food adulteration", "thermal processing"], "A", "Personalised nutrition.", "Nutraceuticals"],
      ],
    },
    "Food adulteration and its detection": {
      lesson: [
        { id: "tab", type: "table", caption: "Common adulterants and tests", headers: ["Food", "Adulterant and test"], rows: [["Milk", "Water (lactometer: normal specific gravity ≈ 1.028–1.032); starch (iodine turns blue)"], ["Turmeric, dal", "Metanil yellow (HCl turns magenta)"], ["Mustard oil", "Argemone oil (nitric acid gives orange-red)"], ["Ghee", "Vanaspati (Baudouin test with sesame oil marker)"], ["Black pepper", "Papaya seeds (float in alcohol/water)"], ["Chilli powder", "Brick powder (sediments in water)"], ["Pulses", "Kesari dal (Lathyrus sativus) causing lathyrism"]] },
        { id: "reg", type: "callout", variant: "note", body: "Adulteration may be intentional (economic gain), incidental (pesticide residues, packaging migration) or metallic contamination. FSSAI's DART manual describes simple household tests." },
      ],
      mcqs: [
        ["EASY", "Water added to milk is detected using a", ["lactometer", "thermometer", "pH paper", "hydrometer for alcohol"], "A", "Specific gravity.", "Tests"],
        ["EASY", "Starch in milk is detected with", ["iodine", "nitric acid", "HCl", "sesame oil"], "A", "Blue colour.", "Tests"],
        ["MEDIUM", "Metanil yellow in turmeric gives a magenta colour with", ["hydrochloric acid", "iodine", "sodium hydroxide", "water"], "A", "Azo dye.", "Tests"],
        ["MEDIUM", "Argemone oil in mustard oil is detected by", ["nitric acid giving an orange-red colour", "iodine", "lactometer", "flame test"], "A", "Sanguinarine.", "Tests"],
        ["HARD", "Kesari dal adulteration can cause", ["lathyrism (neurolathyrism)", "scurvy", "goitre", "rickets"], "A", "ODAP toxin.", "Health"],
        ["HARD", "The Baudouin test detects vanaspati in ghee because Indian vanaspati contains", ["sesame oil as a marker", "starch", "metanil yellow", "argemone oil"], "A", "Regulatory marker.", "Tests"],
      ],
    },
    "Chemical changes during processing: browning reactions": {
      lesson: [
        { id: "tab", type: "table", caption: "Browning", headers: ["Type", "Mechanism and control"], rows: [["Maillard reaction", "Reducing sugar + amino group → Amadori products → Strecker degradation and melanoidins; flavour and colour; acrylamide from asparagine in fried potato; fastest at a_w ≈ 0.6–0.7"], ["Caramelisation", "Sugars heated above ≈ 120 °C without amines"], ["Ascorbic acid browning", "Citrus products"], ["Enzymatic browning", "Polyphenol oxidase converts phenolics to quinones → melanins; prevented by blanching, acids, ascorbic acid, sulphites, low oxygen"]] },
        { id: "oth", type: "text", heading: "Other changes", body: "Processing also causes nutrient losses (vitamin C, thiamine), protein denaturation and cross-linking, lipid oxidation, starch gelatinisation and retrogradation, and texture changes." },
      ],
      mcqs: [
        ["EASY", "The Maillard reaction occurs between", ["reducing sugars and amino groups", "fats and water", "starch and salt", "proteins and acids only"], "A", "Non-enzymatic.", "Maillard"],
        ["EASY", "Cut apples brown due to", ["polyphenol oxidase", "Maillard reaction", "caramelisation", "lipid oxidation"], "A", "Enzymatic.", "Enzymatic browning"],
        ["MEDIUM", "Blanching prevents enzymatic browning by", ["inactivating enzymes", "adding sugar", "removing water", "increasing oxygen"], "A", "Heat.", "Control"],
        ["MEDIUM", "Acrylamide forms in fried potatoes from", ["asparagine and reducing sugars", "starch alone", "fat oxidation", "vitamin C"], "A", "Maillard pathway.", "Maillard"],
        ["HARD", "Maillard browning rate is highest at water activity of about", ["0.6–0.7", "0.1", "1.0", "0.3"], "A", "Reactant mobility.", "Maillard"],
        ["HARD", "Browning of sugar heated alone above ≈ 120 °C is", ["caramelisation", "Maillard reaction", "enzymatic browning", "retrogradation"], "A", "No amines.", "Caramelisation"],
      ],
    },
  },

  "Food Microbiology": {
    "Microbial growth and thermal death kinetics: D, z and F values": {
      lesson: [
        { id: "gr", type: "text", heading: "Microbes and growth", body: "Food microbes include bacteria (cocci, bacilli; spore-formers Bacillus and Clostridium), yeasts (budding), moulds (hyphae and mycelium) and actinomycetes. Batch growth shows lag, exponential, stationary and death phases; N = N₀·2ⁿ for n generations." },
        { id: "f", type: "formula", label: "Thermal death", expression: "D = time for 90% (1-log) reduction at constant T;  log(N₀/N) = t/D;  z = temperature change for a 10-fold change in D;  F = equivalent time at reference temperature (F₀ at 121.1 °C, z = 10 °C)" },
        { id: "ex", type: "example", title: "Botulinum cook", question: "D₁₂₁ of C. botulinum spores ≈ 0.21 min; 12D process time?", steps: ["12 × 0.21"], answer: "F₀ ≈ 2.52 min" },
      ],
      mcqs: [
        ["EASY", "The D value is the time to reduce a population by", ["90%", "50%", "99.9%", "10%"], "A", "One log.", "Kinetics"],
        ["EASY", "Exponential growth occurs in the", ["log phase", "lag phase", "stationary phase", "death phase"], "A", "Growth curve.", "Growth"],
        ["MEDIUM", "A 12D botulinum cook with D₁₂₁ = 0.21 min requires about", ["2.52 min at 121 °C", "12 min", "0.21 min", "25 min"], "A", "12 × D.", "Kinetics"],
        ["MEDIUM", "Heating 10⁶ spores per gram for 10 min with D = 2 min leaves", ["10 per gram", "10⁴ per gram", "10³ per gram", "zero"], "A", "5 log reduction.", "Kinetics"],
        ["HARD", "With z = 10 °C, D at 111 °C compared with D at 121 °C is", ["10 times longer", "10 times shorter", "the same", "twice as long"], "A", "Definition of z.", "Kinetics"],
        ["HARD", "The reference temperature for F₀ is", ["121.1 °C", "100 °C", "72 °C", "63 °C"], "A", "250 °F.", "Kinetics"],
      ],
    },
    "Food spoilage microorganisms": {
      lesson: [
        { id: "fac", type: "text", heading: "Factors", body: "Growth depends on water activity (most bacteria need a_w > 0.91, yeasts > 0.88, moulds > 0.80, xerophilic moulds down to ≈ 0.61), pH (acid foods below 4.6 favour yeasts and moulds and prevent C. botulinum growth), temperature (psychrotrophs such as Pseudomonas spoil chilled meat and milk), oxygen and nutrients." },
        { id: "ex", type: "table", caption: "Examples", headers: ["Food", "Spoilage"], rows: [["Milk", "Souring by lactic acid bacteria"], ["Bread", "Mould (Rhizopus, Penicillium); 'rope' by Bacillus subtilis"], ["Canned low-acid foods", "Flat sour (Geobacillus stearothermophilus); swells (Clostridium)"], ["Fish", "Shewanella, trimethylamine odour"], ["Fruits", "Moulds and yeasts"]] },
      ],
      mcqs: [
        ["EASY", "Moulds can grow at lower water activity than", ["most bacteria", "xerophiles", "dry powders", "nothing"], "A", "≈ 0.80.", "Factors"],
        ["EASY", "Souring of milk is caused by", ["lactic acid bacteria", "moulds", "viruses", "Clostridium"], "A", "Lactose fermentation.", "Examples"],
        ["MEDIUM", "Most bacteria require water activity above about", ["0.91", "0.6", "0.8", "0.99"], "A", "Limit.", "Factors"],
        ["MEDIUM", "Rope spoilage of bread is caused by", ["Bacillus subtilis", "Rhizopus", "Lactobacillus", "E. coli"], "A", "Spore-former.", "Examples"],
        ["HARD", "Flat sour spoilage of canned foods is caused by", ["Geobacillus stearothermophilus", "Clostridium botulinum", "Staphylococcus aureus", "Saccharomyces"], "A", "Acid without gas.", "Examples"],
        ["HARD", "C. botulinum cannot grow below pH", ["4.6", "7.0", "2.0", "6.0"], "A", "Acid foods.", "Factors"],
      ],
    },
    "Foodborne pathogens": {
      lesson: [
        { id: "tab", type: "table", caption: "Pathogens", headers: ["Organism", "Features"], rows: [["Staphylococcus aureus", "Heat-stable enterotoxin (intoxication); onset 1–6 h"], ["Clostridium botulinum", "Neurotoxin in under-processed low-acid canned foods"], ["Clostridium perfringens", "Large cooked meat dishes cooled slowly"], ["Salmonella", "Poultry and eggs (infection)"], ["Listeria monocytogenes", "Psychrotroph; ready-to-eat foods; dangerous in pregnancy"], ["E. coli O157:H7", "Haemolytic uraemic syndrome; undercooked beef"], ["Bacillus cereus", "Emetic toxin in cooked rice"], ["Vibrio, Campylobacter", "Seafood; poultry"]] },
        { id: "oth", type: "callout", variant: "note", body: "Mycotoxins (aflatoxin B₁ from Aspergillus flavus, a liver carcinogen; patulin; ochratoxin) and viruses (norovirus, hepatitis A) also cause foodborne illness. Coliforms indicate faecal contamination." },
      ],
      mcqs: [
        ["EASY", "Aflatoxins are produced by", ["Aspergillus flavus", "Salmonella", "Lactobacillus", "Saccharomyces"], "A", "Mould.", "Mycotoxins"],
        ["EASY", "Botulism is associated with", ["improperly canned low-acid foods", "fresh fruit only", "dry cereals", "carbonated drinks"], "A", "Anaerobic.", "Pathogens"],
        ["MEDIUM", "A pathogen that grows at refrigeration temperatures is", ["Listeria monocytogenes", "Clostridium botulinum type A", "Staphylococcus aureus", "Bacillus cereus"], "A", "Psychrotroph.", "Pathogens"],
        ["MEDIUM", "Staphylococcal food poisoning is an", ["intoxication by a heat-stable enterotoxin", "infection only", "viral disease", "allergy"], "A", "Preformed toxin.", "Pathogens"],
        ["HARD", "Haemolytic uraemic syndrome is linked to", ["E. coli O157:H7", "Listeria", "Bacillus cereus", "Vibrio"], "A", "Shiga toxin.", "Pathogens"],
        ["HARD", "Reheated cooked rice causing vomiting is often due to", ["Bacillus cereus", "Salmonella", "Clostridium botulinum", "Campylobacter"], "A", "Emetic toxin.", "Pathogens"],
      ],
    },
    "Fermented foods": {
      lesson: [
        { id: "tab", type: "table", caption: "Fermented foods", headers: ["Product", "Microorganisms"], rows: [["Yoghurt", "Lactobacillus delbrueckii subsp. bulgaricus + Streptococcus thermophilus (protocooperation)"], ["Curd (dahi)", "Mixed lactic acid bacteria"], ["Cheese", "Starter LAB + rennet coagulation; ripening by enzymes and moulds"], ["Sauerkraut, pickles", "Leuconostoc followed by Lactobacillus in 2–3% salt"], ["Soy sauce", "Aspergillus oryzae koji then yeasts and LAB"], ["Idli/dosa batter", "Leuconostoc mesenteroides and yeasts (CO₂ leavening)"], ["Bread, beer, wine", "Saccharomyces cerevisiae"], ["Vinegar", "Acetobacter oxidises ethanol to acetic acid"]] },
        { id: "lab", type: "callout", variant: "note", body: "Homofermentative LAB produce mainly lactic acid; heterofermentative LAB also produce CO₂, ethanol and acetic acid." },
      ],
      mcqs: [
        ["EASY", "Yoghurt cultures are", ["L. bulgaricus and S. thermophilus", "Aspergillus and Rhizopus", "Acetobacter and Gluconobacter", "E. coli and Salmonella"], "A", "Protocooperation.", "Dairy"],
        ["EASY", "Vinegar is produced by", ["Acetobacter", "Lactobacillus", "Saccharomyces", "Clostridium"], "A", "Acetic acid bacteria.", "Products"],
        ["MEDIUM", "Idli batter is leavened mainly by", ["Leuconostoc mesenteroides", "baking powder", "Aspergillus", "Acetobacter"], "A", "Heterofermentative LAB.", "Products"],
        ["MEDIUM", "Koji for soy sauce is made with", ["Aspergillus oryzae", "Penicillium roqueforti", "Saccharomyces", "Bacillus cereus"], "A", "Mould.", "Products"],
        ["HARD", "Heterofermentative lactic acid bacteria produce", ["lactic acid plus CO₂, ethanol or acetic acid", "only lactic acid", "only ethanol", "methane"], "A", "Phosphoketolase pathway.", "Lactic acid bacteria"],
        ["HARD", "Sauerkraut fermentation starts with", ["Leuconostoc mesenteroides", "Lactobacillus plantarum only", "yeasts", "moulds"], "A", "Succession.", "Products"],
      ],
    },
    "Probiotics, prebiotics and synbiotics": {
      lesson: [
        { id: "def", type: "table", caption: "Definitions", headers: ["Term", "Meaning"], rows: [["Probiotics", "Live microorganisms that confer a health benefit when given in adequate amounts (often ≥ 10⁶–10⁷ CFU/g)"], ["Prebiotics", "Non-digestible substrates selectively used by beneficial microbes (inulin, FOS, GOS)"], ["Synbiotics", "Combinations of probiotics and prebiotics"], ["Postbiotics", "Inanimate microbes or their components with benefits"]] },
        { id: "ben", type: "text", heading: "Organisms and benefits", body: "Common probiotics: Lactobacillus, Bifidobacterium and the yeast Saccharomyces boulardii. Benefits include competitive exclusion of pathogens, strengthened gut barrier, immunomodulation, improved lactose digestion and relief of some diarrhoeas. Viability through processing, storage and gastric transit is critical." },
      ],
      mcqs: [
        ["EASY", "Probiotics are", ["live beneficial microorganisms", "dietary fibres", "vitamins", "preservatives"], "A", "Definition.", "Definitions"],
        ["EASY", "Inulin is an example of a", ["prebiotic", "probiotic", "pathogen", "antibiotic"], "A", "Fermentable fibre.", "Definitions"],
        ["MEDIUM", "A product combining probiotics and prebiotics is a", ["synbiotic", "antibiotic", "postbiotic", "nutraceutical only"], "A", "Combination.", "Definitions"],
        ["MEDIUM", "A probiotic yeast is", ["Saccharomyces boulardii", "Aspergillus flavus", "Candida albicans", "Rhizopus"], "A", "Yeast probiotic.", "Organisms"],
        ["HARD", "Probiotic products typically need viable counts of at least about", ["10⁶–10⁷ CFU/g", "10 CFU/g", "10¹² CFU/g", "1 CFU/g"], "A", "Efficacy.", "Viability"],
        ["HARD", "Probiotics can help lactose-intolerant people because they", ["supply β-galactosidase activity", "remove lactose from blood", "add lactase hormones", "increase lactose"], "A", "Bacterial enzyme.", "Benefits"],
      ],
    },
  },

  "Food Engineering": {
    "Size reduction, homogenisation and mechanical separations": {
      lesson: [
        { id: "f", type: "formula", label: "Size reduction energy", expression: "Rittinger (fine): E = K_R(1/L₂ − 1/L₁);  Kick (coarse): E = K_K ln(L₁/L₂);  Bond: E = W_i(10/√P − 10/√F) (F, P in μm; E in kWh/t)" },
        { id: "eq", type: "table", caption: "Operations", headers: ["Operation", "Equipment and notes"], rows: [["Size reduction", "Hammer, roller (wheat), ball and attrition mills; colloid mills"], ["Homogenisation", "High-pressure valves (≈ 10–25 MPa, two-stage) reduce milk fat globules below 1 μm"], ["Filtration", "Cake filtration, filter aids, constant-pressure operation"], ["Centrifugation", "Cream separators; settling velocity ∝ d²(ρ_s − ρ_l)ω²r/(18μ)"], ["Membranes", "MF, UF (whey protein), NF, RO (juice concentration)"], ["Sieving", "Particle size classification"]] },
        { id: "ex", type: "example", title: "Bond's law", question: "W_i = 10 kWh/t, feed 1000 μm to product 100 μm.", steps: ["E = 10(10/10 − 10/31.6)"], answer: "≈ 6.8 kWh/t" },
      ],
      mcqs: [
        ["EASY", "Milk is homogenised to", ["reduce fat globule size", "remove bacteria", "add vitamins", "concentrate protein"], "A", "Prevent creaming.", "Homogenisation"],
        ["EASY", "Wheat flour milling mainly uses", ["roller mills", "colloid mills", "ball mills only", "membranes"], "A", "Break and reduction rolls.", "Size reduction"],
        ["MEDIUM", "Rittinger's law applies best to", ["fine grinding", "coarse crushing", "membrane separation", "drying"], "A", "Surface area.", "Size reduction"],
        ["MEDIUM", "Whey proteins are concentrated by", ["ultrafiltration", "reverse osmosis only", "sieving", "centrifugation of cells"], "A", "Membrane cut-off.", "Membranes"],
        ["HARD", "Bond's law with W_i = 10 kWh/t, F = 1000 μm and P = 100 μm gives about", ["6.8 kWh/t", "10 kWh/t", "0.68 kWh/t", "68 kWh/t"], "A", "Calculation.", "Size reduction"],
        ["HARD", "In a cream separator, separation velocity increases with", ["the square of droplet diameter and centrifugal acceleration", "fluid viscosity", "smaller density difference", "lower speed"], "A", "Stokes.", "Centrifugation"],
      ],
    },
    "Spray drying and freeze drying": {
      lesson: [
        { id: "sd", type: "text", heading: "Spray drying", body: "Liquid is atomised (rotary disc or nozzle) into hot air (inlet ≈ 150–220 °C, outlet ≈ 70–90 °C). Huge surface area gives drying in seconds, and evaporative cooling keeps droplets near the wet-bulb temperature, protecting heat-sensitive products such as milk powder and instant coffee. Agglomeration improves instant properties." },
        { id: "fd", type: "text", heading: "Freeze drying", body: "Product is frozen, then ice sublimes under vacuum below the triple point of water (611 Pa) during primary drying, keeping product below its collapse temperature (Tg′); secondary drying removes bound water by desorption. Freeze drying preserves structure, flavour and rehydration best but is slow and costly." },
        { id: "f", type: "formula", label: "Moisture content", expression: "dry basis X_db = water/dry solids;  X_db = X_wb/(1 − X_wb)" },
      ],
      mcqs: [
        ["EASY", "Milk powder is usually made by", ["spray drying", "freeze drying", "drum drying only", "sun drying"], "A", "Atomisation.", "Spray drying"],
        ["EASY", "Freeze drying removes water by", ["sublimation of ice", "boiling", "pressing", "osmosis"], "A", "Below triple point.", "Freeze drying"],
        ["MEDIUM", "In spray drying, particles stay relatively cool because of", ["evaporative cooling near the wet-bulb temperature", "low inlet air temperature", "vacuum", "freezing"], "A", "Latent heat.", "Spray drying"],
        ["MEDIUM", "80% moisture on a wet basis equals on a dry basis", ["4 kg water/kg solids", "0.8", "0.25", "1.25"], "A", "0.8/0.2.", "Moisture"],
        ["HARD", "Primary freeze drying must occur below", ["the triple point pressure and the collapse temperature", "atmospheric pressure only", "100 °C only", "the boiling point"], "A", "Structure retention.", "Freeze drying"],
        ["HARD", "Secondary drying in freeze drying removes", ["bound water by desorption", "ice by sublimation", "fat", "protein"], "A", "Final stage.", "Freeze drying"],
      ],
    },
    "Food freezing and crystallisation": {
      lesson: [
        { id: "fz", type: "text", heading: "Freezing", body: "Foods begin freezing slightly below 0 °C (freezing point depression by solutes) after some supercooling; the plateau reflects latent heat removal. Slow freezing forms large extracellular ice crystals that damage cells and cause drip loss; quick freezing (blast, plate, IQF, cryogenic N₂ or CO₂) forms small crystals. Recrystallisation during fluctuating storage coarsens crystals." },
        { id: "f", type: "formula", label: "Plank's freezing time", expression: "t_f = [ρL/(T_f − T_a)]·[P·a/h + R·a²/k];  slab P = 1/2, R = 1/8; cylinder 1/4, 1/16; sphere 1/6, 1/24" },
        { id: "cr", type: "callout", variant: "note", body: "Controlled crystallisation is essential in sugar confectionery, freeze concentration and chocolate tempering (stable cocoa-butter form V)." },
      ],
      mcqs: [
        ["EASY", "Quick freezing produces", ["small ice crystals", "large ice crystals", "no ice", "only supercooled liquid"], "A", "Rapid nucleation.", "Freezing"],
        ["EASY", "IQF stands for", ["individual quick freezing", "instant quality food", "industrial quick filling", "ice quality factor"], "A", "Term.", "Freezing"],
        ["MEDIUM", "Drip loss after thawing is mainly due to", ["cell damage by large ice crystals", "evaporation", "fat oxidation", "Maillard reaction"], "A", "Slow freezing.", "Freezing"],
        ["MEDIUM", "In Plank's equation, the shape factor P for a slab is", ["1/2", "1/4", "1/6", "1"], "A", "Slab.", "Plank"],
        ["HARD", "Plank's equation predicts freezing time increases with", ["thickness and latent heat", "lower latent heat", "higher heat transfer coefficient", "colder medium"], "A", "a and a².", "Plank"],
        ["HARD", "Chocolate tempering aims to crystallise cocoa butter in", ["form V", "form I", "an amorphous state", "form II only"], "A", "Gloss and snap.", "Crystallisation"],
      ],
    },
  },
};
