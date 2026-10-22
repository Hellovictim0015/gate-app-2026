// DA · Machine Learning and Artificial Intelligence: lessons and practice MCQs (original content).
// Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const DA_ML: Record<string, Record<string, TopicContent>> = {
  "Supervised Learning": {
    "Linear regression": {
      lesson: [
        { id: "ols", type: "formula", label: "Least squares", expression: "simple: b₁ = Σ(x − x̄)(y − ȳ)/Σ(x − x̄)², b₀ = ȳ − b₁x̄;  multiple: β = (XᵀX)⁻¹Xᵀy" },
        { id: "fit", type: "formula", label: "Fit quality", expression: "R² = 1 − SS_res/SS_tot;  adjusted R² = 1 − (1 − R²)(n − 1)/(n − p − 1)" },
        { id: "note", type: "text", heading: "Regression vs classification", body: "Regression predicts a continuous target; classification predicts a class. If the data lie exactly on a linear model and X has full column rank, OLS recovers the true coefficients." },
        { id: "ex", type: "example", title: "Worked example", question: "x: 0, 1, 2, 3; y: 1, 3, 5, 6.", steps: ["x̄ = 1.5, ȳ = 3.75; Sxy = 8.5, Sxx = 5 → b₁ = 1.7.", "b₀ = 3.75 − 2.55 = 1.2."], answer: "ŷ = 1.2 + 1.7x (ŷ(4) = 8.0)" },
      ],
      mcqs: [
        ["EASY", "Ordinary least squares minimises", ["the sum of squared errors", "the largest error", "the number of errors", "the absolute slope"], "A", "Squared residuals.", "OLS"],
        ["EASY", "The OLS normal-equation solution is", ["β = (XᵀX)⁻¹Xᵀy", "β = Xᵀy", "β = (XXᵀ)⁻¹y", "β = X⁻¹y always"], "A", "Set gradient to zero.", "Normal equations"],
        ["MEDIUM", "x: 0, 1, 2, 3 and y: 1, 3, 5, 6 give a slope of", ["1.7", "1.5", "2", "1.2"], "A", "8.5/5.", "Simple regression"],
        ["MEDIUM", "The fitted line predicts at x = 4", ["8.0", "7.5", "8.5", "6.8"], "A", "1.2 + 6.8.", "Prediction"],
        ["HARD", "R² = 0.8 with n = 21 and p = 4 predictors gives an adjusted R² of", ["0.75", "0.8", "0.7", "0.84"], "A", "1 − 0.2 × 20/16.", "Adjusted R²"],
        ["HARD", "If y = 2 + 3x₁ − x₂ exactly and X has full column rank, OLS returns", ["(2, 3, −1)", "(0, 3, −1)", "(2, 3, 1)", "a biased estimate"], "A", "Zero residuals.", "Multiple regression"],
      ],
    },
    "Ridge regression": {
      lesson: [
        { id: "obj", type: "formula", label: "Ridge", expression: "minimise ‖y − Xβ‖² + λ‖β‖² ⇒ β = (XᵀX + λI)⁻¹Xᵀy", note: "λ = 0 gives OLS; λ → ∞ shrinks β to 0. With orthonormal X, β_ridge = β_OLS/(1 + λ)." },
        { id: "bv", type: "text", heading: "Why", body: "The L2 penalty adds a little bias but cuts variance, helping with collinear features. Lasso's L1 penalty can set coefficients exactly to zero (feature selection); ridge only shrinks them." },
      ],
      mcqs: [
        ["EASY", "Ridge regression adds a penalty of", ["λ‖β‖² (L2)", "λ‖β‖₁ (L1)", "λ × number of features", "no penalty"], "A", "Squared weights.", "Penalty"],
        ["EASY", "With λ = 0, ridge regression equals", ["ordinary least squares", "lasso", "the zero model", "logistic regression"], "A", "No penalty.", "Penalty"],
        ["MEDIUM", "One feature, no intercept, Σxy = 20 and Σx² = 10: the ridge coefficient at λ = 10 is", ["1", "2", "0.5", "20"], "A", "20/(10 + 10).", "Shrinkage"],
        ["MEDIUM", "As λ → ∞, ridge coefficients tend to", ["0", "the OLS values", "infinity", "1"], "A", "Penalty dominates.", "Shrinkage"],
        ["HARD", "With orthonormal X, β_OLS = 3 and λ = 0.5 give a ridge coefficient of", ["2", "3", "1.5", "2.5"], "A", "3/1.5.", "Shrinkage"],
        ["HARD", "Unlike ridge, lasso can", ["set coefficients exactly to zero", "never shrink coefficients", "only increase variance", "remove the intercept only"], "A", "L1 corners.", "Lasso"],
      ],
    },
    "Logistic regression": {
      lesson: [
        { id: "model", type: "formula", label: "Model", expression: "p = σ(wᵀx + b) = 1/(1 + e^(−(wᵀx + b)));  log-odds ln(p/(1 − p)) = wᵀx + b" },
        { id: "loss", type: "formula", label: "Training", expression: "cross-entropy L = −[y ln p + (1 − y) ln(1 − p)];  ∂L/∂w = (p − y)x" },
        { id: "interp", type: "text", heading: "Interpretation", body: "The decision boundary p = 0.5 is the hyperplane wᵀx + b = 0. Each unit increase in a feature multiplies the odds by e^w." },
      ],
      mcqs: [
        ["EASY", "Logistic regression outputs", ["a probability through the sigmoid", "an unbounded real number", "a cluster label", "a distance"], "A", "Between 0 and 1.", "Model"],
        ["EASY", "It is trained by minimising", ["cross-entropy (log loss)", "squared error only", "hinge loss", "Gini impurity"], "A", "Maximum likelihood.", "Loss"],
        ["MEDIUM", "w = 2, b = −4 at x = 3 give p of about", ["0.881", "0.5", "0.731", "0.982"], "A", "σ(2).", "Prediction"],
        ["MEDIUM", "That model's decision boundary is at x =", ["2", "4", "0", "−2"], "A", "2x − 4 = 0.", "Boundary"],
        ["HARD", "In that model, each unit increase in x multiplies the odds by about", ["7.39", "2", "0.88", "4"], "A", "e².", "Odds ratio"],
        ["HARD", "For y = 1 at x = 3 (p = 0.881), the weight gradient ∂L/∂w is about", ["−0.357", "0.357", "−0.119", "2.64"], "A", "(0.881 − 1) × 3.", "Gradient"],
      ],
    },
    "K-nearest neighbours": {
      lesson: [
        { id: "how", type: "text", heading: "Method", body: "A lazy, instance-based learner: store the training set, then label a query by majority vote (or average) of its k nearest points. Features must be scaled because the method is distance based." },
        { id: "k", type: "text", heading: "Choosing k", body: "k = 1 has zero training error (high variance); larger k smooths the boundary (higher bias). Odd k avoids ties in binary problems. In high dimensions distances lose contrast (curse of dimensionality)." },
        { id: "ex", type: "example", title: "Worked example", question: "Training: 1 (A), 2 (A), 3 (B), 6 (B), 7 (B). Classify 2.4 with k = 3.", steps: ["Nearest: 2 (A, 0.4), 3 (B, 0.6), 1 (A, 1.4)."], answer: "A" },
      ],
      mcqs: [
        ["EASY", "k-nearest neighbours is", ["a lazy, instance-based method", "a parametric linear model", "a clustering method", "a dimensionality reducer"], "A", "No training phase.", "Method"],
        ["EASY", "Feature scaling matters for k-NN because", ["it relies on distances", "it uses gradients", "it needs probabilities", "it prunes trees"], "A", "Large-range features dominate.", "Scaling"],
        ["MEDIUM", "Training 1 (A), 2 (A), 3 (B), 6 (B), 7 (B): the query 4 with k = 1 is labelled", ["B", "A", "a tie", "unknown"], "A", "Nearest is 3.", "Classification"],
        ["MEDIUM", "The query 2.4 with k = 3 is labelled", ["A", "B", "a tie", "unknown"], "A", "Two A, one B.", "Classification"],
        ["HARD", "With no duplicate points, 1-NN has a training error of", ["0", "50%", "1/k", "100%"], "A", "Each point is its own neighbour.", "Bias–variance"],
        ["HARD", "Increasing k generally makes the decision boundary", ["smoother, with higher bias", "more jagged", "unchanged", "non-existent"], "A", "More averaging.", "Bias–variance"],
      ],
    },
    "Naive Bayes classifier": {
      lesson: [
        { id: "rule", type: "formula", label: "Classification rule", expression: "P(C | x) ∝ P(C) Π P(xᵢ | C)", note: "Naive assumption: features are conditionally independent given the class." },
        { id: "lap", type: "formula", label: "Laplace smoothing", expression: "P(word | C) = (count + 1)/(N_C + V)" },
        { id: "ex", type: "example", title: "Worked example", question: "P(spam) = 0.4; P(free | spam) = 0.3, P(free | ham) = 0.05; P(win | spam) = 0.2, P(win | ham) = 0.1.", steps: ["Spam: 0.4 × 0.3 × 0.2 = 0.024.", "Ham: 0.6 × 0.05 × 0.1 = 0.003."], answer: "P(spam | free, win) = 0.024/0.027 ≈ 0.889" },
      ],
      mcqs: [
        ["EASY", "Naive Bayes assumes features are", ["conditionally independent given the class", "always Gaussian", "uncorrelated with the class", "equally important"], "A", "The 'naive' part.", "Assumption"],
        ["EASY", "Laplace smoothing prevents", ["zero probabilities for unseen features", "overfitting of trees", "negative weights", "class imbalance"], "A", "Add-one counts.", "Smoothing"],
        ["MEDIUM", "In the spam example with words 'free' and 'win', P(spam | words) is about", ["0.889", "0.8", "0.024", "0.5"], "A", "0.024/0.027.", "Posterior"],
        ["MEDIUM", "A word never seen in 100 spam words with vocabulary 50 gets a smoothed probability of", ["1/150", "0", "1/100", "1/50"], "A", "(0 + 1)/(100 + 50).", "Smoothing"],
        ["HARD", "A Gaussian class-conditional density with µ = 0, σ = 1 at x = 0 is about", ["0.399", "1", "0.5", "0.242"], "A", "1/√(2π).", "Gaussian NB"],
        ["HARD", "For that email, the classifier predicts", ["spam", "ham", "a tie", "nothing"], "A", "0.024 > 0.003.", "Decision"],
      ],
    },
    "Linear discriminant analysis": {
      lesson: [
        { id: "idea", type: "text", heading: "Idea", body: "Model each class as Gaussian with a shared covariance; the log-posterior is then linear in x, giving a linear boundary. QDA lets each class have its own covariance, giving quadratic boundaries." },
        { id: "1d", type: "formula", label: "1-D boundary (shared σ²)", expression: "x* = (µ₁ + µ₂)/2 + σ² ln(π₂/π₁)/(µ₁ − µ₂)" },
        { id: "fisher", type: "formula", label: "Fisher's discriminant", expression: "w ∝ S_w⁻¹(µ₁ − µ₂)" },
      ],
      mcqs: [
        ["EASY", "LDA assumes the classes share", ["one covariance matrix, giving a linear boundary", "no covariance", "different covariances", "equal means"], "A", "Quadratic terms cancel.", "Assumptions"],
        ["EASY", "Fisher's discriminant direction is", ["S_w⁻¹(µ₁ − µ₂)", "µ₁ + µ₂", "the first PCA direction", "S_b⁻¹ µ₁"], "A", "Maximise separation over spread.", "Fisher"],
        ["MEDIUM", "µ₁ = 0, µ₂ = 4, σ² = 1 and equal priors put the boundary at", ["x = 2", "x = 0", "x = 4", "x = 1"], "A", "Midpoint.", "1-D boundary"],
        ["MEDIUM", "S_w = diag(2, 1) and µ₁ − µ₂ = (2, 1) give a Fisher direction proportional to", ["(1, 1)", "(2, 1)", "(4, 1)", "(1, 2)"], "A", "(2/2, 1/1).", "Fisher"],
        ["HARD", "With π₁ = 0.8 and π₂ = 0.2 (same means and σ²), the boundary moves to about", ["2.35", "1.65", "2", "3"], "A", "2 + ln(0.25)/(−4).", "Priors"],
        ["HARD", "QDA differs from LDA by allowing", ["a separate covariance per class", "non-Gaussian classes", "no priors", "only two features"], "A", "Quadratic boundary.", "QDA"],
      ],
    },
    "Support vector machines": {
      lesson: [
        { id: "margin", type: "formula", label: "Maximum margin", expression: "minimise ½‖w‖² subject to yᵢ(wᵀxᵢ + b) ≥ 1;  margin width = 2/‖w‖;  distance of x to boundary = |wᵀx + b|/‖w‖" },
        { id: "soft", type: "text", heading: "Soft margin and kernels", body: "Slack variables with penalty C allow violations (hinge loss); large C means less slack and a narrower margin. Points on or inside the margin are support vectors. Kernels (polynomial, RBF) give non-linear boundaries via the dual." },
        { id: "ex", type: "example", title: "Two points", question: "(1, 1) labelled +1 and (−1, −1) labelled −1.", steps: ["Boundary x₁ + x₂ = 0 with w = (0.5, 0.5), b = 0.", "Margin = 2/‖w‖ = 2/0.707."], answer: "≈ 2.83, the distance between the points" },
      ],
      mcqs: [
        ["EASY", "An SVM chooses the boundary that", ["maximises the margin", "minimises the number of features", "passes through the class means", "maximises training error"], "A", "Widest street.", "Margin"],
        ["EASY", "Training points lying on the margin are called", ["support vectors", "centroids", "outliers", "medoids"], "A", "They define w.", "Support vectors"],
        ["MEDIUM", "w = (3, 4) gives a margin width of", ["0.4", "5", "2", "0.2"], "A", "2/5.", "Margin"],
        ["MEDIUM", "With w = (3, 4) and b = −5, the point (1, 1) lies how far from the boundary?", ["0.4", "2", "5", "0.2"], "A", "|7 − 5|/5.", "Distance"],
        ["HARD", "Two points (1, 1) (+1) and (−1, −1) (−1) give a maximum margin of about", ["2.83", "1.41", "2", "0.71"], "A", "2/‖(0.5, 0.5)‖.", "Margin"],
        ["HARD", "A very large C in a soft-margin SVM", ["allows little slack and narrows the margin", "widens the margin", "ignores the data", "removes support vectors"], "A", "Heavy penalty on violations.", "Soft margin"],
      ],
    },
    "Decision trees": {
      lesson: [
        { id: "imp", type: "formula", label: "Impurity", expression: "entropy H = −Σ pᵢ log₂ pᵢ;  Gini = 1 − Σ pᵢ²;  information gain = H(parent) − Σ (nⱼ/n) H(childⱼ)" },
        { id: "grow", type: "text", heading: "Growing and pruning", body: "Choose the split with the largest gain (ID3/C4.5) or Gini decrease (CART). A pure node has zero impurity; a 50/50 binary node has entropy 1. Pruning or depth limits stop overfitting." },
        { id: "ex", type: "example", title: "Worked example", question: "Parent 5+/5−; split into 4+/1− and 1+/4−.", steps: ["H(parent) = 1; each child H ≈ 0.722.", "Gain = 1 − 0.722."], answer: "≈ 0.278 bits" },
      ],
      mcqs: [
        ["EASY", "A pure node has entropy", ["0", "1", "0.5", "log₂ n"], "A", "No uncertainty.", "Entropy"],
        ["EASY", "A two-class node has the highest entropy when the split is", ["50/50", "all one class", "90/10", "70/30"], "A", "1 bit.", "Entropy"],
        ["MEDIUM", "Splitting 5+/5− into 4+/1− and 1+/4− gives an information gain of about", ["0.278", "0.722", "1", "0.5"], "A", "1 − 0.722.", "Information gain"],
        ["MEDIUM", "A 4+/1− node has Gini impurity", ["0.32", "0.5", "0.16", "0.72"], "A", "1 − 0.64 − 0.04.", "Gini"],
        ["HARD", "That split lowers Gini impurity by", ["0.18", "0.32", "0.5", "0.28"], "A", "0.5 − 0.32.", "Gini"],
        ["HARD", "A node with 9 positive and 5 negative examples has entropy of about", ["0.940", "0.643", "1", "0.5"], "A", "−(9/14)log₂(9/14) − (5/14)log₂(5/14).", "Entropy"],
      ],
    },
    "Bias–variance trade-off": {
      lesson: [
        { id: "dec", type: "formula", label: "Decomposition", expression: "expected squared error = bias² + variance + irreducible noise" },
        { id: "trade", type: "text", heading: "Trade-off", body: "Simple models underfit (high bias); complex models overfit (high variance). Regularisation, more data and averaging (bagging: k independent models cut variance to σ²/k) reduce variance; richer models reduce bias." },
      ],
      mcqs: [
        ["EASY", "High variance usually shows up as", ["overfitting", "underfitting", "zero training error never", "high bias"], "A", "Fits noise.", "Variance"],
        ["EASY", "Expected squared error decomposes into", ["bias² + variance + noise", "bias + variance", "variance only", "bias × variance"], "A", "Standard result.", "Decomposition"],
        ["MEDIUM", "An estimator with mean 9 (truth 10), variance 4 and noise variance 1 has expected squared error", ["6", "5", "14", "4"], "A", "1 + 4 + 1.", "Decomposition"],
        ["MEDIUM", "Raising the polynomial degree typically makes bias and variance", ["fall and rise", "rise and fall", "both rise", "both fall"], "A", "More flexible.", "Model complexity"],
        ["HARD", "Averaging 10 independent models, each with variance 4, gives variance", ["0.4", "4", "40", "2"], "A", "σ²/k.", "Averaging"],
        ["HARD", "In k-NN, increasing k makes bias and variance", ["rise and fall", "fall and rise", "both rise", "both fall"], "A", "Smoother predictions.", "k-NN"],
      ],
    },
    "Cross-validation": {
      lesson: [
        { id: "kfold", type: "text", heading: "k-fold", body: "Split data into k folds; train on k − 1 and test on the held-out fold, k times; average the errors. Each model sees (k − 1)/k of the data. Stratified folds keep class proportions." },
        { id: "loo", type: "text", heading: "Leave-one-out", body: "k = n: n fits, each tested on one point. Nearly unbiased, but expensive and with higher variance than 5- or 10-fold." },
        { id: "ex", type: "example", title: "LOOCV for 1-NN", question: "1 (A), 2 (A), 4 (B), 7 (B), 8 (B).", steps: ["1 → 2 (A) ✓; 2 → 1 (A) ✓; 4 → 2 (A) ✗; 7 → 8 (B) ✓; 8 → 7 (B) ✓."], answer: "LOOCV error 1/5 = 0.2" },
      ],
      mcqs: [
        ["EASY", "Leave-one-out CV on n samples needs", ["n training runs", "1 run", "k runs with k = 5", "n² runs"], "A", "One per sample.", "LOOCV"],
        ["EASY", "In 5-fold CV, each model is trained on", ["80% of the data", "20%", "100%", "50%"], "A", "4 of 5 folds.", "k-fold"],
        ["MEDIUM", "Fold errors 0.10, 0.12, 0.08, 0.11 and 0.09 give a CV error of", ["0.10", "0.12", "0.50", "0.08"], "A", "Average.", "k-fold"],
        ["MEDIUM", "10-fold CV on 1000 samples tests each model on", ["100 samples", "900", "10", "1000"], "A", "One fold.", "k-fold"],
        ["HARD", "Points 1 (A), 2 (A), 4 (B), 7 (B), 8 (B): the LOOCV error of 1-NN is", ["0.2", "0", "0.4", "0.6"], "A", "Only 4 is misclassified.", "LOOCV"],
        ["HARD", "Stratified cross-validation keeps", ["class proportions the same in each fold", "folds of different sizes", "only one class per fold", "the test set fixed"], "A", "Representative folds.", "Stratification"],
      ],
    },
    "Multi-layer perceptrons": {
      lesson: [
        { id: "arch", type: "text", heading: "Architecture", body: "Layers of neurons compute h = φ(Wx + b) with non-linear activations (ReLU max(0, z), sigmoid, tanh); a softmax output gives class probabilities. Without non-linearities, any depth collapses to one linear map. A single-layer perceptron can't learn XOR; one hidden layer can (universal approximation)." },
        { id: "params", type: "formula", label: "Parameter count", expression: "Σ over layers (n_in + 1) × n_out" },
        { id: "soft", type: "formula", label: "Softmax", expression: "pᵢ = e^(zᵢ)/Σ e^(zⱼ)" },
      ],
      mcqs: [
        ["EASY", "A single-layer perceptron cannot learn", ["XOR", "AND", "OR", "NOT"], "A", "Not linearly separable.", "Perceptron"],
        ["EASY", "ReLU(z) equals", ["max(0, z)", "1/(1 + e^(−z))", "tanh z", "z²"], "A", "Rectified linear unit.", "Activations"],
        ["MEDIUM", "A 4–8–3 fully connected network has how many parameters (with biases)?", ["67", "56", "59", "35"], "A", "5 × 8 + 9 × 3.", "Parameters"],
        ["MEDIUM", "x = (1, 2), W₁ = [[1, −1], [2, 1]], b₁ = 0, ReLU, then w₂ = (1, 0.5), b₂ = 1 give an output of", ["3", "2", "1", "4"], "A", "h = (0, 4); 0 + 2 + 1.", "Forward pass"],
        ["HARD", "softmax(2, 1, 0) gives the first class a probability of about", ["0.665", "0.5", "0.245", "0.9"], "A", "e²/(e² + e + 1).", "Softmax"],
        ["HARD", "A deep network with only linear activations is equivalent to", ["a single linear transformation", "a universal approximator", "a decision tree", "k-NN"], "A", "Composition of linear maps.", "Activations"],
      ],
    },
  },

  "Unsupervised Learning": {
    "Clustering and distance measures": {
      lesson: [
        { id: "what", type: "text", heading: "Clustering", body: "Group unlabelled data so that points in a cluster are similar. Hard clustering assigns one cluster per point; soft clustering gives memberships. Quality: within-cluster sum of squares and the silhouette s = (b − a)/max(a, b), where a is the mean intra-cluster distance and b the mean distance to the nearest other cluster (−1 to 1)." },
        { id: "dist", type: "formula", label: "Minkowski distance", expression: "(Σ|xᵢ − yᵢ|ᵖ)^(1/p): p = 1 Manhattan, p = 2 Euclidean, p → ∞ Chebyshev (max |xᵢ − yᵢ|)" },
      ],
      mcqs: [
        ["EASY", "Clustering is", ["unsupervised learning", "supervised learning", "reinforcement learning", "regression"], "A", "No labels.", "Clustering"],
        ["EASY", "Minkowski distance with p = 1 is the", ["Manhattan distance", "Euclidean distance", "Chebyshev distance", "cosine distance"], "A", "Sum of absolute differences.", "Distances"],
        ["MEDIUM", "a = 2 and b = 5 give a silhouette value of", ["0.6", "0.4", "2.5", "−0.6"], "A", "(5 − 2)/5.", "Silhouette"],
        ["MEDIUM", "The Chebyshev distance between (1, 2) and (4, 6) is", ["4", "3", "5", "7"], "A", "max(3, 4).", "Distances"],
        ["HARD", "The cluster {1, 2, 3} has a within-cluster sum of squares about its centroid of", ["2", "1", "3", "6"], "A", "1 + 0 + 1.", "WCSS"],
        ["HARD", "A silhouette value near −1 means a point", ["is probably in the wrong cluster", "is perfectly clustered", "is on a boundary exactly", "is a centroid"], "A", "Closer to another cluster.", "Silhouette"],
      ],
    },
    "K-means and k-medoids": {
      lesson: [
        { id: "lloyd", type: "text", heading: "K-means (Lloyd)", body: "Repeat: assign each point to its nearest centroid, then move each centroid to its cluster mean. It always converges in finitely many steps to a local minimum of the within-cluster sum of squares; results depend on initialisation (k-means++ helps). The elbow method guides the choice of k." },
        { id: "med", type: "text", heading: "K-medoids", body: "Centres must be actual data points minimising total distance (PAM), so outliers pull them far less than they pull means." },
        { id: "ex", type: "example", title: "Worked example", question: "1, 2, 3, 10, 11, 12 with initial centroids 1 and 12.", steps: ["Clusters {1, 2, 3} and {10, 11, 12}.", "Centroids 2 and 11; WCSS = 2 + 2."], answer: "Converged, WCSS = 4" },
      ],
      mcqs: [
        ["EASY", "K-means minimises", ["the within-cluster sum of squares", "the number of clusters", "the between-cluster distance only", "classification error"], "A", "Inertia.", "Objective"],
        ["EASY", "K-medoids centres are", ["actual data points", "cluster means", "random points", "class labels"], "A", "Medoids.", "K-medoids"],
        ["MEDIUM", "1, 2, 3, 10, 11, 12 with initial centroids 1 and 12 converge to centroids", ["2 and 11", "1 and 12", "3 and 10", "6.5 and 6.5"], "A", "Cluster means.", "Lloyd"],
        ["MEDIUM", "The final within-cluster sum of squares is", ["4", "2", "8", "0"], "A", "2 + 2.", "Objective"],
        ["HARD", "For {1, 2, 3, 4, 100}, the mean is 22 while the medoid is", ["3", "2", "4", "100"], "A", "Smallest total distance (101).", "K-medoids"],
        ["HARD", "Lloyd's k-means algorithm is guaranteed to", ["converge, possibly to a local optimum", "find the global optimum", "never converge", "need labels"], "A", "Objective never increases.", "Convergence"],
      ],
    },
    "Hierarchical clustering": {
      lesson: [
        { id: "types", type: "text", heading: "Agglomerative and divisive", body: "Agglomerative (bottom-up) starts with single points and merges the closest clusters; divisive (top-down) splits. The merge history forms a dendrogram; cutting it at a height gives clusters." },
        { id: "link", type: "table", caption: "Linkage", headers: ["Linkage", "Cluster distance", "Note"], rows: [["Single", "Minimum pairwise distance", "Prone to chaining"], ["Complete", "Maximum pairwise distance", "Compact clusters"], ["Average", "Mean pairwise distance", "In between"]] },
        { id: "ex", type: "example", title: "Worked example", question: "Points 1, 2, 4, 8 (single linkage).", steps: ["Merge {1, 2} at 1.", "Add 4 at 2.", "Add 8 at 4."], answer: "Merge heights 1, 2, 4" },
      ],
      mcqs: [
        ["EASY", "Agglomerative clustering works", ["bottom-up, merging clusters", "top-down, splitting clusters", "with fixed k centroids", "only on labelled data"], "A", "Start from singletons.", "Types"],
        ["EASY", "Single linkage measures cluster distance by the", ["minimum pairwise distance", "maximum pairwise distance", "centroid distance only", "number of points"], "A", "Nearest pair.", "Linkage"],
        ["MEDIUM", "Single linkage on 1, 2, 4, 8 makes its final merge at height", ["4", "6", "7", "2"], "A", "8 − 4.", "Single linkage"],
        ["MEDIUM", "Complete linkage on the same points makes its second merge at height", ["3", "2", "4", "6"], "A", "max(4 − 1, 4 − 2).", "Complete linkage"],
        ["HARD", "Complete linkage on 1, 2, 4, 8 makes its final merge at height", ["7", "4", "6", "8"], "A", "8 − 1.", "Complete linkage"],
        ["HARD", "Single linkage is known for", ["chaining elongated clusters together", "always compact clusters", "needing k in advance", "ignoring distances"], "A", "One close pair suffices.", "Linkage"],
      ],
    },
    "Principal component analysis": {
      lesson: [
        { id: "steps", type: "text", heading: "Method", body: "Centre the data (standardise if units differ), compute the covariance matrix and its eigenvectors. Principal components are orthogonal directions of decreasing variance; a point's score on PC k is its projection onto that unit eigenvector." },
        { id: "var", type: "formula", label: "Variance retained", expression: "keeping k components retains Σ₁ᵏ λᵢ / Σ λᵢ;  reconstruction error = sum of discarded eigenvalues" },
        { id: "ex", type: "example", title: "Worked example", question: "Covariance [[3, 1], [1, 3]].", steps: ["Eigenvalues 4 (direction (1, 1)/√2) and 2.", "PC1 explains 4/6."], answer: "≈ 66.7%" },
      ],
      mcqs: [
        ["EASY", "PCA is", ["an unsupervised linear dimensionality reduction", "a supervised classifier", "a clustering algorithm", "a non-linear embedding"], "A", "Uses no labels.", "PCA"],
        ["EASY", "Features should be standardised before PCA when", ["they have different units or scales", "they are already in one unit", "there are two features", "data are labelled"], "A", "Otherwise scale dominates.", "Preprocessing"],
        ["MEDIUM", "Covariance [[3, 1], [1, 3]]: PC1 explains", ["66.7%", "75%", "50%", "33.3%"], "A", "4/6.", "Variance explained"],
        ["MEDIUM", "PC1 of that covariance points along", ["(1, 1)/√2", "(1, 0)", "(1, −1)/√2", "(0, 1)"], "A", "Eigenvector of λ = 4.", "Directions"],
        ["HARD", "The centred point (2, 0) has a PC1 score of about", ["1.41", "2", "1", "2.83"], "A", "(2, 0)·(1, 1)/√2.", "Scores"],
        ["HARD", "Eigenvalues 5, 3 and 2: keeping two components retains", ["80%", "50%", "62.5%", "100%"], "A", "8/10.", "Variance retained"],
      ],
    },
  },

  Search: {
    "Uninformed search": {
      lesson: [
        { id: "algos", type: "table", caption: "Algorithms (branching b, depth d, max depth m)", headers: ["Search", "Complete", "Optimal", "Space"], rows: [["BFS", "Yes", "If step costs are equal", "O(b^d)"], ["DFS", "No (infinite paths)", "No", "O(bm)"], ["Uniform cost", "Yes (positive costs)", "Yes", "O(b^(1 + C*/ε))"], ["Iterative deepening", "Yes", "If step costs are equal", "O(bd)"]] },
        { id: "ids", type: "text", heading: "Iterative deepening", body: "Runs depth-limited DFS for depths 0, 1, 2, …; the repeated shallow work is small, so it gets BFS's optimality with DFS's memory." },
      ],
      mcqs: [
        ["EASY", "Breadth-first search is optimal when", ["all step costs are equal", "costs vary", "the graph is infinite", "there are cycles only"], "A", "Fewest edges = cheapest.", "BFS"],
        ["EASY", "Depth-first search needs memory of order", ["O(bm)", "O(b^d)", "O(1)", "O(d²)"], "A", "One path plus siblings.", "DFS"],
        ["MEDIUM", "BFS with b = 10 to depth 3 generates about", ["1111 nodes", "1000 nodes", "30 nodes", "10 000 nodes"], "A", "1 + 10 + 100 + 1000.", "BFS"],
        ["MEDIUM", "Iterative deepening with b = 10 to depth 3 generates about", ["1234 nodes", "1111 nodes", "4444 nodes", "1000 nodes"], "A", "4 + 30 + 200 + 1000.", "IDS"],
        ["HARD", "S→A (1), S→B (4), A→B (2), A→G (6), B→G (1). Uniform-cost search finds a path of cost", ["4", "5", "7", "3"], "A", "S–A–B–G.", "Uniform cost"],
        ["HARD", "On that graph, which search guarantees the cost-4 path?", ["Uniform-cost search", "Breadth-first search", "Depth-first search", "Any of them"], "A", "BFS prefers 2-edge paths (cost 5 or 7).", "Optimality"],
      ],
    },
    "Informed search and A*": {
      lesson: [
        { id: "astar", type: "formula", label: "A*", expression: "f(n) = g(n) + h(n)", note: "Admissible h (never overestimates) makes tree-search A* optimal; consistent h (h(n) ≤ c(n, n′) + h(n′)) makes graph-search A* optimal." },
        { id: "greedy", type: "text", heading: "Other points", body: "Greedy best-first expands the lowest h only and isn't optimal. If h₂ ≥ h₁ (both admissible), h₂ dominates and expands no more nodes. For the 8-puzzle, Manhattan distance dominates misplaced tiles." },
        { id: "ex", type: "example", title: "Worked example", question: "Same graph as before with h(S) = 4, h(A) = 2, h(B) = 1, h(G) = 0.", steps: ["Expand S: f(A) = 3, f(B) = 5.", "Expand A: f(B) = 4, f(G) = 7.", "Expand B: f(G) = 4; then G."], answer: "Cost 4" },
      ],
      mcqs: [
        ["EASY", "A* ranks nodes by", ["g(n) + h(n)", "h(n) only", "g(n) only", "depth"], "A", "Path cost plus estimate.", "A*"],
        ["EASY", "A heuristic is admissible if it", ["never overestimates the true cost", "always overestimates", "is zero only", "is negative"], "A", "Optimistic.", "Admissibility"],
        ["MEDIUM", "In the worked graph, after expanding S, node A has f =", ["3", "1", "2", "5"], "A", "1 + 2.", "A*"],
        ["MEDIUM", "A* on that graph returns a path of cost", ["4", "5", "7", "3"], "A", "S–A–B–G.", "A*"],
        ["HARD", "An 8-puzzle tile at (0, 0) whose goal is (2, 1) contributes a Manhattan distance of", ["3", "2", "1", "√5"], "A", "2 + 1.", "Heuristics"],
        ["HARD", "Which search expands the node with the lowest h alone?", ["Greedy best-first", "A*", "Uniform-cost", "BFS"], "A", "Not optimal in general.", "Greedy"],
      ],
    },
    "Adversarial search: minimax and alpha–beta": {
      lesson: [
        { id: "minimax", type: "text", heading: "Minimax", body: "MAX picks the child with the highest value, MIN the lowest, back up from the leaves (or a depth-limited evaluation function). Chance nodes (expectimax) use the expected value." },
        { id: "ab", type: "text", heading: "Alpha–beta pruning", body: "Track α (best for MAX so far) and β (best for MIN); prune a branch once it can't affect the decision. The result equals minimax; with perfect ordering, time drops to O(b^(d/2))." },
        { id: "ex", type: "example", title: "Worked example", question: "MAX root over MIN nodes with leaves (3, 12, 8), (2, 4, 6), (14, 5, 2).", steps: ["MIN values 3, 2, 2 → root 3.", "In the second MIN node, leaf 2 ≤ α = 3 prunes 4 and 6."], answer: "Root 3; two leaves pruned" },
      ],
      mcqs: [
        ["EASY", "Alpha–beta pruning returns", ["the same value as minimax", "a lower value", "a random value", "an approximate value only"], "A", "Prunes irrelevant branches.", "Alpha–beta"],
        ["EASY", "With perfect move ordering, alpha–beta's time is about", ["O(b^(d/2))", "O(b^d)", "O(bd)", "O(d)"], "A", "Effective depth doubles.", "Alpha–beta"],
        ["MEDIUM", "A MAX root over MIN nodes with leaves (3, 5) and (2, 9) has value", ["3", "2", "5", "9"], "A", "max(3, 2).", "Minimax"],
        ["MEDIUM", "Searching left to right with alpha–beta in that tree prunes the leaf", ["9", "5", "3", "2"], "A", "After 2 ≤ 3.", "Alpha–beta"],
        ["HARD", "MIN nodes with leaves (3, 12, 8), (2, 4, 6), (14, 5, 2): how many leaves does left-to-right alpha–beta prune?", ["2", "0", "3", "4"], "A", "4 and 6.", "Alpha–beta"],
        ["HARD", "A chance node with outcomes 10 and 2, each with probability 0.5, has expectimax value", ["6", "10", "2", "5"], "A", "0.5 × 10 + 0.5 × 2.", "Expectimax"],
      ],
    },
  },

  "Logic and Reasoning": {
    "Propositional and predicate logic": {
      lesson: [
        { id: "eq", type: "table", caption: "Useful equivalences", headers: ["Form", "Equivalent"], rows: [["p → q", "¬p ∨ q (and its contrapositive ¬q → ¬p)"], ["¬(p ∧ q)", "¬p ∨ ¬q"], ["¬∀x P(x)", "∃x ¬P(x)"], ["¬∃x P(x)", "∀x ¬P(x)"]] },
        { id: "inf", type: "text", heading: "Inference", body: "Modus ponens: from p and p → q infer q. Resolution: from (A ∨ B) and (¬B ∨ C) infer (A ∨ C); with clauses in CNF it is refutation-complete. A tautology is true in every model; n variables give 2ⁿ truth-table rows. First-order resolution needs unification." },
      ],
      mcqs: [
        ["EASY", "p → q is equivalent to", ["¬p ∨ q", "p ∨ ¬q", "q → p", "¬p ∧ q"], "A", "Material implication.", "Equivalences"],
        ["EASY", "¬∀x P(x) is equivalent to", ["∃x ¬P(x)", "∀x ¬P(x)", "∃x P(x)", "¬∃x P(x)"], "A", "Quantifier negation.", "Predicate logic"],
        ["MEDIUM", "(p ∧ q) → p is", ["a tautology", "a contradiction", "contingent", "unsatisfiable"], "A", "Always true.", "Tautologies"],
        ["MEDIUM", "A truth table over 4 variables has", ["16 rows", "8 rows", "4 rows", "32 rows"], "A", "2⁴.", "Truth tables"],
        ["HARD", "Resolving (A ∨ B) with (¬B ∨ C) gives", ["A ∨ C", "A ∧ C", "B ∨ C", "¬A ∨ C"], "A", "Cancel B.", "Resolution"],
        ["HARD", "Of the 8 assignments to p, q, r, how many satisfy (p ∨ q) ∧ ¬r?", ["3", "4", "6", "2"], "A", "r false and not both p, q false.", "Models"],
      ],
    },
    "Bayesian networks and conditional independence": {
      lesson: [
        { id: "def", type: "formula", label: "Factorisation", expression: "P(X₁, …, Xₙ) = Π P(Xᵢ | parents(Xᵢ))", note: "A binary node with k binary parents needs 2ᵏ free parameters; a full joint over n binary variables needs 2ⁿ − 1." },
        { id: "dsep", type: "table", caption: "Three-node patterns", headers: ["Pattern", "A and C independent?"], rows: [["Chain A → B → C", "Given B: yes"], ["Fork A ← B → C", "Given B: yes"], ["Collider A → B ← C", "Marginally yes; given B (or a descendant): no — explaining away"]] },
        { id: "ex", type: "example", title: "Worked example", question: "Rain → Wet ← Sprinkler; P(R) = 0.2, P(S) = 0.1; P(W | R, S) = 0.99, 0.9, 0.8, 0 for (1,1), (1,0), (0,1), (0,0).", steps: ["P(W) = 0.0198 + 0.162 + 0.064 = 0.2458.", "P(R | W) = 0.1818/0.2458."], answer: "≈ 0.740" },
      ],
      mcqs: [
        ["EASY", "In a chain A → B → C, A and C are independent", ["given B", "never", "always", "given C"], "A", "B blocks the path.", "d-separation"],
        ["EASY", "In a collider A → C ← B, observing C makes A and B", ["dependent", "independent", "identical", "irrelevant"], "A", "Explaining away.", "d-separation"],
        ["MEDIUM", "Rain → Wet ← Sprinkler (all binary) needs how many free parameters?", ["6", "7", "3", "8"], "A", "1 + 1 + 4.", "Parameters"],
        ["MEDIUM", "In the worked network, P(Wet) is about", ["0.246", "0.2", "0.3", "0.18"], "A", "Sum over R and S.", "Marginal"],
        ["HARD", "In the same network, P(Rain | Wet) is about", ["0.740", "0.2", "0.9", "0.5"], "A", "0.1818/0.2458.", "Posterior"],
        ["HARD", "A full joint distribution over 5 binary variables has how many free parameters?", ["31", "32", "10", "25"], "A", "2⁵ − 1.", "Parameters"],
      ],
    },
    "Exact inference: variable elimination": {
      lesson: [
        { id: "ve", type: "text", heading: "Variable elimination", body: "Multiply the factors that mention a variable and sum it out, one variable at a time, instead of enumerating the full joint. Cost depends on the largest intermediate factor, which depends on the elimination order (treewidth). Exact inference in general Bayesian networks is NP-hard; on polytrees it is linear." },
        { id: "ex", type: "example", title: "Chain A → B → C", question: "P(A=1) = 0.6; P(B=1 | A) = 0.7, 0.2; P(C=1 | B) = 0.9, 0.1. Find P(A=1 | C=1).", steps: ["P(B=1) = 0.42 + 0.08 = 0.5; P(C=1) = 0.45 + 0.05 = 0.5.", "P(C=1 | A=1) = 0.7 × 0.9 + 0.3 × 0.1 = 0.66.", "0.6 × 0.66/0.5."], answer: "0.792" },
      ],
      mcqs: [
        ["EASY", "Variable elimination avoids", ["enumerating the full joint, by summing out variables one at a time", "using conditional probabilities", "any multiplication", "evidence"], "A", "Reuses factors.", "Idea"],
        ["EASY", "Its cost is governed by", ["the size of the largest intermediate factor", "the number of evidence variables only", "the root node", "nothing"], "A", "Elimination order matters.", "Complexity"],
        ["MEDIUM", "In the chain example, P(B = 1) is", ["0.5", "0.42", "0.6", "0.7"], "A", "0.6 × 0.7 + 0.4 × 0.2.", "Marginal"],
        ["MEDIUM", "In the chain example, P(C = 1) is", ["0.5", "0.45", "0.9", "0.66"], "A", "0.5 × 0.9 + 0.5 × 0.1.", "Marginal"],
        ["HARD", "In the chain example, P(A = 1 | C = 1) is", ["0.792", "0.6", "0.66", "0.5"], "A", "0.396/0.5.", "Posterior"],
        ["HARD", "Exact inference in general Bayesian networks is", ["NP-hard", "always linear time", "always constant time", "impossible"], "A", "Polytrees are easy.", "Complexity"],
      ],
    },
    "Approximate inference by sampling": {
      lesson: [
        { id: "methods", type: "table", caption: "Sampling methods", headers: ["Method", "Idea"], rows: [["Prior (direct) sampling", "Sample each node from P(X | parents) in topological order"], ["Rejection sampling", "Discard samples that disagree with the evidence (wasteful if evidence is rare)"], ["Likelihood weighting", "Fix evidence; weight each sample by Π P(e | parents)"], ["Gibbs sampling (MCMC)", "Resample each non-evidence variable given its Markov blanket"]] },
        { id: "err", type: "formula", label: "Accuracy", expression: "standard error of an estimated probability ≈ √(p(1 − p)/N)" },
      ],
      mcqs: [
        ["EASY", "Rejection sampling throws away samples that", ["disagree with the evidence", "agree with the evidence", "have low weight", "are drawn first"], "A", "Inconsistent samples.", "Rejection"],
        ["EASY", "Gibbs sampling is a", ["Markov chain Monte Carlo method", "deterministic exact method", "search algorithm", "clustering method"], "A", "MCMC.", "Gibbs"],
        ["MEDIUM", "If the evidence has probability 0.01, rejection sampling keeps from 10 000 samples about", ["100", "1000", "10", "9900"], "A", "0.01 × 10 000.", "Rejection"],
        ["MEDIUM", "Likelihood weighting gives samples R = 1 (weight 0.9) and R = 0 (weight 0.2). P(R = 1 | e) is about", ["0.818", "0.5", "0.9", "0.45"], "A", "0.9/1.1.", "Likelihood weighting"],
        ["HARD", "Estimating p = 0.5 from 100 samples has a standard error of about", ["0.05", "0.005", "0.5", "0.1"], "A", "√(0.25/100).", "Accuracy"],
        ["HARD", "In likelihood weighting, each sample's weight is", ["the product of P(evidence | parents)", "always 1", "the prior of the query", "the number of samples"], "A", "Corrects for fixing evidence.", "Likelihood weighting"],
      ],
    },
  },
};
