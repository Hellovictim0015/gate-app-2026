// ST · Point Estimation, Interval Estimation and Testing of Hypotheses topics: lessons and practice MCQs (original
// content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const ST_INFERENCE: Record<string, Record<string, TopicContent>> = {
  "Point Estimation": {
    "Sufficiency and the factorisation theorem": {
      lesson: [
        { id: "def", type: "text", heading: "Sufficient statistics", body: "T(X) is sufficient for θ if the conditional distribution of the sample given T does not depend on θ: T captures all the information about θ in the data." },
        { id: "f", type: "formula", label: "Neyman–Fisher factorisation", expression: "T is sufficient ⇔ f(x; θ) = g(T(x), θ) · h(x)" },
        { id: "tab", type: "table", caption: "Examples (i.i.d. samples)", headers: ["Model", "Sufficient statistic"], rows: [["Bernoulli(p), Poisson(λ)", "ΣXᵢ"], ["N(μ, σ²) both unknown", "(ΣXᵢ, ΣXᵢ²) or (X̄, S²)"], ["U(0, θ)", "X₍ₙ₎"], ["U(θ, θ + 1)", "(X₍₁₎, X₍ₙ₎)"], ["Exp(λ), Gamma with known shape", "ΣXᵢ"], ["Cauchy location", "Order statistics (no reduction)"]] },
      ],
      mcqs: [
        ["EASY", "For an i.i.d. Poisson(λ) sample, a sufficient statistic is", ["ΣXᵢ", "X₁", "max Xᵢ", "the sample median"], "A", "Factorisation.", "Examples"],
        ["EASY", "The factorisation theorem writes the likelihood as", ["g(T(x), θ) h(x)", "g(θ) + h(x)", "T(x)θ", "h(θ)/g(x)"], "A", "Neyman–Fisher.", "Factorisation"],
        ["MEDIUM", "For U(0, θ), a sufficient statistic is", ["X₍ₙ₎", "X̄", "X₍₁₎", "ΣXᵢ²"], "A", "θ⁻ⁿ 1(X₍ₙ₎ ≤ θ).", "Examples"],
        ["MEDIUM", "For N(μ, σ²) with both unknown, a sufficient statistic is", ["(X̄, S²)", "X̄ alone", "S² alone", "X₍ₙ₎"], "A", "Two-parameter family.", "Examples"],
        ["HARD", "For U(θ, θ + 1), a sufficient statistic is", ["(X₍₁₎, X₍ₙ₎)", "X̄", "X₍ₙ₎ alone", "ΣXᵢ"], "A", "Both endpoints matter.", "Examples"],
        ["HARD", "Any one-to-one function of a sufficient statistic is", ["sufficient", "ancillary", "complete necessarily", "unbiased"], "A", "Same information.", "Properties"],
      ],
    },
    "Minimal sufficiency": {
      lesson: [
        { id: "def", type: "text", heading: "Definition", body: "A sufficient statistic is minimal if it is a function of every other sufficient statistic: it achieves the greatest data reduction without losing information." },
        { id: "f", type: "formula", label: "Lehmann–Scheffé criterion", expression: "T is minimal sufficient if: f(x; θ)/f(y; θ) is free of θ ⇔ T(x) = T(y)" },
        { id: "ex", type: "callout", variant: "note", body: "ΣXᵢ is minimal for Bernoulli and Poisson; (X̄, S²) for the normal; (X₍₁₎, X₍ₙ₎) for U(θ, θ + 1); the full set of order statistics for the Cauchy and logistic location families. A complete sufficient statistic is always minimal (Bahadur), but not conversely." },
      ],
      mcqs: [
        ["EASY", "A minimal sufficient statistic is a function of", ["every other sufficient statistic", "no other statistic", "the parameter", "an ancillary statistic only"], "A", "Definition.", "Definition"],
        ["EASY", "For a Bernoulli sample, a minimal sufficient statistic is", ["ΣXᵢ", "(X₁, …, Xₙ)", "X₁", "the order statistics"], "A", "Number of successes.", "Examples"],
        ["MEDIUM", "The ratio f(x; θ)/f(y; θ) is used to check", ["minimal sufficiency", "unbiasedness", "consistency", "efficiency"], "A", "Lehmann–Scheffé criterion.", "Criterion"],
        ["MEDIUM", "For the Cauchy location family, the minimal sufficient statistic is", ["the order statistics", "X̄", "the median", "X₍ₙ₎"], "A", "No reduction possible.", "Examples"],
        ["HARD", "A complete sufficient statistic is always", ["minimal sufficient", "ancillary", "unbiased", "efficient"], "A", "Bahadur's theorem.", "Relations"],
        ["HARD", "For U(θ, θ + 1), the minimal sufficient statistic (X₍₁₎, X₍ₙ₎) is", ["not complete", "complete", "ancillary", "one-dimensional"], "A", "Range is ancillary.", "Examples"],
      ],
    },
    "Completeness and exponential families": {
      lesson: [
        { id: "def", type: "formula", label: "Completeness", expression: "T is complete if E_θ[g(T)] = 0 for all θ implies P_θ(g(T) = 0) = 1 for all θ" },
        { id: "exp", type: "text", heading: "Exponential families", body: "A k-parameter exponential family has density h(x) exp[Σηⱼ(θ)Tⱼ(x) − A(θ)]. If the natural parameter space contains an open k-dimensional rectangle (full rank), the statistic (ΣT₁(Xᵢ), …, ΣTₖ(Xᵢ)) is complete and sufficient. Binomial, Poisson, normal, gamma and beta are exponential families; U(0, θ), Cauchy and the curved N(θ, θ²) are not (or not full rank)." },
        { id: "uni", type: "callout", variant: "note", body: "X₍ₙ₎ is complete for U(0, θ) even though the family is not exponential: E[g(X₍ₙ₎)] = 0 for all θ forces g = 0 by differentiating ∫₀^θ g(t)t^(n−1) dt = 0." },
      ],
      mcqs: [
        ["EASY", "In a full-rank exponential family, the natural sufficient statistic is", ["complete", "ancillary", "never sufficient", "always biased"], "A", "Standard theorem.", "Exponential families"],
        ["EASY", "The Poisson distribution belongs to the", ["exponential family", "location family only", "Cauchy family", "uniform family"], "A", "exp(x ln λ − λ)/x!.", "Exponential families"],
        ["MEDIUM", "U(0, θ) is not an exponential family because", ["its support depends on θ", "it has no density", "it is discrete", "θ is a scale"], "A", "Indicator 1(x < θ).", "Exponential families"],
        ["MEDIUM", "For U(0, θ), the statistic X₍ₙ₎ is", ["complete and sufficient", "ancillary", "not sufficient", "sufficient but not complete"], "A", "Direct argument.", "Completeness"],
        ["HARD", "For N(θ, θ²), the statistic (ΣXᵢ, ΣXᵢ²) is", ["sufficient but not complete", "complete", "ancillary", "not sufficient"], "A", "Curved family.", "Curved families"],
        ["HARD", "Completeness means that the only unbiased estimator of zero based on T is", ["zero itself", "T", "the mean", "any constant"], "A", "Definition.", "Completeness"],
      ],
    },
    "Ancillary statistics and Basu's theorem": {
      lesson: [
        { id: "def", type: "text", heading: "Ancillary statistics", body: "A statistic whose distribution does not depend on θ is ancillary. In location families, differences such as X₍ₙ₎ − X₍₁₎ or Xᵢ − X̄ are ancillary; in scale families, ratios such as X₁/X₂ are ancillary." },
        { id: "basu", type: "formula", label: "Basu's theorem", expression: "T complete sufficient, V ancillary ⇒ T and V are independent (for every θ)" },
        { id: "app", type: "table", caption: "Applications", headers: ["Model", "Conclusion"], rows: [["N(μ, σ²), σ known", "X̄ (complete sufficient for μ) ⫫ S² (ancillary)"], ["Exp(λ) sample", "ΣXᵢ ⫫ X₁/ΣXᵢ"], ["U(0, θ)", "X₍ₙ₎ ⫫ X₍₁₎/X₍ₙ₎"], ["Gamma(α, λ)", "ΣXᵢ ⫫ (X₁/ΣXᵢ, …)"]] },
      ],
      mcqs: [
        ["EASY", "An ancillary statistic has a distribution that", ["does not depend on θ", "depends only on θ", "is always normal", "is degenerate"], "A", "Definition.", "Definition"],
        ["EASY", "In a location family, the range X₍ₙ₎ − X₍₁₎ is", ["ancillary", "sufficient", "complete", "unbiased for θ"], "A", "Shifts cancel.", "Examples"],
        ["MEDIUM", "Basu's theorem states that a complete sufficient statistic is", ["independent of every ancillary statistic", "a function of every ancillary", "always ancillary", "uncorrelated only"], "A", "Statement.", "Basu"],
        ["MEDIUM", "Basu's theorem gives, for a normal sample with known σ, the independence of", ["X̄ and S²", "X̄ and X₁", "S² and ΣXᵢ²", "X₍₁₎ and X₍ₙ₎"], "A", "S² is ancillary for μ.", "Applications"],
        ["HARD", "For an Exp(λ) sample, X₁/ΣXᵢ is", ["independent of ΣXᵢ", "sufficient", "complete", "a function of ΣXᵢ"], "A", "Scale ancillary + Basu.", "Applications"],
        ["HARD", "In a scale family, an ancillary statistic is", ["X₁/X₂", "X₁ − X₂", "X₁ + X₂", "X₁X₂"], "A", "Scale cancels.", "Examples"],
      ],
    },
    "Unbiased estimation": {
      lesson: [
        { id: "f", type: "formula", label: "Bias and MSE", expression: "bias(T) = E_θ[T] − θ;  MSE(T) = Var(T) + bias²" },
        { id: "ex", type: "table", caption: "Examples", headers: ["Estimator", "Status"], rows: [["X̄ for μ", "Unbiased"], ["S² = Σ(Xᵢ − X̄)²/(n − 1) for σ²", "Unbiased; divisor n is biased (MLE)"], ["S for σ", "Biased (Jensen)"], ["X₍ₙ₎ for θ in U(0, θ)", "Biased: E = nθ/(n + 1); (n + 1)X₍ₙ₎/n is unbiased"], ["1/p from Bin(n, p)", "No unbiased estimator exists"]] },
        { id: "note", type: "callout", variant: "note", body: "Unbiasedness is not preserved by non-linear transformations, and a biased estimator can have smaller MSE (e.g. dividing Σ(Xᵢ − X̄)² by n + 1 minimises MSE for normal σ²)." },
      ],
      mcqs: [
        ["EASY", "MSE equals", ["variance plus bias squared", "variance minus bias", "bias squared only", "variance times bias"], "A", "Decomposition.", "MSE"],
        ["EASY", "The unbiased sample variance divides by", ["n − 1", "n", "n + 1", "√n"], "A", "Bessel's correction.", "Examples"],
        ["MEDIUM", "For U(0, θ), E[X₍ₙ₎] equals", ["nθ/(n + 1)", "θ", "θ/2", "(n + 1)θ/n"], "A", "Beta(n, 1) scaled.", "Examples"],
        ["MEDIUM", "An unbiased estimator of θ for U(0, θ) is", ["(n + 1)X₍ₙ₎/n", "X₍ₙ₎", "X̄", "X₍₁₎"], "A", "Correct the bias.", "Examples"],
        ["HARD", "The sample standard deviation S is, for σ,", ["biased downward", "unbiased", "biased upward", "inconsistent"], "A", "E√ ≤ √E.", "Jensen"],
        ["HARD", "For X ~ Bin(n, p), an unbiased estimator of 1/p", ["does not exist", "is n/X", "is (n + 1)/(X + 1)", "is X/n"], "A", "E[T] is a polynomial in p.", "Existence"],
      ],
    },
    "Rao–Blackwell and Lehmann–Scheffé theorems; UMVUE": {
      lesson: [
        { id: "rb", type: "formula", label: "Rao–Blackwell", expression: "U unbiased, T sufficient ⇒ φ(T) = E[U | T] is unbiased with Var φ(T) ≤ Var U" },
        { id: "ls", type: "text", heading: "Lehmann–Scheffé", body: "If T is complete sufficient, any unbiased estimator that is a function of T is the unique UMVUE (uniformly minimum variance unbiased estimator). Recipe: find a complete sufficient T, then find any function of T with the right expectation, or Rao–Blackwellise a simple unbiased estimator." },
        { id: "ex", type: "table", caption: "UMVUEs", headers: ["Model, target", "UMVUE"], rows: [["Bernoulli, p", "X̄"], ["Poisson, λ", "X̄"], ["Poisson, e^(−λ) = P(X = 0)", "((n − 1)/n)^(ΣXᵢ)"], ["U(0, θ), θ", "(n + 1)X₍ₙ₎/n"], ["N(μ, σ²), σ²", "S² (divisor n − 1)"]] },
      ],
      mcqs: [
        ["EASY", "Rao–Blackwellisation conditions an unbiased estimator on a", ["sufficient statistic", "ancillary statistic", "parameter", "random number"], "A", "Theorem.", "Rao–Blackwell"],
        ["EASY", "UMVUE stands for", ["uniformly minimum variance unbiased estimator", "unique maximum variance estimator", "unbiased mean value estimator", "uniform MLE"], "A", "Definition.", "Terms"],
        ["MEDIUM", "The UMVUE of λ for a Poisson sample is", ["X̄", "S²", "X₍ₙ₎", "ΣXᵢ"], "A", "Function of complete sufficient ΣXᵢ.", "Examples"],
        ["MEDIUM", "Lehmann–Scheffé requires the sufficient statistic to be", ["complete", "ancillary", "minimal only", "normal"], "A", "Uniqueness.", "Lehmann–Scheffé"],
        ["HARD", "The UMVUE of e^(−λ) from n Poisson observations is", ["((n − 1)/n)^(ΣXᵢ)", "e^(−X̄)", "1(X₁ = 0)", "(1 − 1/n)ⁿ"], "A", "Rao–Blackwellise 1(X₁ = 0).", "Examples"],
        ["HARD", "With n = 5 and ΣXᵢ = 10, that UMVUE equals about", ["0.107", "0.135", "0.2", "0.368"], "A", "0.8¹⁰.", "Examples"],
      ],
    },
    "Cramér–Rao inequality and Fisher information": {
      lesson: [
        { id: "f", type: "formula", label: "Cramér–Rao lower bound", expression: "Var(T) ≥ [τ′(θ)]²/(n I(θ)),  I(θ) = E[(∂ ln f/∂θ)²] = −E[∂² ln f/∂θ²]" },
        { id: "tab", type: "table", caption: "Fisher information per observation", headers: ["Model", "I(θ)", "CRLB for θ"], rows: [["Bernoulli(p)", "1/[p(1 − p)]", "p(1 − p)/n"], ["Poisson(λ)", "1/λ", "λ/n"], ["N(μ, σ²), μ", "1/σ²", "σ²/n"], ["Exp(rate λ)", "1/λ²", "λ²/n"]] },
        { id: "att", type: "text", heading: "Attainment and regularity", body: "The bound is attained only in exponential families by estimators linear in the score (efficient estimators). It needs regularity: the support must not depend on θ. For U(0, θ), the UMVUE has variance of order 1/n², beating the 'bound'." },
      ],
      mcqs: [
        ["EASY", "Fisher information for N(μ, σ²) about μ per observation is", ["1/σ²", "σ²", "1/σ", "2/σ⁴"], "A", "Score (x − μ)/σ².", "Fisher information"],
        ["EASY", "The CRLB for unbiased estimators of a Poisson λ from n observations is", ["λ/n", "λ²/n", "1/(nλ)", "λ"], "A", "I = 1/λ.", "CRLB"],
        ["MEDIUM", "X̄ for Bernoulli p attains the CRLB, so it is", ["efficient", "biased", "inconsistent", "ancillary"], "A", "Variance p(1 − p)/n.", "Efficiency"],
        ["MEDIUM", "Fisher information for p in Bernoulli(p) per observation is", ["1/[p(1 − p)]", "p(1 − p)", "1/p", "p"], "A", "Standard.", "Fisher information"],
        ["HARD", "The Cramér–Rao theory does not apply to U(0, θ) because", ["the support depends on θ", "the variance is infinite", "there is no sufficient statistic", "the family is discrete"], "A", "Regularity fails.", "Regularity"],
        ["HARD", "The CRLB for unbiased estimators of λ² from n Poisson observations is", ["4λ³/n", "λ²/n", "2λ/n", "λ/n"], "A", "τ′ = 2λ: 4λ²·λ/n.", "Functions"],
      ],
    },
    "Consistent estimators": {
      lesson: [
        { id: "def", type: "formula", label: "Consistency", expression: "Tₙ is consistent for θ if Tₙ →p θ;  sufficient condition: E[Tₙ] → θ and Var(Tₙ) → 0 (MSE → 0)" },
        { id: "prop", type: "text", heading: "Properties", body: "By the law of large numbers sample moments are consistent for population moments. If Tₙ is consistent for θ and g is continuous, g(Tₙ) is consistent for g(θ). Consistency and unbiasedness are separate: S² with divisor n is biased but consistent; X₁ alone is unbiased but not consistent. X₍ₙ₎ is consistent for θ in U(0, θ)." },
      ],
      mcqs: [
        ["EASY", "An estimator is consistent if it converges to θ", ["in probability", "in distribution to N(0, 1)", "at a fixed n", "only in mean"], "A", "Definition.", "Definition"],
        ["EASY", "The sample mean is consistent for μ by the", ["law of large numbers", "central limit theorem", "Basu theorem", "Neyman–Pearson lemma"], "A", "WLLN.", "Examples"],
        ["MEDIUM", "X₁ (the first observation) as an estimator of μ is", ["unbiased but not consistent", "consistent but biased", "both", "neither"], "A", "Variance does not shrink.", "Examples"],
        ["MEDIUM", "The MLE Σ(Xᵢ − X̄)²/n of σ² is", ["biased but consistent", "unbiased and consistent", "unbiased but inconsistent", "inconsistent"], "A", "Bias → 0.", "Examples"],
        ["HARD", "A sufficient condition for consistency is that", ["MSE → 0", "bias = 0 at every n", "Var is constant", "the estimator is sufficient"], "A", "Chebyshev.", "Conditions"],
        ["HARD", "If Tₙ is consistent for θ > 0, then ln Tₙ is", ["consistent for ln θ", "unbiased for ln θ", "inconsistent", "ancillary"], "A", "Continuous mapping.", "Properties"],
      ],
    },
    "Method of moments": {
      lesson: [
        { id: "def", type: "text", heading: "Procedure", body: "Equate the first k sample moments mⱼ = (1/n)ΣXᵢʲ to their population counterparts μⱼ(θ) and solve for the k parameters. Method-of-moments estimators are usually consistent (continuous functions of sample moments) and asymptotically normal, but may be inefficient or fall outside the parameter space." },
        { id: "tab", type: "table", caption: "Examples", headers: ["Model", "MoM estimator"], rows: [["U(0, θ)", "2X̄"], ["Exp(λ)", "1/X̄"], ["N(μ, σ²)", "X̄ and (1/n)Σ(Xᵢ − X̄)²"], ["Gamma(α, λ)", "α̂ = X̄²/σ̂², λ̂ = X̄/σ̂²"], ["Bin(k, p), k known", "X̄/k"]] },
      ],
      mcqs: [
        ["EASY", "The method of moments equates", ["sample moments to population moments", "the likelihood to zero", "bias to zero", "variance to the CRLB"], "A", "Definition.", "Procedure"],
        ["EASY", "The MoM estimator of θ for U(0, θ) is", ["2X̄", "X₍ₙ₎", "X̄", "X̄/2"], "A", "E[X] = θ/2.", "Examples"],
        ["MEDIUM", "The MoM estimator of λ for Exp(λ) is", ["1/X̄", "X̄", "S²", "ln 2/X̄"], "A", "E[X] = 1/λ.", "Examples"],
        ["MEDIUM", "For U(0, θ) with X₍ₙ₎ = 9 and X̄ = 3, the MoM estimate 6 is", ["impossible since it is below an observed value", "the MLE", "unbiased and admissible always", "equal to X₍ₙ₎"], "A", "Outside plausible range.", "Drawbacks"],
        ["HARD", "For Gamma(α, λ), the MoM estimate of α is", ["X̄²/σ̂²", "X̄/σ̂²", "σ̂²/X̄", "X̄"], "A", "Mean α/λ, variance α/λ².", "Examples"],
        ["HARD", "With X̄ = 4 and σ̂² = 8 for a gamma sample, the MoM estimates (α̂, λ̂) are", ["(2, 0.5)", "(0.5, 2)", "(4, 8)", "(2, 2)"], "A", "16/8 and 4/8.", "Examples"],
      ],
    },
    "Maximum likelihood estimation and its properties": {
      lesson: [
        { id: "def", type: "text", heading: "MLE", body: "θ̂ maximises L(θ) = Πf(xᵢ; θ), usually by solving the score equation ∂ ln L/∂θ = 0, but boundary maxima occur (U(0, θ): θ̂ = X₍ₙ₎)." },
        { id: "tab", type: "table", caption: "Standard MLEs", headers: ["Model", "MLE"], rows: [["Bernoulli, Poisson", "X̄"], ["Exp(λ)", "1/X̄"], ["N(μ, σ²)", "X̄ and Σ(Xᵢ − X̄)²/n"], ["U(0, θ)", "X₍ₙ₎"], ["Laplace location", "Sample median"]] },
        { id: "prop", type: "text", heading: "Properties", body: "Invariance: the MLE of g(θ) is g(θ̂). Under regularity, the MLE is consistent and asymptotically normal: √n(θ̂ − θ) →d N(0, 1/I(θ)), so it is asymptotically efficient. It is a function of any sufficient statistic, but it may be biased in finite samples." },
      ],
      mcqs: [
        ["EASY", "The MLE of p for a Bernoulli sample is", ["X̄", "S²", "X₍ₙ₎", "1/X̄"], "A", "Score equation.", "Examples"],
        ["EASY", "The MLE of θ for U(0, θ) is", ["X₍ₙ₎", "2X̄", "X̄", "X₍₁₎"], "A", "L = θ⁻ⁿ for θ ≥ X₍ₙ₎.", "Examples"],
        ["MEDIUM", "If λ̂ is the MLE of λ, the MLE of e^(−λ) is", ["e^(−λ̂)", "1 − λ̂", "λ̂e^(−λ̂)", "it must be derived separately"], "A", "Invariance.", "Invariance"],
        ["MEDIUM", "The MLE of σ² for a normal sample divides Σ(Xᵢ − X̄)² by", ["n", "n − 1", "n + 1", "n − 2"], "A", "Biased.", "Examples"],
        ["HARD", "The asymptotic variance of √n(θ̂ − θ) for the MLE is", ["1/I(θ)", "I(θ)", "θ²", "1/n"], "A", "Asymptotic efficiency.", "Asymptotics"],
        ["HARD", "For the Laplace location family, the MLE is the", ["sample median", "sample mean", "midrange", "trimmed mean"], "A", "Minimises Σ|xᵢ − θ|.", "Examples"],
      ],
    },
  },

  "Interval Estimation": {
    "Pivotal quantities and coverage probability": {
      lesson: [
        { id: "def", type: "text", heading: "Pivots", body: "A pivot Q(X, θ) is a function of data and parameter whose distribution does not depend on θ. Inverting P(a ≤ Q ≤ b) = 1 − α gives a confidence set for θ. The coverage probability is P_θ(θ ∈ C(X)); the confidence coefficient is its infimum over θ." },
        { id: "tab", type: "table", caption: "Common pivots", headers: ["Model", "Pivot", "Distribution"], rows: [["N(μ, σ²), σ known", "(X̄ − μ)/(σ/√n)", "N(0, 1)"], ["N(μ, σ²), σ unknown", "(X̄ − μ)/(S/√n)", "tₙ₋₁"], ["Normal variance", "(n − 1)S²/σ²", "χ²ₙ₋₁"], ["Exp(λ)", "2λΣXᵢ", "χ²₂ₙ"], ["U(0, θ)", "X₍ₙ₎/θ", "Beta(n, 1)"]] },
        { id: "ex", type: "example", title: "Uniform scale", question: "Using X₍ₙ₎/θ, build a 1 − α interval for θ in U(0, θ).", steps: ["P(α^(1/n) ≤ X₍ₙ₎/θ ≤ 1) = 1 − α", "Invert: X₍ₙ₎ ≤ θ ≤ X₍ₙ₎/α^(1/n)"], answer: "[X₍ₙ₎, X₍ₙ₎ α^(−1/n)]" },
      ],
      mcqs: [
        ["EASY", "A pivotal quantity has a distribution that", ["does not depend on the parameter", "depends only on the data", "is always normal", "is degenerate"], "A", "Definition.", "Pivots"],
        ["EASY", "For a normal mean with unknown σ, the pivot follows", ["tₙ₋₁", "N(0, 1)", "χ²ₙ", "Fₙ,₁"], "A", "Student's t.", "Pivots"],
        ["MEDIUM", "For Exp(λ), the pivot 2λΣXᵢ follows", ["χ² with 2n df", "χ² with n df", "Gamma(n, 1)", "N(0, 1)"], "A", "Gamma(n, 1/2).", "Pivots"],
        ["MEDIUM", "A confidence interval for σ² of a normal population uses", ["(n − 1)S²/σ²", "(X̄ − μ)/S", "S/σ only", "X₍ₙ₎"], "A", "χ²ₙ₋₁ pivot.", "Pivots"],
        ["HARD", "For U(0, θ), a 1 − α interval from the pivot X₍ₙ₎/θ is", ["[X₍ₙ₎, X₍ₙ₎α^(−1/n)]", "[X̄ ± z S/√n]", "[0, X₍ₙ₎]", "[X₍₁₎, X₍ₙ₎]"], "A", "Beta(n, 1).", "Construction"],
        ["HARD", "The confidence coefficient of an interval procedure is", ["the infimum of the coverage probability over θ", "the coverage at the MLE", "its length", "1 minus its length"], "A", "Definition.", "Coverage"],
      ],
    },
  },

  "Testing of Hypotheses": {
    "Hypotheses, errors, size and power": {
      lesson: [
        { id: "tab", type: "table", caption: "Decision outcomes", headers: ["", "H₀ true", "H₀ false"], rows: [["Reject H₀", "Type I error (α)", "Correct (power 1 − β)"], ["Do not reject", "Correct", "Type II error (β)"]] },
        { id: "def", type: "text", heading: "Size, level and p-value", body: "Size = sup over H₀ of P(reject). A test has level α if its size ≤ α. The power function β(θ) = P_θ(reject). The p-value is the smallest level at which the observed data would be rejected. Randomised tests achieve exact size for discrete data." },
        { id: "ex", type: "example", title: "Power of a z-test", question: "X ~ N(θ, 1), one observation; reject H₀: θ = 0 when X > 1.645. Find size and power at θ = 1.", steps: ["Size P(Z > 1.645) = 0.05", "Power P(Z > 0.645) ≈ 0.26"], answer: "0.05 and ≈ 0.26" },
      ],
      mcqs: [
        ["EASY", "A Type I error is", ["rejecting a true null hypothesis", "accepting a false null", "a computational error", "rejecting a false null"], "A", "Definition.", "Errors"],
        ["EASY", "Power is", ["1 − P(Type II error)", "P(Type I error)", "the p-value", "1 − α"], "A", "Definition.", "Power"],
        ["MEDIUM", "For X ~ N(θ, 1) and rejection when X > 1.645, power at θ = 1 is about", ["0.26", "0.05", "0.5", "0.95"], "A", "P(Z > 0.645).", "Power"],
        ["MEDIUM", "Increasing the sample size, for fixed α, generally", ["increases power", "decreases power", "raises α", "has no effect"], "A", "Smaller standard error.", "Power"],
        ["HARD", "For X̄ from N(μ, 25) with n = 25, testing μ = 0 vs μ > 0 at 5%, power at μ = 2 is about", ["0.64", "0.26", "0.95", "0.05"], "A", "SE 1: P(Z > −0.355).", "Power"],
        ["HARD", "Randomised tests are mainly needed to", ["attain an exact size with discrete data", "increase the sample size", "avoid computing p-values", "estimate parameters"], "A", "Discreteness.", "Size"],
      ],
    },
    "Neyman–Pearson lemma and most powerful tests": {
      lesson: [
        { id: "f", type: "formula", label: "Neyman–Pearson lemma", expression: "For H₀: θ = θ₀ vs H₁: θ = θ₁, the test rejecting when L(θ₁)/L(θ₀) > k (randomising at equality) with size α is most powerful at level α" },
        { id: "ex", type: "text", heading: "Normal mean", body: "For N(μ, σ²) with σ known, L(μ₁)/L(μ₀) is increasing in X̄ when μ₁ > μ₀, so the MP test rejects for X̄ > μ₀ + z_α σ/√n. The same test is MP for every μ₁ > μ₀, hence UMP for the one-sided alternative." },
        { id: "note", type: "callout", variant: "note", body: "The lemma also gives necessity: any MP test must have the likelihood-ratio form (almost everywhere). The MP test is unbiased: its power exceeds α." },
      ],
      mcqs: [
        ["EASY", "The Neyman–Pearson lemma applies to testing", ["a simple null against a simple alternative", "composite hypotheses only", "independence", "goodness of fit"], "A", "Two simple hypotheses.", "NP lemma"],
        ["EASY", "The MP test rejects when the likelihood ratio L₁/L₀ is", ["large", "small", "equal to 1", "negative"], "A", "Evidence for H₁.", "NP lemma"],
        ["MEDIUM", "For N(μ, 1), testing μ = 0 vs μ = 1, the MP test rejects for large", ["X̄", "S²", "X₍₁₎", "|X̄|"], "A", "Ratio increasing in X̄.", "Normal"],
        ["MEDIUM", "The power of a most powerful level-α test is", ["at least α", "less than α", "exactly α", "zero"], "A", "Unbiasedness of MP tests.", "Properties"],
        ["HARD", "For Exp(λ), testing λ = 1 vs λ = 2, the MP test rejects for", ["small ΣXᵢ", "large ΣXᵢ", "large X₍ₙ₎", "large X₁ only"], "A", "Higher rate, shorter times.", "Exponential"],
        ["HARD", "For Poisson data, exact size α often requires", ["randomisation at the boundary", "a larger α", "no sufficient statistic", "a two-sided test"], "A", "Discrete distribution.", "Randomisation"],
      ],
    },
    "Monotone likelihood ratio and UMP tests": {
      lesson: [
        { id: "def", type: "text", heading: "MLR families", body: "A family has monotone likelihood ratio in T(x) if, for θ₁ > θ₀, f(x; θ₁)/f(x; θ₀) is non-decreasing in T(x). One-parameter exponential families with η(θ) increasing have MLR in T; so do U(0, θ) (in X₍ₙ₎) and the hypergeometric." },
        { id: "kr", type: "formula", label: "Karlin–Rubin", expression: "MLR in T ⇒ for H₀: θ ≤ θ₀ vs H₁: θ > θ₀, the test rejecting when T > c (size α) is UMP" },
        { id: "two", type: "callout", variant: "note", body: "For two-sided alternatives θ ≠ θ₀ no UMP test generally exists, since the best tests in each direction differ; one restricts to unbiased tests instead." },
      ],
      mcqs: [
        ["EASY", "UMP stands for", ["uniformly most powerful", "unbiased most probable", "uniform minimum p-value", "unique MLE property"], "A", "Definition.", "Terms"],
        ["EASY", "One-parameter exponential families with increasing η(θ) have MLR in", ["the natural statistic T", "the sample median", "X₁ only", "the range"], "A", "Ratio exp[(η₁ − η₀)T].", "MLR"],
        ["MEDIUM", "The Karlin–Rubin theorem gives UMP tests for", ["one-sided hypotheses in MLR families", "two-sided hypotheses", "all composite hypotheses", "non-parametric problems"], "A", "Statement.", "Karlin–Rubin"],
        ["MEDIUM", "For a normal mean with known σ, a UMP test of μ ≤ 0 vs μ > 0 rejects for", ["large X̄", "small X̄", "large |X̄|", "large S²"], "A", "MLR in X̄.", "Examples"],
        ["HARD", "For two-sided alternatives in the normal mean problem, a UMP test", ["does not exist", "always exists", "is the one-sided test", "is randomised"], "A", "Directions conflict.", "Two-sided"],
        ["HARD", "U(0, θ) has monotone likelihood ratio in", ["X₍ₙ₎", "X̄", "X₍₁₎", "ΣXᵢ²"], "A", "Ratio jumps at θ₀.", "MLR"],
      ],
    },
    "Unbiased tests and UMPU tests for exponential families": {
      lesson: [
        { id: "def", type: "text", heading: "Unbiasedness", body: "A level-α test is unbiased if its power is at least α at every alternative. A UMPU test is uniformly most powerful among unbiased tests. Every UMP test is unbiased (compare with the trivial test φ ≡ α)." },
        { id: "exp", type: "text", heading: "Exponential families", body: "For a one-parameter exponential family, the UMPU test of θ = θ₀ vs θ ≠ θ₀ rejects when T < c₁ or T > c₂, with c₁, c₂ chosen so that the size is α and the derivative of the power function at θ₀ is zero. For symmetric cases (normal mean) this gives the equal-tailed two-sided z-test. With nuisance parameters, conditioning on their sufficient statistics yields UMPU tests such as the two-sided t-test and Fisher's exact test." },
      ],
      mcqs: [
        ["EASY", "An unbiased test has power at every alternative that is", ["at least α", "at most α", "exactly α", "zero"], "A", "Definition.", "Unbiasedness"],
        ["EASY", "Every UMP test is", ["unbiased", "randomised", "two-sided", "biased"], "A", "Compare with φ ≡ α.", "Properties"],
        ["MEDIUM", "The two-sided z-test for a normal mean with known σ is", ["UMPU", "UMP", "biased", "inadmissible"], "A", "No UMP; UMPU exists.", "Examples"],
        ["MEDIUM", "The UMPU test in a one-parameter exponential family for θ ≠ θ₀ rejects when", ["T is outside an interval [c₁, c₂]", "T is inside [c₁, c₂]", "T > c only", "T = c"], "A", "Two-sided.", "Form"],
        ["HARD", "The UMPU constants c₁, c₂ satisfy size α and", ["zero derivative of the power function at θ₀", "equal tail probabilities always", "c₁ = −c₂", "c₂ − c₁ = 1"], "A", "Local unbiasedness.", "Form"],
        ["HARD", "The two-sided one-sample t-test is UMPU obtained by", ["conditioning on the sufficient statistic for the nuisance σ²", "ignoring σ", "randomising", "the Neyman–Pearson lemma alone"], "A", "Similar tests.", "Nuisance parameters"],
      ],
    },
    "Likelihood ratio tests": {
      lesson: [
        { id: "f", type: "formula", label: "Generalised LRT", expression: "Λ = sup_(Θ₀) L(θ)/sup_(Θ) L(θ);  reject for small Λ;  Wilks: −2 ln Λ →d χ²ᵣ, r = dim Θ − dim Θ₀" },
        { id: "ex", type: "text", heading: "Examples", body: "For a normal mean with σ unknown, the LRT is the two-sided t-test. For equality of normal variances it is the F-test; comparing k normal means with equal variances gives the one-way ANOVA F-test. For multinomial goodness of fit, −2 ln Λ = 2ΣOᵢ ln(Oᵢ/Eᵢ) (G-test), asymptotically equivalent to Pearson's χ²." },
      ],
      mcqs: [
        ["EASY", "The LRT rejects H₀ when Λ is", ["small", "large", "equal to 1", "negative"], "A", "Restricted fit much worse.", "Definition"],
        ["EASY", "Λ always lies in", ["[0, 1]", "[1, ∞)", "(−∞, 0]", "[−1, 1]"], "A", "Restricted sup ≤ full sup.", "Definition"],
        ["MEDIUM", "Wilks' theorem says −2 ln Λ is asymptotically", ["χ² with df equal to the number of restrictions", "N(0, 1)", "t", "F"], "A", "Large-sample.", "Wilks"],
        ["MEDIUM", "For a normal mean with unknown variance, the LRT is equivalent to the", ["t-test", "z-test", "F-test for variances", "sign test"], "A", "Λ monotone in |t|.", "Examples"],
        ["HARD", "Testing H₀: μ₁ = μ₂ = μ₃ for three normal means, −2 ln Λ has asymptotic df", ["2", "3", "1", "6"], "A", "Two restrictions.", "Wilks"],
        ["HARD", "The G-statistic for goodness of fit is", ["2ΣOᵢ ln(Oᵢ/Eᵢ)", "Σ(Oᵢ − Eᵢ)²/Eᵢ", "max|Oᵢ − Eᵢ|", "ΣOᵢEᵢ"], "A", "−2 ln Λ.", "Examples"],
      ],
    },
    "Large-sample tests": {
      lesson: [
        { id: "tri", type: "table", caption: "The asymptotic trio", headers: ["Test", "Statistic", "Needs"], rows: [["Wald", "(θ̂ − θ₀)²I(θ̂)n", "Unrestricted MLE"], ["Score (Rao)", "U(θ₀)²/(nI(θ₀))", "Only the null value"], ["Likelihood ratio", "−2 ln Λ", "Both fits"]] },
        { id: "z", type: "formula", label: "Proportions", expression: "one sample: z = (p̂ − p₀)/√(p₀q₀/n);  two samples: z = (p̂₁ − p̂₂)/√(p̂q̂(1/n₁ + 1/n₂)) with pooled p̂" },
        { id: "ex", type: "example", title: "One-sample proportion", question: "n = 100, p̂ = 0.6. Test p = 0.5 against p ≠ 0.5 at 5%.", steps: ["SE = √(0.25/100) = 0.05", "z = 0.1/0.05 = 2 > 1.96"], answer: "Reject H₀ (p-value ≈ 0.046)" },
      ],
      mcqs: [
        ["EASY", "Large-sample tests rely mainly on the", ["central limit theorem", "Neyman–Pearson lemma", "Basu theorem", "Rao–Blackwell theorem"], "A", "Asymptotic normality.", "Basis"],
        ["EASY", "The score test needs the likelihood evaluated", ["only at the null value", "only at the MLE", "at both", "nowhere"], "A", "Rao's test.", "Trio"],
        ["MEDIUM", "With n = 100 and p̂ = 0.6, the z-statistic for p₀ = 0.5 is", ["2", "1", "1.96", "0.1"], "A", "0.1/0.05.", "Proportions"],
        ["MEDIUM", "The Wald, score and LR tests are", ["asymptotically equivalent", "always identical", "unrelated", "exact in small samples"], "A", "Same χ² limit.", "Trio"],
        ["HARD", "The pooled two-sample proportion test uses p̂ equal to", ["the combined proportion of successes", "the average of the two proportions always", "0.5", "p̂₁"], "A", "Under H₀ the p's are equal.", "Proportions"],
        ["HARD", "For two large samples with means 52 and 50, SDs 10 and 10, and n = 100 each, z is about", ["1.41", "2", "0.2", "2.83"], "A", "2/√2.", "Means"],
      ],
    },
  },
};
