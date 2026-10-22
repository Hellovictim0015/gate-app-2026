// PI · Industrial Engineering, and Operations Research and Operations Management topics not shared with ME:
// lessons and practice MCQs (original content). Keyed by subject, then topic, exactly as in
// db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const PI_OPS: Record<string, Record<string, TopicContent>> = {
  "Product Design and Development": {
    "Product design principles and tolerance design": {
      lesson: [
        { id: "aims", type: "text", heading: "Good design", body: "A product must perform its function reliably, be easy and cheap to make and assemble, look right and be serviceable. Taguchi splits design into system, parameter and tolerance design." },
        { id: "stack", type: "formula", label: "Tolerance stack-up (n parts with tolerances tᵢ)", expression: "worst case: T = Σ tᵢ;  statistical (RSS): T = √Σ tᵢ²", note: "Allocating an assembly tolerance T equally by RSS: tᵢ = T/√n." },
      ],
      mcqs: [
        ["EASY", "Worst-case tolerance stack-up adds the part tolerances", ["arithmetically", "as root sum of squares", "by averaging", "by taking the largest"], "A", "Every part at its limit.", "Stack-up"],
        ["EASY", "Compared with worst case, the RSS method gives an assembly tolerance that is", ["smaller", "larger", "the same", "zero"], "A", "Extremes rarely coincide.", "Stack-up"],
        ["MEDIUM", "Four parts of ±0.1 mm each stack (worst case) to", ["±0.4 mm", "±0.2 mm", "±0.1 mm", "±0.8 mm"], "A", "4 × 0.1.", "Stack-up"],
        ["MEDIUM", "The same parts stack (RSS) to", ["±0.2 mm", "±0.4 mm", "±0.1 mm", "±0.16 mm"], "A", "√(4 × 0.01).", "Stack-up"],
        ["HARD", "An assembly tolerance of ±0.3 mm shared equally by RSS among 3 parts allows each about", ["±0.173 mm", "±0.1 mm", "±0.3 mm", "±0.15 mm"], "A", "0.3/√3.", "Allocation"],
        ["HARD", "Taguchi's three stages of design are", ["system, parameter and tolerance design", "concept, prototype and test", "plan, do and check", "form, fit and function"], "A", "Robust design.", "Taguchi"],
      ],
    },
    "Product life cycle and standardization": {
      lesson: [
        { id: "plc", type: "table", caption: "Product life cycle", headers: ["Stage", "Features"], rows: [["Introduction", "Low sales, high cost"], ["Growth", "Rising sales and profits"], ["Maturity", "Peak sales, strongest competition"], ["Decline", "Falling sales: harvest or withdraw"]] },
        { id: "std", type: "text", heading: "Variety control", body: "Standardisation fixes accepted sizes and specifications; simplification removes unnecessary variety; diversification adds variety where it pays. Preferred numbers (Renard series) space sizes geometrically." },
        { id: "renard", type: "formula", label: "Renard series ratios", expression: "R5: 10^(1/5) ≈ 1.58;  R10: 10^(1/10) ≈ 1.26;  R20: 10^(1/20) ≈ 1.12" },
      ],
      mcqs: [
        ["EASY", "Sales peak and competition is strongest in the", ["maturity stage", "introduction stage", "growth stage", "decline stage"], "A", "Market saturation.", "Life cycle"],
        ["EASY", "Simplification means", ["removing unnecessary variety", "adding new variants", "raising prices", "outsourcing"], "A", "Variety reduction.", "Variety control"],
        ["MEDIUM", "The R10 Renard series has a step ratio of about", ["1.26", "1.58", "1.12", "2"], "A", "10^(1/10).", "Renard series"],
        ["MEDIUM", "The R5 series starting at 1 runs approximately", ["1, 1.6, 2.5, 4, 6.3", "1, 2, 3, 4, 5", "1, 1.25, 1.6, 2, 2.5", "1, 2, 4, 8, 16"], "A", "Ratio 1.58.", "Renard series"],
        ["HARD", "The R20 series has a step ratio of about", ["1.12", "1.26", "1.06", "1.58"], "A", "10^(1/20).", "Renard series"],
        ["HARD", "In the decline stage a firm usually", ["harvests or withdraws the product", "invests heavily in growth", "launches the product", "doubles advertising"], "A", "Falling demand.", "Life cycle"],
      ],
    },
    "Value engineering": {
      lesson: [
        { id: "value", type: "formula", label: "Value", expression: "value = function (worth)/cost" },
        { id: "plan", type: "text", heading: "Job plan", body: "Information, function analysis (functions named as verb + noun, e.g. 'transmit torque'), creative, evaluation, development and presentation phases. Use value comes from performance; esteem value from appeal or prestige." },
      ],
      mcqs: [
        ["EASY", "In value engineering, value is", ["function divided by cost", "cost divided by function", "price minus cost", "profit"], "A", "Worth per rupee.", "Value"],
        ["EASY", "Functions are described using", ["a verb and a noun", "a single adjective", "a cost figure", "a drawing number"], "A", "e.g. 'support load'.", "Function analysis"],
        ["MEDIUM", "A function worth ₹50 costing ₹80 has a value index of", ["0.625", "1.6", "0.8", "0.5"], "A", "50/80.", "Value"],
        ["MEDIUM", "Cutting that cost to ₹60 raises the value index to about", ["0.83", "0.63", "1.2", "0.6"], "A", "50/60.", "Value"],
        ["HARD", "Value improves when", ["cost falls with function unchanged", "cost rises with function unchanged", "function falls with cost unchanged", "both rise equally"], "A", "Ratio rises.", "Value"],
        ["HARD", "Value from a product's prestige or appeal is called", ["esteem value", "use value", "cost value", "exchange value"], "A", "Beyond function.", "Types of value"],
      ],
    },
    "Concurrent engineering and design for X": {
      lesson: [
        { id: "ce", type: "text", heading: "Concurrent engineering", body: "Product, process, quality and supply are designed in parallel by cross-functional teams, cutting time to market and costly late changes (the cost of a change rises sharply in later stages)." },
        { id: "dfa", type: "formula", label: "Design for assembly (Boothroyd)", expression: "design efficiency = 3 N_min / total assembly time (s)", note: "A part is needed only if it moves relative to others, must be a different material, or must be separate for assembly or service." },
      ],
      mcqs: [
        ["EASY", "Concurrent engineering carries out design activities", ["in parallel with cross-functional teams", "strictly one after another", "only after production", "without suppliers"], "A", "Simultaneous.", "Concurrent engineering"],
        ["EASY", "Design for assembly mainly aims to", ["reduce the number of parts", "increase the number of fasteners", "add colours", "lengthen assembly"], "A", "Fewer parts.", "DFA"],
        ["MEDIUM", "N_min = 4 and a 40 s assembly time give a DFA efficiency of", ["30%", "10%", "40%", "75%"], "A", "12/40.", "DFA"],
        ["MEDIUM", "Cutting that assembly time to 24 s raises the efficiency to", ["50%", "30%", "60%", "16.7%"], "A", "12/24.", "DFA"],
        ["HARD", "Under Boothroyd's criteria a part is essential if it", ["moves relative to others, needs a different material, or must be separate for assembly/service", "is cheap", "is a fastener", "is made in-house"], "A", "Theoretical minimum part count.", "DFA"],
        ["HARD", "The cost of making a design change", ["rises sharply in later stages", "falls in later stages", "stays constant", "is zero after launch"], "A", "Rule of ten.", "Concurrent engineering"],
      ],
    },
  },

  "Work System Design": {
    "Scientific management": {
      lesson: [
        { id: "taylor", type: "text", heading: "Pioneers", body: "Taylor: time study, standard methods, differential piece rate, functional foremanship (eight foremen). The Gilbreths: motion study and therbligs. Gantt: the Gantt chart and the task-and-bonus plan." },
        { id: "incent", type: "formula", label: "Incentive plans (standard time S, actual time T, rate R)", expression: "Halsey: wage = TR + ½(S − T)R;  Rowan: wage = TR + ((S − T)/S) TR" },
      ],
      mcqs: [
        ["EASY", "Therbligs were introduced by", ["the Gilbreths", "Taylor", "Gantt", "Fayol"], "A", "Gilbreth spelled backwards.", "Pioneers"],
        ["EASY", "The differential piece-rate system is due to", ["Taylor", "Gilbreth", "Gantt", "Deming"], "A", "Scientific management.", "Pioneers"],
        ["MEDIUM", "Taylor's functional foremanship used", ["eight specialised foremen", "one foreman", "two foremen", "no supervisors"], "A", "Planning and shop functions.", "Pioneers"],
        ["MEDIUM", "The Gantt chart is associated with", ["Henry Gantt", "Frederick Taylor", "Frank Gilbreth", "Henri Fayol"], "A", "Scheduling chart.", "Pioneers"],
        ["HARD", "S = 10 h, T = 8 h and ₹100/h under the Halsey 50% plan pay", ["₹900", "₹800", "₹960", "₹1000"], "A", "800 + 0.5 × 2 × 100.", "Incentives"],
        ["HARD", "The same job under the Rowan plan pays", ["₹960", "₹900", "₹1000", "₹800"], "A", "800 + 0.2 × 800.", "Incentives"],
      ],
    },
    "Method study and motion economy": {
      lesson: [
        { id: "steps", type: "text", heading: "Steps (SREDIM)", body: "Select, Record, Examine (questioning: what, where, when, who, how — and why), Develop, Install, Maintain. Recording uses flow process charts, two-handed charts, SIMO charts (micromotion study from film, timed in winks of 1/2000 min) and cyclegraphs." },
        { id: "symbols", type: "table", caption: "ASME process chart symbols", headers: ["Symbol", "Activity"], rows: [["○", "Operation"], ["□", "Inspection"], ["⇨", "Transport"], ["D", "Delay"], ["▽", "Storage"]] },
        { id: "moe", type: "text", heading: "Principles of motion economy", body: "Use both hands simultaneously and symmetrically, minimise motions, keep tools in fixed positions within normal reach, use gravity feed and drop delivery." },
      ],
      mcqs: [
        ["EASY", "On a process chart, a square denotes", ["inspection", "operation", "transport", "storage"], "A", "ASME symbols.", "Symbols"],
        ["EASY", "The letter D on a process chart denotes", ["delay", "distance", "decision", "drilling"], "A", "Temporary wait.", "Symbols"],
        ["MEDIUM", "A SIMO chart is used in", ["micromotion study", "work sampling", "line balancing", "plant location"], "A", "Simultaneous motions.", "Recording"],
        ["MEDIUM", "One wink in micromotion study equals", ["1/2000 min", "1/1000 min", "1/60 min", "1 s"], "A", "Film timing unit.", "Micromotion"],
        ["HARD", "Which is a principle of motion economy?", ["Both hands should begin and end motions together", "One hand should hold while the other works", "Tools should be placed randomly", "Avoid gravity feed"], "A", "Symmetry.", "Motion economy"],
        ["HARD", "In SREDIM, the questioning technique belongs to the", ["Examine step", "Record step", "Install step", "Select step"], "A", "Critical examination.", "Steps"],
      ],
    },
    "Work measurement": {
      lesson: [
        { id: "ts", type: "formula", label: "Time study", expression: "normal time = observed time × rating/100;  standard time = normal time × (1 + allowance)" },
        { id: "ws", type: "formula", label: "Work sampling (95% confidence, absolute accuracy L)", expression: "n = 4p(1 − p)/L²" },
        { id: "pmts", type: "text", heading: "PMTS and standard data", body: "Predetermined motion time systems such as MTM build times from elemental motions: 1 TMU = 0.00001 h = 0.036 s. Standard data reuse element times for similar jobs." },
      ],
      mcqs: [
        ["EASY", "Standard time is normal time plus", ["allowances", "rating", "overtime", "setup cost"], "A", "Fatigue, personal, delay.", "Time study"],
        ["EASY", "MTM is an example of", ["a predetermined motion time system", "work sampling", "a rating scale", "a layout method"], "A", "PMTS.", "PMTS"],
        ["MEDIUM", "Observed 2.0 min, rating 110% and 15% allowance give a standard time of", ["2.53 min", "2.2 min", "2.3 min", "2.42 min"], "A", "2.2 × 1.15.", "Time study"],
        ["MEDIUM", "Work sampling with p = 0.2 and ±0.02 absolute accuracy (95%) needs", ["1600 observations", "400 observations", "800 observations", "3200 observations"], "A", "4 × 0.16/0.0004.", "Work sampling"],
        ["HARD", "1000 TMU equals", ["36 s", "3.6 s", "0.6 min", "1 min"], "A", "0.036 s each.", "PMTS"],
        ["HARD", "At 2.53 min per piece, an 8-hour shift's standard output is about", ["189 pieces", "200 pieces", "160 pieces", "253 pieces"], "A", "480/2.53.", "Output"],
      ],
    },
    Ergonomics: {
      lesson: [
        { id: "anthro", type: "text", heading: "Anthropometry", body: "Design clearances (door heights) for the 95th percentile and reaches for the 5th percentile, so most users fit. Percentile value = mean + z × SD (z = 1.645 for the 95th)." },
        { id: "niosh", type: "formula", label: "NIOSH lifting equation", expression: "RWL = 23 kg × HM × VM × DM × AM × FM × CM, HM = 25/H (cm);  lifting index = load/RWL" },
        { id: "noise", type: "text", heading: "Noise", body: "OSHA allows 90 dBA for 8 h, halving the time for every 5 dB increase (95 dBA: 4 h)." },
      ],
      mcqs: [
        ["EASY", "Door height should be designed for the", ["95th percentile user", "5th percentile user", "average user", "smallest user"], "A", "Clearance.", "Anthropometry"],
        ["EASY", "Reach distances should be designed for the", ["5th percentile user", "95th percentile user", "average user", "tallest user"], "A", "Smaller users must reach.", "Anthropometry"],
        ["MEDIUM", "Stature with mean 170 cm and SD 7 cm has a 95th percentile of about", ["181.5 cm", "177 cm", "184 cm", "174 cm"], "A", "170 + 1.645 × 7.", "Percentiles"],
        ["MEDIUM", "Under OSHA, exposure to 95 dBA is allowed for", ["4 h", "8 h", "2 h", "6 h"], "A", "5 dB exchange rate.", "Noise"],
        ["HARD", "With H = 50 cm and all other multipliers 1, the NIOSH recommended weight limit is", ["11.5 kg", "23 kg", "15 kg", "5.75 kg"], "A", "23 × 0.5.", "NIOSH"],
        ["HARD", "Lifting 15 kg against that limit gives a lifting index of about", ["1.30", "0.77", "1", "0.65"], "A", "15/11.5.", "NIOSH"],
      ],
    },
    "Job evaluation and merit rating": {
      lesson: [
        { id: "je", type: "table", caption: "Job evaluation methods", headers: ["Method", "Approach"], rows: [["Ranking", "Order whole jobs (paired comparison: n(n − 1)/2 pairs)"], ["Grading / classification", "Fit jobs into predefined grades"], ["Factor comparison", "Compare jobs factor by factor in money terms"], ["Point method", "Score factors; total points set the wage"]] },
        { id: "mr", type: "text", heading: "Merit rating", body: "Job evaluation rates the job; merit rating rates the person doing it (graphic rating scales, ranking, forced distribution into fixed percentage bands)." },
      ],
      mcqs: [
        ["EASY", "Job evaluation rates", ["the job, not the person", "the person", "the product", "the machine"], "A", "Relative job worth.", "Job evaluation"],
        ["EASY", "Merit rating rates", ["the individual's performance", "the job's difficulty", "the plant layout", "the product price"], "A", "Person.", "Merit rating"],
        ["MEDIUM", "A point method with wage = ₹100 + ₹2 × points pays a 250-point job", ["₹600", "₹500", "₹350", "₹700"], "A", "100 + 500.", "Point method"],
        ["MEDIUM", "Paired-comparison ranking of 10 jobs needs", ["45 comparisons", "90 comparisons", "10 comparisons", "100 comparisons"], "A", "10 × 9/2.", "Ranking"],
        ["HARD", "The most quantitative job evaluation method is the", ["point method", "ranking method", "grading method", "paired comparison"], "A", "Scores each factor.", "Methods"],
        ["HARD", "Forced distribution merit rating", ["places employees in fixed percentage bands", "ranks jobs", "uses time study", "scores machines"], "A", "Bell-curve quotas.", "Merit rating"],
      ],
    },
  },

  "Facility Design": {
    "Facility location": {
      lesson: [
        { id: "methods", type: "table", caption: "Methods", headers: ["Method", "Idea"], rows: [["Factor rating", "Weighted scores of qualitative factors"], ["Centre of gravity", "x* = Σwᵢxᵢ/Σwᵢ, y* = Σwᵢyᵢ/Σwᵢ"], ["Locational break-even", "Compare fixed + variable cost lines"], ["Median method", "Minimises rectilinear weighted distance: cumulative weight reaches half"]] },
      ],
      mcqs: [
        ["EASY", "Factor rating compares sites by", ["weighted scores of factors", "cost only", "distance only", "random choice"], "A", "Qualitative factors.", "Factor rating"],
        ["EASY", "The centre-of-gravity method weights locations by", ["volumes shipped", "land price", "altitude", "population only"], "A", "Weighted average.", "Centre of gravity"],
        ["MEDIUM", "Loads 100 at (0, 0), 300 at (10, 0) and 100 at (0, 10) give a centre of gravity at", ["(6, 2)", "(3.3, 3.3)", "(5, 5)", "(2, 6)"], "A", "3000/500, 1000/500.", "Centre of gravity"],
        ["MEDIUM", "Site A (₹1 lakh fixed, ₹20/unit) and site B (₹1.5 lakh fixed, ₹15/unit) cost the same at", ["10 000 units", "5000 units", "20 000 units", "7500 units"], "A", "50 000/5.", "Break-even"],
        ["HARD", "Weights 0.5, 0.3, 0.2 and site A scores 80, 60, 90 give a total of", ["76", "75", "80", "72"], "A", "40 + 18 + 18.", "Factor rating"],
        ["HARD", "Weights 10 at x = 0, 20 at x = 5 and 40 at x = 8: the rectilinear optimum is at", ["x = 8", "x = 5", "x = 0", "x = 5.7"], "A", "Cumulative weight passes 35 at 8.", "Median method"],
      ],
    },
    "Plant layout": {
      lesson: [
        { id: "types", type: "table", caption: "Layout types", headers: ["Layout", "Suits"], rows: [["Product (line)", "High volume, standard products"], ["Process (functional)", "Low volume, high variety"], ["Fixed position", "Ships, aircraft, large structures"], ["Cellular", "Part families"]] },
        { id: "eval", type: "text", heading: "Evaluating layouts", body: "Load–distance score = Σ flow × distance. CRAFT improves an existing layout by pairwise exchanges; CORELAP and ALDEP construct layouts. Systematic layout planning uses a REL chart: A (absolutely necessary), E, I, O, U (unimportant), X (undesirable)." },
      ],
      mcqs: [
        ["EASY", "High-volume standard products suit a", ["product layout", "process layout", "fixed-position layout", "random layout"], "A", "Line flow.", "Layout types"],
        ["EASY", "CRAFT is", ["an improvement algorithm", "a construction algorithm", "a forecasting method", "a costing method"], "A", "Pairwise exchange.", "Algorithms"],
        ["MEDIUM", "Flows A–B 10, B–C 20 and A–C 5 with A, B, C one unit apart in a line give a load–distance of", ["40", "45", "55", "35"], "A", "10 + 20 + 10.", "Load–distance"],
        ["MEDIUM", "Ordering them A, C, B gives", ["45", "40", "55", "50"], "A", "20 + 20 + 5.", "Load–distance"],
        ["HARD", "In a REL chart, X means", ["closeness undesirable", "absolutely necessary", "ordinary", "unimportant"], "A", "Keep apart.", "REL chart"],
        ["HARD", "A fixed-position layout suits", ["shipbuilding and aircraft assembly", "bottling lines", "job shops", "cell manufacturing"], "A", "Product stays put.", "Layout types"],
      ],
    },
    "Assembly line balancing": {
      lesson: [
        { id: "f", type: "formula", label: "Key measures", expression: "cycle time C = available time/demand;  N_min = ⌈Σt/C⌉;  efficiency = Σt/(N C);  balance delay = 1 − efficiency" },
        { id: "heur", type: "text", heading: "Heuristics", body: "Largest candidate rule and ranked positional weight assign tasks to stations without breaking precedence or exceeding C." },
        { id: "ex", type: "example", title: "Worked example", question: "480 min/shift, demand 96; task times total 15 min.", steps: ["C = 5 min; N_min = 3.", "With 4 stations: 15/20."], answer: "Efficiency 75%" },
      ],
      mcqs: [
        ["EASY", "Cycle time equals", ["available time / demand", "demand / available time", "sum of task times", "number of stations"], "A", "Takt time.", "Cycle time"],
        ["EASY", "Balance delay equals", ["1 − line efficiency", "line efficiency", "cycle time", "idle stations"], "A", "Idle fraction.", "Balance delay"],
        ["MEDIUM", "480 min available and demand of 96 units give a cycle time of", ["5 min", "4.8 min", "96 min", "2 min"], "A", "480/96.", "Cycle time"],
        ["MEDIUM", "With total task time 15 min, the minimum number of stations is", ["3", "2", "4", "5"], "A", "15/5.", "Stations"],
        ["HARD", "If the line actually needs 4 stations, its efficiency is", ["75%", "80%", "60%", "100%"], "A", "15/20.", "Efficiency"],
        ["HARD", "Its balance delay is", ["25%", "75%", "20%", "33%"], "A", "1 − 0.75.", "Balance delay"],
      ],
    },
    "Material handling": {
      lesson: [
        { id: "prin", type: "text", heading: "Principles", body: "Move unit loads, use gravity, minimise handling and distance, standardise equipment and integrate handling with storage." },
        { id: "eq", type: "table", caption: "Equipment", headers: ["Equipment", "Use"], rows: [["Conveyors", "Fixed routes, continuous flow"], ["Overhead cranes", "Heavy loads within a bay"], ["Forklifts", "Pallets, flexible routes"], ["AGVs", "Automated flexible transport"]] },
        { id: "agv", type: "formula", label: "Sizing", expression: "AGVs = deliveries/h × trip time/(60 × efficiency);  conveyor rate = speed/spacing" },
      ],
      mcqs: [
        ["EASY", "The unit load principle says to", ["move items in the largest practical unit", "move one piece at a time", "avoid pallets", "store loose items"], "A", "Fewer moves.", "Principles"],
        ["EASY", "Heavy loads within a bay are best moved by", ["an overhead crane", "a belt conveyor", "a hand trolley", "a chute"], "A", "Covers the bay.", "Equipment"],
        ["MEDIUM", "40 deliveries/h, 6 min per trip and 85% efficiency need", ["5 AGVs", "4 AGVs", "6 AGVs", "3 AGVs"], "A", "240/51 = 4.7.", "AGVs"],
        ["MEDIUM", "A conveyor at 30 m/min with parts 1.5 m apart delivers", ["20 parts/min", "45 parts/min", "15 parts/min", "30 parts/min"], "A", "30/1.5.", "Conveyors"],
        ["HARD", "At 100% efficiency the same AGV duty needs", ["4 AGVs", "5 AGVs", "3 AGVs", "6 AGVs"], "A", "240/60.", "AGVs"],
        ["HARD", "Using chutes and roller conveyors applies the principle of", ["gravity", "unit load", "standardisation", "flexibility"], "A", "Free energy.", "Principles"],
      ],
    },
  },

  "Operations Research": {
    "Duality and sensitivity analysis": {
      lesson: [
        { id: "dual", type: "formula", label: "Primal–dual pair", expression: "max cᵀx s.t. Ax ≤ b, x ≥ 0  ⇔  min bᵀy s.t. Aᵀy ≥ c, y ≥ 0" },
        { id: "thm", type: "text", heading: "Theorems", body: "Strong duality: both optima are equal. Dual variables are shadow prices: the gain per extra unit of each resource. Complementary slackness: a constraint with slack has a zero shadow price. Sensitivity analysis finds ranges of c and b over which the basis stays optimal." },
        { id: "ex", type: "example", title: "Worked example", question: "max 3x + 5y s.t. x ≤ 4, 2y ≤ 12, 3x + 2y ≤ 18.", steps: ["Optimum at (2, 6), z = 36.", "Duals (0, 1.5, 1): bᵀy = 0 + 18 + 18 = 36."], answer: "z = 36" },
      ],
      mcqs: [
        ["EASY", "The dual of a maximisation LP is", ["a minimisation LP", "another maximisation", "an integer program", "not defined"], "A", "Symmetric pair.", "Duality"],
        ["EASY", "Strong duality says the primal and dual optima are", ["equal", "unrelated", "opposite in sign", "always zero"], "A", "If both are feasible.", "Duality"],
        ["MEDIUM", "max 3x + 5y with x ≤ 4, 2y ≤ 12, 3x + 2y ≤ 18 has an optimal value of", ["36", "42", "30", "27"], "A", "At (2, 6).", "LP"],
        ["MEDIUM", "The shadow price of the constraint 2y ≤ 12 is", ["1.5", "1", "0", "5"], "A", "Dual value.", "Shadow prices"],
        ["HARD", "That LP's dual has how many variables?", ["3", "2", "5", "1"], "A", "One per primal constraint.", "Duality"],
        ["HARD", "At the optimum x = 2 < 4, so the shadow price of x ≤ 4 is", ["0", "1", "3", "1.5"], "A", "Complementary slackness.", "Complementary slackness"],
      ],
    },
    "Integer programming": {
      lesson: [
        { id: "ip", type: "text", heading: "Integer programs", body: "Some or all variables must be integers (binary for yes/no decisions, fixed charges, either-or constraints). Rounding an LP solution may be infeasible or sub-optimal." },
        { id: "bb", type: "text", heading: "Branch and bound", body: "Solve the LP relaxation (an upper bound for maximisation), branch on a fractional variable, and prune nodes whose bound can't beat the best integer solution found." },
        { id: "ex", type: "example", title: "Knapsack", question: "Capacity 10; items (weight, value): (5, 10), (4, 7), (6, 12), (3, 5).", steps: ["Best integer: items 2 and 3, weight 10, value 19.", "LP relaxation: item 1 plus 5/6 of item 3 → 20."], answer: "Optimum 19; LP bound 20" },
      ],
      mcqs: [
        ["EASY", "Integer programs are commonly solved by", ["branch and bound", "the simplex method alone", "Newton's method", "the Hungarian method only"], "A", "Enumerative.", "Branch and bound"],
        ["EASY", "For a maximisation IP, the LP relaxation gives", ["an upper bound", "a lower bound", "the exact answer always", "an infeasible point"], "A", "Fewer constraints.", "Relaxation"],
        ["MEDIUM", "In the knapsack example, the best integer value is", ["19", "20", "17", "22"], "A", "Items of weight 4 and 6.", "Knapsack"],
        ["MEDIUM", "Its LP relaxation bound is", ["20", "19", "22", "17"], "A", "10 + (5/6) × 12.", "Relaxation"],
        ["HARD", "A fixed set-up cost incurred only if production is positive is modelled with", ["a binary variable", "a continuous slack", "a negative variable", "a dual price"], "A", "Fixed-charge constraint.", "Modelling"],
        ["HARD", "Complete enumeration of 4 binary variables checks", ["16 solutions", "8 solutions", "4 solutions", "24 solutions"], "A", "2⁴.", "Enumeration"],
      ],
    },
    "Discrete event simulation": {
      lesson: [
        { id: "des", type: "text", heading: "Discrete event simulation", body: "The system state changes only at events (arrivals, service completions); the clock jumps from one event to the next. Random inputs come from random numbers (Monte Carlo); a warm-up period removes start-up bias." },
        { id: "rng", type: "formula", label: "Random variates", expression: "LCG: X_(n+1) = (aXₙ + c) mod m;  exponential by inverse transform: x = −ln(U)/λ" },
        { id: "ex", type: "example", title: "Single server", question: "Arrivals at 0, 3, 5; service times 4, 2, 3.", steps: ["Customer 1: 0–4.", "Customer 2 waits 1: 4–6.", "Customer 3 waits 1: 6–9."], answer: "Average wait ≈ 0.67" },
      ],
      mcqs: [
        ["EASY", "In discrete event simulation, the clock", ["jumps to the next event", "moves in fixed tiny steps only", "never moves", "runs backwards"], "A", "Next-event time advance.", "Clock"],
        ["EASY", "Monte Carlo simulation relies on", ["random numbers", "exact formulas only", "linear programming", "Gantt charts"], "A", "Sampling.", "Monte Carlo"],
        ["MEDIUM", "X_(n+1) = (5Xₙ + 3) mod 16 with X₀ = 7 gives X₁ =", ["6", "38", "7", "1"], "A", "38 mod 16.", "LCG"],
        ["MEDIUM", "U = 0.5 and λ = 2 give an exponential variate of about", ["0.347", "0.693", "0.25", "1.39"], "A", "−ln 0.5/2.", "Inverse transform"],
        ["HARD", "Arrivals at 0, 3, 5 with service 4, 2, 3 give an average wait of about", ["0.67", "1", "0.33", "2"], "A", "(0 + 1 + 1)/3.", "Single server"],
        ["HARD", "The same LCG gives X₂ =", ["1", "6", "33", "11"], "A", "33 mod 16.", "LCG"],
      ],
    },
    "Time–cost trade-off": {
      lesson: [
        { id: "slope", type: "formula", label: "Cost slope", expression: "(crash cost − normal cost)/(normal time − crash time)" },
        { id: "how", type: "text", heading: "Crashing", body: "Shorten the critical path one step at a time by crashing the critical activity with the lowest cost slope. Total cost = direct + indirect; keep crashing while the slope is below the indirect cost per day. New critical paths may appear." },
        { id: "ex", type: "example", title: "Worked example", question: "A (4 → 2 days, slope ₹100/day) and B (6 → 4, ₹50/day) in series; indirect ₹120/day; normal direct cost ₹1000.", steps: ["Crash B by 2 days (₹50 < ₹120), then A by 2 (₹100 < ₹120).", "6 days: direct 1300 + indirect 720."], answer: "Optimum 6 days, ₹2020" },
      ],
      mcqs: [
        ["EASY", "Crashing should start with the critical activity having", ["the lowest cost slope", "the highest cost slope", "the longest duration", "the most float"], "A", "Cheapest time.", "Crashing"],
        ["EASY", "The cost slope is", ["(crash cost − normal cost)/(normal time − crash time)", "normal cost/normal time", "crash time/crash cost", "indirect cost per day"], "A", "Cost per day saved.", "Cost slope"],
        ["MEDIUM", "In the worked example, which activity is crashed first?", ["B", "A", "Both together", "Neither"], "A", "₹50 < ₹100.", "Crashing"],
        ["MEDIUM", "The cost-optimal duration there is", ["6 days", "10 days", "8 days", "4 days"], "A", "Both slopes below ₹120.", "Optimum"],
        ["HARD", "The minimum total cost is", ["₹2020", "₹2200", "₹2080", "₹1300"], "A", "1300 + 6 × 120.", "Optimum"],
        ["HARD", "Crashing an activity whose slope exceeds the indirect cost per day", ["raises total cost", "lowers total cost", "has no effect", "removes the critical path"], "A", "Saves less than it costs.", "Crashing"],
      ],
    },
  },

  "Engineering Economy and Costing": {
    "Cost accounting and depreciation": {
      lesson: [
        { id: "ladder", type: "table", caption: "Cost build-up", headers: ["Cost", "Made of"], rows: [["Prime cost", "Direct material + direct labour + direct expenses"], ["Factory cost", "Prime cost + factory overheads"], ["Cost of production", "Factory cost + administrative overheads"], ["Selling price", "Total cost + profit"]] },
        { id: "dep", type: "formula", label: "Depreciation", expression: "straight line (P − S)/n;  declining balance: book value = P(1 − r)ⁿ" },
      ],
      mcqs: [
        ["EASY", "Prime cost is", ["direct material + direct labour + direct expenses", "factory overheads only", "selling price − profit", "administrative cost"], "A", "Direct costs.", "Cost build-up"],
        ["EASY", "Factory cost is prime cost plus", ["factory overheads", "profit", "selling expenses", "taxes"], "A", "Works cost.", "Cost build-up"],
        ["MEDIUM", "DM 400, DL 200, DE 50, factory overhead 100% of DL and admin 10% of factory cost give a cost of production of", ["₹935", "₹850", "₹650", "₹1122"], "A", "650 + 200 = 850; + 85.", "Cost build-up"],
        ["MEDIUM", "With 20% profit on cost, the selling price is", ["₹1122", "₹935", "₹1020", "₹1170"], "A", "935 × 1.2.", "Selling price"],
        ["HARD", "₹1 lakh declining at 20% a year has a book value after 3 years of", ["₹51 200", "₹40 000", "₹60 000", "₹48 800"], "A", "100 000 × 0.8³.", "Declining balance"],
        ["HARD", "₹1 lakh with ₹10 000 salvage over 10 years depreciates (straight line) by", ["₹9000 a year", "₹10 000 a year", "₹11 000 a year", "₹1000 a year"], "A", "90 000/10.", "Straight line"],
      ],
    },
    "Break-even analysis": {
      lesson: [
        { id: "f", type: "formula", label: "Break-even", expression: "BEP (units) = F/(p − v);  P/V ratio = (p − v)/p;  BEP (sales) = F/(P/V);  units for target profit = (F + profit)/(p − v)" },
        { id: "mos", type: "formula", label: "Margin of safety", expression: "MOS = (actual sales − BEP)/actual sales" },
      ],
      mcqs: [
        ["EASY", "Break-even quantity is", ["fixed cost/(price − variable cost)", "fixed cost × price", "variable cost/price", "price/fixed cost"], "A", "Contribution covers fixed cost.", "BEP"],
        ["EASY", "Contribution per unit is", ["price − variable cost", "price − fixed cost", "fixed + variable cost", "profit/units"], "A", "Covers fixed cost then profit.", "Contribution"],
        ["MEDIUM", "F = ₹50 000, p = ₹50 and v = ₹30 give a break-even of", ["2500 units", "1000 units", "1667 units", "5000 units"], "A", "50 000/20.", "BEP"],
        ["MEDIUM", "The P/V ratio is", ["40%", "60%", "20%", "66.7%"], "A", "20/50.", "P/V ratio"],
        ["HARD", "At sales of 4000 units, the margin of safety is", ["37.5%", "62.5%", "25%", "40%"], "A", "1500/4000.", "Margin of safety"],
        ["HARD", "A target profit of ₹20 000 needs sales of", ["3500 units", "1000 units", "2500 units", "4500 units"], "A", "70 000/20.", "Target profit"],
      ],
    },
    "Activity-based costing": {
      lesson: [
        { id: "abc", type: "text", heading: "Method", body: "Overheads are collected in activity cost pools (set-ups, inspections, material moves) and assigned to products by cost drivers (number of set-ups, inspections …). This avoids the distortion of spreading all overhead by labour or machine hours, which under-costs low-volume, complex products." },
        { id: "rate", type: "formula", label: "Activity rate", expression: "rate = pool cost/total driver quantity;  product overhead = Σ rate × driver use" },
      ],
      mcqs: [
        ["EASY", "Activity-based costing assigns overhead using", ["activity cost drivers", "direct labour hours only", "sales value only", "equal shares"], "A", "Cause and effect.", "ABC"],
        ["EASY", "The number of set-ups is an example of a", ["cost driver", "direct cost", "profit margin", "fixed asset"], "A", "Drives set-up cost.", "Drivers"],
        ["MEDIUM", "A ₹20 000 set-up pool with 40 set-ups gives a rate of", ["₹500 per set-up", "₹40 per set-up", "₹800 per set-up", "₹200 per set-up"], "A", "20 000/40.", "Activity rate"],
        ["MEDIUM", "Product X uses 10 set-ups (₹500 each) and 50 inspections (₹50 each). Its overhead is", ["₹7500", "₹5000", "₹2500", "₹10 000"], "A", "5000 + 2500.", "Assignment"],
        ["HARD", "If X makes 500 units, its ABC overhead per unit is", ["₹15", "₹10", "₹5", "₹20"], "A", "7500/500.", "Unit cost"],
        ["HARD", "Traditional costing at ₹20 per machine-hour charges X (300 MH)", ["₹6000, under-costing it by ₹1500", "₹7500 exactly", "₹9000", "₹3000"], "A", "300 × 20.", "Comparison"],
      ],
    },
  },

  "Production Planning and Control": {
    "Master production scheduling, MRP-II and ERP": {
      lesson: [
        { id: "mps", type: "text", heading: "MPS and MRP", body: "The master production schedule states which end items, how many and when. MRP explodes the bill of materials, nets gross requirements against inventory and scheduled receipts, and offsets by lead times. Available-to-promise = on hand + MPS − committed orders before the next MPS." },
        { id: "net", type: "formula", label: "Net requirement", expression: "net = gross − on hand − scheduled receipts (+ safety stock)" },
        { id: "erp", type: "text", heading: "MRP-II and ERP", body: "MRP-II adds capacity planning, shop-floor control and finance; ERP integrates all business functions on one database." },
      ],
      mcqs: [
        ["EASY", "The master production schedule states", ["which end items, how many and when", "machine layouts", "worker wages", "supplier prices"], "A", "Drives MRP.", "MPS"],
        ["EASY", "ERP", ["integrates all business functions on one system", "only schedules machines", "only does accounting", "replaces the BOM"], "A", "Enterprise-wide.", "ERP"],
        ["MEDIUM", "Gross requirement 100, on hand 30 and scheduled receipts 20 give a net requirement of", ["50", "70", "80", "150"], "A", "100 − 30 − 20.", "Netting"],
        ["MEDIUM", "If A needs 2 B and each B needs 3 C, 10 A need", ["60 C", "30 C", "20 C", "6 C"], "A", "10 × 2 × 3.", "BOM explosion"],
        ["HARD", "On hand 50, MPS 100 and committed orders of 120 before the next MPS give an ATP of", ["30", "150", "70", "−20"], "A", "50 + 100 − 120.", "ATP"],
        ["HARD", "MRP-II extends MRP by adding", ["capacity planning and finance", "only forecasting", "only purchasing", "quality control only"], "A", "Manufacturing resource planning.", "MRP-II"],
      ],
    },
    "Supply chain and logistics": {
      lesson: [
        { id: "bull", type: "text", heading: "Bullwhip effect", body: "Order variability grows moving upstream, caused by forecast updating, order batching, price fluctuations and shortage gaming. Information sharing and vendor-managed inventory (VMI) reduce it." },
        { id: "pool", type: "formula", label: "Risk pooling and turnover", expression: "centralising n equal warehouses cuts safety stock by √n;  turnover = COGS/average inventory;  days of supply = 365/turnover" },
      ],
      mcqs: [
        ["EASY", "The bullwhip effect is", ["growing order variability moving upstream", "falling prices", "constant demand", "a transport mode"], "A", "Demand amplification.", "Bullwhip"],
        ["EASY", "Vendor-managed inventory means", ["the supplier manages the customer's stock", "the customer makes the goods", "no inventory is held", "only spot purchases"], "A", "VMI.", "VMI"],
        ["MEDIUM", "Four warehouses each with safety stock 100 can, by pooling, hold about", ["200", "400", "100", "50"], "A", "400/√4.", "Risk pooling"],
        ["MEDIUM", "COGS ₹12 lakh with average inventory ₹2 lakh gives a turnover of", ["6", "2", "0.17", "12"], "A", "12/2.", "Turnover"],
        ["HARD", "That turnover means about how many days of supply?", ["61", "6", "30", "120"], "A", "365/6.", "Days of supply"],
        ["HARD", "Which is a cause of the bullwhip effect?", ["Order batching", "Stable pricing", "Shared point-of-sale data", "Small, frequent orders"], "A", "Lumpy orders.", "Bullwhip"],
      ],
    },
    "Quantity discounts and ABC analysis": {
      lesson: [
        { id: "abc", type: "table", caption: "ABC analysis", headers: ["Class", "Items", "Annual value"], rows: [["A", "≈ 10–20%", "≈ 70–80%"], ["B", "≈ 30%", "≈ 15–25%"], ["C", "≈ 50–60%", "≈ 5–10%"]] },
        { id: "qd", type: "text", heading: "Quantity discounts", body: "For each price, compute the EOQ = √(2DS/H). If it falls below that price's minimum quantity, use the minimum. Compare total cost = purchase + ordering + holding at each candidate and choose the lowest." },
        { id: "tc", type: "formula", label: "Total annual cost", expression: "TC = D·P + (D/Q)S + (Q/2)H" },
      ],
      mcqs: [
        ["EASY", "Class A items in ABC analysis are", ["few items with most of the annual value", "many cheap items", "obsolete stock", "items with no value"], "A", "Pareto principle.", "ABC"],
        ["EASY", "If a price break's EOQ is below its minimum quantity, you should order", ["the minimum quantity for that price", "the EOQ anyway", "nothing", "double the EOQ"], "A", "Feasible quantity.", "Discounts"],
        ["MEDIUM", "D = 1000, S = ₹50 and H = 20% of ₹10 give an EOQ of about", ["224", "100", "316", "500"], "A", "√(2 × 1000 × 50/2).", "EOQ"],
        ["MEDIUM", "At ₹10 per unit and that EOQ, the total annual cost is about", ["₹10 447", "₹10 000", "₹10 224", "₹10 075"], "A", "10 000 + 224 + 224.", "Total cost"],
        ["HARD", "At ₹9.50 for orders of 500 or more (holding 20%), the total cost at Q = 500 is", ["₹10 075", "₹10 447", "₹9500", "₹10 250"], "A", "9500 + 100 + 475.", "Discounts"],
        ["HARD", "The best policy is therefore to order", ["500 units at ₹9.50", "224 units at ₹10", "229 units at ₹9.50", "1000 units"], "A", "Lower total cost.", "Discounts"],
      ],
    },
  },
};
