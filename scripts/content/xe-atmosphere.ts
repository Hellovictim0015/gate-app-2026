// XE · Atmospheric Science and Ocean Sciences topics: lessons and practice MCQs (original content). Keyed by subject,
// then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const XE_ATMOSPHERE: Record<string, Record<string, TopicContent>> = {
  "Atmospheric Science": {
    "Structure and composition of the atmosphere": {
      lesson: [
        { id: "lay", type: "table", caption: "Layers", headers: ["Layer", "Features"], rows: [["Troposphere (surface to ≈ 8 km at poles, 16–18 km in tropics)", "Temperature falls ≈ 6.5 K/km; weather; ≈ 75–80% of mass"], ["Stratosphere (to ≈ 50 km)", "Temperature rises due to ozone absorption of UV"], ["Mesosphere (to ≈ 85 km)", "Coldest region (≈ −90 °C)"], ["Thermosphere", "Very hot, very thin; aurora"]] },
        { id: "comp", type: "text", heading: "Composition and pressure", body: "Dry air: N₂ 78.08%, O₂ 20.95%, Ar 0.93%, CO₂ ≈ 0.042% plus trace gases; water vapour varies (0–4%). Pressure falls roughly exponentially, p = p₀e^(−z/H), with scale height H = RT/g ≈ 7–8 km; pressure halves at about 5.5 km." },
      ],
      mcqs: [
        ["EASY", "Weather phenomena occur mainly in the", ["troposphere", "stratosphere", "mesosphere", "thermosphere"], "A", "Lowest layer.", "Layers"],
        ["EASY", "The most abundant gas in dry air is", ["nitrogen", "oxygen", "argon", "carbon dioxide"], "A", "78%.", "Composition"],
        ["MEDIUM", "Temperature increases with height in the stratosphere because of", ["ozone absorbing UV radiation", "latent heat release", "surface heating", "auroras"], "A", "Ozone layer.", "Layers"],
        ["MEDIUM", "The tropopause is highest over the", ["tropics", "poles", "mid-latitudes", "oceans only"], "A", "Deep convection.", "Layers"],
        ["HARD", "For T = 250 K, the atmospheric scale height RT/g is about", ["7.3 km", "73 km", "0.73 km", "16 km"], "A", "287 × 250/9.81.", "Pressure"],
        ["HARD", "Atmospheric pressure is about half its surface value at a height of", ["≈ 5.5 km", "≈ 1 km", "≈ 12 km", "≈ 50 km"], "A", "H ln 2.", "Pressure"],
      ],
    },
    "Radiation laws and the radiation balance": {
      lesson: [
        { id: "f", type: "formula", label: "Radiation laws", expression: "Stefan–Boltzmann E = σT⁴ (σ = 5.67 × 10⁻⁸ W/m²K⁴);  Wien λ_max = 2898/T μm;  effective temperature T_e = [S(1 − α)/(4σ)]^(1/4)" },
        { id: "ex", type: "example", title: "Earth's effective temperature", question: "S = 1361 W/m², albedo 0.3.", steps: ["T_e = [1361 × 0.7/(4 × 5.67 × 10⁻⁸)]^(1/4)"], answer: "≈ 255 K (surface ≈ 288 K: greenhouse warming ≈ 33 K)" },
        { id: "bal", type: "text", heading: "Energy balance", body: "The Sun (≈ 5800 K) emits shortwave radiation peaking near 0.5 μm; Earth emits longwave radiation near 10 μm. Mean insolation is S/4 ≈ 340 W/m²; about 30% is reflected. Heat moves within the atmosphere by radiation, conduction near the surface, convection (sensible heat) and latent heat release; surplus energy in the tropics is transported poleward." },
      ],
      mcqs: [
        ["EASY", "The solar constant is about", ["1361 W/m²", "340 W/m²", "136 W/m²", "13,610 W/m²"], "A", "Top of atmosphere.", "Radiation"],
        ["EASY", "Solar radiation peaks near", ["0.5 μm", "10 μm", "100 μm", "1 mm"], "A", "Wien.", "Radiation"],
        ["MEDIUM", "Earth's effective radiating temperature is about", ["255 K", "288 K", "300 K", "200 K"], "A", "Energy balance.", "Balance"],
        ["MEDIUM", "Earth's planetary albedo is about", ["0.3", "0.1", "0.7", "0.9"], "A", "Clouds, ice.", "Balance"],
        ["HARD", "Doubling absolute temperature increases blackbody emission by a factor of", ["16", "2", "4", "8"], "A", "T⁴.", "Radiation"],
        ["HARD", "The global mean incoming solar radiation is S/4 because", ["Earth intercepts a disc but has spherical surface area", "of albedo", "of clouds", "of tilt"], "A", "πR² vs 4πR².", "Balance"],
      ],
    },
    "Atmospheric thermodynamics: gas laws and hydrostatic balance": {
      lesson: [
        { id: "f", type: "formula", label: "Key equations", expression: "p = ρR_dT (R_d = 287 J/kg·K);  T_v ≈ T(1 + 0.61q);  hydrostatic dp/dz = −ρg;  hypsometric Δz = (R_dT̄_v/g) ln(p₁/p₂);  θ = T(p₀/p)^(R/cₚ), R/cₚ ≈ 0.286" },
        { id: "ex", type: "example", title: "Thickness and potential temperature", question: "Layer 1000–500 hPa with T̄_v = 270 K; air at 500 hPa and 250 K.", steps: ["Δz = (287 × 270/9.81) ln 2 ≈ 5475 m", "θ = 250 × 2^0.286 ≈ 305 K"], answer: "≈ 5.5 km thickness; θ ≈ 305 K" },
        { id: "note", type: "callout", variant: "note", body: "Warmer layers are thicker (hypsometric equation), which links temperature gradients to upper-level pressure patterns. Potential temperature is conserved in dry adiabatic motion." },
      ],
      mcqs: [
        ["EASY", "The hydrostatic equation is", ["dp/dz = −ρg", "dp/dz = ρg", "p = ρRT", "dT/dz = −g/cₚ"], "A", "Balance of forces.", "Hydrostatics"],
        ["EASY", "The gas constant for dry air is about", ["287 J/kg·K", "8.314 J/kg·K", "461 J/kg·K", "1005 J/kg·K"], "A", "R/M.", "Gas laws"],
        ["MEDIUM", "Potential temperature is conserved during", ["dry adiabatic processes", "condensation", "radiative cooling", "mixing with moist air"], "A", "Definition.", "Potential temperature"],
        ["MEDIUM", "A warmer air column between two pressure levels is", ["thicker", "thinner", "the same thickness", "denser"], "A", "Hypsometric.", "Hypsometric"],
        ["HARD", "Air at 500 hPa and 250 K has potential temperature of about", ["305 K", "250 K", "275 K", "350 K"], "A", "T(1000/500)^0.286.", "Potential temperature"],
        ["HARD", "The 1000–500 hPa thickness with mean T_v = 270 K is about", ["5.5 km", "8 km", "3 km", "10 km"], "A", "R T ln2/g.", "Hypsometric"],
      ],
    },
    "Adiabatic processes, lapse rates and stability": {
      lesson: [
        { id: "lr", type: "formula", label: "Lapse rates", expression: "dry adiabatic Γ_d = g/cₚ ≈ 9.8 K/km;  saturated Γ_s ≈ 4–7 K/km;  LCL height ≈ 125(T − T_d) m;  Brunt–Väisälä N² = (g/θ)(dθ/dz)" },
        { id: "st", type: "table", caption: "Static stability", headers: ["Environmental lapse rate Γ", "Stability"], rows: [["Γ < Γ_s", "Absolutely stable"], ["Γ_s < Γ < Γ_d", "Conditionally unstable (unstable only if saturated)"], ["Γ > Γ_d", "Absolutely unstable"], ["Temperature inversion", "Very stable; traps pollutants"]] },
        { id: "ex", type: "example", title: "Cloud base", question: "Surface T = 30 °C, dew point 20 °C.", steps: ["LCL ≈ 125 × 10 m"], answer: "≈ 1250 m" },
      ],
      mcqs: [
        ["EASY", "The dry adiabatic lapse rate is about", ["9.8 K/km", "6.5 K/km", "4 K/km", "1 K/km"], "A", "g/cₚ.", "Lapse rates"],
        ["EASY", "Temperature inversions make the atmosphere", ["very stable", "very unstable", "neutral", "saturated"], "A", "Warm over cold.", "Stability"],
        ["MEDIUM", "An environmental lapse rate between moist and dry adiabatic rates indicates", ["conditional instability", "absolute stability", "absolute instability", "neutrality"], "A", "Definition.", "Stability"],
        ["MEDIUM", "Surface T = 30 °C and dew point 20 °C give a cloud base of about", ["1250 m", "125 m", "2500 m", "500 m"], "A", "125 × spread.", "LCL"],
        ["HARD", "The saturated lapse rate is smaller than the dry rate because", ["latent heat is released on condensation", "saturated air is denser", "gravity is weaker", "cₚ is lower"], "A", "Heating.", "Lapse rates"],
        ["HARD", "A dry parcel lifted 2 km cools by about", ["19.6 K", "13 K", "6.5 K", "2 K"], "A", "9.8 × 2.", "Lapse rates"],
      ],
    },
    "Humidity and the Clausius–Clapeyron equation in the atmosphere": {
      lesson: [
        { id: "f", type: "formula", label: "Moisture relations", expression: "de_s/dT = Le_s/(R_vT²) (≈ 7% per K);  e_s ≈ 6.11 exp[17.27T/(T + 237.3)] hPa (T in °C);  mixing ratio w = 0.622e/(p − e);  RH = e/e_s" },
        { id: "ex", type: "example", title: "Relative humidity", question: "Dew point 20 °C, air temperature 30 °C.", steps: ["e = e_s(20) ≈ 23.4 hPa", "e_s(30) ≈ 42.4 hPa"], answer: "RH ≈ 55%" },
        { id: "terms", type: "callout", variant: "note", body: "Dew point is the temperature at which air becomes saturated on cooling at constant pressure; wet-bulb temperature lies between dew point and air temperature. Specific humidity q ≈ mixing ratio for small values." },
      ],
      mcqs: [
        ["EASY", "Relative humidity is the ratio of", ["actual to saturation vapour pressure", "mixing ratio to pressure", "dew point to temperature", "density to pressure"], "A", "Definition.", "Humidity"],
        ["EASY", "Saturation vapour pressure increases with temperature by about", ["7% per K", "1% per K", "50% per K", "0%"], "A", "Clausius–Clapeyron.", "CC"],
        ["MEDIUM", "Air at 30 °C with dew point 20 °C has RH of about", ["55%", "67%", "80%", "40%"], "A", "23.4/42.4.", "Humidity"],
        ["MEDIUM", "Vapour pressure 20 hPa at 1000 hPa gives a mixing ratio of about", ["12.7 g/kg", "20 g/kg", "6 g/kg", "1.27 g/kg"], "A", "0.622 e/(p − e).", "Humidity"],
        ["HARD", "Warming the atmosphere by 3 K at constant RH increases water vapour by about", ["20%", "3%", "70%", "zero"], "A", "≈ 7% per K.", "CC"],
        ["HARD", "The wet-bulb temperature is", ["between dew point and air temperature", "always below dew point", "always above air temperature", "equal to air temperature"], "A", "Evaporative cooling.", "Humidity"],
      ],
    },
    "Clouds and precipitation": {
      lesson: [
        { id: "cl", type: "table", caption: "Cloud classes", headers: ["Group", "Types"], rows: [["High (> 6 km)", "Cirrus, cirrostratus, cirrocumulus"], ["Middle (2–6 km)", "Altostratus, altocumulus"], ["Low (< 2 km)", "Stratus, stratocumulus, nimbostratus"], ["Vertical development", "Cumulus, cumulonimbus"]] },
        { id: "pp", type: "text", heading: "Formation and precipitation", body: "Clouds form when air cools to saturation, mostly by lifting (orographic, frontal, convective, convergence), with condensation on cloud condensation nuclei. Cloud droplets (≈ 10 μm) must grow ≈ 100-fold in radius to become raindrops: by collision–coalescence in warm clouds, or by the Bergeron–Findeisen process in mixed-phase clouds, where ice crystals grow at the expense of droplets because saturation vapour pressure over ice is lower than over water." },
      ],
      mcqs: [
        ["EASY", "Thunderstorms are produced by", ["cumulonimbus clouds", "cirrus clouds", "stratus clouds", "altostratus clouds"], "A", "Deep convection.", "Clouds"],
        ["EASY", "Cirrus clouds are composed of", ["ice crystals", "large raindrops", "dust only", "hail"], "A", "High cloud.", "Clouds"],
        ["MEDIUM", "Rising air over mountains producing clouds is", ["orographic lifting", "frontal lifting", "convergence", "radiation cooling"], "A", "Topography.", "Formation"],
        ["MEDIUM", "Condensation in the atmosphere requires", ["cloud condensation nuclei", "ice only", "lightning", "ozone"], "A", "Aerosols.", "Formation"],
        ["HARD", "The Bergeron–Findeisen process works because saturation vapour pressure over ice is", ["lower than over water at the same temperature", "higher than over water", "equal", "zero"], "A", "Ice grows.", "Precipitation"],
        ["HARD", "Rain in warm tropical clouds forms mainly by", ["collision–coalescence", "the ice-crystal process", "sublimation", "riming only"], "A", "Above freezing.", "Precipitation"],
      ],
    },
    "Equations of motion and forces in a rotating frame": {
      lesson: [
        { id: "f", type: "formula", label: "Momentum equation", expression: "Du/Dt = −(1/ρ)∇p − 2Ω × u + g* + F;  Coriolis parameter f = 2Ω sin φ (Ω = 7.292 × 10⁻⁵ s⁻¹);  continuity ∂ρ/∂t + ∇·(ρu) = 0;  Rossby number Ro = U/(fL)" },
        { id: "forces", type: "table", caption: "Forces", headers: ["Force", "Notes"], rows: [["Pressure gradient", "From high to low pressure"], ["Coriolis", "Deflects motion to the right in the NH, left in the SH; zero at the equator"], ["Centrifugal", "Absorbed into effective gravity g*"], ["Centripetal acceleration", "Required for curved flow"], ["Friction", "Important in the boundary layer"]] },
        { id: "ro", type: "callout", variant: "note", body: "Small Rossby number (Ro ≪ 1) means rotation dominates (large-scale flow is near geostrophic); e.g. U = 10 m/s, L = 1000 km, f = 10⁻⁴ s⁻¹ gives Ro = 0.1." },
      ],
      mcqs: [
        ["EASY", "The Coriolis force deflects moving air in the Northern Hemisphere to the", ["right", "left", "upward", "nowhere"], "A", "Rotation.", "Coriolis"],
        ["EASY", "The Coriolis parameter is zero at the", ["equator", "poles", "30° latitude", "tropics everywhere"], "A", "sin 0.", "Coriolis"],
        ["MEDIUM", "At 30° latitude, f is about", ["7.3 × 10⁻⁵ s⁻¹", "1.46 × 10⁻⁴ s⁻¹", "0", "3.6 × 10⁻⁵ s⁻¹"], "A", "2Ω × 0.5.", "Coriolis"],
        ["MEDIUM", "U = 10 m/s, L = 1000 km and f = 10⁻⁴ s⁻¹ give a Rossby number of", ["0.1", "10", "1", "0.01"], "A", "U/fL.", "Scaling"],
        ["HARD", "A small Rossby number implies that the flow is close to", ["geostrophic balance", "cyclostrophic balance", "inertial flow", "hydrostatic instability"], "A", "Rotation dominates.", "Scaling"],
        ["HARD", "The centrifugal force due to Earth's rotation is usually", ["absorbed into effective gravity", "neglected entirely", "the dominant force", "equal to Coriolis"], "A", "g*.", "Forces"],
      ],
    },
    "Geostrophic, gradient and cyclostrophic balance": {
      lesson: [
        { id: "f", type: "formula", label: "Balances", expression: "geostrophic: V_g = (1/ρf)|∇p| (parallel to isobars, low pressure on the left in the NH);  gradient: V²/r + fV = (1/ρ)∂p/∂n;  cyclostrophic: V²/r = (1/ρ)∂p/∂r" },
        { id: "ex", type: "example", title: "Geostrophic wind", question: "Δp = 4 hPa over 400 km, ρ = 1.2 kg/m³, f = 10⁻⁴ s⁻¹.", steps: ["∇p = 400 Pa/4 × 10⁵ m = 10⁻³ Pa/m", "V_g = 10⁻³/(1.2 × 10⁻⁴)"], answer: "≈ 8.3 m/s" },
        { id: "oth", type: "text", heading: "Other balances", body: "Gradient wind is subgeostrophic around lows and supergeostrophic around highs. Cyclostrophic balance applies to small intense vortices (tornadoes, dust devils) where Coriolis is negligible. Thermal wind: vertical wind shear is proportional to horizontal temperature gradient. Surface friction turns wind across isobars toward low pressure." },
      ],
      mcqs: [
        ["EASY", "Geostrophic wind blows", ["parallel to isobars", "across isobars toward low", "vertically", "toward high pressure"], "A", "Balance.", "Geostrophic"],
        ["EASY", "In the NH, with your back to the geostrophic wind, low pressure is on your", ["left", "right", "front", "behind"], "A", "Buys Ballot.", "Geostrophic"],
        ["MEDIUM", "Δp = 4 hPa over 400 km with ρ = 1.2 and f = 10⁻⁴ gives V_g of about", ["8.3 m/s", "83 m/s", "0.83 m/s", "20 m/s"], "A", "Calculation.", "Geostrophic"],
        ["MEDIUM", "Tornado winds are approximately in", ["cyclostrophic balance", "geostrophic balance", "hydrostatic imbalance", "thermal wind balance"], "A", "Coriolis negligible.", "Cyclostrophic"],
        ["HARD", "For the same pressure gradient, wind around a low is", ["subgeostrophic", "supergeostrophic", "equal to geostrophic", "zero"], "A", "Gradient balance.", "Gradient wind"],
        ["HARD", "The thermal wind relates vertical wind shear to", ["horizontal temperature gradients", "humidity", "surface friction", "radiation"], "A", "Baroclinicity.", "Thermal wind"],
      ],
    },
    "Vorticity and circulation in the atmosphere": {
      lesson: [
        { id: "f", type: "formula", label: "Vorticity", expression: "relative ζ = ∂v/∂x − ∂u/∂y;  absolute ζ + f;  barotropic potential vorticity (ζ + f)/H conserved;  β = df/dy" },
        { id: "txt", type: "text", heading: "Applications", body: "Cyclonic flow has positive relative vorticity in the NH. Conservation of potential vorticity explains lee troughs and the westward propagation of Rossby waves (planetary waves) owing to the β-effect. Bjerknes' circulation theorem shows that baroclinic density distributions generate circulation, as in sea and land breezes." },
      ],
      mcqs: [
        ["EASY", "Cyclonic rotation in the NH has relative vorticity that is", ["positive", "negative", "zero", "undefined"], "A", "Counter-clockwise.", "Vorticity"],
        ["EASY", "Absolute vorticity equals", ["relative vorticity plus f", "f only", "ζ − f", "ζ × f"], "A", "Definition.", "Vorticity"],
        ["MEDIUM", "Rossby waves owe their existence to", ["the variation of f with latitude (β-effect)", "friction", "latent heat", "gravity waves"], "A", "β.", "Rossby waves"],
        ["MEDIUM", "A column stretched vertically (H increases) while conserving PV gains", ["cyclonic vorticity", "anticyclonic vorticity", "no vorticity", "temperature"], "A", "(ζ + f)/H.", "PV"],
        ["HARD", "Sea breezes are explained by", ["Bjerknes' circulation theorem (baroclinic generation)", "geostrophic balance", "cyclostrophic balance", "Ekman transport only"], "A", "Density gradients.", "Circulation"],
        ["HARD", "Large-scale Rossby waves propagate (relative to the mean flow)", ["westward", "eastward", "poleward only", "vertically only"], "A", "β-effect.", "Rossby waves"],
      ],
    },
    "General circulation of the atmosphere": {
      lesson: [
        { id: "cells", type: "table", caption: "Three-cell model", headers: ["Cell", "Features"], rows: [["Hadley (0–30°)", "Rising air at the ITCZ, sinking in subtropical highs; trade winds"], ["Ferrel (30–60°)", "Mid-latitude westerlies (thermally indirect)"], ["Polar (60–90°)", "Polar easterlies"]] },
        { id: "oth", type: "text", heading: "Other features", body: "Jet streams (subtropical and polar-front) lie at cell boundaries. The ITCZ migrates seasonally with the sun. The Walker circulation is a zonal circulation over the equatorial Pacific whose changes accompany El Niño–Southern Oscillation (ENSO). Pressure belts: equatorial low, subtropical highs (horse latitudes), subpolar lows, polar highs." },
      ],
      mcqs: [
        ["EASY", "Trade winds blow toward the", ["ITCZ (equator)", "poles", "subpolar lows", "jet stream"], "A", "Hadley cell.", "Cells"],
        ["EASY", "Mid-latitude surface winds are generally", ["westerlies", "easterlies", "northerlies", "calm"], "A", "Ferrel cell.", "Cells"],
        ["MEDIUM", "Subtropical high-pressure belts lie near", ["30° latitude", "0°", "60°", "90°"], "A", "Sinking Hadley air.", "Pressure belts"],
        ["MEDIUM", "The Walker circulation is associated with", ["ENSO", "the polar vortex", "monsoon troughs only", "Ferrel cells"], "A", "Pacific.", "Walker"],
        ["HARD", "The Ferrel cell is described as", ["thermally indirect", "thermally direct", "radiatively forced", "purely zonal"], "A", "Driven by eddies.", "Cells"],
        ["HARD", "The subtropical jet is located near the poleward edge of the", ["Hadley cell", "Ferrel cell", "polar cell", "Walker cell"], "A", "Angular momentum.", "Jets"],
      ],
    },
    "Indian monsoon": {
      lesson: [
        { id: "mech", type: "text", heading: "Mechanism", body: "Differential heating of land and ocean and the northward shift of the ITCZ (monsoon trough) reverse the winds seasonally. The southwest monsoon (June–September) brings ≈ 75% of India's rainfall; onset over Kerala is around 1 June. Key systems: the low-level Somali (Findlater) jet, the Tibetan anticyclone and Tropical Easterly Jet aloft, the monsoon trough and monsoon depressions." },
        { id: "var", type: "table", caption: "Variability", headers: ["Factor", "Effect"], rows: [["Active and break spells", "Intraseasonal oscillations (MISO)"], ["El Niño", "Often deficient monsoon"], ["Positive Indian Ocean Dipole", "Often favourable"], ["Northeast monsoon (Oct–Dec)", "Main rainy season for Tamil Nadu"], ["Western disturbances", "Winter rain and snow in north India"]] },
      ],
      mcqs: [
        ["EASY", "The southwest monsoon season in India is", ["June to September", "December to February", "March to May", "October to December"], "A", "Season.", "Monsoon"],
        ["EASY", "Monsoon onset over Kerala is typically around", ["1 June", "1 April", "15 August", "1 October"], "A", "Normal date.", "Monsoon"],
        ["MEDIUM", "The low-level cross-equatorial jet of the monsoon is the", ["Somali (Findlater) jet", "Tropical Easterly Jet", "polar jet", "subtropical westerly jet"], "A", "East Africa.", "Systems"],
        ["MEDIUM", "El Niño years are often associated with", ["deficient Indian monsoon rainfall", "excess rainfall", "no effect", "early winter"], "A", "Teleconnection.", "Variability"],
        ["HARD", "Tamil Nadu receives most of its rainfall from the", ["northeast monsoon", "southwest monsoon", "western disturbances", "pre-monsoon showers only"], "A", "Rain shadow in SW season.", "Variability"],
        ["HARD", "The Tropical Easterly Jet during the monsoon lies near", ["150–100 hPa", "850 hPa", "the surface", "500 hPa"], "A", "Upper troposphere.", "Systems"],
      ],
    },
    "Tropical cyclones": {
      lesson: [
        { id: "cond", type: "text", heading: "Formation", body: "Tropical cyclones need warm sea surface temperatures (> ≈ 26.5 °C over a deep layer), sufficient Coriolis force (latitude > ≈ 5°), weak vertical wind shear, a pre-existing disturbance, moist mid-troposphere and an unstable atmosphere. They are warm-core systems powered by latent heat release; rotation is anticlockwise in the NH." },
        { id: "str", type: "table", caption: "Structure and classification (IMD, max sustained wind)", headers: ["Item", "Detail"], rows: [["Eye", "Calm, subsiding, clear centre"], ["Eyewall", "Strongest winds and convection"], ["Rainbands", "Spiral bands of convection"], ["Cyclonic storm", "34–47 knots"], ["Severe / very severe", "48–63 / 64–89 knots"], ["Extremely severe / super cyclonic", "90–119 / ≥ 120 knots"], ["Season (Bay of Bengal)", "Pre-monsoon (May) and post-monsoon (Oct–Nov)"]] },
      ],
      mcqs: [
        ["EASY", "Tropical cyclones form over oceans with SST above about", ["26.5 °C", "15 °C", "35 °C", "0 °C"], "A", "Energy source.", "Formation"],
        ["EASY", "The calm centre of a tropical cyclone is the", ["eye", "eyewall", "rainband", "trough"], "A", "Subsidence.", "Structure"],
        ["MEDIUM", "Tropical cyclones rarely form within about 5° of the equator because", ["the Coriolis force is too weak", "SST is too low", "shear is zero", "there is no moisture"], "A", "f ≈ 0.", "Formation"],
        ["MEDIUM", "Strong vertical wind shear tends to", ["weaken or prevent cyclone development", "strengthen cyclones", "have no effect", "create eyes"], "A", "Tilts vortex.", "Formation"],
        ["HARD", "Under IMD classification, a super cyclonic storm has winds of at least", ["120 knots", "64 knots", "34 knots", "90 knots"], "A", "Category.", "Classification"],
        ["HARD", "Tropical cyclones are described as", ["warm-core systems", "cold-core systems", "frontal systems", "anticyclones"], "A", "Latent heating.", "Structure"],
      ],
    },
  },

  "Ocean Sciences": {
    "Temperature, salinity and density of seawater": {
      lesson: [
        { id: "prof", type: "text", heading: "Vertical profiles", body: "A wind-mixed surface layer (≈ 20–200 m) overlies the thermocline, where temperature drops rapidly, and cold deep water (≈ 2–4 °C). Salinity averages ≈ 35 (g/kg, PSU), higher in subtropical evaporation zones (Red Sea ≈ 40), lower near the equator, poles and river-fed seas such as the Bay of Bengal. Haloclines and pycnoclines mark rapid salinity and density changes." },
        { id: "d", type: "callout", variant: "note", body: "Seawater density is ≈ 1025 kg/m³ at the surface (σ_t = ρ − 1000 ≈ 25) and increases with salinity and pressure and with decreasing temperature." },
      ],
      mcqs: [
        ["EASY", "Average ocean salinity is about", ["35 g/kg", "3.5 g/kg", "350 g/kg", "10 g/kg"], "A", "PSU.", "Salinity"],
        ["EASY", "The layer of rapid temperature decrease with depth is the", ["thermocline", "halocline", "mixed layer", "abyss"], "A", "Definition.", "Profiles"],
        ["MEDIUM", "The Bay of Bengal has relatively low surface salinity because of", ["large river runoff and rainfall", "high evaporation", "ice melt", "upwelling"], "A", "Freshwater input.", "Salinity"],
        ["MEDIUM", "Typical surface seawater density is about", ["1025 kg/m³", "1000 kg/m³", "1250 kg/m³", "900 kg/m³"], "A", "σ_t ≈ 25.", "Density"],
        ["HARD", "The Red Sea is very saline mainly because of", ["high evaporation and little river input", "glacial melt", "upwelling", "volcanic activity"], "A", "Arid basin.", "Salinity"],
        ["HARD", "Deep ocean water temperatures are typically", ["2–4 °C", "15–20 °C", "−10 °C", "25 °C"], "A", "Polar sources.", "Profiles"],
      ],
    },
    "Ocean stability, double diffusion and the equation of state": {
      lesson: [
        { id: "eos", type: "formula", label: "Linear equation of state", expression: "ρ ≈ ρ₀[1 − α(T − T₀) + β(S − S₀)], α ≈ 2 × 10⁻⁴ K⁻¹, β ≈ 7.6 × 10⁻⁴ per g/kg;  full: TEOS-10 (formerly EOS-80)" },
        { id: "dd", type: "text", heading: "Double diffusion", body: "Heat diffuses about 100 times faster than salt. Warm salty water over cold fresh water forms salt fingers (e.g. below Mediterranean outflow); cold fresh water over warm salty water forms diffusive layering (polar oceans). Static stability is measured by the buoyancy frequency N²; potential temperature and potential density remove pressure effects. Non-linearities cause cabbeling and thermobaricity." },
      ],
      mcqs: [
        ["EASY", "Seawater density increases with", ["higher salinity and lower temperature", "higher temperature", "lower salinity", "lower pressure"], "A", "EOS.", "EOS"],
        ["EASY", "The modern standard equation of state for seawater is", ["TEOS-10", "IGRF", "WGS-84", "PREM"], "A", "2010.", "EOS"],
        ["MEDIUM", "Double diffusion arises because", ["heat diffuses faster than salt", "salt diffuses faster than heat", "pressure varies", "of tides"], "A", "Different diffusivities.", "Double diffusion"],
        ["MEDIUM", "Salt fingering occurs when", ["warm salty water lies over cold fresh water", "cold fresh lies over warm salty", "water is uniform", "ice forms"], "A", "Regime.", "Double diffusion"],
        ["HARD", "Using α = 2 × 10⁻⁴ K⁻¹, cooling seawater by 1 K raises density by about", ["0.2 kg/m³", "2 kg/m³", "0.02 kg/m³", "20 kg/m³"], "A", "ρ₀α.", "EOS"],
        ["HARD", "Densification on mixing two water masses of equal density is", ["cabbeling", "thermobaricity", "salt fingering", "upwelling"], "A", "Non-linear EOS.", "EOS"],
      ],
    },
    "Inertial and geostrophic currents": {
      lesson: [
        { id: "in", type: "formula", label: "Inertial oscillations", expression: "period T = 2π/f = 12 h/sin φ (half a pendulum day);  radius r = U/f" },
        { id: "geo", type: "formula", label: "Geostrophic currents", expression: "f v = g ∂η/∂x (surface slope η);  baroclinic currents from density field by the dynamic method" },
        { id: "ex", type: "example", title: "Gulf-Stream-like current", question: "Sea surface rises 1 m over 100 km; f = 10⁻⁴ s⁻¹.", steps: ["v = 9.81 × 10⁻⁵/10⁻⁴"], answer: "≈ 1 m/s" },
      ],
      mcqs: [
        ["EASY", "Inertial currents occur when the only force acting is", ["the Coriolis force", "gravity alone", "wind stress", "tides"], "A", "Free motion.", "Inertial"],
        ["EASY", "Geostrophic currents balance Coriolis with", ["horizontal pressure gradients", "friction", "wind stress only", "tides"], "A", "Balance.", "Geostrophic"],
        ["MEDIUM", "The inertial period at 30° latitude is", ["24 h", "12 h", "48 h", "6 h"], "A", "12/sin 30°.", "Inertial"],
        ["MEDIUM", "A surface slope of 1 m in 100 km with f = 10⁻⁴ s⁻¹ gives a current of about", ["1 m/s", "0.1 m/s", "10 m/s", "0.01 m/s"], "A", "g·slope/f.", "Geostrophic"],
        ["HARD", "Baroclinic geostrophic currents are computed from", ["the density (dynamic height) field", "tide tables", "wind speed only", "salinity at one point"], "A", "Dynamic method.", "Geostrophic"],
        ["HARD", "Inertial oscillations at the equator", ["do not occur (f = 0)", "have a 12 h period", "have a 24 h period", "are strongest"], "A", "No rotation effect.", "Inertial"],
      ],
    },
    "Wind-driven circulation: Ekman and Sverdrup transport": {
      lesson: [
        { id: "ek", type: "text", heading: "Ekman dynamics", body: "Wind stress and Coriolis produce the Ekman spiral: surface current ≈ 45° to the right of the wind (NH), with net Ekman transport 90° to the right, confined to the Ekman layer (≈ 50–100 m). Offshore Ekman transport along coasts drives coastal upwelling (Peru, California, Somalia); convergence and divergence of Ekman transport (wind-stress curl) cause Ekman pumping and suction." },
        { id: "f", type: "formula", label: "Transports", expression: "Ekman volume transport per unit width M = τ/(ρf);  Sverdrup balance βV = curl τ/ρ;  wind stress τ = ρ_a C_D U₁₀²" },
        { id: "ex", type: "example", title: "Ekman transport", question: "τ = 0.1 N/m², ρ = 1025 kg/m³, f = 10⁻⁴ s⁻¹.", steps: ["M = 0.1/(1025 × 10⁻⁴)"], answer: "≈ 1 m²/s per metre of coast" },
      ],
      mcqs: [
        ["EASY", "Net Ekman transport in the NH is directed", ["90° to the right of the wind", "with the wind", "90° to the left", "against the wind"], "A", "Ekman.", "Ekman"],
        ["EASY", "Coastal upwelling occurs when Ekman transport is", ["offshore", "onshore", "zero", "downward"], "A", "Divergence.", "Upwelling"],
        ["MEDIUM", "The surface Ekman current in the NH is deflected from the wind by about", ["45° to the right", "90° to the right", "45° to the left", "0°"], "A", "Spiral.", "Ekman"],
        ["MEDIUM", "τ = 0.1 N/m² with ρ = 1025 and f = 10⁻⁴ gives Ekman transport of about", ["1 m²/s", "10 m²/s", "0.1 m²/s", "100 m²/s"], "A", "τ/(ρf).", "Ekman"],
        ["HARD", "Sverdrup balance relates meridional transport to", ["the curl of wind stress", "tides", "salinity", "heat flux"], "A", "βV = curl τ/ρ.", "Sverdrup"],
        ["HARD", "Western boundary currents are intensified because of", ["the β-effect", "stronger winds in the west", "deeper water", "river input"], "A", "Stommel.", "Sverdrup"],
      ],
    },
    "Gyres and eddies": {
      lesson: [
        { id: "gy", type: "table", caption: "Large-scale circulation", headers: ["Feature", "Examples"], rows: [["Subtropical gyres", "Clockwise in NH (Gulf Stream, Canary Current; Kuroshio, California Current)"], ["Subpolar gyres", "Anticlockwise in NH"], ["Antarctic Circumpolar Current", "Largest transport (≈ 130–170 Sv; 1 Sv = 10⁶ m³/s)"], ["North Indian Ocean", "Seasonally reversing monsoon currents; Somali Current and Great Whirl"]] },
        { id: "ed", type: "text", heading: "Mesoscale eddies", body: "Eddies of ≈ 50–200 km (near the Rossby radius of deformation) contain much of the ocean's kinetic energy. Warm-core rings are anticyclonic and cold-core rings cyclonic (NH); they transport heat, salt and nutrients and are detected by satellite altimetry." },
      ],
      mcqs: [
        ["EASY", "Northern Hemisphere subtropical gyres rotate", ["clockwise", "anticlockwise", "not at all", "vertically"], "A", "Anticyclonic.", "Gyres"],
        ["EASY", "The current with the largest transport is the", ["Antarctic Circumpolar Current", "Gulf Stream", "Kuroshio", "Somali Current"], "A", "Southern Ocean.", "Gyres"],
        ["MEDIUM", "One sverdrup equals", ["10⁶ m³/s", "10³ m³/s", "1 m³/s", "10⁹ m³/s"], "A", "Unit.", "Units"],
        ["MEDIUM", "Currents in the North Indian Ocean are unusual because they", ["reverse with the monsoon", "never change", "flow only northward", "are ice-covered"], "A", "Seasonal winds.", "Gyres"],
        ["HARD", "Warm-core rings in the NH rotate", ["anticyclonically (clockwise)", "cyclonically", "not at all", "vertically"], "A", "High sea surface.", "Eddies"],
        ["HARD", "Mesoscale eddies are most easily mapped by", ["satellite altimetry", "tide gauges", "rain gauges", "seismometers"], "A", "Sea surface height.", "Eddies"],
      ],
    },
    "Thermohaline circulation": {
      lesson: [
        { id: "txt", type: "text", heading: "Density-driven circulation", body: "Cooling and brine rejection during sea-ice formation create dense water that sinks in a few regions: North Atlantic Deep Water (Nordic, Greenland and Labrador seas) and Antarctic Bottom Water (Weddell and Ross seas). Deep waters spread globally and upwell slowly, forming a global 'conveyor belt' (Broecker) with timescales of ≈ 1000 years. The Atlantic Meridional Overturning Circulation (AMOC) transports heat northward and is sensitive to freshwater input." },
      ],
      mcqs: [
        ["EASY", "Thermohaline circulation is driven by differences in", ["temperature and salinity (density)", "wind only", "tides only", "Coriolis only"], "A", "Density.", "Drivers"],
        ["EASY", "Antarctic Bottom Water forms mainly in the", ["Weddell and Ross seas", "Arabian Sea", "Mediterranean", "Bay of Bengal"], "A", "Sea ice.", "Deep water"],
        ["MEDIUM", "Brine rejection during sea-ice formation", ["increases the density of surrounding water", "decreases salinity", "warms water", "stops circulation"], "A", "Salt expelled.", "Drivers"],
        ["MEDIUM", "The overturning timescale of the deep ocean is about", ["1000 years", "1 year", "10 years", "1 million years"], "A", "Slow.", "Timescales"],
        ["HARD", "Large freshwater input to the North Atlantic could", ["weaken the AMOC", "strengthen the AMOC", "have no effect", "reverse Earth's rotation"], "A", "Reduced sinking.", "AMOC"],
        ["HARD", "North Atlantic Deep Water forms in the", ["Nordic, Greenland and Labrador seas", "Caribbean", "Gulf of Mexico", "equatorial Atlantic"], "A", "Convection sites.", "Deep water"],
      ],
    },
    "Air–sea fluxes": {
      lesson: [
        { id: "f", type: "formula", label: "Bulk formulas", expression: "wind stress τ = ρ_aC_DU₁₀² (C_D ≈ 1.2 × 10⁻³);  sensible heat Q_H = ρ_a cₚ C_H U(T_s − T_a);  latent heat Q_E = ρ_a L C_E U(q_s − q_a);  Bowen ratio B = Q_H/Q_E" },
        { id: "bud", type: "text", heading: "Budget", body: "The ocean gains heat from net shortwave radiation and loses it by net longwave radiation, latent heat (usually the largest loss) and sensible heat. Freshwater flux is E − P plus runoff. Gas exchange (CO₂ uptake via the solubility pump) depends on wind speed and solubility." },
        { id: "ex", type: "example", title: "Wind stress", question: "U₁₀ = 10 m/s, ρ_a = 1.2 kg/m³, C_D = 1.2 × 10⁻³.", steps: ["τ = 1.2 × 1.2 × 10⁻³ × 100"], answer: "≈ 0.14 N/m²" },
      ],
      mcqs: [
        ["EASY", "The largest ocean heat loss is usually by", ["latent heat (evaporation)", "sensible heat", "conduction to the seabed", "tides"], "A", "Evaporation.", "Budget"],
        ["EASY", "Wind stress varies with wind speed as", ["U²", "U", "√U", "U³"], "A", "Bulk formula.", "Momentum"],
        ["MEDIUM", "U₁₀ = 10 m/s gives wind stress of about", ["0.14 N/m²", "1.4 N/m²", "0.014 N/m²", "14 N/m²"], "A", "ρ_aC_DU².", "Momentum"],
        ["MEDIUM", "The Bowen ratio is", ["sensible/latent heat flux", "latent/sensible", "shortwave/longwave", "E/P"], "A", "Definition.", "Budget"],
        ["HARD", "Freshwater flux at the ocean surface is", ["evaporation minus precipitation (plus runoff)", "precipitation only", "zero globally always", "ice melt only"], "A", "E − P.", "Budget"],
        ["HARD", "The ocean's uptake of CO₂ through greater solubility in cold water is the", ["solubility pump", "biological pump", "carbonate pump", "Ekman pump"], "A", "Physical pump.", "Gases"],
      ],
    },
    "Waves, tides, storm surges and tsunamis": {
      lesson: [
        { id: "f", type: "formula", label: "Wave speeds", expression: "deep water (d > L/2): c = gT/2π, L = gT²/2π;  shallow water (d < L/20): c = √(gd)" },
        { id: "ex", type: "example", title: "Tsunami and swell", question: "Tsunami in 4000 m depth; swell of 10 s period in deep water.", steps: ["Tsunami c = √(9.81 × 4000) ≈ 198 m/s (≈ 713 km/h)", "Swell c ≈ 15.6 m/s, L ≈ 156 m"], answer: "≈ 200 m/s; ≈ 16 m/s" },
        { id: "td", type: "table", caption: "Tides and surges", headers: ["Item", "Detail"], rows: [["Principal lunar semidiurnal (M₂)", "12.42 h"], ["Principal solar semidiurnal (S₂)", "12 h"], ["Spring / neap tides", "Sun and Moon aligned (new/full moon) / in quadrature"], ["Amphidromic points", "Zero tidal range nodes"], ["Storm surge", "Wind set-up + inverse barometer (≈ 1 cm per hPa) amplified on wide shallow shelves (Bay of Bengal)"]] },
      ],
      mcqs: [
        ["EASY", "Tsunamis behave as", ["shallow-water waves", "deep-water waves", "capillary waves", "internal waves only"], "A", "Long wavelength.", "Waves"],
        ["EASY", "Spring tides occur at", ["new and full moon", "quarter moons", "solstices only", "noon"], "A", "Alignment.", "Tides"],
        ["MEDIUM", "A tsunami in 4000 m depth travels at about", ["200 m/s", "20 m/s", "2000 m/s", "2 m/s"], "A", "√(gd).", "Waves"],
        ["MEDIUM", "The M₂ tidal period is", ["12.42 h", "12 h", "24 h", "6 h"], "A", "Lunar semidiurnal.", "Tides"],
        ["HARD", "Deep-water wave speed depends on", ["wavelength (or period)", "depth", "amplitude only", "salinity"], "A", "Dispersive.", "Waves"],
        ["HARD", "A 50 hPa pressure drop in a cyclone raises sea level by about", ["0.5 m (inverse barometer)", "5 m", "0.05 m", "50 m"], "A", "1 cm/hPa.", "Surges"],
      ],
    },
    "Chemical oceanography": {
      lesson: [
        { id: "ions", type: "text", heading: "Major constituents", body: "Major ions (Cl⁻ ≈ 55%, Na⁺ ≈ 31%, SO₄²⁻, Mg²⁺, Ca²⁺, K⁺) occur in nearly constant ratios (Marcet's principle), so salinity can be inferred from one constituent or conductivity. Nutrients (nitrate, phosphate, silicate) are depleted at the surface by biology and enriched at depth; the Redfield ratio C:N:P ≈ 106:16:1 describes plankton composition." },
        { id: "tab", type: "table", caption: "Gases and the carbonate system", headers: ["Topic", "Detail"], rows: [["Dissolved oxygen", "Oxygen minimum zones (e.g. Arabian Sea)"], ["Carbonate system", "CO₂, HCO₃⁻, CO₃²⁻; surface pH ≈ 8.1"], ["Ocean acidification", "CO₂ uptake lowers pH and carbonate saturation"], ["Lysocline and CCD", "Depths of increased dissolution and complete loss of CaCO₃"], ["Trace elements", "Iron limits productivity in HNLC regions"]] },
      ],
      mcqs: [
        ["EASY", "The most abundant ion in seawater is", ["chloride", "sodium", "sulfate", "magnesium"], "A", "≈ 55%.", "Ions"],
        ["EASY", "Surface ocean pH is about", ["8.1", "7.0", "5.6", "10"], "A", "Slightly alkaline.", "Carbonate"],
        ["MEDIUM", "Constant ratios of major ions in seawater are known as", ["Marcet's principle", "Redfield ratio", "Henry's law", "Raoult's law"], "A", "Conservative.", "Ions"],
        ["MEDIUM", "The Redfield ratio C:N:P is", ["106:16:1", "16:106:1", "1:1:1", "50:10:1"], "A", "Plankton.", "Nutrients"],
        ["HARD", "Ocean acidification reduces", ["carbonate ion concentration and CaCO₃ saturation", "dissolved CO₂", "bicarbonate", "salinity"], "A", "CO₂ + CO₃²⁻.", "Carbonate"],
        ["HARD", "The Arabian Sea is known for a pronounced", ["oxygen minimum zone", "ice cover", "low salinity", "deep convection"], "A", "High productivity.", "Gases"],
      ],
    },
    "Biological pump and ocean productivity": {
      lesson: [
        { id: "pp", type: "text", heading: "Productivity", body: "Primary production by phytoplankton in the euphotic zone is limited by light and nutrients; it is high in upwelling and coastal regions and low in subtropical gyres. High-nutrient low-chlorophyll (HNLC) regions are iron-limited. Spring blooms begin when the mixed layer shoals above Sverdrup's critical depth. Secondary production by zooplankton transfers energy up the food web." },
        { id: "bp", type: "table", caption: "Pumps and terms", headers: ["Term", "Meaning"], rows: [["New vs regenerated production", "Supported by new (nitrate) vs recycled (ammonium) nutrients; f-ratio = new/total"], ["Biological pump", "Export of organic carbon (marine snow, faecal pellets) to depth"], ["Carbonate counter-pump", "CaCO₃ formation releases CO₂"], ["Microbial loop", "Bacteria recycle dissolved organic matter"], ["Measurement", "¹⁴C uptake, chlorophyll, satellite ocean colour"]] },
      ],
      mcqs: [
        ["EASY", "Primary production in the ocean is carried out mainly by", ["phytoplankton", "fish", "zooplankton", "bacteria only"], "A", "Photosynthesis.", "Productivity"],
        ["EASY", "Upwelling regions have high productivity because", ["nutrients are brought to the surface", "water is warmer", "salinity is low", "light is weaker"], "A", "Nutrient supply.", "Productivity"],
        ["MEDIUM", "HNLC regions are limited mainly by", ["iron", "nitrate", "light only", "phosphate"], "A", "Micronutrient.", "Limitation"],
        ["MEDIUM", "New production 30 and total production 100 give an f-ratio of", ["0.3", "3.3", "0.7", "130"], "A", "New/total.", "Pumps"],
        ["HARD", "The biological pump transfers carbon to depth mainly by", ["sinking organic particles", "upwelling", "evaporation", "tides"], "A", "Export.", "Pumps"],
        ["HARD", "Sverdrup's critical depth hypothesis explains", ["the onset of spring blooms", "tides", "ENSO", "salt fingers"], "A", "Mixed layer vs light.", "Productivity"],
      ],
    },
    "Marine ecology": {
      lesson: [
        { id: "zones", type: "table", caption: "Zones and organisms", headers: ["Category", "Examples"], rows: [["Pelagic zones", "Epipelagic (0–200 m), mesopelagic (to 1000 m), bathypelagic, abyssopelagic, hadal"], ["Neritic vs oceanic", "Over continental shelf vs open ocean"], ["Plankton, nekton, benthos", "Drifters, swimmers, bottom-dwellers"]] },
        { id: "eco", type: "text", heading: "Ecosystems", body: "Coral reefs rely on symbiotic zooxanthellae and bleach when temperatures exceed thresholds; mangroves (Sundarbans), seagrass beds and estuaries are productive nursery habitats; hydrothermal vent communities depend on chemosynthesis. Threats include overfishing, pollution, warming, deoxygenation and acidification." },
      ],
      mcqs: [
        ["EASY", "Free-swimming marine animals such as fish are", ["nekton", "plankton", "benthos", "neuston"], "A", "Definition.", "Organisms"],
        ["EASY", "The sunlit upper 200 m of the ocean is the", ["epipelagic zone", "bathypelagic zone", "hadal zone", "abyssal zone"], "A", "Zones.", "Zones"],
        ["MEDIUM", "Coral bleaching results from loss of", ["symbiotic zooxanthellae", "calcium", "fish", "salt"], "A", "Heat stress.", "Ecosystems"],
        ["MEDIUM", "Hydrothermal vent communities depend on", ["chemosynthesis", "photosynthesis", "detritus from land", "plankton blooms"], "A", "H₂S oxidation.", "Ecosystems"],
        ["HARD", "The world's largest mangrove forest is the", ["Sundarbans", "Pichavaram", "Everglades", "Bhitarkanika"], "A", "India–Bangladesh.", "Ecosystems"],
        ["HARD", "The neritic zone lies", ["over the continental shelf", "in the deep trenches", "in the open ocean beyond the shelf", "below the CCD"], "A", "Definition.", "Zones"],
      ],
    },
  },
};
