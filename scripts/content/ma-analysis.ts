// MA · Calculus, Linear Algebra and Real Analysis topics not shared with other branches: lessons and practice MCQs
// (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const MA_ANALYSIS: Record<string, Record<string, TopicContent>> = {
  Calculus: {
    "Saddle points and Lagrange multipliers": {
      lesson: [
        { id: "test", type: "formula", label: "Second-derivative test", expression: "at a critical point, D = f_xx f_yy − f_xy²;  D > 0, f_xx > 0: minimum;  D > 0, f_xx < 0: maximum;  D < 0: saddle point;  D = 0: inconclusive" },
        { id: "lag", type: "formula", label: "Lagrange multipliers", expression: "extremise f subject to g = c:  ∇f = λ∇g, g = c" },
        { id: "ex", type: "example", title: "Constrained minimum", question: "Minimise x² + y² subject to x + 2y = 5.", steps: ["∇f = (2x, 2y), ∇g = (1, 2); so 2x = λ, 2y = 2λ, giving y = 2x.", "x + 4x = 5 → x = 1, y = 2.", "f = 1 + 4 = 5 (the squared distance from the origin to the line)."], answer: "Minimum value 5 at (1, 2)" },
      ],
      mcqs: [
        ["EASY", "At a critical point with D = f_xx f_yy − f_xy² < 0, the function has a", ["saddle point", "local minimum", "local maximum", "global minimum"], "A", "Second-derivative test.", "Classification"],
        ["EASY", "f(x, y) = x² − y² at the origin has a", ["saddle point", "minimum", "maximum", "discontinuity"], "A", "D = −4.", "Classification"],
        ["MEDIUM", "The maximum of xy subject to x + y = 10 is", ["25", "50", "100", "10"], "A", "x = y = 5.", "Lagrange"],
        ["MEDIUM", "f = x² + xy + y² − 3x has its minimum value", ["−3", "0", "−1", "3"], "A", "At (2, −1).", "Critical points"],
        ["HARD", "For f = x³ − 3x + y², the point (−1, 0) is", ["a saddle point", "a local minimum", "a local maximum", "not critical"], "A", "f_xx = −6, D = −12.", "Classification"],
        ["HARD", "The minimum of x² + y² on the line x + 2y = 5 is", ["5", "√5", "25", "5/2"], "A", "At (1, 2).", "Lagrange"],
      ],
    },
    "Jacobians and change of variables": {
      lesson: [
        { id: "j", type: "formula", label: "Change of variables", expression: "∬ f(x, y) dx dy = ∬ f(x(u, v), y(u, v)) |∂(x, y)/∂(u, v)| du dv" },
        { id: "tab", type: "table", caption: "Common Jacobians", headers: ["Coordinates", "|J|"], rows: [["Polar (r, θ)", "r"], ["Cylindrical (r, θ, z)", "r"], ["Spherical (ρ, φ, θ)", "ρ² sin φ"], ["Linear map x = au, y = bv", "ab"]] },
        { id: "app", type: "text", heading: "Applications", body: "Double integrals give areas and masses; triple integrals give volumes; surface area follows from |r_u × r_v|. Choosing coordinates that fit the region's symmetry simplifies limits and integrands." },
      ],
      mcqs: [
        ["EASY", "The Jacobian of the polar transformation is", ["r", "1", "r²", "1/r"], "A", "dx dy = r dr dθ.", "Jacobians"],
        ["EASY", "In spherical coordinates the volume element is", ["ρ² sin φ dρ dφ dθ", "ρ dρ dφ dθ", "dρ dφ dθ", "ρ sin φ dρ dφ dθ"], "A", "Standard.", "Jacobians"],
        ["MEDIUM", "The area of the ellipse x²/a² + y²/b² ≤ 1, using x = au, y = bv, is", ["πab", "πa²", "2πab", "πab/2"], "A", "Jacobian ab × unit disc.", "Applications"],
        ["MEDIUM", "For u = x + y, v = x − y, the Jacobian |∂(x, y)/∂(u, v)| is", ["1/2", "2", "1", "−2"], "A", "Inverse of |∂(u, v)/∂(x, y)| = 2.", "Jacobians"],
        ["HARD", "∬ over the unit disc of (x² + y²) dA equals", ["π/2", "π", "π/4", "2π"], "A", "∫∫ r³ dr dθ.", "Polar"],
        ["HARD", "∬ over ℝ² of e^(−(x² + y²)) dA equals", ["π", "√π", "2π", "1"], "A", "2π ∫ r e^(−r²) dr.", "Polar"],
      ],
    },
  },

  "Linear Algebra": {
    "Linear transformations, rank and nullity": {
      lesson: [
        { id: "rn", type: "formula", label: "Rank–nullity theorem", expression: "for T: V → W with dim V finite, dim V = rank T + nullity T" },
        { id: "txt", type: "text", heading: "Key facts", body: "A linear map is fixed by its action on a basis and is represented by a matrix once bases are chosen; changing bases gives similar matrices. T is injective iff its kernel is {0}, surjective iff rank = dim W. rank(AB) ≤ min(rank A, rank B)." },
        { id: "dims", type: "table", caption: "Dimensions of some matrix spaces (n = 3)", headers: ["Space", "Dimension"], rows: [["All 3 × 3 matrices", "9"], ["Symmetric", "6"], ["Skew-symmetric", "3"], ["Trace zero", "8"]] },
      ],
      mcqs: [
        ["EASY", "A linear map is injective exactly when its kernel is", ["{0}", "the whole space", "one-dimensional", "empty"], "A", "Trivial kernel.", "Kernel"],
        ["EASY", "The dimension of the space of 3 × 3 real matrices is", ["9", "3", "6", "27"], "A", "n².", "Dimensions"],
        ["MEDIUM", "A surjective linear map from ℝ⁵ onto ℝ³ has nullity", ["2", "3", "5", "0"], "A", "5 − 3.", "Rank–nullity"],
        ["MEDIUM", "The dimension of the space of 3 × 3 symmetric matrices is", ["6", "3", "9", "4"], "A", "n(n + 1)/2.", "Dimensions"],
        ["HARD", "The matrix with rows (1, 2, 3), (2, 4, 6), (1, 1, 1) has nullity", ["1", "0", "2", "3"], "A", "Rank 2.", "Rank–nullity"],
        ["HARD", "The space of 3 × 3 matrices with trace zero has dimension", ["8", "9", "6", "3"], "A", "One linear condition.", "Dimensions"],
      ],
    },
    "Characteristic and minimal polynomials; Cayley–Hamilton theorem": {
      lesson: [
        { id: "ch", type: "formula", label: "Cayley–Hamilton", expression: "every square matrix satisfies its characteristic polynomial p(λ) = det(λI − A);  for 2 × 2: A² − (tr A)A + (det A)I = 0" },
        { id: "min", type: "text", heading: "Minimal polynomial", body: "The minimal polynomial is the monic polynomial of least degree annihilating A. It divides the characteristic polynomial and has the same roots. A is diagonalisable exactly when its minimal polynomial has distinct linear factors." },
        { id: "use", type: "callout", variant: "tip", body: "Cayley–Hamilton reduces high powers and inverses to lower powers: for invertible 2 × 2 A, A⁻¹ = [(tr A)I − A]/det A." },
      ],
      mcqs: [
        ["EASY", "The minimal polynomial of a matrix always", ["divides its characteristic polynomial", "has higher degree than it", "is irreducible", "equals x"], "A", "Annihilating ideal.", "Minimal polynomial"],
        ["EASY", "Cayley–Hamilton states that A satisfies", ["its characteristic polynomial", "x² = 1", "its trace", "the identity only"], "A", "Theorem.", "Cayley–Hamilton"],
        ["MEDIUM", "For A = [[1, 2], [3, 4]], the characteristic polynomial is", ["λ² − 5λ − 2", "λ² + 5λ − 2", "λ² − 5λ + 2", "λ² − 4λ − 2"], "A", "tr 5, det −2.", "Characteristic polynomial"],
        ["MEDIUM", "The minimal polynomial of [[2, 1], [0, 2]] is", ["(λ − 2)²", "λ − 2", "λ² − 4", "(λ − 2)(λ + 2)"], "A", "Not diagonalisable.", "Minimal polynomial"],
        ["HARD", "For A = [[1, 2], [3, 4]], Cayley–Hamilton gives A³ =", ["27A + 10I", "5A + 2I", "25A + 4I", "27A − 10I"], "A", "A³ = 5A² + 2A.", "Cayley–Hamilton"],
        ["HARD", "For the same A, A⁻¹ equals", ["(A − 5I)/2", "(5I − A)/2", "(A + 5I)/2", "−(A − 5I)/2"], "A", "From A² − 5A − 2I = 0.", "Inverse"],
      ],
    },
    Diagonalisation: {
      lesson: [
        { id: "def", type: "formula", label: "Diagonalisation", expression: "A = PDP⁻¹ with D diagonal (eigenvalues) and P's columns eigenvectors;  Aᵏ = PDᵏP⁻¹" },
        { id: "cond", type: "text", heading: "Conditions", body: "A is diagonalisable iff it has n linearly independent eigenvectors, i.e. geometric and algebraic multiplicities agree for every eigenvalue. Distinct eigenvalues suffice. Shears such as [[1, 1], [0, 1]] are not diagonalisable." },
        { id: "use", type: "callout", variant: "tip", body: "tr Aᵏ = Σλᵢᵏ and det A = Πλᵢ hold for any square matrix." },
      ],
      mcqs: [
        ["EASY", "A matrix with n distinct eigenvalues is", ["diagonalisable", "never diagonalisable", "singular", "nilpotent"], "A", "Independent eigenvectors.", "Conditions"],
        ["EASY", "[[1, 1], [0, 1]] is", ["not diagonalisable", "diagonalisable", "orthogonal", "nilpotent"], "A", "One eigenvector.", "Conditions"],
        ["MEDIUM", "The eigenvalues of [[2, 1], [1, 2]] are", ["1 and 3", "2 and 2", "0 and 4", "−1 and 3"], "A", "tr 4, det 3.", "Eigenvalues"],
        ["MEDIUM", "If A = PDP⁻¹, then A⁵ equals", ["PD⁵P⁻¹", "P⁵D⁵P⁻⁵", "D⁵", "P⁻¹D⁵P"], "A", "Telescoping.", "Powers"],
        ["HARD", "The trace of [[2, 1], [1, 2]]¹⁰ is", ["59 050", "59 049", "1024", "2048"], "A", "1 + 3¹⁰.", "Powers"],
        ["HARD", "A diagonalisable matrix's minimal polynomial has", ["distinct linear factors", "a repeated factor", "degree n always", "no real roots"], "A", "Characterisation.", "Conditions"],
      ],
    },
    "Inner product spaces and the Gram–Schmidt process": {
      lesson: [
        { id: "ip", type: "formula", label: "Inner products", expression: "Cauchy–Schwarz |⟨u, v⟩| ≤ ‖u‖‖v‖;  projection proj_u v = (⟨v, u⟩/⟨u, u⟩)u;  cos θ = ⟨u, v⟩/(‖u‖‖v‖)" },
        { id: "gs", type: "formula", label: "Gram–Schmidt", expression: "u₁ = v₁;  u_k = v_k − Σ_{j<k} proj_{u_j} v_k;  normalise e_k = u_k/‖u_k‖  (gives the QR factorisation)" },
        { id: "fn", type: "text", heading: "Function spaces", body: "With ⟨f, g⟩ = ∫ f g dx on [−1, 1], odd and even functions are orthogonal; applying Gram–Schmidt to 1, x, x², … gives the Legendre polynomials." },
      ],
      mcqs: [
        ["EASY", "Gram–Schmidt turns a linearly independent set into an", ["orthogonal set", "dependent set", "eigenbasis always", "identity matrix"], "A", "Orthogonalisation.", "Gram–Schmidt"],
        ["EASY", "The angle between (1, 0) and (1, 1) is", ["45°", "90°", "30°", "60°"], "A", "cos θ = 1/√2.", "Angles"],
        ["MEDIUM", "With ⟨f, g⟩ = ∫₋₁¹ fg dx, the functions x and x² are", ["orthogonal", "parallel", "equal in norm", "linearly dependent"], "A", "Odd integrand.", "Function spaces"],
        ["MEDIUM", "Gram–Schmidt applied to the columns of A yields the factorisation", ["A = QR", "A = LU", "A = PDP⁻¹", "A = LLᵀ"], "A", "Orthonormal Q.", "Factorisations"],
        ["HARD", "Applying Gram–Schmidt to v₁ = (1, 1, 0), v₂ = (1, 0, 1) gives u₂ =", ["(1/2, −1/2, 1)", "(1, −1, 1)", "(0, −1, 1)", "(1/2, 1/2, 1)"], "A", "v₂ − ½v₁.", "Gram–Schmidt"],
        ["HARD", "The squared norm of that u₂ is", ["1.5", "3", "2", "1"], "A", "1/4 + 1/4 + 1.", "Gram–Schmidt"],
      ],
    },
    "Symmetric, Hermitian, normal, orthogonal and unitary matrices": {
      lesson: [
        { id: "tab", type: "table", caption: "Eigenvalue properties", headers: ["Matrix", "Definition", "Eigenvalues"], rows: [["Real symmetric", "Aᵀ = A", "Real; orthogonal eigenvectors"], ["Skew-symmetric", "Aᵀ = −A", "Zero or purely imaginary"], ["Hermitian", "A* = A", "Real"], ["Skew-Hermitian", "A* = −A", "Purely imaginary or zero"], ["Orthogonal / unitary", "AᵀA = I / A*A = I", "|λ| = 1"], ["Normal", "AA* = A*A", "Unitarily diagonalisable"]] },
        { id: "spec", type: "text", heading: "Spectral theorem", body: "A complex matrix is unitarily diagonalisable iff it is normal; a real symmetric matrix is orthogonally diagonalisable. Every square matrix is the sum of a symmetric and a skew-symmetric part: (A + Aᵀ)/2 + (A − Aᵀ)/2." },
      ],
      mcqs: [
        ["EASY", "The eigenvalues of a Hermitian matrix are", ["real", "purely imaginary", "of modulus 1", "zero"], "A", "Self-adjoint.", "Properties"],
        ["EASY", "An orthogonal matrix has determinant", ["±1", "0", "any real number", "2"], "A", "det² = 1.", "Properties"],
        ["MEDIUM", "The eigenvalues of [[0, −1], [1, 0]] are", ["±i", "±1", "0 and 1", "1 and 1"], "A", "Rotation by 90°.", "Skew-symmetric"],
        ["MEDIUM", "A matrix is unitarily diagonalisable exactly when it is", ["normal", "invertible", "triangular", "nilpotent"], "A", "Spectral theorem.", "Spectral theorem"],
        ["HARD", "Every real skew-symmetric matrix of odd order has determinant", ["0", "1", "−1", "its trace"], "A", "det A = (−1)ⁿ det A.", "Skew-symmetric"],
        ["HARD", "The symmetric part of [[1, 2], [3, 4]] is", ["[[1, 2.5], [2.5, 4]]", "[[1, 2], [2, 4]]", "[[0, −0.5], [0.5, 0]]", "[[1, 3], [2, 4]]"], "A", "(A + Aᵀ)/2.", "Decomposition"],
      ],
    },
    "Jordan canonical form": {
      lesson: [
        { id: "jcf", type: "text", heading: "Structure", body: "Over ℂ every matrix is similar to a block-diagonal Jordan form with blocks J_k(λ) (λ on the diagonal, 1s on the superdiagonal). For each eigenvalue: the number of blocks equals its geometric multiplicity, the sum of block sizes equals its algebraic multiplicity, and the largest block size equals its exponent in the minimal polynomial." },
        { id: "f", type: "formula", label: "Counting blocks", expression: "number of blocks of size ≥ k = rank(A − λI)^(k−1) − rank(A − λI)^k" },
        { id: "nil", type: "callout", variant: "note", body: "Similarity classes of n × n nilpotent matrices correspond to partitions of n (3 classes for n = 3)." },
      ],
      mcqs: [
        ["EASY", "The number of Jordan blocks for an eigenvalue equals its", ["geometric multiplicity", "algebraic multiplicity", "trace", "determinant"], "A", "Eigenvectors per block.", "Structure"],
        ["EASY", "A diagonalisable matrix has Jordan blocks all of size", ["1", "2", "n", "0"], "A", "Diagonal form.", "Structure"],
        ["MEDIUM", "The size of the largest Jordan block for λ equals", ["its exponent in the minimal polynomial", "its algebraic multiplicity always", "the rank of A", "1"], "A", "Nilpotency index.", "Structure"],
        ["MEDIUM", "The number of similarity classes of 3 × 3 nilpotent matrices is", ["3", "1", "2", "6"], "A", "Partitions of 3.", "Nilpotent"],
        ["HARD", "A 4 × 4 matrix with characteristic (λ − 2)⁴, minimal (λ − 2)² and 2 independent eigenvectors has blocks of sizes", ["2 and 2", "3 and 1", "2, 1 and 1", "4"], "A", "Two blocks, largest 2.", "Determining JCF"],
        ["HARD", "If instead it has 3 independent eigenvectors with the same minimal polynomial, the block sizes are", ["2, 1 and 1", "2 and 2", "3 and 1", "1, 1, 1 and 1"], "A", "Three blocks, largest 2.", "Determining JCF"],
      ],
    },
  },

  "Real Analysis": {
    "Metric spaces: completeness, compactness and connectedness": {
      lesson: [
        { id: "def", type: "text", heading: "Definitions", body: "A metric space is complete if every Cauchy sequence converges (ℝ is complete; ℚ and (0, 1) are not). It is compact if every open cover has a finite subcover, equivalently (in metric spaces) sequentially compact; in ℝⁿ compact means closed and bounded (Heine–Borel). It is connected if it is not the union of two disjoint non-empty open sets; the connected subsets of ℝ are intervals." },
        { id: "map", type: "callout", variant: "tip", body: "Continuous images of compact sets are compact and of connected sets are connected — the source of the extreme value and intermediate value theorems." },
        { id: "disc", type: "text", heading: "Discrete metric", body: "In the discrete metric every subset is open and closed; a set is compact iff finite and connected iff it has at most one point." },
      ],
      mcqs: [
        ["EASY", "By Heine–Borel, a subset of ℝⁿ is compact iff it is", ["closed and bounded", "open and bounded", "closed only", "bounded only"], "A", "Theorem.", "Compactness"],
        ["EASY", "Which metric space is complete?", ["ℝ with the usual metric", "ℚ", "(0, 1)", "ℚ ∩ [0, 1]"], "A", "Cauchy sequences converge.", "Completeness"],
        ["MEDIUM", "The connected subsets of ℝ are exactly the", ["intervals", "open sets", "closed sets", "finite sets"], "A", "Order structure.", "Connectedness"],
        ["MEDIUM", "In a discrete metric space, a subset is compact iff it is", ["finite", "bounded", "closed", "countable"], "A", "Singletons are open.", "Discrete metric"],
        ["HARD", "The continuous image of a compact connected set in ℝ is", ["a closed bounded interval", "an open interval", "any set", "a finite set"], "A", "Both properties preserved.", "Continuous images"],
        ["HARD", "ℚ ∩ [0, 1] is", ["bounded but not compact", "compact", "complete", "connected"], "A", "Not closed in ℝ.", "Compactness"],
      ],
    },
    "Baire category theorem": {
      lesson: [
        { id: "th", type: "text", heading: "Statement", body: "A complete metric space is not a countable union of nowhere-dense sets; equivalently, a countable intersection of dense open sets is dense. Sets that are countable unions of nowhere-dense sets are 'meagre' (first category)." },
        { id: "cons", type: "table", caption: "Consequences", headers: ["Result", "Reason"], rows: [["ℝ is uncountable", "Countable sets are unions of singletons, which are nowhere dense"], ["ℚ is not a G_δ set", "Otherwise ℝ would be meagre"], ["Continuous nowhere-differentiable functions are generic", "Baire in C[0, 1]"], ["Uniform boundedness, open mapping theorems", "Proofs use Baire"]] },
      ],
      mcqs: [
        ["EASY", "The Baire category theorem applies to", ["complete metric spaces", "all topological spaces", "finite sets only", "ℚ"], "A", "Hypothesis.", "Statement"],
        ["EASY", "In ℝ, the set ℚ is", ["meagre (first category)", "second category", "open", "nowhere dense and uncountable"], "A", "Countable union of points.", "Category"],
        ["MEDIUM", "A countable intersection of dense open sets in a complete metric space is", ["dense", "empty", "finite", "nowhere dense"], "A", "Equivalent form.", "Statement"],
        ["MEDIUM", "The irrational numbers in ℝ are", ["of second category", "meagre", "countable", "nowhere dense"], "A", "Complement of meagre set.", "Category"],
        ["HARD", "Baire's theorem shows that ℚ is not", ["a G_δ subset of ℝ", "dense in ℝ", "countable", "an F_σ subset"], "A", "It is F_σ, not G_δ.", "Consequences"],
        ["HARD", "Which theorem's standard proof relies on the Baire category theorem?", ["uniform boundedness principle", "Gram–Schmidt", "Cayley–Hamilton", "rank–nullity"], "A", "Banach–Steinhaus.", "Consequences"],
      ],
    },
    "Continuity and uniform continuity": {
      lesson: [
        { id: "def", type: "text", heading: "Definitions", body: "f is uniformly continuous on S if for every ε > 0 one δ > 0 works at every point: |x − y| < δ ⇒ |f(x) − f(y)| < ε. Continuity at each point allows δ to depend on the point." },
        { id: "res", type: "table", caption: "Facts and examples", headers: ["Statement", "Example"], rows: [["Continuous on a compact set ⇒ uniformly continuous", "Any continuous f on [a, b]"], ["Lipschitz ⇒ uniformly continuous", "sin x (constant 1)"], ["Continuous but not uniformly", "x² on ℝ; 1/x on (0, 1); sin(1/x) on (0, 1)"], ["Uniform without Lipschitz", "√x on [0, ∞)"]] },
      ],
      mcqs: [
        ["EASY", "A continuous function on a closed bounded interval is", ["uniformly continuous", "never uniformly continuous", "unbounded", "nowhere differentiable"], "A", "Heine–Cantor.", "Facts"],
        ["EASY", "A Lipschitz function is always", ["uniformly continuous", "differentiable everywhere", "constant", "unbounded"], "A", "δ = ε/L.", "Facts"],
        ["MEDIUM", "Which function is not uniformly continuous on its domain?", ["x² on ℝ", "sin x on ℝ", "√x on [0, ∞)", "3x + 2 on ℝ"], "A", "Slope grows.", "Examples"],
        ["MEDIUM", "1/x on (0, 1) is", ["continuous but not uniformly continuous", "uniformly continuous", "discontinuous", "Lipschitz"], "A", "Blows up near 0.", "Examples"],
        ["HARD", "For f(x) = 3x + 2 and ε = 0.03, the largest δ that works everywhere is", ["0.01", "0.03", "0.09", "0.3"], "A", "δ = ε/3.", "ε–δ"],
        ["HARD", "√x on [0, ∞) is uniformly continuous but not", ["Lipschitz", "continuous", "bounded below", "monotone"], "A", "Infinite slope at 0.", "Examples"],
      ],
    },
    "Sequences and series of functions; uniform convergence": {
      lesson: [
        { id: "def", type: "formula", label: "Uniform convergence", expression: "f_n → f uniformly on S iff sup_S |f_n − f| → 0;  Weierstrass M-test: |f_n| ≤ M_n with ΣM_n < ∞ ⇒ Σf_n converges uniformly" },
        { id: "con", type: "text", heading: "Consequences", body: "A uniform limit of continuous functions is continuous, and limits may be swapped with integrals on bounded intervals. Pointwise convergence alone does not preserve continuity: xⁿ on [0, 1] converges to a discontinuous limit, so the convergence is not uniform." },
      ],
      mcqs: [
        ["EASY", "The uniform limit of continuous functions is", ["continuous", "discontinuous", "differentiable always", "constant"], "A", "Key theorem.", "Consequences"],
        ["EASY", "xⁿ on [0, 1] converges", ["pointwise but not uniformly", "uniformly", "not at all", "uniformly to 1"], "A", "Limit jumps at 1.", "Examples"],
        ["MEDIUM", "Σ sin(nx)/n² converges uniformly on ℝ by", ["the Weierstrass M-test", "the ratio test only", "Abel's theorem", "Rolle's theorem"], "A", "M_n = 1/n².", "M-test"],
        ["MEDIUM", "f_n(x) = x/n on ℝ converges to 0", ["pointwise but not uniformly", "uniformly", "nowhere", "only at 0"], "A", "sup = ∞.", "Examples"],
        ["HARD", "On [0, 0.9], sup |xⁿ| falls below 0.01 first when n is", ["44", "10", "90", "23"], "A", "0.9⁴⁴ ≈ 0.0097.", "Rates"],
        ["HARD", "On [0, 1/2], the sup of |xⁿ − 0| equals", ["(1/2)ⁿ", "1", "0", "1/n"], "A", "At x = 1/2.", "Rates"],
      ],
    },
    "Ascoli–Arzelà and Weierstrass approximation theorems": {
      lesson: [
        { id: "aa", type: "text", heading: "Ascoli–Arzelà", body: "A family in C[a, b] (sup norm) is relatively compact iff it is uniformly bounded and equicontinuous; then every sequence has a uniformly convergent subsequence. {sin(nx)} and {xⁿ} on [0, 1] are not equicontinuous." },
        { id: "wa", type: "text", heading: "Weierstrass approximation", body: "Polynomials are dense in C[a, b]: every continuous function is a uniform limit of polynomials. Bernstein polynomials give a constructive proof; Stone–Weierstrass generalises to algebras that separate points." },
        { id: "bern", type: "formula", label: "Bernstein polynomial", expression: "B_n f(x) = Σ_{k=0}^{n} f(k/n) C(n, k) xᵏ(1 − x)^(n−k);  for f(x) = x²: B_n f = x² + x(1 − x)/n" },
      ],
      mcqs: [
        ["EASY", "Weierstrass's theorem says polynomials are dense in", ["C[a, b] with the sup norm", "L¹ only", "ℚ", "the space of all functions"], "A", "Uniform approximation.", "Weierstrass"],
        ["EASY", "Ascoli–Arzelà requires a family to be bounded and", ["equicontinuous", "differentiable", "monotone", "periodic"], "A", "Compactness criterion.", "Ascoli–Arzelà"],
        ["MEDIUM", "The family {sin(nx)} on [0, π] is", ["not equicontinuous", "equicontinuous", "unbounded", "convergent uniformly"], "A", "Oscillates faster.", "Ascoli–Arzelà"],
        ["MEDIUM", "Bernstein polynomials provide", ["a constructive proof of Weierstrass's theorem", "a proof of Baire's theorem", "eigenvalues", "Fourier coefficients"], "A", "Probabilistic construction.", "Weierstrass"],
        ["HARD", "For f(x) = x², B₁₀ f(1/2) equals", ["0.275", "0.25", "0.3", "0.225"], "A", "1/4 + (1/4)/10.", "Bernstein"],
        ["HARD", "The Stone–Weierstrass theorem needs the algebra to contain constants and to", ["separate points", "be finite-dimensional", "contain only polynomials", "be closed under differentiation"], "A", "Hypothesis.", "Stone–Weierstrass"],
      ],
    },
    "Contraction mapping principle": {
      lesson: [
        { id: "th", type: "formula", label: "Banach fixed-point theorem", expression: "T on a complete metric space with d(Tx, Ty) ≤ k d(x, y), 0 ≤ k < 1, has a unique fixed point x*;  x_{n+1} = Tx_n → x*;  d(x_n, x*) ≤ kⁿ d(x₁, x₀)/(1 − k)" },
        { id: "use", type: "text", heading: "Uses", body: "The principle proves existence and uniqueness for ODE initial value problems (Picard–Lindelöf), justifies fixed-point iteration in numerical analysis and underlies the inverse function theorem. On an interval, |T′(x)| ≤ k < 1 is enough for a contraction." },
      ],
      mcqs: [
        ["EASY", "A contraction on a complete metric space has", ["exactly one fixed point", "no fixed point", "infinitely many fixed points", "two fixed points"], "A", "Banach.", "Theorem"],
        ["EASY", "The existence theorem for ODEs that uses contractions is", ["Picard–Lindelöf", "Rolle", "Green", "Liouville"], "A", "Integral operator.", "Uses"],
        ["MEDIUM", "T(x) = x/2 + 3 on ℝ has fixed point", ["6", "3", "2", "0"], "A", "x = x/2 + 3.", "Fixed points"],
        ["MEDIUM", "cos x is a contraction on [0, 1] because its derivative is bounded by", ["sin 1 ≈ 0.84 < 1", "1", "0", "cos 1"], "A", "|sin x| ≤ sin 1.", "Contractions"],
        ["HARD", "With k = 0.5 and d(x₁, x₀) = 1, the a-priori error bound after 10 iterations is about", ["0.002", "0.001", "0.05", "0.5"], "A", "0.5¹⁰/0.5.", "Error bound"],
        ["HARD", "The theorem can fail if the space is not complete, e.g. T(x) = x/2 on", ["(0, 1]", "[0, 1]", "ℝ", "[−1, 1]"], "A", "Fixed point 0 missing.", "Hypotheses"],
      ],
    },
    "Power series": {
      lesson: [
        { id: "r", type: "formula", label: "Radius of convergence", expression: "R = 1/limsup|a_n|^(1/n) (Cauchy–Hadamard);  R = lim|a_n/a_{n+1}| when the limit exists" },
        { id: "prop", type: "text", heading: "Properties", body: "A power series converges absolutely inside its radius and diverges outside; behaviour on the boundary must be checked separately. It may be differentiated and integrated term by term inside the radius (same R). Abel's theorem links boundary convergence to limits from inside." },
        { id: "ex", type: "table", caption: "Examples", headers: ["Series", "R", "Boundary"], rows: [["Σ xⁿ/n", "1", "converges at −1, diverges at 1"], ["Σ xⁿ/n!", "∞", "—"], ["Σ n! xⁿ", "0", "—"], ["Σ 2ⁿxⁿ", "1/2", "diverges at ±1/2"]] },
      ],
      mcqs: [
        ["EASY", "Σ xⁿ/n! has radius of convergence", ["∞", "1", "0", "e"], "A", "Exponential series.", "Radius"],
        ["EASY", "Σ n! xⁿ has radius of convergence", ["0", "1", "∞", "1/e"], "A", "Ratio test.", "Radius"],
        ["MEDIUM", "Σ 2ⁿxⁿ has radius of convergence", ["1/2", "2", "1", "4"], "A", "Geometric in 2x.", "Radius"],
        ["MEDIUM", "Σ xⁿ/n at x = −1", ["converges conditionally", "diverges", "converges absolutely", "is undefined"], "A", "Alternating harmonic.", "Boundary"],
        ["HARD", "Σ n xⁿ at x = 1/2 equals", ["2", "1", "1/2", "4"], "A", "x/(1 − x)².", "Sums"],
        ["HARD", "Differentiating a power series term by term", ["keeps the same radius of convergence", "halves the radius", "doubles the radius", "makes it zero"], "A", "Cauchy–Hadamard.", "Properties"],
      ],
    },
    "Inverse and implicit function theorems": {
      lesson: [
        { id: "inv", type: "formula", label: "Inverse function theorem", expression: "if f: ℝⁿ → ℝⁿ is C¹ and det Df(a) ≠ 0, f has a local C¹ inverse near f(a) with D(f⁻¹)(f(a)) = [Df(a)]⁻¹" },
        { id: "imp", type: "formula", label: "Implicit function theorem", expression: "if F(x, y) = 0 and ∂F/∂y ≠ 0 at (a, b), then near a, y = g(x) with g′(x) = −F_x/F_y" },
        { id: "diff", type: "text", heading: "Differentiability in several variables", body: "f is differentiable at a if f(a + h) = f(a) + Df(a)h + o(|h|). Continuous partial derivatives imply differentiability; mere existence of partials does not." },
      ],
      mcqs: [
        ["EASY", "The inverse function theorem requires the Jacobian determinant to be", ["non-zero", "zero", "positive only", "equal to 1"], "A", "Local invertibility.", "Inverse"],
        ["EASY", "Existence of partial derivatives at a point", ["does not guarantee differentiability", "guarantees differentiability", "guarantees continuity", "implies the function is linear"], "A", "Need continuity of partials.", "Differentiability"],
        ["MEDIUM", "On x² + y² = 25, dy/dx at (3, 4) is", ["−3/4", "3/4", "−4/3", "4/3"], "A", "−F_x/F_y = −6/8.", "Implicit"],
        ["MEDIUM", "The polar map (r, θ) ↦ (r cos θ, r sin θ) fails to be locally invertible at", ["r = 0", "θ = 0", "r = 1", "θ = π"], "A", "Jacobian r.", "Inverse"],
        ["HARD", "f(x, y) = (x² − y², 2xy) has Jacobian determinant at (1, 1) of", ["8", "4", "2", "0"], "A", "4(x² + y²).", "Inverse"],
        ["HARD", "For that map, local invertibility fails only at", ["the origin", "the unit circle", "the x-axis", "nowhere"], "A", "Determinant zero only at (0, 0).", "Inverse"],
      ],
    },
    "Lebesgue measure and measurable functions": {
      lesson: [
        { id: "m", type: "text", heading: "Lebesgue measure", body: "Lebesgue outer measure covers sets by countably many intervals; measurable sets form a σ-algebra on which m is countably additive and m([a, b]) = b − a. Countable sets have measure zero; the Cantor set is uncountable with measure zero. With the axiom of choice there are non-measurable (Vitali) sets." },
        { id: "fn", type: "text", heading: "Measurable functions", body: "f is measurable if {f > α} is measurable for every α (equivalently preimages of open sets are measurable). Sums, products, limits, sup and inf of measurable functions are measurable. A property holds almost everywhere (a.e.) if it fails only on a null set." },
        { id: "f", type: "formula", label: "Cantor set", expression: "removed length = Σ 2^(n−1)/3ⁿ = 1, so m(Cantor set) = 0" },
      ],
      mcqs: [
        ["EASY", "The Lebesgue measure of ℚ is", ["0", "1", "∞", "undefined"], "A", "Countable.", "Null sets"],
        ["EASY", "Lebesgue measure is", ["countably additive", "only finitely additive", "not translation invariant", "defined on all subsets"], "A", "σ-additivity.", "Properties"],
        ["MEDIUM", "The Cantor set is", ["uncountable with measure zero", "countable with measure zero", "of measure 1", "open"], "A", "Classic example.", "Cantor set"],
        ["MEDIUM", "The measure of the irrationals in [0, 3] is", ["3", "0", "1", "∞"], "A", "Remove a null set.", "Null sets"],
        ["HARD", "The total length removed in constructing the Cantor set is", ["1", "1/3", "2/3", "1/2"], "A", "Σ 2^(n−1)/3ⁿ.", "Cantor set"],
        ["HARD", "The existence of non-measurable subsets of ℝ (Vitali) depends on", ["the axiom of choice", "the Baire theorem", "Heine–Borel", "the continuum hypothesis only"], "A", "Choice of representatives.", "Non-measurable"],
      ],
    },
    "Lebesgue integral and convergence theorems": {
      lesson: [
        { id: "int", type: "text", heading: "The integral", body: "The Lebesgue integral is built from simple functions and integrates more functions than Riemann's: the Dirichlet function (1 on rationals, 0 on irrationals) has Lebesgue integral 0 on [0, 1] but no Riemann integral. Riemann-integrable functions have equal Lebesgue integrals." },
        { id: "th", type: "table", caption: "Convergence theorems", headers: ["Theorem", "Statement"], rows: [["Monotone convergence", "0 ≤ f_n ↑ f ⇒ ∫f_n → ∫f"], ["Fatou's lemma", "f_n ≥ 0 ⇒ ∫ liminf f_n ≤ liminf ∫f_n"], ["Dominated convergence", "f_n → f a.e., |f_n| ≤ g integrable ⇒ ∫f_n → ∫f"]] },
        { id: "ex", type: "callout", variant: "note", body: "f_n = n·1_(0, 1/n) → 0 pointwise but ∫f_n = 1 for all n: no integrable dominating function exists, and Fatou's inequality is strict (0 < 1)." },
      ],
      mcqs: [
        ["EASY", "The Lebesgue integral of the Dirichlet function on [0, 1] is", ["0", "1", "1/2", "undefined"], "A", "Rationals are null.", "Integral"],
        ["EASY", "The monotone convergence theorem applies to", ["non-negative increasing sequences", "any sequence", "decreasing sequences of signed functions", "only continuous functions"], "A", "Hypothesis.", "Theorems"],
        ["MEDIUM", "lim ∫₀¹ xⁿ dx equals", ["0", "1", "1/2", "∞"], "A", "Dominated by 1.", "DCT"],
        ["MEDIUM", "∫₀¹ x^(−1/2) dx (Lebesgue) equals", ["2", "1", "∞", "1/2"], "A", "Improper but integrable.", "Integral"],
        ["HARD", "For f_n = n·1_(0, 1/n), lim ∫f_n equals", ["1", "0", "∞", "1/2"], "A", "Each integral is 1.", "Counterexample"],
        ["HARD", "That sequence shows that in Fatou's lemma the inequality can be", ["strict", "reversed", "always equality", "undefined"], "A", "0 < 1.", "Fatou"],
      ],
    },
    "Lᵖ spaces": {
      lesson: [
        { id: "def", type: "formula", label: "Norms and inequalities", expression: "‖f‖_p = (∫|f|ᵖ)^(1/p);  Hölder ∫|fg| ≤ ‖f‖_p‖g‖_q with 1/p + 1/q = 1;  Minkowski ‖f + g‖_p ≤ ‖f‖_p + ‖g‖_p" },
        { id: "prop", type: "text", heading: "Properties", body: "Lᵖ (1 ≤ p ≤ ∞) is a Banach space (Riesz–Fischer); L² is a Hilbert space. On a finite measure space, L^q ⊂ Lᵖ for p < q; for sequence spaces the inclusion reverses: ℓᵖ ⊂ ℓ^q for p < q." },
      ],
      mcqs: [
        ["EASY", "The conjugate exponent of p = 2 is", ["2", "1", "∞", "1/2"], "A", "1/2 + 1/2.", "Hölder"],
        ["EASY", "L² is a", ["Hilbert space", "non-complete space", "finite-dimensional space", "metric space without a norm"], "A", "Inner product ∫fg.", "Properties"],
        ["MEDIUM", "The conjugate exponent of p = 3 is", ["3/2", "1/3", "2", "3"], "A", "1/3 + 2/3 = 1.", "Hölder"],
        ["MEDIUM", "On [0, 1] with Lebesgue measure, if p < q then", ["L^q ⊂ Lᵖ", "Lᵖ ⊂ L^q", "Lᵖ = L^q", "they are disjoint"], "A", "Finite measure.", "Inclusions"],
        ["HARD", "f(x) = x on [0, 1] has ‖f‖₂ equal to", ["1/√3", "1/2", "1/3", "1"], "A", "(∫x²)^(1/2).", "Norms"],
        ["HARD", "f(x) = x^(−1/3) on (0, 1) belongs to", ["L² but not L³", "L³ but not L²", "both L² and L³", "neither"], "A", "∫x^(−2/3) finite, ∫x^(−1) infinite.", "Norms"],
      ],
    },
  },
};
