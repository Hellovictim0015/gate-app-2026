// GG · Heat Flow, Geodesy, Seismology and Interior of the Earth, Earthquake Seismology and Potential and Time-Varying
// Fields topics: lessons and practice MCQs (original content). Keyed by subject, then topic, exactly as in
// db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const GG_INTERIOR: Record<string, Record<string, TopicContent>> = {
  "Heat Flow": {
    "Conduction and convection in the mantle and core": {
      lesson: [
        { id: "f", type: "formula", label: "Heat equation and convection criterion", expression: "∂T/∂t = κ∇²T + A/(ρc), κ = k/(ρc) ≈ 10⁻⁶ m²/s;  diffusion time t ≈ L²/κ;  Ra = ρgαΔT d³/(κη)" },
        { id: "ex", type: "example", title: "Conductive timescale", question: "How long does heat take to diffuse 100 km?", steps: ["t ≈ (10⁵ m)²/10⁻⁶ m²/s = 10¹⁶ s"], answer: "≈ 300 Myr" },
        { id: "conv", type: "text", heading: "Convection", body: "Convection starts when the Rayleigh number exceeds a critical value of order 10³. The mantle (d ≈ 2900 km, η ≈ 10²¹ Pa·s) has Ra ≈ 10⁷, so it convects vigorously in the solid state; the low-viscosity outer core convects turbulently, driving the geodynamo. Conduction dominates in thermal boundary layers such as the lithosphere and D″." },
      ],
      mcqs: [
        ["EASY", "Thermal diffusivity is defined as", ["k/(ρc)", "kρc", "ρc/k", "k/ρ"], "A", "Definition.", "Conduction"],
        ["EASY", "Convection in the mantle occurs because the Rayleigh number is", ["far above the critical value", "below the critical value", "zero", "negative"], "A", "Ra ≈ 10⁷.", "Convection"],
        ["MEDIUM", "Conductive diffusion over 100 km takes roughly", ["300 Myr", "3 Myr", "30 kyr", "3 Gyr"], "A", "L²/κ.", "Conduction"],
        ["MEDIUM", "Doubling the layer thickness increases Ra by a factor of", ["8", "2", "4", "16"], "A", "d³.", "Convection"],
        ["HARD", "The geodynamo is driven mainly by", ["convection in the liquid outer core", "mantle plumes", "solid inner-core rotation only", "radioactive decay in the crust"], "A", "Thermal and compositional.", "Core"],
        ["HARD", "Heat crosses the lithosphere mainly by", ["conduction", "convection", "radiation", "advection by magma only"], "A", "Rigid boundary layer.", "Conduction"],
      ],
    },
    "Geothermal gradient and simple geotherms": {
      lesson: [
        { id: "f", type: "formula", label: "Steady geotherm with uniform heat production A", expression: "T(z) = T₀ + (q₀/k)z − (A/2k)z²;  without A: T = T₀ + (q₀/k)z" },
        { id: "ex", type: "example", title: "Crustal temperature", question: "q₀ = 60 mW/m², k = 2.5 W/m·K, A = 1 μW/m³, z = 10 km, T₀ = 0 °C.", steps: ["(q₀/k)z = 0.024 × 10⁴ = 240 °C", "(A/2k)z² = 2 × 10⁻⁷ × 10⁸ = 20 °C"], answer: "≈ 220 °C" },
        { id: "hp", type: "callout", variant: "note", body: "Near-surface gradients average ≈ 25–30 °C/km. Granites produce ≈ 2–3 μW/m³. Birch's linear relation q₀ = q* + D·A₀ (D ≈ 10 km) links surface heat flow to surface heat production; q* is the reduced (mantle) heat flow." },
      ],
      mcqs: [
        ["EASY", "The average near-surface geothermal gradient is about", ["25–30 °C/km", "1 °C/km", "100 °C/km", "500 °C/km"], "A", "Typical.", "Gradient"],
        ["EASY", "Crustal heat production comes mainly from", ["U, Th and K decay", "friction", "solar heating", "tides"], "A", "Radiogenic.", "Heat production"],
        ["MEDIUM", "Without heat production, q₀ = 60 mW/m² and k = 2.5 W/m·K give a gradient of", ["24 °C/km", "150 °C/km", "2.4 °C/km", "60 °C/km"], "A", "q/k.", "Gradient"],
        ["MEDIUM", "Including heat production makes the geotherm", ["curve to lower temperatures at depth", "linear", "steeper at depth", "isothermal"], "A", "−Az²/2k.", "Geotherms"],
        ["HARD", "With q₀ = 60 mW/m², k = 2.5, A = 1 μW/m³, T at 10 km is about", ["220 °C", "240 °C", "260 °C", "120 °C"], "A", "240 − 20.", "Computation"],
        ["HARD", "In Birch's relation q₀ = q* + D·A₀, q* represents", ["reduced (mantle-derived) heat flow", "surface heat production", "total heat flow", "conductivity"], "A", "Intercept.", "Heat production"],
      ],
    },
    "Half-space cooling and oceanic lithosphere": {
      lesson: [
        { id: "f", type: "formula", label: "Half-space cooling model", expression: "T(z,t) = Tₛ + (Tₘ − Tₛ) erf[z/(2√(κt))];  lithosphere thickness ∝ √t;  q ∝ 1/√t (≈ 480/√t mW/m², t in Myr);  depth ≈ 2500 + 350√t m" },
        { id: "ex", type: "example", title: "25 Myr crust", question: "Predict depth and heat flow for 25 Myr old sea floor.", steps: ["√25 = 5", "Depth ≈ 2500 + 1750 = 4250 m; q ≈ 480/5 = 96 mW/m²"], answer: "≈ 4.25 km and ≈ 96 mW/m²" },
        { id: "plate", type: "callout", variant: "note", body: "Beyond ≈ 70–80 Myr, depth and heat flow flatten, better fit by the plate model (fixed-thickness plate ≈ 100–125 km). Measured heat flow near ridges is lower than predicted because hydrothermal circulation removes heat advectively." },
      ],
      mcqs: [
        ["EASY", "In the half-space model, oceanic lithosphere thickness grows as", ["√t", "t", "t²", "1/t"], "A", "Diffusion.", "Half-space"],
        ["EASY", "Ocean depth increases away from ridges because the lithosphere", ["cools, contracts and thickens", "heats up", "loses sediment", "is uplifted"], "A", "Thermal subsidence.", "Bathymetry"],
        ["MEDIUM", "Sea floor 25 Myr old is predicted to be about", ["4.25 km deep", "2.5 km deep", "6 km deep", "3 km deep"], "A", "2500 + 350√25.", "Bathymetry"],
        ["MEDIUM", "Heat flow from 25 Myr old crust is about", ["96 mW/m²", "480 mW/m²", "19 mW/m²", "250 mW/m²"], "A", "480/√25.", "Heat flow"],
        ["HARD", "Old ocean floor (> 80 Myr) is better described by", ["the plate model", "the half-space model", "Airy isostasy", "no model"], "A", "Flattening.", "Models"],
        ["HARD", "Measured heat flow near ridges is lower than predicted because of", ["hydrothermal circulation", "radioactivity", "sediment insulation only", "mantle plumes"], "A", "Advective loss.", "Heat flow"],
      ],
    },
    "Thermal models in plate tectonics": {
      lesson: [
        { id: "tab", type: "table", caption: "Thermal settings", headers: ["Setting", "Thermal structure"], rows: [["Mid-ocean ridges", "Hot, thin lithosphere; high heat flow"], ["Subduction zones", "Cold slabs depress isotherms; low forearc heat flow, high arc heat flow"], ["Cratons", "Thick (≈ 200+ km) cold roots, low heat flow (≈ 40 mW/m²)"], ["Collisional orogens", "Crustal thickening then thermal relaxation (England and Thompson)"], ["Rifts", "Lithospheric thinning (McKenzie stretching model) and subsequent thermal subsidence"]] },
        { id: "mck", type: "text", heading: "McKenzie stretching", body: "Uniform stretching by factor β thins the lithosphere instantly, causing initial (fault-controlled) subsidence, followed by exponential thermal subsidence as the lithosphere cools back to equilibrium — the basis for sedimentary basin modelling." },
      ],
      mcqs: [
        ["EASY", "Heat flow is highest at", ["mid-ocean ridges", "cratons", "forearcs", "trenches"], "A", "Young lithosphere.", "Settings"],
        ["EASY", "Cratons have", ["thick cold lithospheric roots", "thin hot lithosphere", "no lithosphere", "high heat flow"], "A", "Stable.", "Settings"],
        ["MEDIUM", "Subducting slabs make the surrounding mantle", ["colder, depressing isotherms", "hotter", "unchanged", "molten throughout"], "A", "Cold slab.", "Subduction"],
        ["MEDIUM", "The McKenzie model explains", ["subsidence of rift basins", "isostasy of mountains", "plate speeds", "magnetic stripes"], "A", "Stretching.", "Basins"],
        ["HARD", "In the McKenzie model, thermal subsidence after rifting", ["decays exponentially with time", "is instantaneous", "increases with time", "never occurs"], "A", "Cooling.", "Basins"],
        ["HARD", "Forearc regions typically show", ["low heat flow", "the highest heat flow", "volcanic heat sources", "constant heat flow"], "A", "Cold slab beneath.", "Subduction"],
      ],
    },
    "Adiabat and mantle melting": {
      lesson: [
        { id: "f", type: "formula", label: "Adiabatic gradient", expression: "dT/dz = αgT/cₚ ≈ 0.3–0.5 K/km in the mantle" },
        { id: "ex", type: "example", title: "Mantle adiabat", question: "α = 3 × 10⁻⁵ K⁻¹, g = 10 m/s², T = 1600 K, cₚ = 1200 J/kg·K.", steps: ["dT/dz = 3 × 10⁻⁵ × 10 × 1600/1200 = 4 × 10⁻⁴ K/m"], answer: "0.4 K/km" },
        { id: "melt", type: "text", heading: "Decompression melting", body: "The ambient mantle potential temperature (adiabat projected to the surface) is ≈ 1300–1350 °C; plumes are ≈ 100–300 °C hotter. Because the solidus rises faster with pressure than the adiabat, upwelling mantle intersects the solidus and melts; melting begins deeper and produces more melt (thicker crust) in hotter mantle." },
      ],
      mcqs: [
        ["EASY", "The mantle adiabatic gradient is about", ["0.3–0.5 K/km", "25 K/km", "5 K/km", "100 K/km"], "A", "Small.", "Adiabat"],
        ["EASY", "Upwelling mantle melts mainly because", ["the solidus decreases faster than temperature as pressure drops", "it gains water", "it is heated by the core directly", "it cools"], "A", "Decompression.", "Melting"],
        ["MEDIUM", "With α = 3 × 10⁻⁵, g = 10, T = 1600 K and cₚ = 1200, the adiabat is", ["0.4 K/km", "4 K/km", "0.04 K/km", "40 K/km"], "A", "αgT/cₚ.", "Computation"],
        ["MEDIUM", "Mantle potential temperature is the temperature of the adiabat", ["extrapolated to the surface", "at the core–mantle boundary", "at 410 km", "of the crust"], "A", "Definition.", "Adiabat"],
        ["HARD", "Hotter mantle (e.g. beneath Iceland) produces", ["thicker oceanic crust", "thinner crust", "no melt", "only andesite"], "A", "More melting.", "Melting"],
        ["HARD", "Plume mantle is typically hotter than ambient mantle by about", ["100–300 °C", "1000 °C", "10 °C", "2000 °C"], "A", "Excess temperature.", "Melting"],
      ],
    },
  },

  Geodesy: {
    "Clairaut's theorem and the shape of the Earth": {
      lesson: [
        { id: "f", type: "formula", label: "Clairaut's theorem", expression: "g(φ) ≈ gₑ[1 + (5m/2 − f) sin²φ];  m = ω²a/gₑ ≈ 1/289;  f = (a − c)/a ≈ 1/298.257" },
        { id: "shape", type: "text", heading: "Shape of the Earth", body: "Rotation flattens the Earth into an oblate spheroid: equatorial radius a ≈ 6378.137 km, polar radius c ≈ 6356.752 km (≈ 21 km less). Newton predicted flattening; 18th-century arc measurements in Lapland and Peru confirmed it. Satellite orbits give the dynamic form factor J₂ ≈ 1.083 × 10⁻³. The coefficient (5m/2 − f) ≈ 0.0053 links gravity variation to flattening." },
      ],
      mcqs: [
        ["EASY", "The Earth's shape is best approximated by an", ["oblate spheroid", "prolate spheroid", "perfect sphere", "cube"], "A", "Rotational flattening.", "Shape"],
        ["EASY", "Earth's flattening is about", ["1/298", "1/30", "1/3000", "1/2"], "A", "WGS-84.", "Shape"],
        ["MEDIUM", "The difference between equatorial and polar radii is about", ["21 km", "2 km", "210 km", "0.2 km"], "A", "6378 − 6357.", "Shape"],
        ["MEDIUM", "Clairaut's theorem relates gravity variation with latitude to", ["flattening and rotation", "density of crust", "magnetic field", "tides"], "A", "m and f.", "Clairaut"],
        ["HARD", "With m ≈ 1/289 and f ≈ 1/298, the coefficient (5m/2 − f) is about", ["0.0053", "0.053", "0.00053", "0.5"], "A", "0.00865 − 0.00335.", "Clairaut"],
        ["HARD", "The dynamic form factor J₂ is determined mainly from", ["satellite orbit perturbations", "seismic waves", "heat flow", "rock samples"], "A", "Nodal precession.", "Shape"],
      ],
    },
    "Normal gravity and the reference ellipsoid": {
      lesson: [
        { id: "igf", type: "formula", label: "International gravity formula (GRS80)", expression: "g(φ) = 9.780327 [1 + 0.0053024 sin²φ − 0.0000058 sin²2φ] m/s²" },
        { id: "ell", type: "text", heading: "Reference ellipsoids", body: "Normal gravity is the gravity of a rotating reference ellipsoid (GRS80, WGS-84) computed from its parameters (Somigliana's formula). Survey reductions subtract normal gravity at the station latitude: the north–south latitude correction is ≈ 0.8140 sin 2φ mGal per km. Gravity increases by ≈ 5.2 Gal (0.052 m/s²) from equator to pole." },
        { id: "fa", type: "callout", variant: "note", body: "The free-air gradient of normal gravity is ≈ 0.3086 mGal/m, used for elevation corrections." },
      ],
      mcqs: [
        ["EASY", "Normal gravity is the gravity of", ["a reference ellipsoid", "the real Earth at a point", "the Moon", "the geoid surface only"], "A", "Theoretical.", "Normal gravity"],
        ["EASY", "Normal gravity at the equator is about", ["9.780 m/s²", "9.832 m/s²", "10 m/s²", "9.5 m/s²"], "A", "GRS80.", "Normal gravity"],
        ["MEDIUM", "The latitude correction is maximum at latitude", ["45°", "0°", "90°", "30°"], "A", "sin 2φ.", "Corrections"],
        ["MEDIUM", "The free-air gradient is about", ["0.3086 mGal/m", "3.086 mGal/m", "0.03 mGal/m", "1 mGal/m"], "A", "Standard.", "Corrections"],
        ["HARD", "Moving 10 km north at 45° latitude changes normal gravity by about", ["8.1 mGal", "0.8 mGal", "81 mGal", "3 mGal"], "A", "0.814 × 10.", "Corrections"],
        ["HARD", "Closed-form normal gravity on the ellipsoid is given by", ["Somigliana's formula", "Bouguer's formula", "Nettleton's method", "Euler's equation"], "A", "Exact form.", "Normal gravity"],
      ],
    },
  },

  "Seismology and Interior of the Earth": {
    "Radial structure: density, velocity, pressure and temperature": {
      lesson: [
        { id: "aw", type: "formula", label: "Adams–Williamson equation", expression: "dρ/dr = −ρ g/Φ, seismic parameter Φ = Vp² − (4/3)Vs² = K/ρ" },
        { id: "prem", type: "table", caption: "Values (PREM-like)", headers: ["Location", "Approximate values"], rows: [["Upper mantle", "ρ ≈ 3.3 g/cm³, Vp ≈ 8 km/s"], ["Base of mantle", "ρ ≈ 5.5, Vp ≈ 13.7 km/s"], ["Top of outer core", "ρ ≈ 9.9, Vp drops to ≈ 8 km/s, Vs = 0"], ["Centre", "ρ ≈ 13, P ≈ 364 GPa"], ["Core–mantle boundary", "P ≈ 136 GPa, T ≈ 4000 K"], ["Inner core boundary", "T ≈ 5000–6000 K"]] },
        { id: "oth", type: "callout", variant: "note", body: "PREM (Dziewonski and Anderson, 1981) is the standard reference model. Electrical conductivity rises with depth (semiconduction at high T); the core is highly conducting and generates the magnetic field." },
      ],
      mcqs: [
        ["EASY", "The standard 1-D Earth model is", ["PREM", "IGRF", "WGS-84", "GRS80"], "A", "Dziewonski and Anderson.", "Models"],
        ["EASY", "Density jumps most sharply at the", ["core–mantle boundary", "Moho", "410 km discontinuity", "surface"], "A", "≈ 5.5 to 9.9.", "Density"],
        ["MEDIUM", "The seismic parameter Φ equals", ["Vp² − (4/3)Vs²", "Vp² + Vs²", "Vs²", "Vp/Vs"], "A", "K/ρ.", "Adams–Williamson"],
        ["MEDIUM", "Pressure at the Earth's centre is about", ["364 GPa", "36 GPa", "3.6 TPa", "1 GPa"], "A", "PREM.", "Pressure"],
        ["HARD", "The Adams–Williamson equation assumes", ["adiabatic self-compression of homogeneous layers", "constant density", "isothermal fluid", "no gravity"], "A", "No phase changes.", "Adams–Williamson"],
        ["HARD", "P-wave velocity at the top of the outer core is about", ["8 km/s", "13.7 km/s", "11 km/s", "5 km/s"], "A", "Sharp drop.", "Velocity"],
      ],
    },
    "Conservation laws and viscous flow in the Earth": {
      lesson: [
        { id: "law", type: "text", heading: "Governing equations", body: "Conservation of mass (continuity), momentum (Navier–Stokes, or Stokes for slow flow) and energy govern flow in the mantle and core. Newton's law of viscosity: τ = η du/dy." },
        { id: "re", type: "formula", label: "Reynolds number and Stokes settling", expression: "Re = ρUL/η;  Stokes velocity of a sphere v = 2Δρ g a²/(9η)" },
        { id: "tab", type: "table", caption: "Regimes", headers: ["Region", "Character"], rows: [["Mantle (η ≈ 10²¹ Pa·s)", "Re ≈ 10⁻²⁰: laminar creeping (Stokes) flow"], ["Outer core (η ≈ 10⁻² Pa·s)", "Turbulent convection"], ["Magma", "Laminar to turbulent depending on viscosity and conduit size"], ["Pipes", "Laminar below Re ≈ 2000"]] },
      ],
      mcqs: [
        ["EASY", "Newton's law of viscosity states that shear stress is proportional to", ["velocity gradient", "pressure", "temperature", "density"], "A", "τ = η du/dy.", "Viscosity"],
        ["EASY", "Mantle flow is", ["laminar creeping flow", "turbulent", "supersonic", "inviscid"], "A", "Tiny Re.", "Regimes"],
        ["MEDIUM", "Mantle viscosity is about", ["10²¹ Pa·s", "10⁻³ Pa·s", "10⁶ Pa·s", "10⁴⁰ Pa·s"], "A", "Post-glacial rebound.", "Viscosity"],
        ["MEDIUM", "Pipe flow becomes turbulent above Re of about", ["2000", "1", "10⁶ only", "10⁻²⁰"], "A", "Critical.", "Regimes"],
        ["HARD", "Stokes settling velocity varies with radius as", ["a²", "a", "√a", "a³"], "A", "2Δρga²/9η.", "Stokes"],
        ["HARD", "Equations for slow viscous flow neglecting inertia are the", ["Stokes equations", "Euler equations", "Bernoulli equations", "Maxwell equations"], "A", "Low Re.", "Equations"],
      ],
    },
    "Stress and strain tensors and generalised Hooke's law": {
      lesson: [
        { id: "t", type: "text", heading: "Tensors", body: "The stress tensor σᵢⱼ is symmetric (6 independent components); its eigenvalues are the principal stresses and its isotropic part the mean stress (deviatoric = total − mean). The infinitesimal strain tensor is εᵢⱼ = ½(∂uᵢ/∂xⱼ + ∂uⱼ/∂xᵢ); its trace is the volumetric strain (dilatation)." },
        { id: "h", type: "formula", label: "Generalised Hooke's law", expression: "σᵢⱼ = cᵢⱼₖₗεₖₗ (21 independent constants in general anisotropy, 2 for isotropy);  isotropic: σᵢⱼ = λθδᵢⱼ + 2μεᵢⱼ" },
        { id: "rel", type: "table", caption: "Elastic relations", headers: ["Quantity", "In Lamé parameters"], rows: [["Bulk modulus K", "λ + 2μ/3"], ["Young's modulus E", "μ(3λ + 2μ)/(λ + μ)"], ["Poisson's ratio ν", "λ/[2(λ + μ)]"], ["Poisson solid (λ = μ)", "ν = 0.25, Vp/Vs = √3"]] },
      ],
      mcqs: [
        ["EASY", "The stress tensor has how many independent components?", ["6", "9", "3", "21"], "A", "Symmetric.", "Tensors"],
        ["EASY", "An isotropic elastic medium is described by", ["2 independent constants", "21 constants", "81 constants", "1 constant"], "A", "λ and μ.", "Hooke"],
        ["MEDIUM", "For a Poisson solid, Poisson's ratio is", ["0.25", "0.5", "0", "0.33"], "A", "λ = μ.", "Elastic"],
        ["MEDIUM", "The trace of the strain tensor gives", ["volumetric strain (dilatation)", "shear strain", "rotation", "principal stress"], "A", "Δ.", "Tensors"],
        ["HARD", "For a Poisson solid, Vp/Vs equals", ["√3", "√2", "2", "1.5"], "A", "(λ + 2μ)/μ = 3.", "Elastic"],
        ["HARD", "The most general anisotropic medium has how many independent elastic constants?", ["21", "36", "81", "9"], "A", "Symmetries of cᵢⱼₖₗ.", "Hooke"],
      ],
    },
    "Body and surface waves": {
      lesson: [
        { id: "bw", type: "text", heading: "Body waves", body: "Helmholtz decomposition u = ∇φ + ∇ × ψ separates P waves (irrotational, dilatational) from S waves (rotational, equivoluminal, divergence-free). Vp = √[(λ + 2μ)/ρ], Vs = √(μ/ρ); S waves split into SH and SV." },
        { id: "sw", type: "table", caption: "Surface waves", headers: ["Type", "Character"], rows: [["Rayleigh", "Coupled P–SV, retrograde elliptical motion at surface; ≈ 0.92 Vs in a Poisson half-space"], ["Love", "SH motion; requires a low-velocity layer over a faster half-space; dispersive, speed between the two Vs values"], ["Dispersion", "Velocity varies with period; phase vs group velocity"], ["Spreading", "Surface waves decay as 1/√r, body waves as 1/r"]] },
      ],
      mcqs: [
        ["EASY", "The fastest seismic waves are", ["P waves", "S waves", "Love waves", "Rayleigh waves"], "A", "Compressional.", "Body waves"],
        ["EASY", "Love waves involve", ["horizontal shear (SH) motion", "vertical elliptical motion", "compression", "no motion"], "A", "Transverse.", "Surface waves"],
        ["MEDIUM", "Waves with zero divergence (no volume change) are", ["S waves", "P waves", "sound waves", "tsunamis"], "A", "Equivoluminal.", "Body waves"],
        ["MEDIUM", "Rayleigh waves in a Poisson half-space travel at about", ["0.92 Vs", "Vp", "1.5 Vs", "0.5 Vs"], "A", "Rayleigh equation.", "Surface waves"],
        ["HARD", "Love waves cannot exist in a homogeneous half-space because they need", ["a low-velocity surface layer", "fluid", "a free surface only", "anisotropy"], "A", "Waveguide.", "Surface waves"],
        ["HARD", "Surface waves dominate distant seismograms partly because their geometric spreading goes as", ["1/√r", "1/r", "1/r²", "1/r³"], "A", "2-D spreading.", "Surface waves"],
      ],
    },
    "Reflection and refraction of elastic waves": {
      lesson: [
        { id: "f", type: "formula", label: "Snell's law and critical angle", expression: "sin i₁/V₁ = sin i₂/V₂ = p (ray parameter);  critical angle i_c = sin⁻¹(V₁/V₂) for V₂ > V₁" },
        { id: "ex", type: "example", title: "Critical angle", question: "V₁ = 2000 m/s over V₂ = 4000 m/s.", steps: ["sin i_c = 0.5"], answer: "i_c = 30°" },
        { id: "z", type: "text", heading: "Partitioning", body: "At an interface an incident P wave generally produces reflected and transmitted P and SV waves (mode conversion). Amplitudes are given by the Zoeppritz equations; at normal incidence R = (Z₂ − Z₁)/(Z₂ + Z₁). Head waves travel along the interface at V₂ beyond the critical distance." },
      ],
      mcqs: [
        ["EASY", "Snell's law relates angles to", ["velocities on either side", "densities only", "frequencies", "amplitudes"], "A", "sin i/V.", "Snell"],
        ["EASY", "Head waves travel along an interface at the velocity of the", ["faster lower layer", "slower upper layer", "air", "average"], "A", "Critical refraction.", "Refraction"],
        ["MEDIUM", "V₁ = 2000 m/s and V₂ = 4000 m/s give a critical angle of", ["30°", "60°", "45°", "90°"], "A", "sin⁻¹ 0.5.", "Critical angle"],
        ["MEDIUM", "Conversion of an incident P wave into reflected SV is", ["mode conversion", "dispersion", "attenuation", "diffraction"], "A", "Oblique incidence.", "Partitioning"],
        ["HARD", "Reflection and transmission amplitudes at arbitrary angles are given by the", ["Zoeppritz equations", "Adams–Williamson equation", "Wiechert–Herglotz relation", "Rayleigh equation"], "A", "Partitioning.", "Partitioning"],
        ["HARD", "No critical angle exists when", ["the lower layer is slower", "the lower layer is faster", "densities are equal", "the wave is P"], "A", "V₂ < V₁.", "Critical angle"],
      ],
    },
    "Evanescent, inhomogeneous and guided waves": {
      lesson: [
        { id: "ev", type: "text", heading: "Evanescent and inhomogeneous waves", body: "Beyond the critical angle, the transmitted wave becomes evanescent: it propagates along the interface while its amplitude decays exponentially away from it, and total reflection occurs with a phase shift. Inhomogeneous waves have amplitude varying along the wavefront, as in attenuating media or near interfaces." },
        { id: "gw", type: "table", caption: "Guided (bounded) waves", headers: ["Wave", "Waveguide"], rows: [["Love waves", "Low-velocity surface layer (SH)"], ["Lg phase", "Crustal waveguide at regional distances"], ["SOFAR channel", "Ocean sound-velocity minimum"], ["Channel (in-seam) waves", "Low-velocity coal seams; used to detect faults"], ["Stoneley / Scholte waves", "Interface waves at solid–solid or solid–fluid boundaries"]] },
      ],
      mcqs: [
        ["EASY", "Evanescent waves decay", ["exponentially away from the interface", "linearly with time", "not at all", "only in fluids"], "A", "Definition.", "Evanescent"],
        ["EASY", "Waves trapped in a low-velocity layer are", ["guided waves", "head waves", "body waves in a half-space", "reflected only"], "A", "Waveguide.", "Guided"],
        ["MEDIUM", "Evanescent transmitted waves arise when the incidence angle", ["exceeds the critical angle", "is zero", "is less than the critical angle", "equals 90° only"], "A", "Total reflection.", "Evanescent"],
        ["MEDIUM", "The SOFAR channel guides", ["sound in the ocean", "S waves in the core", "radio waves", "Love waves on land"], "A", "Velocity minimum.", "Guided"],
        ["HARD", "In-seam (channel) waves are used in coal mining to", ["detect faults and discontinuities in the seam", "measure porosity", "date coal", "locate groundwater"], "A", "Seam waveguide.", "Guided"],
        ["HARD", "Waves travelling along a fluid–solid boundary are", ["Scholte (Stoneley-type) waves", "Love waves", "head waves", "Lg waves"], "A", "Interface waves.", "Guided"],
      ],
    },
    "Eikonal equation and ray theory": {
      lesson: [
        { id: "f", type: "formula", label: "Eikonal and ray parameter", expression: "|∇T|² = 1/V²;  flat Earth p = sin i/V;  spherical Earth p = r sin i/V = dT/dΔ (constant along a ray)" },
        { id: "rt", type: "text", heading: "Ray theory", body: "In the high-frequency limit, wavefronts are surfaces of constant travel time and rays are their normals; Fermat's principle says rays follow stationary travel-time paths. The Herglotz–Wiechert method inverts a travel-time curve T(Δ) for velocity versus depth provided velocity increases with depth; low-velocity zones produce shadow zones and non-unique inversions." },
      ],
      mcqs: [
        ["EASY", "Rays are", ["perpendicular to wavefronts", "parallel to wavefronts", "always straight", "only in fluids"], "A", "Isotropic media.", "Rays"],
        ["EASY", "The eikonal equation is valid in the", ["high-frequency limit", "low-frequency limit", "static case", "fluid core only"], "A", "Ray approximation.", "Eikonal"],
        ["MEDIUM", "In a spherical Earth the ray parameter equals", ["dT/dΔ", "dΔ/dT", "T/Δ", "V/r"], "A", "Slope of travel-time curve.", "Ray parameter"],
        ["MEDIUM", "Fermat's principle states rays follow paths of", ["stationary travel time", "maximum distance", "constant velocity", "minimum depth"], "A", "Variational.", "Rays"],
        ["HARD", "The Herglotz–Wiechert inversion requires velocity to", ["increase with depth", "decrease with depth", "be constant", "oscillate"], "A", "No LVZ.", "Inversion"],
        ["HARD", "At the turning point of a ray in a spherical Earth, p equals", ["r/V", "V/r", "0", "1"], "A", "sin i = 1.", "Ray parameter"],
      ],
    },
    "Seismic tomography": {
      lesson: [
        { id: "def", type: "text", heading: "Method", body: "Travel-time tomography divides the Earth into cells and inverts many travel-time residuals for slowness perturbations (a linearised inverse problem, often regularised). Surface-wave, finite-frequency, full-waveform and ambient-noise tomography extend the method. Resolution is tested with checkerboard and spike tests; ray coverage limits reliability." },
        { id: "res", type: "table", caption: "Key images", headers: ["Feature", "Interpretation"], rows: [["Fast anomalies dipping into the mantle", "Cold subducted slabs, some stagnating at 660 km, some reaching the lower mantle"], ["Slow columns", "Hot plumes (e.g. beneath Iceland, Hawaii)"], ["LLSVPs", "Large low shear velocity provinces beneath Africa and the Pacific"], ["Thick fast roots", "Cratonic lithosphere"]] },
      ],
      mcqs: [
        ["EASY", "Seismic tomography images", ["3-D velocity variations", "only surface topography", "magnetic anomalies", "gravity only"], "A", "Inversion.", "Method"],
        ["EASY", "Fast seismic anomalies in the mantle usually indicate", ["cold material such as slabs", "hot plumes", "melt", "water"], "A", "Temperature.", "Interpretation"],
        ["MEDIUM", "Checkerboard tests are used to assess", ["resolution", "magnitude", "attenuation", "anisotropy only"], "A", "Synthetic recovery.", "Method"],
        ["MEDIUM", "Ambient-noise tomography uses", ["cross-correlation of continuous noise records", "explosions only", "earthquakes only", "gravity data"], "A", "Green's function retrieval.", "Method"],
        ["HARD", "LLSVPs lie beneath", ["Africa and the Pacific", "Eurasia", "the Arctic", "India"], "A", "Two antipodal provinces.", "Interpretation"],
        ["HARD", "Some slabs appear to stagnate near", ["the 660 km discontinuity", "the Moho", "the inner core boundary", "100 km"], "A", "Transition zone.", "Interpretation"],
      ],
    },
  },

  "Earthquake Seismology": {
    "Earthquake causes, magnitude and intensity": {
      lesson: [
        { id: "er", type: "text", heading: "Causes", body: "Most earthquakes result from sudden slip on faults releasing accumulated elastic strain (Reid's elastic rebound theory, 1906 San Francisco). Others are volcanic, induced (reservoirs, injection) or due to collapse." },
        { id: "mag", type: "formula", label: "Magnitude scales", expression: "M₀ = μAD;  Mw = (2/3) log₁₀ M₀ − 6.07 (M₀ in N·m);  log E ≈ 1.5M + 4.8 (E in J): one unit ≈ 32× energy, 10× amplitude" },
        { id: "ex", type: "example", title: "Moment magnitude", question: "μ = 3 × 10¹⁰ Pa, rupture 50 km × 20 km, slip 2 m.", steps: ["M₀ = 3 × 10¹⁰ × 10⁹ × 2 = 6 × 10¹⁹ N·m", "Mw = (2/3)(19.78) − 6.07"], answer: "Mw ≈ 7.1" },
        { id: "int", type: "callout", variant: "note", body: "ML (Richter), mb and Ms saturate for large events; Mw does not. Intensity (MMI or MSK I–XII) describes effects at a place; isoseismals contour intensity." },
      ],
      mcqs: [
        ["EASY", "Elastic rebound theory was proposed after the", ["1906 San Francisco earthquake", "1897 Assam earthquake", "2004 Sumatra earthquake", "1960 Chile earthquake"], "A", "Reid.", "Causes"],
        ["EASY", "Intensity describes", ["effects of shaking at a location", "energy released", "fault length", "seismic moment"], "A", "MMI.", "Intensity"],
        ["MEDIUM", "An increase of one magnitude unit corresponds to an energy increase of about", ["32 times", "10 times", "2 times", "100 times"], "A", "10^1.5.", "Magnitude"],
        ["MEDIUM", "The magnitude scale that does not saturate is", ["Mw", "ML", "mb", "Ms"], "A", "Moment based.", "Magnitude"],
        ["HARD", "μ = 3 × 10¹⁰ Pa, area 1000 km² and slip 2 m give Mw of about", ["7.1", "6.1", "8.1", "5.5"], "A", "M₀ = 6 × 10¹⁹.", "Computation"],
        ["HARD", "Seismic moment equals", ["rigidity × fault area × average slip", "magnitude × energy", "amplitude × period", "stress drop × volume only"], "A", "Aki.", "Moment"],
      ],
    },
    "Focal mechanisms and seismotectonics": {
      lesson: [
        { id: "fm", type: "text", heading: "Fault-plane solutions", body: "P-wave first motions (compressional or dilatational) plotted on a focal sphere define two orthogonal nodal planes: the fault plane and the auxiliary plane (ambiguity resolved by geology or aftershocks). The pressure (P) and tension (T) axes lie at 45° between them. Moment tensor (CMT) inversions use whole waveforms; most tectonic earthquakes are double couples." },
        { id: "bb", type: "table", caption: "Beach-ball patterns", headers: ["Mechanism", "Appearance (compressional quadrants shaded)"], rows: [["Strike-slip", "Four-quadrant cross"], ["Thrust", "Shaded centre"], ["Normal", "White centre"]] },
        { id: "st", type: "callout", variant: "note", body: "Seismotectonics links mechanisms to tectonic stress: Himalayan thrust events, normal faulting in southern Tibet, strike-slip along Sagaing and Andaman transforms, and intraplate events such as Koyna and Bhuj (2001)." },
      ],
      mcqs: [
        ["EASY", "A focal mechanism has", ["two nodal planes", "one nodal plane", "three nodal planes", "none"], "A", "Fault + auxiliary.", "Fault-plane solutions"],
        ["EASY", "A beach ball with a shaded centre indicates", ["thrust faulting", "normal faulting", "strike-slip", "explosion"], "A", "Compression in centre.", "Patterns"],
        ["MEDIUM", "The P and T axes lie", ["at 45° to the nodal planes", "within the nodal planes", "vertical always", "parallel to strike"], "A", "Bisectors.", "Fault-plane solutions"],
        ["MEDIUM", "Distinguishing the fault plane from the auxiliary plane requires", ["additional information such as aftershocks or geology", "first motions only", "magnitude", "intensity"], "A", "Ambiguity.", "Fault-plane solutions"],
        ["HARD", "Most tectonic earthquakes are represented by", ["double-couple sources", "single forces", "isotropic explosions", "CLVD only"], "A", "Shear dislocation.", "Moment tensor"],
        ["HARD", "Normal-fault earthquakes in southern Tibet indicate", ["east–west extension", "north–south compression only", "strike-slip only", "subduction"], "A", "Rifts.", "Seismotectonics"],
      ],
    },
    "Seismic source parameters and hazard": {
      lesson: [
        { id: "src", type: "table", caption: "Source parameters", headers: ["Parameter", "Notes"], rows: [["Stress drop", "Δσ ≈ (7/16)M₀/r³ for a circular crack; typically 1–10 MPa"], ["Corner frequency (Brune)", "fc ∝ β/r: larger events have lower fc"], ["Rupture velocity", "≈ 0.7–0.9 Vs"], ["Source spectrum", "ω² model: flat below fc, falling as f⁻² above"]] },
        { id: "haz", type: "text", heading: "Seismic hazard", body: "Probabilistic seismic hazard analysis (Cornell, 1968) combines source zones, magnitude recurrence and ground-motion prediction equations to give exceedance probabilities; 10% in 50 years corresponds to a 475-year return period (P = 1 − e^(−t/T)). Deterministic analysis uses scenario earthquakes. India's code uses zones II–V (Z = 0.10–0.36)." },
      ],
      mcqs: [
        ["EASY", "Typical earthquake stress drops are", ["1–10 MPa", "1–10 GPa", "1–10 Pa", "100 GPa"], "A", "Observations.", "Source"],
        ["EASY", "PSHA was formalised by", ["Cornell", "Richter", "Gutenberg", "Brune"], "A", "1968.", "Hazard"],
        ["MEDIUM", "Larger earthquakes have corner frequencies that are", ["lower", "higher", "the same", "zero"], "A", "fc ∝ 1/r.", "Source"],
        ["MEDIUM", "10% probability of exceedance in 50 years corresponds to a return period of about", ["475 years", "50 years", "100 years", "2475 years"], "A", "1 − e^(−50/475).", "Hazard"],
        ["HARD", "Above the corner frequency, the ω² model displacement spectrum falls as", ["f⁻²", "f⁻¹", "f⁻³", "constant"], "A", "Brune.", "Source"],
        ["HARD", "Rupture velocity is typically", ["70–90% of the shear-wave speed", "twice the P speed", "equal to sound in air", "1% of Vs"], "A", "Sub-shear.", "Source"],
      ],
    },
    "Earthquake statistics and seismographs": {
      lesson: [
        { id: "st", type: "formula", label: "Statistical laws", expression: "Gutenberg–Richter: log N = a − bM (b ≈ 1);  Omori: n(t) = K/(c + t)ᵖ (p ≈ 1);  Båth: largest aftershock ≈ 1.2 units smaller" },
        { id: "loc", type: "formula", label: "Distance from S–P time", expression: "d = Δt · VpVs/(Vp − Vs) ≈ 8.4 Δt km (Vp = 6, Vs = 3.5 km/s)" },
        { id: "sg", type: "text", heading: "Seismographs", body: "Inertial seismometers use a damped mass on a spring (damping ≈ 0.7 critical); modern force-balance broadband sensors (e.g. STS-2) with 24-bit digitisers record wide frequency ranges. Instrument response is described by poles and zeros and removed before analysis. Earthquakes are located from arrival times at several stations." },
      ],
      mcqs: [
        ["EASY", "The Gutenberg–Richter b-value is typically about", ["1", "0.1", "10", "5"], "A", "Global average.", "Statistics"],
        ["EASY", "Omori's law describes", ["aftershock decay with time", "magnitude–frequency", "energy release", "wave speed"], "A", "1894.", "Statistics"],
        ["MEDIUM", "If 100 events of M ≥ 4 occur yearly and b = 1, events of M ≥ 5 number about", ["10", "100", "1", "50"], "A", "Tenfold drop.", "Statistics"],
        ["MEDIUM", "An S–P time of 10 s with Vp = 6 and Vs = 3.5 km/s gives distance about", ["84 km", "35 km", "60 km", "8.4 km"], "A", "8.4 × 10.", "Location"],
        ["HARD", "Båth's law states the largest aftershock is about", ["1.2 magnitude units below the mainshock", "equal to the mainshock", "3 units below", "0.1 units below"], "A", "Empirical.", "Statistics"],
        ["HARD", "Seismometer instrument response is commonly specified by", ["poles and zeros", "Gauss coefficients", "Miller indices", "Euler angles"], "A", "Transfer function.", "Seismographs"],
      ],
    },
    "Representation and reciprocity theorems": {
      lesson: [
        { id: "rec", type: "text", heading: "Reciprocity and uniqueness", body: "Betti's reciprocity theorem relates two elastic states in the same body; for Green's functions it gives source–receiver reciprocity: Gᵢⱼ(x, t; ξ, 0) = Gⱼᵢ(ξ, t; x, 0). The uniqueness theorem states that displacement is uniquely determined by initial conditions, body forces and boundary tractions or displacements." },
        { id: "rep", type: "table", caption: "Representation theorems", headers: ["Type", "Use"], rows: [["Convolution type", "Displacement as Green's function convolved with body forces and fault slip (Burridge–Knopoff): slip on a fault is equivalent to a double couple"], ["Correlation type", "Time-reversed Green's functions; cross-correlating diffuse wavefields at two receivers retrieves the Green's function between them (seismic interferometry)"]] },
      ],
      mcqs: [
        ["EASY", "Source–receiver reciprocity means swapping source and receiver", ["gives the same Green's function component (with indices swapped)", "reverses polarity always", "doubles amplitude", "is impossible"], "A", "Reciprocity.", "Reciprocity"],
        ["EASY", "The uniqueness theorem concerns", ["unique determination of displacement from sources and boundary conditions", "unique magnitudes", "unique fault planes", "unique velocity models"], "A", "Elastodynamics.", "Uniqueness"],
        ["MEDIUM", "Burridge and Knopoff showed that fault slip is equivalent to", ["a double-couple body force", "a single force", "an explosion", "a dipole only"], "A", "1964.", "Representation"],
        ["MEDIUM", "Seismic interferometry relies on", ["correlation-type representation theorems", "convolution of sources only", "ray theory", "Hooke's law"], "A", "Cross-correlation.", "Representation"],
        ["HARD", "Betti's theorem relates", ["two elastic states (forces and displacements) in the same body", "stress and temperature", "gravity and magnetism", "two different bodies"], "A", "Reciprocal work.", "Reciprocity"],
        ["HARD", "Cross-correlating ambient noise at two stations yields an estimate of", ["the Green's function between them", "the earthquake magnitude", "the geoid", "the IGRF"], "A", "Interferometry.", "Representation"],
      ],
    },
  },

  "Potential and Time-Varying Fields": {
    "Green's theorem and integral equations in potential theory": {
      lesson: [
        { id: "g", type: "formula", label: "Green's identities", expression: "∫(φ∇²ψ − ψ∇²φ) dV = ∮(φ ∂ψ/∂n − ψ ∂φ/∂n) dS;  free-space Green's function of Laplace's equation: 1/(4πr)" },
        { id: "use", type: "text", heading: "Applications", body: "Green's third identity expresses a harmonic potential inside a region from its boundary values — the basis of upward continuation and the equivalent-layer (equivalent stratum) concept: any external field can be reproduced by a surface distribution of sources. Integral-equation methods model gravity (e.g. Talwani's polygon method) and EM responses. Recovering sources from fields is a Fredholm integral equation of the first kind, which is ill-posed and non-unique." },
      ],
      mcqs: [
        ["EASY", "The Green's function of Laplace's equation in 3-D is proportional to", ["1/r", "r", "1/r²", "ln r"], "A", "Point source potential.", "Green's function"],
        ["EASY", "Green's theorem relates a volume integral to a", ["surface integral", "line integral only", "point value", "time derivative"], "A", "Divergence theorem.", "Identities"],
        ["MEDIUM", "The equivalent-layer concept states that an external potential field can be reproduced by", ["a surface distribution of sources", "only point masses at the centre", "nothing", "a unique 3-D body"], "A", "Green's third identity.", "Applications"],
        ["MEDIUM", "Talwani's method computes gravity anomalies of", ["2-D polygonal bodies", "spheres only", "magnetic dipoles", "seismic layers"], "A", "Line integrals.", "Applications"],
        ["HARD", "Inferring source distributions from potential fields is a", ["Fredholm integral equation of the first kind", "well-posed initial-value problem", "wave equation", "Volterra equation of the second kind"], "A", "Ill-posed.", "Integral equations"],
        ["HARD", "Non-uniqueness of potential-field interpretation follows from", ["equivalent source distributions producing the same external field", "measurement error only", "rotation of the Earth", "magnetic reversals"], "A", "Equivalent layer.", "Applications"],
      ],
    },
    "Helmholtz equation in Cartesian, cylindrical and spherical coordinates": {
      lesson: [
        { id: "f", type: "formula", label: "Helmholtz equation", expression: "∇²u + k²u = 0;  in conductive media k² = ω²με − iωμσ (diffusive at low frequency)" },
        { id: "sep", type: "table", caption: "Separable solutions", headers: ["Coordinates", "Basis functions"], rows: [["Cartesian", "Exponentials and sines/cosines"], ["Cylindrical", "Bessel functions Jₙ, Yₙ (Hankel functions for radiation)"], ["Spherical", "Spherical Bessel functions × spherical harmonics Yₗᵐ (Legendre polynomials)"]] },
        { id: "lap", type: "callout", variant: "note", body: "For k = 0 (Laplace), spherical solutions are rˡYₗᵐ and r^−(ˡ⁺¹)Yₗᵐ; external gravity and the main geomagnetic field (IGRF Gauss coefficients) are expanded this way." },
      ],
      mcqs: [
        ["EASY", "The Helmholtz equation is", ["∇²u + k²u = 0", "∇²u = 0", "∂u/∂t = κ∇²u", "∇ × u = 0"], "A", "Time-harmonic.", "Equation"],
        ["EASY", "Laplace's equation is the Helmholtz equation with", ["k = 0", "k = 1", "k → ∞", "imaginary u"], "A", "Special case.", "Equation"],
        ["MEDIUM", "Separation in cylindrical coordinates gives", ["Bessel functions", "Legendre polynomials only", "Hermite functions", "exponentials only"], "A", "Radial equation.", "Separation"],
        ["MEDIUM", "Angular solutions in spherical coordinates are", ["spherical harmonics", "Bessel functions", "Fourier sines only", "Laguerre polynomials"], "A", "Yₗᵐ.", "Separation"],
        ["HARD", "In a conductor at low frequency, the Helmholtz equation becomes a", ["diffusion equation", "wave equation without loss", "Laplace equation", "Poisson equation"], "A", "σ term dominates.", "EM"],
        ["HARD", "External potential fields decay with radius as", ["r^−(l+1)", "rˡ", "e^r", "constant"], "A", "Exterior solutions.", "Spherical"],
      ],
    },
  },
};
