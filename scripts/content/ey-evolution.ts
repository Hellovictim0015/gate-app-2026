// EY · Evolution topics: lessons and practice MCQs (original content). Keyed by subject, then topic, exactly as in
// db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const EY_EVOLUTION: Record<string, Record<string, TopicContent>> = {
  "Fundamentals of Evolution": {
    "Lamarckism and Darwinism": {
      lesson: [
        { id: "lam", type: "text", heading: "Lamarck (1809)", body: "Lamarck proposed that organs grow with use and shrink with disuse, and that such acquired characters are inherited, driving species towards greater complexity. Weismann's germ-plasm theory and his experiment of cutting mouse tails for generations (no shorter-tailed offspring) argued against inheritance of acquired characters." },
        { id: "dar", type: "text", heading: "Darwin and Wallace (1858–59)", body: "Darwin's On the Origin of Species (1859), with Wallace's independent insight, argued: organisms vary, much variation is heritable, more offspring are produced than can survive (inspired by Malthus), so there is a struggle for existence, and individuals with favourable variants leave more offspring. Over time this natural selection produces descent with modification from common ancestors." },
        { id: "cmp", type: "callout", variant: "note", body: "Darwin lacked a theory of inheritance; Mendel's work, rediscovered in 1900, later supplied it." },
      ],
      mcqs: [
        ["EASY", "Inheritance of acquired characters is central to", ["Lamarckism", "Darwinism", "neutral theory", "the Modern Synthesis"], "A", "Use and disuse.", "Lamarck"],
        ["EASY", "On the Origin of Species was published in", ["1859", "1809", "1900", "1942"], "A", "Darwin.", "Darwin"],
        ["MEDIUM", "Darwin's idea of a struggle for existence was influenced by", ["Malthus's essay on population", "Mendel's experiments", "Lamarck's use and disuse", "Weismann's germ plasm"], "A", "Overproduction.", "Darwin"],
        ["MEDIUM", "Weismann's tail-cutting experiment was evidence against", ["inheritance of acquired characters", "natural selection", "mutation", "common descent"], "A", "Tails stayed long.", "Lamarck"],
        ["HARD", "If a fish lays 1000 eggs and the population stays constant, the average survival to breeding is about", ["0.2%", "2%", "20%", "0.02%"], "A", "Two replace two parents: 2/1000.", "Overproduction"],
        ["HARD", "The key gap in Darwin's theory filled later by Mendelian genetics was", ["the mechanism of inheritance", "the age of the Earth", "the existence of variation", "the struggle for existence"], "A", "Blending inheritance problem.", "History"],
      ],
    },
    "The Modern Synthesis": {
      lesson: [
        { id: "def", type: "text", heading: "What it united", body: "In the 1930s–40s, Fisher, Haldane and Wright built mathematical population genetics; Dobzhansky, Mayr, Simpson, Stebbins and Julian Huxley (Evolution: The Modern Synthesis, 1942) joined it with field biology, systematics and palaeontology. Evolution became a change in allele frequencies caused by mutation, selection, drift and gene flow, and speciation was explained by reproductive isolation." },
        { id: "fish", type: "formula", label: "Fisher's fundamental theorem", expression: "rate of increase in mean fitness = additive genetic variance in fitness (relative units)" },
        { id: "ext", type: "callout", variant: "note", body: "An 'extended evolutionary synthesis' adds developmental bias, plasticity, niche construction and epigenetic inheritance." },
      ],
      mcqs: [
        ["EASY", "The Modern Synthesis combined natural selection with", ["Mendelian genetics", "Lamarckism", "creationism", "spontaneous generation"], "A", "Genetics + selection.", "Synthesis"],
        ["EASY", "Under the Modern Synthesis, evolution is defined as change in", ["allele frequencies", "body size only", "species names", "individual behaviour"], "A", "Population genetics.", "Definition"],
        ["MEDIUM", "The book that named the Modern Synthesis was written by", ["Julian Huxley", "Charles Darwin", "Gregor Mendel", "Ernst Haeckel"], "A", "1942.", "History"],
        ["MEDIUM", "A founder of mathematical population genetics was", ["R. A. Fisher", "Linnaeus", "Lamarck", "Cuvier"], "A", "With Haldane and Wright.", "History"],
        ["HARD", "By Fisher's theorem, a population with additive genetic variance in relative fitness of 0.04 raises mean fitness per generation by about", ["0.04", "0.2", "0.0016", "4"], "A", "Rate equals V_A(w).", "Fisher"],
        ["HARD", "Which is NOT one of the four main mechanisms of evolution in the Synthesis?", ["inheritance of acquired characters", "mutation", "genetic drift", "gene flow"], "A", "Rejected.", "Mechanisms"],
      ],
    },
    "Variation and heritability": {
      lesson: [
        { id: "src", type: "text", heading: "Variation", body: "Selection needs heritable variation. Discrete (qualitative) variation falls into clear classes; continuous (quantitative) variation is graded. Phenotypic variance arises from genes, environment and their interaction." },
        { id: "f", type: "formula", label: "Variance partitioning", expression: "V_P = V_G + V_E;  V_G = V_A + V_D + V_I;  broad-sense H² = V_G/V_P;  narrow-sense h² = V_A/V_P" },
        { id: "note", type: "callout", variant: "note", body: "Heritability belongs to a population in a given environment, not to an individual; a trait can have low heritability yet be entirely genetically determined in development if all individuals carry the same alleles." },
      ],
      mcqs: [
        ["EASY", "Phenotypic variance is divided into genetic and", ["environmental variance", "selection variance", "mutation variance", "drift variance"], "A", "V_P = V_G + V_E.", "Partitioning"],
        ["EASY", "Narrow-sense heritability uses only the", ["additive genetic variance", "dominance variance", "environmental variance", "total genetic variance"], "A", "h² = V_A/V_P.", "Heritability"],
        ["MEDIUM", "With V_P = 100 and V_G = 60, broad-sense heritability is", ["0.6", "0.4", "1.67", "0.06"], "A", "60/100.", "Heritability"],
        ["MEDIUM", "With V_P = 100 and V_A = 40, narrow-sense heritability is", ["0.4", "0.6", "0.04", "2.5"], "A", "40/100.", "Heritability"],
        ["HARD", "In a genetically uniform inbred line, heritability of any trait is", ["zero", "one", "0.5", "undefined only for traits"], "A", "No genetic variance.", "Concepts"],
        ["HARD", "Heritability is best described as a property of", ["a population in a particular environment", "an individual", "a gene", "a species everywhere"], "A", "Variance ratio.", "Concepts"],
      ],
    },
    "Natural selection, fitness and adaptation": {
      lesson: [
        { id: "cond", type: "text", heading: "Conditions", body: "Natural selection occurs when individuals vary, the variation is heritable, and variants differ in survival or reproduction. Classic examples are industrial melanism in the peppered moth (Biston betularia, studied by Kettlewell), beak depth in Galápagos finches and antibiotic resistance." },
        { id: "f", type: "formula", label: "Fitness", expression: "absolute fitness W = offspring per individual;  relative fitness w = W/W_max;  selection coefficient s = 1 − w" },
        { id: "ad", type: "text", heading: "Adaptation", body: "An adaptation is a trait shaped by selection for its current function. An exaptation evolved for one role and was co-opted for another (feathers for insulation, later flight). Gould and Lewontin's 'spandrels' warn that not every trait is an adaptation." },
      ],
      mcqs: [
        ["EASY", "Darker peppered moths spreading in soot-polluted forests illustrate", ["natural selection", "genetic drift", "Lamarckian inheritance", "gene flow only"], "A", "Industrial melanism.", "Examples"],
        ["EASY", "A trait co-opted for a new function is an", ["exaptation", "atavism", "vestige", "analogy"], "A", "Feathers.", "Adaptation"],
        ["MEDIUM", "Natural selection requires variation that is", ["heritable and affects reproduction", "acquired during life", "purely environmental", "neutral"], "A", "Three conditions.", "Conditions"],
        ["MEDIUM", "Genotypes leaving 10, 8 and 5 offspring have relative fitnesses of", ["1, 0.8 and 0.5", "10, 8 and 5", "0.43, 0.35 and 0.22", "1, 1.25 and 2"], "A", "Divide by 10.", "Fitness"],
        ["HARD", "The selection coefficient against the genotype leaving 5 offspring is", ["0.5", "0.2", "5", "0.8"], "A", "1 − 0.5.", "Fitness"],
        ["HARD", "Gould and Lewontin's 'spandrels' argument cautions against", ["assuming every trait is an adaptation", "accepting natural selection", "using fossils", "measuring fitness"], "A", "Adaptationism critique.", "Adaptation"],
      ],
    },
    "Stabilising, directional and disruptive selection": {
      lesson: [
        { id: "tab", type: "table", caption: "Modes of selection on a quantitative trait", headers: ["Mode", "Effect", "Example"], rows: [["Stabilising", "Favours the mean; variance falls", "Human birth weight"], ["Directional", "Favours one extreme; mean shifts", "Deeper finch beaks after drought"], ["Disruptive", "Favours both extremes; variance rises", "Bill sizes in African seedcrackers"]] },
        { id: "f", type: "formula", label: "Selection differential", expression: "S = mean of selected parents − population mean;  response R = h²S" },
        { id: "bal", type: "callout", variant: "note", body: "Balancing selection keeps several alleles: heterozygote advantage (sickle-cell in malarial regions) and negative frequency-dependent selection (rare types favoured)." },
      ],
      mcqs: [
        ["EASY", "Selection favouring intermediate phenotypes is", ["stabilising selection", "directional selection", "disruptive selection", "sexual selection"], "A", "Against extremes.", "Modes"],
        ["EASY", "Disruptive selection tends to", ["increase phenotypic variance", "reduce variance", "shift the mean only", "eliminate polymorphism"], "A", "Both extremes favoured.", "Modes"],
        ["MEDIUM", "Increase in average beak depth of finches after a drought is", ["directional selection", "stabilising selection", "disruptive selection", "genetic drift"], "A", "Large seeds left.", "Examples"],
        ["MEDIUM", "Heterozygote advantage for sickle-cell haemoglobin is an example of", ["balancing selection", "directional selection", "genetic drift", "founder effect"], "A", "Malaria resistance.", "Balancing"],
        ["HARD", "A population has mean beak depth 10.0 mm and survivors average 10.6 mm. The selection differential is", ["0.6 mm", "10.6 mm", "0.06 mm", "1.06 mm"], "A", "10.6 − 10.0.", "Selection differential"],
        ["HARD", "With h² = 0.7, the expected response next generation is about", ["0.42 mm", "0.6 mm", "0.86 mm", "7 mm"], "A", "0.7 × 0.6.", "Response"],
      ],
    },
  },

  "Diversity of Life": {
    "Origin and history of life on Earth": {
      lesson: [
        { id: "time", type: "table", caption: "Milestones (approx.)", headers: ["Event", "Time ago"], rows: [["Earth forms", "4.54 billion years"], ["Earliest life (stromatolites, isotopes)", "3.5–3.8 billion years"], ["Great Oxidation Event", "≈ 2.4 billion years"], ["First eukaryotes", "≈ 1.8–2.0 billion years"], ["Cambrian explosion", "≈ 538 million years"], ["End-Permian extinction", "252 million years"], ["End-Cretaceous extinction", "66 million years"], ["Homo sapiens", "≈ 300 000 years"]] },
        { id: "orig", type: "text", heading: "Origin of life", body: "Miller and Urey (1953) produced amino acids from a simulated early atmosphere with electric sparks. The RNA world hypothesis proposes RNA as both genetic material and catalyst before DNA and proteins. Hydrothermal vents are another proposed setting." },
        { id: "era", type: "callout", variant: "note", body: "Eras: Palaeozoic (541–252 Ma), Mesozoic (252–66 Ma, 'age of reptiles'), Cenozoic (66 Ma–present, 'age of mammals')." },
      ],
      mcqs: [
        ["EASY", "The Miller–Urey experiment produced", ["amino acids", "living cells", "DNA", "proteins with enzymes"], "A", "From gases and sparks.", "Origin"],
        ["EASY", "The era called the age of mammals is the", ["Cenozoic", "Mesozoic", "Palaeozoic", "Precambrian"], "A", "After 66 Ma.", "Time scale"],
        ["MEDIUM", "The RNA world hypothesis holds that early life used RNA as", ["both genetic material and catalyst", "only structural material", "an energy source", "a membrane component"], "A", "Ribozymes.", "Origin"],
        ["MEDIUM", "The Great Oxidation Event occurred about", ["2.4 billion years ago", "540 million years ago", "66 million years ago", "4.5 billion years ago"], "A", "Cyanobacterial O₂.", "Milestones"],
        ["HARD", "Compressing Earth's 4.6-billion-year history into one day, the Cambrian explosion (541 Ma) falls at about", ["21:10", "12:00", "23:59", "18:00"], "A", "24 − 541/4600 × 24 = 21.18 h.", "Time scale"],
        ["HARD", "On the same clock, Homo sapiens (300 000 years) appears about", ["6 seconds before midnight", "6 minutes before midnight", "1 hour before midnight", "0.06 seconds before midnight"], "A", "300 000/4.6 × 10⁹ × 86 400 s.", "Time scale"],
      ],
    },
    "Fossil record and palaeobiological evidence": {
      lesson: [
        { id: "types", type: "text", heading: "Fossils", body: "Fossils include body fossils (bones, shells), moulds and casts, trace fossils (footprints, burrows), and organisms preserved in amber or ice. Fossilisation is rare and favours hard parts and quick burial, so the record is incomplete and biased." },
        { id: "date", type: "formula", label: "Radiometric dating", expression: "N = N₀(½)^(t/T½);  t = T½ × log₂(N₀/N);  ¹⁴C T½ = 5730 yr (to ≈ 50 000 yr);  ⁴⁰K, U–Pb for older rocks" },
        { id: "trans", type: "table", caption: "Transitional fossils", headers: ["Fossil", "Links"], rows: [["Tiktaalik", "Fish to tetrapods"], ["Archaeopteryx", "Dinosaurs to birds"], ["Pakicetus, Ambulocetus", "Land mammals to whales (from India–Pakistan)"]] },
      ],
      mcqs: [
        ["EASY", "Footprints and burrows preserved in rock are", ["trace fossils", "body fossils", "index fossils", "casts of bones"], "A", "Activity, not body.", "Fossil types"],
        ["EASY", "Archaeopteryx links", ["dinosaurs and birds", "fish and amphibians", "apes and humans", "reptiles and mammals"], "A", "Feathered dinosaur.", "Transitional"],
        ["MEDIUM", "Early whale fossils such as Pakicetus were found in", ["India and Pakistan", "Antarctica", "North America", "Australia"], "A", "Tethys coast.", "Transitional"],
        ["MEDIUM", "A bone with 25% of its original ¹⁴C is about", ["11 460 years old", "5730 years old", "17 190 years old", "2865 years old"], "A", "Two half-lives.", "Dating"],
        ["HARD", "A sample with one-eighth of its original ¹⁴C is about", ["17 190 years old", "11 460 years old", "45 840 years old", "22 920 years old"], "A", "Three half-lives.", "Dating"],
        ["HARD", "A rock whose ²³⁵U (T½ 704 Myr) has fallen to one quarter is about", ["1.4 billion years old", "704 million years old", "2.8 billion years old", "176 million years old"], "A", "2 × 704 Myr.", "Dating"],
      ],
    },
    "Classification of life": {
      lesson: [
        { id: "lin", type: "text", heading: "Linnaean system", body: "Linnaeus introduced binomial nomenclature (genus + specific epithet, e.g. Panthera tigris) and a nested hierarchy: domain, kingdom, phylum, class, order, family, genus, species. Names are governed by codes (ICZN for animals, ICN for plants, algae and fungi) and anchored by type specimens (holotypes)." },
        { id: "sys", type: "table", caption: "Schemes", headers: ["Scheme", "Groups"], rows: [["Whittaker (1969) five kingdoms", "Monera, Protista, Fungi, Plantae, Animalia"], ["Woese (1990) three domains", "Bacteria, Archaea, Eukarya (from 16S/18S rRNA)"]] },
        { id: "num", type: "callout", variant: "note", body: "About 2 million species are named; estimates of total eukaryotic species run near 8.7 million, so most remain undescribed." },
      ],
      mcqs: [
        ["EASY", "In Panthera tigris, 'Panthera' is the", ["genus", "species epithet", "family", "order"], "A", "Binomial.", "Nomenclature"],
        ["EASY", "Binomial nomenclature was introduced by", ["Linnaeus", "Darwin", "Woese", "Whittaker"], "A", "Systema Naturae.", "History"],
        ["MEDIUM", "The three-domain system was based on comparisons of", ["ribosomal RNA sequences", "cell walls only", "body plans", "fossils"], "A", "Woese.", "Domains"],
        ["MEDIUM", "In Whittaker's five-kingdom system, bacteria belong to", ["Monera", "Protista", "Fungi", "Plantae"], "A", "Prokaryotes.", "Kingdoms"],
        ["HARD", "The correct order from most to least inclusive is", ["kingdom, phylum, class, order, family, genus", "kingdom, class, phylum, family, order, genus", "phylum, kingdom, order, class, genus, family", "kingdom, order, phylum, class, genus, family"], "A", "Hierarchy.", "Hierarchy"],
        ["HARD", "The single specimen designated as the name-bearer of a species is the", ["holotype", "paratype", "neotype only after loss of a type", "syntype series"], "A", "Type specimen.", "Nomenclature"],
      ],
    },
    "Classical taxonomy and cladistics": {
      lesson: [
        { id: "app", type: "table", caption: "Approaches", headers: ["School", "Basis"], rows: [["Phenetics", "Overall similarity of many characters"], ["Evolutionary systematics", "Ancestry plus degree of divergence"], ["Cladistics (Hennig)", "Shared derived characters only"]] },
        { id: "terms", type: "text", heading: "Cladistic terms", body: "Synapomorphies (shared derived traits) define clades; symplesiomorphies (shared ancestral traits) do not. A monophyletic group contains an ancestor and all its descendants; a paraphyletic group omits some descendants (traditional 'reptiles' without birds); a polyphyletic group unites lineages by convergent traits (warm-blooded animals). Homoplasy is similarity not due to common descent." },
        { id: "trees", type: "formula", label: "Number of trees", expression: "rooted bifurcating trees for n taxa = (2n − 3)!!;  unrooted = (2n − 5)!!" },
      ],
      mcqs: [
        ["EASY", "Cladistics groups organisms by", ["shared derived characters", "overall similarity", "habitat", "size"], "A", "Synapomorphies.", "Cladistics"],
        ["EASY", "A group containing an ancestor and all its descendants is", ["monophyletic", "paraphyletic", "polyphyletic", "artificial"], "A", "Clade.", "Groups"],
        ["MEDIUM", "Traditional 'reptiles' excluding birds form a", ["paraphyletic group", "monophyletic group", "polyphyletic group", "clade"], "A", "Omits a descendant lineage.", "Groups"],
        ["MEDIUM", "Wings of bats and birds as flight surfaces are an example of", ["homoplasy", "synapomorphy", "symplesiomorphy", "autapomorphy of mammals"], "A", "Convergent.", "Homology"],
        ["HARD", "The number of possible rooted bifurcating trees for 5 taxa is", ["105", "15", "945", "24"], "A", "7 × 5 × 3 × 1.", "Tree counts"],
        ["HARD", "The number of unrooted bifurcating trees for 5 taxa is", ["15", "105", "3", "120"], "A", "5 × 3 × 1.", "Tree counts"],
      ],
    },
  },

  "Life History Theory": {
    "Resource allocation and trade-offs": {
      lesson: [
        { id: "alloc", type: "text", heading: "Principle of allocation", body: "Energy and time are limited, so resources spent on one function (growth, maintenance, reproduction) are unavailable for another. This creates trade-offs: current versus future reproduction (cost of reproduction), number versus size of offspring, and growth versus defence." },
        { id: "lack", type: "formula", label: "Lack's clutch size", expression: "most productive clutch maximises clutch size × survival per young" },
        { id: "sf", type: "callout", variant: "note", body: "Smith and Fretwell showed that the optimal offspring size depends on how offspring fitness rises with investment; observed clutches are often below Lack's optimum because big broods lower parental survival." },
      ],
      mcqs: [
        ["EASY", "A trade-off between current and future reproduction is called the", ["cost of reproduction", "Allee effect", "founder effect", "Red Queen"], "A", "Reduced survival or future fecundity.", "Trade-offs"],
        ["EASY", "With a fixed reproductive budget, larger offspring mean", ["fewer offspring", "more offspring", "no change in number", "more total energy"], "A", "Size–number trade-off.", "Trade-offs"],
        ["MEDIUM", "With a budget of 100 units and 10 units per offspring, a parent can produce", ["10 offspring", "1000 offspring", "90 offspring", "1 offspring"], "A", "100/10.", "Allocation"],
        ["MEDIUM", "Observed bird clutches are often smaller than Lack's optimum because", ["large broods reduce parental survival", "predators prefer small clutches", "eggs are cheap", "nests are always too large"], "A", "Lifetime fitness.", "Clutch size"],
        ["HARD", "Clutches of 2, 3, 4 and 5 with fledging success 0.9, 0.8, 0.65 and 0.4 give a most productive clutch of", ["4", "3", "5", "2"], "A", "1.8, 2.4, 2.6, 2.0.", "Lack"],
        ["HARD", "The Smith–Fretwell model predicts the optimal offspring size from", ["how offspring fitness rises with investment", "parent body length only", "clutch size alone", "mutation rate"], "A", "Marginal value.", "Offspring size"],
      ],
    },
    "r and K selection": {
      lesson: [
        { id: "tab", type: "table", caption: "r- versus K-selected traits", headers: ["Trait", "r-selected", "K-selected"], rows: [["Environment", "Variable, unpredictable", "Stable, crowded"], ["Body size", "Small", "Large"], ["Maturity", "Early", "Late"], ["Offspring", "Many, small, little care", "Few, large, much care"], ["Lifespan", "Short", "Long"], ["Survivorship", "Type III", "Type I"]] },
        { id: "grime", type: "text", heading: "Beyond r and K", body: "The r–K scheme (MacArthur and Wilson; Pianka) is a simplification. Grime's CSR scheme for plants recognises competitors, stress-tolerators and ruderals; modern theory explains life histories through age-specific mortality and demography." },
      ],
      mcqs: [
        ["EASY", "r-selected species typically have", ["many small offspring", "few large offspring", "long lifespans", "extensive parental care"], "A", "High r.", "Traits"],
        ["EASY", "Elephants are classic examples of", ["K-selected species", "r-selected species", "ruderals", "semelparous species"], "A", "Few, large, long-lived.", "Examples"],
        ["MEDIUM", "K-selection is favoured in", ["stable, crowded environments", "frequently disturbed habitats", "newly opened habitats", "boom-and-bust conditions"], "A", "Near carrying capacity.", "Environment"],
        ["MEDIUM", "In Grime's scheme, weedy plants of disturbed fertile sites are", ["ruderals", "stress-tolerators", "competitors", "K-strategists"], "A", "R strategy.", "CSR"],
        ["HARD", "A species with r = 1.0 per year doubles in about", ["0.69 years", "6.9 years", "1 year", "0.1 years"], "A", "ln 2/1.0.", "Growth"],
        ["HARD", "A species with r = 0.1 per year doubles in about", ["6.9 years", "0.69 years", "10 years", "69 years"], "A", "ln 2/0.1.", "Growth"],
      ],
    },
    "Semelparity and iteroparity": {
      lesson: [
        { id: "def", type: "text", heading: "Definitions", body: "Semelparous organisms reproduce once and die (Pacific salmon, Agave, annual plants, many bamboos such as Melocanna baccifera whose mass flowering in Mizoram is followed by rat outbreaks). Iteroparous organisms reproduce repeatedly (most birds and mammals, trees)." },
        { id: "cole", type: "formula", label: "Cole's paradox and its resolution", expression: "annual λ = cB_a;  perennial λ = cB_p + p  →  equal when B_a = B_p + p/c  (c = juvenile survival, p = adult survival)" },
        { id: "pred", type: "callout", variant: "tip", body: "Iteroparity is favoured when adult survival is high relative to juvenile survival; semelparity when adults rarely survive to breed again." },
      ],
      mcqs: [
        ["EASY", "Pacific salmon, which spawn once and die, are", ["semelparous", "iteroparous", "parthenogenetic", "viviparous"], "A", "Big-bang reproduction.", "Definitions"],
        ["EASY", "Most large mammals are", ["iteroparous", "semelparous", "annual", "monocarpic"], "A", "Repeated breeding.", "Definitions"],
        ["MEDIUM", "Iteroparity is favoured when", ["adult survival is high relative to juvenile survival", "adults almost never survive", "juvenile survival is very high", "the environment is perfectly stable for annuals"], "A", "Charnov–Schaffer.", "Theory"],
        ["MEDIUM", "Mass flowering of Melocanna bamboo in north-east India is followed by", ["rodent outbreaks and famine", "fish kills", "forest fires only", "locust swarms"], "A", "Mautam.", "Examples"],
        ["HARD", "Cole's paradox, with c = p = 1, says an annual matches a perennial by producing", ["one more offspring", "twice as many offspring", "ten more offspring", "half as many offspring"], "A", "B_a = B_p + 1.", "Cole"],
        ["HARD", "With juvenile survival 0.1 and adult survival 0.5, an annual must produce more offspring than the perennial by", ["5", "0.5", "1", "50"], "A", "p/c.", "Charnov–Schaffer"],
      ],
    },
  },

  Coevolution: {
    "Coevolution: mutualism, arms races and co-speciation": {
      lesson: [
        { id: "def", type: "text", heading: "Coevolution", body: "Coevolution is reciprocal evolutionary change in interacting species. Ehrlich and Raven (1964) proposed that plant chemical defences and butterfly detoxification drove each other's diversification. Thompson's geographic mosaic theory notes that coevolution varies across populations (hot and cold spots)." },
        { id: "arms", type: "text", heading: "Arms races and the Red Queen", body: "Antagonists escalate adaptations and counter-adaptations (toxic newts and resistant garter snakes). Van Valen's Red Queen hypothesis says species must keep evolving just to hold their place because their enemies evolve too." },
        { id: "cosp", type: "text", heading: "Co-speciation", body: "When partners speciate together, their phylogenies mirror each other: figs and fig wasps, aphids and Buchnera endosymbionts, pocket gophers and chewing lice. Darwin predicted a moth with a very long proboscis for the Madagascar orchid Angraecum sesquipedale; it was later found." },
      ],
      mcqs: [
        ["EASY", "Reciprocal evolutionary change between interacting species is", ["coevolution", "convergence", "drift", "gene flow"], "A", "Definition.", "Coevolution"],
        ["EASY", "The Red Queen hypothesis was proposed by", ["Van Valen", "Darwin", "Hamilton", "Kimura"], "A", "1973.", "Red Queen"],
        ["MEDIUM", "Mirror-image phylogenies of hosts and symbionts indicate", ["co-speciation", "convergence", "host switching only", "neutral drift"], "A", "Congruent trees.", "Co-speciation"],
        ["MEDIUM", "Increasing toxin in newts and resistance in garter snakes illustrate", ["an evolutionary arms race", "mutualism", "commensalism", "Batesian mimicry"], "A", "Escalation.", "Arms race"],
        ["HARD", "Darwin's prediction of a long-tongued moth was based on", ["the deep nectar spur of Angraecum sesquipedale", "Galápagos finch beaks", "fig wasps", "peppered moths"], "A", "Long spur.", "History"],
        ["HARD", "Thompson's geographic mosaic theory emphasises that coevolution", ["varies among populations across a species' range", "is identical everywhere", "occurs only on islands", "needs no selection"], "A", "Hot and cold spots.", "Theory"],
      ],
    },
    "Mimicry and crypsis": {
      lesson: [
        { id: "tab", type: "table", caption: "Defensive colouration", headers: ["Type", "Description", "Example"], rows: [["Crypsis", "Blending with the background", "Stick insects, leaf-litter frogs"], ["Masquerade", "Resembling an inedible object", "Bird-dropping spiders"], ["Aposematism", "Warning colours of unpalatable prey", "Poison dart frogs"], ["Batesian mimicry", "Harmless species mimics a harmful model", "Hoverflies resembling wasps"], ["Müllerian mimicry", "Unpalatable species share one signal", "Heliconius butterflies"], ["Aggressive mimicry", "Predator mimics something harmless or attractive", "Anglerfish lure"]] },
        { id: "freq", type: "callout", variant: "note", body: "Batesian mimicry is negatively frequency-dependent: it works best when mimics are rare relative to models, because predators then mostly meet the noxious model. Müllerian mimics benefit each other by sharing the cost of predator learning." },
      ],
      mcqs: [
        ["EASY", "A harmless hoverfly resembling a wasp shows", ["Batesian mimicry", "Müllerian mimicry", "crypsis", "aggressive mimicry"], "A", "Harmless mimic.", "Mimicry"],
        ["EASY", "Bright warning colours of toxic prey are", ["aposematism", "crypsis", "masquerade", "melanism"], "A", "Advertising danger.", "Aposematism"],
        ["MEDIUM", "Two distasteful butterfly species converging on the same pattern show", ["Müllerian mimicry", "Batesian mimicry", "crypsis", "sexual dimorphism"], "A", "Shared signal.", "Mimicry"],
        ["MEDIUM", "An anglerfish attracting prey with a lure is", ["aggressive mimicry", "Batesian mimicry", "aposematism", "crypsis"], "A", "Predator deceives.", "Mimicry"],
        ["HARD", "Batesian mimicry is most effective when the mimic is", ["rare relative to its model", "more common than its model", "in a different habitat from the model", "brightly coloured but the model is not"], "A", "Frequency dependence.", "Dynamics"],
        ["HARD", "If mimics make up 25% of a warning-patterned prey type, the chance a predator's encounter is with a noxious model is", ["0.75", "0.25", "0.5", "1"], "A", "1 − 0.25.", "Dynamics"],
      ],
    },
    "Host–parasite coevolution": {
      lesson: [
        { id: "vir", type: "text", heading: "Evolution of virulence", body: "The trade-off hypothesis says virulence rises with transmission but shortens infection by killing the host, so intermediate virulence often maximises parasite fitness. Myxoma virus released against Australian rabbits evolved from very high to intermediate virulence while rabbits evolved resistance." },
        { id: "r0", type: "formula", label: "Parasite R₀", expression: "R₀ = βN/(α + µ + γ)  (β transmission, α virulence-induced death, µ natural death, γ recovery)" },
        { id: "gen", type: "text", heading: "Genetic models", body: "Gene-for-gene interactions (Flor, flax and flax rust): a host resistance gene recognises a specific parasite avirulence gene. Matching-alleles models need exact genotype matching. Parasites favouring rare host genotypes may explain the maintenance of sex and recombination (Red Queen)." },
      ],
      mcqs: [
        ["EASY", "Myxoma virus in Australian rabbits evolved towards", ["intermediate virulence", "maximum virulence", "zero virulence", "extinction"], "A", "Trade-off.", "Virulence"],
        ["EASY", "The gene-for-gene concept was developed from studies of", ["flax and flax rust", "rabbits and myxoma", "humans and malaria", "Daphnia and bacteria"], "A", "Flor.", "Genetics"],
        ["MEDIUM", "The trade-off hypothesis links higher virulence with", ["higher transmission but shorter infections", "lower transmission and longer infections", "no effect on transmission", "host immunity only"], "A", "Killing the host ends transmission.", "Virulence"],
        ["MEDIUM", "Parasites favouring rare host genotypes may explain", ["the advantage of sexual reproduction", "Bergmann's rule", "Rapoport's rule", "island biogeography"], "A", "Red Queen and sex.", "Red Queen"],
        ["HARD", "With βN = 2, α = 0.5, µ = 0.1 and γ = 0.4 per unit time, a parasite's R₀ is", ["2", "4", "1", "0.5"], "A", "2/(0.5 + 0.1 + 0.4).", "R₀"],
        ["HARD", "Doubling virulence α to 1.0 with nothing else changing makes R₀", ["about 1.33", "4", "2", "0.67"], "A", "2/1.5.", "R₀"],
      ],
    },
  },

  "Population and Quantitative Genetics": {
    "Sources of genetic variation": {
      lesson: [
        { id: "mut", type: "text", heading: "Mutation", body: "Point mutations are transitions (purine ↔ purine) or transversions; in coding regions they are synonymous or non-synonymous (missense, nonsense). Insertions and deletions can shift reading frames. Duplications, inversions, translocations and transposable elements reshape genomes. Mutation is the ultimate source of new alleles." },
        { id: "rec", type: "text", heading: "Reshuffling", body: "Crossing over and independent assortment create new combinations of existing alleles each generation; gene flow imports alleles from other populations; bacteria also gain genes by horizontal transfer." },
        { id: "f", type: "formula", label: "Counts", expression: "gamete combinations from independent assortment = 2ⁿ (n chromosome pairs);  genotypes at a locus with k alleles = k(k + 1)/2" },
      ],
      mcqs: [
        ["EASY", "The ultimate source of new alleles is", ["mutation", "recombination", "gene flow", "drift"], "A", "Creates novelty.", "Mutation"],
        ["EASY", "A substitution of one purine for another is a", ["transition", "transversion", "frameshift", "deletion"], "A", "A ↔ G.", "Mutation"],
        ["MEDIUM", "A mutation that changes a codon to a stop codon is", ["a nonsense mutation", "a synonymous mutation", "a missense mutation", "a silent mutation"], "A", "Premature stop.", "Mutation"],
        ["MEDIUM", "A locus with 3 alleles has a number of possible genotypes of", ["6", "3", "9", "4"], "A", "3 × 4/2.", "Counts"],
        ["HARD", "Independent assortment alone in humans (23 chromosome pairs) gives gamete combinations of about", ["8.4 million", "46", "529", "8.4 billion"], "A", "2²³.", "Counts"],
        ["HARD", "A locus with 4 alleles has a number of possible genotypes of", ["10", "16", "8", "6"], "A", "4 × 5/2.", "Counts"],
      ],
    },
    "Mendelian genetics": {
      lesson: [
        { id: "laws", type: "text", heading: "Mendel's laws", body: "Segregation: the two alleles of a gene separate into different gametes. Independent assortment: alleles of different genes (on different chromosomes or far apart) assort independently. A monohybrid cross gives 3 : 1 (dominant : recessive) in F₂; a dihybrid cross gives 9 : 3 : 3 : 1; a test cross with the recessive parent gives 1 : 1." },
        { id: "dev", type: "table", caption: "Departures from simple dominance", headers: ["Pattern", "F₂ ratio", "Example"], rows: [["Incomplete dominance", "1 : 2 : 1", "Snapdragon flower colour"], ["Codominance", "1 : 2 : 1", "ABO blood groups (IA, IB)"], ["Recessive lethal", "2 : 1", "Yellow coat in mice"]] },
        { id: "chi", type: "formula", label: "Testing ratios", expression: "χ² = Σ(O − E)²/E with (classes − 1) degrees of freedom" },
      ],
      mcqs: [
        ["EASY", "An F₂ monohybrid cross with complete dominance gives a phenotypic ratio of", ["3 : 1", "1 : 2 : 1", "9 : 3 : 3 : 1", "1 : 1"], "A", "Segregation.", "Ratios"],
        ["EASY", "A test cross of a heterozygote with a recessive homozygote gives", ["1 : 1", "3 : 1", "9 : 7", "2 : 1"], "A", "Half recessive.", "Ratios"],
        ["MEDIUM", "A 2 : 1 ratio in an F₂ suggests", ["a recessive lethal allele", "complete dominance", "independent assortment", "epistasis 9 : 7"], "A", "Homozygotes die.", "Ratios"],
        ["MEDIUM", "In AaBbCc × AaBbCc, the fraction of aabbcc offspring is", ["1/64", "1/8", "1/16", "27/64"], "A", "(1/4)³.", "Probability"],
        ["HARD", "Mendel's counts 315, 108, 101 and 32 against 9 : 3 : 3 : 1 give χ² of about", ["0.47", "4.7", "7.8", "0.05"], "A", "Expected 312.75, 104.25, 104.25, 34.75.", "Chi-square"],
        ["HARD", "In AaBbCc × AaBbCc, the fraction showing all three dominant phenotypes is", ["27/64", "9/64", "1/64", "3/4"], "A", "(3/4)³.", "Probability"],
      ],
    },
    "Hardy–Weinberg equilibrium": {
      lesson: [
        { id: "f", type: "formula", label: "Equilibrium", expression: "p + q = 1;  genotypes p² : 2pq : q²;  reached in one generation of random mating" },
        { id: "ass", type: "text", heading: "Assumptions", body: "Large population (no drift), random mating, no mutation, no migration and no selection. Deviations reveal evolutionary forces: excess homozygotes may indicate inbreeding or population structure (Wahlund effect)." },
        { id: "ext", type: "formula", label: "Extensions", expression: "three alleles: (p + q + r)²;  X-linked recessive: frequency in males = q, in females = q²" },
      ],
      mcqs: [
        ["EASY", "Under Hardy–Weinberg, the heterozygote frequency is", ["2pq", "p²", "q²", "p + q"], "A", "Binomial expansion.", "Equilibrium"],
        ["EASY", "Which is an assumption of Hardy–Weinberg equilibrium?", ["random mating", "small population", "strong selection", "high migration"], "A", "No evolutionary forces.", "Assumptions"],
        ["MEDIUM", "100 individuals with 36 AA, 48 Aa and 16 aa have p equal to", ["0.6", "0.36", "0.4", "0.48"], "A", "(72 + 48)/200.", "Allele frequency"],
        ["MEDIUM", "If blood group O (genotype ii) has frequency 0.36, the frequency of allele i is", ["0.6", "0.36", "0.18", "0.13"], "A", "√0.36.", "Multiple alleles"],
        ["HARD", "A recessive disease affects 1 in 10 000 people. The carrier frequency is about", ["1 in 50", "1 in 100", "1 in 10 000", "1 in 5000"], "A", "q = 0.01; 2pq ≈ 0.0198.", "Carriers"],
        ["HARD", "If an X-linked recessive allele has q = 0.08, affected females occur at about", ["0.0064", "0.08", "0.16", "0.04"], "A", "q².", "X-linkage"],
      ],
    },
    "Genetic drift and effective population size": {
      lesson: [
        { id: "drift", type: "text", heading: "Drift", body: "Genetic drift is random change in allele frequencies from sampling in finite populations. It is strongest in small populations, causes loss of heterozygosity and fixation of alleles, and is intensified by bottlenecks and founder events (e.g. high frequency of some diseases in founder populations)." },
        { id: "f", type: "formula", label: "Key results", expression: "H_t = H₀(1 − 1/(2N_e))^t;  fixation probability of a new neutral allele = 1/(2N);  mean time to fixation ≈ 4N_e generations" },
        { id: "ne", type: "formula", label: "Effective size", expression: "unequal sexes N_e = 4N_mN_f/(N_m + N_f);  fluctuating size: harmonic mean of N_t" },
      ],
      mcqs: [
        ["EASY", "Genetic drift is strongest in", ["small populations", "large populations", "populations under strong selection only", "populations with high gene flow"], "A", "Sampling error.", "Drift"],
        ["EASY", "Loss of variation when a few individuals start a new population is the", ["founder effect", "Wahlund effect", "Allee effect", "rescue effect"], "A", "Sampling of founders.", "Founder"],
        ["MEDIUM", "The probability that a new neutral mutation in a diploid population of 500 is eventually fixed is", ["1/1000", "1/500", "1/2", "1/250"], "A", "1/(2N).", "Fixation"],
        ["MEDIUM", "A population of 10 males and 90 females has an effective size of", ["36", "100", "50", "9"], "A", "4 × 10 × 90/100.", "Effective size"],
        ["HARD", "With N_e = 50, the fraction of heterozygosity left after 10 generations is about", ["0.90", "0.99", "0.80", "0.50"], "A", "(1 − 1/100)¹⁰.", "Heterozygosity"],
        ["HARD", "A population of 100, 10 and 100 in three generations has an effective size of about", ["25", "70", "10", "100"], "A", "Harmonic mean 3/(0.01 + 0.1 + 0.01).", "Effective size"],
      ],
    },
    "Selection at one locus with two alleles": {
      lesson: [
        { id: "f", type: "formula", label: "General recursion", expression: "w̄ = p²w_AA + 2pqw_Aa + q²w_aa;  q′ = (pq w_Aa + q² w_aa)/w̄" },
        { id: "rec", type: "formula", label: "Special cases", expression: "recessive lethal: q_t = q₀/(1 + tq₀) → t = 1/q_t − 1/q₀;  heterozygote advantage (w_AA = 1 − s₁, w_aa = 1 − s₂): q* = s₁/(s₁ + s₂)" },
        { id: "note", type: "callout", variant: "note", body: "Selection against a rare recessive is slow because most copies hide in heterozygotes; selection against a dominant allele is fast." },
      ],
      mcqs: [
        ["EASY", "Selection against a rare recessive allele is slow because", ["most copies are in heterozygotes", "it is always neutral", "dominant alleles are lost", "mutation is fast"], "A", "Hidden from selection.", "Recessive"],
        ["EASY", "Heterozygote advantage maintains", ["a stable polymorphism", "fixation of one allele", "loss of both alleles", "complete dominance"], "A", "Balancing selection.", "Overdominance"],
        ["MEDIUM", "One generation of complete selection against aa with q = 0.5 gives q′ of", ["0.333", "0.25", "0.5", "0.0"], "A", "q/(1 + q).", "Recessive lethal"],
        ["MEDIUM", "In heterozygote advantage with s₁ = s₂, the equilibrium q* is", ["0.5", "0.25", "1", "0"], "A", "s₁/(s₁ + s₂).", "Overdominance"],
        ["HARD", "Sickle-cell: s₁ = 0.1 (AA, malaria) and s₂ = 0.8 (SS). The equilibrium S frequency is about", ["0.11", "0.89", "0.5", "0.08"], "A", "0.1/0.9.", "Overdominance"],
        ["HARD", "A recessive lethal at q₀ = 0.1 takes to fall to q = 0.01 about", ["90 generations", "10 generations", "100 generations", "9 generations"], "A", "1/0.01 − 1/0.1.", "Recessive lethal"],
      ],
    },
    "Gene flow, population structure and FST": {
      lesson: [
        { id: "gf", type: "formula", label: "Migration", expression: "q′ = (1 − m)q + mq_m  (m = fraction of migrants, q_m = migrant allele frequency)" },
        { id: "fst", type: "formula", label: "Wright's F_ST", expression: "F_ST = (H_T − H_S)/H_T;  island model F_ST ≈ 1/(4N_em + 1)" },
        { id: "txt", type: "text", heading: "Structure", body: "Panmixia means random mating across the whole population. Subdivision with limited gene flow lets drift and local selection differentiate subpopulations; about one migrant per generation is enough to prevent strong differentiation by drift. Pooling distinct subpopulations shows a heterozygote deficit (Wahlund effect)." },
      ],
      mcqs: [
        ["EASY", "Gene flow between populations tends to", ["reduce differences between them", "increase differentiation", "cause speciation directly", "eliminate all alleles"], "A", "Homogenising.", "Gene flow"],
        ["EASY", "F_ST = 0 means", ["no differentiation among subpopulations", "complete differentiation", "no heterozygotes", "fixed alleles everywhere"], "A", "Same frequencies.", "F_ST"],
        ["MEDIUM", "In the island model with N_em = 1 migrant per generation, F_ST is about", ["0.2", "0.5", "0.05", "1"], "A", "1/(4 + 1).", "Island model"],
        ["MEDIUM", "A population with q = 0.2 receiving 10% migrants with q = 0.6 has q′ of", ["0.24", "0.4", "0.26", "0.6"], "A", "0.9 × 0.2 + 0.1 × 0.6.", "Migration"],
        ["HARD", "Two equal subpopulations with p = 0.2 and p = 0.8 have F_ST of", ["0.36", "0.18", "0.64", "0.5"], "A", "H_S = 0.32, H_T = 0.5.", "F_ST"],
        ["HARD", "A heterozygote deficit when subpopulations are pooled is the", ["Wahlund effect", "Allee effect", "founder effect", "Baldwin effect"], "A", "Population structure.", "Structure"],
      ],
    },
    "Polygenic traits and heritability": {
      lesson: [
        { id: "poly", type: "text", heading: "Polygenic inheritance", body: "Quantitative traits such as height or yield depend on many loci of small effect plus environment, giving continuous, roughly normal distributions. Their loci are located by QTL mapping in crosses and by genome-wide association studies (GWAS)." },
        { id: "add", type: "formula", label: "Additive loci", expression: "n additive loci (two alleles each) give 2n + 1 phenotypic classes;  each extreme class has frequency (1/4)ⁿ in F₂" },
        { id: "br", type: "formula", label: "Estimating and using h²", expression: "breeder's equation R = h²S;  offspring on mid-parent regression slope = h²;  offspring on one parent slope = h²/2" },
      ],
      mcqs: [
        ["EASY", "Height in humans is an example of a", ["polygenic trait", "single-gene trait", "sex-linked lethal", "mitochondrial trait"], "A", "Many loci.", "Polygenic"],
        ["EASY", "The breeder's equation is", ["R = h²S", "S = h²R", "R = S/h²", "h² = R × S"], "A", "Response to selection.", "Breeder's equation"],
        ["MEDIUM", "Three additive loci give a number of phenotypic classes in F₂ of", ["7", "6", "9", "27"], "A", "2n + 1.", "Additive loci"],
        ["MEDIUM", "With h² = 0.4 and selection differential 5 units, the response is", ["2 units", "12.5 units", "0.08 units", "5 units"], "A", "0.4 × 5.", "Breeder's equation"],
        ["HARD", "The frequency of one extreme class with three additive loci in F₂ is", ["1/64", "1/8", "1/27", "1/16"], "A", "(1/4)³.", "Additive loci"],
        ["HARD", "An offspring-on-single-parent regression slope of 0.25 implies h² of", ["0.5", "0.25", "0.125", "1.0"], "A", "2 × 0.25.", "Regression"],
      ],
    },
    "Phenotypic plasticity and gene–environment interaction": {
      lesson: [
        { id: "def", type: "text", heading: "Plasticity", body: "Phenotypic plasticity is the ability of one genotype to produce different phenotypes in different environments. Examples: Daphnia growing helmets when predator cues are present, temperature-dependent sex determination in turtles and crocodiles, and polyphenisms such as solitary and gregarious locust phases or social-insect castes." },
        { id: "rn", type: "text", heading: "Reaction norms", body: "A reaction norm plots a genotype's phenotype across environments. Parallel norms mean no G × E; non-parallel or crossing norms mean genotype-by-environment interaction, so the best genotype depends on the environment." },
        { id: "f", type: "formula", label: "Variance", expression: "V_P = V_G + V_E + V_G×E" },
        { id: "wad", type: "callout", variant: "note", body: "Waddington's genetic assimilation and canalisation describe how plastic responses can become genetically fixed or buffered." },
      ],
      mcqs: [
        ["EASY", "One genotype producing different phenotypes in different environments shows", ["phenotypic plasticity", "pleiotropy", "epistasis", "drift"], "A", "Definition.", "Plasticity"],
        ["EASY", "In many turtles, warm incubation produces", ["females", "males", "hermaphrodites", "no hatchlings"], "A", "TSD.", "Examples"],
        ["MEDIUM", "Crossing reaction norms indicate", ["genotype-by-environment interaction", "no plasticity", "no genetic variation", "complete dominance"], "A", "Rank change.", "Reaction norms"],
        ["MEDIUM", "Daphnia growing helmets in response to predator chemicals is an example of", ["inducible defence", "mutation", "genetic drift", "sexual selection"], "A", "Plastic response.", "Examples"],
        ["HARD", "Genotype 1 scores 10 and 20 and genotype 2 scores 15 and 15 in two environments. This shows", ["G × E with no overall genotype difference", "no G × E", "no environmental effect at all", "complete dominance"], "A", "Both average 15; norms cross.", "Reaction norms"],
        ["HARD", "Waddington's term for a plastic response becoming genetically fixed is", ["genetic assimilation", "canalisation breakdown", "Baldwin drift", "Wahlund effect"], "A", "Heat-shock crossveinless.", "Concepts"],
      ],
    },
    "Epistasis and epigenetic inheritance": {
      lesson: [
        { id: "epi", type: "table", caption: "Epistatic F₂ ratios", headers: ["Type", "Ratio", "Example"], rows: [["Recessive epistasis", "9 : 3 : 4", "Labrador coat colour"], ["Dominant epistasis", "12 : 3 : 1", "Summer squash colour"], ["Duplicate recessive (complementary)", "9 : 7", "Sweet pea flower colour"], ["Duplicate dominant", "15 : 1", "Shepherd's purse capsule shape"], ["Dominant suppression", "13 : 3", "Plumage colour in fowl"]] },
        { id: "epg", type: "text", heading: "Epigenetic inheritance", body: "Epigenetic marks change gene expression without changing DNA sequence: DNA methylation, histone modifications and small RNAs. Genomic imprinting (e.g. Igf2) expresses only one parent's copy. Some marks pass across generations, as in the peloric Linaria mutant described by Linnaeus and effects of the Dutch Hunger Winter." },
      ],
      mcqs: [
        ["EASY", "Epistasis is", ["interaction between genes at different loci", "interaction between alleles at one locus", "a type of mutation", "random drift"], "A", "Gene–gene interaction.", "Epistasis"],
        ["EASY", "DNA methylation is an example of", ["an epigenetic mark", "a point mutation", "a chromosomal inversion", "gene flow"], "A", "No sequence change.", "Epigenetics"],
        ["MEDIUM", "A dihybrid F₂ ratio of 9 : 7 indicates", ["complementary gene action", "dominant epistasis", "no epistasis", "recessive lethality"], "A", "Duplicate recessive.", "Ratios"],
        ["MEDIUM", "Expression of only the paternal copy of a gene is", ["genomic imprinting", "codominance", "X-inactivation of autosomes", "transposition"], "A", "Parent-of-origin effect.", "Epigenetics"],
        ["HARD", "Of 160 F₂ plants under 9 : 7 complementary action, the number with the dominant phenotype is about", ["90", "70", "120", "100"], "A", "160 × 9/16.", "Ratios"],
        ["HARD", "Of 160 F₂ plants under 12 : 3 : 1 dominant epistasis, the smallest class contains about", ["10", "30", "20", "40"], "A", "160/16.", "Ratios"],
      ],
    },
  },

  "Molecular Evolution and Phylogenetics": {
    "Mutation rates and molecular clocks": {
      lesson: [
        { id: "rate", type: "text", heading: "Mutation rates", body: "Human germline mutation rates are about 1.2 × 10⁻⁸ per site per generation, giving several dozen new mutations per genome each generation. Rates vary among sites (CpG sites mutate fast), genes and lineages (shorter generation times give faster clocks per year)." },
        { id: "clock", type: "formula", label: "Molecular clock", expression: "distance between two lineages K = 2µt  →  divergence time t = K/(2µ)" },
        { id: "jc", type: "formula", label: "Jukes–Cantor correction", expression: "d = −(3/4) ln(1 − 4p/3)  (p = observed proportion of differing sites)" },
        { id: "cal", type: "callout", variant: "tip", body: "Clocks are calibrated with dated fossils or biogeographic events; relaxed clocks allow rates to vary across branches." },
      ],
      mcqs: [
        ["EASY", "A molecular clock assumes that substitutions accumulate", ["at a roughly constant rate", "only during speciation", "randomly in time with no average rate", "only in non-coding DNA"], "A", "Clock-like.", "Clock"],
        ["EASY", "Molecular clocks are usually calibrated with", ["dated fossils", "body size", "behaviour", "colour"], "A", "Independent dates.", "Calibration"],
        ["MEDIUM", "Corrections such as Jukes–Cantor are needed because", ["multiple substitutions at a site are hidden", "sequences are always identical", "mutation rates are zero", "codons are degenerate only"], "A", "Saturation.", "Correction"],
        ["MEDIUM", "At 1.2 × 10⁻⁸ per site per generation, a 3 × 10⁹-site haploid genome gains about", ["36 new mutations", "3.6 new mutations", "360 new mutations", "0.36 new mutations"], "A", "3 × 10⁹ × 1.2 × 10⁻⁸.", "Rates"],
        ["HARD", "Two species differ by K = 0.02 substitutions per site with µ = 10⁻⁹ per site per year. They diverged about", ["10 million years ago", "20 million years ago", "5 million years ago", "1 million years ago"], "A", "0.02/(2 × 10⁻⁹).", "Clock"],
        ["HARD", "An observed difference p = 0.1 corrects by Jukes–Cantor to about", ["0.107", "0.100", "0.133", "0.075"], "A", "−0.75 ln(1 − 0.1333).", "Correction"],
      ],
    },
    "Neutral theory": {
      lesson: [
        { id: "k", type: "text", heading: "Kimura (1968)", body: "Most molecular differences between species are selectively neutral and fixed by drift, not selection. Because 2Nµ new neutral mutations arise each generation and each fixes with probability 1/(2N), the substitution rate equals the mutation rate µ, independent of population size — the basis of the molecular clock. Ohta's nearly neutral theory adds slightly deleterious mutations whose fate depends on N." },
        { id: "test", type: "formula", label: "Tests", expression: "ω = dN/dS: < 1 purifying, ≈ 1 neutral, > 1 positive selection;  McDonald–Kreitman and Tajima's D compare polymorphism with divergence" },
        { id: "h", type: "formula", label: "Neutral diversity", expression: "θ = 4N_eµ;  expected heterozygosity H = θ/(1 + θ)" },
      ],
      mcqs: [
        ["EASY", "The neutral theory of molecular evolution was proposed by", ["Kimura", "Darwin", "Fisher", "Mayr"], "A", "1968.", "History"],
        ["EASY", "Under neutrality, the substitution rate equals the", ["mutation rate", "population size", "selection coefficient", "migration rate"], "A", "k = µ.", "Neutral theory"],
        ["MEDIUM", "dN/dS well below 1 for a gene indicates", ["purifying selection", "positive selection", "neutral evolution", "no mutations"], "A", "Non-synonymous changes removed.", "Tests"],
        ["MEDIUM", "Ohta's nearly neutral theory emphasises mutations that are", ["slightly deleterious", "strongly advantageous", "lethal", "always synonymous"], "A", "Fate depends on N.", "Nearly neutral"],
        ["HARD", "With N_e = 10⁴ and µ = 10⁻⁵ per locus, the expected neutral heterozygosity is about", ["0.29", "0.40", "0.71", "0.04"], "A", "θ = 0.4; 0.4/1.4.", "Diversity"],
        ["HARD", "Under neutrality the substitution rate is independent of N because", ["more mutations arise in large populations but each fixes less often", "large populations have no drift", "mutation stops in large populations", "selection is stronger in small populations"], "A", "2Nµ × 1/(2N).", "Neutral theory"],
      ],
    },
    "Rates of evolution": {
      lesson: [
        { id: "units", type: "formula", label: "Units", expression: "darwin: r = (ln x₂ − ln x₁)/Δt (Δt in Myr);  haldane: change in standard deviations per generation" },
        { id: "pe", type: "text", heading: "Tempo", body: "Phyletic gradualism sees slow, steady change; punctuated equilibrium (Eldredge and Gould, 1972) sees long stasis broken by rapid change, often at speciation. Measured rates appear faster over shorter intervals, so rates must be compared over similar time scales. Rapid contemporary evolution is documented in Galápagos finches and Trinidadian guppies." },
      ],
      mcqs: [
        ["EASY", "Punctuated equilibrium was proposed by", ["Eldredge and Gould", "Darwin and Wallace", "Fisher and Haldane", "Kimura and Ohta"], "A", "1972.", "Tempo"],
        ["EASY", "A haldane measures change in", ["standard deviations per generation", "logarithm per million years", "species per year", "mutations per site"], "A", "Unit.", "Units"],
        ["MEDIUM", "Punctuated equilibrium describes", ["long stasis broken by rapid change", "constant slow change", "no change at all", "only extinction"], "A", "Pattern.", "Tempo"],
        ["MEDIUM", "Rates measured over short intervals tend to appear", ["faster", "slower", "identical", "zero"], "A", "Time-scale dependence.", "Measurement"],
        ["HARD", "A tooth length rising from 10 to 12 mm over 2 Myr evolves at about", ["0.091 darwins", "0.18 darwins", "1 darwin", "0.009 darwins"], "A", "ln 1.2/2.", "Darwins"],
        ["HARD", "A shift of 0.5 standard deviations over 10 generations is", ["0.05 haldanes", "0.5 haldanes", "5 haldanes", "0.005 haldanes"], "A", "0.5/10.", "Haldanes"],
      ],
    },
    "Chromosomal and genome evolution: ploidy, hybridisation and introgression": {
      lesson: [
        { id: "pol", type: "text", heading: "Polyploidy", body: "Autopolyploids double their own genome; allopolyploids combine genomes from two species after hybridisation, restoring fertility. Bread wheat is an allohexaploid (AABBDD, 2n = 6x = 42); Raphanobrassica was an early synthetic allopolyploid. Polyploidy is a common route of instant sympatric speciation in plants." },
        { id: "dup", type: "text", heading: "Duplication and rearrangement", body: "Duplicated genes may be lost (non-functionalisation), gain new roles (neofunctionalisation) or split old roles (subfunctionalisation). Two rounds of whole-genome duplication occurred early in vertebrates. Human chromosome 2 arose by fusion of two ancestral ape chromosomes (46 versus 48). Inversions suppress recombination and can link co-adapted alleles." },
        { id: "intr", type: "callout", variant: "note", body: "Introgression moves genes between species through hybridisation and backcrossing: about 2% of the genome of non-African humans derives from Neanderthals." },
      ],
      mcqs: [
        ["EASY", "An organism with two genomes from different species is an", ["allopolyploid", "autopolyploid", "aneuploid", "haploid"], "A", "Hybrid origin.", "Polyploidy"],
        ["EASY", "Introgression is the movement of genes between species by", ["hybridisation and backcrossing", "mutation", "drift alone", "polyploidy only"], "A", "Gene flow across species.", "Introgression"],
        ["MEDIUM", "Bread wheat (2n = 6x = 42) has a basic chromosome number x of", ["7", "6", "14", "21"], "A", "42/6.", "Polyploidy"],
        ["MEDIUM", "A duplicated gene acquiring a new function is", ["neofunctionalisation", "subfunctionalisation", "non-functionalisation", "pseudogenisation"], "A", "Fate of duplicates.", "Duplication"],
        ["HARD", "An allotetraploid from parents with 2n = 14 and 2n = 18 has 2n of", ["32", "16", "64", "28"], "A", "(7 + 9) × 2.", "Polyploidy"],
        ["HARD", "Humans have 46 chromosomes while great apes have 48 because of", ["fusion of two ancestral chromosomes", "loss of two chromosomes", "polyploidy in apes", "translocation of the Y"], "A", "Chromosome 2.", "Rearrangements"],
      ],
    },
    "Phylogenetic methods: parsimony, likelihood and Bayesian": {
      lesson: [
        { id: "meth", type: "table", caption: "Methods", headers: ["Method", "Principle"], rows: [["UPGMA", "Distance clustering assuming a clock"], ["Neighbour joining", "Distance method without clock"], ["Maximum parsimony", "Tree needing fewest character changes"], ["Maximum likelihood", "Tree and model maximising P(data | tree)"], ["Bayesian", "Posterior probability of trees via MCMC"]] },
        { id: "inf", type: "text", heading: "Informative sites", body: "A site is parsimony-informative only if at least two states each occur in at least two taxa. Bootstrap values and posterior probabilities express support. Parsimony can suffer long-branch attraction, grouping fast-evolving lineages wrongly; model-based methods reduce this. Trees are rooted with an outgroup." },
      ],
      mcqs: [
        ["EASY", "Maximum parsimony chooses the tree with", ["the fewest character changes", "the highest likelihood", "the most taxa", "the longest branches"], "A", "Simplest explanation.", "Parsimony"],
        ["EASY", "Bayesian phylogenetics reports support as", ["posterior probabilities", "bootstrap values only", "p-values", "parsimony steps"], "A", "MCMC.", "Bayesian"],
        ["MEDIUM", "UPGMA assumes", ["a constant molecular clock", "no evolution", "maximum parsimony", "unequal rates on all branches"], "A", "Ultrametric tree.", "Distance"],
        ["MEDIUM", "Grouping of two fast-evolving but unrelated lineages is", ["long-branch attraction", "incomplete lineage sorting", "introgression", "convergent evolution in phenotype"], "A", "Parsimony artefact.", "Artefacts"],
        ["HARD", "For four taxa with states A = 0, B = 0, C = 1, D = 1, the tree ((A,C),(B,D)) needs", ["2 changes", "1 change", "0 changes", "3 changes"], "A", "((A,B),(C,D)) needs only 1.", "Parsimony"],
        ["HARD", "Across four taxa, a site with states 0, 0, 0, 1 is", ["parsimony-uninformative", "parsimony-informative", "always homoplastic", "a synapomorphy of all four"], "A", "Only one taxon differs.", "Informative sites"],
      ],
    },
    Phylogeography: {
      lesson: [
        { id: "def", type: "text", heading: "Scope", body: "Phylogeography (Avise, 1987) studies how historical processes shape the geographic distribution of genetic lineages within and among closely related species, using mitochondrial DNA, chloroplast DNA, microsatellites and genomic data analysed with coalescent theory and haplotype networks." },
        { id: "pat", type: "text", heading: "Typical patterns", body: "Glacial refugia hold high diversity; populations that expanded northwards after the ice age show reduced diversity ('southern richness, northern purity'). Human mtDNA and genome data support a recent African origin with later dispersal. Isolation by distance (genetic distance rising with geographic distance) is tested with Mantel tests." },
        { id: "coal", type: "formula", label: "Coalescence", expression: "two nuclear gene copies coalesce on average 4N_e generations back (diploid);  mtDNA ≈ N_e(female) generations;  TMRCA of n copies ≈ 4N_e(1 − 1/n)" },
      ],
      mcqs: [
        ["EASY", "Phylogeography combines genealogy with", ["geography", "behaviour only", "physiology", "ecology of soils"], "A", "Where lineages are.", "Scope"],
        ["EASY", "Genetic distance increasing with geographic distance is", ["isolation by distance", "panmixia", "a bottleneck", "co-speciation"], "A", "Wright.", "Patterns"],
        ["MEDIUM", "High genetic diversity in southern European populations of many species reflects", ["glacial refugia", "recent founder events", "strong gene flow from the north", "polyploidy"], "A", "Southern richness.", "Patterns"],
        ["MEDIUM", "Mitochondrial lineages coalesce faster than nuclear ones because mtDNA", ["has about a quarter of the effective size", "never mutates", "recombines frequently", "is diploid"], "A", "Haploid, maternal.", "Coalescence"],
        ["HARD", "With N_e = 10 000 and 25-year generations, two nuclear alleles coalesce on average about", ["1 million years ago", "250 000 years ago", "40 000 years ago", "4 million years ago"], "A", "4 × 10⁴ generations × 25.", "Coalescence"],
        ["HARD", "For a sample of 10 nuclear copies with N_e = 10 000, the expected TMRCA is about", ["36 000 generations", "40 000 generations", "4000 generations", "10 000 generations"], "A", "4N_e(1 − 1/10).", "Coalescence"],
      ],
    },
  },

  Macroevolution: {
    "Species concepts": {
      lesson: [
        { id: "tab", type: "table", caption: "Species concepts", headers: ["Concept", "Criterion"], rows: [["Biological (Mayr)", "Interbreeding populations reproductively isolated from others"], ["Morphological", "Distinct form"], ["Phylogenetic", "Smallest diagnosable monophyletic group"], ["Ecological", "Distinct niche or adaptive zone"], ["Evolutionary", "Lineage with its own evolutionary fate"]] },
        { id: "iso", type: "table", caption: "Reproductive barriers", headers: ["Type", "Examples"], rows: [["Prezygotic", "Habitat, temporal, behavioural, mechanical, gametic isolation"], ["Postzygotic", "Hybrid inviability, hybrid sterility (mule), hybrid breakdown"]] },
        { id: "prob", type: "callout", variant: "note", body: "The biological concept fails for asexual organisms and fossils. Ring species such as the greenish warbler around Tibet show how variation within a species can grade into species. Haldane's rule: in hybrids, the heterogametic sex is more often sterile or inviable." },
      ],
      mcqs: [
        ["EASY", "The biological species concept is based on", ["reproductive isolation", "body shape", "DNA barcode distance only", "habitat"], "A", "Mayr.", "Concepts"],
        ["EASY", "The mule's sterility is an example of", ["a postzygotic barrier", "a prezygotic barrier", "habitat isolation", "gametic isolation"], "A", "Hybrid sterility.", "Barriers"],
        ["MEDIUM", "Two frog species breeding in different months show", ["temporal isolation", "mechanical isolation", "hybrid breakdown", "gametic isolation"], "A", "Prezygotic.", "Barriers"],
        ["MEDIUM", "The biological species concept cannot be applied to", ["asexual organisms", "birds", "mammals", "insects that mate"], "A", "No interbreeding.", "Limitations"],
        ["HARD", "Haldane's rule states that in species hybrids the sex more often sterile or inviable is", ["the heterogametic sex", "the homogametic sex", "always the female", "always the male"], "A", "XY males in mammals, ZW females in birds.", "Haldane's rule"],
        ["HARD", "The greenish warbler around the Tibetan plateau is a classic", ["ring species", "polyploid species", "cryptic hybrid zone only", "allochronic species"], "A", "Terminal forms do not interbreed.", "Ring species"],
      ],
    },
    "Speciation and extinction": {
      lesson: [
        { id: "modes", type: "table", caption: "Modes of speciation", headers: ["Mode", "Geography", "Example"], rows: [["Allopatric (vicariant)", "Barrier splits range", "Snapping shrimp across Panama"], ["Peripatric", "Small isolated peripheral population", "Island founders"], ["Parapatric", "Adjacent populations along a gradient", "Grasses on mine tailings"], ["Sympatric", "Same area", "Polyploid plants, apple maggot host shift, crater-lake cichlids"]] },
        { id: "ext", type: "text", heading: "Extinction", body: "Five mass extinctions: end-Ordovician (444 Ma), Late Devonian (372 Ma), end-Permian (252 Ma, the largest, ~90% of marine species), end-Triassic (201 Ma) and end-Cretaceous (66 Ma). Background extinction is about 0.1 extinctions per million species-years (E/MSY); current rates are estimated 100–1000 times higher." },
        { id: "div", type: "formula", label: "Diversification", expression: "N(t) = N₀e^((λ − µ)t);  doubling time = ln 2/(λ − µ)" },
      ],
      mcqs: [
        ["EASY", "Speciation after a geographic barrier divides a population is", ["allopatric speciation", "sympatric speciation", "parapatric speciation", "hybrid speciation only"], "A", "Vicariance.", "Modes"],
        ["EASY", "The largest mass extinction occurred at the end of the", ["Permian", "Cretaceous", "Ordovician", "Triassic"], "A", "Great Dying.", "Extinction"],
        ["MEDIUM", "The apple maggot fly shifting from hawthorn to apple is a case of", ["sympatric speciation", "allopatric speciation", "vicariance", "polyploidy"], "A", "Host race.", "Modes"],
        ["MEDIUM", "Selection against hybrids that strengthens prezygotic isolation is", ["reinforcement", "introgression", "drift", "convergence"], "A", "Dobzhansky.", "Speciation"],
        ["HARD", "Two lineages with speciation 0.2 and extinction 0.15 per lineage per Myr grow in 20 Myr to about", ["5.4 lineages", "2.7 lineages", "109 lineages", "20 lineages"], "A", "2e^(0.05 × 20).", "Diversification"],
        ["HARD", "10 extinctions among 10 000 species in 100 years correspond to", ["10 E/MSY, about 100 times background", "0.1 E/MSY, equal to background", "1 E/MSY, 10 times background", "100 E/MSY, 1000 times background"], "A", "10/(10⁴ × 10⁻⁴ Myr).", "Extinction rate"],
      ],
    },
    "Adaptive radiation and convergence": {
      lesson: [
        { id: "ar", type: "text", heading: "Adaptive radiation", body: "Rapid diversification of one lineage into many species exploiting different niches, usually after ecological opportunity (new islands, empty niches after extinction) or a key innovation (cichlid pharyngeal jaws). Examples: Darwin's finches, Hawaiian honeycreepers, African rift-lake cichlids, Caribbean Anolis lizards and mammals after the end-Cretaceous extinction." },
        { id: "conv", type: "text", heading: "Convergence", body: "Unrelated lineages evolve similar traits under similar pressures: wings of birds, bats and pterosaurs; camera eyes of vertebrates and octopuses; marsupial and placental 'wolves' and 'moles'; cacti and euphorbs; C₄ photosynthesis more than 60 times. Anolis lizards evolved the same ecomorphs independently on each Greater Antillean island." },
        { id: "f", type: "formula", label: "Net diversification rate", expression: "r = ln(N)/t  (from one ancestor to N species in time t)" },
      ],
      mcqs: [
        ["EASY", "Darwin's finches are a classic example of", ["adaptive radiation", "convergent evolution", "co-speciation", "genetic drift only"], "A", "Many beaks from one ancestor.", "Radiation"],
        ["EASY", "Similar traits evolving independently in unrelated lineages is", ["convergent evolution", "divergent evolution", "co-speciation", "introgression"], "A", "Homoplasy.", "Convergence"],
        ["MEDIUM", "The same Anolis ecomorphs on different Caribbean islands illustrate", ["repeated convergent radiation", "single colonisation of each ecomorph", "hybrid speciation", "no adaptation"], "A", "Independent origins.", "Convergence"],
        ["MEDIUM", "Pharyngeal jaws in cichlids are cited as a", ["key innovation", "vestigial organ", "homoplasy of birds", "sexual ornament"], "A", "Opened feeding niches.", "Radiation"],
        ["HARD", "If ~500 Lake Victoria cichlid species arose from one ancestor in 15 000 years, the net diversification rate is about", ["414 per Myr", "33 per Myr", "4.1 per Myr", "0.41 per Myr"], "A", "ln 500/0.015 Myr.", "Rates"],
        ["HARD", "Camera eyes of octopuses and vertebrates are", ["analogous structures from convergence", "homologous structures from a common eye", "vestigial organs", "products of introgression"], "A", "Different developmental origins.", "Convergence"],
      ],
    },
    "Biogeographic processes: dispersal and vicariance": {
      lesson: [
        { id: "dv", type: "text", heading: "Two explanations for disjunct ranges", body: "Dispersal: organisms cross a pre-existing barrier (birds and seeds reaching oceanic islands). Vicariance: a once-continuous range is split by a new barrier (rising mountains, seaways, continental drift), so sister taxa on either side diverged at the barrier's age." },
        { id: "ex", type: "table", caption: "Examples", headers: ["Process", "Example"], rows: [["Land-bridge exchange", "Great American Biotic Interchange after the Isthmus of Panama (~3 Ma)"], ["Beringia", "Mammals and humans between Asia and North America"], ["Vicariance", "Ratite birds on Gondwanan fragments (debated)"], ["Island rule", "Dwarfing of large mammals and gigantism of small ones on islands"]] },
      ],
      mcqs: [
        ["EASY", "A range split by the rise of a new barrier is explained by", ["vicariance", "dispersal", "convergence", "drift"], "A", "Barrier forms.", "Processes"],
        ["EASY", "Colonisation of oceanic islands by birds is mainly through", ["dispersal", "vicariance", "continental drift", "co-speciation"], "A", "Crossing water.", "Processes"],
        ["MEDIUM", "The Great American Biotic Interchange followed the formation of", ["the Isthmus of Panama", "the Bering land bridge", "the Himalaya", "the Red Sea"], "A", "~3 Ma.", "Examples"],
        ["MEDIUM", "Dwarf elephants on Mediterranean islands illustrate", ["the island rule", "Bergmann's rule", "Rapoport's rule", "Cope's rule"], "A", "Insular dwarfism.", "Island rule"],
        ["HARD", "Under vicariance, the divergence time of sister taxa on either side of a barrier should match", ["the age of the barrier", "the age of the Earth", "the latest glaciation always", "their generation time"], "A", "Testable with clocks.", "Vicariance"],
        ["HARD", "The Komodo dragon's large size on small islands is an example of", ["insular gigantism", "insular dwarfism", "Batesian mimicry", "Allen's rule"], "A", "Small animals grow large.", "Island rule"],
      ],
    },
    "Continental drift": {
      lesson: [
        { id: "weg", type: "text", heading: "Wegener and plate tectonics", body: "Alfred Wegener (1912) proposed that continents once formed Pangaea, which split into Laurasia and Gondwana. Evidence: matching coastlines, identical fossils across oceans (Glossopteris, Mesosaurus, Lystrosaurus), matching rock belts and ancient glacial striations. Sea-floor spreading and palaeomagnetism in the 1960s gave the mechanism: plate tectonics." },
        { id: "india", type: "text", heading: "India's journey", body: "India separated from Gondwana (from Madagascar about 88 Ma), drifted north at up to 15–20 cm per year, passed over the Réunion hotspot (Deccan Traps, ~66 Ma) and collided with Asia about 50 Ma, raising the Himalaya. Gondwanan relicts survive in the Western Ghats, such as the purple frog, whose nearest relatives live in the Seychelles." },
        { id: "f", type: "formula", label: "Plate motion", expression: "distance = rate × time  (5 cm/yr × 50 Myr = 2500 km)" },
      ],
      mcqs: [
        ["EASY", "The supercontinent that included all major landmasses was", ["Pangaea", "Gondwana only", "Laurasia only", "Rodinia only"], "A", "Wegener.", "Drift"],
        ["EASY", "Glossopteris fossils across southern continents support", ["continental drift", "spontaneous generation", "neutral theory", "Lamarckism"], "A", "Gondwana flora.", "Evidence"],
        ["MEDIUM", "The Himalaya formed when India collided with Asia about", ["50 million years ago", "250 million years ago", "5 million years ago", "500 million years ago"], "A", "Eocene.", "India"],
        ["MEDIUM", "The purple frog of the Western Ghats has its closest relatives in the", ["Seychelles", "Amazon", "Australia", "Madagascar only"], "A", "Gondwanan link.", "India"],
        ["HARD", "A plate moving at 5 cm/yr for 50 Myr travels about", ["2500 km", "250 km", "25 000 km", "250 m"], "A", "5 cm × 5 × 10⁷.", "Plate motion"],
        ["HARD", "An ocean 5000 km wide opened at 2.5 cm/yr began opening about", ["200 million years ago", "20 million years ago", "2 billion years ago", "125 million years ago"], "A", "5 × 10⁸ cm/2.5.", "Plate motion"],
      ],
    },
  },
};
