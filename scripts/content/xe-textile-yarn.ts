// XE · Textile Fibres and Yarn Manufacture, Structure and Properties topics: lessons and practice MCQs (original
// content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const XE_TEXTILE_YARN: Record<string, Record<string, TopicContent>> = {
  "Textile Fibres": {
    "Classification of textile fibres and fibre-forming polymers": {
      lesson: [
        { id: "cls", type: "table", caption: "Classification", headers: ["Class", "Examples"], rows: [["Natural cellulosic", "Cotton, flax (linen), jute, ramie, hemp"], ["Natural protein", "Wool, silk"], ["Regenerated", "Viscose, lyocell, acetate"], ["Synthetic", "Polyester (PET), nylon 6 and 6,6, acrylic, polypropylene, elastane"], ["Inorganic", "Glass, carbon, basalt"]] },
        { id: "req", type: "text", heading: "Requirements and units", body: "Fibre-forming polymers need long linear chains of high molecular weight, the ability to orient and crystallise, strong intermolecular forces and processability from melt or solution; fibres have length-to-diameter ratios above about 1000. Linear density units: tex (g per 1000 m), decitex (g per 10,000 m) and denier (g per 9000 m); denier = 9 × tex." },
        { id: "ex", type: "example", title: "Unit conversion", question: "Convert 1.5 denier to tex and dtex.", steps: ["tex = 1.5/9 ≈ 0.167", "dtex = 1.67"], answer: "0.167 tex = 1.67 dtex" },
      ],
      mcqs: [
        ["EASY", "Viscose is a", ["regenerated cellulosic fibre", "synthetic polyamide", "natural protein fibre", "mineral fibre"], "A", "From wood pulp.", "Classification"],
        ["EASY", "Tex is the mass in grams of", ["1000 m of fibre or yarn", "9000 m", "10,000 m", "1 m"], "A", "Definition.", "Units"],
        ["MEDIUM", "1.5 denier equals about", ["0.167 tex", "1.5 tex", "13.5 tex", "0.0167 tex"], "A", "÷ 9.", "Units"],
        ["MEDIUM", "Fibre-forming polymers must be", ["linear, high molecular weight and orientable", "highly branched", "crosslinked networks", "low molecular weight"], "A", "Requirements.", "Polymers"],
        ["HARD", "Denier relates to tex as", ["denier = 9 × tex", "tex = 9 × denier", "denier = tex/10", "denier = tex"], "A", "9000 vs 1000 m.", "Units"],
        ["HARD", "Lyocell is produced by dissolving cellulose in", ["NMMO (N-methylmorpholine N-oxide)", "carbon disulphide", "acetone", "DMF"], "A", "Direct solvent.", "Classification"],
      ],
    },
    "Natural fibres: cotton, wool, silk and bast fibres": {
      lesson: [
        { id: "tab", type: "table", caption: "Structures", headers: ["Fibre", "Key structural features"], rows: [["Cotton", "≈ 94% cellulose seed hair; cuticle, primary wall, secondary wall of spiral fibrils with reversals, lumen; convolutions; staple ≈ 20–40 mm"], ["Wool", "Keratin with cystine disulphide crosslinks; overlapping scales (felting), ortho/para cortex (crimp), sometimes medulla"], ["Silk", "Fibroin filaments coated with sericin gum; triangular cross-section; continuous filament from the cocoon"], ["Bast (jute, flax, ramie, hemp)", "Stem fibres obtained by retting; high strength, low extension; jute contains lignin"]] },
      ],
      mcqs: [
        ["EASY", "Cotton is composed mainly of", ["cellulose", "keratin", "fibroin", "lignin"], "A", "≈ 94%.", "Cotton"],
        ["EASY", "Wool felts because of its", ["surface scales", "lumen", "sericin", "convolutions"], "A", "Directional friction.", "Wool"],
        ["MEDIUM", "Degumming of silk removes", ["sericin", "fibroin", "lignin", "wax"], "A", "Gum.", "Silk"],
        ["MEDIUM", "Wool crimp arises from", ["bilateral ortho- and para-cortex structure", "convolutions", "retting", "lignin"], "A", "Bicomponent.", "Wool"],
        ["HARD", "Jute fibres are extracted from plant stems by", ["retting", "ginning", "degumming", "carding"], "A", "Microbial action.", "Bast"],
        ["HARD", "Wool's disulphide crosslinks come from the amino acid", ["cystine", "glycine", "alanine", "serine"], "A", "Keratin.", "Wool"],
      ],
    },
    "Synthesis of fibre-forming polymers: nylon, PET, PP and acrylic": {
      lesson: [
        { id: "tab", type: "table", caption: "Polymers", headers: ["Fibre polymer", "Synthesis"], rows: [["Nylon 6", "Hydrolytic ring-opening polymerisation of caprolactam"], ["Nylon 6,6", "Hexamethylenediamine + adipic acid via nylon salt, melt polycondensation"], ["PET", "Esterification of PTA with ethylene glycol (or transesterification of DMT), then polycondensation (Sb catalyst); fibre IV ≈ 0.6"], ["Polypropylene", "Ziegler–Natta (isotactic) polymerisation"], ["Acrylic", "≥ 85% acrylonitrile by free-radical solution or suspension polymerisation; comonomers aid dyeability (modacrylic 35–85%)"]] },
      ],
      mcqs: [
        ["EASY", "Nylon 6 is made from", ["caprolactam", "adipic acid and diamine", "terephthalic acid", "acrylonitrile"], "A", "Ring opening.", "Nylon"],
        ["EASY", "PET is a", ["polyester", "polyamide", "polyolefin", "polyacrylonitrile"], "A", "Ester linkages.", "PET"],
        ["MEDIUM", "PET is produced from terephthalic acid and", ["ethylene glycol", "adipic acid", "caprolactam", "propylene"], "A", "Monomers.", "PET"],
        ["MEDIUM", "Acrylic fibres contain at least", ["85% acrylonitrile", "50% acrylonitrile", "35% acrylonitrile", "100% vinyl acetate"], "A", "Definition.", "Acrylic"],
        ["HARD", "Comonomers such as methyl acrylate are added to acrylic fibres mainly to", ["improve dyeability and processability", "increase melting point", "add colour", "make them conductive"], "A", "Open structure.", "Acrylic"],
        ["HARD", "A typical catalyst for PET polycondensation is", ["antimony trioxide", "Ziegler–Natta", "benzoyl peroxide", "sulfuric acid"], "A", "Sb₂O₃.", "PET"],
      ],
    },
    "Melt spinning": {
      lesson: [
        { id: "proc", type: "text", heading: "Process", body: "Polymer melt (PET, nylon, PP) is metered by gear pumps, filtered and extruded through spinneret holes, solidified by cross-flow quench air and wound up. Take-up speed controls spinline orientation: LOY (≈ 1000–1500 m/min), POY (≈ 3000–3500 m/min, used for draw-texturing) and FDY/FOY (fully drawn/oriented). A spin finish is applied before winding. Melt spinning is the fastest and cleanest spinning route (no solvent)." },
        { id: "par", type: "table", caption: "Key variables", headers: ["Variable", "Effect"], rows: [["Melt temperature", "Viscosity, degradation"], ["Throughput and take-up speed", "Linear density and orientation"], ["Quench rate", "Crystallinity and uniformity"], ["Spinline stress", "Orientation and crystallisation"]] },
      ],
      mcqs: [
        ["EASY", "Melt spinning is used for", ["PET, nylon and polypropylene", "acrylic", "viscose", "cotton"], "A", "Thermoplastics.", "Process"],
        ["EASY", "Filaments are solidified in melt spinning by", ["quench air", "coagulation bath", "solvent evaporation", "steam"], "A", "Cooling.", "Process"],
        ["MEDIUM", "POY is typically wound at about", ["3000–3500 m/min", "500 m/min", "10,000 m/min", "100 m/min"], "A", "Partially oriented.", "Speeds"],
        ["MEDIUM", "Higher take-up speed generally gives", ["higher orientation", "lower orientation", "no change", "thicker filaments always"], "A", "Spinline stress.", "Variables"],
        ["HARD", "POY is commonly used as feedstock for", ["draw-texturing", "wet spinning", "ginning", "weaving without drawing"], "A", "Texturing.", "Speeds"],
        ["HARD", "An advantage of melt spinning over solution spinning is", ["no solvent recovery is needed", "it works for all polymers", "it is slower", "it uses coagulation baths"], "A", "Cleaner.", "Process"],
      ],
    },
    "Wet, dry and dry-jet-wet spinning": {
      lesson: [
        { id: "dope", type: "text", heading: "Spinning dope", body: "Polymers that degrade before melting are dissolved to form a dope, which is filtered and deaerated before extrusion." },
        { id: "tab", type: "table", caption: "Solution spinning", headers: ["Method", "Principle and examples"], rows: [["Wet spinning", "Extrusion into a coagulation bath: viscose into H₂SO₄/Na₂SO₄/ZnSO₄; acrylic from DMF into aqueous bath"], ["Dry spinning", "Solvent evaporated in hot gas: acetate (acetone), elastane, some acrylics"], ["Dry-jet-wet spinning", "Short air gap before the bath allows high draw and orientation: aramid (Kevlar) from liquid-crystalline H₂SO₄ dope; lyocell from NMMO"], ["Gel spinning", "UHMWPE (Dyneema) from dilute gel, then ultra-drawing"]] },
      ],
      mcqs: [
        ["EASY", "Viscose is produced by", ["wet spinning", "melt spinning", "dry spinning", "electrospinning"], "A", "Coagulation bath.", "Wet spinning"],
        ["EASY", "Cellulose acetate is commonly", ["dry spun from acetone", "melt spun", "wet spun in acid", "gel spun"], "A", "Evaporation.", "Dry spinning"],
        ["MEDIUM", "Kevlar is spun by", ["dry-jet-wet spinning of a liquid-crystalline dope", "melt spinning", "dry spinning", "electrospinning"], "A", "Air gap.", "Dry-jet-wet"],
        ["MEDIUM", "UHMWPE fibres such as Dyneema are produced by", ["gel spinning", "melt spinning at high speed", "wet spinning in acid", "dry spinning"], "A", "Dilute gel.", "Gel spinning"],
        ["HARD", "The viscose coagulation bath typically contains", ["sulfuric acid, sodium sulphate and zinc sulphate", "acetone", "DMF only", "sodium hydroxide only"], "A", "Regeneration.", "Wet spinning"],
        ["HARD", "The air gap in dry-jet-wet spinning allows", ["high jet stretch and molecular orientation before coagulation", "solvent recovery only", "cooling of melt", "crimping"], "A", "Orientation.", "Dry-jet-wet"],
      ],
    },
    "Drawing, heat setting and texturing": {
      lesson: [
        { id: "dr", type: "text", heading: "Post-spinning", body: "Drawing (draw ratio ≈ 3–5, often with neck formation) orients and crystallises molecules, raising tenacity and modulus while lowering elongation. Heat setting above Tg and below Tm relieves internal stresses and gives dimensional stability. Staple fibres are produced via tow processing, crimping (stuffer box) and cutting or tow-to-top conversion. Spin finishes contain lubricants, antistatic agents and emulsifiers." },
        { id: "tx", type: "table", caption: "Texturing methods", headers: ["Method", "Principle"], rows: [["False-twist (draw-texturing)", "Twist, heat-set, cool and untwist thermoplastic filaments; friction discs; most common"], ["Air-jet texturing", "Turbulent air forms loops; works for non-thermoplastics too"], ["Stuffer box", "Compressive crimping; bulked continuous filament (BCF)"], ["Knit-de-knit", "Knit, heat-set and unravel"]] },
      ],
      mcqs: [
        ["EASY", "Drawing of filaments increases", ["orientation and tenacity", "elongation at break", "diameter", "moisture regain"], "A", "Alignment.", "Drawing"],
        ["EASY", "Heat setting gives synthetic yarns and fabrics", ["dimensional stability", "colour", "softness only", "flame resistance"], "A", "Stress relief.", "Heat setting"],
        ["MEDIUM", "The most widely used texturing method is", ["false-twist texturing", "knit-de-knit", "edge crimping", "gear crimping"], "A", "Draw-texturing.", "Texturing"],
        ["MEDIUM", "Air-jet texturing produces", ["loopy bulked yarns", "crimped staple", "flat yarns", "monofilaments"], "A", "Loops.", "Texturing"],
        ["HARD", "Heat setting is carried out at temperatures", ["between Tg and Tm", "below Tg", "above Tm", "at room temperature"], "A", "Mobility without melting.", "Heat setting"],
        ["HARD", "Spin finishes are applied mainly to provide", ["lubrication and antistatic protection", "colour", "strength", "flame retardance"], "A", "Processing aid.", "Spin finish"],
      ],
    },
    "Methods of investigating fibre structure": {
      lesson: [
        { id: "tab", type: "table", caption: "Techniques", headers: ["Method", "Information"], rows: [["Density (gradient column)", "Crystallinity: X = (ρ − ρ_a)/(ρ_c − ρ_a)"], ["X-ray diffraction", "Crystallinity, crystal size, orientation (azimuthal spread)"], ["Birefringence Δn = n∥ − n⊥", "Overall molecular orientation (Hermans factor f = Δn/Δn₀)"], ["Optical microscopy, SEM, TEM", "Cross-section, surface, morphology"], ["IR spectroscopy", "Chemical identity, crystallinity and orientation bands"], ["DSC, DMA, TMA, TGA", "Tg, Tm, crystallinity, damping, shrinkage, stability"]] },
        { id: "ex", type: "example", title: "Crystallinity by density", question: "PET fibre ρ = 1.380; ρ_a = 1.335, ρ_c = 1.455 g/cm³.", steps: ["X = 0.045/0.120"], answer: "≈ 37.5%" },
      ],
      mcqs: [
        ["EASY", "Birefringence of fibres measures", ["molecular orientation", "moisture regain", "colour", "length"], "A", "Δn.", "Birefringence"],
        ["EASY", "Fibre cross-sections are examined by", ["microscopy (optical or SEM)", "DSC", "TGA", "density column"], "A", "Imaging.", "Microscopy"],
        ["MEDIUM", "A PET fibre with ρ = 1.380 (ρ_a = 1.335, ρ_c = 1.455) has crystallinity of about", ["37.5%", "62.5%", "50%", "10%"], "A", "Density method.", "Density"],
        ["MEDIUM", "Orientation of crystallites is obtained from XRD", ["azimuthal intensity distribution", "peak position only", "background", "absorption"], "A", "Arc spread.", "XRD"],
        ["HARD", "Hermans orientation factor equals 1 for", ["perfect alignment along the fibre axis", "random orientation", "perpendicular alignment", "amorphous fibres"], "A", "Definition.", "Orientation"],
        ["HARD", "TMA of synthetic fibres is useful for measuring", ["thermal shrinkage", "molecular weight", "dye uptake", "moisture regain"], "A", "Dimension change.", "Thermal"],
      ],
    },
    "Mechanical properties and moisture sorption of fibres": {
      lesson: [
        { id: "mech", type: "text", heading: "Mechanical properties", body: "Tenacity (cN/tex or g/den; 1 g/den ≈ 8.83 cN/tex), breaking extension, initial modulus, work of rupture, elastic recovery and creep characterise fibres. Structure–property: higher orientation and crystallinity raise tenacity and modulus but lower extension." },
        { id: "f", type: "formula", label: "Moisture", expression: "regain R = water/dry mass × 100;  moisture content M = water/wet mass × 100;  R = 100M/(100 − M)" },
        { id: "tab", type: "table", caption: "Standard regains", headers: ["Fibre", "Regain (%)"], rows: [["Wool", "≈ 16"], ["Viscose", "≈ 13"], ["Silk", "≈ 11"], ["Cotton", "≈ 8.5"], ["Nylon", "≈ 4–4.5"], ["Acrylic", "≈ 1.5–2"], ["Polyester", "≈ 0.4"], ["Polypropylene", "≈ 0"]] },
        { id: "wet", type: "callout", variant: "note", body: "Cotton becomes stronger when wet; viscose loses much of its strength. Sorption shows hysteresis and releases heat." },
      ],
      mcqs: [
        ["EASY", "The fibre with the highest standard moisture regain is", ["wool", "polyester", "nylon", "polypropylene"], "A", "≈ 16%.", "Moisture"],
        ["EASY", "Moisture regain is based on", ["dry mass", "wet mass", "volume", "length"], "A", "Definition.", "Moisture"],
        ["MEDIUM", "A moisture content of 10% corresponds to a regain of about", ["11.1%", "9.1%", "10%", "12.5%"], "A", "100M/(100 − M).", "Moisture"],
        ["MEDIUM", "When wet, cotton fibres", ["become stronger", "become much weaker", "dissolve", "melt"], "A", "Hydrogen bonding.", "Mechanical"],
        ["HARD", "1 g/den is approximately", ["8.83 cN/tex", "1 cN/tex", "0.113 cN/tex", "88.3 cN/tex"], "A", "9.81 × 0.9.", "Units"],
        ["HARD", "Viscose loses strength when wet because", ["water disrupts hydrogen bonds in its less oriented structure", "it dissolves", "it crystallises", "it oxidises"], "A", "Low orientation.", "Mechanical"],
      ],
    },
    "Identification of fibres and blends": {
      lesson: [
        { id: "burn", type: "table", caption: "Burning test", headers: ["Fibre", "Behaviour"], rows: [["Cotton, viscose", "Burn quickly, smell of burning paper, soft grey ash"], ["Wool, silk", "Burnt hair smell, crushable black bead, self-extinguishing"], ["Polyester", "Melts and burns, black smoke, hard bead, sweetish smell"], ["Nylon", "Melts, celery-like smell, hard bead"], ["Acrylic", "Burns with flare, hard irregular bead"]] },
        { id: "sol", type: "text", heading: "Microscopy and solubility", body: "Microscopy distinguishes cotton convolutions, wool scales and bast nodes. Solubility tests: acetone dissolves acetate; 75% sulfuric acid dissolves cotton and viscose (used for polyester–cotton blend analysis); sodium hypochlorite dissolves wool and silk; formic acid or m-cresol dissolve nylon; DMF dissolves acrylic. FTIR confirms identity; quantitative blend analysis follows standard dissolution methods." },
      ],
      mcqs: [
        ["EASY", "A fibre burning with a burnt-hair smell is likely", ["wool or silk", "cotton", "polyester", "acrylic"], "A", "Protein.", "Burning"],
        ["EASY", "Cotton fibres under the microscope show", ["convolutions", "scales", "triangular cross-section", "nodes only"], "A", "Ribbon twists.", "Microscopy"],
        ["MEDIUM", "Acetate dissolves in", ["acetone", "water", "hypochlorite", "75% H₂SO₄ only"], "A", "Solvent test.", "Solubility"],
        ["MEDIUM", "Wool can be dissolved selectively from a blend using", ["sodium hypochlorite", "acetone", "75% sulfuric acid", "DMF"], "A", "Protein attack.", "Solubility"],
        ["HARD", "In a polyester–cotton blend, cotton is removed by", ["75% sulfuric acid", "acetone", "hypochlorite", "DMF"], "A", "Blend analysis.", "Solubility"],
        ["HARD", "Melting to a hard bead on burning indicates a", ["thermoplastic synthetic fibre", "cellulosic fibre", "protein fibre", "mineral fibre"], "A", "Thermoplastic.", "Burning"],
      ],
    },
  },

  "Yarn Manufacture, Structure and Properties": {
    "Ginning, opening, cleaning and blowroom": {
      lesson: [
        { id: "gin", type: "text", heading: "Ginning", body: "Ginning separates lint from cottonseed: saw gins for short-staple and double-roller gins for long-staple cotton. Ginning outturn (lint/seed cotton) is ≈ 33–35%." },
        { id: "br", type: "table", caption: "Blowroom", headers: ["Function", "Machines and notes"], rows: [["Opening", "Automatic bale openers reduce tufts"], ["Cleaning", "Beaters and grid bars remove trash; cleaning efficiency = (trash in − trash out)/trash in × 100"], ["Blending / mixing", "Multi-mixers combine bale lots for uniformity"], ["Contamination removal", "Optical sorters"], ["Feeding", "Chute feed (modern) or laps to cards"]] },
      ],
      mcqs: [
        ["EASY", "Ginning separates", ["cotton lint from seed", "fibres from yarn", "dye from fabric", "warp from weft"], "A", "First process.", "Ginning"],
        ["EASY", "Long-staple cotton is usually ginned with", ["double-roller gins", "saw gins", "carding machines", "rotor spinners"], "A", "Gentle action.", "Ginning"],
        ["MEDIUM", "Ginning outturn is typically about", ["33–35%", "10%", "60%", "90%"], "A", "Lint fraction.", "Ginning"],
        ["MEDIUM", "The main purposes of the blowroom are opening, cleaning and", ["blending", "twisting", "weaving", "dyeing"], "A", "Functions.", "Blowroom"],
        ["HARD", "Trash in 3%, trash out 1% gives cleaning efficiency of about", ["67%", "33%", "100%", "2%"], "A", "(3 − 1)/3.", "Blowroom"],
        ["HARD", "Modern mills feed cards mainly by", ["chute feed", "laps only", "hand feeding", "bobbins"], "A", "Continuous.", "Blowroom"],
      ],
    },
    Carding: {
      lesson: [
        { id: "fn", type: "text", heading: "Functions and parts", body: "Carding individualises fibres, removes trash and neps, partially parallelises fibres and forms a sliver. Main parts: licker-in (taker-in), cylinder, revolving flats and doffer, all with metallic card clothing. Carding action occurs between points facing each other (cylinder–flats); stripping action (point-to-back) transfers fibres (licker-in to cylinder). Close card settings improve carding but risk fibre damage. Autolevellers correct sliver linear density; periodic mass variation can arise from eccentric rollers." },
      ],
      mcqs: [
        ["EASY", "The main function of carding is to", ["individualise fibres and form a sliver", "insert twist", "weave fabric", "dye fibres"], "A", "Opening to single fibres.", "Functions"],
        ["EASY", "Neps are largely removed in", ["carding", "winding", "weaving", "dyeing"], "A", "Flats.", "Functions"],
        ["MEDIUM", "Carding action between cylinder and flats is a", ["point-to-point action", "point-to-back action", "stripping action", "doffing action"], "A", "Opposed wires.", "Actions"],
        ["MEDIUM", "Fibres are transferred from licker-in to cylinder by", ["stripping (point-to-back) action", "carding action", "twisting", "suction only"], "A", "Wire geometry.", "Actions"],
        ["HARD", "Card autolevellers aim to reduce", ["variation in sliver linear density", "neps only", "fibre length", "twist"], "A", "Evenness.", "Autolevelling"],
        ["HARD", "Very close card settings risk", ["fibre breakage", "lower cleaning", "more neps always", "twist variation"], "A", "Trade-off.", "Settings"],
      ],
    },
    "Drawing and autolevelling": {
      lesson: [
        { id: "f", type: "formula", label: "Drafting", expression: "draft D = delivery speed/feed speed;  output linear density = input × doublings/D;  ideal CV reduction by doubling n slivers ≈ 1/√n" },
        { id: "txt", type: "text", heading: "Draw frame", body: "Doubling (6–8 slivers) averages irregularity; roller drafting parallelises fibres and straightens hooks. The ratch (roller setting) must exceed effective fibre length. Drafting systems (3-over-3, 4-over-3, pressure bar) control floating fibres; drafting waves cause periodic faults. Open-loop draw-frame autolevellers correct short-term variation." },
        { id: "ex", type: "example", title: "Doubling", question: "Six slivers fed with a draft of 6.", steps: ["Linear density unchanged", "Ideal CV reduction factor √6 ≈ 2.45"], answer: "Same count, more even sliver" },
      ],
      mcqs: [
        ["EASY", "Draft in roller drafting is", ["delivery speed/feed speed", "feed/delivery", "twist/speed", "doublings × speed"], "A", "Definition.", "Drafting"],
        ["EASY", "Doubling slivers mainly improves", ["evenness", "twist", "colour", "hairiness"], "A", "Averaging.", "Doubling"],
        ["MEDIUM", "Feeding 6 slivers with a draft of 6 gives output linear density", ["equal to one input sliver", "6 times input", "1/6 of input", "36 times input"], "A", "Doublings/draft.", "Drafting"],
        ["MEDIUM", "Roller settings (ratch) must be", ["greater than the effective fibre length", "less than fibre length", "zero", "random"], "A", "Avoid breakage.", "Drafting"],
        ["HARD", "Ideal CV reduction by doubling 6 slivers is by a factor of about", ["2.45", "6", "36", "1.5"], "A", "√6.", "Doubling"],
        ["HARD", "Drafting waves arise from", ["uncontrolled floating fibres", "excessive twist", "dye migration", "loom timing"], "A", "Fibre control.", "Drafting"],
      ],
    },
    Combing: {
      lesson: [
        { id: "txt", type: "text", heading: "Purpose and cycle", body: "Combing removes short fibres (noil ≈ 12–20%), neps and trash and improves fibre parallelisation, giving finer, stronger, more even and lustrous yarns. Laps are prepared (sliver lap, ribbon lap or super lap). In each cycle the nippers present a fringe that the circular comb cylinder combs; detaching rollers pull fibres through the top comb and piece them to the previously combed web. Noil percentage rises with detachment setting." },
      ],
      mcqs: [
        ["EASY", "Combing removes mainly", ["short fibres and neps", "long fibres", "twist", "dye"], "A", "Noil.", "Purpose"],
        ["EASY", "Combed yarns are used for", ["finer, higher-quality counts", "coarse denim only", "nonwovens only", "carpets only"], "A", "Quality.", "Purpose"],
        ["MEDIUM", "Typical noil extraction is about", ["12–20%", "1%", "50%", "80%"], "A", "Range.", "Purpose"],
        ["MEDIUM", "In the combing cycle, the circular comb acts on", ["the fringe held by the nippers", "the yarn", "the lap only", "the cop"], "A", "Mechanism.", "Cycle"],
        ["HARD", "Increasing the detachment setting generally", ["increases noil percentage", "reduces noil", "has no effect", "removes twist"], "A", "Longer fibres removed.", "Cycle"],
        ["HARD", "The top comb in a comber", ["combs the trailing end of the fringe during detachment", "inserts twist", "cleans the lap", "winds sliver"], "A", "Second combing.", "Cycle"],
      ],
    },
    "Roving (speed frame)": {
      lesson: [
        { id: "txt", type: "text", heading: "Speed frame", body: "The speed frame drafts sliver (draft ≈ 5–15), inserts a small protective twist with a flyer, and winds the roving onto a bobbin. Because the bobbin diameter grows, winding speed must be reduced progressively (bobbin-lead system with differential and building motion; modern frames use servo drives instead of cone drums). Twist per metre = flyer speed/delivery speed." },
        { id: "ex", type: "example", title: "Roving twist", question: "Flyer speed 1000 rpm, delivery 25 m/min.", steps: ["T = 1000/25"], answer: "40 turns/m" },
      ],
      mcqs: [
        ["EASY", "The roving frame inserts", ["a small protective twist", "final yarn twist", "no twist", "ply twist"], "A", "Strength for handling.", "Function"],
        ["EASY", "Twist on the speed frame is inserted by the", ["flyer", "traveller", "rotor", "spindle tape only"], "A", "Mechanism.", "Function"],
        ["MEDIUM", "Flyer speed 1000 rpm and delivery 25 m/min give twist of", ["40 turns/m", "25 turns/m", "4 turns/m", "400 turns/m"], "A", "Speed ratio.", "Twist"],
        ["MEDIUM", "Winding speed on a roving bobbin must decrease as", ["bobbin diameter increases", "twist increases", "draft decreases", "humidity rises"], "A", "Constant surface speed.", "Building"],
        ["HARD", "In a bobbin-lead roving frame, the bobbin rotates", ["faster than the flyer", "slower than the flyer", "at the same speed", "backwards"], "A", "Winding on.", "Building"],
        ["HARD", "Modern speed frames replace cone drums with", ["servo-motor drives", "travellers", "rotors", "air jets"], "A", "Electronic control.", "Building"],
      ],
    },
    "Ring spinning": {
      lesson: [
        { id: "txt", type: "text", heading: "Principle", body: "Roving is drafted (≈ 20–40) and twisted by a traveller running on a ring as the spindle rotates; the yarn is wound on a cop built by the traversing ring rail. Twist (turns/m) = spindle speed/delivery speed. Most end breakages occur at the spinning triangle; causes include tension peaks, weak places, traveller wear and poor roving. Modern frames add compact spinning, auto-doffing and longer frames." },
        { id: "f", type: "formula", label: "Count and twist", expression: "Ne × tex = 590.5;  twist multiplier α_e = TPI/√Ne" },
        { id: "ex", type: "example", title: "30s cotton yarn", question: "30 Ne yarn with α_e = 4.", steps: ["tex = 590.5/30 ≈ 19.7", "TPI = 4√30 ≈ 21.9"], answer: "≈ 19.7 tex; ≈ 21.9 TPI" },
      ],
      mcqs: [
        ["EASY", "In ring spinning, twist is inserted by the", ["traveller and spindle", "flyer", "rotor", "air jet"], "A", "Ring and traveller.", "Principle"],
        ["EASY", "The package formed on a ring frame is a", ["cop", "cheese", "beam", "lap"], "A", "Bobbin package.", "Principle"],
        ["MEDIUM", "30 Ne corresponds to about", ["19.7 tex", "30 tex", "59 tex", "10 tex"], "A", "590.5/30.", "Count"],
        ["MEDIUM", "Most ring-spinning end breaks occur at the", ["spinning triangle", "creel", "doffer", "cop base"], "A", "Weakest point.", "Breakages"],
        ["HARD", "With α_e = 4, a 30s yarn has twist of about", ["21.9 TPI", "120 TPI", "7.5 TPI", "4 TPI"], "A", "α√Ne.", "Twist"],
        ["HARD", "A higher count in the Ne system means a", ["finer yarn", "coarser yarn", "stronger yarn always", "heavier yarn"], "A", "Indirect system.", "Count"],
      ],
    },
    "Doubling and twisting": {
      lesson: [
        { id: "txt", type: "text", heading: "Folded yarns", body: "Two or more single yarns are assembled and twisted (usually in the opposite direction, e.g. S ply on Z singles) on ring doublers or two-for-one twisters (TFO), which insert two turns per spindle revolution. Folding improves evenness, strength, abrasion resistance and balance (low snarling). The folded twist relative to singles twist controls yarn torque and properties." },
        { id: "f", type: "formula", label: "Resultant count (indirect Ne)", expression: "1/N_res = Σ 1/Nᵢ;  e.g. 2/40s ≈ 20s equivalent" },
      ],
      mcqs: [
        ["EASY", "A two-for-one twister inserts per spindle revolution", ["two turns", "one turn", "half a turn", "four turns"], "A", "TFO.", "Equipment"],
        ["EASY", "Folding yarns generally improves", ["evenness and strength", "hairiness only", "colour", "moisture regain"], "A", "Averaging.", "Properties"],
        ["MEDIUM", "Ply twist is usually inserted", ["opposite to the singles twist", "in the same direction always", "with no twist", "randomly"], "A", "Balance.", "Twist"],
        ["MEDIUM", "2/40s cotton has a resultant count of about", ["20s", "40s", "80s", "10s"], "A", "Two ends.", "Count"],
        ["HARD", "Folded yarns with balanced twist show reduced", ["snarling (torque)", "strength", "evenness", "abrasion resistance"], "A", "Torque cancellation.", "Properties"],
        ["HARD", "Two 20s yarns folded together give a resultant of about", ["10s", "20s", "40s", "5s"], "A", "1/N = 1/20 + 1/20.", "Count"],
      ],
    },
    "Rotor, air-jet, compact and friction spinning": {
      lesson: [
        { id: "tab", type: "table", caption: "Spinning systems", headers: ["System", "Principle and yarn character"], rows: [["Compact spinning", "Suction condenses fibres before twisting, shrinking the spinning triangle: less hairiness, higher strength"], ["Rotor (open-end)", "Fibres deposited in a rotor groove and twisted by rotation; wrapper fibres; even but weaker, bulkier; coarse counts; high productivity"], ["Air-jet", "False twist by air vortex; wrapper fibres bind a parallel core (fasciated)"], ["Air-vortex (MVS)", "Vortex wraps fibre ends around a core; low hairiness"], ["Friction (DREF)", "Twist by friction drums; very coarse, core–sheath yarns"]] },
        { id: "sp", type: "callout", variant: "note", body: "Typical delivery speeds: ring ≈ 15–25 m/min, rotor ≈ 100–200 m/min, air-jet/vortex ≈ 300–500 m/min." },
      ],
      mcqs: [
        ["EASY", "Rotor spinning is also called", ["open-end spinning", "compact spinning", "ring spinning", "friction spinning"], "A", "Break spinning.", "Systems"],
        ["EASY", "Compact spinning reduces", ["hairiness", "strength", "productivity", "twist"], "A", "Condensed fibres.", "Systems"],
        ["MEDIUM", "Compared with ring yarn, rotor yarn is generally", ["weaker but more even", "stronger", "more hairy", "finer"], "A", "Structure.", "Properties"],
        ["MEDIUM", "Air-jet spun yarns have a structure described as", ["fasciated (wrapped core)", "fully twisted helix", "loop", "core-spun filament"], "A", "Wrappers.", "Systems"],
        ["HARD", "Friction (DREF) spinning is best suited to", ["very coarse and core–sheath yarns", "fine combed counts", "silk", "filament yarns"], "A", "Low strength.", "Systems"],
        ["HARD", "Belly bands (wrapper fibres) are characteristic of", ["rotor yarns", "ring yarns", "compact yarns", "TFO yarns"], "A", "Rotor groove.", "Properties"],
      ],
    },
    "Yarn structure: packing density, diameter and fibre migration": {
      lesson: [
        { id: "f", type: "formula", label: "Geometry", expression: "yarn diameter d (mm) ≈ 0.0357√[tex/(ρφ)];  helix angle tan θ = πdT (T in turns per unit length);  yarn contraction c = (L_fibre − L_yarn)/L_fibre" },
        { id: "mig", type: "text", heading: "Structure", body: "Packing density φ is ≈ 0.5–0.6 for ring yarns and lower for rotor yarns. In the idealised helical model, fibres follow helices whose angle increases outward. Real fibres migrate radially (Morton), which binds them into the structure and transfers load; migration is characterised by mean fibre position and migration intensity. Fibre length, fineness and configuration (hooks) influence these." },
        { id: "ex", type: "example", title: "Surface helix angle", question: "d = 0.2 mm, twist 800 turns/m.", steps: ["tan θ = π × 0.0002 × 800 ≈ 0.503"], answer: "θ ≈ 27°" },
      ],
      mcqs: [
        ["EASY", "Packing density of ring yarns is about", ["0.5–0.6", "0.1", "0.9", "1.0"], "A", "Typical.", "Packing"],
        ["EASY", "Radial movement of fibres within a yarn is", ["fibre migration", "crimp", "hairiness", "drafting"], "A", "Morton.", "Migration"],
        ["MEDIUM", "In the helical model, tan θ equals", ["πdT", "d/T", "πT/d", "T/πd"], "A", "Geometry.", "Helix"],
        ["MEDIUM", "A 20 tex cotton yarn (ρ = 1.52, φ = 0.6) has diameter of about", ["0.17 mm", "1.7 mm", "0.017 mm", "0.5 mm"], "A", "0.0357√(tex/ρφ).", "Diameter"],
        ["HARD", "d = 0.2 mm and 800 turns/m give a surface helix angle of about", ["27°", "45°", "10°", "60°"], "A", "tan⁻¹ 0.503.", "Helix"],
        ["HARD", "Fibre migration matters because it", ["binds fibres and allows load sharing", "reduces twist", "increases hairiness only", "removes short fibres"], "A", "Gripping.", "Migration"],
      ],
    },
    "Yarn twist, strength and irregularity": {
      lesson: [
        { id: "ts", type: "text", heading: "Twist and strength", body: "Yarn strength rises with twist as inter-fibre cohesion increases, reaches a maximum at the optimum twist, then falls as fibre obliquity reduces axial load contribution. Filament yarns reach their maximum at lower twist than staple yarns." },
        { id: "f", type: "formula", label: "Irregularity", expression: "limit irregularity CV_lim ≈ 100/√n (n = fibres in cross-section; × ≈ 1.06 for fibre diameter variation);  index of irregularity I = CV_actual/CV_lim" },
        { id: "imp", type: "table", caption: "Imperfections and yarn types", headers: ["Item", "Notes"], rows: [["Thin places", "−50% sensitivity"], ["Thick places", "+50%"], ["Neps", "+200%"], ["Ring vs compact", "Compact stronger, less hairy"], ["Rotor", "More even, weaker"], ["Air-jet", "Low hairiness, lower strength"]] },
      ],
      mcqs: [
        ["EASY", "As twist increases, staple yarn strength", ["rises to a maximum then falls", "always increases", "always decreases", "stays constant"], "A", "Optimum twist.", "Twist"],
        ["EASY", "Yarn evenness is commonly expressed as", ["U% or CV%", "tex", "TPI", "regain"], "A", "Uster.", "Irregularity"],
        ["MEDIUM", "With 100 fibres in the cross-section, the limit CV is about", ["10%", "1%", "100%", "3%"], "A", "100/√n.", "Irregularity"],
        ["MEDIUM", "Index of irregularity compares", ["actual CV with limit CV", "count with twist", "strength with elongation", "neps with hairiness"], "A", "I.", "Irregularity"],
        ["HARD", "Neps in yarn testing are counted at sensitivity", ["+200%", "+50%", "−50%", "+10%"], "A", "Uster settings.", "Imperfections"],
        ["HARD", "Beyond the optimum twist, yarn strength falls mainly due to", ["fibre obliquity reducing axial contribution", "fibre breakage only", "moisture", "lower friction"], "A", "Geometry.", "Twist"],
      ],
    },
  },
};
