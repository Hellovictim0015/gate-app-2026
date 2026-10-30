// XH · Reasoning and Comprehension and Microeconomics topics: lessons and practice MCQs (original content). Keyed by
// subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const XH_MICRO: Record<string, Record<string, TopicContent>> = {
  "Reading Comprehension": {
    "Main idea, inference and author's tone": {
      lesson: [
        { id: "txt", type: "text", heading: "Reading for structure", body: "Every passage has a central claim (main idea) supported by evidence, examples or contrasts. Locate it by asking what the author wants the reader to accept after reading; topic sentences, concluding sentences and contrast words (however, yet, but) signal it. An inference is a conclusion that must be true or is strongly supported by the text, not merely consistent with it. Tone is the author's attitude: approving, critical, ironic, neutral, ambivalent." },
        { id: "tip", type: "callout", variant: "tip", title: "Elimination", body: "Reject options that are too broad (beyond the passage), too narrow (one detail), extreme (always, never, all) or that repeat the passage's words while changing its meaning." },
      ],
      mcqs: [
        ["EASY", "The main idea of a passage is best described as", ["the central claim the whole passage supports", "the most striking example", "the first sentence always", "a detail mentioned once"], "A", "Scope.", "Main idea"],
        ["EASY", "Words such as 'however' and 'yet' usually signal", ["a contrast or shift in the argument", "a list of examples", "a definition", "a summary"], "A", "Signposts.", "Structure"],
        ["MEDIUM", "A valid inference from a passage is one that is", ["strongly supported by the text", "merely possible", "the reader's opinion", "stated word for word"], "A", "Support.", "Inference"],
        ["MEDIUM", "'The reform, hailed as a breakthrough, has so far produced mainly press releases.' The tone is", ["ironic and sceptical", "enthusiastic", "neutral", "fearful"], "A", "Gap between claim and result.", "Tone"],
        ["HARD", "An answer option using the passage's exact words but reversing a qualifier (e.g. 'some' to 'all') is usually", ["a distortion to be rejected", "the correct answer", "a valid paraphrase", "the main idea"], "A", "Trap.", "Elimination"],
        ["HARD", "A passage praises a policy's goals but questions its execution. The author's attitude is best called", ["qualified or ambivalent", "wholly hostile", "uncritically supportive", "indifferent"], "A", "Mixed evaluation.", "Tone"],
      ],
    },
    "Vocabulary in context and passage summary": {
      lesson: [
        { id: "txt", type: "text", heading: "Meaning from context", body: "Infer an unfamiliar or polysemous word from definitions, synonyms, contrasts and examples nearby. 'Sanguine' in 'Unlike his gloomy colleagues, he was sanguine' means optimistic, signalled by the contrast. A good summary keeps the main claim and key support, omits examples and repetition, and adds nothing new." },
      ],
      mcqs: [
        ["EASY", "In 'Unlike his gloomy colleagues, he remained sanguine', sanguine means", ["optimistic", "bloody", "angry", "tired"], "A", "Contrast clue.", "Context"],
        ["EASY", "A good summary of a passage", ["captures the main point without adding new claims", "lists every example", "gives the reader's opinion", "copies the first paragraph"], "A", "Definition.", "Summary"],
        ["MEDIUM", "In 'The committee tabled the motion, so it will be discussed next week', tabled means (in British usage)", ["put forward for discussion", "rejected permanently", "printed", "voted on immediately"], "A", "Context: discussed next week.", "Context"],
        ["MEDIUM", "In 'His argument was specious: attractive on the surface but flawed', specious means", ["superficially plausible but false", "spacious", "sincere", "special"], "A", "Defined after colon.", "Context"],
        ["HARD", "A summary that adds a cause the passage never mentions commits the error of", ["introducing extraneous information", "being too brief", "paraphrasing", "omitting examples"], "A", "Fidelity.", "Summary"],
        ["HARD", "The best title for a passage should be", ["broad enough to cover the whole passage but specific to its focus", "the most dramatic phrase", "a single example", "a question unrelated to the text"], "A", "Scope.", "Summary"],
      ],
    },
  },

  Expression: {
    "Sentence correction and stylistic improvement": {
      lesson: [
        { id: "tab", type: "table", caption: "Common errors", headers: ["Error", "Example → correction"], rows: [["Subject–verb agreement", "The list of items are long → is long"], ["Pronoun ambiguity", "When Ravi met Arun, he smiled → name the person"], ["Dangling modifier", "Walking home, the rain started → Walking home, I was caught in the rain"], ["Faulty parallelism", "likes reading, to swim and cycling → reading, swimming and cycling"], ["Redundancy", "return back, past history → return, history"], ["Tense consistency", "She came and sits → she came and sat"]] },
        { id: "sty", type: "callout", variant: "tip", title: "Style", body: "Prefer active voice, concrete verbs and concision; avoid nominalisations ('make a decision' → 'decide') and clichés unless the context demands them." },
      ],
      mcqs: [
        ["EASY", "Choose the correct sentence.", ["The list of books is on the table.", "The list of books are on the table.", "The list of books were on the table.", "The list of books be on the table."], "A", "Head noun 'list'.", "Agreement"],
        ["EASY", "'Please return back the form' contains", ["redundancy", "a dangling modifier", "faulty parallelism", "a tense error"], "A", "Return = come back.", "Redundancy"],
        ["MEDIUM", "'Walking to the station, the bus passed me' has a", ["dangling modifier", "subject–verb error", "redundant word", "spelling error"], "A", "The bus was not walking.", "Modifiers"],
        ["MEDIUM", "The parallel version is", ["She enjoys reading, swimming and cycling.", "She enjoys reading, to swim and cycling.", "She enjoys to read, swimming and cycle.", "She enjoys read, swim and cycling."], "A", "Same form.", "Parallelism"],
        ["HARD", "Which revision is most concise without changing meaning: 'Due to the fact that it was raining, the match was cancelled'?", ["Because it was raining, the match was cancelled.", "Owing to the fact of the rain, cancellation of the match occurred.", "It was raining and the match due to that was cancelled.", "The match, due to the fact of raining, got cancelled."], "A", "Concision.", "Style"],
        ["HARD", "'Neither the manager nor the workers ___ satisfied.' The correct verb is", ["were", "was", "is", "be"], "A", "Proximity rule: nearer subject plural.", "Agreement"],
      ],
    },
    "Rhetorical devices, coherence and paragraph order": {
      lesson: [
        { id: "tab", type: "table", caption: "Devices", headers: ["Device", "Effect"], rows: [["Rhetorical question", "Engages the reader; implies an answer"], ["Anaphora", "Repetition at the start of clauses for emphasis"], ["Antithesis", "Balanced contrast"], ["Understatement / hyperbole", "Ironic restraint / exaggeration"], ["Analogy", "Explains the unfamiliar through the familiar"]] },
        { id: "co", type: "text", heading: "Coherence and ordering", body: "Coherent paragraphs move from general to specific (or claim to support), keep a consistent subject, and use cohesive ties: pronouns referring back, demonstratives ('this view'), connectives (therefore, moreover) and repeated key terms. To order jumbled sentences, find the opening sentence (no unresolved pronoun or connective), then link mandatory pairs such as a term introduced and then explained." },
      ],
      mcqs: [
        ["EASY", "'We shall fight on the beaches, we shall fight on the landing grounds' uses", ["anaphora", "antithesis", "understatement", "analogy"], "A", "Repeated opening.", "Devices"],
        ["EASY", "A sentence beginning 'This view, however,' is unlikely to be the", ["opening sentence of a paragraph", "second sentence", "last sentence", "middle sentence"], "A", "Refers back.", "Ordering"],
        ["MEDIUM", "'It was the best of times, it was the worst of times' is an example of", ["antithesis", "anaphora only", "hyperbole only", "rhetorical question"], "A", "Balanced contrast.", "Devices"],
        ["MEDIUM", "Words like 'therefore' and 'moreover' contribute to", ["cohesion", "redundancy", "ambiguity", "tone only"], "A", "Connectives.", "Coherence"],
        ["HARD", "Sentences: (P) It is called photosynthesis. (Q) Plants make food from light. (R) This process also releases oxygen. The best order is", ["Q, P, R", "P, Q, R", "R, Q, P", "P, R, Q"], "A", "Term follows the process it names.", "Ordering"],
        ["HARD", "Calling a devastating flood 'a bit of rain' is", ["understatement (litotes/meiosis)", "hyperbole", "anaphora", "analogy"], "A", "Ironic restraint.", "Devices"],
      ],
    },
  },

  "Analytical Reasoning": {
    "Statements, assumptions and conclusions": {
      lesson: [
        { id: "txt", type: "text", heading: "Definitions", body: "An assumption is an unstated premise the argument needs: if it were false, the conclusion would collapse (negation test). A conclusion follows if it is necessarily true given the statements. An inference may be definitely true, probably true, or indeterminate given the data." },
        { id: "ex", type: "example", title: "Negation test", question: "'Advertise in newspapers to increase sales.' Is 'People read newspapers' an assumption?", steps: ["Negate: nobody reads newspapers.", "Then advertising there cannot raise sales: argument fails."], answer: "Yes, it is an implicit assumption." },
      ],
      mcqs: [
        ["EASY", "An assumption in an argument is", ["an unstated premise the conclusion depends on", "the conclusion itself", "a stated fact", "an irrelevant detail"], "A", "Definition.", "Assumptions"],
        ["EASY", "'All poets are dreamers; Rani is a poet.' It follows that", ["Rani is a dreamer", "all dreamers are poets", "Rani is not a dreamer", "nothing follows"], "A", "Syllogism.", "Conclusions"],
        ["MEDIUM", "The negation test checks an assumption by", ["denying it and seeing if the argument collapses", "repeating it", "adding examples", "changing the conclusion"], "A", "Necessity.", "Assumptions"],
        ["MEDIUM", "'Some teachers are artists; all artists are creative.' Which must be true?", ["Some teachers are creative", "All teachers are creative", "No teacher is creative", "All creative people are teachers"], "A", "Some A are B, all B are C.", "Conclusions"],
        ["HARD", "'The city should build more metro lines to reduce traffic.' A necessary assumption is that", ["many motorists would shift to the metro", "metros are cheap", "traffic is caused only by buses", "the city has no roads"], "A", "Link.", "Assumptions"],
        ["HARD", "'No fish is a mammal; some mammals swim.' Which follows?", ["Some swimmers are not fish", "Some fish do not swim", "All swimmers are mammals", "No mammal is a swimmer"], "A", "Swimming mammals are not fish.", "Conclusions"],
      ],
    },
    "Relational and arrangement puzzles": {
      lesson: [
        { id: "txt", type: "text", heading: "Method", body: "Translate each clue into a constraint, fix definite positions first, then branch on the remaining cases and eliminate contradictions. Use a grid for matching puzzles, a line or circle diagram for seating, and a family tree with gender symbols for blood relations. In a circular arrangement facing the centre, the person to one's right is anticlockwise in the diagram." },
        { id: "ex", type: "example", title: "Linear order", question: "A is taller than B, C is shorter than B, D is taller than A. Who is shortest?", steps: ["D > A > B > C"], answer: "C" },
      ],
      mcqs: [
        ["EASY", "A > B, B > C and D > A in height. The tallest is", ["D", "A", "B", "C"], "A", "D > A > B > C.", "Ordering"],
        ["EASY", "Pointing to a man, Meena says 'He is the son of my mother's only son.' He is Meena's", ["nephew", "brother", "son", "cousin"], "A", "Mother's only son = her brother.", "Relations"],
        ["MEDIUM", "Five people sit in a row. P is at the left end, Q is next to P, R is in the middle, S is at the right end. T sits", ["fourth from the left", "second", "first", "fifth"], "A", "Only position left.", "Arrangement"],
        ["MEDIUM", "In a puzzle with three definite clues and two ambiguous ones, the best strategy is to", ["place definite clues first and branch on the rest", "guess randomly", "start with the ambiguous ones", "ignore the definite clues"], "A", "Method.", "Method"],
        ["HARD", "Six people sit around a circle facing the centre. A is opposite D; B is to A's immediate right. Who is opposite B?", ["the person to D's immediate right", "A", "D", "the person to D's immediate left"], "A", "Opposite positions rotate together.", "Arrangement"],
        ["HARD", "X's father is Y's only son's father. If X is female and Y is male, X is Y's", ["daughter", "granddaughter", "sister", "mother"], "A", "Y's only son's father is Y.", "Relations"],
      ],
    },
  },

  "Logical Reasoning": {
    "Argument structure: premises, conclusions and flaws": {
      lesson: [
        { id: "txt", type: "text", heading: "Structure", body: "Identify the main conclusion (often marked by therefore, so, hence, thus) and the premises supporting it (because, since, given that). Intermediate conclusions support the main one. Critical evaluation asks whether the premises are true and whether they support the conclusion." },
        { id: "tab", type: "table", caption: "Common flaws", headers: ["Flaw", "Pattern"], rows: [["Hasty generalisation", "Small or biased sample"], ["Correlation as causation", "A follows B, so B causes A"], ["Ad hominem", "Attacks the person, not the argument"], ["False dilemma", "Only two options presented"], ["Circular reasoning", "Conclusion assumed in a premise"], ["Equivocation", "A word shifts meaning midway"], ["Slippery slope", "Unsupported chain of consequences"]] },
      ],
      mcqs: [
        ["EASY", "In 'Since prices rose, demand fell; therefore revenue fell', the main conclusion is", ["revenue fell", "prices rose", "demand fell", "since"], "A", "Therefore.", "Structure"],
        ["EASY", "Attacking the arguer's character instead of the argument is", ["ad hominem", "straw man", "false dilemma", "equivocation"], "A", "Fallacy.", "Flaws"],
        ["MEDIUM", "'Ice-cream sales and drownings rise together, so ice cream causes drowning' confuses", ["correlation with causation", "premise and conclusion", "deduction and induction", "tone and content"], "A", "Common cause: summer.", "Flaws"],
        ["MEDIUM", "'Either we ban cars or the city will choke' commits", ["false dilemma", "circular reasoning", "ad hominem", "equivocation"], "A", "Ignores alternatives.", "Flaws"],
        ["HARD", "'This book is reliable because it says it is true' is", ["circular reasoning", "slippery slope", "hasty generalisation", "a valid argument"], "A", "Begs the question.", "Flaws"],
        ["HARD", "Misrepresenting an opponent's view to refute it more easily is", ["a straw man", "ad hominem", "equivocation", "appeal to authority"], "A", "Fallacy.", "Flaws"],
      ],
    },
    "Strengthening, weakening and predicting outcomes": {
      lesson: [
        { id: "txt", type: "text", heading: "Evaluating arguments", body: "A strengthener supplies evidence for the link between premise and conclusion or rules out an alternative explanation; a weakener offers an alternative cause, a counterexample or shows the sample is unrepresentative. Prediction questions ask which outcome is most likely given the stated trend and mechanism; prefer outcomes that follow from the mechanism, not from extra assumptions." },
        { id: "ex", type: "example", title: "Weakening", question: "'Students using the new app scored higher, so the app improves learning.' What weakens it?", steps: ["Find an alternative explanation.", "Only top students volunteered to use the app."], answer: "Self-selection bias weakens the causal claim." },
      ],
      mcqs: [
        ["EASY", "Evidence ruling out an alternative cause of an effect", ["strengthens a causal argument", "weakens it", "is irrelevant", "makes it circular"], "A", "Eliminates rivals.", "Strengthen"],
        ["EASY", "Showing that a survey sampled only one city's residents to make a national claim", ["weakens the argument", "strengthens it", "has no effect", "proves it"], "A", "Unrepresentative sample.", "Weaken"],
        ["MEDIUM", "'Towns with more police have more crime, so police cause crime.' The best weakener is", ["police are deployed where crime is already high", "police wear uniforms", "crime is reported weekly", "towns differ in size"], "A", "Reverse causation.", "Weaken"],
        ["MEDIUM", "If a drug trial lacked a control group, adding one that showed no improvement without the drug would", ["strengthen the claim that the drug works", "weaken the claim", "be irrelevant", "make the claim circular"], "A", "Counterfactual.", "Strengthen"],
        ["HARD", "A city raises parking fees sharply in the centre with good bus service. The most likely outcome is", ["fewer cars in the centre and more bus use", "more cars in the centre", "no change in behaviour", "the buses stop"], "A", "Price mechanism.", "Prediction"],
        ["HARD", "'Volunteers in the app trial were already high scorers' weakens the conclusion by showing", ["selection bias", "reverse causation", "equivocation", "circularity"], "A", "Sample.", "Weaken"],
      ],
    },
  },

  Microeconomics: {
    "Preferences, utility and indifference curves": {
      lesson: [
        { id: "txt", type: "text", heading: "Cardinal and ordinal approaches", body: "The cardinal (Marshallian) approach treats utility as measurable, with diminishing marginal utility and equilibrium where MUx/Px = MUy/Py. The ordinal (Hicks–Allen) approach only ranks bundles; preferences that are complete, transitive, continuous, monotone and convex are represented by a utility function, unique up to a positive monotonic transformation. Indifference curves slope down, cannot cross and are convex; their slope is the marginal rate of substitution MRS = MUx/MUy." },
        { id: "tab", type: "table", caption: "Special utility functions", headers: ["Form", "Property"], rows: [["Cobb–Douglas x^a y^b", "Homothetic; constant expenditure shares"], ["Perfect substitutes ax + by", "Linear ICs; corner solutions"], ["Perfect complements min(ax, by)", "L-shaped ICs"], ["Quasilinear v(x) + y", "No income effect on x"], ["Homothetic", "MRS depends only on the ratio y/x; linear income expansion path"]] },
      ],
      mcqs: [
        ["EASY", "The slope of an indifference curve is the", ["marginal rate of substitution", "price ratio only", "income elasticity", "marginal cost"], "A", "Definition.", "Indifference curves"],
        ["EASY", "Two indifference curves cannot intersect because of", ["transitivity and monotonicity", "convexity only", "diminishing marginal cost", "income effects"], "A", "Contradiction.", "Axioms"],
        ["MEDIUM", "Perfect complements have indifference curves that are", ["L-shaped", "straight lines", "concave", "vertical lines only"], "A", "min function.", "Special forms"],
        ["MEDIUM", "Ordinal utility is unique up to", ["a positive monotonic transformation", "a linear transformation only", "a constant only", "nothing"], "A", "Ranking.", "Ordinal"],
        ["HARD", "For u = x^0.5 y^0.5, the MRS at (x, y) = (4, 16) is", ["4", "0.25", "1", "2"], "A", "MRS = y/x.", "MRS"],
        ["HARD", "Quasilinear utility v(x) + y implies that the demand for x has", ["no income effect", "a unit income elasticity", "negative income effect", "zero price effect"], "A", "Income goes to y.", "Special forms"],
      ],
    },
    "Marshallian and Hicksian demand, duality and the Slutsky equation": {
      lesson: [
        { id: "f", type: "formula", label: "Key relations", expression: "UMP: max u(x) s.t. p·x = m → x(p, m), V(p, m);  EMP: min p·x s.t. u(x) = ū → h(p, ū), e(p, ū);  Shephard: h_i = ∂e/∂p_i;  Roy: x_i = −(∂V/∂p_i)/(∂V/∂m);  Slutsky: ∂x_i/∂p_j = ∂h_i/∂p_j − x_j ∂x_i/∂m" },
        { id: "txt", type: "text", heading: "Interpretation", body: "Duality links the two problems: V(p, e(p, ū)) = ū and e(p, V(p, m)) = m. The Slutsky equation splits a price effect into a substitution effect (always non-positive for own price) and an income effect. A Giffen good has an income effect strong enough to outweigh substitution, so it must be strongly inferior. Hicksian demand curves always slope down." },
        { id: "ex", type: "example", title: "Cobb–Douglas demand", question: "u = x^0.5 y^0.5, m = 100, p_x = 2.", steps: ["x = 0.5 m/p_x"], answer: "x = 25" },
      ],
      mcqs: [
        ["EASY", "Hicksian demand holds constant", ["utility", "money income", "prices", "quantity"], "A", "Compensated demand.", "Hicksian"],
        ["EASY", "The own-price substitution effect is always", ["non-positive", "positive", "zero", "equal to the income effect"], "A", "Concavity of e.", "Slutsky"],
        ["MEDIUM", "Shephard's lemma states that Hicksian demand equals", ["the derivative of the expenditure function with respect to price", "the derivative of the indirect utility function", "income divided by price", "marginal utility"], "A", "Envelope.", "Duality"],
        ["MEDIUM", "With u = x^0.5 y^0.5, m = 100 and p_x = 2, Marshallian demand for x is", ["25", "50", "100", "12.5"], "A", "Half of income.", "Marshallian"],
        ["HARD", "A Giffen good must be", ["strongly inferior", "normal", "a luxury", "a perfect substitute"], "A", "Income effect dominates.", "Slutsky"],
        ["HARD", "Roy's identity derives Marshallian demand from the", ["indirect utility function", "expenditure function", "production function", "cost function"], "A", "−V_p/V_m.", "Duality"],
      ],
    },
    "Revealed preference: WARP and SARP": {
      lesson: [
        { id: "txt", type: "text", heading: "Theory", body: "Samuelson's revealed preference infers preferences from choices. If bundle x is chosen when y was affordable, x is directly revealed preferred to y. The Weak Axiom (WARP): if x is revealed preferred to y (x ≠ y), then y is never revealed preferred to x. The Strong Axiom (SARP) extends this to indirect chains (transitivity); SARP is necessary and sufficient for choices to be rationalised by a utility function. WARP implies a negative compensated (Slutsky) substitution effect." },
        { id: "ex", type: "example", title: "Checking WARP", question: "At prices p¹, x¹ chosen and x² affordable; at p², x² chosen and x¹ affordable.", steps: ["x¹ revealed preferred to x² and x² to x¹"], answer: "WARP is violated" },
      ],
      mcqs: [
        ["EASY", "Revealed preference theory was introduced by", ["Paul Samuelson", "Alfred Marshall", "J. R. Hicks", "Leon Walras"], "A", "1938.", "Theory"],
        ["EASY", "If x is chosen when y was affordable, x is", ["directly revealed preferred to y", "inferior to y", "indifferent to y always", "unaffordable"], "A", "Definition.", "Theory"],
        ["MEDIUM", "SARP adds to WARP the requirement of", ["transitivity across chains of choices", "convexity", "continuity of demand", "homotheticity"], "A", "Indirect revelation.", "SARP"],
        ["MEDIUM", "If each of two bundles is chosen when the other was affordable, the data", ["violate WARP", "satisfy SARP", "imply homothetic preferences", "are always consistent"], "A", "Contradiction.", "WARP"],
        ["HARD", "WARP implies that the compensated own-price effect is", ["non-positive", "positive", "zero", "undefined"], "A", "Law of compensated demand.", "WARP"],
        ["HARD", "Choices satisfying SARP can be rationalised by", ["a utility function", "only a production function", "nothing", "a cost function"], "A", "Houthakker.", "SARP"],
      ],
    },
    "Production functions, returns to scale and Euler's theorem": {
      lesson: [
        { id: "txt", type: "text", heading: "Production", body: "A production function Q = f(L, K) gives maximum output from inputs. In the short run one factor is fixed and the law of variable proportions gives three stages (stage II, where APL falls and MPL ≥ 0, is rational). Isoquants have slope MRTS = MPL/MPK. Returns to scale describe the effect of scaling all inputs: f(tL, tK) = t^k f(L, K) gives increasing (k > 1), constant (k = 1) or decreasing (k < 1) returns. Elasticity of substitution σ measures isoquant curvature (Cobb–Douglas σ = 1; CES σ = 1/(1 + ρ))." },
        { id: "f", type: "formula", label: "Euler's theorem", expression: "f homogeneous of degree k ⇒ L·f_L + K·f_K = k·f(L, K);  with k = 1, paying each factor its marginal product exhausts output" },
        { id: "ex", type: "example", title: "Cobb–Douglas", question: "Q = L^0.6 K^0.6.", steps: ["Degree = 1.2 > 1"], answer: "Increasing returns to scale" },
      ],
      mcqs: [
        ["EASY", "Constant returns to scale means doubling all inputs", ["doubles output", "more than doubles output", "less than doubles output", "leaves output unchanged"], "A", "Definition.", "Returns to scale"],
        ["EASY", "The slope of an isoquant is the", ["marginal rate of technical substitution", "marginal rate of substitution", "price ratio", "average product"], "A", "MPL/MPK.", "Isoquants"],
        ["MEDIUM", "Q = L^0.6 K^0.6 exhibits", ["increasing returns to scale", "constant returns", "decreasing returns", "zero returns"], "A", "Sum of exponents 1.2.", "Returns to scale"],
        ["MEDIUM", "Euler's theorem with linear homogeneity implies that factor payments at marginal products", ["exactly exhaust total output", "exceed output", "fall short of output", "are zero"], "A", "Adding-up.", "Euler"],
        ["HARD", "The elasticity of substitution of a Cobb–Douglas function is", ["1", "0", "infinity", "0.5"], "A", "Property.", "Substitution"],
        ["HARD", "A rational producer operates in the stage where", ["average product falls and marginal product is non-negative", "marginal product is negative", "average product rises", "output is zero"], "A", "Stage II.", "Variable proportions"],
      ],
    },
    "Cost functions in the short run and long run": {
      lesson: [
        { id: "txt", type: "text", heading: "Costs", body: "Short-run total cost = TFC + TVC. AVC, ATC and MC are U-shaped because of diminishing returns; MC cuts AVC and ATC at their minima. The long-run average cost curve is the envelope of short-run ATC curves; its U-shape reflects economies and diseconomies of scale. Cost minimisation equates MRTS to the factor price ratio: MPL/w = MPK/r. Shephard's lemma gives conditional factor demands as derivatives of the cost function with respect to factor prices." },
        { id: "ex", type: "example", title: "Minimum AVC", question: "TVC = Q³ − 6Q² + 15Q.", steps: ["AVC = Q² − 6Q + 15", "dAVC/dQ = 2Q − 6 = 0 → Q = 3", "AVC = 9 − 18 + 15"], answer: "Minimum AVC = 6 at Q = 3" },
      ],
      mcqs: [
        ["EASY", "Marginal cost cuts average total cost at", ["the minimum of ATC", "the maximum of ATC", "zero output", "the shutdown point only"], "A", "Average–marginal relation.", "Short run"],
        ["EASY", "The long-run average cost curve is", ["the envelope of short-run ATC curves", "always horizontal", "the sum of AVC curves", "the MC curve"], "A", "Planning curve.", "Long run"],
        ["MEDIUM", "Cost minimisation requires", ["MPL/w = MPK/r", "MPL = MPK", "w = r", "APL = APK"], "A", "Tangency.", "Optimisation"],
        ["MEDIUM", "For TVC = Q³ − 6Q² + 15Q, minimum AVC occurs at Q =", ["3", "2", "6", "1"], "A", "dAVC/dQ = 0.", "Short run"],
        ["HARD", "The minimum AVC for TVC = Q³ − 6Q² + 15Q is", ["6", "15", "9", "3"], "A", "At Q = 3.", "Short run"],
        ["HARD", "Shephard's lemma applied to the cost function yields", ["conditional factor demands", "output supply", "Marshallian demand", "profit"], "A", "∂C/∂w.", "Duality"],
      ],
    },
    "Market equilibrium: existence, uniqueness, stability and the cobweb model": {
      lesson: [
        { id: "tab", type: "table", caption: "Stability concepts", headers: ["Concept", "Adjustment"], rows: [["Walrasian", "Price rises with excess demand: stable if excess demand falls as price rises"], ["Marshallian", "Quantity rises when demand price exceeds supply price"], ["Cobweb (dynamic)", "Supply responds to last period's price: Qs_t = c + dP_{t−1}, Qd_t = a − bP_t"]] },
        { id: "cob", type: "text", heading: "Cobweb", body: "Prices oscillate around equilibrium in the cobweb model. Oscillations converge if d/b < 1 (supply less responsive than demand, so in P–Q space the supply curve is steeper), explode if d/b > 1, and are constant if d = b. With backward-bending supply or downward-sloping supply the Walrasian and Marshallian criteria can conflict. Existence of general equilibrium relies on continuity and Walras' law (fixed-point theorems)." },
      ],
      mcqs: [
        ["EASY", "Walrasian adjustment changes", ["price in response to excess demand", "quantity in response to price gaps", "income", "technology"], "A", "Tâtonnement.", "Stability"],
        ["EASY", "The cobweb model assumes supply depends on", ["the previous period's price", "the current price", "future price", "income"], "A", "Lagged response.", "Cobweb"],
        ["MEDIUM", "In the cobweb model, oscillations converge when", ["supply is less responsive to price than demand", "supply is more responsive", "both are equally responsive", "demand is perfectly inelastic"], "A", "d/b < 1.", "Cobweb"],
        ["MEDIUM", "Marshallian stability compares", ["demand price and supply price at a quantity", "excess demand at a price", "income and expenditure", "savings and investment"], "A", "Quantity adjustment.", "Stability"],
        ["HARD", "With Qd = 100 − 2P and Qs = 10 + 3P_{t−1}, the cobweb", ["explodes", "converges", "oscillates with constant amplitude", "has no equilibrium"], "A", "d/b = 1.5 > 1.", "Cobweb"],
        ["HARD", "Walrasian and Marshallian stability can give conflicting results when", ["the supply curve slopes downward", "both curves are linear and normal", "demand is horizontal", "supply is vertical"], "A", "Backward-bending or decreasing-cost supply.", "Stability"],
      ],
    },
    "Choice under uncertainty and risk": {
      lesson: [
        { id: "f", type: "formula", label: "Expected utility", expression: "EU = Σ p_i u(w_i);  certainty equivalent CE: u(CE) = EU;  risk premium = E(w) − CE;  Arrow–Pratt absolute risk aversion r_A = −u''/u'" },
        { id: "txt", type: "text", heading: "Attitudes to risk", body: "Von Neumann–Morgenstern expected utility follows from axioms of completeness, transitivity, continuity and independence. A concave u implies risk aversion (prefers the expected value for sure), linear u risk neutrality and convex u risk loving. Insurance is demanded by risk-averse agents; with actuarially fair premiums they fully insure. The Allais paradox challenges the independence axiom." },
        { id: "ex", type: "example", title: "Certainty equivalent", question: "u = √w; 50% chance of 100, 50% chance of 0.", steps: ["EU = 0.5 × 10 = 5", "CE = 25", "E(w) = 50"], answer: "CE = 25; risk premium = 25" },
      ],
      mcqs: [
        ["EASY", "A risk-averse individual has a utility function that is", ["concave", "convex", "linear", "constant"], "A", "Jensen.", "Attitudes"],
        ["EASY", "The certainty equivalent of a gamble is", ["the sure amount giving the same utility", "its expected value", "the maximum payoff", "the premium"], "A", "Definition.", "Certainty equivalent"],
        ["MEDIUM", "With u = √w and a 50–50 gamble of 100 or 0, the certainty equivalent is", ["25", "50", "10", "5"], "A", "u(CE) = 5.", "Certainty equivalent"],
        ["MEDIUM", "The risk premium in that gamble is", ["25", "50", "5", "0"], "A", "50 − 25.", "Risk premium"],
        ["HARD", "The Allais paradox challenges the", ["independence axiom", "completeness axiom", "law of demand", "transitivity of indifference only"], "A", "Common consequence effect.", "Expected utility"],
        ["HARD", "Facing an actuarially fair premium, a risk-averse person will", ["fully insure", "not insure", "insure half", "gamble more"], "A", "Equalise wealth across states.", "Insurance"],
      ],
    },
    "Asymmetric information: adverse selection, moral hazard, agency and search": {
      lesson: [
        { id: "tab", type: "table", caption: "Information problems", headers: ["Problem", "Description and remedies"], rows: [["Adverse selection", "Hidden characteristics before contracting (Akerlof's lemons): screening, signalling (Spence's education), warranties"], ["Moral hazard", "Hidden action after contracting: deductibles, co-payments, monitoring, incentive pay"], ["Principal–agent / agency costs", "Divergent goals; monitoring and bonding costs; incentive-compatible contracts"], ["Search theory", "Costly search: search until marginal benefit equals marginal cost; reservation wage or price"]] },
      ],
      mcqs: [
        ["EASY", "Akerlof's 'market for lemons' illustrates", ["adverse selection", "moral hazard", "public goods", "economies of scale"], "A", "Quality uncertainty.", "Adverse selection"],
        ["EASY", "Insured drivers taking less care is an example of", ["moral hazard", "adverse selection", "signalling", "search costs"], "A", "Hidden action.", "Moral hazard"],
        ["MEDIUM", "Spence's job-market model treats education as a", ["signal of productivity", "public good", "moral hazard device", "search cost"], "A", "Signalling.", "Signalling"],
        ["MEDIUM", "Deductibles in insurance contracts mainly reduce", ["moral hazard", "adverse selection only", "search costs", "taxes"], "A", "Shared risk.", "Moral hazard"],
        ["HARD", "In search theory a job seeker accepts the first offer above the", ["reservation wage", "minimum wage", "average wage", "efficiency wage"], "A", "Optimal stopping.", "Search"],
        ["HARD", "Agency costs include", ["monitoring, bonding and residual loss", "only taxes", "sunk capital costs", "transport costs"], "A", "Jensen–Meckling.", "Agency"],
      ],
    },
    "Game theory: pure and mixed strategies and Nash equilibrium": {
      lesson: [
        { id: "txt", type: "text", heading: "Concepts", body: "A strategic-form game lists players, strategies and payoffs. A dominant strategy is best whatever others do. A Nash equilibrium is a strategy profile where no player gains by deviating unilaterally. Constant-sum (and zero-sum) games have saddle points where maximin = minimax. A mixed strategy randomises; in a mixed equilibrium each player is indifferent among the strategies they mix over. Every finite game has at least one Nash equilibrium (Nash 1950). The prisoner's dilemma shows a dominant-strategy equilibrium that is Pareto-inefficient." },
        { id: "ex", type: "example", title: "Matching pennies", question: "Zero-sum: matcher wins on same faces, the other on different faces.", steps: ["No pure equilibrium", "Each player mixes to make the other indifferent"], answer: "Each plays heads with probability 1/2" },
      ],
      mcqs: [
        ["EASY", "In a Nash equilibrium", ["no player can gain by deviating alone", "all players maximise joint payoff", "one player always wins", "players cooperate"], "A", "Definition.", "Nash"],
        ["EASY", "The prisoner's dilemma equilibrium is", ["Pareto-inefficient", "Pareto-optimal", "non-existent", "in mixed strategies only"], "A", "Mutual defection.", "Prisoner's dilemma"],
        ["MEDIUM", "In matching pennies the mixed-strategy equilibrium has each player choosing heads with probability", ["1/2", "1", "1/3", "0"], "A", "Symmetry.", "Mixed strategies"],
        ["MEDIUM", "In a zero-sum game with a saddle point", ["maximin equals minimax", "no equilibrium exists", "players cooperate", "payoffs sum to one"], "A", "Von Neumann.", "Constant-sum"],
        ["HARD", "In a mixed-strategy equilibrium each player is", ["indifferent among strategies played with positive probability", "strictly better off with one pure strategy", "playing a dominated strategy", "maximising the opponent's payoff"], "A", "Indifference condition.", "Mixed strategies"],
        ["HARD", "Nash proved that every finite game has", ["at least one equilibrium, possibly in mixed strategies", "a unique pure equilibrium", "a dominant strategy", "a saddle point"], "A", "Fixed point.", "Nash"],
      ],
    },
    "Dynamic and incomplete-information games: SPNE and Bayesian equilibria": {
      lesson: [
        { id: "tab", type: "table", caption: "Equilibrium refinements", headers: ["Concept", "Applies to"], rows: [["Subgame-perfect Nash equilibrium (SPNE)", "Dynamic games of complete information; found by backward induction; rules out non-credible threats"], ["Bayesian Nash equilibrium", "Static games with private types; each type best-responds given beliefs"], ["Perfect Bayesian equilibrium", "Dynamic games with incomplete information; strategies sequentially rational given beliefs updated by Bayes' rule"]] },
        { id: "ex", type: "example", title: "Entry game", question: "Entrant chooses In or Out; incumbent then Fights (−1 each) or Accommodates (1 each); Out gives (0, 2).", steps: ["After In, incumbent prefers Accommodate (1 > −1)", "Entrant anticipates 1 > 0"], answer: "SPNE: (In, Accommodate); the threat to fight is not credible" },
      ],
      mcqs: [
        ["EASY", "Subgame-perfect equilibria are found by", ["backward induction", "forward induction only", "random choice", "Bayes' rule only"], "A", "Method.", "SPNE"],
        ["EASY", "SPNE eliminates", ["non-credible threats", "all Nash equilibria", "mixed strategies", "dominant strategies"], "A", "Purpose.", "SPNE"],
        ["MEDIUM", "Bayesian Nash equilibrium applies to games with", ["private information about types", "perfect information only", "one player", "no uncertainty"], "A", "Harsanyi.", "Bayesian"],
        ["MEDIUM", "In the entry game where fighting costs the incumbent, the SPNE is", ["entry with accommodation", "no entry", "entry and fight", "no equilibrium"], "A", "Backward induction.", "SPNE"],
        ["HARD", "Perfect Bayesian equilibrium requires beliefs to be updated using", ["Bayes' rule where possible", "arbitrary guesses", "minimax", "backward induction only"], "A", "Consistency.", "PBE"],
        ["HARD", "Signalling games are typically solved with", ["perfect Bayesian equilibrium", "dominant strategies", "maximin", "Walrasian equilibrium"], "A", "Dynamic incomplete information.", "PBE"],
      ],
    },
    "Market structures: perfect competition and monopoly": {
      lesson: [
        { id: "txt", type: "text", heading: "Perfect competition", body: "Many price-taking firms with homogeneous products and free entry. Short-run supply is MC above minimum AVC (shutdown point); in long-run equilibrium P = MC = minimum LAC with zero economic profit, giving allocative and productive efficiency." },
        { id: "mon", type: "text", heading: "Monopoly", body: "A single seller sets MR = MC and charges P > MC, creating a deadweight loss. MR = P(1 − 1/|e|), so a monopolist operates on the elastic part of demand. Lerner index L = (P − MC)/P = 1/|e|. Price discrimination: first degree (perfect, captures all surplus), second (by quantity/versions), third (by market: higher price where demand is less elastic)." },
        { id: "ex", type: "example", title: "Monopoly pricing", question: "P = 100 − Q, MC = 10.", steps: ["MR = 100 − 2Q = 10 → Q = 45", "P = 55"], answer: "Q = 45, P = 55; competitive output would be 90" },
      ],
      mcqs: [
        ["EASY", "In long-run perfect competition, price equals", ["minimum long-run average cost", "maximum average cost", "average revenue above cost", "zero"], "A", "Zero profit.", "Competition"],
        ["EASY", "A monopolist maximises profit where", ["MR = MC", "P = MC", "P = AC", "MR = 0"], "A", "Rule.", "Monopoly"],
        ["MEDIUM", "With P = 100 − Q and MC = 10, monopoly output is", ["45", "90", "50", "55"], "A", "MR = MC.", "Monopoly"],
        ["MEDIUM", "A competitive firm shuts down in the short run if price falls below", ["minimum AVC", "minimum ATC", "MC", "AFC"], "A", "Shutdown.", "Competition"],
        ["HARD", "If demand elasticity is −4, the Lerner index is", ["0.25", "4", "0.75", "1"], "A", "1/|e|.", "Monopoly"],
        ["HARD", "Under third-degree price discrimination, the higher price is charged in the market with", ["less elastic demand", "more elastic demand", "more buyers", "lower income always"], "A", "Inverse elasticity.", "Discrimination"],
      ],
    },
    "Imperfect competition: monopolistic competition and oligopoly": {
      lesson: [
        { id: "tab", type: "table", caption: "Models", headers: ["Model", "Key result"], rows: [["Monopolistic competition (Chamberlin)", "Differentiated products; long run tangency P = AC above minimum AC: excess capacity"], ["Cournot", "Firms choose quantities; with P = a − Q and cost c, each of two firms produces (a − c)/3"], ["Bertrand", "Price competition with identical goods: P = MC even with two firms"], ["Stackelberg", "Leader commits first: leader produces (a − c)/2, follower (a − c)/4"], ["Kinked demand (Sweezy)", "Price rigidity from asymmetric rival reactions"], ["Collusion / cartel", "Joint profit maximisation; incentive to cheat"]] },
        { id: "ex", type: "example", title: "Cournot duopoly", question: "P = 100 − Q, c = 10.", steps: ["q₁ = q₂ = 90/3 = 30", "Q = 60, P = 40"], answer: "Each firm 30; price 40" },
      ],
      mcqs: [
        ["EASY", "Monopolistic competition in the long run features", ["excess capacity", "minimum average cost production", "a single firm", "homogeneous products"], "A", "Tangency.", "Monopolistic competition"],
        ["EASY", "In the Cournot model firms choose", ["quantities", "prices", "advertising only", "locations"], "A", "Definition.", "Cournot"],
        ["MEDIUM", "In Cournot duopoly with P = 100 − Q and c = 10, each firm produces", ["30", "45", "22.5", "60"], "A", "(a − c)/3.", "Cournot"],
        ["MEDIUM", "Bertrand competition with identical products leads to", ["price equal to marginal cost", "monopoly price", "Cournot price", "zero output"], "A", "Undercutting.", "Bertrand"],
        ["HARD", "In the Stackelberg model with P = 100 − Q and c = 10, the leader produces", ["45", "30", "22.5", "60"], "A", "(a − c)/2.", "Stackelberg"],
        ["HARD", "The kinked demand curve explains", ["price rigidity in oligopoly", "perfect competition", "price discrimination", "the cobweb cycle"], "A", "Sweezy.", "Oligopoly"],
      ],
    },
    "Structure–conduct–performance and marginal productivity theory of distribution": {
      lesson: [
        { id: "scp", type: "text", heading: "SCP paradigm", body: "The Bain–Mason structure–conduct–performance paradigm holds that market structure (concentration, entry barriers, product differentiation) shapes conduct (pricing, collusion, advertising, R&D) which determines performance (profitability, efficiency, progress). Concentration is measured by concentration ratios (CR4) and the Herfindahl–Hirschman index HHI = Σ s_i² (shares in %). Critics (Chicago school, contestable markets) stress feedback and potential entry." },
        { id: "mp", type: "text", heading: "Marginal productivity theory", body: "Under perfect competition in product and factor markets, a firm hires labour until the value of marginal product VMP = P × MPL equals the wage; factor demand is the VMP curve. With constant returns, factor payments exhaust output (Euler)." },
        { id: "ex", type: "example", title: "HHI", question: "Four firms with shares 40, 30, 20, 10%.", steps: ["1600 + 900 + 400 + 100"], answer: "HHI = 3000 (highly concentrated)" },
      ],
      mcqs: [
        ["EASY", "In the SCP paradigm, structure determines", ["conduct, which determines performance", "performance directly only", "nothing", "consumer preferences"], "A", "Causal chain.", "SCP"],
        ["EASY", "A competitive firm hires labour until", ["value of marginal product equals the wage", "average product equals the wage", "total product is maximum", "marginal product is zero"], "A", "VMP = w.", "Marginal productivity"],
        ["MEDIUM", "Four firms with shares 40, 30, 20 and 10% give an HHI of", ["3000", "100", "1000", "10000"], "A", "Sum of squares.", "Concentration"],
        ["MEDIUM", "The theory of contestable markets emphasises", ["the threat of potential entry", "the number of incumbents only", "advertising", "government ownership"], "A", "Baumol.", "SCP critique"],
        ["HARD", "If P = 5 and MPL = 4 at the margin, a competitive firm's demand wage for that worker is", ["20", "4", "5", "1.25"], "A", "VMP.", "Marginal productivity"],
        ["HARD", "Payment of factors by marginal products exhausts the product exactly when the production function has", ["constant returns to scale", "increasing returns", "decreasing returns", "fixed proportions only"], "A", "Euler.", "Distribution"],
      ],
    },
    "Factor markets under imperfect competition and monopolistic exploitation": {
      lesson: [
        { id: "txt", type: "text", heading: "Imperfect factor markets", body: "A firm that is a monopolist in the product market hires labour until marginal revenue product MRP = MR × MPL equals the wage; since MR < P, MRP < VMP and workers are paid less than VMP: Joan Robinson's monopolistic exploitation (VMP − MRP). A monopsonist faces an upward-sloping labour supply; marginal factor cost exceeds the wage, so it hires where MRP = MFC and pays the lower wage from the supply curve: monopsonistic exploitation (MRP − w). A minimum wage can raise both wages and employment under monopsony." },
        { id: "ex", type: "example", title: "Monopsony", question: "Labour supply w = 10 + L; MRP = 70 − L.", steps: ["MFC = 10 + 2L", "70 − L = 10 + 2L → L = 20", "w = 30"], answer: "L = 20, w = 30 (competitive: L = 30, w = 40)" },
      ],
      mcqs: [
        ["EASY", "A monopsonist is a single", ["buyer of a factor", "seller of a product", "government regulator", "trade union"], "A", "Definition.", "Monopsony"],
        ["EASY", "Joan Robinson's monopolistic exploitation equals", ["VMP − MRP", "MRP − w", "w − MFC", "P − MC"], "A", "Product market power.", "Exploitation"],
        ["MEDIUM", "A monopsonist hires labour where", ["MRP equals marginal factor cost", "the wage equals MRP", "supply equals demand at a competitive wage", "MFC is zero"], "A", "Rule.", "Monopsony"],
        ["MEDIUM", "With supply w = 10 + L and MRP = 70 − L, the monopsony employment is", ["20", "30", "40", "10"], "A", "MFC = 10 + 2L.", "Monopsony"],
        ["HARD", "In that market the monopsony wage is", ["30", "40", "50", "20"], "A", "From supply curve.", "Monopsony"],
        ["HARD", "A suitably set minimum wage in a monopsonistic labour market can", ["raise both wage and employment", "only reduce employment", "have no effect", "eliminate the labour supply"], "A", "Flattens MFC.", "Policy"],
      ],
    },
    "General equilibrium and welfare economics": {
      lesson: [
        { id: "txt", type: "text", heading: "General equilibrium", body: "Walrasian general equilibrium has all markets clearing simultaneously; Walras' law says the value of excess demands sums to zero, so if n − 1 markets clear the nth does too, and only relative prices are determined. Edgeworth box analysis shows the contract curve of Pareto-efficient allocations where MRS_A = MRS_B." },
        { id: "tab", type: "table", caption: "Welfare economics", headers: ["Idea", "Content"], rows: [["Pareto optimality", "No one can be made better off without making someone worse off; requires efficiency in exchange, production and product mix (MRS = MRT)"], ["First fundamental theorem", "Competitive equilibrium is Pareto-efficient (given no externalities, complete markets)"], ["Second fundamental theorem", "Any Pareto-efficient allocation can be achieved as a competitive equilibrium after lump-sum transfers (convexity)"], ["Compensation criteria", "Kaldor–Hicks, Scitovsky double criterion"], ["Social welfare functions", "Bergson–Samuelson; utilitarian (sum), Rawlsian (max-min); Arrow's impossibility theorem"]] },
      ],
      mcqs: [
        ["EASY", "An allocation is Pareto-optimal if", ["no one can be made better off without making someone worse off", "everyone has equal income", "total output is maximum", "prices are zero"], "A", "Definition.", "Pareto"],
        ["EASY", "Walras' law implies that if n − 1 markets clear,", ["the nth market also clears", "the nth market has excess demand", "prices are zero", "money is neutral"], "A", "Sum of excess demand values is zero.", "General equilibrium"],
        ["MEDIUM", "The first fundamental theorem of welfare economics states that", ["competitive equilibria are Pareto-efficient", "any efficient allocation is equitable", "monopoly is efficient", "taxes are efficient"], "A", "Invisible hand.", "Welfare theorems"],
        ["MEDIUM", "Efficiency in exchange in an Edgeworth box requires", ["equal MRS for both consumers", "equal incomes", "equal endowments", "MRS = 0"], "A", "Contract curve.", "Edgeworth box"],
        ["HARD", "The second fundamental theorem requires redistribution through", ["lump-sum transfers", "distorting excise taxes", "price controls", "quotas"], "A", "Non-distortionary.", "Welfare theorems"],
        ["HARD", "Arrow's impossibility theorem shows that", ["no social welfare function satisfies all reasonable conditions simultaneously", "markets are always efficient", "utilitarianism is unique", "Pareto efficiency is impossible"], "A", "Aggregation of preferences.", "Social welfare"],
      ],
    },
  },
};
