// DA · topics not shared with CS, EC, EE or ME in Probability and Statistics, Linear Algebra, Calculus and
// Optimization, Programming and Algorithms, and Data Warehousing: lessons and practice MCQs (original content).
// Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const DA_BASICS: Record<string, Record<string, TopicContent>> = {
  "Probability and Statistics": {
    "Probability axioms and independence": {
      lesson: [
        { id: "ax", type: "text", heading: "Axioms", body: "P(A) ≥ 0, P(S) = 1, and P of a union of disjoint events is the sum of their probabilities. Consequences: P(Aᶜ) = 1 − P(A) and P(A ∪ B) = P(A) + P(B) − P(A ∩ B)." },
        { id: "ind", type: "formula", label: "Independence", expression: "A, B independent ⇔ P(A ∩ B) = P(A) P(B)" },
        { id: "me", type: "callout", variant: "tip", body: "Mutually exclusive events with non-zero probabilities can never be independent: P(A ∩ B) = 0 but P(A)P(B) > 0." },
      ],
      mcqs: [
        ["EASY", "For mutually exclusive events A and B,", ["P(A ∩ B) = 0", "P(A ∩ B) = P(A)P(B)", "P(A ∪ B) = 1", "P(A) = P(B)"], "A", "They can't both happen.", "Mutually exclusive"],
        ["EASY", "Events A and B are independent when", ["P(A ∩ B) = P(A)P(B)", "P(A ∩ B) = 0", "P(A) + P(B) = 1", "P(A | B) = P(B)"], "A", "Definition.", "Independence"],
        ["MEDIUM", "Independent A and B with P(A) = 0.5 and P(B) = 0.4 give P(A ∪ B) =", ["0.7", "0.9", "0.2", "0.5"], "A", "0.5 + 0.4 − 0.2.", "Union"],
        ["MEDIUM", "Two fair dice show a sum of 7 with probability", ["1/6", "1/12", "7/36", "1/36"], "A", "6 of 36 outcomes.", "Sample spaces"],
        ["HARD", "The probability of at least one six in four rolls of a die is about", ["0.518", "0.667", "0.482", "0.25"], "A", "1 − (5/6)⁴.", "Complements"],
        ["HARD", "Two mutually exclusive events, each with positive probability, are", ["never independent", "always independent", "independent only if equally likely", "independent if P(A) + P(B) = 1"], "A", "0 ≠ P(A)P(B).", "Independence"],
      ],
    },
    "Cumulative distribution functions and conditional densities": {
      lesson: [
        { id: "cdf", type: "formula", label: "CDF", expression: "F(x) = P(X ≤ x);  f = F′;  P(a < X ≤ b) = F(b) − F(a)", note: "F is non-decreasing, from 0 at −∞ to 1 at +∞." },
        { id: "joint", type: "formula", label: "Joint, marginal and conditional densities", expression: "f_X(x) = ∫ f(x, y) dy;  f(y | x) = f(x, y)/f_X(x)" },
        { id: "ex", type: "example", title: "Worked example", question: "f(x, y) = x + y on the unit square. E[Y | X = 0.5]?", steps: ["f_X(0.5) = 0.5 + 0.5 = 1.", "f(y | 0.5) = 0.5 + y; ∫ y(0.5 + y) dy = 0.25 + 1/3."], answer: "7/12 ≈ 0.583" },
      ],
      mcqs: [
        ["EASY", "A cumulative distribution function is always", ["non-decreasing", "decreasing", "periodic", "negative somewhere"], "A", "Probabilities accumulate.", "CDF"],
        ["EASY", "P(a < X ≤ b) equals", ["F(b) − F(a)", "F(a) − F(b)", "f(b) − f(a)", "F(b)F(a)"], "A", "Difference of the CDF.", "CDF"],
        ["MEDIUM", "With density f(x) = 2x on [0, 1], P(X ≤ 0.5) is", ["0.25", "0.5", "0.75", "0.125"], "A", "F(x) = x².", "CDF"],
        ["MEDIUM", "The same density has mean", ["2/3", "1/2", "1/3", "3/4"], "A", "∫ 2x² dx.", "Expectation"],
        ["HARD", "f(x, y) = x + y on the unit square has marginal f_X(0.5) =", ["1", "0.5", "0.75", "1.5"], "A", "0.5 + ∫ y dy.", "Marginal"],
        ["HARD", "For the same density, E[Y | X = 0.5] is about", ["0.583", "0.5", "0.667", "0.417"], "A", "∫ y(0.5 + y) dy.", "Conditional density"],
      ],
    },
    "Standard normal, t and chi-squared distributions": {
      lesson: [
        { id: "z", type: "formula", label: "Standardising", expression: "Z = (X − µ)/σ ~ N(0, 1);  Φ(1) ≈ 0.8413, Φ(1.96) ≈ 0.975, Φ(2) ≈ 0.9772" },
        { id: "others", type: "table", caption: "Sampling distributions", headers: ["Distribution", "Arises as", "Notes"], rows: [["t (n − 1 df)", "(x̄ − µ)/(s/√n)", "Heavier tails; → normal as df grows"], ["χ² (k df)", "Sum of k squared standard normals", "Mean k, variance 2k"], ["F", "Ratio of scaled χ² variables", "Comparing variances"]] },
      ],
      mcqs: [
        ["EASY", "A normal variable is standardised by", ["Z = (X − µ)/σ", "Z = X/µ", "Z = (X − σ)/µ", "Z = X − µ"], "A", "Zero mean, unit variance.", "Standard normal"],
        ["EASY", "Compared with the standard normal, the t-distribution has", ["heavier tails", "lighter tails", "a different mean", "no symmetry"], "A", "Estimated σ.", "t-distribution"],
        ["MEDIUM", "X ~ N(50, 10²). P(X > 70) is about", ["0.0228", "0.1587", "0.05", "0.0013"], "A", "1 − Φ(2).", "Standard normal"],
        ["MEDIUM", "A χ² variable with 5 degrees of freedom has mean and variance", ["5 and 10", "5 and 5", "10 and 5", "25 and 10"], "A", "k and 2k.", "Chi-squared"],
        ["HARD", "X ~ N(50, 10²). P(40 < X < 60) is about", ["0.683", "0.954", "0.5", "0.841"], "A", "Φ(1) − Φ(−1).", "Standard normal"],
        ["HARD", "The sum of squares of three independent N(0, 1) variables has mean", ["3", "1", "9", "6"], "A", "χ² with 3 df.", "Chi-squared"],
      ],
    },
    "Conditional expectation and variance": {
      lesson: [
        { id: "laws", type: "formula", label: "Laws of total expectation and variance", expression: "E[X] = E[E[X | Y]];  Var(X) = E[Var(X | Y)] + Var(E[X | Y])" },
        { id: "ex", type: "example", title: "Worked example", question: "Y = 0 or 1 with probability ½ each; X | Y = 0 has mean 2, variance 1; X | Y = 1 has mean 6, variance 4.", steps: ["E[X] = (2 + 6)/2 = 4.", "E[Var] = 2.5; Var(E) = ((2 − 4)² + (6 − 4)²)/2 = 4."], answer: "E[X] = 4, Var(X) = 6.5" },
      ],
      mcqs: [
        ["EASY", "The law of total expectation states", ["E[X] = E[E[X | Y]]", "E[X] = E[Y]", "E[X | Y] = E[X]", "E[XY] = E[X]E[Y]"], "A", "Tower property.", "Total expectation"],
        ["EASY", "The law of total variance is", ["Var(X) = E[Var(X | Y)] + Var(E[X | Y])", "Var(X) = Var(Y)", "Var(X) = E[Var(X | Y)] only", "Var(X) = E[X]²"], "A", "Within plus between.", "Total variance"],
        ["MEDIUM", "In the two-group example (means 2 and 6, equal weights), E[X] is", ["4", "3", "6", "2"], "A", "Average of conditional means.", "Total expectation"],
        ["MEDIUM", "With conditional variances 1 and 4, Var(X) is", ["6.5", "2.5", "4", "5"], "A", "2.5 + 4.", "Total variance"],
        ["HARD", "Roll a die to get N, then flip N fair coins. The expected number of heads is", ["1.75", "3.5", "3", "1.5"], "A", "E[N]/2.", "Total expectation"],
        ["HARD", "The variance of that number of heads is about", ["1.60", "0.875", "0.729", "2.92"], "A", "E[N/4] + Var(N/2).", "Total variance"],
      ],
    },
    "Central limit theorem": {
      lesson: [
        { id: "clt", type: "text", heading: "Statement", body: "The mean of n independent, identically distributed variables with mean µ and variance σ² is approximately N(µ, σ²/n) for large n, whatever the original distribution. Equivalently, their sum is approximately N(nµ, nσ²)." },
        { id: "se", type: "formula", label: "Standard error", expression: "SE(x̄) = σ/√n" },
      ],
      mcqs: [
        ["EASY", "The central limit theorem says the distribution of the sample mean tends to", ["normal", "uniform", "exponential", "the population's shape"], "A", "For large n.", "CLT"],
        ["EASY", "The standard error of the mean is", ["σ/√n", "σ/n", "σ√n", "σ²/n"], "A", "Shrinks with √n.", "Standard error"],
        ["MEDIUM", "σ = 10 and n = 25 give a standard error of", ["2", "0.4", "10", "50"], "A", "10/5.", "Standard error"],
        ["MEDIUM", "100 fair coin flips give a number of heads with mean and SD", ["50 and 5", "50 and 25", "50 and 10", "25 and 5"], "A", "np and √(npq).", "CLT"],
        ["HARD", "By the normal approximation (no continuity correction), P(more than 60 heads in 100 flips) is about", ["0.023", "0.16", "0.05", "0.001"], "A", "P(Z > 2).", "CLT"],
        ["HARD", "The sum of 48 independent Uniform(0, 1) variables has SD", ["2", "4", "√48", "0.29"], "A", "Variance 48/12.", "CLT"],
      ],
    },
    "Confidence intervals": {
      lesson: [
        { id: "ci", type: "formula", label: "Intervals", expression: "σ known: x̄ ± z σ/√n;  σ unknown: x̄ ± t s/√n (n − 1 df);  proportion: p̂ ± z√(p̂(1 − p̂)/n)" },
        { id: "width", type: "text", heading: "Width", body: "Width shrinks as 1/√n: halving it needs four times the sample. A 95% interval uses z = 1.96." },
      ],
      mcqs: [
        ["EASY", "A 95% interval with known σ uses z =", ["1.96", "1.645", "2.576", "1"], "A", "Two-sided 5%.", "z values"],
        ["EASY", "A larger sample makes a confidence interval", ["narrower", "wider", "unchanged", "biased"], "A", "∝ 1/√n.", "Width"],
        ["MEDIUM", "x̄ = 50, σ = 10 and n = 100 give a 95% half-width of", ["1.96", "19.6", "0.196", "1"], "A", "1.96 × 1.", "Known σ"],
        ["MEDIUM", "To halve a confidence interval's width, the sample size must be multiplied by", ["4", "2", "√2", "8"], "A", "Width ∝ 1/√n.", "Width"],
        ["HARD", "p̂ = 0.4 from n = 600 gives a 95% half-width of about", ["0.039", "0.02", "0.078", "0.4"], "A", "1.96 × 0.02.", "Proportion"],
        ["HARD", "n = 16, s = 4 and t₀.₀₂₅,₁₅ = 2.131 give a half-width of about", ["2.13", "1.96", "0.53", "8.5"], "A", "2.131 × 4/4.", "t interval"],
      ],
    },
    "Hypothesis tests: z, t and chi-squared": {
      lesson: [
        { id: "errors", type: "table", caption: "Errors", headers: ["Error", "Meaning"], rows: [["Type I (α)", "Rejecting a true H₀"], ["Type II (β)", "Not rejecting a false H₀; power = 1 − β"]] },
        { id: "stats", type: "formula", label: "Test statistics", expression: "z = (x̄ − µ₀)/(σ/√n);  t = (x̄ − µ₀)/(s/√n);  χ² = Σ (O − E)²/E" },
        { id: "df", type: "text", heading: "Chi-squared degrees of freedom", body: "Goodness of fit: k − 1 (minus fitted parameters). Independence in an r × c table: (r − 1)(c − 1)." },
      ],
      mcqs: [
        ["EASY", "A type I error is", ["rejecting a true null hypothesis", "accepting a false null", "a wrong sample size", "a computing error"], "A", "False alarm.", "Errors"],
        ["EASY", "A chi-squared test of independence in an r × c table has", ["(r − 1)(c − 1) df", "rc df", "r + c df", "rc − 1 df"], "A", "Margins fixed.", "Chi-squared"],
        ["MEDIUM", "µ₀ = 100, x̄ = 103, σ = 10 and n = 25 give z of", ["1.5", "3", "0.3", "7.5"], "A", "3/2.", "z-test"],
        ["MEDIUM", "A die rolled 60 times shows 8, 9, 10, 11, 12, 10. The χ² statistic is", ["1.0", "10", "0.6", "2.0"], "A", "(16 + 1 + 0 + 1 + 4 + 0)/10.", "Goodness of fit"],
        ["HARD", "That χ² statistic is compared with a critical value for how many degrees of freedom?", ["5", "6", "4", "59"], "A", "k − 1.", "Goodness of fit"],
        ["HARD", "n = 9, x̄ = 52, s = 3 and µ₀ = 50 give t of", ["2.0", "0.67", "6.0", "1.0"], "A", "2/(3/3).", "t-test"],
      ],
    },
  },

  "Linear Algebra": {
    "Projection, orthogonal and idempotent matrices": {
      lesson: [
        { id: "orth", type: "text", heading: "Orthogonal matrices", body: "QᵀQ = I: columns are orthonormal, lengths and angles are preserved, det Q = ±1 and every eigenvalue has |λ| = 1." },
        { id: "proj", type: "formula", label: "Projection matrices", expression: "onto col(A): P = A(AᵀA)⁻¹Aᵀ;  onto a vector a: P = aaᵀ/(aᵀa)", note: "P is symmetric and idempotent (P² = P); eigenvalues are 0 or 1; rank = trace. I − P projects onto the orthogonal complement." },
        { id: "ex", type: "example", title: "Worked example", question: "Project b = (2, 0) onto a = (1, 1).", steps: ["P = ½[[1, 1], [1, 1]].", "Pb = (1, 1)."], answer: "(1, 1)" },
      ],
      mcqs: [
        ["EASY", "A matrix is idempotent if", ["P² = P", "Pᵀ = P⁻¹", "P² = I", "det P = 1"], "A", "Applying twice changes nothing.", "Idempotent"],
        ["EASY", "An orthogonal matrix satisfies", ["QᵀQ = I", "Q² = Q", "Q = Qᵀ always", "det Q = 0"], "A", "Orthonormal columns.", "Orthogonal"],
        ["MEDIUM", "Projecting (2, 0) onto the line through (1, 1) gives", ["(1, 1)", "(2, 2)", "(2, 0)", "(0.5, 0.5)"], "A", "aaᵀb/(aᵀa).", "Projection"],
        ["MEDIUM", "The eigenvalues of a projection matrix are", ["0 or 1", "±1", "any real number", "only 1"], "A", "Idempotent.", "Projection"],
        ["HARD", "A projection onto a 3-dimensional subspace of ℝ⁵ has trace", ["3", "5", "2", "1"], "A", "Rank = trace.", "Projection"],
        ["HARD", "If P is a projection matrix, I − P is", ["the projection onto the orthogonal complement", "singular and not idempotent", "orthogonal", "the inverse of P"], "A", "Also symmetric idempotent.", "Projection"],
      ],
    },
    "Partitioned matrices": {
      lesson: [
        { id: "mult", type: "text", heading: "Block arithmetic", body: "Conformable blocks multiply like scalars (keeping order). A block-diagonal matrix is inverted block by block; a block-triangular matrix has det = product of the diagonal blocks' determinants." },
        { id: "schur", type: "formula", label: "Schur complement", expression: "M = [[A, B], [C, D]] ⇒ det M = det A · det(D − CA⁻¹B)" },
      ],
      mcqs: [
        ["EASY", "The inverse of a block-diagonal matrix is", ["block diagonal with each block inverted", "the transpose", "always singular", "the sum of blocks"], "A", "Blocks act separately.", "Inverse"],
        ["EASY", "The determinant of a block upper-triangular matrix is", ["the product of the diagonal blocks' determinants", "their sum", "zero", "the off-diagonal block's determinant"], "A", "Triangular structure.", "Determinant"],
        ["MEDIUM", "M = [[2I₂, B], [0, 3I₃]] has determinant", ["108", "36", "6", "72"], "A", "2² × 3³.", "Determinant"],
        ["MEDIUM", "The inverse of diag(2, 4) is", ["diag(0.5, 0.25)", "diag(2, 4)", "diag(4, 2)", "diag(−2, −4)"], "A", "Reciprocals.", "Inverse"],
        ["HARD", "A = [2], B = [1], C = [1], D = [3] give det M of", ["5", "6", "7", "4"], "A", "2 × (3 − ½).", "Schur complement"],
        ["HARD", "[[A, 0], [0, B]] times [[X], [Y]] equals", ["[[AX], [BY]]", "[[AY], [BX]]", "[[XA], [YB]]", "[[A + X], [B + Y]]"], "A", "Block multiplication.", "Block multiplication"],
      ],
    },
    "Quadratic forms": {
      lesson: [
        { id: "def", type: "formula", label: "Quadratic form", expression: "Q(x) = xᵀAx with A symmetric;  e.g. ax² + 2bxy + cy² ↔ [[a, b], [b, c]]" },
        { id: "pd", type: "text", heading: "Definiteness", body: "Positive definite ⇔ all eigenvalues > 0 ⇔ all leading principal minors > 0 (Sylvester). Mixed-sign eigenvalues mean indefinite. On the unit sphere, Q ranges from λ_min to λ_max." },
      ],
      mcqs: [
        ["EASY", "A symmetric matrix is positive definite when", ["all its eigenvalues are positive", "its determinant is positive", "its trace is positive", "all entries are positive"], "A", "Eigenvalue test.", "Definiteness"],
        ["EASY", "The matrix of x² + 4xy + y² is", ["[[1, 2], [2, 1]]", "[[1, 4], [4, 1]]", "[[1, 4], [0, 1]]", "[[4, 1], [1, 4]]"], "A", "Split 4xy equally.", "Matrix of a form"],
        ["MEDIUM", "Q = 2x² + 2xy + 2y² on the unit circle has a maximum of", ["3", "2", "4", "1"], "A", "λ_max of [[2, 1], [1, 2]].", "Extremes"],
        ["MEDIUM", "[[1, 2], [2, 1]] is", ["indefinite", "positive definite", "negative definite", "positive semidefinite"], "A", "Eigenvalues 3 and −1.", "Definiteness"],
        ["HARD", "[[2, 1, 0], [1, 2, 1], [0, 1, 2]] has leading minors 2, 3, 4, so it is", ["positive definite", "indefinite", "negative definite", "singular"], "A", "Sylvester's criterion.", "Definiteness"],
        ["HARD", "[[1, k], [k, 4]] is positive definite for", ["|k| < 2", "|k| < 4", "k > 0", "any k"], "A", "4 − k² > 0.", "Definiteness"],
      ],
    },
    "Singular value decomposition": {
      lesson: [
        { id: "svd", type: "formula", label: "SVD", expression: "A = UΣVᵀ;  σᵢ = √λᵢ(AᵀA);  ‖A‖₂ = σ_max;  ‖A‖_F² = Σσᵢ²" },
        { id: "uses", type: "text", heading: "Uses", body: "Rank = number of non-zero singular values. The best rank-k approximation keeps the k largest σ (Eckart–Young), with 2-norm error σ_k+1. Condition number = σ_max/σ_min; the pseudo-inverse is VΣ⁺Uᵀ." },
        { id: "ex", type: "example", title: "Worked example", question: "A = [[3, 0], [4, 5]].", steps: ["AᵀA = [[25, 20], [20, 25]], eigenvalues 45 and 5.", "σ = √45 ≈ 6.71, √5 ≈ 2.24."], answer: "σ ≈ 6.71 and 2.24" },
      ],
      mcqs: [
        ["EASY", "Singular values of A are the square roots of the eigenvalues of", ["AᵀA", "A", "A + Aᵀ", "A²"], "A", "Always non-negative.", "Definition"],
        ["EASY", "The rank of A equals the number of", ["non-zero singular values", "rows", "positive entries", "eigenvalues equal to 1"], "A", "SVD reveals rank.", "Rank"],
        ["MEDIUM", "A = [[3, 0], [4, 5]] has singular values of about", ["6.71 and 2.24", "5 and 3", "7 and 1", "45 and 5"], "A", "√45 and √5.", "Computation"],
        ["MEDIUM", "The same matrix has a 2-norm of about", ["6.71", "7.07", "5", "9"], "A", "σ_max.", "Norms"],
        ["HARD", "Its best rank-1 approximation has 2-norm error of about", ["2.24", "6.71", "0", "4.47"], "A", "σ₂.", "Eckart–Young"],
        ["HARD", "Its condition number (2-norm) is", ["3", "9", "1.5", "45"], "A", "√45/√5.", "Condition number"],
      ],
    },
  },

  Calculus: {
    "Single-variable optimization": {
      lesson: [
        { id: "cond", type: "text", heading: "Conditions", body: "Interior extrema have f′ = 0; f″ > 0 gives a minimum, f″ < 0 a maximum. On a closed interval, also check the endpoints. For a convex function, any local minimum is global." },
        { id: "algo", type: "formula", label: "Iterative methods", expression: "gradient descent: x ← x − η f′(x);  Newton: x ← x − f′(x)/f″(x)", note: "Newton's method reaches the minimum of a quadratic in one step." },
        { id: "ex", type: "example", title: "Worked example", question: "f(x) = x³ − 3x on [−2, 3].", steps: ["f′ = 0 at x = ±1: f(−1) = 2, f(1) = −2.", "Endpoints: f(−2) = −2, f(3) = 18."], answer: "Max 18 at x = 3; min −2" },
      ],
      mcqs: [
        ["EASY", "At an interior minimum of a smooth function,", ["f′ = 0 and f″ > 0", "f′ = 0 and f″ < 0", "f′ > 0", "f″ = 0 always"], "A", "Second-derivative test.", "Conditions"],
        ["EASY", "For a convex function, a local minimum is", ["also the global minimum", "never global", "a maximum", "a saddle"], "A", "Convexity.", "Convexity"],
        ["MEDIUM", "f(x) = x² − 4x + 7 has its minimum value", ["3 at x = 2", "7 at x = 0", "−4 at x = 2", "3 at x = −2"], "A", "Complete the square.", "Minimum"],
        ["MEDIUM", "Gradient descent on that f from x₀ = 0 with η = 0.1 gives x₁ =", ["0.4", "−0.4", "0.2", "2"], "A", "0 − 0.1 × (−4).", "Gradient descent"],
        ["HARD", "f(x) = x³ − 3x on [−2, 3] has a maximum of", ["18", "2", "−2", "0"], "A", "Endpoint x = 3.", "Closed interval"],
        ["HARD", "Newton's method on a quadratic converges in", ["one step", "two steps", "never", "infinitely many steps"], "A", "Exact second-order model.", "Newton"],
      ],
    },
  },

  "Programming and Data Structures": {
    "Python programming basics": {
      lesson: [
        { id: "types", type: "table", caption: "Built-in collections", headers: ["Type", "Mutable", "Note"], rows: [["list", "Yes", "Ordered; a[i:j] slices"], ["tuple", "No", "Ordered, hashable if elements are"], ["dict", "Yes", "Hash map: average O(1) lookup"], ["set", "Yes", "Unique elements"]] },
        { id: "ops", type: "text", heading: "Operators and idioms", body: "// is floor division (−7 // 2 = −4), % takes the sign of the divisor, ** is power. List comprehensions: [f(x) for x in xs if cond]. Assignment binds names, so b = a shares one list; use a.copy() for a shallow copy." },
      ],
      mcqs: [
        ["EASY", "Which Python type is immutable?", ["tuple", "list", "dict", "set"], "A", "Can't be changed after creation.", "Types"],
        ["EASY", "7 // 2 evaluates to", ["3", "3.5", "4", "1"], "A", "Floor division.", "Operators"],
        ["MEDIUM", "a = [1, 2, 3, 4, 5]; a[1:4] is", ["[2, 3, 4]", "[1, 2, 3, 4]", "[2, 3, 4, 5]", "[1, 2, 3]"], "A", "End index excluded.", "Slicing"],
        ["MEDIUM", "[x*x for x in range(4) if x % 2 == 0] is", ["[0, 4]", "[0, 1, 4, 9]", "[4]", "[1, 9]"], "A", "x = 0 and 2.", "Comprehensions"],
        ["HARD", "a = [1, 2]; b = a; b.append(3); print(a) prints", ["[1, 2, 3]", "[1, 2]", "[3]", "an error"], "A", "Same list object.", "References"],
        ["HARD", "−7 // 2 evaluates to", ["−4", "−3", "−3.5", "3"], "A", "Floors towards −∞.", "Operators"],
      ],
    },
  },

  Algorithms: {
    "Introduction to graph theory": {
      lesson: [
        { id: "facts", type: "table", caption: "Basic facts", headers: ["Fact", "Statement"], rows: [["Handshake lemma", "Σ degrees = 2|E|"], ["Trees", "n vertices, n − 1 edges, connected, acyclic"], ["Complete graph Kₙ", "n(n − 1)/2 edges"], ["Bipartite", "No odd cycle"], ["Cayley", "nⁿ⁻² labelled trees on n vertices"]] },
        { id: "rep", type: "text", heading: "Representations", body: "Adjacency matrices use O(V²) space and O(1) edge checks; adjacency lists use O(V + E) and suit sparse graphs." },
      ],
      mcqs: [
        ["EASY", "The sum of all vertex degrees equals", ["2|E|", "|E|", "|V|", "|V| + |E|"], "A", "Each edge counted twice.", "Handshake"],
        ["EASY", "A tree with n vertices has", ["n − 1 edges", "n edges", "n + 1 edges", "n² edges"], "A", "Minimally connected.", "Trees"],
        ["MEDIUM", "K₆ has how many edges?", ["15", "30", "6", "36"], "A", "6 × 5/2.", "Complete graphs"],
        ["MEDIUM", "A graph with degrees 3, 3, 2, 2, 2 has", ["6 edges", "12 edges", "5 edges", "10 edges"], "A", "12/2.", "Handshake"],
        ["HARD", "An adjacency list needs space of", ["O(V + E)", "O(V²)", "O(E²)", "O(V)"], "A", "One entry per edge end.", "Representations"],
        ["HARD", "The number of labelled trees on 4 vertices is", ["16", "12", "4", "64"], "A", "Cayley: 4².", "Cayley"],
      ],
    },
  },

  "Data Warehousing": {
    "Data and attribute types": {
      lesson: [
        { id: "types", type: "table", caption: "Attribute types", headers: ["Type", "Example", "Valid centre"], rows: [["Nominal", "Colour, city", "Mode"], ["Ordinal", "Grade, rank", "Median, mode"], ["Interval", "Temperature in °C, dates", "Mean (no true zero)"], ["Ratio", "Weight, income", "Mean (true zero)"]] },
        { id: "dist", type: "formula", label: "Proximity measures", expression: "Euclidean √Σ(xᵢ − yᵢ)²;  Manhattan Σ|xᵢ − yᵢ|;  Jaccard M₁₁/(M₁₁ + M₁₀ + M₀₁);  cosine x·y/(‖x‖‖y‖)" },
      ],
      mcqs: [
        ["EASY", "Temperature in °C is measured on", ["an interval scale", "a ratio scale", "a nominal scale", "an ordinal scale"], "A", "No true zero.", "Attribute types"],
        ["EASY", "The only valid central measure for nominal data is the", ["mode", "mean", "median", "geometric mean"], "A", "Categories only.", "Attribute types"],
        ["MEDIUM", "The Euclidean distance between (1, 2) and (4, 6) is", ["5", "7", "25", "3"], "A", "√(9 + 16).", "Distances"],
        ["MEDIUM", "The Manhattan distance between the same points is", ["7", "5", "12", "4"], "A", "3 + 4.", "Distances"],
        ["HARD", "Asymmetric binary vectors (1, 0, 1, 1) and (1, 1, 0, 1) have Jaccard similarity", ["0.5", "0.75", "0.25", "0.67"], "A", "2/(2 + 1 + 1).", "Jaccard"],
        ["HARD", "The cosine similarity of (1, 0, 1) and (1, 1, 0) is", ["0.5", "0.707", "1", "0"], "A", "1/(√2 √2).", "Cosine"],
      ],
    },
    "Data preprocessing: normalization and discretization": {
      lesson: [
        { id: "norm", type: "formula", label: "Normalisation", expression: "min–max v′ = (v − min)/(max − min);  z-score v′ = (v − µ)/σ;  decimal scaling v′ = v/10ʲ" },
        { id: "disc", type: "text", heading: "Discretisation", body: "Equal-width bins split the range evenly; equal-frequency bins hold the same number of values; entropy-based (supervised) splits use class labels. Binning can smooth noise by replacing values with bin means or boundaries." },
      ],
      mcqs: [
        ["EASY", "Min–max normalisation (default) maps values into", ["[0, 1]", "[−1, 1]", "(0, ∞)", "mean 0, SD 1"], "A", "Scales by the range.", "Normalisation"],
        ["EASY", "Equal-frequency binning puts in each bin", ["the same number of values", "the same range width", "one value", "only outliers"], "A", "Quantiles.", "Discretisation"],
        ["MEDIUM", "With min 20 and max 80, the value 50 min–max normalises to", ["0.5", "0.625", "0.4", "50"], "A", "30/60.", "Normalisation"],
        ["MEDIUM", "µ = 60 and σ = 10 give the value 75 a z-score of", ["1.5", "0.75", "15", "−1.5"], "A", "15/10.", "Normalisation"],
        ["HARD", "Three equal-width bins on [0, 30] place the value 25 in", ["bin 3", "bin 2", "bin 1", "no bin"], "A", "Bins of width 10.", "Discretisation"],
        ["HARD", "Decimal scaling of data whose largest magnitude is 986 maps 986 to", ["0.986", "9.86", "0.0986", "1"], "A", "Divide by 10³.", "Normalisation"],
      ],
    },
    "Sampling and data compression": {
      lesson: [
        { id: "samp", type: "table", caption: "Sampling", headers: ["Method", "Idea"], rows: [["Simple random without replacement", "C(N, n) possible samples"], ["Simple random with replacement", "Nⁿ ordered samples"], ["Stratified", "Sample each subgroup (often in proportion)"], ["Cluster", "Sample whole groups"]] },
        { id: "comp", type: "text", heading: "Data reduction", body: "Dimensionality reduction (PCA, wavelets), numerosity reduction (histograms, clustering, sampling) and compression. Lossless compression (e.g. run-length encoding) recovers data exactly; lossy compression trades accuracy for size." },
      ],
      mcqs: [
        ["EASY", "Stratified sampling", ["draws a sample from each subgroup", "draws whole clusters", "takes the first n records", "samples with replacement only"], "A", "Represents every stratum.", "Sampling"],
        ["EASY", "Lossless compression", ["recovers the original exactly", "discards detail", "always halves size", "only works on images"], "A", "Reversible.", "Compression"],
        ["MEDIUM", "Simple random samples of 2 without replacement from 5 records number", ["10", "25", "20", "5"], "A", "C(5, 2).", "Sampling"],
        ["MEDIUM", "Ordered samples of 2 with replacement from 5 records number", ["25", "10", "20", "32"], "A", "5².", "Sampling"],
        ["HARD", "Strata of 600, 300 and 100 with a proportional sample of 50 get", ["30, 15 and 5", "17, 17 and 16", "25, 15 and 10", "40, 8 and 2"], "A", "5% of each.", "Stratified"],
        ["HARD", "Run-length encoding of AAAABBBCCD is", ["4A3B2C1D", "A4B3C2D", "ABCD", "4A3B2C"], "A", "Count then symbol.", "Compression"],
      ],
    },
    "Multidimensional data models and schemas": {
      lesson: [
        { id: "schemas", type: "table", caption: "Schemas", headers: ["Schema", "Structure"], rows: [["Star", "One fact table joined to denormalised dimension tables"], ["Snowflake", "Dimension tables normalised into sub-tables"], ["Fact constellation (galaxy)", "Several fact tables sharing dimensions"]] },
        { id: "cube", type: "formula", label: "Data cube size", expression: "cuboids without hierarchies = 2ⁿ;  with Lᵢ levels per dimension = Π(Lᵢ + 1)" },
        { id: "fact", type: "text", heading: "Facts", body: "A fact table holds numeric measures plus foreign keys to the dimensions." },
      ],
      mcqs: [
        ["EASY", "A star schema has", ["one fact table surrounded by dimension tables", "only dimension tables", "several fact tables", "no keys"], "A", "Star shape.", "Schemas"],
        ["EASY", "A snowflake schema", ["normalises the dimension tables", "has no fact table", "denormalises the fact table", "uses no keys"], "A", "Dimensions branch out.", "Schemas"],
        ["MEDIUM", "A cube on 4 dimensions without hierarchies has how many cuboids?", ["16", "8", "4", "24"], "A", "2⁴.", "Cuboids"],
        ["MEDIUM", "A fact table stores", ["measures and foreign keys to dimensions", "only descriptive text", "dimension hierarchies", "user logins"], "A", "Numeric facts.", "Facts"],
        ["HARD", "Three dimensions with 3, 2 and 4 hierarchy levels give how many cuboids?", ["60", "24", "9", "120"], "A", "4 × 3 × 5.", "Cuboids"],
        ["HARD", "A fact constellation is", ["several fact tables sharing dimension tables", "a single denormalised table", "a snowflake with one dimension", "an OLAP operation"], "A", "Galaxy schema.", "Schemas"],
      ],
    },
    "OLAP, concept hierarchies and measures": {
      lesson: [
        { id: "ops", type: "table", caption: "OLAP operations", headers: ["Operation", "Effect"], rows: [["Roll-up", "Aggregate up a hierarchy (city → country) or drop a dimension"], ["Drill-down", "Go to finer detail"], ["Slice", "Fix one value of one dimension"], ["Dice", "Select a sub-cube on several dimensions"], ["Pivot", "Rotate the view"]] },
        { id: "meas", type: "table", caption: "Measures", headers: ["Kind", "Examples", "Computed from partitions?"], rows: [["Distributive", "sum, count, min, max", "Yes, directly"], ["Algebraic", "average (= sum/count), std", "Yes, from a few distributive values"], ["Holistic", "median, mode, rank", "No bounded summary"]] },
      ],
      mcqs: [
        ["EASY", "Rolling location up from city to country", ["aggregates up the concept hierarchy", "adds detail", "selects one city", "rotates the cube"], "A", "Coarser level.", "OLAP"],
        ["EASY", "A slice", ["fixes one value of one dimension", "selects ranges on several dimensions", "aggregates everything", "rotates axes"], "A", "2-D view.", "OLAP"],
        ["MEDIUM", "The average is", ["an algebraic measure", "a distributive measure", "a holistic measure", "not a measure"], "A", "sum/count.", "Measures"],
        ["MEDIUM", "The median is", ["a holistic measure", "a distributive measure", "an algebraic measure", "a dimension"], "A", "Needs all values.", "Measures"],
        ["HARD", "Sum is", ["a distributive measure", "an algebraic measure", "a holistic measure", "a concept hierarchy"], "A", "Sum of partial sums.", "Measures"],
        ["HARD", "Partitions with (sum, count) of (100, 4) and (50, 6) have an overall average of", ["15", "16.7", "25", "8.3"], "A", "150/10, not the mean of averages.", "Algebraic measures"],
      ],
    },
  },
};
