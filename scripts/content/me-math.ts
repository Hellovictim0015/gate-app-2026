// ME · Engineering Mathematics: lessons and practice MCQs (original content).
// Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const ME_MATH: Record<string, Record<string, TopicContent>> = {
  "Linear Algebra": {
    "Matrix algebra": {
      lesson: [
        { id: "idea", type: "text", heading: "Rules you use every time", body: "An m × n matrix times an n × p matrix gives an m × p matrix; the inner sizes must match. Matrix multiplication is not commutative (AB ≠ BA in general), but it is associative. GATE questions mostly test transposes, determinants, inverses and rank." },
        { id: "rules", type: "table", caption: "Properties", headers: ["Property", "Result"], rows: [["(AB)ᵀ", "BᵀAᵀ"], ["(AB)⁻¹", "B⁻¹A⁻¹"], ["det(AB)", "det A · det B"], ["det(kA), A is n × n", "kⁿ det A"], ["det(Aᵀ)", "det A"], ["det(A⁻¹)", "1 / det A"]] },
        { id: "inv", type: "formula", label: "Inverse of a 2 × 2 matrix", expression: "[[a, b], [c, d]]⁻¹ = 1/(ad − bc) · [[d, −b], [−c, a]]", note: "Swap the diagonal, change the sign of the off-diagonal, divide by the determinant." },
        { id: "rank", type: "text", heading: "Rank", body: "Rank is the number of linearly independent rows (or columns), found by reducing to echelon form and counting non-zero rows. A square matrix is invertible exactly when its rank is full, i.e. its determinant is non-zero." },
        { id: "trap", type: "callout", variant: "trap", body: "det(2A) for a 3 × 3 matrix is 8 det A, not 2 det A: every one of the 3 rows gets multiplied by 2." },
      ],
      mcqs: [
        ["EASY", "If A is 3 × 2 and B is 2 × 4, the product AB is", ["2 × 2", "3 × 4", "4 × 3", "not defined"], "B", "Inner sizes (2 and 2) match; the result takes the outer sizes 3 × 4.", "Matrix multiplication"],
        ["EASY", "The determinant of [[2, 3], [1, 4]] is", ["5", "11", "−5", "8"], "A", "2 × 4 − 3 × 1 = 5.", "Determinants"],
        ["MEDIUM", "(AB)ᵀ equals", ["AᵀBᵀ", "BᵀAᵀ", "BA", "AB"], "B", "The transpose of a product reverses the order.", "Transpose"],
        ["MEDIUM", "A is a 3 × 3 matrix with det A = 4. det(2A) is", ["8", "16", "32", "64"], "C", "det(kA) = kⁿ det A = 2³ × 4 = 32.", "Determinants"],
        ["HARD", "The inverse of [[2, 1], [5, 3]] is", ["[[3, −1], [−5, 2]]", "[[3, 1], [5, 2]]", "[[−3, 1], [5, −2]]", "[[2, −1], [−5, 3]]"], "A", "det = 6 − 5 = 1. Swap the diagonal and negate the off-diagonal.", "Inverse"],
        ["HARD", "The rank of [[1, 2, 3], [2, 4, 6], [1, 1, 1]] is", ["1", "2", "3", "0"], "B", "Row 2 is twice row 1; row 3 is independent of row 1. Two independent rows.", "Rank"],
      ],
    },
    "Systems of linear equations": {
      lesson: [
        { id: "idea", type: "text", heading: "Consistency by rank", body: "Write the system as Ax = b and compare the rank of A with the rank of the augmented matrix [A | b]. For n unknowns: equal ranks r = n gives a unique solution; equal ranks r < n gives infinitely many with n − r free parameters; unequal ranks means no solution." },
        { id: "table", type: "table", caption: "Summary (n unknowns)", headers: ["Condition", "Solutions"], rows: [["rank A = rank [A|b] = n", "Unique"], ["rank A = rank [A|b] < n", "Infinitely many (n − r free)"], ["rank A < rank [A|b]", "None"], ["Ax = 0 with det A ≠ 0", "Only x = 0"], ["Ax = 0 with det A = 0", "Non-trivial solutions exist"]] },
        { id: "ex", type: "example", title: "Worked example", question: "For what k do x + 2y = 3 and 2x + ky = 6 have infinitely many solutions?", steps: ["Infinitely many solutions need the second equation to be a multiple of the first.", "2 × (x + 2y = 3) is 2x + 4y = 6.", "So k = 4."], answer: "k = 4" },
        { id: "tip", type: "callout", variant: "tip", body: "For 2 × 2 systems, compare ratios: a₁/a₂ ≠ b₁/b₂ → unique; a₁/a₂ = b₁/b₂ = c₁/c₂ → infinitely many; a₁/a₂ = b₁/b₂ ≠ c₁/c₂ → none." },
      ],
      mcqs: [
        ["EASY", "The system x + y = 2, 2x + 2y = 4 has", ["a unique solution", "no solution", "infinitely many solutions", "exactly two solutions"], "C", "The second equation is twice the first: the same line.", "Consistency"],
        ["EASY", "The system x + y = 2, x + y = 3 has", ["a unique solution", "no solution", "infinitely many solutions", "exactly one solution with x = y"], "B", "Parallel lines: the left sides are equal but the right sides differ.", "Consistency"],
        ["MEDIUM", "For what value of k do x + 2y = 3 and 2x + ky = 6 have infinitely many solutions?", ["2", "4", "6", "Any k"], "B", "k = 4 makes the second equation exactly twice the first.", "Consistency"],
        ["MEDIUM", "If det A ≠ 0, the homogeneous system Ax = 0 has", ["only the trivial solution", "infinitely many solutions", "no solution", "exactly two solutions"], "A", "A is invertible, so x = A⁻¹0 = 0.", "Homogeneous systems"],
        ["HARD", "A system in 4 unknowns has rank A = rank [A | b] = 2. The number of free parameters in its solution is", ["1", "2", "3", "4"], "B", "Free parameters = n − r = 4 − 2 = 2.", "Rank and solutions"],
        ["HARD", "Solve x + y + z = 6, x − y + z = 2, 2x + y − z = 1. The value of z is", ["1", "2", "3", "4"], "C", "Subtracting the first two gives y = 2, so x + z = 4 and 2x − z = −1. Then x = 1, z = 3.", "Solving systems"],
      ],
    },
    "Eigenvalues and eigenvectors": {
      lesson: [
        { id: "idea", type: "text", heading: "Directions a matrix only stretches", body: "λ is an eigenvalue of A and x ≠ 0 its eigenvector when Ax = λx. The eigenvalues are the roots of the characteristic equation det(A − λI) = 0." },
        { id: "props", type: "table", caption: "Properties to use instead of solving", headers: ["Property", "Result"], rows: [["Sum of eigenvalues", "Trace (sum of the diagonal)"], ["Product of eigenvalues", "det A"], ["Triangular or diagonal matrix", "Eigenvalues are the diagonal entries"], ["Eigenvalues of Aᵏ", "λᵏ"], ["Eigenvalues of A⁻¹", "1/λ"], ["Eigenvalues of A + cI", "λ + c"], ["Real symmetric matrix", "Real eigenvalues, orthogonal eigenvectors"]] },
        { id: "ex", type: "example", title: "2 × 2 shortcut", question: "Find the eigenvalues of [[4, 1], [2, 3]].", steps: ["Trace = 7, determinant = 12 − 2 = 10.", "λ² − 7λ + 10 = 0.", "λ = 2 or 5."], answer: "2 and 5" },
        { id: "trap", type: "callout", variant: "trap", body: "Eigenvectors are only defined up to a scalar multiple. If an option is a multiple of yours, it is the same eigenvector." },
      ],
      mcqs: [
        ["EASY", "The eigenvalues of [[2, 0], [0, 5]] are", ["2 and 5", "0 and 7", "2 and 0", "7 and 10"], "A", "For a diagonal matrix the eigenvalues are the diagonal entries.", "Diagonal matrices"],
        ["EASY", "The sum of the eigenvalues of a square matrix equals its", ["determinant", "trace", "rank", "largest entry"], "B", "Sum of eigenvalues = trace.", "Properties"],
        ["MEDIUM", "The eigenvalues of [[4, 1], [2, 3]] are", ["2 and 5", "1 and 6", "3 and 4", "−2 and −5"], "A", "λ² − 7λ + 10 = 0 gives 2 and 5.", "Characteristic equation"],
        ["MEDIUM", "The product of the eigenvalues of [[1, 2], [3, 4]] is", ["−2", "5", "10", "2"], "A", "Product of eigenvalues = det = 4 − 6 = −2.", "Properties"],
        ["HARD", "A 3 × 3 matrix A has eigenvalues 1, 2 and 3. The eigenvalues of A² + I are", ["2, 5, 10", "1, 4, 9", "2, 3, 4", "1, 5, 10"], "A", "λ² + 1 for each λ.", "Functions of a matrix"],
        ["HARD", "A has eigenvalues 2 and 4. The eigenvalues of A⁻¹ are", ["1/2 and 1/4", "−2 and −4", "2 and 4", "4 and 16"], "A", "The inverse has reciprocal eigenvalues.", "Properties"],
      ],
    },
  },

  Calculus: {
    "Limits, continuity and differentiability": {
      lesson: [
        { id: "idea", type: "text", heading: "Three levels of smoothness", body: "f is continuous at a when lim x→a f(x) = f(a): the left limit, right limit and value all agree. It is differentiable at a when the left and right derivatives agree too. Differentiable implies continuous, but not the other way round: |x| is continuous at 0 with a corner there." },
        { id: "limits", type: "table", caption: "Standard limits", headers: ["Limit", "Value"], rows: [["lim x→0 sin x / x", "1"], ["lim x→0 (1 − cos x) / x²", "1/2"], ["lim x→0 (eˣ − 1) / x", "1"], ["lim x→0 (1 + x)^(1/x)", "e"], ["lim x→∞ (1 + a/x)^x", "eᵃ"]] },
        { id: "ex", type: "example", title: "Making a piecewise function differentiable", question: "f(x) = x² for x ≤ 1 and ax + b for x > 1. Find a and b so f is differentiable at 1.", steps: ["Continuity at 1: 1 = a + b.", "Equal slopes at 1: 2x = 2 on the left, a on the right, so a = 2.", "Then b = −1."], answer: "a = 2, b = −1" },
        { id: "trap", type: "callout", variant: "trap", body: "Check both one-sided limits at a break point. A limit that differs from the left and the right does not exist." },
      ],
      mcqs: [
        ["EASY", "lim x→0 (sin x) / x equals", ["0", "1", "∞", "Does not exist"], "B", "A standard limit.", "Standard limits"],
        ["EASY", "lim x→2 (x² − 4) / (x − 2) equals", ["0", "2", "4", "Does not exist"], "C", "Factor: (x + 2)(x − 2)/(x − 2) = x + 2 → 4.", "Factorising"],
        ["MEDIUM", "lim x→0 (1 + x)^(1/x) equals", ["1", "e", "0", "∞"], "B", "A standard limit defining e.", "Standard limits"],
        ["MEDIUM", "At x = 0, f(x) = |x| is", ["continuous and differentiable", "continuous but not differentiable", "differentiable but not continuous", "neither"], "B", "No jump, but the slope changes from −1 to +1.", "Differentiability"],
        ["HARD", "lim x→∞ (1 + 3/x)^x equals", ["3", "e", "e³", "1"], "C", "(1 + a/x)^x → eᵃ.", "Standard limits"],
        ["HARD", "f(x) = x² for x ≤ 1 and ax + b for x > 1 is differentiable at x = 1 when (a, b) is", ["(2, −1)", "(1, 0)", "(2, 1)", "(−1, 2)"], "A", "Continuity: a + b = 1; equal slopes: a = 2.", "Differentiability"],
      ],
    },
    "Mean value theorems and indeterminate forms": {
      lesson: [
        { id: "rolle", type: "formula", label: "Rolle's theorem", expression: "f continuous on [a, b], differentiable on (a, b), f(a) = f(b) ⇒ f′(c) = 0 for some c in (a, b)" },
        { id: "lmvt", type: "formula", label: "Lagrange's mean value theorem", expression: "f′(c) = [f(b) − f(a)] / (b − a) for some c in (a, b)", note: "Some tangent is parallel to the chord." },
        { id: "lh", type: "text", heading: "L'Hôpital's rule", body: "For 0/0 or ∞/∞ forms, lim f/g = lim f′/g′, as long as the new limit exists. Other forms (0 × ∞, ∞ − ∞, 1^∞, 0⁰) are first rewritten as 0/0 or ∞/∞, often by taking logs." },
        { id: "ex", type: "example", title: "Worked example", question: "lim x→0 (x − sin x) / x³", steps: ["0/0, so differentiate: (1 − cos x) / 3x².", "Still 0/0: sin x / 6x.", "Still 0/0: cos x / 6 → 1/6."], answer: "1/6" },
        { id: "trap", type: "callout", variant: "trap", body: "L'Hôpital differentiates the numerator and denominator separately. It is not the quotient rule." },
      ],
      mcqs: [
        ["EASY", "Rolle's theorem requires, besides continuity and differentiability, that", ["f(a) = f(b)", "f′(a) = 0", "f(a) = 0", "f is increasing"], "A", "Equal end values guarantee a horizontal tangent inside.", "Rolle's theorem"],
        ["EASY", "lim x→0 (eˣ − 1) / x equals", ["0", "1", "e", "∞"], "B", "By L'Hôpital: eˣ / 1 → 1.", "L'Hôpital"],
        ["MEDIUM", "For f(x) = x² on [1, 3], the value of c given by the mean value theorem is", ["1.5", "2", "2.5", "3"], "B", "f′(c) = 2c = (9 − 1)/2 = 4, so c = 2.", "Mean value theorem"],
        ["MEDIUM", "lim x→0 (1 − cos x) / x² equals", ["0", "1/2", "1", "2"], "B", "L'Hôpital twice: sin x / 2x → cos x / 2 → 1/2.", "L'Hôpital"],
        ["HARD", "For f(x) = x² − 4x + 3 on [1, 3], Rolle's theorem gives c =", ["1.5", "2", "2.5", "3"], "B", "f(1) = f(3) = 0 and f′(c) = 2c − 4 = 0.", "Rolle's theorem"],
        ["HARD", "lim x→0 (x − sin x) / x³ equals", ["0", "1/6", "1/3", "1"], "B", "Three applications of L'Hôpital give cos x / 6 → 1/6.", "L'Hôpital"],
      ],
    },
    "Definite and improper integrals": {
      lesson: [
        { id: "ftc", type: "formula", label: "Fundamental theorem", expression: "∫ₐᵇ f(x) dx = F(b) − F(a), where F′ = f" },
        { id: "props", type: "table", caption: "Properties that save time", headers: ["Property", "Use"], rows: [["∫₋ₐᵃ f = 0 for odd f", "x³ cos x, sin x on symmetric limits"], ["∫₋ₐᵃ f = 2∫₀ᵃ f for even f", "x², cos x"], ["∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx", "Symmetric trigonometric integrals"]] },
        { id: "improper", type: "text", heading: "Improper integrals", body: "An infinite limit or an infinite integrand makes an integral improper: write it as a limit. ∫₁^∞ dx/xᵖ converges only for p > 1 (to 1/(p − 1)); ∫₀¹ dx/xᵖ converges only for p < 1." },
        { id: "ex", type: "example", title: "Worked example", question: "∫₀^∞ e^(−2x) dx", steps: ["Antiderivative: −e^(−2x)/2.", "At ∞ it is 0; at 0 it is −1/2.", "0 − (−1/2)."], answer: "1/2" },
        { id: "trap", type: "callout", variant: "trap", body: "∫₁^∞ dx/x diverges even though 1/x → 0. The integrand going to zero is not enough." },
      ],
      mcqs: [
        ["EASY", "∫₀¹ x² dx equals", ["1/2", "1/3", "1", "2/3"], "B", "x³/3 from 0 to 1.", "Definite integrals"],
        ["EASY", "∫₀^π sin x dx equals", ["0", "1", "2", "π"], "C", "−cos x from 0 to π: 1 − (−1) = 2.", "Definite integrals"],
        ["MEDIUM", "∫₁^∞ dx / x² equals", ["1", "1/2", "2", "Diverges"], "A", "−1/x from 1 to ∞: 0 − (−1) = 1.", "Improper integrals"],
        ["MEDIUM", "∫₀^∞ e^(−2x) dx equals", ["1/2", "1", "2", "Diverges"], "A", "−e^(−2x)/2 from 0 to ∞ gives 1/2.", "Improper integrals"],
        ["HARD", "∫₁^∞ dx / x", ["equals 1", "equals ln 2", "diverges", "equals 0"], "C", "ln x → ∞; p = 1 is not greater than 1.", "Convergence"],
        ["HARD", "∫₋₁¹ x³ cos x dx equals", ["0", "1", "2 sin 1", "cos 1"], "A", "x³ cos x is odd and the limits are symmetric.", "Odd and even functions"],
      ],
    },
    "Double and triple integrals": {
      lesson: [
        { id: "idea", type: "text", heading: "Integrate one variable at a time", body: "A double integral ∬ f dA is evaluated as an iterated integral: integrate the inner variable treating the other as a constant, then the outer. The limits describe the region; drawing it first avoids most mistakes." },
        { id: "uses", type: "table", caption: "What they compute", headers: ["Integral", "Gives"], rows: [["∬_R dA", "Area of R"], ["∭_V dV", "Volume of V"], ["∬_R f dA", "Volume under z = f over R"], ["Polar: dA = r dr dθ", "Circular regions"]] },
        { id: "ex", type: "example", title: "Changing the order", question: "Evaluate ∫₀¹ ∫₀ˣ y dy dx.", steps: ["Inner: ∫₀ˣ y dy = x²/2.", "Outer: ∫₀¹ x²/2 dx = 1/6."], answer: "1/6" },
        { id: "tip", type: "callout", variant: "tip", title: "Order of integration", body: "∫₀¹ ∫ₓ¹ f dy dx covers the triangle above y = x. Swapped, it is ∫₀¹ ∫₀ʸ f dx dy. Redraw the region; don't just swap limits." },
      ],
      mcqs: [
        ["EASY", "∫₀¹ ∫₀² dy dx equals", ["1", "2", "3", "1/2"], "B", "It is the area of a 1 × 2 rectangle.", "Area"],
        ["EASY", "∫₀¹ ∫₀¹ xy dx dy equals", ["1/4", "1/2", "1", "1/8"], "A", "(∫₀¹ x dx)(∫₀¹ y dy) = 1/2 × 1/2.", "Separable integrals"],
        ["MEDIUM", "The area of the region 0 ≤ y ≤ x, 0 ≤ x ≤ 1 is", ["1/2", "1", "1/3", "2"], "A", "∫₀¹ x dx = 1/2 (a right triangle).", "Area"],
        ["MEDIUM", "∫₀¹ ∫₀ˣ y dy dx equals", ["1/6", "1/3", "1/2", "1/4"], "A", "Inner gives x²/2; outer gives 1/6.", "Iterated integrals"],
        ["HARD", "∭ (x + y + z) dV over the unit cube [0, 1]³ equals", ["1/2", "1", "3/2", "3"], "C", "Each of x, y, z integrates to 1/2 over the cube.", "Triple integrals"],
        ["HARD", "With the order of integration reversed, ∫₀¹ ∫ₓ¹ f(x, y) dy dx becomes", ["∫₀¹ ∫₀ʸ f dx dy", "∫₀¹ ∫ᵧ¹ f dx dy", "∫₀¹ ∫₀¹ f dx dy", "∫₀ˣ ∫₀¹ f dx dy"], "A", "The region is 0 ≤ x ≤ y ≤ 1.", "Change of order"],
      ],
    },
    "Partial and total derivatives": {
      lesson: [
        { id: "idea", type: "text", heading: "Hold the others constant", body: "∂f/∂x is the derivative with respect to x with every other variable held fixed. For smooth functions the mixed partials are equal: f_xy = f_yx." },
        { id: "chain", type: "formula", label: "Total derivative (chain rule)", expression: "dz/dt = (∂z/∂x)(dx/dt) + (∂z/∂y)(dy/dt)" },
        { id: "euler", type: "formula", label: "Euler's theorem for homogeneous functions", expression: "x ∂u/∂x + y ∂u/∂y = n u, if u is homogeneous of degree n", note: "u = x²y/(x + y) has degree 2: every term scales as t²." },
        { id: "ex", type: "example", title: "Worked example", question: "z = xy with x = t, y = t². Find dz/dt.", steps: ["∂z/∂x = y = t², dx/dt = 1.", "∂z/∂y = x = t, dy/dt = 2t.", "dz/dt = t² + 2t² = 3t² (check: z = t³)."], answer: "3t²" },
      ],
      mcqs: [
        ["EASY", "For f = x²y, ∂f/∂x is", ["2xy", "x²", "2x", "x²y"], "A", "Treat y as a constant.", "Partial derivatives"],
        ["EASY", "For f = x² + y², ∂²f/∂x∂y is", ["0", "2", "2x", "4xy"], "A", "∂f/∂x = 2x has no y.", "Mixed partials"],
        ["MEDIUM", "For u = x³ + y³, x ∂u/∂x + y ∂u/∂y equals", ["u", "2u", "3u", "0"], "C", "u is homogeneous of degree 3 (Euler's theorem).", "Euler's theorem"],
        ["MEDIUM", "z = xy with x = t and y = t². dz/dt is", ["2t", "3t²", "t²", "t³"], "B", "t² × 1 + t × 2t = 3t².", "Total derivative"],
        ["HARD", "For f(x, y) = e^(xy), f_xy is", ["e^(xy)", "xy e^(xy)", "(1 + xy) e^(xy)", "(x + y) e^(xy)"], "C", "f_x = y e^(xy); differentiating in y gives e^(xy) + xy e^(xy).", "Mixed partials"],
        ["HARD", "For u = x²y / (x + y), x ∂u/∂x + y ∂u/∂y equals", ["u", "2u", "3u", "0"], "B", "Degree of homogeneity: 3 − 1 = 2.", "Euler's theorem"],
      ],
    },
    "Taylor series (one and two variables)": {
      lesson: [
        { id: "one", type: "formula", label: "One variable, about x = a", expression: "f(x) = f(a) + f′(a)(x − a) + f″(a)(x − a)²/2! + …" },
        { id: "series", type: "table", caption: "Maclaurin series (about 0)", headers: ["Function", "Series"], rows: [["eˣ", "1 + x + x²/2! + x³/3! + …"], ["sin x", "x − x³/3! + x⁵/5! − …"], ["cos x", "1 − x²/2! + x⁴/4! − …"], ["ln(1 + x)", "x − x²/2 + x³/3 − …"], ["1/(1 − x)", "1 + x + x² + … (|x| < 1)"]] },
        { id: "two", type: "formula", label: "Two variables, about (a, b)", expression: "f ≈ f + f_x h + f_y k + ½(f_xx h² + 2 f_xy hk + f_yy k²), h = x − a, k = y − b" },
        { id: "ex", type: "example", title: "Linear approximation", question: "Estimate √4.1.", steps: ["f(x) = √x, a = 4: f(4) = 2, f′(4) = 1/(2√4) = 1/4.", "√4.1 ≈ 2 + 0.1 × 1/4."], answer: "2.025" },
      ],
      mcqs: [
        ["EASY", "The Maclaurin series of eˣ is", ["1 + x + x²/2! + …", "x − x³/3! + …", "1 − x²/2! + …", "x − x²/2 + …"], "A", "Every derivative of eˣ is 1 at 0.", "Standard series"],
        ["EASY", "The coefficient of x³ in the Maclaurin series of sin x is", ["1/6", "−1/6", "1/3", "0"], "B", "sin x = x − x³/6 + …", "Standard series"],
        ["MEDIUM", "Up to x², the Maclaurin series of ln(1 + x) is", ["x − x²/2", "x + x²/2", "1 + x − x²/2", "x − x²"], "A", "f′(0) = 1, f″(0) = −1, so x − x²/2.", "Standard series"],
        ["MEDIUM", "In the Taylor series of x³ about x = 1, the coefficient of (x − 1)² is", ["1", "3", "6", "0"], "B", "f″(1)/2! = 6/2 = 3.", "Taylor about a point"],
        ["HARD", "In the Taylor series of eˣ cos y about (0, 0), the coefficient of y² is", ["1/2", "−1/2", "1", "0"], "B", "f_yy(0, 0) = −1, divided by 2.", "Two variables"],
        ["HARD", "Using a first-order Taylor approximation, √4.1 is about", ["2.010", "2.025", "2.050", "2.100"], "B", "2 + 0.1/(2 × 2) = 2.025.", "Approximation"],
      ],
    },
    "Maxima and minima": {
      lesson: [
        { id: "one", type: "text", heading: "One variable", body: "At a critical point f′(c) = 0. If f″(c) > 0 it is a local minimum, if f″(c) < 0 a local maximum; if f″(c) = 0 the test is inconclusive. On a closed interval, also check the end points for global extremes." },
        { id: "two", type: "table", caption: "Two variables: at a point where f_x = f_y = 0, let r = f_xx, s = f_xy, t = f_yy", headers: ["Condition", "Point is"], rows: [["rt − s² > 0, r > 0", "Minimum"], ["rt − s² > 0, r < 0", "Maximum"], ["rt − s² < 0", "Saddle point"], ["rt − s² = 0", "Test fails"]] },
        { id: "ex", type: "example", title: "Worked example", question: "Find the minimum of f(x, y) = x² + y² − 2x − 4y.", steps: ["f_x = 2x − 2 = 0, f_y = 2y − 4 = 0 → (1, 2).", "r = 2, t = 2, s = 0: rt − s² = 4 > 0 and r > 0, a minimum.", "f(1, 2) = 1 + 4 − 2 − 8."], answer: "−5" },
        { id: "tip", type: "callout", variant: "tip", title: "Constraints", body: "For a simple constraint like x + y = 10, substitute and reduce to one variable, or use Lagrange multipliers: ∇f = λ∇g." },
      ],
      mcqs: [
        ["EASY", "The minimum value of f(x) = x² − 4x + 5 is", ["1", "2", "5", "0"], "A", "f′ = 0 at x = 2; f(2) = 4 − 8 + 5 = 1.", "One variable"],
        ["EASY", "If f′(c) = 0 and f″(c) < 0, then x = c is a", ["local maximum", "local minimum", "point of inflection", "saddle point"], "A", "Second-derivative test.", "Second-derivative test"],
        ["MEDIUM", "f(x) = x³ − 3x has a local maximum value of", ["2", "−2", "0", "3"], "A", "f′ = 3x² − 3 = 0 at x = ±1; f″(−1) < 0 and f(−1) = 2.", "One variable"],
        ["MEDIUM", "The minimum value of f(x, y) = x² + y² − 2x − 4y is", ["−5", "0", "−3", "5"], "A", "At (1, 2): 1 + 4 − 2 − 8 = −5.", "Two variables"],
        ["HARD", "For f(x, y) = x² − y², the point (0, 0) is a", ["minimum", "maximum", "saddle point", "point where the test fails"], "C", "r = 2, t = −2, s = 0: rt − s² = −4 < 0.", "Saddle points"],
        ["HARD", "The maximum value of xy subject to x + y = 10 is", ["20", "25", "50", "100"], "B", "x(10 − x) is largest at x = 5.", "Constrained extrema"],
      ],
    },
    "Fourier series": {
      lesson: [
        { id: "series", type: "formula", label: "Series on (−π, π)", expression: "f(x) = a₀/2 + Σ (aₙ cos nx + bₙ sin nx)", note: "aₙ = (1/π)∫ f cos nx dx, bₙ = (1/π)∫ f sin nx dx over (−π, π)." },
        { id: "parity", type: "table", caption: "Even and odd functions", headers: ["f is", "Series contains"], rows: [["Even (x², cos x, |x|)", "a₀ and cosine terms only"], ["Odd (x, x³, sin x)", "Sine terms only"]] },
        { id: "jump", type: "text", heading: "At a discontinuity", body: "Where f jumps, the Fourier series converges to the average of the left and right limits, not to either value." },
        { id: "ex", type: "example", title: "Worked example", question: "Find b₁ for f(x) = x on (−π, π).", steps: ["bₙ = (1/π)∫ x sin nx dx = 2(−1)^(n+1)/n.", "For n = 1: 2 × 1/1."], answer: "2" },
      ],
      mcqs: [
        ["EASY", "The Fourier series of an even function contains only", ["sine terms", "cosine terms (and a constant)", "both sine and cosine terms", "no terms"], "B", "The sine coefficients of an even function are zero.", "Even and odd functions"],
        ["EASY", "The period of sin 2x is", ["π", "2π", "π/2", "4π"], "A", "2π / 2 = π.", "Periodicity"],
        ["MEDIUM", "In the Fourier series of x² on (−π, π), the constant term a₀/2 is", ["π²/3", "2π²/3", "π²", "π²/6"], "A", "a₀ = (1/π)∫ x² dx = 2π²/3; half of it is π²/3.", "Coefficients"],
        ["MEDIUM", "The Fourier series of f(x) = x on (−π, π) contains", ["only sine terms", "only cosine terms", "only a constant", "both sine and cosine terms"], "A", "x is odd.", "Even and odd functions"],
        ["HARD", "For f(x) = x on (−π, π), the coefficient b₁ is", ["2", "1", "−2", "π"], "A", "bₙ = 2(−1)^(n+1)/n, so b₁ = 2.", "Coefficients"],
        ["HARD", "At a jump discontinuity, the Fourier series converges to", ["the left limit", "the right limit", "the average of the left and right limits", "zero"], "C", "Dirichlet's theorem.", "Convergence"],
      ],
    },
    "Gradient, divergence and curl; vector identities": {
      lesson: [
        { id: "defs", type: "table", caption: "The three operators", headers: ["Operator", "Acts on", "Gives", "Meaning"], rows: [["∇φ (grad)", "Scalar", "Vector", "Direction of steepest increase"], ["∇·F (div)", "Vector", "Scalar", "Net outflow per unit volume"], ["∇×F (curl)", "Vector", "Vector", "Local rotation"]] },
        { id: "ids", type: "table", caption: "Identities", headers: ["Identity", "Consequence"], rows: [["∇ × (∇φ) = 0", "Gradient fields are irrotational"], ["∇ · (∇ × F) = 0", "Curl fields are solenoidal"], ["∇ · (∇φ) = ∇²φ", "Laplacian"]] },
        { id: "terms", type: "text", heading: "Names to know", body: "F is solenoidal when div F = 0, irrotational when curl F = 0. An irrotational field on a simple region is conservative: F = ∇φ, and its line integrals depend only on the end points." },
        { id: "ex", type: "example", title: "Worked example", question: "Find curl F for F = (−y, x, 0).", steps: ["k-component: ∂(x)/∂x − ∂(−y)/∂y = 1 + 1 = 2.", "i- and j-components are 0."], answer: "(0, 0, 2)" },
      ],
      mcqs: [
        ["EASY", "∇(x² + y² + z²) at (1, 1, 1) is", ["(2, 2, 2)", "(1, 1, 1)", "(0, 0, 0)", "6"], "A", "∇ = (2x, 2y, 2z).", "Gradient"],
        ["EASY", "The divergence of F = (x, y, z) is", ["0", "1", "3", "(1, 1, 1)"], "C", "1 + 1 + 1 = 3.", "Divergence"],
        ["MEDIUM", "The curl of F = (−y, x, 0) is", ["(0, 0, 2)", "(0, 0, 0)", "(1, 1, 0)", "(0, 0, −2)"], "A", "∂x/∂x − ∂(−y)/∂y = 2 in the k direction.", "Curl"],
        ["MEDIUM", "∇ × (∇φ) for any smooth scalar φ is", ["∇²φ", "0", "φ", "∇φ"], "B", "Curl of a gradient is always zero.", "Identities"],
        ["HARD", "∇ · (∇ × F) for any smooth vector field F is", ["0", "∇²F", "|F|", "1"], "A", "Divergence of a curl is always zero.", "Identities"],
        ["HARD", "The field F = (yz, xz, xy) is", ["solenoidal but not irrotational", "irrotational (conservative)", "neither", "zero"], "B", "curl F = 0; indeed F = ∇(xyz).", "Conservative fields"],
      ],
    },
    "Directional derivatives": {
      lesson: [
        { id: "def", type: "formula", label: "Directional derivative along a unit vector û", expression: "D_û f = ∇f · û", note: "Divide the direction vector by its length first." },
        { id: "facts", type: "table", caption: "Facts", headers: ["Fact", "Result"], rows: [["Greatest rate of increase", "Along ∇f, equal to |∇f|"], ["Zero rate", "Perpendicular to ∇f"], ["Normal to surface φ = c", "∇φ (unit normal ∇φ / |∇φ|)"]] },
        { id: "ex", type: "example", title: "Worked example", question: "f = x²y + z. Directional derivative at (1, 1, 1) along (1, 2, 2).", steps: ["∇f = (2xy, x², 1) = (2, 1, 1).", "Unit vector: (1, 2, 2)/3.", "(2 + 2 + 2)/3 = 2."], answer: "2" },
        { id: "trap", type: "callout", variant: "trap", body: "Forgetting to normalise the direction vector multiplies the answer by its length. (1, 2, 2) has length 3." },
      ],
      mcqs: [
        ["EASY", "The directional derivative of f is greatest in the direction of", ["∇f", "−∇f", "any tangent", "the x-axis"], "A", "D_û f = |∇f| cos θ is largest at θ = 0.", "Maximum rate"],
        ["EASY", "The maximum value of the directional derivative of f at a point is", ["|∇f|", "∇²f", "0", "f"], "A", "Achieved along ∇f.", "Maximum rate"],
        ["MEDIUM", "For f = x² + y², the directional derivative at (1, 2) along (3, 4) is", ["4.4", "11", "2.2", "5"], "A", "∇f = (2, 4); unit vector (3, 4)/5; (6 + 16)/5 = 4.4.", "Computation"],
        ["MEDIUM", "For f = xyz, the directional derivative at (1, 1, 1) along the x-axis is", ["1", "3", "0", "1/3"], "A", "∂f/∂x = yz = 1.", "Computation"],
        ["HARD", "For f = x²y + z, the directional derivative at (1, 1, 1) along (1, 2, 2) is", ["2", "6", "3", "4"], "A", "(2, 1, 1) · (1, 2, 2)/3 = 6/3 = 2.", "Computation"],
        ["HARD", "The unit normal to the sphere x² + y² + z² = 9 at (1, 2, 2) is", ["(1, 2, 2)/3", "(2, 4, 4)", "(1, 2, 2)", "(1, 1, 1)/√3"], "A", "∇ = (2, 4, 4), length 6.", "Normals"],
      ],
    },
    "Line, surface and volume integrals": {
      lesson: [
        { id: "line", type: "formula", label: "Line integral (work)", expression: "∫_C F · dr = ∫ (F₁ dx + F₂ dy + F₃ dz)", note: "Parametrise C as r(t) and integrate in t." },
        { id: "cons", type: "text", heading: "Path independence", body: "If F = ∇φ, then ∫_C F · dr = φ(end) − φ(start), whatever the path, and the integral around any closed path is 0." },
        { id: "uses", type: "table", caption: "Surface and volume integrals", headers: ["Integral", "Meaning"], rows: [["∬_S F · n dS", "Flux of F through S"], ["∬_S dS", "Surface area"], ["∭_V f dV", "Total of f over V (mass, charge…)"], ["Sphere radius a", "Area 4πa², volume 4πa³/3"]] },
        { id: "ex", type: "example", title: "Worked example", question: "∮ (−y dx + x dy) around the unit circle, anticlockwise.", steps: ["x = cos t, y = sin t, t from 0 to 2π.", "−y dx + x dy = (sin²t + cos²t) dt = dt.", "∫₀^{2π} dt."], answer: "2π" },
      ],
      mcqs: [
        ["EASY", "For a conservative field F, ∮ F · dr around a closed path is", ["0", "1", "2π", "the area enclosed"], "A", "The potential returns to its starting value.", "Conservative fields"],
        ["EASY", "The work done by F = (1, 0, 0) moving a particle from (0, 0, 0) to (2, 0, 0) is", ["2", "1", "0", "4"], "A", "F · displacement = 1 × 2.", "Work"],
        ["MEDIUM", "∫ (x dx + y dy) from (0, 0) to (1, 1) along any path equals", ["1", "2", "1/2", "0"], "A", "Potential (x² + y²)/2: 1 − 0.", "Potentials"],
        ["MEDIUM", "The surface area of a sphere of radius 2 is", ["16π", "8π", "32π/3", "4π"], "A", "4π × 2² = 16π.", "Surface integrals"],
        ["HARD", "∮ (−y dx + x dy) around the unit circle (anticlockwise) is", ["2π", "π", "0", "4π"], "A", "The integrand reduces to dt over 0 to 2π.", "Line integrals"],
        ["HARD", "∭ div F dV for F = (x, y, z) over the unit ball is", ["4π", "4π/3", "π", "3"], "A", "div F = 3; 3 × 4π/3 = 4π.", "Volume integrals"],
      ],
    },
    "Gauss, Stokes and Green's theorems": {
      lesson: [
        { id: "thms", type: "table", caption: "The three theorems", headers: ["Theorem", "Statement"], rows: [["Gauss (divergence)", "∯_S F · n dS = ∭_V ∇·F dV"], ["Stokes", "∮_C F · dr = ∬_S (∇×F) · n dS"], ["Green (plane)", "∮_C (M dx + N dy) = ∬_R (∂N/∂x − ∂M/∂y) dA"]] },
        { id: "area", type: "formula", label: "Area from Green's theorem", expression: "Area = ½ ∮ (x dy − y dx)" },
        { id: "ex", type: "example", title: "Worked example", question: "Flux of F = (x, y, z) out of a sphere of radius a.", steps: ["div F = 3.", "By Gauss: 3 × volume = 3 × 4πa³/3."], answer: "4πa³" },
        { id: "tip", type: "callout", variant: "tip", body: "When a closed-surface flux looks hard, switch to the volume integral of the divergence. When a closed-curve line integral looks hard, switch to Green or Stokes." },
      ],
      mcqs: [
        ["EASY", "Gauss's divergence theorem converts a closed surface integral into", ["a line integral", "a volume integral of the divergence", "a surface integral of the curl", "a double integral of the gradient"], "B", "∯ F · n dS = ∭ ∇·F dV.", "Statements"],
        ["EASY", "Stokes' theorem relates a line integral around a closed curve to", ["the surface integral of the curl", "the volume integral of the divergence", "the gradient at a point", "the area of the surface"], "A", "∮ F · dr = ∬ (∇×F) · n dS.", "Statements"],
        ["MEDIUM", "The flux of F = (x, y, z) out of a cube of side 2 is", ["24", "8", "6", "12"], "A", "div F = 3, volume 8.", "Divergence theorem"],
        ["MEDIUM", "∮ (x dy − y dx) around a circle of radius 3 (anticlockwise) is", ["18π", "9π", "6π", "3π"], "A", "It equals twice the area: 2 × 9π.", "Green's theorem"],
        ["HARD", "The flux of F = (x, y, z) out of a sphere of radius a is", ["4πa³", "4πa²", "4πa³/3", "3a"], "A", "3 × 4πa³/3.", "Divergence theorem"],
        ["HARD", "∮ (y dx + x dy) around any simple closed curve is", ["0", "the area enclosed", "twice the area enclosed", "2π"], "A", "∂N/∂x − ∂M/∂y = 1 − 1 = 0 (it is d(xy)).", "Green's theorem"],
      ],
    },
  },

  "Differential Equations": {
    "First order equations (linear and nonlinear)": {
      lesson: [
        { id: "od", type: "text", heading: "Order and degree", body: "The order is the highest derivative; the degree is the power of that derivative once the equation is free of radicals and fractions in the derivatives." },
        { id: "types", type: "table", caption: "Types and methods", headers: ["Type", "Method"], rows: [["Separable: dy/dx = g(x)h(y)", "∫ dy/h = ∫ g dx"], ["Linear: dy/dx + P y = Q", "Integrating factor e^(∫P dx)"], ["Exact: M dx + N dy = 0 with M_y = N_x", "Find φ with φ_x = M, φ_y = N"], ["Homogeneous: dy/dx = f(y/x)", "Put y = vx"]] },
        { id: "ex", type: "example", title: "Linear equation", question: "dy/dx + 2y = 4, y(0) = 0.", steps: ["IF = e^(2x).", "(y e^(2x))′ = 4e^(2x) → y e^(2x) = 2e^(2x) + C.", "y(0) = 0 gives C = −2, so y = 2(1 − e^(−2x))."], answer: "y = 2(1 − e^(−2x)), tending to 2" },
        { id: "trap", type: "callout", variant: "trap", body: "The integrating factor needs the equation in the form dy/dx + P y = Q, with the coefficient of dy/dx equal to 1." },
      ],
      mcqs: [
        ["EASY", "The order and degree of (d²y/dx²)³ + dy/dx = 0 are", ["2 and 3", "3 and 2", "2 and 1", "1 and 3"], "A", "Highest derivative is second order, raised to the power 3.", "Order and degree"],
        ["EASY", "The general solution of dy/dx = 2x is", ["y = x² + C", "y = 2x + C", "y = x²", "y = Ce^(2x)"], "A", "Integrate both sides.", "Direct integration"],
        ["MEDIUM", "The solution of dy/dx = y with y(0) = 2 is", ["y = 2eˣ", "y = eˣ + 1", "y = 2x", "y = e^(2x)"], "A", "y = Ceˣ and C = 2.", "Separable"],
        ["MEDIUM", "The integrating factor of dy/dx + y/x = x² is", ["x", "1/x", "eˣ", "ln x"], "A", "e^(∫dx/x) = x.", "Linear equations"],
        ["HARD", "For dy/dx + 2y = 4 with y(0) = 0, y(x) as x → ∞ tends to", ["2", "4", "0", "∞"], "A", "y = 2(1 − e^(−2x)) → 2.", "Linear equations"],
        ["HARD", "The solution of (2xy + 3) dx + (x² + 4y) dy = 0 is", ["x²y + 3x + 2y² = C", "x²y + 3x = C", "xy + 2y² = C", "x²y² + 3x = C"], "A", "Exact: M_y = 2x = N_x; φ = x²y + 3x + 2y².", "Exact equations"],
      ],
    },
    "Higher order linear equations with constant coefficients": {
      lesson: [
        { id: "cf", type: "table", caption: "Complementary function from the roots of the auxiliary equation", headers: ["Roots", "Solution"], rows: [["Real, distinct m₁, m₂", "C₁e^(m₁x) + C₂e^(m₂x)"], ["Real, repeated m", "(C₁ + C₂x)e^(mx)"], ["Complex α ± iβ", "e^(αx)(C₁ cos βx + C₂ sin βx)"]] },
        { id: "pi", type: "text", heading: "Particular integral", body: "General solution = complementary function + particular integral. For a constant right side try a constant; for e^(ax) try Ae^(ax), and if a is a root of the auxiliary equation multiply by x (once per repetition)." },
        { id: "ex", type: "example", title: "Resonance case", question: "Find a particular integral of y″ − y = eˣ.", steps: ["1 is a root of m² − 1 = 0, so try y = Axeˣ.", "y″ − y = 2Aeˣ.", "2A = 1."], answer: "y_p = (x/2)eˣ" },
      ],
      mcqs: [
        ["EASY", "The general solution of y″ − 5y′ + 6y = 0 is", ["C₁e^(2x) + C₂e^(3x)", "C₁e^(−2x) + C₂e^(−3x)", "(C₁ + C₂x)e^(2x)", "C₁ cos 2x + C₂ sin 3x"], "A", "m² − 5m + 6 = 0 gives m = 2, 3.", "Distinct roots"],
        ["EASY", "The general solution of y″ + 4y = 0 is", ["C₁ cos 2x + C₂ sin 2x", "C₁e^(2x) + C₂e^(−2x)", "(C₁ + C₂x)e^(2x)", "C₁ cos 4x + C₂ sin 4x"], "A", "m = ±2i.", "Complex roots"],
        ["MEDIUM", "The general solution of y″ − 4y′ + 4y = 0 is", ["(C₁ + C₂x)e^(2x)", "C₁e^(2x) + C₂e^(−2x)", "C₁e^(4x)", "C₁ cos 2x + C₂ sin 2x"], "A", "m = 2 is repeated.", "Repeated roots"],
        ["MEDIUM", "A particular integral of y″ − y = eˣ is", ["(x/2)eˣ", "eˣ/2", "xeˣ", "−eˣ/2"], "A", "1 is a root, so try Axeˣ: 2A = 1.", "Particular integrals"],
        ["HARD", "If y″ + y = 0 with y(0) = 0 and y′(0) = 1, then y(π/2) is", ["1", "0", "−1", "π/2"], "A", "y = sin x.", "Initial conditions"],
        ["HARD", "A particular integral of y″ + 3y′ + 2y = 4 is", ["2", "4", "4x", "1/2"], "A", "Try a constant A: 2A = 4.", "Particular integrals"],
      ],
    },
    "Euler–Cauchy equation": {
      lesson: [
        { id: "form", type: "formula", label: "Form", expression: "x²y″ + a x y′ + b y = 0", note: "Try y = xᵐ: m(m − 1) + a m + b = 0." },
        { id: "cases", type: "table", caption: "Solutions", headers: ["Roots of the indicial equation", "Solution"], rows: [["Distinct real m₁, m₂", "C₁x^(m₁) + C₂x^(m₂)"], ["Repeated m", "(C₁ + C₂ ln x) xᵐ"], ["α ± iβ", "x^α [C₁ cos(β ln x) + C₂ sin(β ln x)]"]] },
        { id: "sub", type: "text", heading: "Why it works", body: "The substitution x = eᵗ turns it into a constant-coefficient equation in t; ln x then plays the role of t in the solutions." },
        { id: "ex", type: "example", title: "Worked example", question: "Solve x²y″ − 2xy′ + 2y = 0.", steps: ["m(m − 1) − 2m + 2 = m² − 3m + 2 = 0.", "m = 1, 2."], answer: "y = C₁x + C₂x²" },
      ],
      mcqs: [
        ["EASY", "The general solution of x²y″ + xy′ − y = 0 is", ["C₁x + C₂/x", "C₁x + C₂x²", "C₁eˣ + C₂e⁻ˣ", "(C₁ + C₂ ln x)x"], "A", "m² − 1 = 0 gives m = ±1.", "Distinct roots"],
        ["EASY", "The Euler–Cauchy equation becomes a constant-coefficient equation under the substitution", ["x = eᵗ", "y = eˣ", "x = t²", "y = vx"], "A", "x = eᵗ, so x d/dx = d/dt.", "Method"],
        ["MEDIUM", "The general solution of x²y″ − 2xy′ + 2y = 0 is", ["C₁x + C₂x²", "C₁x + C₂/x", "C₁x² + C₂x³", "(C₁ + C₂ ln x)x"], "A", "m² − 3m + 2 = 0: m = 1, 2.", "Distinct roots"],
        ["MEDIUM", "The general solution of x²y″ + xy′ + 4y = 0 is", ["C₁ cos(2 ln x) + C₂ sin(2 ln x)", "C₁ cos 2x + C₂ sin 2x", "C₁x² + C₂x⁻²", "(C₁ + C₂ ln x)x²"], "A", "m² + 4 = 0: m = ±2i.", "Complex roots"],
        ["HARD", "The general solution of x²y″ − 3xy′ + 4y = 0 is", ["(C₁ + C₂ ln x)x²", "C₁x² + C₂x⁻²", "C₁x + C₂x⁴", "C₁x² + C₂x³"], "A", "m² − 4m + 4 = 0: m = 2 repeated.", "Repeated roots"],
        ["HARD", "The general solution of x²y″ + 2xy′ − 6y = 0 is", ["C₁x² + C₂x⁻³", "C₁x³ + C₂x⁻²", "C₁x² + C₂x³", "C₁x⁻² + C₂x⁻³"], "A", "m(m − 1) + 2m − 6 = m² + m − 6 = 0: m = 2, −3.", "Distinct roots"],
      ],
    },
    "Initial and boundary value problems": {
      lesson: [
        { id: "idea", type: "text", heading: "Conditions fix the constants", body: "An nth-order ODE has n arbitrary constants, so it needs n conditions. In an initial value problem (IVP) they are all given at one point (y(0), y′(0)). In a boundary value problem (BVP) they are given at different points (y(0), y(L))." },
        { id: "bvp", type: "text", heading: "BVPs can fail", body: "An IVP with smooth coefficients always has a unique solution. A BVP may have one, none or infinitely many: y″ + y = 0 with y(0) = 0, y(π) = 0 is solved by C sin x for every C." },
        { id: "ex", type: "example", title: "Worked example", question: "y″ = 0, y(0) = 1, y(1) = 3. Find y(0.5).", steps: ["y = Ax + B.", "B = 1, A + B = 3 → A = 2.", "y(0.5) = 1 + 1."], answer: "2" },
      ],
      mcqs: [
        ["EASY", "How many conditions are needed for a unique solution of a second-order ODE?", ["1", "2", "3", "0"], "B", "Two arbitrary constants.", "Number of conditions"],
        ["EASY", "In an initial value problem, the conditions are given", ["at a single point", "at two different points", "at infinity", "only on y, never on y′"], "A", "For example y(0) and y′(0).", "IVP vs BVP"],
        ["MEDIUM", "If y″ = 0, y(0) = 1 and y(1) = 3, then y(0.5) is", ["2", "1.5", "2.5", "3"], "A", "y = 1 + 2x.", "BVP"],
        ["MEDIUM", "If y′ = 3y and y(0) = 5, then y(1) is", ["5e³", "15", "5e", "3e⁵"], "A", "y = 5e^(3x).", "IVP"],
        ["HARD", "y″ + y = 0 with y(0) = 0 and y(π) = 0 has", ["no solution", "a unique solution", "infinitely many solutions", "exactly two solutions"], "C", "y = C sin x satisfies both conditions for every C.", "BVP"],
        ["HARD", "y″ + y = 0 with y(0) = 0 and y(π/2) = 2. Then y(π/6) is", ["1", "2", "√3", "0"], "A", "y = 2 sin x, and sin(π/6) = 1/2.", "BVP"],
      ],
    },
    "Laplace transforms": {
      lesson: [
        { id: "def", type: "formula", label: "Definition", expression: "L{f(t)} = F(s) = ∫₀^∞ e^(−st) f(t) dt" },
        { id: "table", type: "table", caption: "Transforms to know", headers: ["f(t)", "F(s)"], rows: [["1", "1/s"], ["tⁿ", "n!/sⁿ⁺¹"], ["e^(at)", "1/(s − a)"], ["sin at", "a/(s² + a²)"], ["cos at", "s/(s² + a²)"], ["e^(at) f(t)", "F(s − a)"], ["f′(t)", "sF(s) − f(0)"], ["f″(t)", "s²F(s) − s f(0) − f′(0)"]] },
        { id: "ex", type: "example", title: "Inverse by partial fractions", question: "Find L⁻¹{1/(s(s + 1))}.", steps: ["1/(s(s + 1)) = 1/s − 1/(s + 1).", "Invert each term."], answer: "1 − e^(−t)" },
        { id: "tip", type: "callout", variant: "tip", body: "Shifting: a factor e^(at) in time shifts s to s − a. So L{t e^(2t)} = 1/(s − 2)²." },
      ],
      mcqs: [
        ["EASY", "L{1} is", ["1/s", "s", "1", "1/s²"], "A", "∫₀^∞ e^(−st) dt = 1/s.", "Basic transforms"],
        ["EASY", "L{e^(at)} is", ["1/(s − a)", "1/(s + a)", "a/s", "s/(s − a)"], "A", "Standard result.", "Basic transforms"],
        ["MEDIUM", "L{sin 3t} is", ["3/(s² + 9)", "s/(s² + 9)", "3/(s² − 9)", "1/(s² + 9)"], "A", "a/(s² + a²) with a = 3.", "Basic transforms"],
        ["MEDIUM", "L{t²} is", ["2/s³", "1/s³", "2/s²", "1/s²"], "A", "n!/sⁿ⁺¹ with n = 2.", "Basic transforms"],
        ["HARD", "L⁻¹{1/(s(s + 1))} is", ["1 − e^(−t)", "e^(−t)", "1 + e^(−t)", "t e^(−t)"], "A", "Partial fractions: 1/s − 1/(s + 1).", "Inverse transforms"],
        ["HARD", "L{t e^(2t)} is", ["1/(s − 2)²", "1/(s + 2)²", "2/(s − 2)²", "1/(s² − 4)"], "A", "L{t} = 1/s², shifted s → s − 2.", "Shifting"],
      ],
    },
    "Heat, wave and Laplace's equations": {
      lesson: [
        { id: "eqs", type: "table", caption: "The three classic PDEs", headers: ["Equation", "Form", "Type"], rows: [["Heat (diffusion)", "u_t = c² u_xx", "Parabolic"], ["Wave", "u_tt = c² u_xx", "Hyperbolic"], ["Laplace", "u_xx + u_yy = 0", "Elliptic"]] },
        { id: "class", type: "formula", label: "Classifying A u_xx + B u_xy + C u_yy + … = 0", expression: "B² − 4AC < 0 elliptic, = 0 parabolic, > 0 hyperbolic" },
        { id: "sep", type: "text", heading: "Separation of variables", body: "Put u = X(x)T(t). For the heat equation on 0 < x < L with u = 0 at both ends, X″ + λX = 0 gives X = sin(nπx/L) with λ = (nπ/L)², and each mode decays as e^(−c²λt)." },
        { id: "ex", type: "example", title: "Worked example", question: "Classify u_xx + 4u_xy + 4u_yy = 0.", steps: ["A = 1, B = 4, C = 4.", "B² − 4AC = 16 − 16 = 0."], answer: "Parabolic" },
      ],
      mcqs: [
        ["EASY", "The one-dimensional heat equation is", ["u_t = c² u_xx", "u_tt = c² u_xx", "u_xx + u_yy = 0", "u_t = c u_x"], "A", "First order in time, second in space.", "Standard forms"],
        ["EASY", "Laplace's equation in two dimensions is", ["u_xx + u_yy = 0", "u_t = u_xx", "u_tt = u_xx", "u_x + u_y = 0"], "A", "The Laplacian equals zero.", "Standard forms"],
        ["MEDIUM", "The wave equation u_tt = c² u_xx is", ["hyperbolic", "parabolic", "elliptic", "not classifiable"], "A", "B² − 4AC > 0.", "Classification"],
        ["MEDIUM", "The heat equation u_t = c² u_xx is", ["parabolic", "hyperbolic", "elliptic", "first order"], "A", "Only one second-order term: B² − 4AC = 0.", "Classification"],
        ["HARD", "Separating variables in the heat equation on 0 < x < L with u(0, t) = u(L, t) = 0 gives the eigenvalues", ["(nπ/L)²", "nπ/L", "n²", "L/(nπ)"], "A", "X = sin(nπx/L) satisfies X″ + λX = 0 with λ = (nπ/L)².", "Separation of variables"],
        ["HARD", "The equation u_xx + 4u_xy + 4u_yy = 0 is", ["parabolic", "elliptic", "hyperbolic", "none of these"], "A", "B² − 4AC = 16 − 16 = 0.", "Classification"],
      ],
    },
  },

  "Complex Variables": {
    "Analytic functions": {
      lesson: [
        { id: "def", type: "text", heading: "Differentiable in the complex sense", body: "f(z) = u + iv is analytic in a region if it has a derivative at every point there. Polynomials, eᶻ, sin z and cos z are analytic everywhere (entire). z̄, |z| and Re z are analytic nowhere." },
        { id: "harm", type: "text", heading: "Harmonic parts", body: "If f is analytic, u and v both satisfy Laplace's equation and v is a harmonic conjugate of u. Given u, find v from the Cauchy–Riemann equations." },
        { id: "ex", type: "example", title: "Worked example", question: "Find v if u = x² − y² and f = u + iv is analytic.", steps: ["v_y = u_x = 2x → v = 2xy + g(x).", "v_x = −u_y = 2y → g′ = 0.", "f = z²."], answer: "v = 2xy" },
        { id: "fact", type: "callout", variant: "note", body: "If f is analytic and |f| (or Re f) is constant in a region, then f itself is constant there." },
      ],
      mcqs: [
        ["EASY", "f(z) = z² is analytic", ["everywhere", "nowhere", "only at z = 0", "only for |z| < 1"], "A", "Polynomials are entire.", "Analytic functions"],
        ["EASY", "f(z) = z̄ (the conjugate) is analytic", ["nowhere", "everywhere", "only at 0", "only on the real axis"], "A", "u = x, v = −y fails u_x = v_y.", "Analytic functions"],
        ["MEDIUM", "If u = x² − y², a harmonic conjugate v is", ["2xy", "−2xy", "x² + y²", "xy"], "A", "f = z² = (x² − y²) + i 2xy.", "Harmonic conjugates"],
        ["MEDIUM", "Which function is analytic everywhere?", ["eᶻ", "|z|", "z̄", "Re z"], "A", "eᶻ is entire; the others fail Cauchy–Riemann.", "Analytic functions"],
        ["HARD", "If u = eˣ cos y and v = eˣ sin y, then u + iv is", ["eᶻ", "e^(z̄)", "cos z", "z eᶻ"], "A", "eᶻ = eˣ(cos y + i sin y).", "Identifying f"],
        ["HARD", "If f is analytic in a region and |f| is constant there, then f is", ["constant", "zero", "a polynomial", "not differentiable"], "A", "A standard consequence of the Cauchy–Riemann equations.", "Properties"],
      ],
    },
    "Cauchy–Riemann equations": {
      lesson: [
        { id: "cr", type: "formula", label: "Cauchy–Riemann equations", expression: "u_x = v_y and u_y = −v_x", note: "Necessary for analyticity; with continuous partials, also sufficient." },
        { id: "deriv", type: "formula", label: "Derivative", expression: "f′(z) = u_x + i v_x" },
        { id: "ex", type: "example", title: "Finding constants", question: "Find a, b so that f = (x² + a y²) + i(bxy) is analytic.", steps: ["u_x = 2x, v_y = bx → b = 2.", "u_y = 2ay, −v_x = −by → 2a = −b → a = −1."], answer: "a = −1, b = 2 (f = z²)" },
        { id: "trap", type: "callout", variant: "trap", body: "Watch the minus sign: it is u_y = −v_x, not u_y = v_x." },
      ],
      mcqs: [
        ["EASY", "The Cauchy–Riemann equations are", ["u_x = v_y, u_y = −v_x", "u_x = v_x, u_y = v_y", "u_x = −v_y, u_y = v_x", "u_x + v_y = 0"], "A", "Standard form.", "Statement"],
        ["EASY", "u = x and v = y satisfy the Cauchy–Riemann equations; f is", ["z", "z̄", "|z|", "iz"], "A", "f = x + iy = z.", "Statement"],
        ["MEDIUM", "f = x + i k y is analytic when k equals", ["1", "−1", "0", "2"], "A", "u_x = 1 must equal v_y = k.", "Checking analyticity"],
        ["MEDIUM", "Is u = 2x − x³ + 3xy² harmonic?", ["Yes", "No", "Only at the origin", "Only for x > 0"], "A", "u_xx = −6x and u_yy = 6x add to zero.", "Harmonic functions"],
        ["HARD", "f = (x² + a y²) + i(bxy) is analytic for (a, b) =", ["(−1, 2)", "(1, 2)", "(−1, −2)", "(1, −2)"], "A", "u_x = v_y gives b = 2; u_y = −v_x gives a = −1.", "Finding constants"],
        ["HARD", "For f(z) = z³, f′(i) equals", ["−3", "3", "3i", "−3i"], "A", "3z² = 3i² = −3.", "Derivatives"],
      ],
    },
    "Cauchy's integral theorem and integral formula": {
      lesson: [
        { id: "thm", type: "formula", label: "Cauchy's theorem", expression: "∮_C f(z) dz = 0 if f is analytic inside and on C" },
        { id: "formula", type: "formula", label: "Cauchy's integral formula", expression: "∮_C f(z)/(z − a) dz = 2πi f(a);  ∮_C f(z)/(z − a)ⁿ⁺¹ dz = 2πi f⁽ⁿ⁾(a)/n!", note: "a must lie inside C." },
        { id: "ex", type: "example", title: "Worked example", question: "∮ z²/(z − 1)² dz around |z| = 2.", steps: ["z = 1 is inside; here n = 1 and f = z².", "2πi f′(1)/1! = 2πi × 2."], answer: "4πi" },
        { id: "tip", type: "callout", variant: "tip", body: "First check which singular points lie inside the contour. Points outside contribute nothing." },
      ],
      mcqs: [
        ["EASY", "If f is analytic inside and on a closed curve C, ∮_C f(z) dz equals", ["0", "2πi", "f(0)", "1"], "A", "Cauchy's theorem.", "Cauchy's theorem"],
        ["EASY", "∮ dz/z around |z| = 1 (anticlockwise) is", ["2πi", "0", "πi", "1"], "A", "Integral formula with f = 1, a = 0.", "Integral formula"],
        ["MEDIUM", "∮ eᶻ/(z − 1) dz around |z| = 2 is", ["2πie", "2πi", "0", "e"], "A", "2πi f(1) with f = eᶻ.", "Integral formula"],
        ["MEDIUM", "∮ dz/(z − 3) around |z| = 1 is", ["0", "2πi", "2πi/3", "−2πi"], "A", "z = 3 lies outside the contour.", "Cauchy's theorem"],
        ["HARD", "∮ z²/(z − 1)² dz around |z| = 2 is", ["4πi", "2πi", "0", "πi"], "A", "2πi × f′(1) with f = z²: f′(1) = 2.", "Derivative formula"],
        ["HARD", "∮ dz/(z² + 1) around |z| = 2 is", ["0", "2πi", "π", "πi"], "A", "Residues at ±i are 1/(2i) and −1/(2i), summing to 0.", "Residues"],
      ],
    },
    "Taylor and Laurent series": {
      lesson: [
        { id: "taylor", type: "text", heading: "Taylor vs Laurent", body: "An analytic function has a Taylor series in a disc around a point where it is analytic. Around a singular point, a Laurent series with negative powers is used, valid in an annulus." },
        { id: "sing", type: "table", caption: "Isolated singularities", headers: ["Laurent series has", "Singularity"], rows: [["No negative powers", "Removable (sin z / z at 0)"], ["Finitely many negative powers, lowest 1/(z − a)ᵐ", "Pole of order m"], ["Infinitely many negative powers", "Essential (e^(1/z) at 0)"]] },
        { id: "res", type: "formula", label: "Residue", expression: "Res = coefficient of 1/(z − a); for a simple pole, Res = lim (z − a) f(z)" },
        { id: "ex", type: "example", title: "Worked example", question: "Residue of eᶻ/z² at z = 0.", steps: ["eᶻ/z² = (1 + z + z²/2 + …)/z² = 1/z² + 1/z + 1/2 + …", "The coefficient of 1/z is 1."], answer: "1" },
      ],
      mcqs: [
        ["EASY", "A Laurent series is used to expand a function around", ["a singular point, in an annulus", "only points of analyticity", "infinity only", "real points only"], "A", "It allows negative powers.", "Laurent series"],
        ["EASY", "The residue of 1/(z − 2) at z = 2 is", ["1", "0", "2", "1/2"], "A", "It is already 1/(z − 2).", "Residues"],
        ["MEDIUM", "The residue of eᶻ/z² at z = 0 is", ["1", "0", "1/2", "e"], "A", "Coefficient of 1/z in 1/z² + 1/z + …", "Residues"],
        ["MEDIUM", "The Taylor series Σ zⁿ represents 1/(1 − z) for", ["|z| < 1", "|z| > 1", "all z", "|z| = 1"], "A", "Geometric series.", "Taylor series"],
        ["HARD", "For sin z / z, the point z = 0 is", ["a removable singularity", "a simple pole", "an essential singularity", "a branch point"], "A", "sin z / z = 1 − z²/6 + …, no negative powers.", "Singularities"],
        ["HARD", "The residue of 1/(z(z − 1)) at z = 1 is", ["1", "−1", "0", "1/2"], "A", "lim (z − 1) × 1/(z(z − 1)) = 1.", "Residues"],
      ],
    },
  },

  "Probability and Statistics": {
    "Probability, sampling theorems and conditional probability": {
      lesson: [
        { id: "rules", type: "table", caption: "Rules", headers: ["Rule", "Formula"], rows: [["Addition", "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)"], ["Independent events", "P(A ∩ B) = P(A) P(B)"], ["Conditional", "P(A | B) = P(A ∩ B) / P(B)"], ["Total probability", "P(D) = Σ P(D | Bᵢ) P(Bᵢ)"], ["Bayes", "P(Bᵢ | D) = P(D | Bᵢ) P(Bᵢ) / P(D)"]] },
        { id: "se", type: "formula", label: "Sampling: standard error of the mean", expression: "σ_x̄ = σ / √n" },
        { id: "ex", type: "example", title: "Bayes' theorem", question: "Machine A makes 60% of items (2% defective), B makes 40% (5% defective). An item is defective. P(it came from B)?", steps: ["P(D) = 0.6 × 0.02 + 0.4 × 0.05 = 0.012 + 0.020 = 0.032.", "P(B | D) = 0.020 / 0.032."], answer: "0.625" },
        { id: "trap", type: "callout", variant: "trap", body: "Mutually exclusive is not the same as independent. Exclusive events with non-zero probabilities are never independent." },
      ],
      mcqs: [
        ["EASY", "A and B are independent with P(A) = 0.3 and P(B) = 0.4. P(A ∩ B) is", ["0.12", "0.7", "0.58", "0.1"], "A", "0.3 × 0.4.", "Independence"],
        ["EASY", "A and B are mutually exclusive with P(A) = 0.3 and P(B) = 0.4. P(A ∪ B) is", ["0.7", "0.12", "0.58", "1"], "A", "No overlap: 0.3 + 0.4.", "Addition rule"],
        ["MEDIUM", "P(A ∩ B) = 0.2 and P(B) = 0.5. P(A | B) is", ["0.4", "0.1", "0.25", "0.7"], "A", "0.2 / 0.5.", "Conditional probability"],
        ["MEDIUM", "Machine A makes 60% of items (2% defective) and B makes 40% (5% defective). The probability that a random item is defective is", ["0.032", "0.07", "0.035", "0.02"], "A", "0.012 + 0.020.", "Total probability"],
        ["HARD", "In the same factory, an item is found defective. The probability that it came from B is", ["0.625", "0.4", "0.375", "0.5"], "A", "0.020 / 0.032.", "Bayes' theorem"],
        ["HARD", "A population has σ = 10. The standard error of the mean of a sample of 25 is", ["2", "0.4", "10", "5"], "A", "10 / √25.", "Sampling"],
      ],
    },
    "Mean, median, mode and standard deviation": {
      lesson: [
        { id: "shift", type: "table", caption: "How changes affect the measures", headers: ["Change to every value", "Mean / median / mode", "SD", "Variance"], rows: [["Add c", "+ c", "Unchanged", "Unchanged"], ["Multiply by k", "× k", "× |k|", "× k²"]] },
        { id: "emp", type: "formula", label: "Empirical relation (moderately skewed data)", expression: "Mode ≈ 3 Median − 2 Mean" },
        { id: "comb", type: "formula", label: "Combined mean", expression: "x̄ = (n₁x̄₁ + n₂x̄₂) / (n₁ + n₂)" },
        { id: "ex", type: "example", title: "Worked example", question: "Population SD of 1, 2, 3, 4, 5.", steps: ["Mean = 3.", "Squared deviations: 4, 1, 0, 1, 4 → sum 10.", "Variance = 10/5 = 2."], answer: "√2" },
      ],
      mcqs: [
        ["EASY", "The standard deviation of 5, 5, 5, 5 is", ["0", "5", "1", "25"], "A", "No spread.", "Standard deviation"],
        ["EASY", "If 5 is added to every value, the standard deviation", ["is unchanged", "increases by 5", "is multiplied by 5", "becomes 5"], "A", "Shifting does not change spread.", "Effect of changes"],
        ["MEDIUM", "If every value is multiplied by 3, the variance is multiplied by", ["9", "3", "1", "6"], "A", "Variance scales by k².", "Effect of changes"],
        ["MEDIUM", "For a moderately skewed distribution with mean 20 and median 18, the mode is about", ["14", "16", "22", "19"], "A", "3 × 18 − 2 × 20 = 14.", "Empirical relation"],
        ["HARD", "The population standard deviation of 1, 2, 3, 4, 5 is", ["√2", "2", "√2.5", "1.5"], "A", "Variance = 10/5 = 2.", "Standard deviation"],
        ["HARD", "30 students have a mean of 60 and 20 students a mean of 70. The combined mean is", ["64", "65", "66", "62"], "A", "(1800 + 1400)/50 = 64.", "Combined mean"],
      ],
    },
    "Random variables": {
      lesson: [
        { id: "def", type: "table", caption: "Discrete vs continuous", headers: ["", "Discrete", "Continuous"], rows: [["Probabilities", "p(x), Σ p = 1", "pdf f(x), ∫ f dx = 1"], ["Mean E[X]", "Σ x p(x)", "∫ x f(x) dx"], ["E[X²]", "Σ x² p(x)", "∫ x² f(x) dx"]] },
        { id: "var", type: "formula", label: "Variance", expression: "Var X = E[X²] − (E[X])²;  E[aX + b] = aE[X] + b;  Var(aX + b) = a² Var X" },
        { id: "unif", type: "formula", label: "Uniform on (a, b)", expression: "mean (a + b)/2, variance (b − a)²/12" },
        { id: "ex", type: "example", title: "Worked example", question: "f(x) = kx on [0, 2] is a pdf. Find k and E[X].", steps: ["∫₀² kx dx = 2k = 1 → k = 1/2.", "E[X] = ∫₀² x · x/2 dx = (1/2)(8/3)."], answer: "k = 1/2, E[X] = 4/3" },
      ],
      mcqs: [
        ["EASY", "For a probability density f(x), ∫ f(x) dx over all x equals", ["1", "0", "the mean", "the variance"], "A", "Total probability is 1.", "PDFs"],
        ["EASY", "E[aX + b] equals", ["aE[X] + b", "aE[X]", "a²E[X] + b", "E[X] + b"], "A", "Expectation is linear.", "Expectation"],
        ["MEDIUM", "X is uniform on (0, 2). Its variance is", ["1/3", "1", "2/3", "1/12"], "A", "(2 − 0)²/12 = 1/3.", "Uniform distribution"],
        ["MEDIUM", "E[X] = 2 and E[X²] = 5. Var X is", ["1", "3", "9", "21"], "A", "5 − 4.", "Variance"],
        ["HARD", "f(x) = kx on [0, 2] (zero elsewhere) is a pdf. k is", ["1/2", "1", "2", "1/4"], "A", "∫₀² kx dx = 2k = 1.", "PDFs"],
        ["HARD", "For the pdf f(x) = x/2 on [0, 2], E[X] is", ["4/3", "1", "2/3", "3/2"], "A", "∫₀² x²/2 dx = 4/3.", "Expectation"],
      ],
    },
    "Binomial, Poisson and normal distributions": {
      lesson: [
        { id: "table", type: "table", caption: "The three distributions", headers: ["Distribution", "P(X = x) / pdf", "Mean", "Variance"], rows: [["Binomial (n, p)", "ⁿCₓ pˣ (1 − p)ⁿ⁻ˣ", "np", "np(1 − p)"], ["Poisson (λ)", "e^(−λ) λˣ / x!", "λ", "λ"], ["Normal (μ, σ²)", "bell curve", "μ", "σ²"]] },
        { id: "rule", type: "table", caption: "Normal: area within", headers: ["Range", "Probability"], rows: [["μ ± σ", "≈ 68.27%"], ["μ ± 2σ", "≈ 95.45%"], ["μ ± 3σ", "≈ 99.73%"]] },
        { id: "ex", type: "example", title: "Worked example", question: "4 fair coins are tossed. P(exactly 2 heads)?", steps: ["⁴C₂ (1/2)⁴ = 6/16."], answer: "3/8" },
        { id: "tip", type: "callout", variant: "tip", body: "Poisson approximates binomial when n is large and p small, with λ = np." },
      ],
      mcqs: [
        ["EASY", "The mean of a binomial distribution B(n, p) is", ["np", "np(1 − p)", "n/p", "p"], "A", "Standard result.", "Binomial"],
        ["EASY", "For a Poisson distribution with parameter λ,", ["mean = variance = λ", "mean = λ, variance = λ²", "mean = √λ", "variance = 1"], "A", "Mean and variance are equal.", "Poisson"],
        ["MEDIUM", "The variance of a binomial distribution with n = 10 and p = 0.5 is", ["2.5", "5", "0.25", "10"], "A", "10 × 0.5 × 0.5.", "Binomial"],
        ["MEDIUM", "For a Poisson variable with λ = 2, P(X = 0) is about", ["0.135", "0.271", "0.5", "0.05"], "A", "e^(−2) ≈ 0.135.", "Poisson"],
        ["HARD", "For a normal variable, P(μ − σ < X < μ + σ) is about", ["68%", "95%", "99.7%", "50%"], "A", "The 68–95–99.7 rule.", "Normal"],
        ["HARD", "4 fair coins are tossed. The probability of exactly 2 heads is", ["3/8", "1/4", "1/2", "1/16"], "A", "⁴C₂ / 16 = 6/16.", "Binomial"],
      ],
    },
  },

  "Numerical Methods": {
    "Solving linear and non-linear algebraic equations": {
      lesson: [
        { id: "nr", type: "formula", label: "Newton–Raphson", expression: "xₙ₊₁ = xₙ − f(xₙ) / f′(xₙ)", note: "Converges quadratically near a simple root." },
        { id: "methods", type: "table", caption: "Root-finding methods", headers: ["Method", "Order of convergence", "Note"], rows: [["Bisection", "Linear (halves the interval)", "Always converges if f changes sign"], ["Regula falsi", "Linear", "Bracketing"], ["Secant", "≈ 1.618", "No derivative needed"], ["Newton–Raphson", "2", "Needs f′ ≠ 0"]] },
        { id: "lin", type: "text", heading: "Linear systems", body: "Direct methods (Gauss elimination, LU decomposition) give the exact answer in a fixed number of steps. Iterative methods (Jacobi, Gauss–Seidel) are guaranteed to converge when the coefficient matrix is diagonally dominant." },
        { id: "ex", type: "example", title: "Worked example", question: "One Newton step for f(x) = x³ − x − 1 from x₀ = 1.", steps: ["f(1) = −1, f′(x) = 3x² − 1 = 2.", "x₁ = 1 − (−1)/2."], answer: "1.5" },
      ],
      mcqs: [
        ["EASY", "The Newton–Raphson iteration is", ["xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ)", "xₙ₊₁ = xₙ + f(xₙ)/f′(xₙ)", "xₙ₊₁ = f(xₙ)", "xₙ₊₁ = (xₙ + xₙ₋₁)/2"], "A", "Tangent-line update.", "Newton–Raphson"],
        ["EASY", "Bisection on f(x) = x² − 2 over [1, 2] gives as its first estimate", ["1.5", "1.25", "1.75", "1.414"], "A", "The midpoint of [1, 2].", "Bisection"],
        ["MEDIUM", "Newton–Raphson for f(x) = x² − 2 starting at x₀ = 1 gives x₁ =", ["1.5", "1.25", "2", "1.414"], "A", "1 − (−1)/2.", "Newton–Raphson"],
        ["MEDIUM", "Near a simple root, the Newton–Raphson method converges", ["quadratically", "linearly", "cubically", "not at all"], "A", "Order 2.", "Convergence"],
        ["HARD", "One Newton–Raphson step for f(x) = x³ − x − 1 from x₀ = 1 gives", ["1.5", "1.33", "2", "1.25"], "A", "f(1) = −1, f′(1) = 2.", "Newton–Raphson"],
        ["HARD", "Gauss–Seidel iteration is guaranteed to converge when the coefficient matrix is", ["diagonally dominant", "singular", "skew-symmetric", "upper triangular only"], "A", "A sufficient condition.", "Iterative methods"],
      ],
    },
    "Trapezoidal and Simpson's rules": {
      lesson: [
        { id: "trap", type: "formula", label: "Trapezoidal rule", expression: "∫ ≈ (h/2) [y₀ + 2(y₁ + … + yₙ₋₁) + yₙ]", note: "Error O(h²); exact for straight lines." },
        { id: "simp", type: "formula", label: "Simpson's 1/3 rule (n even)", expression: "∫ ≈ (h/3) [y₀ + 4(odd y's) + 2(even interior y's) + yₙ]", note: "Error O(h⁴); exact for polynomials up to degree 3." },
        { id: "ex", type: "example", title: "Worked example", question: "∫₀² x² dx with h = 1 by both rules.", steps: ["y = 0, 1, 4.", "Trapezoidal: (1/2)(0 + 2 × 1 + 4) = 3.", "Simpson: (1/3)(0 + 4 × 1 + 4) = 8/3, the exact value."], answer: "3 and 8/3" },
        { id: "trap2", type: "callout", variant: "trap", body: "Simpson's 1/3 rule needs an even number of intervals (an odd number of points)." },
      ],
      mcqs: [
        ["EASY", "Simpson's 1/3 rule needs the number of intervals to be", ["even", "odd", "a multiple of 3", "any number"], "A", "It fits parabolas over pairs of intervals.", "Simpson's rule"],
        ["EASY", "The trapezoidal rule is exact for polynomials of degree up to", ["1", "2", "3", "0"], "A", "It joins points with straight lines.", "Trapezoidal rule"],
        ["MEDIUM", "∫₀² x² dx by the trapezoidal rule with h = 1 is", ["3", "8/3", "2", "4"], "A", "(1/2)(0 + 2 + 4).", "Trapezoidal rule"],
        ["MEDIUM", "∫₀² x² dx by Simpson's 1/3 rule with h = 1 is", ["8/3", "3", "2", "4"], "A", "(1/3)(0 + 4 + 4); exact.", "Simpson's rule"],
        ["HARD", "The error of the composite trapezoidal rule is of order", ["h²", "h", "h³", "h⁴"], "A", "Global error O(h²).", "Errors"],
        ["HARD", "Simpson's 1/3 rule integrates exactly all polynomials of degree up to", ["3", "2", "1", "4"], "A", "Its error term involves the fourth derivative.", "Errors"],
      ],
    },
    "Single and multi-step methods for ODEs": {
      lesson: [
        { id: "euler", type: "formula", label: "Euler's method", expression: "yₙ₊₁ = yₙ + h f(xₙ, yₙ)", note: "First order: global error O(h)." },
        { id: "methods", type: "table", caption: "Methods", headers: ["Method", "Type", "Global order"], rows: [["Euler", "Single-step", "1"], ["Modified Euler / Heun", "Single-step", "2"], ["Runge–Kutta 4", "Single-step", "4"], ["Adams–Bashforth", "Multi-step", "Depends on steps used"]] },
        { id: "ex", type: "example", title: "Worked example", question: "y′ = y, y(0) = 1. Estimate y(1) with Euler, h = 0.5.", steps: ["y₁ = 1 + 0.5 × 1 = 1.5.", "y₂ = 1.5 + 0.5 × 1.5 = 2.25."], answer: "2.25 (exact e ≈ 2.718)" },
        { id: "tip", type: "callout", variant: "tip", body: "Single-step methods use only the previous point; multi-step methods reuse several previous points and need a starter (often RK4)." },
      ],
      mcqs: [
        ["EASY", "Euler's method is", ["yₙ₊₁ = yₙ + h f(xₙ, yₙ)", "yₙ₊₁ = yₙ − h f(xₙ, yₙ)", "yₙ₊₁ = h f(xₙ, yₙ)", "yₙ₊₁ = yₙ + f(xₙ, yₙ)"], "A", "Follow the tangent for one step.", "Euler's method"],
        ["EASY", "The global order of the classical Runge–Kutta (RK4) method is", ["4", "2", "1", "5"], "A", "Error O(h⁴).", "Runge–Kutta"],
        ["MEDIUM", "Euler's method for y′ = y, y(0) = 1 with h = 0.1 gives y(0.1) ≈", ["1.1", "1.105", "1.01", "1.0"], "A", "1 + 0.1 × 1.", "Euler's method"],
        ["MEDIUM", "Euler's method for y′ = x + y, y(0) = 1 with h = 0.1 gives y₁ =", ["1.1", "1.0", "1.11", "1.2"], "A", "1 + 0.1 × (0 + 1).", "Euler's method"],
        ["HARD", "Two Euler steps (h = 0.5) for y′ = y, y(0) = 1 estimate y(1) as", ["2.25", "2", "2.5", "2.718"], "A", "1 → 1.5 → 2.25.", "Euler's method"],
        ["HARD", "The Adams–Bashforth method is a", ["multi-step method", "single-step method", "root-finding method", "quadrature rule"], "A", "It uses several previous points.", "Multi-step methods"],
      ],
    },
  },
};
