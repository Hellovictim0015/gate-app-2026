// XE · Engineering Mathematics, Fluid Mechanics, Materials Science, Solid Mechanics and Thermodynamics topics not shared
// with other branches: lessons and practice MCQs (original content). Keyed by subject, then topic, exactly as in
// db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const XE_CORE: Record<string, Record<string, TopicContent>> = {
  Calculus: {
    "Areas and volumes by integration": {
      lesson: [
        { id: "f", type: "formula", label: "Formulas", expression: "area between curves A = ∫ₐᵇ [f(x) − g(x)] dx;  disc method V = π∫ y² dx;  shell method V = 2π∫ x·y dx;  arc length s = ∫√(1 + y′²) dx;  Pappus: V = 2π ȳ A" },
        { id: "ex", type: "example", title: "Solid of revolution", question: "Rotate y = x², 0 ≤ x ≤ 1, about the x-axis.", steps: ["V = π∫₀¹ x⁴ dx = π/5"], answer: "π/5 ≈ 0.628" },
      ],
      mcqs: [
        ["EASY", "The area under y = x² from 0 to 1 is", ["1/3", "1/2", "1", "2/3"], "A", "x³/3.", "Areas"],
        ["EASY", "Rotating y = f(x) about the x-axis, the disc method gives V =", ["π∫ y² dx", "2π∫ y dx", "∫ y² dx", "π∫ y dx"], "A", "Discs.", "Volumes"],
        ["MEDIUM", "Rotating y = x², 0 ≤ x ≤ 1, about the x-axis gives volume", ["π/5", "π/3", "π/2", "2π/5"], "A", "π∫x⁴.", "Volumes"],
        ["MEDIUM", "The area between y = x and y = x² from 0 to 1 is", ["1/6", "1/3", "1/2", "1/4"], "A", "1/2 − 1/3.", "Areas"],
        ["HARD", "Rotating the region under y = r for 0 ≤ x ≤ h about the x-axis gives a", ["cylinder of volume πr²h", "cone of volume πr²h/3", "sphere", "torus"], "A", "Constant radius.", "Volumes"],
        ["HARD", "By Pappus' theorem, a circle of radius a whose centre is at distance R from the axis generates a torus of volume", ["2π²Ra²", "πRa²", "4πRa", "2πRa²/3"], "A", "2πR × πa².", "Pappus"],
      ],
    },
  },
  "Ordinary Differential Equations": {
    "Wronskian and variation of parameters": {
      lesson: [
        { id: "w", type: "formula", label: "Wronskian", expression: "W(y₁, y₂) = y₁y₂′ − y₂y₁′;  W ≠ 0 ⇒ linearly independent solutions;  Abel: W = C·exp(−∫p dx) for y″ + p y′ + q y = 0" },
        { id: "vp", type: "formula", label: "Variation of parameters (for y″ + p y′ + q y = g)", expression: "y_p = −y₁∫(y₂g/W) dx + y₂∫(y₁g/W) dx" },
        { id: "ex", type: "example", title: "Wronskians", question: "Find W(eˣ, e²ˣ) and W(cos x, sin x).", steps: ["eˣ·2e²ˣ − e²ˣ·eˣ = e³ˣ", "cos²x + sin²x = 1"], answer: "e³ˣ and 1 (both pairs independent)" },
      ],
      mcqs: [
        ["EASY", "Two solutions are linearly independent if their Wronskian is", ["non-zero", "zero everywhere", "negative", "constant 1 only"], "A", "Test.", "Wronskian"],
        ["EASY", "W(cos x, sin x) equals", ["1", "0", "cos 2x", "−1"], "A", "cos² + sin².", "Wronskian"],
        ["MEDIUM", "W(eˣ, e²ˣ) equals", ["e³ˣ", "e²ˣ", "2e³ˣ", "0"], "A", "Computation.", "Wronskian"],
        ["MEDIUM", "Variation of parameters can handle forcing terms such as", ["sec x and tan x", "only polynomials", "only exponentials", "only constants"], "A", "General method.", "Variation of parameters"],
        ["HARD", "For y″ + y = sec x, a particular solution is", ["cos x ln|cos x| + x sin x", "x cos x", "sin x ln|sin x|", "tan x"], "A", "Variation of parameters.", "Variation of parameters"],
        ["HARD", "Abel's formula shows that the Wronskian of y″ + p(x)y′ + q(x)y = 0 is", ["C·exp(−∫p dx)", "always 1", "C·exp(∫q dx)", "zero"], "A", "Abel.", "Wronskian"],
      ],
    },
  },
  "Fluid Mechanics": {
    "Classification of fluids and flows": {
      lesson: [
        { id: "def", type: "text", heading: "What is a fluid?", body: "A fluid deforms continuously under any shear stress, however small. Viscosity relates shear stress to rate of strain; Newtonian fluids have constant viscosity, non-Newtonian fluids do not." },
        { id: "tab", type: "table", caption: "Classifications", headers: ["Contrast", "Criterion"], rows: [["Viscous vs inviscid", "Whether viscous effects matter (inviscid is an idealisation outside boundary layers)"], ["Incompressible vs compressible", "Density changes negligible for Mach < ≈ 0.3"], ["Internal vs external", "Bounded by walls (pipes) vs flow over bodies"], ["Steady vs unsteady", "Properties at a point independent of time or not"], ["Laminar vs turbulent", "Orderly layers vs chaotic eddies; pipe flow laminar below Re ≈ 2300"], ["Uniform vs non-uniform", "Velocity independent of position along flow or not"]] },
      ],
      mcqs: [
        ["EASY", "A fluid is a substance that", ["deforms continuously under shear stress", "resists shear like a solid", "is always a liquid", "has no viscosity"], "A", "Definition.", "Fluids"],
        ["EASY", "Pipe flow is usually laminar below a Reynolds number of about", ["2300", "23", "23,000", "230,000"], "A", "Transition.", "Flows"],
        ["MEDIUM", "Air flow can be treated as incompressible when the Mach number is below about", ["0.3", "1", "3", "0.03"], "A", "< 5% density change.", "Flows"],
        ["MEDIUM", "Flow in which velocity at a point does not change with time is", ["steady", "uniform", "laminar", "inviscid"], "A", "Definition.", "Flows"],
        ["HARD", "Flow over an aircraft wing is an example of", ["external flow", "internal flow", "open-channel flow", "pipe flow"], "A", "Around a body.", "Flows"],
        ["HARD", "Uniform flow means velocity does not change with", ["position along the flow", "time", "temperature", "pressure"], "A", "Spatial.", "Flows"],
      ],
    },
    "Vorticity, stream function and circulation": {
      lesson: [
        { id: "f", type: "formula", label: "Definitions (2-D)", expression: "vorticity ω = ∇ × V, ω_z = ∂v/∂x − ∂u/∂y (angular velocity = ω/2);  stream function u = ∂ψ/∂y, v = −∂ψ/∂x;  circulation Γ = ∮V·dl = ∬ω dA" },
        { id: "txt", type: "text", heading: "Meaning", body: "The stream function automatically satisfies 2-D incompressible continuity; lines of constant ψ are streamlines and the difference ψ₂ − ψ₁ equals the volume flow rate per unit depth between them. Irrotational flow has ω = 0. Stokes' theorem links circulation around a curve to the vorticity enclosed." },
        { id: "ex", type: "example", title: "Simple shear", question: "u = y, v = 0.", steps: ["ω_z = 0 − 1"], answer: "ω_z = −1 s⁻¹ (rotational flow)" },
      ],
      mcqs: [
        ["EASY", "An irrotational flow has", ["zero vorticity", "zero velocity", "constant pressure", "zero stream function"], "A", "Definition.", "Vorticity"],
        ["EASY", "Lines of constant stream function are", ["streamlines", "equipotential lines", "pathlines only in unsteady flow", "isobars"], "A", "Definition.", "Stream function"],
        ["MEDIUM", "For u = y and v = 0, the vorticity ω_z is", ["−1", "1", "0", "2"], "A", "∂v/∂x − ∂u/∂y.", "Vorticity"],
        ["MEDIUM", "The difference in stream function between two streamlines equals", ["the volume flow rate per unit depth", "the pressure difference", "the vorticity", "zero"], "A", "Property.", "Stream function"],
        ["HARD", "Circulation around a closed curve equals", ["the vorticity flux through the enclosed area", "zero always", "the pressure drop", "the kinetic energy"], "A", "Stokes' theorem.", "Circulation"],
        ["HARD", "A fluid element's angular velocity equals", ["half the vorticity", "the vorticity", "twice the vorticity", "the circulation"], "A", "ω/2.", "Vorticity"],
      ],
    },
    "Elementary potential flows: uniform flow, source, sink and vortex": {
      lesson: [
        { id: "tab", type: "table", caption: "Building blocks", headers: ["Flow", "Potential and stream function"], rows: [["Uniform (U in x)", "φ = Ux, ψ = Uy"], ["Source / sink (strength m)", "φ = (m/2π) ln r, ψ = (m/2π)θ; v_r = m/(2πr) (sink: negative m)"], ["Free vortex (circulation Γ)", "φ = (Γ/2π)θ, ψ = −(Γ/2π) ln r; v_θ = Γ/(2πr)"], ["Doublet", "Source–sink pair in the limit"]] },
        { id: "sup", type: "text", heading: "Superposition", body: "Because ∇²φ = 0 is linear, flows add: uniform + source gives a Rankine half-body; uniform + doublet gives flow past a circular cylinder, with surface speed 2U sin θ and Cp = 1 − 4 sin²θ; adding a vortex produces lift L′ = ρUΓ (Kutta–Joukowski). Inviscid theory predicts zero drag (d'Alembert's paradox)." },
      ],
      mcqs: [
        ["EASY", "Potential flows satisfy", ["Laplace's equation", "the Navier–Stokes equation with viscosity", "the heat equation", "the wave equation"], "A", "∇²φ = 0.", "Theory"],
        ["EASY", "For a source, radial velocity varies with r as", ["1/r", "r", "1/r²", "constant"], "A", "m/(2πr).", "Source"],
        ["MEDIUM", "The maximum surface velocity on a cylinder in uniform flow U is", ["2U", "U", "3U", "U/2"], "A", "θ = 90°.", "Cylinder"],
        ["MEDIUM", "Uniform flow plus a doublet models flow around a", ["circular cylinder", "half-body", "flat plate", "sphere in 2-D only"], "A", "Superposition.", "Superposition"],
        ["HARD", "The pressure coefficient at the top of a cylinder (θ = 90°) in potential flow is", ["−3", "1", "0", "−1"], "A", "1 − 4.", "Cylinder"],
        ["HARD", "The Kutta–Joukowski theorem gives lift per unit span as", ["ρUΓ", "½ρU²", "ρΓ/U", "zero"], "A", "Circulation.", "Lift"],
      ],
    },
  },
  "Structure of Materials": {
    "Close-packed structures, stacking and interstitial voids": {
      lesson: [
        { id: "tab", type: "table", caption: "Cubic and hexagonal structures", headers: ["Structure", "Atoms/cell, CN, APF, relation"], rows: [["Simple cubic", "1, 6, 0.52, a = 2r"], ["BCC", "2, 8, 0.68, a = 4r/√3"], ["FCC (CCP, ABCABC…)", "4, 12, 0.74, a = 2√2 r"], ["HCP (ABAB…)", "6, 12, 0.74, ideal c/a = 1.633"]] },
        { id: "v", type: "text", heading: "Voids", body: "Close-packed structures contain octahedral and tetrahedral voids: per FCC cell, 4 octahedral and 8 tetrahedral. The largest sphere fitting is r/R = 0.414 (octahedral) and 0.225 (tetrahedral). Density ρ = nA/(V_c N_A)." },
        { id: "ex", type: "example", title: "Density of copper", question: "FCC, a = 0.3615 nm, A = 63.55 g/mol.", steps: ["ρ = 4 × 63.55/[(3.615 × 10⁻⁸ cm)³ × 6.022 × 10²³]"], answer: "≈ 8.94 g/cm³" },
      ],
      mcqs: [
        ["EASY", "The atomic packing factor of FCC is", ["0.74", "0.68", "0.52", "0.34"], "A", "Close-packed.", "Structures"],
        ["EASY", "The coordination number of BCC is", ["8", "12", "6", "4"], "A", "Structure.", "Structures"],
        ["MEDIUM", "The stacking sequence of FCC is", ["ABCABC", "ABAB", "AAAA", "ABBA"], "A", "CCP.", "Stacking"],
        ["MEDIUM", "The number of octahedral voids per FCC unit cell is", ["4", "8", "2", "12"], "A", "One per atom.", "Voids"],
        ["HARD", "The critical radius ratio for an octahedral void is", ["0.414", "0.225", "0.732", "0.155"], "A", "Geometry.", "Voids"],
        ["HARD", "Copper (FCC, a = 0.3615 nm, A = 63.55) has density about", ["8.9 g/cm³", "7.9 g/cm³", "2.7 g/cm³", "11.3 g/cm³"], "A", "nA/(V N_A).", "Density"],
      ],
    },
    "Carbon structures: diamond, graphite, graphene, fullerenes and nanotubes": {
      lesson: [
        { id: "tab", type: "table", caption: "Carbon allotropes", headers: ["Form", "Structure and properties"], rows: [["Diamond", "sp³; diamond cubic = FCC lattice with 2-atom motif (8 atoms/cell, APF 0.34); hardest, insulating, high thermal conductivity"], ["Graphite", "sp² hexagonal layers (ABAB) bonded by van der Waals forces; anisotropic, lubricating, conductive in-plane"], ["Graphene", "Single atomic layer of graphite; very high mobility and strength"], ["Fullerene C₆₀", "12 pentagons and 20 hexagons (buckyball)"], ["Carbon nanotubes", "Rolled graphene; chirality (n, m): armchair (n = n) metallic, zigzag (n, 0); metallic when (n − m) is divisible by 3"]] },
      ],
      mcqs: [
        ["EASY", "Carbon atoms in diamond are", ["sp³ hybridised", "sp² hybridised", "sp hybridised", "ionic"], "A", "Tetrahedral.", "Diamond"],
        ["EASY", "A single layer of graphite is", ["graphene", "fullerene", "diamond", "a nanotube"], "A", "2-D carbon.", "Graphene"],
        ["MEDIUM", "C₆₀ contains how many pentagons?", ["12", "20", "6", "60"], "A", "Euler's rule.", "Fullerene"],
        ["MEDIUM", "Graphite is a good lubricant because", ["layers are held by weak van der Waals forces", "it is sp³", "it is ionic", "it is amorphous"], "A", "Easy sliding.", "Graphite"],
        ["HARD", "The diamond cubic structure has how many atoms per unit cell?", ["8", "4", "2", "6"], "A", "FCC + 2-atom motif.", "Diamond"],
        ["HARD", "A (9, 0) zigzag carbon nanotube is", ["metallic, since 9 − 0 is divisible by 3", "semiconducting", "insulating", "superconducting always"], "A", "Chirality rule.", "Nanotubes"],
      ],
    },
    "Structure of glasses and amorphous materials": {
      lesson: [
        { id: "txt", type: "text", heading: "Glass structure", body: "Glasses lack long-range order. In silica, SiO₄ tetrahedra share corners in a random network (crystalline forms such as quartz and cristobalite order the same tetrahedra). Network formers (SiO₂, B₂O₃, P₂O₅) build the network; modifiers (Na₂O, CaO) break Si–O–Si bridges, creating non-bridging oxygens and lowering viscosity and melting temperature. Zachariasen's rules describe glass-forming oxides." },
        { id: "tab", type: "table", caption: "Glasses", headers: ["Glass", "Features"], rows: [["Fused silica", "Pure SiO₂; high softening point, very low thermal expansion"], ["Soda-lime glass", "≈ 72% SiO₂, 14% Na₂O, 10% CaO; windows and bottles"], ["Borosilicate", "Low expansion, thermal-shock resistant"], ["Viscosity points", "Strain, annealing (≈ 10¹² Pa·s), softening and working points"]] },
      ],
      mcqs: [
        ["EASY", "Glasses lack", ["long-range order", "short-range order", "atoms", "bonds"], "A", "Amorphous.", "Structure"],
        ["EASY", "The main component of soda-lime glass is", ["SiO₂", "Na₂O", "CaO", "B₂O₃"], "A", "≈ 72%.", "Composition"],
        ["MEDIUM", "Na₂O in silicate glass acts as a", ["network modifier", "network former", "nucleating agent only", "colourant only"], "A", "Breaks bridges.", "Structure"],
        ["MEDIUM", "Adding modifiers to silica generally", ["lowers viscosity and working temperature", "raises melting point", "creates long-range order", "removes oxygen"], "A", "Non-bridging oxygens.", "Structure"],
        ["HARD", "Fused silica has excellent thermal shock resistance because of its", ["very low thermal expansion", "high density", "high Na content", "crystallinity"], "A", "Low α.", "Properties"],
        ["HARD", "B₂O₃ in glass is a", ["network former", "network modifier", "metal", "dopant only"], "A", "Glass former.", "Structure"],
      ],
    },
    "Solid solutions and Hume-Rothery rules": {
      lesson: [
        { id: "types", type: "text", heading: "Types", body: "In substitutional solid solutions solute atoms replace solvent atoms (Cu–Ni, complete); in interstitial solid solutions small atoms (C, N, H, B) occupy voids. Carbon dissolves up to ≈ 0.022 wt% in BCC α-iron but ≈ 2.14 wt% in FCC γ-iron because FCC octahedral voids are larger. Vegard's law: lattice parameter varies linearly with composition." },
        { id: "hr", type: "table", caption: "Hume-Rothery rules for extensive substitutional solubility", headers: ["Factor", "Condition"], rows: [["Atomic size", "Radius difference < ≈ 15%"], ["Crystal structure", "Same structure"], ["Electronegativity", "Similar"], ["Valence", "Similar; a metal dissolves a higher-valence metal more readily than vice versa"]] },
      ],
      mcqs: [
        ["EASY", "Carbon in iron forms an", ["interstitial solid solution", "substitutional solid solution", "intermetallic only", "ionic compound"], "A", "Small atom.", "Types"],
        ["EASY", "Cu and Ni show complete solid solubility because they", ["satisfy the Hume-Rothery rules", "differ greatly in size", "have different structures", "are ionic"], "A", "Similar.", "Hume-Rothery"],
        ["MEDIUM", "The Hume-Rothery size criterion requires radius difference below about", ["15%", "50%", "1%", "30%"], "A", "Rule.", "Hume-Rothery"],
        ["MEDIUM", "Carbon solubility is higher in γ-iron than α-iron because", ["FCC octahedral voids are larger", "BCC packs more densely", "γ is magnetic", "α is liquid"], "A", "Void size.", "Types"],
        ["HARD", "Vegard's law states that lattice parameter varies", ["linearly with composition", "exponentially", "inversely", "not at all"], "A", "Empirical.", "Properties"],
        ["HARD", "Maximum carbon solubility in γ-iron is about", ["2.14 wt%", "0.022 wt%", "6.67 wt%", "0.8 wt%"], "A", "Fe–C diagram.", "Types"],
      ],
    },
  },
  "Properties of Materials": {
    "Thermal conductivity, expansion and thermoelectricity": {
      lesson: [
        { id: "f", type: "formula", label: "Relations", expression: "Dulong–Petit: C ≈ 3R ≈ 25 J/mol·K;  Wiedemann–Franz: κ/(σT) = L ≈ 2.44 × 10⁻⁸ W·Ω/K²;  diffusivity α = k/(ρcₚ);  ΔL = α_L L ΔT;  thermal stress σ = Eα_LΔT;  ZT = S²σT/κ" },
        { id: "txt", type: "text", heading: "Mechanisms", body: "Heat is carried by free electrons in metals and by phonons in insulators (diamond is exceptional). Thermal expansion arises from the anharmonic interatomic potential. Thermoelectric effects: Seebeck (voltage from temperature difference), Peltier (heat pumped by current), Thomson; good thermoelectrics need high S and σ but low κ." },
        { id: "ex", type: "example", title: "Wiedemann–Franz", question: "Copper σ = 5.96 × 10⁷ S/m at 300 K.", steps: ["κ = 2.44 × 10⁻⁸ × 5.96 × 10⁷ × 300"], answer: "≈ 436 W/m·K (measured ≈ 400)" },
      ],
      mcqs: [
        ["EASY", "In metals heat is carried mainly by", ["free electrons", "phonons only", "photons", "ions"], "A", "Electrons.", "Mechanisms"],
        ["EASY", "The Dulong–Petit molar heat capacity is about", ["25 J/mol·K", "8.3 J/mol·K", "100 J/mol·K", "3 J/mol·K"], "A", "3R.", "Heat capacity"],
        ["MEDIUM", "The Wiedemann–Franz law relates thermal conductivity to", ["electrical conductivity and temperature", "density", "elastic modulus", "magnetic susceptibility"], "A", "Lorenz number.", "Conductivity"],
        ["MEDIUM", "Thermal expansion originates from", ["anharmonicity of interatomic potentials", "free electrons", "magnetism", "defects only"], "A", "Asymmetric well.", "Expansion"],
        ["HARD", "A steel bar (E = 200 GPa, α = 12 × 10⁻⁶/K) fully constrained and heated 50 K develops stress of", ["120 MPa", "12 MPa", "1.2 GPa", "60 MPa"], "A", "EαΔT.", "Thermal stress"],
        ["HARD", "Generation of a voltage by a temperature difference is the", ["Seebeck effect", "Peltier effect", "Hall effect", "Joule effect"], "A", "Thermocouples.", "Thermoelectricity"],
      ],
    },
    "Optical properties of materials": {
      lesson: [
        { id: "f", type: "formula", label: "Relations", expression: "n = c/v;  normal-incidence reflectance R = [(n − 1)/(n + 1)]²;  Beer–Lambert I = I₀e^(−αx);  absorption edge λ_c (nm) = 1240/E_g (eV);  critical angle sin θ_c = n₂/n₁" },
        { id: "txt", type: "text", heading: "Behaviour", body: "Metals reflect strongly because free electrons respond to light below the plasma frequency. Insulators and semiconductors absorb photons with energy above the band gap: materials with E_g > 3.1 eV are transparent to visible light, silicon (1.1 eV) absorbs visible light. Luminescence and LEDs emit photons on electron–hole recombination; optical fibres guide light by total internal reflection." },
        { id: "ex", type: "example", title: "Glass reflection", question: "n = 1.5 in air at normal incidence.", steps: ["R = (0.5/2.5)²"], answer: "4% per surface" },
      ],
      mcqs: [
        ["EASY", "Refractive index is defined as", ["c/v", "v/c", "c·v", "1/c"], "A", "Definition.", "Basics"],
        ["EASY", "Metals are opaque and shiny mainly because of", ["free electrons", "large band gaps", "phonons", "grain boundaries"], "A", "Reflection.", "Behaviour"],
        ["MEDIUM", "Glass with n = 1.5 reflects at normal incidence about", ["4%", "40%", "0.4%", "15%"], "A", "[(n − 1)/(n + 1)]².", "Reflection"],
        ["MEDIUM", "Silicon (E_g = 1.1 eV) absorbs light of wavelength shorter than about", ["1130 nm", "400 nm", "2000 nm", "550 nm"], "A", "1240/1.1.", "Absorption"],
        ["HARD", "A material is transparent to all visible light if its band gap exceeds about", ["3.1 eV", "1.1 eV", "0.5 eV", "10 eV"], "A", "400 nm photon.", "Absorption"],
        ["HARD", "Optical fibres confine light by", ["total internal reflection", "absorption", "diffraction only", "luminescence"], "A", "n_core > n_cladding.", "Applications"],
      ],
    },
  },
  "Characterisation of Materials": {
    "Spectroscopic techniques and band-gap measurement": {
      lesson: [
        { id: "tab", type: "table", caption: "Techniques", headers: ["Technique", "Information"], rows: [["UV–Vis absorption", "Electronic transitions, band gap (Tauc plot)"], ["Infrared (FTIR)", "Vibrations of functional groups (requires dipole change)"], ["Raman", "Inelastic scattering (requires polarisability change); complementary to IR; graphene D and G bands"], ["EDS (in SEM/TEM)", "Characteristic X-rays → elemental composition (Moseley's law)"]] },
        { id: "tauc", type: "formula", label: "Tauc relation", expression: "(αhν)^(1/n) ∝ (hν − E_g): n = 1/2 for direct, n = 2 for indirect allowed transitions;  E (eV) = 1240/λ (nm)" },
      ],
      mcqs: [
        ["EASY", "Band gaps are commonly measured using", ["UV–Vis spectroscopy", "tensile testing", "hardness testing", "dilatometry"], "A", "Absorption edge.", "Band gap"],
        ["EASY", "EDS provides", ["elemental composition", "crystal structure", "hardness", "thermal conductivity"], "A", "Characteristic X-rays.", "EDS"],
        ["MEDIUM", "An absorption edge at 413 nm corresponds to a band gap of about", ["3.0 eV", "1.5 eV", "4.1 eV", "2.0 eV"], "A", "1240/413.", "Band gap"],
        ["MEDIUM", "IR spectroscopy detects vibrations that change the", ["dipole moment", "polarisability only", "nuclear spin", "mass"], "A", "Selection rule.", "IR vs Raman"],
        ["HARD", "In a Tauc plot for a direct allowed transition one plots", ["(αhν)² against hν", "(αhν)^(1/2) against hν", "α against λ", "log α against hν"], "A", "n = 1/2.", "Band gap"],
        ["HARD", "Raman spectroscopy relies on", ["inelastic scattering of light", "absorption of X-rays", "electron diffraction", "magnetic resonance"], "A", "Stokes shift.", "Raman"],
      ],
    },
    "Thermal analysis: thermogravimetry and calorimetry": {
      lesson: [
        { id: "tab", type: "table", caption: "Techniques", headers: ["Method", "Measures"], rows: [["TGA", "Mass change vs temperature: moisture, decomposition, filler or ash content"], ["DSC", "Heat flow: Tg (step), melting (endotherm), crystallisation (exotherm), cure"], ["DTA", "Temperature difference from a reference"], ["DMA", "Storage and loss moduli, tan δ peaks"], ["Dilatometry", "Dimensional change, expansion coefficient"]] },
        { id: "f", type: "formula", label: "Crystallinity from DSC", expression: "% crystallinity = ΔH_m/ΔH_m° × 100 (ΔH_m° for 100% crystalline polymer)" },
        { id: "ex", type: "example", title: "Polyethylene", question: "Measured ΔH_m = 100 J/g; ΔH_m° = 293 J/g.", steps: ["100/293"], answer: "≈ 34% crystalline" },
      ],
      mcqs: [
        ["EASY", "TGA measures", ["mass change with temperature", "heat flow", "modulus", "colour"], "A", "Thermogravimetry.", "Techniques"],
        ["EASY", "Melting appears in DSC as an", ["endothermic peak", "exothermic peak", "step change", "mass loss"], "A", "Heat absorbed.", "DSC"],
        ["MEDIUM", "The glass transition appears in DSC as", ["a step in heat flow (heat capacity change)", "a sharp peak", "mass loss", "no signal"], "A", "Cp change.", "DSC"],
        ["MEDIUM", "PE with ΔH_m = 100 J/g (ΔH_m° = 293 J/g) is about", ["34% crystalline", "66% crystalline", "100% crystalline", "3% crystalline"], "A", "Ratio.", "DSC"],
        ["HARD", "Filler content of a polymer composite is commonly found by", ["TGA residue after burning off the polymer", "DSC melting", "DMA", "XRD"], "A", "Ash.", "TGA"],
        ["HARD", "Cold crystallisation during DSC heating appears as an", ["exothermic peak", "endothermic peak", "step", "mass gain"], "A", "Heat released.", "DSC"],
      ],
    },
  },
  "Processing of Materials": {
    "Silicon processing: purification, crystal growth, oxidation, doping and lithography": {
      lesson: [
        { id: "seq", type: "table", caption: "Process chain", headers: ["Step", "Notes"], rows: [["Metallurgical-grade Si", "Carbothermic reduction of quartz in an arc furnace (≈ 98–99%)"], ["Electronic-grade Si", "Siemens process: trichlorosilane purification and CVD (9N purity)"], ["Zone refining", "Impurities with segregation coefficient k = C_s/C_l < 1 move with the molten zone"], ["Single-crystal growth", "Czochralski pulling from melt; float-zone for higher purity"], ["Thermal oxidation", "Dry or wet; Deal–Grove linear then parabolic growth; Si consumed ≈ 44% of oxide thickness"], ["Doping", "Diffusion or ion implantation: B (p-type), P and As (n-type)"], ["Photolithography", "Resist coating, mask exposure, development and etching; resolution ∝ λ/NA"]] },
      ],
      mcqs: [
        ["EASY", "Single-crystal silicon is mainly grown by the", ["Czochralski method", "Bessemer process", "Hall–Héroult process", "Kroll process"], "A", "Crystal pulling.", "Crystal growth"],
        ["EASY", "Boron doping makes silicon", ["p-type", "n-type", "insulating", "metallic"], "A", "Acceptor.", "Doping"],
        ["MEDIUM", "Zone refining works for impurities with segregation coefficient", ["k < 1", "k = 1", "k > 10 only", "k = 0 only"], "A", "Impurities stay in liquid.", "Purification"],
        ["MEDIUM", "Electronic-grade silicon is produced by the", ["Siemens process", "Czochralski process", "blast furnace", "Bayer process"], "A", "Trichlorosilane CVD.", "Purification"],
        ["HARD", "During thermal oxidation, the silicon consumed is about", ["44% of the oxide thickness", "100%", "10%", "200%"], "A", "Volume ratio.", "Oxidation"],
        ["HARD", "Thick oxides grow according to the Deal–Grove model at a rate that is", ["parabolic (diffusion-limited)", "linear forever", "exponential", "zero"], "A", "Diffusion through oxide.", "Oxidation"],
      ],
    },
  },
  "Degradation of Materials": {
    "Polymer degradation: swelling, bond rupture and weathering": {
      lesson: [
        { id: "tab", type: "table", caption: "Mechanisms", headers: ["Mechanism", "Notes"], rows: [["Swelling and dissolution", "Solvent uptake when solubility parameters are similar; crosslinked polymers swell but do not dissolve"], ["Radiation (UV, γ)", "Chain scission or crosslinking"], ["Thermal degradation", "Depolymerisation (PMMA), side-group elimination (PVC dehydrochlorination)"], ["Oxidation", "Free-radical auto-oxidation; antioxidants inhibit"], ["Hydrolysis", "Polyesters and polyamides attacked by water"], ["Weathering", "Combined UV, heat and moisture; protected by UV absorbers, HALS, carbon black"], ["Ozone cracking", "Unsaturated rubbers under strain"]] },
      ],
      mcqs: [
        ["EASY", "Crosslinked polymers in a good solvent", ["swell but do not dissolve", "dissolve completely", "do nothing", "melt"], "A", "Network.", "Swelling"],
        ["EASY", "UV stabilisers protect polymers against", ["weathering", "corrosion of metals", "creep only", "fatigue only"], "A", "Photo-degradation.", "Weathering"],
        ["MEDIUM", "PVC degrades thermally mainly by", ["dehydrochlorination", "depolymerisation to monomer", "hydrolysis", "oxidation of metal"], "A", "HCl loss.", "Thermal"],
        ["MEDIUM", "Polyesters are susceptible to", ["hydrolysis", "ozone cracking", "dehydrochlorination", "rusting"], "A", "Ester bonds.", "Hydrolysis"],
        ["HARD", "HALS are", ["hindered amine light stabilisers", "halogenated flame retardants", "heat-activated lubricants", "hydrolysis agents"], "A", "Radical scavengers.", "Weathering"],
        ["HARD", "PMMA heated strongly tends to", ["depolymerise to monomer", "crosslink", "release HCl", "hydrolyse"], "A", "Unzipping.", "Thermal"],
      ],
    },
  },
  "Mechanics of Rigid Bodies": {
    "Equivalent force systems and moments": {
      lesson: [
        { id: "f", type: "formula", label: "Moments", expression: "M_O = r × F;  couple moment = F·d (free vector);  Varignon: moment of resultant = sum of moments of components" },
        { id: "txt", type: "text", heading: "Equivalence", body: "Any force system can be reduced to a single resultant force plus a couple at a chosen point (force–couple system), or in general a wrench. Two systems are equivalent if they have the same resultant force and the same moment about any one point. A distributed load is equivalent to its total acting at the centroid of the load diagram." },
        { id: "ex", type: "example", title: "Distributed load", question: "UDL of 5 kN/m over 4 m from a support.", steps: ["Resultant 20 kN", "Acts 2 m from the support: moment 40 kN·m"], answer: "20 kN at 2 m (40 kN·m)" },
      ],
      mcqs: [
        ["EASY", "The moment of a 10 kN force with a 2 m perpendicular arm is", ["20 kN·m", "5 kN·m", "12 kN·m", "10 kN·m"], "A", "F × d.", "Moments"],
        ["EASY", "A couple produces", ["pure rotation tendency", "net translation", "no effect", "a resultant force"], "A", "Zero resultant force.", "Couples"],
        ["MEDIUM", "A UDL of 5 kN/m over 4 m is equivalent to", ["20 kN at the mid-length", "5 kN at the end", "20 kN at the end", "10 kN at mid-length"], "A", "Centroid.", "Distributed loads"],
        ["MEDIUM", "Varignon's theorem states that the moment of a resultant equals", ["the sum of moments of its components", "zero", "the resultant force", "the product of forces"], "A", "Theorem.", "Moments"],
        ["HARD", "A triangular load rising from 0 to w over length L has resultant", ["wL/2 at L/3 from the larger end", "wL at L/2", "wL/2 at L/2", "wL/3 at L/3"], "A", "Centroid of triangle.", "Distributed loads"],
        ["HARD", "Two force systems are equivalent if they have the same resultant force and", ["the same moment about any point", "the same number of forces", "equal magnitudes only", "the same point of application"], "A", "Definition.", "Equivalence"],
      ],
    },
    "Minimum potential energy and stability of equilibrium": {
      lesson: [
        { id: "f", type: "formula", label: "Principle", expression: "total potential Π = strain energy U + load potential V;  equilibrium: dΠ/dq = 0;  stable if d²Π/dq² > 0, unstable if < 0, neutral if = 0" },
        { id: "ex", type: "example", title: "Inverted pendulum with spring", question: "Rigid bar of length L, hinged at its base with rotational spring k, vertical load P at top: Π = ½kθ² + PL cos θ.", steps: ["d²Π/dθ² at θ = 0 is k − PL"], answer: "Stable if k > PL; critical load P_cr = k/L" },
      ],
      mcqs: [
        ["EASY", "At stable equilibrium total potential energy is a", ["minimum", "maximum", "zero", "saddle point always"], "A", "Principle.", "Stability"],
        ["EASY", "Equilibrium positions satisfy", ["dΠ/dq = 0", "Π = 0", "d²Π/dq² = 0 always", "q = 0"], "A", "Stationary.", "Equilibrium"],
        ["MEDIUM", "A ball balanced on top of a hill is in", ["unstable equilibrium", "stable equilibrium", "neutral equilibrium", "no equilibrium"], "A", "Maximum.", "Stability"],
        ["MEDIUM", "A ball on a flat horizontal surface is in", ["neutral equilibrium", "stable equilibrium", "unstable equilibrium", "dynamic instability"], "A", "Flat potential.", "Stability"],
        ["HARD", "For the spring-restrained inverted bar, the critical load is", ["k/L", "kL", "k/L²", "2k/L"], "A", "k − PL = 0.", "Buckling"],
        ["HARD", "The principle of minimum potential energy is equivalent to", ["the principle of virtual work for conservative systems", "Newton's third law only", "conservation of mass", "Hooke's law only"], "A", "Variational form.", "Principle"],
      ],
    },
  },
  "Mechanics of Deformable Bodies": {
    "Statically indeterminate members": {
      lesson: [
        { id: "txt", type: "text", heading: "Method", body: "When equilibrium equations are insufficient, add compatibility (deformation) conditions and force–displacement relations. Typical cases: propped cantilevers, bars fixed at both ends, composite bars sharing a load, and members restrained against thermal expansion." },
        { id: "tab", type: "table", caption: "Standard results", headers: ["Case", "Result"], rows: [["Propped cantilever, UDL w over L", "Prop reaction R = 3wL/8"], ["Bar fixed at both ends, axial load P at distance a from left (b from right)", "R_left = Pb/L, R_right = Pa/L"], ["Composite bar (equal strain)", "Load shares ∝ EA"], ["Bar restrained against temperature rise ΔT", "σ = EαΔT"]] },
        { id: "ex", type: "example", title: "Propped cantilever", question: "w = 10 kN/m, L = 4 m.", steps: ["R = 3 × 10 × 4/8"], answer: "15 kN at the prop" },
      ],
      mcqs: [
        ["EASY", "Statically indeterminate problems require", ["compatibility conditions", "only equilibrium", "only geometry", "no material data"], "A", "Extra equations.", "Method"],
        ["EASY", "A propped cantilever has a degree of indeterminacy of", ["1", "0", "2", "3"], "A", "One redundant.", "Method"],
        ["MEDIUM", "The prop reaction of a propped cantilever under UDL w is", ["3wL/8", "wL/2", "5wL/8", "wL/8"], "A", "Standard.", "Results"],
        ["MEDIUM", "In a composite bar under axial load, load is shared in proportion to", ["EA", "length", "density", "yield stress"], "A", "Equal strain.", "Results"],
        ["HARD", "For w = 10 kN/m and L = 4 m, the prop reaction is", ["15 kN", "20 kN", "25 kN", "5 kN"], "A", "3wL/8.", "Results"],
        ["HARD", "A bar fixed at both ends with load P at a = L/4 from the left has left reaction", ["3P/4", "P/4", "P/2", "P"], "A", "Pb/L.", "Results"],
      ],
    },
  },
  Thermodynamics: {
    "Carnot cycle and the thermodynamic temperature scale": {
      lesson: [
        { id: "f", type: "formula", label: "Carnot performance", expression: "η = 1 − T_L/T_H;  COP_R = T_L/(T_H − T_L);  COP_HP = T_H/(T_H − T_L);  Q_H/Q_L = T_H/T_L (Kelvin scale)" },
        { id: "txt", type: "text", heading: "Carnot principles", body: "The Carnot cycle has two reversible isothermal and two reversible adiabatic processes. No engine operating between two reservoirs can be more efficient than a reversible one, and all reversible engines between the same reservoirs have equal efficiency. This defines the thermodynamic (Kelvin) temperature scale, fixed by the triple point of water at 273.16 K." },
        { id: "ex", type: "example", title: "Limits", question: "Engine between 600 K and 300 K; refrigerator between 250 K and 300 K.", steps: ["η = 1 − 300/600 = 0.5", "COP_R = 250/50 = 5"], answer: "50% and 5" },
      ],
      mcqs: [
        ["EASY", "Carnot efficiency between 600 K and 300 K is", ["50%", "100%", "33%", "67%"], "A", "1 − 300/600.", "Efficiency"],
        ["EASY", "The Carnot cycle consists of two isothermal and two", ["reversible adiabatic processes", "isobaric processes", "isochoric processes", "throttling processes"], "A", "Definition.", "Cycle"],
        ["MEDIUM", "COP of a Carnot refrigerator between 250 K and 300 K is", ["5", "6", "0.83", "1.2"], "A", "T_L/(T_H − T_L).", "COP"],
        ["MEDIUM", "COP of a Carnot heat pump between 250 K and 300 K is", ["6", "5", "1.2", "0.2"], "A", "T_H/ΔT.", "COP"],
        ["HARD", "The thermodynamic temperature scale is based on", ["Q_H/Q_L = T_H/T_L for reversible engines", "mercury expansion", "ideal gas only", "resistance of platinum"], "A", "Kelvin.", "Scale"],
        ["HARD", "Two reversible engines between the same reservoirs", ["have equal efficiency", "differ by working fluid", "differ by speed", "can exceed Carnot"], "A", "Carnot principle.", "Principles"],
      ],
    },
    "Ideal gas mixtures: Dalton's and Amagat's laws": {
      lesson: [
        { id: "f", type: "formula", label: "Mixture relations", expression: "Dalton: p = Σpᵢ (at mixture T, V);  Amagat: V = ΣVᵢ (at mixture T, p);  yᵢ = pᵢ/p = Vᵢ/V;  M = ΣyᵢMᵢ;  R_mix = R_u/M;  ΔS_mix = −R_u Σnᵢ ln yᵢ" },
        { id: "ex", type: "example", title: "Air", question: "Air ≈ 21% O₂, 79% N₂ by mole at 100 kPa.", steps: ["p_O₂ = 21 kPa", "M = 0.21 × 32 + 0.79 × 28.01 ≈ 28.85"], answer: "21 kPa; M ≈ 28.85 kg/kmol" },
        { id: "note", type: "callout", variant: "note", body: "Mixing 1 mol each of two different ideal gases at equal T and p generates entropy −R(2 ln 0.5) ≈ 11.5 J/K — an irreversible process." },
      ],
      mcqs: [
        ["EASY", "Dalton's law states that total pressure equals", ["the sum of partial pressures", "the product of pressures", "the largest pressure", "the average pressure"], "A", "Additive pressures.", "Dalton"],
        ["EASY", "Mole fraction of a component equals its", ["partial pressure divided by total pressure", "mass divided by total mass", "temperature ratio", "density"], "A", "yᵢ = pᵢ/p.", "Mixtures"],
        ["MEDIUM", "Partial pressure of O₂ in air at 100 kPa is about", ["21 kPa", "79 kPa", "100 kPa", "32 kPa"], "A", "0.21 × 100.", "Dalton"],
        ["MEDIUM", "Amagat's law adds component volumes at the mixture's", ["temperature and pressure", "temperature and volume", "density", "enthalpy"], "A", "Statement.", "Amagat"],
        ["HARD", "The apparent molar mass of air is about", ["28.85 kg/kmol", "32 kg/kmol", "28 kg/kmol", "14 kg/kmol"], "A", "Mole-weighted.", "Mixtures"],
        ["HARD", "Mixing 1 mol each of two different ideal gases at the same T and p generates entropy of about", ["11.5 J/K", "0", "5.8 J/K", "23 J/K"], "A", "−R Σn ln y.", "Entropy of mixing"],
      ],
    },
  },
};
