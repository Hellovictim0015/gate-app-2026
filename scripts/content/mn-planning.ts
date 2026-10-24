// MN · Mineral Economics and Mine Planning topics: lessons and practice MCQs (original content). Keyed by subject, then
// topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const MN_PLANNING: Record<string, Record<string, TopicContent>> = {
  "Mineral Economics": {
    "Mineral resource classification": {
      lesson: [
        { id: "cri", type: "text", heading: "Resources and reserves", body: "Under CRIRSCO-style codes (JORC, NI 43-101), mineral resources are inferred, indicated or measured in order of rising geological confidence. Applying modifying factors (mining, processing, economic, legal, environmental) converts indicated and measured resources to probable and proved reserves." },
        { id: "unfc", type: "text", heading: "UNFC (used in India)", body: "Each deposit gets a three-digit code: E (economic viability), F (feasibility) and G (geological assurance, G1 detailed exploration … G4 reconnaissance). Code 111 is a proved mineral reserve; 121 and 122 are probable reserves." },
        { id: "f", type: "formula", label: "From resource to reserve", expression: "reserve t = resource t × mining recovery × (1 + dilution);  grade = contained metal/reserve t" },
      ],
      mcqs: [
        ["EASY", "The resource category with the lowest geological confidence is", ["inferred", "indicated", "measured", "proved"], "A", "Least data.", "Categories"],
        ["EASY", "Resources become reserves after applying", ["modifying factors", "only more drilling", "taxes", "nothing"], "A", "Mining and economic factors.", "Categories"],
        ["MEDIUM", "In the UNFC system, code 111 denotes a", ["proved mineral reserve", "inferred resource", "probable reserve", "reconnaissance resource"], "A", "E1F1G1.", "UNFC"],
        ["MEDIUM", "A 10 Mt measured resource with 90% mining recovery and 10% dilution gives a reserve of about", ["9.9 Mt", "9 Mt", "11 Mt", "10 Mt"], "A", "10 × 0.9 × 1.1.", "Reserves"],
        ["HARD", "If that resource grades 2% (dilution barren), the reserve grade is about", ["1.82%", "2%", "1.8%", "2.2%"], "A", "0.18 Mt/9.9 Mt.", "Reserves"],
        ["HARD", "The G axis of UNFC describes", ["geological assurance", "economic viability", "feasibility", "government approval"], "A", "Exploration stage.", "UNFC"],
      ],
    },
    "Discounted cash flow analysis": {
      lesson: [
        { id: "f", type: "formula", label: "Measures", expression: "NPV = −C₀ + Σ CF_t/(1 + i)^t;  annuity factor = [1 − (1 + i)^(−n)]/i;  IRR: NPV = 0;  PI = PV of inflows/C₀" },
        { id: "rule", type: "text", heading: "Decision rules", body: "Accept projects with NPV > 0 (IRR above the discount rate, PI > 1). Payback ignores time value and later cash flows, so it is only a screen." },
      ],
      mcqs: [
        ["EASY", "A project is acceptable if its NPV is", ["positive", "negative", "zero only", "undefined"], "A", "Creates value.", "NPV"],
        ["EASY", "The IRR is the discount rate at which", ["NPV is zero", "NPV is maximum", "payback is one year", "cash flows double"], "A", "Definition.", "IRR"],
        ["MEDIUM", "The 8-year annuity factor at 12% is about", ["4.97", "8", "5.33", "3.6"], "A", "(1 − 1.12⁻⁸)/0.12.", "Annuity"],
        ["MEDIUM", "₹500 crore capex returning ₹120 crore a year for 8 years at 12% has an NPV of about", ["₹96 crore", "₹460 crore", "₹−4 crore", "₹596 crore"], "A", "120 × 4.968 − 500.", "NPV"],
        ["HARD", "Its IRR is about", ["17.3%", "12%", "24%", "10%"], "A", "NPV = 0.", "IRR"],
        ["HARD", "Its profitability index is about", ["1.19", "0.84", "1.92", "4.97"], "A", "596/500.", "PI"],
      ],
    },
    "Mine valuation": {
      lesson: [
        { id: "app", type: "text", heading: "Approaches", body: "Income (present value of future profits), market (comparable transactions) and cost approaches. For wasting assets, Hoskold's method uses a speculative rate r on the investment and a safe rate i for a sinking fund that returns the capital over the mine's life." },
        { id: "hos", type: "formula", label: "Hoskold's formula", expression: "V = A/[r + i/((1 + i)ⁿ − 1)];  years' purchase YP = 1/[r + i/((1 + i)ⁿ − 1)]" },
      ],
      mcqs: [
        ["EASY", "Hoskold's formula uses", ["a speculative rate and a safe (redemption) rate", "one rate only", "no discounting", "market prices only"], "A", "Dual rate.", "Hoskold"],
        ["EASY", "Valuing a mine by its discounted future profits is the", ["income approach", "cost approach", "market approach", "salvage approach"], "A", "Cash flows.", "Approaches"],
        ["MEDIUM", "At a 6% safe rate over 20 years, the sinking fund factor is about", ["0.0272", "0.06", "0.0872", "0.1"], "A", "0.06/(1.06²⁰ − 1).", "Sinking fund"],
        ["MEDIUM", "Annual profit of ₹10 crore with r = 15% gives a Hoskold value of about", ["₹56.4 crore", "₹66.7 crore", "₹62.6 crore", "₹200 crore"], "A", "10/0.1772.", "Hoskold"],
        ["HARD", "A simple present value at 15% over 20 years gives about", ["₹62.6 crore", "₹56.4 crore", "₹66.7 crore", "₹150 crore"], "A", "10 × 6.259.", "Present value"],
        ["HARD", "The years' purchase in the Hoskold case is about", ["5.64", "6.26", "20", "0.177"], "A", "1/0.1772.", "Years' purchase"],
      ],
    },
    "Mineral taxation": {
      lesson: [
        { id: "levies", type: "table", caption: "Main levies in India", headers: ["Levy", "Basis"], rows: [["Royalty", "Ad valorem % of value or per tonne, by mineral"], ["Dead rent", "Per hectare; paid when higher than royalty"], ["District Mineral Foundation (DMF)", "30% of royalty (older leases) or 10% (auctioned leases)"], ["National Mineral Exploration Trust (NMET)", "2% of royalty"], ["GST and income tax", "General taxes"]] },
        { id: "f", type: "formula", label: "Royalty", expression: "royalty per tonne = rate × average sale price;  total = per tonne × production" },
      ],
      mcqs: [
        ["EASY", "Royalty is", ["a payment to the state for minerals extracted", "a bonus to workers", "an export subsidy", "a loan"], "A", "Owner's share.", "Royalty"],
        ["EASY", "Dead rent is paid", ["when it exceeds the royalty due", "always in addition to royalty", "only after closure", "never"], "A", "Whichever is higher.", "Dead rent"],
        ["MEDIUM", "15% ad valorem royalty on ore selling at ₹4000/t is", ["₹600/t", "₹400/t", "₹150/t", "₹60/t"], "A", "0.15 × 4000.", "Royalty"],
        ["MEDIUM", "For 5 Mt a year, total royalty is", ["₹300 crore", "₹3000 crore", "₹600 crore", "₹30 crore"], "A", "600 × 5 × 10⁶ = ₹3 × 10⁹.", "Royalty"],
        ["HARD", "DMF at 30% of that royalty is", ["₹90 crore", "₹900 crore", "₹30 crore", "₹150 crore"], "A", "0.3 × 300.", "DMF"],
        ["HARD", "NMET at 2% of royalty is", ["₹6 crore", "₹60 crore", "₹0.6 crore", "₹20 crore"], "A", "0.02 × 300.", "NMET"],
      ],
    },
  },

  "Mine Planning": {
    "Sampling methods": {
      lesson: [
        { id: "meth", type: "table", caption: "Methods", headers: ["Method", "Use"], rows: [["Channel and chip sampling", "Exposed faces and outcrops"], ["Grab and bulk sampling", "Broken ore; metallurgical tests"], ["Diamond drill core", "Best quality subsurface samples"], ["Reverse-circulation chips", "Cheaper, faster drilling"]] },
        { id: "qc", type: "text", heading: "QA/QC", body: "Certified reference materials check accuracy, blanks check contamination, duplicates check precision. Gy's sampling theory sets the minimum sample mass: M ∝ d³/σ² (d = top particle size, σ = relative error)." },
        { id: "comp", type: "formula", label: "Length-weighted composite", expression: "ḡ = Σlᵢgᵢ/Σlᵢ" },
      ],
      mcqs: [
        ["EASY", "Cutting a uniform groove across an ore face is", ["channel sampling", "grab sampling", "bulk sampling", "core logging"], "A", "Systematic face sample.", "Methods"],
        ["EASY", "Certified reference materials in assay QC check", ["accuracy", "contamination only", "particle size", "drilling speed"], "A", "Known grade.", "QA/QC"],
        ["MEDIUM", "Samples of 1 m at 2%, 2 m at 3% and 1.5 m at 1% composite to", ["2.11%", "2%", "2.33%", "1.5%"], "A", "9.5/4.5.", "Compositing"],
        ["MEDIUM", "By Gy's theory, halving the top particle size cuts the needed sample mass by a factor of", ["8", "2", "4", "16"], "A", "∝ d³.", "Gy"],
        ["HARD", "Halving the acceptable relative error raises the needed sample mass by a factor of", ["4", "2", "8", "0.5"], "A", "∝ 1/σ².", "Gy"],
        ["HARD", "Field duplicates mainly measure", ["sampling and assay precision", "bias against standards", "contamination", "grade cut-off"], "A", "Repeatability.", "QA/QC"],
      ],
    },
    "Reserve estimation and geostatistics": {
      lesson: [
        { id: "meth", type: "text", heading: "Methods", body: "Polygonal, triangular and cross-sectional methods; inverse-distance weighting; and kriging, which uses the variogram to give the best linear unbiased estimate with minimum estimation variance." },
        { id: "vario", type: "formula", label: "Semivariogram", expression: "γ(h) = [1/(2N(h))] Σ[z(x) − z(x + h)]²;  nugget C₀, sill C₀ + C, range a (spherical model reaches the sill at h = a)" },
        { id: "idw", type: "formula", label: "Inverse distance weighting", expression: "ĝ = Σ(gᵢ/dᵢᵖ)/Σ(1/dᵢᵖ)" },
      ],
      mcqs: [
        ["EASY", "Kriging is a", ["best linear unbiased estimator", "random guess", "polygon method", "cut-off grade"], "A", "BLUE.", "Kriging"],
        ["EASY", "The semivariogram describes", ["how grade variability grows with distance", "ore price", "pit slope", "drill speed"], "A", "Spatial continuity.", "Variogram"],
        ["MEDIUM", "Values 1, 3, 2, 4 at unit spacing give γ(1) of", ["1.5", "3", "0.75", "9"], "A", "(4 + 1 + 4)/(2 × 3).", "Variogram"],
        ["MEDIUM", "IDW (power 2) from 2% at 10 m and 4% at 20 m estimates", ["2.4%", "3%", "2.67%", "3.3%"], "A", "(0.02 + 0.01)/0.0125.", "IDW"],
        ["HARD", "Beyond its range, a spherical variogram equals", ["the sill (C₀ + C)", "zero", "the nugget only", "infinity"], "A", "No correlation.", "Variogram"],
        ["HARD", "A 10 × 10 × 5 m block of ore at 2.7 t/m³ weighs", ["1350 t", "500 t", "2700 t", "135 t"], "A", "500 × 2.7.", "Tonnage"],
      ],
    },
    "Facility location": {
      lesson: [
        { id: "txt", type: "text", heading: "Locating facilities", body: "Shafts, crushers, waste dumps and plants are placed to minimise material movement (tonne-kilometres) and total cost, subject to geology, topography and safety." },
        { id: "f", type: "formula", label: "Methods", expression: "centre of gravity x* = Σwᵢxᵢ/Σwᵢ (minimises squared distance);  weighted median (minimises Σwᵢ|x − xᵢ|)" },
      ],
      mcqs: [
        ["EASY", "Facility location in mines aims to minimise", ["tonne-kilometres of material movement and cost", "ore grade", "number of workers", "rock strength"], "A", "Haulage cost.", "Purpose"],
        ["EASY", "For straight-line (absolute) distances, the optimal point is the", ["weighted median", "arithmetic mean", "mode", "maximum"], "A", "Minimises Σw|d|.", "Methods"],
        ["MEDIUM", "Loads of 100, 200 and 400 t at x = 0, 500 and 1000 m have a centre of gravity at about", ["714 m", "500 m", "1000 m", "333 m"], "A", "500 000/700.", "Centre of gravity"],
        ["MEDIUM", "Their weighted median is at", ["1000 m", "500 m", "714 m", "0 m"], "A", "Cumulative weight passes 350 at 1000.", "Median"],
        ["HARD", "Locating at the median gives a total load-distance of", ["200 000 t·m", "228 600 t·m", "300 000 t·m", "100 000 t·m"], "A", "100 × 1000 + 200 × 500.", "Comparison"],
        ["HARD", "Locating at the centre of gravity gives about", ["228 600 t·m (worse for linear haulage)", "200 000 t·m", "150 000 t·m", "400 000 t·m"], "A", "71 400 + 42 800 + 114 400.", "Comparison"],
      ],
    },
    "Mine size and mine life": {
      lesson: [
        { id: "taylor", type: "formula", label: "Taylor's rule", expression: "life (years) ≈ 0.2 × (ore reserve in tonnes)^(1/4);  annual output = reserve/life" },
        { id: "txt", type: "text", heading: "Choosing the rate", body: "Higher rates bring revenue forward (raising NPV) but need more capital and shorten life; markets, infrastructure and geology limit them. Taylor's rule gives a first estimate before NPV optimisation." },
      ],
      mcqs: [
        ["EASY", "By Taylor's rule, mine life increases with reserve size", ["less than proportionally", "in direct proportion", "exponentially", "not at all"], "A", "Fourth root.", "Taylor"],
        ["EASY", "Raising the production rate generally", ["brings revenue forward but needs more capital", "lengthens mine life", "lowers capital", "has no effect on NPV"], "A", "Trade-off.", "Rate"],
        ["MEDIUM", "A 100 Mt reserve has a Taylor life of about", ["20 years", "10 years", "100 years", "40 years"], "A", "0.2 × (10⁸)^0.25.", "Taylor"],
        ["MEDIUM", "Its annual output is then about", ["5 Mt", "10 Mt", "1 Mt", "20 Mt"], "A", "100/20.", "Taylor"],
        ["HARD", "A 16 Mt reserve gives a life of about", ["12.6 years", "8 years", "20 years", "16 years"], "A", "0.2 × 63.2.", "Taylor"],
        ["HARD", "Working 350 days a year, that mine produces about", ["3600 t/day", "1260 t/day", "45 700 t/day", "360 t/day"], "A", "1.265 Mt/350.", "Output"],
      ],
    },
    "Ultimate pit design": {
      lesson: [
        { id: "bev", type: "formula", label: "Block economic value", expression: "BEV = T[g·r·P − c_p] − T·c_m  (ore);  BEV = −T·c_m  (waste)" },
        { id: "meth", type: "text", heading: "Methods", body: "The floating-cone method tests whether each ore block pays for the waste in its cone. The Lerchs–Grossmann graph algorithm gives the true maximum-value pit; Whittle software builds nested pit shells by varying a revenue factor, used to plan pushbacks." },
      ],
      mcqs: [
        ["EASY", "The Lerchs–Grossmann algorithm finds", ["the optimal ultimate pit", "the cut-off grade only", "blast patterns", "haul road widths"], "A", "Graph theory.", "Methods"],
        ["EASY", "A waste block's economic value is", ["minus its mining cost", "zero", "its grade times price", "positive always"], "A", "Cost only.", "BEV"],
        ["MEDIUM", "A 1000 t block at 1% metal, 90% recovery, $8000/t metal, $20/t processing and $3/t mining has a BEV of", ["$49 000", "$72 000", "$52 000", "$69 000"], "A", "72 000 − 20 000 − 3000.", "BEV"],
        ["MEDIUM", "A 1000 t waste block at $3/t mining has a BEV of", ["−$3000", "$0", "−$23 000", "$3000"], "A", "Mining cost only.", "BEV"],
        ["HARD", "That ore block with 15 such waste blocks in its cone nets", ["+$4000, so it is mined", "−$4000", "+$49 000", "−$45 000"], "A", "49 000 − 45 000.", "Floating cone"],
        ["HARD", "Whittle's nested pit shells are generated by varying", ["a revenue factor on price", "bench height", "drill diameter", "crew size"], "A", "Parametric analysis.", "Methods"],
      ],
    },
    "Cut-off grade, dilution and recovery": {
      lesson: [
        { id: "co", type: "formula", label: "Break-even cut-off grades", expression: "mill (marginal) cut-off = c_p/(P·r);  underground mining cut-off = (c_m + c_p)/(P·r)" },
        { id: "lane", type: "text", heading: "Lane's theory and grade–tonnage", body: "Lane's approach balances mine, mill and market capacities, raising cut-off early to bring value forward. The grade–tonnage curve shows tonnes and average grade above each cut-off." },
        { id: "dil", type: "formula", label: "Dilution and recovery", expression: "diluted grade = g/(1 + dilution) (barren dilution);  mined ore = in-situ × recovery × (1 + dilution)" },
      ],
      mcqs: [
        ["EASY", "The cut-off grade is", ["the grade separating ore from waste", "the average grade", "the highest grade", "the tailings grade"], "A", "Definition.", "Cut-off"],
        ["EASY", "Dilution", ["increases tonnage but lowers grade", "raises grade", "lowers tonnage", "has no effect"], "A", "Waste mixed in.", "Dilution"],
        ["MEDIUM", "Processing at $20/t, metal at $8000/t and 90% recovery give a mill cut-off of about", ["0.28%", "0.25%", "0.83%", "2.8%"], "A", "20/7200.", "Cut-off"],
        ["MEDIUM", "Adding $40/t mining for an underground stope raises the cut-off to about", ["0.83%", "0.56%", "0.28%", "1.2%"], "A", "60/7200.", "Cut-off"],
        ["HARD", "Ore at 1.2% with 15% barren dilution grades about", ["1.04%", "1.02%", "1.38%", "1.2%"], "A", "1.2/1.15.", "Dilution"],
        ["HARD", "Lane's cut-off theory accounts for", ["mine, mill and market capacity constraints", "rock strength only", "ventilation", "royalty only"], "A", "Limiting stages.", "Lane"],
      ],
    },
    "Equipment selection": {
      lesson: [
        { id: "kpi", type: "formula", label: "Time measures", expression: "mechanical availability × utilisation × job efficiency = effective use;  effective hours = calendar hours × availability × utilisation" },
        { id: "fleet", type: "formula", label: "Fleet sizing and cost", expression: "units = required t/day ÷ (payload × trips per effective day);  cost per tonne = hourly owning and operating cost × hours/tonnes" },
        { id: "txt", type: "text", heading: "Selection", body: "Match equipment to deposit, production rate, digging conditions and each other (loader–truck matching), then compare cost per tonne, reliability and support." },
      ],
      mcqs: [
        ["EASY", "Mechanical availability is the fraction of time equipment is", ["mechanically fit to work", "actually working", "broken down", "idle in shifts"], "A", "Not under repair.", "Measures"],
        ["EASY", "Selecting loaders and trucks together ensures", ["matching capacities", "maximum idle time", "different fuels", "random fleet sizes"], "A", "System match.", "Selection"],
        ["MEDIUM", "85% availability and 80% utilisation over 24 h give effective hours of about", ["16.3 h", "20.4 h", "19.2 h", "13.6 h"], "A", "24 × 0.85 × 0.8.", "Measures"],
        ["MEDIUM", "A 20 min truck cycle in those hours allows about", ["49 trips a day", "72 trips", "16 trips", "98 trips"], "A", "16.32 × 3.", "Fleet"],
        ["HARD", "100 t trucks delivering 30 000 t/day need", ["7 trucks", "6 trucks", "5 trucks", "10 trucks"], "A", "30 000/4896 = 6.1.", "Fleet"],
        ["HARD", "At ₹15 000 per operating hour, each truck's cost is about", ["₹50 per tonne", "₹15 per tonne", "₹150 per tonne", "₹5 per tonne"], "A", "15 000 × 16.32/4896.", "Cost"],
      ],
    },
  },
};
