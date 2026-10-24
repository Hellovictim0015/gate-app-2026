// AG · Soil and Water Conservation, and Irrigation and Drainage Engineering topics not shared with other branches:
// lessons and practice MCQs (original content). Keyed by subject, then topic, exactly as in
// db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const AG_WATER: Record<string, Record<string, TopicContent>> = {
  Hydrology: {
    "Runoff estimation": {
      lesson: [
        { id: "rat", type: "formula", label: "Rational method (small catchments)", expression: "Q = CiA/360  (Q in m³/s, i in mm/h, A in ha)" },
        { id: "scs", type: "formula", label: "SCS curve number", expression: "S = 25 400/CN − 254 mm;  Q = (P − 0.2S)²/(P + 0.8S) for P > 0.2S" },
        { id: "tc", type: "formula", label: "Time of concentration (Kirpich)", expression: "t_c = 0.0195 L^0.77 S^(−0.385) min  (L in m, S in m/m)" },
      ],
      mcqs: [
        ["EASY", "The rational method suits", ["small catchments", "continental river basins", "groundwater recharge", "evaporation"], "A", "Uniform rainfall assumption.", "Rational"],
        ["EASY", "A higher curve number means", ["more runoff", "less runoff", "no runoff", "more infiltration"], "A", "Less retention.", "SCS"],
        ["MEDIUM", "C = 0.4, i = 50 mm/h and A = 20 ha give a peak runoff of about", ["1.11 m³/s", "11.1 m³/s", "0.11 m³/s", "400 m³/s"], "A", "0.4 × 50 × 20/360.", "Rational"],
        ["MEDIUM", "CN = 80 gives a retention S of", ["63.5 mm", "25.4 mm", "80 mm", "317 mm"], "A", "25 400/80 − 254.", "SCS"],
        ["HARD", "With P = 100 mm, the runoff depth is about", ["50.5 mm", "87 mm", "36 mm", "100 mm"], "A", "(100 − 12.7)²/150.8.", "SCS"],
        ["HARD", "A 1000 m flow path at 1% slope has a Kirpich t_c of about", ["23 min", "2.3 min", "230 min", "60 min"], "A", "0.0195 × 204 × 5.89.", "Time of concentration"],
      ],
    },
    "Drought and its classification": {
      lesson: [
        { id: "types", type: "table", caption: "Drought types", headers: ["Type", "Indicator"], rows: [["Meteorological", "Rainfall deficit (moderate 26–50%, severe > 50% below normal)"], ["Hydrological", "Low streamflow, reservoir and groundwater levels"], ["Agricultural", "Soil moisture too low for crops"], ["Socio-economic", "Water demand exceeds supply"]] },
        { id: "idx", type: "formula", label: "Indices", expression: "SPI ≈ (P − P̄)/σ (−1.5 to −2: severely dry);  aridity index = P/PET (0.2–0.5: semi-arid)" },
      ],
      mcqs: [
        ["EASY", "Agricultural drought refers to", ["soil moisture too low for crops", "low reservoir levels only", "high rainfall", "floods"], "A", "Crop stress.", "Types"],
        ["EASY", "Meteorological drought is defined by", ["rainfall deficit", "soil salinity", "crop prices", "groundwater quality"], "A", "Rainfall below normal.", "Types"],
        ["MEDIUM", "Normal 800 mm and actual 520 mm is a deficit of", ["35%", "65%", "28%", "54%"], "A", "280/800.", "Deficit"],
        ["MEDIUM", "That deficit is classed as", ["moderate drought", "severe drought", "no drought", "flood"], "A", "26–50%.", "Classification"],
        ["HARD", "With mean 800 mm and σ = 150 mm, an SPI-type index for 520 mm is about", ["−1.87 (severely dry)", "−0.35", "+1.87", "−3"], "A", "−280/150.", "SPI"],
        ["HARD", "P = 400 mm and PET = 1600 mm give an aridity index of", ["0.25 (semi-arid)", "4 (humid)", "0.05 (hyper-arid)", "1 (humid)"], "A", "400/1600.", "Aridity"],
      ],
    },
  },

  Surveying: {
    "Chain and plane table surveying": {
      lesson: [
        { id: "chain", type: "text", heading: "Chain surveying", body: "Lines are ranged and chained (20 m or 30 m metric chains) with offsets to features; chain triangulation uses well-conditioned triangles (no angle below about 30°)." },
        { id: "pt", type: "text", heading: "Plane table surveying", body: "The map is plotted in the field by radiation, intersection, traversing and resection. Resection locates the table's own position from known points (the two-point and three-point problems)." },
        { id: "f", type: "formula", label: "Incorrect chain length", expression: "true length = measured × L′/L;  true area = measured × (L′/L)²" },
      ],
      mcqs: [
        ["EASY", "Locating the plane table station from known points is", ["resection", "radiation", "intersection", "levelling"], "A", "Back-sighting.", "Plane table"],
        ["EASY", "Chain triangulation should use triangles that are", ["well-conditioned (no very small angles)", "very obtuse", "very thin", "degenerate"], "A", "Accuracy.", "Chain surveying"],
        ["MEDIUM", "500 m measured with a 20 m chain that is 0.05 m too long is actually", ["501.25 m", "498.75 m", "500.05 m", "525 m"], "A", "500 × 20.05/20.", "Chain error"],
        ["MEDIUM", "An area of 10 000 m² measured with it is actually about", ["10 050 m²", "10 025 m²", "9950 m²", "10 000 m²"], "A", "× (20.05/20)².", "Chain error"],
        ["HARD", "The three-point problem in plane tabling is a case of", ["resection", "radiation", "traversing", "intersection only"], "A", "Three known points.", "Plane table"],
        ["HARD", "A chain that is too long makes measured distances", ["too small", "too large", "correct", "zero"], "A", "Fewer chain lengths counted.", "Chain error"],
      ],
    },
    "Computation of areas and volumes": {
      lesson: [
        { id: "area", type: "formula", label: "Areas from offsets", expression: "trapezoidal: d[(o₁ + o_n)/2 + Σo];  Simpson: (d/3)[o₁ + o_n + 4Σo_even + 2Σo_odd] (odd number of offsets)" },
        { id: "vol", type: "formula", label: "Earthwork volumes", expression: "end-area: V = L(A₁ + A₂)/2;  prismoidal: V = (L/6)(A₁ + 4A_m + A₂)" },
        { id: "note", type: "text", heading: "Notes", body: "The end-area method usually overestimates; the prismoidal formula is exact for prismoids. Spot heights on grids give borrow-pit volumes; contours give reservoir volumes." },
      ],
      mcqs: [
        ["EASY", "Simpson's rule for areas needs", ["an odd number of offsets", "an even number of offsets", "unequal spacing", "only two offsets"], "A", "Pairs of strips.", "Areas"],
        ["EASY", "The more accurate earthwork formula is usually the", ["prismoidal formula", "end-area formula", "rule of thumb", "trapezoidal width"], "A", "Uses mid-section.", "Volumes"],
        ["MEDIUM", "Offsets 0, 4, 6, 5, 3 m at 10 m intervals give (Simpson) about", ["170 m²", "165 m²", "180 m²", "150 m²"], "A", "(10/3) × 51.", "Areas"],
        ["MEDIUM", "The trapezoidal rule gives", ["165 m²", "170 m²", "180 m²", "150 m²"], "A", "10 × (1.5 + 15).", "Areas"],
        ["HARD", "End sections 20 and 44 m² with mid-section 30 m² over 20 m give a prismoidal volume of about", ["613 m³", "640 m³", "600 m³", "680 m³"], "A", "(20/6)(20 + 120 + 44).", "Volumes"],
        ["HARD", "The end-area method for the same case gives", ["640 m³", "613 m³", "600 m³", "320 m³"], "A", "20 × 32.", "Volumes"],
      ],
    },
  },

  "Soil and Water Erosion": {
    "Mechanics of water and wind erosion": {
      lesson: [
        { id: "water", type: "text", heading: "Water erosion", body: "Raindrop splash detaches soil; then sheet, rill (small channels removable by tillage), gully (too deep for normal tillage) and stream-bank erosion. Rainfall erosivity, soil erodibility, slope, cover and practices control it." },
        { id: "wind", type: "text", heading: "Wind erosion", body: "Saltation (bouncing grains, about 50–75% of movement), suspension (fine dust) and surface creep. Transport rises steeply with wind speed (≈ v³) above a threshold." },
        { id: "ke", type: "formula", label: "Rainfall kinetic energy (Wischmeier)", expression: "KE = 11.87 + 8.73 log₁₀ I  (J/m² per mm, I in mm/h)" },
      ],
      mcqs: [
        ["EASY", "Soil detachment by falling raindrops is", ["splash erosion", "gully erosion", "creep", "suspension"], "A", "Impact.", "Water erosion"],
        ["EASY", "The main mode of soil movement in wind erosion is", ["saltation", "suspension", "creep", "solution"], "A", "Bouncing grains.", "Wind erosion"],
        ["MEDIUM", "Rain at 50 mm/h has a kinetic energy of about", ["26.7 J/m² per mm", "11.9", "50", "100"], "A", "11.87 + 8.73 × 1.699.", "Erosivity"],
        ["MEDIUM", "30 mm of such rain delivers about", ["800 J/m²", "80 J/m²", "27 J/m²", "8000 J/m²"], "A", "30 × 26.7.", "Erosivity"],
        ["HARD", "If wind transport ∝ v³, doubling wind speed multiplies it by", ["8", "2", "4", "16"], "A", "Cube law.", "Wind erosion"],
        ["HARD", "Unlike rills, gullies", ["cannot be removed by normal tillage", "are smaller", "only occur in sand", "form by wind"], "A", "Size distinction.", "Water erosion"],
      ],
    },
    "Soil loss estimation": {
      lesson: [
        { id: "usle", type: "formula", label: "Universal Soil Loss Equation", expression: "A = R K LS C P  (t/ha/yr)" },
        { id: "fac", type: "table", caption: "Factors", headers: ["Factor", "Meaning"], rows: [["R", "Rainfall erosivity (EI₃₀)"], ["K", "Soil erodibility"], ["LS", "Slope length and steepness"], ["C", "Cover and management"], ["P", "Support practice (contouring, strip cropping, terracing)"]] },
        { id: "tol", type: "text", heading: "Tolerance", body: "Soil loss tolerance is often taken as about 11.2 t/ha/yr; conservation plans choose C and P to meet it. MUSLE replaces R with a runoff term for single storms." },
      ],
      mcqs: [
        ["EASY", "In the USLE, the C factor represents", ["cover and management", "soil erodibility", "rainfall", "slope"], "A", "Crop cover.", "Factors"],
        ["EASY", "Rainfall erosivity R is based on", ["the EI₃₀ index", "soil pH", "crop yield", "wind speed"], "A", "Energy × 30-min intensity.", "Factors"],
        ["MEDIUM", "R = 5000, K = 0.03, LS = 1.5, C = 0.4 and P = 0.5 give a soil loss of", ["45 t/ha/yr", "4.5 t/ha/yr", "450 t/ha/yr", "90 t/ha/yr"], "A", "Product.", "USLE"],
        ["MEDIUM", "With C reduced to 0.1, the loss becomes about", ["11.25 t/ha/yr", "45 t/ha/yr", "22.5 t/ha/yr", "4.5 t/ha/yr"], "A", "Quarter.", "USLE"],
        ["HARD", "To meet 11.2 t/ha/yr with RK·LS = 225, the product CP must be at most about", ["0.05", "0.2", "0.5", "0.01"], "A", "11.2/225.", "Planning"],
        ["HARD", "Contour farming mainly lowers the", ["P factor", "K factor", "R factor", "LS factor only"], "A", "Support practice.", "Factors"],
      ],
    },
    "Terraces, bunds and vegetative waterways": {
      lesson: [
        { id: "bund", type: "formula", label: "Contour bunds", expression: "vertical interval VI = 0.3(S/3 + 2) m (S in %);  horizontal interval = 100VI/S" },
        { id: "terr", type: "text", heading: "Terraces", body: "Graded bunds drain excess water slowly along a gentle grade; bench terraces turn steep slopes into level steps (width ≈ 100VI/S, less the riser). Vegetated waterways carry runoff safely at non-erosive velocity (about 1–2 m/s)." },
        { id: "man", type: "formula", label: "Waterway design", expression: "A = Q/v;  Manning v = (1/n)R^(2/3)S^(1/2)" },
      ],
      mcqs: [
        ["EASY", "Contour bunds are built", ["along the contours", "straight downslope", "randomly", "across rivers"], "A", "Hold water on slope.", "Bunds"],
        ["EASY", "Vegetated waterways", ["carry runoff safely at non-erosive velocity", "store water permanently", "drain groundwater", "irrigate crops"], "A", "Grass-lined channels.", "Waterways"],
        ["MEDIUM", "On a 6% slope, the contour bund vertical interval is", ["1.2 m", "0.6 m", "1.8 m", "2.4 m"], "A", "0.3(2 + 2).", "Bunds"],
        ["MEDIUM", "The horizontal interval is then", ["20 m", "12 m", "50 m", "6 m"], "A", "100 × 1.2/6.", "Bunds"],
        ["HARD", "Carrying 1 m³/s at 1.5 m/s needs a waterway area of about", ["0.67 m²", "1.5 m²", "0.15 m²", "6.7 m²"], "A", "1/1.5.", "Waterways"],
        ["HARD", "n = 0.04, R = 0.3 m and S = 0.01 give a Manning velocity of about", ["1.12 m/s", "2.2 m/s", "0.56 m/s", "11 m/s"], "A", "25 × 0.448 × 0.1.", "Waterways"],
      ],
    },
    "Gully control structures and spillways": {
      lesson: [
        { id: "types", type: "table", caption: "Structures", headers: ["Structure", "Use"], rows: [["Brushwood and loose-rock check dams", "Temporary, small gullies"], ["Drop spillway", "Permanent, drops up to about 3 m"], ["Drop-inlet (pipe) spillway", "Where temporary storage is wanted"], ["Chute spillway", "Larger drops (over about 3 m)"]] },
        { id: "f", type: "formula", label: "Design relations", expression: "weir: Q = 1.84LH^1.5 (m³/s, m);  check-dam spacing = dam height/(gully slope − stabilised slope)" },
      ],
      mcqs: [
        ["EASY", "Brushwood check dams are", ["temporary gully control structures", "permanent concrete spillways", "irrigation canals", "wells"], "A", "Low cost.", "Types"],
        ["EASY", "For large drops (over about 3 m), the usual structure is a", ["chute spillway", "drop spillway", "brushwood dam", "contour bund"], "A", "Inclined channel.", "Types"],
        ["MEDIUM", "A 3 m weir with 0.5 m head discharges about", ["1.95 m³/s", "0.98 m³/s", "3.9 m³/s", "1.84 m³/s"], "A", "1.84 × 3 × 0.354.", "Weir"],
        ["MEDIUM", "1 m high check dams in a 5% gully stabilising at 1% should be spaced about", ["25 m", "20 m", "100 m", "5 m"], "A", "1/0.04.", "Spacing"],
        ["HARD", "Passing 4 m³/s with 0.5 m head needs a crest length of about", ["6.2 m", "3 m", "12 m", "2 m"], "A", "4/(1.84 × 0.354).", "Weir"],
        ["HARD", "A drop-inlet spillway conveys water through", ["a pipe conduit", "an open chute", "brushwood", "a contour bund"], "A", "Inlet riser and pipe.", "Types"],
      ],
    },
  },

  "Watershed Management": {
    "Watershed characterisation and land capability classification": {
      lesson: [
        { id: "morph", type: "formula", label: "Morphometric parameters", expression: "form factor R_f = A/L_b²;  circularity R_c = 4πA/P²;  drainage density D_d = ΣL/A;  bifurcation ratio R_b = N_u/N_(u+1)" },
        { id: "lcc", type: "text", heading: "Land capability classes", body: "Eight classes: I–IV are suitable for cultivation with increasing limitations; V–VIII suit pasture, forestry or wildlife only. Stream order is usually by Strahler's method." },
      ],
      mcqs: [
        ["EASY", "Land capability classes suitable for cultivation are", ["I to IV", "V to VIII", "only VIII", "only I"], "A", "Arable classes.", "LCC"],
        ["EASY", "Stream ordering in watersheds commonly follows", ["Strahler's method", "Darcy's law", "Manning's method", "Horton infiltration"], "A", "Ordering system.", "Morphometry"],
        ["MEDIUM", "A = 50 km² and basin length 10 km give a form factor of", ["0.5", "5", "2", "0.2"], "A", "50/100.", "Morphometry"],
        ["MEDIUM", "125 km of streams in 50 km² is a drainage density of", ["2.5 km/km²", "0.4 km/km²", "6250", "25 km/km²"], "A", "125/50.", "Morphometry"],
        ["HARD", "A 30 km perimeter gives a circularity ratio of about", ["0.70", "0.35", "1.4", "0.17"], "A", "4π × 50/900.", "Morphometry"],
        ["HARD", "30 first-order and 8 second-order streams give a bifurcation ratio of", ["3.75", "0.27", "38", "22"], "A", "30/8.", "Morphometry"],
      ],
    },
    "Water budgeting, rainwater harvesting and farm ponds": {
      lesson: [
        { id: "wb", type: "formula", label: "Water budget", expression: "P = ET + R + ΔS + D (deep percolation)" },
        { id: "rwh", type: "formula", label: "Harvestable water", expression: "V = C × P × A" },
        { id: "txt", type: "text", heading: "Structures", body: "Rooftop harvesting, check dams, percolation tanks and farm ponds store runoff for irrigation and recharge; seepage and evaporation losses must be allowed for." },
      ],
      mcqs: [
        ["EASY", "A watershed water budget balances precipitation against", ["ET, runoff, storage change and deep percolation", "only runoff", "only evaporation", "crop yield"], "A", "Mass balance.", "Water budget"],
        ["EASY", "A farm pond mainly", ["stores runoff for later use", "drains fields", "pumps groundwater", "reduces rainfall"], "A", "On-farm storage.", "Structures"],
        ["MEDIUM", "A 200 m² roof with 800 mm of rain and C = 0.8 yields", ["128 m³", "160 m³", "12.8 m³", "640 m³"], "A", "0.8 × 0.8 × 200.", "Harvesting"],
        ["MEDIUM", "A 2 ha catchment with 600 mm of rain and C = 0.3 yields", ["3600 m³", "12 000 m³", "360 m³", "1800 m³"], "A", "0.3 × 0.6 × 20 000.", "Harvesting"],
        ["HARD", "P = 900, ET = 550 and runoff = 200 mm leave for storage change plus percolation", ["150 mm", "350 mm", "700 mm", "0"], "A", "900 − 750.", "Water budget"],
        ["HARD", "Evaporation of 5 mm/day from a 900 m² pond over 100 days removes", ["450 m³", "45 m³", "4500 m³", "90 m³"], "A", "0.005 × 900 × 100.", "Losses"],
      ],
    },
  },

  "Soil-Water-Plant Relationship": {
    "Crop water requirement and evapotranspiration": {
      lesson: [
        { id: "et", type: "formula", label: "Crop evapotranspiration", expression: "ET_c = K_c × ET₀ (FAO Penman–Monteith ET₀);  NIR = ET_c − P_e;  GIR = NIR/η" },
        { id: "bc", type: "formula", label: "Blaney–Criddle (simple temperature method)", expression: "u = kp(0.46T + 8.13) mm/day" },
        { id: "txt", type: "text", heading: "Consumptive use", body: "Consumptive use is evapotranspiration plus water built into plant tissue. K_c varies through initial, development, mid-season and late stages." },
      ],
      mcqs: [
        ["EASY", "Crop evapotranspiration equals", ["K_c × ET₀", "ET₀/K_c", "rainfall", "irrigation depth"], "A", "Crop coefficient.", "ET"],
        ["EASY", "The standard method for reference ET is", ["FAO Penman–Monteith", "Darcy", "USLE", "Hooghoudt"], "A", "FAO-56.", "ET"],
        ["MEDIUM", "ET₀ = 5 mm/day and K_c = 1.1 give ET_c of", ["5.5 mm/day", "4.5 mm/day", "6.1 mm/day", "1.1 mm/day"], "A", "Product.", "ET"],
        ["MEDIUM", "Over 30 days with 40 mm effective rain, the net irrigation requirement is", ["125 mm", "165 mm", "205 mm", "40 mm"], "A", "165 − 40.", "Requirement"],
        ["HARD", "At 60% efficiency, the gross requirement is about", ["208 mm", "125 mm", "75 mm", "300 mm"], "A", "125/0.6.", "Requirement"],
        ["HARD", "Blaney–Criddle with k = 0.8, p = 0.27 and T = 30 °C gives about", ["4.7 mm/day", "8 mm/day", "2.4 mm/day", "21 mm/day"], "A", "0.216 × 21.93.", "Blaney–Criddle"],
      ],
    },
    "Soil moisture and infiltration measurement": {
      lesson: [
        { id: "sm", type: "formula", label: "Soil moisture", expression: "θ_w = (W_wet − W_dry)/W_dry;  θ_v = θ_w ρ_b/ρ_w;  depth of water = θ_v × D;  available water = (FC − PWP) × D" },
        { id: "inst", type: "text", heading: "Instruments", body: "Gravimetric sampling, tensiometers (soil suction), neutron probes, TDR and capacitance sensors measure moisture; double-ring infiltrometers measure infiltration." },
        { id: "inf", type: "formula", label: "Infiltration models", expression: "Kostiakov: I = at^b;  Horton: f = f_c + (f₀ − f_c)e^(−kt)" },
      ],
      mcqs: [
        ["EASY", "A tensiometer measures", ["soil water suction", "soil temperature", "salinity", "rainfall"], "A", "Matric potential.", "Instruments"],
        ["EASY", "Infiltration rates in the field are measured with a", ["double-ring infiltrometer", "rain gauge", "anemometer", "current meter"], "A", "Buffer ring.", "Infiltration"],
        ["MEDIUM", "Wet mass 150 g, dry 125 g and bulk density 1.4 g/cm³ give θ_v of", ["28%", "20%", "17%", "35%"], "A", "0.2 × 1.4.", "Moisture"],
        ["MEDIUM", "In a 0.6 m root zone, that moisture is a water depth of", ["168 mm", "120 mm", "280 mm", "84 mm"], "A", "0.28 × 600.", "Moisture"],
        ["HARD", "Kostiakov with a = 5 cm and b = 0.5 gives cumulative infiltration after 4 h of", ["10 cm", "20 cm", "5 cm", "2.5 cm"], "A", "5 × 4^0.5.", "Infiltration"],
        ["HARD", "Horton with f₀ = 60, f_c = 10 mm/h and k = 2 h⁻¹ gives, after 1 h, about", ["16.8 mm/h", "10 mm/h", "60 mm/h", "37 mm/h"], "A", "10 + 50e⁻².", "Infiltration"],
      ],
    },
  },

  "Irrigation Methods": {
    "Underground pipeline design": {
      lesson: [
        { id: "hw", type: "formula", label: "Hazen–Williams (SI)", expression: "h_f = 10.67 L Q^1.852/(C^1.852 D^4.87)" },
        { id: "txt", type: "text", heading: "Design", body: "Size pipes for an economic velocity of about 1–1.5 m/s; fit air-release valves at high points and pressure-relief valves; PVC and HDPE are common. Pump power = ρgQH/η." },
      ],
      mcqs: [
        ["EASY", "The Hazen–Williams C coefficient describes", ["pipe smoothness", "flow rate", "pressure", "temperature"], "A", "Roughness.", "Hazen–Williams"],
        ["EASY", "Air-release valves are placed", ["at high points of the pipeline", "at the pump suction only", "at the lowest point", "nowhere"], "A", "Trapped air.", "Design"],
        ["MEDIUM", "20 L/s at about 1.2 m/s needs a pipe of about", ["150 mm", "50 mm", "300 mm", "100 mm"], "A", "√(4Q/πv) = 0.146 m.", "Sizing"],
        ["MEDIUM", "500 m of 150 mm pipe (C = 140) at 20 L/s loses about", ["4.1 m", "0.41 m", "41 m", "1.4 m"], "A", "Hazen–Williams.", "Friction"],
        ["HARD", "Lifting 20 L/s through 20 m plus that loss at 70% efficiency needs about", ["6.8 kW", "5.6 kW", "68 kW", "3.4 kW"], "A", "9810 × 0.02 × 24.1/0.7.", "Pumping"],
        ["HARD", "Doubling the flow (same pipe) increases friction loss by about", ["3.6×", "2×", "4×", "1.85×"], "A", "2^1.852.", "Friction"],
      ],
    },
    "Irrigation scheduling": {
      lesson: [
        { id: "mad", type: "formula", label: "When and how much", expression: "depth = AW × MAD;  interval = depth/ET_c;  gross depth = net/η" },
        { id: "cpe", type: "text", heading: "Climatological approach", body: "The IW/CPE method irrigates a fixed depth IW whenever cumulative pan evaporation reaches IW/ratio. Critical growth stages (e.g. flowering) should never be stressed." },
      ],
      mcqs: [
        ["EASY", "MAD in irrigation scheduling means", ["management allowed depletion of available water", "maximum applied depth", "mean annual drainage", "minimum air dryness"], "A", "Trigger level.", "Scheduling"],
        ["EASY", "Irrigation must not be missed at", ["critical growth stages", "harvest only", "sowing only", "night"], "A", "Yield-sensitive stages.", "Scheduling"],
        ["MEDIUM", "Available water 160 mm with 50% MAD gives an irrigation depth of", ["80 mm", "160 mm", "40 mm", "320 mm"], "A", "160 × 0.5.", "Depth"],
        ["MEDIUM", "At ET_c = 5 mm/day, the interval is", ["16 days", "32 days", "8 days", "5 days"], "A", "80/5.", "Interval"],
        ["HARD", "IW/CPE = 0.8 with 60 mm irrigations means irrigating at cumulative pan evaporation of", ["75 mm", "48 mm", "60 mm", "80 mm"], "A", "60/0.8.", "IW/CPE"],
        ["HARD", "Applying 80 mm net at 70% efficiency needs a gross depth of about", ["114 mm", "56 mm", "80 mm", "150 mm"], "A", "80/0.7.", "Depth"],
      ],
    },
    "Surface irrigation design": {
      lesson: [
        { id: "types", type: "text", heading: "Methods", body: "Basin (level, closed), border strip (sloping, between dikes) and furrow irrigation. Advance and recession curves fix how long each point is wetted (intake opportunity time)." },
        { id: "f", type: "formula", label: "Design relations", expression: "time = depth × area/Q;  maximum non-erosive furrow stream ≈ 0.6/S L/s (S in %)" },
      ],
      mcqs: [
        ["EASY", "Basin irrigation uses", ["level, enclosed plots", "steep slopes", "pipes under pressure", "sprinklers"], "A", "Ponded water.", "Methods"],
        ["EASY", "Furrow irrigation suits", ["row crops", "rice paddies only", "lawns", "orchards only by drip"], "A", "Water between rows.", "Methods"],
        ["MEDIUM", "A 0.1 ha basin given 75 mm at 25 L/s takes", ["50 min", "30 min", "5 min", "75 min"], "A", "75 m³/0.025 m³/s.", "Time"],
        ["MEDIUM", "The maximum non-erosive stream in a 0.5% furrow is about", ["1.2 L/s", "0.3 L/s", "6 L/s", "0.12 L/s"], "A", "0.6/0.5.", "Furrows"],
        ["HARD", "A 10 m wide border needing 3 L/s per metre width takes", ["30 L/s", "3 L/s", "300 L/s", "13 L/s"], "A", "3 × 10.", "Borders"],
        ["HARD", "Intake opportunity time comes from", ["the gap between advance and recession curves", "pump curves", "crop coefficient", "pan evaporation"], "A", "Wetting duration.", "Design"],
      ],
    },
    "Sprinkler irrigation": {
      lesson: [
        { id: "types", type: "text", heading: "Systems", body: "Portable, semi-permanent, solid-set and mechanised (centre-pivot, linear-move) systems. Wind distorts patterns; spacing and pressure control uniformity." },
        { id: "f", type: "formula", label: "Relations", expression: "nozzle q = C_d a√(2gh);  application rate = q/(S_l S_m);  CU = 100[1 − Σ|x − x̄|/(n x̄)]" },
      ],
      mcqs: [
        ["EASY", "A centre-pivot is a", ["mechanised sprinkler system", "drip emitter", "surface basin", "drain"], "A", "Rotating lateral.", "Systems"],
        ["EASY", "Christiansen's coefficient measures", ["uniformity of application", "pump efficiency", "soil salinity", "crop yield"], "A", "Uniformity.", "Uniformity"],
        ["MEDIUM", "0.5 L/s sprinklers at 12 m × 12 m apply", ["12.5 mm/h", "25 mm/h", "6 mm/h", "1.25 mm/h"], "A", "1800 L/h ÷ 144 m².", "Application rate"],
        ["MEDIUM", "A 5 mm nozzle at 30 m head (C_d 0.95) discharges about", ["0.45 L/s", "4.5 L/s", "0.045 L/s", "1 L/s"], "A", "0.95 × 1.96e-5 × 24.3.", "Nozzles"],
        ["HARD", "Catch depths 10, 12, 8 and 10 mm give a CU of", ["90%", "80%", "95%", "100%"], "A", "1 − 4/40.", "Uniformity"],
        ["HARD", "Applying 50 mm at 12.5 mm/h takes", ["4 h", "2 h", "6 h", "0.25 h"], "A", "50/12.5.", "Scheduling"],
      ],
    },
    "Drip irrigation": {
      lesson: [
        { id: "parts", type: "text", heading: "System", body: "Filters (screen, disc, sand media), main and sub-main lines, laterals and emitters, with fertigation equipment. Emitter discharge q = kh^x: x ≈ 0 for pressure-compensating, 0.5 for turbulent-flow emitters." },
        { id: "f", type: "formula", label: "Plant water requirement", expression: "V (L/day) = ET₀ × K_c × plant area × canopy (wetted) factor;  emission uniformity EU = 100 q_min/q_avg" },
      ],
      mcqs: [
        ["EASY", "Pressure-compensating emitters have an exponent x of about", ["0", "0.5", "1", "2"], "A", "Discharge independent of head.", "Emitters"],
        ["EASY", "Filters in drip systems prevent", ["emitter clogging", "evaporation", "salinity", "wind drift"], "A", "Small orifices.", "System"],
        ["MEDIUM", "ET₀ 6 mm/day, K_c 0.8, 3 m × 3 m spacing and canopy factor 0.6 need per plant about", ["26 L/day", "43 L/day", "9 L/day", "54 L/day"], "A", "6 × 0.8 × 9 × 0.6.", "Requirement"],
        ["MEDIUM", "Four 4 L/h emitters deliver that in about", ["1.6 h", "6.5 h", "0.4 h", "3.2 h"], "A", "25.9/16.", "Run time"],
        ["HARD", "A turbulent emitter (x = 0.5) going from 10 to 12 m head increases flow by about", ["9.5%", "20%", "0%", "44%"], "A", "1.2^0.5.", "Emitters"],
        ["HARD", "Emission uniformity is defined from", ["minimum and average emitter discharge", "pump efficiency", "soil infiltration", "pan evaporation"], "A", "q_min/q_avg.", "Uniformity"],
      ],
    },
    "Irrigation efficiencies": {
      lesson: [
        { id: "def", type: "formula", label: "Efficiencies", expression: "conveyance η_c = delivered/diverted;  application η_a = stored in root zone/delivered;  overall = η_c η_a" },
        { id: "typ", type: "text", heading: "Typical values", body: "Surface methods about 40–60%, sprinklers 70–80%, drip about 90%. Losses are seepage, runoff and deep percolation." },
      ],
      mcqs: [
        ["EASY", "Application efficiency is", ["water stored in the root zone divided by water delivered", "pump output/input", "rain/irrigation", "drainage/irrigation"], "A", "Definition.", "Efficiencies"],
        ["EASY", "The irrigation method with highest typical application efficiency is", ["drip", "flooding", "furrow", "border"], "A", "Targeted.", "Efficiencies"],
        ["MEDIUM", "100 units diverted, 80 delivered: conveyance efficiency is", ["0.8", "0.6", "0.75", "1.25"], "A", "80/100.", "Efficiencies"],
        ["MEDIUM", "If 60 of the 80 are stored, overall efficiency is", ["0.6", "0.75", "0.8", "0.48"], "A", "0.8 × 0.75.", "Efficiencies"],
        ["HARD", "A 500 mm net requirement at 90% efficiency needs gross about", ["556 mm", "450 mm", "1000 mm", "500 mm"], "A", "500/0.9.", "Savings"],
        ["HARD", "Switching from 50% to 90% efficiency for that crop saves about", ["44% of gross water", "40%", "56%", "90%"], "A", "(1000 − 556)/1000.", "Savings"],
      ],
    },
  },

  "Agricultural Drainage": {
    "Drainage coefficient and surface drainage": {
      lesson: [
        { id: "dc", type: "formula", label: "Drainage coefficient", expression: "DC = depth removed in 24 h;  Q = DC × A/86 400" },
        { id: "sd", type: "text", heading: "Surface drainage", body: "Open ditches, bedding, land grading and smoothing remove ponded water; ditches are sized with Manning's equation." },
      ],
      mcqs: [
        ["EASY", "The drainage coefficient is", ["the depth of water to remove in 24 hours", "the drain slope", "the soil permeability", "the pipe roughness"], "A", "Design rate.", "Drainage coefficient"],
        ["EASY", "Land smoothing helps", ["surface drainage", "deep percolation", "salinity build-up", "evaporation"], "A", "Removes depressions.", "Surface drainage"],
        ["MEDIUM", "DC = 25 mm/day over 100 ha needs a drain capacity of about", ["0.29 m³/s", "2.9 m³/s", "0.029 m³/s", "25 m³/s"], "A", "25 000 m³/86 400 s.", "Capacity"],
        ["MEDIUM", "At 50 mm/day it is about", ["0.58 m³/s", "0.29 m³/s", "5.8 m³/s", "1.16 m³/s"], "A", "Double.", "Capacity"],
        ["HARD", "A ditch with 1 m base, 1 m depth, 1:1 sides, n = 0.03 and S = 0.0005 carries about", ["0.97 m³/s", "0.48 m³/s", "2 m³/s", "0.3 m³/s"], "A", "A = 2, R = 0.52, v = 0.48 m/s.", "Manning"],
        ["HARD", "Can that ditch serve 100 ha at 50 mm/day?", ["Yes (0.97 > 0.58 m³/s)", "No", "Only at 100 mm/day", "Only with pumping"], "A", "Capacity check.", "Design"],
      ],
    },
    "Subsurface drainage design": {
      lesson: [
        { id: "hoog", type: "formula", label: "Hooghoudt's steady-state equation", expression: "q = (8K₂dh + 4K₁h²)/L²  (d = equivalent depth to the barrier, h = water-table height midway above drains)" },
        { id: "txt", type: "text", heading: "Practice", body: "Pipe (tile) or mole drains lower the water table; envelopes (gravel, geotextile) stop soil entering the drains; outlets may need pumping. Ernst's equation handles layered soils." },
      ],
      mcqs: [
        ["EASY", "Drain spacing under steady state is commonly found with", ["Hooghoudt's equation", "Manning's equation", "USLE", "Kostiakov's equation"], "A", "Subsurface drainage.", "Design"],
        ["EASY", "Drain envelopes", ["stop soil particles clogging drains", "raise the water table", "add fertiliser", "seal the pipe"], "A", "Filter.", "Practice"],
        ["MEDIUM", "K = 1 m/day, d = 2 m, h = 0.8 m and q = 5 mm/day give a spacing of about", ["55 m", "39 m", "78 m", "28 m"], "A", "√((12.8 + 2.56)/0.005).", "Hooghoudt"],
        ["MEDIUM", "If K were halved (homogeneous), the spacing would be about", ["39 m", "55 m", "28 m", "78 m"], "A", "÷ √2.", "Hooghoudt"],
        ["HARD", "Doubling the drainage rate q changes spacing to about", ["39 m", "78 m", "28 m", "55 m"], "A", "÷ √2.", "Hooghoudt"],
        ["HARD", "Mole drains are", ["unlined channels pulled through clay subsoil", "perforated pipes in sand", "open ditches", "pumped wells"], "A", "Cheap in clays.", "Practice"],
      ],
    },
    "Leaching requirement and salinity control": {
      lesson: [
        { id: "lr", type: "formula", label: "Leaching requirement", expression: "LR = EC_iw/EC_dw;  FAO: LR = EC_iw/(5EC_e − EC_iw);  applied depth = ET/(1 − LR)" },
        { id: "sar", type: "formula", label: "Sodium hazard", expression: "SAR = Na/√((Ca + Mg)/2) (meq/L)" },
        { id: "txt", type: "text", heading: "Management", body: "Leach salts below the root zone with adequate drainage; reclaim sodic soils with gypsum; choose tolerant crops." },
      ],
      mcqs: [
        ["EASY", "The leaching requirement is the fraction of applied water that", ["must drain below the root zone to control salinity", "evaporates", "runs off", "the crop uses"], "A", "Salt balance.", "Leaching"],
        ["EASY", "SAR measures", ["sodium hazard of irrigation water", "salinity only", "pH", "boron"], "A", "Sodium adsorption ratio.", "Sodicity"],
        ["MEDIUM", "EC_iw = 1.2 and EC_dw = 6 dS/m give LR of", ["0.2", "0.5", "5", "0.12"], "A", "1.2/6.", "Leaching"],
        ["MEDIUM", "With ET = 600 mm, the applied depth is", ["750 mm", "720 mm", "600 mm", "480 mm"], "A", "600/0.8.", "Leaching"],
        ["HARD", "FAO's formula with EC_e threshold 2 dS/m gives LR of about", ["0.14", "0.2", "0.6", "0.05"], "A", "1.2/(10 − 1.2).", "Leaching"],
        ["HARD", "Na = 10, Ca = 4 and Mg = 2 meq/L give SAR of about", ["5.8", "1.7", "10", "3.3"], "A", "10/√3.", "Sodicity"],
      ],
    },
    "Drainage water quality and reuse": {
      lesson: [
        { id: "q", type: "text", heading: "Quality", body: "Drainage water carries salts, nitrate and pesticide residues. Reuse by blending with good water, cyclic use (alternating by crop stage), sequential reuse on more tolerant crops, or disposal to evaporation ponds." },
        { id: "nc", type: "text", heading: "Non-conventional drainage", body: "Bio-drainage (deep-rooted trees transpire groundwater), vertical drainage (pumped tube wells), mole drains and controlled drainage (raising outlets to conserve water and nitrate)." },
        { id: "f", type: "formula", label: "Blending", expression: "EC_mix = EC₁(1 − x) + EC₂x" },
      ],
      mcqs: [
        ["EASY", "Bio-drainage uses", ["deep-rooted trees to lower the water table", "pipes", "pumps only", "chemicals"], "A", "Transpiration.", "Non-conventional"],
        ["EASY", "Controlled drainage", ["raises drain outlets to hold water and nutrients in the field", "removes all water", "uses no structures", "only lowers water tables"], "A", "Outlet control.", "Non-conventional"],
        ["MEDIUM", "Blending 0.5 dS/m canal water with 5 dS/m drainage water to get 2 dS/m uses drainage water of", ["33%", "50%", "20%", "67%"], "A", "4.5x = 1.5.", "Blending"],
        ["MEDIUM", "0.3 m³/s carrying 20 mg/L of nitrate-N exports per day about", ["518 kg", "52 kg", "6 kg", "5180 kg"], "A", "6 g/s × 86 400.", "Loads"],
        ["HARD", "Trees transpiring 1500 mm/yr over 10 ha remove about", ["150 000 m³/yr", "15 000 m³/yr", "1.5 Mm³/yr", "1500 m³/yr"], "A", "1.5 × 10⁵ m².", "Bio-drainage"],
        ["HARD", "Cyclic use of saline drainage water means", ["alternating saline and good water according to crop stage", "using only saline water", "discarding all drainage water", "boiling it"], "A", "Stage-wise use.", "Reuse"],
      ],
    },
  },

  "Groundwater Hydrology": {
    "Groundwater occurrence and exploration": {
      lesson: [
        { id: "aq", type: "text", heading: "Aquifers", body: "Unconfined (water-table), confined (between impermeable layers), perched and leaky aquifers; aquitards transmit slowly, aquicludes hardly at all. Porosity = specific yield + specific retention; confined aquifers release water through the storage coefficient S." },
        { id: "exp", type: "text", heading: "Exploration", body: "Electrical resistivity (Wenner, Schlumberger), seismic refraction, remote sensing and test drilling. Wenner apparent resistivity ρ_a = 2πaR." },
        { id: "f", type: "formula", label: "Storage", expression: "volume released = S_y A Δh (unconfined) or S A Δh (confined)" },
      ],
      mcqs: [
        ["EASY", "A confined aquifer lies", ["between impermeable layers", "at the surface", "above the water table only", "in clay only"], "A", "Pressurised.", "Aquifers"],
        ["EASY", "Specific yield plus specific retention equals", ["porosity", "permeability", "storage coefficient", "transmissivity"], "A", "Water partition.", "Storage"],
        ["MEDIUM", "A Wenner survey with a = 10 m and R = 2 Ω gives an apparent resistivity of about", ["126 Ω·m", "20 Ω·m", "63 Ω·m", "12.6 Ω·m"], "A", "2π × 10 × 2.", "Exploration"],
        ["MEDIUM", "A 2 m water-table fall over 1 km² with S_y = 0.15 releases", ["300 000 m³", "30 000 m³", "3 Mm³", "150 000 m³"], "A", "0.15 × 10⁶ × 2.", "Storage"],
        ["HARD", "Porosity 0.35 and specific yield 0.20 give specific retention of", ["0.15", "0.55", "0.20", "0.07"], "A", "0.35 − 0.20.", "Storage"],
        ["HARD", "A 2 m head drop in a confined aquifer (S = 10⁻⁴) over 1 km² releases", ["200 m³", "2000 m³", "20 m³", "200 000 m³"], "A", "10⁻⁴ × 10⁶ × 2.", "Storage"],
      ],
    },
    "Groundwater recharge": {
      lesson: [
        { id: "est", type: "formula", label: "Estimating recharge", expression: "water-table fluctuation: R = S_y Δh A;  rainfall infiltration factor: R = f P A" },
        { id: "art", type: "text", heading: "Artificial recharge", body: "Spreading basins, percolation tanks, check dams, recharge pits and shafts, roof-water diversion to wells, and injection wells (for confined aquifers)." },
      ],
      mcqs: [
        ["EASY", "The water-table fluctuation method estimates recharge from", ["specific yield and water-table rise", "pump curves", "rainfall intensity only", "soil colour"], "A", "R = S_y Δh A.", "Estimation"],
        ["EASY", "A percolation tank", ["stores runoff so it can seep into the aquifer", "pumps water out", "drains fields", "stores treated sewage"], "A", "Recharge structure.", "Artificial recharge"],
        ["MEDIUM", "S_y = 0.12 with a 1.5 m rise over 100 km² gives recharge of", ["18 Mm³", "1.8 Mm³", "180 Mm³", "12 Mm³"], "A", "0.12 × 1.5 × 10⁸.", "Estimation"],
        ["MEDIUM", "12% of 900 mm rain on 100 km² recharges about", ["10.8 Mm³", "108 Mm³", "1.08 Mm³", "90 Mm³"], "A", "0.12 × 0.9 × 10⁸.", "Estimation"],
        ["HARD", "A 1 ha tank losing 10 mm/day by percolation for 120 days recharges", ["12 000 m³", "1200 m³", "120 000 m³", "10 000 m³"], "A", "0.01 × 10⁴ × 120.", "Artificial recharge"],
        ["HARD", "Recharging a confined aquifer usually needs", ["injection wells", "surface spreading only", "contour bunds", "farm ponds"], "A", "Bypass the confining layer.", "Artificial recharge"],
      ],
    },
  },

  "Wells and Pumps": {
    "Well design and construction": {
      lesson: [
        { id: "types", type: "text", heading: "Wells", body: "Open (dug) wells, dug-cum-bore wells, shallow and deep tube wells and filter points. Tube wells have casing, a screen (slot size retaining about 40–60% of the formation) and often a gravel pack (about 4–6 × aquifer D₅₀), followed by development (surging, over-pumping) to remove fines." },
        { id: "f", type: "formula", label: "Screen and yield", expression: "screen length = Q/(v_e × open area per metre), v_e ≤ 3 cm/s;  yield ≈ specific capacity × drawdown" },
      ],
      mcqs: [
        ["EASY", "A well screen", ["lets water in while keeping sand out", "seals the aquifer", "pumps water", "measures depth"], "A", "Slotted pipe.", "Components"],
        ["EASY", "Well development aims to", ["remove fines and improve yield", "add clay", "reduce yield", "seal the screen"], "A", "Surging, over-pumping.", "Construction"],
        ["MEDIUM", "30 L/s at 3 cm/s entrance velocity through a 0.2 m screen with 15% open area needs a length of about", ["10.6 m", "1.06 m", "21 m", "5.3 m"], "A", "0.03/(0.03 × 0.0942).", "Screen"],
        ["MEDIUM", "An aquifer with D₅₀ = 0.4 mm suits gravel of about", ["1.6–2.4 mm", "0.4 mm", "4–6 mm", "0.1 mm"], "A", "4–6 × D₅₀.", "Gravel pack"],
        ["HARD", "A specific capacity of 5 L/s per metre with 4 m drawdown yields", ["20 L/s", "1.25 L/s", "9 L/s", "5 L/s"], "A", "5 × 4.", "Yield"],
        ["HARD", "Screen entrance velocity is limited (about 3 cm/s) to", ["limit losses and sand entry", "raise yield", "save pipe", "increase drawdown"], "A", "Low velocity.", "Screen"],
      ],
    },
    "Pump selection and installation": {
      lesson: [
        { id: "types", type: "text", heading: "Pump types", body: "Centrifugal pumps for shallow suction, vertical turbine and submersible pumps for deep tube wells, jet pumps, and positive-displacement pumps for high heads and small flows. Practical suction lift is only about 6–7 m." },
        { id: "f", type: "formula", label: "Selection", expression: "NPSH_a = p_atm/ρg − h_s − h_f − h_v ≥ NPSH_r;  power = ρgQH/η" },
      ],
      mcqs: [
        ["EASY", "Deep tube wells are usually fitted with", ["submersible pumps", "suction centrifugal pumps at surface", "hand pumps only", "jet engines"], "A", "Pump below water.", "Types"],
        ["EASY", "To avoid cavitation, NPSH available must be", ["greater than NPSH required", "less than NPSH required", "zero", "negative"], "A", "Margin.", "NPSH"],
        ["MEDIUM", "10.33 m atmosphere, 5 m suction lift, 0.5 m losses and 0.24 m vapour head give NPSH_a of", ["4.59 m", "5.33 m", "10.33 m", "3.6 m"], "A", "10.33 − 5.74.", "NPSH"],
        ["MEDIUM", "20 L/s against 30 m at 65% efficiency needs about", ["9.1 kW", "5.9 kW", "91 kW", "3 kW"], "A", "9810 × 0.02 × 30/0.65.", "Power"],
        ["HARD", "The practical suction lift of centrifugal pumps is about", ["6–7 m", "10.3 m", "20 m", "1 m"], "A", "Losses and NPSH.", "Installation"],
        ["HARD", "Two identical pumps in series", ["add their heads at the same flow", "double the flow at the same head", "halve the head", "cannot run"], "A", "Series operation.", "Selection"],
      ],
    },
  },
};
