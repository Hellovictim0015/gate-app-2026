// ST · Non-parametric Statistics, Multivariate Analysis and Regression Analysis topics: lessons and practice MCQs
// (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const ST_METHODS: Record<string, Record<string, TopicContent>> = {
  "Non-parametric Statistics": {
    "Empirical distribution function": {
      lesson: [
        { id: "f", type: "formula", label: "Definition and moments", expression: "Fₙ(x) = (1/n) Σ 1(Xᵢ ≤ x);  nFₙ(x) ~ Bin(n, F(x));  E Fₙ(x) = F(x);  Var Fₙ(x) = F(x)[1 − F(x)]/n" },
        { id: "prop", type: "text", heading: "Properties", body: "Fₙ is a step function jumping 1/n at each observation; it is the non-parametric MLE of F. Pointwise it is unbiased, consistent and asymptotically normal. Glivenko–Cantelli: sup|Fₙ − F| → 0 almost surely. The DKW inequality P(sup|Fₙ − F| > ε) ≤ 2e^(−2nε²) gives distribution-free confidence bands." },
      ],
      mcqs: [
        ["EASY", "The empirical CDF jumps by 1/n at", ["each observation (no ties)", "each integer", "the median only", "the mean"], "A", "Step function.", "Definition"],
        ["EASY", "E[Fₙ(x)] equals", ["F(x)", "F(x)/n", "1/2", "nF(x)"], "A", "Unbiased.", "Moments"],
        ["MEDIUM", "nFₙ(x) has distribution", ["Bin(n, F(x))", "Poisson(nF(x))", "N(0, 1)", "U(0, n)"], "A", "Count of indicators.", "Distribution"],
        ["MEDIUM", "Var Fₙ(x) is largest where F(x) equals", ["1/2", "0", "1", "1/4"], "A", "F(1 − F).", "Moments"],
        ["HARD", "Uniform almost-sure convergence of Fₙ to F is the", ["Glivenko–Cantelli theorem", "Kolmogorov zero–one law", "Lindeberg CLT", "Slutsky lemma"], "A", "Fundamental theorem.", "Asymptotics"],
        ["HARD", "The DKW inequality bounds P(sup|Fₙ − F| > ε) by", ["2e^(−2nε²)", "1/(nε²)", "e^(−nε)", "2ε√n"], "A", "Distribution-free.", "Bands"],
      ],
    },
    "Chi-square goodness-of-fit and contingency tests": {
      lesson: [
        { id: "f", type: "formula", label: "Pearson statistic", expression: "χ² = Σ(Oᵢ − Eᵢ)²/Eᵢ;  goodness of fit df = k − 1 − (parameters estimated);  r × c table df = (r − 1)(c − 1), Eᵢⱼ = (row total)(column total)/n" },
        { id: "ex", type: "example", title: "Fair die", question: "60 rolls give 8, 12, 9, 11, 10, 10. Test fairness.", steps: ["Eᵢ = 10", "χ² = (4 + 4 + 1 + 1 + 0 + 0)/10 = 1.0, df = 5", "χ²₀.₀₅,₅ = 11.07"], answer: "Do not reject fairness" },
        { id: "rule", type: "callout", variant: "note", body: "The χ² approximation needs expected counts of about 5 or more; merge sparse cells or use Fisher's exact test for small 2 × 2 tables. Yates' continuity correction is sometimes applied to 2 × 2 tables." },
      ],
      mcqs: [
        ["EASY", "Degrees of freedom for a 3 × 4 contingency table are", ["6", "12", "7", "11"], "A", "(3 − 1)(4 − 1).", "Contingency"],
        ["EASY", "The expected count in cell (i, j) of a contingency table is", ["row total × column total / n", "n/(rc)", "row total + column total", "Oᵢⱼ²/n"], "A", "Independence.", "Contingency"],
        ["MEDIUM", "For a fair-die test with counts 8, 12, 9, 11, 10, 10, χ² equals", ["1.0", "10", "0.1", "2.0"], "A", "10/10.", "Goodness of fit"],
        ["MEDIUM", "Fitting a Poisson with λ estimated to 6 cells gives df", ["4", "5", "6", "3"], "A", "6 − 1 − 1.", "Degrees of freedom"],
        ["HARD", "For small expected counts in a 2 × 2 table, a preferred alternative is", ["Fisher's exact test", "the z-test for means", "the F-test", "the Wald test"], "A", "Hypergeometric.", "Small samples"],
        ["HARD", "Pearson's χ² is asymptotically equivalent to", ["the likelihood ratio G-statistic", "the t-statistic", "Kendall's τ", "the sign statistic"], "A", "Same limit.", "Relations"],
      ],
    },
    "Kolmogorov–Smirnov test": {
      lesson: [
        { id: "f", type: "formula", label: "Statistics", expression: "one sample: Dₙ = sup|Fₙ(x) − F₀(x)|;  two sample: D = sup|Fₘ(x) − Gₙ(x)|;  √n Dₙ →d Kolmogorov distribution" },
        { id: "prop", type: "text", heading: "Use", body: "Under H₀ with continuous F₀ fully specified, Dₙ is distribution-free. Large-sample 5% critical value ≈ 1.36/√n (1% ≈ 1.63/√n). Estimating parameters from the data invalidates the standard tables (Lilliefors correction for normality). KS is more sensitive near the centre than in the tails (Anderson–Darling weights the tails)." },
      ],
      mcqs: [
        ["EASY", "The one-sample KS statistic is", ["sup|Fₙ(x) − F₀(x)|", "Σ(Oᵢ − Eᵢ)²/Eᵢ", "the sample range", "Σ ranks"], "A", "Maximum distance.", "Definition"],
        ["EASY", "Under H₀ with continuous F₀, Dₙ is", ["distribution-free", "normal", "chi-square", "dependent on F₀"], "A", "Probability integral transform.", "Properties"],
        ["MEDIUM", "The approximate 5% critical value for n = 100 is", ["0.136", "1.36", "0.05", "0.0136"], "A", "1.36/√n.", "Critical values"],
        ["MEDIUM", "The two-sample KS test compares", ["two empirical CDFs", "two means", "two variances", "two medians only"], "A", "sup|Fₘ − Gₙ|.", "Two sample"],
        ["HARD", "Testing normality with μ, σ estimated from the data requires", ["the Lilliefors correction", "the standard KS table", "a χ² with n df", "no change"], "A", "Critical values shrink.", "Estimated parameters"],
        ["HARD", "Compared with Anderson–Darling, KS is less sensitive to deviations in the", ["tails", "centre", "median", "mode"], "A", "AD weights tails.", "Power"],
      ],
    },
    "Run test": {
      lesson: [
        { id: "def", type: "text", heading: "Wald–Wolfowitz runs", body: "A run is a maximal block of identical symbols. Too few runs suggest clustering or trend; too many suggest alternation. The test checks randomness of a sequence, or (two-sample version) whether two samples come from the same distribution after pooling and ordering." },
        { id: "f", type: "formula", label: "Moments of the number of runs R", expression: "E[R] = 2n₁n₂/(n₁ + n₂) + 1;  Var R = 2n₁n₂(2n₁n₂ − n₁ − n₂)/[(n₁ + n₂)²(n₁ + n₂ − 1)]" },
      ],
      mcqs: [
        ["EASY", "The run test is used to test", ["randomness of a sequence", "equality of variances", "normality of means", "regression slopes"], "A", "Clustering vs alternation.", "Purpose"],
        ["EASY", "The sequence AAABBBAA has how many runs?", ["3", "2", "8", "4"], "A", "AAA, BBB, AA.", "Counting"],
        ["MEDIUM", "With n₁ = n₂ = 10, the expected number of runs is", ["11", "10", "20", "5"], "A", "200/20 + 1.", "Moments"],
        ["MEDIUM", "Very few runs suggest", ["clustering or trend", "perfect randomness", "alternation", "a larger sample"], "A", "Blocks.", "Interpretation"],
        ["HARD", "ABABABABAB has 10 runs, which suggests", ["systematic alternation", "clustering", "randomness", "a trend"], "A", "Maximum runs.", "Interpretation"],
        ["HARD", "Above/below-median runs in a time series test for", ["serial dependence or trend", "normality", "heteroscedasticity only", "outliers only"], "A", "Dichotomise then count runs.", "Applications"],
      ],
    },
    "Sign test": {
      lesson: [
        { id: "def", type: "text", heading: "Procedure", body: "To test H₀: median = m₀, count S = number of observations above m₀ (discard ties). Under H₀, S ~ Bin(n, 1/2). For paired data, use the signs of differences. It needs only continuity and is robust, but less powerful than Wilcoxon or t when their assumptions hold (efficiency 0.64 relative to t for normal data)." },
        { id: "ex", type: "example", title: "Ten pairs", question: "9 of 10 differences are positive. Find the one-sided p-value.", steps: ["P(S ≥ 9) = [C(10, 9) + C(10, 10)]/2¹⁰", "= 11/1024"], answer: "≈ 0.0107" },
        { id: "ls", type: "callout", variant: "note", body: "Large samples: z = (S − n/2)/(√n/2)." },
      ],
      mcqs: [
        ["EASY", "Under H₀, the sign test statistic follows", ["Bin(n, 1/2)", "N(0, 1) exactly", "Poisson(n/2)", "t"], "A", "Equally likely signs.", "Distribution"],
        ["EASY", "The sign test concerns the", ["median", "mean", "variance", "range"], "A", "P(X > m₀) = 1/2.", "Purpose"],
        ["MEDIUM", "With 9 of 10 positive differences, the one-sided p-value is about", ["0.011", "0.05", "0.001", "0.1"], "A", "11/1024.", "Computation"],
        ["MEDIUM", "In the sign test, observations equal to m₀ are usually", ["discarded", "counted as positive", "counted as negative", "doubled"], "A", "Ties.", "Procedure"],
        ["HARD", "For normal data, the asymptotic relative efficiency of the sign test to the t-test is", ["2/π ≈ 0.64", "0.955", "1", "3/π"], "A", "Standard result.", "Efficiency"],
        ["HARD", "With n = 100 and S = 60, the large-sample z is", ["2", "1", "6", "0.6"], "A", "(60 − 50)/5.", "Large sample"],
      ],
    },
    "Wilcoxon signed-rank test": {
      lesson: [
        { id: "def", type: "text", heading: "Procedure", body: "For a symmetric distribution, test the centre θ₀: rank |Xᵢ − θ₀| (discard zeros) and sum the ranks of positive differences, W⁺. It uses magnitudes as well as signs, so it is more powerful than the sign test (ARE 3/π ≈ 0.955 relative to t for normal data)." },
        { id: "f", type: "formula", label: "Null moments", expression: "W⁺ + W⁻ = n(n + 1)/2;  E[W⁺] = n(n + 1)/4;  Var W⁺ = n(n + 1)(2n + 1)/24" },
      ],
      mcqs: [
        ["EASY", "The Wilcoxon signed-rank test assumes the distribution is", ["symmetric", "normal", "exponential", "discrete"], "A", "Symmetry about θ₀.", "Assumptions"],
        ["EASY", "W⁺ + W⁻ for n non-zero differences equals", ["n(n + 1)/2", "n", "n²", "n(n − 1)/2"], "A", "Sum of ranks.", "Moments"],
        ["MEDIUM", "For n = 10, E[W⁺] under H₀ is", ["27.5", "55", "10", "5"], "A", "110/4.", "Moments"],
        ["MEDIUM", "For n = 10, Var W⁺ under H₀ is", ["96.25", "27.5", "55", "385"], "A", "10 × 11 × 21/24.", "Moments"],
        ["HARD", "For normal data, the ARE of the signed-rank test relative to the t-test is", ["3/π ≈ 0.955", "2/π", "1", "0.5"], "A", "Pitman efficiency.", "Efficiency"],
        ["HARD", "Differences −1, 2, 3, −4 give W⁺ equal to", ["5", "3", "7", "10"], "A", "Ranks of 2 and 3.", "Computation"],
      ],
    },
    "Mann–Whitney U test": {
      lesson: [
        { id: "def", type: "text", heading: "Two independent samples", body: "Pool and rank both samples. U₁ = R₁ − n₁(n₁ + 1)/2, where R₁ is the rank sum of sample 1; equivalently U₁ counts pairs with X > Y. U₁ + U₂ = n₁n₂. Equivalent to the Wilcoxon rank-sum test; it detects location shifts without normality." },
        { id: "f", type: "formula", label: "Null moments", expression: "E[U] = n₁n₂/2;  Var U = n₁n₂(n₁ + n₂ + 1)/12" },
      ],
      mcqs: [
        ["EASY", "The Mann–Whitney test compares", ["two independent samples", "paired observations", "three or more samples", "a sample with a known median"], "A", "Rank-sum test.", "Purpose"],
        ["EASY", "U₁ + U₂ equals", ["n₁n₂", "n₁ + n₂", "(n₁ + n₂)²", "n₁n₂/2"], "A", "All pairs.", "Moments"],
        ["MEDIUM", "With n₁ = n₂ = 10, E[U] under H₀ is", ["50", "100", "10", "55"], "A", "n₁n₂/2.", "Moments"],
        ["MEDIUM", "With n₁ = n₂ = 10, Var U under H₀ is", ["175", "50", "100", "210"], "A", "100 × 21/12.", "Moments"],
        ["HARD", "If sample 1 (n₁ = 4) has rank sum 26, U₁ equals", ["16", "26", "10", "6"], "A", "26 − 10.", "Computation"],
        ["HARD", "The Mann–Whitney test is equivalent to the", ["Wilcoxon rank-sum test", "sign test", "Kruskal–Wallis test with k = 3", "run test"], "A", "Linear relation.", "Relations"],
      ],
    },
    "Kruskal–Wallis test": {
      lesson: [
        { id: "f", type: "formula", label: "Statistic", expression: "H = [12/(N(N + 1))] Σ Rᵢ²/nᵢ − 3(N + 1) ≈ χ²ₖ₋₁ under H₀" },
        { id: "use", type: "text", heading: "Use", body: "The rank-based analogue of one-way ANOVA for k ≥ 2 independent samples; with k = 2 it is equivalent to the Mann–Whitney test. Ties need a correction. A significant H is followed by pairwise comparisons (e.g. Dunn's test). Friedman's test is the analogue for randomised block designs." },
      ],
      mcqs: [
        ["EASY", "Kruskal–Wallis is the non-parametric analogue of", ["one-way ANOVA", "paired t-test", "regression", "chi-square test"], "A", "k groups.", "Purpose"],
        ["EASY", "Its statistic is approximately χ² with df", ["k − 1", "N − 1", "N − k", "k"], "A", "Groups minus one.", "Distribution"],
        ["MEDIUM", "With k = 2 groups, Kruskal–Wallis is equivalent to", ["Mann–Whitney", "the sign test", "Spearman's test", "Friedman's test"], "A", "Two-sample ranks.", "Relations"],
        ["MEDIUM", "For a randomised block design, the rank analogue is", ["Friedman's test", "Kruskal–Wallis", "Mann–Whitney", "KS"], "A", "Ranks within blocks.", "Relations"],
        ["HARD", "If all group mean ranks equal (N + 1)/2, H equals", ["0", "1", "k − 1", "N"], "A", "Perfect agreement with H₀.", "Computation"],
        ["HARD", "Three groups of 5 with rank sums 15, 40, 65 give H of", ["12.5", "8.0", "4.5", "25"], "A", "(12/240)(45 + 320 + 845) − 48.", "Computation"],
      ],
    },
    "Spearman and Kendall rank correlation": {
      lesson: [
        { id: "f", type: "formula", label: "Coefficients", expression: "Spearman ρₛ = 1 − 6Σdᵢ²/[n(n² − 1)];  Kendall τ = (C − D)/[n(n − 1)/2]" },
        { id: "ex", type: "example", title: "Five pairs", question: "Rank differences d = 1, −1, 0, 1, −1. Find ρₛ.", steps: ["Σd² = 4", "ρₛ = 1 − 24/(5 × 24) = 1 − 0.2"], answer: "0.8" },
        { id: "prop", type: "text", heading: "Properties", body: "Both lie in [−1, 1], measure monotone (not only linear) association and are invariant to monotone transformations. Spearman's ρₛ is Pearson's r applied to ranks. Under independence E τ = 0 and Var τ = 2(2n + 5)/[9n(n − 1)]; τ is usually smaller in magnitude than ρₛ." },
      ],
      mcqs: [
        ["EASY", "Spearman's coefficient is Pearson's correlation applied to", ["ranks", "raw values", "logarithms", "deviations from the mean"], "A", "Definition.", "Spearman"],
        ["EASY", "Rank correlations are invariant to", ["monotone increasing transformations", "any transformation", "adding noise", "reordering only one variable"], "A", "Ranks unchanged.", "Properties"],
        ["MEDIUM", "With n = 5 and Σd² = 4, Spearman's ρₛ is", ["0.8", "0.6", "0.96", "0.2"], "A", "1 − 24/120.", "Spearman"],
        ["MEDIUM", "With 4 observations, 5 concordant and 1 discordant pair, Kendall's τ is", ["2/3", "5/6", "1/2", "4/5"], "A", "4/6.", "Kendall"],
        ["HARD", "Perfectly reversed rankings give Spearman's ρₛ of", ["−1", "0", "1", "−0.5"], "A", "Maximum Σd².", "Spearman"],
        ["HARD", "Under independence, Var τ for n = 10 is", ["2(25)/(810) ≈ 0.062", "1/9", "0.5", "0.01"], "A", "2(2n + 5)/[9n(n − 1)].", "Kendall"],
      ],
    },
  },

  "Multivariate Analysis": {
    "Multivariate normal distribution and its properties": {
      lesson: [
        { id: "f", type: "formula", label: "Nₚ(μ, Σ) density", expression: "f(x) = (2π)^(−p/2) |Σ|^(−1/2) exp[−(x − μ)ᵀΣ⁻¹(x − μ)/2]" },
        { id: "prop", type: "table", caption: "Properties", headers: ["Property", "Statement"], rows: [["Linear maps", "AX + b ~ N(Aμ + b, AΣAᵀ)"], ["Characterisation", "X is MVN iff every aᵀX is univariate normal"], ["Independence", "Components are independent iff the corresponding covariances are zero"], ["Quadratic form", "(X − μ)ᵀΣ⁻¹(X − μ) ~ χ²ₚ"], ["Contours", "Ellipsoids with axes along eigenvectors of Σ"]] },
      ],
      mcqs: [
        ["EASY", "If X ~ Nₚ(μ, Σ), then AX + b is distributed as", ["N(Aμ + b, AΣAᵀ)", "N(Aμ, Σ)", "N(μ + b, AΣ)", "χ²ₚ"], "A", "Linear transformation.", "Linear maps"],
        ["EASY", "For an MVN vector, zero covariance between two components implies", ["independence", "dependence", "equal means", "unit variance"], "A", "Density factorises.", "Independence"],
        ["MEDIUM", "(X − μ)ᵀΣ⁻¹(X − μ) for X ~ Nₚ(μ, Σ) follows", ["χ²ₚ", "Nₚ", "tₚ", "Fₚ,₁"], "A", "Sum of p squared standard normals.", "Quadratic forms"],
        ["MEDIUM", "X is multivariate normal if and only if", ["every linear combination aᵀX is normal", "each component is normal", "the components are independent", "Σ is diagonal"], "A", "Cramér–Wold.", "Characterisation"],
        ["HARD", "If X ~ N₂(0, [[4, 2], [2, 3]]), Var(X₁ − X₂) is", ["3", "7", "11", "1"], "A", "4 + 3 − 4.", "Linear maps"],
        ["HARD", "The density contours of an MVN are", ["ellipsoids", "rectangles", "hyperbolas", "lines"], "A", "Quadratic form constant.", "Geometry"],
      ],
    },
    "Marginal and conditional multivariate normal distributions": {
      lesson: [
        { id: "f", type: "formula", label: "Partition X = (X₁, X₂)", expression: "X₁ ~ N(μ₁, Σ₁₁);  X₁ | X₂ = x₂ ~ N(μ₁ + Σ₁₂Σ₂₂⁻¹(x₂ − μ₂), Σ₁₁ − Σ₁₂Σ₂₂⁻¹Σ₂₁)" },
        { id: "note", type: "text", heading: "Interpretation", body: "Marginals of an MVN are MVN (drop rows and columns of μ and Σ). The conditional mean is linear in x₂ (multivariate regression); the conditional covariance (the Schur complement) does not depend on x₂. X₁ − Σ₁₂Σ₂₂⁻¹X₂ is independent of X₂." },
      ],
      mcqs: [
        ["EASY", "Marginals of a multivariate normal are", ["multivariate normal", "uniform", "chi-square", "t"], "A", "Sub-vector.", "Marginals"],
        ["EASY", "The conditional covariance Σ₁₁ − Σ₁₂Σ₂₂⁻¹Σ₂₁ depends on x₂", ["not at all", "linearly", "quadratically", "exponentially"], "A", "Homoscedastic.", "Conditionals"],
        ["MEDIUM", "The conditional mean of X₁ given X₂ = x₂ is", ["μ₁ + Σ₁₂Σ₂₂⁻¹(x₂ − μ₂)", "μ₁", "Σ₁₂x₂", "μ₂ + Σ₂₁Σ₁₁⁻¹x₁"], "A", "Regression.", "Conditionals"],
        ["MEDIUM", "For X ~ N₂(0, [[4, 2], [2, 3]]), Var(X₁ | X₂) is", ["8/3", "4", "2", "3"], "A", "4 − 4/3.", "Conditionals"],
        ["HARD", "In the same example, E[X₁ | X₂ = 3] is", ["2", "3", "1.5", "4"], "A", "(2/3) × 3.", "Conditionals"],
        ["HARD", "X₁ − Σ₁₂Σ₂₂⁻¹X₂ is", ["independent of X₂", "equal to X₂", "always zero", "chi-square"], "A", "Zero covariance in an MVN.", "Independence"],
      ],
    },
    "MLE of the mean vector and dispersion matrix": {
      lesson: [
        { id: "f", type: "formula", label: "Estimators from n observations", expression: "μ̂ = X̄;  Σ̂ = (1/n) Σ(Xᵢ − X̄)(Xᵢ − X̄)ᵀ;  unbiased S = nΣ̂/(n − 1)" },
        { id: "dist", type: "text", heading: "Sampling distributions", body: "X̄ ~ Nₚ(μ, Σ/n), (n − 1)S ~ Wₚ(n − 1, Σ), and X̄ and S are independent. (X̄, S) is complete sufficient, so X̄ and S are UMVUEs. Σ̂ is positive definite with probability one only when n > p." },
      ],
      mcqs: [
        ["EASY", "The MLE of the mean vector is", ["X̄", "the median vector", "S", "Σ̂⁻¹X̄"], "A", "Standard.", "Mean"],
        ["EASY", "The MLE of Σ divides the cross-product matrix by", ["n", "n − 1", "n − p", "p"], "A", "Biased.", "Dispersion"],
        ["MEDIUM", "X̄ from a p-variate normal sample is distributed as", ["Nₚ(μ, Σ/n)", "Nₚ(μ, Σ)", "Wₚ(n, Σ)", "χ²ₚ"], "A", "Averaging.", "Sampling"],
        ["MEDIUM", "(n − 1)S has the distribution", ["Wₚ(n − 1, Σ)", "Wₚ(n, Σ)", "Nₚ(0, Σ)", "χ²ₙ₋₁"], "A", "Wishart.", "Sampling"],
        ["HARD", "The sample covariance matrix is non-singular almost surely only if", ["n > p", "n = p", "n < p", "p = 1"], "A", "Rank ≤ n − 1.", "Existence"],
        ["HARD", "In MVN samples, X̄ and S are", ["independent", "perfectly correlated", "identically distributed", "both Wishart"], "A", "Multivariate analogue.", "Sampling"],
      ],
    },
    "Wishart distribution": {
      lesson: [
        { id: "def", type: "formula", label: "Definition", expression: "Zᵢ i.i.d. Nₚ(0, Σ): W = Σᵢ₌₁ⁿ ZᵢZᵢᵀ ~ Wₚ(n, Σ);  E[W] = nΣ" },
        { id: "prop", type: "table", caption: "Properties", headers: ["Property", "Statement"], rows: [["p = 1", "W₁(n, σ²) = σ²χ²ₙ"], ["Additivity", "Independent Wₚ(m, Σ) + Wₚ(n, Σ) = Wₚ(m + n, Σ)"], ["Transformation", "AWAᵀ ~ W_q(n, AΣAᵀ) for q × p A"], ["Quadratic form", "aᵀWa/aᵀΣa ~ χ²ₙ"], ["Diagonal blocks", "Wᵢᵢ ~ Wishart with Σᵢᵢ"]] },
      ],
      mcqs: [
        ["EASY", "The Wishart distribution generalises the", ["chi-square distribution", "t distribution", "Cauchy distribution", "binomial distribution"], "A", "p = 1 case.", "Definition"],
        ["EASY", "E[W] for W ~ Wₚ(n, Σ) is", ["nΣ", "Σ", "Σ/n", "n²Σ"], "A", "Sum of n outer products.", "Moments"],
        ["MEDIUM", "W₁(n, σ²) is", ["σ²χ²ₙ", "N(0, nσ²)", "Gamma(n, σ)", "tₙ"], "A", "One dimension.", "Special case"],
        ["MEDIUM", "Independent Wₚ(5, Σ) + Wₚ(7, Σ) is", ["Wₚ(12, Σ)", "Wₚ(12, 2Σ)", "Wₚ(35, Σ)", "not Wishart"], "A", "Additivity.", "Additivity"],
        ["HARD", "For W ~ Wₚ(n, Σ) and fixed a, aᵀWa/(aᵀΣa) follows", ["χ²ₙ", "χ²ₚ", "Fₚ,ₙ", "N(0, 1)"], "A", "Projection.", "Quadratic forms"],
        ["HARD", "If W ~ Wₚ(n, Σ), then AWAᵀ for a q × p matrix A (rank q) is", ["W_q(n, AΣAᵀ)", "Wₚ(n, Σ)", "W_q(q, Σ)", "Nₚ(0, AΣ)"], "A", "Transformation.", "Transformation"],
      ],
    },
    "Hotelling's T² test": {
      lesson: [
        { id: "f", type: "formula", label: "One-sample T²", expression: "T² = n(X̄ − μ₀)ᵀS⁻¹(X̄ − μ₀);  (n − p)T²/[p(n − 1)] ~ F_(p, n−p) under H₀" },
        { id: "use", type: "text", heading: "Uses", body: "T² generalises the squared t-statistic to vectors and is invariant to non-singular linear transformations. It is the LRT for H₀: μ = μ₀. Two-sample T² uses the pooled covariance; simultaneous confidence intervals for aᵀμ follow from the T² distribution. With p = 1, T² = t²." },
        { id: "ex", type: "example", title: "Converting to F", question: "n = 20, p = 2, T² = 10. Find the F statistic.", steps: ["(n − p)/[p(n − 1)] = 18/38", "F = 10 × 18/38"], answer: "≈ 4.74 on (2, 18) df" },
      ],
      mcqs: [
        ["EASY", "Hotelling's T² generalises the", ["t-test to multivariate means", "F-test for variances", "chi-square test of independence", "sign test"], "A", "Vector mean.", "Purpose"],
        ["EASY", "With p = 1, T² reduces to", ["t²", "z", "χ²₁", "F with (2, n) df"], "A", "Scalar case.", "Special case"],
        ["MEDIUM", "(n − p)T²/[p(n − 1)] follows", ["F_(p, n−p)", "F_(n, p)", "χ²ₚ", "tₙ₋ₚ"], "A", "Standard.", "Distribution"],
        ["MEDIUM", "With n = 20, p = 2 and T² = 10, the F statistic is about", ["4.74", "10", "5", "2.37"], "A", "10 × 18/38.", "Computation"],
        ["HARD", "T² is invariant under", ["non-singular linear transformations of the data", "only orthogonal rotations", "no transformations", "adding noise"], "A", "S⁻¹ absorbs scaling.", "Invariance"],
        ["HARD", "Hotelling's one-sample T² test is the", ["likelihood ratio test for μ = μ₀", "UMP test for all alternatives", "score test for Σ", "sign test"], "A", "Λ is monotone in T².", "Relations"],
      ],
    },
    "Multiple and partial correlation coefficients": {
      lesson: [
        { id: "par", type: "formula", label: "Partial correlation", expression: "r₁₂.₃ = (r₁₂ − r₁₃r₂₃)/√[(1 − r₁₃²)(1 − r₂₃²)]" },
        { id: "mul", type: "formula", label: "Multiple correlation", expression: "R²₁.₂₃ = (r₁₂² + r₁₃² − 2r₁₂r₁₃r₂₃)/(1 − r₂₃²) = 1 − |R|/R₁₁" },
        { id: "int", type: "text", heading: "Interpretation", body: "The partial correlation measures association between X₁ and X₂ after removing the linear effect of X₃ (correlation of residuals). The multiple correlation R₁.₂₃ is the correlation between X₁ and its best linear predictor from X₂, X₃; 0 ≤ R ≤ 1 and R ≥ |r₁₂|, |r₁₃|. R² equals the regression coefficient of determination." },
      ],
      mcqs: [
        ["EASY", "Partial correlation measures association", ["after removing the linear effect of other variables", "including all other variables", "between ranks", "in time"], "A", "Residual correlation.", "Partial"],
        ["EASY", "The multiple correlation coefficient lies in", ["[0, 1]", "[−1, 1]", "[0, ∞)", "[1, 2]"], "A", "Correlation with a predictor.", "Multiple"],
        ["MEDIUM", "With r₁₂ = 0.6, r₁₃ = r₂₃ = 0.5, r₁₂.₃ is about", ["0.467", "0.6", "0.35", "0.75"], "A", "0.35/0.75.", "Partial"],
        ["MEDIUM", "With the same values, R²₁.₂₃ is about", ["0.413", "0.36", "0.61", "0.25"], "A", "0.31/0.75.", "Multiple"],
        ["HARD", "The multiple correlation R₁.₂₃ is always", ["at least |r₁₂| and |r₁₃|", "less than |r₁₂|", "equal to r₁₂ + r₁₃", "negative when r₁₂ < 0"], "A", "Best linear predictor.", "Multiple"],
        ["HARD", "If r₁₂ = r₁₃r₂₃, then r₁₂.₃ equals", ["0", "1", "r₁₂", "−1"], "A", "Numerator vanishes.", "Partial"],
      ],
    },
  },

  "Regression Analysis": {
    "Simple linear regression": {
      lesson: [
        { id: "f", type: "formula", label: "Least squares", expression: "Y = β₀ + β₁x + ε;  β̂₁ = Sxy/Sxx;  β̂₀ = ȳ − β̂₁x̄;  σ̂² = SSE/(n − 2)" },
        { id: "ex", type: "example", title: "Fitting a line", question: "Sxy = 20, Sxx = 10, x̄ = 3, ȳ = 10. Find the fitted line.", steps: ["β̂₁ = 2", "β̂₀ = 10 − 6 = 4"], answer: "ŷ = 4 + 2x" },
        { id: "prop", type: "text", heading: "Properties", body: "The line passes through (x̄, ȳ); residuals sum to zero and are orthogonal to x. Var β̂₁ = σ²/Sxx. r² = Sxy²/(SxxSyy) = SSR/SST. The slopes of Y on X and X on Y satisfy b_yx · b_xy = r²; both have the sign of r." },
      ],
      mcqs: [
        ["EASY", "The least-squares slope is", ["Sxy/Sxx", "Sxx/Sxy", "Syy/Sxx", "Sxy/Syy only"], "A", "Normal equations.", "Estimation"],
        ["EASY", "The fitted line always passes through", ["(x̄, ȳ)", "the origin", "(0, ȳ)", "the largest residual"], "A", "Intercept formula.", "Properties"],
        ["MEDIUM", "With Sxy = 20, Sxx = 10, x̄ = 3, ȳ = 10, the intercept is", ["4", "10", "2", "−4"], "A", "10 − 2 × 3.", "Estimation"],
        ["MEDIUM", "If b_yx = 0.8 and b_xy = 0.45, then r is", ["0.6", "0.36", "0.8", "1.25"], "A", "√0.36, positive.", "Regression coefficients"],
        ["HARD", "The variance of β̂₁ is", ["σ²/Sxx", "σ²/n", "σ²Sxx", "σ²/Syy"], "A", "Linear in y.", "Properties"],
        ["HARD", "The unbiased estimate of σ² in simple regression divides SSE by", ["n − 2", "n − 1", "n", "n + 2"], "A", "Two parameters.", "Estimation"],
      ],
    },
    "Multiple linear regression and least squares": {
      lesson: [
        { id: "f", type: "formula", label: "Matrix form", expression: "y = Xβ + ε;  β̂ = (XᵀX)⁻¹Xᵀy;  Cov β̂ = σ²(XᵀX)⁻¹;  H = X(XᵀX)⁻¹Xᵀ" },
        { id: "geo", type: "text", heading: "Geometry", body: "ŷ = Hy is the orthogonal projection of y onto the column space of X. H is symmetric and idempotent with trace p (number of columns); residuals e = (I − H)y are orthogonal to every column of X. σ̂² = SSE/(n − p) is unbiased. Collinear columns make XᵀX near-singular and inflate variances (VIF = 1/(1 − Rⱼ²))." },
      ],
      mcqs: [
        ["EASY", "The OLS estimator is", ["(XᵀX)⁻¹Xᵀy", "XᵀXy", "X⁻¹y always", "(XXᵀ)⁻¹y"], "A", "Normal equations.", "Estimation"],
        ["EASY", "The hat matrix H is", ["symmetric and idempotent", "diagonal", "orthogonal", "skew-symmetric"], "A", "Projection.", "Hat matrix"],
        ["MEDIUM", "trace(H) equals", ["the number of parameters p", "n", "n − p", "1"], "A", "Rank of projection.", "Hat matrix"],
        ["MEDIUM", "Residuals in OLS with an intercept", ["sum to zero", "are all positive", "equal fitted values", "are perfectly correlated with y"], "A", "Orthogonal to the column of ones.", "Residuals"],
        ["HARD", "Cov(β̂) equals", ["σ²(XᵀX)⁻¹", "σ²XᵀX", "σ²I", "(XᵀX)⁻¹"], "A", "Linear estimator.", "Properties"],
        ["HARD", "A predictor with Rⱼ² = 0.9 on the others has VIF", ["10", "0.9", "1.9", "0.1"], "A", "1/(1 − 0.9).", "Collinearity"],
      ],
    },
    "R² and adjusted R²": {
      lesson: [
        { id: "f", type: "formula", label: "Definitions (k predictors plus intercept)", expression: "R² = SSR/SST = 1 − SSE/SST;  R̄² = 1 − (1 − R²)(n − 1)/(n − k − 1)" },
        { id: "use", type: "text", heading: "Use", body: "R² never decreases when a predictor is added, so it rewards over-fitting. Adjusted R² penalises extra predictors and can fall (even below zero). In simple regression R² = r². R² compares models with the same response only; for model selection also use AIC, BIC or cross-validation." },
        { id: "ex", type: "example", title: "Adjusting", question: "R² = 0.8, n = 21, k = 4. Find R̄².", steps: ["(1 − 0.8) × 20/16 = 0.25", "R̄² = 1 − 0.25"], answer: "0.75" },
      ],
      mcqs: [
        ["EASY", "R² measures the proportion of", ["variation in y explained by the model", "observations fitted exactly", "predictors that are significant", "residuals that are positive"], "A", "SSR/SST.", "Definition"],
        ["EASY", "Adding a predictor to a model makes R²", ["not decrease", "always decrease", "become negative", "equal 1"], "A", "Nested least squares.", "Behaviour"],
        ["MEDIUM", "With R² = 0.8, n = 21 and k = 4, adjusted R² is", ["0.75", "0.8", "0.85", "0.64"], "A", "1 − 0.2 × 20/16.", "Computation"],
        ["MEDIUM", "In simple linear regression, R² equals", ["r²", "r", "β̂₁", "1 − r"], "A", "Square of correlation.", "Relations"],
        ["HARD", "Adjusted R² can be", ["negative", "greater than 1", "never below R²", "undefined for k = 1"], "A", "Heavy penalty.", "Behaviour"],
        ["HARD", "Adjusted R² increases when a variable is added iff its t-statistic satisfies", ["|t| > 1", "|t| > 1.96", "|t| > 0", "|t| < 1"], "A", "Equivalent to F > 1.", "Behaviour"],
      ],
    },
    "Gauss–Markov theorem": {
      lesson: [
        { id: "thm", type: "formula", label: "Statement", expression: "If E[ε] = 0 and Cov(ε) = σ²I, OLS β̂ is the best linear unbiased estimator (BLUE): Var(cᵀβ̂) ≤ Var(cᵀβ̃) for any linear unbiased β̃" },
        { id: "note", type: "text", heading: "Scope", body: "Normality is not required; only zero mean, equal variances and no correlation (and full-rank X). With heteroscedastic or correlated errors, Cov(ε) = σ²V, the BLUE is generalised least squares β̂ = (XᵀV⁻¹X)⁻¹XᵀV⁻¹y (Aitken). Biased estimators such as ridge regression can still have lower MSE." },
      ],
      mcqs: [
        ["EASY", "BLUE stands for", ["best linear unbiased estimator", "biased linear uniform estimator", "best likelihood unbiased estimator", "basic least-squares estimator"], "A", "Terms.", "Terms"],
        ["EASY", "The Gauss–Markov theorem does not require", ["normal errors", "zero-mean errors", "equal error variances", "uncorrelated errors"], "A", "Second-moment conditions only.", "Assumptions"],
        ["MEDIUM", "Under Gauss–Markov, OLS has minimum variance among", ["linear unbiased estimators", "all estimators", "all biased estimators", "non-linear estimators"], "A", "Class restriction.", "Statement"],
        ["MEDIUM", "With Cov(ε) = σ²V (V ≠ I known), the BLUE is", ["generalised least squares", "OLS", "ridge regression", "the MLE ignoring V"], "A", "Aitken.", "Extensions"],
        ["HARD", "Ridge regression can beat OLS in MSE because it is", ["biased with smaller variance", "unbiased with smaller variance", "non-linear", "a GLS estimator"], "A", "Bias–variance trade-off.", "Extensions"],
        ["HARD", "If errors are normal, OLS is in addition the", ["UMVUE among all unbiased estimators", "only consistent estimator", "biased MLE", "least efficient estimator"], "A", "Complete sufficiency.", "Extensions"],
      ],
    },
    "Quadratic forms and the Fisher–Cochran theorem": {
      lesson: [
        { id: "qf", type: "formula", label: "Quadratic forms in normal vectors", expression: "X ~ Nₙ(0, I): XᵀAX ~ χ²ᵣ ⇔ A symmetric idempotent of rank r;  XᵀAX ⫫ XᵀBX ⇔ AB = 0" },
        { id: "fc", type: "text", heading: "Fisher–Cochran theorem", body: "If XᵀX = Σ XᵀAᵢX with ranks rᵢ, the quadratic forms are independent χ²ᵣᵢ if and only if Σrᵢ = n. This underlies ANOVA: SST = SSR + SSE splits into independent chi-squares, giving F-tests; it also yields X̄ ⫫ S² for normal samples. E[XᵀAX] = tr(AΣ) + μᵀAμ in general." },
      ],
      mcqs: [
        ["EASY", "For X ~ N(0, I), XᵀAX is chi-square iff A is", ["symmetric idempotent", "diagonal", "orthogonal", "positive definite"], "A", "Projection.", "Quadratic forms"],
        ["EASY", "The degrees of freedom of XᵀAX equal", ["rank(A)", "n", "det(A)", "the largest eigenvalue"], "A", "Trace of projection.", "Quadratic forms"],
        ["MEDIUM", "XᵀAX and XᵀBX (A, B idempotent) are independent iff", ["AB = 0", "A = B", "A + B = I always", "AB = I"], "A", "Craig's theorem.", "Independence"],
        ["MEDIUM", "E[XᵀAX] for X with mean μ and covariance Σ is", ["tr(AΣ) + μᵀAμ", "μᵀAμ", "tr(A)", "tr(Σ)"], "A", "General identity.", "Expectation"],
        ["HARD", "The Fisher–Cochran theorem requires the ranks of the components to sum to", ["n", "1", "the number of components", "n − 1 always"], "A", "Statement.", "Fisher–Cochran"],
        ["HARD", "ANOVA F-tests rely on Fisher–Cochran because SSR and SSE are", ["independent chi-squares after scaling", "identical", "both normal", "both zero under H₀"], "A", "Partition of SST.", "Applications"],
      ],
    },
    "Tests and confidence intervals for regression coefficients": {
      lesson: [
        { id: "t", type: "formula", label: "Individual coefficients", expression: "t = β̂ⱼ/SE(β̂ⱼ) ~ tₙ₋ₚ under H₀: βⱼ = 0;  CI: β̂ⱼ ± t_(α/2, n−p) SE(β̂ⱼ),  SE² = σ̂²[(XᵀX)⁻¹]ⱼⱼ" },
        { id: "f", type: "formula", label: "Overall F test (k predictors)", expression: "F = (SSR/k)/(SSE/(n − k − 1)) = [R²/k]/[(1 − R²)/(n − k − 1)]" },
        { id: "ex", type: "example", title: "Overall significance", question: "R² = 0.8, n = 21, k = 4. Compute F.", steps: ["Numerator 0.8/4 = 0.2", "Denominator 0.2/16 = 0.0125"], answer: "F = 16 on (4, 16) df" },
        { id: "note", type: "callout", variant: "note", body: "Prediction intervals for a new response are wider than confidence intervals for the mean response, because they add the error variance σ²." },
      ],
      mcqs: [
        ["EASY", "A t-test for βⱼ = 0 in a model with p parameters uses df", ["n − p", "n − 1", "p", "n"], "A", "Residual df.", "t-tests"],
        ["EASY", "Prediction intervals are wider than confidence intervals for the mean because they include", ["the error variance", "the bias", "the intercept", "R²"], "A", "New observation noise.", "Intervals"],
        ["MEDIUM", "With R² = 0.8, n = 21 and k = 4, the overall F statistic is", ["16", "4", "0.8", "20"], "A", "0.2/0.0125.", "F-test"],
        ["MEDIUM", "With β̂ = 2.4 and SE = 0.8, the t-statistic is", ["3", "1.92", "0.33", "2.4"], "A", "2.4/0.8.", "t-tests"],
        ["HARD", "In simple regression, the F statistic for β₁ = 0 equals", ["t² of the slope", "t", "R", "1/t"], "A", "F₁,ₙ₋₂ = t²ₙ₋₂.", "Relations"],
        ["HARD", "A 95% CI for β₁ is β̂₁ = 2 ± 2.1 × 0.5. It", ["excludes 0, so β₁ is significant at 5%", "includes 0", "has width 2.1", "is centred at 0.5"], "A", "(0.95, 3.05).", "Intervals"],
      ],
    },
  },
};
