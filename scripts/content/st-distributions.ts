// ST · Standard Univariate Distributions and Joint Distributions topics: lessons and practice MCQs (original content).
// Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const ST_DISTRIBUTIONS: Record<string, Record<string, TopicContent>> = {
  "Standard Univariate Distributions": {
    "Bernoulli and binomial distributions": {
      lesson: [
        { id: "f", type: "formula", label: "Binomial(n, p)", expression: "P(X = k) = C(n, k) pᵏ (1 − p)^(n−k);  E = np;  Var = np(1 − p);  Bernoulli is n = 1" },
        { id: "prop", type: "text", heading: "Properties", body: "X counts successes in n independent trials with constant p. Independent binomials with the same p add: Bin(m, p) + Bin(n, p) = Bin(m + n, p). The mode is ⌊(n + 1)p⌋. For large n and small p with np = λ, Bin(n, p) ≈ Poisson(λ); for large np(1 − p), it is approximately normal (use a continuity correction)." },
        { id: "ex", type: "example", title: "Coin tosses", question: "Five fair coins are tossed. Find P(exactly 2 heads).", steps: ["C(5, 2) = 10", "10 × (1/2)⁵ = 10/32"], answer: "0.3125" },
      ],
      mcqs: [
        ["EASY", "The variance of Bin(n, p) is", ["np(1 − p)", "np", "n²p", "p(1 − p)"], "A", "Sum of Bernoulli variances.", "Moments"],
        ["EASY", "P(exactly 2 heads in 5 fair tosses) is", ["0.3125", "0.25", "0.5", "0.1"], "A", "10/32.", "Probabilities"],
        ["MEDIUM", "Bin(10, 0.3) + Bin(5, 0.3) (independent) is", ["Bin(15, 0.3)", "Bin(15, 0.6)", "Bin(10, 0.6)", "not binomial"], "A", "Same p.", "Additivity"],
        ["MEDIUM", "For Bin(n, p), variance is maximised at p =", ["1/2", "0", "1", "1/n"], "A", "p(1 − p).", "Moments"],
        ["HARD", "The mode of Bin(10, 0.35) is", ["3", "4", "3.5", "2"], "A", "⌊11 × 0.35⌋ = 3.", "Mode"],
        ["HARD", "If X ~ Bin(n, p) has mean 4 and variance 3, then n is", ["16", "12", "8", "4"], "A", "1 − p = 3/4, p = 1/4.", "Moments"],
      ],
    },
    "Geometric and negative binomial distributions": {
      lesson: [
        { id: "geo", type: "formula", label: "Geometric (failures before the first success)", expression: "P(X = k) = (1 − p)ᵏ p, k = 0, 1, …;  E = q/p;  Var = q/p²  (trials version: E = 1/p)" },
        { id: "nb", type: "formula", label: "Negative binomial (failures before the rth success)", expression: "P(X = k) = C(k + r − 1, k) pʳ qᵏ;  E = rq/p;  Var = rq/p²" },
        { id: "mem", type: "callout", variant: "note", body: "The geometric is the only discrete memoryless distribution: P(X ≥ m + n | X ≥ m) = P(X ≥ n). A negative binomial is a sum of r independent geometrics; it is over-dispersed (variance > mean), unlike the Poisson." },
      ],
      mcqs: [
        ["EASY", "The expected number of trials to the first success with p = 0.2 is", ["5", "4", "0.2", "20"], "A", "1/p.", "Geometric"],
        ["EASY", "The only memoryless discrete distribution is the", ["geometric", "Poisson", "binomial", "hypergeometric"], "A", "Discrete exponential.", "Memorylessness"],
        ["MEDIUM", "A negative binomial with r = 3 is a sum of", ["3 independent geometrics", "3 Poissons", "3 Bernoullis", "3 exponentials"], "A", "Waiting times.", "Negative binomial"],
        ["MEDIUM", "The variance of the number of trials to the first success (p = 0.2) is", ["20", "5", "4", "16"], "A", "q/p² = 0.8/0.04.", "Geometric"],
        ["HARD", "Failures before the 3rd success with p = 0.5 have mean and variance", ["3 and 6", "6 and 3", "3 and 3", "6 and 12"], "A", "rq/p and rq/p².", "Negative binomial"],
        ["HARD", "Compared with a Poisson of equal mean, the negative binomial has", ["larger variance", "smaller variance", "equal variance", "no variance"], "A", "Over-dispersion.", "Negative binomial"],
      ],
    },
    "Hypergeometric and discrete uniform distributions": {
      lesson: [
        { id: "hg", type: "formula", label: "Hypergeometric (n draws without replacement, K successes among N)", expression: "P(X = k) = C(K, k)C(N − K, n − k)/C(N, n);  E = nK/N;  Var = n(K/N)(1 − K/N)(N − n)/(N − 1)" },
        { id: "fpc", type: "text", heading: "Finite population correction", body: "The factor (N − n)/(N − 1) shrinks the binomial variance because draws are without replacement. As N → ∞ with K/N = p fixed, the hypergeometric tends to Bin(n, p)." },
        { id: "du", type: "formula", label: "Discrete uniform on {1, …, n}", expression: "P = 1/n;  E = (n + 1)/2;  Var = (n² − 1)/12" },
      ],
      mcqs: [
        ["EASY", "Sampling without replacement from a finite population leads to the", ["hypergeometric distribution", "binomial distribution", "Poisson distribution", "geometric distribution"], "A", "Dependence between draws.", "Hypergeometric"],
        ["EASY", "The mean of the discrete uniform on {1, …, n} is", ["(n + 1)/2", "n/2", "n", "(n − 1)/2"], "A", "Average of 1 and n.", "Discrete uniform"],
        ["MEDIUM", "From 10 items with 4 defective, draw 3. P(exactly 2 defective) is", ["0.3", "0.5", "0.2", "0.4"], "A", "C(4,2)C(6,1)/C(10,3) = 36/120.", "Hypergeometric"],
        ["MEDIUM", "The variance of a fair die (uniform on 1–6) is", ["35/12", "3.5", "5/2", "6"], "A", "(36 − 1)/12.", "Discrete uniform"],
        ["HARD", "Drawing 5 from N = 10 with K = 4 successes gives variance", ["2/3", "1.2", "2", "0.24"], "A", "5 × 0.4 × 0.6 × 5/9.", "Hypergeometric"],
        ["HARD", "As N → ∞ with K/N fixed, the hypergeometric tends to the", ["binomial", "Poisson", "normal always", "geometric"], "A", "Replacement irrelevant.", "Limits"],
      ],
    },
    "Poisson distribution": {
      lesson: [
        { id: "f", type: "formula", label: "Poisson(λ)", expression: "P(X = k) = e^(−λ) λᵏ/k!;  E = Var = λ;  P(X = k + 1)/P(X = k) = λ/(k + 1)" },
        { id: "prop", type: "text", heading: "Properties", body: "The Poisson counts rare events in a fixed interval and is the limit of Bin(n, p) with np = λ. Independent Poissons add; thinning a Poisson(λ) count, keeping each event with probability p, gives Poisson(λp); given X + Y = n, X ~ Bin(n, λ₁/(λ₁ + λ₂))." },
        { id: "ex", type: "example", title: "Calls at a desk", question: "Calls arrive at 2 per minute. Find P(at most one call in a minute).", steps: ["P(0) = e⁻² = 0.135", "P(1) = 2e⁻² = 0.271"], answer: "3e⁻² ≈ 0.406" },
      ],
      mcqs: [
        ["EASY", "The mean and variance of Poisson(λ) are", ["both λ", "λ and λ²", "λ and √λ", "1/λ and 1/λ²"], "A", "Equidispersion.", "Moments"],
        ["EASY", "For Poisson(2), P(X = 0) is about", ["0.135", "0.271", "0.5", "0.368"], "A", "e⁻².", "Probabilities"],
        ["MEDIUM", "For Poisson(2), P(X ≤ 1) is about", ["0.406", "0.135", "0.271", "0.594"], "A", "3e⁻².", "Probabilities"],
        ["MEDIUM", "For Poisson(3), P(X = 2) is about", ["0.224", "0.149", "0.050", "0.5"], "A", "4.5e⁻³.", "Probabilities"],
        ["HARD", "If X ~ Poisson(λ₁) and Y ~ Poisson(λ₂) independent, X given X + Y = n is", ["Bin(n, λ₁/(λ₁ + λ₂))", "Poisson(λ₁)", "uniform", "geometric"], "A", "Conditioning.", "Properties"],
        ["HARD", "If P(X = 1) = P(X = 2) for a Poisson variable, λ is", ["2", "1", "0.5", "4"], "A", "λ = λ²/2.", "Properties"],
      ],
    },
    "Continuous uniform and exponential distributions": {
      lesson: [
        { id: "u", type: "formula", label: "U(a, b)", expression: "f = 1/(b − a);  E = (a + b)/2;  Var = (b − a)²/12" },
        { id: "e", type: "formula", label: "Exp(λ)", expression: "f = λe^(−λx), x > 0;  F = 1 − e^(−λx);  E = 1/λ;  Var = 1/λ²;  M(t) = λ/(λ − t)" },
        { id: "prop", type: "text", heading: "Exponential properties", body: "Memoryless: P(X > s + t | X > s) = P(X > t), the only continuous distribution with this property, and with a constant hazard rate λ. The minimum of independent Exp(λᵢ) is Exp(Σλᵢ), and P(Xᵢ is the minimum) = λᵢ/Σλ. Inter-arrival times of a Poisson process are exponential." },
      ],
      mcqs: [
        ["EASY", "The variance of U(0, 1) is", ["1/12", "1/2", "1/4", "1/3"], "A", "(b − a)²/12.", "Uniform"],
        ["EASY", "The mean of Exp(λ) is", ["1/λ", "λ", "1/λ²", "ln 2/λ"], "A", "Standard.", "Exponential"],
        ["MEDIUM", "The minimum of independent Exp(1) and Exp(2) is", ["Exp(3)", "Exp(1.5)", "Exp(2)", "Gamma(2, 3)"], "A", "Rates add.", "Minimum"],
        ["MEDIUM", "The exponential distribution has a hazard rate that is", ["constant", "increasing", "decreasing", "zero"], "A", "Memorylessness.", "Hazard"],
        ["HARD", "A bulb with Exp(mean 1000 h) life has worked 500 h. P(it lasts another 1000 h) is", ["e⁻¹", "e^(−1.5)", "e^(−0.5)", "1/2"], "A", "Memoryless.", "Memorylessness"],
        ["HARD", "For independent Exp(1) and Exp(2), P(the Exp(2) variable is smaller) is", ["2/3", "1/3", "1/2", "3/4"], "A", "λᵢ/Σλ.", "Minimum"],
      ],
    },
    "Gamma distribution": {
      lesson: [
        { id: "f", type: "formula", label: "Gamma(α, λ) (shape α, rate λ)", expression: "f = λ^α x^(α−1) e^(−λx)/Γ(α);  E = α/λ;  Var = α/λ²;  M(t) = (1 − t/λ)^(−α)" },
        { id: "gf", type: "text", heading: "Gamma function and special cases", body: "Γ(α) = ∫₀^∞ x^(α−1)e^(−x) dx, Γ(n) = (n − 1)!, Γ(1/2) = √π, Γ(α + 1) = αΓ(α). Gamma(1, λ) is Exp(λ); Gamma(n, λ) (Erlang) is the sum of n independent Exp(λ); Gamma(k/2, 1/2) is χ²ₖ. Independent gammas with a common rate add their shapes." },
      ],
      mcqs: [
        ["EASY", "Γ(5) equals", ["24", "120", "5", "16"], "A", "4!.", "Gamma function"],
        ["EASY", "Gamma(1, λ) is the", ["exponential distribution", "normal distribution", "uniform distribution", "chi-square with 1 df"], "A", "α = 1.", "Special cases"],
        ["MEDIUM", "Γ(1/2) equals", ["√π", "π", "1/2", "1"], "A", "Gaussian integral.", "Gamma function"],
        ["MEDIUM", "The sum of 4 independent Exp(2) variables is", ["Gamma(4, 2)", "Exp(8)", "Gamma(2, 4)", "Poisson(8)"], "A", "Erlang.", "Sums"],
        ["HARD", "χ² with k degrees of freedom is Gamma with shape and rate", ["k/2 and 1/2", "k and 1", "1/2 and k/2", "k and 2"], "A", "Mean k, variance 2k.", "Special cases"],
        ["HARD", "Gamma(3, 2) has mean and variance", ["1.5 and 0.75", "6 and 12", "1.5 and 3", "3 and 2"], "A", "α/λ and α/λ².", "Moments"],
      ],
    },
    "Beta distributions of the first and second kinds": {
      lesson: [
        { id: "b1", type: "formula", label: "Beta of the first kind, Beta(α, β) on (0, 1)", expression: "f = x^(α−1)(1 − x)^(β−1)/B(α, β);  E = α/(α + β);  Var = αβ/[(α + β)²(α + β + 1)];  B(α, β) = Γ(α)Γ(β)/Γ(α + β)" },
        { id: "b2", type: "formula", label: "Beta of the second kind on (0, ∞)", expression: "f = x^(α−1)/[B(α, β)(1 + x)^(α+β)];  E = α/(β − 1) for β > 1" },
        { id: "rel", type: "text", heading: "Relations", body: "If X ~ Gamma(α, λ) and Y ~ Gamma(β, λ) are independent, X/(X + Y) ~ Beta₁(α, β) and X/Y ~ Beta₂(α, β). U(0, 1) is Beta(1, 1). The kth order statistic of n uniforms is Beta(k, n − k + 1). If X ~ Beta₁, X/(1 − X) ~ Beta₂; an F variable is a scaled beta of the second kind." },
      ],
      mcqs: [
        ["EASY", "Beta(1, 1) is the", ["uniform distribution on (0, 1)", "exponential distribution", "normal distribution", "Cauchy distribution"], "A", "Constant density.", "Special cases"],
        ["EASY", "The mean of Beta(2, 3) is", ["0.4", "0.6", "2/3", "0.5"], "A", "α/(α + β).", "Moments"],
        ["MEDIUM", "The variance of Beta(2, 3) is", ["0.04", "0.24", "0.4", "0.1"], "A", "6/(25 × 6).", "Moments"],
        ["MEDIUM", "If X, Y are independent Gamma(α, λ) and Gamma(β, λ), X/(X + Y) follows", ["Beta(α, β) of the first kind", "Gamma(α + β, λ)", "F distribution", "Beta of the second kind"], "A", "Standard relation.", "Relations"],
        ["HARD", "The beta distribution of the second kind with α = 3, β = 4 has mean", ["1", "3/7", "3/4", "3"], "A", "α/(β − 1).", "Second kind"],
        ["HARD", "The kth smallest of n i.i.d. U(0, 1) variables follows", ["Beta(k, n − k + 1)", "Beta(k, n)", "Gamma(k, n)", "U(0, k/n)"], "A", "Order statistic density.", "Relations"],
      ],
    },
    "Weibull distribution": {
      lesson: [
        { id: "f", type: "formula", label: "Weibull (shape k, scale λ)", expression: "F(x) = 1 − exp[−(x/λ)ᵏ];  hazard h(x) = (k/λ)(x/λ)^(k−1);  E = λΓ(1 + 1/k)" },
        { id: "use", type: "text", heading: "Reliability modelling", body: "k < 1 gives a decreasing hazard (infant mortality), k = 1 the exponential (constant hazard) and k > 1 an increasing hazard (wear-out); k = 2 is the Rayleigh distribution. If X ~ Exp(1), λX^(1/k) is Weibull, and the minimum of independent Weibulls with a common shape is again Weibull." },
      ],
      mcqs: [
        ["EASY", "A Weibull with shape k = 1 is", ["exponential", "normal", "uniform", "gamma with α = 2"], "A", "Constant hazard.", "Special cases"],
        ["EASY", "A Weibull with k > 1 has a hazard rate that is", ["increasing", "decreasing", "constant", "zero"], "A", "Wear-out.", "Hazard"],
        ["MEDIUM", "The Weibull with k = 2 is also called the", ["Rayleigh distribution", "Cauchy distribution", "Laplace distribution", "Pareto distribution"], "A", "Special case.", "Special cases"],
        ["MEDIUM", "Infant-mortality failures are modelled by Weibull shape", ["k < 1", "k = 1", "k = 2", "k > 3"], "A", "Decreasing hazard.", "Reliability"],
        ["HARD", "The mean of a Weibull with k = 2 and λ = 1 is about", ["0.886", "1", "0.5", "1.77"], "A", "Γ(1.5) = √π/2.", "Moments"],
        ["HARD", "If X ~ Exp(1), then X^(1/k) follows", ["Weibull with shape k and scale 1", "Gamma(k, 1)", "Exp(k)", "Beta(1, k)"], "A", "P(X^(1/k) > x) = e^(−xᵏ).", "Relations"],
      ],
    },
    "Normal distribution": {
      lesson: [
        { id: "f", type: "formula", label: "N(μ, σ²)", expression: "f = (1/(σ√(2π))) exp[−(x − μ)²/(2σ²)];  Z = (X − μ)/σ ~ N(0, 1);  M(t) = exp(μt + σ²t²/2)" },
        { id: "tab", type: "table", caption: "Standard normal values", headers: ["Quantity", "Value"], rows: [["P(|Z| < 1)", "0.6827"], ["P(|Z| < 2)", "0.9545"], ["P(|Z| < 3)", "0.9973"], ["Φ(1)", "0.8413"], ["z₀.₀₂₅ (two-sided 95%)", "1.96"], ["z₀.₀₅", "1.645"]] },
        { id: "prop", type: "text", heading: "Properties", body: "Linear combinations of independent normals are normal. The normal is symmetric (all odd central moments zero), has kurtosis 3 and maximises entropy for given variance. For a normal sample, X̄ and S² are independent, and (n − 1)S²/σ² ~ χ²ₙ₋₁." },
      ],
      mcqs: [
        ["EASY", "About what fraction of a normal population lies within 1σ of the mean?", ["68%", "95%", "99.7%", "50%"], "A", "Empirical rule.", "Values"],
        ["EASY", "Φ(1) is about", ["0.8413", "0.6827", "0.9772", "0.5"], "A", "Table.", "Values"],
        ["MEDIUM", "If X ~ N(10, 4) and Y ~ N(5, 9) independent, X − Y follows", ["N(5, 13)", "N(5, 5)", "N(15, 13)", "N(5, −5)"], "A", "Variances add.", "Linear combinations"],
        ["MEDIUM", "For X ~ N(50, 25), P(X > 60) is about", ["0.023", "0.159", "0.05", "0.0013"], "A", "Z = 2.", "Standardising"],
        ["HARD", "The kurtosis (fourth standardised moment) of a normal distribution is", ["3", "0", "1", "6"], "A", "Excess kurtosis 0.", "Moments"],
        ["HARD", "For a normal sample, X̄ and S² are", ["independent", "perfectly correlated", "identically distributed", "always equal"], "A", "Characterises normality.", "Sampling"],
      ],
    },
    "Double exponential (Laplace) and Cauchy distributions": {
      lesson: [
        { id: "lap", type: "formula", label: "Laplace(μ, b)", expression: "f = (1/(2b)) exp(−|x − μ|/b);  E = μ;  Var = 2b²;  difference of two i.i.d. exponentials" },
        { id: "cau", type: "formula", label: "Cauchy(x₀, γ)", expression: "f = 1/{πγ[1 + ((x − x₀)/γ)²]};  F = 1/2 + (1/π) arctan((x − x₀)/γ)" },
        { id: "prop", type: "text", heading: "Heavy tails", body: "The Cauchy has no mean or variance; its median is x₀ and its quartiles x₀ ± γ. The mean of n i.i.d. standard Cauchy variables is again standard Cauchy, so the law of large numbers fails. The ratio of two independent standard normals and the t₁ distribution are standard Cauchy. The sample median, not the mean, estimates the Laplace and Cauchy centre well; the Laplace MLE of μ is the sample median." },
      ],
      mcqs: [
        ["EASY", "The standard Cauchy distribution has", ["no finite mean", "mean 0", "variance 1", "an MGF"], "A", "Heavy tails.", "Cauchy"],
        ["EASY", "The ratio of two independent N(0, 1) variables is", ["standard Cauchy", "N(0, 1)", "F₁,₁ only", "uniform"], "A", "Classical result.", "Cauchy"],
        ["MEDIUM", "The variance of a Laplace distribution with scale b = 2 is", ["8", "4", "2", "16"], "A", "2b².", "Laplace"],
        ["MEDIUM", "The mean of n i.i.d. standard Cauchy variables is", ["standard Cauchy", "approximately normal", "degenerate at 0", "Cauchy with scale 1/n"], "A", "Stable law.", "Cauchy"],
        ["HARD", "The MLE of the location of a Laplace distribution is the", ["sample median", "sample mean", "midrange", "sample mode"], "A", "Minimises Σ|xᵢ − μ|.", "Laplace"],
        ["HARD", "For a standard Cauchy, P(|X| < 1) equals", ["1/2", "1/4", "0.68", "1/π"], "A", "(2/π) arctan 1.", "Cauchy"],
      ],
    },
  },

  "Joint Distributions": {
    "Joint distribution, mass and density functions": {
      lesson: [
        { id: "def", type: "text", heading: "Joint CDF", body: "F(x, y) = P(X ≤ x, Y ≤ y) is non-decreasing in each argument, right-continuous, tends to 0 as either argument → −∞ and to 1 as both → ∞. Rectangle probabilities: P(a < X ≤ b, c < Y ≤ d) = F(b, d) − F(a, d) − F(b, c) + F(a, c) ≥ 0." },
        { id: "pdf", type: "formula", label: "Joint pmf / pdf", expression: "p(x, y) ≥ 0, ΣΣp = 1;  f(x, y) = ∂²F/∂x∂y ≥ 0, ∬f = 1;  P((X, Y) ∈ A) = ∬_A f dx dy" },
        { id: "ex", type: "example", title: "Normalising constant", question: "f(x, y) = c(x + y) on the unit square. Find c and P(X < Y).", steps: ["∬(x + y) = 1/2 + 1/2 = 1, so c = 1", "By symmetry P(X < Y) = 1/2"], answer: "c = 1, P = 1/2" },
      ],
      mcqs: [
        ["EASY", "A joint density must integrate over the plane to", ["1", "0", "the mean", "∞"], "A", "Total probability.", "Definitions"],
        ["EASY", "The joint density is obtained from the joint CDF by", ["∂²F/∂x∂y", "∂F/∂x", "F(x, y)²", "∫F"], "A", "Mixed partial.", "Definitions"],
        ["MEDIUM", "For f(x, y) = c(x + y) on the unit square, c equals", ["1", "2", "1/2", "4"], "A", "Integral is 1.", "Normalisation"],
        ["MEDIUM", "For f(x, y) = 2 on 0 < y < x < 1, P(X < 1/2) is", ["1/4", "1/2", "1/8", "3/4"], "A", "Triangle area × 2.", "Probabilities"],
        ["HARD", "For f(x, y) = 6xy² on the unit square, P(X < Y) equals", ["0.6", "0.5", "0.4", "0.75"], "A", "∫₀¹ 3y⁴ dy = 3/5.", "Probabilities"],
        ["HARD", "P(a < X ≤ b, c < Y ≤ d) in terms of F is", ["F(b,d) − F(a,d) − F(b,c) + F(a,c)", "F(b,d) − F(a,c)", "F(b,d)F(a,c)", "F(b,c) − F(a,d)"], "A", "Inclusion–exclusion.", "CDF"],
      ],
    },
    "Marginal and conditional distributions": {
      lesson: [
        { id: "f", type: "formula", label: "Marginals and conditionals", expression: "f_X(x) = ∫ f(x, y) dy;  f_(Y|X)(y | x) = f(x, y)/f_X(x);  f(x, y) = f_X(x) f_(Y|X)(y | x)" },
        { id: "ex", type: "example", title: "Triangular support", question: "f(x, y) = 2 on 0 < y < x < 1. Find f_X and f_(Y|X).", steps: ["f_X(x) = ∫₀ˣ 2 dy = 2x, 0 < x < 1", "f_(Y|X)(y | x) = 2/(2x) = 1/x on (0, x)"], answer: "X has density 2x; Y | X = x ~ U(0, x)" },
        { id: "note", type: "callout", variant: "note", body: "Marginals do not determine the joint distribution (copulas describe the dependence). Bayes' rule for densities: f(x | y) = f(y | x)f_X(x)/f_Y(y)." },
      ],
      mcqs: [
        ["EASY", "The marginal density of X is obtained by", ["integrating the joint density over y", "differentiating in y", "setting y = 0", "multiplying by f_Y"], "A", "Sum/integrate out.", "Marginals"],
        ["EASY", "f_(Y|X)(y | x) equals", ["f(x, y)/f_X(x)", "f(x, y)f_X(x)", "f_X(x)/f(x, y)", "f_Y(y)"], "A", "Definition.", "Conditionals"],
        ["MEDIUM", "For f(x, y) = 2 on 0 < y < x < 1, the marginal of X is", ["2x", "2(1 − x)", "1", "x"], "A", "∫₀ˣ 2 dy.", "Marginals"],
        ["MEDIUM", "In the same example, Y given X = x is", ["U(0, x)", "U(x, 1)", "Exp(x)", "degenerate"], "A", "Constant 1/x.", "Conditionals"],
        ["HARD", "In the same example, the marginal of Y is", ["2(1 − y)", "2y", "1", "y"], "A", "∫_y¹ 2 dx.", "Marginals"],
        ["HARD", "Knowing both marginal distributions", ["does not determine the joint distribution", "always determines it", "implies independence", "implies zero correlation"], "A", "Dependence structure missing.", "Concepts"],
      ],
    },
    "Product moments, covariance and correlation coefficient": {
      lesson: [
        { id: "f", type: "formula", label: "Definitions", expression: "μ′ᵣₛ = E[XʳYˢ];  Cov(X, Y) = E[XY] − E[X]E[Y];  ρ = Cov(X, Y)/(σ_X σ_Y), −1 ≤ ρ ≤ 1" },
        { id: "prop", type: "table", caption: "Properties", headers: ["Property", "Statement"], rows: [["Bilinearity", "Cov(aX + b, cY + d) = ac Cov(X, Y)"], ["Invariance", "ρ unchanged by positive linear rescaling; sign flips if one scale factor is negative"], ["Extremes", "|ρ| = 1 iff Y = a + bX almost surely"], ["Independence", "Independent ⇒ ρ = 0, but not conversely (X ~ N(0,1), Y = X²)"], ["Variance of sum", "Var(ΣaᵢXᵢ) = ΣΣaᵢaⱼCov(Xᵢ, Xⱼ)"]] },
      ],
      mcqs: [
        ["EASY", "Cov(X, Y) equals", ["E[XY] − E[X]E[Y]", "E[XY]", "E[X]E[Y]", "Var X + Var Y"], "A", "Definition.", "Covariance"],
        ["EASY", "The correlation coefficient always lies in", ["[−1, 1]", "[0, 1]", "[0, ∞)", "(−∞, ∞)"], "A", "Cauchy–Schwarz.", "Correlation"],
        ["MEDIUM", "If X ~ N(0, 1) and Y = X², Cov(X, Y) is", ["0", "1", "2", "−1"], "A", "E[X³] = 0, yet dependent.", "Independence"],
        ["MEDIUM", "If ρ(X, Y) = 0.5, ρ(2X + 3, −Y) equals", ["−0.5", "0.5", "−1", "1"], "A", "One negative scale.", "Invariance"],
        ["HARD", "Var X = 4, Var Y = 9, ρ = 0.5. Var(X + Y) is", ["19", "13", "7", "25"], "A", "4 + 9 + 2 × 3.", "Variance of sum"],
        ["HARD", "|ρ| = 1 if and only if", ["Y is a linear function of X almost surely", "X and Y are independent", "X = Y always", "both are normal"], "A", "Equality in Cauchy–Schwarz.", "Correlation"],
      ],
    },
    "Joint moment generating functions": {
      lesson: [
        { id: "f", type: "formula", label: "Joint MGF", expression: "M(t₁, t₂) = E[e^(t₁X + t₂Y)];  E[XʳYˢ] = ∂^(r+s)M/∂t₁ʳ∂t₂ˢ at 0;  M_X(t) = M(t, 0)" },
        { id: "ind", type: "text", heading: "Independence and identification", body: "X and Y are independent if and only if M(t₁, t₂) = M_X(t₁)M_Y(t₂) near the origin. The joint MGF of a bivariate normal is exp(tᵀμ + tᵀΣt/2), which shows linear combinations are normal. The cumulant function ln M gives covariance as ∂²/∂t₁∂t₂ at 0." },
      ],
      mcqs: [
        ["EASY", "The marginal MGF of X is", ["M(t, 0)", "M(0, t)", "M(t, t)", "M(1, 1)"], "A", "Set t₂ = 0.", "Marginals"],
        ["EASY", "X, Y are independent iff the joint MGF", ["factorises into the marginal MGFs", "equals 1", "is symmetric", "is linear"], "A", "Uniqueness.", "Independence"],
        ["MEDIUM", "E[XY] is obtained as", ["∂²M/∂t₁∂t₂ at (0, 0)", "∂M/∂t₁ at 0", "M(1, 1)", "∂²M/∂t₁² at 0"], "A", "Mixed derivative.", "Moments"],
        ["MEDIUM", "If M(t₁, t₂) = exp(t₁² + t₂²), then X and Y are", ["independent N(0, 2)", "independent N(0, 1)", "correlated", "Poisson"], "A", "σ²/2 = 1.", "Identification"],
        ["HARD", "For M = exp[(t₁² + 2ρt₁t₂ + t₂²)/2], Cov(X, Y) is", ["ρ", "2ρ", "1", "0"], "A", "Bivariate standard normal.", "Bivariate normal"],
        ["HARD", "Cov(X, Y) equals the mixed second derivative at 0 of", ["ln M(t₁, t₂)", "M(t₁, t₂)", "M(t₁, 0)", "1/M"], "A", "Cumulant generating function.", "Cumulants"],
      ],
    },
    "Independence of random variables": {
      lesson: [
        { id: "def", type: "text", heading: "Definitions", body: "X and Y are independent if F(x, y) = F_X(x)F_Y(y) for all x, y, equivalently the joint pmf/pdf factorises. For densities it suffices that f(x, y) = g(x)h(y) on a product (rectangular) support. A non-rectangular support, such as 0 < y < x < 1, rules out independence." },
        { id: "cons", type: "table", caption: "Consequences", headers: ["Result", "Detail"], rows: [["Functions", "g(X) and h(Y) are independent"], ["Expectations", "E[g(X)h(Y)] = E[g(X)]E[h(Y)]"], ["Sums", "Convolution of densities; MGFs multiply"], ["Pairwise vs mutual", "Pairwise independence does not imply mutual independence"]] },
      ],
      mcqs: [
        ["EASY", "If X and Y are independent, E[XY] equals", ["E[X]E[Y]", "0", "E[X] + E[Y]", "Var X Var Y"], "A", "Factorisation.", "Consequences"],
        ["EASY", "f(x, y) = 4xy on the unit square indicates X and Y are", ["independent", "dependent", "perfectly correlated", "identical"], "A", "Factorises on a rectangle.", "Factorisation"],
        ["MEDIUM", "f(x, y) = 2 on 0 < y < x < 1 means X and Y are", ["dependent", "independent", "uncorrelated always", "identically distributed"], "A", "Triangular support.", "Support"],
        ["MEDIUM", "If X, Y are independent, then X² and e^Y are", ["independent", "dependent", "correlated", "identical"], "A", "Functions preserve independence.", "Functions"],
        ["HARD", "Pairwise independence of three events", ["does not imply mutual independence", "implies mutual independence", "implies they are disjoint", "is impossible"], "A", "Two-coin XOR example.", "Pairwise"],
        ["HARD", "f(x, y) = x + y on the unit square gives X and Y that are", ["dependent", "independent", "uncorrelated and independent", "degenerate"], "A", "Does not factorise.", "Factorisation"],
      ],
    },
    "Functions of random vectors and their distributions": {
      lesson: [
        { id: "jac", type: "formula", label: "Jacobian method", expression: "(U, V) = g(X, Y) one-to-one: f_(U,V)(u, v) = f_(X,Y)(x(u,v), y(u,v)) |∂(x, y)/∂(u, v)|" },
        { id: "conv", type: "formula", label: "Sum and ratio", expression: "Z = X + Y (independent): f_Z(z) = ∫ f_X(x) f_Y(z − x) dx;  W = Y/X: f_W(w) = ∫ |x| f(x, wx) dx" },
        { id: "res", type: "table", caption: "Results", headers: ["Construction", "Result"], rows: [["U(0,1) + U(0,1)", "Triangular on (0, 2)"], ["Exp(λ) + Exp(λ)", "Gamma(2, λ)"], ["X/(X + Y) with Gamma(α), Gamma(β)", "Beta(α, β), independent of X + Y"], ["Box–Muller", "Two uniforms → two independent N(0, 1)"]] },
      ],
      mcqs: [
        ["EASY", "The density of a sum of independent variables is the", ["convolution of their densities", "product of their densities", "sum of their densities", "maximum density"], "A", "Convolution.", "Sums"],
        ["EASY", "The sum of two independent U(0, 1) variables has a", ["triangular density on (0, 2)", "uniform density on (0, 2)", "normal density", "exponential density"], "A", "Convolution of boxes.", "Sums"],
        ["MEDIUM", "The Jacobian factor in a change of variables is", ["|∂(x, y)/∂(u, v)|", "∂u/∂x only", "always 1", "the determinant of the covariance"], "A", "Inverse transformation.", "Jacobian"],
        ["MEDIUM", "The sum of two independent Exp(λ) variables is", ["Gamma(2, λ)", "Exp(2λ)", "Exp(λ/2)", "uniform"], "A", "Erlang.", "Sums"],
        ["HARD", "For independent X ~ Gamma(α, 1), Y ~ Gamma(β, 1), U = X + Y and V = X/(X + Y) are", ["independent, Gamma(α + β) and Beta(α, β)", "dependent", "both Gamma", "both Beta"], "A", "Jacobian u.", "Gamma–Beta"],
        ["HARD", "The Box–Muller method produces", ["two independent standard normals from two uniforms", "a Cauchy variable", "an exponential from a normal", "a uniform from a normal"], "A", "√(−2 ln U₁) cos(2πU₂).", "Simulation"],
      ],
    },
    "Order statistics and their distributions": {
      lesson: [
        { id: "f", type: "formula", label: "Order statistics of an i.i.d. sample of size n", expression: "F_(n)(x) = F(x)ⁿ;  F_(1)(x) = 1 − [1 − F(x)]ⁿ;  f_(k)(x) = n!/[(k − 1)!(n − k)!] F^(k−1)(1 − F)^(n−k) f(x)" },
        { id: "joint", type: "formula", label: "Joint density of X₍ⱼ₎ < X₍ₖ₎", expression: "n!/[(j−1)!(k−j−1)!(n−k)!] F(x)^(j−1)[F(y) − F(x)]^(k−j−1)[1 − F(y)]^(n−k) f(x)f(y);  full joint: n! Πf(xᵢ) on x₁ < … < xₙ" },
        { id: "uni", type: "callout", variant: "note", body: "For U(0, 1), X₍ₖ₎ ~ Beta(k, n − k + 1) with mean k/(n + 1). The range R = X₍ₙ₎ − X₍₁₎ of uniforms is Beta(n − 1, 2). For Exp(λ), spacings are independent exponentials (Rényi)." },
      ],
      mcqs: [
        ["EASY", "The CDF of the sample maximum is", ["F(x)ⁿ", "1 − F(x)ⁿ", "nF(x)", "F(x)/n"], "A", "All below x.", "Extremes"],
        ["EASY", "The CDF of the sample minimum is", ["1 − [1 − F(x)]ⁿ", "F(x)ⁿ", "[1 − F(x)]ⁿ", "nF(x)"], "A", "Complement of all above.", "Extremes"],
        ["MEDIUM", "The expected maximum of 3 i.i.d. U(0, 1) variables is", ["3/4", "1/2", "2/3", "1"], "A", "n/(n + 1).", "Uniform"],
        ["MEDIUM", "The median of 3 i.i.d. U(0, 1) variables has expected value", ["1/2", "1/3", "2/3", "1/4"], "A", "k/(n + 1).", "Uniform"],
        ["HARD", "The minimum of n i.i.d. Exp(λ) variables is", ["Exp(nλ)", "Exp(λ/n)", "Gamma(n, λ)", "Exp(λ)"], "A", "Rates add.", "Exponential"],
        ["HARD", "The kth order statistic of n uniforms follows", ["Beta(k, n − k + 1)", "Beta(n, k)", "Gamma(k, n)", "U(0, k/n)"], "A", "Density formula.", "Uniform"],
      ],
    },
    "Multinomial distribution": {
      lesson: [
        { id: "f", type: "formula", label: "Multinomial(n; p₁, …, pₖ)", expression: "P(X₁ = x₁, …, Xₖ = xₖ) = n!/(x₁!⋯xₖ!) p₁^x₁⋯pₖ^xₖ,  Σxᵢ = n" },
        { id: "mom", type: "text", heading: "Moments and structure", body: "Each Xᵢ ~ Bin(n, pᵢ), so E[Xᵢ] = npᵢ and Var Xᵢ = npᵢ(1 − pᵢ); counts are negatively correlated, Cov(Xᵢ, Xⱼ) = −npᵢpⱼ, because they sum to n. Merging categories gives another multinomial; conditionally on Xₖ, the others are multinomial. Pearson's chi-square goodness-of-fit statistic is based on multinomial counts." },
        { id: "ex", type: "example", title: "Three outcomes", question: "Probabilities 0.5, 0.3, 0.2; 4 trials. Find P(2, 1, 1).", steps: ["4!/(2!1!1!) = 12", "12 × 0.25 × 0.3 × 0.2"], answer: "0.18" },
      ],
      mcqs: [
        ["EASY", "Each component of a multinomial vector is", ["binomial", "Poisson", "geometric", "uniform"], "A", "Success vs rest.", "Marginals"],
        ["EASY", "The multinomial generalises the binomial to", ["more than two categories", "infinite trials", "continuous outcomes", "dependent trials"], "A", "k outcomes.", "Concepts"],
        ["MEDIUM", "Cov(Xᵢ, Xⱼ) for i ≠ j is", ["−npᵢpⱼ", "npᵢpⱼ", "0", "npᵢ(1 − pⱼ)"], "A", "Fixed total.", "Moments"],
        ["MEDIUM", "With p = (0.5, 0.3, 0.2) and n = 4, P(2, 1, 1) is", ["0.18", "0.12", "0.03", "0.36"], "A", "12 × 0.015.", "Probabilities"],
        ["HARD", "The correlation between X₁ and X₂ in a multinomial with p₁ = p₂ = 1/2 (k = 2) is", ["−1", "0", "−1/2", "1"], "A", "X₂ = n − X₁.", "Moments"],
        ["HARD", "Var(X₁ + X₂) for a multinomial equals", ["n(p₁ + p₂)(1 − p₁ − p₂)", "np₁(1 − p₁) + np₂(1 − p₂)", "n(p₁ + p₂)", "0"], "A", "Merging gives a binomial.", "Merging"],
      ],
    },
    "Bivariate normal distribution": {
      lesson: [
        { id: "f", type: "formula", label: "Conditional distribution", expression: "Y | X = x ~ N(μ_Y + ρ(σ_Y/σ_X)(x − μ_X), σ_Y²(1 − ρ²))" },
        { id: "prop", type: "text", heading: "Properties", body: "Marginals are normal, but normal marginals do not guarantee joint normality. For a bivariate normal, zero correlation implies independence. Every linear combination aX + bY is normal. The regression of Y on X is linear and homoscedastic; contours of equal density are ellipses." },
        { id: "ex", type: "example", title: "Prediction", question: "μ_X = μ_Y = 0, σ_X = σ_Y = 1, ρ = 0.6. Given X = 1, find E[Y | X] and Var(Y | X).", steps: ["Mean 0.6 × 1 = 0.6", "Variance 1 − 0.36 = 0.64"], answer: "0.6 and 0.64" },
      ],
      mcqs: [
        ["EASY", "For a bivariate normal, ρ = 0 implies X and Y are", ["independent", "dependent", "identical", "degenerate"], "A", "Density factorises.", "Independence"],
        ["EASY", "The marginal distributions of a bivariate normal are", ["normal", "uniform", "chi-square", "t"], "A", "Property.", "Marginals"],
        ["MEDIUM", "With standard margins and ρ = 0.6, Var(Y | X = 1) is", ["0.64", "0.36", "0.6", "1"], "A", "1 − ρ².", "Conditionals"],
        ["MEDIUM", "In the same setting, E[Y | X = 1] is", ["0.6", "1", "0.36", "0"], "A", "ρx.", "Conditionals"],
        ["HARD", "Normal marginals for X and Y", ["do not guarantee a bivariate normal joint distribution", "always give a bivariate normal", "imply independence", "imply ρ = 0"], "A", "Counterexamples exist.", "Concepts"],
        ["HARD", "If (X, Y) is standard bivariate normal with ρ, Var(X − Y) is", ["2(1 − ρ)", "2", "2(1 + ρ)", "1 − ρ²"], "A", "1 + 1 − 2ρ.", "Linear combinations"],
      ],
    },
    "Sampling distributions: chi-square, t and F": {
      lesson: [
        { id: "tab", type: "table", caption: "Definitions and moments", headers: ["Distribution", "Construction", "Mean, variance"], rows: [["χ²ₖ", "Sum of k squared independent N(0, 1)", "k, 2k"], ["tₖ", "Z/√(V/k), Z ⊥ V ~ χ²ₖ", "0 (k > 1), k/(k − 2) (k > 2)"], ["F_(m,n)", "(U/m)/(V/n), U ~ χ²ₘ ⊥ V ~ χ²ₙ", "n/(n − 2) (n > 2)"]] },
        { id: "rel", type: "text", heading: "Relations", body: "For a normal sample: (n − 1)S²/σ² ~ χ²ₙ₋₁ and (X̄ − μ)/(S/√n) ~ tₙ₋₁. tₖ² ~ F₁,ₖ; 1/F_(m,n) ~ F_(n,m); t₁ is Cauchy; tₖ → N(0, 1) as k → ∞. The ratio of two independent sample variances from normal populations, scaled by σ², is F." },
      ],
      mcqs: [
        ["EASY", "The mean of χ² with k degrees of freedom is", ["k", "2k", "k²", "√k"], "A", "Sum of E[Z²] = 1.", "Chi-square"],
        ["EASY", "As the degrees of freedom grow, tₖ approaches", ["N(0, 1)", "Cauchy", "χ²", "F"], "A", "S → σ.", "t"],
        ["MEDIUM", "The variance of t₅ is", ["5/3", "1", "5", "3/5"], "A", "k/(k − 2).", "t"],
        ["MEDIUM", "If T ~ tₖ, then T² follows", ["F₁,ₖ", "χ²ₖ", "Fₖ,₁", "tₖ²"], "A", "Ratio of chi-squares.", "Relations"],
        ["HARD", "For a normal sample of size n, (n − 1)S²/σ² follows", ["χ²ₙ₋₁", "χ²ₙ", "tₙ₋₁", "N(0, 1)"], "A", "One df lost to X̄.", "Sampling"],
        ["HARD", "The mean of F₅,₁₀ is", ["1.25", "1", "2", "0.5"], "A", "n/(n − 2) = 10/8.", "F"],
      ],
    },
  },
};
