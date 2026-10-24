// NM · Marine Hydrodynamics, Ship Geometry and Hydrostatics, and Stability and Trim topics not shared with other
// branches: lessons and practice MCQs (original content). Keyed by subject, then topic, exactly as in
// db/data/gate2027-syllabus.json. Seawater ρ = 1.025 t/m³.
import type { TopicContent } from "./types";

export const NM_HYDRO: Record<string, Record<string, TopicContent>> = {
  "Marine Hydrodynamics": {
    "Vorticity, circulation and Kelvin's theorem": {
      lesson: [
        { id: "def", type: "formula", label: "Definitions", expression: "ω = ∇ × V;  Γ = ∮V·dl = ∬ω·dA (Stokes)" },
        { id: "kel", type: "text", heading: "Kelvin and Helmholtz", body: "Kelvin's theorem: in inviscid, barotropic flow with conservative body forces, circulation round a material loop stays constant, so irrotational flow stays irrotational. Helmholtz's theorems: vortex lines move with the fluid, and vortex filaments cannot end in the fluid. A vortex filament induces velocity by the Biot–Savart law." },
        { id: "bs", type: "formula", label: "Straight vortex filaments", expression: "infinite: v = Γ/(2πr);  semi-infinite (at the end-plane): v = Γ/(4πr)" },
      ],
      mcqs: [
        ["EASY", "Vorticity is", ["the curl of the velocity field", "the divergence of velocity", "pressure gradient", "kinetic energy"], "A", "ω = ∇ × V.", "Definitions"],
        ["EASY", "Kelvin's theorem states that in ideal barotropic flow, circulation round a material loop", ["stays constant", "doubles", "decays exponentially", "is always zero"], "A", "Conservation.", "Kelvin"],
        ["MEDIUM", "Rigid-body rotation at Ω = 3 rad/s has vorticity", ["6 s⁻¹", "3 s⁻¹", "1.5 s⁻¹", "9 s⁻¹"], "A", "ω = 2Ω.", "Vorticity"],
        ["MEDIUM", "Its circulation round a circle of radius 0.5 m is about", ["4.71 m²/s", "9.42 m²/s", "2.36 m²/s", "1.5 m²/s"], "A", "6 × π × 0.25.", "Circulation"],
        ["HARD", "A semi-infinite filament of Γ = 10 m²/s induces at r = 2 m in its end-plane about", ["0.40 m/s", "0.80 m/s", "1.59 m/s", "0.20 m/s"], "A", "10/(4π × 2).", "Biot–Savart"],
        ["HARD", "A free (potential) vortex is irrotational everywhere except", ["at its core (the singularity)", "far away", "on circles", "nowhere — it is rotational everywhere"], "A", "Circulation from the core.", "Free vortex"],
      ],
    },
    "Added mass and hydrodynamic forces in potential flow": {
      lesson: [
        { id: "dal", type: "text", heading: "Steady and unsteady forces", body: "d'Alembert's paradox: a body in steady potential flow feels no drag. When it accelerates, it must accelerate surrounding fluid too, felt as an added mass: F = −m_a a. Slender-body theory sums two-dimensional section added masses along the length." },
        { id: "f", type: "formula", label: "Added masses", expression: "circular cylinder (per length): m_a = ρπR²;  sphere: m_a = ½ρV" },
      ],
      mcqs: [
        ["EASY", "In steady potential flow, a closed body experiences a drag of", ["zero", "½ρU²A", "its weight", "infinite"], "A", "d'Alembert.", "Paradox"],
        ["EASY", "Added mass arises because an accelerating body", ["must accelerate surrounding fluid", "gains weight", "displaces air", "creates waves only"], "A", "Fluid inertia.", "Added mass"],
        ["MEDIUM", "A cylinder of radius 0.5 m in seawater has an added mass per metre of about", ["805 kg/m", "1610 kg/m", "402 kg/m", "256 kg/m"], "A", "1025 × π × 0.25.", "Added mass"],
        ["MEDIUM", "A 1 m radius sphere in seawater has an added mass of about", ["2150 kg", "4290 kg", "1070 kg", "1025 kg"], "A", "0.5 × 1025 × 4.19.", "Added mass"],
        ["HARD", "Accelerating that 3000 kg sphere at 2 m/s² underwater needs a force of about", ["10.3 kN", "6.0 kN", "4.3 kN", "14.6 kN"], "A", "(3000 + 2147) × 2.", "Added mass"],
        ["HARD", "Slender-body theory estimates hull added mass by", ["integrating 2D section added masses along the length", "using the sphere formula", "ignoring the fluid", "measuring weight"], "A", "Strip summation.", "Slender body"],
      ],
    },
    "Boundary-layer thickness, skin friction and separation": {
      lesson: [
        { id: "bl", type: "formula", label: "Flat plate (laminar Blasius; turbulent 1/7-power)", expression: "laminar: δ = 5x/√Re_x, δ* = 1.72x/√Re_x, θ = 0.664x/√Re_x, C_F = 1.328/√Re_L;  turbulent: δ = 0.37x/Re_x^0.2, C_F = 0.074/Re_L^0.2" },
        { id: "sep", type: "text", heading: "Separation and control", body: "In an adverse pressure gradient the near-wall flow slows until wall shear vanishes and the boundary layer separates. The shape factor H = δ*/θ is about 2.59 for Blasius flow and rises towards separation. Suction, blowing and vortex generators delay separation." },
      ],
      mcqs: [
        ["EASY", "Boundary-layer separation occurs where", ["wall shear stress falls to zero in an adverse pressure gradient", "pressure falls", "velocity is maximum", "the plate starts"], "A", "Reversed flow begins.", "Separation"],
        ["EASY", "Displacement thickness measures", ["how far the outer flow is displaced by the boundary layer", "the plate thickness", "the momentum loss only", "wave height"], "A", "Mass-flow deficit.", "Definitions"],
        ["MEDIUM", "Water at 1 m/s (ν = 10⁻⁶ m²/s) at x = 1 m has a laminar (Blasius) thickness of", ["5 mm", "50 mm", "0.5 mm", "23 mm"], "A", "5/√10⁶ m.", "Laminar"],
        ["MEDIUM", "The turbulent estimate there is about", ["23 mm", "5 mm", "37 mm", "2.3 mm"], "A", "0.37/10⁶^0.2 m.", "Turbulent"],
        ["HARD", "The turbulent skin-friction coefficient at Re_L = 10⁶ is about", ["0.0047", "0.0013", "0.074", "0.047"], "A", "0.074/15.85.", "Skin friction"],
        ["HARD", "The Blasius shape factor is about", ["2.59", "1.3", "1.0", "3.5"], "A", "1.72/0.664.", "Shape factor"],
      ],
    },
    Cavitation: {
      lesson: [
        { id: "def", type: "text", heading: "Cavitation", body: "Where local pressure falls to the vapour pressure, vapour cavities form and then collapse violently, causing erosion, noise, vibration and loss of lift or thrust on propellers and rudders. Greater submergence or lower speed delays it." },
        { id: "f", type: "formula", label: "Cavitation number", expression: "σ = (p − p_v)/(½ρV²);  inception when σ < −C_p,min" },
      ],
      mcqs: [
        ["EASY", "Cavitation begins when local pressure drops to", ["the vapour pressure", "atmospheric pressure", "stagnation pressure", "zero gauge"], "A", "Vapour forms.", "Definition"],
        ["EASY", "A major consequence of cavitation on propellers is", ["erosion of blades", "higher efficiency", "less noise", "no effect"], "A", "Bubble collapse.", "Effects"],
        ["MEDIUM", "At 5 m depth in seawater, absolute pressure is about", ["152 kPa", "101 kPa", "50 kPa", "202 kPa"], "A", "101.3 + 50.3 kPa.", "Pressure"],
        ["MEDIUM", "With p_v = 1.7 kPa at 20 m/s, the cavitation number is about", ["0.73", "1.46", "0.36", "7.3"], "A", "149 900/205 000.", "Cavitation number"],
        ["HARD", "With C_p,min = −0.9, cavitation starts at about", ["18 m/s", "20 m/s", "13 m/s", "25 m/s"], "A", "√(149 900/(512.5 × 0.9)).", "Inception"],
        ["HARD", "Deeper submergence of a propeller", ["delays cavitation", "causes cavitation", "has no effect", "lowers vapour pressure"], "A", "Raises static pressure.", "Effects"],
      ],
    },
    "Model testing and scaling laws": {
      lesson: [
        { id: "froude", type: "formula", label: "Froude scaling (scale ratio λ = L_s/L_m)", expression: "V_m = V_s/√λ;  time ∝ √λ;  force ∝ λ³ (× ρ_s/ρ_m);  power ∝ λ^3.5" },
        { id: "txt", type: "text", heading: "The scaling problem", body: "Wave-making needs equal Froude number, viscous effects equal Reynolds number; both cannot be met with water in model and ship. Tanks therefore match Froude number and correct viscous resistance separately (ITTC methods)." },
      ],
      mcqs: [
        ["EASY", "Ship models are run at equal", ["Froude number", "Reynolds number", "Mach number", "Weber number"], "A", "Wave-making similarity.", "Similarity"],
        ["EASY", "Froude and Reynolds similarity cannot both be met because", ["the required fluid viscosity does not exist", "models are too heavy", "water is incompressible", "tanks are short"], "A", "Scale conflict.", "Similarity"],
        ["MEDIUM", "A ship at 10 m/s with λ = 25 corresponds to a model speed of", ["2 m/s", "0.4 m/s", "10 m/s", "50 m/s"], "A", "10/5.", "Speed"],
        ["MEDIUM", "The time scale is", ["5", "25", "125", "0.2"], "A", "√25.", "Time"],
        ["HARD", "50 N of model residuary resistance (fresh water) scales to a seawater ship value of about", ["800 kN", "781 kN", "1250 N", "31 kN"], "A", "50 × 25³ × 1.025.", "Force"],
        ["HARD", "The model's Reynolds number is the ship's divided by", ["125", "25", "5", "625"], "A", "λ^1.5.", "Reynolds"],
      ],
    },
    "Linear surface wave theory": {
      lesson: [
        { id: "disp", type: "formula", label: "Dispersion and speeds", expression: "ω² = gk tanh(kh);  deep: L = gT²/2π, c = gT/2π, c_g = c/2;  shallow: c = c_g = √(gh)" },
        { id: "en", type: "formula", label: "Energy", expression: "E = ρgH²/8 per unit area;  energy flux P = E c_g" },
        { id: "kin", type: "text", heading: "Kinematics and forces", body: "Deep-water particles move in circles whose radius decays as e^(kz); at half a wavelength down, motion is about 4% of the surface value. Wave forces on bodies combine the Froude–Krylov (undisturbed pressure) force with diffraction and radiation." },
      ],
      mcqs: [
        ["EASY", "In deep water, group velocity equals", ["half the phase speed", "the phase speed", "twice the phase speed", "zero"], "A", "Dispersive waves.", "Speeds"],
        ["EASY", "Shallow-water wave speed is", ["√(gh)", "gT/2π", "√(gL)", "h/T"], "A", "Non-dispersive.", "Speeds"],
        ["MEDIUM", "An 8 s deep-water wave has a length of about", ["100 m", "12.5 m", "50 m", "200 m"], "A", "9.81 × 64/2π.", "Dispersion"],
        ["MEDIUM", "In 4 m of water, a long wave travels at about", ["6.3 m/s", "12.5 m/s", "4 m/s", "2 m/s"], "A", "√(9.81 × 4).", "Shallow water"],
        ["HARD", "A 2 m, 8 s deep-water wave carries an energy flux of about", ["31 kW/m", "63 kW/m", "5 kW/m", "125 kW/m"], "A", "5028 × 6.24 W/m.", "Energy"],
        ["HARD", "At a depth of half a wavelength, deep-water particle motion is about", ["4% of the surface value", "50%", "0", "20%"], "A", "e^(−π).", "Kinematics"],
      ],
    },
  },

  "Ship Geometry and Hydrostatics": {
    "Ship main particulars and form coefficients": {
      lesson: [
        { id: "part", type: "text", heading: "Main particulars", body: "Length overall and between perpendiculars, breadth (moulded), draught, depth and freeboard describe the hull; a streamlined form lowers resistance." },
        { id: "coef", type: "formula", label: "Form coefficients", expression: "C_B = ∇/(LBT);  C_M = A_M/(BT);  C_P = ∇/(A_M L) = C_B/C_M;  C_WP = A_WP/(LB);  Δ = ρ∇" },
      ],
      mcqs: [
        ["EASY", "The block coefficient is", ["∇/(LBT)", "A_M/(BT)", "A_WP/(LB)", "L/B"], "A", "Fullness of the hull.", "Coefficients"],
        ["EASY", "The prismatic coefficient equals", ["C_B/C_M", "C_M/C_B", "C_B × C_M", "C_WP/C_B"], "A", "Longitudinal distribution.", "Coefficients"],
        ["MEDIUM", "L = 150 m, B = 25 m, T = 10 m and ∇ = 26 250 m³ give C_B of", ["0.70", "0.65", "0.75", "0.80"], "A", "26 250/37 500.", "Coefficients"],
        ["MEDIUM", "With A_M = 245 m², C_P is about", ["0.714", "0.70", "0.98", "0.686"], "A", "0.70/0.98.", "Coefficients"],
        ["HARD", "That ship displaces in seawater about", ["26 900 t", "26 250 t", "25 600 t", "38 400 t"], "A", "1.025 × 26 250.", "Displacement"],
        ["HARD", "A waterplane area of 3000 m² gives C_WP of", ["0.80", "0.75", "0.70", "0.85"], "A", "3000/3750.", "Coefficients"],
      ],
    },
    "Flotation, displacement and tonnes per centimetre": {
      lesson: [
        { id: "arch", type: "text", heading: "Laws of flotation", body: "By Archimedes' principle a floating ship displaces its own weight of water, and its centres of buoyancy and gravity lie on the same vertical. Moving into less dense water, the ship sinks deeper to displace the same mass." },
        { id: "f", type: "formula", label: "Useful relations", expression: "TPC = A_WP ρ/100 t/cm;  sinkage = w/TPC;  fresh-water allowance FWA = Δ/(4 TPC) mm" },
      ],
      mcqs: [
        ["EASY", "A floating ship displaces water whose weight equals", ["the ship's weight", "half the ship's weight", "the cargo weight only", "the hull volume"], "A", "Archimedes.", "Flotation"],
        ["EASY", "Moving from seawater into fresh water, a ship's draught", ["increases", "decreases", "stays the same", "becomes zero"], "A", "Lower density.", "Density"],
        ["MEDIUM", "A 3000 m² waterplane in seawater gives a TPC of", ["30.75 t/cm", "3.075 t/cm", "307.5 t/cm", "30 t/cm"], "A", "3000 × 1.025/100.", "TPC"],
        ["MEDIUM", "Loading 615 t at that TPC sinks the ship by", ["20 cm", "2 cm", "200 cm", "61.5 cm"], "A", "615/30.75.", "Sinkage"],
        ["HARD", "With Δ = 26 900 t, the fresh-water allowance is about", ["219 mm", "21.9 mm", "875 mm", "110 mm"], "A", "26 900/(4 × 30.75).", "FWA"],
        ["HARD", "At equilibrium, the centre of buoyancy lies", ["vertically in line with the centre of gravity", "always above G", "at the bow", "at the keel"], "A", "No net moment.", "Flotation"],
      ],
    },
    "Hydrostatic calculations with Simpson's rules": {
      lesson: [
        { id: "rules", type: "formula", label: "Simpson's rules", expression: "first rule: (h/3)(1, 4, 2, 4, …, 4, 1) for an even number of intervals;  second rule: (3h/8)(1, 3, 3, 1)" },
        { id: "hyd", type: "formula", label: "Waterplane properties from half-breadths y", expression: "A_WP = 2∫y dx;  I_T = (2/3)∫y³ dx;  BM_T = I_T/∇" },
        { id: "txt", type: "text", heading: "Hydrostatic curves", body: "Integrating at successive waterlines gives displacement, KB, BM, TPC, MCT, LCB and LCF against draught." },
      ],
      mcqs: [
        ["EASY", "Simpson's first rule needs", ["an even number of intervals", "an odd number of intervals", "exactly three ordinates", "unequal spacing"], "A", "Pairs of strips.", "Rules"],
        ["EASY", "Simpson's first-rule multipliers are", ["1, 4, 2, 4, …, 4, 1", "1, 3, 3, 1", "1, 2, 1", "1, 1, 1"], "A", "Parabolic fit.", "Rules"],
        ["MEDIUM", "Half-breadths 0, 5, 6, 5, 0 m at 10 m spacing give a waterplane area of about", ["347 m²", "173 m²", "160 m²", "520 m²"], "A", "2 × (10/3) × 52.", "Area"],
        ["MEDIUM", "The same half-breadths give a transverse second moment of about", ["3180 m⁴", "4770 m⁴", "1590 m⁴", "9550 m⁴"], "A", "(2/3)(10/3)(1432).", "Second moment"],
        ["HARD", "With ∇ = 1000 m³, BM_T is about", ["3.18 m", "4.77 m", "0.35 m", "31.8 m"], "A", "3182/1000.", "Metacentric radius"],
        ["HARD", "Simpson's second rule uses multipliers", ["1, 3, 3, 1 with 3h/8", "1, 4, 1 with h/3", "1, 2, 1 with h/2", "5, 8, −1 with h/12"], "A", "Three intervals.", "Rules"],
      ],
    },
  },

  "Stability and Trim of Ships": {
    "Initial stability and metacentric height": {
      lesson: [
        { id: "gm", type: "formula", label: "Metacentric height", expression: "GM = KB + BM − KG;  BM = I_T/∇ (box: B²/12T);  GZ ≈ GM sin θ;  righting moment = Δ·GZ" },
        { id: "roll", type: "formula", label: "Natural roll period", expression: "T_φ = 2πk/√(g·GM)  (k ≈ 0.35–0.4B)" },
        { id: "note", type: "text", heading: "Stability", body: "GM > 0 is stable, GM = 0 neutral, GM < 0 unstable at small angles. Large GM gives a stiff ship with a short, uncomfortable roll; small GM gives a tender ship." },
      ],
      mcqs: [
        ["EASY", "A ship is initially stable when", ["GM > 0", "GM < 0", "KG > KM", "BM = 0"], "A", "Metacentre above G.", "Stability"],
        ["EASY", "BM equals", ["I_T/∇", "∇/I_T", "KB × KG", "T/2"], "A", "Metacentric radius.", "BM"],
        ["MEDIUM", "A box barge B = 20 m, T = 8 m has BM of about", ["4.17 m", "2.08 m", "8.33 m", "25 m"], "A", "400/96.", "BM"],
        ["MEDIUM", "With KG = 7 m, its GM is about", ["1.17 m", "4.17 m", "−0.83 m", "2.17 m"], "A", "4 + 4.17 − 7.", "GM"],
        ["HARD", "With radius of gyration 8 m, its roll period is about", ["14.9 s", "7.4 s", "29.7 s", "5 s"], "A", "2π × 8/√(9.81 × 1.167).", "Roll period"],
        ["HARD", "A 100 m long version (Δ = 16 400 t) has a righting moment at 5° of about", ["1670 t·m", "19 100 t·m", "167 t·m", "1430 t·m"], "A", "16 400 × 1.167 × sin 5°.", "Righting moment"],
      ],
    },
    "Inclining experiment": {
      lesson: [
        { id: "f", type: "formula", label: "Inclining test", expression: "GM = wd/(Δ tan θ);  tan θ = pendulum deflection/pendulum length;  KG = KM − GM" },
        { id: "cond", type: "text", heading: "Conditions", body: "Calm water, slack moorings, tanks pressed full or empty (no free surfaces), people at fixed stations, and a record of all weights aboard so the lightship KG can be corrected." },
      ],
      mcqs: [
        ["EASY", "The inclining experiment determines", ["the ship's KG (via GM)", "the block coefficient", "propeller efficiency", "the fresh-water allowance"], "A", "Vertical centre of gravity.", "Purpose"],
        ["EASY", "During the test, tanks should be", ["pressed full or empty", "half full", "sloshing", "open to the sea"], "A", "No free surface.", "Conditions"],
        ["MEDIUM", "10 t moved 8 m on a 5000 t ship deflecting a 4 m pendulum by 0.2 m gives GM of", ["0.32 m", "0.16 m", "3.2 m", "0.64 m"], "A", "80/(5000 × 0.05).", "Result"],
        ["MEDIUM", "With KM = 7 m, KG is", ["6.68 m", "7.32 m", "0.32 m", "6.32 m"], "A", "7 − 0.32.", "Result"],
        ["HARD", "Removing 50 t at Kg 10 m afterwards gives a lightship KG of about", ["6.65 m", "6.68 m", "6.72 m", "6.40 m"], "A", "(33 400 − 500)/4950.", "Corrections"],
        ["HARD", "A pendulum 4 m long deflecting 0.2 m means tan θ is", ["0.05", "0.2", "20", "0.8"], "A", "0.2/4.", "Measurement"],
      ],
    },
    "Adding, removing and shifting weights": {
      lesson: [
        { id: "f", type: "formula", label: "Shifts of G", expression: "GG₁ = wd/Δ (weight moved);  new KG = (ΔKG ± wKg)/(Δ ± w);  list: tan θ = wd/(Δ GM)" },
        { id: "txt", type: "text", heading: "Principle", body: "G moves towards an added weight, away from a removed weight, and parallel to the movement of a weight already on board." },
      ],
      mcqs: [
        ["EASY", "Adding a weight moves G", ["towards the added weight", "away from it", "not at all", "to the keel always"], "A", "Moment balance.", "Principle"],
        ["EASY", "Moving a weight of w through d on a ship of displacement Δ moves G by", ["wd/Δ", "Δ/(wd)", "w/d", "wdΔ"], "A", "GG₁.", "Formula"],
        ["MEDIUM", "Δ = 10 000 t, KG 8 m; adding 500 t at Kg 2 m gives KG of about", ["7.71 m", "8.29 m", "7.50 m", "8 m"], "A", "81 000/10 500.", "Adding"],
        ["MEDIUM", "Shifting 100 t transversely by 10 m with GM 1 m gives a list of about", ["5.7°", "10°", "0.57°", "45°"], "A", "tan⁻¹ 0.1.", "List"],
        ["HARD", "Removing 200 t at Kg 12 m from Δ 10 000 t with KG 8 m gives KG of about", ["7.92 m", "8.08 m", "7.76 m", "8.16 m"], "A", "77 600/9800.", "Removing"],
        ["HARD", "Lifting 50 t vertically by 6 m on a 10 000 t ship raises G by", ["0.03 m", "0.3 m", "3 m", "0.003 m"], "A", "300/10 000.", "Shifting"],
      ],
    },
    "Free surface and suspended weights": {
      lesson: [
        { id: "fs", type: "formula", label: "Free-surface correction", expression: "FSC = ρ_tank i/Δ,  i = lb³/12;  n equal longitudinal subdivisions reduce it by n²" },
        { id: "susp", type: "text", heading: "Suspended weights", body: "A weight hanging from a derrick or crane acts at its point of suspension, so lifting raises G as if the weight were moved to the derrick head." },
      ],
      mcqs: [
        ["EASY", "Free surfaces in slack tanks", ["reduce effective GM", "increase GM", "have no effect", "only affect trim"], "A", "Virtual rise of G.", "Free surface"],
        ["EASY", "A suspended weight acts as if located at", ["its point of suspension", "its own centre of gravity", "the keel", "the waterline"], "A", "Free to swing.", "Suspended weights"],
        ["MEDIUM", "A 20 m × 10 m slack oil tank (ρ = 0.9) on a 10 000 t ship gives a free-surface correction of", ["0.15 m", "0.015 m", "1.5 m", "0.30 m"], "A", "0.9 × 1667/10 000.", "Free surface"],
        ["MEDIUM", "Adding a centreline bulkhead reduces that to", ["0.0375 m", "0.075 m", "0.15 m", "0.019 m"], "A", "÷ 2².", "Subdivision"],
        ["HARD", "Lifting 50 t from Kg 3 m with a derrick head at 20 m (Δ 10 000 t) raises G by", ["0.085 m", "0.1 m", "0.015 m", "0.85 m"], "A", "50 × 17/10 000.", "Suspended weights"],
        ["HARD", "Dividing a tank into three equal longitudinal compartments reduces the free-surface effect to", ["1/9", "1/3", "1/6", "2/3"], "A", "1/n².", "Subdivision"],
      ],
    },
    "Large-angle stability and GZ curves": {
      lesson: [
        { id: "gz", type: "formula", label: "Righting lever", expression: "GZ = KN − KG sin θ;  wall-sided: GZ = sin θ(GM + ½BM tan²θ);  angle of loll (GM < 0): tan θ = √(−2GM/BM)" },
        { id: "crit", type: "text", heading: "Curves and criteria", body: "The GZ curve shows maximum GZ, its angle, the range of stability and the angle of vanishing stability. IMO intact criteria include GM ≥ 0.15 m, GZ ≥ 0.2 m at 30° or more, and minimum areas under the curve. A list from loll must be corrected by lowering G, not by filling tanks on the high side." },
      ],
      mcqs: [
        ["EASY", "An angle of loll is caused by", ["a negative initial GM", "a transverse shift of cargo", "wind", "too much ballast low down"], "A", "Unstable upright.", "Loll"],
        ["EASY", "IMO intact stability requires an initial GM of at least", ["0.15 m", "1.5 m", "0.015 m", "15 m"], "A", "Criterion.", "Criteria"],
        ["MEDIUM", "Wall-sided with GM 0.5 m and BM 4 m, GZ at 20° is about", ["0.26 m", "0.17 m", "0.34 m", "0.5 m"], "A", "0.342(0.5 + 0.265).", "Wall-sided"],
        ["MEDIUM", "GM = −0.1 m and BM = 4 m give an angle of loll of about", ["12.6°", "5.7°", "20°", "1.4°"], "A", "tan⁻¹√0.05.", "Loll"],
        ["HARD", "KN = 4.2 m at 30° with KG = 7 m gives GZ of", ["0.7 m", "−2.8 m", "3.5 m", "1.2 m"], "A", "4.2 − 3.5.", "Cross curves"],
        ["HARD", "A ship lolling to one side should be corrected by", ["lowering G (e.g. filling low tanks, removing high weights)", "filling a high tank on the raised side first", "moving weight to the low side", "increasing speed"], "A", "Restore positive GM.", "Loll"],
      ],
    },
    "Dynamical stability": {
      lesson: [
        { id: "def", type: "formula", label: "Dynamical stability", expression: "work to heel to θ = Δ ∫₀^θ GZ dθ;  small angles: Δ·GM·θ²/2" },
        { id: "use", type: "text", heading: "Use", body: "Areas under the GZ curve measure a ship's ability to absorb energy from gusts and waves. Weather criteria compare these areas with the energy of a wind heeling lever (equal-area method)." },
      ],
      mcqs: [
        ["EASY", "Dynamical stability at an angle equals", ["Δ × area under the GZ curve to that angle", "GM × Δ", "GZ at that angle only", "the roll period"], "A", "Work done.", "Definition"],
        ["EASY", "Weather criteria compare", ["energy from wind heeling with areas under the GZ curve", "drafts", "speed and power", "tank volumes"], "A", "Equal areas.", "Criteria"],
        ["MEDIUM", "With GM = 1 m and linear GZ, the area to 0.3 rad is", ["0.045 m·rad", "0.09 m·rad", "0.3 m·rad", "0.015 m·rad"], "A", "½ × 1 × 0.09.", "Area"],
        ["MEDIUM", "For Δ = 10 000 t, that is a dynamical stability of", ["450 t·m·rad", "900 t·m·rad", "45 t·m·rad", "4500 t·m·rad"], "A", "10 000 × 0.045.", "Work"],
        ["HARD", "GZ of 0, 0.15, 0.32 and 0.50 m at 0°, 10°, 20° and 30° give an area to 30° of about", ["0.125 m·rad", "0.097 m·rad", "0.25 m·rad", "0.055 m·rad"], "A", "Simpson's second rule.", "Area"],
        ["HARD", "IMO requires an area to 30° of at least", ["0.055 m·rad", "0.55 m·rad", "0.0055 m·rad", "1 m·rad"], "A", "Intact criterion.", "Criteria"],
      ],
    },
    "Trim and longitudinal stability": {
      lesson: [
        { id: "mct", type: "formula", label: "Moment to change trim", expression: "MCT 1 cm = Δ·GM_L/(100L);  change of trim (cm) = trim moment/MCT" },
        { id: "split", type: "formula", label: "Draught changes", expression: "aft change = trim × (distance of LCF from forward perpendicular)/L;  forward change = trim − aft change" },
        { id: "note", type: "text", heading: "Notes", body: "GM_L is close to BM_L, which is far larger than transverse BM. A weight added at the LCF gives parallel sinkage with no trim change." },
      ],
      mcqs: [
        ["EASY", "MCT 1 cm is", ["the moment needed to change trim by 1 cm", "tonnes per centimetre immersion", "the roll period", "the fresh-water allowance"], "A", "Definition.", "MCT"],
        ["EASY", "A weight added exactly at the LCF causes", ["parallel sinkage without trim change", "trim by the head", "trim by the stern", "a list"], "A", "No trimming moment.", "LCF"],
        ["MEDIUM", "Δ = 10 000 t, GM_L = 150 m and L = 150 m give MCT of", ["100 t·m/cm", "10 t·m/cm", "1000 t·m/cm", "150 t·m/cm"], "A", "10 000 × 150/15 000.", "MCT"],
        ["MEDIUM", "Moving 200 t forward 30 m changes trim by", ["60 cm by the head", "6 cm", "600 cm", "30 cm by the stern"], "A", "6000/100.", "Trim"],
        ["HARD", "With the LCF 5 m aft of amidships, the aft draught changes by about", ["−28 cm", "−30 cm", "−32 cm", "+28 cm"], "A", "60 × 70/150.", "Draughts"],
        ["HARD", "Compared with transverse BM, BM_L is", ["much larger", "much smaller", "equal", "zero"], "A", "∝ L² vs B².", "Longitudinal stability"],
      ],
    },
    "Damage stability and floodable length": {
      lesson: [
        { id: "meth", type: "text", heading: "Methods", body: "Lost-buoyancy (constant displacement) and added-weight methods give the same final draught. Permeability μ is the fraction of a space that floods (cargo ≈ 0.6, machinery ≈ 0.85, accommodation ≈ 0.95). Floodable length curves show the longest compartment that can flood without sinking beyond the margin line; permissible length = floodable length × factor of subdivision. Modern rules use probabilistic damage stability (attained index A ≥ required R)." },
        { id: "f", type: "formula", label: "Parallel sinkage (lost buoyancy)", expression: "sinkage = μ·v/(A_WP − μ·a)  (v = lost volume below the waterline, a = lost waterplane area)" },
      ],
      mcqs: [
        ["EASY", "Permeability is", ["the fraction of a space that can fill with water", "the hull's porosity", "the steel thickness", "the cargo density"], "A", "Definition.", "Permeability"],
        ["EASY", "Probabilistic damage stability requires", ["the attained index A to be at least the required index R", "zero flooding", "a single compartment standard only", "GM = 0"], "A", "SOLAS approach.", "Rules"],
        ["MEDIUM", "A 100 × 20 × 5 m box with an empty 10 m midship compartment bilged sinks by about", ["0.56 m", "0.5 m", "1 m", "0.28 m"], "A", "1000/1800.", "Sinkage"],
        ["MEDIUM", "With permeability 0.85, it sinks by about", ["0.46 m", "0.56 m", "0.43 m", "0.85 m"], "A", "850/1830.", "Sinkage"],
        ["HARD", "A floodable length of 20 m with factor of subdivision 0.5 permits a compartment of", ["10 m", "20 m", "40 m", "5 m"], "A", "20 × 0.5.", "Subdivision"],
        ["HARD", "The lost-buoyancy method treats the ship's displacement as", ["unchanged", "increased by the flood water", "zero", "halved"], "A", "Constant displacement.", "Methods"],
      ],
    },
    "Grounding and docking stability": {
      lesson: [
        { id: "txt", type: "text", heading: "Upthrust at the keel", body: "When a ship touches the blocks or ground, the upthrust P at the keel acts like removing weight at the keel and reduces effective GM. The critical instant is just before the ship sits on the blocks along its whole length, when P is greatest before full support." },
        { id: "f", type: "formula", label: "Relations", expression: "P = MCT × trim (cm)/distance of contact from LCF;  loss of GM = P·KM/Δ (or P·KG/(Δ − P))" },
      ],
      mcqs: [
        ["EASY", "Upthrust from docking blocks", ["reduces effective GM", "increases GM", "has no effect", "only changes trim"], "A", "Like removing weight at the keel.", "Effect"],
        ["EASY", "The critical instant in docking is", ["just before the ship sits fully on the blocks", "when entering the dock", "after pumping out", "at full flotation"], "A", "Maximum P with least stability.", "Critical instant"],
        ["MEDIUM", "Δ = 5000 t, 100 cm stern trim, MCT 80 t·m/cm and contact 50 m from the LCF give P of", ["160 t", "80 t", "400 t", "16 t"], "A", "80 × 100/50.", "Upthrust"],
        ["MEDIUM", "With KM = 7 m, the loss of GM is about", ["0.22 m", "0.11 m", "1.12 m", "0.05 m"], "A", "160 × 7/5000.", "Loss of GM"],
        ["HARD", "If GM was 0.5 m, the effective GM becomes about", ["0.28 m", "0.72 m", "0.5 m", "0.06 m"], "A", "0.5 − 0.224.", "Loss of GM"],
        ["HARD", "Using the KG method with KG = 6.5 m, the loss is about", ["0.21 m", "0.22 m", "0.32 m", "0.13 m"], "A", "1040/4840.", "Loss of GM"],
      ],
    },
  },
};
