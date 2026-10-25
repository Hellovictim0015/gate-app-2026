// EY · Ecology topics: lessons and practice MCQs (original content). Keyed by subject, then topic, exactly as in
// db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const EY_ECOLOGY: Record<string, Record<string, TopicContent>> = {
  "Fundamental Concepts": {
    "Ecosystem components and levels of organisation": {
      lesson: [
        { id: "comp", type: "text", heading: "Components", body: "An ecosystem combines biotic components (producers, consumers, decomposers) with abiotic ones (light, temperature, water, nutrients, soil, pH). Energy flows through it once; matter cycles." },
        { id: "lev", type: "table", caption: "Levels of organisation", headers: ["Level", "Definition"], rows: [["Individual", "A single organism"], ["Population", "Individuals of one species in one area"], ["Community", "All interacting populations in an area"], ["Ecosystem", "Community plus its abiotic environment"], ["Landscape", "Mosaic of ecosystems"], ["Biome", "Large region with a characteristic vegetation and climate"], ["Biosphere", "All life on Earth"]] },
        { id: "em", type: "callout", variant: "note", body: "Each level has emergent properties absent at the level below: populations have density and birth rates, communities have diversity, ecosystems have productivity and nutrient cycling." },
      ],
      mcqs: [
        ["EASY", "All individuals of one species living in one area form a", ["population", "community", "ecosystem", "biome"], "A", "Definition.", "Levels"],
        ["EASY", "Which is an abiotic component?", ["soil pH", "fungi", "herbivores", "bacteria"], "A", "Non-living.", "Components"],
        ["MEDIUM", "A community together with its physical environment is", ["an ecosystem", "a population", "a niche", "a guild"], "A", "Biotic + abiotic.", "Levels"],
        ["MEDIUM", "Species diversity is an emergent property of", ["communities", "individuals", "cells", "molecules"], "A", "Needs many species.", "Emergent properties"],
        ["HARD", "240 individuals counted in 12 ha give a density of", ["20 per ha", "2880 per ha", "0.05 per ha", "228 per ha"], "A", "240/12.", "Density"],
        ["HARD", "Which correctly orders levels from broadest to narrowest?", ["biosphere, biome, ecosystem, community, population", "biome, biosphere, community, ecosystem, population", "population, community, ecosystem, biome, biosphere", "ecosystem, biosphere, biome, population, community"], "A", "Nested hierarchy.", "Levels"],
      ],
    },
    "Niches and habitats": {
      lesson: [
        { id: "def", type: "text", heading: "Niche concepts", body: "The habitat is where an organism lives. The niche is its role and requirements: Grinnell stressed habitat requirements, Elton the functional role in the food web, and Hutchinson defined it as an n-dimensional hypervolume of conditions and resources. The fundamental niche is what a species can occupy without competitors; the realised niche is what it actually occupies." },
        { id: "gause", type: "callout", variant: "note", body: "Gause's competitive exclusion principle: two species with identical niches cannot coexist indefinitely on one limiting resource." },
        { id: "f", type: "formula", label: "Niche breadth and overlap", expression: "Levins breadth B = 1/Σpᵢ²;  Pianka overlap O = Σp₁ᵢp₂ᵢ/√(Σp₁ᵢ² Σp₂ᵢ²)  (0 = none, 1 = identical)" },
      ],
      mcqs: [
        ["EASY", "The niche a species occupies in the presence of competitors is its", ["realised niche", "fundamental niche", "habitat", "biome"], "A", "Narrower than fundamental.", "Niche"],
        ["EASY", "Hutchinson described the niche as", ["an n-dimensional hypervolume", "a geographic area", "a trophic level only", "a food chain"], "A", "Axes of conditions.", "Niche"],
        ["MEDIUM", "Gause's principle states that complete competitors", ["cannot coexist indefinitely", "always coexist", "become mutualists", "form hybrids"], "A", "Competitive exclusion.", "Competition"],
        ["MEDIUM", "A species using three resources equally has a Levins niche breadth of", ["3", "1", "0.33", "9"], "A", "1/(3 × 1/9).", "Niche breadth"],
        ["HARD", "Species A uses resources in proportions (0.5, 0.5, 0) and B in (0, 0.5, 0.5). Pianka's overlap is", ["0.5", "0.25", "1", "0"], "A", "0.25/√(0.5 × 0.5).", "Niche overlap"],
        ["HARD", "Elton's niche concept emphasises a species'", ["functional role in the community", "geographic range", "genetic diversity", "body size alone"], "A", "What it eats and what eats it.", "Niche"],
      ],
    },
    "Functional traits": {
      lesson: [
        { id: "def", type: "text", heading: "What traits are", body: "Functional traits are measurable features of organisms that affect their fitness and ecosystem processes: specific leaf area, leaf nitrogen, wood density, seed mass and plant height in plants; body size, diet and thermal tolerance in animals. Response traits govern how a species reacts to the environment; effect traits govern how it changes ecosystem functions." },
        { id: "les", type: "text", heading: "Leaf economics spectrum", body: "Leaves range from 'fast' (high SLA, high N, short-lived, high photosynthesis) to 'slow' (low SLA, tough, long-lived, conservative). Fast species dominate fertile, disturbed sites; slow species dominate poor, stable ones." },
        { id: "f", type: "formula", label: "Trait measures", expression: "SLA = leaf area/leaf dry mass;  community-weighted mean CWM = Σpᵢtᵢ (pᵢ = relative abundance, tᵢ = trait value)" },
      ],
      mcqs: [
        ["EASY", "Specific leaf area is leaf area divided by", ["leaf dry mass", "plant height", "root length", "seed mass"], "A", "Area per mass.", "SLA"],
        ["EASY", "A trait that determines how a species affects nutrient cycling is an", ["effect trait", "response trait", "neutral trait", "vestigial trait"], "A", "Effect on ecosystem.", "Trait types"],
        ["MEDIUM", "'Fast' species on the leaf economics spectrum have", ["high SLA and short leaf life", "low SLA and long leaf life", "thick tough leaves", "very low leaf nitrogen"], "A", "Acquisitive strategy.", "Leaf economics"],
        ["MEDIUM", "A 50 cm² leaf weighing 0.25 g dry has an SLA of", ["200 cm²/g", "12.5 cm²/g", "0.005 cm²/g", "50 cm²/g"], "A", "50/0.25.", "SLA"],
        ["HARD", "Two species with abundances 0.6 and 0.4 and SLA 10 and 20 m²/kg give a community-weighted mean of", ["14 m²/kg", "15 m²/kg", "16 m²/kg", "12 m²/kg"], "A", "0.6 × 10 + 0.4 × 20.", "CWM"],
        ["HARD", "Low wood density in trees is usually associated with", ["fast growth and high mortality", "slow growth and long life", "drought tolerance", "high shade tolerance only"], "A", "Trade-off.", "Traits"],
      ],
    },
    "Limiting factors and tolerance ranges": {
      lesson: [
        { id: "laws", type: "text", heading: "Laws", body: "Liebig's law of the minimum: growth is controlled by the scarcest essential resource. Shelford's law of tolerance: each species has a minimum, an optimum and a maximum for every factor, and is limited by deficiency or excess. Species with narrow tolerance are steno- (stenothermal, stenohaline); those with wide tolerance are eury-." },
        { id: "q10", type: "formula", label: "Temperature and rate", expression: "R₂ = R₁ Q₁₀^((T₂ − T₁)/10)  (Q₁₀ ≈ 2–3 for many biological processes)" },
        { id: "tip", type: "callout", variant: "tip", body: "Indicator species with narrow tolerance (e.g. stoneflies needing high oxygen) reveal environmental conditions." },
      ],
      mcqs: [
        ["EASY", "Liebig's law states that growth is limited by the", ["scarcest essential resource", "most abundant resource", "average of all resources", "temperature only"], "A", "Law of the minimum.", "Laws"],
        ["EASY", "A fish that tolerates only a narrow salinity range is", ["stenohaline", "euryhaline", "eurythermal", "stenophagous"], "A", "Narrow salinity tolerance.", "Tolerance"],
        ["MEDIUM", "Shelford's law adds that organisms are also limited by", ["an excess of a factor", "only light", "only competition", "nothing beyond the minimum"], "A", "Upper and lower limits.", "Laws"],
        ["MEDIUM", "With Q₁₀ = 2, a rate of 10 units at 20 °C becomes at 30 °C", ["20 units", "15 units", "40 units", "10 units"], "A", "One 10 °C step.", "Q₁₀"],
        ["HARD", "With the same Q₁₀, the rate at 35 °C is about", ["28 units", "25 units", "30 units", "40 units"], "A", "10 × 2^1.5.", "Q₁₀"],
        ["HARD", "Species most useful as bio-indicators usually have", ["narrow tolerance ranges", "very wide tolerance ranges", "global distributions", "no habitat preferences"], "A", "Sensitive to change.", "Indicators"],
      ],
    },
    "Ecophysiology: adaptation, homeostasis and acclimation": {
      lesson: [
        { id: "terms", type: "table", caption: "Responses on different time scales", headers: ["Term", "Meaning"], rows: [["Homeostasis", "Keeping internal state constant"], ["Acclimation", "Reversible physiological adjustment to one factor (lab)"], ["Acclimatisation", "Same, to natural combined changes"], ["Adaptation", "Heritable change by natural selection over generations"]] },
        { id: "reg", type: "text", heading: "Regulators and conformers", body: "Regulators (most mammals, birds) hold body temperature or salt balance steady; conformers let it follow the environment. Endotherms generate heat metabolically; ectotherms depend on external heat. Bergmann's rule: endotherms are larger in colder climates; Allen's rule: they have shorter appendages there." },
        { id: "scal", type: "formula", label: "Metabolic scaling (Kleiber)", expression: "metabolic rate B ∝ M^(3/4);  mass-specific rate B/M ∝ M^(−1/4)" },
      ],
      mcqs: [
        ["EASY", "A reversible physiological adjustment to a changed environment within an individual's life is", ["acclimation", "adaptation", "speciation", "mutation"], "A", "Not heritable.", "Terms"],
        ["EASY", "Endotherms in colder climates tend to be larger. This is", ["Bergmann's rule", "Allen's rule", "Gloger's rule", "Cope's rule"], "A", "Lower surface/volume.", "Rules"],
        ["MEDIUM", "Animals whose body fluids follow the salinity of the surroundings are", ["osmoconformers", "osmoregulators", "endotherms", "homeotherms"], "A", "Conformers.", "Regulation"],
        ["MEDIUM", "Shorter ears and limbs in cold-climate mammals illustrate", ["Allen's rule", "Bergmann's rule", "Liebig's law", "Hamilton's rule"], "A", "Less heat loss.", "Rules"],
        ["HARD", "By Kleiber's law, an animal 16 times heavier has a total metabolic rate higher by", ["8 times", "16 times", "4 times", "2 times"], "A", "16^0.75.", "Scaling"],
        ["HARD", "Its mass-specific metabolic rate is", ["half", "double", "the same", "one-sixteenth"], "A", "16^(−0.25).", "Scaling"],
      ],
    },
  },

  "Population Ecology": {
    "Exponential and logistic growth": {
      lesson: [
        { id: "exp", type: "formula", label: "Exponential growth", expression: "dN/dt = rN;  N = N₀e^(rt);  λ = e^r (discrete);  doubling time = ln 2/r" },
        { id: "log", type: "formula", label: "Logistic growth", expression: "dN/dt = rN(1 − N/K);  N(t) = K/[1 + ((K − N₀)/N₀)e^(−rt)];  maximum rate rK/4 at N = K/2" },
        { id: "txt", type: "text", heading: "Meaning", body: "Exponential growth holds when resources are unlimited (J-shaped curve). Logistic growth slows as N approaches the carrying capacity K (S-shaped curve), the basis of maximum sustainable yield at K/2." },
      ],
      mcqs: [
        ["EASY", "A J-shaped growth curve indicates", ["exponential growth", "logistic growth", "zero growth", "decline"], "A", "Unlimited resources.", "Growth"],
        ["EASY", "In the logistic model, K is the", ["carrying capacity", "intrinsic growth rate", "initial population", "death rate"], "A", "Upper asymptote.", "Logistic"],
        ["MEDIUM", "Logistic growth is fastest when N equals", ["K/2", "K", "K/4", "0"], "A", "Maximum of rN(1 − N/K).", "Logistic"],
        ["MEDIUM", "Starting from 100 with r = 0.1 per year, exponential growth gives after 10 years about", ["272", "200", "110", "1000"], "A", "100e¹.", "Exponential"],
        ["HARD", "With K = 1000, N₀ = 100 and r = 0.5 per year, the logistic population after 4 years is about", ["451", "739", "200", "900"], "A", "1000/(1 + 9e^(−2)).", "Logistic"],
        ["HARD", "With r = 0.1 and K = 1000, the maximum sustainable yield is", ["25 per year", "50 per year", "100 per year", "250 per year"], "A", "rK/4.", "Harvest"],
      ],
    },
    "Density-dependent and density-independent regulation": {
      lesson: [
        { id: "def", type: "text", heading: "Two kinds of factors", body: "Density-dependent factors (competition, predation, disease, territoriality) change per-capita birth or death rates as density rises and so regulate populations around K. Density-independent factors (frost, drought, fire, floods) kill a fixed fraction whatever the density." },
        { id: "k", type: "formula", label: "k-factor analysis", expression: "kᵢ = log₁₀N_before − log₁₀N_after;  total K = Σkᵢ;  the stage whose k tracks total K is the key factor" },
        { id: "allee", type: "callout", variant: "note", body: "An Allee effect is positive density dependence at low density (trouble finding mates, group defence); below a critical density the population declines towards extinction. Discrete logistic models can show cycles and chaos at high r." },
      ],
      mcqs: [
        ["EASY", "A severe frost that kills 50% of insects regardless of their number is", ["density-independent", "density-dependent", "an Allee effect", "intraspecific competition"], "A", "Fixed fraction.", "Factors"],
        ["EASY", "Disease that spreads faster in crowded populations acts as a", ["density-dependent factor", "density-independent factor", "abiotic factor", "neutral factor"], "A", "Rate rises with density.", "Factors"],
        ["MEDIUM", "Reduced per-capita growth at very low density is the", ["Allee effect", "logistic effect", "Rapoport effect", "founder effect"], "A", "Positive density dependence.", "Allee"],
        ["MEDIUM", "In k-factor analysis, the key factor is the mortality that", ["best tracks total generation mortality", "is always the largest", "acts only on adults", "is density-independent"], "A", "Drives fluctuations.", "k-factor"],
        ["HARD", "1000 eggs giving 200 larvae corresponds to a k-value of about", ["0.70", "0.80", "0.20", "1.61"], "A", "log₁₀5.", "k-factor"],
        ["HARD", "Discrete logistic models can produce chaotic dynamics when", ["the growth rate is high", "K is very large", "r is near zero", "density dependence is absent"], "A", "May's work.", "Dynamics"],
      ],
    },
    Metapopulations: {
      lesson: [
        { id: "def", type: "text", heading: "Concept", body: "A metapopulation is a set of local populations in habitat patches linked by dispersal. Local populations go extinct and empty patches are recolonised, so the whole system can persist even when every local population is short-lived." },
        { id: "lev", type: "formula", label: "Levins model", expression: "dp/dt = cp(1 − p) − ep;  equilibrium occupancy p* = 1 − e/c  (persists only if c > e)" },
        { id: "types", type: "table", caption: "Variants", headers: ["Structure", "Feature"], rows: [["Classic (Levins)", "Many similar patches"], ["Mainland–island", "A large persistent source feeds small patches"], ["Source–sink", "Sources export surplus to sinks with λ < 1"], ["Rescue effect", "Immigration prevents local extinction"]] },
      ],
      mcqs: [
        ["EASY", "A metapopulation is a", ["set of local populations linked by dispersal", "single large population", "community of many species", "species' genome"], "A", "Population of populations.", "Concept"],
        ["EASY", "A habitat patch where deaths exceed births and the population survives only by immigration is a", ["sink", "source", "refuge", "corridor"], "A", "λ < 1.", "Source–sink"],
        ["MEDIUM", "Immigration that keeps a local population from going extinct is the", ["rescue effect", "Allee effect", "edge effect", "bottleneck"], "A", "Brown and Kodric-Brown.", "Dynamics"],
        ["MEDIUM", "In the Levins model, a metapopulation persists only if", ["colonisation exceeds extinction rate", "extinction exceeds colonisation", "there is one patch", "dispersal is zero"], "A", "c > e.", "Levins"],
        ["HARD", "With c = 0.5 and e = 0.2, equilibrium patch occupancy is", ["0.6", "0.4", "0.2", "0.8"], "A", "1 − 0.2/0.5.", "Levins"],
        ["HARD", "If four patches each go extinct independently with probability 0.3 in a year, the chance all go extinct is about", ["0.008", "0.3", "0.12", "0.024"], "A", "0.3⁴.", "Persistence"],
      ],
    },
    "Age-structured populations and life tables": {
      lesson: [
        { id: "lt", type: "formula", label: "Life-table quantities", expression: "lₓ = survivorship to age x;  mₓ = fecundity;  R₀ = Σlₓmₓ;  T = Σx lₓmₓ/R₀;  r ≈ ln R₀/T" },
        { id: "surv", type: "table", caption: "Survivorship curves", headers: ["Type", "Pattern", "Example"], rows: [["I", "High survival until old age", "Humans, large mammals"], ["II", "Constant death rate", "Many birds, lizards"], ["III", "Very high early mortality", "Fish, oysters, plants with many seeds"]] },
        { id: "les", type: "formula", label: "Leslie matrix", expression: "n(t + 1) = L n(t);  top row fecundities, sub-diagonal survival;  dominant eigenvalue λ gives growth rate" },
      ],
      mcqs: [
        ["EASY", "Oysters with huge early mortality show a survivorship curve of type", ["III", "I", "II", "IV"], "A", "Concave.", "Survivorship"],
        ["EASY", "R₀ in a life table is the", ["net reproductive rate per generation", "death rate", "age at maturity", "maximum age"], "A", "Σlₓmₓ.", "Life tables"],
        ["MEDIUM", "A population is stable in size when R₀ equals", ["1", "0", "2", "e"], "A", "Each female replaces herself.", "Life tables"],
        ["MEDIUM", "With lₓ = 1, 0.5, 0.2 and mₓ = 0, 2, 3 for ages 1, 2, 3, R₀ is", ["1.6", "5", "2.5", "1.0"], "A", "0 + 1 + 0.6.", "R₀"],
        ["HARD", "For the same table, the generation time T is about", ["2.4", "2.0", "3.0", "1.6"], "A", "(2 × 1 + 3 × 0.6)/1.6.", "Generation time"],
        ["HARD", "A Leslie matrix [[1, 2], [0.5, 0]] has a growth rate λ of about", ["1.62", "1.00", "2.00", "0.62"], "A", "λ² − λ − 1 = 0.", "Leslie"],
      ],
    },
  },

  "Species Interactions": {
    "Types of species interactions": {
      lesson: [
        { id: "tab", type: "table", caption: "Interaction signs", headers: ["Interaction", "Effect on A, B", "Example"], rows: [["Mutualism", "+ , +", "Mycorrhizae, fig and fig wasp, lichens"], ["Commensalism", "+ , 0", "Cattle egret and cattle"], ["Competition", "− , −", "Barnacles on rocks"], ["Predation / herbivory", "+ , −", "Tiger and deer"], ["Parasitism", "+ , −", "Tapeworm, cuckoo (brood parasite)"], ["Amensalism", "− , 0", "Penicillium inhibiting bacteria"]] },
        { id: "sym", type: "text", heading: "Symbiosis", body: "Symbiosis means a close, long-term association of two species and can be mutualistic, commensal or parasitic. Mutualisms may be obligate (neither survives alone, e.g. fig and fig wasp) or facultative." },
      ],
      mcqs: [
        ["EASY", "An interaction in which both species benefit is", ["mutualism", "commensalism", "amensalism", "parasitism"], "A", "+/+.", "Types"],
        ["EASY", "Cattle egrets feeding on insects stirred up by cattle is an example of", ["commensalism", "parasitism", "competition", "amensalism"], "A", "+/0.", "Types"],
        ["MEDIUM", "Penicillium releasing a chemical that harms bacteria without benefit to itself is", ["amensalism", "mutualism", "commensalism", "predation"], "A", "−/0.", "Types"],
        ["MEDIUM", "A cuckoo laying eggs in a crow's nest is", ["brood parasitism", "mutualism", "commensalism", "competition"], "A", "Host raises young.", "Parasitism"],
        ["HARD", "Fig trees and fig wasps, neither of which can reproduce without the other, show", ["obligate mutualism", "facultative mutualism", "commensalism", "amensalism"], "A", "Mutual dependence.", "Mutualism"],
        ["HARD", "The sign pair (−, −) describes", ["competition", "predation", "mutualism", "commensalism"], "A", "Both harmed.", "Types"],
      ],
    },
    "Lotka–Volterra competition": {
      lesson: [
        { id: "eq", type: "formula", label: "Model", expression: "dN₁/dt = r₁N₁(K₁ − N₁ − α₁₂N₂)/K₁;  dN₂/dt = r₂N₂(K₂ − N₂ − α₂₁N₁)/K₂" },
        { id: "out", type: "table", caption: "Outcomes", headers: ["Condition", "Result"], rows: [["K₁ < K₂/α₂₁ and K₂ < K₁/α₁₂", "Stable coexistence"], ["K₁ > K₂/α₂₁ and K₂ > K₁/α₁₂", "Unstable; either wins depending on start"], ["K₁ > K₂/α₂₁ and K₂ < K₁/α₁₂", "Species 1 wins"], ["K₁ < K₂/α₂₁ and K₂ > K₁/α₁₂", "Species 2 wins"]] },
        { id: "eqm", type: "formula", label: "Coexistence equilibrium", expression: "N₁* = (K₁ − α₁₂K₂)/(1 − α₁₂α₂₁);  N₂* = (K₂ − α₂₁K₁)/(1 − α₁₂α₂₁)" },
        { id: "tip", type: "callout", variant: "tip", body: "Coexistence needs intraspecific competition to be stronger than interspecific competition for both species." },
      ],
      mcqs: [
        ["EASY", "α₁₂ in the Lotka–Volterra model measures", ["the effect of species 2 on species 1", "the effect of species 1 on species 2", "species 1's growth rate", "species 2's carrying capacity"], "A", "Per-capita competition coefficient.", "Parameters"],
        ["EASY", "Stable coexistence requires intraspecific competition to be", ["stronger than interspecific competition", "weaker than interspecific competition", "absent", "equal to zero for one species"], "A", "Self-limitation.", "Coexistence"],
        ["MEDIUM", "With K₁ = K₂ = 100 and α₁₂ = α₂₁ = 0.5, the outcome is", ["stable coexistence", "species 1 wins", "species 2 wins", "unstable equilibrium"], "A", "100 < 200 for both.", "Outcomes"],
        ["MEDIUM", "With K₁ = K₂ = 100, α₁₂ = 1.5 and α₂₁ = 0.5, the outcome is", ["species 2 wins", "species 1 wins", "stable coexistence", "unstable equilibrium"], "A", "K₂ > K₁/α₁₂ and K₁ < K₂/α₂₁.", "Outcomes"],
        ["HARD", "For K₁ = K₂ = 100 and α₁₂ = α₂₁ = 0.5, equilibrium N₁* is about", ["67", "50", "100", "33"], "A", "50/0.75.", "Equilibrium"],
        ["HARD", "When both K₁ > K₂/α₂₁ and K₂ > K₁/α₁₂, the winner depends on", ["initial abundances", "only r values", "nothing; they always coexist", "temperature"], "A", "Saddle-point equilibrium.", "Outcomes"],
      ],
    },
    "Lotka–Volterra predator–prey models": {
      lesson: [
        { id: "eq", type: "formula", label: "Model", expression: "dN/dt = rN − aNP;  dP/dt = baNP − mP;  N* = m/(ba), P* = r/a" },
        { id: "cyc", type: "text", heading: "Dynamics", body: "The model gives neutral cycles with the predator peak lagging the prey peak by about a quarter of a cycle; the period near equilibrium is about 2π/√(rm). Prey self-limitation, refuges and type II or III functional responses change the stability. The lynx–snowshoe hare cycle is the classic example." },
        { id: "fr", type: "formula", label: "Functional responses (Holling)", expression: "type I f = aN;  type II f = aN/(1 + ahN) (saturates at 1/h);  type III sigmoid" },
      ],
      mcqs: [
        ["EASY", "In predator–prey cycles, predator peaks usually", ["lag behind prey peaks", "come before prey peaks", "coincide exactly", "never occur"], "A", "Quarter-cycle lag.", "Dynamics"],
        ["EASY", "A type II functional response", ["saturates at high prey density", "rises linearly forever", "is sigmoid", "falls with prey density"], "A", "Handling time.", "Functional response"],
        ["MEDIUM", "In the Lotka–Volterra model, the prey equilibrium N* depends only on", ["predator parameters (m, b, a)", "prey growth rate r", "initial prey number", "carrying capacity"], "A", "N* = m/(ba).", "Equilibrium"],
        ["MEDIUM", "With r = 0.5, a = 0.01, b = 0.1 and m = 0.2, the equilibrium predator number is", ["50", "200", "20", "500"], "A", "r/a.", "Equilibrium"],
        ["HARD", "The equilibrium prey number for those parameters is", ["200", "50", "20", "2000"], "A", "0.2/(0.1 × 0.01).", "Equilibrium"],
        ["HARD", "With attack rate 0.5 and handling time 0.1, a type II predator at prey density 20 eats", ["5 per unit time", "10 per unit time", "2 per unit time", "20 per unit time"], "A", "0.5 × 20/(1 + 1).", "Functional response"],
      ],
    },
    "Trophic cascades and indirect effects": {
      lesson: [
        { id: "tc", type: "text", heading: "Trophic cascades", body: "A top predator suppresses herbivores, which releases plants: sea otters → urchins → kelp; wolves in Yellowstone → elk → willows and aspen. Effects alternate in sign down the chain, so in a three-level chain plants are abundant and in a four-level chain plants are suppressed." },
        { id: "ind", type: "table", caption: "Indirect interactions", headers: ["Type", "Mechanism"], rows: [["Exploitative competition", "Species share a depleted resource"], ["Apparent competition", "Two prey share a predator that grows on both"], ["Keystone predation", "Predator removes a dominant competitor (Paine's Pisaster)"], ["Mesopredator release", "Loss of a top predator lets mid-sized predators increase"]] },
        { id: "td", type: "callout", variant: "note", body: "The green-world hypothesis (Hairston, Smith and Slobodkin) argues the world is green because predators keep herbivores in check (top-down); bottom-up control stresses nutrient limitation." },
      ],
      mcqs: [
        ["EASY", "Removal of sea otters leads to", ["more urchins and less kelp", "more kelp", "fewer urchins", "no change"], "A", "Cascade.", "Cascades"],
        ["EASY", "A species with an effect on its community far larger than its abundance suggests is a", ["keystone species", "dominant species", "pioneer species", "invasive species"], "A", "Paine.", "Keystone"],
        ["MEDIUM", "Two prey species harmed by a shared predator illustrate", ["apparent competition", "exploitative competition", "mutualism", "commensalism"], "A", "Mediated by predator.", "Indirect effects"],
        ["MEDIUM", "The green-world hypothesis emphasises", ["top-down control by predators", "bottom-up nutrient control only", "density-independent factors", "competition among plants"], "A", "HSS 1960.", "Control"],
        ["HARD", "In a four-level food chain with strong top-down control, plants are expected to be", ["suppressed", "abundant", "unaffected", "extinct"], "A", "Alternating effects.", "Chain length"],
        ["HARD", "The loss of large predators allowing foxes and raccoons to increase is", ["mesopredator release", "competitive exclusion", "Allee effect", "succession"], "A", "Released from top-down control.", "Indirect effects"],
      ],
    },
  },

  "Community Ecology": {
    "Community assembly, structure and succession": {
      lesson: [
        { id: "succ", type: "text", heading: "Succession", body: "Primary succession starts on bare substrate with no soil (lava, rock, sand dunes); secondary succession follows disturbance where soil remains (abandoned fields, burnt forest) and is faster. Pioneer species (lichens, mosses, annuals) give way through seral stages to a relatively stable climax. Hydroseres start in water, xeroseres on dry rock." },
        { id: "mod", type: "table", caption: "Models of succession (Connell and Slatyer)", headers: ["Model", "Early species"], rows: [["Facilitation", "Make the site more suitable for later species"], ["Tolerance", "Neither help nor hinder; later species tolerate lower resources"], ["Inhibition", "Hold the site until they die or are damaged"]] },
        { id: "view", type: "callout", variant: "note", body: "Clements saw the community as a superorganism with one climatic climax; Gleason's individualistic view treats communities as chance assemblages of species with similar tolerances. Priority effects mean the order of arrival can change the final community." },
      ],
      mcqs: [
        ["EASY", "Succession on newly formed volcanic rock is", ["primary succession", "secondary succession", "retrogressive succession", "cyclic succession"], "A", "No soil.", "Succession"],
        ["EASY", "The first organisms to colonise bare rock are usually", ["lichens", "trees", "large mammals", "shrubs"], "A", "Pioneers.", "Succession"],
        ["MEDIUM", "Secondary succession is faster than primary succession because", ["soil is already present", "there is no competition", "climate is warmer", "there are no seeds"], "A", "Seed bank and soil.", "Succession"],
        ["MEDIUM", "The individualistic concept of the community was proposed by", ["Gleason", "Clements", "Odum", "Tansley"], "A", "Species respond individually.", "Concepts"],
        ["HARD", "When early colonists make conditions worse for themselves but better for later species, the model is", ["facilitation", "inhibition", "tolerance", "neutral"], "A", "Connell and Slatyer.", "Models"],
        ["HARD", "Different final communities arising from different orders of species arrival reflect", ["priority effects", "competitive exclusion", "Allee effects", "Bergmann's rule"], "A", "History matters.", "Assembly"],
      ],
    },
    "Dispersal and environmental filtering": {
      lesson: [
        { id: "filter", type: "text", heading: "Filters", body: "A local community is drawn from the regional species pool through successive filters: dispersal (can the species reach the site?), the abiotic environment (can it tolerate the conditions?) and biotic interactions (can it persist alongside competitors, predators and mutualists?)." },
        { id: "phy", type: "table", caption: "Phylogenetic signatures", headers: ["Pattern", "Interpretation"], rows: [["Clustering (relatives co-occur)", "Environmental filtering of conserved traits"], ["Overdispersion (relatives segregate)", "Competition among similar relatives"], ["Random", "Neutral or mixed processes"]] },
        { id: "meta", type: "text", heading: "Metacommunities", body: "Four paradigms: patch dynamics (colonisation–extinction trade-offs), species sorting (environment matches species), mass effects (high dispersal maintains species in poor sites) and neutral theory (Hubbell: species are ecologically equivalent; drift and dispersal shape communities)." },
      ],
      mcqs: [
        ["EASY", "The set of species that could potentially colonise a site is the", ["regional species pool", "realised niche", "keystone guild", "climax community"], "A", "Source of colonists.", "Filters"],
        ["EASY", "Hubbell's neutral theory assumes that species are", ["ecologically equivalent", "strongly competing", "perfectly mutualistic", "all endemic"], "A", "Neutrality.", "Neutral theory"],
        ["MEDIUM", "Close relatives co-occurring more than expected suggests", ["environmental filtering", "competitive exclusion", "random dispersal only", "predation"], "A", "Shared tolerances.", "Phylogenetic structure"],
        ["MEDIUM", "Species persisting in unsuitable sites because of high immigration illustrate", ["mass effects", "patch dynamics", "species sorting", "Allee effects"], "A", "Source–sink at community level.", "Metacommunities"],
        ["HARD", "Phylogenetic overdispersion in a community is usually attributed to", ["limiting similarity among competing relatives", "environmental filtering", "speciation within the site", "drift only"], "A", "Competitors repel.", "Phylogenetic structure"],
        ["HARD", "The order of filters from regional pool to local community is", ["dispersal, abiotic, biotic", "biotic, abiotic, dispersal", "abiotic, dispersal, biotic", "biotic, dispersal, abiotic"], "A", "Arrive, tolerate, persist.", "Filters"],
      ],
    },
    "Alpha, beta and gamma diversity": {
      lesson: [
        { id: "def", type: "text", heading: "Scales of diversity", body: "Alpha diversity is the diversity within a site; gamma diversity is the total for a region; beta diversity is the turnover in species composition between sites." },
        { id: "f", type: "formula", label: "Partitioning", expression: "Whittaker β = γ/ᾱ (multiplicative);  additive β = γ − ᾱ" },
        { id: "sim", type: "formula", label: "Similarity between two sites", expression: "Jaccard J = c/(a + b − c);  Sørensen = 2c/(a + b)  (a, b species at each site, c shared)" },
      ],
      mcqs: [
        ["EASY", "The total species diversity of a landscape is", ["gamma diversity", "alpha diversity", "beta diversity", "delta diversity"], "A", "Regional scale.", "Scales"],
        ["EASY", "Beta diversity measures", ["turnover of species between sites", "species within one site", "genetic diversity", "number of individuals"], "A", "Differentiation.", "Scales"],
        ["MEDIUM", "Three sites with 10, 12 and 8 species and 20 species in total have a Whittaker β of", ["2", "10", "0.5", "30"], "A", "20/10.", "Partitioning"],
        ["MEDIUM", "Their additive beta diversity is", ["10", "2", "20", "30"], "A", "20 − 10.", "Partitioning"],
        ["HARD", "Sites with 10 and 12 species sharing 6 have a Jaccard similarity of", ["0.375", "0.545", "0.6", "0.5"], "A", "6/16.", "Similarity"],
        ["HARD", "Their Sørensen similarity is about", ["0.55", "0.38", "0.27", "0.6"], "A", "12/22.", "Similarity"],
      ],
    },
    "Species richness, evenness and diversity indices": {
      lesson: [
        { id: "terms", type: "text", heading: "Components", body: "Species richness S is the number of species. Evenness measures how equally individuals are spread among species. Diversity indices combine both." },
        { id: "idx", type: "formula", label: "Indices", expression: "Shannon H′ = −Σpᵢ ln pᵢ;  Pielou evenness J = H′/ln S;  Simpson D = Σpᵢ² (dominance), 1/D or 1 − D (diversity);  Margalef d = (S − 1)/ln N" },
        { id: "cmp", type: "callout", variant: "tip", body: "Shannon is more sensitive to rare species; Simpson is dominated by the commonest species. Two communities with equal richness can differ greatly in evenness." },
      ],
      mcqs: [
        ["EASY", "Species richness is", ["the number of species", "the number of individuals", "evenness of abundances", "biomass"], "A", "Count of species.", "Richness"],
        ["EASY", "Pielou's evenness reaches 1 when", ["all species are equally abundant", "one species dominates", "only one species is present", "richness is zero"], "A", "H′ = ln S.", "Evenness"],
        ["MEDIUM", "Abundances 60, 30 and 10 give a Simpson dominance Σpᵢ² of", ["0.46", "0.33", "0.54", "0.90"], "A", "0.36 + 0.09 + 0.01.", "Simpson"],
        ["MEDIUM", "A community of 3 species and 100 individuals has a Margalef index of about", ["0.43", "2.0", "0.03", "1.10"], "A", "2/ln 100.", "Margalef"],
        ["HARD", "Abundances 60, 30 and 10 give a Shannon H′ of about", ["0.90", "1.10", "0.46", "1.37"], "A", "−Σp ln p.", "Shannon"],
        ["HARD", "Their Pielou evenness is about", ["0.82", "0.90", "1.0", "0.46"], "A", "0.898/ln 3.", "Evenness"],
      ],
    },
    "Relative abundance and rank–abundance curves": {
      lesson: [
        { id: "ra", type: "formula", label: "Relative measures", expression: "relative abundance = nᵢ/N;  importance value index IVI = relative density + relative frequency + relative dominance (max 300)" },
        { id: "curve", type: "text", heading: "Rank–abundance (Whittaker) plots", body: "Species are ranked from most to least abundant and log abundance is plotted against rank. A steep curve means low evenness and strong dominance; a shallow curve means high evenness. The length of the curve shows richness." },
        { id: "models", type: "table", caption: "Abundance models", headers: ["Model", "Typical community"], rows: [["Geometric series (niche pre-emption)", "Species-poor, harsh or early-successional"], ["Log-series (Fisher's α)", "Many rare species"], ["Log-normal (Preston)", "Large, species-rich assemblages"], ["Broken stick (MacArthur)", "Very even communities"]] },
      ],
      mcqs: [
        ["EASY", "A steep rank–abundance curve indicates", ["strong dominance and low evenness", "high evenness", "high richness only", "no dominance"], "A", "Few species dominate.", "Rank–abundance"],
        ["EASY", "The maximum value of the importance value index is", ["300", "100", "200", "1"], "A", "Sum of three relative values.", "IVI"],
        ["MEDIUM", "Preston's model describes species abundances as", ["log-normal", "geometric", "uniform", "broken stick"], "A", "Octaves.", "Models"],
        ["MEDIUM", "In a geometric series with k = 0.5, the second-ranked species takes a share of", ["0.25", "0.5", "0.125", "0.33"], "A", "k(1 − k).", "Models"],
        ["HARD", "A tree with relative density 30, relative frequency 25 and relative dominance 45 has an IVI of", ["100", "33", "300", "75"], "A", "Sum.", "IVI"],
        ["HARD", "The broken-stick model predicts", ["a relatively even community", "extreme dominance", "only rare species", "a single species"], "A", "Random division of niche space.", "Models"],
      ],
    },
    "Species–area relationships": {
      lesson: [
        { id: "f", type: "formula", label: "Power law (Arrhenius)", expression: "S = cA^z;  log S = log c + z log A;  z ≈ 0.1–0.2 within mainlands, 0.25–0.35 for islands" },
        { id: "use", type: "text", heading: "Uses", body: "Species–area curves predict how many species a reserve of given size holds and how many may be lost when habitat shrinks. Because z < 1, losing 90% of the area loses fewer than 90% of species, though extinctions may be delayed (extinction debt)." },
      ],
      mcqs: [
        ["EASY", "The species–area relationship is usually written as", ["S = cA^z", "S = c + zA", "S = cA²", "S = c/A"], "A", "Power law.", "Form"],
        ["EASY", "On a log–log plot the species–area relationship is", ["a straight line with slope z", "a parabola", "an exponential curve", "a horizontal line"], "A", "Linearised.", "Form"],
        ["MEDIUM", "z values for isolated islands compared with mainland samples are usually", ["higher", "lower", "the same", "negative"], "A", "0.25–0.35.", "z values"],
        ["MEDIUM", "With z = 0.3, doubling area raises species number by about", ["23%", "30%", "100%", "8%"], "A", "2^0.3.", "Scaling"],
        ["HARD", "With c = 10 and z = 0.25, an area of 10 000 km² holds about", ["100 species", "1000 species", "25 species", "2500 species"], "A", "10 × 10 000^0.25.", "Prediction"],
        ["HARD", "Losing 90% of habitat with z = 0.25 eventually loses about", ["44% of species", "90% of species", "25% of species", "10% of species"], "A", "1 − 0.1^0.25.", "Habitat loss"],
      ],
    },
    "Latitudinal and altitudinal diversity gradients": {
      lesson: [
        { id: "lat", type: "text", heading: "Latitudinal gradient", body: "Most groups are richest in the tropics and poorer towards the poles. Explanations include greater area and energy (productivity) in the tropics, longer time and climatic stability for diversification, higher speciation and lower extinction rates, and stronger biotic interactions." },
        { id: "alt", type: "text", heading: "Altitudinal gradient", body: "Richness often peaks at mid-elevations (a hump) rather than declining steadily with altitude. The mid-domain effect is a null model: random placement of ranges within bounded domains produces a mid-domain peak by geometry alone." },
        { id: "rap", type: "callout", variant: "note", body: "Rapoport's rule: species' latitudinal ranges tend to be larger at higher latitudes, possibly because they must tolerate wider climatic variation." },
      ],
      mcqs: [
        ["EASY", "Species richness for most taxa is highest", ["in the tropics", "at the poles", "in deserts", "in tundra"], "A", "Latitudinal gradient.", "Latitude"],
        ["EASY", "Rapoport's rule states that range sizes", ["increase with latitude", "decrease with latitude", "are constant", "depend only on body size"], "A", "Wider tolerance.", "Rapoport"],
        ["MEDIUM", "Along mountain slopes, richness often", ["peaks at mid-elevations", "rises steadily to the summit", "is constant", "is highest at the summit"], "A", "Hump-shaped.", "Altitude"],
        ["MEDIUM", "The 'time and stability' hypothesis attributes tropical richness to", ["longer, more stable periods for diversification", "more predators only", "colder climates", "greater disturbance"], "A", "Less glaciation.", "Hypotheses"],
        ["HARD", "The mid-domain effect explains a richness peak by", ["geometric constraints on range placement", "higher rainfall at mid-elevation", "human disturbance", "competition alone"], "A", "Null model.", "Mid-domain"],
        ["HARD", "The 'species–energy' hypothesis links richness most closely to", ["available energy or productivity", "latitude per se", "soil pH", "day length only"], "A", "More energy supports more species.", "Hypotheses"],
      ],
    },
    "Island biogeography": {
      lesson: [
        { id: "th", type: "text", heading: "MacArthur and Wilson (1967)", body: "Species richness on an island is a dynamic equilibrium between immigration, which falls as more species arrive, and extinction, which rises with more species. Near islands have higher immigration; large islands have lower extinction. So large, near islands hold the most species, and species turnover continues at equilibrium." },
        { id: "f", type: "formula", label: "Linear model", expression: "I = I₀(1 − S/P), E = E₀S/P  →  S* = PI₀/(I₀ + E₀);  turnover = E₀S*/P" },
        { id: "ev", type: "callout", variant: "note", body: "Evidence came from recolonisation of Krakatau and Simberloff and Wilson's defaunated mangrove islets. The theory sparked the SLOSS debate (single large or several small reserves)." },
      ],
      mcqs: [
        ["EASY", "According to island biogeography theory, the most species occur on", ["large islands near the mainland", "small distant islands", "small near islands", "large distant islands"], "A", "High immigration, low extinction.", "Predictions"],
        ["EASY", "Immigration rate to an island falls as", ["more species are already present", "the island gets larger", "distance falls", "the mainland pool grows"], "A", "Fewer new species to arrive.", "Model"],
        ["MEDIUM", "Island size mainly affects", ["extinction rate", "immigration rate only", "mainland pool size", "nothing"], "A", "Larger populations persist.", "Model"],
        ["MEDIUM", "The debate on whether reserves should be single large or several small is the", ["SLOSS debate", "Red Queen debate", "neutral theory debate", "Gaia hypothesis"], "A", "Conservation application.", "Applications"],
        ["HARD", "With a mainland pool of 100 species, I₀ = 5 and E₀ = 1 species per year, the equilibrium richness is about", ["83", "50", "100", "17"], "A", "100 × 5/6.", "Equilibrium"],
        ["HARD", "The species turnover rate at that equilibrium is about", ["0.83 per year", "5 per year", "0.17 per year", "83 per year"], "A", "E₀S*/P.", "Turnover"],
      ],
    },
  },

  "Ecosystem Ecology": {
    "Primary and secondary productivity": {
      lesson: [
        { id: "pp", type: "formula", label: "Primary productivity", expression: "GPP = NPP + autotrophic respiration;  NEP = NPP − heterotrophic respiration" },
        { id: "ld", type: "formula", label: "Light and dark bottle", expression: "GPP = light − dark;  NPP = light − initial;  respiration = initial − dark  (O₂ change; × 12/32 for carbon)" },
        { id: "sec", type: "formula", label: "Secondary production", expression: "ingestion I = assimilation A + egestion;  A = production P + respiration R;  assimilation efficiency A/I;  production efficiency P/A" },
        { id: "note", type: "callout", variant: "note", body: "Endotherms spend most assimilated energy on heat, so their production efficiency is only about 1–3%; ectotherms reach about 10–40%." },
      ],
      mcqs: [
        ["EASY", "Net primary productivity equals GPP minus", ["autotrophic respiration", "herbivory", "decomposition", "heterotrophic respiration"], "A", "Plants' own respiration.", "Productivity"],
        ["EASY", "Production efficiency is usually lowest in", ["endotherms", "ectotherms", "plants", "bacteria"], "A", "Heat costs.", "Efficiency"],
        ["MEDIUM", "Initial DO 8, light bottle 10 and dark bottle 6.5 mg/L give a GPP of", ["3.5 mg/L", "2.0 mg/L", "1.5 mg/L", "4.5 mg/L"], "A", "Light − dark.", "Light and dark bottle"],
        ["MEDIUM", "The NPP for the same bottles is", ["2.0 mg O₂/L", "3.5 mg O₂/L", "1.5 mg O₂/L", "10 mg O₂/L"], "A", "Light − initial.", "Light and dark bottle"],
        ["HARD", "Expressed as carbon, that NPP is about", ["0.75 mg C/L", "2.0 mg C/L", "5.3 mg C/L", "0.27 mg C/L"], "A", "2 × 12/32.", "Conversion"],
        ["HARD", "An animal ingests 100 J, egests 40 J and respires 45 J. Its production efficiency is", ["25%", "15%", "60%", "40%"], "A", "P = 15, A = 60.", "Efficiency"],
      ],
    },
    "Food webs and energy flow": {
      lesson: [
        { id: "web", type: "text", heading: "Food webs", body: "Grazing food chains start with living plants; detritus chains start with dead organic matter and usually carry more energy. Omnivores feed on more than one trophic level. By the ten-per-cent rule (Lindeman), roughly 10% of energy passes from one level to the next, so chains rarely exceed four or five links." },
        { id: "f", type: "formula", label: "Web metrics", expression: "connectance C = L/S²;  linkage density L/S;  trophic level TL = 1 + Σ(diet fraction × prey TL)" },
      ],
      mcqs: [
        ["EASY", "In most ecosystems more energy flows through", ["detritus food chains", "grazing food chains", "parasite chains", "top predators"], "A", "Most NPP is not eaten alive.", "Chains"],
        ["EASY", "An animal feeding on both plants and herbivores is an", ["omnivore", "autotroph", "decomposer", "primary producer"], "A", "Mixed diet.", "Trophic levels"],
        ["MEDIUM", "Food chains are short mainly because", ["energy is lost at each transfer", "predators are rare", "plants are toxic", "decomposers eat top predators"], "A", "≈ 10% efficiency.", "Energy flow"],
        ["MEDIUM", "A web of 10 species with 20 feeding links has a connectance L/S² of", ["0.2", "2", "0.02", "0.5"], "A", "20/100.", "Metrics"],
        ["HARD", "A consumer whose diet is half plants (TL 1) and half herbivores (TL 2) has a trophic level of", ["2.5", "1.5", "3", "2"], "A", "1 + 0.5 × 1 + 0.5 × 2.", "Trophic level"],
        ["HARD", "The same web has a linkage density of", ["2 links per species", "0.2 links per species", "20 links per species", "10 links per species"], "A", "20/10.", "Metrics"],
      ],
    },
    "Carbon and nitrogen cycles": {
      lesson: [
        { id: "c", type: "table", caption: "Carbon pools (approx.)", headers: ["Pool", "GtC"], rows: [["Atmosphere", "≈ 890 (420 ppm × 2.12)"], ["Vegetation", "≈ 450–650"], ["Soils", "≈ 1500–2400"], ["Oceans", "≈ 38 000"], ["Fossil fuels", "≈ 1000+"]] },
        { id: "n", type: "text", heading: "Nitrogen cycle", body: "N₂ is fixed by microbes (Rhizobium, cyanobacteria), lightning and the Haber–Bosch process, which now rivals natural fixation. Ammonification releases NH₄⁺ from organic matter, nitrification makes NO₃⁻, and denitrification returns N₂. Excess reactive nitrogen causes eutrophication, N₂O emissions and acidification." },
        { id: "f", type: "formula", label: "CO₂ arithmetic", expression: "1 ppm CO₂ ≈ 2.12 GtC;  ppm rise = emissions × airborne fraction/2.12" },
      ],
      mcqs: [
        ["EASY", "The largest active carbon pool listed is the", ["ocean", "atmosphere", "vegetation", "soil"], "A", "Dissolved inorganic carbon.", "Carbon pools"],
        ["EASY", "Conversion of N₂ to ammonia by microbes is", ["nitrogen fixation", "nitrification", "denitrification", "ammonification"], "A", "Nitrogenase.", "Nitrogen cycle"],
        ["MEDIUM", "Returning nitrate to N₂ gas is", ["denitrification", "nitrification", "fixation", "mineralisation"], "A", "Anaerobic.", "Nitrogen cycle"],
        ["MEDIUM", "At 420 ppm, atmospheric CO₂ holds about", ["890 GtC", "420 GtC", "2120 GtC", "89 GtC"], "A", "420 × 2.12.", "Carbon pools"],
        ["HARD", "Emitting 10 GtC/yr with an airborne fraction of 0.45 raises CO₂ by about", ["2.1 ppm/yr", "4.5 ppm/yr", "10 ppm/yr", "0.45 ppm/yr"], "A", "4.5/2.12.", "CO₂ arithmetic"],
        ["HARD", "Industrial fixation of nitrogen is mainly by the", ["Haber–Bosch process", "Calvin cycle", "Krebs cycle", "Solvay process"], "A", "Ammonia synthesis.", "Nitrogen cycle"],
      ],
    },
    "Ecosystem stability and resilience": {
      lesson: [
        { id: "def", type: "table", caption: "Facets of stability", headers: ["Term", "Meaning"], rows: [["Resistance", "Ability to stay unchanged under disturbance"], ["Engineering resilience", "Speed of return to equilibrium"], ["Ecological resilience (Holling)", "Size of disturbance absorbed before shifting state"], ["Variability", "Fluctuation over time (e.g. CV of biomass)"]] },
        { id: "alt", type: "text", heading: "Alternative stable states", body: "Some systems have more than one stable state — clear versus turbid lakes, grassland versus shrubland. Crossing a threshold flips the state, and returning needs conditions well beyond the original threshold (hysteresis)." },
        { id: "div", type: "formula", label: "Diversity and stability", expression: "May's criterion: random community stable if σ√(SC) < 1;  portfolio effect: CV of total ≈ CV/√S for S independent, equal species" },
      ],
      mcqs: [
        ["EASY", "The speed with which an ecosystem returns to equilibrium is its", ["engineering resilience", "resistance", "richness", "productivity"], "A", "Return time.", "Stability"],
        ["EASY", "A lake that switches suddenly from clear to turbid shows", ["alternative stable states", "steady exponential growth", "neutral drift", "Bergmann's rule"], "A", "Regime shift.", "Alternative states"],
        ["MEDIUM", "Needing far lower nutrient levels to restore a clear lake than caused it to turn turbid is", ["hysteresis", "resistance", "succession", "facilitation"], "A", "Path dependence.", "Alternative states"],
        ["MEDIUM", "The insurance hypothesis holds that diversity stabilises ecosystem function because", ["species respond differently to fluctuations", "all species respond identically", "diversity raises variance", "rare species dominate"], "A", "Asynchrony.", "Diversity–stability"],
        ["HARD", "By May's criterion, a random community with S = 50, C = 0.1 and σ = 0.5 is", ["unstable (σ√(SC) ≈ 1.1)", "stable (σ√(SC) ≈ 0.5)", "stable (σ√(SC) ≈ 0.25)", "neutral (σ√(SC) = 0)"], "A", "0.5√5.", "May"],
        ["HARD", "Sixteen independent species each with CV 0.4 give a community-biomass CV of about", ["0.1", "0.4", "0.025", "1.6"], "A", "0.4/√16.", "Portfolio effect"],
      ],
    },
    "Global biomes and biogeographic realms": {
      lesson: [
        { id: "biomes", type: "table", caption: "Major terrestrial biomes", headers: ["Biome", "Climate", "NPP (g/m²·yr, approx.)"], rows: [["Tropical rain forest", "Hot, wet all year", "≈ 2000"], ["Tropical savanna", "Hot, seasonal rain", "≈ 900"], ["Desert", "Very dry", "< 100"], ["Temperate grassland", "Cold winters, moderate rain", "≈ 600"], ["Temperate deciduous forest", "Seasonal, moderate rain", "≈ 1200"], ["Boreal forest (taiga)", "Long cold winters", "≈ 800"], ["Tundra", "Very cold, permafrost", "≈ 150"]] },
        { id: "realms", type: "text", heading: "Biogeographic realms", body: "Wallace's realms (now eight): Nearctic, Palaearctic, Neotropical, Afrotropical, Indomalayan (Oriental), Australasian, Oceanian and Antarctic. Wallace's line, between Bali and Lombok and Borneo and Sulawesi, separates Asian and Australian faunas. Whittaker's biome diagram places biomes by mean temperature and precipitation." },
      ],
      mcqs: [
        ["EASY", "The terrestrial biome with the highest NPP per unit area is", ["tropical rain forest", "tundra", "desert", "boreal forest"], "A", "Warm and wet.", "Biomes"],
        ["EASY", "Permafrost is characteristic of", ["tundra", "savanna", "tropical forest", "chaparral"], "A", "Frozen subsoil.", "Biomes"],
        ["MEDIUM", "The coniferous biome of high northern latitudes is", ["taiga", "steppe", "pampas", "chaparral"], "A", "Boreal forest.", "Biomes"],
        ["MEDIUM", "India lies mainly in the", ["Indomalayan realm", "Neotropical realm", "Nearctic realm", "Australasian realm"], "A", "Oriental realm.", "Realms"],
        ["HARD", "Wallace's line separates", ["Asian and Australasian faunas", "Nearctic and Neotropical faunas", "African and Asian faunas", "Arctic and temperate faunas"], "A", "Bali–Lombok strait.", "Realms"],
        ["HARD", "Whittaker's biome diagram uses as its two axes", ["mean annual temperature and precipitation", "latitude and longitude", "NPP and biomass", "altitude and soil pH"], "A", "Climate space.", "Biomes"],
      ],
    },
    "Biogeography, flora and fauna of India": {
      lesson: [
        { id: "zones", type: "table", caption: "Biogeographic zones of India (Rodgers and Panwar)", headers: ["Zone", "Feature"], rows: [["Trans-Himalaya", "Cold desert (Ladakh)"], ["Himalaya", "Alpine to subtropical forests"], ["Desert", "Thar"], ["Semi-arid", "Gujarat, Rajasthan, Punjab"], ["Western Ghats", "Wet evergreen forests, high endemism"], ["Deccan Peninsula", "Largest zone; dry deciduous forests"], ["Gangetic Plain", "Alluvial plains"], ["North-East", "Indo-Burma links"], ["Coasts", "Mangroves, beaches"], ["Islands", "Andaman, Nicobar, Lakshadweep"]] },
        { id: "rich", type: "text", heading: "Richness", body: "With about 2.4% of the world's land, India holds roughly 7–8% of recorded species and lies where the Indomalayan, Palaearctic and Afrotropical realms meet. It includes parts of four global hotspots: the Himalaya, Indo-Burma, the Western Ghats–Sri Lanka and Sundaland (Nicobar Islands)." },
        { id: "end", type: "callout", variant: "note", body: "Notable endemics and flagships: lion-tailed macaque and Nilgiri tahr (Western Ghats), Asiatic lion (Gir), one-horned rhinoceros (Kaziranga), Great Indian bustard (grasslands), Sangai deer (Manipur)." },
      ],
      mcqs: [
        ["EASY", "The Asiatic lion survives in the wild only in", ["Gir, Gujarat", "Kaziranga, Assam", "Sundarbans", "Ranthambore only"], "A", "Gir forests.", "Fauna"],
        ["EASY", "The lion-tailed macaque is endemic to the", ["Western Ghats", "Thar desert", "Trans-Himalaya", "Gangetic plain"], "A", "Wet evergreen forests.", "Endemics"],
        ["MEDIUM", "The largest biogeographic zone of India is the", ["Deccan Peninsula", "Western Ghats", "Himalaya", "Desert"], "A", "≈ 42% of area.", "Zones"],
        ["MEDIUM", "Ladakh belongs to the biogeographic zone", ["Trans-Himalaya", "Himalaya", "Semi-arid", "Desert"], "A", "Cold desert.", "Zones"],
        ["HARD", "India holds about 2.4% of the world's land and roughly what share of recorded species?", ["7–8%", "2.4%", "25%", "0.5%"], "A", "Megadiverse.", "Richness"],
        ["HARD", "The Nicobar Islands form part of which global biodiversity hotspot?", ["Sundaland", "Indo-Burma", "Western Ghats–Sri Lanka", "Himalaya"], "A", "Linked to Sumatra.", "Hotspots"],
      ],
    },
  },
};
