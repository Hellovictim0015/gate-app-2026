// ST · Calculus, Matrix Theory and Probability topics not shared with other branches: lessons and practice MCQs
// (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const ST_FOUNDATIONS: Record<string, Record<string, TopicContent>> = {
  Calculus: {
    "Countable and uncountable sets; supremum and infimum": {
      lesson: [
        { id: "cnt", type: "text", heading: "Countability", body: "A set is countable if it is finite or in bijection with ℕ. ℤ, ℚ and ℕ × ℕ are countable; a countable union of countable sets is countable. ℝ, any interval of positive length and the set of all subsets of ℕ are uncountable (Cantor's diagonal argument). The algebraic numbers are countable, so transcendental numbers exist." },
        { id: "sup", type: "text", heading: "Supremum and infimum", body: "The supremum is the least upper bound. The completeness axiom says every non-empty set of reals bounded above has a supremum in ℝ (ℚ lacks this: {x ∈ ℚ : x² < 2} has no rational supremum). The supremum need not belong to the set: sup{1 − 1/n} = 1 is never attained." },
        { id: "chr", type: "callout", variant: "tip", body: "s = sup A if and only if s is an upper bound and for every ε > 0 some a ∈ A satisfies a > s − ε." },
      ],
      mcqs: [
        ["EASY", "Which set is uncountable?", ["the interval (0, 1)", "ℚ", "ℤ", "ℕ × ℕ"], "A", "Cantor diagonal.", "Countability"],
        ["EASY", "sup{1 − 1/n : n ∈ ℕ} equals", ["1", "0", "1/2", "it does not exist"], "A", "Approaches 1.", "Supremum"],
        ["MEDIUM", "A countable union of countable sets is", ["countable", "uncountable", "always finite", "empty"], "A", "Diagonal enumeration.", "Countability"],
        ["MEDIUM", "The set of irrational numbers is", ["uncountable", "countable", "finite", "empty"], "A", "ℝ minus a countable set.", "Countability"],
        ["HARD", "The set {x ∈ ℚ : x² < 2} shows that ℚ", ["lacks the least upper bound property", "is uncountable", "is complete", "has no order"], "A", "√2 ∉ ℚ.", "Completeness"],
        ["HARD", "inf{1/n + (−1)ⁿ : n ∈ ℕ} equals", ["−1", "0", "−1/2", "1"], "A", "Odd n give 1/n − 1 → −1 (not attained).", "Infimum"],
      ],
    },
    "Sequences: convergence, monotone and Cauchy sequences": {
      lesson: [
        { id: "def", type: "text", heading: "Convergence", body: "aₙ → L if for every ε > 0 there is N with |aₙ − L| < ε for all n ≥ N. Convergent sequences are bounded; limits are unique; limits respect sums, products and quotients (non-zero denominator). The sandwich theorem bounds a sequence between two with the same limit." },
        { id: "thm", type: "table", caption: "Key theorems", headers: ["Result", "Statement"], rows: [["Monotone convergence", "A bounded monotone sequence converges (to sup or inf)"], ["Bolzano–Weierstrass", "Every bounded sequence has a convergent subsequence"], ["Cauchy criterion", "In ℝ, a sequence converges if and only if it is Cauchy"], ["Standard limits", "(1 + 1/n)ⁿ → e, n^(1/n) → 1, rⁿ → 0 for |r| < 1"]] },
        { id: "ls", type: "callout", variant: "note", body: "limsup and liminf always exist in the extended reals; the sequence converges exactly when they are equal and finite." },
      ],
      mcqs: [
        ["EASY", "A bounded monotone sequence of reals", ["converges", "diverges", "oscillates", "is constant"], "A", "Monotone convergence theorem.", "Monotone"],
        ["EASY", "(1 + 1/n)ⁿ converges to", ["e", "1", "∞", "0"], "A", "Standard limit.", "Limits"],
        ["MEDIUM", "n^(1/n) converges to", ["1", "0", "e", "∞"], "A", "ln n / n → 0.", "Limits"],
        ["MEDIUM", "Every bounded sequence has a convergent subsequence by", ["Bolzano–Weierstrass", "Rolle's theorem", "Cauchy–Schwarz", "Heine–Borel only for sets"], "A", "Compactness.", "Subsequences"],
        ["HARD", "For aₙ = (−1)ⁿ(1 + 1/n), limsup and liminf are", ["1 and −1", "0 and 0", "2 and −2", "1 and 0"], "A", "Even and odd subsequences.", "limsup"],
        ["HARD", "In ℚ, a Cauchy sequence", ["need not converge in ℚ", "always converges in ℚ", "is always constant", "is unbounded"], "A", "Decimal approximations of √2.", "Cauchy"],
      ],
    },
    "Series: tests of convergence, absolute and conditional convergence": {
      lesson: [
        { id: "tests", type: "table", caption: "Convergence tests", headers: ["Test", "Use"], rows: [["nth-term", "aₙ ↛ 0 ⇒ divergence"], ["p-series", "Σ 1/nᵖ converges iff p > 1"], ["Comparison / limit comparison", "Compare with a known series"], ["Ratio (D'Alembert)", "lim |aₙ₊₁/aₙ| < 1 converges, > 1 diverges"], ["Root (Cauchy)", "lim |aₙ|^(1/n) < 1 converges"], ["Integral", "Positive decreasing terms vs ∫f"], ["Cauchy condensation", "Σaₙ with Σ2ᵏa(2ᵏ)"], ["Leibniz", "Alternating, decreasing to 0 ⇒ converges"]] },
        { id: "abs", type: "text", heading: "Absolute and conditional convergence", body: "Absolute convergence implies convergence. Σ(−1)ⁿ⁺¹/n converges (to ln 2) but not absolutely: it is conditionally convergent, and by Riemann's rearrangement theorem it can be rearranged to any sum. Absolutely convergent series can be rearranged freely." },
      ],
      mcqs: [
        ["EASY", "Σ 1/nᵖ converges if and only if", ["p > 1", "p ≥ 1", "p > 0", "p < 1"], "A", "p-series.", "p-series"],
        ["EASY", "The harmonic series Σ1/n", ["diverges", "converges to 1", "converges to ln 2", "converges to e"], "A", "p = 1.", "p-series"],
        ["MEDIUM", "Σ(−1)ⁿ⁺¹/n is", ["conditionally convergent", "absolutely convergent", "divergent", "oscillating unbounded"], "A", "Leibniz but not absolute.", "Conditional"],
        ["MEDIUM", "The ratio test is inconclusive when the limit equals", ["1", "0", "1/2", "2"], "A", "Borderline.", "Ratio test"],
        ["HARD", "Σ 1/(n ln n) for n ≥ 2", ["diverges", "converges", "converges to 1", "converges absolutely to 2"], "A", "Integral or condensation test.", "Condensation"],
        ["HARD", "Σ n!/nⁿ", ["converges", "diverges", "oscillates", "is inconclusive by every test"], "A", "Ratio → 1/e < 1.", "Ratio test"],
      ],
    },
    "Riemann integration and the fundamental theorem of calculus": {
      lesson: [
        { id: "def", type: "text", heading: "Riemann integral", body: "For a bounded f on [a, b], upper and lower Darboux sums over partitions bracket the integral; f is integrable when their infimum and supremum agree. Continuous functions, monotone functions and bounded functions with finitely (or countably) many discontinuities are integrable. The Dirichlet function (1 on ℚ, 0 elsewhere) is not." },
        { id: "ftc", type: "formula", label: "Fundamental theorem and Leibniz rule", expression: "d/dx ∫ₐˣ f(t) dt = f(x);  d/dx ∫ from a(x) to b(x) of f(t) dt = f(b(x))b′(x) − f(a(x))a′(x)" },
        { id: "ex", type: "example", title: "Differentiating an integral", question: "Find d/dx ∫₀^(x²) e^(t²) dt.", steps: ["Upper limit b(x) = x², b′(x) = 2x", "Result f(b)b′ = e^(x⁴) · 2x"], answer: "2x e^(x⁴)" },
      ],
      mcqs: [
        ["EASY", "Every continuous function on [a, b] is", ["Riemann integrable", "differentiable", "monotone", "unbounded"], "A", "Uniform continuity.", "Integrability"],
        ["EASY", "d/dx ∫₀ˣ cos t dt equals", ["cos x", "sin x", "−sin x", "1"], "A", "FTC.", "FTC"],
        ["MEDIUM", "The Dirichlet function on [0, 1] is", ["not Riemann integrable", "integrable with value 0", "integrable with value 1", "continuous"], "A", "Upper sum 1, lower 0.", "Integrability"],
        ["MEDIUM", "A monotone function on [a, b] is", ["Riemann integrable", "never integrable", "always continuous", "always differentiable"], "A", "Countable discontinuities.", "Integrability"],
        ["HARD", "d/dx ∫₀^(x²) e^(t²) dt equals", ["2x e^(x⁴)", "e^(x⁴)", "2x e^(x²)", "e^(x²)"], "A", "Leibniz rule.", "Leibniz"],
        ["HARD", "lim (1/n) Σ_{k=1}^{n} (k/n)² as n → ∞ equals", ["1/3", "1/2", "1", "2/3"], "A", "∫₀¹ x² dx.", "Riemann sums"],
      ],
    },
  },

  "Matrix Theory": {
    "Change of basis, equivalence and similarity": {
      lesson: [
        { id: "cob", type: "text", heading: "Change of basis", body: "If P has the new basis vectors (in old coordinates) as columns, coordinates transform as x_old = P x_new, and a linear map with matrix A in the old basis has matrix P⁻¹AP in the new basis." },
        { id: "tab", type: "table", caption: "Equivalence versus similarity", headers: ["Relation", "Definition", "Invariants"], rows: [["Equivalent", "B = QAP with Q, P invertible", "Rank only (same size)"], ["Similar", "B = P⁻¹AP", "Characteristic polynomial, eigenvalues, trace, determinant, rank, minimal polynomial, Jordan form"]] },
        { id: "warn", type: "callout", variant: "note", body: "Equal eigenvalues do not imply similarity: [[1,1],[0,1]] and I₂ share eigenvalues but are not similar (I₂ is only similar to itself)." },
      ],
      mcqs: [
        ["EASY", "Similar matrices have the same", ["eigenvalues", "entries", "eigenvectors always", "row space"], "A", "Same characteristic polynomial.", "Similarity"],
        ["EASY", "Two m × n matrices are equivalent if and only if they have the same", ["rank", "trace", "determinant", "eigenvalues"], "A", "Rank normal form.", "Equivalence"],
        ["MEDIUM", "If B = P⁻¹AP, then trace(B) equals", ["trace(A)", "trace(P)", "det(A)", "0"], "A", "Cyclic property.", "Similarity"],
        ["MEDIUM", "The only matrix similar to the identity is", ["the identity", "any invertible matrix", "any diagonal matrix", "any orthogonal matrix"], "A", "P⁻¹IP = I.", "Similarity"],
        ["HARD", "[[1,1],[0,1]] and I₂ are", ["not similar despite equal eigenvalues", "similar", "equal", "both diagonalisable"], "A", "Different Jordan forms.", "Similarity"],
        ["HARD", "If A is similar to B, then A² is similar to", ["B²", "B", "Bᵀ only", "B⁻¹"], "A", "P⁻¹A²P = (P⁻¹AP)².", "Similarity"],
      ],
    },
    "Positive definite and positive semi-definite matrices": {
      lesson: [
        { id: "def", type: "text", heading: "Definitions", body: "A real symmetric A is positive definite (PD) if xᵀAx > 0 for all x ≠ 0, and positive semi-definite (PSD) if xᵀAx ≥ 0. Equivalent PD tests: all eigenvalues positive; all leading principal minors positive (Sylvester); A = BᵀB with B of full column rank (Cholesky A = LLᵀ)." },
        { id: "prop", type: "table", caption: "Properties", headers: ["Property", "Detail"], rows: [["Diagonal entries", "Positive for PD, non-negative for PSD"], ["Determinant and trace", "Positive for PD"], ["Inverse", "Inverse of a PD matrix is PD"], ["Sums", "PD + PSD is PD"], ["Covariance matrices", "Always PSD; PD unless some linear combination is degenerate"], ["Square root", "Unique PSD square root A^(1/2)"]] },
        { id: "ex", type: "example", title: "Testing definiteness", question: "Classify [[2,1],[1,2]] and [[1,2],[2,1]].", steps: ["First: minors 2 and 3 > 0; eigenvalues 1, 3 → PD", "Second: det = −3 < 0; eigenvalues 3, −1 → indefinite"], answer: "PD and indefinite" },
      ],
      mcqs: [
        ["EASY", "A symmetric matrix is positive definite iff all its eigenvalues are", ["positive", "non-negative", "real", "equal"], "A", "Spectral test.", "Tests"],
        ["EASY", "Every covariance matrix is", ["positive semi-definite", "negative definite", "indefinite", "singular"], "A", "Var(aᵀX) ≥ 0.", "Covariance"],
        ["MEDIUM", "The matrix [[2,1],[1,2]] is", ["positive definite", "indefinite", "negative definite", "singular"], "A", "Eigenvalues 1, 3.", "Tests"],
        ["MEDIUM", "The matrix [[1,2],[2,1]] is", ["indefinite", "positive definite", "positive semi-definite", "negative semi-definite"], "A", "Negative determinant.", "Tests"],
        ["HARD", "[[1,a],[a,4]] is positive definite exactly when", ["|a| < 2", "|a| < 4", "a > 0", "|a| ≤ 1"], "A", "4 − a² > 0.", "Sylvester"],
        ["HARD", "For any real m × n matrix B, BᵀB is", ["positive semi-definite", "always positive definite", "indefinite", "skew-symmetric"], "A", "xᵀBᵀBx = ‖Bx‖².", "Gram matrices"],
      ],
    },
  },

  Probability: {
    "Expectation, variance and their properties": {
      lesson: [
        { id: "def", type: "formula", label: "Definitions", expression: "E[X] = Σ x p(x) or ∫ x f(x) dx;  Var(X) = E[(X − μ)²] = E[X²] − (E[X])²" },
        { id: "prop", type: "table", caption: "Properties", headers: ["Rule", "Statement"], rows: [["Linearity", "E[aX + bY + c] = aE[X] + bE[Y] + c (always)"], ["Scaling", "Var(aX + b) = a² Var(X)"], ["Sum", "Var(X + Y) = Var X + Var Y + 2Cov(X, Y)"], ["Independence", "E[XY] = E[X]E[Y]"], ["Tail formula", "X ≥ 0: E[X] = ∫₀^∞ P(X > x) dx; integer X: Σ P(X ≥ k)"]] },
        { id: "ex", type: "example", title: "Fair die", question: "Find the mean and variance of a fair die roll.", steps: ["E[X] = 21/6 = 3.5", "E[X²] = 91/6", "Var = 91/6 − 12.25 = 35/12 ≈ 2.92"], answer: "3.5 and 35/12" },
      ],
      mcqs: [
        ["EASY", "Var(3X + 2) equals", ["9 Var(X)", "3 Var(X)", "9 Var(X) + 2", "3 Var(X) + 2"], "A", "Shift does not matter.", "Properties"],
        ["EASY", "The expected value of a fair die roll is", ["3.5", "3", "4", "21"], "A", "21/6.", "Examples"],
        ["MEDIUM", "The variance of a fair die roll is", ["35/12", "91/6", "3.5", "17.5"], "A", "91/6 − 49/4.", "Examples"],
        ["MEDIUM", "If X and Y are independent with variances 4 and 9, Var(X − Y) is", ["13", "5", "−5", "36"], "A", "Variances add.", "Properties"],
        ["HARD", "For non-negative integer X, E[X] equals", ["Σ_{k≥1} P(X ≥ k)", "Σ P(X = k)", "Σ k² P(X = k)", "P(X ≥ 1)"], "A", "Tail-sum formula.", "Tail formula"],
        ["HARD", "If E[X] = 2 and E[X²] = 13, the standard deviation is", ["3", "9", "11", "√13"], "A", "Var = 13 − 4 = 9.", "Properties"],
      ],
    },
    "Moments and moment generating functions": {
      lesson: [
        { id: "mgf", type: "formula", label: "MGF", expression: "M_X(t) = E[e^(tX)];  E[Xᵏ] = M_X^(k)(0);  M_(aX+b)(t) = e^(bt) M_X(at);  independent sum: M_(X+Y) = M_X M_Y" },
        { id: "tab", type: "table", caption: "Standard MGFs", headers: ["Distribution", "M(t)"], rows: [["Bernoulli(p)", "1 − p + pe^t"], ["Binomial(n, p)", "(1 − p + pe^t)ⁿ"], ["Poisson(λ)", "exp(λ(e^t − 1))"], ["Exponential(λ)", "λ/(λ − t), t < λ"], ["Gamma(α, λ)", "(λ/(λ − t))^α"], ["Normal(μ, σ²)", "exp(μt + σ²t²/2)"]] },
        { id: "uni", type: "callout", variant: "note", body: "An MGF finite near 0 determines the distribution uniquely. The Cauchy and lognormal distributions have no MGF (the lognormal has all moments yet is not determined by them); the characteristic function E[e^(itX)] always exists. Skewness uses the third and kurtosis the fourth central moment." },
      ],
      mcqs: [
        ["EASY", "The MGF of a sum of independent random variables is the", ["product of their MGFs", "sum of their MGFs", "maximum MGF", "difference"], "A", "Independence.", "Properties"],
        ["EASY", "E[X] equals", ["M′(0)", "M(0)", "M″(0)", "ln M(1)"], "A", "First derivative at 0.", "Moments"],
        ["MEDIUM", "M(t) = exp(2t + 4.5t²) is the MGF of", ["N(2, 9)", "N(2, 4.5)", "N(4.5, 2)", "Poisson(2)"], "A", "σ²/2 = 4.5.", "Normal"],
        ["MEDIUM", "The sum of independent Poisson(2) and Poisson(3) is", ["Poisson(5)", "Poisson(6)", "Binomial", "not Poisson"], "A", "Product of MGFs.", "Poisson"],
        ["HARD", "A distribution without an MGF is the", ["Cauchy", "normal", "exponential", "binomial"], "A", "No finite moments.", "Existence"],
        ["HARD", "If M(t) = (1 − 2t)^(−3), the mean is", ["6", "3", "2", "12"], "A", "Gamma, M′(0) = 6.", "Gamma"],
      ],
    },
    "Probability generating functions": {
      lesson: [
        { id: "pgf", type: "formula", label: "PGF for non-negative integer X", expression: "G(s) = E[s^X] = Σ P(X = k)sᵏ;  P(X = k) = G^(k)(0)/k!;  E[X] = G′(1);  Var X = G″(1) + G′(1) − G′(1)²" },
        { id: "tab", type: "table", caption: "Standard PGFs", headers: ["Distribution", "G(s)"], rows: [["Bernoulli(p)", "q + ps"], ["Binomial(n, p)", "(q + ps)ⁿ"], ["Poisson(λ)", "e^(λ(s − 1))"], ["Geometric (trials, P(k) = q^(k−1)p)", "ps/(1 − qs)"]] },
        { id: "rand", type: "callout", variant: "note", body: "Random sums: if N is independent of i.i.d. Xᵢ, S = X₁ + … + X_N has G_S(s) = G_N(G_X(s)). PGFs also drive the branching-process extinction probability, the smallest root of G(s) = s." },
      ],
      mcqs: [
        ["EASY", "The PGF of Bernoulli(p) is", ["q + ps", "ps", "e^(p(s − 1))", "(q + ps)²"], "A", "Two terms.", "PGFs"],
        ["EASY", "The mean equals", ["G′(1)", "G(1)", "G′(0)", "G″(0)"], "A", "Differentiate at 1.", "Moments"],
        ["MEDIUM", "G(s) = e^(3(s − 1)) belongs to", ["Poisson(3)", "Binomial(3, 1/2)", "Geometric(1/3)", "Poisson(1/3)"], "A", "Standard form.", "PGFs"],
        ["MEDIUM", "P(X = 0) equals", ["G(0)", "G(1)", "G′(0)", "1 − G(1)"], "A", "Constant term.", "Probabilities"],
        ["HARD", "If N ~ Poisson(λ) and Xᵢ ~ Bernoulli(p) independent, the random sum S is", ["Poisson(λp)", "Binomial(λ, p)", "Poisson(λ)", "Geometric(p)"], "A", "G_N(q + ps) = e^(λp(s − 1)).", "Random sums"],
        ["HARD", "Var X in terms of the PGF is", ["G″(1) + G′(1) − G′(1)²", "G″(1)", "G″(1) − G′(1)", "G′(1)²"], "A", "E[X(X − 1)] = G″(1).", "Moments"],
      ],
    },
    "Quantiles of a distribution": {
      lesson: [
        { id: "def", type: "formula", label: "Quantile function", expression: "ξ_p = F⁻¹(p) = inf{x : F(x) ≥ p},  0 < p < 1" },
        { id: "use", type: "text", heading: "Median, quartiles and spread", body: "The median is ξ₀.₅, the quartiles ξ₀.₂₅ and ξ₀.₇₅, and the interquartile range IQR = ξ₀.₇₅ − ξ₀.₂₅ (for a normal distribution 1.349σ). Quantiles always exist, even for the Cauchy distribution, whose median is its centre. For discrete distributions the median may not be unique." },
        { id: "ex", type: "example", title: "Exponential quantiles", question: "Find the median of Exp(λ = 0.5).", steps: ["F(x) = 1 − e^(−λx) = 0.5", "x = ln 2/λ = 0.693/0.5"], answer: "≈ 1.386" },
      ],
      mcqs: [
        ["EASY", "The median is the quantile of order", ["0.5", "0.25", "0.75", "1"], "A", "Definition.", "Median"],
        ["EASY", "The median of Exp(λ) is", ["ln 2/λ", "1/λ", "λ ln 2", "2/λ"], "A", "Solve F = 1/2.", "Exponential"],
        ["MEDIUM", "The median of Exp(0.5) is about", ["1.386", "2", "0.693", "0.5"], "A", "ln 2/0.5.", "Exponential"],
        ["MEDIUM", "The interquartile range of N(μ, σ²) is about", ["1.349σ", "σ", "2σ", "0.674σ"], "A", "2 × 0.674σ.", "Normal"],
        ["HARD", "The p-th quantile of U(a, b) is", ["a + p(b − a)", "pb", "(a + b)/2", "a/p"], "A", "Linear CDF.", "Uniform"],
        ["HARD", "Which summary exists for the Cauchy distribution?", ["the median", "the mean", "the variance", "the MGF"], "A", "Quantiles always exist.", "Cauchy"],
      ],
    },
    "Distributions of functions of a random variable": {
      lesson: [
        { id: "cdf", type: "text", heading: "CDF and change-of-variable methods", body: "The CDF method computes P(g(X) ≤ y) directly. For strictly monotone, differentiable g, the density of Y = g(X) is f_Y(y) = f_X(g⁻¹(y)) |d g⁻¹(y)/dy|. For non-monotone g, sum over all preimages." },
        { id: "res", type: "table", caption: "Standard results", headers: ["Transformation", "Result"], rows: [["Probability integral transform", "Continuous X ⇒ F(X) ~ U(0, 1)"], ["Inverse transform", "U ~ U(0, 1) ⇒ F⁻¹(U) has CDF F"], ["−ln U", "Exp(1); −(1/λ) ln U ~ Exp(λ)"], ["Z²", "Z ~ N(0, 1) ⇒ Z² ~ χ²₁"], ["e^X", "X normal ⇒ lognormal"], ["Linear", "aX + b: f(y) = f_X((y − b)/a)/|a|"]] },
        { id: "ex", type: "example", title: "Squaring a uniform", question: "X ~ U(−1, 1). Find the density of Y = X².", steps: ["Two preimages ±√y, each with |dx/dy| = 1/(2√y)", "f_Y(y) = 2 × (1/2) × 1/(2√y)"], answer: "f_Y(y) = 1/(2√y), 0 < y < 1" },
      ],
      mcqs: [
        ["EASY", "If X is continuous with CDF F, then F(X) is", ["U(0, 1)", "N(0, 1)", "Exp(1)", "degenerate"], "A", "Probability integral transform.", "PIT"],
        ["EASY", "If U ~ U(0, 1), then −ln U follows", ["Exp(1)", "U(0, 1)", "N(0, 1)", "Gamma(2, 1)"], "A", "P(−ln U > x) = e^(−x).", "Transforms"],
        ["MEDIUM", "If Z ~ N(0, 1), Z² follows", ["χ² with 1 degree of freedom", "N(0, 1)", "Exp(1)", "t₁"], "A", "Standard result.", "Transforms"],
        ["MEDIUM", "If X has density f and Y = 2X + 3, then f_Y(y) equals", ["f((y − 3)/2)/2", "2f(2y + 3)", "f(y − 3)", "f(y)/2"], "A", "Jacobian 1/2.", "Linear"],
        ["HARD", "For X ~ U(−1, 1), the density of Y = X² on (0, 1) is", ["1/(2√y)", "1/2", "2y", "1/√y"], "A", "Two branches.", "Non-monotone"],
        ["HARD", "If X ~ Exp(1), the distribution of Y = e^(−X) is", ["U(0, 1)", "Exp(1)", "N(0, 1)", "Beta(2, 1)"], "A", "P(Y ≤ y) = P(X ≥ −ln y) = y.", "Transforms"],
      ],
    },
    "Markov, Chebyshev and Jensen inequalities": {
      lesson: [
        { id: "f", type: "formula", label: "Inequalities", expression: "Markov: P(X ≥ a) ≤ E[X]/a (X ≥ 0, a > 0);  Chebyshev: P(|X − μ| ≥ kσ) ≤ 1/k²;  Jensen: φ convex ⇒ φ(E[X]) ≤ E[φ(X)]" },
        { id: "use", type: "text", heading: "Consequences", body: "Chebyshev guarantees at least 75% of any distribution lies within 2σ of the mean and 88.9% within 3σ. Jensen gives E[X²] ≥ (E[X])², E[1/X] ≥ 1/E[X] for X > 0, E[ln X] ≤ ln E[X] (so AM ≥ GM), and non-negativity of Kullback–Leibler divergence. Chebyshev applied to the sample mean proves the weak law of large numbers." },
      ],
      mcqs: [
        ["EASY", "If X ≥ 0 with E[X] = 5, Markov gives P(X ≥ 20) at most", ["0.25", "0.5", "0.2", "0.05"], "A", "5/20.", "Markov"],
        ["EASY", "Chebyshev guarantees the fraction within 2σ of the mean is at least", ["75%", "95%", "50%", "68%"], "A", "1 − 1/4.", "Chebyshev"],
        ["MEDIUM", "Jensen's inequality with φ(x) = x² implies", ["E[X²] ≥ (E[X])²", "E[X²] ≤ (E[X])²", "E[X] ≥ E[X²]", "Var X ≤ 0"], "A", "Variance non-negative.", "Jensen"],
        ["MEDIUM", "For X > 0, Jensen gives", ["E[ln X] ≤ ln E[X]", "E[ln X] ≥ ln E[X]", "E[1/X] ≤ 1/E[X]", "E[X] ≤ 1"], "A", "ln is concave.", "Jensen"],
        ["HARD", "With μ = 50 and σ = 5, Chebyshev bounds P(40 < X < 60) below by", ["0.75", "0.95", "0.5", "0.89"], "A", "k = 2.", "Chebyshev"],
        ["HARD", "Chebyshev's inequality applied to the sample mean yields the", ["weak law of large numbers", "central limit theorem", "strong law directly", "Borel–Cantelli lemma"], "A", "Var(X̄) = σ²/n → 0.", "Applications"],
      ],
    },
  },
};
