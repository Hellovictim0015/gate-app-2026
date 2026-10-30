// ST · Convergence of Random Variables and Stochastic Processes topics: lessons and practice MCQs (original content).
// Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const ST_PROCESSES: Record<string, Record<string, TopicContent>> = {
  "Convergence of Random Variables": {
    "Modes of convergence: distribution, probability, almost sure and rth mean": {
      lesson: [
        { id: "tab", type: "table", caption: "Definitions", headers: ["Mode", "Meaning"], rows: [["In distribution (Xₙ →d X)", "Fₙ(x) → F(x) at every continuity point of F"], ["In probability (→p)", "P(|Xₙ − X| > ε) → 0 for every ε > 0"], ["Almost surely (→a.s.)", "P(Xₙ → X) = 1"], ["In rth mean (→Lʳ)", "E|Xₙ − X|ʳ → 0; r = 2 is mean-square convergence"]] },
        { id: "ex", type: "example", title: "Maximum of uniforms", question: "Mₙ = max of n i.i.d. U(0, 1). Show Mₙ →p 1 and find the limit law of n(1 − Mₙ).", steps: ["P(1 − Mₙ > ε) = (1 − ε)ⁿ → 0", "P(n(1 − Mₙ) > x) = (1 − x/n)ⁿ → e^(−x)"], answer: "Mₙ →p 1 and n(1 − Mₙ) →d Exp(1)" },
      ],
      mcqs: [
        ["EASY", "Convergence in distribution requires Fₙ(x) → F(x)", ["at continuity points of F", "at every x", "uniformly", "only at x = 0"], "A", "Definition.", "Distribution"],
        ["EASY", "Mean-square convergence is convergence in rth mean with r =", ["2", "1", "0", "∞"], "A", "E(Xₙ − X)² → 0.", "rth mean"],
        ["MEDIUM", "If Mₙ is the maximum of n i.i.d. U(0, 1), then Mₙ converges in probability to", ["1", "0", "1/2", "it does not converge"], "A", "(1 − ε)ⁿ → 0.", "Examples"],
        ["MEDIUM", "Xₙ = 1/n with probability 1 converges to 0", ["in all modes", "only in distribution", "only in probability", "in no mode"], "A", "Deterministic.", "Examples"],
        ["HARD", "For the maximum Mₙ of n uniforms, n(1 − Mₙ) converges in distribution to", ["Exp(1)", "U(0, 1)", "N(0, 1)", "0"], "A", "(1 − x/n)ⁿ → e^(−x).", "Examples"],
        ["HARD", "Xₙ = n with probability 1/n and 0 otherwise converges to 0 in probability but E[Xₙ] equals", ["1 for every n", "0", "1/n", "n"], "A", "No L¹ convergence.", "rth mean"],
      ],
    },
    "Relations among the modes of convergence": {
      lesson: [
        { id: "imp", type: "formula", label: "Implications", expression: "a.s. ⇒ in probability ⇒ in distribution;  Lʳ ⇒ Lˢ (r > s) ⇒ in probability" },
        { id: "conv", type: "table", caption: "Partial converses", headers: ["Condition", "Conclusion"], rows: [["Xₙ →d constant c", "Xₙ →p c"], ["Xₙ →p X", "Some subsequence converges a.s."], ["→p plus uniform integrability", "L¹ convergence"], ["Σ P(|Xₙ − X| > ε) < ∞ for all ε", "Almost sure convergence (Borel–Cantelli)"], ["Monotone sequence →p", "Almost sure convergence"]] },
        { id: "cex", type: "callout", variant: "note", body: "Counterexamples: independent Xₙ ~ Bernoulli(1/n) converge to 0 in probability and in L² but not almost surely (Σ1/n = ∞); Xₙ = n·1(U < 1/n) converges almost surely but not in L¹." },
      ],
      mcqs: [
        ["EASY", "Almost sure convergence implies convergence", ["in probability", "in L²", "in L¹", "nowhere"], "A", "Standard implication.", "Implications"],
        ["EASY", "Convergence in probability implies convergence", ["in distribution", "almost surely", "in mean square", "uniformly"], "A", "Standard implication.", "Implications"],
        ["MEDIUM", "Convergence in distribution to a constant implies", ["convergence in probability", "almost sure convergence", "L² convergence", "nothing more"], "A", "Partial converse.", "Converses"],
        ["MEDIUM", "Convergence in L² implies convergence", ["in L¹ and in probability", "almost surely", "in L³", "uniformly"], "A", "Lyapunov and Chebyshev.", "Implications"],
        ["HARD", "Independent Xₙ ~ Bernoulli(1/n) converge to 0", ["in probability but not almost surely", "almost surely", "in no sense", "only in distribution to 1"], "A", "Second Borel–Cantelli.", "Counterexamples"],
        ["HARD", "If Xₙ →p X, then", ["some subsequence converges almost surely", "Xₙ → X almost surely", "E[Xₙ] → E[X] always", "Xₙ → X in L²"], "A", "Riesz.", "Converses"],
      ],
    },
    "Slutsky's lemma and the continuous mapping theorem": {
      lesson: [
        { id: "sl", type: "formula", label: "Slutsky", expression: "Xₙ →d X, Yₙ →p c ⇒ Xₙ + Yₙ →d X + c;  XₙYₙ →d cX;  Xₙ/Yₙ →d X/c (c ≠ 0)" },
        { id: "cmt", type: "text", heading: "Continuous mapping and the delta method", body: "If g is continuous (on a set of probability one under X), Xₙ → X in distribution, probability or almost surely implies g(Xₙ) → g(X) in the same mode. The delta method: if √n(Tₙ − θ) →d N(0, σ²) and g′(θ) ≠ 0, then √n(g(Tₙ) − g(θ)) →d N(0, σ²g′(θ)²)." },
        { id: "use", type: "callout", variant: "tip", body: "Slutsky justifies replacing σ by the consistent S in √n(X̄ − μ)/S →d N(0, 1): the t-statistic is asymptotically normal for any population with finite variance." },
      ],
      mcqs: [
        ["EASY", "If Xₙ →d X and Yₙ →p 2, then XₙYₙ converges in distribution to", ["2X", "X", "X + 2", "X/2"], "A", "Slutsky.", "Slutsky"],
        ["EASY", "If Xₙ →p X and g is continuous, then g(Xₙ) →p", ["g(X)", "X", "0", "g(0)"], "A", "Continuous mapping.", "CMT"],
        ["MEDIUM", "If Zₙ →d N(0, 1), then Zₙ² →d", ["χ²₁", "N(0, 1)", "N(0, 2)", "Exp(2)"], "A", "Continuous mapping.", "CMT"],
        ["MEDIUM", "Replacing σ by S in √n(X̄ − μ)/σ keeps the N(0, 1) limit because of", ["Slutsky's lemma", "Jensen's inequality", "Borel–Cantelli", "Markov's inequality"], "A", "S →p σ.", "Slutsky"],
        ["HARD", "If √n(X̄ − μ) →d N(0, σ²) with μ ≠ 0, then √n(X̄² − μ²) →d", ["N(0, 4μ²σ²)", "N(0, σ²)", "N(0, 2μσ²)", "χ²₁"], "A", "Delta method, g′ = 2μ.", "Delta method"],
        ["HARD", "Slutsky's lemma requires the second sequence to converge", ["in probability to a constant", "in distribution to any variable", "almost surely to X", "in L¹ only"], "A", "Joint limit not needed.", "Slutsky"],
      ],
    },
    "Borel–Cantelli lemmas": {
      lesson: [
        { id: "f", type: "formula", label: "Lemmas", expression: "First: ΣP(Aₙ) < ∞ ⇒ P(Aₙ i.o.) = 0;  Second: Aₙ independent and ΣP(Aₙ) = ∞ ⇒ P(Aₙ i.o.) = 1" },
        { id: "use", type: "text", heading: "Uses", body: "'Aₙ infinitely often' is limsup Aₙ = ∩ₙ ∪_(k≥n) Aₖ. The first lemma needs no independence and proves almost sure convergence when Σ P(|Xₙ − X| > ε) < ∞. The second shows that for independent events the probability of infinitely many occurrences is 0 or 1 (a zero–one law)." },
        { id: "ex", type: "callout", variant: "note", body: "Independent Aₙ with P(Aₙ) = 1/n² occur only finitely often; with P(Aₙ) = 1/n they occur infinitely often almost surely." },
      ],
      mcqs: [
        ["EASY", "If ΣP(Aₙ) < ∞, then P(Aₙ infinitely often) equals", ["0", "1", "1/2", "cannot be determined"], "A", "First lemma.", "First lemma"],
        ["EASY", "The second Borel–Cantelli lemma requires the events to be", ["independent", "disjoint", "increasing", "equiprobable"], "A", "Hypothesis.", "Second lemma"],
        ["MEDIUM", "Independent events with P(Aₙ) = 1/n occur infinitely often with probability", ["1", "0", "1/2", "e⁻¹"], "A", "Harmonic series diverges.", "Second lemma"],
        ["MEDIUM", "Events with P(Aₙ) = 1/n² occur infinitely often with probability", ["0", "1", "π²/6", "1/2"], "A", "Convergent series.", "First lemma"],
        ["HARD", "limsup Aₙ equals", ["∩ₙ ∪_(k≥n) Aₖ", "∪ₙ ∩_(k≥n) Aₖ", "∪ Aₙ", "∩ Aₙ"], "A", "Infinitely often.", "Definitions"],
        ["HARD", "The first lemma is commonly used to prove", ["almost sure convergence", "convergence in distribution", "the CLT", "unbiasedness"], "A", "Summable tail probabilities.", "Uses"],
      ],
    },
    "Weak and strong laws of large numbers": {
      lesson: [
        { id: "f", type: "formula", label: "Laws", expression: "WLLN: X̄ₙ →p μ;  SLLN (Kolmogorov): i.i.d. with E|X| < ∞ ⇒ X̄ₙ →a.s. μ" },
        { id: "pf", type: "text", heading: "Conditions and proofs", body: "With finite variance, Chebyshev gives P(|X̄ − μ| > ε) ≤ σ²/(nε²) → 0. Khinchin's WLLN needs only a finite mean for i.i.d. variables. Kolmogorov's SLLN needs a finite mean (and fails without one: the Cauchy sample mean does not settle). The empirical CDF converges uniformly almost surely (Glivenko–Cantelli), and sample moments are consistent." },
      ],
      mcqs: [
        ["EASY", "The weak law of large numbers states that the sample mean converges", ["in probability to μ", "almost surely to 0", "in distribution to N(0, 1)", "to the median"], "A", "WLLN.", "WLLN"],
        ["EASY", "The SLLN for i.i.d. variables requires", ["a finite mean", "a finite fourth moment", "normality", "bounded variables"], "A", "Kolmogorov.", "SLLN"],
        ["MEDIUM", "The law of large numbers fails for the", ["Cauchy distribution", "exponential distribution", "binomial distribution", "uniform distribution"], "A", "No mean.", "Failure"],
        ["MEDIUM", "Using Chebyshev, with σ² = 4 and n = 100, P(|X̄ − μ| ≥ 1) is at most", ["0.04", "0.4", "0.004", "0.25"], "A", "4/(100 × 1).", "Chebyshev"],
        ["HARD", "Khinchin's WLLN for i.i.d. variables needs only", ["a finite mean", "a finite variance", "independence alone", "a symmetric distribution"], "A", "Weaker than Chebyshev's version.", "WLLN"],
        ["HARD", "The almost sure uniform convergence of the empirical CDF is the", ["Glivenko–Cantelli theorem", "Lindeberg theorem", "Slutsky lemma", "Cramér–Wold device"], "A", "Fundamental theorem of statistics.", "Applications"],
      ],
    },
  },

  "Stochastic Processes": {
    "Markov chains and transition probabilities": {
      lesson: [
        { id: "def", type: "text", heading: "Markov property", body: "A discrete-time Markov chain satisfies P(Xₙ₊₁ = j | Xₙ = i, past) = pᵢⱼ. The transition matrix P has non-negative entries with rows summing to 1 (stochastic). The distribution evolves as π⁽ⁿ⁾ = π⁽⁰⁾Pⁿ." },
        { id: "ck", type: "formula", label: "Chapman–Kolmogorov", expression: "P^(m+n) = P^m P^n;  pᵢⱼ⁽ⁿ⁾ = Σₖ pᵢₖ⁽ᵐ⁾ pₖⱼ⁽ⁿ⁻ᵐ⁾" },
        { id: "ex", type: "example", title: "Two-state chain", question: "P = [[0.9, 0.1], [0.5, 0.5]]. Starting in state 1, find P(X₂ = 1).", steps: ["p₁₁⁽²⁾ = 0.9 × 0.9 + 0.1 × 0.5", "= 0.81 + 0.05"], answer: "0.86" },
      ],
      mcqs: [
        ["EASY", "Each row of a transition matrix sums to", ["1", "0", "the number of states", "the eigenvalue"], "A", "Stochastic matrix.", "Transition matrix"],
        ["EASY", "The n-step transition matrix is", ["Pⁿ", "nP", "P + n", "P/n"], "A", "Chapman–Kolmogorov.", "n-step"],
        ["MEDIUM", "For P = [[0.9, 0.1], [0.5, 0.5]], p₁₁⁽²⁾ is", ["0.86", "0.81", "0.9", "0.5"], "A", "0.81 + 0.05.", "n-step"],
        ["MEDIUM", "The Markov property says the future depends on the past only through", ["the present state", "the initial state", "the whole history", "time"], "A", "Memorylessness.", "Definitions"],
        ["HARD", "A stochastic matrix always has eigenvalue", ["1", "0", "−1", "2"], "A", "P1 = 1.", "Spectral"],
        ["HARD", "For the chain above, P(X₂ = 2 | X₀ = 2) is", ["0.3", "0.25", "0.5", "0.05"], "A", "0.5 × 0.1 + 0.5 × 0.5.", "n-step"],
      ],
    },
    "Classification of states": {
      lesson: [
        { id: "tab", type: "table", caption: "Terms", headers: ["Term", "Meaning"], rows: [["Accessible / communicate", "i → j if pᵢⱼ⁽ⁿ⁾ > 0 for some n; classes of mutually communicating states"], ["Irreducible", "One communicating class"], ["Closed class / absorbing", "Cannot leave; absorbing state has pᵢᵢ = 1"], ["Recurrent / transient", "Return probability 1 / < 1; recurrent iff Σpᵢᵢ⁽ⁿ⁾ = ∞"], ["Positive / null recurrent", "Finite / infinite mean return time"], ["Period", "gcd{n : pᵢᵢ⁽ⁿ⁾ > 0}; aperiodic if 1"], ["Ergodic", "Positive recurrent and aperiodic"]] },
        { id: "facts", type: "text", heading: "Facts", body: "Recurrence, transience and period are class properties. A finite chain has at least one recurrent class and no null-recurrent states; in a finite irreducible chain all states are positive recurrent. Simple symmetric random walk on ℤ and ℤ² is null recurrent; on ℤ³ it is transient (Pólya). A self-loop pᵢᵢ > 0 makes an irreducible chain aperiodic." },
      ],
      mcqs: [
        ["EASY", "An absorbing state satisfies", ["pᵢᵢ = 1", "pᵢᵢ = 0", "pᵢⱼ = 1/2", "Σⱼpᵢⱼ = 0"], "A", "Never leaves.", "Absorbing"],
        ["EASY", "A chain with a single communicating class is", ["irreducible", "absorbing", "transient", "periodic"], "A", "Definition.", "Irreducibility"],
        ["MEDIUM", "In a finite irreducible Markov chain all states are", ["positive recurrent", "transient", "null recurrent", "absorbing"], "A", "Finite state space.", "Recurrence"],
        ["MEDIUM", "The chain 1 → 2 → 1 with probability 1 has period", ["2", "1", "0", "∞"], "A", "Returns at even times.", "Periodicity"],
        ["HARD", "Simple symmetric random walk on ℤ³ is", ["transient", "positive recurrent", "null recurrent", "absorbing"], "A", "Pólya.", "Recurrence"],
        ["HARD", "A state is recurrent if and only if", ["Σₙ pᵢᵢ⁽ⁿ⁾ diverges", "pᵢᵢ > 0", "Σₙ pᵢᵢ⁽ⁿ⁾ converges", "the period is 1"], "A", "Green's function criterion.", "Recurrence"],
      ],
    },
    "Limiting behaviour and stationary distributions": {
      lesson: [
        { id: "f", type: "formula", label: "Stationary distribution", expression: "π = πP, Σπⱼ = 1;  for an ergodic chain pᵢⱼ⁽ⁿ⁾ → πⱼ and πⱼ = 1/(mean return time to j)" },
        { id: "two", type: "formula", label: "Two-state chain P = [[1 − a, a], [b, 1 − b]]", expression: "π = (b/(a + b), a/(a + b))" },
        { id: "rev", type: "text", heading: "Uniqueness and reversibility", body: "An irreducible positive recurrent chain has a unique stationary distribution; for an aperiodic one, Pⁿ converges to a matrix with identical rows π. Detailed balance πᵢpᵢⱼ = πⱼpⱼᵢ is sufficient for stationarity (reversible chains, birth–death chains, MCMC). A doubly stochastic finite chain has uniform π." },
      ],
      mcqs: [
        ["EASY", "A stationary distribution satisfies", ["π = πP", "π = Pπ only", "πP = 0", "P = πI"], "A", "Left eigenvector.", "Stationarity"],
        ["EASY", "A doubly stochastic irreducible finite chain has stationary distribution", ["uniform", "degenerate", "geometric", "binomial"], "A", "Columns sum to 1.", "Special chains"],
        ["MEDIUM", "For P = [[0.9, 0.1], [0.5, 0.5]], π₁ is", ["5/6", "1/6", "0.9", "1/2"], "A", "b/(a + b) = 0.5/0.6.", "Two-state"],
        ["MEDIUM", "In the same chain, the mean return time to state 1 is", ["1.2", "6", "5/6", "2"], "A", "1/π₁.", "Return times"],
        ["HARD", "Detailed balance πᵢpᵢⱼ = πⱼpⱼᵢ is", ["sufficient for π to be stationary", "necessary for every stationary chain", "equivalent to periodicity", "only for absorbing chains"], "A", "Reversibility.", "Reversibility"],
        ["HARD", "For a periodic irreducible chain, Pⁿ", ["need not converge, though π exists", "always converges to π rows", "converges to 0", "is constant"], "A", "Oscillation; Cesàro averages converge.", "Limits"],
      ],
    },
    "Poisson process": {
      lesson: [
        { id: "def", type: "text", heading: "Definition", body: "A Poisson process with rate λ has N(0) = 0, independent and stationary increments, and N(t + s) − N(s) ~ Poisson(λt). Equivalently, inter-arrival times are i.i.d. Exp(λ), and the nth arrival time Sₙ ~ Gamma(n, λ)." },
        { id: "prop", type: "table", caption: "Properties", headers: ["Property", "Statement"], rows: [["Superposition", "Independent rates λ₁, λ₂ merge to rate λ₁ + λ₂"], ["Thinning", "Keep each event with probability p: rate λp, independent of the discarded stream"], ["Conditional arrivals", "Given N(t) = n, arrival times are ordered i.i.d. U(0, t)"], ["Mean and variance", "E N(t) = Var N(t) = λt"]] },
        { id: "ex", type: "example", title: "Arrivals", question: "Rate 3 per hour. Find P(no arrivals in 2 hours) and P(2 arrivals in 1 hour).", steps: ["e^(−6) ≈ 0.0025", "(3²/2!)e^(−3) ≈ 0.224"], answer: "≈ 0.0025 and 0.224" },
      ],
      mcqs: [
        ["EASY", "Inter-arrival times of a Poisson process are", ["independent exponentials", "uniform", "normal", "constant"], "A", "Equivalent definition.", "Inter-arrival"],
        ["EASY", "E[N(t)] for rate λ is", ["λt", "λ/t", "t/λ", "λ²t"], "A", "Poisson mean.", "Moments"],
        ["MEDIUM", "With rate 3 per hour, P(2 arrivals in an hour) is about", ["0.224", "0.149", "0.05", "0.5"], "A", "4.5e⁻³.", "Probabilities"],
        ["MEDIUM", "Merging independent Poisson processes of rates 2 and 5 gives rate", ["7", "10", "3.5", "5"], "A", "Superposition.", "Superposition"],
        ["HARD", "Given N(t) = 1, the arrival time is", ["U(0, t)", "Exp(λ)", "t/2 exactly", "Gamma(2, λ)"], "A", "Conditional uniformity.", "Conditional"],
        ["HARD", "The time of the 3rd arrival for rate 2 has mean", ["1.5", "6", "3", "2/3"], "A", "Gamma(3, 2): 3/2.", "Arrival times"],
      ],
    },
    "Birth-and-death processes": {
      lesson: [
        { id: "def", type: "text", heading: "Definition", body: "A continuous-time Markov chain on {0, 1, 2, …} that moves only to neighbours: from n, births at rate λₙ and deaths at rate μₙ (μ₀ = 0). The holding time in n is Exp(λₙ + μₙ)." },
        { id: "f", type: "formula", label: "Stationary distribution (detailed balance)", expression: "πₙ = π₀ Π_(k=1..n) λₖ₋₁/μₖ;  π₀ = [1 + Σₙ Π λₖ₋₁/μₖ]⁻¹ (exists if the sum is finite)" },
        { id: "mm1", type: "example", title: "M/M/1 queue", question: "λₙ = 2, μₙ = 3. Find π₀ and the mean number in system.", steps: ["ρ = λ/μ = 2/3, πₙ = (1 − ρ)ρⁿ", "π₀ = 1/3; L = ρ/(1 − ρ) = 2"], answer: "π₀ = 1/3, L = 2" },
      ],
      mcqs: [
        ["EASY", "A birth-and-death process changes state by", ["±1 at each transition", "any amount", "doubling", "only increases"], "A", "Nearest-neighbour.", "Definition"],
        ["EASY", "The time spent in state n is exponential with rate", ["λₙ + μₙ", "λₙ", "μₙ", "λₙμₙ"], "A", "Competing exponentials.", "Holding times"],
        ["MEDIUM", "For an M/M/1 queue with λ = 2, μ = 3, π₀ is", ["1/3", "2/3", "1/2", "0"], "A", "1 − ρ.", "M/M/1"],
        ["MEDIUM", "For the same queue, the mean number in the system is", ["2", "2/3", "3", "1"], "A", "ρ/(1 − ρ).", "M/M/1"],
        ["HARD", "An M/M/1 queue has a stationary distribution only if", ["λ < μ", "λ > μ", "λ = μ", "always"], "A", "Geometric sum converges.", "Stability"],
        ["HARD", "Stationary probabilities of birth–death chains satisfy", ["πₙλₙ = πₙ₊₁μₙ₊₁", "πₙ = πₙ₊₁", "πₙμₙ = πₙ₊₁λₙ₊₁", "πₙ = 1/n"], "A", "Detailed balance.", "Stationarity"],
      ],
    },
    "Pure-birth and pure-death processes": {
      lesson: [
        { id: "pb", type: "text", heading: "Pure birth", body: "Only upward jumps. Constant rate λ gives the Poisson process. The Yule (linear birth) process with λₙ = nλ starting from 1 has a geometric distribution: P(N(t) = n) = e^(−λt)(1 − e^(−λt))^(n−1), with mean e^(λt). Explosion (infinitely many births in finite time) happens iff Σ1/λₙ < ∞." },
        { id: "pd", type: "text", heading: "Pure death", body: "Only downward jumps. With linear death rate μₙ = nμ starting from N₀, each individual dies independently after Exp(μ), so N(t) ~ Bin(N₀, e^(−μt)) and E N(t) = N₀e^(−μt) (radioactive decay)." },
      ],
      mcqs: [
        ["EASY", "A pure-birth process with constant rate λ is the", ["Poisson process", "Yule process", "Brownian motion", "random walk"], "A", "Constant rate.", "Pure birth"],
        ["EASY", "In a pure-death process the state can only", ["decrease", "increase", "stay fixed", "double"], "A", "Definition.", "Pure death"],
        ["MEDIUM", "A Yule process with rate λ starting from 1 has mean population at time t", ["e^(λt)", "λt", "1 + λt", "e^(−λt)"], "A", "Exponential growth.", "Yule"],
        ["MEDIUM", "In a linear pure-death process from N₀, N(t) follows", ["Bin(N₀, e^(−μt))", "Poisson(N₀μt)", "Geometric", "N(N₀, μt)"], "A", "Independent lifetimes.", "Pure death"],
        ["HARD", "A pure-birth process explodes in finite time iff", ["Σ1/λₙ < ∞", "Σλₙ < ∞", "λₙ is constant", "λₙ → 0"], "A", "Sum of mean holding times.", "Explosion"],
        ["HARD", "The Yule process population at time t (from 1) is", ["geometric with success probability e^(−λt)", "Poisson with mean λt", "binomial", "uniform"], "A", "Standard result.", "Yule"],
      ],
    },
    "Brownian motion": {
      lesson: [
        { id: "def", type: "text", heading: "Standard Brownian motion", body: "W(0) = 0; independent, stationary Gaussian increments W(t) − W(s) ~ N(0, t − s); continuous paths. Cov(W(s), W(t)) = min(s, t). Paths are nowhere differentiable and have infinite variation but quadratic variation t. It is the scaling limit of random walks (Donsker)." },
        { id: "prop", type: "table", caption: "Properties", headers: ["Property", "Statement"], rows: [["Scaling", "c^(−1/2)W(ct) is Brownian motion"], ["Martingales", "W(t), W(t)² − t, exp(θW − θ²t/2)"], ["Reflection principle", "P(max_(s≤t) W(s) ≥ a) = 2P(W(t) ≥ a)"], ["Brownian bridge", "W(t) − tW(1) on [0, 1]"], ["Drift", "X(t) = μt + σW(t)"]] },
      ],
      mcqs: [
        ["EASY", "W(t) for standard Brownian motion is distributed as", ["N(0, t)", "N(0, 1)", "N(t, t)", "Poisson(t)"], "A", "Gaussian increments.", "Definition"],
        ["EASY", "Brownian motion paths are", ["continuous but nowhere differentiable", "differentiable", "step functions", "monotone"], "A", "Rough paths.", "Paths"],
        ["MEDIUM", "Cov(W(2), W(5)) equals", ["2", "5", "3", "10"], "A", "min(s, t).", "Covariance"],
        ["MEDIUM", "Var(W(3) − W(1)) is", ["2", "4", "3", "1"], "A", "t − s.", "Increments"],
        ["HARD", "By the reflection principle, P(max_(s≤1) W(s) ≥ 1) is about", ["0.317", "0.159", "0.5", "0.683"], "A", "2(1 − Φ(1)).", "Reflection"],
        ["HARD", "Which process is a martingale for standard Brownian motion?", ["W(t)² − t", "W(t)²", "W(t) + t", "e^(W(t))"], "A", "Compensated square.", "Martingales"],
      ],
    },
  },
};
