// XH · Statistics, Econometrics and Mathematical Economics, Development Economics and Indian Economy topics: lessons and
// practice MCQs (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const XH_QUANT: Record<string, Record<string, TopicContent>> = {
  "Statistics, Econometrics and Mathematical Economics": {
    "Index numbers and price indices": {
      lesson: [
        { id: "f", type: "formula", label: "Weighted price indices", expression: "Laspeyres P_L = Σp₁q₀/Σp₀q₀ × 100;  Paasche P_P = Σp₁q₁/Σp₀q₁ × 100;  Fisher P_F = √(P_L·P_P)" },
        { id: "txt", type: "text", heading: "Properties", body: "Laspeyres uses base-year quantities and tends to overstate inflation (ignores substitution); Paasche uses current quantities and tends to understate it. Fisher's ideal index satisfies the time-reversal and factor-reversal tests. Chain-base indices link successive periods. Uses: CPI (consumers), WPI (wholesale), deflating nominal series; base shifting and splicing join series." },
        { id: "ex", type: "example", title: "Two goods", question: "p₀ = (10, 20), q₀ = (5, 2), p₁ = (12, 25), q₁ = (4, 3).", steps: ["P_L = 110/90 × 100 = 122.2", "P_P = 123/100 × 100 = 123.0", "P_F = √(122.2 × 123)"], answer: "P_F ≈ 122.6" },
      ],
      mcqs: [
        ["EASY", "The Laspeyres index uses quantities of the", ["base period", "current period", "average of both", "next period"], "A", "Definition.", "Laspeyres"],
        ["EASY", "Fisher's ideal index is the", ["geometric mean of Laspeyres and Paasche", "arithmetic mean of them", "ratio of them", "sum of them"], "A", "Definition.", "Fisher"],
        ["MEDIUM", "The index satisfying both time-reversal and factor-reversal tests is", ["Fisher", "Laspeyres", "Paasche", "simple aggregative"], "A", "Ideal.", "Tests"],
        ["MEDIUM", "Laspeyres tends to overstate inflation because it", ["ignores substitution towards cheaper goods", "uses current quantities", "uses geometric means", "excludes services"], "A", "Fixed basket.", "Bias"],
        ["HARD", "With p₀ = (10, 20), q₀ = (5, 2), p₁ = (12, 25), the Laspeyres index is about", ["122.2", "123.0", "110.0", "90.0"], "A", "110/90.", "Laspeyres"],
        ["HARD", "With the same data and q₁ = (4, 3), the Paasche index is", ["123.0", "122.2", "100.0", "130.0"], "A", "123/100.", "Paasche"],
      ],
    },
    "Sampling methods and sampling distributions": {
      lesson: [
        { id: "tab", type: "table", caption: "Sampling designs", headers: ["Design", "Feature"], rows: [["Simple random", "Every sample of size n equally likely"], ["Stratified", "Random samples within homogeneous strata; more precise"], ["Systematic", "Every kth unit after a random start"], ["Cluster / multistage", "Sample groups, then units; cheaper, less precise"], ["Non-probability", "Convenience, quota, purposive, snowball"]] },
        { id: "f", type: "formula", label: "Sampling distribution of the mean", expression: "E(x̄) = μ;  SE(x̄) = σ/√n (×√((N − n)/(N − 1)) without replacement from finite N)" },
        { id: "ex", type: "example", title: "Standard error", question: "σ = 20, n = 100.", steps: ["20/10"], answer: "SE = 2" },
      ],
      mcqs: [
        ["EASY", "Dividing a population into homogeneous groups and sampling within each is", ["stratified sampling", "cluster sampling", "systematic sampling", "snowball sampling"], "A", "Strata.", "Designs"],
        ["EASY", "The standard error of the mean falls as", ["sample size increases", "sample size decreases", "σ increases", "the population grows"], "A", "σ/√n.", "Sampling distribution"],
        ["MEDIUM", "With σ = 20 and n = 100, the standard error of the mean is", ["2", "0.2", "20", "200"], "A", "20/10.", "Sampling distribution"],
        ["MEDIUM", "To halve the standard error, the sample size must be", ["quadrupled", "doubled", "halved", "unchanged"], "A", "√n.", "Sampling distribution"],
        ["HARD", "The finite population correction matters when", ["the sample is a large fraction of the population", "the population is infinite", "sampling is with replacement", "n = 1"], "A", "(N − n)/(N − 1).", "Sampling distribution"],
        ["HARD", "Selecting every 10th household after a random start is", ["systematic sampling", "quota sampling", "cluster sampling", "purposive sampling"], "A", "Definition.", "Designs"],
      ],
    },
    "Multiple regression and dummy variables": {
      lesson: [
        { id: "f", type: "formula", label: "Fit and tests", expression: "β̂ = (X'X)⁻¹X'y;  R² = ESS/TSS;  adjusted R̄² = 1 − (1 − R²)(n − 1)/(n − k − 1);  overall F = (R²/k)/((1 − R²)/(n − k − 1))" },
        { id: "txt", type: "text", heading: "Interpretation and dummies", body: "Each slope is a partial effect holding other regressors constant. Adjusted R² penalises extra regressors. Dummy variables capture qualitative factors: an intercept dummy shifts the intercept; a slope (interaction) dummy changes the slope. With m categories and an intercept, include m − 1 dummies; including all m causes perfect multicollinearity (dummy variable trap). Chow test checks structural breaks." },
        { id: "ex", type: "example", title: "Adjusted R²", question: "R² = 0.8, n = 25, k = 4.", steps: ["1 − 0.2 × 24/20"], answer: "R̄² = 0.76" },
      ],
      mcqs: [
        ["EASY", "Adjusted R² differs from R² by", ["penalising additional regressors", "always being larger", "ignoring sample size", "measuring causality"], "A", "Degrees of freedom.", "Fit"],
        ["EASY", "Including a dummy for every category plus an intercept causes", ["the dummy variable trap", "heteroscedasticity", "autocorrelation", "omitted variable bias"], "A", "Perfect collinearity.", "Dummies"],
        ["MEDIUM", "With R² = 0.8, n = 25 and k = 4, adjusted R² is", ["0.76", "0.80", "0.84", "0.64"], "A", "Formula.", "Fit"],
        ["MEDIUM", "A slope dummy is formed by", ["multiplying a dummy by a continuous regressor", "adding two dummies", "squaring a regressor", "taking logs"], "A", "Interaction.", "Dummies"],
        ["HARD", "The Chow test is used to detect", ["structural change between sub-samples", "heteroscedasticity", "unit roots", "multicollinearity"], "A", "Equality of coefficients.", "Tests"],
        ["HARD", "For four seasons in a model with an intercept, the number of seasonal dummies is", ["3", "4", "2", "5"], "A", "m − 1.", "Dummies"],
      ],
    },
    Heteroscedasticity: {
      lesson: [
        { id: "txt", type: "text", heading: "Problem", body: "Heteroscedasticity means Var(u_i | X) varies across observations (common in cross-section data, e.g. consumption variance rising with income). OLS remains unbiased and consistent but is no longer BLUE, and the usual standard errors are biased, invalidating t and F tests." },
        { id: "tab", type: "table", caption: "Detection and remedies", headers: ["Item", "Methods"], rows: [["Graphical", "Plot squared residuals against X or fitted values"], ["Tests", "Goldfeld–Quandt (split sample, F), Breusch–Pagan–Godfrey (LM), White (general, includes squares and cross products), Park and Glejser"], ["Remedies", "Weighted least squares / GLS when variance form is known; log transformation; White heteroscedasticity-consistent (robust) standard errors"]] },
      ],
      mcqs: [
        ["EASY", "Heteroscedasticity means the error variance", ["differs across observations", "is constant", "is zero", "is negative"], "A", "Definition.", "Concept"],
        ["EASY", "Under heteroscedasticity, OLS estimators are", ["unbiased but inefficient", "biased", "inconsistent", "undefined"], "A", "Gauss–Markov fails.", "Consequences"],
        ["MEDIUM", "A general test that does not require specifying the form of heteroscedasticity is", ["White's test", "Durbin–Watson test", "Dickey–Fuller test", "Chow test"], "A", "Auxiliary regression.", "Tests"],
        ["MEDIUM", "If Var(u_i) = σ²X_i², WLS divides the equation by", ["X_i", "X_i²", "√X_i", "σ"], "A", "Homoscedastic transform.", "Remedies"],
        ["HARD", "The Goldfeld–Quandt test compares", ["residual variances of two sub-samples with an F test", "autocorrelations", "means of residuals", "R² of two models"], "A", "Ordered split.", "Tests"],
        ["HARD", "White's robust standard errors correct", ["inference without changing the OLS coefficients", "the coefficients themselves", "autocorrelation only", "multicollinearity"], "A", "Sandwich estimator.", "Remedies"],
      ],
    },
    "Multicollinearity and autocorrelation": {
      lesson: [
        { id: "mc", type: "text", heading: "Multicollinearity", body: "High correlation among regressors inflates variances of estimates, gives wrong signs and insignificant t-ratios despite high R², and makes estimates sensitive to small data changes; OLS remains BLUE. Detection: high pairwise correlations, variance inflation factor VIF_j = 1/(1 − R_j²) > 10. Remedies: more data, dropping or combining variables, ridge regression, principal components." },
        { id: "ac", type: "text", heading: "Autocorrelation", body: "Errors correlated over time (u_t = ρu_{t−1} + ε_t) in time series. OLS is unbiased but inefficient and standard errors are biased (usually understated with positive ρ). Durbin–Watson d ≈ 2(1 − ρ̂), ranging 0–4; d near 2 means no first-order autocorrelation (invalid with a lagged dependent variable: use Durbin h or Breusch–Godfrey). Remedies: GLS via Cochrane–Orcutt or Prais–Winsten, Newey–West standard errors." },
        { id: "ex", type: "example", title: "Quick numbers", question: "R_j² = 0.9; ρ̂ = 0.5.", steps: ["VIF = 1/0.1 = 10", "d ≈ 2(0.5) = 1"], answer: "VIF = 10; d ≈ 1" },
      ],
      mcqs: [
        ["EASY", "Multicollinearity refers to", ["high correlation among regressors", "correlated errors over time", "non-constant error variance", "non-stationarity"], "A", "Definition.", "Multicollinearity"],
        ["EASY", "A Durbin–Watson statistic close to 2 indicates", ["no first-order autocorrelation", "strong positive autocorrelation", "strong negative autocorrelation", "heteroscedasticity"], "A", "d ≈ 2(1 − ρ).", "Autocorrelation"],
        ["MEDIUM", "If R_j² = 0.9 for a regressor, its VIF is", ["10", "0.9", "1.11", "9"], "A", "1/(1 − 0.9).", "Multicollinearity"],
        ["MEDIUM", "With ρ̂ = 0.5, the Durbin–Watson statistic is about", ["1", "2", "3", "0.5"], "A", "2(1 − 0.5).", "Autocorrelation"],
        ["HARD", "A classic symptom of multicollinearity is", ["high R² with few significant t-ratios", "low R² with significant t-ratios", "DW near 4", "residuals trending"], "A", "Inflated variances.", "Multicollinearity"],
        ["HARD", "The Durbin–Watson test is invalid when the model includes", ["a lagged dependent variable", "an intercept", "dummy variables", "two regressors"], "A", "Use Durbin's h.", "Autocorrelation"],
      ],
    },
    "Simultaneous equation models and identification": {
      lesson: [
        { id: "txt", type: "text", heading: "Simultaneity", body: "In simultaneous systems (e.g. demand and supply) endogenous regressors are correlated with the error, so OLS is biased and inconsistent (simultaneity bias). Recursive (triangular) systems with uncorrelated errors can be estimated by OLS equation by equation. Structural equations are solved into reduced form, expressing endogenous variables in terms of exogenous ones." },
        { id: "f", type: "formula", label: "Order condition (necessary)", expression: "K − k ≥ m − 1: exogenous variables excluded from the equation ≥ endogenous variables included minus one;  equality → exactly identified, > → over-identified" },
        { id: "est", type: "text", heading: "Estimation", body: "The rank condition (necessary and sufficient) requires a non-zero determinant of order (M − 1) from coefficients of variables excluded from the equation but present in others. Exactly identified equations: indirect least squares (ILS). Over-identified: two-stage least squares (2SLS), instrumental variables; system methods: 3SLS, FIML. The Hausman test checks endogeneity." },
      ],
      mcqs: [
        ["EASY", "OLS applied to an equation in a simultaneous system is generally", ["biased and inconsistent", "BLUE", "unbiased but inefficient", "exactly identified"], "A", "Simultaneity bias.", "Simultaneity"],
        ["EASY", "The reduced form expresses endogenous variables in terms of", ["exogenous variables and errors", "other endogenous variables", "lagged errors only", "dummy variables only"], "A", "Definition.", "Reduced form"],
        ["MEDIUM", "An exactly identified equation can be estimated by", ["indirect least squares", "OLS only", "ridge regression", "Cochrane–Orcutt"], "A", "Unique mapping.", "Estimation"],
        ["MEDIUM", "The order condition is", ["necessary but not sufficient", "necessary and sufficient", "sufficient only", "irrelevant"], "A", "Rank condition is sufficient.", "Identification"],
        ["HARD", "In a two-equation demand–supply model, the demand equation is identified if supply contains", ["an exogenous variable excluded from demand", "price only", "the same variables as demand", "no variables"], "A", "Shifts supply.", "Identification"],
        ["HARD", "Over-identified equations are commonly estimated by", ["two-stage least squares", "indirect least squares", "OLS on the structural form", "first differences"], "A", "2SLS.", "Estimation"],
      ],
    },
    "Stationarity, unit roots and spurious regression": {
      lesson: [
        { id: "txt", type: "text", heading: "Stationarity", body: "A weakly stationary series has constant mean, constant variance and autocovariances depending only on the lag. A random walk y_t = y_{t−1} + ε_t is non-stationary (variance grows with t) and integrated of order one, I(1); its first difference is stationary. Trend-stationary series fluctuate around a deterministic trend; difference-stationary series have stochastic trends." },
        { id: "test", type: "text", heading: "Unit root tests and spurious regression", body: "Dickey–Fuller: regress Δy_t = δy_{t−1} + ... and test δ = 0 (unit root) using DF critical values, not the t table; augmented DF adds lagged differences; Phillips–Perron and KPSS (null of stationarity) are alternatives. Regressing one independent I(1) series on another gives spurious regression: high R², significant t but very low Durbin–Watson (Granger–Newbold: suspect when R² > d)." },
      ],
      mcqs: [
        ["EASY", "A random walk is", ["non-stationary", "stationary", "white noise", "deterministic"], "A", "Variance grows.", "Stationarity"],
        ["EASY", "A series that becomes stationary after one differencing is", ["I(1)", "I(0)", "I(2)", "trend-stationary only"], "A", "Integration order.", "Stationarity"],
        ["MEDIUM", "The null hypothesis in the Dickey–Fuller test is that the series", ["has a unit root", "is stationary", "is white noise", "has no trend"], "A", "δ = 0.", "Unit roots"],
        ["MEDIUM", "The KPSS test has a null of", ["stationarity", "a unit root", "autocorrelation", "heteroscedasticity"], "A", "Reverse null.", "Unit roots"],
        ["HARD", "A regression of two independent random walks typically shows", ["high R² and very low DW", "low R² and DW near 2", "negative R²", "no significance"], "A", "Granger–Newbold.", "Spurious regression"],
        ["HARD", "Dickey–Fuller critical values differ from standard t values because", ["the test statistic has a non-standard distribution under the null", "samples are small", "errors are normal", "the model has no intercept"], "A", "Non-stationary regressor.", "Unit roots"],
      ],
    },
    "AR, MA and ARMA models": {
      lesson: [
        { id: "f", type: "formula", label: "AR(1)", expression: "y_t = c + φy_{t−1} + ε_t;  stationary if |φ| < 1;  mean = c/(1 − φ);  variance = σ²/(1 − φ²);  ρ_k = φ^k" },
        { id: "tab", type: "table", caption: "Identification (Box–Jenkins)", headers: ["Model", "ACF", "PACF"], rows: [["AR(p)", "Decays gradually", "Cuts off after lag p"], ["MA(q)", "Cuts off after lag q", "Decays gradually"], ["ARMA(p, q)", "Decays", "Decays"]] },
        { id: "bj", type: "text", heading: "Box–Jenkins", body: "Steps: identification (difference to stationarity, read ACF/PACF), estimation, diagnostic checking (residuals white noise: Ljung–Box Q) and forecasting. ARIMA(p, d, q) applies ARMA to d-times differenced data. Information criteria (AIC, BIC) choose lag orders. MA processes are always stationary; invertibility requires |θ| < 1 for MA(1)." },
        { id: "ex", type: "example", title: "AR(1) mean", question: "y_t = 2 + 0.6y_{t−1} + ε_t.", steps: ["2/(1 − 0.6)"], answer: "Mean = 5" },
      ],
      mcqs: [
        ["EASY", "An AR(1) process is stationary if", ["|φ| < 1", "φ = 1", "|φ| > 1", "φ = 0 only"], "A", "Condition.", "AR"],
        ["EASY", "The PACF of an AR(p) process", ["cuts off after lag p", "decays slowly", "is always zero", "cuts off after lag 1 always"], "A", "Identification.", "Box–Jenkins"],
        ["MEDIUM", "The mean of y_t = 2 + 0.6y_{t−1} + ε_t is", ["5", "2", "3.33", "1.2"], "A", "c/(1 − φ).", "AR"],
        ["MEDIUM", "The ACF of an MA(q) process", ["cuts off after lag q", "decays geometrically", "never cuts off", "equals the PACF"], "A", "Finite memory.", "MA"],
        ["HARD", "For an AR(1) with φ = 0.6, the autocorrelation at lag 2 is", ["0.36", "0.6", "1.2", "0.06"], "A", "φ².", "AR"],
        ["HARD", "Residual diagnostic checking in Box–Jenkins commonly uses the", ["Ljung–Box Q statistic", "Chow test", "Hausman test", "VIF"], "A", "White noise test.", "Box–Jenkins"],
      ],
    },
    "Cointegration, error correction, causality and VAR": {
      lesson: [
        { id: "txt", type: "text", heading: "Cointegration and ECM", body: "Two I(1) series are cointegrated if a linear combination is I(0): they share a long-run equilibrium, so a regression in levels is not spurious. Engle–Granger two-step: estimate the levels regression, test residuals for a unit root; Johansen's method tests the number of cointegrating vectors in a system (trace and maximum eigenvalue tests). Granger representation theorem: cointegrated series have an error-correction model Δy_t = α(y_{t−1} − βx_{t−1}) + γΔx_t + ε_t, with α < 0 giving the speed of adjustment." },
        { id: "var", type: "text", heading: "Causality and VAR", body: "x Granger-causes y if past x improves the forecast of y given past y (F test on lagged x). A VAR treats all variables as endogenous, each regressed on lags of all; analysed with impulse response functions and variance decompositions. Cointegrated systems are modelled by a vector error-correction model (VECM)." },
      ],
      mcqs: [
        ["EASY", "Two I(1) series are cointegrated if", ["some linear combination of them is stationary", "both are stationary", "they are uncorrelated", "their sum is I(2)"], "A", "Definition.", "Cointegration"],
        ["EASY", "In a VAR, each variable is regressed on", ["lags of itself and all other variables", "only exogenous variables", "current values of others only", "a time trend only"], "A", "Sims.", "VAR"],
        ["MEDIUM", "In an error-correction model the coefficient on the lagged equilibrium error should be", ["negative", "positive", "zero", "greater than 1"], "A", "Adjustment back.", "ECM"],
        ["MEDIUM", "Granger causality tests whether", ["past values of x help predict y", "x causes y philosophically", "x and y are cointegrated", "x is stationary"], "A", "Predictive.", "Causality"],
        ["HARD", "Johansen's procedure determines", ["the number of cointegrating vectors", "the order of an MA process", "heteroscedasticity", "identification"], "A", "Rank of the system.", "Cointegration"],
        ["HARD", "The Engle–Granger second step tests", ["the levels residuals for a unit root", "the first differences for normality", "R² for significance", "the instruments"], "A", "Two-step.", "Cointegration"],
      ],
    },
    "Differential calculus in economics": {
      lesson: [
        { id: "f", type: "formula", label: "Marginal concepts", expression: "MC = dTC/dQ;  MR = dTR/dQ = P(1 + 1/e);  point elasticity e = (dQ/dP)(P/Q);  for Q = AP^b, elasticity = b" },
        { id: "txt", type: "text", heading: "Applications", body: "Derivatives give marginal functions and rates of change; partial derivatives give marginal products and cross effects; total differentials give comparative statics; the implicit function theorem gives slopes such as the MRS (−U_x/U_y). Elasticity is the logarithmic derivative d ln Q/d ln P. Revenue is maximised where MR = 0, i.e. where |e| = 1 on a linear demand curve." },
        { id: "ex", type: "example", title: "Elasticity", question: "Q = 100 − 2P at P = 20.", steps: ["Q = 60", "e = −2 × 20/60"], answer: "e ≈ −0.67 (inelastic)" },
      ],
      mcqs: [
        ["EASY", "Marginal cost is the derivative of", ["total cost with respect to output", "average cost with respect to price", "revenue with respect to price", "profit with respect to cost"], "A", "Definition.", "Marginal"],
        ["EASY", "For Q = AP^b, the price elasticity of demand is", ["b", "A", "1/b", "AP"], "A", "Constant elasticity.", "Elasticity"],
        ["MEDIUM", "For Q = 100 − 2P at P = 20, the point elasticity is about", ["−0.67", "−2", "−1.5", "−0.33"], "A", "−2 × 20/60.", "Elasticity"],
        ["MEDIUM", "Total revenue on a linear demand curve is maximised where elasticity is", ["−1", "0", "−∞", "−2"], "A", "MR = 0.", "Revenue"],
        ["HARD", "If P = 10 and e = −2, marginal revenue is", ["5", "20", "−5", "10"], "A", "P(1 + 1/e).", "Revenue"],
        ["HARD", "The slope of an indifference curve U(x, y) = constant is", ["−U_x/U_y", "U_x/U_y", "−U_y/U_x", "U_x U_y"], "A", "Implicit differentiation.", "Comparative statics"],
      ],
    },
    "Matrices and Cramer's rule in economic models": {
      lesson: [
        { id: "txt", type: "text", heading: "Linear models", body: "Economic models with linear equations are written Ax = d. A unique solution exists if |A| ≠ 0 (A non-singular, rank = n). Cramer's rule: x_j = |A_j|/|A|, where A_j replaces column j with d. The inverse A⁻¹ = adj(A)/|A| gives x = A⁻¹d. Jacobian determinants test functional dependence; Hessians test second-order conditions." },
        { id: "ex", type: "example", title: "Market model", question: "Solve P + Q = 10 and −2P + Q = −2.", steps: ["|A| = 1·1 − 1·(−2) = 3", "P = (10·1 − 1·(−2))/3 = 4", "Q = (1·(−2) − (−2)·10)/3 = 6"], answer: "P = 4, Q = 6" },
      ],
      mcqs: [
        ["EASY", "A system Ax = d has a unique solution if", ["|A| ≠ 0", "|A| = 0", "d = 0", "A is singular"], "A", "Non-singular.", "Matrices"],
        ["EASY", "Cramer's rule gives x_j as", ["|A_j|/|A|", "|A|/|A_j|", "|A| × |A_j|", "trace(A)"], "A", "Definition.", "Cramer"],
        ["MEDIUM", "Solving P + Q = 10 and −2P + Q = −2 gives P =", ["4", "6", "2", "3"], "A", "Cramer.", "Cramer"],
        ["MEDIUM", "In that system Q =", ["6", "4", "8", "10"], "A", "Cramer.", "Cramer"],
        ["HARD", "The determinant of [[2, 1], [4, 3]] is", ["2", "10", "−2", "6"], "A", "6 − 4.", "Matrices"],
        ["HARD", "A zero Jacobian determinant indicates that the functions are", ["functionally dependent", "independent", "linear", "convex"], "A", "Test.", "Matrices"],
      ],
    },
    "Static optimisation in economics": {
      lesson: [
        { id: "txt", type: "text", heading: "Conditions", body: "Unconstrained: first-order conditions f_i = 0; second order: Hessian negative definite (leading principal minors alternate in sign starting negative) for a maximum, positive definite for a minimum. Constrained: Lagrangian L = f(x) + λ[c − g(x)]; FOCs f_i = λg_i; the bordered Hessian gives second-order conditions. λ is the shadow price: the change in the optimal objective per unit relaxation of the constraint. Kuhn–Tucker conditions handle inequality constraints with complementary slackness." },
        { id: "ex", type: "example", title: "Utility maximisation", question: "max U = xy s.t. x + 2y = 40.", steps: ["y = λ, x = 2λ", "2λ + 2λ = 40 → λ = 10", "x = 20, y = 10"], answer: "U = 200; λ = 10 = marginal utility of income" },
      ],
      mcqs: [
        ["EASY", "In constrained optimisation the Lagrange multiplier measures", ["the shadow price of the constraint", "the objective value", "the slope of the constraint only", "elasticity"], "A", "Envelope theorem.", "Lagrangian"],
        ["EASY", "A maximum of a two-variable function requires the Hessian to be", ["negative definite", "positive definite", "zero", "singular"], "A", "SOC.", "Second order"],
        ["MEDIUM", "Maximising U = xy subject to x + 2y = 40 gives x =", ["20", "10", "40", "13.3"], "A", "Half income on each.", "Lagrangian"],
        ["MEDIUM", "In that problem the Lagrange multiplier equals", ["10", "20", "200", "0.5"], "A", "λ = y.", "Lagrangian"],
        ["HARD", "Kuhn–Tucker conditions extend Lagrange methods to", ["inequality constraints", "unconstrained problems only", "integer programming", "dynamic programming"], "A", "Complementary slackness.", "Kuhn–Tucker"],
        ["HARD", "Second-order conditions for constrained optima are checked with the", ["bordered Hessian", "Jacobian only", "trace of A", "inverse matrix"], "A", "Bordered.", "Second order"],
      ],
    },
    "Leontief input–output model": {
      lesson: [
        { id: "f", type: "formula", label: "Open model", expression: "x = Ax + d ⇒ x = (I − A)⁻¹d;  a_ij = input of i per unit output of j;  Hawkins–Simon: all leading principal minors of (I − A) positive" },
        { id: "txt", type: "text", heading: "Meaning", body: "The technology (input coefficient) matrix A records inter-industry flows; (I − A)⁻¹ is the Leontief inverse, whose elements show total (direct plus indirect) requirements per unit of final demand. Hawkins–Simon conditions ensure non-negative outputs (viability). The closed model includes households as an industry. Uses: planning, multiplier and linkage analysis." },
        { id: "ex", type: "example", title: "Two sectors", question: "A = [[0.2, 0.3], [0.4, 0.1]], d = (10, 20).", steps: ["I − A = [[0.8, −0.3], [−0.4, 0.9]], |I − A| = 0.6", "x₁ = (0.9 × 10 + 0.3 × 20)/0.6 = 25", "x₂ = (0.4 × 10 + 0.8 × 20)/0.6 ≈ 33.3"], answer: "x = (25, 33.3)" },
      ],
      mcqs: [
        ["EASY", "The input–output model was developed by", ["Wassily Leontief", "Ragnar Frisch", "Paul Samuelson", "John Hicks"], "A", "Nobel 1973.", "Origins"],
        ["EASY", "Gross outputs in the open model are", ["x = (I − A)⁻¹d", "x = Ad", "x = d − A", "x = A⁻¹d"], "A", "Solution.", "Model"],
        ["MEDIUM", "The Hawkins–Simon conditions ensure", ["non-negative output solutions", "a closed economy", "zero final demand", "constant returns"], "A", "Viability.", "Conditions"],
        ["MEDIUM", "For A = [[0.2, 0.3], [0.4, 0.1]], |I − A| is", ["0.6", "0.72", "0.12", "0.84"], "A", "0.72 − 0.12.", "Model"],
        ["HARD", "With that A and d = (10, 20), sector 1's gross output is", ["25", "33.3", "10", "15"], "A", "Leontief inverse.", "Model"],
        ["HARD", "Elements of the Leontief inverse measure", ["direct plus indirect requirements per unit of final demand", "direct inputs only", "prices", "profits"], "A", "Total requirements.", "Model"],
      ],
    },
    "Difference and differential equations in economics": {
      lesson: [
        { id: "f", type: "formula", label: "First-order linear equations", expression: "difference: y_t = a·y_{t−1} + b ⇒ y* = b/(1 − a); converges if |a| < 1, oscillates if a < 0;  differential: dy/dt + ay = b ⇒ y(t) = (y₀ − b/a)e^{−at} + b/a; stable if a > 0" },
        { id: "txt", type: "text", heading: "Applications", body: "Difference equations: cobweb model, Samuelson multiplier–accelerator (second order), Harrod–Domar growth, lagged consumption models. Differential equations: Walrasian price adjustment dP/dt = k(D − S), Solow's fundamental equation dk/dt = sf(k) − (n + δ)k, Domar model. Stability analysis checks convergence to equilibrium; phase diagrams give qualitative dynamics." },
        { id: "ex", type: "example", title: "Difference equation", question: "y_t = 0.5y_{t−1} + 10.", steps: ["y* = 10/0.5"], answer: "Equilibrium 20, approached monotonically" },
      ],
      mcqs: [
        ["EASY", "The equilibrium of y_t = 0.5y_{t−1} + 10 is", ["20", "10", "5", "0.5"], "A", "b/(1 − a).", "Difference equations"],
        ["EASY", "A first-order difference equation converges if", ["|a| < 1", "|a| > 1", "a = 1", "b = 0"], "A", "Stability.", "Difference equations"],
        ["MEDIUM", "If a is negative with |a| < 1, the path to equilibrium is", ["damped oscillation", "monotonic", "explosive", "constant"], "A", "Alternating signs.", "Difference equations"],
        ["MEDIUM", "Walrasian price dynamics dP/dt = k(D − S) is stable when", ["excess demand falls as price rises", "excess demand rises with price", "k is negative", "supply is fixed"], "A", "Negative feedback.", "Differential equations"],
        ["HARD", "The Samuelson multiplier–accelerator model is a", ["second-order difference equation", "first-order differential equation", "static equation", "partial differential equation"], "A", "Two lags.", "Applications"],
        ["HARD", "For dy/dt + 2y = 10, the equilibrium value of y is", ["5", "10", "20", "2"], "A", "b/a.", "Differential equations"],
      ],
    },
  },

  "Development Economics": {
    "Classical theories of development: Smith, Ricardo and Marx": {
      lesson: [
        { id: "tab", type: "table", caption: "Classical views", headers: ["Thinker", "Key ideas"], rows: [["Adam Smith", "Division of labour limited by the extent of the market; capital accumulation; invisible hand; laissez-faire"], ["David Ricardo", "Diminishing returns on land raise rents and lower profits; the economy tends to a stationary state; free trade (corn laws) delays it"], ["Karl Marx", "Labour theory of value; surplus value; capital accumulation and reserve army of labour; falling rate of profit; crises and transition from capitalism"]] },
      ],
      mcqs: [
        ["EASY", "Smith argued that the division of labour is limited by", ["the extent of the market", "population", "land", "money supply"], "A", "Wealth of Nations.", "Smith"],
        ["EASY", "Ricardo predicted that growth would end in a", ["stationary state", "permanent boom", "revolution", "liquidity trap"], "A", "Diminishing returns.", "Ricardo"],
        ["MEDIUM", "In Ricardo's model, rising rents result from", ["extending cultivation to less fertile land", "technological progress", "falling population", "free trade"], "A", "Differential rent.", "Ricardo"],
        ["MEDIUM", "Marx's 'reserve army of labour' refers to", ["unemployed workers that keep wages down", "the military", "skilled artisans", "landlords"], "A", "Accumulation.", "Marx"],
        ["HARD", "Marx's concept of surplus value is the difference between", ["value produced by labour and the value of labour power", "price and cost of capital", "rent and wages", "exports and imports"], "A", "Exploitation.", "Marx"],
        ["HARD", "Ricardo favoured repeal of the Corn Laws because cheap food imports would", ["raise profits by lowering wages and rents", "raise rents", "increase tariffs", "reduce trade"], "A", "Delay stationary state.", "Ricardo"],
      ],
    },
    "Schumpeter and Rostow": {
      lesson: [
        { id: "sch", type: "text", heading: "Schumpeter", body: "Development is driven by the innovating entrepreneur who introduces new products, methods, markets, sources of supply or organisation, financed by bank credit. Innovation disrupts the circular flow and causes cycles; 'creative destruction' replaces old firms and technologies. Later Schumpeter feared that bureaucratised capitalism would decline." },
        { id: "ros", type: "table", caption: "Rostow's stages of growth", headers: ["Stage", "Features"], rows: [["Traditional society", "Limited technology, agrarian"], ["Preconditions for take-off", "Rising investment, institutions, infrastructure"], ["Take-off", "Investment rises from about 5% to over 10% of national income; leading sectors; 20–30 years"], ["Drive to maturity", "Diffusion of technology across sectors"], ["Age of high mass consumption", "Durable consumer goods, welfare state"]] },
      ],
      mcqs: [
        ["EASY", "Schumpeter's key agent of development is the", ["innovating entrepreneur", "landlord", "government planner", "trade union"], "A", "Theory.", "Schumpeter"],
        ["EASY", "Rostow's stages number", ["five", "three", "four", "six"], "A", "Stages.", "Rostow"],
        ["MEDIUM", "'Creative destruction' describes", ["innovation replacing old technologies and firms", "war damage", "monopoly pricing", "depreciation"], "A", "Schumpeter.", "Schumpeter"],
        ["MEDIUM", "In Rostow's take-off, the investment rate rises to over about", ["10% of national income", "50%", "2%", "30% immediately"], "A", "Criterion.", "Rostow"],
        ["HARD", "Schumpeter held that innovations are financed mainly by", ["bank credit creation", "household savings only", "foreign aid", "taxes"], "A", "Credit.", "Schumpeter"],
        ["HARD", "A common criticism of Rostow is that his stages", ["are too linear and Eurocentric", "ignore investment", "are mathematically complex", "deny industrialisation"], "A", "Critique.", "Rostow"],
      ],
    },
    "Balanced and unbalanced growth and the big push": {
      lesson: [
        { id: "tab", type: "table", caption: "Strategies", headers: ["Approach", "Argument"], rows: [["Big push (Rosenstein-Rodan)", "Indivisibilities in infrastructure, demand complementarity and saving require a large, coordinated investment"], ["Balanced growth (Nurkse)", "Vicious circle of poverty; simultaneous investment in many industries creates mutual markets"], ["Unbalanced growth (Hirschman)", "Scarce decision-making ability: invest in key sectors with strong backward and forward linkages; sequence SOC (social overhead capital) and DPA (directly productive activities)"], ["Critical minimum effort (Leibenstein)", "A minimum investment is needed to escape the low-level equilibrium trap"]] },
      ],
      mcqs: [
        ["EASY", "The big push theory is associated with", ["Rosenstein-Rodan", "Hirschman", "Rostow", "Lewis"], "A", "1943.", "Big push"],
        ["EASY", "Hirschman advocated", ["unbalanced growth", "balanced growth", "zero growth", "autarky"], "A", "Strategy.", "Unbalanced growth"],
        ["MEDIUM", "Nurkse's vicious circle of poverty argues that", ["low income limits both saving and market size", "high income causes inflation", "trade always helps", "population is irrelevant"], "A", "Circularity.", "Balanced growth"],
        ["MEDIUM", "Backward linkages arise when an industry", ["creates demand for inputs from other industries", "supplies inputs to other industries", "exports output", "uses no inputs"], "A", "Hirschman.", "Unbalanced growth"],
        ["HARD", "Rosenstein-Rodan's indivisibilities include", ["social overhead capital such as power and transport", "consumer tastes", "tariffs", "money supply"], "A", "Lumpy investment.", "Big push"],
        ["HARD", "Leibenstein's thesis is called", ["critical minimum effort", "take-off", "creative destruction", "dualism"], "A", "Low-level trap.", "Big push"],
      ],
    },
    "Indicators of development: HDI, MDGs and SDGs": {
      lesson: [
        { id: "hdi", type: "text", heading: "Human Development Index", body: "UNDP's HDI (since 1990, inspired by Mahbub ul Haq and Amartya Sen) is the geometric mean of three dimension indices: health (life expectancy, min 20, max 85), education (mean years of schooling, max 15; expected years, max 18) and standard of living (log GNI per capita PPP, min 100, max 75,000). Related indices: inequality-adjusted HDI, Gender Development Index, Gender Inequality Index and the Multidimensional Poverty Index." },
        { id: "goals", type: "table", caption: "Global goals", headers: ["Framework", "Content"], rows: [["MDGs (2000–2015)", "8 goals: extreme poverty and hunger, primary education, gender equality, child mortality, maternal health, HIV/malaria, environmental sustainability, global partnership"], ["SDGs (2015–2030)", "17 goals, 169 targets; universal, covering economic, social and environmental dimensions"]] },
        { id: "ex", type: "example", title: "Health index", question: "Life expectancy 70 years.", steps: ["(70 − 20)/(85 − 20) = 50/65"], answer: "≈ 0.769" },
      ],
      mcqs: [
        ["EASY", "The HDI combines health, education and", ["standard of living", "military strength", "trade openness", "population size"], "A", "Dimensions.", "HDI"],
        ["EASY", "The number of Sustainable Development Goals is", ["17", "8", "10", "21"], "A", "Agenda 2030.", "SDGs"],
        ["MEDIUM", "The HDI aggregates its dimension indices using the", ["geometric mean", "arithmetic mean", "harmonic mean", "median"], "A", "Since 2010.", "HDI"],
        ["MEDIUM", "With life expectancy 70 years, the HDI health index is about", ["0.769", "0.700", "0.824", "0.538"], "A", "(70 − 20)/65.", "HDI"],
        ["HARD", "The MDGs covered the period", ["2000–2015", "1990–2000", "2015–2030", "1945–1990"], "A", "Millennium Declaration.", "MDGs"],
        ["HARD", "The HDI income dimension uses the logarithm of GNI per capita because", ["income has diminishing returns to human development", "it is easier to compute", "income is negative", "it removes inflation"], "A", "Concavity.", "HDI"],
      ],
    },
    "Poverty and inequality: concepts and measurement": {
      lesson: [
        { id: "f", type: "formula", label: "FGT poverty measures", expression: "P_α = (1/n) Σ_{y_i<z} ((z − y_i)/z)^α;  α = 0 headcount ratio, α = 1 poverty gap, α = 2 squared gap (severity)" },
        { id: "txt", type: "text", heading: "Concepts", body: "Absolute poverty uses a fixed line (e.g. World Bank $3.00 a day at 2021 PPP); relative poverty a fraction of median income. Sen's axioms (monotonicity, transfer) and Sen index. Multidimensional poverty (Alkire–Foster). Inequality: Lorenz curve, Gini coefficient = A/(A + B) (0 equal, 1 maximal), Theil, Atkinson (value judgment parameter), Palma ratio. Kuznets' inverted-U: inequality first rises then falls with development." },
        { id: "ex", type: "example", title: "Poverty gap", question: "Line z = 100; incomes 50, 80, 120, 200.", steps: ["HCR = 2/4 = 0.5", "Gaps 0.5 and 0.2", "PG = 0.7/4"], answer: "HCR 0.5; poverty gap 0.175" },
      ],
      mcqs: [
        ["EASY", "The headcount ratio measures", ["the proportion of people below the poverty line", "the depth of poverty", "income inequality", "average income"], "A", "P₀.", "Poverty"],
        ["EASY", "A Gini coefficient of zero indicates", ["perfect equality", "perfect inequality", "high poverty", "zero income"], "A", "Lorenz = diagonal.", "Inequality"],
        ["MEDIUM", "With z = 100 and incomes 50, 80, 120, 200, the poverty gap index is", ["0.175", "0.5", "0.35", "0.7"], "A", "0.7/4.", "Poverty"],
        ["MEDIUM", "Kuznets hypothesised that inequality during development follows", ["an inverted U", "a U shape", "a straight decline", "a constant level"], "A", "1955.", "Inequality"],
        ["HARD", "The squared poverty gap (FGT α = 2) is sensitive to", ["inequality among the poor", "the number of rich people", "average income only", "the poverty line only"], "A", "Severity.", "Poverty"],
        ["HARD", "The headcount ratio violates Sen's monotonicity axiom because", ["it does not change when a poor person becomes poorer", "it is too large", "it uses income", "it is multidimensional"], "A", "Insensitive to depth.", "Poverty"],
      ],
    },
    "Social sector development: health, education and gender": {
      lesson: [
        { id: "txt", type: "text", heading: "Human capital and capabilities", body: "Health and education are both ends (capabilities, in Sen's approach) and means (human capital raising productivity). Schultz and Becker developed human capital theory; the Mincer earnings equation ln w = a + rS + βX − γX² estimates returns to schooling. Health improves productivity (efficiency wage, nutrition-based), and public health has externalities. Gender: Sen's 'missing women' from excess female mortality; the Gender Inequality Index (reproductive health, empowerment, labour market); female education lowers fertility and child mortality. Public provision addresses market failures and equity." },
      ],
      mcqs: [
        ["EASY", "Human capital theory is associated with", ["Schultz and Becker", "Ricardo and Malthus", "Keynes and Hicks", "Lewis and Nurkse"], "A", "1960s.", "Human capital"],
        ["EASY", "Amartya Sen's 'missing women' refers to", ["excess female mortality and sex-selective practices", "women migrating abroad", "census errors only", "women outside the labour force"], "A", "1990 essay.", "Gender"],
        ["MEDIUM", "In the Mincer equation, the coefficient on years of schooling measures", ["the rate of return to schooling", "experience", "the wage level", "ability bias"], "A", "Log wage.", "Education"],
        ["MEDIUM", "Female education tends to", ["lower fertility and child mortality", "raise fertility", "have no social effect", "reduce school enrolment"], "A", "Evidence.", "Gender"],
        ["HARD", "Sen's capability approach evaluates development by", ["people's real freedoms to achieve valued functionings", "GDP per capita only", "utility only", "resources held"], "A", "Capabilities.", "Capabilities"],
        ["HARD", "Public provision of immunisation is justified mainly by", ["positive externalities", "economies of scope", "monopoly", "inflation"], "A", "Herd immunity.", "Health"],
      ],
    },
    "Population, demographic transition and demographic dividend": {
      lesson: [
        { id: "txt", type: "text", heading: "Theories", body: "Malthus: population grows geometrically, food arithmetically, checked by positive (famine, disease) and preventive checks. Demographic transition: stage 1 high birth and death rates; stage 2 falling death rates, rapid growth; stage 3 falling birth rates; stage 4 low rates. Indicators: crude birth and death rates, total fertility rate (replacement ≈ 2.1), infant mortality rate (per 1000 live births), maternal mortality ratio (per 100,000 live births), morbidity (prevalence of illness), life expectancy." },
        { id: "f", type: "formula", label: "Age structure", expression: "dependency ratio = (population 0–14 + 65+)/(population 15–64) × 100" },
        { id: "dd", type: "text", heading: "Demographic dividend", body: "When fertility falls, the working-age share rises and dependency falls, creating a window for faster growth if there are jobs, skills and savings. Ageing later raises the old-age dependency ratio." },
        { id: "ex", type: "example", title: "Dependency", question: "Shares: 0–14 = 30%, 15–64 = 60%, 65+ = 10%.", steps: ["(30 + 10)/60 × 100"], answer: "≈ 66.7" },
      ],
      mcqs: [
        ["EASY", "Replacement-level total fertility is about", ["2.1", "1.0", "3.5", "5.0"], "A", "Mortality allowance.", "Fertility"],
        ["EASY", "Malthus argued that population grows", ["geometrically while food grows arithmetically", "arithmetically while food grows geometrically", "at the same rate as food", "not at all"], "A", "Essay 1798.", "Malthus"],
        ["MEDIUM", "In stage 2 of the demographic transition", ["death rates fall while birth rates stay high", "both rates are low", "birth rates fall first", "population declines"], "A", "Rapid growth.", "Transition"],
        ["MEDIUM", "With 30% aged 0–14, 60% aged 15–64 and 10% aged 65+, the dependency ratio is about", ["66.7", "40", "50", "150"], "A", "40/60.", "Age structure"],
        ["HARD", "The demographic dividend arises when", ["the working-age share of population rises", "fertility rises", "the elderly share rises", "mortality rises"], "A", "Window.", "Dividend"],
        ["HARD", "Infant mortality rate is expressed per", ["1000 live births", "100,000 live births", "1000 population", "100 women"], "A", "Definition.", "Mortality"],
      ],
    },
    "Migration and child labour": {
      lesson: [
        { id: "tab", type: "table", caption: "Migration models", headers: ["Model", "Prediction"], rows: [["Lewis dual sector", "Unlimited labour from the subsistence sector at a constant wage fuels capitalist growth until the turning point"], ["Ranis–Fei", "Three phases of labour transfer with agricultural surplus"], ["Harris–Todaro", "Migration continues until the expected urban wage (probability of employment × urban wage) equals the rural wage; can raise urban unemployment"], ["New economics of labour migration", "Household risk diversification and remittances"]] },
        { id: "cl", type: "text", heading: "Child labour", body: "Basu and Van's luxury axiom: households send children to work only if adult income is below subsistence; substitution axiom: adult and child labour are substitutes. Together they imply multiple equilibria, so a ban can move the economy to a good equilibrium with higher adult wages. Remedies: schooling incentives (mid-day meals, conditional cash transfers), enforcement, poverty reduction." },
        { id: "ex", type: "example", title: "Harris–Todaro", question: "Urban wage 300, employment probability 0.5, rural wage 120.", steps: ["Expected urban wage = 150 > 120"], answer: "Migration continues until the probability falls to 0.4" },
      ],
      mcqs: [
        ["EASY", "The Lewis model assumes", ["unlimited supply of labour from the traditional sector", "full employment everywhere", "no capitalist sector", "rising rural wages"], "A", "Dual sector.", "Lewis"],
        ["EASY", "In Harris–Todaro, migrants respond to the", ["expected urban wage", "actual rural wage only", "urban price level", "distance only"], "A", "Probability.", "Harris–Todaro"],
        ["MEDIUM", "With urban wage 300 and rural wage 120, Harris–Todaro equilibrium employment probability is", ["0.4", "0.5", "0.6", "0.3"], "A", "120/300.", "Harris–Todaro"],
        ["MEDIUM", "Basu and Van's luxury axiom states that", ["children work only if household income is below subsistence", "child labour is a luxury good", "children prefer work", "adults never work"], "A", "1998.", "Child labour"],
        ["HARD", "The Harris–Todaro model predicts that creating urban jobs may", ["raise urban unemployment by attracting more migrants", "eliminate migration", "lower urban wages", "reduce expected wages"], "A", "Todaro paradox.", "Harris–Todaro"],
        ["HARD", "Multiple equilibria in the Basu–Van model imply that a child labour ban can", ["shift the economy to a high-adult-wage equilibrium", "always reduce welfare", "have no effect", "raise child labour"], "A", "Coordination.", "Child labour"],
      ],
    },
    "Growth models: Harrod–Domar, Solow and Ramsey": {
      lesson: [
        { id: "hd", type: "text", heading: "Harrod–Domar", body: "With a fixed capital–output ratio v, the warranted growth rate is g_w = s/v. Steady growth with full employment needs g_w = g_n (natural rate: labour force plus technical progress); otherwise instability (knife-edge)." },
        { id: "f", type: "formula", label: "Solow model", expression: "k̇ = s·f(k) − (n + δ)k;  steady state s·f(k*) = (n + δ)k*;  golden rule: f'(k) = n + δ" },
        { id: "so", type: "text", heading: "Solow and Ramsey", body: "Solow's neoclassical model with diminishing returns and factor substitution yields a stable steady state; saving affects the level but not the long-run growth of per-capita income, which depends on exogenous technical progress; it predicts conditional convergence. The Ramsey (Cass–Koopmans) model makes saving optimal: households maximise discounted utility, giving the Keynes–Ramsey rule ċ/c = (f'(k) − δ − ρ)/θ." },
        { id: "ex", type: "example", title: "Steady state", question: "y = k^0.5, s = 0.2, n + δ = 0.05.", steps: ["0.2√k = 0.05k → √k = 4", "k* = 16, y* = 4"], answer: "k* = 16, y* = 4" },
      ],
      mcqs: [
        ["EASY", "In the Harrod–Domar model with s = 20% and v = 4, the growth rate is", ["5%", "80%", "4%", "20%"], "A", "s/v.", "Harrod–Domar"],
        ["EASY", "In the Solow model, long-run growth of output per worker depends on", ["technical progress", "the saving rate", "population growth", "the capital–output ratio"], "A", "Exogenous.", "Solow"],
        ["MEDIUM", "With y = k^0.5, s = 0.2 and n + δ = 0.05, steady-state capital per worker is", ["16", "4", "8", "64"], "A", "Solve.", "Solow"],
        ["MEDIUM", "The golden-rule capital stock maximises", ["steady-state consumption per worker", "output growth", "saving", "capital per worker"], "A", "Phelps.", "Solow"],
        ["HARD", "The Harrod–Domar 'knife-edge' refers to", ["instability when warranted and natural growth rates differ", "stable convergence", "constant prices", "zero saving"], "A", "Instability.", "Harrod–Domar"],
        ["HARD", "The Ramsey model differs from Solow by", ["making saving the outcome of intertemporal optimisation", "assuming fixed coefficients", "having no capital", "rejecting diminishing returns"], "A", "Endogenous saving.", "Ramsey"],
      ],
    },
    "Technical progress and endogenous growth": {
      lesson: [
        { id: "f", type: "formula", label: "Growth accounting", expression: "g_Y = g_A + α·g_K + (1 − α)·g_L  (Solow residual g_A = TFP growth)" },
        { id: "tab", type: "table", caption: "Technical progress", headers: ["Type", "Meaning"], rows: [["Disembodied", "Applies to all capital (manna from heaven); measured by the residual"], ["Embodied", "Enters through new vintages of capital"], ["Hicks-neutral", "Raises MPK and MPL proportionally (Y = A·F(K, L))"], ["Harrod-neutral", "Labour-augmenting (Y = F(K, AL)); consistent with steady state"], ["Solow-neutral", "Capital-augmenting"]] },
        { id: "en", type: "text", heading: "Endogenous growth", body: "Endogenous models make long-run growth depend on economic choices: AK model (constant returns to broad capital, g = sA − δ); Romer (1990) R&D and non-rival ideas with increasing returns; Lucas (1988) human capital accumulation; learning by doing (Arrow) and knowledge spillovers. Policy (education, R&D subsidies) can raise long-run growth; convergence is not guaranteed." },
        { id: "ex", type: "example", title: "TFP", question: "g_Y = 6%, α = 0.4, g_K = 5%, g_L = 2%.", steps: ["6 − 0.4 × 5 − 0.6 × 2"], answer: "TFP growth = 2.8%" },
      ],
      mcqs: [
        ["EASY", "The Solow residual measures", ["total factor productivity growth", "labour growth", "capital growth", "inflation"], "A", "Residual.", "Growth accounting"],
        ["EASY", "Endogenous growth theory is associated with", ["Romer and Lucas", "Harrod and Domar", "Smith and Ricardo", "Lewis and Todaro"], "A", "1980s.", "Endogenous growth"],
        ["MEDIUM", "With g_Y = 6%, α = 0.4, g_K = 5% and g_L = 2%, TFP growth is", ["2.8%", "3.2%", "1.0%", "4.0%"], "A", "Subtract contributions.", "Growth accounting"],
        ["MEDIUM", "Labour-augmenting technical progress is called", ["Harrod-neutral", "Hicks-neutral", "Solow-neutral", "embodied"], "A", "Y = F(K, AL).", "Technical progress"],
        ["HARD", "In the AK model the growth rate is", ["sA − δ", "s/v", "n + δ", "zero"], "A", "Constant returns to capital.", "Endogenous growth"],
        ["HARD", "Romer's model generates sustained growth because ideas are", ["non-rival", "rival and excludable", "depreciating rapidly", "fixed in supply"], "A", "Increasing returns.", "Endogenous growth"],
      ],
    },
  },

  "Indian Economy": {
    "Pattern and structure of growth in India": {
      lesson: [
        { id: "txt", type: "text", heading: "Phases", body: "1950–80: planned, state-led import substitution with growth near 3.5% ('Hindu rate of growth', Raj Krishna). 1980s: gradual liberalisation, growth ~5.5%. 1991 crisis led to stabilisation and structural reforms (delicensing, trade and financial liberalisation). 2003–08: high growth near 9%. Later: slowdown, then pandemic contraction in 2020–21 and recovery." },
        { id: "str", type: "text", heading: "Structure", body: "India's structural transformation is unusual: services became the largest sector in output (over half of GVA) before manufacturing grew large, while agriculture's share in GVA fell below a fifth yet it still employs a large share of the workforce (around 45%). This creates low productivity in agriculture and a large informal sector." },
      ],
      mcqs: [
        ["EASY", "The term 'Hindu rate of growth' was coined by", ["Raj Krishna", "Amartya Sen", "Jagdish Bhagwati", "Manmohan Singh"], "A", "Economist.", "Phases"],
        ["EASY", "Major economic reforms in India were launched in", ["1991", "1971", "1981", "2001"], "A", "Crisis.", "Phases"],
        ["MEDIUM", "The largest sector in India's GVA today is", ["services", "agriculture", "manufacturing", "mining"], "A", "Structure.", "Structure"],
        ["MEDIUM", "A distinctive feature of India's structural change is", ["services-led growth with limited manufacturing employment", "early industrial dominance", "rapid fall in agricultural employment to 5%", "no informal sector"], "A", "Pattern.", "Structure"],
        ["HARD", "Agriculture's share in employment in India is much larger than its share in GVA, implying", ["low labour productivity in agriculture", "high agricultural wages", "full employment", "capital intensity in farming"], "A", "Productivity gap.", "Structure"],
        ["HARD", "Indian growth averaged roughly 3.5% a year during", ["1950–1980", "2003–2008", "1991–2000", "2010–2020"], "A", "Early planning.", "Phases"],
      ],
    },
    "Indian agriculture: challenges and policy responses": {
      lesson: [
        { id: "ch", type: "text", heading: "Challenges", body: "Small and fragmented holdings (average about 1.1 ha), dependence on monsoon (about half the net sown area unirrigated), low productivity, groundwater depletion, soil degradation, price volatility, limited market access, indebtedness and climate risk." },
        { id: "pol", type: "table", caption: "Policy responses", headers: ["Instrument", "Purpose"], rows: [["Minimum Support Prices (CACP)", "Price assurance and procurement"], ["Public distribution / NFSA 2013", "Food security"], ["PM-KISAN (2019)", "Income support of ₹6000 a year to farm families"], ["PMFBY (2016)", "Crop insurance"], ["Kisan Credit Cards, priority sector lending", "Institutional credit"], ["e-NAM, APMC reforms", "Market integration"], ["PMKSY, soil health cards", "Irrigation and soil management"]] },
      ],
      mcqs: [
        ["EASY", "Minimum Support Prices are recommended by the", ["Commission for Agricultural Costs and Prices", "RBI", "NITI Aayog", "Finance Commission"], "A", "CACP.", "Policy"],
        ["EASY", "PM-KISAN provides farm families with", ["income support of ₹6000 a year", "free tractors", "crop insurance only", "loan waivers"], "A", "Scheme.", "Policy"],
        ["MEDIUM", "The crop insurance scheme launched in 2016 is", ["PMFBY", "MGNREGA", "PMAY", "NFSA"], "A", "Pradhan Mantri Fasal Bima Yojana.", "Policy"],
        ["MEDIUM", "e-NAM aims to", ["integrate agricultural markets electronically", "provide irrigation", "fix MSP", "insure crops"], "A", "National Agriculture Market.", "Policy"],
        ["HARD", "A major structural problem of Indian agriculture is", ["small and fragmented land holdings", "excess farm mechanisation everywhere", "labour shortage in all states", "export dependence"], "A", "Average holding about 1 ha.", "Challenges"],
        ["HARD", "Open-ended procurement at MSP concentrated on rice and wheat has contributed to", ["groundwater depletion and cropping distortions", "pulse surpluses", "falling cereal stocks", "crop diversification"], "A", "Incentives.", "Challenges"],
      ],
    },
    "Industry and services in India": {
      lesson: [
        { id: "ind", type: "text", heading: "Industrial policy", body: "The Industrial Policy Resolution 1956 gave the public sector the commanding heights; licensing (IDRA 1951), MRTP and reservation for small industry followed. The New Industrial Policy 1991 abolished licensing for most industries, opened sectors to private and foreign investment and began disinvestment. Later initiatives: Make in India (2014), production-linked incentive (PLI) schemes (2020), MSME redefinition (2020), Insolvency and Bankruptcy Code (2016)." },
        { id: "srv", type: "text", heading: "Services", body: "Services (IT and business services, finance, trade, transport, telecom) have driven growth and exports; India runs a large services trade surplus. Concerns: limited job creation for low-skilled workers, premature deindustrialisation and informality." },
      ],
      mcqs: [
        ["EASY", "Industrial licensing was largely abolished in", ["1991", "1956", "1969", "2014"], "A", "NIP.", "Industrial policy"],
        ["EASY", "The Industrial Policy Resolution of 1956 emphasised", ["the public sector", "complete laissez-faire", "agriculture only", "foreign ownership"], "A", "Commanding heights.", "Industrial policy"],
        ["MEDIUM", "PLI schemes provide incentives linked to", ["incremental sales of domestically manufactured goods", "agricultural output", "exports of services only", "employment of graduates only"], "A", "2020.", "Recent policy"],
        ["MEDIUM", "The Insolvency and Bankruptcy Code was enacted in", ["2016", "1991", "2005", "2019"], "A", "Year.", "Recent policy"],
        ["HARD", "Rodrik's term 'premature deindustrialisation' refers to", ["manufacturing shares peaking at low income levels", "rapid industrialisation", "service sector decline", "agricultural growth"], "A", "Concept.", "Services"],
        ["HARD", "India's balance of trade in services is typically in", ["surplus", "deficit", "balance", "net zero by law"], "A", "IT exports.", "Services"],
      ],
    },
    "Rural and urban development and land reforms": {
      lesson: [
        { id: "lr", type: "table", caption: "Land reforms", headers: ["Measure", "Outcome"], rows: [["Abolition of intermediaries (zamindari)", "Largely achieved in the 1950s"], ["Tenancy reform", "Security of tenure and rent regulation; Operation Barga in West Bengal"], ["Land ceilings and redistribution", "Limited success; evasion through benami transfers"], ["Consolidation of holdings", "Successful in Punjab, Haryana, western UP"], ["Land records modernisation", "Digital India Land Records Modernisation Programme"]] },
        { id: "dev", type: "text", heading: "Rural and urban development", body: "Rural: MGNREGA (2005, 100 days of guaranteed wage work), NRLM, PMGSY roads, PMAY-Gramin housing, Swachh Bharat. 73rd and 74th Constitutional Amendments (1992) gave constitutional status to rural and urban local bodies. Urban: JNNURM (2005), Smart Cities Mission and AMRUT (2015), PMAY-Urban. Issues: slums, infrastructure deficits, municipal finance and land acquisition (RFCTLARR Act 2013)." },
      ],
      mcqs: [
        ["EASY", "MGNREGA guarantees rural households up to", ["100 days of wage employment", "50 days", "365 days", "200 days"], "A", "2005 Act.", "Rural development"],
        ["EASY", "Constitutional status to urban local bodies came through the", ["74th Amendment", "42nd Amendment", "86th Amendment", "101st Amendment"], "A", "1992.", "Urban development"],
        ["MEDIUM", "Operation Barga was a tenancy reform programme in", ["West Bengal", "Kerala", "Punjab", "Gujarat"], "A", "Sharecroppers.", "Land reforms"],
        ["MEDIUM", "The land reform measure most completely implemented in India was", ["abolition of intermediaries", "land ceilings", "redistribution of surplus land", "cooperative farming"], "A", "Zamindari.", "Land reforms"],
        ["HARD", "The Smart Cities Mission was launched in", ["2015", "2005", "1992", "2019"], "A", "Year.", "Urban development"],
        ["HARD", "Land ceiling laws achieved limited redistribution mainly because of", ["benami and evasive transfers", "excess surplus land", "lack of demand", "foreign ownership"], "A", "Evasion.", "Land reforms"],
      ],
    },
    "Infrastructure and public–private partnerships": {
      lesson: [
        { id: "txt", type: "text", heading: "Infrastructure", body: "Physical infrastructure (power, roads, railways, ports, telecom, water) and social infrastructure (health, education, housing) underpin growth. Features: large lumpy investments, long gestation, natural monopoly and public good aspects, so financing and regulation are crucial. Initiatives: National Infrastructure Pipeline (2019), Bharatmala, Sagarmala, Gati Shakti master plan (2021), NIIF and InvITs for financing." },
        { id: "ppp", type: "table", caption: "PPP models", headers: ["Model", "Feature"], rows: [["BOT / BOOT", "Private party builds, operates (owns) and transfers after concession"], ["EPC", "Government finances; contractor builds"], ["Hybrid Annuity Model (HAM)", "Government pays 40% of cost during construction, rest in annuities"], ["Viability Gap Funding", "Capital grant to make socially desirable PPPs bankable"], ["Annuity / toll", "Revenue risk on government or concessionaire"]] },
      ],
      mcqs: [
        ["EASY", "In a BOT project the private party", ["builds, operates and later transfers the asset", "only designs the project", "only finances", "owns it permanently"], "A", "Model.", "PPP"],
        ["EASY", "Social infrastructure includes", ["health and education", "ports and highways only", "telecom only", "power plants only"], "A", "Classification.", "Infrastructure"],
        ["MEDIUM", "In the Hybrid Annuity Model for highways, the government pays during construction about", ["40% of project cost", "100%", "10%", "0%"], "A", "HAM.", "PPP"],
        ["MEDIUM", "Viability Gap Funding is meant to", ["make socially desirable PPP projects financially viable", "fund only private profits", "replace tolls", "finance agriculture"], "A", "Grant.", "PPP"],
        ["HARD", "Infrastructure is often publicly provided or regulated because of", ["natural monopoly and long gestation", "low fixed costs", "perfect competition", "small scale"], "A", "Market failure.", "Infrastructure"],
        ["HARD", "The PM Gati Shakti National Master Plan aims at", ["integrated multimodal infrastructure planning", "farm credit", "tax reform", "monetary policy"], "A", "2021.", "Infrastructure"],
      ],
    },
    "Foreign capital and trade policy in India": {
      lesson: [
        { id: "fc", type: "text", heading: "Foreign capital", body: "Foreign direct investment (lasting interest, typically ≥ 10% equity) brings technology and management; foreign portfolio investment is more volatile. FDI enters through the automatic route or the government approval route, with sectoral caps. FEMA 1999 replaced the restrictive FERA 1973. External commercial borrowings and NRI deposits are other flows." },
        { id: "tp", type: "text", heading: "Trade policy", body: "From import substitution and quantitative restrictions (1950s–80s) India moved after 1991 to devaluation, phased removal of licensing and QRs, and large tariff cuts. Export promotion tools: SEZs (Act 2005), export incentives (RoDTEP), FTAs/CEPAs (e.g. with UAE and Australia, 2022), and the Foreign Trade Policy 2023." },
      ],
      mcqs: [
        ["EASY", "FERA was replaced by FEMA in", ["1999", "1991", "1973", "2005"], "A", "Year.", "Foreign capital"],
        ["EASY", "FDI differs from portfolio investment mainly because it involves", ["a lasting management interest", "only bonds", "short-term speculation", "government aid"], "A", "Control.", "Foreign capital"],
        ["MEDIUM", "Under the automatic route, foreign investment", ["does not need prior government approval", "is banned", "needs Cabinet approval", "is limited to 10%"], "A", "Route.", "Foreign capital"],
        ["MEDIUM", "India's trade strategy before 1991 was mainly", ["import substitution", "export-led growth", "free trade", "barter"], "A", "Planning era.", "Trade policy"],
        ["HARD", "The Special Economic Zones Act was passed in", ["2005", "1991", "2015", "1999"], "A", "Year.", "Trade policy"],
        ["HARD", "Portfolio flows are considered riskier than FDI because they are", ["more volatile and reversible", "larger always", "tied to technology", "long term"], "A", "Hot money.", "Foreign capital"],
      ],
    },
    "Labour and capital markets in India": {
      lesson: [
        { id: "lab", type: "text", heading: "Labour market", body: "Around 90% of workers are informal (unorganised sector or without social security). Self-employment dominates; female labour force participation is low though rising in recent PLFS rounds. Labour law reform consolidated 29 central laws into four codes (Wages 2019; Industrial Relations, Social Security, and Occupational Safety, Health and Working Conditions 2020). Issues: rigid hiring rules for large firms, contract labour, skilling (Skill India)." },
        { id: "cap", type: "text", heading: "Capital market", body: "SEBI (statutory body since 1992) regulates securities markets. Reforms: NSE electronic trading (1994), dematerialisation via NSDL (1996), rolling settlement (now T+1), FPI access, mutual funds and pension (NPS) growth. Corporate bond markets remain shallow relative to bank credit; IBC (2016) improved creditor rights." },
      ],
      mcqs: [
        ["EASY", "Most workers in India are employed in the", ["informal sector", "organised public sector", "foreign firms", "IT industry"], "A", "Structure.", "Labour"],
        ["EASY", "SEBI received statutory powers in", ["1992", "1988", "2000", "1956"], "A", "SEBI Act.", "Capital market"],
        ["MEDIUM", "India's labour law reform consolidated central laws into", ["four labour codes", "one code", "ten codes", "two acts"], "A", "2019–20.", "Labour"],
        ["MEDIUM", "Dematerialisation of shares in India began with", ["NSDL in 1996", "BSE in 1875", "RBI in 1935", "SEBI in 2010"], "A", "Depository.", "Capital market"],
        ["HARD", "A persistent weakness in India's capital market is", ["a shallow corporate bond market", "no equity market", "absence of a regulator", "lack of stock exchanges"], "A", "Bank dominance.", "Capital market"],
        ["HARD", "Female labour force participation in India has historically been", ["low by international standards", "the highest in Asia", "above male participation", "unmeasured"], "A", "Data.", "Labour"],
      ],
    },
    "Poverty, inequality and unemployment in India": {
      lesson: [
        { id: "pov", type: "table", caption: "Poverty estimation", headers: ["Committee / measure", "Approach"], rows: [["Lakdawala (1993)", "Calorie-based lines updated by state CPIs"], ["Tendulkar (2009)", "Consumption basket including health and education; uniform MRP"], ["Rangarajan (2014)", "Higher lines including nutrition and non-food needs"], ["NITI Aayog MPI", "Alkire–Foster multidimensional index: health, education, living standards"]] },
        { id: "un", type: "text", heading: "Unemployment", body: "Measured by usual status (principal and subsidiary, ps+ss), current weekly status and current daily status (PLFS since 2017–18). Types: open, disguised (marginal productivity near zero, common in agriculture), underemployment, seasonal, frictional, structural and educated unemployment. Inequality is measured by the consumption Gini (around 0.3) and by wealth and income shares, which show higher concentration." },
      ],
      mcqs: [
        ["EASY", "Disguised unemployment means", ["workers whose marginal productivity is near zero", "workers without jobs", "seasonal workers only", "frictional job search"], "A", "Concept.", "Unemployment"],
        ["EASY", "The poverty committee whose report came in 2009 was headed by", ["Suresh Tendulkar", "C. Rangarajan", "D. T. Lakdawala", "Y. K. Alagh"], "A", "History.", "Poverty"],
        ["MEDIUM", "NITI Aayog's multidimensional poverty index uses the", ["Alkire–Foster method", "Laspeyres index", "Gini coefficient", "Tendulkar line only"], "A", "Methodology.", "Poverty"],
        ["MEDIUM", "The Periodic Labour Force Survey began in", ["2017–18", "1991–92", "2004–05", "2022–23"], "A", "NSO.", "Unemployment"],
        ["HARD", "The 'current daily status' measure of unemployment counts", ["person-days of unemployment in the reference week", "persons unemployed for the year", "only educated unemployed", "only rural workers"], "A", "Days.", "Unemployment"],
        ["HARD", "Wealth inequality in India compared with consumption inequality is", ["considerably higher", "lower", "identical", "unmeasurable"], "A", "Concentration.", "Inequality"],
      ],
    },
    "Monetary policy in India": {
      lesson: [
        { id: "txt", type: "text", heading: "Framework", body: "The RBI (1935, nationalised 1949) moved to flexible inflation targeting in 2016 under an amended RBI Act: CPI inflation target 4% with a tolerance band of 2–6%. A six-member Monetary Policy Committee (three RBI, three government-appointed external members; Governor has the casting vote) sets the repo rate." },
        { id: "tab", type: "table", caption: "Operating framework", headers: ["Instrument", "Role"], rows: [["Repo rate", "Policy rate for liquidity injection"], ["Standing Deposit Facility (2022)", "Floor of the LAF corridor (replaced fixed reverse repo as floor)"], ["Marginal Standing Facility", "Ceiling of the corridor"], ["CRR and SLR", "Reserve requirements"], ["OMOs, VRR/VRRR auctions", "Liquidity management"], ["External benchmark lending rate (2019)", "Improves transmission to loans"]] },
      ],
      mcqs: [
        ["EASY", "India's inflation target under flexible inflation targeting is", ["4% CPI inflation with a 2–6% band", "2% WPI", "6% CPI exactly", "10% GDP deflator"], "A", "2016.", "Framework"],
        ["EASY", "The Monetary Policy Committee has", ["six members", "three members", "nine members", "twelve members"], "A", "Composition.", "Framework"],
        ["MEDIUM", "The ceiling of the RBI's policy corridor is the", ["Marginal Standing Facility rate", "repo rate", "Standing Deposit Facility rate", "bank rate floor"], "A", "Corridor.", "Operating framework"],
        ["MEDIUM", "Since 2022, the floor of the LAF corridor is the", ["Standing Deposit Facility rate", "reverse repo rate", "MSF rate", "CRR"], "A", "SDF.", "Operating framework"],
        ["HARD", "In a tie in the MPC, the deciding vote is cast by the", ["RBI Governor", "Finance Minister", "Deputy Governor", "eldest external member"], "A", "Casting vote.", "Framework"],
        ["HARD", "The external benchmark system for loans was introduced to", ["improve transmission of policy rate changes", "fix exchange rates", "raise CRR", "control fiscal deficits"], "A", "2019.", "Transmission"],
      ],
    },
    "Fiscal policy, GST and fiscal federalism in India": {
      lesson: [
        { id: "gst", type: "text", heading: "GST", body: "The Goods and Services Tax (101st Constitutional Amendment, 2016) was launched on 1 July 2017, subsuming central excise, service tax, VAT and other indirect taxes. It is a destination-based, dual GST: CGST and SGST on intra-state supplies, IGST on inter-state supplies, with input tax credit throughout the chain. The GST Council (Article 279A), chaired by the Union Finance Minister with state finance ministers, decides rates and rules." },
        { id: "fed", type: "text", heading: "Fiscal federalism", body: "The Seventh Schedule divides taxation and functions; states have larger expenditure responsibilities than revenue powers (vertical imbalance), and capacities differ across states (horizontal imbalance). The Finance Commission (Article 280, every five years) recommends the share of divisible central taxes for states (41% under the 15th FC, chaired by N. K. Singh) and its distribution by criteria such as income distance, population, area, forest and demographic performance, plus grants (Article 275). The 16th Finance Commission was chaired by Arvind Panagariya." },
      ],
      mcqs: [
        ["EASY", "GST was introduced in India on", ["1 July 2017", "1 April 2016", "8 November 2016", "1 January 2018"], "A", "Launch.", "GST"],
        ["EASY", "The Finance Commission is constituted under Article", ["280", "279A", "356", "112"], "A", "Constitution.", "Federalism"],
        ["MEDIUM", "Inter-state supplies under GST attract", ["IGST", "CGST and SGST", "only SGST", "customs duty"], "A", "Structure.", "GST"],
        ["MEDIUM", "The 15th Finance Commission recommended a states' share of the divisible pool of", ["41%", "32%", "42%", "50%"], "A", "N. K. Singh.", "Federalism"],
        ["HARD", "GST is a destination-based tax, meaning revenue accrues to the state where", ["goods or services are consumed", "goods are produced", "the firm is registered only", "the Centre decides"], "A", "Principle.", "GST"],
        ["HARD", "Vertical fiscal imbalance in India arises because", ["states' spending responsibilities exceed their revenue powers", "the Centre spends more than it collects", "states have equal capacities", "taxes are uniform"], "A", "Mismatch.", "Federalism"],
      ],
    },
    "Deficits, debt, the FRBM Act and demonetisation": {
      lesson: [
        { id: "frbm", type: "text", heading: "FRBM", body: "The Fiscal Responsibility and Budget Management Act 2003 set targets to eliminate the revenue deficit and bring the Centre's fiscal deficit to 3% of GDP, with statements on medium-term fiscal policy. Targets were relaxed during crises (2008–09, 2020–21). The FRBM Review Committee (N. K. Singh, 2017) recommended debt as the anchor: 60% of GDP for general government (40% Centre, 20% states) with escape clauses. Sustainability depends on primary balances and the interest–growth differential." },
        { id: "dem", type: "text", heading: "Demonetisation (8 November 2016)", body: "₹500 and ₹1000 notes (about 86% of currency in value) ceased to be legal tender. Stated aims: curbing black money, counterfeit currency and terror financing, and promoting digital payments. Most of the withdrawn currency (about 99%) returned to the banking system; there was a short-run cash crunch affecting the informal sector, followed by a lasting rise in digital transactions (UPI)." },
      ],
      mcqs: [
        ["EASY", "The FRBM Act was enacted in", ["2003", "1991", "2016", "2010"], "A", "Year.", "FRBM"],
        ["EASY", "Demonetisation was announced on", ["8 November 2016", "1 July 2017", "24 March 2020", "15 August 2014"], "A", "Date.", "Demonetisation"],
        ["MEDIUM", "The FRBM Act's fiscal deficit target for the Centre was", ["3% of GDP", "6% of GDP", "1% of GDP", "zero"], "A", "Target.", "FRBM"],
        ["MEDIUM", "The N. K. Singh committee recommended a general government debt anchor of", ["60% of GDP", "40% of GDP", "100% of GDP", "20% of GDP"], "A", "2017.", "FRBM"],
        ["HARD", "Demonetised notes amounted to about what share of currency in circulation by value?", ["86%", "50%", "25%", "99%"], "A", "Data.", "Demonetisation"],
        ["HARD", "Public debt ratios fall more easily when", ["nominal growth exceeds the interest rate", "the interest rate exceeds growth", "primary deficits rise", "inflation is negative"], "A", "r − g.", "Debt"],
      ],
    },
    "India's balance of payments, trade and exchange rate policy": {
      lesson: [
        { id: "bop", type: "text", heading: "Balance of payments", body: "India typically runs a merchandise trade deficit (large oil, gold and electronics imports) partly offset by a services surplus (IT, business services) and large private transfers (India is the world's largest remittance recipient), giving a modest current account deficit financed by capital flows (FDI, FPI, ECBs). The 1991 crisis (reserves covering only weeks of imports) triggered reforms." },
        { id: "er", type: "table", caption: "Exchange rate regime", headers: ["Year", "Change"], rows: [["1991", "Two-step devaluation"], ["1992", "LERMS dual exchange rate"], ["1993", "Unified market-determined rate"], ["1994", "Current account convertibility (IMF Article VIII)"], ["Since", "Managed float with RBI intervention; capital account partially convertible; REER monitored for competitiveness"]] },
        { id: "comp", type: "callout", variant: "note", body: "Major exports: refined petroleum products, engineering goods, gems and jewellery, pharmaceuticals, electronics, chemicals and textiles; major imports: crude oil, electronics, gold, coal and machinery." },
      ],
      mcqs: [
        ["EASY", "India's services trade balance is usually in", ["surplus", "deficit", "zero", "undefined"], "A", "IT exports.", "BoP"],
        ["EASY", "Current account convertibility was adopted in", ["1994", "1991", "2000", "1985"], "A", "Article VIII.", "Exchange rate"],
        ["MEDIUM", "India's exchange rate regime is best described as a", ["managed float", "hard peg", "currency board", "free float with no intervention"], "A", "RBI intervention.", "Exchange rate"],
        ["MEDIUM", "A large positive item in India's current account is", ["private remittances", "crude oil imports", "gold imports", "interest payments"], "A", "Diaspora.", "BoP"],
        ["HARD", "LERMS (1992) was a", ["dual exchange rate system", "fixed peg to gold", "capital account convertibility plan", "tariff schedule"], "A", "Transition.", "Exchange rate"],
        ["HARD", "India's export competitiveness is tracked using the", ["real effective exchange rate", "nominal rate against the dollar only", "repo rate", "GDP deflator alone"], "A", "REER.", "Exchange rate"],
      ],
    },
  },
};
