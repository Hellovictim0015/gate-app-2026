// CS · Engineering Mathematics: lessons and practice MCQs (original content).
// Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const CS_MATH: Record<string, Record<string, TopicContent>> = {
  "Discrete Mathematics": {
    "Propositional and first order logic": {
      lesson: [
        { id: "eq", type: "table", caption: "Equivalences to know", headers: ["Expression", "Equivalent"], rows: [["p → q", "¬p ∨ q (and its contrapositive ¬q → ¬p)"], ["¬(p ∧ q)", "¬p ∨ ¬q (De Morgan)"], ["p ↔ q", "(p → q) ∧ (q → p)"], ["¬∀x P(x)", "∃x ¬P(x)"], ["¬∃x P(x)", "∀x ¬P(x)"]] },
        { id: "inf", type: "table", caption: "Rules of inference", headers: ["Rule", "From", "Conclude"], rows: [["Modus ponens", "p, p → q", "q"], ["Modus tollens", "¬q, p → q", "¬p"], ["Hypothetical syllogism", "p → q, q → r", "p → r"]] },
        { id: "terms", type: "text", heading: "Tautology, contradiction, satisfiable", body: "A tautology is true in every row of its truth table; a contradiction is false in every row; a formula is satisfiable if at least one row makes it true. With n variables the truth table has 2ⁿ rows." },
        { id: "trap", type: "callout", variant: "trap", body: "The converse (q → p) and inverse (¬p → ¬q) of p → q are not equivalent to it; only the contrapositive is." },
      ],
      mcqs: [
        ["EASY", "p → q is logically equivalent to", ["¬p ∨ q", "p ∨ ¬q", "¬p ∧ q", "q → p"], "A", "False only when p is true and q false.", "Equivalences"],
        ["EASY", "The contrapositive of p → q is", ["¬q → ¬p", "q → p", "¬p → ¬q", "p → ¬q"], "A", "Equivalent to the original.", "Equivalences"],
        ["MEDIUM", "A truth table for a formula with 4 variables has how many rows?", ["16", "8", "4", "32"], "A", "2⁴.", "Truth tables"],
        ["MEDIUM", "¬∀x P(x) is equivalent to", ["∃x ¬P(x)", "∀x ¬P(x)", "∃x P(x)", "¬∃x P(x)"], "A", "Negating a quantifier flips it.", "Quantifiers"],
        ["HARD", "(p → q) ∧ (q → p) is equivalent to", ["p ↔ q", "p ∧ q", "p ∨ q", "¬p ∨ ¬q"], "A", "Biconditional.", "Equivalences"],
        ["HARD", "Which formula is a tautology?", ["(p ∧ (p → q)) → q", "(p ∨ q) → p", "p → (p ∧ q)", "(p → q) → (q → p)"], "A", "Modus ponens as a formula.", "Tautologies"],
      ],
    },
    "Sets, relations and functions": {
      lesson: [
        { id: "count", type: "table", caption: "Counting on a set of n elements", headers: ["Object", "Number"], rows: [["Subsets (power set)", "2ⁿ"], ["Relations", "2^(n²)"], ["Reflexive relations", "2^(n² − n)"], ["Symmetric relations", "2^(n(n+1)/2)"], ["Equivalence relations", "Bell number Bₙ (B₃ = 5)"]] },
        { id: "fn", type: "table", caption: "Functions from an m-set to an n-set", headers: ["Kind", "Number"], rows: [["All functions", "nᵐ"], ["One-one (m ≤ n)", "n! / (n − m)!"], ["Onto", "Σ (−1)ᵏ C(n, k)(n − k)ᵐ"], ["Bijections (m = n)", "n!"]] },
        { id: "eqrel", type: "text", heading: "Equivalence relations", body: "Reflexive, symmetric and transitive. Each equivalence relation splits the set into disjoint classes (a partition), and every partition gives an equivalence relation." },
        { id: "ex", type: "example", title: "Onto functions", question: "How many functions from a 3-set onto a 2-set?", steps: ["All functions: 2³ = 8.", "Remove the 2 constant functions."], answer: "6" },
      ],
      mcqs: [
        ["EASY", "A set with 3 elements has how many subsets?", ["8", "6", "9", "3"], "A", "2³.", "Power set"],
        ["EASY", "How many relations are there on a set of 2 elements?", ["16", "4", "8", "2"], "A", "2^(2²).", "Relations"],
        ["MEDIUM", "How many reflexive relations are there on a 3-element set?", ["64", "512", "8", "27"], "A", "2^(9 − 3).", "Relations"],
        ["MEDIUM", "How many functions from a 3-element set onto a 2-element set are there?", ["6", "8", "2", "9"], "A", "8 − 2 constant functions.", "Functions"],
        ["HARD", "How many symmetric relations are there on a 3-element set?", ["64", "512", "8", "128"], "A", "2^(3·4/2) = 2⁶.", "Relations"],
        ["HARD", "How many equivalence relations are there on a 3-element set?", ["5", "3", "8", "15"], "A", "Partitions of 3 elements: Bell number 5.", "Equivalence relations"],
      ],
    },
    "Partial orders and lattices": {
      lesson: [
        { id: "poset", type: "text", heading: "Partial order", body: "A relation that is reflexive, antisymmetric and transitive. Draw it as a Hasse diagram (no loops, no transitive edges, smaller elements lower). Divisibility on a set of positive integers is the classic example." },
        { id: "lat", type: "table", caption: "Lattices", headers: ["Term", "Meaning"], rows: [["Lattice", "Every pair has a least upper bound (join) and greatest lower bound (meet)"], ["Divisibility lattice", "Join = LCM, meet = GCD"], ["Distributive", "Meet distributes over join; complements are unique if they exist"], ["Boolean algebra", "Complemented and distributive"]] },
        { id: "dn", type: "callout", variant: "tip", title: "Divisor lattices", body: "The divisors of n form a Boolean algebra exactly when n is square-free (no repeated prime factor), e.g. D₃₀ but not D₁₂." },
        { id: "ex", type: "example", title: "Worked example", question: "In ({1, 2, 3, 4, 6, 12}, |), find the meet of 4 and 6.", steps: ["Meet = GCD(4, 6)."], answer: "2" },
      ],
      mcqs: [
        ["EASY", "A partial order is", ["reflexive, antisymmetric and transitive", "reflexive, symmetric and transitive", "irreflexive and symmetric", "symmetric and transitive only"], "A", "Definition.", "Posets"],
        ["EASY", "In the divisibility poset on {1, 2, 3, 6}, the least upper bound of 2 and 3 is", ["6", "1", "2", "3"], "A", "LCM(2, 3).", "Posets"],
        ["MEDIUM", "A poset is a lattice when", ["every pair of elements has a join and a meet", "it has a greatest element", "it is totally ordered", "it is finite"], "A", "Definition.", "Lattices"],
        ["MEDIUM", "In ({1, 2, 3, 4, 6, 12}, |), the greatest lower bound of 4 and 6 is", ["2", "12", "1", "4"], "A", "GCD.", "Lattices"],
        ["HARD", "Which divisor lattice is a Boolean algebra?", ["D₃₀", "D₁₂", "D₈", "D₁₈"], "A", "30 = 2 · 3 · 5 is square-free.", "Boolean algebras"],
        ["HARD", "In a complemented distributive lattice, complements are", ["unique", "never present", "always two", "equal to the element"], "A", "Distributivity forces uniqueness.", "Lattices"],
      ],
    },
    "Monoids and groups": {
      lesson: [
        { id: "ladder", type: "table", caption: "Algebraic structures", headers: ["Structure", "Adds"], rows: [["Semigroup", "Closure + associativity"], ["Monoid", "+ identity"], ["Group", "+ inverses"], ["Abelian group", "+ commutativity"]] },
        { id: "lag", type: "formula", label: "Lagrange's theorem", expression: "For a finite group G, the order of every subgroup (and element) divides |G|" },
        { id: "cyc", type: "text", heading: "Cyclic groups", body: "A cyclic group of order n is generated by one element and is isomorphic to (Zₙ, +). It has φ(n) generators: the residues coprime to n." },
        { id: "ex", type: "example", title: "Worked example", question: "Order of 2 in (Z₆, +).", steps: ["2, 4, 6 ≡ 0."], answer: "3" },
      ],
      mcqs: [
        ["EASY", "A monoid is a semigroup with", ["an identity element", "inverses", "commutativity", "a zero element"], "A", "Definition.", "Structures"],
        ["EASY", "(Z, +) is", ["an abelian group", "a monoid but not a group", "not closed", "a non-abelian group"], "A", "Identity 0, inverse −a.", "Groups"],
        ["MEDIUM", "By Lagrange's theorem, a group of order 12 cannot have a subgroup of order", ["5", "3", "4", "6"], "A", "5 does not divide 12.", "Lagrange"],
        ["MEDIUM", "In (Z₆, +), the order of the element 2 is", ["3", "2", "6", "1"], "A", "2 + 2 + 2 = 0.", "Order"],
        ["HARD", "A cyclic group of order 12 has how many generators?", ["4", "12", "6", "2"], "A", "φ(12) = 4.", "Cyclic groups"],
        ["HARD", "Invertible 2 × 2 real matrices under multiplication form", ["a non-abelian group", "an abelian group", "a monoid without inverses", "not a group"], "A", "Inverses exist; AB ≠ BA in general.", "Groups"],
      ],
    },
    "Graphs: connectivity, matching, colouring": {
      lesson: [
        { id: "facts", type: "table", caption: "Facts", headers: ["Fact", "Formula / rule"], rows: [["Handshake lemma", "Σ deg(v) = 2e"], ["Complete graph Kₙ", "n(n − 1)/2 edges"], ["Tree on n vertices", "n − 1 edges"], ["Euler's formula (connected planar)", "v − e + f = 2"], ["Euler circuit", "Connected and every vertex has even degree"], ["Bipartite", "No odd cycle; chromatic number 2"]] },
        { id: "col", type: "text", heading: "Colouring and matching", body: "Odd cycles need 3 colours, even cycles 2. Every planar graph is 4-colourable. A matching is a set of edges with no shared vertex; a perfect matching covers every vertex." },
        { id: "planar", type: "callout", variant: "trap", body: "K₅ and K₃,₃ are not planar (Kuratowski). For a simple planar graph with v ≥ 3, e ≤ 3v − 6." },
      ],
      mcqs: [
        ["EASY", "A graph with 10 edges has a degree sum of", ["20", "10", "5", "100"], "A", "2e.", "Handshake lemma"],
        ["EASY", "The complete graph K₆ has how many edges?", ["15", "30", "6", "12"], "A", "6 × 5 / 2.", "Complete graphs"],
        ["MEDIUM", "The chromatic number of a cycle on 5 vertices is", ["3", "2", "5", "4"], "A", "Odd cycles need 3 colours.", "Colouring"],
        ["MEDIUM", "A connected planar graph has 6 vertices and 9 edges. How many faces does it have?", ["5", "3", "4", "6"], "A", "f = 2 − v + e.", "Planarity"],
        ["HARD", "K₃,₃ is", ["non-planar", "planar", "not bipartite", "a tree"], "A", "Kuratowski graph.", "Planarity"],
        ["HARD", "A connected graph has an Euler circuit if and only if every vertex has", ["even degree", "odd degree", "degree at least 2 and one odd vertex", "the same degree"], "A", "Euler's theorem.", "Euler circuits"],
      ],
    },
    "Combinatorics: counting": {
      lesson: [
        { id: "rules", type: "table", caption: "Counting tools", headers: ["Tool", "Use"], rows: [["Product rule", "Independent choices multiply"], ["Stars and bars", "Non-negative solutions of x₁ + … + x_k = n: C(n + k − 1, k − 1)"], ["Inclusion–exclusion", "|A ∪ B| = |A| + |B| − |A ∩ B|"], ["Pigeonhole", "n + 1 objects in n boxes: some box has two"], ["Derangements", "Dₙ = n! Σ (−1)ᵏ/k!  (D₃ = 2, D₄ = 9)"]] },
        { id: "ex", type: "example", title: "Inclusion–exclusion", question: "How many of 1–100 are divisible by 2 or 3?", steps: ["Multiples of 2: 50; of 3: 33; of 6: 16.", "50 + 33 − 16."], answer: "67" },
        { id: "tip", type: "callout", variant: "tip", body: "Decide first whether order matters and whether repetition is allowed. That picks the formula." },
      ],
      mcqs: [
        ["EASY", "Among 13 people, at least two were born in the same month because of", ["the pigeonhole principle", "inclusion–exclusion", "the product rule", "derangements"], "A", "13 people, 12 months.", "Pigeonhole"],
        ["EASY", "How many binary strings of length 5 are there?", ["32", "25", "10", "5"], "A", "2⁵.", "Product rule"],
        ["MEDIUM", "How many non-negative integer solutions does x + y + z = 5 have?", ["21", "15", "10", "35"], "A", "C(7, 2).", "Stars and bars"],
        ["MEDIUM", "How many integers from 1 to 100 are divisible by 2 or 3?", ["67", "83", "50", "66"], "A", "50 + 33 − 16.", "Inclusion–exclusion"],
        ["HARD", "The number of derangements of 4 objects is", ["9", "6", "11", "24"], "A", "24(1 − 1 + 1/2 − 1/6 + 1/24).", "Derangements"],
        ["HARD", "In how many ways can 3 of 10 people fill three different posts?", ["720", "120", "1000", "30"], "A", "10 × 9 × 8.", "Permutations"],
      ],
    },
    "Recurrence relations and generating functions": {
      lesson: [
        { id: "lin", type: "text", heading: "Linear homogeneous recurrences", body: "For aₙ = c₁aₙ₋₁ + c₂aₙ₋₂, solve r² = c₁r + c₂. Distinct roots r₁, r₂ give aₙ = A r₁ⁿ + B r₂ⁿ; a repeated root r gives (A + Bn) rⁿ. Initial values fix A and B." },
        { id: "gf", type: "table", caption: "Generating functions", headers: ["Sequence", "Generating function"], rows: [["1, 1, 1, …", "1/(1 − x)"], ["1, 2, 3, …", "1/(1 − x)²"], ["1, a, a², …", "1/(1 − ax)"], ["C(n, k) for k = 0…n", "(1 + x)ⁿ"]] },
        { id: "ex", type: "example", title: "Counting strings", question: "Binary strings of length 4 with no two consecutive 1s.", steps: ["f(n) = f(n − 1) + f(n − 2), f(1) = 2, f(2) = 3.", "f(3) = 5, f(4) = 8."], answer: "8" },
      ],
      mcqs: [
        ["EASY", "If aₙ = 2aₙ₋₁ and a₀ = 3, then aₙ is", ["3 · 2ⁿ", "2 · 3ⁿ", "3 + 2n", "6ⁿ"], "A", "Geometric growth.", "Recurrences"],
        ["EASY", "The generating function of 1, 1, 1, … is", ["1/(1 − x)", "1/(1 + x)", "1/(1 − x)²", "eˣ"], "A", "Geometric series.", "Generating functions"],
        ["MEDIUM", "The general solution of aₙ = 5aₙ₋₁ − 6aₙ₋₂ is", ["A·2ⁿ + B·3ⁿ", "A·5ⁿ + B·6ⁿ", "(A + Bn)·2ⁿ", "A·(−2)ⁿ + B·(−3)ⁿ"], "A", "r² − 5r + 6 = 0.", "Recurrences"],
        ["MEDIUM", "The coefficient of x³ in 1/(1 − x)² is", ["4", "3", "6", "1"], "A", "Coefficients are n + 1.", "Generating functions"],
        ["HARD", "If aₙ = aₙ₋₁ + 2 and a₀ = 1, then a₁₀ is", ["21", "20", "11", "1024"], "A", "aₙ = 2n + 1.", "Recurrences"],
        ["HARD", "How many binary strings of length 4 have no two consecutive 1s?", ["8", "5", "7", "16"], "A", "Fibonacci-like: 2, 3, 5, 8.", "Recurrences"],
      ],
    },
  },

  "Linear Algebra": {
    "Matrices and determinants": {
      lesson: [
        { id: "props", type: "table", caption: "Determinant properties", headers: ["Property", "Result"], rows: [["Triangular matrix", "Product of the diagonal"], ["Two equal (or proportional) rows", "0"], ["Swap two rows", "Sign changes"], ["det(kA), A is n × n", "kⁿ det A"], ["det(A⁻¹)", "1 / det A"], ["det(AB)", "det A · det B"]] },
        { id: "t", type: "formula", label: "Transpose and inverse of a product", expression: "(AB)ᵀ = BᵀAᵀ;  (AB)⁻¹ = B⁻¹A⁻¹" },
        { id: "ex", type: "example", title: "Worked example", question: "det of [[1, 2, 3], [4, 5, 6], [7, 8, 9]].", steps: ["Row 3 − row 2 = row 2 − row 1 = (3, 3, 3).", "Two equal rows after subtraction, so the rows are dependent."], answer: "0" },
      ],
      mcqs: [
        ["EASY", "An upper triangular matrix with diagonal 2, 3, 4 has determinant", ["24", "9", "0", "12"], "A", "Product of the diagonal.", "Determinants"],
        ["EASY", "(AB)ᵀ equals", ["BᵀAᵀ", "AᵀBᵀ", "BA", "(BA)ᵀ"], "A", "Order reverses.", "Transpose"],
        ["MEDIUM", "A 3 × 3 matrix has det A = 5. det(3A) is", ["135", "15", "45", "75"], "A", "3³ × 5.", "Determinants"],
        ["MEDIUM", "A matrix with two identical rows has determinant", ["0", "1", "−1", "undefined"], "A", "Rows are dependent.", "Determinants"],
        ["HARD", "det [[1, 2, 3], [4, 5, 6], [7, 8, 9]] is", ["0", "−3", "3", "6"], "A", "Rows in arithmetic progression are dependent.", "Determinants"],
        ["HARD", "If det A = 4, det(A⁻¹) is", ["1/4", "4", "−4", "16"], "A", "Reciprocal.", "Inverse"],
      ],
    },
    "Systems of linear equations": {
      lesson: [
        { id: "rank", type: "table", caption: "Consistency (n unknowns)", headers: ["Condition", "Solutions"], rows: [["rank A = rank [A | b] = n", "Unique"], ["rank A = rank [A | b] < n", "Infinitely many: n − rank free variables"], ["rank A < rank [A | b]", "None"]] },
        { id: "homog", type: "text", heading: "Homogeneous systems", body: "Ax = 0 always has x = 0. It has non-trivial solutions exactly when rank A < n, which is guaranteed when there are more unknowns than equations." },
        { id: "ex", type: "example", title: "Worked example", question: "Solve x + 2y = 5, 3x − y = 1.", steps: ["From the second: y = 3x − 1.", "x + 6x − 2 = 5 → x = 1, y = 2."], answer: "x = 1, y = 2" },
      ],
      mcqs: [
        ["EASY", "A homogeneous system Ax = 0 always has", ["the trivial solution", "no solution", "exactly two solutions", "a unique non-zero solution"], "A", "x = 0 works.", "Homogeneous"],
        ["EASY", "If rank A < rank [A | b], the system has", ["no solution", "a unique solution", "infinitely many solutions", "exactly one free variable"], "A", "Inconsistent.", "Consistency"],
        ["MEDIUM", "A consistent system in 3 unknowns has rank 2. The number of free variables is", ["1", "2", "0", "3"], "A", "n − rank.", "Free variables"],
        ["MEDIUM", "For what k do x + y = 1 and 2x + ky = 2 have infinitely many solutions?", ["2", "1", "4", "0"], "A", "Second equation is twice the first.", "Consistency"],
        ["HARD", "A homogeneous system of 3 equations in 5 unknowns has", ["infinitely many solutions", "only the trivial solution", "no solution", "exactly 2 solutions"], "A", "rank ≤ 3 < 5.", "Homogeneous"],
        ["HARD", "If x + 2y = 5 and 3x − y = 1, then x + y equals", ["3", "2", "4", "5"], "A", "x = 1, y = 2.", "Solving"],
      ],
    },
    "Eigenvalues and eigenvectors": {
      lesson: [
        { id: "def", type: "formula", label: "Definition", expression: "A v = λ v (v ≠ 0);  det(A − λI) = 0" },
        { id: "props", type: "table", caption: "Shortcuts", headers: ["Property", "Result"], rows: [["Sum of eigenvalues", "Trace"], ["Product of eigenvalues", "Determinant"], ["Singular matrix", "Has eigenvalue 0"], ["Polynomial p(A)", "Eigenvalues p(λ)"], ["Real symmetric matrix", "All eigenvalues real"]] },
        { id: "ex", type: "example", title: "Worked example", question: "Eigenvalues of [[2, 1], [1, 2]].", steps: ["Trace 4, determinant 3.", "λ² − 4λ + 3 = 0."], answer: "1 and 3" },
      ],
      mcqs: [
        ["EASY", "The eigenvalues of [[3, 0], [0, 7]] are", ["3 and 7", "0 and 10", "21 and 1", "3 and 0"], "A", "Diagonal entries.", "Diagonal matrices"],
        ["EASY", "A square matrix is singular exactly when", ["0 is one of its eigenvalues", "all eigenvalues are 1", "its trace is 0", "it is symmetric"], "A", "det = product of eigenvalues.", "Properties"],
        ["MEDIUM", "The eigenvalues of [[2, 1], [1, 2]] are", ["1 and 3", "2 and 2", "0 and 4", "−1 and 3"], "A", "λ² − 4λ + 3 = 0.", "Computation"],
        ["MEDIUM", "A 2 × 2 matrix has trace 10 and determinant 21. Its eigenvalues are", ["3 and 7", "1 and 21", "4 and 6", "5 and 5"], "A", "λ² − 10λ + 21 = 0.", "Properties"],
        ["HARD", "If 2 is an eigenvalue of A, then A³ − 2A has the eigenvalue", ["4", "6", "8", "2"], "A", "2³ − 2 × 2.", "Functions of A"],
        ["HARD", "The eigenvalues of a real symmetric matrix are always", ["real", "positive", "integers", "purely imaginary"], "A", "Spectral theorem.", "Properties"],
      ],
    },
    "LU decomposition": {
      lesson: [
        { id: "idea", type: "text", heading: "Factor once, solve many times", body: "Write A = LU with L lower triangular (1s on the diagonal in Doolittle's method) and U upper triangular. Solve Ax = b by forward substitution Ly = b, then back substitution Ux = y." },
        { id: "facts", type: "table", caption: "Facts", headers: ["Fact", "Detail"], rows: [["Cost of factorisation", "About n³/3 operations: O(n³)"], ["Each later solve", "O(n²)"], ["det A (Doolittle)", "Product of U's diagonal"], ["Exists without pivoting", "When every leading principal minor is non-zero"]] },
        { id: "ex", type: "example", title: "Worked example", question: "Doolittle LU of [[2, 1], [4, 3]].", steps: ["l₂₁ = 4/2 = 2.", "U = [[2, 1], [0, 3 − 2 × 1]] = [[2, 1], [0, 1]]."], answer: "L = [[1, 0], [2, 1]], U = [[2, 1], [0, 1]]" },
      ],
      mcqs: [
        ["EASY", "In A = LU, L is", ["lower triangular", "upper triangular", "diagonal", "orthogonal"], "A", "Definition.", "Basics"],
        ["EASY", "After factorising A = LU, Ax = b is solved by", ["forward substitution, then back substitution", "back substitution only", "matrix inversion", "Cramer's rule"], "A", "Ly = b, then Ux = y.", "Solving"],
        ["MEDIUM", "For A = [[2, 1], [4, 3]] (Doolittle), the entry U₂₂ is", ["1", "3", "2", "−1"], "A", "3 − 2 × 1.", "Computation"],
        ["MEDIUM", "With Doolittle LU of that A, det A equals", ["2", "6", "1", "−2"], "A", "2 × 1.", "Determinant"],
        ["HARD", "LU factorisation without pivoting fails when", ["a leading principal minor is zero", "the matrix is symmetric", "the matrix is diagonal", "b is zero"], "A", "A zero pivot appears.", "Existence"],
        ["HARD", "The cost of LU factorisation of an n × n matrix grows as", ["O(n³)", "O(n²)", "O(n)", "O(n log n)"], "A", "Gaussian elimination.", "Cost"],
      ],
    },
  },

  Calculus: {
    "Limits, continuity and differentiability": {
      lesson: [
        { id: "std", type: "table", caption: "Standard limits", headers: ["Limit", "Value"], rows: [["sin x / x as x → 0", "1"], ["(eˣ − 1)/x as x → 0", "1"], ["(1 + x)^(1/x) as x → 0", "e"], ["xˣ as x → 0⁺", "1"]] },
        { id: "rules", type: "text", heading: "Continuity and differentiability", body: "f is continuous at a if the limit equals f(a); differentiable if the left and right derivatives agree. Differentiable implies continuous, not conversely: |x − 1| has a corner at 1." },
        { id: "lh", type: "callout", variant: "tip", title: "L'Hôpital", body: "For 0/0 or ∞/∞, differentiate top and bottom separately. For a ratio of polynomials as x → ∞, compare leading terms." },
        { id: "ex", type: "example", title: "Worked example", question: "lim x→0 (eˣ − 1 − x)/x².", steps: ["0/0: L'Hôpital gives (eˣ − 1)/(2x).", "Again: eˣ/2 → 1/2."], answer: "1/2" },
      ],
      mcqs: [
        ["EASY", "lim x→0 sin(3x)/x equals", ["3", "1", "0", "1/3"], "A", "3 × sin(3x)/(3x).", "Standard limits"],
        ["EASY", "lim x→∞ (2x + 1)/(x + 5) equals", ["2", "1/5", "0", "∞"], "A", "Ratio of leading coefficients.", "Limits at infinity"],
        ["MEDIUM", "lim x→0 (eˣ − 1 − x)/x² equals", ["1/2", "1", "0", "2"], "A", "L'Hôpital twice.", "L'Hôpital"],
        ["MEDIUM", "At x = 1, f(x) = |x − 1| is", ["continuous but not differentiable", "differentiable", "discontinuous", "undefined"], "A", "A corner.", "Differentiability"],
        ["HARD", "lim x→0 x sin(1/x) equals", ["0", "1", "does not exist", "∞"], "A", "Squeezed between −|x| and |x|.", "Squeeze theorem"],
        ["HARD", "lim x→0⁺ xˣ equals", ["1", "0", "e", "∞"], "A", "x ln x → 0.", "Standard limits"],
      ],
    },
    "Maxima and minima": {
      lesson: [
        { id: "test", type: "table", caption: "Tests at a critical point (f′ = 0)", headers: ["f″", "Point"], rows: [["> 0", "Local minimum"], ["< 0", "Local maximum"], ["= 0", "Test fails: check sign changes"]] },
        { id: "closed", type: "text", heading: "On a closed interval", body: "The global maximum and minimum occur either at critical points or at the end points: evaluate f at all of them." },
        { id: "ex", type: "example", title: "Worked example", question: "Maximise f(x) = x e^(−x).", steps: ["f′ = e^(−x)(1 − x) = 0 at x = 1.", "f″(1) < 0: maximum.", "f(1) = 1/e."], answer: "1/e at x = 1" },
      ],
      mcqs: [
        ["EASY", "The minimum value of x² − 6x + 10 is", ["1", "10", "3", "−1"], "A", "At x = 3: 9 − 18 + 10.", "Quadratics"],
        ["EASY", "If f′(c) = 0 and f″(c) > 0, then x = c is a", ["local minimum", "local maximum", "point of inflection", "discontinuity"], "A", "Second-derivative test.", "Tests"],
        ["MEDIUM", "The maximum value of −x² + 4x + 1 is", ["5", "4", "1", "3"], "A", "At x = 2: −4 + 8 + 1.", "Quadratics"],
        ["MEDIUM", "The critical points of x³ − 12x are", ["x = ±2", "x = ±12", "x = 0", "x = ±4"], "A", "3x² − 12 = 0.", "Critical points"],
        ["HARD", "The maximum of x(1 − x) on [0, 1] is", ["1/4", "1/2", "1", "0"], "A", "At x = 1/2.", "Closed intervals"],
        ["HARD", "The maximum value of x e^(−x) for x ≥ 0 is", ["1/e", "1", "e", "0"], "A", "At x = 1.", "Exponentials"],
      ],
    },
    "Mean value theorem": {
      lesson: [
        { id: "rolle", type: "formula", label: "Rolle's theorem", expression: "f continuous on [a, b], differentiable on (a, b), f(a) = f(b) ⇒ f′(c) = 0 for some c in (a, b)" },
        { id: "lmvt", type: "formula", label: "Lagrange's mean value theorem", expression: "f′(c) = [f(b) − f(a)] / (b − a)" },
        { id: "use", type: "text", heading: "Consequences", body: "If f′ = 0 throughout an interval, f is constant there. If f′ > 0 throughout, f is increasing." },
        { id: "ex", type: "example", title: "Worked example", question: "f(x) = ln x on [1, e]. Find c.", steps: ["Slope of the chord: (1 − 0)/(e − 1).", "1/c = 1/(e − 1)."], answer: "c = e − 1" },
      ],
      mcqs: [
        ["EASY", "Rolle's theorem needs, besides continuity and differentiability,", ["f(a) = f(b)", "f′(a) = f′(b)", "f(a) = 0", "f increasing"], "A", "Equal end values.", "Rolle"],
        ["EASY", "Lagrange's MVT guarantees a point where f′(c) equals", ["[f(b) − f(a)]/(b − a)", "f(b) − f(a)", "0", "f(c)/c"], "A", "Slope of the chord.", "LMVT"],
        ["MEDIUM", "For f(x) = x³ on [0, 2], the MVT point c is about", ["1.155", "1", "1.5", "0.577"], "A", "3c² = 4.", "LMVT"],
        ["MEDIUM", "For f(x) = x² − 2x on [0, 2], Rolle's theorem gives c =", ["1", "0.5", "1.5", "2"], "A", "2c − 2 = 0.", "Rolle"],
        ["HARD", "For f(x) = ln x on [1, e], the MVT point is", ["e − 1", "√e", "e/2", "1"], "A", "1/c = 1/(e − 1).", "LMVT"],
        ["HARD", "If f′(x) = 0 for every x in an interval, then f is", ["constant there", "zero there", "linear with non-zero slope", "discontinuous"], "A", "By the MVT.", "Consequences"],
      ],
    },
    Integration: {
      lesson: [
        { id: "tech", type: "table", caption: "Techniques", headers: ["Technique", "Use when"], rows: [["Substitution", "An inner function and its derivative appear"], ["By parts: ∫u dv = uv − ∫v du", "Product like x eˣ, x sin x"], ["Symmetry", "Odd integrand on [−a, a] gives 0"], ["Split at a kink", "|x|, piecewise functions"]] },
        { id: "std", type: "table", caption: "Results worth remembering", headers: ["Integral", "Value"], rows: [["∫₀^(π/2) sin²x dx", "π/4"], ["∫₀^∞ xⁿ e^(−x) dx", "n!"], ["∫₋ₐᵃ |x| dx", "a²"]] },
        { id: "ex", type: "example", title: "By parts", question: "∫₀¹ x eˣ dx.", steps: ["u = x, dv = eˣ dx.", "[x eˣ]₀¹ − ∫₀¹ eˣ dx = e − (e − 1)."], answer: "1" },
      ],
      mcqs: [
        ["EASY", "∫₀¹ 2x dx equals", ["1", "2", "1/2", "0"], "A", "x² from 0 to 1.", "Basic integrals"],
        ["EASY", "∫ eˣ dx equals", ["eˣ + C", "x eˣ + C", "eˣ/x + C", "ln x + C"], "A", "eˣ is its own antiderivative.", "Basic integrals"],
        ["MEDIUM", "∫₀^(π/2) sin²x dx equals", ["π/4", "π/2", "1", "1/2"], "A", "Average of sin² is 1/2.", "Trigonometric"],
        ["MEDIUM", "∫₀¹ x eˣ dx equals", ["1", "e", "e − 1", "1/e"], "A", "By parts.", "By parts"],
        ["HARD", "∫₀^∞ x e^(−x) dx equals", ["1", "0", "∞", "2"], "A", "Γ(2) = 1! = 1.", "Improper"],
        ["HARD", "∫₋₂² |x| dx equals", ["4", "0", "2", "8"], "A", "2 × ∫₀² x dx.", "Symmetry"],
      ],
    },
  },

  "Probability and Statistics": {
    "Random variables": {
      lesson: [
        { id: "exp", type: "table", caption: "Expectation and variance", headers: ["Rule", "Formula"], rows: [["Linearity", "E[aX + bY] = aE[X] + bE[Y] (always)"], ["Variance", "Var X = E[X²] − (E[X])²"], ["Scaling", "Var(aX + b) = a² Var X"], ["Independent X, Y", "Var(X ± Y) = Var X + Var Y"]] },
        { id: "die", type: "text", heading: "A fair die", body: "E[X] = 3.5 and E[X²] = 91/6, so Var X = 91/6 − 12.25 = 35/12 ≈ 2.92." },
        { id: "ex", type: "example", title: "Continuous", question: "X has pdf 2x on [0, 1]. Find P(X < 0.5).", steps: ["∫₀^0.5 2x dx = 0.25."], answer: "0.25" },
      ],
      mcqs: [
        ["EASY", "The expected value of a fair die roll is", ["3.5", "3", "4", "21"], "A", "(1 + … + 6)/6.", "Expectation"],
        ["EASY", "Var X equals", ["E[X²] − (E[X])²", "(E[X])² − E[X²]", "E[X²]", "E[X]²"], "A", "Definition.", "Variance"],
        ["MEDIUM", "The variance of a fair die roll is", ["35/12", "3.5", "91/6", "2"], "A", "91/6 − 49/4.", "Variance"],
        ["MEDIUM", "E[X + Y] = E[X] + E[Y] holds", ["always", "only if X and Y are independent", "only for discrete variables", "never"], "A", "Linearity of expectation.", "Expectation"],
        ["HARD", "Independent X and Y have variances 2 and 3. Var(X − Y) is", ["5", "1", "−1", "6"], "A", "Variances add.", "Variance"],
        ["HARD", "X has pdf f(x) = 2x on [0, 1]. P(X < 0.5) is", ["0.25", "0.5", "0.75", "0.125"], "A", "x² at 0.5.", "Continuous"],
      ],
    },
    "Uniform, normal, exponential, Poisson and binomial distributions": {
      lesson: [
        { id: "table", type: "table", caption: "Distributions", headers: ["Distribution", "Mean", "Variance"], rows: [["Uniform (a, b)", "(a + b)/2", "(b − a)²/12"], ["Exponential (λ)", "1/λ", "1/λ²"], ["Poisson (λ)", "λ", "λ"], ["Binomial (n, p)", "np", "np(1 − p)"], ["Normal (μ, σ²)", "μ", "σ²"]] },
        { id: "exp", type: "text", heading: "Exponential", body: "P(X > t) = e^(−λt). It is the only continuous memoryless distribution: P(X > s + t | X > s) = P(X > t)." },
        { id: "ex", type: "example", title: "Worked example", question: "Exponential with λ = 0.5. Find P(X > 2).", steps: ["e^(−0.5 × 2) = e⁻¹."], answer: "≈ 0.368" },
      ],
      mcqs: [
        ["EASY", "The mean of an exponential distribution with rate λ is", ["1/λ", "λ", "λ²", "1/λ²"], "A", "Standard result.", "Exponential"],
        ["EASY", "The mean of a uniform distribution on (a, b) is", ["(a + b)/2", "(b − a)/2", "b − a", "(b − a)²/12"], "A", "Midpoint.", "Uniform"],
        ["MEDIUM", "For Poisson with λ = 3, P(X = 0) is about", ["0.050", "0.149", "0.224", "0.333"], "A", "e⁻³.", "Poisson"],
        ["MEDIUM", "For a binomial with n = 5 and p = 0.5, P(X = 5) is", ["1/32", "1/5", "5/32", "1/2"], "A", "0.5⁵.", "Binomial"],
        ["HARD", "Which continuous distribution is memoryless?", ["Exponential", "Normal", "Uniform", "Binomial"], "A", "Its tail is e^(−λt).", "Exponential"],
        ["HARD", "For an exponential with λ = 0.5, P(X > 2) is about", ["0.368", "0.135", "0.5", "0.632"], "A", "e⁻¹.", "Exponential"],
      ],
    },
    "Mean, median, mode and standard deviation": {
      lesson: [
        { id: "defs", type: "table", caption: "Measures", headers: ["Measure", "How"], rows: [["Mean", "Sum / count"], ["Median", "Middle value after sorting"], ["Mode", "Most frequent value"], ["Standard deviation", "√(mean of squared deviations)"]] },
        { id: "shift", type: "text", heading: "Effect of transformations", body: "Adding a constant shifts the mean, median and mode but leaves the SD unchanged. Multiplying by k multiplies the SD by |k| and the variance by k²." },
        { id: "ex", type: "example", title: "Worked example", question: "Population SD of 2, 4, 4, 4, 5, 5, 7, 9.", steps: ["Mean = 40/8 = 5.", "Squared deviations: 9, 1, 1, 1, 0, 0, 4, 16 → 32.", "Variance = 4."], answer: "2" },
      ],
      mcqs: [
        ["EASY", "The mean of 2, 4, 6 and 8 is", ["5", "4", "6", "20"], "A", "20/4.", "Mean"],
        ["EASY", "The median of 1, 3, 3, 6, 7, 8, 9 is", ["6", "3", "7", "5.3"], "A", "Fourth of seven values.", "Median"],
        ["MEDIUM", "The population SD of 2, 4, 4, 4, 5, 5, 7, 9 is", ["2", "4", "1.5", "2.5"], "A", "Variance 32/8 = 4.", "Standard deviation"],
        ["MEDIUM", "The mode of 1, 2, 2, 3, 3, 3 is", ["3", "2", "2.33", "1"], "A", "Appears most often.", "Mode"],
        ["HARD", "Adding 10 to every value", ["leaves the SD unchanged and adds 10 to the mean", "adds 10 to the SD", "multiplies the SD by 10", "leaves the mean unchanged"], "A", "Shift doesn't change spread.", "Transformations"],
        ["HARD", "Doubling every value multiplies the variance by", ["4", "2", "1", "8"], "A", "k².", "Transformations"],
      ],
    },
    "Conditional probability and Bayes theorem": {
      lesson: [
        { id: "cond", type: "formula", label: "Conditional probability", expression: "P(A | B) = P(A ∩ B) / P(B)", note: "A and B are independent when P(A | B) = P(A)." },
        { id: "bayes", type: "formula", label: "Bayes' theorem", expression: "P(B | A) = P(A | B) P(B) / P(A),  P(A) = Σ P(A | Bᵢ) P(Bᵢ)" },
        { id: "ex", type: "example", title: "Medical test", question: "1% have a disease. The test detects 99% of cases and gives 5% false positives. P(disease | positive)?", steps: ["P(+) = 0.99 × 0.01 + 0.05 × 0.99 = 0.0099 + 0.0495 = 0.0594.", "P(D | +) = 0.0099 / 0.0594."], answer: "≈ 0.167" },
        { id: "trap", type: "callout", variant: "trap", body: "A rare condition makes most positives false even for a good test. Always include the base rate." },
      ],
      mcqs: [
        ["EASY", "P(A | B) is", ["P(A ∩ B)/P(B)", "P(A ∩ B)/P(A)", "P(A)P(B)", "P(A) + P(B)"], "A", "Definition.", "Conditional"],
        ["EASY", "If A and B are independent, P(A | B) equals", ["P(A)", "P(B)", "P(A)P(B)", "1"], "A", "B gives no information about A.", "Independence"],
        ["MEDIUM", "Two dice show a sum of 8. The probability that both are even is", ["3/5", "1/2", "2/5", "1/3"], "A", "(2,6), (4,4), (6,2) out of 5 outcomes.", "Conditional"],
        ["MEDIUM", "The probability of at least one 6 in two dice rolls is", ["11/36", "1/3", "1/6", "25/36"], "A", "1 − 25/36.", "Complements"],
        ["HARD", "1% have a disease; the test has 99% sensitivity and 5% false positives. P(disease | positive) is about", ["0.17", "0.99", "0.5", "0.05"], "A", "0.0099/0.0594.", "Bayes"],
        ["HARD", "A family has two children and at least one is a boy. The probability that both are boys is", ["1/3", "1/2", "1/4", "2/3"], "A", "BB out of BB, BG, GB.", "Conditional"],
      ],
    },
  },
};
