// MA · Algebra and Functional Analysis topics: lessons and practice MCQs (original content). Keyed by subject, then
// topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const MA_ALGEBRA: Record<string, Record<string, TopicContent>> = {
  Algebra: {
    "Groups, subgroups and Lagrange's theorem": {
      lesson: [
        { id: "def", type: "text", heading: "Groups and subgroups", body: "A group is a set with an associative operation, an identity and inverses. A non-empty subset H is a subgroup iff ab⁻¹ ∈ H for all a, b ∈ H (finite case: closure suffices)." },
        { id: "lag", type: "formula", label: "Lagrange's theorem", expression: "for finite G and subgroup H: |H| divides |G|;  index [G : H] = |G|/|H|;  the order of every element divides |G|" },
        { id: "cons", type: "callout", variant: "tip", body: "A group of prime order is cyclic. The converse of Lagrange fails: A₄ (order 12) has no subgroup of order 6. In a cyclic group, the number of elements of order d is φ(d)." },
      ],
      mcqs: [
        ["EASY", "By Lagrange's theorem, the order of a subgroup", ["divides the order of the group", "equals the group order", "is always prime", "exceeds the group order"], "A", "Cosets partition G.", "Lagrange"],
        ["EASY", "A group of order 7 is", ["cyclic", "non-abelian", "trivial", "of exponent 49"], "A", "Prime order.", "Consequences"],
        ["MEDIUM", "The possible orders of subgroups of S₃ are", ["1, 2, 3 and 6", "1, 2, 4 and 6", "1 and 6 only", "1, 3 and 6 only"], "A", "Divisors of 6 (all occur).", "Lagrange"],
        ["MEDIUM", "The index of a subgroup of order 4 in a group of order 24 is", ["6", "4", "20", "96"], "A", "24/4.", "Index"],
        ["HARD", "The number of elements of order 3 in ℤ₁₂ is", ["2", "3", "4", "1"], "A", "φ(3).", "Cyclic groups"],
        ["HARD", "The classic counterexample to the converse of Lagrange's theorem is", ["A₄ having no subgroup of order 6", "S₃ having no subgroup of order 2", "ℤ₆ having no subgroup of order 3", "ℤ₄ being cyclic"], "A", "Order 12.", "Lagrange"],
      ],
    },
    "Normal subgroups, quotient groups and homomorphisms": {
      lesson: [
        { id: "norm", type: "text", heading: "Normal subgroups and quotients", body: "N is normal (N ⊴ G) if gNg⁻¹ = N for all g. Then the cosets form the quotient group G/N of order |G|/|N|. Every subgroup of index 2 is normal; every subgroup of an abelian group is normal." },
        { id: "iso", type: "formula", label: "First isomorphism theorem", expression: "for a homomorphism φ: G → H, ker φ ⊴ G and G/ker φ ≅ im φ" },
        { id: "ex", type: "table", caption: "Examples", headers: ["Map", "Kernel"], rows: [["det: GLₙ(ℝ) → ℝ*", "SLₙ(ℝ)"], ["sign: Sₙ → {±1}", "Aₙ"], ["ℤ → ℤₙ (reduction)", "nℤ"]] },
      ],
      mcqs: [
        ["EASY", "The kernel of a group homomorphism is always", ["a normal subgroup", "the whole group", "trivial", "non-normal"], "A", "Conjugation invariant.", "Kernels"],
        ["EASY", "Aₙ is normal in Sₙ because it has index", ["2", "n", "n!", "1"], "A", "Index 2.", "Normality"],
        ["MEDIUM", "The kernel of det: GLₙ(ℝ) → ℝ* is", ["SLₙ(ℝ)", "the orthogonal group", "scalar matrices", "{I}"], "A", "Determinant 1.", "Examples"],
        ["MEDIUM", "The order of ℤ₁₂/⟨4⟩ is", ["4", "3", "12", "8"], "A", "⟨4⟩ has order 3.", "Quotients"],
        ["HARD", "The number of homomorphisms from ℤ₆ to ℤ₄ is", ["2", "4", "6", "1"], "A", "gcd(6, 4).", "Homomorphisms"],
        ["HARD", "By the first isomorphism theorem, ℤ/nℤ is isomorphic to", ["ℤₙ", "ℤ", "nℤ", "the trivial group"], "A", "Reduction map.", "Isomorphism theorem"],
      ],
    },
    "Cyclic and permutation groups": {
      lesson: [
        { id: "cyc", type: "text", heading: "Cyclic groups", body: "Every cyclic group is ℤ or ℤₙ. ℤₙ has φ(n) generators and exactly one subgroup of each order d dividing n. Subgroups of cyclic groups are cyclic." },
        { id: "perm", type: "text", heading: "Permutation groups", body: "Every permutation is a product of disjoint cycles; its order is the lcm of the cycle lengths. It is even or odd according to the parity of transpositions; an r-cycle has sign (−1)^(r−1). Aₙ has order n!/2. Cayley's theorem: every group embeds in a symmetric group." },
      ],
      mcqs: [
        ["EASY", "The number of generators of ℤ₁₂ is", ["4", "12", "6", "2"], "A", "φ(12).", "Cyclic"],
        ["EASY", "Every subgroup of a cyclic group is", ["cyclic", "non-abelian", "normal only if finite", "trivial"], "A", "Theorem.", "Cyclic"],
        ["MEDIUM", "The order of the permutation (1 2 3)(4 5) is", ["6", "5", "3", "2"], "A", "lcm(3, 2).", "Permutations"],
        ["MEDIUM", "A 4-cycle is", ["odd", "even", "neither", "the identity"], "A", "Three transpositions.", "Permutations"],
        ["HARD", "The number of subgroups of ℤ₁₂ is", ["6", "4", "12", "3"], "A", "One per divisor.", "Cyclic"],
        ["HARD", "The number of 3-cycles in S₄ is", ["8", "4", "6", "12"], "A", "C(4, 3) × 2.", "Permutations"],
      ],
    },
    "Group actions and Sylow theorems": {
      lesson: [
        { id: "act", type: "formula", label: "Group actions", expression: "orbit–stabiliser: |Orb(x)| = |G|/|Stab(x)|;  Burnside: number of orbits = (1/|G|) Σ_g |Fix(g)|" },
        { id: "syl", type: "text", heading: "Sylow theorems", body: "If |G| = pᵏm with p ∤ m, Sylow p-subgroups (order pᵏ) exist, are all conjugate, and their number n_p satisfies n_p ≡ 1 (mod p) and n_p | m. If n_p = 1 the Sylow subgroup is normal. Consequence: every group of order pq with p < q and p ∤ (q − 1) is cyclic (e.g. orders 15, 35)." },
      ],
      mcqs: [
        ["EASY", "The orbit–stabiliser theorem states |Orb(x)| equals", ["|G|/|Stab(x)|", "|G|·|Stab(x)|", "|Stab(x)|", "|G| − |Stab(x)|"], "A", "Coset counting.", "Actions"],
        ["EASY", "Sylow p-subgroups of a finite group are all", ["conjugate", "trivial", "normal always", "of order p"], "A", "Second Sylow theorem.", "Sylow"],
        ["MEDIUM", "A group of order 15 is", ["cyclic", "non-abelian", "simple", "isomorphic to S₃ × ℤ₅"], "A", "n₃ = n₅ = 1.", "Sylow"],
        ["MEDIUM", "In a group of order 12, the possible numbers of Sylow 3-subgroups are", ["1 or 4", "1 or 3", "2 or 4", "1 or 12"], "A", "≡ 1 mod 3, divides 4.", "Sylow"],
        ["HARD", "Necklaces of 3 beads in 2 colours, up to rotation, number", ["4", "8", "6", "2"], "A", "(8 + 2 + 2)/3.", "Burnside"],
        ["HARD", "A group of order 20 has a number of Sylow 5-subgroups equal to", ["1", "4", "5", "6"], "A", "Divides 4 and ≡ 1 mod 5.", "Sylow"],
      ],
    },
    "Finite abelian groups": {
      lesson: [
        { id: "th", type: "text", heading: "Fundamental theorem", body: "Every finite abelian group is a direct product of cyclic groups of prime-power order (elementary divisors), or equivalently ℤ_{d₁} × … × ℤ_{d_k} with d₁ | d₂ | … (invariant factors)." },
        { id: "count", type: "formula", label: "Counting", expression: "number of abelian groups of order p₁^a₁ ⋯ p_r^a_r = p(a₁) ⋯ p(a_r)  (p = partition function);  ℤ_m × ℤ_n ≅ ℤ_mn ⇔ gcd(m, n) = 1" },
      ],
      mcqs: [
        ["EASY", "ℤ₂ × ℤ₃ is isomorphic to", ["ℤ₆", "ℤ₂ × ℤ₂", "S₃", "ℤ₅"], "A", "Coprime orders.", "Products"],
        ["EASY", "ℤ₂ × ℤ₂ is", ["not cyclic", "cyclic", "of order 2", "non-abelian"], "A", "No element of order 4.", "Products"],
        ["MEDIUM", "The number of abelian groups of order 8 up to isomorphism is", ["3", "2", "5", "1"], "A", "Partitions of 3.", "Counting"],
        ["MEDIUM", "The number of abelian groups of order 16 is", ["5", "4", "3", "16"], "A", "Partitions of 4.", "Counting"],
        ["HARD", "The number of abelian groups of order 72 = 2³·3² is", ["6", "5", "3", "9"], "A", "p(3) × p(2) = 3 × 2.", "Counting"],
        ["HARD", "ℤ₄ × ℤ₆ has invariant-factor form", ["ℤ₂ × ℤ₁₂", "ℤ₂₄", "ℤ₄ × ℤ₆ only", "ℤ₃ × ℤ₈"], "A", "ℤ₄ × ℤ₂ × ℤ₃.", "Decomposition"],
      ],
    },
    "Rings, ideals and quotient rings": {
      lesson: [
        { id: "def", type: "text", heading: "Rings", body: "A ring has addition (abelian group) and associative multiplication distributing over it. An integral domain is a commutative ring with 1 and no zero divisors; a field is one in which every non-zero element is a unit. Every finite integral domain is a field." },
        { id: "id", type: "text", heading: "Ideals and quotients", body: "An ideal I absorbs multiplication by ring elements; R/I is then a ring. Ideals of ℤ are nℤ; ideals of ℤₙ correspond to divisors of n. ℝ[x]/(x² + 1) ≅ ℂ." },
        { id: "zn", type: "formula", label: "ℤₙ", expression: "units of ℤₙ: φ(n) of them;  ℤₙ is a field ⇔ n is prime;  non-zero non-units are zero divisors" },
      ],
      mcqs: [
        ["EASY", "ℤₙ is a field exactly when n is", ["prime", "even", "a perfect square", "odd"], "A", "Inverses exist.", "ℤₙ"],
        ["EASY", "Every finite integral domain is", ["a field", "not commutative", "infinite", "ℤ"], "A", "Multiplication is injective.", "Rings"],
        ["MEDIUM", "The number of units in ℤ₁₂ is", ["4", "6", "11", "2"], "A", "φ(12).", "ℤₙ"],
        ["MEDIUM", "ℝ[x]/(x² + 1) is isomorphic to", ["ℂ", "ℝ", "ℝ × ℝ", "ℤ"], "A", "x ↦ i.", "Quotients"],
        ["HARD", "The number of non-zero zero divisors in ℤ₁₂ is", ["7", "4", "8", "6"], "A", "2, 3, 4, 6, 8, 9, 10.", "ℤₙ"],
        ["HARD", "The number of ideals of ℤ₁₂ is", ["6", "12", "4", "2"], "A", "Divisors of 12.", "Ideals"],
      ],
    },
    "Prime and maximal ideals": {
      lesson: [
        { id: "def", type: "formula", label: "Characterisations (commutative ring with 1)", expression: "P prime ⇔ R/P is an integral domain;  M maximal ⇔ R/M is a field;  every maximal ideal is prime" },
        { id: "ex", type: "table", caption: "Examples", headers: ["Ideal", "Status"], rows: [["(p) in ℤ, p prime", "Maximal"], ["(0) in ℤ", "Prime, not maximal"], ["(x) in ℤ[x]", "Prime, not maximal (ℤ[x]/(x) ≅ ℤ)"], ["(2, x) in ℤ[x]", "Maximal (quotient ≅ ℤ₂)"], ["(x) in F[x]", "Maximal (quotient ≅ F)"]] },
        { id: "pid", type: "callout", variant: "note", body: "In a principal ideal domain, every non-zero prime ideal is maximal." },
      ],
      mcqs: [
        ["EASY", "An ideal M is maximal iff R/M is", ["a field", "an integral domain only", "zero", "infinite"], "A", "Characterisation.", "Maximal"],
        ["EASY", "In a commutative ring with 1, every maximal ideal is", ["prime", "zero", "principal", "the whole ring"], "A", "Fields are domains.", "Relations"],
        ["MEDIUM", "In ℤ, the ideal (0) is", ["prime but not maximal", "maximal", "neither", "the whole ring"], "A", "ℤ is a domain, not a field.", "Examples"],
        ["MEDIUM", "In ℤ[x], the ideal (x) is", ["prime but not maximal", "maximal", "not prime", "the zero ideal"], "A", "Quotient ℤ.", "Examples"],
        ["HARD", "The maximal ideals of ℤ₁₂ are", ["(2) and (3)", "(2), (3) and (4)", "(6) only", "(0)"], "A", "Primes dividing 12.", "ℤₙ"],
        ["HARD", "ℤ[x]/(2, x) is isomorphic to", ["ℤ₂", "ℤ", "ℤ[x]", "ℚ"], "A", "Hence (2, x) is maximal.", "Examples"],
      ],
    },
    "UFDs, PIDs and Euclidean domains": {
      lesson: [
        { id: "inc", type: "formula", label: "Hierarchy", expression: "Euclidean domain ⊂ PID ⊂ UFD ⊂ integral domain (all inclusions strict)" },
        { id: "ex", type: "table", caption: "Examples", headers: ["Ring", "Status"], rows: [["ℤ, F[x], ℤ[i]", "Euclidean (norm a² + b² for ℤ[i])"], ["ℤ[(1 + √−19)/2]", "PID but not Euclidean"], ["ℤ[x], F[x, y]", "UFD but not PID ((2, x) not principal)"], ["ℤ[√−5]", "Not a UFD: 6 = 2·3 = (1 + √−5)(1 − √−5)"]] },
        { id: "euc", type: "text", heading: "Euclidean algorithm", body: "Repeated division with remainder gives gcds and Bézout coefficients; in a PID, gcd(a, b) generates the ideal (a, b)." },
      ],
      mcqs: [
        ["EASY", "ℤ[x] is", ["a UFD but not a PID", "a PID", "a Euclidean domain", "not a domain"], "A", "(2, x) non-principal.", "Examples"],
        ["EASY", "Every Euclidean domain is", ["a PID", "a field", "finite", "not a UFD"], "A", "Hierarchy.", "Hierarchy"],
        ["MEDIUM", "ℤ[√−5] fails to be a UFD because", ["6 factorises in two inequivalent ways", "it has zero divisors", "it is a field", "it is not commutative"], "A", "2·3 vs (1 ± √−5).", "Examples"],
        ["MEDIUM", "gcd(252, 198) is", ["18", "6", "9", "36"], "A", "Euclid's algorithm.", "Euclid"],
        ["HARD", "The norm of 3 + 4i in ℤ[i] is", ["25", "5", "7", "12"], "A", "a² + b².", "Gaussian integers"],
        ["HARD", "A ring that is a PID but not Euclidean is", ["ℤ[(1 + √−19)/2]", "ℤ", "ℚ[x]", "ℤ[i]"], "A", "Classic example.", "Examples"],
      ],
    },
    "Polynomial rings and Eisenstein's criterion": {
      lesson: [
        { id: "irr", type: "text", heading: "Irreducibility", body: "Over a field, a polynomial of degree 2 or 3 is irreducible iff it has no root. The rational root test lists candidates p/q. Gauss's lemma: a primitive integer polynomial irreducible over ℤ is irreducible over ℚ." },
        { id: "eis", type: "formula", label: "Eisenstein's criterion", expression: "f = aₙxⁿ + … + a₀ ∈ ℤ[x] is irreducible over ℚ if a prime p divides a₀, …, aₙ₋₁, p ∤ aₙ and p² ∤ a₀" },
        { id: "fin", type: "formula", label: "Over finite fields", expression: "number of monic irreducible quadratics over 𝔽_q = (q² − q)/2" },
      ],
      mcqs: [
        ["EASY", "x² + 1 is irreducible over", ["ℝ", "ℂ", "ℤ₂", "every field"], "A", "No real roots.", "Irreducibility"],
        ["EASY", "A cubic over a field is irreducible iff it has", ["no root in the field", "three roots", "a repeated root", "degree 2 factors only"], "A", "Linear factor test.", "Irreducibility"],
        ["MEDIUM", "Over ℤ₂, x² + 1 factors as", ["(x + 1)²", "x(x + 1)", "irreducible", "(x + 1)(x − 1) with distinct factors"], "A", "1 + 1 = 0.", "Finite fields"],
        ["MEDIUM", "Eisenstein with p = 5 shows irreducible over ℚ the polynomial", ["x⁴ + 10x + 5", "x⁴ + 10x + 25", "x² + 5x + 6", "5x³ + 10"], "A", "5 | 10, 5; 25 ∤ 5.", "Eisenstein"],
        ["HARD", "The number of monic irreducible quadratics over ℤ₃ is", ["3", "6", "9", "2"], "A", "(9 − 3)/2.", "Finite fields"],
        ["HARD", "x³ + x + 1 over ℤ₂ is", ["irreducible", "(x + 1)³", "x(x² + 1)", "reducible with root 1"], "A", "f(0) = f(1) = 1.", "Finite fields"],
      ],
    },
    "Fields and finite fields": {
      lesson: [
        { id: "char", type: "text", heading: "Characteristic", body: "Every field has characteristic 0 or a prime p; its prime subfield is ℚ or 𝔽_p." },
        { id: "fin", type: "formula", label: "Finite fields", expression: "|F| = pⁿ;  GF(pⁿ) is unique up to isomorphism;  F* is cyclic of order pⁿ − 1 (φ(pⁿ − 1) generators);  GF(pᵐ) ⊂ GF(pⁿ) ⇔ m | n" },
        { id: "frob", type: "callout", variant: "note", body: "The Frobenius map x ↦ xᵖ is an automorphism of GF(pⁿ) generating its Galois group over 𝔽_p (cyclic of order n)." },
      ],
      mcqs: [
        ["EASY", "The order of a finite field is always", ["a prime power", "prime", "even", "a perfect square"], "A", "Vector space over 𝔽_p.", "Finite fields"],
        ["EASY", "The multiplicative group of a finite field is", ["cyclic", "trivial", "non-abelian", "of prime order always"], "A", "Theorem.", "Finite fields"],
        ["MEDIUM", "The subfields of GF(16) have orders", ["2, 4 and 16", "2, 8 and 16", "2 and 16 only", "4 and 16 only"], "A", "Divisors of 4.", "Subfields"],
        ["MEDIUM", "The subfields of GF(8) have orders", ["2 and 8", "2, 4 and 8", "4 and 8", "8 only"], "A", "Divisors of 3.", "Subfields"],
        ["HARD", "The number of generators of the multiplicative group of GF(16) is", ["8", "15", "4", "16"], "A", "φ(15).", "Primitive elements"],
        ["HARD", "The Galois group of GF(pⁿ) over 𝔽_p is", ["cyclic of order n", "trivial", "Sₙ", "of order pⁿ"], "A", "Generated by Frobenius.", "Frobenius"],
      ],
    },
    "Field extensions and algebraic closure": {
      lesson: [
        { id: "deg", type: "formula", label: "Degrees", expression: "[K : F] = dim_F K;  tower law [L : F] = [L : K][K : F];  [F(α) : F] = degree of the minimal polynomial of α" },
        { id: "alg", type: "text", heading: "Algebraic and transcendental", body: "α is algebraic over F if it is a root of a non-zero polynomial over F; π and e are transcendental over ℚ. A field is algebraically closed if every non-constant polynomial has a root (ℂ). Every field has an algebraic closure." },
        { id: "con", type: "callout", variant: "note", body: "Constructible lengths lie in towers of degree-2 extensions, so cube doubling (∛2, degree 3) and general angle trisection are impossible with straightedge and compass." },
      ],
      mcqs: [
        ["EASY", "[ℚ(√2) : ℚ] equals", ["2", "1", "4", "∞"], "A", "Minimal polynomial x² − 2.", "Degrees"],
        ["EASY", "ℂ is", ["algebraically closed", "a finite field", "of characteristic 2", "not a field"], "A", "Fundamental theorem of algebra.", "Algebraic closure"],
        ["MEDIUM", "[ℚ(∛2) : ℚ] equals", ["3", "2", "6", "9"], "A", "x³ − 2 irreducible.", "Degrees"],
        ["MEDIUM", "[ℚ(√2, √3) : ℚ] equals", ["4", "2", "6", "3"], "A", "Tower law.", "Degrees"],
        ["HARD", "The splitting field of x³ − 2 over ℚ has degree", ["6", "3", "9", "2"], "A", "ℚ(∛2, ω).", "Splitting fields"],
        ["HARD", "Doubling the cube is impossible because ∛2 has degree", ["3, not a power of 2", "2", "infinite", "1"], "A", "Constructibility.", "Applications"],
      ],
    },
  },

  "Functional Analysis": {
    "Normed linear spaces and Banach spaces": {
      lesson: [
        { id: "def", type: "text", heading: "Definitions", body: "A norm satisfies ‖x‖ ≥ 0 (= 0 only for x = 0), ‖αx‖ = |α|‖x‖ and the triangle inequality. A Banach space is a complete normed space. ℓᵖ, Lᵖ and C[a, b] with the sup norm are Banach; C[a, b] with the L¹ norm is not complete." },
        { id: "fd", type: "text", heading: "Finite and infinite dimensions", body: "In finite dimensions all norms are equivalent and the space is complete. The closed unit ball is compact iff the space is finite-dimensional (Riesz's lemma). A normed space is complete iff every absolutely convergent series converges." },
        { id: "f", type: "formula", label: "ℝⁿ norms", expression: "‖x‖₁ = Σ|xᵢ|;  ‖x‖₂ = √(Σxᵢ²);  ‖x‖_∞ = max|xᵢ|" },
      ],
      mcqs: [
        ["EASY", "A Banach space is a", ["complete normed space", "finite-dimensional space", "space with an inner product only", "compact space"], "A", "Definition.", "Definitions"],
        ["EASY", "In a finite-dimensional space, all norms are", ["equivalent", "different topologies", "incomplete", "unbounded"], "A", "Theorem.", "Finite dimensions"],
        ["MEDIUM", "C[0, 1] with the L¹ norm is", ["not complete", "a Banach space", "finite-dimensional", "a Hilbert space"], "A", "Cauchy sequences converge to discontinuous limits.", "Examples"],
        ["MEDIUM", "The closed unit ball of a normed space is compact iff the space is", ["finite-dimensional", "complete", "separable", "reflexive"], "A", "Riesz's lemma.", "Compactness"],
        ["HARD", "For x = (3, −4), the norms ‖x‖₁, ‖x‖₂, ‖x‖_∞ are", ["7, 5, 4", "5, 7, 4", "7, 4, 5", "4, 5, 7"], "A", "Definitions.", "Norms"],
        ["HARD", "A normed space is complete iff", ["every absolutely convergent series converges", "every bounded sequence converges", "it is finite-dimensional", "its dual is trivial"], "A", "Series criterion.", "Completeness"],
      ],
    },
    "Bounded and compact linear operators": {
      lesson: [
        { id: "bdd", type: "formula", label: "Bounded operators", expression: "T bounded ⇔ continuous;  ‖T‖ = sup_{x≠0} ‖Tx‖/‖x‖;  matrix 2-norm = largest singular value; ∞-norm = maximum absolute row sum" },
        { id: "cpt", type: "text", heading: "Compact operators", body: "T is compact if it maps bounded sets to relatively compact sets. Norm limits of finite-rank operators are compact (e.g. the diagonal operator with entries 1/n on ℓ²). The identity on an infinite-dimensional space is not compact. Non-zero spectral values of a compact operator are eigenvalues accumulating only at 0." },
        { id: "unb", type: "callout", variant: "note", body: "Differentiation on C¹[0, 1] with the sup norm is unbounded: sin(nx) has norm 1 but derivative norm n." },
      ],
      mcqs: [
        ["EASY", "A linear operator between normed spaces is bounded iff it is", ["continuous", "compact", "invertible", "finite-rank"], "A", "Equivalence.", "Bounded"],
        ["EASY", "The identity operator on an infinite-dimensional Banach space is", ["not compact", "compact", "unbounded", "zero"], "A", "Unit ball not compact.", "Compact"],
        ["MEDIUM", "The diagonal operator with entries 1/n on ℓ² is", ["compact", "not bounded", "the identity", "non-linear"], "A", "Limit of finite rank.", "Compact"],
        ["MEDIUM", "Differentiation from C¹[0, 1] (sup norm) to C[0, 1] is", ["unbounded", "bounded with norm 1", "compact", "zero"], "A", "sin nx example.", "Unbounded"],
        ["HARD", "The 2-norm of the matrix diag(2, 3) is", ["3", "2", "5", "6"], "A", "Largest singular value.", "Operator norm"],
        ["HARD", "The ∞-norm of [[1, 1], [0, 1]] is", ["2", "1", "√2", "3"], "A", "Max row sum.", "Operator norm"],
      ],
    },
    "Dual spaces and the Hahn–Banach theorem": {
      lesson: [
        { id: "dual", type: "table", caption: "Duals", headers: ["Space", "Dual"], rows: [["ℓᵖ, 1 < p < ∞", "ℓ^q, 1/p + 1/q = 1"], ["ℓ¹", "ℓ^∞"], ["c₀", "ℓ¹"], ["Lᵖ, 1 < p < ∞", "L^q (reflexive)"]] },
        { id: "hb", type: "text", heading: "Hahn–Banach theorem", body: "A bounded linear functional on a subspace extends to the whole space with the same norm. Consequences: for x ≠ 0 there is f with ‖f‖ = 1 and f(x) = ‖x‖; the dual separates points; disjoint convex sets can be separated by hyperplanes (geometric form)." },
        { id: "f", type: "formula", label: "Functionals on ℝⁿ", expression: "the norm of x ↦ a·x is ‖a‖_q under ‖·‖_p (dual norms: 1 ↔ ∞, 2 ↔ 2)" },
      ],
      mcqs: [
        ["EASY", "The dual of ℓ¹ is", ["ℓ^∞", "ℓ¹", "c₀", "ℓ²"], "A", "Standard.", "Duals"],
        ["EASY", "The Hahn–Banach theorem extends bounded linear functionals", ["preserving the norm", "doubling the norm", "only in Hilbert spaces", "only in finite dimensions"], "A", "Statement.", "Hahn–Banach"],
        ["MEDIUM", "The dual of ℓ⁴ is", ["ℓ^(4/3)", "ℓ⁴", "ℓ^∞", "ℓ¹"], "A", "1/4 + 3/4 = 1.", "Duals"],
        ["MEDIUM", "The dual of c₀ is", ["ℓ¹", "ℓ^∞", "c₀", "ℓ²"], "A", "Standard.", "Duals"],
        ["HARD", "f(x) = x₁ + 2x₂ on (ℝ², ‖·‖_∞) has norm", ["3", "2", "√5", "1"], "A", "Dual is the 1-norm.", "Functional norms"],
        ["HARD", "The same functional on (ℝ², ‖·‖₁) has norm", ["2", "3", "√5", "1"], "A", "Dual is the ∞-norm.", "Functional norms"],
      ],
    },
    "Open mapping and closed graph theorems": {
      lesson: [
        { id: "om", type: "text", heading: "Open mapping theorem", body: "A bounded linear surjection between Banach spaces maps open sets to open sets. Corollary (bounded inverse theorem): a bounded linear bijection between Banach spaces has a bounded inverse. Hence two comparable complete norms on the same space are equivalent." },
        { id: "cg", type: "text", heading: "Closed graph theorem", body: "A linear map between Banach spaces whose graph is closed is bounded. Completeness of both spaces is essential: differentiation from C¹ (with the sup norm, not complete) to C has a closed graph but is unbounded." },
      ],
      mcqs: [
        ["EASY", "The open mapping theorem concerns bounded linear surjections between", ["Banach spaces", "arbitrary normed spaces", "finite sets", "Hilbert spaces only"], "A", "Hypothesis.", "Open mapping"],
        ["EASY", "A bounded linear bijection between Banach spaces has", ["a bounded inverse", "an unbounded inverse", "no inverse", "a compact inverse"], "A", "Bounded inverse theorem.", "Corollaries"],
        ["MEDIUM", "The closed graph theorem says a linear map between Banach spaces with closed graph is", ["bounded", "compact", "surjective", "zero"], "A", "Statement.", "Closed graph"],
        ["MEDIUM", "If ‖·‖₁ ≤ c‖·‖₂ and the space is complete under both, the norms are", ["equivalent", "unrelated", "equal", "not norms"], "A", "Bounded inverse.", "Corollaries"],
        ["HARD", "Differentiation with closed graph but unbounded shows the theorem needs", ["completeness of the domain", "linearity", "finite dimension", "an inner product"], "A", "C¹ with sup norm is not complete.", "Hypotheses"],
        ["HARD", "The proofs of these theorems rely on", ["the Baire category theorem", "Zorn's lemma only", "Liouville's theorem", "Gram–Schmidt"], "A", "Completeness.", "Proofs"],
      ],
    },
    "Uniform boundedness principle": {
      lesson: [
        { id: "st", type: "text", heading: "Statement (Banach–Steinhaus)", body: "If a family of bounded linear operators from a Banach space is bounded at each point (sup ‖T_αx‖ < ∞ for every x), then it is uniformly bounded: sup ‖T_α‖ < ∞." },
        { id: "cons", type: "table", caption: "Consequences", headers: ["Result", "Note"], rows: [["Pointwise limits of bounded operators are bounded", "‖T‖ ≤ liminf ‖Tₙ‖"], ["Weakly convergent sequences are bounded", "Apply to functionals"], ["Some continuous functions have divergent Fourier series", "Partial-sum operators unbounded in norm"]] },
        { id: "cx", type: "callout", variant: "note", body: "Completeness is essential: on finitely supported sequences, Tₙx = n xₙ is pointwise bounded but ‖Tₙ‖ = n." },
      ],
      mcqs: [
        ["EASY", "The uniform boundedness principle is also called the", ["Banach–Steinhaus theorem", "Hahn–Banach theorem", "Riesz theorem", "Arzelà theorem"], "A", "Name.", "Statement"],
        ["EASY", "It upgrades pointwise boundedness to", ["uniform (norm) boundedness", "compactness", "continuity of the inverse", "differentiability"], "A", "Statement.", "Statement"],
        ["MEDIUM", "A weakly convergent sequence in a normed space is", ["bounded", "norm convergent", "unbounded", "eventually constant"], "A", "Consequence.", "Consequences"],
        ["MEDIUM", "The pointwise limit of bounded operators on a Banach space is", ["bounded", "unbounded", "compact", "zero"], "A", "Consequence.", "Consequences"],
        ["HARD", "Tₙx = n xₙ on finitely supported sequences shows the principle needs", ["completeness", "an inner product", "separability", "reflexivity"], "A", "Space not Banach.", "Hypotheses"],
        ["HARD", "A classical consequence is the existence of a continuous function whose Fourier series", ["diverges at a point", "converges uniformly", "is finite", "is identically zero"], "A", "Du Bois-Reymond.", "Consequences"],
      ],
    },
    "Inner product and Hilbert spaces": {
      lesson: [
        { id: "def", type: "text", heading: "Inner products", body: "An inner product gives a norm ‖x‖ = √⟨x, x⟩ obeying Cauchy–Schwarz |⟨x, y⟩| ≤ ‖x‖‖y‖. A Hilbert space is a complete inner product space, e.g. ℓ² and L²." },
        { id: "pl", type: "formula", label: "Parallelogram law", expression: "‖x + y‖² + ‖x − y‖² = 2(‖x‖² + ‖y‖²);  a norm comes from an inner product iff this holds;  polarisation recovers ⟨x, y⟩" },
        { id: "note", type: "callout", variant: "note", body: "Among ℓᵖ spaces, only ℓ² satisfies the parallelogram law." },
      ],
      mcqs: [
        ["EASY", "A Hilbert space is a", ["complete inner product space", "normed space without completeness", "finite-dimensional space", "metric space with no norm"], "A", "Definition.", "Definitions"],
        ["EASY", "ℓ² is a", ["Hilbert space", "non-complete space", "space without a norm", "finite-dimensional space"], "A", "Standard example.", "Examples"],
        ["MEDIUM", "A norm comes from an inner product iff it satisfies the", ["parallelogram law", "triangle inequality", "Hölder inequality", "Minkowski inequality"], "A", "Jordan–von Neumann.", "Parallelogram law"],
        ["MEDIUM", "Among the ℓᵖ spaces, the only Hilbert space is", ["ℓ²", "ℓ¹", "ℓ^∞", "ℓ³"], "A", "Parallelogram law.", "Examples"],
        ["HARD", "With x = (1, 0), y = (0, 1) in the 1-norm, ‖x + y‖² + ‖x − y‖² equals", ["8, not 4, so no inner product", "4, matching", "2", "6"], "A", "4 + 4 vs 2(1 + 1).", "Parallelogram law"],
        ["HARD", "Cauchy–Schwarz holds with equality iff x and y are", ["linearly dependent", "orthogonal", "unit vectors", "non-zero"], "A", "Equality case.", "Cauchy–Schwarz"],
      ],
    },
    "Orthonormal bases and the projection theorem": {
      lesson: [
        { id: "onb", type: "formula", label: "Orthonormal systems", expression: "Bessel Σ|⟨x, eₙ⟩|² ≤ ‖x‖²;  for a complete orthonormal basis: x = Σ⟨x, eₙ⟩eₙ and Parseval Σ|⟨x, eₙ⟩|² = ‖x‖²" },
        { id: "proj", type: "text", heading: "Projection theorem", body: "For a closed subspace M of a Hilbert space H, every x has a unique nearest point Px ∈ M, x − Px ⊥ M, and H = M ⊕ M⊥. More generally, closed convex sets have unique nearest points. Every separable infinite-dimensional Hilbert space is isomorphic to ℓ²." },
        { id: "ex", type: "callout", variant: "note", body: "Parseval for the Fourier series of x on [−π, π] gives Σ 1/n² = π²/6." },
      ],
      mcqs: [
        ["EASY", "Bessel's inequality bounds Σ|⟨x, eₙ⟩|² by", ["‖x‖²", "‖x‖", "1", "0"], "A", "Statement.", "Bessel"],
        ["EASY", "For a closed subspace M of H, H equals", ["M ⊕ M⊥", "M only", "M⊥ only", "M ∩ M⊥"], "A", "Projection theorem.", "Projection"],
        ["MEDIUM", "Parseval's identity holds when the orthonormal set is", ["complete", "finite only", "empty", "non-orthogonal"], "A", "Basis.", "Parseval"],
        ["MEDIUM", "Every separable infinite-dimensional Hilbert space is isomorphic to", ["ℓ²", "ℓ¹", "C[0, 1]", "ℝ"], "A", "Countable ONB.", "Structure"],
        ["HARD", "Projecting x = (1, 2, 2) onto span{e₁, e₂} gives a distance from x of", ["2", "3", "√5", "1"], "A", "Residual (0, 0, 2).", "Projection"],
        ["HARD", "Parseval applied to the Fourier series of x on [−π, π] yields Σ 1/n² =", ["π²/6", "π²/8", "π/4", "π²/12"], "A", "Basel problem.", "Parseval"],
      ],
    },
    "Riesz representation theorem": {
      lesson: [
        { id: "st", type: "formula", label: "Riesz representation", expression: "every bounded linear functional f on a Hilbert space H has the form f(x) = ⟨x, y⟩ for a unique y ∈ H, with ‖f‖ = ‖y‖" },
        { id: "use", type: "text", heading: "Uses", body: "The theorem identifies H with its dual (conjugate-linearly), defines adjoint operators by ⟨Tx, y⟩ = ⟨x, T*y⟩ and underlies weak formulations of PDEs (Lax–Milgram)." },
      ],
      mcqs: [
        ["EASY", "The Riesz theorem represents bounded functionals on Hilbert space as", ["inner products with a fixed vector", "integrals of polynomials", "matrices", "derivatives"], "A", "Statement.", "Statement"],
        ["EASY", "The norm of the functional x ↦ ⟨x, y⟩ is", ["‖y‖", "‖y‖²", "1", "0"], "A", "Cauchy–Schwarz.", "Statement"],
        ["MEDIUM", "Adjoint operators on Hilbert spaces are defined using", ["the Riesz representation theorem", "the Baire theorem", "Liouville's theorem", "Eisenstein's criterion"], "A", "⟨Tx, y⟩ = ⟨x, T*y⟩.", "Uses"],
        ["MEDIUM", "The Lax–Milgram theorem generalising Riesz is used for", ["weak solutions of elliptic PDEs", "counting group orders", "finite fields", "power series"], "A", "Bilinear forms.", "Uses"],
        ["HARD", "On ℝ², f(x) = 3x₁ − 4x₂ has norm", ["5", "7", "1", "4"], "A", "‖(3, −4)‖₂.", "Examples"],
        ["HARD", "On L²[0, 1], f(g) = ∫₀¹ t g(t) dt has norm", ["1/√3", "1/2", "1/3", "1"], "A", "‖t‖₂.", "Examples"],
      ],
    },
    "Spectral theorem for compact self-adjoint operators": {
      lesson: [
        { id: "st", type: "text", heading: "Statement", body: "If T is compact and self-adjoint on a Hilbert space, its non-zero eigenvalues are real, have finite-dimensional eigenspaces and can accumulate only at 0. There is an orthonormal set of eigenvectors eₙ with Tx = Σλₙ⟨x, eₙ⟩eₙ, and ‖T‖ = max|λₙ|." },
        { id: "ex", type: "text", heading: "Example", body: "The integral operator with kernel K(s, t) = min(s, t) on L²[0, 1] is compact and self-adjoint with eigenvalues 1/((n − ½)²π²) and eigenfunctions √2 sin((n − ½)πt); its norm is 4/π² ≈ 0.405." },
      ],
      mcqs: [
        ["EASY", "Eigenvalues of a self-adjoint operator are", ["real", "purely imaginary", "zero only", "of modulus 1"], "A", "⟨Tx, x⟩ real.", "Properties"],
        ["EASY", "Non-zero eigenvalues of a compact operator can accumulate only at", ["0", "1", "∞", "−1"], "A", "Compactness.", "Properties"],
        ["MEDIUM", "Eigenvectors of a self-adjoint operator for different eigenvalues are", ["orthogonal", "parallel", "equal", "zero"], "A", "Symmetry.", "Properties"],
        ["MEDIUM", "For compact self-adjoint T, ‖T‖ equals", ["the largest |eigenvalue|", "the sum of eigenvalues", "the smallest eigenvalue", "1"], "A", "Spectral radius.", "Norm"],
        ["HARD", "The diagonal operator with entries 1/n on ℓ² has norm", ["1", "0", "π²/6", "∞"], "A", "Largest eigenvalue.", "Examples"],
        ["HARD", "The operator with kernel min(s, t) on L²[0, 1] has norm about", ["0.405", "1", "0.5", "0.101"], "A", "4/π².", "Examples"],
      ],
    },
  },
};
