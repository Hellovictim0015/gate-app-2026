// MA · Numerical Analysis, Topology and Linear Programming topics not shared with other branches: lessons and
// practice MCQs (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const MA_TOPOLOGY: Record<string, Record<string, TopicContent>> = {
  "Numerical Methods": {
    "Direct methods for linear systems: Gaussian elimination, LU and Cholesky": {
      lesson: [
        { id: "ge", type: "text", heading: "Gaussian elimination and LU", body: "Elimination reduces A to upper-triangular U, recording multipliers in a unit lower-triangular L so that A = LU (Doolittle). Solving Ax = b then needs forward substitution Ly = b and back substitution Ux = y. Partial pivoting (choosing the largest pivot in the column) avoids zero or tiny pivots; with it PA = LU." },
        { id: "chol", type: "text", heading: "Cholesky", body: "A symmetric positive-definite matrix factors as A = LLᵀ, using about half the work of LU and needing no pivoting." },
        { id: "f", type: "formula", label: "Costs", expression: "LU ≈ 2n³/3 flops;  Cholesky ≈ n³/3;  each triangular solve ≈ n²;  det A = Π uᵢᵢ (times ±1 for row swaps)" },
      ],
      mcqs: [
        ["EASY", "Cholesky factorisation applies to matrices that are", ["symmetric positive definite", "singular", "upper triangular only", "skew-symmetric"], "A", "A = LLᵀ.", "Cholesky"],
        ["EASY", "Partial pivoting is used mainly to", ["avoid small or zero pivots", "make A symmetric", "reduce storage", "compute eigenvalues"], "A", "Numerical stability.", "Pivoting"],
        ["MEDIUM", "For A = [[4, 3], [6, 3]], Doolittle LU gives u₂₂ =", ["−1.5", "1.5", "3", "−3"], "A", "l₂₁ = 1.5; 3 − 1.5 × 3.", "LU"],
        ["MEDIUM", "The Cholesky factor of [[4, 2], [2, 5]] is", ["[[2, 0], [1, 2]]", "[[2, 0], [2, 1]]", "[[4, 0], [2, 5]]", "[[2, 1], [0, 2]]"], "A", "l₁₁ = 2, l₂₁ = 1, l₂₂ = √4.", "Cholesky"],
        ["HARD", "LU factorisation of a 100 × 100 matrix needs about", ["6.7 × 10⁵ flops", "10⁴ flops", "10⁶ × 2 flops", "3.3 × 10⁵ flops"], "A", "2n³/3.", "Cost"],
        ["HARD", "From that LU of [[4, 3], [6, 3]], det A equals", ["−6", "6", "−1.5", "12"], "A", "4 × (−1.5).", "Determinant"],
      ],
    },
    "Iterative methods for linear systems: Jacobi and Gauss–Seidel": {
      lesson: [
        { id: "it", type: "formula", label: "Iterations (A = D + L + U)", expression: "Jacobi x⁽ᵏ⁺¹⁾ = D⁻¹(b − (L + U)x⁽ᵏ⁾);  Gauss–Seidel uses each new component as soon as it is computed" },
        { id: "conv", type: "text", heading: "Convergence", body: "Both converge for every starting vector iff the spectral radius of the iteration matrix is below 1; strict diagonal dominance is a convenient sufficient condition. For many matrices (e.g. consistently ordered) ρ_GS = ρ_J², so Gauss–Seidel converges about twice as fast." },
      ],
      mcqs: [
        ["EASY", "A sufficient condition for Jacobi and Gauss–Seidel to converge is", ["strict diagonal dominance", "a zero diagonal", "symmetry alone", "singularity"], "A", "Standard criterion.", "Convergence"],
        ["EASY", "Gauss–Seidel differs from Jacobi by", ["using updated values immediately", "using no diagonal", "solving exactly", "pivoting"], "A", "In-place update.", "Methods"],
        ["MEDIUM", "For 4x + y = 9, x + 3y = 5 from (0, 0), one Jacobi step gives", ["(2.25, 1.67)", "(2.25, 0.92)", "(2, 1)", "(9, 5)"], "A", "Uses old values.", "Jacobi"],
        ["MEDIUM", "One Gauss–Seidel step from (0, 0) on the same system gives y ≈", ["0.92", "1.67", "1.00", "0.75"], "A", "(5 − 2.25)/3.", "Gauss–Seidel"],
        ["HARD", "The Jacobi iteration matrix for that system has spectral radius about", ["0.29", "0.08", "0.5", "1.2"], "A", "√(1/12).", "Convergence"],
        ["HARD", "If ρ_J = 0.29 and ρ_GS = ρ_J², then ρ_GS is about", ["0.083", "0.29", "0.54", "0.58"], "A", "Square.", "Convergence"],
      ],
    },
    "Root finding: bisection, secant, Newton–Raphson and fixed-point methods": {
      lesson: [
        { id: "tab", type: "table", caption: "Methods", headers: ["Method", "Iteration", "Order"], rows: [["Bisection", "Halve a sign-change interval", "Linear (error halves each step)"], ["Newton–Raphson", "x_{n+1} = xₙ − f(xₙ)/f′(xₙ)", "Quadratic (simple root)"], ["Secant", "Newton with a difference quotient", "≈ 1.618"], ["Fixed point x = g(x)", "x_{n+1} = g(xₙ)", "Linear if 0 < |g′(x*)| < 1"]] },
        { id: "f", type: "formula", label: "Bisection steps", expression: "after n steps the error is at most (b − a)/2ⁿ, so n ≥ log₂((b − a)/ε)" },
      ],
      mcqs: [
        ["EASY", "Bisection requires the function to", ["change sign on the interval", "be differentiable", "be linear", "have a double root"], "A", "Intermediate value theorem.", "Bisection"],
        ["EASY", "Newton–Raphson converges near a simple root with order", ["2", "1", "1.618", "3"], "A", "Quadratic.", "Newton"],
        ["MEDIUM", "The secant method's order of convergence is about", ["1.618", "2", "1", "0.5"], "A", "Golden ratio.", "Secant"],
        ["MEDIUM", "Fixed-point iteration x = g(x) converges locally if", ["|g′(x*)| < 1", "|g′(x*)| > 1", "g is constant", "g′(x*) = 1"], "A", "Contraction.", "Fixed point"],
        ["HARD", "Newton on x² − 2 from x₀ = 1 gives x₂ =", ["1.4167", "1.5", "1.4142", "1.3333"], "A", "x₁ = 1.5.", "Newton"],
        ["HARD", "Bisection on [1, 2] to an error of 10⁻³ needs at least", ["10 steps", "3 steps", "1000 steps", "20 steps"], "A", "2¹⁰ ≥ 1000.", "Bisection"],
      ],
    },
  },

  Topology: {
    "Topological spaces, bases and subbases": {
      lesson: [
        { id: "def", type: "text", heading: "Topologies", body: "A topology on X is a family of 'open' sets containing ∅ and X, closed under arbitrary unions and finite intersections. Examples: discrete (all subsets), indiscrete ({∅, X}), cofinite (complements of finite sets), standard topology on ℝ, lower-limit (Sorgenfrey) topology generated by [a, b), which is strictly finer than the standard one." },
        { id: "basis", type: "text", heading: "Bases and subbases", body: "A basis ℬ covers X and, for B₁, B₂ ∈ ℬ and x ∈ B₁ ∩ B₂, contains B₃ with x ∈ B₃ ⊂ B₁ ∩ B₂; open sets are unions of basis elements. A subbasis generates a basis through finite intersections." },
        { id: "count", type: "callout", variant: "note", body: "A two-point set has 4 topologies; a three-point set has 29." },
      ],
      mcqs: [
        ["EASY", "In the discrete topology, the open sets are", ["all subsets", "only ∅ and X", "cofinite sets", "intervals"], "A", "Finest topology.", "Examples"],
        ["EASY", "A topology must be closed under", ["arbitrary unions and finite intersections", "arbitrary intersections only", "complements only", "finite unions only"], "A", "Axioms.", "Definition"],
        ["MEDIUM", "The lower-limit topology on ℝ, compared with the standard topology, is", ["strictly finer", "strictly coarser", "the same", "incomparable"], "A", "(a, b) is a union of [c, b).", "Comparison"],
        ["MEDIUM", "A subbasis generates a basis by taking", ["finite intersections", "arbitrary intersections", "complements", "closures"], "A", "Definition.", "Subbasis"],
        ["HARD", "The number of distinct topologies on a two-point set is", ["4", "2", "3", "16"], "A", "Indiscrete, discrete and two Sierpiński.", "Counting"],
        ["HARD", "The number of distinct topologies on a three-point set is", ["29", "9", "64", "27"], "A", "Known count.", "Counting"],
      ],
    },
    "Subspace, order, product and quotient topologies": {
      lesson: [
        { id: "tab", type: "table", caption: "Constructions", headers: ["Topology", "Open sets"], rows: [["Subspace on Y ⊂ X", "U ∩ Y with U open in X"], ["Order", "Generated by open intervals (and end rays)"], ["Product", "Generated by U × V; for infinite products, only finitely many factors restricted"], ["Quotient", "Sets whose preimage under the quotient map is open"]] },
        { id: "ex", type: "text", heading: "Examples", body: "[0, 1/2) is open in the subspace [0, 1]. The order topology on ℝ is the standard one. Gluing the ends of [0, 1] gives a circle; ℝ/ℤ ≅ S¹; identifying opposite edges of a square gives a torus (or a Möbius band with a twist). The box topology on an infinite product is strictly finer than the product topology." },
      ],
      mcqs: [
        ["EASY", "In the subspace topology on [0, 1], the set [0, 1/2) is", ["open", "not open", "closed only", "empty"], "A", "(−1, 1/2) ∩ [0, 1].", "Subspace"],
        ["EASY", "The order topology on ℝ coincides with the", ["standard topology", "discrete topology", "cofinite topology", "indiscrete topology"], "A", "Open intervals.", "Order"],
        ["MEDIUM", "Identifying 0 and 1 in [0, 1] gives a space homeomorphic to", ["a circle", "a line segment", "a point", "a sphere"], "A", "Quotient.", "Quotient"],
        ["MEDIUM", "Gluing opposite edges of a square without twists gives a", ["torus", "sphere", "Möbius band", "disc"], "A", "Quotient.", "Quotient"],
        ["HARD", "For infinite products, the box topology compared with the product topology is", ["finer", "coarser", "the same", "not a topology"], "A", "All factors restricted.", "Product"],
        ["HARD", "ℝ/ℤ with the quotient topology is homeomorphic to", ["S¹", "ℝ", "a point", "ℤ"], "A", "x ↦ e^(2πix).", "Quotient"],
      ],
    },
    "Metric topology": {
      lesson: [
        { id: "def", type: "text", heading: "Metric topology", body: "A metric d makes open balls a basis of a topology. Metric spaces are Hausdorff, first countable and normal, and closures and continuity are captured by sequences. Different metrics can give the same topology, e.g. d and min(d, 1) or d/(1 + d), showing boundedness is not topological." },
        { id: "non", type: "callout", variant: "note", body: "A space is metrisable if some metric induces its topology. The indiscrete topology on two or more points and the cofinite topology on an infinite set are not metrisable (not Hausdorff)." },
      ],
      mcqs: [
        ["EASY", "Every metric space is", ["Hausdorff", "compact", "connected", "discrete"], "A", "Separate by balls.", "Properties"],
        ["EASY", "The discrete metric induces the", ["discrete topology", "indiscrete topology", "cofinite topology", "standard topology"], "A", "Balls of radius 1/2 are points.", "Examples"],
        ["MEDIUM", "d and min(d, 1) on the same set induce", ["the same topology", "different topologies", "no topology", "the discrete topology"], "A", "Small balls agree.", "Equivalent metrics"],
        ["MEDIUM", "The cofinite topology on an infinite set is", ["not metrisable", "metrisable", "discrete", "compact Hausdorff"], "A", "Not Hausdorff.", "Metrisability"],
        ["HARD", "Among the separation axioms, every metric space satisfies", ["normality (T₄)", "compactness", "second countability", "separability"], "A", "Distance functions separate closed sets.", "Separation"],
        ["HARD", "d(x, y) = |x − y|/(1 + |x − y|) on ℝ gives a topology that is", ["the standard one, with a bounded metric", "discrete", "indiscrete", "finer than standard"], "A", "Same open balls locally.", "Equivalent metrics"],
      ],
    },
    "Connectedness and path connectedness": {
      lesson: [
        { id: "def", type: "text", heading: "Definitions", body: "X is connected if it is not a union of two disjoint non-empty open sets; path-connected if any two points are joined by a path. Path-connected spaces are connected; the topologist's sine curve is connected but not path-connected. Continuous images of connected sets are connected, giving the intermediate value theorem." },
        { id: "use", type: "text", heading: "Using connectedness", body: "Removing a point disconnects ℝ but not ℝ², so ℝ and ℝ² are not homeomorphic. Components are maximal connected subsets; ℝ \\ {0} has two, ℝ \\ ℤ has countably many." },
      ],
      mcqs: [
        ["EASY", "Every path-connected space is", ["connected", "compact", "discrete", "metrisable"], "A", "Implication.", "Relations"],
        ["EASY", "ℝ \\ {0} has a number of components equal to", ["2", "1", "0", "infinitely many"], "A", "Two rays.", "Components"],
        ["MEDIUM", "The topologist's sine curve is", ["connected but not path-connected", "path-connected", "disconnected", "compact and path-connected"], "A", "Classic example.", "Examples"],
        ["MEDIUM", "ℝ² \\ {0} is", ["path-connected", "disconnected", "two components", "discrete"], "A", "Go around.", "Examples"],
        ["HARD", "ℝ and ℝ² are not homeomorphic because", ["removing a point disconnects ℝ but not ℝ²", "ℝ is not compact", "ℝ² is not Hausdorff", "they have different cardinalities"], "A", "Connectedness invariant.", "Applications"],
        ["HARD", "A circle with two points removed has", ["2 components", "1 component", "3 components", "0 components"], "A", "Two arcs.", "Components"],
      ],
    },
    "Compactness, sequential and limit-point compactness": {
      lesson: [
        { id: "def", type: "text", heading: "Kinds of compactness", body: "Compact: every open cover has a finite subcover. Sequentially compact: every sequence has a convergent subsequence. Limit-point compact: every infinite subset has a limit point. In metric spaces all three agree." },
        { id: "fac", type: "table", caption: "Facts", headers: ["Statement", "Note"], rows: [["Closed subsets of compact sets are compact", "—"], ["Compact subsets of Hausdorff spaces are closed", "—"], ["Continuous images of compact sets are compact", "Extreme value theorem"], ["A continuous bijection from compact to Hausdorff is a homeomorphism", "—"], ["(0, 1) is not compact", "Cover by (1/n, 1)"]] },
      ],
      mcqs: [
        ["EASY", "(0, 1) is not compact because", ["the cover (1/n, 1) has no finite subcover", "it is unbounded", "it is not connected", "it is countable"], "A", "Open-cover failure.", "Examples"],
        ["EASY", "A closed subset of a compact space is", ["compact", "open", "dense", "connected"], "A", "Inherits finite subcovers.", "Facts"],
        ["MEDIUM", "In metric spaces, compactness is equivalent to", ["sequential compactness", "boundedness", "connectedness", "separability"], "A", "Theorem.", "Equivalences"],
        ["MEDIUM", "A compact subset of a Hausdorff space is", ["closed", "open", "dense", "finite"], "A", "Separate points from compact sets.", "Facts"],
        ["HARD", "A continuous bijection from a compact space onto a Hausdorff space is", ["a homeomorphism", "never open", "not continuous inverse in general", "constant"], "A", "Closed map.", "Facts"],
        ["HARD", "In the cofinite topology on an infinite set, every subset is", ["compact", "non-compact", "open", "closed"], "A", "Finite complement.", "Examples"],
      ],
    },
    "Tychonoff theorem": {
      lesson: [
        { id: "st", type: "text", heading: "Statement", body: "An arbitrary product of compact spaces is compact in the product topology. For finitely many factors this follows from the tube lemma; the general case is equivalent to the axiom of choice. With the box topology the result fails for infinite products." },
        { id: "ex", type: "callout", variant: "note", body: "Examples: the Hilbert cube [0, 1]^ℕ and {0, 1}^ℕ (homeomorphic to the Cantor set) are compact." },
      ],
      mcqs: [
        ["EASY", "Tychonoff's theorem says products of compact spaces are compact in the", ["product topology", "box topology", "discrete topology", "cofinite topology"], "A", "Statement.", "Statement"],
        ["EASY", "The Hilbert cube [0, 1]^ℕ is", ["compact", "not compact", "discrete", "disconnected"], "A", "Tychonoff.", "Examples"],
        ["MEDIUM", "The general Tychonoff theorem is equivalent to", ["the axiom of choice", "the continuum hypothesis", "the Baire theorem", "Zorn's lemma's negation"], "A", "Kelley.", "Foundations"],
        ["MEDIUM", "The finite-product case of Tychonoff can be proved with the", ["tube lemma", "Hahn–Banach theorem", "Urysohn lemma", "Rouché theorem"], "A", "Two factors.", "Proof"],
        ["HARD", "{0, 1}^ℕ with the product topology is homeomorphic to", ["the Cantor set", "[0, 1]", "ℕ", "a circle"], "A", "Binary sequences.", "Examples"],
        ["HARD", "Tychonoff fails for infinite products with the", ["box topology", "product topology", "quotient topology", "subspace topology"], "A", "Too many open sets.", "Statement"],
      ],
    },
    "Countability and separation axioms": {
      lesson: [
        { id: "cnt", type: "table", caption: "Countability", headers: ["Axiom", "Meaning"], rows: [["First countable", "Countable local base at each point"], ["Second countable", "Countable base (implies separable and Lindelöf)"], ["Separable", "Countable dense subset (ℚ in ℝ)"]] },
        { id: "sep", type: "table", caption: "Separation", headers: ["Axiom", "Meaning"], rows: [["T₁", "Points are closed"], ["T₂ (Hausdorff)", "Distinct points have disjoint neighbourhoods; limits unique"], ["T₃ (regular)", "Points and closed sets separated"], ["T₄ (normal)", "Disjoint closed sets separated"]] },
        { id: "note", type: "callout", variant: "note", body: "The Sorgenfrey line is first countable and separable but not second countable. The cofinite topology on an infinite set is T₁ but not Hausdorff. Urysohn's metrisation theorem: a second-countable regular T₁ space is metrisable." },
      ],
      mcqs: [
        ["EASY", "In a Hausdorff space, limits of sequences are", ["unique", "never unique", "always constant", "undefined"], "A", "Separate candidates.", "Separation"],
        ["EASY", "ℝ with the standard topology is", ["second countable", "not separable", "not first countable", "not Hausdorff"], "A", "Rational intervals.", "Countability"],
        ["MEDIUM", "The cofinite topology on an infinite set is", ["T₁ but not Hausdorff", "Hausdorff", "not T₁", "metrisable"], "A", "Any two open sets meet.", "Separation"],
        ["MEDIUM", "Second countability implies", ["separability", "compactness", "connectedness", "discreteness"], "A", "Pick a point per basis set.", "Countability"],
        ["HARD", "The Sorgenfrey line is", ["separable but not second countable", "second countable", "not separable", "not first countable"], "A", "Classic example.", "Countability"],
        ["HARD", "Urysohn's metrisation theorem requires a T₁ space to be regular and", ["second countable", "compact", "connected", "separable only"], "A", "Statement.", "Metrisation"],
      ],
    },
    "Urysohn's lemma and Tietze extension theorem": {
      lesson: [
        { id: "u", type: "text", heading: "Urysohn's lemma", body: "X is normal iff for every pair of disjoint closed sets A and B there is a continuous f: X → [0, 1] with f = 0 on A and f = 1 on B. In a metric space one can take f(x) = d(x, A)/(d(x, A) + d(x, B))." },
        { id: "t", type: "text", heading: "Tietze extension theorem", body: "In a normal space, every continuous real function on a closed subset extends continuously to the whole space, and a function bounded by [a, b] extends with the same bounds." },
      ],
      mcqs: [
        ["EASY", "Urysohn's lemma characterises", ["normal spaces", "compact spaces", "connected spaces", "discrete spaces"], "A", "Statement.", "Urysohn"],
        ["EASY", "Tietze's theorem extends continuous functions defined on", ["closed subsets of normal spaces", "open subsets of any space", "dense subsets only", "finite sets only"], "A", "Statement.", "Tietze"],
        ["MEDIUM", "The Urysohn function separates disjoint closed sets by values", ["0 and 1", "−1 and 1", "0 and ∞", "equal values"], "A", "Into [0, 1].", "Urysohn"],
        ["MEDIUM", "A bounded continuous function on a closed set with values in [a, b] extends with values in", ["[a, b]", "ℝ only", "[0, 1] only", "(a, b) always"], "A", "Bounded version.", "Tietze"],
        ["HARD", "In ℝ with A = {0}, B = {1}, f(x) = d(x, A)/(d(x, A) + d(x, B)) at x = 0.25 is", ["0.25", "0.75", "0.5", "1"], "A", "0.25/(0.25 + 0.75).", "Metric construction"],
        ["HARD", "The same f at x = 2 equals about", ["0.67", "0.5", "1", "2"], "A", "2/(2 + 1).", "Metric construction"],
      ],
    },
  },

  "Linear Programming": {
    "Convex sets, extreme points and the graphical method": {
      lesson: [
        { id: "conv", type: "text", heading: "Geometry", body: "The feasible region of an LP is a convex polyhedron; extreme points (vertices) correspond to basic feasible solutions. If an optimum exists, one occurs at a vertex. With m equality constraints and n variables, there are at most C(n, m) basic solutions." },
        { id: "graph", type: "text", heading: "Graphical method", body: "For two variables, plot the constraints, shade the feasible region, find its vertices and evaluate the objective at each (or slide an iso-profit line)." },
        { id: "ex", type: "example", title: "Worked LP", question: "Maximise z = 3x + 2y subject to x + y ≤ 4, x + 3y ≤ 6, x, y ≥ 0.", steps: ["Vertices: (0, 0), (4, 0), (3, 1), (0, 2).", "z values: 0, 12, 11, 4."], answer: "z_max = 12 at (4, 0)" },
      ],
      mcqs: [
        ["EASY", "The feasible region of a linear programme is", ["convex", "always unbounded", "non-convex", "a single point"], "A", "Intersection of half-spaces.", "Geometry"],
        ["EASY", "An optimal solution, if one exists, occurs at", ["an extreme point", "the centre", "a non-feasible point", "the origin always"], "A", "Fundamental theorem.", "Geometry"],
        ["MEDIUM", "Extreme points of the feasible region correspond to", ["basic feasible solutions", "slack variables only", "dual variables", "infeasible points"], "A", "Algebraic view.", "Geometry"],
        ["MEDIUM", "x + y = 4 and x + 3y = 6 intersect at", ["(3, 1)", "(1, 3)", "(2, 2)", "(4, 0)"], "A", "Subtract.", "Vertices"],
        ["HARD", "Maximise 3x + 2y subject to x + y ≤ 4, x + 3y ≤ 6, x, y ≥ 0. The optimum is", ["12", "11", "4", "14"], "A", "At (4, 0).", "Graphical"],
        ["HARD", "With 2 equality constraints and 5 variables, the number of basic solutions is at most", ["10", "5", "20", "32"], "A", "C(5, 2).", "Basic solutions"],
      ],
    },
    "Two-phase and revised simplex methods": {
      lesson: [
        { id: "art", type: "text", heading: "Artificial variables", body: "≤ constraints get slack variables; ≥ constraints get surplus variables and artificial variables; = constraints get artificials. The Big-M method penalises artificials in the objective; the two-phase method first minimises the sum of artificials (Phase I) and, if that minimum is 0, optimises the true objective from the resulting basis (Phase II)." },
        { id: "rev", type: "text", heading: "Revised simplex", body: "The revised simplex method keeps only B⁻¹ (or a factorisation) and computes needed columns on demand, which is far more efficient for large sparse problems." },
      ],
      mcqs: [
        ["EASY", "A ≥ constraint in standard form needs a", ["surplus variable and an artificial variable", "slack variable only", "nothing", "dual variable"], "A", "Initial basis.", "Artificial variables"],
        ["EASY", "Phase I of the two-phase method minimises", ["the sum of artificial variables", "the original objective", "the slack variables", "the dual objective"], "A", "Find a feasible basis.", "Two-phase"],
        ["MEDIUM", "If the Phase I optimum is positive, the original problem is", ["infeasible", "unbounded", "optimal", "degenerate"], "A", "Artificials cannot vanish.", "Two-phase"],
        ["MEDIUM", "The revised simplex method stores mainly", ["the basis inverse (or its factorisation)", "the full tableau", "only the objective row", "dual prices only"], "A", "Efficiency.", "Revised simplex"],
        ["HARD", "Two ≤, one ≥ and one = constraint need artificial variables numbering", ["2", "1", "3", "4"], "A", "One for ≥, one for =.", "Artificial variables"],
        ["HARD", "The Big-M method differs from the two-phase method by", ["penalising artificials in one objective", "not using artificials", "solving the dual", "using integer variables"], "A", "Single phase.", "Big-M"],
      ],
    },
    "Infeasibility, unboundedness and alternate optima": {
      lesson: [
        { id: "tab", type: "table", caption: "Diagnosing special cases in the simplex method", headers: ["Case", "Sign in the tableau"], rows: [["Infeasible", "An artificial stays positive at the end of Phase I (or Big-M)"], ["Unbounded", "Entering column has no positive entries (no ratio test)"], ["Alternate optima", "A non-basic variable has zero reduced cost at optimality"], ["Degeneracy", "Tie in the ratio test; a basic variable equals 0; risk of cycling (Bland's rule)"]] },
      ],
      mcqs: [
        ["EASY", "An LP whose objective can increase without limit is", ["unbounded", "infeasible", "degenerate", "dual feasible"], "A", "Definition.", "Unbounded"],
        ["EASY", "An LP with no point satisfying all constraints is", ["infeasible", "unbounded", "optimal", "degenerate"], "A", "Definition.", "Infeasible"],
        ["MEDIUM", "Unboundedness shows in the simplex tableau when the entering column has", ["no positive entries", "all positive entries", "a zero reduced cost", "a tie"], "A", "Ratio test fails.", "Unbounded"],
        ["MEDIUM", "Cycling in degenerate problems is prevented by", ["Bland's rule", "the Hungarian method", "Vogel's method", "Phase I"], "A", "Smallest-index rule.", "Degeneracy"],
        ["HARD", "Maximise x + y subject to x − y ≤ 1, x, y ≥ 0 is", ["unbounded", "infeasible", "optimal at (1, 0)", "degenerate optimal"], "A", "y can grow freely.", "Examples"],
        ["HARD", "Maximise 2x + 2y subject to x + y ≤ 4, x, y ≥ 0 has", ["alternate optima with z = 8", "a unique optimum", "no optimum", "z = 4"], "A", "Objective parallel to the constraint.", "Alternate optima"],
      ],
    },
    "Initial basic feasible solutions: north-west corner, least cost and Vogel": {
      lesson: [
        { id: "bal", type: "text", heading: "Balancing", body: "A transportation problem is balanced when total supply equals total demand; otherwise a dummy source or destination with zero costs absorbs the difference. A basic feasible solution has m + n − 1 basic cells (fewer means degeneracy)." },
        { id: "meth", type: "table", caption: "Starting methods", headers: ["Method", "Rule"], rows: [["North-west corner", "Fill from the top-left, ignoring costs"], ["Least cost", "Fill the cheapest available cell first"], ["Vogel's approximation", "Penalty = difference of two smallest costs in each row/column; allocate in the line with largest penalty"]] },
        { id: "note", type: "callout", variant: "tip", body: "Vogel's method usually gives the starting solution closest to optimal; north-west corner is simplest but ignores costs." },
      ],
      mcqs: [
        ["EASY", "A basic feasible solution of an m × n transportation problem has basic cells numbering", ["m + n − 1", "m × n", "m + n", "m − n"], "A", "Rank of constraints.", "Basics"],
        ["EASY", "If supply exceeds demand, we add a", ["dummy destination", "dummy source", "new constraint", "slack column with high cost"], "A", "Balance.", "Balancing"],
        ["MEDIUM", "The starting method that ignores costs is", ["the north-west corner rule", "least cost", "Vogel's approximation", "MODI"], "A", "Top-left filling.", "Methods"],
        ["MEDIUM", "Vogel's method uses penalties equal to", ["the difference between the two smallest costs", "the largest cost", "the sum of costs", "supply minus demand"], "A", "Regret.", "Methods"],
        ["HARD", "Supplies 30, 40; demands 20, 25, 25; costs [[8, 6, 10], [9, 12, 7]]. The north-west corner cost is", ["575", "500", "640", "525"], "A", "20·8 + 10·6 + 15·12 + 25·7.", "Calculation"],
        ["HARD", "For the same data, the least-cost method gives", ["500", "575", "470", "540"], "A", "x₁₂ = 25, x₂₃ = 25, x₁₁ = 5, x₂₁ = 15.", "Calculation"],
      ],
    },
    "MODI and Hungarian methods": {
      lesson: [
        { id: "modi", type: "formula", label: "MODI (u–v) method", expression: "for basic cells uᵢ + vⱼ = cᵢⱼ (set u₁ = 0);  reduced cost dᵢⱼ = cᵢⱼ − uᵢ − vⱼ for non-basic cells;  optimal (minimisation) when all dᵢⱼ ≥ 0; otherwise improve along a closed loop" },
        { id: "hung", type: "text", heading: "Hungarian method for assignment", body: "Subtract each row's minimum, then each column's minimum. Cover all zeros with the fewest lines; if n lines are needed, an optimal assignment exists among the zeros. Otherwise subtract the smallest uncovered value from uncovered entries, add it at line intersections and repeat. Maximisation problems are converted by subtracting from the largest entry." },
      ],
      mcqs: [
        ["EASY", "The Hungarian method solves", ["assignment problems", "transportation problems only", "nonlinear programmes", "queuing problems"], "A", "Kőnig–Egerváry.", "Hungarian"],
        ["EASY", "In MODI, a transportation solution is optimal (minimisation) when all reduced costs are", ["non-negative", "negative", "zero", "equal to supplies"], "A", "No improving cell.", "MODI"],
        ["MEDIUM", "In MODI, uᵢ + vⱼ = cᵢⱼ is imposed for", ["basic cells", "non-basic cells", "dummy cells only", "all cells"], "A", "Dual feasibility.", "MODI"],
        ["MEDIUM", "A maximisation assignment problem is solved with the Hungarian method after", ["subtracting all entries from the largest entry", "adding a dummy row", "negating the answer only", "transposing"], "A", "Convert to minimisation.", "Hungarian"],
        ["HARD", "The minimum-cost assignment for [[9, 2, 7], [6, 4, 3], [5, 8, 1]] costs", ["9", "7", "12", "10"], "A", "Rows to columns 2, 1, 3: 2 + 6 + 1.", "Assignment"],
        ["HARD", "A 3 × 3 assignment problem has feasible assignments numbering", ["6", "9", "3", "27"], "A", "3!.", "Assignment"],
      ],
    },
  },
};
