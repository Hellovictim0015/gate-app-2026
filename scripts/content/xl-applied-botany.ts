// XL · Botany: Plant Breeding, Economic and Applied Botany, Plant Pathology, and Ecology and Environment topics: lessons
// and practice MCQs (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const XL_APPLIED_BOTANY: Record<string, Record<string, TopicContent>> = {
  "Plant Breeding, Genetic Modification, Genome Editing": {
    "Selection, hybridisation and heterosis": {
      lesson: [
        { id: "txt", type: "text", heading: "Breeding methods", body: "Self-pollinated crops (wheat, rice): pure-line selection (Johannsen), mass selection, pedigree method, bulk method, backcross breeding (transferring a gene into an elite cultivar). Cross-pollinated crops (maize): mass selection, recurrent selection, synthetic and composite varieties, hybrids. Vegetatively propagated crops: clonal selection. Hybridisation creates new variability; introduction and mutation breeding are other sources." },
        { id: "het", type: "text", heading: "Heterosis", body: "Heterosis (hybrid vigour; Shull) is the superiority of F₁ over parents. Mid-parent heterosis = (F₁ − MP)/MP × 100; better-parent heterosis (heterobeltiosis) = (F₁ − BP)/BP × 100. Explanations: dominance hypothesis (masking of deleterious recessives), overdominance (heterozygote advantage) and epistasis. Inbreeding depression is the converse. Hybrid seed production relies on male sterility or self-incompatibility; heterosis is lost in F₂." },
        { id: "ex", type: "example", title: "Heterosis", question: "Parents yield 40 and 60; F₁ yields 70.", steps: ["MP = 50 → (70 − 50)/50 = 40%", "BP = 60 → (70 − 60)/60 ≈ 16.7%"], answer: "40% mid-parent; 16.7% better-parent heterosis" },
      ],
      mcqs: [
        ["EASY", "Superiority of F₁ hybrids over parents is", ["heterosis", "inbreeding depression", "segregation", "epistasis only"], "A", "Hybrid vigour.", "Heterosis"],
        ["EASY", "Transferring a single gene into an elite cultivar uses", ["backcross breeding", "mass selection", "bulk method", "clonal selection"], "A", "Recurrent parent.", "Methods"],
        ["MEDIUM", "Parents yielding 40 and 60 with F₁ yielding 70 show mid-parent heterosis of", ["40%", "16.7%", "75%", "20%"], "A", "MP = 50.", "Heterosis"],
        ["MEDIUM", "Pure-line selection was based on the work of", ["Johannsen", "Shull", "Mendel", "Borlaug"], "A", "Beans.", "Methods"],
        ["HARD", "The dominance hypothesis explains heterosis by", ["masking of deleterious recessive alleles", "heterozygote superiority at one locus", "polyploidy", "cytoplasmic effects"], "A", "Theory.", "Heterosis"],
        ["HARD", "Hybrid vigour declines in the F₂ because of", ["segregation and increased homozygosity", "mutation", "male sterility", "polyploidy"], "A", "Inbreeding.", "Heterosis"],
      ],
    },
    "Male sterility": {
      lesson: [
        { id: "txt", type: "text", heading: "Types and use", body: "Male sterility is the failure to produce functional pollen while female fertility is retained; it enables hybrid seed production without manual emasculation. Genetic (nuclear) male sterility (ms genes, recessive) — maintenance is difficult. Cytoplasmic male sterility (CMS) is caused by mitochondrial genes (chimeric ORFs, e.g. T-URF13 in maize T-cytoplasm, which caused susceptibility to southern corn leaf blight in 1970). Cytoplasmic–genetic male sterility uses nuclear restorer-of-fertility (Rf) genes: the three-line system — A line (CMS, rfrf), B line (maintainer: normal cytoplasm, rfrf), R line (restorer, RfRf) — used for hybrid rice (WA cytoplasm), sorghum, sunflower, pearl millet. Two-line systems use environment-sensitive genic male sterility (photoperiod or temperature sensitive, PGMS/TGMS). Transgenic barnase–barstar system and chemical hybridising agents (gametocides) are alternatives." },
      ],
      mcqs: [
        ["EASY", "Male sterility is useful for", ["hybrid seed production", "vegetative propagation", "tissue culture", "mutation breeding"], "A", "Avoids emasculation.", "Use"],
        ["EASY", "Cytoplasmic male sterility is encoded by", ["mitochondrial genes", "chloroplast genes only", "nuclear dominant genes", "plasmids"], "A", "CMS.", "Types"],
        ["MEDIUM", "In the three-line system, the B line is the", ["maintainer", "restorer", "CMS line", "hybrid"], "A", "Normal cytoplasm, rfrf.", "Three-line"],
        ["MEDIUM", "Fertility of a CMS line is restored in the hybrid by", ["nuclear Rf genes", "chloroplast genes", "colchicine", "gibberellin"], "A", "Restorer.", "Three-line"],
        ["HARD", "The 1970 southern corn leaf blight epidemic was linked to", ["T-cytoplasm male sterility in maize", "wheat rust", "rice blast", "potato late blight"], "A", "T-URF13.", "History"],
        ["HARD", "The barnase–barstar system produces male sterility by", ["tapetum-specific expression of a ribonuclease", "mitochondrial mutation", "chemical gametocide", "photoperiod sensitivity"], "A", "Transgenic.", "Types"],
      ],
    },
    "Molecular markers and marker-assisted selection": {
      lesson: [
        { id: "tab", type: "table", caption: "Markers", headers: ["Marker", "Features"], rows: [["RFLP", "Hybridisation-based; codominant; laborious"], ["RAPD", "Random primers, PCR; dominant; poor reproducibility"], ["AFLP", "Restriction + selective PCR; dominant; many loci"], ["SSR (microsatellites)", "PCR of tandem repeats; codominant, multiallelic, highly polymorphic"], ["SNP", "Single base differences; high-throughput arrays and genotyping-by-sequencing"]] },
        { id: "mas", type: "text", heading: "Genetic maps and MAS", body: "Genetic linkage maps order markers by recombination frequency (cM; mapping functions: Haldane, Kosambi); physical maps use bp. QTL mapping links markers to quantitative traits; GWAS uses natural diversity. Marker-assisted selection uses markers tightly linked to (or within) target genes to select plants early, independent of environment: foreground selection, background selection (recover recurrent parent genome faster) and gene pyramiding (e.g. bacterial blight genes Xa21, xa13 in Improved Samba Mahsuri; Sub1 for flood tolerance in rice). Genomic selection predicts breeding values from genome-wide markers." },
      ],
      mcqs: [
        ["EASY", "Microsatellites are also called", ["SSRs", "SNPs", "RAPDs", "AFLPs"], "A", "Simple sequence repeats.", "Markers"],
        ["EASY", "Genetic map distance is measured in", ["centimorgans", "base pairs", "daltons", "kelvin"], "A", "Recombination.", "Maps"],
        ["MEDIUM", "A dominant marker system with poor reproducibility is", ["RAPD", "SSR", "RFLP", "SNP"], "A", "Random primers.", "Markers"],
        ["MEDIUM", "Combining several resistance genes into one variety is", ["gene pyramiding", "backcrossing only", "heterosis", "mutation breeding"], "A", "Durable resistance.", "MAS"],
        ["HARD", "Background selection in MAS speeds", ["recovery of the recurrent parent genome", "mutation rate", "polyploidy", "heterosis"], "A", "Fewer backcrosses.", "MAS"],
        ["HARD", "The Sub1 gene introgressed by MAS into rice confers", ["submergence tolerance", "blast resistance", "drought tolerance", "aroma"], "A", "Swarna-Sub1.", "MAS"],
      ],
    },
    "Haploids, doubled haploids and embryo rescue": {
      lesson: [
        { id: "txt", type: "text", heading: "Haploids", body: "Haploids carry the gametic chromosome number. Production: anther/microspore culture (androgenesis; Guha and Maheshwari 1964 in Datura), ovary/ovule culture (gynogenesis), wide crosses with chromosome elimination (Hordeum vulgare × H. bulbosum; wheat × maize), haploid inducer lines (maize Stock 6 / MATRILINEAL, CENH3 manipulation). Chromosome doubling with colchicine yields doubled haploids — completely homozygous lines in one generation, speeding breeding, mapping populations and mutation studies." },
        { id: "er", type: "text", heading: "Embryo rescue", body: "Embryo rescue cultures immature embryos from wide (interspecific/intergeneric) crosses whose endosperm fails, from early-ripening fruits (e.g. seedless grapes, stone fruits) or seeds with dormancy, on nutrient media. It enabled hybrids such as Triticale-type crosses and transfer of resistance from wild relatives." },
      ],
      mcqs: [
        ["EASY", "Haploid plants can be produced by", ["anther culture", "grafting", "budding", "layering"], "A", "Androgenesis.", "Haploids"],
        ["EASY", "Doubled haploids are", ["completely homozygous", "heterozygous", "triploid", "sterile always"], "A", "Doubling.", "Haploids"],
        ["MEDIUM", "Anther culture haploids were first obtained in Datura by", ["Guha and Maheshwari", "Skoog and Miller", "Haberlandt", "Murashige"], "A", "1964.", "Haploids"],
        ["MEDIUM", "Embryo rescue is used mainly to", ["recover hybrids from wide crosses with failed endosperm", "produce haploids only", "induce mutations", "fix nitrogen"], "A", "Purpose.", "Embryo rescue"],
        ["HARD", "Haploids obtained via Hordeum vulgare × H. bulbosum result from", ["chromosome elimination", "anther culture", "colchicine", "somatic fusion"], "A", "Bulbosum method.", "Haploids"],
        ["HARD", "Chromosome doubling of haploids is usually induced with", ["colchicine", "2,4-D", "kinetin", "ethylene"], "A", "Spindle inhibitor.", "Haploids"],
      ],
    },
    "Micropropagation and somatic embryogenesis": {
      lesson: [
        { id: "mp", type: "text", heading: "Micropropagation", body: "Clonal propagation of plants in vitro on defined media (Murashige and Skoog, MS medium) under aseptic conditions. Stages: 0 — mother plant selection; I — establishment of explant (surface sterilisation); II — multiplication (axillary shoot proliferation with cytokinin, adventitious shoots); III — rooting (auxin); IV — hardening and acclimatisation. Meristem (shoot tip) culture produces virus-free plants (with thermotherapy). Advantages: rapid, year-round, true-to-type mass propagation (banana, orchids, potato, sugarcane). Risks: somaclonal variation, vitrification (hyperhydricity), contamination." },
        { id: "se", type: "text", heading: "Somatic embryogenesis", body: "Somatic cells form bipolar embryos (with shoot and root poles and no vascular connection to the explant) directly or via embryogenic callus, typically induced by 2,4-D and matured on auxin-free medium; first shown in carrot (Steward, Reinert 1958). Embryos pass through globular, heart, torpedo and cotyledonary stages; used for mass propagation, artificial seeds and transformation." },
      ],
      mcqs: [
        ["EASY", "The most widely used plant tissue culture medium is", ["MS medium", "LB medium", "PDA", "nutrient broth"], "A", "Murashige and Skoog.", "Micropropagation"],
        ["EASY", "Virus-free plants can be obtained by", ["meristem culture", "callus culture with 2,4-D only", "pollen culture", "grafting onto infected stock"], "A", "Virus gradient.", "Micropropagation"],
        ["MEDIUM", "Somatic embryogenesis was first demonstrated in", ["carrot", "tobacco", "Arabidopsis", "rice"], "A", "Steward, Reinert.", "Somatic embryogenesis"],
        ["MEDIUM", "Rooting of micropropagated shoots is promoted by", ["auxin", "cytokinin only", "ABA", "ethylene"], "A", "Stage III.", "Micropropagation"],
        ["HARD", "Somatic embryos differ from adventitious shoots in being", ["bipolar without vascular connection to the explant", "unipolar", "always haploid", "derived only from zygotes"], "A", "Bipolar.", "Somatic embryogenesis"],
        ["HARD", "The glassy, water-soaked appearance of cultured shoots is", ["hyperhydricity (vitrification)", "somaclonal variation", "necrosis", "etiolation"], "A", "Problem.", "Micropropagation"],
      ],
    },
    "Cre-lox recombination and chemical mutagenesis": {
      lesson: [
        { id: "cre", type: "text", heading: "Site-specific recombination", body: "Cre recombinase (bacteriophage P1) recombines DNA between two 34 bp loxP sites: same orientation → excision of the intervening segment; opposite orientation → inversion; on different molecules → integration/translocation. Uses: marker gene removal from transgenic plants, conditional (tissue-specific or inducible) gene activation or knockout, gene stacking, and generation of genetic mosaics/chimeras (clonal sectors) for cell-lineage analysis. Similar systems: FLP/FRT (yeast), R/RS." },
        { id: "mut", type: "text", heading: "Chemical mutagenesis", body: "Ethyl methanesulphonate (EMS) alkylates guanine (O⁶-ethylguanine), causing mostly G:C → A:T transitions; other agents: sodium azide (barley), MNU, ENU, base analogues, intercalating agents (frameshifts). Physical mutagens: gamma rays, X-rays, fast neutrons (deletions), ion beams. Mutant populations support forward genetics and TILLING (targeting induced local lesions in genomes) for reverse genetics. Mutation breeding has released thousands of varieties (FAO/IAEA database)." },
      ],
      mcqs: [
        ["EASY", "Cre recombinase recognises", ["loxP sites", "T-DNA borders", "restriction sites", "promoters"], "A", "P1 phage.", "Cre-lox"],
        ["EASY", "EMS is a", ["chemical mutagen", "plant hormone", "restriction enzyme", "vector"], "A", "Alkylating.", "Mutagenesis"],
        ["MEDIUM", "Two loxP sites in the same orientation lead to", ["excision of the intervening DNA", "inversion", "duplication", "no change"], "A", "Orientation.", "Cre-lox"],
        ["MEDIUM", "EMS mainly causes", ["G:C to A:T transitions", "frameshifts", "large deletions", "transversions only"], "A", "O⁶-ethylguanine.", "Mutagenesis"],
        ["HARD", "TILLING is a technique for", ["reverse genetics in mutagenised populations", "phylogenetics", "protein purification", "tissue culture"], "A", "Local lesions.", "Mutagenesis"],
        ["HARD", "A common use of Cre-lox in transgenic crops is", ["removal of selectable marker genes", "inducing polyploidy", "producing haploids", "virus elimination"], "A", "Clean transgenics.", "Cre-lox"],
      ],
    },
  },

  "Economic and Applied Botany": {
    "Cereals and pulses": {
      lesson: [
        { id: "tab", type: "table", caption: "Major cereals and pulses", headers: ["Crop", "Botanical name and notes"], rows: [["Rice", "Oryza sativa (Poaceae); staple of Asia; kharif"], ["Wheat", "Triticum aestivum (hexaploid); rabi"], ["Maize", "Zea mays; C4; food, feed, starch"], ["Millets", "Pearl millet (Pennisetum glaucum), finger millet/ragi (Eleusine coracana, rich in calcium), sorghum (Sorghum bicolor)"], ["Chickpea", "Cicer arietinum (Fabaceae); largest Indian pulse"], ["Pigeon pea", "Cajanus cajan (arhar/tur)"], ["Lentil, mung, urad", "Lens culinaris, Vigna radiata, V. mungo"], ["Soybean", "Glycine max; oilseed legume; ~40% protein"]] },
        { id: "nt", type: "callout", variant: "note", body: "Cereals provide carbohydrates and are limited in lysine; pulses provide protein (limited in methionine) and fix nitrogen; cereal–pulse combinations improve protein quality. 2023 was the International Year of Millets." },
      ],
      mcqs: [
        ["EASY", "The botanical name of rice is", ["Oryza sativa", "Triticum aestivum", "Zea mays", "Cicer arietinum"], "A", "Poaceae.", "Cereals"],
        ["EASY", "Pulses belong to the family", ["Fabaceae", "Poaceae", "Solanaceae", "Malvaceae"], "A", "Legumes.", "Pulses"],
        ["MEDIUM", "Finger millet (ragi) is notably rich in", ["calcium", "vitamin C", "lysine only", "fat"], "A", "Nutrition.", "Cereals"],
        ["MEDIUM", "Cereal proteins are typically limited in", ["lysine", "methionine", "leucine", "glycine"], "A", "Complementation.", "Nutrition"],
        ["HARD", "Pigeon pea is", ["Cajanus cajan", "Cicer arietinum", "Lens culinaris", "Vigna mungo"], "A", "Arhar.", "Pulses"],
        ["HARD", "The International Year of Millets was", ["2023", "2016", "2020", "2025"], "A", "UN.", "Cereals"],
      ],
    },
    "Fibre, timber, sugar and rubber plants": {
      lesson: [
        { id: "tab", type: "table", caption: "Plants and products", headers: ["Product", "Sources"], rows: [["Surface fibres", "Cotton (Gossypium spp., seed hairs; Malvaceae)"], ["Bast fibres", "Jute (Corchorus capsularis, C. olitorius), flax (Linum usitatissimum), hemp, sunn hemp (Crotalaria juncea)"], ["Leaf/structural fibres", "Sisal (Agave), coir (Cocos nucifera mesocarp), Manila hemp (Musa textilis)"], ["Timber", "Teak (Tectona grandis), sal (Shorea robusta), sheesham (Dalbergia sissoo), deodar (Cedrus deodara), red sanders"], ["Sugar", "Sugarcane (Saccharum officinarum, C4), sugar beet (Beta vulgaris)"], ["Rubber", "Para rubber (Hevea brasiliensis, Euphorbiaceae; latex cis-polyisoprene; tapping); guayule"]] },
        { id: "ind", type: "callout", variant: "note", body: "Industrialisation shifted fibre economies: synthetic polymers and plastics replaced jute sacking and natural fibres in many uses, though environmental concerns are reviving natural fibres and biodegradable materials." },
      ],
      mcqs: [
        ["EASY", "Cotton fibres are", ["seed hairs", "bast fibres", "leaf fibres", "fruit wall fibres"], "A", "Surface fibre.", "Fibres"],
        ["EASY", "Natural rubber is obtained mainly from", ["Hevea brasiliensis", "Ficus elastica", "Tectona grandis", "Shorea robusta"], "A", "Para rubber.", "Rubber"],
        ["MEDIUM", "Jute is obtained from", ["Corchorus", "Linum", "Agave", "Cocos"], "A", "Bast fibre.", "Fibres"],
        ["MEDIUM", "Coir is extracted from the", ["mesocarp of coconut", "seeds of cotton", "leaves of sisal", "stems of flax"], "A", "Fruit.", "Fibres"],
        ["HARD", "Teak timber comes from", ["Tectona grandis", "Shorea robusta", "Dalbergia sissoo", "Cedrus deodara"], "A", "Lamiaceae.", "Timber"],
        ["HARD", "Natural rubber is chemically", ["cis-1,4-polyisoprene", "trans-polyisoprene only", "cellulose", "polyester"], "A", "Latex.", "Rubber"],
      ],
    },
    "Beverages, oils, gums, dyes and pigments": {
      lesson: [
        { id: "tab", type: "table", caption: "Products", headers: ["Group", "Examples"], rows: [["Beverages", "Tea (Camellia sinensis; leaves; caffeine, theaflavins), coffee (Coffea arabica, C. canephora; seeds), cocoa (Theobroma cacao; theobromine)"], ["Oils", "Groundnut (Arachis hypogaea), mustard (Brassica juncea), sunflower, soybean, coconut, oil palm (Elaeis guineensis), sesame, castor (industrial; ricinoleic acid)"], ["Gums and resins", "Gum arabic (Acacia senegal), guar gum (Cyamopsis tetragonoloba), karaya; resins: turpentine and rosin (Pinus), lac (insect on host trees)"], ["Dyes", "Indigo (Indigofera tinctoria), henna (Lawsonia inermis), madder, Bixa orellana (annatto)"], ["Pigments", "Saffron (Crocus sativus; crocin), turmeric (curcumin), beetroot betalains, chlorophyll"]] },
      ],
      mcqs: [
        ["EASY", "Tea is obtained from the leaves of", ["Camellia sinensis", "Coffea arabica", "Theobroma cacao", "Cola nitida"], "A", "Beverage.", "Beverages"],
        ["EASY", "Henna dye comes from", ["Lawsonia inermis", "Indigofera tinctoria", "Bixa orellana", "Crocus sativus"], "A", "Dyes.", "Dyes"],
        ["MEDIUM", "Guar gum is obtained from", ["Cyamopsis tetragonoloba", "Acacia senegal", "Pinus", "Sterculia"], "A", "Seed endosperm.", "Gums"],
        ["MEDIUM", "The main alkaloid of cocoa is", ["theobromine", "caffeine only", "nicotine", "morphine"], "A", "Cocoa.", "Beverages"],
        ["HARD", "Castor oil is important industrially because of its", ["ricinoleic acid", "linoleic acid", "erucic acid", "palmitic acid"], "A", "Hydroxy fatty acid.", "Oils"],
        ["HARD", "Annatto, a food colour, comes from", ["Bixa orellana", "Curcuma longa", "Crocus sativus", "Rubia cordifolia"], "A", "Bixin.", "Pigments"],
      ],
    },
    "Medicinal plants, drugs and narcotics": {
      lesson: [
        { id: "tab", type: "table", caption: "Plant-derived drugs", headers: ["Plant", "Drug and use"], rows: [["Catharanthus roseus", "Vinblastine, vincristine (anticancer)"], ["Taxus brevifolia/baccata", "Taxol (paclitaxel; anticancer)"], ["Rauvolfia serpentina", "Reserpine (antihypertensive)"], ["Cinchona", "Quinine (antimalarial)"], ["Artemisia annua", "Artemisinin (antimalarial)"], ["Digitalis purpurea", "Digoxin (cardiac glycoside)"], ["Atropa belladonna, Datura", "Atropine, scopolamine"], ["Papaver somniferum", "Morphine, codeine (narcotic analgesics)"], ["Cannabis sativa", "THC (psychoactive)"], ["Erythroxylum coca", "Cocaine (local anaesthetic, narcotic)"], ["Ayurvedic", "Withania (ashwagandha), Ocimum (tulsi), Phyllanthus emblica (amla), Andrographis"]] },
        { id: "nt", type: "callout", variant: "note", body: "Narcotics are regulated in India under the NDPS Act 1985. Pharmacognosy and ethnobotany guide drug discovery; overharvesting threatens species (Taxus, Rauvolfia), motivating cultivation and cell culture production." },
      ],
      mcqs: [
        ["EASY", "Quinine is obtained from", ["Cinchona", "Rauvolfia", "Digitalis", "Catharanthus"], "A", "Antimalarial.", "Drugs"],
        ["EASY", "Morphine is obtained from", ["Papaver somniferum", "Cannabis sativa", "Erythroxylum coca", "Atropa belladonna"], "A", "Opium.", "Narcotics"],
        ["MEDIUM", "Vinblastine and vincristine come from", ["Catharanthus roseus", "Taxus baccata", "Podophyllum", "Camptotheca"], "A", "Periwinkle.", "Drugs"],
        ["MEDIUM", "Reserpine, an antihypertensive, is from", ["Rauvolfia serpentina", "Digitalis purpurea", "Withania somnifera", "Ocimum sanctum"], "A", "Sarpagandha.", "Drugs"],
        ["HARD", "Digoxin, a cardiac glycoside, comes from", ["Digitalis", "Datura", "Cinchona", "Ephedra"], "A", "Foxglove.", "Drugs"],
        ["HARD", "In India, narcotic drugs are regulated under the", ["NDPS Act 1985", "Drugs and Cosmetics Act only", "Biological Diversity Act 2002", "Seeds Act 1966"], "A", "Law.", "Narcotics"],
      ],
    },
    "Economic importance of algae, fungi, lichens and bacteria": {
      lesson: [
        { id: "tab", type: "table", caption: "Uses", headers: ["Group", "Economic importance"], rows: [["Algae", "Food and protein (Spirulina, Porphyra/nori, Chlorella), agar (Gelidium, Gracilaria), carrageenan (Chondrus), alginates (brown algae), diatomaceous earth, biofertiliser (Anabaena, Nostoc in rice; Azolla–Anabaena), biofuels; harmful blooms"], ["Fungi", "Food (mushrooms: Agaricus, Pleurotus), fermentation (Saccharomyces: bread, beer, wine), antibiotics (Penicillium: penicillin; cephalosporin), enzymes, citric acid (Aspergillus niger), cyclosporin (Tolypocladium), mycorrhiza, biocontrol (Trichoderma); plant pathogens and mycotoxins"], ["Lichens", "Bioindicators of SO₂ pollution, pioneers in succession, dyes (litmus from Roccella), food (reindeer moss), medicines (usnic acid)"], ["Bacteria", "Nitrogen fixation (Rhizobium, Azotobacter), dairy (Lactobacillus), vinegar (Acetobacter), antibiotics (Streptomyces), biopesticides (Bacillus thuringiensis), insulin via recombinant E. coli, bioremediation"]] },
      ],
      mcqs: [
        ["EASY", "Agar is obtained from", ["red algae such as Gelidium", "brown algae", "fungi", "bacteria"], "A", "Phycocolloid.", "Algae"],
        ["EASY", "Lichens are good indicators of", ["sulphur dioxide pollution", "soil fertility only", "groundwater", "radiation"], "A", "Sensitive.", "Lichens"],
        ["MEDIUM", "Citric acid is produced industrially by", ["Aspergillus niger", "Saccharomyces cerevisiae", "Penicillium notatum", "Rhizopus"], "A", "Fermentation.", "Fungi"],
        ["MEDIUM", "The Azolla–Anabaena association is used as", ["a biofertiliser in rice", "a biopesticide", "an antibiotic source", "a timber source"], "A", "N fixation.", "Algae"],
        ["HARD", "Litmus is obtained from the lichen", ["Roccella", "Usnea", "Cladonia", "Parmelia"], "A", "pH indicator.", "Lichens"],
        ["HARD", "Cyclosporin A, an immunosuppressant, is produced by", ["Tolypocladium inflatum", "Streptomyces griseus", "Penicillium chrysogenum", "Bacillus subtilis"], "A", "Fungus.", "Fungi"],
      ],
    },
    "Major Indian cash crops": {
      lesson: [
        { id: "txt", type: "text", heading: "Cash crops", body: "Cash crops are grown mainly for sale: cotton (Gujarat, Maharashtra, Telangana; Bt cotton dominant), sugarcane (Uttar Pradesh, Maharashtra, Karnataka; India is the 2nd largest sugar producer), jute (West Bengal; 'golden fibre'), tea (Assam, West Bengal — Darjeeling, Nilgiris), coffee (Karnataka, Kerala, Tamil Nadu), rubber (Kerala), spices (pepper, cardamom — Kerala; India 'land of spices'), tobacco (Andhra Pradesh, Gujarat), oilseeds (groundnut, mustard, soybean), coconut, arecanut and cashew. Commodity Boards (Tea Board, Coffee Board, Rubber Board, Spices Board) support them; MSP covers some cash crops (cotton, jute, sugarcane via FRP)." },
      ],
      mcqs: [
        ["EASY", "The 'golden fibre' of India is", ["jute", "cotton", "silk", "coir"], "A", "West Bengal.", "Crops"],
        ["EASY", "Most of India's natural rubber is produced in", ["Kerala", "Punjab", "Rajasthan", "Bihar"], "A", "Rubber Board.", "Crops"],
        ["MEDIUM", "The leading coffee-producing state in India is", ["Karnataka", "Assam", "Gujarat", "Punjab"], "A", "Chikmagalur.", "Crops"],
        ["MEDIUM", "The price for sugarcane set by the Centre is the", ["Fair and Remunerative Price", "MSP for wheat", "issue price", "procurement price only"], "A", "FRP.", "Policy"],
        ["HARD", "Darjeeling tea comes from", ["West Bengal", "Assam", "Kerala", "Himachal Pradesh"], "A", "GI tag.", "Crops"],
        ["HARD", "Commodity boards supporting cash crops include the", ["Spices Board", "FSSAI", "NABARD", "ICMR"], "A", "Ministry of Commerce.", "Policy"],
      ],
    },
    "Genetically modified crops and their regulation": {
      lesson: [
        { id: "txt", type: "text", heading: "GM crops", body: "Bt crops express Bacillus thuringiensis Cry toxins (cry1Ac, cry2Ab) active against lepidopteran pests: Bt cotton (approved in India 2002 — the only GM food/fibre crop widely commercialised in India; pink bollworm resistance has since evolved), Bt brinjal (moratorium in India 2010; grown in Bangladesh). Golden rice expresses phytoene synthase (daffodil/maize) and crtI (bacterial) for β-carotene in endosperm (vitamin A deficiency). Herbicide-tolerant crops (glyphosate-resistant EPSPS), Flavr Savr tomato (antisense polygalacturonase), GM mustard DMH-11 (barnase–barstar hybrid; environmental release approved 2022)." },
        { id: "reg", type: "text", heading: "Regulation", body: "India: Rules 1989 under the Environment (Protection) Act 1986; Genetic Engineering Appraisal Committee (GEAC, MoEFCC) approves environmental release; RCGM and IBSCs oversee research; FSSAI for GM food. International: Cartagena Protocol on Biosafety (2000/2003) under CBD. Concerns: gene flow, resistance evolution (refuge strategy), non-target effects, labelling, IPR and farmer seed rights. Genome-edited SDN-1 and SDN-2 plants without foreign DNA were exempted from GM rules in India in 2022; India released two genome-edited rice varieties in 2025." },
      ],
      mcqs: [
        ["EASY", "Bt crops produce toxins derived from", ["Bacillus thuringiensis", "Agrobacterium tumefaciens", "E. coli", "Rhizobium"], "A", "Cry proteins.", "GM crops"],
        ["EASY", "Golden rice is engineered to produce", ["β-carotene", "insulin", "Bt toxin", "vitamin C"], "A", "Provitamin A.", "GM crops"],
        ["MEDIUM", "In India, environmental release of GM crops is approved by", ["GEAC", "FSSAI", "ICAR", "BIS"], "A", "MoEFCC.", "Regulation"],
        ["MEDIUM", "Bt cotton was approved for commercial cultivation in India in", ["2002", "1996", "2010", "2022"], "A", "Year.", "GM crops"],
        ["HARD", "The international treaty governing transboundary movement of GMOs is the", ["Cartagena Protocol", "Nagoya Protocol", "Kyoto Protocol", "Montreal Protocol"], "A", "Biosafety.", "Regulation"],
        ["HARD", "Refuges of non-Bt plants are planted to", ["delay evolution of pest resistance", "increase yield directly", "attract pollinators", "fix nitrogen"], "A", "Resistance management.", "Regulation"],
      ],
    },
    "Chemical biology of phytochemicals": {
      lesson: [
        { id: "txt", type: "text", heading: "Phytochemicals and their targets", body: "Chemical biology studies how plant small molecules interact with biological targets. Examples: taxol stabilises microtubules (blocks mitosis); colchicine and vinblastine depolymerise/bind tubulin; camptothecin inhibits topoisomerase I; podophyllotoxin derivatives (etoposide) inhibit topoisomerase II; artemisinin's endoperoxide bridge, activated by haem iron, generates radicals killing Plasmodium; curcumin and resveratrol modulate multiple signalling pathways (antioxidant, anti-inflammatory; low bioavailability); flavonoids and polyphenols act as antioxidants; capsaicin activates TRPV1; nicotine acts on nicotinic acetylcholine receptors; forskolin activates adenylyl cyclase; cardiac glycosides inhibit Na⁺/K⁺-ATPase. Tools: bioassay-guided fractionation, target identification (affinity probes), metabolic engineering of pathways in microbes (semi-synthetic artemisinin in yeast)." },
      ],
      mcqs: [
        ["EASY", "Taxol acts by", ["stabilising microtubules", "inhibiting DNA polymerase", "blocking sodium channels", "inhibiting ATP synthase"], "A", "Anti-mitotic.", "Targets"],
        ["EASY", "Capsaicin from chilli activates the", ["TRPV1 receptor", "nicotinic receptor", "GABA receptor", "insulin receptor"], "A", "Heat sensation.", "Targets"],
        ["MEDIUM", "Camptothecin inhibits", ["topoisomerase I", "topoisomerase II", "RNA polymerase II", "reverse transcriptase"], "A", "Anticancer.", "Targets"],
        ["MEDIUM", "Artemisinin's activity depends on its", ["endoperoxide bridge", "nitrogen ring", "glycoside group", "metal centre"], "A", "Radicals.", "Targets"],
        ["HARD", "Forskolin is used experimentally to activate", ["adenylyl cyclase", "phospholipase C", "protein kinase C directly", "guanylyl cyclase"], "A", "cAMP.", "Targets"],
        ["HARD", "Semi-synthetic artemisinin was achieved by engineering", ["yeast to produce artemisinic acid", "E. coli to make taxol", "tobacco to make morphine", "rice to make quinine"], "A", "Keasling.", "Metabolic engineering"],
      ],
    },
    "Post-harvest processing of tea and essential oils": {
      lesson: [
        { id: "tea", type: "text", heading: "Tea processing", body: "Black tea (orthodox or CTC — crush, tear, curl): plucking (two leaves and a bud) → withering (moisture loss, enzyme changes) → rolling/CTC (cell disruption) → fermentation (oxidation of catechins by polyphenol oxidase to theaflavins and thearubigins, giving colour and briskness) → drying/firing → sorting and grading. Green tea is steamed or pan-fired to inactivate enzymes, preventing oxidation; oolong is partially oxidised; white tea minimally processed. Caffeine and L-theanine contribute stimulation and taste." },
        { id: "eo", type: "text", heading: "Essential oils", body: "Volatile aromatic oils (mainly terpenoids and phenylpropanoids) from aromatic plants: mint (menthol), lemongrass (citral), citronella, eucalyptus (cineole), sandalwood (santalols), rose, vetiver, clove (eugenol). Extraction: steam or hydrodistillation (most common), expression (citrus peel), solvent extraction (concretes, absolutes), enfleurage, supercritical CO₂ extraction. Post-harvest handling (wilting, drying), distillation time and storage away from light and oxygen affect yield and quality; CIMAP (Lucknow) leads Indian aromatic crop development (Aroma Mission)." },
      ],
      mcqs: [
        ["EASY", "The 'fermentation' step in black tea is actually", ["enzymatic oxidation of polyphenols", "yeast fermentation", "bacterial fermentation", "drying"], "A", "Polyphenol oxidase.", "Tea"],
        ["EASY", "The most common method of extracting essential oils is", ["steam distillation", "cold pressing for all oils", "fermentation", "chromatography"], "A", "Volatile oils.", "Essential oils"],
        ["MEDIUM", "Green tea differs from black tea because enzymes are", ["inactivated early by heat", "allowed to act fully", "added externally", "removed by washing"], "A", "No oxidation.", "Tea"],
        ["MEDIUM", "Citrus peel oils are commonly obtained by", ["expression", "steam distillation only", "enfleurage", "solvent extraction only"], "A", "Cold pressing.", "Essential oils"],
        ["HARD", "Theaflavins and thearubigins in black tea are formed from", ["catechins", "caffeine", "theanine", "chlorophyll"], "A", "Oxidation.", "Tea"],
        ["HARD", "The main constituent of lemongrass oil is", ["citral", "menthol", "eugenol", "cineole"], "A", "Aldehyde.", "Essential oils"],
      ],
    },
  },

  "Plant Pathology": {
    "Nature and classification of plant diseases": {
      lesson: [
        { id: "txt", type: "text", heading: "Concepts", body: "A plant disease is a sustained abnormal change in structure or function caused by a pathogen or environmental factor. Disease triangle: susceptible host, virulent pathogen and favourable environment (disease tetrahedron adds time/humans). Koch's postulates establish causality. Classification: by cause — infectious/biotic (fungi, oomycetes, bacteria, phytoplasmas, viruses, viroids, nematodes, parasitic plants) vs non-infectious/abiotic (nutrient deficiency, pollutants, temperature); by occurrence — endemic, epidemic, sporadic, pandemic; by symptoms — rots, wilts, blights, rusts, smuts, mildews, leaf spots, cankers, galls, mosaics; by plant part affected; by spread — soil-, seed- or air-borne. Historical epidemics: Irish potato famine (Phytophthora infestans, 1845) and Bengal famine (Helminthosporium/Cochliobolus brown spot of rice, 1943)." },
      ],
      mcqs: [
        ["EASY", "The disease triangle consists of host, pathogen and", ["environment", "farmer", "fertiliser", "weather only in winter"], "A", "Concept.", "Concepts"],
        ["EASY", "The Irish potato famine was caused by", ["Phytophthora infestans", "Puccinia graminis", "Xanthomonas oryzae", "TMV"], "A", "Late blight.", "History"],
        ["MEDIUM", "Diseases caused by nutrient deficiency are", ["non-infectious", "infectious", "viral", "fungal"], "A", "Abiotic.", "Classification"],
        ["MEDIUM", "A disease constantly present in a region at moderate levels is", ["endemic", "epidemic", "pandemic", "sporadic"], "A", "Occurrence.", "Classification"],
        ["HARD", "The 1943 Bengal famine is associated with", ["brown spot of rice", "rice blast", "wheat rust", "late blight"], "A", "Cochliobolus miyabeanus.", "History"],
        ["HARD", "Causality of a pathogen is established by", ["Koch's postulates", "Mendel's laws", "Hardy–Weinberg", "Liebig's law"], "A", "Proof.", "Concepts"],
      ],
    },
    "Fungal diseases of crops": {
      lesson: [
        { id: "tab", type: "table", caption: "Important fungal and oomycete diseases", headers: ["Disease", "Pathogen"], rows: [["Rice blast", "Magnaporthe oryzae (Pyricularia)"], ["Wheat stem (black) rust", "Puccinia graminis tritici (heteroecious: barberry alternate host; Ug99 race)"], ["Wheat brown and yellow rust", "P. triticina, P. striiformis"], ["Loose smut of wheat", "Ustilago tritici (internally seed-borne)"], ["Late blight of potato", "Phytophthora infestans (oomycete)"], ["Downy mildew of grapes / bajra", "Plasmopara viticola / Sclerospora graminicola"], ["Red rot of sugarcane", "Colletotrichum falcatum"], ["Wilt of cotton, pigeon pea", "Fusarium spp."], ["Powdery mildew", "Erysiphe, Blumeria (obligate biotrophs)"], ["Tikka disease of groundnut", "Cercospora spp."]] },
      ],
      mcqs: [
        ["EASY", "Rice blast is caused by", ["Magnaporthe oryzae", "Puccinia graminis", "Ustilago tritici", "Xanthomonas oryzae"], "A", "Fungus.", "Diseases"],
        ["EASY", "Late blight of potato is caused by an", ["oomycete", "bacterium", "virus", "nematode"], "A", "Phytophthora.", "Diseases"],
        ["MEDIUM", "The alternate host of wheat stem rust is", ["barberry", "maize", "oak", "rice"], "A", "Heteroecious.", "Rusts"],
        ["MEDIUM", "Red rot of sugarcane is caused by", ["Colletotrichum falcatum", "Fusarium oxysporum", "Cercospora", "Erysiphe"], "A", "Disease.", "Diseases"],
        ["HARD", "Loose smut of wheat is controlled by hot-water seed treatment because it is", ["internally seed-borne", "soil-borne only", "air-borne only", "insect-borne"], "A", "Embryo infection.", "Smuts"],
        ["HARD", "Ug99 is a virulent race of", ["wheat stem rust", "rice blast", "potato late blight", "cotton wilt"], "A", "Uganda 1999.", "Rusts"],
      ],
    },
    "Bacterial, viral and nematode diseases": {
      lesson: [
        { id: "tab", type: "table", caption: "Examples", headers: ["Pathogen type", "Diseases"], rows: [["Bacteria", "Bacterial blight of rice (Xanthomonas oryzae pv. oryzae), citrus canker (X. citri), crown gall (Agrobacterium tumefaciens), bacterial wilt (Ralstonia solanacearum), soft rot (Pectobacterium), fire blight (Erwinia amylovora)"], ["Phytoplasmas", "Little leaf of brinjal, sesame phyllody (insect-transmitted, wall-less)"], ["Viruses", "Tobacco mosaic (TMV), rice tungro (leafhopper), banana bunchy top (aphid), yellow vein mosaic of bhindi and cotton leaf curl (begomoviruses, whitefly), papaya ringspot"], ["Viroids", "Potato spindle tuber viroid (naked circular RNA)"], ["Nematodes", "Root-knot (Meloidogyne; galls), cyst nematodes (Heterodera, Globodera), ear-cockle of wheat (Anguina tritici)"]] },
      ],
      mcqs: [
        ["EASY", "Crown gall is caused by", ["Agrobacterium tumefaciens", "Xanthomonas oryzae", "TMV", "Meloidogyne"], "A", "Tumour.", "Bacteria"],
        ["EASY", "Root-knot disease is caused by", ["Meloidogyne nematodes", "Fusarium", "Ralstonia", "viroids"], "A", "Galls.", "Nematodes"],
        ["MEDIUM", "Bacterial blight of rice is caused by", ["Xanthomonas oryzae pv. oryzae", "Pseudomonas syringae", "Erwinia amylovora", "Ralstonia solanacearum"], "A", "Pathogen.", "Bacteria"],
        ["MEDIUM", "Cotton leaf curl virus is transmitted by", ["whiteflies", "aphids", "leafhoppers", "mites"], "A", "Begomovirus.", "Viruses"],
        ["HARD", "Viroids differ from viruses in", ["lacking a protein coat", "having DNA genomes", "being larger", "infecting only animals"], "A", "Naked RNA.", "Viroids"],
        ["HARD", "Little leaf of brinjal is caused by a", ["phytoplasma", "fungus", "nematode", "viroid"], "A", "Wall-less.", "Phytoplasmas"],
      ],
    },
    "Disease control and mechanisms of pathogenesis": {
      lesson: [
        { id: "ctl", type: "text", heading: "Control", body: "Integrated disease management combines: exclusion (quarantine), cultural practices (crop rotation, sanitation, resistant varieties, adjusting sowing dates), chemical control (fungicides: Bordeaux mixture — the first, Millardet 1885; dithiocarbamates like mancozeb; systemic triazoles and strobilurins; seed treatment; bactericides like streptocycline/copper), biological control (Trichoderma, Pseudomonas fluorescens, Bacillus subtilis, mycoviruses, hypovirulence), vector control for viruses, host resistance and transgenic/RNAi approaches." },
        { id: "pat", type: "text", heading: "Pathogenesis", body: "Pathogens enter through stomata, wounds or by direct penetration (appressoria with turgor pressure in Magnaporthe). They use cell-wall-degrading enzymes (pectinases, cellulases), toxins (host-specific: HC-toxin, victorin; non-specific: tentoxin), growth regulators (Agrobacterium auxin and cytokinin genes; Gibberella GA), effectors delivered by type III secretion (bacteria) or haustoria (fungi/oomycetes) to suppress immunity, and extracellular polysaccharides blocking xylem (wilts). Lifestyles: biotrophs, necrotrophs, hemibiotrophs." },
      ],
      mcqs: [
        ["EASY", "Bordeaux mixture contains", ["copper sulphate and lime", "sulphur only", "mercury", "streptomycin"], "A", "Millardet.", "Control"],
        ["EASY", "A biocontrol fungus widely used against soil pathogens is", ["Trichoderma", "Fusarium", "Puccinia", "Pythium"], "A", "Antagonist.", "Control"],
        ["MEDIUM", "Pathogens that feed on living tissue without killing it are", ["biotrophs", "necrotrophs", "saprophytes", "hemibiotrophs only"], "A", "Lifestyle.", "Pathogenesis"],
        ["MEDIUM", "Bacteria deliver effectors into plant cells via", ["type III secretion systems", "haustoria", "appressoria", "plasmodesmata only"], "A", "Injectisome.", "Pathogenesis"],
        ["HARD", "Magnaporthe oryzae penetrates leaves using", ["melanised appressoria generating high turgor", "stomata only", "insect vectors", "roots"], "A", "Mechanical force.", "Pathogenesis"],
        ["HARD", "Victorin and HC-toxin are examples of", ["host-specific toxins", "non-specific toxins", "plant hormones", "fungicides"], "A", "Specificity.", "Pathogenesis"],
      ],
    },
    "Plant immunity: PTI, ETI and the gene-for-gene concept": {
      lesson: [
        { id: "txt", type: "text", heading: "Two layers of immunity", body: "Basal (PAMP-triggered) immunity: pattern recognition receptors (receptor kinases such as FLS2 recognising bacterial flagellin flg22, EFR for EF-Tu, CERK1 for chitin) detect microbe-associated molecular patterns, triggering ROS burst, Ca²⁺ influx, MAPK cascades, callose deposition and defence genes. Pathogens deliver effectors to suppress PTI (effector-triggered susceptibility). Plants evolved intracellular NLR resistance (R) proteins that recognise effectors directly or indirectly (guard hypothesis: RIN4 guarded by RPM1/RPS2), triggering effector-triggered immunity — stronger, often with hypersensitive response (zig-zag model, Jones and Dangl 2006)." },
        { id: "gfg", type: "text", heading: "Gene-for-gene concept", body: "Flor (1940s, flax rust) proposed that for each resistance gene in the host there is a corresponding avirulence (Avr) gene in the pathogen; resistance (incompatibility) occurs only when a dominant R allele meets the matching dominant Avr allele. Vertical (race-specific) vs horizontal (polygenic) resistance; boom-and-bust cycles when pathogens lose Avr genes." },
      ],
      mcqs: [
        ["EASY", "The gene-for-gene concept was proposed by", ["H. H. Flor", "Koch", "Mendel", "Vavilov"], "A", "Flax rust.", "Gene-for-gene"],
        ["EASY", "Pattern recognition receptors detect", ["microbe-associated molecular patterns", "plant hormones only", "light", "water"], "A", "PAMPs.", "PTI"],
        ["MEDIUM", "FLS2 recognises bacterial", ["flagellin", "chitin", "lipopolysaccharide only", "DNA"], "A", "flg22.", "PTI"],
        ["MEDIUM", "Most plant R proteins that recognise effectors belong to the", ["NLR family", "GPCR family", "ion channel family", "histone family"], "A", "NB-LRR.", "ETI"],
        ["HARD", "In the gene-for-gene model, resistance occurs when", ["a host R allele matches a pathogen Avr allele", "the pathogen lacks Avr genes", "the host lacks R genes", "both are recessive"], "A", "Incompatibility.", "Gene-for-gene"],
        ["HARD", "The guard hypothesis proposes that R proteins detect", ["effector-induced modification of host targets", "PAMPs directly", "hormones", "light"], "A", "RIN4.", "ETI"],
      ],
    },
    "Systemic acquired and induced systemic resistance": {
      lesson: [
        { id: "tab", type: "table", caption: "Comparison", headers: ["Feature", "Systemic acquired resistance (SAR)", "Induced systemic resistance (ISR)"], rows: [["Trigger", "Local pathogen infection (often necrotising, HR)", "Beneficial rhizobacteria/fungi (Pseudomonas fluorescens, Trichoderma)"], ["Signalling", "Salicylic acid, NPR1; mobile signals (MeSA, azelaic acid, G3P, pipecolic acid/NHP)", "Jasmonate and ethylene; NPR1-dependent but SA-independent"], ["PR proteins", "Accumulate (PR-1, chitinases, glucanases)", "Not typically"], ["Spectrum", "Broad, long-lasting", "Broad"]] },
        { id: "chem", type: "callout", variant: "note", body: "Chemical inducers: benzothiadiazole (BTH, acibenzolar-S-methyl), INA, BABA (priming). Priming prepares defences for faster, stronger responses on later attack." },
      ],
      mcqs: [
        ["EASY", "Systemic acquired resistance depends mainly on", ["salicylic acid", "auxin", "gibberellin", "cytokinin"], "A", "SA.", "SAR"],
        ["EASY", "Induced systemic resistance is triggered by", ["beneficial root microbes", "virulent pathogens only", "drought", "cold"], "A", "Rhizobacteria.", "ISR"],
        ["MEDIUM", "ISR signalling relies mainly on", ["jasmonate and ethylene", "salicylic acid", "abscisic acid", "brassinosteroids"], "A", "Pieterse.", "ISR"],
        ["MEDIUM", "Pathogenesis-related protein accumulation is a marker of", ["SAR", "ISR", "senescence", "flowering"], "A", "PR-1.", "SAR"],
        ["HARD", "Benzothiadiazole (BTH) is used to", ["chemically induce SAR", "kill fungi directly", "promote rooting", "ripen fruits"], "A", "SA analogue.", "Chemicals"],
        ["HARD", "A mobile signal implicated in SAR is", ["methyl salicylate", "abscisic acid", "strigolactone", "cytokinin"], "A", "Phloem.", "SAR"],
      ],
    },
    "Molecular detection of plant pathogens": {
      lesson: [
        { id: "txt", type: "text", heading: "Diagnostics", body: "Early, accurate detection supports quarantine and management. Serological methods: ELISA (DAS-ELISA for viruses), dot immunobinding, lateral flow immunostrips. Nucleic acid methods: PCR with species-specific primers (ITS for fungi, 16S rRNA for bacteria and phytoplasmas), RT-PCR for RNA viruses, multiplex PCR, nested PCR, real-time qPCR (quantification), LAMP (loop-mediated isothermal amplification; field-deployable), RPA, nucleic acid hybridisation, microarrays, next-generation sequencing/metagenomics for unknown pathogens, and CRISPR–Cas12/13-based detection (SHERLOCK, DETECTR). Remote sensing and hyperspectral imaging complement diagnostics." },
      ],
      mcqs: [
        ["EASY", "Plant viruses are commonly detected serologically by", ["ELISA", "Gram staining", "Koch's postulates only", "microscopy of spores"], "A", "DAS-ELISA.", "Serology"],
        ["EASY", "RNA viruses are detected by PCR after", ["reverse transcription", "restriction digestion", "staining", "culture"], "A", "RT-PCR.", "PCR"],
        ["MEDIUM", "LAMP is suitable for field diagnosis because it", ["amplifies DNA at a constant temperature", "requires a thermal cycler", "needs sequencing", "uses antibodies"], "A", "Isothermal.", "PCR"],
        ["MEDIUM", "Phytoplasmas are typically identified by PCR of the", ["16S rRNA gene", "COI gene", "rbcL gene", "ITS of fungi"], "A", "Bacterial marker.", "PCR"],
        ["HARD", "Quantifying pathogen load in tissue uses", ["real-time quantitative PCR", "conventional ELISA only", "Koch's postulates", "light microscopy"], "A", "qPCR.", "PCR"],
        ["HARD", "SHERLOCK and DETECTR are diagnostics based on", ["CRISPR–Cas collateral cleavage", "ELISA", "microarrays", "Sanger sequencing"], "A", "Cas13/Cas12.", "New methods"],
      ],
    },
    "Plant–microbe interactions: symbionts and mycorrhiza": {
      lesson: [
        { id: "txt", type: "text", heading: "Beneficial associations", body: "Legume–rhizobium symbiosis: flavonoids from roots induce rhizobial nod genes; Nod factors (lipochitooligosaccharides) trigger root hair curling, infection threads and cortical cell division forming nodules where bacteroids fix N₂. The common symbiosis signalling pathway (SYMRK, calcium spiking, CCaMK) is shared with arbuscular mycorrhiza (AM; Glomeromycota) — the most widespread symbiosis (~70–80% of land plants), with arbuscules exchanging phosphate for carbon (sugars and lipids). Ectomycorrhiza (Hartig net, fungal mantle; pines, oaks), ericoid and orchid mycorrhiza. Endophytes and plant growth-promoting rhizobacteria (PGPR) improve nutrition, hormone balance and stress tolerance. Antagonistic interactions: pathogens and insect pests." },
      ],
      mcqs: [
        ["EASY", "Root nodules of legumes contain nitrogen-fixing", ["rhizobia", "mycorrhizal fungi", "cyanobacteria only", "actinomycetes always"], "A", "Bacteroids.", "Rhizobium"],
        ["EASY", "The most common mycorrhizal association is", ["arbuscular mycorrhiza", "ectomycorrhiza", "orchid mycorrhiza", "ericoid mycorrhiza"], "A", "AM.", "Mycorrhiza"],
        ["MEDIUM", "Arbuscular mycorrhizal fungi mainly supply the plant with", ["phosphate", "nitrogen gas", "oxygen", "carbon"], "A", "Exchange.", "Mycorrhiza"],
        ["MEDIUM", "Rhizobial nod genes are induced by plant", ["flavonoids", "auxins", "sugars only", "ABA"], "A", "Signals.", "Rhizobium"],
        ["HARD", "The Hartig net is characteristic of", ["ectomycorrhiza", "arbuscular mycorrhiza", "rhizobial nodules", "endophytes"], "A", "Intercellular.", "Mycorrhiza"],
        ["HARD", "Nodulation and AM symbiosis share the", ["common symbiosis signalling pathway", "same microbes", "same organelles", "same hormones only"], "A", "SYMRK, CCaMK.", "Signalling"],
      ],
    },
    "Defence signalling: salicylic acid, jasmonic acid and calcium": {
      lesson: [
        { id: "txt", type: "text", heading: "Signal networks", body: "Pathogen and pest recognition triggers early signals: Ca²⁺ influx through channels (CNGCs; resistosome pores), calcium sensors (calmodulins, CDPKs, CBL–CIPK) decode Ca²⁺ signatures; an apoplastic ROS burst from NADPH oxidase RBOHD; MAPK cascades (MPK3/6). These converge on hormone pathways: SA for biotrophs and hemibiotrophs (PR genes, SAR, HR-linked necrosis), JA (with ethylene) for necrotrophs and chewing herbivores (proteinase inhibitors, volatiles attracting parasitoids; wound response via systemin in tomato), with SA–JA antagonism. Herbivore oral secretions (fatty acid–amino acid conjugates) elicit JA responses; green leaf volatiles warn neighbours." },
      ],
      mcqs: [
        ["EASY", "Defence against chewing herbivores is mediated mainly by", ["jasmonic acid", "salicylic acid", "gibberellin", "cytokinin"], "A", "Wound response.", "Jasmonate"],
        ["EASY", "Defence against biotrophic pathogens relies mainly on", ["salicylic acid", "jasmonic acid", "ethylene alone", "auxin"], "A", "SA.", "Salicylic acid"],
        ["MEDIUM", "The apoplastic ROS burst is produced by", ["NADPH oxidase (RBOHD)", "catalase", "Rubisco", "ACC synthase"], "A", "Early signal.", "Early signals"],
        ["MEDIUM", "Calcium-dependent protein kinases are", ["calcium sensors decoding signals", "ion channels", "hormone receptors only", "transcription factors"], "A", "CDPKs.", "Calcium"],
        ["HARD", "Herbivore-induced volatiles can protect plants by", ["attracting predators and parasitoids of the herbivores", "killing all insects", "closing stomata", "promoting flowering"], "A", "Indirect defence.", "Jasmonate"],
        ["HARD", "Proteinase inhibitors induced by wounding in tomato are regulated by", ["systemin and jasmonate", "salicylic acid only", "gibberellins", "cytokinins"], "A", "Ryan.", "Jasmonate"],
      ],
    },
    "Parasitic plants": {
      lesson: [
        { id: "txt", type: "text", heading: "Plants parasitising plants", body: "Parasitic plants connect to hosts via haustoria. Holoparasites lack chlorophyll and depend entirely on hosts: Cuscuta (dodder; stem parasite, twines and forms haustoria into vascular tissue, exchanges mRNAs and proteins with hosts), Orobanche and Phelipanche (broomrape; root parasites of mustard, tobacco), Rafflesia. Hemiparasites photosynthesise but take water and minerals: Striga (witchweed; root parasite of cereals, germinates on strigolactones), Viscum and Loranthus/Dendrophthoe (mistletoes; stem), Santalum (sandalwood; root). Management: resistant varieties, trap and catch crops, suicidal germination with strigolactone analogues, seed cleaning, herbicides." },
      ],
      mcqs: [
        ["EASY", "Cuscuta is a", ["stem holoparasite", "root hemiparasite", "epiphyte", "insectivorous plant"], "A", "Dodder.", "Parasites"],
        ["EASY", "The connecting organ of parasitic plants is the", ["haustorium", "rhizoid", "tendril", "pneumatophore"], "A", "Structure.", "Parasites"],
        ["MEDIUM", "Striga seeds germinate in response to host-derived", ["strigolactones", "auxins", "gibberellins", "ethylene"], "A", "Rhizosphere signal.", "Parasites"],
        ["MEDIUM", "Sandalwood (Santalum album) is a", ["root hemiparasite", "stem holoparasite", "epiphyte", "saprophyte"], "A", "Photosynthetic.", "Parasites"],
        ["HARD", "Orobanche (broomrape) is a", ["root holoparasite", "stem hemiparasite", "epiphyte", "symbiont"], "A", "No chlorophyll.", "Parasites"],
        ["HARD", "Inducing parasite seed germination in the absence of a host is called", ["suicidal germination", "trap cropping only", "vernalisation", "dormancy breaking for crops"], "A", "Management.", "Management"],
      ],
    },
  },

  "Ecology and Environment": {
    "Afforestation and habitat restoration": {
      lesson: [
        { id: "txt", type: "text", heading: "Restoring ecosystems", body: "Afforestation establishes forest where none existed; reforestation replants deforested land. Benefits: carbon sequestration, soil and water conservation, biodiversity, livelihoods; concerns: monoculture plantations (eucalyptus, acacia) with low biodiversity and high water use, planting in natural grasslands. Habitat restoration returns degraded ecosystems towards reference states: removing stressors, assisted natural regeneration, native species planting, mine spoil reclamation, wetland and mangrove restoration, invasive species removal, connectivity corridors. India: National Afforestation Programme, Green India Mission (under NAPCC), CAMPA funds, social and joint forest management, Nagar Van Yojana; global: UN Decade on Ecosystem Restoration (2021–2030), Bonn Challenge (India's pledge: 26 Mha by 2030)." },
      ],
      mcqs: [
        ["EASY", "Planting trees where there was no forest before is", ["afforestation", "reforestation", "deforestation", "agroforestry only"], "A", "Definition.", "Afforestation"],
        ["EASY", "The UN Decade on Ecosystem Restoration spans", ["2021–2030", "2011–2020", "2001–2010", "2031–2040"], "A", "UN.", "Restoration"],
        ["MEDIUM", "A common criticism of large monoculture plantations is", ["low biodiversity and high water use", "too much biodiversity", "excess soil formation", "they sequester no carbon"], "A", "Eucalyptus.", "Afforestation"],
        ["MEDIUM", "India's Green India Mission is part of the", ["National Action Plan on Climate Change", "Swachh Bharat Mission", "Smart Cities Mission", "Jal Jeevan Mission"], "A", "NAPCC.", "India"],
        ["HARD", "India's Bonn Challenge pledge is to restore about", ["26 million hectares by 2030", "5 million hectares by 2025", "100 million hectares by 2050", "1 million hectares"], "A", "Land degradation.", "India"],
        ["HARD", "Helping natural regeneration by protecting existing seedlings and rootstock is", ["assisted natural regeneration", "monoculture planting", "clear felling", "afforestation of grasslands"], "A", "Low-cost restoration.", "Restoration"],
      ],
    },
    "Epiphytes, parasites and endophytes": {
      lesson: [
        { id: "txt", type: "text", heading: "Living on and in plants", body: "Epiphytes grow on other plants for support without taking nutrients from them: orchids (Vanda with velamen tissue absorbing moisture), bromeliads (tank epiphytes), ferns, mosses and lichens; abundant in tropical rain forests (commensalism). Parasites obtain nutrients from hosts (Cuscuta, Loranthus, Striga, Rafflesia; also pathogens). Endophytes are microbes (fungi, bacteria) living inside plant tissues without causing disease, often mutualistic: Epichloë in grasses producing alkaloids deterring herbivores; endophytes producing taxol-like compounds; growth promotion and stress tolerance. Other interactions: pollination, seed dispersal, herbivory, allelopathy, myrmecophily (ant plants)." },
      ],
      mcqs: [
        ["EASY", "Orchids growing on tree branches without harming them are", ["epiphytes", "parasites", "endophytes", "saprophytes"], "A", "Commensalism.", "Epiphytes"],
        ["EASY", "Microbes living inside plant tissues without causing disease are", ["endophytes", "epiphytes", "pathogens", "parasites"], "A", "Definition.", "Endophytes"],
        ["MEDIUM", "The velamen tissue of epiphytic orchid roots", ["absorbs atmospheric moisture", "fixes nitrogen", "anchors to soil", "stores starch"], "A", "Adaptation.", "Epiphytes"],
        ["MEDIUM", "The interaction between epiphytes and host trees is mainly", ["commensalism", "parasitism", "predation", "competition only"], "A", "No harm.", "Epiphytes"],
        ["HARD", "Epichloë endophytes in grasses benefit hosts by producing", ["alkaloids deterring herbivores", "nitrogen gas", "auxins only", "chlorophyll"], "A", "Defensive mutualism.", "Endophytes"],
        ["HARD", "Plants housing and feeding ants that defend them show", ["myrmecophily", "allelopathy", "parasitism", "epiphytism"], "A", "Acacia–ant.", "Interactions"],
      ],
    },
  },
};
