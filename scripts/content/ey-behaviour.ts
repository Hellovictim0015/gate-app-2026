// EY · Quantitative Ecology, Behavioural Ecology and Applied Ecology and Evolution topics not shared with other
// branches: lessons and practice MCQs (original content). Keyed by subject, then topic, exactly as in
// db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const EY_BEHAVIOUR: Record<string, Record<string, TopicContent>> = {
  "Mathematics and Statistics in Ecology": {
    "Functions in ecology: linear, power, exponential and logarithmic": {
      lesson: [
        { id: "tab", type: "table", caption: "Common functions", headers: ["Function", "Form", "Straight line on", "Ecological use"], rows: [["Linear", "y = a + bx", "Ordinary axes", "Simple regression"], ["Power", "y = axᵇ", "log y vs log x (slope b)", "Allometry, species–area"], ["Exponential", "y = ae^(bx)", "ln y vs x (slope b)", "Population growth, decay"], ["Logarithmic", "y = a + b ln x", "y vs ln x", "Saturating responses"], ["Quadratic", "y = a + bx + cx²", "—", "Hump-shaped responses"]] },
        { id: "q", type: "formula", label: "Quadratic optimum", expression: "y = bx + cx² (c < 0) has its maximum at x = −b/(2c)" },
        { id: "tip", type: "callout", variant: "tip", body: "Taking logs turns multiplicative relationships into additive ones, so log–log slopes give allometric exponents directly." },
      ],
      mcqs: [
        ["EASY", "Allometric relationships such as metabolic rate versus body mass are", ["power functions", "linear functions", "logarithmic functions", "periodic functions"], "A", "y = axᵇ.", "Functions"],
        ["EASY", "Exponential growth appears as a straight line when plotting", ["ln N against time", "N against time", "N against ln time", "log N against log time"], "A", "Semi-log.", "Transformations"],
        ["MEDIUM", "The function y = 10x − x² has its maximum at x equal to", ["5", "10", "2.5", "1"], "A", "−10/(2 × −1).", "Quadratic"],
        ["MEDIUM", "Points (1, 2) and (100, 20) on a log–log plot give a power exponent of", ["0.5", "2", "0.18", "10"], "A", "log 10/log 100.", "Power law"],
        ["HARD", "With B = 3.4M^0.75, an animal of mass 16 has B equal to", ["27.2", "54.4", "13.6", "40.8"], "A", "3.4 × 8.", "Allometry"],
        ["HARD", "N = 50e^(0.2t) at t = 5 is about", ["136", "100", "60", "272"], "A", "50e.", "Exponential"],
      ],
    },
    "Derivatives and rates of change": {
      lesson: [
        { id: "def", type: "text", heading: "Meaning", body: "The derivative dy/dx is the slope of a curve, the instantaneous rate of change. Population growth rates (dN/dt), marginal gains in foraging and sensitivity of outputs to parameters are all derivatives." },
        { id: "rules", type: "formula", label: "Rules", expression: "d(xⁿ)/dx = nxⁿ⁻¹;  d(e^(kx))/dx = ke^(kx);  d(ln x)/dx = 1/x;  maximum where dy/dx = 0 and d²y/dx² < 0" },
        { id: "el", type: "formula", label: "Elasticity", expression: "elasticity = d ln y/d ln x = (x/y)(dy/dx);  for y = axᵇ it equals b" },
      ],
      mcqs: [
        ["EASY", "The derivative of a function at a point gives the", ["slope of the tangent", "area under the curve", "average value", "intercept"], "A", "Instantaneous rate.", "Meaning"],
        ["EASY", "At a maximum of a smooth function, the first derivative is", ["zero", "positive", "negative", "infinite"], "A", "Turning point.", "Optimisation"],
        ["MEDIUM", "For N = 100e^(0.3t), dN/dt at t = 0 is", ["30", "100", "0.3", "130"], "A", "100 × 0.3.", "Exponential"],
        ["MEDIUM", "For y = 4x³, dy/dx at x = 2 is", ["48", "32", "24", "96"], "A", "12x².", "Power rule"],
        ["HARD", "For gain g(t) = 10(1 − e^(−t)), the marginal gain rate at t = 1 is about", ["3.7", "6.3", "10", "1.0"], "A", "10e^(−1).", "Marginal gain"],
        ["HARD", "Setting d/dN[rN(1 − N/K)] = 0 shows logistic growth is fastest at", ["N = K/2", "N = K", "N = 0", "N = K/4"], "A", "r − 2rN/K = 0.", "Logistic"],
      ],
    },
  },

  "Study Design and Statistical Methods": {
    "Study design: sampling, replication and controls": {
      lesson: [
        { id: "prin", type: "text", heading: "Principles", body: "Good studies state a testable hypothesis, include controls, replicate independent experimental units, randomise treatment allocation and block known sources of variation. Pseudoreplication (Hurlbert, 1984) treats non-independent samples (e.g. several quadrats in one treated plot) as replicates and inflates false positives. BACI designs (before–after, control–impact) assess human impacts." },
        { id: "samp", type: "table", caption: "Sampling designs", headers: ["Design", "Use"], rows: [["Simple random", "Homogeneous areas"], ["Stratified random", "Distinct habitats sampled separately"], ["Systematic (grid, transect)", "Gradients, mapping"], ["Mark–recapture", "Mobile animals"]] },
        { id: "f", type: "formula", label: "Estimates", expression: "Lincoln–Petersen N = MC/R;  Chapman N = (M + 1)(C + 1)/(R + 1) − 1;  sample size for a mean n = (zσ/E)²" },
      ],
      mcqs: [
        ["EASY", "Treating several samples from one treated plot as independent replicates is", ["pseudoreplication", "randomisation", "blocking", "stratification"], "A", "Hurlbert.", "Design"],
        ["EASY", "A design comparing sites before and after an impact against control sites is", ["BACI", "ANOVA", "Lincoln–Petersen", "PCA"], "A", "Before–after, control–impact.", "Design"],
        ["MEDIUM", "Sampling separately within distinct habitat types is", ["stratified random sampling", "simple random sampling", "systematic sampling", "convenience sampling"], "A", "Strata.", "Sampling"],
        ["MEDIUM", "50 animals marked; later 40 caught of which 10 are marked. The Lincoln–Petersen estimate is", ["200", "80", "500", "100"], "A", "50 × 40/10.", "Mark–recapture"],
        ["HARD", "The Chapman estimate for the same data is about", ["189", "200", "205", "170"], "A", "51 × 41/11 − 1.", "Mark–recapture"],
        ["HARD", "To estimate a mean within ±2 units at 95% confidence with σ = 10, the sample size needed is about", ["97", "10", "25", "385"], "A", "(1.96 × 10/2)² = 96.04.", "Sample size"],
      ],
    },
    "p-values, Type I and Type II errors and power": {
      lesson: [
        { id: "p", type: "text", heading: "p-value", body: "The p-value is the probability, assuming the null hypothesis is true, of obtaining data at least as extreme as observed. It is not the probability that the null hypothesis is true. If p < α (often 0.05) the null hypothesis is rejected." },
        { id: "err", type: "table", caption: "Errors", headers: ["", "H₀ true", "H₀ false"], rows: [["Reject H₀", "Type I error (α)", "Correct (power = 1 − β)"], ["Fail to reject H₀", "Correct", "Type II error (β)"]] },
        { id: "mult", type: "formula", label: "Multiple tests", expression: "P(at least one false positive) = 1 − (1 − α)^m;  Bonferroni threshold α/m" },
        { id: "pow", type: "callout", variant: "tip", body: "Power rises with sample size, effect size and α, and falls with variability." },
      ],
      mcqs: [
        ["EASY", "Rejecting a true null hypothesis is a", ["Type I error", "Type II error", "correct decision", "power failure"], "A", "False positive.", "Errors"],
        ["EASY", "Statistical power equals", ["1 − β", "α", "β", "1 − α"], "A", "Detecting a real effect.", "Power"],
        ["MEDIUM", "With β = 0.2, the power of a test is", ["0.8", "0.2", "0.05", "0.95"], "A", "1 − 0.2.", "Power"],
        ["MEDIUM", "Increasing the sample size, other things equal,", ["increases power", "increases α", "decreases power", "has no effect"], "A", "Smaller standard error.", "Power"],
        ["HARD", "Running 20 independent tests at α = 0.05 when all nulls are true gives a chance of at least one false positive of about", ["0.64", "0.05", "1.0", "0.36"], "A", "1 − 0.95²⁰.", "Multiple testing"],
        ["HARD", "The Bonferroni-corrected threshold for those 20 tests is", ["0.0025", "0.05", "0.01", "0.25"], "A", "0.05/20.", "Multiple testing"],
      ],
    },
    "Analysis of variance (ANOVA)": {
      lesson: [
        { id: "f", type: "formula", label: "One-way ANOVA", expression: "SS_total = SS_between + SS_within;  MS = SS/df (df_between = k − 1, df_within = N − k);  F = MS_between/MS_within" },
        { id: "ass", type: "text", heading: "Assumptions and follow-up", body: "Observations independent, residuals roughly normal, variances equal (checked with Levene's test). A significant F says some means differ; post hoc tests such as Tukey's HSD find which. Two-way ANOVA tests two factors and their interaction. Kruskal–Wallis is the non-parametric alternative." },
      ],
      mcqs: [
        ["EASY", "ANOVA tests whether", ["several group means differ", "two variances are equal only", "data are normal", "variables are correlated"], "A", "Means comparison.", "Purpose"],
        ["EASY", "The non-parametric alternative to one-way ANOVA is", ["Kruskal–Wallis", "paired t-test", "Pearson correlation", "chi-squared goodness of fit"], "A", "Ranks.", "Alternatives"],
        ["MEDIUM", "For 3 groups of 5 observations, the degrees of freedom are", ["2 and 12", "3 and 15", "2 and 14", "3 and 12"], "A", "k − 1 and N − k.", "Degrees of freedom"],
        ["MEDIUM", "With SS_between = 40 and SS_within = 60 for that design, F is", ["4", "0.67", "2", "8"], "A", "(40/2)/(60/12).", "F statistic"],
        ["HARD", "With critical F(2, 12; 0.05) = 3.89, that result is", ["significant at 5%", "not significant", "impossible", "significant only at 1%"], "A", "4 > 3.89.", "Decision"],
        ["HARD", "The proportion of total variation explained by groups in that analysis is", ["0.40", "0.60", "0.67", "4.0"], "A", "40/100.", "Effect size"],
      ],
    },
  },

  "Ethology and Sensory Ecology": {
    "Proximate and ultimate causes of behaviour": {
      lesson: [
        { id: "tin", type: "table", caption: "Tinbergen's four questions", headers: ["Question", "Level"], rows: [["Mechanism (causation)", "Proximate"], ["Development (ontogeny)", "Proximate"], ["Function (adaptive value)", "Ultimate"], ["Evolution (phylogeny)", "Ultimate"]] },
        { id: "ex", type: "text", heading: "Example", body: "Why does a male bird sing in spring? Proximately, longer days raise testosterone, which activates song nuclei in the brain, and the song was learnt from tutors. Ultimately, song attracts mates and repels rivals, and it evolved from ancestral calls. Von Frisch, Lorenz and Tinbergen shared the 1973 Nobel Prize for founding ethology." },
      ],
      mcqs: [
        ["EASY", "An explanation in terms of hormones and neurons is", ["proximate", "ultimate", "phylogenetic", "functional"], "A", "Mechanism.", "Levels"],
        ["EASY", "Asking how a behaviour increases fitness is an", ["ultimate question", "proximate question", "ontogenetic question", "mechanistic question"], "A", "Function.", "Levels"],
        ["MEDIUM", "Tinbergen's four questions are mechanism, development, function and", ["evolution", "ecology", "learning", "hormones"], "A", "Phylogeny.", "Tinbergen"],
        ["MEDIUM", "The founders of ethology honoured with the 1973 Nobel Prize were", ["von Frisch, Lorenz and Tinbergen", "Darwin, Wallace and Mendel", "Hamilton, Trivers and Maynard Smith", "Pavlov, Skinner and Thorndike"], "A", "Physiology or Medicine.", "History"],
        ["HARD", "'Birds sing in spring because rising day length increases testosterone' answers a question about", ["mechanism", "function", "phylogeny", "adaptive value"], "A", "Proximate causation.", "Levels"],
        ["HARD", "'Song learning in young birds depends on hearing a tutor during a sensitive period' answers a question about", ["development", "function", "phylogeny", "fitness"], "A", "Ontogeny.", "Levels"],
      ],
    },
    "Innate and learned behaviour": {
      lesson: [
        { id: "innate", type: "text", heading: "Innate behaviour", body: "Fixed action patterns are stereotyped sequences triggered by sign stimuli and completed once started: a greylag goose rolls a displaced egg back even if the egg is removed mid-way; a male stickleback attacks red-bellied models. Supernormal stimuli (oversized eggs) can evoke stronger responses than natural ones." },
        { id: "learn", type: "table", caption: "Types of learning", headers: ["Type", "Example"], rows: [["Habituation", "Ignoring repeated harmless stimuli"], ["Imprinting", "Goslings following the first moving object (Lorenz), during a critical period"], ["Classical conditioning", "Pavlov's dogs salivating to a bell"], ["Operant conditioning", "Skinner box lever pressing"], ["Social learning", "Japanese macaques washing sweet potatoes; tits opening milk bottles"]] },
        { id: "hab", type: "formula", label: "Habituation", expression: "response after n exposures ≈ R₀(1 − d)ⁿ (d = fractional decline per exposure)" },
      ],
      mcqs: [
        ["EASY", "A goose rolling an egg back to its nest is a", ["fixed action pattern", "learned trick", "conditioned reflex", "habituation response"], "A", "Stereotyped.", "Innate"],
        ["EASY", "Goslings following the first moving object they see show", ["imprinting", "habituation", "operant conditioning", "insight"], "A", "Lorenz.", "Learning"],
        ["MEDIUM", "The red belly that triggers attack in male sticklebacks is a", ["sign stimulus", "supernormal stimulus only", "conditioned stimulus", "pheromone"], "A", "Releaser.", "Innate"],
        ["MEDIUM", "A rat learning to press a lever for food shows", ["operant conditioning", "classical conditioning", "imprinting", "habituation"], "A", "Reinforcement.", "Learning"],
        ["HARD", "A response of 100 falling 20% with each harmless exposure is after 5 exposures about", ["33", "0", "80", "50"], "A", "100 × 0.8⁵.", "Habituation"],
        ["HARD", "A bird preferring an oversized dummy egg to its own shows a response to a", ["supernormal stimulus", "conditioned stimulus", "habituated stimulus", "primer pheromone"], "A", "Exaggerated cue.", "Innate"],
      ],
    },
    "Neuroethology and behavioural endocrinology": {
      lesson: [
        { id: "neuro", type: "text", heading: "Neural mechanisms", body: "Feature detectors respond to biologically relevant stimuli (toad retinal cells to worm-like shapes). Central pattern generators produce rhythmic output (swimming, flight) without sensory feedback. Noctuid moths have just two auditory neurons (A1, A2) that detect bat calls and trigger evasion. Barn owls locate prey in darkness from interaural time and level differences." },
        { id: "endo", type: "table", caption: "Hormones and behaviour", headers: ["Hormone", "Behaviour"], rows: [["Testosterone", "Aggression, song, courtship (challenge hypothesis)"], ["Oxytocin, vasopressin", "Pair bonding (monogamous prairie voles versus promiscuous montane voles)"], ["Prolactin", "Parental care, incubation"], ["Juvenile hormone", "Insect caste and division of labour"]] },
        { id: "f", type: "formula", label: "Acoustics", expression: "echo distance = (speed of sound × delay)/2;  interaural time difference ≈ d sin θ/v" },
      ],
      mcqs: [
        ["EASY", "Rhythmic movements generated by neural circuits without sensory feedback come from", ["central pattern generators", "feature detectors", "hormones", "reflex arcs only"], "A", "Intrinsic rhythm.", "Neural"],
        ["EASY", "Pair bonding in prairie voles is linked to", ["oxytocin and vasopressin", "insulin", "thyroxine", "adrenaline only"], "A", "Receptor distribution.", "Endocrinology"],
        ["MEDIUM", "Barn owls locate prey horizontally mainly using", ["interaural time differences", "vision", "smell", "magnetic cues"], "A", "Sound arrival times.", "Sensory"],
        ["MEDIUM", "The challenge hypothesis links testosterone levels in birds to", ["male–male competition", "fat storage", "plumage moult only", "thermoregulation"], "A", "Wingfield.", "Endocrinology"],
        ["HARD", "An echo returning to a bat after 10 ms (sound 343 m/s) comes from an object about", ["1.7 m away", "3.4 m away", "0.34 m away", "17 m away"], "A", "343 × 0.01/2.", "Echolocation"],
        ["HARD", "For ears 5 cm apart and a sound directly to one side, the interaural time difference is about", ["146 µs", "14.6 µs", "1.46 ms", "686 µs"], "A", "0.05/343.", "Sound localisation"],
      ],
    },
    "Animal communication": {
      lesson: [
        { id: "ch", type: "table", caption: "Channels", headers: ["Channel", "Example", "Feature"], rows: [["Chemical", "Bombykol of silk moths; ant trails", "Long-lasting, works in the dark"], ["Visual", "Peacock display, firefly flashes", "Fast, needs light and line of sight"], ["Acoustic", "Bird song, vervet alarm calls", "Long range, around obstacles"], ["Tactile", "Honeybee dance in the hive", "Close contact"], ["Electrical", "Weakly electric fish", "Murky water"]] },
        { id: "bee", type: "text", heading: "Honeybee waggle dance", body: "Von Frisch showed that the angle of the waggle run from vertical on the comb equals the angle of the food source from the sun's azimuth, and the waggle duration increases with distance. Pheromones are releasers (immediate behaviour) or primers (physiological change)." },
        { id: "f", type: "formula", label: "Sound spreading", expression: "level falls ≈ 6 dB per doubling of distance: L₂ = L₁ − 20 log₁₀(r₂/r₁)" },
      ],
      mcqs: [
        ["EASY", "The honeybee waggle dance was decoded by", ["Karl von Frisch", "Konrad Lorenz", "Niko Tinbergen", "E. O. Wilson"], "A", "Nobel 1973.", "Bees"],
        ["EASY", "A pheromone that causes an immediate behavioural response is a", ["releaser pheromone", "primer pheromone", "hormone", "allomone of plants only"], "A", "Rapid effect.", "Chemical"],
        ["MEDIUM", "Vervet monkeys give different alarm calls for", ["leopards, eagles and snakes", "all predators alike", "food and water", "mates and rivals"], "A", "Referential signals.", "Acoustic"],
        ["MEDIUM", "A waggle run pointing 60° right of vertical means food lies", ["60° clockwise from the sun's direction", "60 m away", "directly towards the sun", "60° below the horizon"], "A", "Angle relative to sun.", "Bees"],
        ["HARD", "A call of 80 dB at 10 m falls at 40 m to about", ["68 dB", "74 dB", "60 dB", "20 dB"], "A", "80 − 20 log 4.", "Sound"],
        ["HARD", "Chemical signals are especially suited to", ["communication in darkness that persists over time", "very rapid back-and-forth exchange", "precise location in open air only", "underwater electric sensing"], "A", "Long-lasting.", "Channels"],
      ],
    },
    "Movement, migration and navigation": {
      lesson: [
        { id: "orient", type: "table", caption: "Orientation mechanisms", headers: ["Mechanism", "Example"], rows: [["Kinesis (random, speed changes)", "Woodlice moving faster in dry air"], ["Taxis (directed)", "Phototaxis in moths"], ["Piloting", "Landmarks"], ["Sun compass (time-compensated)", "Starlings, homing pigeons"], ["Star compass", "Indigo buntings (Emlen's planetarium experiments)"], ["Magnetic compass", "Inclination compass of migratory birds"]] },
        { id: "nav", type: "text", heading: "True navigation", body: "True navigation requires a map (knowing where one is) and a compass (knowing which way to go). Young birds often migrate by inherited direction; experienced birds correct for displacement. Long migrants include the Arctic tern and the Amur falcon, which passes through Nagaland on its way from East Asia to southern Africa." },
        { id: "f", type: "formula", label: "Sun compass shift", expression: "the sun's azimuth moves ≈ 15° per hour, so a clock shift of h hours causes an error of ≈ 15h degrees" },
      ],
      mcqs: [
        ["EASY", "Directed movement towards or away from a stimulus is", ["taxis", "kinesis", "habituation", "imprinting"], "A", "Oriented.", "Orientation"],
        ["EASY", "Amur falcons are notable for a mass stopover in", ["Nagaland", "Kerala", "Rajasthan", "Goa"], "A", "Doyang reservoir.", "Migration"],
        ["MEDIUM", "Emlen's planetarium experiments showed indigo buntings use a", ["star compass", "magnetic map", "sun compass only", "smell map"], "A", "Rotation around Polaris.", "Compasses"],
        ["MEDIUM", "True navigation requires both", ["a map and a compass", "a compass and landmarks only", "smell and vision only", "magnetism and star patterns only"], "A", "Position + direction.", "Navigation"],
        ["HARD", "Pigeons clock-shifted by 6 hours orient wrongly by about", ["90°", "6°", "180°", "15°"], "A", "15° × 6.", "Sun compass"],
        ["HARD", "A migrant flying 50 km/h for 10 hours a day covers 5000 km in about", ["10 days", "100 days", "5 days", "50 days"], "A", "500 km/day.", "Migration"],
      ],
    },
  },

  "Foraging and Reproduction": {
    "Optimal foraging theory": {
      lesson: [
        { id: "diet", type: "formula", label: "Prey (diet) model", expression: "profitability = E/h;  rate with the best prey only R₁ = λ₁E₁/(1 + λ₁h₁);  add prey 2 if E₂/h₂ > R₁" },
        { id: "mvt", type: "formula", label: "Marginal value theorem (Charnov)", expression: "leave a patch when the instantaneous gain rate g′(t) equals the average rate g(t)/(t + τ) (τ = travel time)" },
        { id: "pred", type: "text", heading: "Predictions", body: "Inclusion of a prey type depends on the abundance of better prey, not its own abundance. Longer travel times between patches mean longer stays in each patch. The ideal free distribution predicts that competitors spread among patches in proportion to resource input." },
      ],
      mcqs: [
        ["EASY", "Profitability of a prey item is energy divided by", ["handling time", "search time", "body mass", "patch size"], "A", "E/h.", "Diet model"],
        ["EASY", "The marginal value theorem predicts how long a forager should", ["stay in a patch", "sleep", "court a mate", "migrate"], "A", "Patch leaving.", "MVT"],
        ["MEDIUM", "According to the diet model, whether to include a less profitable prey depends on", ["the abundance of more profitable prey", "its own abundance", "the forager's age", "the time of day only"], "A", "Opportunity cost.", "Diet model"],
        ["MEDIUM", "Under the ideal free distribution, 30 fish and two feeders supplying food at 2 : 1 give at the richer feeder", ["20 fish", "15 fish", "10 fish", "30 fish"], "A", "Input matching.", "IFD"],
        ["HARD", "Prey 1 (E = 10 J, h = 2 s) encountered at 0.1/s gives a rate of about 0.83 J/s. Prey 2 (E = 4 J, h = 4 s) should be", ["included, since 1 J/s > 0.83 J/s", "excluded, since 1 J/s < 0.83 J/s", "excluded, since 4 J < 10 J", "included only if more abundant"], "A", "Compare E₂/h₂ with R₁.", "Diet model"],
        ["HARD", "For g(t) = 10(1 − e^(−t)) and travel time 1, the optimal patch residence time is about", ["1.15", "0.5", "2.0", "3.0"], "A", "Solve e^(−t)(t + 2) = 1.", "MVT"],
      ],
    },
    "Territoriality and space use": {
      lesson: [
        { id: "def", type: "text", heading: "Home range and territory", body: "A home range is the area an animal normally uses; a territory is the defended part. Home ranges are estimated by minimum convex polygons or kernel density methods and scale roughly with body mass and diet (carnivores need more area than herbivores of the same size)." },
        { id: "econ", type: "text", heading: "Economic defendability (Brown, 1964)", body: "A territory is worth defending when the benefits (food, mates, shelter) exceed the costs (energy, time, injury risk). Defence is favoured at intermediate resource levels: when resources are scarce the territory is too poor to repay defence, and when superabundant there is no need. Territorial neighbours often respond less to each other than to strangers (the dear-enemy effect)." },
      ],
      mcqs: [
        ["EASY", "The defended part of an animal's range is its", ["territory", "home range", "niche", "habitat"], "A", "Exclusive area.", "Definitions"],
        ["EASY", "The economic defendability concept was proposed by", ["J. L. Brown", "Charles Darwin", "Robert MacArthur", "Konrad Lorenz"], "A", "1964.", "Theory"],
        ["MEDIUM", "Reduced aggression towards established neighbours is the", ["dear-enemy effect", "Allee effect", "Bruce effect", "Westermarck effect"], "A", "Familiar rivals.", "Behaviour"],
        ["MEDIUM", "Territoriality is most likely at", ["intermediate resource abundance", "extremely scarce resources", "superabundant resources", "zero resources"], "A", "Defence pays off.", "Economics"],
        ["HARD", "A sunbird gains 300 J/h of extra nectar by defending flowers at a cost of 200 J/h. Defending gives a net", ["gain of 100 J/h", "loss of 100 J/h", "gain of 500 J/h", "no change"], "A", "300 − 200.", "Economics"],
        ["HARD", "If home range scales linearly with body mass, a species ten times heavier needs a range", ["ten times larger", "the same size", "100 times larger", "ten times smaller"], "A", "∝ M¹.", "Scaling"],
      ],
    },
    "Mating systems": {
      lesson: [
        { id: "tab", type: "table", caption: "Mating systems", headers: ["System", "Pattern", "Example"], rows: [["Monogamy", "One male, one female", "Most birds (socially)"], ["Polygyny", "One male, several females", "Red deer, elephant seals"], ["Lek polygyny", "Males display at arenas; females choose", "Sage grouse, Indian bustards"], ["Polyandry", "One female, several males", "Jacanas, phalaropes"], ["Promiscuity", "Both sexes mate multiply", "Chimpanzees"]] },
        { id: "thr", type: "text", heading: "Theory", body: "Orians' polygyny threshold model: a female does better joining an already-mated male if his territory is better by more than a threshold. Bateman's principle: male reproductive success usually varies more with number of mates than female success. The operational sex ratio (receptive males : receptive females) sets the intensity of competition. Extra-pair paternity is common in socially monogamous birds." },
      ],
      mcqs: [
        ["EASY", "One female mating with several males is", ["polyandry", "polygyny", "monogamy", "lekking"], "A", "Jacanas.", "Systems"],
        ["EASY", "Males gathering at display grounds visited by females form a", ["lek", "harem", "pair bond", "colony"], "A", "Lek mating.", "Systems"],
        ["MEDIUM", "The polygyny threshold model explains why a female may", ["choose an already-mated male with a better territory", "always avoid mated males", "mate only once in life", "prefer unmated males with poor territories"], "A", "Orians.", "Theory"],
        ["MEDIUM", "Bateman's principle predicts greater variance in reproductive success in", ["males", "females", "both equally", "neither"], "A", "Mate number limits males.", "Theory"],
        ["HARD", "With 30 receptive males and 10 receptive females, the operational sex ratio is", ["3 : 1 (male-biased)", "1 : 3 (female-biased)", "1 : 1", "10 : 30"], "A", "Competition among males.", "OSR"],
        ["HARD", "Genetic tests showing chicks sired outside the pair in socially monogamous birds reveal", ["extra-pair paternity", "polyandry by definition", "true genetic monogamy", "parthenogenesis"], "A", "Social ≠ genetic monogamy.", "Systems"],
      ],
    },
    "Sexual selection and sexual conflict": {
      lesson: [
        { id: "types", type: "text", heading: "Two routes", body: "Intrasexual selection is competition within one sex (usually males) for mates, favouring weapons and large size. Intersexual selection is mate choice (usually by females), favouring ornaments such as the peacock's train." },
        { id: "mod", type: "table", caption: "Models of mate choice", headers: ["Model", "Idea"], rows: [["Fisherian runaway", "Preference and trait become genetically linked and escalate"], ["Good genes (Hamilton–Zuk)", "Ornaments reveal parasite resistance or vigour"], ["Handicap principle (Zahavi)", "Costly signals are honest because only good males can bear them"], ["Sensory bias", "Preference pre-dates the trait"], ["Direct benefits", "Food, territory, parental care"]] },
        { id: "conf", type: "callout", variant: "note", body: "Sexual conflict arises when the sexes' optima differ: toxic seminal fluid in Drosophila, traumatic insemination in bed bugs, and infanticide by incoming males in langurs and lions, which brings females back into oestrus." },
      ],
      mcqs: [
        ["EASY", "Antlers used in fights between stags result mainly from", ["intrasexual selection", "intersexual selection", "kin selection", "natural selection for camouflage"], "A", "Male–male competition.", "Types"],
        ["EASY", "The peacock's train is a classic product of", ["female choice", "male–male combat", "kin selection", "drift"], "A", "Intersexual selection.", "Types"],
        ["MEDIUM", "Zahavi's handicap principle holds that signals are honest because they are", ["costly", "cheap", "random", "learned"], "A", "Only quality males can afford.", "Models"],
        ["MEDIUM", "The Hamilton–Zuk hypothesis links bright plumage to", ["parasite resistance", "camouflage", "thermoregulation", "diet only"], "A", "Good genes.", "Models"],
        ["HARD", "Infanticide by a male langur taking over a troop is explained as", ["sexual conflict that hastens females' return to breeding", "kin selection", "group selection for population control", "a pathology with no adaptive value"], "A", "Male gains matings.", "Conflict"],
        ["HARD", "In Fisherian runaway selection, trait and preference escalate because", ["they become genetically correlated", "the trait signals parasite load", "males provide food", "females avoid ornaments"], "A", "Linkage disequilibrium.", "Models"],
      ],
    },
    "Parental care": {
      lesson: [
        { id: "who", type: "text", heading: "Which sex cares", body: "Mammals show mostly maternal care because of gestation and lactation; about 90% of bird species show biparental care; in fish with external fertilisation, male care is common, explained by the order of gamete release, association with eggs on a territory and paternity certainty." },
        { id: "piv", type: "text", heading: "Parental investment (Trivers)", body: "Parental investment is any investment that raises one offspring's survival at the cost of the parent's ability to invest in others. The sex investing more becomes the limiting resource and the choosier sex." },
        { id: "poc", type: "formula", label: "Parent–offspring conflict", expression: "parent favours investment while B/C > 1;  offspring favours it while B/C > r (r = relatedness to siblings): conflict zone r < B/C < 1" },
      ],
      mcqs: [
        ["EASY", "In most bird species, parental care is", ["biparental", "absent", "by the male only", "by the female only"], "A", "≈ 90%.", "Patterns"],
        ["EASY", "Parental investment theory was developed by", ["Robert Trivers", "W. D. Hamilton", "Konrad Lorenz", "Ernst Mayr"], "A", "1972.", "Theory"],
        ["MEDIUM", "Male-only care is common in fish with external fertilisation partly because", ["males are often with the eggs on their territory", "females cannot swim", "males lactate", "eggs are internal"], "A", "Association hypothesis.", "Patterns"],
        ["MEDIUM", "Weaning conflict between mother and young is an example of", ["parent–offspring conflict", "sexual conflict", "reciprocal altruism", "kin recognition failure"], "A", "Trivers 1974.", "Conflict"],
        ["HARD", "For full siblings (r = 0.5), offspring favour more care than the parent wants while B/C lies between", ["0.5 and 1", "1 and 2", "0 and 0.25", "2 and 4"], "A", "Conflict zone r < B/C < 1.", "Conflict"],
        ["HARD", "For half siblings (r = 0.25), the conflict zone is B/C between", ["0.25 and 1", "0.5 and 1", "1 and 4", "0 and 0.5"], "A", "Wider conflict.", "Conflict"],
      ],
    },
  },

  "Social Behaviour": {
    "Costs and benefits of group living": {
      lesson: [
        { id: "ben", type: "table", caption: "Benefits and costs", headers: ["Benefits", "Costs"], rows: [["Dilution of individual risk", "Competition for food and mates"], ["Many-eyes vigilance", "Disease and parasite transmission"], ["Selfish herd cover (Hamilton)", "Greater conspicuousness"], ["Confusion of predators", "Kleptoparasitism"], ["Cooperative hunting and defence", "Reproductive interference"]] },
        { id: "f", type: "formula", label: "Simple models", expression: "dilution: risk per individual ≈ 1/N per attack;  detection: P(at least one detects) = 1 − (1 − p)^N" },
        { id: "size", type: "callout", variant: "note", body: "Observed groups often exceed the optimal size because a lone individual gains by joining until members' fitness falls to that of a solitary animal (Sibly)." },
      ],
      mcqs: [
        ["EASY", "Lower per-capita predation risk in larger groups is the", ["dilution effect", "Allee effect", "edge effect", "founder effect"], "A", "Risk shared.", "Benefits"],
        ["EASY", "Hamilton's selfish herd model says individuals in groups seek", ["the centre to reduce their own risk", "the edge to find food", "isolation", "to lead always"], "A", "Domain of danger.", "Selfish herd"],
        ["MEDIUM", "A major cost of group living is", ["increased disease transmission", "lower predator detection", "less information", "lower vigilance per group"], "A", "Contact rates.", "Costs"],
        ["MEDIUM", "If a predator takes one animal per attack, a member of a group of 20 faces a risk per attack of", ["0.05", "0.5", "1", "20"], "A", "1/N.", "Dilution"],
        ["HARD", "Ten animals each detecting a predator with probability 0.1 give a group detection probability of about", ["0.65", "0.10", "1.0", "0.35"], "A", "1 − 0.9¹⁰.", "Vigilance"],
        ["HARD", "Groups larger than optimal persist because", ["joiners gain until group fitness falls to solitary levels", "members can never leave", "predators prefer small groups", "kin always outnumber strangers"], "A", "Stable vs optimal size.", "Group size"],
      ],
    },
    "Scramble and contest competition": {
      lesson: [
        { id: "def", type: "text", heading: "Two forms", body: "In scramble competition resources are shared among all competitors, so at high density everyone may get too little and the population crashes (overcompensation). In contest competition some individuals win enough and others get none, which stabilises numbers (exact compensation). Contest outcomes depend on resource-holding potential and resource value." },
        { id: "hd", type: "formula", label: "Hawk–Dove game", expression: "payoffs: H vs H = (V − C)/2, H vs D = V, D vs H = 0, D vs D = V/2;  if C > V, ESS hawk frequency = V/C" },
      ],
      mcqs: [
        ["EASY", "When all individuals get a share and each gets less as density rises, competition is", ["scramble", "contest", "interference only", "apparent"], "A", "Equal sharing.", "Types"],
        ["EASY", "Territorial animals that exclude others show", ["contest competition", "scramble competition", "mutualism", "commensalism"], "A", "Winners and losers.", "Types"],
        ["MEDIUM", "Scramble competition tends to produce", ["population crashes after high density", "very stable numbers", "no density dependence", "exponential growth forever"], "A", "Overcompensation.", "Dynamics"],
        ["MEDIUM", "In the Hawk–Dove game, a hawk meeting a dove receives", ["the full resource value V", "nothing", "V/2", "(V − C)/2"], "A", "Dove retreats.", "Game theory"],
        ["HARD", "With V = 4 and C = 10, the evolutionarily stable proportion of hawks is", ["0.4", "0.6", "1", "0.25"], "A", "V/C.", "ESS"],
        ["HARD", "In that game, the payoff to a hawk meeting a hawk is", ["−3", "2", "4", "−10"], "A", "(4 − 10)/2.", "Game theory"],
      ],
    },
    "Kin selection and Hamilton's rule": {
      lesson: [
        { id: "rule", type: "formula", label: "Hamilton's rule", expression: "an altruistic gene spreads if rB > C  (r = relatedness, B = benefit to recipient, C = cost to actor)" },
        { id: "r", type: "table", caption: "Coefficients of relatedness (diploid)", headers: ["Relation", "r"], rows: [["Parent–offspring", "0.5"], ["Full siblings", "0.5"], ["Half siblings", "0.25"], ["Grandparent–grandchild", "0.25"], ["First cousins", "0.125"], ["Haplodiploid full sisters", "0.75"]] },
        { id: "inc", type: "text", heading: "Inclusive fitness", body: "Inclusive fitness counts an individual's own reproduction plus its effects on relatives' reproduction weighted by relatedness. In haplodiploid Hymenoptera, sisters share 75% of genes, which Hamilton proposed as one factor favouring worker sterility and eusociality." },
      ],
      mcqs: [
        ["EASY", "Hamilton's rule for altruism is", ["rB > C", "rC > B", "B > C only", "r > B + C"], "A", "Inclusive fitness.", "Rule"],
        ["EASY", "Relatedness between full siblings in diploids is", ["0.5", "0.25", "0.75", "0.125"], "A", "Half the genome on average.", "Relatedness"],
        ["MEDIUM", "In honeybees, worker sisters (same father) are related by", ["0.75", "0.5", "0.25", "1"], "A", "Haplodiploidy.", "Relatedness"],
        ["MEDIUM", "First cousins have a relatedness of", ["0.125", "0.25", "0.5", "0.0625"], "A", "1/8.", "Relatedness"],
        ["HARD", "An act costing the actor 1 offspring and giving a half-sibling 3 extra offspring is", ["not favoured (0.75 < 1)", "favoured (1.5 > 1)", "favoured (3 > 1)", "neutral (exactly 1)"], "A", "0.25 × 3.", "Rule"],
        ["HARD", "The same act directed at a full sibling is", ["favoured (1.5 > 1)", "not favoured (0.75 < 1)", "neutral", "favoured only if r = 1"], "A", "0.5 × 3.", "Rule"],
      ],
    },
    "Altruism and reciprocity": {
      lesson: [
        { id: "ra", type: "text", heading: "Reciprocal altruism (Trivers)", body: "Unrelated individuals can help each other if help is returned later. It needs repeated interactions, individual recognition and memory, and a way to punish cheats. Vampire bats regurgitating blood to roost-mates that fed them before are a classic example." },
        { id: "pd", type: "formula", label: "Iterated prisoner's dilemma", expression: "payoffs T > R > P > S and 2R > T + S;  tit-for-tat resists defection if continuation probability w ≥ (T − R)/(T − P)" },
        { id: "other", type: "callout", variant: "note", body: "Other routes to cooperation: indirect reciprocity (reputation), by-product mutualism, policing (honeybee workers eating eggs laid by other workers) and, more controversially, group selection." },
      ],
      mcqs: [
        ["EASY", "Helping an unrelated individual who later returns the favour is", ["reciprocal altruism", "kin selection", "parasitism", "commensalism"], "A", "Trivers 1971.", "Reciprocity"],
        ["EASY", "In Axelrod's tournaments, the simple winning strategy was", ["tit-for-tat", "always defect", "always cooperate", "random"], "A", "Cooperate first, then copy.", "Game theory"],
        ["MEDIUM", "Reciprocal altruism requires", ["repeated interactions and recognition of partners", "close genetic relatedness", "a single encounter", "no memory"], "A", "Conditions.", "Reciprocity"],
        ["MEDIUM", "Honeybee workers destroying eggs laid by other workers is", ["worker policing", "kin recognition failure", "reciprocal altruism", "brood parasitism"], "A", "Enforces cooperation.", "Policing"],
        ["HARD", "With T = 5, R = 3, P = 1 and S = 0, tit-for-tat resists defection if the chance of another round is at least", ["0.5", "0.25", "0.75", "0.6"], "A", "(5 − 3)/(5 − 1).", "Game theory"],
        ["HARD", "Cooperation based on reputation built from others' observations is", ["indirect reciprocity", "direct reciprocity", "kin selection", "by-product mutualism"], "A", "Image scoring.", "Reciprocity"],
      ],
    },
  },

  "Biodiversity and Conservation": {
    "Biodiversity and ecosystem function": {
      lesson: [
        { id: "exp", type: "text", heading: "Experiments", body: "Grassland experiments at Cedar Creek (Tilman), Jena and BIODEPTH showed that productivity, nutrient retention and stability rise with plant species richness, usually saturating at higher richness." },
        { id: "mech", type: "table", caption: "Mechanisms", headers: ["Effect", "Explanation"], rows: [["Complementarity", "Niche partitioning and facilitation let mixtures use resources more fully"], ["Selection (sampling)", "Diverse plots are more likely to contain a highly productive species"]] },
        { id: "f", type: "formula", label: "Overyielding", expression: "relative yield total RYT = Σ(yield in mixture/yield in monoculture);  RYT > 1: overyielding;  transgressive if mixture beats the best monoculture" },
      ],
      mcqs: [
        ["EASY", "Long-term biodiversity experiments at Cedar Creek were led by", ["David Tilman", "Robert Paine", "E. O. Wilson", "Charles Elton"], "A", "Grassland plots.", "Experiments"],
        ["EASY", "Productivity in BEF experiments generally", ["rises and then saturates with richness", "falls with richness", "is unrelated to richness", "rises linearly without limit"], "A", "Saturating curve.", "Patterns"],
        ["MEDIUM", "Higher yield in mixtures due to niche partitioning is the", ["complementarity effect", "selection effect", "Allee effect", "edge effect"], "A", "Resource use.", "Mechanisms"],
        ["MEDIUM", "The sampling effect explains diversity benefits by", ["greater chance of including a dominant productive species", "complementary resource use", "facilitation", "reduced herbivory"], "A", "Selection effect.", "Mechanisms"],
        ["HARD", "Monocultures yield A = 400 and B = 600 g/m²; a 50 : 50 mixture yields A 250 and B 400. The RYT is about", ["1.29", "0.65", "1.08", "2.0"], "A", "250/400 + 400/600.", "Overyielding"],
        ["HARD", "Is that mixture (650 g/m²) transgressively overyielding?", ["yes, it beats the best monoculture of 600", "no, it is below 600", "no, RYT is below 1", "cannot be judged without RYT"], "A", "650 > 600.", "Overyielding"],
      ],
    },
    "Ecosystem services": {
      lesson: [
        { id: "cat", type: "table", caption: "Millennium Ecosystem Assessment (2005) categories", headers: ["Category", "Examples"], rows: [["Provisioning", "Food, timber, fresh water, medicines"], ["Regulating", "Pollination, climate and flood regulation, water purification"], ["Cultural", "Recreation, spiritual and aesthetic values"], ["Supporting", "Soil formation, nutrient cycling, primary production"]] },
        { id: "val", type: "text", heading: "Valuation", body: "Methods include market prices, replacement or avoided cost, travel cost, hedonic pricing and contingent valuation (stated willingness to pay). Costanza and colleagues estimated global services in the tens of trillions of dollars per year. Payments for ecosystem services reward land managers for maintaining services." },
        { id: "f", type: "formula", label: "Pollination value", expression: "value of pollination ≈ crop value × dependence ratio on animal pollinators" },
      ],
      mcqs: [
        ["EASY", "Pollination of crops by bees is a", ["regulating service", "provisioning service", "cultural service", "supporting service only"], "A", "MEA category.", "Categories"],
        ["EASY", "Timber and fish are", ["provisioning services", "regulating services", "cultural services", "supporting services"], "A", "Products.", "Categories"],
        ["MEDIUM", "Asking people how much they would pay to protect a wetland is", ["contingent valuation", "travel cost method", "hedonic pricing", "replacement cost"], "A", "Stated preference.", "Valuation"],
        ["MEDIUM", "Soil formation and nutrient cycling are classed as", ["supporting services", "cultural services", "provisioning services", "regulating services only"], "A", "Underlie others.", "Categories"],
        ["HARD", "A crop worth ₹10 crore with 40% dependence on pollinators has a pollination value of about", ["₹4 crore", "₹10 crore", "₹0.4 crore", "₹6 crore"], "A", "10 × 0.4.", "Valuation"],
        ["HARD", "Valuing mangroves by the cost of building sea walls that would provide equal protection uses the", ["replacement cost method", "contingent valuation method", "travel cost method", "hedonic pricing method"], "A", "Substitute cost.", "Valuation"],
      ],
    },
    "Endemism, hotspots and protected areas": {
      lesson: [
        { id: "hot", type: "text", heading: "Biodiversity hotspots", body: "Myers (1988) and Conservation International define a hotspot as a region with at least 1500 endemic vascular plant species that has lost at least 70% of its original habitat. The 36 hotspots cover about 2.5% of land yet hold about half of all endemic plants. An endemic species is restricted to one area." },
        { id: "pa", type: "table", caption: "Protected areas in India", headers: ["Category", "Note"], rows: [["National parks", "No rights or human use inside; ≈ 100+"], ["Wildlife sanctuaries", "Some regulated rights; ≈ 550+"], ["Conservation and community reserves", "Added in 2002 amendment"], ["Tiger reserves", "Project Tiger (1973); 50+ reserves"], ["Biosphere reserves", "18, of which 12 are in UNESCO's MAB network"]] },
        { id: "iucn", type: "callout", variant: "note", body: "IUCN protected-area categories run from Ia (strict nature reserve) through II (national park) to VI (sustainable use of natural resources)." },
      ],
      mcqs: [
        ["EASY", "A species found naturally only in one region is", ["endemic", "exotic", "cosmopolitan", "invasive"], "A", "Restricted range.", "Endemism"],
        ["EASY", "Project Tiger was launched in", ["1973", "1952", "1992", "2002"], "A", "Tiger reserves.", "India"],
        ["MEDIUM", "To qualify as a hotspot, a region must have lost at least", ["70% of original habitat", "10% of habitat", "50% of species", "90% of endemics"], "A", "Threat criterion.", "Hotspots"],
        ["MEDIUM", "The IUCN category for a national park is", ["II", "Ia", "IV", "VI"], "A", "Ecosystem protection and recreation.", "IUCN"],
        ["HARD", "A region with 2000 endemic vascular plants that has lost 75% of its habitat", ["qualifies as a hotspot", "fails the endemism criterion", "fails the habitat-loss criterion", "fails both criteria"], "A", "≥ 1500 and ≥ 70%.", "Hotspots"],
        ["HARD", "A flora of 3000 species with 1200 endemics has an endemism of", ["40%", "25%", "60%", "4%"], "A", "1200/3000.", "Endemism"],
      ],
    },
    "Global conservation initiatives: CBD, IUCN and CITES": {
      lesson: [
        { id: "cbd", type: "text", heading: "Convention on Biological Diversity (1992)", body: "Three objectives: conservation of biodiversity, sustainable use of its components, and fair and equitable sharing of benefits from genetic resources. Protocols: Cartagena (biosafety of living modified organisms, 2000) and Nagoya (access and benefit sharing, 2010). The Kunming–Montreal Global Biodiversity Framework (COP15, 2022) set 23 targets including protecting 30% of land and sea by 2030." },
        { id: "rl", type: "table", caption: "IUCN Red List categories", headers: ["Code", "Category"], rows: [["EX / EW", "Extinct / Extinct in the Wild"], ["CR", "Critically Endangered"], ["EN", "Endangered"], ["VU", "Vulnerable"], ["NT / LC", "Near Threatened / Least Concern"], ["DD / NE", "Data Deficient / Not Evaluated"]] },
        { id: "cites", type: "text", heading: "CITES (1973) and criterion A", body: "CITES Appendix I bans commercial trade in species threatened with extinction, Appendix II regulates trade by permit, Appendix III lists species protected by one country. Red List criterion A2 (decline over 10 years or 3 generations): CR ≥ 80%, EN ≥ 50%, VU ≥ 30%." },
      ],
      mcqs: [
        ["EASY", "CITES regulates", ["international trade in wild species", "greenhouse gases", "wetlands only", "hazardous waste"], "A", "1973.", "CITES"],
        ["EASY", "The highest threat category on the IUCN Red List short of extinction in the wild is", ["Critically Endangered", "Endangered", "Vulnerable", "Near Threatened"], "A", "CR.", "Red List"],
        ["MEDIUM", "The Nagoya Protocol deals with", ["access and benefit sharing of genetic resources", "biosafety of GMOs", "ozone", "wetlands"], "A", "Under CBD.", "CBD"],
        ["MEDIUM", "The '30 by 30' target comes from the", ["Kunming–Montreal Global Biodiversity Framework", "Kyoto Protocol", "Ramsar Convention", "Stockholm Declaration"], "A", "COP15, 2022.", "CBD"],
        ["HARD", "A population falling from 10 000 to 1500 in 10 years (85%) qualifies under criterion A2 as", ["Critically Endangered", "Endangered", "Vulnerable", "Near Threatened"], "A", "≥ 80%.", "Red List"],
        ["HARD", "Commercial international trade is prohibited for species listed in CITES", ["Appendix I", "Appendix II", "Appendix III", "all appendices equally"], "A", "Most threatened.", "CITES"],
      ],
    },
    "Conservation genetics: inbreeding, DNA fingerprinting and barcoding": {
      lesson: [
        { id: "inb", type: "formula", label: "Inbreeding", expression: "F of offspring: full sibs 1/4, half sibs 1/8, first cousins 1/16;  expected heterozygosity H = H₀(1 − F)" },
        { id: "rules", type: "text", heading: "Small populations", body: "Inbreeding depression lowers survival and fertility as recessive deleterious alleles become homozygous. The '50/500 rule' (Franklin) suggested N_e ≥ 50 to avoid short-term inbreeding depression and ≥ 500 to keep long-term evolutionary potential. Genetic rescue — introducing unrelated individuals — restored the Florida panther." },
        { id: "dna", type: "table", caption: "Molecular tools", headers: ["Tool", "Use"], rows: [["DNA fingerprinting (microsatellites)", "Individual identity, parentage, poaching cases"], ["DNA barcoding", "Species identification: COI (animals), rbcL + matK (plants), ITS (fungi)"], ["Environmental DNA (eDNA)", "Detecting species from water or soil samples"]] },
      ],
      mcqs: [
        ["EASY", "The standard DNA barcode region for animals is", ["COI", "rbcL", "ITS", "16S only"], "A", "Mitochondrial cytochrome oxidase I.", "Barcoding"],
        ["EASY", "Reduced fitness of offspring of related parents is", ["inbreeding depression", "heterosis", "outbreeding enhancement", "hybrid vigour"], "A", "Homozygous deleterious alleles.", "Inbreeding"],
        ["MEDIUM", "Introducing unrelated individuals to restore fitness in a small population is", ["genetic rescue", "genetic drift", "bottlenecking", "founder effect"], "A", "Florida panther.", "Management"],
        ["MEDIUM", "The inbreeding coefficient of offspring of half siblings is", ["1/8", "1/4", "1/16", "1/2"], "A", "Path counting.", "Inbreeding"],
        ["HARD", "With H₀ = 0.4 and F = 0.25, the expected heterozygosity is", ["0.30", "0.10", "0.40", "0.15"], "A", "0.4 × 0.75.", "Inbreeding"],
        ["HARD", "Detecting a rare fish by sequencing DNA filtered from river water uses", ["environmental DNA", "DNA fingerprinting of captured fish", "karyotyping", "allozyme electrophoresis"], "A", "eDNA.", "Molecular tools"],
      ],
    },
  },

  "Disease Ecology and Evolution": {
    "Epidemiological models: SIR and R₀": {
      lesson: [
        { id: "sir", type: "formula", label: "SIR model", expression: "dS/dt = −βSI/N;  dI/dt = βSI/N − γI;  dR/dt = γI;  R₀ = β/γ;  infectious period = 1/γ" },
        { id: "hit", type: "formula", label: "Herd immunity", expression: "effective reproduction number R_e = R₀ × (fraction susceptible);  herd immunity threshold = 1 − 1/R₀;  coverage needed = threshold/vaccine efficacy" },
        { id: "txt", type: "text", heading: "Interpretation", body: "An epidemic grows only if R_e > 1. Highly transmissible diseases such as measles (R₀ ≈ 12–18) need over 90% immunity. Wildlife diseases add reservoir hosts, density- versus frequency-dependent transmission and vectors." },
      ],
      mcqs: [
        ["EASY", "An epidemic can spread only if the effective reproduction number is", ["greater than 1", "less than 1", "equal to 0", "negative"], "A", "Each case causes more than one.", "R₀"],
        ["EASY", "In the SIR model, R stands for", ["recovered (removed)", "reproduction", "reservoir", "resistance"], "A", "Compartments.", "SIR"],
        ["MEDIUM", "With β = 0.5 per day and γ = 0.2 per day, R₀ is", ["2.5", "0.4", "0.1", "0.7"], "A", "β/γ.", "R₀"],
        ["MEDIUM", "For R₀ = 2.5, the herd immunity threshold is", ["60%", "40%", "25%", "250%"], "A", "1 − 1/2.5.", "Herd immunity"],
        ["HARD", "With a vaccine of 90% efficacy against that disease, the coverage needed is about", ["67%", "60%", "54%", "90%"], "A", "0.6/0.9.", "Herd immunity"],
        ["HARD", "If 40% of the population is already immune, R_e for R₀ = 2.5 is", ["1.5", "1.0", "2.5", "0.6"], "A", "2.5 × 0.6.", "R_e"],
      ],
    },
    "Zoonotic diseases": {
      lesson: [
        { id: "def", type: "text", heading: "Zoonoses", body: "Zoonoses are infections transmitted between animals and humans. About 60% of known human infectious diseases and about 75% of emerging ones are zoonotic. Spillover rises with habitat change, wildlife trade and intensive livestock farming, so the One Health approach links human, animal and environmental health." },
        { id: "ex", type: "table", caption: "Examples relevant to India", headers: ["Disease", "Reservoir or vector"], rows: [["Rabies", "Dogs"], ["Nipah virus", "Pteropus fruit bats"], ["Kyasanur Forest Disease", "Haemaphysalis ticks; monkeys as amplifiers"], ["Plague", "Rodents and fleas"], ["Leptospirosis", "Rodent urine"], ["Avian influenza H5N1", "Wild and domestic birds"]] },
        { id: "dil", type: "callout", variant: "note", body: "The dilution effect hypothesis: where many poor-quality hosts exist, vectors waste bites on them and infection prevalence falls (proposed for Lyme disease)." },
      ],
      mcqs: [
        ["EASY", "A disease transmitted from animals to humans is a", ["zoonosis", "genetic disorder", "deficiency disease", "autoimmune disease"], "A", "Definition.", "Zoonoses"],
        ["EASY", "Nipah virus is carried naturally by", ["fruit bats", "rats", "mosquitoes", "dogs"], "A", "Pteropus.", "Examples"],
        ["MEDIUM", "Kyasanur Forest Disease in Karnataka is transmitted by", ["ticks", "mosquitoes", "sandflies", "lice"], "A", "Monkey fever.", "Examples"],
        ["MEDIUM", "The One Health approach integrates", ["human, animal and environmental health", "only hospital care", "only vaccine production", "only veterinary care"], "A", "Holistic.", "Policy"],
        ["HARD", "Ticks feed 50% on mice (90% transmission) and 50% on other hosts (10%). Infection prevalence in ticks is about", ["0.50", "0.90", "0.10", "0.45"], "A", "0.5 × 0.9 + 0.5 × 0.1.", "Dilution effect"],
        ["HARD", "If more diverse hosts cut the share of meals on mice to 20%, prevalence becomes about", ["0.26", "0.18", "0.50", "0.08"], "A", "0.2 × 0.9 + 0.8 × 0.1.", "Dilution effect"],
      ],
    },
    "Evolution of antibiotic resistance": {
      lesson: [
        { id: "sel", type: "text", heading: "Selection for resistance", body: "Antibiotics kill susceptible cells, so pre-existing or newly arising resistant mutants and cells carrying resistance plasmids increase. Resistance often carries a fitness cost without the drug, but compensatory mutations can remove it, so resistance persists. Sub-lethal concentrations in the mutant selection window and use in livestock accelerate spread." },
        { id: "f", type: "formula", label: "Spread of a resistant type", expression: "odds p_t/(1 − p_t) = [p₀/(1 − p₀)](1 + s)^t;  time to 50% ≈ ln[(1 − p₀)/p₀]/ln(1 + s)" },
        { id: "esk", type: "callout", variant: "note", body: "ESKAPE pathogens (Enterococcus, Staphylococcus aureus, Klebsiella, Acinetobacter, Pseudomonas, Enterobacter) are leading causes of resistant hospital infections; stewardship and One Health surveillance aim to slow resistance." },
      ],
      mcqs: [
        ["EASY", "Antibiotic resistance spreads mainly because antibiotics", ["select resistant cells already present or newly arisen", "cause bacteria to choose resistance", "repair bacterial DNA", "have no effect on susceptible cells"], "A", "Selection, not instruction.", "Mechanism"],
        ["EASY", "Resistance genes on plasmids spread between bacteria by", ["conjugation", "meiosis", "photosynthesis", "binary fission only"], "A", "Horizontal transfer.", "Spread"],
        ["MEDIUM", "Resistance can persist after antibiotic use stops because of", ["compensatory mutations reducing its cost", "loss of the resistance gene", "bacteria remembering the drug", "lack of variation"], "A", "Cost removed.", "Persistence"],
        ["MEDIUM", "The 'K' in ESKAPE pathogens stands for", ["Klebsiella pneumoniae", "Kocuria", "Kingella", "Kluyvera"], "A", "Carbapenem resistance.", "Pathogens"],
        ["HARD", "A resistant type at p₀ = 0.001 with s = 0.1 per generation reaches 50% in about", ["72 generations", "10 generations", "690 generations", "7 generations"], "A", "ln 999/ln 1.1.", "Spread"],
        ["HARD", "After 100 generations at s = 0.1, its frequency is about", ["0.93", "0.50", "0.10", "0.99999"], "A", "Odds 0.001 × 1.1¹⁰⁰ ≈ 13.8.", "Spread"],
      ],
    },
  },

  "Global Change": {
    "Climate change: causes, impacts, adaptation and mitigation": {
      lesson: [
        { id: "imp", type: "text", heading: "Biological impacts", body: "Species are shifting ranges poleward (about 17 km per decade) and upslope (about 11 m per decade), spring events are advancing, and phenological mismatches arise (great tit chicks hatching after the caterpillar peak). Coral bleaching and ocean acidification threaten reefs; mountain-top and polar species have nowhere to move." },
        { id: "vel", type: "formula", label: "Climate velocity", expression: "velocity = temporal warming rate/spatial temperature gradient;  upslope shift ≈ warming/lapse rate (≈ 6.5 °C per km)" },
        { id: "resp", type: "table", caption: "Responses", headers: ["Type", "Examples"], rows: [["Mitigation", "Cut emissions, protect and restore forests (REDD+), peatlands, mangroves"], ["Adaptation", "Corridors, climate refugia, assisted migration, ex situ conservation"]] },
      ],
      mcqs: [
        ["EASY", "Many species are shifting their ranges", ["poleward and upslope", "towards the equator only", "downslope", "not at all"], "A", "Tracking climate.", "Impacts"],
        ["EASY", "Expelling symbiotic algae in warm water is called", ["coral bleaching", "eutrophication", "upwelling", "calcification"], "A", "Zooxanthellae loss.", "Impacts"],
        ["MEDIUM", "Great tit chicks hatching after the caterpillar peak illustrates", ["phenological mismatch", "range expansion", "acclimation", "Allee effect"], "A", "Timing mismatch.", "Phenology"],
        ["MEDIUM", "Moving species to new suitable sites beyond their range is", ["assisted migration", "mitigation", "REDD+", "translocation within range only"], "A", "Managed relocation.", "Adaptation"],
        ["HARD", "Warming of 0.3 °C per decade across a gradient of 0.5 °C per 100 km gives a climate velocity of about", ["60 km per decade", "6 km per decade", "600 km per decade", "1.5 km per decade"], "A", "0.3/0.005.", "Velocity"],
        ["HARD", "With a lapse rate of 6.5 °C/km, 1.3 °C of warming shifts a species' thermal zone upslope by about", ["200 m", "20 m", "650 m", "1300 m"], "A", "1.3/6.5 km.", "Velocity"],
      ],
    },
    "Threats to biodiversity: habitat loss and pollution": {
      lesson: [
        { id: "hippo", type: "text", heading: "Drivers", body: "The main drivers (HIPPO plus climate change) are habitat loss and fragmentation, invasive species, pollution, human population growth and over-exploitation. IPBES (2019) estimated about one million species threatened with extinction, with land- and sea-use change the largest driver." },
        { id: "frag", type: "formula", label: "Edge effects", expression: "core area of a square patch of side L with edge depth d = (L − 2d)²" },
        { id: "poll", type: "table", caption: "Pollution impacts", headers: ["Pollutant", "Impact"], rows: [["DDT", "Eggshell thinning in raptors"], ["Diclofenac (veterinary)", "> 95% decline of Gyps vultures in India"], ["Plastics", "Entanglement, ingestion, microplastics"], ["Nutrients", "Eutrophication and dead zones"], ["Light and noise", "Disrupted navigation and communication"]] },
      ],
      mcqs: [
        ["EASY", "The single largest driver of biodiversity loss worldwide is", ["habitat (land- and sea-use) change", "volcanic eruptions", "meteorite impacts", "natural fires only"], "A", "IPBES.", "Drivers"],
        ["EASY", "The crash of Gyps vultures in India was caused by", ["diclofenac in livestock carcasses", "DDT spraying", "avian influenza", "habitat loss only"], "A", "Kidney failure.", "Pollution"],
        ["MEDIUM", "DDT harmed birds of prey mainly through", ["eggshell thinning", "feather loss", "blindness", "starvation of chicks only"], "A", "Calcium metabolism.", "Pollution"],
        ["MEDIUM", "Breaking a habitat into smaller isolated pieces increases", ["edge effects", "core area", "connectivity", "population sizes"], "A", "Fragmentation.", "Fragmentation"],
        ["HARD", "A square 100 ha patch (1 km side) with edge effects reaching 100 m retains a core of", ["64 ha", "81 ha", "36 ha", "100 ha"], "A", "(1000 − 200)² m².", "Edge effects"],
        ["HARD", "Splitting it into four 25 ha squares with the same edge depth leaves a total core of", ["36 ha", "64 ha", "16 ha", "9 ha"], "A", "4 × (500 − 200)².", "Edge effects"],
      ],
    },
    "Invasive species": {
      lesson: [
        { id: "stages", type: "text", heading: "Invasion stages", body: "Transport, introduction, establishment, spread and impact. Williamson's tens rule: roughly 10% of species pass each stage, so about 1 in 1000 imported species becomes a pest. Propagule pressure (number and frequency of introductions) strongly predicts success." },
        { id: "hyp", type: "table", caption: "Why invaders succeed", headers: ["Hypothesis", "Idea"], rows: [["Enemy release", "Invader escapes its natural enemies"], ["Novel weapons", "Allelochemicals new to native species"], ["Empty niche", "Unused resources in the new range"], ["Disturbance", "Disturbed habitats favour invaders"]] },
        { id: "ex", type: "text", heading: "Examples", body: "In India: Lantana camara, Prosopis juliflora, water hyacinth (Eichhornia crassipes), Parthenium hysterophorus and Mikania micrantha. Globally: cane toads in Australia, Nile perch in Lake Victoria and the brown tree snake on Guam. Spread rate can be estimated by the Fisher–Skellam speed v = 2√(rD)." },
      ],
      mcqs: [
        ["EASY", "Water hyacinth in Indian lakes is an example of an", ["invasive species", "endemic species", "keystone native", "extinct species"], "A", "Eichhornia.", "Examples"],
        ["EASY", "Invaders thriving because their natural enemies are absent is the", ["enemy release hypothesis", "novel weapons hypothesis", "Red Queen hypothesis", "intermediate disturbance hypothesis"], "A", "Escape from enemies.", "Hypotheses"],
        ["MEDIUM", "By the tens rule, of 1000 imported species about how many become pests?", ["1", "10", "100", "500"], "A", "10% at each of three steps.", "Tens rule"],
        ["MEDIUM", "A strong predictor of invasion success is", ["propagule pressure", "body colour", "latitude of origin only", "chromosome number"], "A", "Introduction effort.", "Predictors"],
        ["HARD", "With r = 0.5 per year and D = 2 km²/yr, the Fisher–Skellam spread rate is", ["2 km/yr", "1 km/yr", "4 km/yr", "0.5 km/yr"], "A", "2√(0.5 × 2).", "Spread"],
        ["HARD", "The brown tree snake is notorious for causing bird extinctions on", ["Guam", "Mauritius", "Hawaii", "Galápagos"], "A", "Pacific island.", "Examples"],
      ],
    },
  },
};
