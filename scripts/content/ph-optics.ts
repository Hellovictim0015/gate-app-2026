// PH · Electromagnetic Theory, Optical Physics and Electronics topics not shared with other branches: lessons and
// practice MCQs (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const PH_OPTICS: Record<string, Record<string, TopicContent>> = {
  "Electromagnetic Theory": {
    "Laplace's equation and boundary value problems": {
      lesson: [
        { id: "lap", type: "text", heading: "Laplace's equation", body: "In charge-free regions the potential satisfies ∇²V = 0. By the uniqueness theorem, a solution matching the boundary conditions (V or ∂V/∂n on each surface) is the solution. Harmonic functions have no local extrema inside the region (Earnshaw: no stable electrostatic equilibrium for a point charge)." },
        { id: "sep", type: "formula", label: "Separated solutions", expression: "Cartesian: products of sin/cos and sinh/cosh (or exponentials);  spherical (azimuthal symmetry): V = Σ (A_l r^l + B_l r^(−(l+1))) P_l(cos θ)" },
        { id: "ex", type: "formula", label: "Spheres in a uniform field E₀", expression: "grounded conducting sphere: V = −E₀(r − R³/r²) cos θ, induced σ = 3ε₀E₀ cos θ;  dielectric sphere: uniform E_in = 3E₀/(ε_r + 2)" },
      ],
      mcqs: [
        ["EASY", "In a charge-free region, the electrostatic potential satisfies", ["Laplace's equation", "Poisson's equation with ρ ≠ 0", "the wave equation", "the diffusion equation"], "A", "∇²V = 0.", "Basics"],
        ["EASY", "Earnshaw's theorem says a point charge cannot be held in", ["stable equilibrium by electrostatic forces alone", "any equilibrium", "a uniform field", "a conductor"], "A", "No local minima.", "Earnshaw"],
        ["MEDIUM", "The uniqueness theorem guarantees that a solution of Laplace's equation is unique once", ["boundary conditions are specified", "the charge is known everywhere outside", "the field is uniform", "the region is infinite"], "A", "Dirichlet/Neumann data.", "Uniqueness"],
        ["MEDIUM", "With azimuthal symmetry, the angular parts of separated solutions are", ["Legendre polynomials", "Bessel functions", "Hermite polynomials", "sines only"], "A", "P_l(cos θ).", "Separation"],
        ["HARD", "A dielectric sphere with ε_r = 4 in a uniform field E₀ has an internal field of", ["0.5E₀", "0.25E₀", "E₀", "1.33E₀"], "A", "3/(4 + 2).", "Dielectric sphere"],
        ["HARD", "The surface charge induced on a grounded conducting sphere in a uniform field varies as", ["3ε₀E₀ cos θ", "ε₀E₀", "3ε₀E₀ sin θ", "ε₀E₀/r²"], "A", "From −∂V/∂r.", "Conducting sphere"],
      ],
    },
    "Method of images": {
      lesson: [
        { id: "plane", type: "text", heading: "Grounded plane", body: "A charge q at height d above a grounded conducting plane produces, in the region above, the same field as q plus an image −q at depth d. The total induced charge is −q, and the charge is attracted with force q²/(4πε₀(2d)²)." },
        { id: "sph", type: "formula", label: "Grounded sphere", expression: "charge q at distance a from the centre of a grounded sphere of radius R: image q′ = −qR/a at distance R²/a from the centre" },
        { id: "note", type: "callout", variant: "note", body: "Images are valid only in the region outside the conductor, and they must lie outside that region." },
      ],
      mcqs: [
        ["EASY", "The image of a charge q in front of a grounded plane is", ["−q at the mirror position", "+q at the mirror position", "−2q at the plane", "zero"], "A", "Keeps V = 0 on plane.", "Plane"],
        ["EASY", "The total charge induced on a grounded infinite plane by a point charge q is", ["−q", "+q", "0", "−2q"], "A", "Gauss's law.", "Plane"],
        ["MEDIUM", "The image solution is valid", ["only outside the conductor", "inside the conductor", "everywhere", "only on the surface"], "A", "Region of interest.", "Validity"],
        ["MEDIUM", "A charge 0.3 m from the centre of a grounded sphere of radius 0.1 m has an image of", ["−q/3", "−3q", "+q/3", "−q"], "A", "−qR/a.", "Sphere"],
        ["HARD", "A 1 µC charge 0.1 m above a grounded plane is attracted with a force of about", ["0.22 N", "0.9 N", "0.45 N", "0.056 N"], "A", "kq²/(0.2)².", "Plane"],
        ["HARD", "For that sphere, the image is located from the centre at", ["0.033 m", "0.1 m", "0.3 m", "0.01 m"], "A", "R²/a.", "Sphere"],
      ],
    },
    "Multipole expansion": {
      lesson: [
        { id: "exp", type: "formula", label: "Expansion", expression: "V(r) = (1/4πε₀)[Q/r + p·r̂/r² + ½ΣQ_ij r̂_i r̂_j/r³ + …];  the l-th term falls as 1/r^(l+1)" },
        { id: "dip", type: "formula", label: "Dipole", expression: "p = Σqᵢrᵢ;  E = (1/4πε₀)(p/r³)(2 cos θ r̂ + sin θ θ̂);  energy U = −p·E;  torque τ = p × E" },
        { id: "note", type: "callout", variant: "tip", body: "For a neutral distribution the dipole term dominates far away; the dipole moment is then independent of the origin." },
      ],
      mcqs: [
        ["EASY", "The far field of a neutral charge distribution is dominated by its", ["dipole moment", "monopole moment", "quadrupole moment always", "octupole moment"], "A", "Q = 0.", "Expansion"],
        ["EASY", "The potential of a dipole falls off as", ["1/r²", "1/r", "1/r³", "e^(−r)"], "A", "l = 1.", "Dipole"],
        ["MEDIUM", "The field of a dipole on its axis compared with the equatorial field at the same distance is", ["twice as large", "the same", "half", "four times"], "A", "2 cos θ vs sin θ.", "Dipole"],
        ["MEDIUM", "The potential energy of a dipole in a field is", ["−p·E", "p·E", "p × E", "pE²"], "A", "Aligned is lowest.", "Dipole"],
        ["HARD", "Charges ±1 nC separated by 2 cm form a dipole moment of", ["2 × 10⁻¹¹ C·m", "2 × 10⁻⁹ C·m", "1 × 10⁻¹¹ C·m", "2 × 10⁻¹³ C·m"], "A", "q × d.", "Dipole"],
        ["HARD", "That dipole's field 1 m away on its axis is about", ["0.36 V/m", "0.18 V/m", "3.6 V/m", "0.036 V/m"], "A", "2kp/r³.", "Dipole"],
      ],
    },
    "Scalar and vector potentials; Coulomb and Lorentz gauges": {
      lesson: [
        { id: "pot", type: "formula", label: "Potentials", expression: "B = ∇ × A;  E = −∇φ − ∂A/∂t;  gauge transformation A → A + ∇χ, φ → φ − ∂χ/∂t leaves E and B unchanged" },
        { id: "gauge", type: "table", caption: "Gauges", headers: ["Gauge", "Condition", "Result"], rows: [["Coulomb", "∇·A = 0", "φ obeys Poisson's equation instantaneously"], ["Lorenz", "∇·A + (1/c²)∂φ/∂t = 0", "Both φ and A obey wave equations; retarded potentials"]] },
        { id: "ex", type: "callout", variant: "note", body: "For a uniform field B₀ẑ, one choice is A = ½B × r = (B₀/2)(−y, x, 0). Retarded potentials use the time t_r = t − r/c." },
      ],
      mcqs: [
        ["EASY", "The magnetic field is obtained from the vector potential by", ["B = ∇ × A", "B = ∇·A", "B = −∇A", "B = ∂A/∂t"], "A", "Definition.", "Potentials"],
        ["EASY", "The Coulomb gauge condition is", ["∇·A = 0", "∇ × A = 0", "φ = 0", "∂A/∂t = 0"], "A", "Transverse gauge.", "Gauges"],
        ["MEDIUM", "In the Lorenz gauge, φ and A satisfy", ["inhomogeneous wave equations", "Laplace's equation", "the diffusion equation", "no equation"], "A", "Relativistic form.", "Gauges"],
        ["MEDIUM", "A gauge transformation changes potentials but leaves", ["E and B unchanged", "only E unchanged", "only B unchanged", "neither unchanged"], "A", "Gauge invariance.", "Gauge freedom"],
        ["HARD", "A vector potential for uniform B₀ẑ is", ["(B₀/2)(−y, x, 0)", "(B₀/2)(x, y, 0)", "B₀(0, 0, z)", "(B₀/2)(y, x, 0)"], "A", "Curl gives B₀ẑ.", "Examples"],
        ["HARD", "For a source 300 km away, the retardation delay is", ["1 ms", "1 µs", "0.1 s", "10 ms"], "A", "r/c.", "Retarded potentials"],
      ],
    },
    "Oblique incidence, Fresnel equations and Brewster's angle": {
      lesson: [
        { id: "fr", type: "formula", label: "Fresnel coefficients", expression: "r_s = (n₁cos θᵢ − n₂cos θₜ)/(n₁cos θᵢ + n₂cos θₜ);  r_p = (n₂cos θᵢ − n₁cos θₜ)/(n₂cos θᵢ + n₁cos θₜ);  normal incidence R = [(n₁ − n₂)/(n₁ + n₂)]²" },
        { id: "br", type: "formula", label: "Special angles", expression: "Brewster: tan θ_B = n₂/n₁ (r_p = 0, reflected light s-polarised);  critical: sin θ_c = n₂/n₁ for n₁ > n₂ (total internal reflection, evanescent wave)" },
      ],
      mcqs: [
        ["EASY", "At Brewster's angle, the reflected light is", ["s-polarised", "p-polarised", "unpolarised", "circularly polarised"], "A", "r_p = 0.", "Brewster"],
        ["EASY", "Total internal reflection requires light to travel", ["from a denser to a rarer medium beyond the critical angle", "from rarer to denser", "at normal incidence", "at Brewster's angle"], "A", "n₁ > n₂.", "TIR"],
        ["MEDIUM", "Glass (n = 1.5) at normal incidence in air reflects about", ["4%", "1%", "10%", "25%"], "A", "(0.5/2.5)².", "Fresnel"],
        ["MEDIUM", "Brewster's angle for air to glass (n = 1.5) is about", ["56°", "42°", "34°", "48°"], "A", "tan⁻¹ 1.5.", "Brewster"],
        ["HARD", "The critical angle for glass (1.5) to air is about", ["41.8°", "48.6°", "56.3°", "33.7°"], "A", "sin⁻¹(1/1.5).", "TIR"],
        ["HARD", "Brewster's angle for air to water (n = 1.33) is about", ["53°", "49°", "37°", "60°"], "A", "tan⁻¹ 1.33.", "Brewster"],
      ],
    },
    "Momentum and radiation pressure of electromagnetic waves": {
      lesson: [
        { id: "f", type: "formula", label: "Energy and momentum", expression: "intensity I = ½cε₀E₀²;  momentum density g = S/c²;  radiation pressure P = I/c (absorbed), 2I/c (perfectly reflected)" },
        { id: "txt", type: "text", heading: "Consequences", body: "Light exerts forces used in optical tweezers and solar sails; comet dust tails point away from the Sun. Circularly polarised light also carries angular momentum." },
      ],
      mcqs: [
        ["EASY", "Radiation pressure on a perfect reflector compared with a perfect absorber is", ["twice as large", "the same", "half", "zero"], "A", "Momentum reversal.", "Pressure"],
        ["EASY", "Optical tweezers rely on", ["the momentum of light", "magnetic fields only", "sound waves", "electrostatic charge"], "A", "Gradient forces.", "Applications"],
        ["MEDIUM", "Sunlight at Earth (1361 W/m²) fully absorbed exerts a pressure of about", ["4.5 µPa", "9.1 µPa", "0.45 µPa", "45 µPa"], "A", "I/c.", "Pressure"],
        ["MEDIUM", "A 1 W laser beam fully absorbed exerts a force of about", ["3.3 nN", "3.3 µN", "0.33 nN", "33 nN"], "A", "P/c.", "Force"],
        ["HARD", "A wave with E₀ = 1000 V/m has intensity about", ["1.33 kW/m²", "2.65 kW/m²", "13.3 W/m²", "133 W/m²"], "A", "½cε₀E₀².", "Intensity"],
        ["HARD", "Sunlight on a 1 m² perfect mirror at normal incidence exerts about", ["9.1 µN", "4.5 µN", "1.4 mN", "0.9 µN"], "A", "2I/c × A.", "Force"],
      ],
    },
  },

  "Optical Physics": {
    "Plane and spherical waves, superposition and standing waves": {
      lesson: [
        { id: "w", type: "formula", label: "Waves", expression: "plane ψ = A cos(kx − ωt), k = 2π/λ, v_p = ω/k;  spherical ψ = (A/r) cos(kr − ωt), intensity ∝ 1/r²" },
        { id: "sup", type: "text", heading: "Superposition", body: "Equal waves travelling in opposite directions form a standing wave 2A sin kx cos ωt with nodes λ/2 apart. Waves of slightly different frequencies produce beats at f₁ − f₂." },
      ],
      mcqs: [
        ["EASY", "Adjacent nodes of a standing wave are separated by", ["λ/2", "λ", "λ/4", "2λ"], "A", "sin kx = 0.", "Standing waves"],
        ["EASY", "The intensity of a spherical wave varies with distance as", ["1/r²", "1/r", "r", "constant"], "A", "Energy spreads over area.", "Spherical waves"],
        ["MEDIUM", "Two tones of 440 Hz and 444 Hz produce beats at", ["4 Hz", "884 Hz", "442 Hz", "2 Hz"], "A", "Difference.", "Beats"],
        ["MEDIUM", "Doubling the distance from a point source changes intensity by a factor of", ["1/4", "1/2", "2", "4"], "A", "Inverse square.", "Spherical waves"],
        ["HARD", "A wave with ω = 2 × 10¹⁵ rad/s and k = 10⁷ m⁻¹ has phase velocity", ["2 × 10⁸ m/s", "3 × 10⁸ m/s", "2 × 10²² m/s", "5 × 10⁻⁹ m/s"], "A", "ω/k.", "Phase velocity"],
        ["HARD", "Standing light waves of λ = 600 nm have nodes spaced", ["300 nm", "600 nm", "150 nm", "1200 nm"], "A", "λ/2.", "Standing waves"],
      ],
    },
    "Coherence and two-beam interference": {
      lesson: [
        { id: "coh", type: "formula", label: "Coherence", expression: "coherence time τ_c ≈ 1/Δν;  coherence length l_c = cτ_c ≈ λ²/Δλ;  spatial coherence width ≈ λ/θ_s (θ_s = angular size of source)" },
        { id: "int", type: "formula", label: "Two-beam interference", expression: "I = I₁ + I₂ + 2√(I₁I₂) cos δ;  visibility V = (I_max − I_min)/(I_max + I_min) = 2√(I₁I₂)/(I₁ + I₂);  Young's fringe width β = λD/d" },
      ],
      mcqs: [
        ["EASY", "Fringes are sharpest when the two beams have", ["equal intensities", "very different intensities", "different frequencies", "no phase relation"], "A", "V = 1.", "Visibility"],
        ["EASY", "Lasers produce good interference over long path differences because they have", ["long coherence length", "high power only", "short wavelength", "random phase"], "A", "Narrow linewidth.", "Coherence"],
        ["MEDIUM", "Young's fringes with λ = 600 nm, D = 1 m and d = 0.5 mm have width", ["1.2 mm", "0.12 mm", "12 mm", "0.6 mm"], "A", "λD/d.", "Young"],
        ["MEDIUM", "Spatial coherence of light from an extended source improves as the source's angular size", ["decreases", "increases", "stays constant", "doubles"], "A", "λ/θ.", "Coherence"],
        ["HARD", "Light of λ = 600 nm and Δλ = 0.6 nm has a coherence length of about", ["0.6 mm", "6 mm", "60 µm", "0.6 m"], "A", "λ²/Δλ.", "Coherence"],
        ["HARD", "Beams with I₁ = 4I₂ give a fringe visibility of", ["0.8", "0.5", "0.6", "1"], "A", "2 × 2/5.", "Visibility"],
      ],
    },
    "Thin films and Newton's rings": {
      lesson: [
        { id: "tf", type: "formula", label: "Thin films (reflection, one π phase shift)", expression: "dark: 2nt cos r = mλ;  bright: 2nt cos r = (m + ½)λ;  anti-reflection coating: t = λ/(4n), ideal n = √n_s" },
        { id: "nr", type: "formula", label: "Newton's rings", expression: "dark ring radius r_m = √(mλR) in reflection (centre dark);  with a liquid of index n: r_m² → r_m²/n" },
        { id: "wedge", type: "callout", variant: "note", body: "An air wedge of angle θ gives straight fringes spaced λ/(2θ); soap films show colours that change with thickness." },
      ],
      mcqs: [
        ["EASY", "The centre of Newton's rings seen in reflection is", ["dark", "bright", "coloured always", "absent"], "A", "π phase shift at contact.", "Newton's rings"],
        ["EASY", "An ideal single-layer anti-reflection coating has optical thickness", ["λ/4", "λ/2", "λ", "2λ"], "A", "Destructive reflection.", "Coatings"],
        ["MEDIUM", "Filling the gap in Newton's rings with a liquid of index n makes ring radii", ["smaller by √n", "larger by √n", "unchanged", "smaller by n"], "A", "r² ∝ λ/n.", "Newton's rings"],
        ["MEDIUM", "An air wedge of angle θ gives fringe spacing", ["λ/(2θ)", "λθ", "2λ/θ", "λ/θ²"], "A", "Path changes by λ.", "Wedges"],
        ["HARD", "A quarter-wave MgF₂ coating (n = 1.38) for 550 nm is about", ["100 nm thick", "200 nm thick", "50 nm thick", "400 nm thick"], "A", "550/(4 × 1.38).", "Coatings"],
        ["HARD", "With R = 1 m and λ = 589 nm, the 10th dark ring has radius about", ["2.43 mm", "0.77 mm", "24.3 mm", "5.9 mm"], "A", "√(10 × 589 × 10⁻⁹).", "Newton's rings"],
      ],
    },
    "Michelson interferometer": {
      lesson: [
        { id: "pr", type: "text", heading: "Principle", body: "A beam splitter sends light along two arms to mirrors and recombines it. The path difference is 2d, where d is the difference in arm lengths, so moving one mirror by λ/2 shifts the pattern by one fringe. Equal-inclination circular fringes appear with an extended source." },
        { id: "f", type: "formula", label: "Uses", expression: "wavelength: λ = 2Δd/N;  doublet separation: visibility repeats when Δd = λ²/(2Δλ);  gas index: N = 2(n − 1)L/λ" },
      ],
      mcqs: [
        ["EASY", "Moving a Michelson mirror by λ/2 shifts the fringes by", ["one fringe", "half a fringe", "two fringes", "no fringes"], "A", "Path changes by λ.", "Principle"],
        ["EASY", "The Michelson–Morley experiment found", ["no ether drift", "a large ether wind", "light slower in one arm by 10%", "no interference"], "A", "Null result.", "History"],
        ["MEDIUM", "Inserting a gas cell of length L changes the path by", ["2(n − 1)L", "(n − 1)L", "nL", "2nL"], "A", "Double pass.", "Applications"],
        ["MEDIUM", "With an extended source and parallel mirrors, the fringes are", ["circular", "straight", "absent", "random speckle"], "A", "Equal inclination.", "Fringes"],
        ["HARD", "1000 fringes pass as a mirror moves 0.2945 mm. The wavelength is", ["589 nm", "295 nm", "1178 nm", "550 nm"], "A", "2Δd/N.", "Wavelength"],
        ["HARD", "Fringe visibility for the sodium doublet (589 nm, Δλ = 0.6 nm) first revives after a mirror movement of about", ["0.29 mm", "0.58 mm", "0.15 mm", "2.9 mm"], "A", "λ²/(2Δλ).", "Doublet"],
      ],
    },
    "Multiple-beam interference and the Fabry–Perot etalon": {
      lesson: [
        { id: "airy", type: "formula", label: "Airy function", expression: "T = 1/(1 + F sin²(δ/2)), F = 4R/(1 − R)²;  finesse 𝓕 = π√R/(1 − R)" },
        { id: "fp", type: "formula", label: "Etalon performance", expression: "free spectral range Δν_FSR = c/(2nd);  resolvable Δν = Δν_FSR/𝓕;  resolving power λ/Δλ = m𝓕 with order m = 2nd/λ" },
        { id: "note", type: "callout", variant: "note", body: "High mirror reflectivity gives sharp transmission peaks; Fabry–Perot cavities serve as laser resonators and spectral filters." },
      ],
      mcqs: [
        ["EASY", "Raising the mirror reflectivity of a Fabry–Perot makes its fringes", ["sharper", "broader", "disappear", "dimmer at peak only"], "A", "Higher finesse.", "Finesse"],
        ["EASY", "The free spectral range of an etalon depends on", ["the mirror spacing", "only reflectivity", "the source power", "the detector"], "A", "c/(2nd).", "FSR"],
        ["MEDIUM", "With R = 0.9, the coefficient of finesse F is", ["360", "36", "90", "9"], "A", "4 × 0.9/0.01.", "Airy"],
        ["MEDIUM", "An air-spaced etalon with d = 5 mm has a free spectral range of", ["30 GHz", "60 GHz", "3 GHz", "15 GHz"], "A", "c/(2d).", "FSR"],
        ["HARD", "With R = 0.9, the finesse is about", ["30", "9", "90", "360"], "A", "π√0.9/0.1.", "Finesse"],
        ["HARD", "That etalon (d = 5 mm) at 500 nm has resolving power about", ["6 × 10⁵", "2 × 10⁴", "3 × 10⁴", "6 × 10⁶"], "A", "m = 20 000 × finesse ≈ 29.8.", "Resolving power"],
      ],
    },
    "Fresnel and Fraunhofer diffraction": {
      lesson: [
        { id: "reg", type: "formula", label: "Regimes", expression: "Fresnel number N_F = a²/(Lλ);  N_F ≳ 1 near-field (Fresnel), N_F ≪ 1 far-field (Fraunhofer, pattern = Fourier transform of aperture)" },
        { id: "zones", type: "formula", label: "Fresnel zones", expression: "zone radii r_n = √(nλL);  zone plate focal length f = r₁²/λ" },
        { id: "poi", type: "callout", variant: "note", body: "Fresnel theory predicts a bright spot at the centre of a circular obstacle's shadow (the Poisson–Arago spot)." },
      ],
      mcqs: [
        ["EASY", "Fraunhofer diffraction applies when the Fresnel number is", ["much less than 1", "much greater than 1", "exactly 1", "negative"], "A", "Far field.", "Regimes"],
        ["EASY", "The bright spot at the centre of a disc's shadow is the", ["Poisson–Arago spot", "Airy disc", "Brewster spot", "Newton ring"], "A", "Fresnel prediction.", "History"],
        ["MEDIUM", "The Fraunhofer pattern of an aperture is its", ["Fourier transform", "Laplace transform", "image", "derivative"], "A", "Far-field.", "Fraunhofer"],
        ["MEDIUM", "A zone plate with first zone radius 0.5 mm at λ = 500 nm has focal length", ["0.5 m", "1 m", "0.25 m", "5 m"], "A", "r₁²/λ.", "Zone plates"],
        ["HARD", "A 1 mm half-width aperture at λ = 500 nm viewed at 1 m has N_F of", ["2 (Fresnel)", "0.02 (Fraunhofer)", "200", "0.5"], "A", "10⁻⁶/(5 × 10⁻⁷).", "Regimes"],
        ["HARD", "At L = 1 m and λ = 500 nm, the first Fresnel zone radius is about", ["0.71 mm", "0.5 mm", "1 mm", "7.1 mm"], "A", "√(λL).", "Zones"],
      ],
    },
    "Single slit, circular aperture and Rayleigh criterion": {
      lesson: [
        { id: "ss", type: "formula", label: "Single slit", expression: "minima a sin θ = mλ (m = ±1, ±2, …);  I = I₀[sin β/β]², β = πa sin θ/λ;  central maximum width ≈ 2λL/a;  first side maximum ≈ 4.7% of I₀" },
        { id: "ca", type: "formula", label: "Circular aperture and resolution", expression: "first zero of the Airy pattern sin θ = 1.22λ/D;  Rayleigh criterion θ_min = 1.22λ/D" },
      ],
      mcqs: [
        ["EASY", "Narrowing a single slit makes the central maximum", ["wider", "narrower", "unchanged", "disappear"], "A", "∝ 1/a.", "Single slit"],
        ["EASY", "The Rayleigh criterion for a circular aperture is", ["θ = 1.22λ/D", "θ = λ/D", "θ = D/λ", "θ = 2λ/D"], "A", "Airy first zero.", "Rayleigh"],
        ["MEDIUM", "The first secondary maximum of a single slit has intensity about", ["4.7% of the central peak", "50%", "25%", "0.5%"], "A", "sinc².", "Single slit"],
        ["MEDIUM", "A slit of width 0.1 mm at λ = 600 nm gives a central maximum on a screen 1 m away of width", ["12 mm", "6 mm", "1.2 mm", "24 mm"], "A", "2λL/a.", "Single slit"],
        ["HARD", "The angular resolution of a 3 mm pupil at 550 nm is about", ["2.2 × 10⁻⁴ rad", "1.8 × 10⁻⁴ rad", "2.2 × 10⁻³ rad", "2.2 × 10⁻⁵ rad"], "A", "1.22 × 550 nm/3 mm.", "Rayleigh"],
        ["HARD", "A 2.4 m telescope at 550 nm resolves about", ["0.06 arcsec", "0.6 arcsec", "0.006 arcsec", "6 arcsec"], "A", "2.8 × 10⁻⁷ rad.", "Rayleigh"],
      ],
    },
    "Double slit, multiple slits and diffraction gratings": {
      lesson: [
        { id: "ds", type: "text", heading: "Double and multiple slits", body: "A double-slit pattern is the interference term cos²(πd sin θ/λ) modulated by the single-slit envelope; orders coinciding with single-slit minima are missing (when d/a is an integer). N slits give principal maxima at d sin θ = mλ with N − 2 weak secondary maxima between them; principal maxima sharpen as N grows." },
        { id: "gr", type: "formula", label: "Gratings", expression: "d sin θ = mλ;  maximum order < d/λ;  resolving power R = λ/Δλ = mN;  angular dispersion dθ/dλ = m/(d cos θ)" },
      ],
      mcqs: [
        ["EASY", "The resolving power of a grating is", ["mN", "N/m", "d/λ", "λ/d"], "A", "Order × lines.", "Gratings"],
        ["EASY", "Between principal maxima of an N-slit pattern there are secondary maxima numbering", ["N − 2", "N", "N − 1", "2N"], "A", "N − 1 minima.", "Multiple slits"],
        ["MEDIUM", "A double slit with d = 3a has missing orders", ["3, 6, 9, …", "2, 4, 6, …", "1, 2, 3, …", "none"], "A", "Envelope zeros.", "Double slit"],
        ["MEDIUM", "A grating with 500 lines/mm at 600 nm has first order at about", ["17.5°", "30°", "8.6°", "36.9°"], "A", "sin θ = 0.3.", "Gratings"],
        ["HARD", "The highest order visible for that grating at 600 nm is", ["3", "2", "4", "5"], "A", "d/λ = 3.33.", "Gratings"],
        ["HARD", "Resolving the sodium doublet (589.0/589.6 nm) in second order needs at least about", ["491 lines", "982 lines", "246 lines", "1964 lines"], "A", "R = 982 = 2N.", "Resolving power"],
      ],
    },
    "Jones calculus and birefringence": {
      lesson: [
        { id: "jv", type: "table", caption: "Jones vectors", headers: ["State", "Vector"], rows: [["Horizontal", "(1, 0)"], ["Vertical", "(0, 1)"], ["Linear at 45°", "(1, 1)/√2"], ["Circular", "(1, ±i)/√2"]] },
        { id: "wp", type: "text", heading: "Waveplates and polarisers", body: "Birefringent crystals have different indices for ordinary and extraordinary waves (Δn = n_e − n_o). A quarter-wave plate (retardance π/2) turns linear light at 45° to its axes into circular light; a half-wave plate rotates linear polarisation by 2θ. Malus's law for a polariser: I = I₀ cos²θ." },
        { id: "f", type: "formula", label: "Plate thickness", expression: "zero-order quarter-wave plate: t = λ/(4|Δn|);  half-wave: t = λ/(2|Δn|)" },
      ],
      mcqs: [
        ["EASY", "Malus's law gives transmitted intensity", ["I₀cos²θ", "I₀cos θ", "I₀sin θ", "I₀/2 always"], "A", "Polariser.", "Polarisers"],
        ["EASY", "A quarter-wave plate can convert linear light at 45° into", ["circular light", "unpolarised light", "linear light at 90°", "elliptical light only along axes"], "A", "π/2 retardance.", "Waveplates"],
        ["MEDIUM", "A half-wave plate with its axis at θ to the polarisation rotates it by", ["2θ", "θ", "θ/2", "90°"], "A", "Mirror about axis.", "Waveplates"],
        ["MEDIUM", "Unpolarised light through polarisers at 0°, 45° and 90° emerges with intensity", ["I₀/8", "0", "I₀/4", "I₀/2"], "A", "½ × ½ × ½.", "Polarisers"],
        ["HARD", "A zero-order quartz quarter-wave plate (Δn = 0.009) for 589 nm is about", ["16 µm thick", "33 µm thick", "8 µm thick", "1.6 µm thick"], "A", "λ/(4Δn).", "Plate thickness"],
        ["HARD", "A calcite quarter-wave plate (|Δn| = 0.172) for 589 nm would be about", ["0.86 µm thick", "8.6 µm thick", "0.086 µm thick", "3.4 µm thick"], "A", "λ/(4 × 0.172).", "Plate thickness"],
      ],
    },
    "Ray-transfer matrices": {
      lesson: [
        { id: "m", type: "table", caption: "ABCD matrices (ray = (y, θ))", headers: ["Element", "Matrix"], rows: [["Free space d", "[[1, d], [0, 1]]"], ["Thin lens f", "[[1, 0], [−1/f, 1]]"], ["Curved mirror R", "[[1, 0], [−2/R, 1]]"], ["Flat interface n₁ → n₂", "[[1, 0], [0, n₁/n₂]]"]] },
        { id: "use", type: "formula", label: "Uses", expression: "system matrix = product in reverse order of traversal;  imaging when B = 0;  two thin lenses: 1/f = 1/f₁ + 1/f₂ − d/(f₁f₂);  resonator stable if 0 ≤ g₁g₂ ≤ 1, gᵢ = 1 − L/Rᵢ" },
      ],
      mcqs: [
        ["EASY", "The ray matrix for propagation over distance d is", ["[[1, d], [0, 1]]", "[[1, 0], [d, 1]]", "[[d, 1], [1, 0]]", "[[1, 0], [0, d]]"], "A", "Height grows by dθ.", "Matrices"],
        ["EASY", "In a system matrix, an imaging condition is", ["B = 0", "A = 0", "C = 0", "D = 0"], "A", "Output height independent of angle.", "Imaging"],
        ["MEDIUM", "The ray matrix of a thin lens of focal length f is", ["[[1, 0], [−1/f, 1]]", "[[1, f], [0, 1]]", "[[1, 0], [f, 1]]", "[[−1/f, 1], [1, 0]]"], "A", "Angle change −y/f.", "Matrices"],
        ["MEDIUM", "A confocal resonator (L = R) has g₁g₂ equal to", ["0", "1", "0.5", "−1"], "A", "g = 0.", "Resonators"],
        ["HARD", "Two 10 cm lenses 5 cm apart have a combined focal length of about", ["6.7 cm", "5 cm", "20 cm", "10 cm"], "A", "1/f = 0.2 − 0.05.", "Lens systems"],
        ["HARD", "Mirrors of R = 2 m spaced 1 m apart give g₁g₂ =", ["0.25 (stable)", "1 (marginal)", "0 (unstable)", "4 (unstable)"], "A", "g = 0.5.", "Resonators"],
      ],
    },
    "Einstein coefficients and laser action": {
      lesson: [
        { id: "ab", type: "formula", label: "Einstein relations", expression: "g₁B₁₂ = g₂B₂₁;  A₂₁/B₂₁ = 8πhν³/c³;  stimulated/spontaneous rate in thermal light = 1/(e^(hν/kT) − 1)" },
        { id: "inv", type: "text", heading: "Population inversion", body: "Gain needs more atoms in the upper level than the lower. Two-level systems cannot be inverted by optical pumping. Three-level lasers (ruby) must pump over half the atoms; four-level lasers (Nd:YAG, He–Ne) invert easily because the lower laser level empties quickly." },
        { id: "th", type: "formula", label: "Threshold", expression: "R₁R₂ e^(2(g − α)L) = 1 ⇒ g_th = α + (1/2L) ln(1/(R₁R₂))" },
      ],
      mcqs: [
        ["EASY", "Laser action requires", ["population inversion", "thermal equilibrium", "only spontaneous emission", "no mirrors"], "A", "Net gain.", "Inversion"],
        ["EASY", "A two-level system cannot be inverted by optical pumping because", ["absorption and stimulated emission balance at equal populations", "it has no upper level", "photons are absorbed only", "spontaneous emission is forbidden"], "A", "B₁₂ = B₂₁.", "Inversion"],
        ["MEDIUM", "Nd:YAG and He–Ne are examples of", ["four-level lasers", "two-level lasers", "three-level lasers", "free-electron lasers"], "A", "Easy inversion.", "Laser types"],
        ["MEDIUM", "The ratio A₂₁/B₂₁ scales with frequency as", ["ν³", "ν", "ν²", "1/ν"], "A", "8πhν³/c³.", "Einstein"],
        ["HARD", "For 500 nm light at 300 K, hν/kT is about", ["96", "9.6", "960", "0.96"], "A", "hc/(λkT).", "Thermal light"],
        ["HARD", "Mirrors with R₁ = 1, R₂ = 0.98 on a 0.1 m lossless gain medium need threshold gain about", ["0.10 m⁻¹", "0.20 m⁻¹", "0.01 m⁻¹", "1.0 m⁻¹"], "A", "ln(1/0.98)/0.2.", "Threshold"],
      ],
    },
  },

  Electronics: {
    "Waveform generators": {
      lesson: [
        { id: "osc", type: "table", caption: "Sine oscillators (Barkhausen: loop gain 1, phase 0°)", headers: ["Circuit", "Frequency", "Gain needed"], rows: [["Wien bridge", "1/(2πRC)", "3"], ["RC phase shift (3 sections)", "1/(2π√6 RC)", "29"], ["LC (Colpitts, Hartley)", "1/(2π√(LC))", "Depends on divider"]] },
        { id: "sq", type: "formula", label: "Square and triangle waves", expression: "op-amp astable: T = 2RC ln[(1 + β)/(1 − β)], β = R₂/(R₁ + R₂);  555 astable: f = 1.44/((R₁ + 2R₂)C), duty = (R₁ + R₂)/(R₁ + 2R₂);  integrator after a Schmitt trigger gives a triangle wave" },
      ],
      mcqs: [
        ["EASY", "A Wien bridge oscillator needs an amplifier gain of", ["3", "29", "1", "10"], "A", "Bridge loss 1/3.", "Sine oscillators"],
        ["EASY", "A triangle wave is obtained by integrating a", ["square wave", "sine wave", "triangle wave", "DC level"], "A", "Ramp up and down.", "Triangle"],
        ["MEDIUM", "A three-section RC phase-shift oscillator needs gain of at least", ["29", "3", "8", "1"], "A", "Classic result.", "Sine oscillators"],
        ["MEDIUM", "An op-amp astable with β = 0.5 has period", ["2.2RC", "RC", "0.69RC", "4.4RC"], "A", "2RC ln 3.", "Astable"],
        ["HARD", "A Wien bridge with R = 10 kΩ and C = 10 nF oscillates at about", ["1.6 kHz", "16 kHz", "160 Hz", "10 kHz"], "A", "1/(2πRC).", "Sine oscillators"],
        ["HARD", "A 555 astable with R₁ = 1 kΩ, R₂ = 10 kΩ, C = 0.1 µF runs at about", ["690 Hz", "1.4 kHz", "6.9 kHz", "130 Hz"], "A", "1.44/(21 kΩ × 0.1 µF).", "555 timer"],
      ],
    },
  },
};
