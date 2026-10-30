// MA · Complex Analysis, Ordinary Differential Equations and Partial Differential Equations topics not shared with
// other branches: lessons and practice MCQs (original content). Keyed by subject, then topic, exactly as in
// db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const MA_EQUATIONS: Record<string, Record<string, TopicContent>> = {
  "Complex Variables": {
    "Harmonic functions": {
      lesson: [
        { id: "def", type: "formula", label: "Harmonic functions", expression: "u_xx + u_yy = 0;  if f = u + iv is analytic, u and v are harmonic and v is a harmonic conjugate of u" },
        { id: "conj", type: "text", heading: "Finding a conjugate", body: "Given harmonic u, solve the Cauchy–Riemann equations v_y = u_x, v_x = −u_y. Examples: u = x² − y² gives v = 2xy (f = z²); u = eˣ cos y gives v = eˣ sin y (f = e^z); u = x³ − 3xy² gives v = 3x²y − y³ (f = z³)." },
        { id: "mv", type: "callout", variant: "note", body: "Harmonic functions have the mean-value property: the value at a point equals the average over any circle centred there (inside the domain)." },
      ],
      mcqs: [
        ["EASY", "A function is harmonic if it satisfies", ["Laplace's equation", "the heat equation", "the wave equation", "u_x = u_y"], "A", "∇²u = 0.", "Definition"],
        ["EASY", "The real part of an analytic function is", ["harmonic", "always constant", "never continuous", "a polynomial"], "A", "Cauchy–Riemann.", "Definition"],
        ["MEDIUM", "A harmonic conjugate of u = x² − y² is", ["2xy", "x² + y²", "−2xy + x", "xy"], "A", "f = z².", "Conjugates"],
        ["MEDIUM", "Is u = x² + y² harmonic?", ["No, its Laplacian is 4", "Yes", "Only at the origin", "Only on the unit circle"], "A", "u_xx + u_yy = 4.", "Definition"],
        ["HARD", "For u = ax² − 2y² to be harmonic, a must be", ["2", "−2", "1", "0"], "A", "2a − 4 = 0.", "Definition"],
        ["HARD", "A harmonic conjugate of u = x³ − 3xy² is", ["3x²y − y³", "3xy² − x³", "x³ + y³", "−3x²y"], "A", "Im z³.", "Conjugates"],
      ],
    },
    "Liouville, maximum modulus and Morera theorems": {
      lesson: [
        { id: "th", type: "table", caption: "Theorems", headers: ["Theorem", "Statement"], rows: [["Liouville", "A bounded entire function is constant (implies the fundamental theorem of algebra)"], ["Maximum modulus", "A non-constant analytic function on a bounded domain attains max |f| only on the boundary"], ["Morera", "If f is continuous and ∮f dz = 0 for every closed curve, f is analytic"], ["Cauchy estimates", "|f⁽ⁿ⁾(z₀)| ≤ n!M/Rⁿ when |f| ≤ M on |z − z₀| = R"]] },
        { id: "note", type: "callout", variant: "tip", body: "Applying maximum modulus to 1/f (when f has no zeros) gives a minimum modulus principle." },
      ],
      mcqs: [
        ["EASY", "A bounded entire function must be", ["constant", "a polynomial of degree 1", "zero", "periodic"], "A", "Liouville.", "Liouville"],
        ["EASY", "Liouville's theorem gives a proof of the", ["fundamental theorem of algebra", "Pythagorean theorem", "mean value theorem of calculus", "Baire theorem"], "A", "Apply to 1/p(z).", "Liouville"],
        ["MEDIUM", "The maximum of |e^z| on |z| ≤ 1 is", ["e", "1", "e²", "1/e"], "A", "At z = 1.", "Maximum modulus"],
        ["MEDIUM", "The maximum of |z² + 1| on |z| ≤ 1 is", ["2", "1", "√2", "0"], "A", "At z = ±1 on the boundary.", "Maximum modulus"],
        ["HARD", "If |f| ≤ 5 on |z| = 2 and f is analytic inside, Cauchy's estimate gives |f″(0)| ≤", ["2.5", "5", "1.25", "10"], "A", "2! × 5/2².", "Cauchy estimates"],
        ["HARD", "A continuous f whose integral over every closed contour is zero is analytic by", ["Morera's theorem", "Liouville's theorem", "Rouché's theorem", "Schwarz's lemma"], "A", "Converse of Cauchy.", "Morera"],
      ],
    },
    "Zeros and singularities": {
      lesson: [
        { id: "z", type: "text", heading: "Zeros", body: "z₀ is a zero of order m if f(z₀) = … = f⁽ᵐ⁻¹⁾(z₀) = 0 and f⁽ᵐ⁾(z₀) ≠ 0; then f(z) = (z − z₀)ᵐg(z) with g(z₀) ≠ 0. Zeros of a non-zero analytic function are isolated." },
        { id: "s", type: "table", caption: "Isolated singularities (from the Laurent principal part)", headers: ["Type", "Principal part", "Example at 0"], rows: [["Removable", "None", "sin z/z, (1 − cos z)/z²"], ["Pole of order m", "Finitely many terms, highest 1/zᵐ", "1/z³, 1/sin z (order 1)"], ["Essential", "Infinitely many terms", "e^(1/z) (Casorati–Weierstrass, Picard)"]] },
      ],
      mcqs: [
        ["EASY", "sin z/z has at z = 0 a", ["removable singularity", "simple pole", "pole of order 2", "essential singularity"], "A", "Limit 1.", "Classification"],
        ["EASY", "e^(1/z) has at z = 0 an", ["essential singularity", "removable singularity", "simple pole", "branch point"], "A", "Infinite principal part.", "Classification"],
        ["MEDIUM", "z/(z² + 1)² has poles at ±i of order", ["2", "1", "3", "4"], "A", "Squared factor.", "Poles"],
        ["MEDIUM", "1/sin z has at z = 0 a", ["simple pole", "double pole", "removable singularity", "essential singularity"], "A", "sin z has a simple zero.", "Poles"],
        ["HARD", "The zero of sin z − z at z = 0 has order", ["3", "1", "2", "5"], "A", "Series −z³/6 + ….", "Zeros"],
        ["HARD", "(1 − cos z)/z⁴ has at z = 0 a", ["pole of order 2", "pole of order 4", "removable singularity", "simple pole"], "A", "1 − cos z ≈ z²/2.", "Poles"],
      ],
    },
    "Evaluation of real integrals by residues": {
      lesson: [
        { id: "res", type: "formula", label: "Residues", expression: "simple pole: Res = lim (z − a)f(z);  pole of order m: Res = [1/(m − 1)!] lim dᵐ⁻¹/dzᵐ⁻¹[(z − a)ᵐf(z)];  ∮f dz = 2πi Σ Res" },
        { id: "types", type: "table", caption: "Standard types", headers: ["Integral", "Method"], rows: [["∫₀^{2π} R(cos θ, sin θ) dθ", "z = e^(iθ) on the unit circle"], ["∫₋∞^∞ P(x)/Q(x) dx", "Upper semicircle (deg Q ≥ deg P + 2)"], ["∫₋∞^∞ f(x) cos ax dx", "Use e^(iaz) and Jordan's lemma"]] },
        { id: "known", type: "callout", variant: "note", body: "Useful results: ∫₋∞^∞ dx/(1 + x²) = π;  ∫₀^{2π} dθ/(a + b cos θ) = 2π/√(a² − b²) for a > |b|;  ∫₋∞^∞ cos x/(1 + x²) dx = π/e." },
      ],
      mcqs: [
        ["EASY", "The residue of 1/(z − 2) at z = 2 is", ["1", "2", "0", "1/2"], "A", "Simple pole.", "Residues"],
        ["EASY", "∫₋∞^∞ dx/(1 + x²) equals", ["π", "π/2", "2π", "1"], "A", "Residue at i.", "Rational integrals"],
        ["MEDIUM", "The residue of e^z/z³ at z = 0 is", ["1/2", "1", "1/6", "0"], "A", "Coefficient of z² in eᶻ.", "Residues"],
        ["MEDIUM", "∫₋∞^∞ dx/(1 + x²)² equals", ["π/2", "π", "π/4", "2π"], "A", "Double pole at i.", "Rational integrals"],
        ["HARD", "∫₀^{2π} dθ/(2 + cos θ) equals about", ["3.63", "6.28", "2.09", "1.81"], "A", "2π/√3.", "Trigonometric"],
        ["HARD", "∫₋∞^∞ cos x/(1 + x²) dx equals", ["π/e", "π", "πe", "e/π"], "A", "Jordan's lemma.", "Fourier type"],
      ],
    },
    "Rouché's theorem, argument principle and Schwarz lemma": {
      lesson: [
        { id: "arg", type: "formula", label: "Argument principle", expression: "(1/2πi)∮_C f′(z)/f(z) dz = Z − P (zeros minus poles inside C, with multiplicity)" },
        { id: "rou", type: "text", heading: "Rouché's theorem", body: "If f and g are analytic inside and on C and |g| < |f| on C, then f and f + g have the same number of zeros inside C. To count zeros of a polynomial in a disc, pick the dominant term on the circle." },
        { id: "sch", type: "text", heading: "Schwarz lemma", body: "If f is analytic on the unit disc with |f| ≤ 1 and f(0) = 0, then |f(z)| ≤ |z| and |f′(0)| ≤ 1; equality in either holds only for rotations f(z) = e^(iθ)z." },
      ],
      mcqs: [
        ["EASY", "The argument principle counts", ["zeros minus poles inside a contour", "only poles", "the residue at infinity", "the winding of the axes"], "A", "Z − P.", "Argument principle"],
        ["EASY", "Under the Schwarz lemma's hypotheses, |f′(0)| is at most", ["1", "0", "2", "unbounded"], "A", "Bound.", "Schwarz"],
        ["MEDIUM", "By Rouché, z⁵ + 3z + 1 has inside |z| < 1 a number of zeros equal to", ["1", "5", "0", "3"], "A", "3z dominates: 3 > 1 + 1.", "Rouché"],
        ["MEDIUM", "Equality |f(z₀)| = |z₀| at some z₀ ≠ 0 in the Schwarz lemma means f is", ["a rotation", "constant", "zero", "z²"], "A", "Equality case.", "Schwarz"],
        ["HARD", "The same polynomial has in the annulus 1 < |z| < 2 a number of zeros equal to", ["4", "5", "1", "0"], "A", "5 inside |z| < 2 (z⁵ dominates), 1 inside |z| < 1.", "Rouché"],
        ["HARD", "For f = z²(z − 3)/(z − 1), (1/2πi)∮_{|z|=2} f′/f dz equals", ["1", "2", "3", "0"], "A", "Z = 2, P = 1.", "Argument principle"],
      ],
    },
    "Conformal maps and Möbius transformations": {
      lesson: [
        { id: "conf", type: "text", heading: "Conformal maps", body: "An analytic f with f′(z₀) ≠ 0 preserves angles at z₀, rotating by arg f′(z₀) and scaling by |f′(z₀)|. Where f′ = 0, angles are multiplied (z² doubles angles at 0). e^z maps horizontal strips onto sectors and half-planes." },
        { id: "mob", type: "formula", label: "Möbius transformations", expression: "w = (az + b)/(cz + d), ad − bc ≠ 0;  map circles and lines to circles and lines;  fixed by three point images;  preserve cross-ratio;  at most two fixed points unless the identity" },
        { id: "cay", type: "callout", variant: "note", body: "The Cayley map w = (z − i)/(z + i) sends the upper half-plane onto the unit disc and i to 0." },
      ],
      mcqs: [
        ["EASY", "An analytic map is conformal at points where", ["f′(z) ≠ 0", "f′(z) = 0", "f(z) = 0", "f is constant"], "A", "Angle preservation.", "Conformality"],
        ["EASY", "Möbius transformations map circles and lines to", ["circles and lines", "parabolas", "ellipses only", "points"], "A", "Generalised circles.", "Möbius"],
        ["MEDIUM", "The Cayley map w = (z − i)/(z + i) sends z = i to", ["0", "1", "i", "∞"], "A", "Numerator zero.", "Möbius"],
        ["MEDIUM", "A Möbius transformation is uniquely fixed by the images of", ["three points", "two points", "one point", "four points"], "A", "Cross-ratio.", "Möbius"],
        ["HARD", "The fixed points of w = z/(2 − z) are", ["0 and 1", "0 and 2", "1 and 2", "only 0"], "A", "z(1 − z) = 0.", "Fixed points"],
        ["HARD", "Under w = z² at z₀ = 1 + i, small lengths are magnified by about", ["2.83", "2", "1.41", "4"], "A", "|2z₀| = 2√2.", "Conformality"],
      ],
    },
  },

  "Differential Equations": {
    "Existence and uniqueness theorems": {
      lesson: [
        { id: "pl", type: "text", heading: "Theorems", body: "Peano: if f is continuous near (x₀, y₀), y′ = f(x, y), y(x₀) = y₀ has at least one local solution. Picard–Lindelöf: if f is also Lipschitz in y, the solution is unique and is the limit of Picard iterates y_{n+1}(x) = y₀ + ∫ f(t, y_n(t)) dt. On |x − x₀| ≤ a, |y − y₀| ≤ b with |f| ≤ M, existence holds for |x − x₀| ≤ h = min(a, b/M)." },
        { id: "ex", type: "table", caption: "Examples", headers: ["Problem", "Behaviour"], rows: [["y′ = 3y^(2/3), y(0) = 0", "Non-unique: y = 0 and y = x³ (f not Lipschitz at 0)"], ["y′ = y², y(0) = 1", "y = 1/(1 − x); blows up at x = 1"], ["y′ = y, y(0) = 1", "Picard iterates 1, 1 + x, 1 + x + x²/2, … → eˣ"]] },
      ],
      mcqs: [
        ["EASY", "Uniqueness in Picard's theorem requires f to be", ["Lipschitz in y", "only continuous", "differentiable in x", "bounded below"], "A", "Lipschitz condition.", "Theorems"],
        ["EASY", "Peano's theorem guarantees", ["existence but not uniqueness", "uniqueness only", "global solutions", "analytic solutions"], "A", "Continuity only.", "Theorems"],
        ["MEDIUM", "y′ = 3y^(2/3), y(0) = 0 has", ["more than one solution", "exactly one solution", "no solution", "only y = x³"], "A", "y = 0 and y = x³.", "Examples"],
        ["MEDIUM", "The second Picard iterate for y′ = y, y(0) = 1 is", ["1 + x + x²/2", "1 + x", "eˣ", "1 + x²"], "A", "Integrate 1 + t.", "Picard"],
        ["HARD", "The solution of y′ = y², y(0) = 1 exists only for", ["x < 1", "all x", "x < 2", "x > 0"], "A", "y = 1/(1 − x).", "Examples"],
        ["HARD", "For y′ = y² on |x| ≤ 1, |y − 1| ≤ 1, Picard's guaranteed interval is |x| ≤", ["1/4", "1", "1/2", "2"], "A", "M = 4; h = min(1, 1/4).", "Interval"],
      ],
    },
    "Second order linear equations with variable coefficients": {
      lesson: [
        { id: "w", type: "formula", label: "Wronskian and Abel's formula", expression: "for y″ + p(x)y′ + q(x)y = 0, W(y₁, y₂) = y₁y₂′ − y₁′y₂ = C e^(−∫p dx);  W ≠ 0 ⇔ independent solutions" },
        { id: "red", type: "formula", label: "Reduction of order", expression: "given y₁, a second solution is y₂ = y₁ ∫ e^(−∫p dx)/y₁² dx" },
        { id: "pts", type: "text", heading: "Ordinary and singular points", body: "After dividing by the leading coefficient, x₀ is ordinary if p and q are analytic there; otherwise singular. A singular point is regular if (x − x₀)p and (x − x₀)²q are analytic; the Frobenius method then applies." },
      ],
      mcqs: [
        ["EASY", "Two solutions are linearly independent when their Wronskian is", ["non-zero", "zero", "constant 1", "negative"], "A", "Test.", "Wronskian"],
        ["EASY", "The Wronskian of eˣ and e^(2x) is", ["e^(3x)", "e^(2x)", "0", "eˣ"], "A", "eˣ·2e^(2x) − eˣ·e^(2x).", "Wronskian"],
        ["MEDIUM", "By Abel's formula, solutions of y″ + (2/x)y′ + q(x)y = 0 have W proportional to", ["1/x²", "x²", "e^(2x)", "1/x"], "A", "e^(−2 ln x).", "Abel"],
        ["MEDIUM", "x = 0 for x²y″ + xy′ + y = 0 is", ["a regular singular point", "an ordinary point", "an irregular singular point", "not a point of the equation"], "A", "Euler type.", "Singular points"],
        ["HARD", "Given y₁ = x for x²y″ − xy′ + y = 0, reduction of order gives y₂ =", ["x ln x", "x²", "1/x", "eˣ"], "A", "∫(x/x²) dx = ln x.", "Reduction of order"],
        ["HARD", "If W(y₁, y₂) is zero at one point of an interval where p is continuous, it is", ["zero everywhere on the interval", "non-zero elsewhere", "1 elsewhere", "undefined"], "A", "Abel's formula.", "Wronskian"],
      ],
    },
    "Series solutions and the Frobenius method": {
      lesson: [
        { id: "pow", type: "text", heading: "Power series about an ordinary point", body: "Substitute y = Σ a_n xⁿ and equate coefficients to obtain a recurrence. For y″ + y = 0: a_{n+2} = −a_n/((n + 2)(n + 1)), giving cos x and sin x." },
        { id: "frob", type: "formula", label: "Frobenius method at a regular singular point", expression: "y = Σ a_n x^(n+r);  indicial equation r(r − 1) + p₀r + q₀ = 0 with p₀ = lim xp, q₀ = lim x²q" },
        { id: "cases", type: "table", caption: "Root cases", headers: ["Roots r₁, r₂", "Solutions"], rows: [["Differ by a non-integer", "Two Frobenius series"], ["Equal", "Second solution has a ln x term"], ["Differ by a positive integer", "Second solution may contain ln x"]] },
      ],
      mcqs: [
        ["EASY", "Power-series solutions are sought about", ["ordinary points", "irregular singular points", "points at infinity only", "zeros of y"], "A", "Analytic coefficients.", "Power series"],
        ["EASY", "The Frobenius method applies at", ["regular singular points", "irregular singular points", "every point", "ordinary points only"], "A", "x^r series.", "Frobenius"],
        ["MEDIUM", "For y″ + y = 0 the recurrence is a_{n+2} =", ["−a_n/((n + 2)(n + 1))", "a_n/(n + 1)", "−a_n/(n + 2)", "a_{n+1}"], "A", "Equate coefficients.", "Power series"],
        ["MEDIUM", "Equal indicial roots imply the second solution contains", ["a logarithm", "an exponential only", "no new term", "a pole"], "A", "Case 2.", "Frobenius"],
        ["HARD", "For 2x²y″ + 3xy′ − (1 + x)y = 0, the indicial roots are", ["1/2 and −1", "1 and −1/2", "0 and 1", "−1/2 and −1"], "A", "2r² + r − 1 = 0.", "Indicial equation"],
        ["HARD", "For Bessel's equation x²y″ + xy′ + (x² − ν²)y = 0, the indicial roots are", ["±ν", "0 and ν", "ν and ν + 1", "±1"], "A", "r² − ν² = 0.", "Indicial equation"],
      ],
    },
    "Legendre and Bessel functions": {
      lesson: [
        { id: "leg", type: "formula", label: "Legendre polynomials", expression: "(1 − x²)y″ − 2xy′ + n(n + 1)y = 0;  P₀ = 1, P₁ = x, P₂ = (3x² − 1)/2, P₃ = (5x³ − 3x)/2;  Pₙ(1) = 1;  ∫₋₁¹ PₘPₙ dx = 2δₘₙ/(2n + 1)" },
        { id: "rod", type: "formula", label: "Rodrigues' formula", expression: "Pₙ(x) = [1/(2ⁿn!)] dⁿ/dxⁿ (x² − 1)ⁿ" },
        { id: "bes", type: "text", heading: "Bessel functions", body: "Bessel's equation x²y″ + xy′ + (x² − ν²)y = 0 has solutions J_ν and Y_ν (Y singular at 0). J₀(0) = 1; J₀′ = −J₁; J_{ν−1} + J_{ν+1} = (2ν/x)J_ν; J_{1/2}(x) = √(2/(πx)) sin x. Functions J_ν(α_k x) for different zeros α_k are orthogonal on [0, 1] with weight x." },
      ],
      mcqs: [
        ["EASY", "Pₙ(1) equals", ["1", "0", "n", "(−1)ⁿ"], "A", "Normalisation.", "Legendre"],
        ["EASY", "J₀(0) equals", ["1", "0", "∞", "1/2"], "A", "Bessel at origin.", "Bessel"],
        ["MEDIUM", "P₂(x) is", ["(3x² − 1)/2", "x²", "(5x³ − 3x)/2", "3x² − 1"], "A", "Second Legendre polynomial.", "Legendre"],
        ["MEDIUM", "Bessel functions J_ν(α_k x) are orthogonal on [0, 1] with weight", ["x", "1", "1/x", "eˣ"], "A", "Sturm–Liouville weight.", "Bessel"],
        ["HARD", "P₂(0.5) equals", ["−0.125", "0.125", "−0.25", "0.375"], "A", "(0.75 − 1)/2.", "Legendre"],
        ["HARD", "∫₋₁¹ [P₂(x)]² dx equals", ["0.4", "0.5", "2", "0.2"], "A", "2/(2n + 1) with n = 2.", "Orthogonality"],
      ],
    },
    "Systems of linear first-order equations": {
      lesson: [
        { id: "sol", type: "formula", label: "Solution", expression: "X′ = AX ⇒ X(t) = e^(At)X(0);  distinct eigenpairs (λᵢ, vᵢ): X = Σcᵢvᵢe^(λᵢt)" },
        { id: "rep", type: "text", heading: "Special cases", body: "Complex eigenvalues α ± iβ give e^(αt)(cos βt, sin βt) terms. A Jordan block [[λ, 1], [0, λ]] gives e^(λt)(I + tN). A fundamental matrix Φ has columns forming a basis of solutions; Abel–Liouville: det Φ(t) = det Φ(0) e^(∫tr A dt)." },
      ],
      mcqs: [
        ["EASY", "The solution of X′ = AX with X(0) = X₀ is", ["e^(At)X₀", "AX₀t", "X₀ + At", "A⁻¹X₀"], "A", "Matrix exponential.", "Solution"],
        ["EASY", "For A = [[0, 1], [−1, 0]], solutions involve", ["cos t and sin t", "eᵗ and e⁻ᵗ", "t and t²", "constants only"], "A", "Eigenvalues ±i.", "Complex eigenvalues"],
        ["MEDIUM", "x′ = y, y′ = x with x(0) = 1, y(0) = 0 gives x(t) =", ["cosh t", "cos t", "eᵗ", "sinh t"], "A", "Eigenvalues ±1.", "Solution"],
        ["MEDIUM", "For A = [[3, 1], [0, 3]], solutions contain terms like", ["t e^(3t)", "e^(3t) only", "cos 3t", "t³"], "A", "Jordan block.", "Repeated eigenvalue"],
        ["HARD", "If tr A = 4 and det Φ(0) = 1, then det Φ(1) equals about", ["54.6", "4", "e", "16"], "A", "e⁴.", "Abel–Liouville"],
        ["HARD", "For A = [[1, 0], [0, 2]], the solution with X(0) = (1, 1) at t = ln 2 is", ["(2, 4)", "(1, 2)", "(2, 2)", "(4, 2)"], "A", "(eᵗ, e^(2t)).", "Solution"],
      ],
    },
    "Sturm comparison and separation theorems": {
      lesson: [
        { id: "sep", type: "text", heading: "Separation theorem", body: "For y″ + q(x)y = 0, zeros of two linearly independent solutions strictly interlace: between consecutive zeros of one there is exactly one zero of the other (as with sin x and cos x)." },
        { id: "cmp", type: "text", heading: "Comparison theorem", body: "If q₂ > q₁, then between two consecutive zeros of a non-trivial solution of y″ + q₁y = 0 there is at least one zero of every solution of y″ + q₂y = 0 — larger q means faster oscillation. If q ≤ 0, non-trivial solutions have at most one zero." },
        { id: "f", type: "formula", label: "Bounds on zero spacing", expression: "if m² ≤ q(x) ≤ M², consecutive zeros are between π/M and π/m apart" },
      ],
      mcqs: [
        ["EASY", "Zeros of sin x and cos x illustrate", ["the Sturm separation theorem", "Liouville's theorem", "Picard's theorem", "Rouché's theorem"], "A", "Interlacing.", "Separation"],
        ["EASY", "Solutions of y″ + 4y = 0 have consecutive zeros spaced by", ["π/2", "π", "2π", "π/4"], "A", "sin 2x.", "Spacing"],
        ["MEDIUM", "Increasing q(x) in y″ + qy = 0 makes solutions", ["oscillate faster", "oscillate slower", "stop oscillating", "grow exponentially always"], "A", "Comparison theorem.", "Comparison"],
        ["MEDIUM", "If q(x) ≤ 0, a non-trivial solution of y″ + qy = 0 has", ["at most one zero", "infinitely many zeros", "exactly two zeros", "zeros spaced by π"], "A", "Non-oscillatory.", "Comparison"],
        ["HARD", "If 4 ≤ q(x) ≤ 9, consecutive zeros are spaced between", ["π/3 and π/2", "π/9 and π/4", "π/2 and π", "2 and 3"], "A", "π/M to π/m.", "Spacing"],
        ["HARD", "sin 3x has on (0, π) a number of zeros equal to", ["2", "3", "1", "0"], "A", "π/3 and 2π/3.", "Zeros"],
      ],
    },
    "Sturm–Liouville problems": {
      lesson: [
        { id: "form", type: "formula", label: "Regular Sturm–Liouville problem", expression: "(p y′)′ + q y + λ w y = 0 on [a, b] with separated boundary conditions (p, w > 0)" },
        { id: "prop", type: "text", heading: "Properties", body: "Eigenvalues are real and simple, λ₁ < λ₂ < … → ∞; eigenfunctions for different eigenvalues are orthogonal with weight w, form a complete set, and the n-th eigenfunction has n − 1 zeros in (a, b). Legendre (w = 1), Chebyshev (w = 1/√(1 − x²)) and Bessel (w = x) problems are of this type." },
        { id: "ex", type: "example", title: "Fixed ends", question: "Find eigenvalues of y″ + λy = 0, y(0) = y(L) = 0.", steps: ["λ ≤ 0 gives only the zero solution.", "λ = k² > 0: y = sin kx with sin kL = 0.", "k = nπ/L."], answer: "λₙ = (nπ/L)², yₙ = sin(nπx/L)" },
      ],
      mcqs: [
        ["EASY", "Eigenvalues of a regular Sturm–Liouville problem are", ["real", "purely imaginary", "always zero", "complex conjugate pairs"], "A", "Self-adjoint.", "Properties"],
        ["EASY", "Eigenfunctions for different eigenvalues are", ["orthogonal with respect to the weight", "identical", "linearly dependent", "always polynomials"], "A", "Properties.", "Properties"],
        ["MEDIUM", "For y″ + λy = 0, y(0) = y(π) = 0, the eigenvalues are", ["n²", "n", "(n + ½)²", "nπ"], "A", "sin nx.", "Eigenvalues"],
        ["MEDIUM", "The third eigenfunction of a regular Sturm–Liouville problem has interior zeros numbering", ["2", "3", "1", "0"], "A", "n − 1.", "Oscillation"],
        ["HARD", "For y″ + λy = 0, y(0) = 0, y′(π) = 0, the smallest eigenvalue is", ["1/4", "1", "0", "1/2"], "A", "λ = ((2n − 1)/2)².", "Eigenvalues"],
        ["HARD", "Chebyshev polynomials are orthogonal on [−1, 1] with weight", ["1/√(1 − x²)", "1", "x", "e^(−x²)"], "A", "Singular SL problem.", "Weights"],
      ],
    },
    "Stability of planar autonomous systems": {
      lesson: [
        { id: "cls", type: "table", caption: "Classification of X′ = AX by τ = tr A and Δ = det A", headers: ["Condition", "Equilibrium"], rows: [["Δ < 0", "Saddle (unstable)"], ["Δ > 0, τ² > 4Δ", "Node (stable if τ < 0)"], ["Δ > 0, τ² < 4Δ, τ ≠ 0", "Spiral (stable if τ < 0)"], ["Δ > 0, τ = 0", "Centre"], ["τ² = 4Δ", "Degenerate or star node"]] },
        { id: "eig", type: "text", heading: "Eigenvalue view", body: "Stability needs all eigenvalues to have negative real parts (asymptotic stability). Real eigenvalues of opposite sign give a saddle; complex eigenvalues give spirals or centres." },
      ],
      mcqs: [
        ["EASY", "If det A < 0, the origin of X′ = AX is a", ["saddle", "stable node", "centre", "stable spiral"], "A", "Opposite-sign eigenvalues.", "Classification"],
        ["EASY", "A = [[0, 1], [−1, 0]] gives a", ["centre", "saddle", "stable node", "unstable spiral"], "A", "Eigenvalues ±i.", "Classification"],
        ["MEDIUM", "A = [[−1, 2], [−2, −1]] gives a", ["stable spiral", "unstable spiral", "saddle", "centre"], "A", "−1 ± 2i.", "Classification"],
        ["MEDIUM", "A = [[1, 2], [3, 4]] gives a", ["saddle", "stable node", "centre", "stable spiral"], "A", "det = −2.", "Classification"],
        ["HARD", "A = [[−2, 1], [1, −2]] gives a", ["stable node", "stable spiral", "saddle", "centre"], "A", "τ = −4, Δ = 3, τ² > 4Δ.", "Classification"],
        ["HARD", "Asymptotic stability of X′ = AX requires", ["all eigenvalues to have negative real parts", "det A < 0", "tr A > 0", "real eigenvalues only"], "A", "Criterion.", "Stability"],
      ],
    },
    "Linearisation and Lyapunov functions": {
      lesson: [
        { id: "lin", type: "text", heading: "Linearisation", body: "Near an equilibrium x* of x′ = f(x), use the Jacobian J = Df(x*). By the Hartman–Grobman theorem, if no eigenvalue of J has zero real part (hyperbolic), the nonlinear system behaves like the linear one locally. Centres and zero eigenvalues are inconclusive." },
        { id: "lya", type: "formula", label: "Lyapunov's direct method", expression: "V positive definite with V̇ = ∇V·f ≤ 0 ⇒ stable;  V̇ < 0 (except at x*) ⇒ asymptotically stable" },
        { id: "ex", type: "callout", variant: "note", body: "For x′ = −x³ the linearisation has eigenvalue 0, but V = x²/2 gives V̇ = −x⁴ < 0, so the origin is asymptotically stable. For the pendulum θ″ + sin θ = 0, (0, 0) is a centre and (π, 0) a saddle." },
      ],
      mcqs: [
        ["EASY", "Linearisation decides stability reliably when the equilibrium is", ["hyperbolic", "a centre", "non-isolated", "degenerate"], "A", "Hartman–Grobman.", "Linearisation"],
        ["EASY", "A Lyapunov function must be", ["positive definite", "negative definite", "zero everywhere", "periodic"], "A", "Energy-like.", "Lyapunov"],
        ["MEDIUM", "For x′ = x − x², the equilibrium x = 1 is", ["stable", "unstable", "a saddle", "not an equilibrium"], "A", "f′(1) = −1.", "One dimension"],
        ["MEDIUM", "The upright position (π, 0) of the undamped pendulum is a", ["saddle", "centre", "stable node", "stable spiral"], "A", "Jacobian eigenvalues ±1.", "Pendulum"],
        ["HARD", "For x′ = −x³, the origin is", ["asymptotically stable (by Lyapunov)", "unstable", "a centre", "undecidable by any method"], "A", "V̇ = −x⁴.", "Lyapunov"],
        ["HARD", "For x′ = y, y′ = −x − y with V = x² + y², V̇ equals", ["−2y²", "−2x²", "0", "2xy"], "A", "2x·y + 2y(−x − y).", "Lyapunov"],
      ],
    },
  },

  "Partial Differential Equations": {
    "Method of characteristics": {
      lesson: [
        { id: "lin", type: "formula", label: "First-order linear PDE", expression: "a u_x + b u_y = c:  dx/a = dy/b = du/c along characteristics;  u_t + c u_x = 0 ⇒ u = f(x − ct)" },
        { id: "qlin", type: "text", heading: "Quasilinear equations", body: "For u_t + u u_x = 0 (inviscid Burgers), u is constant along lines x = x₀ + u₀(x₀)t. Characteristics may cross, creating shocks; the breaking time is t_b = −1/min u₀′(x) when u₀′ < 0 somewhere." },
      ],
      mcqs: [
        ["EASY", "The general solution of u_x + u_y = 0 is", ["f(x − y)", "f(x + y)", "f(xy)", "x − y"], "A", "Constant along x − y = c.", "Linear"],
        ["EASY", "u_t + c u_x = 0 describes", ["translation of the initial profile at speed c", "diffusion", "decay", "oscillation in time only"], "A", "Transport equation.", "Linear"],
        ["MEDIUM", "u_t + 3u_x = 0 with u(x, 0) = e^(−x²) gives u =", ["e^(−(x − 3t)²)", "e^(−(x + 3t)²)", "e^(−x²) e^(−3t)", "e^(−3x²)"], "A", "Shift right.", "Linear"],
        ["MEDIUM", "u_t + 2u_x = 0 with u(x, 0) = sin x gives u(1, 0.5) =", ["0", "sin 1", "sin 2", "1"], "A", "sin(1 − 1).", "Linear"],
        ["HARD", "For u_t + u u_x = 0 with u(x, 0) = −x, the solution first breaks down at t =", ["1", "1/2", "2", "never"], "A", "u = −x/(1 − t).", "Burgers"],
        ["HARD", "Shocks in quasilinear first-order equations arise when", ["characteristics cross", "the equation is linear", "the initial data are constant", "c = 0"], "A", "Multivalued solution.", "Burgers"],
      ],
    },
    "Classification and canonical forms of second-order equations": {
      lesson: [
        { id: "cls", type: "formula", label: "Classification", expression: "A u_xx + 2B u_xy + C u_yy + lower terms = 0:  B² − AC > 0 hyperbolic;  = 0 parabolic;  < 0 elliptic" },
        { id: "ex", type: "table", caption: "Prototypes", headers: ["Type", "Example"], rows: [["Hyperbolic", "Wave equation u_tt − c²u_xx = 0"], ["Parabolic", "Heat equation u_t − k u_xx = 0"], ["Elliptic", "Laplace equation u_xx + u_yy = 0"], ["Mixed", "Tricomi u_xx + x u_yy = 0 (elliptic for x > 0, hyperbolic for x < 0)"]] },
        { id: "can", type: "text", heading: "Canonical forms", body: "Characteristic coordinates ξ, η reduce hyperbolic equations to u_ξη + … = 0 and parabolic ones to u_ηη + … = 0; elliptic equations reduce to u_αα + u_ββ + … = 0." },
      ],
      mcqs: [
        ["EASY", "The heat equation is", ["parabolic", "hyperbolic", "elliptic", "first order"], "A", "B² − AC = 0.", "Classification"],
        ["EASY", "Laplace's equation is", ["elliptic", "parabolic", "hyperbolic", "mixed"], "A", "Prototype.", "Classification"],
        ["MEDIUM", "u_xx + 4u_xy + 3u_yy = 0 is", ["hyperbolic", "parabolic", "elliptic", "mixed"], "A", "B = 2: 4 − 3 > 0.", "Classification"],
        ["MEDIUM", "u_xx + 2u_xy + u_yy = 0 is", ["parabolic", "hyperbolic", "elliptic", "first order"], "A", "1 − 1 = 0.", "Classification"],
        ["HARD", "u_xx + u_xy + u_yy = 0 is", ["elliptic", "hyperbolic", "parabolic", "degenerate"], "A", "B = ½: ¼ − 1 < 0.", "Classification"],
        ["HARD", "The Tricomi equation u_xx + x u_yy = 0 is hyperbolic for", ["x < 0", "x > 0", "x = 0 only", "all x"], "A", "B² − AC = −x.", "Mixed type"],
      ],
    },
    "Laplace equation and separation of variables": {
      lesson: [
        { id: "rect", type: "text", heading: "Rectangle", body: "On 0 < x < a, 0 < y < b with u = 0 on three sides and u(x, b) = f(x): u = Σ bₙ sinh(nπy/a) sin(nπx/a)/sinh(nπb/a), where bₙ are the Fourier sine coefficients of f." },
        { id: "disc", type: "formula", label: "Disc (polar coordinates)", expression: "inside r < 1: u(r, θ) = a₀/2 + Σ rⁿ(aₙ cos nθ + bₙ sin nθ), with aₙ, bₙ the Fourier coefficients of the boundary data" },
        { id: "mv", type: "callout", variant: "note", body: "The value at the centre of a disc equals the average of the boundary values (mean-value property); Poisson's integral gives the solution in closed form." },
      ],
      mcqs: [
        ["EASY", "Separation of variables for Laplace's equation in a disc uses", ["polar coordinates", "characteristics", "d'Alembert's formula", "Laplace transforms in time"], "A", "Geometry.", "Method"],
        ["EASY", "A harmonic function's value at the centre of a disc equals", ["the average of its boundary values", "its maximum", "zero", "its minimum"], "A", "Mean value.", "Properties"],
        ["MEDIUM", "With boundary values u(1, θ) = sin θ on the unit circle, the solution inside is", ["y", "x", "r", "sin θ"], "A", "r sin θ.", "Disc"],
        ["MEDIUM", "With u(1, θ) = 1 + cos 2θ, the value at the centre is", ["1", "2", "0", "1.5"], "A", "Average of boundary.", "Disc"],
        ["HARD", "With u(1, θ) = 1 + cos 2θ, u at r = 1/2, θ = 0 is", ["1.25", "1.5", "2", "1"], "A", "1 + r² cos 2θ.", "Disc"],
        ["HARD", "In the rectangle solution, the y-dependence of the n-th mode is", ["sinh(nπy/a)", "sin(nπy/a)", "e^(−nπy)", "cos(nπy/a)"], "A", "Zero at y = 0.", "Rectangle"],
      ],
    },
    "Maximum principle": {
      lesson: [
        { id: "harm", type: "text", heading: "Harmonic functions", body: "Weak maximum principle: a harmonic function on a bounded domain attains its maximum and minimum on the boundary. Strong form: an interior maximum forces the function to be constant. Consequences: uniqueness and continuous dependence for the Dirichlet problem." },
        { id: "heat", type: "text", heading: "Heat equation", body: "A solution of u_t = k u_xx on a space–time rectangle attains its maximum on the parabolic boundary (the initial line and the two sides), so heat flow never creates new hot spots." },
      ],
      mcqs: [
        ["EASY", "A non-constant harmonic function on a bounded domain attains its maximum", ["on the boundary", "at an interior point", "at the centre", "nowhere"], "A", "Maximum principle.", "Harmonic"],
        ["EASY", "The maximum principle implies uniqueness for the", ["Dirichlet problem for Laplace's equation", "wave equation always", "Burgers equation", "ODE IVPs only"], "A", "Difference of solutions is zero.", "Consequences"],
        ["MEDIUM", "If boundary values of a harmonic function lie between −2 and 5, interior values lie", ["between −2 and 5", "above 5 somewhere", "below −2 somewhere", "only at 0"], "A", "Max and min on boundary.", "Harmonic"],
        ["MEDIUM", "For the heat equation, the maximum is attained on the", ["parabolic boundary", "final time line only", "interior", "centre"], "A", "Initial line and sides.", "Heat"],
        ["HARD", "u = x² − y² on the closed unit disc has maximum", ["1", "2", "0", "1/2"], "A", "At (±1, 0) on the boundary.", "Harmonic"],
        ["HARD", "A rod with initial temperature ≤ 80 °C and ends held at 20 °C has temperatures that", ["never exceed 80 °C", "exceed 80 °C later", "fall below 20 °C", "are constant"], "A", "Parabolic boundary maximum.", "Heat"],
      ],
    },
    "Heat equation": {
      lesson: [
        { id: "fin", type: "formula", label: "Finite rod with zero ends", expression: "u_t = k u_xx, u(0, t) = u(L, t) = 0:  u = Σ bₙ e^(−k(nπ/L)²t) sin(nπx/L)" },
        { id: "cauchy", type: "formula", label: "Cauchy problem on ℝ", expression: "u(x, t) = ∫ G(x − y, t) f(y) dy,  heat kernel G = e^(−x²/(4kt))/√(4πkt)" },
        { id: "prop", type: "callout", variant: "note", body: "Higher modes decay faster (rate ∝ n²); solutions become smooth instantly and disturbances spread with infinite speed." },
      ],
      mcqs: [
        ["EASY", "In the finite-rod heat solution, higher Fourier modes decay", ["faster", "slower", "at the same rate", "not at all"], "A", "∝ n².", "Finite rod"],
        ["EASY", "The fundamental solution of the heat equation on ℝ is a", ["Gaussian", "sine wave", "step function", "polynomial"], "A", "Heat kernel.", "Cauchy problem"],
        ["MEDIUM", "With u(x, 0) = sin πx on [0, 1], zero ends and k = 1, the solution is", ["e^(−π²t) sin πx", "e^(−πt) sin πx", "cos(πt) sin πx", "sin πx"], "A", "Single mode.", "Finite rod"],
        ["MEDIUM", "The n = 2 mode decays compared with n = 1 at an exponential rate", ["4 times faster", "2 times faster", "the same", "half as fast"], "A", "(nπ/L)².", "Finite rod"],
        ["HARD", "For that solution, the amplitude at t = 0.1 is about", ["0.37", "0.73", "0.10", "0.90"], "A", "e^(−0.987).", "Finite rod"],
        ["HARD", "The amplitude halves at about t =", ["0.070", "0.693", "0.20", "0.035"], "A", "ln 2/π².", "Finite rod"],
      ],
    },
    "Wave equation and d'Alembert's formula": {
      lesson: [
        { id: "da", type: "formula", label: "d'Alembert's formula", expression: "u_tt = c²u_xx, u(x, 0) = f, u_t(x, 0) = g:  u = [f(x + ct) + f(x − ct)]/2 + (1/2c)∫_{x−ct}^{x+ct} g(s) ds" },
        { id: "dom", type: "text", heading: "Dependence and influence", body: "u(x₀, t₀) depends only on data in [x₀ − ct₀, x₀ + ct₀] (domain of dependence); data at a point influence only the cone |x − x₀| ≤ ct (domain of influence) — finite propagation speed. Duhamel's principle handles the non-homogeneous equation." },
        { id: "str", type: "formula", label: "Finite string", expression: "fixed ends: modes sin(nπx/L) cos(nπct/L);  frequencies fₙ = nc/(2L)" },
      ],
      mcqs: [
        ["EASY", "Signals in the wave equation travel at", ["finite speed c", "infinite speed", "zero speed", "speed c²"], "A", "Characteristics x ± ct.", "Properties"],
        ["EASY", "d'Alembert's solution is a superposition of", ["left- and right-moving waves", "decaying exponentials", "Bessel functions", "Gaussians only"], "A", "f(x ± ct).", "d'Alembert"],
        ["MEDIUM", "With c = 3, the domain of dependence of the point (2, 1) is", ["[−1, 5]", "[1, 3]", "[−3, 3]", "[2, 5]"], "A", "2 ± 3.", "Dependence"],
        ["MEDIUM", "With f = 0 and g = 1, the solution is u =", ["t", "x", "ct", "1"], "A", "(1/2c) × 2ct.", "d'Alembert"],
        ["HARD", "With f(x) = e^(−x²), g = 0 and c = 1, u(0, 1) is about", ["0.37", "1", "0.74", "0.14"], "A", "(e⁻¹ + e⁻¹)/2.", "d'Alembert"],
        ["HARD", "A 0.5 m string with wave speed 200 m/s has fundamental frequency", ["200 Hz", "400 Hz", "100 Hz", "50 Hz"], "A", "c/(2L).", "Finite string"],
      ],
    },
    "Transform methods for PDEs": {
      lesson: [
        { id: "ft", type: "formula", label: "Fourier transform in x", expression: "F[u_x] = iω û, F[u_xx] = −ω² û;  heat equation on ℝ: û(ω, t) = f̂(ω) e^(−kω²t)" },
        { id: "lt", type: "formula", label: "Laplace transform in t", expression: "L[u_t] = sU − u(x, 0);  u_t = u_xx, x > 0, u(x, 0) = 0, u(0, t) = 1 ⇒ u = erfc(x/(2√t))" },
        { id: "use", type: "callout", variant: "tip", body: "Fourier transforms suit infinite domains; Laplace transforms suit semi-infinite time and initial-value data; sine and cosine transforms suit half-lines with Dirichlet or Neumann conditions." },
      ],
      mcqs: [
        ["EASY", "Under the Fourier transform in x, u_xx becomes", ["−ω²û", "iωû", "ω²û", "û/ω"], "A", "Derivative property.", "Fourier"],
        ["EASY", "The Laplace transform in t of u_t is", ["sU − u(x, 0)", "sU", "U/s", "s²U"], "A", "Initial value appears.", "Laplace"],
        ["MEDIUM", "For the heat equation on ℝ, each Fourier mode decays like", ["e^(−kω²t)", "e^(−kωt)", "cos ωt", "e^(kω²t)"], "A", "ODE in t.", "Fourier"],
        ["MEDIUM", "In u = erfc(x/(2√t)), the boundary value at x = 0 is", ["1", "0", "1/2", "erfc(1)"], "A", "erfc(0) = 1.", "Laplace"],
        ["HARD", "With k = 1, ω = 2 and t = 0.25, a Fourier mode is reduced by a factor of about", ["0.37", "0.61", "0.14", "0.78"], "A", "e^(−1).", "Fourier"],
        ["HARD", "In u = erfc(x/(2√t)), at the point where x = 2√t the value is about", ["0.157", "0.5", "0.84", "0.48"], "A", "erfc(1).", "Laplace"],
      ],
    },
  },
};
