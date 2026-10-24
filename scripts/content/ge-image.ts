// GE · Image Processing and Analysis topics not shared with other branches: lessons and practice MCQs (original
// content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const GE_IMAGE: Record<string, Record<string, TopicContent>> = {
  "Signals and Sampling": {
    "Quantization and convolution in images": {
      lesson: [
        { id: "q", type: "formula", label: "Quantization", expression: "levels = 2ᵇ;  step Δ = range/2ᵇ;  RMS error = Δ/√12;  SQNR ≈ 6.02b + 1.76 dB" },
        { id: "conv", type: "formula", label: "Convolution (linear shift-invariant systems)", expression: "g[n] = Σ f[k]h[n − k];  output length = N + M − 1;  2D filters slide a kernel over the image" },
        { id: "txt", type: "text", heading: "From scene to image", body: "Sampling fixes the pixel spacing (spatial resolution); quantization fixes the number of grey levels (radiometric resolution). Filtering an image is a convolution with a kernel, and an LSI system is fully described by its impulse response." },
      ],
      mcqs: [
        ["EASY", "Quantization in imaging means", ["mapping continuous values to discrete levels", "choosing pixel spacing", "compressing files", "rotating images"], "A", "Grey levels.", "Quantization"],
        ["EASY", "Convolving sequences of lengths N and M gives a length of", ["N + M − 1", "N × M", "N + M", "max(N, M)"], "A", "Full convolution.", "Convolution"],
        ["MEDIUM", "[1, 2, 3] convolved with [1, 1] gives", ["[1, 3, 5, 3]", "[1, 2, 3, 3]", "[3, 5, 3]", "[1, 3, 5]"], "A", "Sum of shifted copies.", "Convolution"],
        ["MEDIUM", "An ideal 8-bit quantizer has an SQNR of about", ["49.9 dB", "48 dB", "8 dB", "96 dB"], "A", "6.02 × 8 + 1.76.", "Quantization"],
        ["HARD", "A range of 25.6 units at 8 bits has an RMS quantization error of about", ["0.029", "0.1", "0.05", "0.0039"], "A", "0.1/√12.", "Quantization"],
        ["HARD", "A 12-bit sensor provides", ["4096 levels", "1024 levels", "256 levels", "12 levels"], "A", "2¹².", "Quantization"],
      ],
    },
  },

  "Digital Image Processing": {
    "Image histograms and scattergrams": {
      lesson: [
        { id: "hist", type: "text", heading: "Histograms", body: "A histogram counts pixels at each digital number (DN). Its spread shows contrast, its peaks show dominant covers, and a bimodal histogram (e.g. land and water) suggests a threshold between the modes. Cumulative histograms drive equalisation." },
        { id: "scat", type: "text", heading: "Scattergrams", body: "A scattergram plots pixel values of one band against another (feature space). Clusters reveal classes; points spread along the diagonal show strongly correlated bands; the red–NIR plot shows the soil line and vegetation." },
      ],
      mcqs: [
        ["EASY", "An image histogram shows", ["how many pixels have each DN", "pixel locations", "map projection", "sensor orbit"], "A", "Frequency distribution.", "Histogram"],
        ["EASY", "A bimodal histogram (land and water) suggests", ["a threshold between the two peaks", "no contrast", "a single class", "noise only"], "A", "Two populations.", "Histogram"],
        ["MEDIUM", "DNs 10, 10, 20, 30, 30, 30, 40, 50 have a mean of", ["27.5", "30", "25", "28"], "A", "220/8.", "Statistics"],
        ["MEDIUM", "Their median is", ["30", "27.5", "25", "20"], "A", "Average of 4th and 5th values.", "Statistics"],
        ["HARD", "The fraction of those pixels with DN ≤ 30 is", ["75%", "50%", "62.5%", "87.5%"], "A", "6/8.", "Cumulative"],
        ["HARD", "Points lying close to the diagonal of a two-band scattergram indicate", ["highly correlated bands", "uncorrelated bands", "noise", "cloud"], "A", "Redundancy.", "Scattergram"],
      ],
    },
    "Image statistics: variance–covariance and correlation": {
      lesson: [
        { id: "f", type: "formula", label: "Band statistics", expression: "cov(X, Y) = Σ(x − x̄)(y − ȳ)/(n − 1);  r = cov/(σ_Xσ_Y);  variances lie on the diagonal of the symmetric covariance matrix" },
        { id: "use", type: "text", heading: "Uses", body: "High inter-band correlation means redundant information; the covariance matrix drives PCA and maximum-likelihood classification. The optimum index factor OIF = Σσᵢ/Σ|rᵢⱼ| ranks three-band combinations for display." },
      ],
      mcqs: [
        ["EASY", "A variance–covariance matrix of image bands is", ["symmetric", "always diagonal", "always zero", "non-square"], "A", "cov(X, Y) = cov(Y, X).", "Matrices"],
        ["EASY", "High correlation between two bands indicates", ["redundant information", "independent information", "noise", "no data"], "A", "Overlap.", "Correlation"],
        ["MEDIUM", "Bands [2, 4, 6, 8] and [1, 3, 5, 9] have a covariance of about", ["8.67", "6.5", "26", "11.7"], "A", "26/3.", "Covariance"],
        ["MEDIUM", "Their correlation coefficient is about", ["0.98", "0.74", "0.50", "1.30"], "A", "8.67/√(6.67 × 11.67).", "Correlation"],
        ["HARD", "Bands with σ = 10, 20, 30 and pairwise |r| = 0.5, 0.6, 0.9 give an OIF of", ["30", "20", "60", "2"], "A", "60/2.0.", "OIF"],
        ["HARD", "The diagonal of the covariance matrix holds", ["band variances", "correlations", "means", "zeros"], "A", "cov(X, X).", "Matrices"],
      ],
    },
  },

  "Image Corrections": {
    "Radiometric corrections": {
      lesson: [
        { id: "cal", type: "formula", label: "Calibration and reflectance", expression: "L = gain × DN + offset;  TOA reflectance ρ = πLd²/(ESUN cos θ_s)" },
        { id: "atm", type: "text", heading: "Atmospheric and sensor effects", body: "Dark-object subtraction removes additive haze (path radiance) by subtracting the darkest pixel value; full models (e.g. radiative transfer) give surface reflectance. Sun-angle normalisation, destriping and replacing dropped lines fix illumination and detector problems." },
      ],
      mcqs: [
        ["EASY", "Converting DN to radiance uses", ["the sensor gain and offset", "map projection", "GCPs", "the histogram"], "A", "Calibration.", "Calibration"],
        ["EASY", "Dark-object subtraction corrects mainly for", ["atmospheric haze (path radiance)", "geometric distortion", "striping", "map datum"], "A", "Additive offset.", "Atmosphere"],
        ["MEDIUM", "Gain 0.5, offset 2 and DN 100 give a radiance of", ["52", "50", "102", "200"], "A", "0.5 × 100 + 2.", "Calibration"],
        ["MEDIUM", "L = 52, d = 1 AU, ESUN = 1550 and θ_s = 30° give a TOA reflectance of about", ["0.12", "0.034", "0.21", "0.52"], "A", "π × 52/(1550 × 0.866).", "Reflectance"],
        ["HARD", "A pixel of DN 100 where the darkest object reads 12 becomes", ["88", "112", "100", "12"], "A", "100 − 12.", "Dark object"],
        ["HARD", "Regular bright and dark lines from unequal detectors are removed by", ["destriping", "resampling", "PCA", "buffering"], "A", "Detector normalisation.", "Sensor errors"],
      ],
    },
    "Geometric correction, registration and resampling": {
      lesson: [
        { id: "gcp", type: "text", heading: "Rectification", body: "Ground control points relate image and map coordinates through a polynomial transformation; an order-n polynomial needs at least (n + 1)(n + 2)/2 GCPs (3 for affine, 6 for second order). Keep the GCP RMS error below about half a pixel. Image-to-image registration aligns scenes for change detection." },
        { id: "res", type: "table", caption: "Resampling", headers: ["Method", "Neighbours", "Notes"], rows: [["Nearest neighbour", "1", "Keeps original DNs; blocky"], ["Bilinear", "4", "Smooth, alters values"], ["Cubic convolution", "16", "Sharper, alters values"]] },
      ],
      mcqs: [
        ["EASY", "Nearest-neighbour resampling", ["preserves the original DN values", "averages 16 pixels", "blurs edges strongly", "needs no GCPs"], "A", "Picks the closest pixel.", "Resampling"],
        ["EASY", "A first-order (affine) transformation needs at least", ["3 GCPs", "1 GCP", "6 GCPs", "10 GCPs"], "A", "Six coefficients.", "GCPs"],
        ["MEDIUM", "Bilinear interpolation of 10, 20, 30, 40 at the cell centre gives", ["25", "20", "30", "22.5"], "A", "Average of four.", "Bilinear"],
        ["MEDIUM", "At (0.25, 0.5) with 10 at (0, 0), 20 at (1, 0), 30 at (0, 1) and 40 at (1, 1), the value is", ["22.5", "25", "20", "27.5"], "A", "12.5 and 32.5 averaged.", "Bilinear"],
        ["HARD", "A second-order polynomial needs at least", ["6 GCPs", "3 GCPs", "4 GCPs", "10 GCPs"], "A", "(3 × 4)/2.", "GCPs"],
        ["HARD", "Cubic convolution uses", ["16 neighbouring pixels", "4", "1", "9"], "A", "4 × 4 window.", "Resampling"],
      ],
    },
  },

  "Image Enhancement": {
    "Contrast enhancement": {
      lesson: [
        { id: "lin", type: "formula", label: "Linear stretch", expression: "DN′ = (DN − min)/(max − min) × 255" },
        { id: "nl", type: "text", heading: "Other methods", body: "Saturation (percentage) stretches clip the histogram tails before stretching; piecewise stretches treat ranges differently; histogram equalisation (DN′ = (L − 1) × CDF) spreads values to flatten the histogram; logarithmic and gamma stretches emphasise dark or bright ranges." },
      ],
      mcqs: [
        ["EASY", "A linear contrast stretch", ["expands the DN range to fill the display range", "removes noise", "changes geometry", "classifies pixels"], "A", "Uses full 0–255.", "Linear"],
        ["EASY", "Histogram equalisation tends to make the histogram", ["flatter", "narrower", "bimodal", "empty"], "A", "Uses CDF.", "Equalisation"],
        ["MEDIUM", "With min 40 and max 120, DN 80 stretches to", ["127.5", "80", "255", "100"], "A", "40/80 × 255.", "Linear"],
        ["MEDIUM", "In the same stretch, DN 100 becomes about", ["191", "150", "213", "100"], "A", "60/80 × 255.", "Linear"],
        ["HARD", "Equalisation maps a DN with CDF 0.6 (8-bit) to", ["153", "128", "60", "200"], "A", "255 × 0.6.", "Equalisation"],
        ["HARD", "A 2% saturation stretch", ["clips the extreme 2% of values before stretching", "keeps every value unchanged", "inverts the image", "adds noise"], "A", "Better contrast.", "Saturation"],
      ],
    },
    "Spatial filtering and noise removal": {
      lesson: [
        { id: "types", type: "table", caption: "Filters", headers: ["Filter", "Effect"], rows: [["Mean, Gaussian (low-pass)", "Smooth and reduce random noise"], ["Median", "Removes salt-and-pepper noise, keeps edges"], ["Laplacian (high-pass)", "Highlights edges and detail"], ["Sobel, Prewitt", "Directional gradients (edges)"]] },
        { id: "k", type: "formula", label: "Kernels", expression: "Sobel G_x = [[−1, 0, 1], [−2, 0, 2], [−1, 0, 1]];  4-neighbour Laplacian = 4z₅ − (z₂ + z₄ + z₆ + z₈)" },
      ],
      mcqs: [
        ["EASY", "Salt-and-pepper noise is best removed by a", ["median filter", "Laplacian filter", "high-pass filter", "contrast stretch"], "A", "Order statistic.", "Noise"],
        ["EASY", "Low-pass filters", ["smooth the image", "sharpen edges", "classify pixels", "correct geometry"], "A", "Remove high frequencies.", "Filters"],
        ["MEDIUM", "A 3 × 3 window of eight 10s and a central 100 has a mean of", ["20", "10", "100", "55"], "A", "180/9.", "Mean"],
        ["MEDIUM", "Its median is", ["10", "20", "100", "55"], "A", "Middle of sorted values.", "Median"],
        ["HARD", "A window with left column 10 and right column 50 gives a Sobel G_x of", ["160", "40", "80", "0"], "A", "40 × (1 + 2 + 1).", "Sobel"],
        ["HARD", "A centre of 100 with four neighbours of 10 gives a 4-neighbour Laplacian of", ["360", "90", "400", "−360"], "A", "400 − 40.", "Laplacian"],
      ],
    },
  },

  "Image Transformation": {
    "Colour transformations: RGB, IHS and CMYK": {
      lesson: [
        { id: "models", type: "text", heading: "Colour models", body: "RGB is additive (displays); CMY(K) is subtractive (printing: C = 1 − R, and K = min(C, M, Y) removes grey). IHS separates intensity from hue and saturation, which is used for pan-sharpening by replacing intensity with the panchromatic band. A standard false-colour composite shows NIR as red, so vegetation appears red." },
        { id: "f", type: "formula", label: "Simple IHS and CMYK", expression: "I = (R + G + B)/3;  S = 1 − 3 min(R, G, B)/(R + G + B);  C′ = (C − K)/(1 − K)" },
      ],
      mcqs: [
        ["EASY", "The RGB colour model is", ["additive", "subtractive", "monochrome", "radar-only"], "A", "Light mixing.", "Models"],
        ["EASY", "In a standard false-colour composite, healthy vegetation appears", ["red", "green", "blue", "black"], "A", "NIR shown as red.", "Composites"],
        ["MEDIUM", "RGB (0.6, 0.3, 0.3) has intensity", ["0.4", "0.6", "0.3", "1.2"], "A", "1.2/3.", "IHS"],
        ["MEDIUM", "Its saturation is", ["0.25", "0.5", "0.75", "0"], "A", "1 − 0.9/1.2.", "IHS"],
        ["HARD", "Its CMY values are", ["(0.4, 0.7, 0.7)", "(0.6, 0.3, 0.3)", "(0.7, 0.4, 0.4)", "(1, 1, 1)"], "A", "1 − RGB.", "CMY"],
        ["HARD", "IHS transformation is widely used for", ["pan-sharpening (image fusion)", "geometric correction", "accuracy assessment", "GNSS"], "A", "Replace intensity.", "Fusion"],
      ],
    },
    "Spectral indices: ratios, NDVI and NDWI": {
      lesson: [
        { id: "idx", type: "formula", label: "Indices", expression: "ratio = NIR/Red;  NDVI = (NIR − Red)/(NIR + Red);  NDWI = (Green − NIR)/(Green + NIR);  SAVI = (1 + L)(NIR − Red)/(NIR + Red + L), L ≈ 0.5" },
        { id: "txt", type: "text", heading: "Why ratios", body: "Ratios cancel multiplicative illumination differences such as topographic shading. NDVI ranges from −1 to +1 and is high for dense vegetation; NDWI is positive over water; SAVI reduces soil-background effects in sparse vegetation." },
      ],
      mcqs: [
        ["EASY", "NDVI values range from", ["−1 to +1", "0 to 255", "0 to 100", "−∞ to ∞"], "A", "Normalised difference.", "NDVI"],
        ["EASY", "Band ratios help suppress", ["topographic shading", "all noise", "cloud cover", "geometric errors"], "A", "Multiplicative effects cancel.", "Ratios"],
        ["MEDIUM", "NIR = 0.45 and red = 0.05 give an NDVI of", ["0.8", "0.9", "9", "0.4"], "A", "0.4/0.5.", "NDVI"],
        ["MEDIUM", "Their simple ratio is", ["9", "0.11", "0.8", "4.5"], "A", "0.45/0.05.", "Ratios"],
        ["HARD", "With L = 0.5, SAVI is", ["0.6", "0.8", "0.4", "1.2"], "A", "1.5 × 0.4/1.0.", "SAVI"],
        ["HARD", "Green = 0.10 and NIR = 0.02 over water give an NDWI of about", ["0.67", "−0.67", "0.2", "5"], "A", "0.08/0.12.", "NDWI"],
      ],
    },
  },

  "Image Classification": {
    "Supervised classification": {
      lesson: [
        { id: "proc", type: "text", heading: "Procedure", body: "Choose classes, digitise training sites, compute signatures (means and covariances), classify, then assess accuracy. Collect at least about 10n–100n training pixels per class for n bands." },
        { id: "cls", type: "table", caption: "Classifiers", headers: ["Classifier", "Rule"], rows: [["Parallelepiped", "Boxes in feature space; can overlap or leave pixels unclassified"], ["Minimum distance to means", "Nearest class mean"], ["Maximum likelihood", "Gaussian probability using mean and covariance"], ["SVM, random forest", "Machine learning"]] },
      ],
      mcqs: [
        ["EASY", "Supervised classification needs", ["training areas of known classes", "no prior information", "only a DEM", "GNSS data"], "A", "Analyst-defined signatures.", "Procedure"],
        ["EASY", "The maximum-likelihood classifier uses", ["class means and covariance matrices", "only class means", "only boxes", "random choice"], "A", "Gaussian model.", "Classifiers"],
        ["MEDIUM", "Pixel (30, 50) lies from class mean A (20, 60) at a distance of about", ["14.1", "28.3", "10", "20"], "A", "√(100 + 100).", "Minimum distance"],
        ["MEDIUM", "With class B at (50, 30), the minimum-distance classifier assigns it to", ["A", "B", "neither", "both"], "A", "14.1 < 28.3.", "Minimum distance"],
        ["HARD", "Six bands need at least about how many training pixels per class (10n rule)?", ["60", "6", "600", "10"], "A", "10 × 6.", "Training"],
        ["HARD", "A drawback of the parallelepiped classifier is that", ["boxes can overlap or leave pixels unclassified", "it is too slow", "it needs covariance", "it uses no training data"], "A", "Box decision rule.", "Classifiers"],
      ],
    },
    "Image segmentation": {
      lesson: [
        { id: "meth", type: "table", caption: "Methods", headers: ["Method", "Idea"], rows: [["Thresholding (Otsu)", "Choose the threshold maximising between-class variance"], ["Region growing", "Add neighbours similar to a seed"], ["Edge-based", "Boundaries from gradients"], ["Watershed", "Treat the image as a topographic surface and flood it"], ["Multi-resolution (OBIA)", "Segments become objects for classification"]] },
        { id: "otsu", type: "formula", label: "Otsu's criterion", expression: "σ_B² = w₀w₁(μ₀ − μ₁)²  (maximise over thresholds)" },
      ],
      mcqs: [
        ["EASY", "Image segmentation", ["divides an image into homogeneous regions", "corrects geometry", "measures accuracy", "compresses data"], "A", "Regions.", "Segmentation"],
        ["EASY", "Object-based image analysis classifies", ["segments (objects)", "single pixels only", "histograms", "GCPs"], "A", "OBIA.", "OBIA"],
        ["MEDIUM", "Splitting 2, 2, 3, 8, 9, 9 into {2, 2, 3} and {8, 9, 9} gives a between-class variance of about", ["10.0", "6.3", "40", "2.5"], "A", "0.25 × 6.333².", "Otsu"],
        ["MEDIUM", "Region growing from a seed of 50 with tolerance 5 includes a neighbour of", ["53", "58", "40", "60"], "A", "|53 − 50| ≤ 5.", "Region growing"],
        ["HARD", "Otsu's method chooses the threshold that", ["maximises between-class variance", "minimises the mean", "maximises noise", "equals the median always"], "A", "Best separation.", "Otsu"],
        ["HARD", "The watershed method treats the image as", ["a topographic surface to be flooded", "a network graph only", "a colour cube", "a vector layer"], "A", "Catchment basins.", "Watershed"],
      ],
    },
    "Classification accuracy assessment": {
      lesson: [
        { id: "cm", type: "text", heading: "Error matrix", body: "Rows are classified classes and columns reference (ground truth) classes. Overall accuracy is the diagonal sum over the total. Producer's accuracy (diagonal/column total) reflects omission errors; user's accuracy (diagonal/row total) reflects commission errors." },
        { id: "kappa", type: "formula", label: "Kappa and sample size", expression: "κ = (p_o − p_e)/(1 − p_e),  p_e = Σ(row total × column total)/N²;  n = z²p(1 − p)/E²" },
      ],
      mcqs: [
        ["EASY", "Classification accuracy is summarised in a", ["confusion (error) matrix", "histogram", "DEM", "scattergram"], "A", "Cross-tabulation.", "Error matrix"],
        ["EASY", "User's accuracy relates to errors of", ["commission", "omission", "geometry", "projection"], "A", "Row-based.", "Accuracy measures"],
        ["MEDIUM", "The matrix [[40, 10], [5, 45]] has an overall accuracy of", ["85%", "80%", "90%", "45%"], "A", "85/100.", "Overall accuracy"],
        ["MEDIUM", "Class 1's producer's accuracy (column total 45) is about", ["88.9%", "80%", "85%", "40%"], "A", "40/45.", "Producer's accuracy"],
        ["HARD", "Its kappa coefficient is", ["0.70", "0.85", "0.50", "0.35"], "A", "(0.85 − 0.5)/0.5.", "Kappa"],
        ["HARD", "Estimating 85% accuracy within ±5% (z ≈ 2) needs about", ["204 samples", "50 samples", "400 samples", "100 samples"], "A", "4 × 0.1275/0.0025.", "Sample size"],
      ],
    },
  },
};
