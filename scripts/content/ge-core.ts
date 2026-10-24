// GE · Common Section (theory of errors, remote sensing, GNSS, GIS) and Surveying and Mapping topics not shared with
// other branches: lessons and practice MCQs (original content). Keyed by subject, then topic, exactly as in
// db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const GE_CORE: Record<string, Record<string, TopicContent>> = {
  "Theory of Errors": {
    "Accuracy, precision and most probable value": {
      lesson: [
        { id: "def", type: "text", heading: "Definitions", body: "Accuracy is closeness to the true value; precision is closeness of repeated measurements to each other. The most probable value (MPV) of equally reliable observations is their mean; with unequal reliability it is the weighted mean, with weights ∝ 1/σ²." },
        { id: "f", type: "formula", label: "Statistics of observations", expression: "σ = √(Σv²/(n − 1));  σ_mean = σ/√n;  weighted mean = Σwx/Σw;  probable error = 0.6745σ" },
      ],
      mcqs: [
        ["EASY", "Precision describes", ["the closeness of repeated measurements to each other", "closeness to the true value", "instrument cost", "map scale"], "A", "Repeatability.", "Definitions"],
        ["EASY", "The most probable value of equally weighted observations is their", ["arithmetic mean", "median", "maximum", "range"], "A", "Least squares.", "MPV"],
        ["MEDIUM", "Distances 100.12, 100.15, 100.09 and 100.14 m have a standard deviation of about", ["0.026 m", "0.013 m", "0.06 m", "0.002 m"], "A", "√(0.0021/3).", "Statistics"],
        ["MEDIUM", "The standard error of their mean is about", ["0.013 m", "0.026 m", "0.007 m", "0.05 m"], "A", "0.0265/2.", "Statistics"],
        ["HARD", "Angles 30°00′10″ (weight 1) and 30°00′20″ (weight 3) give an MPV of", ["30°00′17.5″", "30°00′15″", "30°00′12.5″", "30°00′20″"], "A", "(10 + 60)/4 seconds.", "Weighted mean"],
        ["HARD", "With σ = 0.0265 m, the probable error is about", ["0.018 m", "0.026 m", "0.040 m", "0.009 m"], "A", "0.6745σ.", "Probable error"],
      ],
    },
    "Errors and their propagation": {
      lesson: [
        { id: "types", type: "table", caption: "Error types", headers: ["Type", "Behaviour"], rows: [["Gross errors (blunders)", "Mistakes; detected by checks"], ["Systematic errors", "Same sign; accumulate ∝ n; corrected by formula (tape length, temperature, sag, tension)"], ["Random errors", "Compensating; grow ∝ √n"]] },
        { id: "prop", type: "formula", label: "Propagation", expression: "sum: σ = √Σσᵢ²;  n equal parts: σ√n;  product A = ab: σ_A = √((bσ_a)² + (aσ_b)²)" },
        { id: "tape", type: "formula", label: "Tape corrections", expression: "temperature C_t = αL(T − T₀);  sag C_s = w²L³/(24P²)" },
      ],
      mcqs: [
        ["EASY", "Systematic errors", ["accumulate with the same sign", "cancel out over many measurements", "are blunders", "cannot be corrected"], "A", "Cumulative.", "Types"],
        ["EASY", "Random errors over n equal measurements grow as", ["√n", "n", "n²", "1/n"], "A", "Compensating.", "Propagation"],
        ["MEDIUM", "A 30 m steel tape (α = 11.6 × 10⁻⁶/°C) used 20 °C above standard needs a correction of about", ["+7.0 mm", "+0.7 mm", "+70 mm", "−7.0 mm"], "A", "11.6e-6 × 30 × 20.", "Temperature"],
        ["MEDIUM", "w = 0.2 N/m, L = 30 m and P = 100 N give a sag correction of about", ["4.5 mm", "45 mm", "0.45 mm", "9 mm"], "A", "0.04 × 27 000/(24 × 10⁴).", "Sag"],
        ["HARD", "±5 mm random error per 30 m tape length over 1 km gives about", ["±29 mm", "±167 mm", "±5 mm", "±50 mm"], "A", "5√33.3.", "Propagation"],
        ["HARD", "a = 100 ± 0.02 m and b = 50 ± 0.01 m give an area error of about", ["±1.41 m²", "±2 m²", "±0.03 m²", "±3 m²"], "A", "√(1² + 1²).", "Propagation"],
      ],
    },
    "Least squares adjustment": {
      lesson: [
        { id: "principle", type: "text", heading: "Principle", body: "The best estimates minimise the weighted sum of squared residuals Σwv². With more observations than unknowns (redundancy r = n − u), observation or condition equations give the normal equations AᵀWAx = AᵀWl." },
        { id: "tri", type: "formula", label: "Triangle closure", expression: "equal weights: each angle gets −(misclosure)/3;  unequal: corrections ∝ 1/w" },
        { id: "fit", type: "formula", label: "Straight-line fit", expression: "slope = Sxy/Sxx;  intercept = ȳ − slope·x̄" },
      ],
      mcqs: [
        ["EASY", "Least squares adjustment minimises", ["the weighted sum of squared residuals", "the largest residual", "the sum of residuals", "the number of observations"], "A", "Σwv².", "Principle"],
        ["EASY", "Equally weighted angles of a triangle are adjusted by", ["sharing the misclosure equally", "giving it all to one angle", "ignoring it", "doubling it"], "A", "Symmetric.", "Triangle"],
        ["MEDIUM", "Angles 60°00′10″, 59°59′50″ and 60°00′06″ (equal weight) each get a correction of", ["−2″", "+2″", "−6″", "−3″"], "A", "Misclosure +6″.", "Triangle"],
        ["MEDIUM", "With weights 1, 2 and 3, the first angle's correction is about", ["−3.3″", "−2″", "−1.1″", "−6″"], "A", "−6 × 1/1.833.", "Weighted"],
        ["HARD", "Points (0, 1), (1, 2) and (2, 4) give a least-squares slope of", ["1.5", "1.67", "2", "1"], "A", "Sxy = 3, Sxx = 2.", "Line fit"],
        ["HARD", "Five observations with three unknowns have a redundancy of", ["2", "3", "5", "8"], "A", "n − u.", "Redundancy"],
      ],
    },
  },

  "Remote Sensing": {
    "Physical principles and spectral signatures": {
      lesson: [
        { id: "em", type: "formula", label: "Radiation laws", expression: "c = λf;  E = hf;  Wien: λ_max = 2898/T μm;  Stefan–Boltzmann: M = σT⁴;  Rayleigh scattering ∝ λ⁻⁴" },
        { id: "atm", type: "text", heading: "Atmosphere and surfaces", body: "Sensors look through atmospheric windows where absorption is low. Each surface has a spectral signature: vegetation reflects strongly in near-infrared and absorbs red (chlorophyll); water absorbs NIR; dry soil reflectance rises with wavelength." },
      ],
      mcqs: [
        ["EASY", "Healthy vegetation reflects most strongly in the", ["near-infrared", "blue", "red", "thermal infrared"], "A", "Leaf structure.", "Signatures"],
        ["EASY", "Atmospheric windows are wavelength regions where", ["the atmosphere transmits well", "absorption is total", "the sun emits nothing", "radar fails"], "A", "Low absorption.", "Atmosphere"],
        ["MEDIUM", "Earth at 300 K emits most strongly at about", ["9.7 μm", "0.48 μm", "3 μm", "30 μm"], "A", "2898/300.", "Wien"],
        ["MEDIUM", "The Sun at about 6000 K peaks near", ["0.48 μm", "9.7 μm", "1.5 μm", "0.1 μm"], "A", "2898/6000.", "Wien"],
        ["HARD", "Rayleigh scattering at 0.45 μm exceeds that at 0.65 μm by a factor of about", ["4.4", "1.4", "2.1", "9"], "A", "(0.65/0.45)⁴.", "Scattering"],
        ["HARD", "A 0.5 μm photon carries energy of about", ["4.0 × 10⁻¹⁹ J", "4.0 × 10⁻²⁶ J", "6.6 × 10⁻³⁴ J", "2.5 × 10⁻¹⁹ J"], "A", "hc/λ.", "Photons"],
      ],
    },
    "Resolutions, platforms and sensors": {
      lesson: [
        { id: "res", type: "table", caption: "Resolutions", headers: ["Resolution", "Meaning"], rows: [["Spatial", "Ground sample distance: GSD = H × IFOV"], ["Spectral", "Number and width of bands"], ["Radiometric", "Bits per pixel: 2ⁿ levels"], ["Temporal", "Revisit interval"]] },
        { id: "plat", type: "text", heading: "Platforms and sensors", body: "Ground, airborne and spaceborne platforms. Sun-synchronous polar satellites orbit at about 600–900 km; geostationary satellites at 35 786 km. Whiskbroom scanners sweep detectors across track; pushbroom sensors use linear arrays. Passive sensors record reflected or emitted energy; active sensors (radar, LiDAR) illuminate the scene." },
        { id: "sw", type: "formula", label: "Swath and data volume", expression: "swath = 2H tan(FOV/2);  bytes = rows × columns × bands × bits/8" },
      ],
      mcqs: [
        ["EASY", "A pushbroom sensor images using", ["a linear detector array", "a rotating mirror", "a single detector", "radar pulses"], "A", "Along-track.", "Sensors"],
        ["EASY", "Geostationary satellites orbit at about", ["35 786 km", "700 km", "20 200 km", "384 000 km"], "A", "24 h period.", "Platforms"],
        ["MEDIUM", "IFOV 0.043 mrad from 700 km gives a ground sample of about", ["30 m", "3 m", "300 m", "43 m"], "A", "700 000 × 0.000043.", "Spatial"],
        ["MEDIUM", "A 15° field of view from 700 km gives a swath of about", ["184 km", "92 km", "370 km", "15 km"], "A", "2 × 700 tan 7.5°.", "Swath"],
        ["HARD", "A 6000 × 6000 scene with 7 bands at 8 bits holds about", ["252 MB", "31.5 MB", "2 GB", "36 MB"], "A", "2.52 × 10⁸ bytes.", "Data volume"],
        ["HARD", "A 10-bit sensor records", ["1024 levels", "256 levels", "10 levels", "4096 levels"], "A", "2¹⁰.", "Radiometric"],
      ],
    },
    "Remote sensing data products": {
      lesson: [
        { id: "types", type: "table", caption: "Data types", headers: ["Data", "Feature"], rows: [["Panchromatic", "One broad band, highest spatial detail"], ["Multispectral", "A few broad bands"], ["Hyperspectral", "Hundreds of narrow contiguous bands"], ["Thermal", "Emitted radiation (≈ 8–14 μm), surface temperature"], ["Microwave (SAR)", "Active, all-weather, day and night; backscatter"]] },
        { id: "sar", type: "formula", label: "SAR resolution", expression: "slant-range resolution = cτ/2;  ground range = slant/sin θ_i;  azimuth ≈ L/2 (antenna length)" },
        { id: "lev", type: "text", heading: "Processing levels", body: "Products range from raw (Level 0) through radiometrically and geometrically corrected levels to derived products; pan-sharpening fuses panchromatic detail with multispectral colour." },
      ],
      mcqs: [
        ["EASY", "Synthetic aperture radar can image", ["through cloud, day and night", "only in daylight", "only clear skies", "only thermal emission"], "A", "Active microwave.", "SAR"],
        ["EASY", "Hyperspectral data have", ["hundreds of narrow contiguous bands", "a single broad band", "three bands", "no spectral information"], "A", "Imaging spectroscopy.", "Types"],
        ["MEDIUM", "A 0.1 μs radar pulse gives a slant-range resolution of", ["15 m", "30 m", "3 m", "150 m"], "A", "3 × 10⁸ × 10⁻⁷/2.", "SAR"],
        ["MEDIUM", "A 10 m SAR antenna gives azimuth resolution of about", ["5 m", "10 m", "20 m", "1 m"], "A", "L/2.", "SAR"],
        ["HARD", "At 30° incidence, that 15 m slant resolution is a ground-range resolution of", ["30 m", "15 m", "17.3 m", "7.5 m"], "A", "15/sin 30°.", "SAR"],
        ["HARD", "220 bands spanning 0.4–2.5 μm have a bandwidth of about", ["9.5 nm", "95 nm", "1 nm", "0.95 nm"], "A", "2100 nm/220.", "Hyperspectral"],
      ],
    },
    "Visual and digital image interpretation": {
      lesson: [
        { id: "el", type: "text", heading: "Elements of interpretation", body: "Tone (or colour), texture, shape, size, pattern, shadow, site and association. Regular geometric shapes suggest man-made features; association uses context (e.g. a stadium near roads)." },
        { id: "dig", type: "text", heading: "Digital interpretation", body: "Computer methods classify pixels, detect change (e.g. image differencing with thresholds) and extract features, checked against ground truth. Objects need several pixels to be recognised; a minimum mapping unit of about 2 × 2 pixels is common." },
        { id: "f", type: "formula", label: "Shadow height", expression: "h = L tan(sun elevation)" },
      ],
      mcqs: [
        ["EASY", "Which is an element of visual image interpretation?", ["Texture", "Latitude", "Bit depth", "Datum"], "A", "Tone, texture, shape …", "Elements"],
        ["EASY", "Interpreting a feature from what is around it uses", ["association", "tone", "size", "resolution"], "A", "Context.", "Elements"],
        ["MEDIUM", "A 100 m long field at 5 m resolution spans", ["20 pixels", "5 pixels", "500 pixels", "100 pixels"], "A", "100/5.", "Size"],
        ["MEDIUM", "A 20 m shadow with the sun at 30° elevation implies a height of about", ["11.5 m", "20 m", "34.6 m", "10 m"], "A", "20 tan 30°.", "Shadow"],
        ["HARD", "A 2 × 2 pixel minimum mapping unit at 30 m resolution is about", ["0.36 ha", "0.09 ha", "3.6 ha", "36 ha"], "A", "60 m × 60 m.", "Mapping unit"],
        ["HARD", "Regular geometric shapes in an image usually indicate", ["man-made features", "natural vegetation", "water depth", "clouds"], "A", "Shape element.", "Elements"],
      ],
    },
  },

  GNSS: {
    "GNSS principles and components": {
      lesson: [
        { id: "seg", type: "text", heading: "Segments and systems", body: "Space, control and user segments. Constellations: GPS (USA), GLONASS (Russia), Galileo (EU), BeiDou (China), and India's regional NavIC (IRNSS). GPS satellites orbit at about 20 200 km altitude with a period of about 12 h; L1 is 1575.42 MHz." },
        { id: "pos", type: "formula", label: "Positioning", expression: "pseudorange = c × travel time (biased by receiver clock);  4 satellites solve x, y, z and clock bias" },
      ],
      mcqs: [
        ["EASY", "A 3D GNSS fix needs at least", ["4 satellites", "2 satellites", "3 satellites", "6 satellites"], "A", "x, y, z and clock.", "Positioning"],
        ["EASY", "India's regional satellite navigation system is", ["NavIC", "Galileo", "GLONASS", "BeiDou"], "A", "IRNSS.", "Systems"],
        ["MEDIUM", "A 1 μs timing error corresponds to a range error of about", ["300 m", "3 m", "30 m", "3 km"], "A", "c × 10⁻⁶.", "Pseudorange"],
        ["MEDIUM", "The GPS L1 carrier wavelength is about", ["19 cm", "24 cm", "1.9 m", "1.9 cm"], "A", "c/1575.42 MHz.", "Signals"],
        ["HARD", "An orbit of semi-major axis 26 560 km has a period of about", ["12 h", "24 h", "6 h", "90 min"], "A", "2π√(a³/μ).", "Orbits"],
        ["HARD", "The segment that tracks satellites and uploads ephemerides is the", ["control segment", "user segment", "space segment", "ground truth"], "A", "Monitor stations.", "Segments"],
      ],
    },
    "GNSS data collection and DGPS": {
      lesson: [
        { id: "modes", type: "table", caption: "Survey modes", headers: ["Mode", "Accuracy"], rows: [["Autonomous code", "Several metres"], ["DGPS (code corrections)", "Sub-metre to a few metres"], ["Static / rapid static (carrier phase)", "Millimetres to centimetres"], ["RTK (real-time carrier phase)", "Centimetres within about 10–20 km"], ["PPP, CORS networks", "Centimetre level with precise products"]] },
        { id: "f", type: "formula", label: "Accuracy estimates", expression: "baseline accuracy = a + b × distance (e.g. 5 mm + 1 ppm);  position error ≈ UERE × DOP" },
        { id: "amb", type: "text", heading: "Carrier phase", body: "Carrier-phase methods need integer ambiguity resolution; once fixed they give centimetre accuracy." },
      ],
      mcqs: [
        ["EASY", "RTK surveying uses", ["carrier-phase measurements with a base station", "code only", "no reference station", "radar"], "A", "Real-time kinematic.", "Modes"],
        ["EASY", "DGPS improves accuracy by", ["applying corrections from a known reference station", "using more power", "longer antennas", "ignoring errors"], "A", "Differential corrections.", "DGPS"],
        ["MEDIUM", "At 5 mm + 1 ppm, a 10 km baseline is accurate to about", ["15 mm", "5 mm", "10 mm", "1 cm per km"], "A", "5 + 10 mm.", "Accuracy"],
        ["MEDIUM", "UERE of 5 m with PDOP 2 gives a position error of about", ["10 m", "2.5 m", "7 m", "5 m"], "A", "5 × 2.", "DOP"],
        ["HARD", "Carrier-phase positioning needs", ["integer ambiguity resolution", "no lock on satellites", "only one epoch always", "code smoothing only"], "A", "Unknown whole cycles.", "Carrier phase"],
        ["HARD", "Permanent reference stations streaming corrections form a", ["CORS network", "DEM", "TIN", "GIS overlay"], "A", "Continuously operating.", "Infrastructure"],
      ],
    },
    "GNSS errors and corrections": {
      lesson: [
        { id: "err", type: "table", caption: "Error sources", headers: ["Error", "Mitigation"], rows: [["Satellite clock and orbit", "Broadcast or precise products"], ["Ionospheric delay (∝ 1/f²)", "Dual-frequency ionosphere-free combination"], ["Tropospheric delay (≈ 2.3 m at zenith)", "Models"], ["Multipath", "Choke-ring antennas, site selection"], ["Receiver noise", "Better receivers, averaging"], ["Geometry (DOP)", "Well-spread satellites"]] },
        { id: "f", type: "formula", label: "Ionospheric scaling", expression: "delay_L2/delay_L1 = (f₁/f₂)² = (1575.42/1227.60)² ≈ 1.647;  horizontal error ≈ UERE × HDOP" },
      ],
      mcqs: [
        ["EASY", "Ionospheric delay is largely removed by", ["dual-frequency observations", "a taller antenna", "faster processors", "averaging one frequency"], "A", "Dispersive medium.", "Ionosphere"],
        ["EASY", "Multipath errors come from", ["signals reflected off nearby surfaces", "satellite clocks", "the ionosphere", "datum shifts"], "A", "Reflections.", "Multipath"],
        ["MEDIUM", "The L2/L1 ionospheric delay ratio is about", ["1.65", "1.28", "0.61", "2"], "A", "(1575.42/1227.6)².", "Ionosphere"],
        ["MEDIUM", "If L1 is delayed by 5 m, L2 is delayed by about", ["8.2 m", "3 m", "5 m", "6.4 m"], "A", "5 × 1.647.", "Ionosphere"],
        ["HARD", "Lower DOP values result from", ["satellites spread widely across the sky", "satellites clustered together", "fewer satellites", "low elevation masks only"], "A", "Better geometry.", "DOP"],
        ["HARD", "UERE of 4 m and HDOP 1.5 give a horizontal error of about", ["6 m", "2.7 m", "5.5 m", "4 m"], "A", "4 × 1.5.", "DOP"],
      ],
    },
  },

  GIS: {
    "GIS fundamentals and data sources": {
      lesson: [
        { id: "comp", type: "text", heading: "What a GIS is", body: "Hardware, software, data, people and methods for capturing, storing, analysing and displaying georeferenced data. Spatial data (geometry) is linked to attribute data (tables)." },
        { id: "src", type: "text", heading: "Data sources", body: "Digitised and scanned maps, field surveys, GNSS, remote sensing images and tabular records. Scanned maps are georeferenced with control points." },
        { id: "f", type: "formula", label: "Scanning and digitising resolution", expression: "ground pixel = (25.4/dpi) mm × scale;  digitising error ≈ 0.5 mm × scale" },
      ],
      mcqs: [
        ["EASY", "In GIS, attribute data are", ["descriptive information about features", "coordinates only", "satellite orbits", "map scales"], "A", "Tables.", "Data"],
        ["EASY", "Georeferencing a scanned map means", ["assigning real-world coordinates using control points", "colouring it", "printing it", "compressing it"], "A", "Registration.", "Data"],
        ["MEDIUM", "Scanning a 1:50 000 map at 300 dpi gives ground pixels of about", ["4.2 m", "0.4 m", "42 m", "15 m"], "A", "0.0847 mm × 50 000.", "Scanning"],
        ["MEDIUM", "A 0.5 mm digitising error on a 1:50 000 map is about", ["25 m", "2.5 m", "250 m", "50 m"], "A", "0.5 mm × 50 000.", "Digitising"],
        ["HARD", "The same error on a 1:25 000 map is", ["12.5 m", "25 m", "6.25 m", "50 m"], "A", "Half.", "Digitising"],
        ["HARD", "Which is not a core GIS component?", ["A seismograph", "Data", "Software", "People"], "A", "Five components.", "Components"],
      ],
    },
    "Spatial data models and structures": {
      lesson: [
        { id: "models", type: "table", caption: "Data models", headers: ["Model", "Represents"], rows: [["Vector", "Points, lines, polygons by coordinates; topology (arc–node) stores connectivity and adjacency"], ["Raster", "Grid of cells with values"], ["TIN", "Triangulated surface for terrain"]] },
        { id: "struct", type: "text", heading: "Raster structures", body: "Full grids, run-length encoding (store value and run length), chain codes and quadtrees (recursive quartering) save space for areas of uniform value." },
      ],
      mcqs: [
        ["EASY", "Vector data store features as", ["coordinates of points, lines and polygons", "grid cells", "pixels only", "colours"], "A", "Geometry.", "Models"],
        ["EASY", "Raster data represent space as", ["a grid of cells", "lines only", "text", "polygons only"], "A", "Cells.", "Models"],
        ["MEDIUM", "A 10 000 × 10 000 one-byte raster needs about", ["100 MB", "10 MB", "1 GB", "10 KB"], "A", "10⁸ bytes.", "Storage"],
        ["MEDIUM", "Run-length encoding of the row AAAABBBCCA gives", ["4 runs", "10 runs", "3 runs", "2 runs"], "A", "A4 B3 C2 A1.", "RLE"],
        ["HARD", "An 8 × 8 raster can be split in a quadtree down to single cells in", ["3 levels below the root", "8 levels", "2 levels", "64 levels"], "A", "log₂ 8.", "Quadtree"],
        ["HARD", "Topology in vector data records", ["connectivity and adjacency", "colour", "file size", "map projection only"], "A", "Arc–node relations.", "Topology"],
      ],
    },
    "Spatial databases": {
      lesson: [
        { id: "db", type: "text", heading: "Databases", body: "Hierarchical, network, relational and object-relational DBMS. GIS often uses a georelational model (geometry linked to attribute tables by a unique ID) or a spatial DBMS such as PostGIS with spatial SQL (ST_Intersects, ST_Buffer)." },
        { id: "idx", type: "text", heading: "Spatial indexing", body: "R-trees (nested minimum bounding rectangles) and quadtrees speed up spatial queries from a linear scan to roughly logarithmic search." },
      ],
      mcqs: [
        ["EASY", "Most GIS attribute data are stored in", ["relational tables", "audio files", "raster bands only", "paper"], "A", "Rows and columns.", "Databases"],
        ["EASY", "PostGIS adds spatial capability to", ["PostgreSQL", "Excel", "Fortran", "HTML"], "A", "Spatial extension.", "Software"],
        ["MEDIUM", "A balanced index over 10⁶ records needs about how many comparisons?", ["20", "1000", "10⁶", "2"], "A", "log₂ 10⁶.", "Indexing"],
        ["MEDIUM", "A primary key must be", ["unique for each record", "repeated", "spatial", "null"], "A", "Identifier.", "Keys"],
        ["HARD", "An R-tree indexes features by", ["minimum bounding rectangles", "colour", "attribute names", "file dates"], "A", "MBRs.", "Indexing"],
        ["HARD", "In the georelational model, geometry and attributes are linked by", ["a unique feature ID", "colour", "map scale", "projection"], "A", "Shared key.", "Model"],
      ],
    },
    "Spatial interpolation, buffer and overlay": {
      lesson: [
        { id: "interp", type: "text", heading: "Interpolation", body: "Nearest neighbour (Thiessen polygons), inverse distance weighting, splines and kriging estimate values at unsampled places." },
        { id: "buf", type: "formula", label: "Buffers", expression: "point: πr²;  line of length L: 2rL + πr²" },
        { id: "ov", type: "text", heading: "Overlay", body: "Vector overlay (union, intersect, identity, erase) and raster map algebra (Boolean AND/OR, weighted sums for suitability)." },
      ],
      mcqs: [
        ["EASY", "Thiessen polygons assign each location to", ["the nearest sample point", "the average of all points", "the highest value", "a random point"], "A", "Proximity.", "Interpolation"],
        ["EASY", "The intersect overlay keeps", ["areas common to both layers", "all areas of both", "only the first layer", "nothing"], "A", "AND.", "Overlay"],
        ["MEDIUM", "A 100 m buffer round a point covers about", ["31 400 m²", "10 000 m²", "628 m²", "3140 m²"], "A", "π × 100².", "Buffer"],
        ["MEDIUM", "A 50 m buffer round a 1 km straight line covers about", ["107 900 m²", "100 000 m²", "50 000 m²", "7850 m²"], "A", "2 × 50 × 1000 + π × 2500.", "Buffer"],
        ["HARD", "IDW (power 2) from 2 at 10 m and 4 at 20 m estimates", ["2.4", "3", "2.67", "3.2"], "A", "(0.02 + 0.01)/0.0125.", "Interpolation"],
        ["HARD", "Weights 0.5, 0.3 and 0.2 on scores 8, 6 and 4 give a suitability of", ["6.6", "6", "18", "7"], "A", "4 + 1.8 + 0.8.", "Map algebra"],
      ],
    },
    "Terrain modelling and network analysis": {
      lesson: [
        { id: "ter", type: "formula", label: "Slope from a DEM", expression: "slope = tan⁻¹√((∂z/∂x)² + (∂z/∂y)²);  percent slope = 100 tan(slope)" },
        { id: "der", type: "text", heading: "Terrain products", body: "Aspect, hillshade, viewsheds, and hydrology: D8 flow direction sends flow to the steepest of eight neighbours, then flow accumulation and watersheds." },
        { id: "net", type: "text", heading: "Network analysis", body: "Shortest paths (Dijkstra), closest facility, service areas and routing on networks with impedances such as distance or travel time." },
      ],
      mcqs: [
        ["EASY", "The D8 method assigns flow to", ["the steepest-descent neighbour of eight", "all neighbours equally", "the highest neighbour", "a random neighbour"], "A", "Single direction.", "Hydrology"],
        ["EASY", "A viewshed shows", ["areas visible from a point", "rainfall", "soil types", "road speeds"], "A", "Line of sight.", "Terrain"],
        ["MEDIUM", "∂z/∂x = 1 and ∂z/∂y = 0 give a slope of", ["45°", "90°", "30°", "1°"], "A", "tan⁻¹ 1.", "Slope"],
        ["MEDIUM", "∂z/∂x = 1 and ∂z/∂y = 0.5 give a slope of about", ["48°", "45°", "63°", "27°"], "A", "tan⁻¹ 1.118.", "Slope"],
        ["HARD", "Edges A–B 4, A–C 2, C–B 1, B–D 5 and C–D 8 give a shortest A–D path of", ["8", "9", "10", "7"], "A", "A–C–B–D.", "Dijkstra"],
        ["HARD", "A 45° slope is a percent slope of", ["100%", "45%", "50%", "141%"], "A", "100 tan 45°.", "Slope"],
      ],
    },
  },

  "Maps and Projections": {
    "Map sheet numbering and plotting accuracy": {
      lesson: [
        { id: "soi", type: "table", caption: "Survey of India sheet system", headers: ["Scale", "Extent", "Division"], rows: [["1:1 000 000", "4° × 4°", "International series"], ["1:250 000", "1° × 1°", "16 per million sheet (A–P)"], ["1:50 000", "15′ × 15′", "16 per degree sheet (1–16)"], ["1:25 000", "7.5′ × 7.5′", "4 per 1:50 000 sheet (NE, NW, SE, SW)"]] },
        { id: "acc", type: "formula", label: "Plotting accuracy", expression: "ground accuracy ≈ 0.25 mm × scale denominator" },
      ],
      mcqs: [
        ["EASY", "A 1:250 000 Survey of India degree sheet covers", ["1° × 1°", "4° × 4°", "15′ × 15′", "7.5′ × 7.5′"], "A", "Degree sheet.", "Sheets"],
        ["EASY", "A degree sheet contains how many 1:50 000 sheets?", ["16", "4", "64", "9"], "A", "4 × 4.", "Sheets"],
        ["MEDIUM", "At 0.25 mm plotting accuracy, a 1:50 000 map is accurate to about", ["12.5 m", "25 m", "1.25 m", "50 m"], "A", "0.25 mm × 50 000.", "Accuracy"],
        ["MEDIUM", "A 15′ sheet spans north–south about", ["27.8 km", "15 km", "111 km", "55 km"], "A", "15 × 1.853 km.", "Extent"],
        ["HARD", "A 1:50 000 sheet divides into how many 1:25 000 sheets?", ["4", "16", "2", "8"], "A", "NE, NW, SE, SW.", "Sheets"],
        ["HARD", "A 1:10 000 map has a plotting accuracy of about", ["2.5 m", "25 m", "0.25 m", "10 m"], "A", "0.25 mm × 10 000.", "Accuracy"],
      ],
    },
    "Coordinate systems and datums: geoid, spheroid and WGS-84": {
      lesson: [
        { id: "surf", type: "text", heading: "Reference surfaces", body: "The geoid is the equipotential surface approximating mean sea level; the reference ellipsoid (spheroid) approximates it mathematically. WGS-84 (a = 6 378 137 m, 1/f = 298.257223563) is the global datum used by GPS; India historically used the Everest spheroid." },
        { id: "f", type: "formula", label: "Relations", expression: "orthometric height H = h − N (ellipsoidal height minus geoid undulation);  b = a(1 − f);  UTM zone = ⌊(λ + 180)/6⌋ + 1 (6° zones, scale factor 0.9996, false easting 500 000 m)" },
      ],
      mcqs: [
        ["EASY", "The geoid approximates", ["mean sea level", "the land surface", "the ellipsoid exactly", "the troposphere"], "A", "Equipotential surface.", "Surfaces"],
        ["EASY", "GPS coordinates are referred to the", ["WGS-84 datum", "Everest datum", "local tide gauge only", "Moon"], "A", "Global datum.", "Datums"],
        ["MEDIUM", "Ellipsoidal height 150 m with geoid undulation −90 m gives an orthometric height of", ["240 m", "60 m", "150 m", "−60 m"], "A", "150 − (−90).", "Heights"],
        ["MEDIUM", "Longitude 77°E lies in UTM zone", ["43", "42", "44", "13"], "A", "⌊257/6⌋ + 1.", "UTM"],
        ["HARD", "The WGS-84 semi-minor axis is about", ["6 356 752 m", "6 378 137 m", "6 371 000 m", "6 400 000 m"], "A", "a(1 − f).", "Ellipsoid"],
        ["HARD", "One minute of latitude is about", ["1.85 km", "111 km", "30 m", "18.5 km"], "A", "111/60 km.", "Coordinates"],
      ],
    },
  },

  "Land Surveying": {
    "Compass surveying": {
      lesson: [
        { id: "types", type: "text", heading: "Compasses and bearings", body: "The prismatic compass reads whole-circle bearings (0–360°); the surveyor's compass reads reduced (quadrantal) bearings such as N30°E. True bearing = magnetic bearing + declination (east positive)." },
        { id: "la", type: "text", heading: "Local attraction", body: "Nearby iron or electric currents deflect the needle at a station. If a line's fore and back bearings differ by exactly 180°, both ends are free; corrections are carried from the free station." },
        { id: "f", type: "formula", label: "Included angle", expression: "angle BAC = bearing AC − bearing AB" },
      ],
      mcqs: [
        ["EASY", "A prismatic compass reads bearings in the", ["whole-circle system", "quadrantal system", "grads only", "degrees of latitude"], "A", "0–360°.", "Bearings"],
        ["EASY", "Local attraction is caused by", ["nearby magnetic materials", "temperature", "map scale", "tape sag"], "A", "Needle deflection.", "Errors"],
        ["MEDIUM", "A whole-circle bearing of 210° is the reduced bearing", ["S30°W", "S30°E", "N30°W", "N60°W"], "A", "210 − 180.", "Bearings"],
        ["MEDIUM", "A magnetic bearing of 45° with 2°E declination is a true bearing of", ["47°", "43°", "45°", "92°"], "A", "45 + 2.", "Declination"],
        ["HARD", "Bearings AB = 30° and AC = 110° give an included angle BAC of", ["80°", "140°", "40°", "70°"], "A", "110 − 30.", "Angles"],
        ["HARD", "AB fore bearing 60° (A free) and back bearing 242° mean the bearing at B should be corrected to", ["240°", "242°", "62°", "238°"], "A", "FB ± 180°.", "Local attraction"],
      ],
    },
    "Theodolite and trigonometric levelling": {
      lesson: [
        { id: "theo", type: "text", heading: "Theodolite practice", body: "Observing on both faces (left and right) and averaging removes collimation, trunnion-axis and index errors. Repetition accumulates an angle several times on the circle; reiteration measures a round of angles from different zeros." },
        { id: "trig", type: "formula", label: "Trigonometric levelling", expression: "Δh = D tan α + h_i − h_t + 0.0673D² (m, D in km; combined curvature and refraction)" },
      ],
      mcqs: [
        ["EASY", "Averaging face-left and face-right readings removes", ["collimation and trunnion-axis errors", "all random errors", "local attraction", "tape sag"], "A", "Instrumental errors.", "Theodolite"],
        ["EASY", "The repetition method of measuring angles", ["adds the angle several times on the circle", "uses a compass", "measures distances", "needs no levelling"], "A", "Improves precision.", "Theodolite"],
        ["MEDIUM", "A vertical angle of 5° over 500 m horizontal gives a height difference of about", ["43.7 m", "41.6 m", "5 m", "500 m"], "A", "500 tan 5°.", "Trigonometric levelling"],
        ["MEDIUM", "The combined curvature and refraction correction at 1 km is about", ["0.067 m", "0.67 m", "6.7 m", "0.0067 m"], "A", "0.0673 × 1².", "Corrections"],
        ["HARD", "Six repetitions totalling 182°15′00″ give an angle of", ["30°22′30″", "30°15′00″", "182°15′", "30°20′00″"], "A", "182.25°/6.", "Repetition"],
        ["HARD", "At 500 m, the combined correction is about", ["0.017 m", "0.067 m", "0.0034 m", "0.17 m"], "A", "0.0673 × 0.25.", "Corrections"],
      ],
    },
    "Trilateration and COGO": {
      lesson: [
        { id: "tri", type: "text", heading: "Trilateration", body: "With EDM, triangles are fixed by measuring all sides; angles follow from the cosine rule." },
        { id: "cogo", type: "formula", label: "COGO computations", expression: "inverse: d = √(ΔE² + ΔN²), bearing = tan⁻¹(ΔE/ΔN);  cosine rule: cos C = (a² + b² − c²)/(2ab);  area = ½|Σ(xᵢy_{i+1} − x_{i+1}yᵢ)|" },
      ],
      mcqs: [
        ["EASY", "Trilateration fixes points by measuring", ["distances", "only angles", "only heights", "bearings with a compass"], "A", "Side lengths.", "Trilateration"],
        ["EASY", "The COGO 'inverse' computes", ["distance and bearing from two coordinate pairs", "coordinates from a map", "heights from levels", "areas from photos"], "A", "Coordinate geometry.", "COGO"],
        ["MEDIUM", "A (1000, 1000) to B (1300, 1400) is a distance of", ["500 m", "700 m", "300 m", "400 m"], "A", "√(300² + 400²).", "Inverse"],
        ["MEDIUM", "Its bearing (from north) is about", ["36.9°", "53.1°", "45°", "30°"], "A", "tan⁻¹(300/400).", "Inverse"],
        ["HARD", "A triangle with sides 7, 8 and 9 has an angle opposite the 9 side of about", ["73.4°", "60°", "58.4°", "48.2°"], "A", "cos⁻¹(32/112).", "Cosine rule"],
        ["HARD", "The polygon (0, 0), (100, 0), (100, 50), (0, 50) has an area of", ["5000 m²", "10 000 m²", "2500 m²", "150 m²"], "A", "Shoelace.", "Area"],
      ],
    },
  },

  "Aerial Photogrammetry": {
    "Photo scale and flying height": {
      lesson: [
        { id: "scale", type: "formula", label: "Scale of a vertical photograph", expression: "S = f/(H − h)  (H above datum, h ground elevation)" },
        { id: "plan", type: "formula", label: "Flight planning", expression: "ground coverage = photo size/S;  air base B = (1 − forward overlap) × coverage;  strip spacing = (1 − side overlap) × coverage" },
        { id: "types", type: "text", heading: "Photographs", body: "Vertical, low-oblique and high-oblique photographs. Forward overlap of about 60% gives stereo pairs; side overlap of about 30% joins strips." },
      ],
      mcqs: [
        ["EASY", "The scale of a vertical photograph is", ["f/(H − h)", "H/f", "f × H", "h/H"], "A", "Similar triangles.", "Scale"],
        ["EASY", "Forward overlap for stereo mapping is typically about", ["60%", "10%", "30%", "90%"], "A", "Stereo coverage.", "Overlap"],
        ["MEDIUM", "f = 152 mm, H = 3200 m and h = 160 m give a scale of", ["1:20 000", "1:21 000", "1:2000", "1:15 000"], "A", "0.152/3040.", "Scale"],
        ["MEDIUM", "A 23 cm photo at that scale covers on the ground", ["4.6 km", "2.3 km", "46 km", "0.46 km"], "A", "0.23 × 20 000.", "Coverage"],
        ["HARD", "With 60% forward overlap, the air base is", ["1840 m", "2760 m", "4600 m", "920 m"], "A", "0.4 × 4600.", "Flight planning"],
        ["HARD", "With 30% side overlap, flight lines are spaced", ["3220 m", "1380 m", "4600 m", "2300 m"], "A", "0.7 × 4600.", "Flight planning"],
      ],
    },
    "Relief displacement": {
      lesson: [
        { id: "f", type: "formula", label: "Relief displacement on a vertical photo", expression: "d = rh/H  ⇒  h = dH/r" },
        { id: "txt", type: "text", heading: "Behaviour", body: "Objects above the datum lean radially outward from the nadir (principal point on a truly vertical photo); displacement is zero at the nadir, grows with radial distance and object height, and falls with flying height." },
      ],
      mcqs: [
        ["EASY", "Relief displacement on a vertical photograph is directed", ["radially from the nadir", "along the flight line only", "towards the nadir always for tall objects", "randomly"], "A", "Radial.", "Behaviour"],
        ["EASY", "Relief displacement is zero", ["at the nadir point", "at the photo edge", "for all buildings", "at high altitude only"], "A", "r = 0.", "Behaviour"],
        ["MEDIUM", "r = 90 mm, h = 50 m and H = 3000 m give a displacement of", ["1.5 mm", "15 mm", "0.15 mm", "3 mm"], "A", "90 × 50/3000.", "Displacement"],
        ["MEDIUM", "d = 2 mm at r = 80 mm with H = 2000 m means a height of", ["50 m", "25 m", "100 m", "40 m"], "A", "2 × 2000/80.", "Height"],
        ["HARD", "Doubling the radial distance of a building changes its displacement by", ["2×", "4×", "½×", "no change"], "A", "d ∝ r.", "Behaviour"],
        ["HARD", "Flying lower (same object) makes relief displacement", ["larger", "smaller", "zero", "unchanged"], "A", "d ∝ 1/H.", "Behaviour"],
      ],
    },
    "Stereoscopy and parallax heights": {
      lesson: [
        { id: "st", type: "text", heading: "Stereoscopy", body: "Overlapping photos viewed with a stereoscope give a 3D model. Absolute x-parallax (along the flight line) increases with ground height; a parallax bar measures parallax differences." },
        { id: "f", type: "formula", label: "Heights from parallax", expression: "h = H − Bf/p;  h_B − h_A = (H − h_A)Δp/(p_A + Δp)" },
        { id: "bh", type: "callout", variant: "tip", body: "A larger base-to-height ratio B/H improves height accuracy." },
      ],
      mcqs: [
        ["EASY", "Stereoscopic viewing needs", ["overlapping photographs", "a single photo", "radar images only", "a map"], "A", "Two viewpoints.", "Stereoscopy"],
        ["EASY", "A parallax bar measures", ["parallax differences", "photo scale", "tilt", "film speed"], "A", "Stereo measurement.", "Parallax"],
        ["MEDIUM", "H = 3000 m, p_A = 90 mm and Δp = 2 mm give a height difference of about", ["65 m", "67 m", "60 m", "130 m"], "A", "3000 × 2/92.", "Parallax heights"],
        ["MEDIUM", "B = 1800 m, f = 152 mm, p = 92 mm and H = 3000 m give a ground height of about", ["26 m", "300 m", "2974 m", "0"], "A", "3000 − 2974.", "Parallax heights"],
        ["HARD", "Height accuracy improves with a larger", ["base-to-height ratio", "photo scale denominator", "flying height alone", "film grain"], "A", "Stronger geometry.", "Accuracy"],
        ["HARD", "Absolute x-parallax is measured", ["parallel to the flight line", "perpendicular to the flight line", "vertically", "on one photo only"], "A", "Along the base.", "Parallax"],
      ],
    },
    "Digital elevation models": {
      lesson: [
        { id: "types", type: "table", caption: "Surface models", headers: ["Model", "Represents"], rows: [["DSM", "Top surface including buildings and trees"], ["DTM", "Bare earth"], ["DEM", "General term, often bare earth"]] },
        { id: "src", type: "text", heading: "Sources", body: "Stereo photogrammetry, LiDAR, radar interferometry (InSAR, e.g. SRTM), and contour digitising. DEMs feed slope, contours and orthophotos." },
        { id: "f", type: "formula", label: "Accuracy and size", expression: "RMSE = √(Σe²/n);  points = density × area;  grid bytes = cells × bytes per cell" },
      ],
      mcqs: [
        ["EASY", "A digital surface model includes", ["buildings and trees", "bare earth only", "underground pipes", "only water"], "A", "Top surface.", "Models"],
        ["EASY", "SRTM elevations were produced by", ["radar interferometry", "LiDAR", "photogrammetry only", "levelling"], "A", "InSAR.", "Sources"],
        ["MEDIUM", "Check errors of 1, −2, 2 and −1 m give an RMSE of about", ["1.58 m", "0 m", "1.5 m", "2 m"], "A", "√(10/4).", "Accuracy"],
        ["MEDIUM", "LiDAR at 4 points/m² over 1 km² collects", ["4 million points", "400 000 points", "4000 points", "40 million points"], "A", "4 × 10⁶.", "LiDAR"],
        ["HARD", "A 1 m grid over 1 km² with 4-byte values needs about", ["4 MB", "1 MB", "40 MB", "400 KB"], "A", "10⁶ × 4.", "Storage"],
        ["HARD", "A DTM represents", ["the bare-earth surface", "rooftops", "tree canopy", "water depth"], "A", "Terrain.", "Models"],
      ],
    },
  },
};
