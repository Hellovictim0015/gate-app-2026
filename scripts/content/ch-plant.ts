// CH · Process Dynamics, Plant Design and Economics, and Chemical Technology: lessons and practice MCQs
// (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const CH_PLANT: Record<string, Record<string, TopicContent>> = {
  "Process Dynamics": {
    "P&ID symbols": {
      lesson: [
        { id: "tags", type: "table", caption: "ISA tag letters", headers: ["Position", "Letters"], rows: [["First (measured variable)", "F flow, L level, P pressure, T temperature, A analysis"], ["Following (function)", "I indicate, R record, C control, T transmit, A alarm, V valve"], ["Modifiers", "H high, L low"]] },
        { id: "lines", type: "table", caption: "Lines and balloons", headers: ["Symbol", "Meaning"], rows: [["Solid heavy line", "Process piping"], ["Dashed line", "Electrical signal"], ["Line with cross-hatches", "Pneumatic signal"], ["Plain circle", "Field-mounted instrument"], ["Circle with horizontal line", "Control-room (panel) mounted"]] },
      ],
      mcqs: [
        ["EASY", "FIC on a P&ID stands for", ["flow indicating controller", "flow integrating counter", "field instrument controller", "flow interlock contact"], "A", "F + I + C.", "Tags"],
        ["EASY", "A dashed signal line on a P&ID is", ["an electrical signal", "process piping", "a pneumatic signal", "a capillary"], "A", "ISA 5.1.", "Lines"],
        ["MEDIUM", "LT stands for", ["level transmitter", "low temperature", "level trip", "line tag"], "A", "L + T.", "Tags"],
        ["MEDIUM", "An instrument balloon with a horizontal line through it is", ["mounted in the control room", "field mounted", "a local gauge only", "a safety valve"], "A", "Primary location.", "Balloons"],
        ["HARD", "TAH means", ["temperature alarm high", "temperature analyser", "thermal air heater", "temperature at heater"], "A", "Alarm with H modifier.", "Tags"],
        ["HARD", "A line with cross-hatches is a", ["pneumatic signal", "electrical signal", "process line", "software link"], "A", "Instrument air.", "Lines"],
      ],
    },
    "Process modelling and linearization": {
      lesson: [
        { id: "tank", type: "formula", label: "Liquid tank", expression: "A dh/dt = q_in − q_out;  linear outlet q_out = h/R ⇒ H(s)/Q_in(s) = R/(ARs + 1), τ = AR" },
        { id: "lin", type: "formula", label: "Linearisation", expression: "f(x) ≈ f(x_s) + f′(x_s)(x − x_s);  q = k√h ⇒ R = 2√h_s/k" },
        { id: "dev", type: "text", heading: "Deviation variables", body: "Writing each variable as its departure from steady state removes constants, so transfer functions have zero initial conditions." },
      ],
      mcqs: [
        ["EASY", "A tank with a linear outlet resistance R has time constant", ["AR", "A/R", "R/A", "1/(AR)"], "A", "Capacitance × resistance.", "Tank"],
        ["EASY", "A deviation variable is", ["the value minus its steady-state value", "the steady-state value", "the derivative", "the time constant"], "A", "Zero at steady state.", "Deviation variables"],
        ["MEDIUM", "A = 2 m² and R = 5 s/m² give τ of", ["10 s", "2.5 s", "0.4 s", "7 s"], "A", "AR.", "Tank"],
        ["MEDIUM", "q = 0.5√h linearised about h_s = 4 m gives R of", ["8 s/m²", "4 s/m²", "2 s/m²", "16 s/m²"], "A", "2√4/0.5.", "Linearisation"],
        ["HARD", "That tank with A = 2 m² has a linearised time constant of", ["16 s", "8 s", "4 s", "32 s"], "A", "AR.", "Linearisation"],
        ["HARD", "Linearising x² about x = 1 predicts x = 1.1 as", ["1.2 (exact 1.21)", "1.21", "1.1", "1.0"], "A", "1 + 2(0.1).", "Linearisation"],
      ],
    },
    "First- and second-order process responses": {
      lesson: [
        { id: "first", type: "formula", label: "First order K/(τs + 1)", expression: "step M: y = KM(1 − e^(−t/τ)) (63.2% at t = τ);  ramp: lags by τ;  sine: AR = K/√(1 + ω²τ²), φ = −tan⁻¹ωτ" },
        { id: "tanks", type: "text", heading: "Tanks in series", body: "Non-interacting tanks multiply first-order transfer functions. Interacting tanks give τ₁τ₂s² + (τ₁ + τ₂ + A₁R₂)s + 1, whose effective time constants spread further apart (more sluggish)." },
      ],
      mcqs: [
        ["EASY", "A first-order system reaches 63.2% of its final change at", ["t = τ", "t = 2τ", "t = 0.5τ", "t = 4τ"], "A", "1 − e⁻¹.", "First order"],
        ["EASY", "Non-interacting tanks in series have a transfer function that is", ["the product of first-order terms", "a single first-order term", "a pure delay", "a sum of gains"], "A", "Outflow doesn't feed back.", "Tanks"],
        ["MEDIUM", "K = 2, τ = 5 min and a step of 3 give, at 5 min, a response of about", ["3.79", "6", "2.21", "1.9"], "A", "6 × 0.632.", "First order"],
        ["MEDIUM", "At ωτ = 1, a first-order system's amplitude ratio and phase are", ["0.707K and −45°", "K and 0°", "0.5K and −90°", "0.707K and −90°"], "A", "1/√2.", "Frequency response"],
        ["HARD", "A thermometer with τ = 10 s in a 1 °C/s ramp lags by", ["10 °C", "1 °C", "6.3 °C", "0"], "A", "Ramp lag = τ × slope.", "Ramp"],
        ["HARD", "Two interacting tanks with A = R = 1 each have effective time constants of about", ["2.62 and 0.38", "1 and 1", "2 and 0.5", "3 and 1"], "A", "Roots of s² + 3s + 1.", "Interacting tanks"],
      ],
    },
    "Inverse response and the process reaction curve": {
      lesson: [
        { id: "inv", type: "text", heading: "Inverse response", body: "Two opposing parallel paths with different speeds (e.g. boiler drum shrink/swell) produce a right-half-plane zero: the output first moves the wrong way. G = K₁/(τ₁s + 1) − K₂/(τ₂s + 1) shows it when K₂/τ₂ > K₁/τ₁ and K₁ > K₂." },
        { id: "prc", type: "formula", label: "Process reaction curve (FOPDT fit)", expression: "τ = 1.5(t₆₃ − t₂₈);  θ = t₆₃ − τ;  K = Δy/Δu" },
        { id: "tune", type: "table", caption: "Ziegler–Nichols open-loop tuning", headers: ["Controller", "K_c", "T_i", "T_d"], rows: [["P", "τ/(Kθ)", "—", "—"], ["PI", "0.9τ/(Kθ)", "3.33θ", "—"], ["PID", "1.2τ/(Kθ)", "2θ", "0.5θ"]] },
      ],
      mcqs: [
        ["EASY", "Inverse response comes from", ["a right-half-plane zero", "a pure delay", "a left-half-plane pole", "integral action"], "A", "Opposing dynamics.", "Inverse response"],
        ["EASY", "Boiler drum level shrink and swell is an example of", ["inverse response", "dead time only", "integrating response", "oscillation"], "A", "Wrong-way initial move.", "Inverse response"],
        ["MEDIUM", "A reaction curve shows t₂₈ = 6 min and t₆₃ = 12 min. τ and θ are", ["9 and 3 min", "6 and 6 min", "12 and 6 min", "18 and −6 min"], "A", "1.5 × 6; 12 − 9.", "Reaction curve"],
        ["MEDIUM", "With K = 2, those values give a ZN open-loop PID gain of", ["1.8", "1.5", "3.6", "0.9"], "A", "1.2 × 9/(2 × 3).", "Tuning"],
        ["HARD", "G = 3/(2s + 1) − 2/(0.5s + 1) has a zero at", ["s = +0.4", "s = −0.4", "s = −2", "s = +2"], "A", "Numerator 1 − 2.5s.", "Inverse response"],
        ["HARD", "Its initial slope after a unit step is", ["−2.5", "1", "1.5", "−4"], "A", "3/2 − 2/0.5.", "Inverse response"],
      ],
    },
  },

  "Plant Design and Economics": {
    "Cost estimation and cost indices": {
      lesson: [
        { id: "idx", type: "formula", label: "Updating costs", expression: "C₂ = C₁ (I₂/I₁)  (cost index);  C₂ = C₁ (S₂/S₁)^0.6  (six-tenths rule)" },
        { id: "lang", type: "text", heading: "Lang factors", body: "Fixed capital ≈ Lang factor × delivered equipment cost: about 3.1 for solid processing, 3.63 for solid–fluid and 4.74 for fluid processing plants." },
      ],
      mcqs: [
        ["EASY", "The six-tenths rule scales cost with capacity to the power", ["0.6", "1", "0.4", "2"], "A", "Economy of scale.", "Six-tenths rule"],
        ["EASY", "A cost index is used to update costs for", ["inflation over time", "capacity", "location only", "taxes"], "A", "Time adjustment.", "Cost index"],
        ["MEDIUM", "₹100 lakh at index 550 becomes, at index 800, about", ["₹145.5 lakh", "₹68.8 lakh", "₹125 lakh", "₹180 lakh"], "A", "100 × 800/550.", "Cost index"],
        ["MEDIUM", "Doubling capacity by the six-tenths rule multiplies cost by about", ["1.52", "2", "1.2", "0.6"], "A", "2^0.6.", "Six-tenths rule"],
        ["HARD", "A ₹100 lakh plant tripled in capacity and updated from index 550 to 800 costs about", ["₹281 lakh", "₹436 lakh", "₹193 lakh", "₹300 lakh"], "A", "100 × 3^0.6 × 1.4545.", "Combined"],
        ["HARD", "₹50 lakh of equipment for a fluid-processing plant (Lang factor 4.74) implies fixed capital of about", ["₹237 lakh", "₹155 lakh", "₹181 lakh", "₹50 lakh"], "A", "50 × 4.74.", "Lang factor"],
      ],
    },
    "Depreciation and annualized cost": {
      lesson: [
        { id: "methods", type: "table", caption: "Depreciation (cost V, salvage V_s, life n)", headers: ["Method", "Annual charge"], rows: [["Straight line", "(V − V_s)/n"], ["Sum of years' digits", "Year k: ((n − k + 1)/Σ)(V − V_s)"], ["Double declining balance", "2/n × book value"]] },
        { id: "crf", type: "formula", label: "Capital recovery factor", expression: "CRF = i(1 + i)ⁿ/((1 + i)ⁿ − 1);  total annualised cost = capital × CRF + operating cost" },
      ],
      mcqs: [
        ["EASY", "Straight-line depreciation charges", ["the same amount each year", "more in later years", "nothing in year one", "only the salvage value"], "A", "Linear.", "Straight line"],
        ["EASY", "The capital recovery factor converts a present investment into", ["equal annual payments", "a future value", "a salvage value", "a tax rate"], "A", "Annualisation.", "CRF"],
        ["MEDIUM", "V = 100, V_s = 10 and n = 9 years give straight-line depreciation of", ["10 per year", "11.1 per year", "9 per year", "90 per year"], "A", "90/9.", "Straight line"],
        ["MEDIUM", "The same asset by sum-of-years' digits is charged in year 1", ["18", "10", "20", "9"], "A", "9/45 × 90.", "Sum of years"],
        ["HARD", "At 10% over 10 years, the CRF is about", ["0.163", "0.1", "0.259", "0.0627"], "A", "0.1 × 2.594/1.594.", "CRF"],
        ["HARD", "Capital of 100 at that CRF plus operating cost 20 per year gives an annualised cost of about", ["36.3", "30", "120", "26.3"], "A", "16.3 + 20.", "Annualised cost"],
      ],
    },
    "Time value of money and discounted cash flow": {
      lesson: [
        { id: "fv", type: "formula", label: "Compounding", expression: "F = P(1 + i)ⁿ;  P = F/(1 + i)ⁿ;  effective rate = (1 + r/m)^m − 1" },
        { id: "npv", type: "formula", label: "Net present value and annuities", expression: "NPV = Σ CF_t/(1 + i)ᵗ − I₀;  PV of annuity = A[1 − (1 + i)^(−n)]/i" },
        { id: "rule", type: "text", heading: "Decision", body: "A positive NPV at the required rate means the project earns more than that rate." },
      ],
      mcqs: [
        ["EASY", "The present value of F received in n years at rate i is", ["F/(1 + i)ⁿ", "F(1 + i)ⁿ", "F/n", "F − ni"], "A", "Discounting.", "Present value"],
        ["EASY", "A project with positive NPV at the required rate is", ["acceptable", "unacceptable", "break-even exactly", "undefined"], "A", "Earns more than i.", "NPV"],
        ["MEDIUM", "100 invested at 10% for 5 years grows to about", ["161", "150", "165", "110"], "A", "1.1⁵ × 100.", "Compounding"],
        ["MEDIUM", "A nominal 12% compounded monthly is an effective annual rate of about", ["12.68%", "12%", "13%", "12.36%"], "A", "1.01¹² − 1.", "Effective rate"],
        ["HARD", "Investing 100 for 30 a year over 5 years at 10% gives an NPV of about", ["13.7", "50", "−13.7", "30"], "A", "30 × 3.791 − 100.", "NPV"],
        ["HARD", "1000 received in 3 years at 8% has a present value of about", ["794", "760", "840", "926"], "A", "1000/1.08³.", "Present value"],
      ],
    },
    "Rate of return and payback period": {
      lesson: [
        { id: "defs", type: "table", caption: "Profitability measures", headers: ["Measure", "Definition"], rows: [["Return on investment", "Annual net profit / investment"], ["Payback period", "Investment / annual cash flow (profit + depreciation)"], ["IRR (DCFRR)", "Discount rate that makes NPV zero"]] },
        { id: "limits", type: "text", heading: "Limitations", body: "Payback ignores the time value of money and cash after payback; IRR and NPV account for both." },
      ],
      mcqs: [
        ["EASY", "Payback period ignores", ["time value of money and cash after payback", "the investment", "annual cash flow", "depreciation entirely"], "A", "Simple measure.", "Payback"],
        ["EASY", "The internal rate of return is the discount rate at which", ["NPV is zero", "NPV is maximum", "payback is one year", "cash flow is zero"], "A", "Break-even rate.", "IRR"],
        ["MEDIUM", "Investing 100 for a cash flow of 25 per year gives a payback of", ["4 years", "2.5 years", "25 years", "5 years"], "A", "100/25.", "Payback"],
        ["MEDIUM", "A net profit of 15 on an investment of 100 is an ROI of", ["15%", "1.5%", "6.7%", "85%"], "A", "15/100.", "ROI"],
        ["HARD", "Investing 100 for 30 a year over 5 years has an IRR of about", ["15.2%", "10%", "30%", "20%"], "A", "Solve NPV = 0.", "IRR"],
        ["HARD", "Project A pays back in 3 years and B in 4. By the payback criterion you choose", ["A", "B", "neither", "both equally"], "A", "Shorter payback.", "Payback"],
      ],
    },
    "Optimum design of equipment": {
      lesson: [
        { id: "idea", type: "text", heading: "Trade-offs", body: "Fixed charges rise and operating costs fall (or vice versa) with a design variable; the optimum is where their marginal costs balance. Examples: insulation thickness, pipe diameter (economic velocity of about 1–3 m/s for liquids), reflux ratio (≈ 1.2–1.5 R_min), exchanger approach temperature." },
        { id: "calc", type: "formula", label: "Simple model", expression: "C = a x + b/x ⇒ x* = √(b/a), C_min = 2√(ab)" },
      ],
      mcqs: [
        ["EASY", "The optimum reflux ratio is typically", ["1.2–1.5 × R_min", "R_min", "total reflux", "10 × R_min"], "A", "Cost trade-off.", "Reflux"],
        ["EASY", "At an economic optimum, the marginal fixed cost equals the", ["marginal operating cost", "total cost", "salvage value", "tax"], "A", "dC/dx = 0.", "Optimum"],
        ["MEDIUM", "C = 2x + 50/x is minimised at x =", ["5", "25", "10", "√50"], "A", "√(50/2).", "Optimum"],
        ["MEDIUM", "The minimum cost of C = 2x + 50/x is", ["20", "10", "25", "52"], "A", "2√100.", "Optimum"],
        ["HARD", "Insulation cost C = 100x + 400/x (x in cm) is minimised at", ["2 cm, cost 400", "4 cm, cost 500", "1 cm, cost 500", "2 cm, cost 200"], "A", "√4; 200 + 200.", "Insulation"],
        ["HARD", "0.01 m³/s of water at an economic velocity of 2 m/s needs a pipe of about", ["80 mm", "40 mm", "160 mm", "25 mm"], "A", "√(4Q/(πV)).", "Pipe diameter"],
      ],
    },
    "Batch plant scheduling": {
      lesson: [
        { id: "cycle", type: "text", heading: "Cycle time", body: "With overlapping operation, a new batch starts as soon as the slowest (limiting) stage is free: cycle time = longest stage time. Without overlap, cycle time = sum of stage times. Parallel units on the limiting stage shorten the cycle; Gantt charts show equipment use over time." },
        { id: "batches", type: "formula", label: "Production", expression: "batches per year = available time / cycle time" },
      ],
      mcqs: [
        ["EASY", "With overlapping operation, the cycle time equals", ["the longest stage time", "the sum of stage times", "the shortest stage time", "the average stage time"], "A", "Limiting stage.", "Cycle time"],
        ["EASY", "A Gantt chart shows", ["equipment use over time", "costs over time", "flow rates", "temperatures"], "A", "Scheduling tool.", "Gantt chart"],
        ["MEDIUM", "Stages of 4, 6 and 3 h with overlap give a cycle time of", ["6 h", "13 h", "4.3 h", "3 h"], "A", "Longest stage.", "Cycle time"],
        ["MEDIUM", "Without overlap, the same stages give", ["13 h", "6 h", "4 h", "18 h"], "A", "Sum.", "Cycle time"],
        ["HARD", "Over 7200 h a year, the overlapped plant makes", ["1200 batches", "554 batches", "1800 batches", "600 batches"], "A", "7200/6.", "Production"],
        ["HARD", "Adding a parallel unit at the 6 h stage cuts the cycle time to", ["4 h", "3 h", "6 h", "2 h"], "A", "New limiting stage is 4 h.", "Parallel units"],
      ],
    },
  },

  "Chemical Technology": {
    "Synthesis gas and sulfuric acid": {
      lesson: [
        { id: "syngas", type: "text", heading: "Synthesis gas", body: "Steam methane reforming CH₄ + H₂O → CO + 3H₂ is strongly endothermic (Ni catalyst, about 800–900 °C). The exothermic water–gas shift CO + H₂O → CO₂ + H₂ (favoured at lower temperature) raises H₂. Partial oxidation and coal gasification are alternatives." },
        { id: "h2so4", type: "text", heading: "Sulfuric acid (contact process)", body: "S → SO₂; SO₂ + ½O₂ ⇌ SO₃ over V₂O₅ at about 400–450 °C (double contact–double absorption reaches ≈ 99.5%). SO₃ is absorbed in 98% H₂SO₄, not water, to avoid acid mist." },
      ],
      mcqs: [
        ["EASY", "The contact process uses a catalyst of", ["V₂O₅", "Fe", "Pt only", "Ni"], "A", "Vanadium pentoxide.", "Sulfuric acid"],
        ["EASY", "SO₃ is absorbed in", ["98% sulfuric acid", "pure water", "dilute NaOH", "ammonia"], "A", "Water forms mist.", "Sulfuric acid"],
        ["MEDIUM", "Steam methane reforming is", ["endothermic", "exothermic", "thermoneutral", "photochemical"], "A", "Needs a fired furnace.", "Syngas"],
        ["MEDIUM", "SMR gives an H₂ : CO ratio of", ["3", "1", "2", "0.5"], "A", "CH₄ + H₂O → CO + 3H₂.", "Syngas"],
        ["HARD", "The water–gas shift raises H₂ and, being exothermic, is favoured by", ["lower temperature", "higher temperature", "lower pressure only", "no catalyst"], "A", "Le Chatelier.", "Shift"],
        ["HARD", "1 t of sulfur gives at most about how much H₂SO₄?", ["3.06 t", "1 t", "2.45 t", "4 t"], "A", "98/32.", "Stoichiometry"],
      ],
    },
    "Phosphoric acid and chlor-alkali": {
      lesson: [
        { id: "h3po4", type: "text", heading: "Phosphoric acid", body: "Wet process: phosphate rock + H₂SO₄ → H₃PO₄ + gypsum (dihydrate or hemihydrate routes). The thermal process burns elemental phosphorus for purer acid." },
        { id: "cl", type: "text", heading: "Chlor-alkali", body: "Brine electrolysis: 2NaCl + 2H₂O → 2NaOH + Cl₂ + H₂. Membrane cells (Nafion) have replaced mercury cells (pollution) and diaphragm cells. By Faraday's law, 1 kA·h yields about 1.32 kg of Cl₂ at 100% efficiency." },
      ],
      mcqs: [
        ["EASY", "The main by-product of wet-process phosphoric acid is", ["gypsum", "lime", "sulfur", "chlorine"], "A", "Calcium sulfate.", "Phosphoric acid"],
        ["EASY", "Modern chlor-alkali plants use", ["membrane cells", "mercury cells", "open tanks", "Downs cells"], "A", "Nafion membrane.", "Chlor-alkali"],
        ["MEDIUM", "Brine electrolysis produces", ["Cl₂, NaOH and H₂", "Na metal and Cl₂ only", "HCl and NaOH", "O₂ and NaCl"], "A", "Chlor-alkali products.", "Chlor-alkali"],
        ["MEDIUM", "1 kA·h at 100% current efficiency yields about", ["1.32 kg of Cl₂", "0.66 kg", "2.65 kg", "35.5 kg"], "A", "37.3 mol e⁻ → 18.7 mol Cl₂.", "Faraday's law"],
        ["HARD", "Per tonne of Cl₂, a chlor-alkali cell co-produces about", ["1.13 t of NaOH", "0.56 t", "2.26 t", "1 t"], "A", "80/71.", "Stoichiometry"],
        ["HARD", "Mercury cells have been phased out mainly because of", ["mercury pollution", "low purity of NaOH", "high capital cost only", "chlorine leaks"], "A", "Minamata Convention.", "Chlor-alkali"],
      ],
    },
    "Fertilizers: ammonia and urea": {
      lesson: [
        { id: "nh3", type: "text", heading: "Ammonia (Haber–Bosch)", body: "N₂ + 3H₂ ⇌ 2NH₃ is exothermic with fewer moles, so equilibrium favours high pressure (150–300 bar) and low temperature; a promoted iron catalyst at 400–500 °C balances rate. Per-pass conversion is low (≈ 15–25%), so unreacted gas is recycled with a purge for inerts." },
        { id: "urea", type: "text", heading: "Urea", body: "2NH₃ + CO₂ → NH₂COONH₄ (ammonium carbamate) → NH₂CONH₂ + H₂O. Urea contains 46.7% nitrogen." },
      ],
      mcqs: [
        ["EASY", "Ammonia synthesis uses a catalyst of", ["promoted iron", "vanadium pentoxide", "silver", "zeolite"], "A", "Haber–Bosch.", "Ammonia"],
        ["EASY", "The intermediate in urea manufacture is", ["ammonium carbamate", "ammonium nitrate", "biuret", "cyanamide"], "A", "Dehydrates to urea.", "Urea"],
        ["MEDIUM", "The nitrogen content of urea is about", ["46.7%", "28%", "82%", "35%"], "A", "28/60.", "Urea"],
        ["MEDIUM", "1 t of urea needs about how much NH₃?", ["0.567 t", "0.283 t", "1 t", "0.733 t"], "A", "34/60.", "Stoichiometry"],
        ["HARD", "1 t of urea needs about how much CO₂?", ["0.733 t", "0.567 t", "0.44 t", "1.2 t"], "A", "44/60.", "Stoichiometry"],
        ["HARD", "Ammonia equilibrium conversion is favoured by", ["high pressure and low temperature", "low pressure and high temperature", "low pressure only", "high temperature only"], "A", "Exothermic, fewer moles.", "Ammonia"],
      ],
    },
    "Pulp and paper, sugar and ethanol": {
      lesson: [
        { id: "pulp", type: "text", heading: "Pulp and paper", body: "Kraft (sulfate) pulping cooks wood chips in NaOH + Na₂S; the black liquor is burnt in a recovery boiler to regain chemicals. Sulfite pulping is the older alternative; pulp is then bleached and formed into paper." },
        { id: "sugar", type: "text", heading: "Sugar and ethanol", body: "Cane is crushed, the juice clarified with lime, concentrated in multiple-effect evaporators, crystallised and centrifuged; molasses is the by-product. Fermentation C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ gives at most 0.511 g ethanol per g glucose; distillation stops at the 95.6 wt% azeotrope, and molecular sieves give anhydrous ethanol." },
      ],
      mcqs: [
        ["EASY", "Kraft pulping uses", ["NaOH and Na₂S", "H₂SO₄ only", "Cl₂ only", "NH₃"], "A", "Sulfate process.", "Pulp"],
        ["EASY", "The ethanol–water azeotrope is at about", ["95.6 wt% ethanol", "50%", "99.9%", "80%"], "A", "Limits plain distillation.", "Ethanol"],
        ["MEDIUM", "1 kg of glucose can theoretically give", ["0.511 kg of ethanol", "1 kg", "0.25 kg", "0.92 kg"], "A", "92/180.", "Fermentation"],
        ["MEDIUM", "Molasses, a sugar-industry by-product, is mainly used to make", ["ethanol", "paper", "urea", "styrene"], "A", "Fermentation feed.", "Sugar"],
        ["HARD", "At 90% of theoretical yield, 100 kg of glucose gives about", ["46 kg of ethanol", "51 kg", "90 kg", "41 kg"], "A", "0.9 × 51.1.", "Fermentation"],
        ["HARD", "Anhydrous ethanol is obtained beyond the azeotrope by", ["molecular sieves or azeotropic distillation", "simple distillation", "filtration", "crystallisation"], "A", "Break the azeotrope.", "Ethanol"],
      ],
    },
    "Petroleum refining": {
      lesson: [
        { id: "dist", type: "text", heading: "Separation", body: "Atmospheric distillation splits crude into gas, naphtha, kerosene, diesel and residue; vacuum distillation handles the residue without thermal cracking." },
        { id: "conv", type: "table", caption: "Conversion and treating", headers: ["Process", "Purpose"], rows: [["Fluid catalytic cracking (zeolite)", "Heavy oil → gasoline, olefins"], ["Hydrocracking", "Heavy oil → middle distillates with H₂"], ["Catalytic reforming (Pt)", "Raise octane; makes aromatics and H₂"], ["Hydrotreating", "Remove sulfur (as H₂S) and nitrogen"], ["Alkylation, isomerisation", "High-octane blending stocks"]] },
        { id: "api", type: "formula", label: "API gravity", expression: "°API = 141.5/SG − 131.5" },
      ],
      mcqs: [
        ["EASY", "Fluid catalytic cracking uses a catalyst of", ["zeolite", "iron", "silver", "V₂O₅"], "A", "Acidic sites.", "FCC"],
        ["EASY", "Catalytic reforming mainly raises", ["octane number", "cetane number", "sulfur content", "viscosity"], "A", "Aromatics.", "Reforming"],
        ["MEDIUM", "A crude with SG 0.85 has an API gravity of about", ["35", "45", "25", "85"], "A", "141.5/0.85 − 131.5.", "API gravity"],
        ["MEDIUM", "Atmospheric residue is distilled under vacuum to", ["avoid thermal cracking", "raise its sulfur", "make it lighter chemically", "save catalyst"], "A", "Lower boiling points.", "Vacuum distillation"],
        ["HARD", "40 °API corresponds to an SG of about", ["0.825", "0.85", "0.9", "0.78"], "A", "141.5/171.5.", "API gravity"],
        ["HARD", "Hydrotreating removes sulfur as", ["H₂S", "SO₂", "elemental S", "H₂SO₄"], "A", "Hydrogenolysis.", "Hydrotreating"],
      ],
    },
    "Petrochemicals: ethylbenzene, styrene and ethylene oxide": {
      lesson: [
        { id: "eb", type: "text", heading: "Ethylbenzene and styrene", body: "Benzene is alkylated with ethylene (zeolite catalyst) to ethylbenzene. Ethylbenzene is dehydrogenated to styrene over iron oxide at about 600 °C with steam dilution; the reaction is endothermic and increases moles, so low partial pressure and high temperature favour it." },
        { id: "eo", type: "text", heading: "Ethylene oxide", body: "Ethylene + ½O₂ → ethylene oxide over silver; EO is hydrolysed to ethylene glycol (a polyester monomer)." },
      ],
      mcqs: [
        ["EASY", "Ethylene oxide is made over a catalyst of", ["silver", "iron oxide", "zeolite", "nickel"], "A", "Direct oxidation.", "Ethylene oxide"],
        ["EASY", "Styrene is made by", ["dehydrogenating ethylbenzene", "oxidising ethylene", "cracking naphtha only", "polymerising benzene"], "A", "EB → styrene + H₂.", "Styrene"],
        ["MEDIUM", "Ethylbenzene dehydrogenation is favoured by", ["low partial pressure (steam dilution) and high temperature", "high pressure and low temperature", "high pressure only", "low temperature only"], "A", "Endothermic, more moles.", "Styrene"],
        ["MEDIUM", "Hydrolysis of ethylene oxide gives", ["ethylene glycol", "acetaldehyde", "ethanol", "acetic acid"], "A", "EO + H₂O.", "Ethylene oxide"],
        ["HARD", "At 90% selectivity, 1 t of ethylbenzene gives about", ["0.88 t of styrene", "0.98 t", "0.9 t", "0.8 t"], "A", "(104/106) × 0.9.", "Stoichiometry"],
        ["HARD", "1 t of ethylbenzene needs at least about how much benzene?", ["0.736 t", "1 t", "0.264 t", "0.5 t"], "A", "78/106.", "Stoichiometry"],
      ],
    },
    "Polymers: polyethylene and polyester": {
      lesson: [
        { id: "pe", type: "table", caption: "Polyethylene", headers: ["Grade", "Process"], rows: [["LDPE", "Free-radical, very high pressure (1000–3000 bar)"], ["HDPE", "Low pressure, Ziegler–Natta or Phillips catalysts"], ["LLDPE", "Copolymer with α-olefins, low pressure"]] },
        { id: "pet", type: "text", heading: "Polyester (PET)", body: "Purified terephthalic acid + ethylene glycol by step-growth (condensation) polymerisation. High molecular weight needs very high conversion: Carothers X_n = 1/(1 − p)." },
      ],
      mcqs: [
        ["EASY", "LDPE is made by", ["high-pressure free-radical polymerisation", "Ziegler–Natta at low pressure", "condensation", "ionic polymerisation in water"], "A", "Branched chains.", "Polyethylene"],
        ["EASY", "HDPE is typically made with", ["Ziegler–Natta catalysts", "free radicals at 2000 bar", "silver catalysts", "V₂O₅"], "A", "Linear chains.", "Polyethylene"],
        ["MEDIUM", "In step-growth polymerisation at p = 0.99, Carothers' X_n is", ["100", "99", "10", "1000"], "A", "1/(1 − 0.99).", "Carothers"],
        ["MEDIUM", "PET is made from", ["terephthalic acid and ethylene glycol", "ethylene alone", "styrene and butadiene", "adipic acid and hexamethylenediamine"], "A", "Polyester.", "PET"],
        ["HARD", "X_n = 200 needs a conversion of", ["0.995", "0.99", "0.98", "0.999"], "A", "1 − 1/200.", "Carothers"],
        ["HARD", "High-molecular-weight PET needs", ["conversion very close to 1", "low conversion", "free-radical initiators", "high pressure only"], "A", "Step growth.", "PET"],
      ],
    },
  },
};
