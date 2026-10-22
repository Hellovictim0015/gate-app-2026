// CE · Numerical Methods and Engineering Mechanics topics not shared with ME, and Structural Engineering
// (Mechanics of Materials, Structural Analysis, Concrete and Steel Structures): lessons and practice MCQs
// (original content). Design clauses follow IS 456:2000 and IS 800:2007.
// Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const CE_STRUCTURES: Record<string, Record<string, TopicContent>> = {
  "Numerical Methods": {
    "Interpolation: Newton and Lagrange polynomials": {
      lesson: [
        { id: "unique", type: "text", heading: "The interpolating polynomial", body: "Through n + 1 points with distinct x there is exactly one polynomial of degree at most n. Lagrange and Newton forms are two ways of writing the same polynomial." },
        { id: "lag", type: "formula", label: "Lagrange", expression: "P(x) = Σ yᵢ Lᵢ(x),  Lᵢ(x) = Π_{j≠i} (x − xⱼ)/(xᵢ − xⱼ)" },
        { id: "newton", type: "formula", label: "Newton forward (equal spacing h, p = (x − x₀)/h)", expression: "P = y₀ + pΔy₀ + p(p − 1)/2! Δ²y₀ + …", note: "Divided differences handle unequal spacing." },
        { id: "ex", type: "example", title: "Worked example", question: "Points (0, 1), (1, 3), (2, 7). Estimate y(1.5).", steps: ["Δy: 2, 4; Δ²y: 2.", "P(x) = 1 + 2x + x(x − 1) = x² + x + 1."], answer: "4.75" },
      ],
      mcqs: [
        ["EASY", "Through n + 1 points with distinct x, the interpolating polynomial of degree ≤ n is", ["unique", "not unique", "always linear", "of degree n + 1"], "A", "Vandermonde system is non-singular.", "Uniqueness"],
        ["EASY", "Newton's forward-difference formula needs the x values to be", ["equally spaced", "unequally spaced", "integers", "positive"], "A", "Uses Δ with step h.", "Newton"],
        ["MEDIUM", "Interpolating (0, 1), (1, 3) and (2, 7) gives y(1.5) =", ["4.75", "5", "4.5", "5.25"], "A", "P(x) = x² + x + 1.", "Newton"],
        ["MEDIUM", "Linear interpolation between (1, 2) and (3, 8) gives y(2) =", ["5", "4", "6", "3"], "A", "Midpoint.", "Linear"],
        ["HARD", "Lagrange interpolation through (1, 1), (2, 4) and (4, 16) gives y(3) =", ["9", "10", "8", "12"], "A", "The quadratic is x².", "Lagrange"],
        ["HARD", "For y = x³ tabulated at x = 0, 1, 2, Δ²y₀ is", ["6", "7", "1", "8"], "A", "Values 0, 1, 8; differences 1, 7; then 6.", "Differences"],
      ],
    },
    "Numerical differentiation and error analysis": {
      lesson: [
        { id: "fd", type: "table", caption: "Difference formulas", headers: ["Formula", "Error"], rows: [["f′ ≈ (f(x + h) − f(x))/h", "O(h)"], ["f′ ≈ (f(x + h) − f(x − h))/(2h)", "O(h²)"], ["f″ ≈ (f(x + h) − 2f(x) + f(x − h))/h²", "O(h²)"]] },
        { id: "err", type: "text", heading: "Errors", body: "Truncation error comes from cutting off an infinite process (e.g. a Taylor series); round-off error from finite precision. Making h smaller cuts truncation error but magnifies round-off. Relative error = |true − approximate| / |true|." },
        { id: "ex", type: "example", title: "Worked example", question: "f = x² at x = 1 with h = 0.1.", steps: ["Forward: (1.21 − 1)/0.1 = 2.1.", "Central: (1.21 − 0.81)/0.2 = 2.0."], answer: "Central is exact for a quadratic" },
      ],
      mcqs: [
        ["EASY", "The central-difference formula for f′ has error of order", ["h²", "h", "h³", "1/h"], "A", "Odd terms cancel.", "Order"],
        ["EASY", "Truncation error comes from", ["cutting off an infinite process", "finite computer precision", "wrong input data", "human mistakes"], "A", "e.g. dropping Taylor terms.", "Errors"],
        ["MEDIUM", "For f = x² at x = 1 with h = 0.1, the forward difference gives", ["2.1", "2.0", "1.9", "2.01"], "A", "(1.21 − 1)/0.1.", "Forward difference"],
        ["MEDIUM", "For the same case, the central difference gives", ["2.0", "2.1", "1.9", "2.05"], "A", "(1.21 − 0.81)/0.2.", "Central difference"],
        ["HARD", "For f = eˣ at 0 with h = 0.1, the central second difference gives about", ["1.0008", "1.0500", "0.9950", "1.1052"], "A", "(e^0.1 − 2 + e^−0.1)/0.01.", "Second derivative"],
        ["HARD", "Approximating π = 3.14159 by 3.14 gives a relative error of about", ["0.051%", "0.51%", "0.0016%", "0.16%"], "A", "0.00159/3.14159.", "Relative error"],
      ],
    },
  },

  "Engineering Mechanics": {
    "Centre of mass and moment of inertia": {
      lesson: [
        { id: "cent", type: "table", caption: "Centroids", headers: ["Shape", "Centroid"], rows: [["Triangle", "h/3 from the base"], ["Semicircle (radius r)", "4r/(3π) from the diameter"], ["Composite", "x̄ = ΣAx/ΣA"]] },
        { id: "moi", type: "table", caption: "Second moments of area", headers: ["Shape", "About centroid", "About base"], rows: [["Rectangle b × d", "bd³/12", "bd³/3"], ["Triangle b × h", "bh³/36", "bh³/12"], ["Circle (diameter d)", "πd⁴/64", "—"]] },
        { id: "pa", type: "formula", label: "Parallel and perpendicular axes", expression: "I = I_c + A d²;  J = I_x + I_y" },
        { id: "ex", type: "example", title: "T-section", question: "Flange 100 × 20 on top of a 20 × 100 web (mm). Centroid from the bottom?", steps: ["Areas 2000 each; centroids at 110 and 50 mm."], answer: "ȳ = 80 mm" },
      ],
      mcqs: [
        ["EASY", "The centroid of a triangle lies above its base at", ["h/3", "h/2", "2h/3", "h/4"], "A", "Medians meet at one-third.", "Centroid"],
        ["EASY", "The parallel axis theorem states", ["I = I_c + Ad²", "I = I_c − Ad²", "I = I_c A d", "I = I_c/(Ad²)"], "A", "Transfer from the centroid.", "Parallel axis"],
        ["MEDIUM", "A 100 mm wide, 200 mm deep rectangle has a centroidal I about its horizontal axis of", ["6.67 × 10⁷ mm⁴", "1.67 × 10⁷ mm⁴", "2.67 × 10⁸ mm⁴", "3.33 × 10⁷ mm⁴"], "A", "100 × 200³/12.", "Rectangle"],
        ["MEDIUM", "A semicircle of radius 30 mm has its centroid from the diameter at about", ["12.7 mm", "15 mm", "10 mm", "19.1 mm"], "A", "4r/(3π).", "Semicircle"],
        ["HARD", "A T-section: flange 100 × 20 on a 20 × 100 web (mm). Its centroid is how far from the bottom?", ["80 mm", "60 mm", "70 mm", "90 mm"], "A", "(2000 × 110 + 2000 × 50)/4000.", "Composite"],
        ["HARD", "The same T-section's I about its horizontal centroidal axis is about", ["5.33 × 10⁶ mm⁴", "3.47 × 10⁶ mm⁴", "1.87 × 10⁶ mm⁴", "7.2 × 10⁶ mm⁴"], "A", "Flange 1.87 × 10⁶ + web 3.47 × 10⁶.", "Composite"],
      ],
    },
  },

  "Mechanics of Materials": {
    "Combined stresses": {
      lesson: [
        { id: "ecc", type: "formula", label: "Axial load with bending", expression: "σ = P/A ± M/Z,  M = P e" },
        { id: "core", type: "text", heading: "Kernel (core)", body: "No tension develops if the load stays within the kernel: e ≤ b/6 for a rectangle (middle third), e ≤ d/8 for a solid circle (middle quarter)." },
        { id: "bt", type: "formula", label: "Shafts under bending and torsion", expression: "T_e = √(M² + T²);  M_e = ½ (M + √(M² + T²));  τ_max = 16 T_e/(πd³)" },
        { id: "ex", type: "example", title: "Worked example", question: "200 × 300 mm column; P = 600 kN at e = 50 mm in the 300 mm direction.", steps: ["P/A = 10 MPa.", "Z = 200 × 300²/6 = 3 × 10⁶ mm³; M/Z = 10 MPa."], answer: "20 MPa and 0" },
      ],
      mcqs: [
        ["EASY", "A rectangular section has no tension under an eccentric load if e ≤", ["b/6", "b/3", "b/4", "b/8"], "A", "Middle third.", "Kernel"],
        ["EASY", "The kernel of a solid circular section has a diameter of", ["d/4", "d/8", "d/2", "d/6"], "A", "Radius d/8.", "Kernel"],
        ["MEDIUM", "A 200 × 300 mm column carries 600 kN at 50 mm eccentricity in the 300 mm direction. The maximum stress is", ["20 MPa", "10 MPa", "15 MPa", "30 MPa"], "A", "10 + 10.", "Eccentric load"],
        ["MEDIUM", "A shaft carries M = 3 kN·m and T = 4 kN·m. The equivalent torque is", ["5 kN·m", "7 kN·m", "4 kN·m", "1 kN·m"], "A", "√(9 + 16).", "Bending and torsion"],
        ["HARD", "The same shaft's equivalent bending moment is", ["4 kN·m", "5 kN·m", "3 kN·m", "8 kN·m"], "A", "½(3 + 5).", "Bending and torsion"],
        ["HARD", "If that shaft is 100 mm in diameter, the maximum shear stress is about", ["25.5 MPa", "20.4 MPa", "40.7 MPa", "12.7 MPa"], "A", "16 × 5 × 10⁶/(π × 10⁶).", "Bending and torsion"],
      ],
    },
  },

  "Structural Analysis": {
    "Determinacy and superposition": {
      lesson: [
        { id: "ds", type: "table", caption: "Static indeterminacy (plane structures)", headers: ["Structure", "D_s"], rows: [["Beam", "r − 3 (minus releases)"], ["Pin-jointed truss", "m + r − 2j"], ["Rigid frame", "3m + r − 3j (minus releases)"]] },
        { id: "sup", type: "text", heading: "Superposition", body: "The response to several loads equals the sum of responses to each, provided the material is linear-elastic and deflections are small enough not to change the geometry." },
        { id: "ex", type: "example", title: "Worked example", question: "A truss has 10 members, 6 joints and 4 reaction components.", steps: ["10 + 4 − 12."], answer: "Indeterminate to degree 2" },
      ],
      mcqs: [
        ["EASY", "Superposition is valid for", ["linear-elastic small-deflection behaviour", "any non-linear material", "large deflections only", "plastic hinges"], "A", "Linearity required.", "Superposition"],
        ["EASY", "A plane truss is statically determinate (and stable) when", ["m + r = 2j", "m + r = 3j", "m = 2j", "m + r > 2j"], "A", "Two equations per joint.", "Trusses"],
        ["MEDIUM", "A propped cantilever is statically indeterminate to degree", ["1", "2", "0", "3"], "A", "Four reactions, three equations.", "Beams"],
        ["MEDIUM", "A portal frame with both column bases fixed is statically indeterminate to degree", ["3", "1", "2", "6"], "A", "Six reactions, three equations.", "Frames"],
        ["HARD", "A truss with 10 members, 6 joints and 4 reactions is indeterminate to degree", ["2", "1", "4", "0"], "A", "m + r − 2j.", "Trusses"],
        ["HARD", "A two-span continuous beam on a pin and two rollers is indeterminate to degree", ["1", "2", "0", "3"], "A", "Four reactions.", "Beams"],
      ],
    },
    "Unit load method for deflections": {
      lesson: [
        { id: "ulm", type: "formula", label: "Unit load (virtual work) method", expression: "beams and frames: δ = ∫ M m/(EI) dx;  trusses: δ = Σ N n L/(AE)" },
        { id: "std", type: "table", caption: "Standard results", headers: ["Case", "Maximum deflection"], rows: [["Cantilever, end load P", "PL³/(3EI); end slope PL²/(2EI)"], ["Cantilever, UDL w", "wL⁴/(8EI)"], ["Simply supported, central P", "PL³/(48EI)"], ["Simply supported, UDL w", "5wL⁴/(384EI)"]] },
      ],
      mcqs: [
        ["EASY", "A simply supported beam with a central load P deflects by", ["PL³/(48EI)", "PL³/(3EI)", "5PL³/(384EI)", "PL³/(192EI)"], "A", "Standard result.", "Standard results"],
        ["EASY", "A cantilever with an end load P deflects at the tip by", ["PL³/(3EI)", "PL³/(8EI)", "PL³/(48EI)", "PL²/(2EI)"], "A", "Standard result.", "Standard results"],
        ["MEDIUM", "A 6 m simply supported beam with 10 kN/m UDL and EI = 2 × 10⁴ kN·m² deflects at mid-span by about", ["8.4 mm", "6.75 mm", "16.9 mm", "2.1 mm"], "A", "5wL⁴/(384EI).", "UDL"],
        ["MEDIUM", "A 3 m cantilever with 20 kN at the tip and EI = 10⁴ kN·m² deflects by", ["18 mm", "54 mm", "9 mm", "6 mm"], "A", "20 × 27/(3 × 10⁴).", "Cantilever"],
        ["HARD", "A cantilever carries P at mid-span. Its tip deflection is", ["5PL³/(48EI)", "PL³/(24EI)", "PL³/(3EI)", "PL³/(8EI)"], "A", "δ_mid + θ_mid × L/2.", "Cantilever"],
        ["HARD", "The same 3 m cantilever (20 kN at tip, EI = 10⁴ kN·m²) has an end slope of", ["0.009 rad", "0.018 rad", "0.0045 rad", "0.006 rad"], "A", "PL²/(2EI).", "Slope"],
      ],
    },
    "Method of consistent deformations": {
      lesson: [
        { id: "idea", type: "text", heading: "Force method", body: "Remove redundants to get a determinate primary structure, compute deflections at the released points due to loads and due to unit redundants, then impose compatibility (e.g. zero deflection at a prop) to find the redundants." },
        { id: "res", type: "table", caption: "Standard results", headers: ["Case", "Result"], rows: [["Propped cantilever, UDL", "Prop reaction 3wL/8; fixed-end moment wL²/8"], ["Propped cantilever, central P", "Prop reaction 5P/16"], ["Fixed beam, UDL", "End moments wL²/12, mid-span wL²/24"], ["Fixed beam, central P", "End moments PL/8; deflection PL³/(192EI)"]] },
      ],
      mcqs: [
        ["EASY", "The method of consistent deformations finds redundants from", ["compatibility of displacements", "equilibrium alone", "plastic hinges", "influence lines"], "A", "Force method.", "Principle"],
        ["EASY", "A propped cantilever with UDL w has a prop reaction of", ["3wL/8", "5wL/8", "wL/2", "wL/8"], "A", "Compatibility at the prop.", "Propped cantilever"],
        ["MEDIUM", "A 4 m propped cantilever carries 32 kN at mid-span. The prop reaction is", ["10 kN", "16 kN", "22 kN", "12 kN"], "A", "5P/16.", "Propped cantilever"],
        ["MEDIUM", "A 6 m fixed beam with 12 kN/m UDL has end moments of", ["36 kN·m", "54 kN·m", "18 kN·m", "27 kN·m"], "A", "wL²/12.", "Fixed beam"],
        ["HARD", "A 4 m propped cantilever with 10 kN/m UDL has a fixed-end moment of", ["20 kN·m", "13.3 kN·m", "10 kN·m", "40 kN·m"], "A", "wL²/8.", "Propped cantilever"],
        ["HARD", "Fixing both ends of a simply supported beam with a central load reduces its mid-span deflection to", ["1/4", "1/2", "1/3", "1/8"], "A", "48/192.", "Fixed beam"],
      ],
    },
    "Slope-deflection method": {
      lesson: [
        { id: "eq", type: "formula", label: "Slope-deflection equation", expression: "M_AB = M_F,AB + (2EI/L)(2θ_A + θ_B − 3Δ/L)" },
        { id: "how", type: "text", heading: "Procedure", body: "Unknowns are joint rotations (and sway). Write the equation for each member end, then impose joint equilibrium (sum of moments at each joint = 0). A support settlement Δ in a fixed beam induces end moments 6EIΔ/L²." },
        { id: "ex", type: "example", title: "Worked example", question: "Beam A–B–C fixed at A and C, supported at B; spans 4 m; 12 kN/m on AB only.", steps: ["FEM = 16 kN·m. M_BA = 16 + 2EIθ_B, M_BC = 2EIθ_B (L = 4).", "Equilibrium at B: 2EIθ_B = −4."], answer: "M_A = 20, M_B = 8, M_C = 4 kN·m" },
      ],
      mcqs: [
        ["EASY", "The basic unknowns of the slope-deflection method are", ["joint rotations and sway", "redundant reactions", "member forces", "plastic moments"], "A", "Displacement method.", "Principle"],
        ["EASY", "Applying moment M at one end carries what fraction to a fixed far end?", ["1/2", "1/3", "1", "0"], "A", "Carry-over factor.", "Carry-over"],
        ["MEDIUM", "A 5 m fixed beam (EI = 10⁴ kN·m²) has one support settle 10 mm. The induced end moments are", ["24 kN·m", "12 kN·m", "48 kN·m", "6 kN·m"], "A", "6EIΔ/L².", "Settlement"],
        ["MEDIUM", "Beam A–B–C (fixed at A and C, 4 m spans, 12 kN/m on AB only). The moment at B is", ["8 kN·m", "16 kN·m", "4 kN·m", "12 kN·m"], "A", "16 − 8.", "Continuous beam"],
        ["HARD", "In the same beam, the fixed-end moment at A is", ["20 kN·m", "16 kN·m", "12 kN·m", "24 kN·m"], "A", "16 + 4.", "Continuous beam"],
        ["HARD", "In the same beam, the moment at C is", ["4 kN·m", "8 kN·m", "0", "2 kN·m"], "A", "Carry-over of 8.", "Continuous beam"],
      ],
    },
    "Moment distribution method": {
      lesson: [
        { id: "k", type: "table", caption: "Member stiffness", headers: ["Far end", "Stiffness", "Carry-over"], rows: [["Fixed", "4EI/L", "1/2"], ["Pinned", "3EI/L", "0"]] },
        { id: "df", type: "formula", label: "Distribution factor", expression: "DF = k / Σk at the joint" },
        { id: "ex", type: "example", title: "Worked example", question: "Joint B: BA (4 m, far end fixed) and BC (6 m, far end pinned), same EI. Unbalanced 30 kN·m.", steps: ["k_BA = EI, k_BC = 0.5EI → DF 2/3 and 1/3.", "Distribute 20 and 10; carry 10 to A, nothing to C."], answer: "20, 10; 10 to A" },
      ],
      mcqs: [
        ["EASY", "The carry-over factor to a fixed far end is", ["0.5", "0", "1", "0.75"], "A", "Prismatic member.", "Carry-over"],
        ["EASY", "A member with its far end pinned has stiffness", ["3EI/L", "4EI/L", "2EI/L", "6EI/L"], "A", "Modified stiffness.", "Stiffness"],
        ["MEDIUM", "At joint B, BA is 4 m (far fixed) and BC is 6 m (far pinned), same EI. The distribution factors are", ["2/3 and 1/3", "1/2 and 1/2", "3/5 and 2/5", "4/7 and 3/7"], "A", "EI and 0.5EI.", "Distribution factor"],
        ["MEDIUM", "An unbalanced 30 kN·m at that joint is shared as", ["20 and 10 kN·m", "15 and 15 kN·m", "18 and 12 kN·m", "10 and 20 kN·m"], "A", "× 2/3, × 1/3.", "Distribution"],
        ["HARD", "In that case, the moment carried over to A is", ["10 kN·m", "20 kN·m", "5 kN·m", "0"], "A", "Half of 20.", "Carry-over"],
        ["HARD", "For the same length and EI, the stiffness ratio far-fixed : far-pinned is", ["4 : 3", "3 : 4", "2 : 1", "1 : 1"], "A", "4EI/L vs 3EI/L.", "Stiffness"],
      ],
    },
    "Influence lines and moving loads": {
      lesson: [
        { id: "il", type: "text", heading: "Influence lines", body: "An influence line shows how a response (reaction, shear, moment) at one point varies as a unit load moves across the structure. Müller-Breslau: its shape is the deflected shape when the corresponding restraint is released and given a unit displacement." },
        { id: "ss", type: "table", caption: "Simply supported beam, span L, section at a from A", headers: ["Response", "Influence line"], rows: [["Reaction at A", "Straight line from 1 at A to 0 at B"], ["Moment at the section", "Triangle with peak a(L − a)/L"], ["Shear at the section", "−a/L just left, (L − a)/L just right"]] },
        { id: "use", type: "text", heading: "Using them", body: "Point load: response = load × ordinate. UDL: response = w × area under the covered part (cover the whole positive region for the maximum)." },
      ],
      mcqs: [
        ["EASY", "The Müller-Breslau principle gives", ["the shape of an influence line", "the plastic moment", "the critical load", "the shear centre"], "A", "From the released deflected shape.", "Müller-Breslau"],
        ["EASY", "The influence line for the left reaction of a simply supported beam is", ["a straight line from 1 to 0", "a parabola", "a constant 1", "a triangle peaking at mid-span"], "A", "Linear.", "Reactions"],
        ["MEDIUM", "A 10 m simply supported beam: the moment influence line at 4 m from A peaks at", ["2.4 m", "2.5 m", "4 m", "1.6 m"], "A", "4 × 6/10.", "Moment"],
        ["MEDIUM", "A single 100 kN load crossing that beam causes a maximum moment at that section of", ["240 kN·m", "250 kN·m", "400 kN·m", "160 kN·m"], "A", "100 × 2.4.", "Moving load"],
        ["HARD", "A 20 kN/m UDL longer than the span gives a maximum moment at that section of", ["240 kN·m", "250 kN·m", "120 kN·m", "480 kN·m"], "A", "20 × ½ × 10 × 2.4.", "UDL"],
        ["HARD", "The same UDL gives a maximum positive shear at that section of", ["36 kN", "60 kN", "24 kN", "100 kN"], "A", "20 × ½ × 6 × 0.6.", "Shear"],
      ],
    },
    "Stiffness matrix method": {
      lesson: [
        { id: "idea", type: "text", heading: "Displacement method in matrix form", body: "Assemble member stiffness matrices into [K]{Δ} = {F} for the free degrees of freedom; solve for displacements, then recover member forces. [K] is symmetric and, once supports are applied, positive definite." },
        { id: "el", type: "formula", label: "Element stiffness", expression: "bar: AE/L;  beam end rotation with far end fixed: 4EI/L (carry-over 2EI/L)" },
        { id: "ex", type: "example", title: "Worked example", question: "Propped cantilever (fixed at A, roller at B), moment M at B.", steps: ["One DOF: θ_B.", "M = (4EI/L) θ_B."], answer: "θ_B = ML/(4EI)" },
      ],
      mcqs: [
        ["EASY", "A structural stiffness matrix is", ["symmetric", "skew-symmetric", "always singular", "diagonal"], "A", "Maxwell–Betti reciprocity.", "Properties"],
        ["EASY", "The axial stiffness of a bar is", ["AE/L", "EI/L", "L/(AE)", "AE/L²"], "A", "Force per unit extension.", "Element"],
        ["MEDIUM", "A beam member with EI = 2 × 10⁴ kN·m² and L = 4 m has rotational stiffness (far end fixed) of", ["2 × 10⁴ kN·m/rad", "10⁴ kN·m/rad", "1.5 × 10⁴ kN·m/rad", "4 × 10⁴ kN·m/rad"], "A", "4EI/L.", "Element"],
        ["MEDIUM", "Neglecting axial deformation, a propped cantilever has how many kinematic degrees of freedom?", ["1", "0", "2", "3"], "A", "Rotation at the roller.", "Kinematic indeterminacy"],
        ["HARD", "That propped cantilever (L = 4 m, EI = 2 × 10⁴ kN·m²) gets 10 kN·m at the roller. The rotation there is", ["5 × 10⁻⁴ rad", "10⁻³ rad", "2.5 × 10⁻⁴ rad", "2 × 10⁻³ rad"], "A", "ML/(4EI).", "Solution"],
        ["HARD", "Springs of 100 and 200 kN/m in series (node 1 fixed, nodes 2 and 3 free). K₁₁ for node 2 is", ["300 kN/m", "200 kN/m", "100 kN/m", "66.7 kN/m"], "A", "Both springs meet at node 2.", "Assembly"],
      ],
    },
    "Three-hinged arches and cables": {
      lesson: [
        { id: "arch", type: "text", heading: "Three-hinged arches", body: "Statically determinate: the crown hinge gives a fourth equation. A parabolic three-hinged arch under a full-span UDL has zero bending moment everywhere; the horizontal thrust is H = wL²/(8h)." },
        { id: "cable", type: "formula", label: "Cable with UDL (sag d)", expression: "H = wL²/(8d);  T_max = √(H² + (wL/2)²);  length ≈ L + 8d²/(3L)" },
        { id: "pt", type: "formula", label: "Arch with point load W at the crown", expression: "H = WL/(4h)" },
      ],
      mcqs: [
        ["EASY", "A parabolic three-hinged arch under a full-span UDL has bending moments that are", ["zero everywhere", "maximum at the crown", "maximum at the supports", "constant non-zero"], "A", "Funicular shape.", "Arch"],
        ["EASY", "A three-hinged arch is", ["statically determinate", "indeterminate to degree 1", "indeterminate to degree 3", "a mechanism"], "A", "Crown hinge adds an equation.", "Arch"],
        ["MEDIUM", "A three-hinged parabolic arch (span 20 m, rise 4 m) carries 10 kN/m. The horizontal thrust is", ["125 kN", "100 kN", "250 kN", "50 kN"], "A", "wL²/(8h).", "Arch"],
        ["MEDIUM", "A cable spans 40 m with 4 m sag under 2 kN/m. The horizontal tension is", ["100 kN", "80 kN", "200 kN", "40 kN"], "A", "wL²/(8d).", "Cable"],
        ["HARD", "The same cable's maximum tension is about", ["107.7 kN", "100 kN", "140 kN", "120 kN"], "A", "√(100² + 40²).", "Cable"],
        ["HARD", "A three-hinged arch (span 20 m, rise 5 m) has 100 kN at the crown. The horizontal thrust is", ["100 kN", "50 kN", "200 kN", "25 kN"], "A", "WL/(4h).", "Arch"],
      ],
    },
  },

  "Concrete Structures": {
    "Working stress and limit state concepts": {
      lesson: [
        { id: "wsm", type: "text", heading: "Working stress method", body: "Elastic analysis with permissible stresses; modular ratio m = 280/(3σ_cbc)." },
        { id: "lsm", type: "table", caption: "Limit state method (IS 456)", headers: ["Item", "Value"], rows: [["γ_m concrete / steel", "1.5 / 1.15"], ["Design strengths", "0.446 f_ck (≈ 0.45 f_ck) and 0.87 f_y"], ["Load factor (DL + LL)", "1.5"], ["Characteristic strength", "f_ck = f_mean − 1.65σ"]] },
        { id: "serv", type: "text", heading: "Serviceability", body: "Deflection is controlled by span/effective-depth ratios: 7 for cantilevers, 20 for simply supported and 26 for continuous spans (up to 10 m), then modified for steel." },
      ],
      mcqs: [
        ["EASY", "The partial safety factor for concrete in IS 456 is", ["1.5", "1.15", "1.0", "1.25"], "A", "Material factor.", "Partial factors"],
        ["EASY", "The design strength of reinforcing steel is", ["0.87 f_y", "0.67 f_y", "0.45 f_y", "f_y"], "A", "f_y/1.15.", "Design strength"],
        ["MEDIUM", "For M20 concrete (σ_cbc = 7 MPa), the modular ratio is about", ["13.33", "18.67", "10", "9.33"], "A", "280/21.", "Modular ratio"],
        ["MEDIUM", "Cubes average 30 MPa with standard deviation 4 MPa. The characteristic strength is about", ["23.4 MPa", "26 MPa", "30 MPa", "22 MPa"], "A", "30 − 1.65 × 4.", "Characteristic strength"],
        ["HARD", "Dead load 20 kN/m and live load 15 kN/m give a factored load of", ["52.5 kN/m", "35 kN/m", "45 kN/m", "60 kN/m"], "A", "1.5 × 35.", "Load factors"],
        ["HARD", "The basic span/effective-depth ratio for a simply supported beam is", ["20", "7", "26", "12"], "A", "IS 456 cl. 23.2.1.", "Deflection control"],
      ],
    },
    "Limit state design of beams": {
      lesson: [
        { id: "xu", type: "table", caption: "Limiting neutral axis", headers: ["Steel", "x_u,max/d", "M_u,lim"], rows: [["Fe 250", "0.53", "0.148 f_ck bd²"], ["Fe 415", "0.48", "0.138 f_ck bd²"], ["Fe 500", "0.46", "0.133 f_ck bd²"]] },
        { id: "eq", type: "formula", label: "Singly reinforced section", expression: "x_u = 0.87 f_y A_st / (0.36 f_ck b);  M_u = 0.87 f_y A_st (d − 0.42 x_u)" },
        { id: "fail", type: "text", heading: "Failure modes", body: "Under-reinforced sections (x_u < x_u,max) fail by steel yielding with warning; over-reinforced sections fail suddenly by concrete crushing." },
        { id: "ex", type: "example", title: "Worked example", question: "b = 300, d = 500 mm, M20, Fe 415, A_st = 942 mm².", steps: ["x_u = 0.87 × 415 × 942/(0.36 × 20 × 300) ≈ 157.5 mm (< 240).", "M_u = 0.87 × 415 × 942 × (500 − 66.1)."], answer: "≈ 147.6 kN·m" },
      ],
      mcqs: [
        ["EASY", "For Fe 415 steel, x_u,max/d is", ["0.48", "0.53", "0.46", "0.42"], "A", "IS 456 cl. 38.1.", "Neutral axis"],
        ["EASY", "The compressive force in the stress block acts at what depth below the top?", ["0.42 x_u", "0.36 x_u", "0.5 x_u", "0.67 x_u"], "A", "Centroid of the stress block.", "Stress block"],
        ["MEDIUM", "b = 300 mm, d = 500 mm, M20 and Fe 415 give M_u,lim of about", ["207 kN·m", "199 kN·m", "276 kN·m", "150 kN·m"], "A", "0.138 × 20 × 300 × 500².", "Limiting moment"],
        ["MEDIUM", "With A_st = 942 mm² in that beam, x_u is about", ["157.5 mm", "240 mm", "120 mm", "190 mm"], "A", "0.87 × 415 × 942/(0.36 × 20 × 300).", "Neutral axis"],
        ["HARD", "The same beam's moment of resistance is about", ["147.6 kN·m", "207 kN·m", "170 kN·m", "130 kN·m"], "A", "0.87 f_y A_st (d − 0.42x_u).", "Moment capacity"],
        ["HARD", "An over-reinforced beam fails by", ["sudden crushing of concrete", "steel yielding with large deflection", "bond failure only", "shear in stirrups"], "A", "Steel doesn't yield first.", "Failure modes"],
      ],
    },
    "Shear, bond and development length": {
      lesson: [
        { id: "shear", type: "formula", label: "Shear", expression: "τ_v = V_u/(bd);  stirrups: V_us = 0.87 f_y A_sv d / s_v", note: "If τ_v > τ_c (table 19) provide stirrups; τ_v must not exceed τ_c,max (2.8 MPa for M20). Spacing ≤ 0.75d or 300 mm." },
        { id: "ld", type: "formula", label: "Development length", expression: "L_d = φ σ_s / (4 τ_bd),  σ_s = 0.87 f_y", note: "τ_bd for M20 = 1.2 MPa, raised 60% for deformed bars (1.92 MPa): L_d ≈ 47φ for Fe 415." },
      ],
      mcqs: [
        ["EASY", "The nominal shear stress in a beam is", ["V_u/(bd)", "V_u/(bD)", "2V_u/(bd)", "V_u/b²"], "A", "Effective depth.", "Shear"],
        ["EASY", "For deformed bars, the design bond stress is increased by", ["60%", "25%", "40%", "100%"], "A", "IS 456 cl. 26.2.1.1.", "Bond"],
        ["MEDIUM", "V_u = 150 kN, b = 300 mm, d = 500 mm. τ_v is", ["1.0 MPa", "1.5 MPa", "0.5 MPa", "2.0 MPa"], "A", "150 000/150 000.", "Shear"],
        ["MEDIUM", "A 16 mm Fe 415 deformed bar in M20 needs a development length of about", ["752 mm", "640 mm", "900 mm", "470 mm"], "A", "16 × 0.87 × 415/(4 × 1.92).", "Development length"],
        ["HARD", "Two-legged 8 mm Fe 415 stirrups (A_sv = 100.5 mm²) must carry 100 kN with d = 500 mm. The spacing is about", ["181 mm", "300 mm", "120 mm", "250 mm"], "A", "0.87 × 415 × 100.5 × 500/10⁵.", "Stirrups"],
        ["HARD", "For d = 500 mm, the maximum spacing of vertical stirrups is", ["300 mm", "375 mm", "500 mm", "250 mm"], "A", "Lesser of 0.75d and 300 mm.", "Stirrups"],
      ],
    },
    "Design of slabs": {
      lesson: [
        { id: "type", type: "text", heading: "One-way or two-way", body: "If l_y/l_x > 2 the slab bends mainly in the short direction (one-way); otherwise it is two-way. A simply supported one-way slab under w_u carries M_u = w_u l²/8 per metre width." },
        { id: "steel", type: "table", caption: "Reinforcement rules (IS 456)", headers: ["Rule", "Value"], rows: [["Minimum steel (HYSD)", "0.12% of gross area"], ["Minimum steel (mild)", "0.15%"], ["Main bar spacing", "≤ 3d or 300 mm"], ["Distribution bar spacing", "≤ 5d or 450 mm"]] },
      ],
      mcqs: [
        ["EASY", "A slab is designed as one-way when l_y/l_x is", ["greater than 2", "less than 2", "equal to 1", "less than 1.5"], "A", "Long panels.", "Type"],
        ["EASY", "Minimum reinforcement in a slab with HYSD bars is", ["0.12%", "0.15%", "0.8%", "0.2%"], "A", "Of the gross area.", "Minimum steel"],
        ["MEDIUM", "A 150 mm slab with HYSD bars needs at least how much steel per metre width?", ["180 mm²", "225 mm²", "150 mm²", "120 mm²"], "A", "0.0012 × 1000 × 150.", "Minimum steel"],
        ["MEDIUM", "A 4 m simply supported one-way slab carries w_u = 15 kN/m². The design moment is", ["30 kN·m/m", "60 kN·m/m", "20 kN·m/m", "15 kN·m/m"], "A", "15 × 16/8.", "Moment"],
        ["HARD", "With d = 120 mm, main bars may be spaced at most", ["300 mm", "360 mm", "450 mm", "240 mm"], "A", "Lesser of 3d and 300.", "Spacing"],
        ["HARD", "A 5 m × 4 m panel supported on all sides is designed as", ["a two-way slab", "a one-way slab", "a flat slab", "a cantilever slab"], "A", "Ratio 1.25.", "Type"],
      ],
    },
    "Design of columns": {
      lesson: [
        { id: "short", type: "text", heading: "Short or slender", body: "A column is short if l_ex/D and l_ey/b are both below 12. Every column is designed for a minimum eccentricity e_min = l/500 + D/30, not less than 20 mm." },
        { id: "pu", type: "formula", label: "Short axially loaded column", expression: "P_u = 0.4 f_ck A_c + 0.67 f_y A_sc", note: "Longitudinal steel 0.8% to 4% (6% max); at least 4 bars (rectangular) or 6 (circular). Helical ties raise strength by 5%." },
        { id: "ex", type: "example", title: "Worked example", question: "400 × 400 mm, M25, Fe 415, 1% steel.", steps: ["A_sc = 1600 mm², A_c = 158 400 mm².", "0.4 × 25 × 158 400 + 0.67 × 415 × 1600."], answer: "≈ 2029 kN" },
      ],
      mcqs: [
        ["EASY", "A column is short when its effective length to lateral dimension ratio is", ["less than 12", "less than 30", "more than 12", "less than 60"], "A", "IS 456 cl. 25.1.2.", "Short column"],
        ["EASY", "The minimum longitudinal steel in a column is", ["0.8%", "0.4%", "1.5%", "4%"], "A", "Of gross area.", "Reinforcement"],
        ["MEDIUM", "A 400 × 400 mm M25 column with 1% Fe 415 steel carries an axial P_u of about", ["2029 kN", "1600 kN", "2400 kN", "1800 kN"], "A", "0.4 f_ck A_c + 0.67 f_y A_sc.", "Axial capacity"],
        ["MEDIUM", "A 3 m column with D = 400 mm has a minimum eccentricity of", ["20 mm", "19.3 mm", "13.3 mm", "6 mm"], "A", "6 + 13.3 = 19.3, but not less than 20.", "Minimum eccentricity"],
        ["HARD", "Helical reinforcement (meeting IS 456) raises a column's axial strength by", ["5%", "10%", "15%", "0%"], "A", "Factor 1.05.", "Helical ties"],
        ["HARD", "A 300 mm square column with an effective length of 4.2 m is", ["slender", "short", "a pedestal", "a wall"], "A", "4200/300 = 14 > 12.", "Slenderness"],
      ],
    },
    "Design of isolated footings": {
      lesson: [
        { id: "area", type: "formula", label: "Sizing", expression: "area = (P + self weight ≈ 10%) / safe bearing capacity;  q_u = P_u / area" },
        { id: "checks", type: "table", caption: "Checks", headers: ["Check", "Critical section"], rows: [["Bending", "Face of the column"], ["One-way shear", "d from the column face"], ["Punching shear", "d/2 from the column face; τ_c = 0.25√f_ck"]] },
        { id: "ex", type: "example", title: "Worked example", question: "400 mm square column, P_u = 1500 kN, 2.5 m square footing.", steps: ["q_u = 1500/6.25 = 240 kN/m².", "Cantilever 1.05 m; M_u = 240 × 2.5 × 1.05²/2."], answer: "≈ 331 kN·m" },
      ],
      mcqs: [
        ["EASY", "The critical section for punching shear in a footing is at", ["d/2 from the column face", "d from the column face", "the column face", "the footing edge"], "A", "Two-way shear.", "Punching"],
        ["EASY", "The punching shear strength τ_c (before k_s) is", ["0.25√f_ck", "0.16√f_ck", "0.62√f_ck", "0.45 f_ck"], "A", "IS 456 cl. 31.6.3.", "Punching"],
        ["MEDIUM", "A 1000 kN service load (+10% self weight) on soil with SBC 200 kN/m² needs a footing area of", ["5.5 m²", "5 m²", "6 m²", "4.5 m²"], "A", "1100/200.", "Sizing"],
        ["MEDIUM", "For M25, the punching shear strength (k_s = 1) is", ["1.25 MPa", "1.0 MPa", "2.5 MPa", "0.8 MPa"], "A", "0.25 × 5.", "Punching"],
        ["HARD", "A 400 mm column on a 2.5 m square footing with P_u = 1500 kN has a design moment at the column face of about", ["331 kN·m", "265 kN·m", "469 kN·m", "200 kN·m"], "A", "240 × 2.5 × 1.05²/2.", "Bending"],
        ["HARD", "With d = 500 mm and a 400 mm square column, the punching shear perimeter is", ["3600 mm", "1600 mm", "3000 mm", "5600 mm"], "A", "4(400 + 500).", "Punching"],
      ],
    },
  },

  "Steel Structures": {
    "Working stress and limit state design": {
      lesson: [
        { id: "pf", type: "table", caption: "Partial safety factors (IS 800)", headers: ["Factor", "Value"], rows: [["γ_m0 (yielding, buckling)", "1.10"], ["γ_m1 (ultimate rupture)", "1.25"], ["γ_mb (bolts)", "1.25"], ["γ_mw (welds)", "1.25 shop, 1.50 field"]] },
        { id: "class", type: "text", heading: "Section classes", body: "Plastic (class 1) sections form hinges and rotate; compact (class 2) reach M_p but can't rotate much; semi-compact (class 3) reach only first yield; slender (class 4) buckle locally first." },
        { id: "sf", type: "formula", label: "Shape factor", expression: "Z_p/Z_e: rectangle 1.5;  solid circle 16/(3π) ≈ 1.70;  I-section ≈ 1.12–1.14" },
      ],
      mcqs: [
        ["EASY", "In IS 800, γ_m0 for yielding is", ["1.10", "1.25", "1.50", "1.15"], "A", "Governs yield.", "Partial factors"],
        ["EASY", "The shape factor of a rectangular section is", ["1.5", "1.7", "1.12", "2.0"], "A", "(bd²/4)/(bd²/6).", "Shape factor"],
        ["MEDIUM", "For f_y = 250 MPa, the design yield strength is about", ["227 MPa", "250 MPa", "200 MPa", "217 MPa"], "A", "250/1.1.", "Design strength"],
        ["MEDIUM", "The shape factor of a solid circular section is about", ["1.70", "1.50", "1.27", "2.0"], "A", "16/(3π).", "Shape factor"],
        ["HARD", "A 100 × 200 mm rectangular section of f_y = 250 MPa has a plastic moment of", ["250 kN·m", "167 kN·m", "500 kN·m", "125 kN·m"], "A", "Z_p = bd²/4 = 10⁶ mm³.", "Plastic moment"],
        ["HARD", "A section that can form a plastic hinge and rotate enough for redistribution is", ["plastic (class 1)", "compact (class 2)", "semi-compact (class 3)", "slender (class 4)"], "A", "Needed for plastic analysis.", "Classification"],
      ],
    },
    "Tension members": {
      lesson: [
        { id: "modes", type: "table", caption: "Design strength (least of)", headers: ["Mode", "Strength"], rows: [["Gross yielding", "A_g f_y / γ_m0"], ["Net-section rupture (plates)", "0.9 A_n f_u / γ_m1"], ["Block shear", "IS 800 cl. 6.4"]] },
        { id: "net", type: "formula", label: "Net width with staggered holes", expression: "b_n = b − n d_h + Σ s²/(4g)" },
        { id: "ex", type: "example", title: "Worked example", question: "200 × 10 mm plate, Fe 410 (f_y 250, f_u 410), two 22 mm holes in one row.", steps: ["Yield: 2000 × 250/1.1 = 454.5 kN.", "Rupture: 0.9 × 1560 × 410/1.25 = 460.5 kN."], answer: "454.5 kN (yielding governs)" },
      ],
      mcqs: [
        ["EASY", "The gross-section yielding strength of a tension member is", ["A_g f_y/γ_m0", "A_n f_u/γ_m1", "0.9 A_g f_u", "A_g f_u/γ_m0"], "A", "IS 800 cl. 6.2.", "Yielding"],
        ["EASY", "Each staggered (inclined) hole path adds back a width of", ["s²/(4g)", "s/(4g)", "g²/(4s)", "s²/g"], "A", "Cochrane's rule.", "Stagger"],
        ["MEDIUM", "A 200 × 10 mm plate with f_y = 250 MPa has a gross yielding strength of about", ["454.5 kN", "500 kN", "400 kN", "416 kN"], "A", "2000 × 250/1.1.", "Yielding"],
        ["MEDIUM", "With two 22 mm holes in one row and f_u = 410 MPa, its rupture strength is about", ["460.5 kN", "511 kN", "414 kN", "480 kN"], "A", "0.9 × 1560 × 410/1.25.", "Rupture"],
        ["HARD", "A 200 mm plate has two 22 mm holes on a zigzag line with s = 50 mm and g = 100 mm. The net width is about", ["162.3 mm", "156 mm", "168.5 mm", "178 mm"], "A", "200 − 44 + 2500/400.", "Stagger"],
        ["HARD", "For that 200 × 10 plate with one row of two holes, the design tensile strength is", ["454.5 kN", "460.5 kN", "500 kN", "414 kN"], "A", "Least of yield and rupture.", "Design strength"],
      ],
    },
    "Compression members and column bases": {
      lesson: [
        { id: "k", type: "table", caption: "Effective length (IS 800 recommended)", headers: ["End conditions", "K"], rows: [["Fixed–fixed", "0.65"], ["Fixed–pinned", "0.80"], ["Pinned–pinned", "1.0"], ["Fixed–free", "2.0"]] },
        { id: "euler", type: "formula", label: "Slenderness and Euler stress", expression: "λ = KL/r (≤ 180 for members carrying DL + LL);  f_cc = π²E/λ²" },
        { id: "base", type: "formula", label: "Slab base thickness", expression: "t_s = √(2.5 w (a² − 0.3 b²) γ_m0 / f_y)", note: "w = bearing pressure; a, b = larger and smaller projections." },
      ],
      mcqs: [
        ["EASY", "The effective length factor for a fixed–free column is", ["2.0", "1.0", "0.8", "0.65"], "A", "Flagpole case.", "Effective length"],
        ["EASY", "IS 800 limits the slenderness of members carrying dead and live load compression to", ["180", "250", "350", "120"], "A", "Table 3.", "Slenderness"],
        ["MEDIUM", "With E = 2 × 10⁵ MPa and λ = 100, the Euler buckling stress is about", ["197 MPa", "250 MPa", "98.7 MPa", "394 MPa"], "A", "π² × 2 × 10⁵/10⁴.", "Euler"],
        ["MEDIUM", "A 4 m pinned column with r = 40 mm has a slenderness ratio of", ["100", "80", "160", "50"], "A", "4000/40.", "Slenderness"],
        ["HARD", "A 5 m column fixed at both ends has an effective length (IS 800 recommended) of", ["3.25 m", "2.5 m", "4 m", "5 m"], "A", "0.65 × 5.", "Effective length"],
        ["HARD", "A slab base with w = 10 MPa, a = 100 mm, b = 80 mm and f_y = 250 MPa needs a thickness of about", ["30 mm", "20 mm", "40 mm", "25 mm"], "A", "√(2.5 × 10 × 8080 × 1.1/250).", "Slab base"],
      ],
    },
    "Beams and beam-columns": {
      lesson: [
        { id: "md", type: "formula", label: "Laterally supported beam (plastic or compact)", expression: "M_d = Z_p f_y / γ_m0  (≤ 1.2 Z_e f_y/γ_m0 for simply supported beams)" },
        { id: "vd", type: "formula", label: "Shear", expression: "V_d = A_v f_y / (√3 γ_m0);  'high shear' when V > 0.6 V_d" },
        { id: "ltb", type: "text", heading: "Lateral–torsional buckling and beam-columns", body: "Unbraced compression flanges can buckle sideways, lowering M_d. Beam-columns are checked with interaction formulas; the simplest linear form is P/P_d + M/M_d ≤ 1." },
      ],
      mcqs: [
        ["EASY", "A beam whose compression flange is laterally restrained is free from", ["lateral–torsional buckling", "bending", "shear", "deflection"], "A", "Restraint prevents it.", "Lateral restraint"],
        ["EASY", "The design shear strength of a web is", ["A_v f_y/(√3 γ_m0)", "A_v f_y/γ_m0", "0.6 A_v f_u", "A_v f_u/γ_m1"], "A", "von Mises shear yield.", "Shear"],
        ["MEDIUM", "Z_p = 650 × 10³ mm³ and f_y = 250 MPa give M_d of about", ["148 kN·m", "163 kN·m", "130 kN·m", "177 kN·m"], "A", "650 × 10³ × 250/1.1.", "Moment capacity"],
        ["MEDIUM", "A 300 × 7.5 mm web of f_y = 250 MPa has a shear strength of about", ["295 kN", "511 kN", "340 kN", "250 kN"], "A", "2250 × 250/(1.732 × 1.1).", "Shear"],
        ["HARD", "That web is in 'high shear' when V exceeds about", ["177 kN", "295 kN", "148 kN", "236 kN"], "A", "0.6 × 295.", "High shear"],
        ["HARD", "A beam-column has P/P_d = 0.4 and M/M_d = 0.5. By the linear interaction check it is", ["safe (0.9 ≤ 1)", "unsafe (0.9 > 1)", "exactly at failure", "unsafe in shear"], "A", "0.4 + 0.5.", "Interaction"],
      ],
    },
    "Bolted and welded connections": {
      lesson: [
        { id: "bolt", type: "formula", label: "Bolt in shear (bearing type)", expression: "V_dsb = f_ub A_nb n / (√3 γ_mb),  A_nb ≈ 0.78 × gross area through threads" },
        { id: "weld", type: "formula", label: "Fillet weld", expression: "throat = 0.7 s;  strength = f_u/(√3 γ_mw) × throat × length" },
        { id: "ecc", type: "text", heading: "Eccentric bolt groups", body: "Each bolt carries a direct share P/n plus a torsional force P e r/Σr² perpendicular to its radius; the critical bolt has the largest vector sum." },
        { id: "ex", type: "example", title: "Worked example", question: "M20 grade 4.6 bolt (f_ub = 400 MPa) in single shear through threads.", steps: ["A_nb = 0.78 × 314 ≈ 245 mm².", "400 × 245/(1.732 × 1.25)."], answer: "≈ 45.3 kN" },
      ],
      mcqs: [
        ["EASY", "The effective throat of a fillet weld of size s is", ["0.7s", "s", "0.5s", "1.4s"], "A", "45° triangle.", "Welds"],
        ["EASY", "A bearing-type bolt fails by", ["shear or bearing", "yielding of the weld", "slip only", "buckling"], "A", "Two modes.", "Bolts"],
        ["MEDIUM", "An M20 grade 4.6 bolt in single shear through threads has a strength of about", ["45.3 kN", "58 kN", "36.2 kN", "90.5 kN"], "A", "400 × 245/(√3 × 1.25).", "Bolt shear"],
        ["MEDIUM", "A 6 mm shop fillet weld 200 mm long with f_u = 410 MPa has a strength of about", ["159 kN", "227 kN", "113 kN", "190 kN"], "A", "189.4 MPa × 4.2 × 200.", "Weld strength"],
        ["HARD", "Four bolts at the corners of a 100 mm square carry 100 kN at 150 mm eccentricity. The critical bolt force is about", ["72.9 kN", "53 kN", "78 kN", "62.5 kN"], "A", "Direct 25 kN plus torsional 53 kN at 45°.", "Eccentric connection"],
        ["HARD", "How many 45.3 kN bolts carry a 300 kN shear?", ["7", "6", "8", "5"], "A", "300/45.3 = 6.6, round up.", "Bolt count"],
      ],
    },
    "Plastic analysis of beams and frames": {
      lesson: [
        { id: "mp", type: "formula", label: "Plastic moment", expression: "M_p = Z_p f_y;  hinges for complete collapse = degree of indeterminacy + 1" },
        { id: "loads", type: "table", caption: "Collapse loads", headers: ["Beam", "Collapse load"], rows: [["Simply supported, central W", "4M_p/L"], ["Fixed, central W", "8M_p/L"], ["Fixed, UDL", "16M_p/L²"], ["Propped cantilever, central W", "6M_p/L"], ["Propped cantilever, UDL", "11.66M_p/L²"]] },
        { id: "frames", type: "text", heading: "Portal frames", body: "Check beam, sway and combined mechanisms; the true collapse load is the smallest found (upper-bound theorem)." },
      ],
      mcqs: [
        ["EASY", "Complete collapse of an indeterminate beam needs how many plastic hinges?", ["Degree of indeterminacy + 1", "Degree of indeterminacy", "One", "Three always"], "A", "Then it becomes a mechanism.", "Mechanisms"],
        ["EASY", "The plastic moment of a section is", ["Z_p f_y", "Z_e f_y", "Z_p f_u", "I f_y"], "A", "Fully yielded section.", "Plastic moment"],
        ["MEDIUM", "A 6 m fixed beam with M_p = 120 kN·m collapses under a central load of", ["160 kN", "80 kN", "120 kN", "240 kN"], "A", "8M_p/L.", "Fixed beam"],
        ["MEDIUM", "A 6 m simply supported beam with M_p = 120 kN·m collapses under a central load of", ["80 kN", "160 kN", "40 kN", "120 kN"], "A", "4M_p/L.", "Simply supported"],
        ["HARD", "A 6 m fixed beam with M_p = 120 kN·m collapses under a UDL of about", ["53.3 kN/m", "26.7 kN/m", "40 kN/m", "80 kN/m"], "A", "16M_p/L².", "Fixed beam"],
        ["HARD", "A 6 m propped cantilever with M_p = 120 kN·m collapses under a central load of", ["120 kN", "160 kN", "80 kN", "100 kN"], "A", "6M_p/L.", "Propped cantilever"],
      ],
    },
  },
};
