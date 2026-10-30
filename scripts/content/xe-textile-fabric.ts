// XE · Fabric Manufacture, Structure and Properties, Textile Testing and Chemical Processing topics: lessons and
// practice MCQs (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const XE_TEXTILE_FABRIC: Record<string, Record<string, TopicContent>> = {
  "Fabric Manufacture, Structure and Properties": {
    "Winding and yarn clearing": {
      lesson: [
        { id: "txt", type: "text", heading: "Winding", body: "Winding transfers yarn from cops to larger packages (cones, cheeses) and removes faults. Drum (random) winding has a constant traverse speed ratio and can produce ribbon patterning, prevented by anti-patterning devices; precision winding keeps a constant wind ratio. Yarn clearers detect faults by slot (mechanical), capacitance (mass) or optical (diameter) sensing; faults are removed and ends joined by air splicing (knotless) rather than knotting." },
        { id: "f", type: "formula", label: "Tensioners", expression: "additive (disc) tensioner: T₂ = T₁ + 2μN;  multiplicative (capstan): T₂ = T₁e^(μθ)" },
        { id: "ex", type: "example", title: "Capstan tensioner", question: "T₁ = 10 cN, μ = 0.3, wrap angle π.", steps: ["T₂ = 10 × e^(0.3π)"], answer: "≈ 25.7 cN" },
      ],
      mcqs: [
        ["EASY", "Electronic yarn clearers remove", ["yarn faults such as thick and thin places", "twist", "moisture", "dye"], "A", "Quality.", "Clearing"],
        ["EASY", "Air splicing joins yarn ends", ["without a knot", "with a weaver's knot", "with adhesive", "by melting only"], "A", "Knotless.", "Splicing"],
        ["MEDIUM", "Ribboning (patterning) occurs mainly in", ["drum (random) winding", "precision winding", "ring spinning", "sizing"], "A", "Constant traverse ratio.", "Winding"],
        ["MEDIUM", "Capacitance yarn clearers sense", ["yarn mass", "colour", "twist", "hairiness only"], "A", "Dielectric.", "Clearing"],
        ["HARD", "A capstan tensioner with T₁ = 10 cN, μ = 0.3 and θ = π gives T₂ of about", ["25.7 cN", "13 cN", "40 cN", "19 cN"], "A", "e^(μθ).", "Tension"],
        ["HARD", "Disc (additive) tensioners add tension of", ["2μN independent of input tension", "μθ", "e^(μθ)", "zero"], "A", "Two surfaces.", "Tension"],
      ],
    },
    "Warping and sizing": {
      lesson: [
        { id: "war", type: "table", caption: "Warping", headers: ["Type", "Use"], rows: [["Direct (beam) warping", "Long runs of grey yarn; several beams combined at sizing"], ["Sectional warping", "Coloured and fancy warps, short lengths"], ["Creels", "Single-end, magazine (continuous), travelling, swivel"]] },
        { id: "siz", type: "text", heading: "Sizing", body: "Size coats and penetrates warp yarns to improve abrasion resistance and strength and to lay hairs during weaving. Ingredients: starch, PVA, acrylics, CMC, binders, lubricants (waxes, tallow) and antiseptics. Size add-on = (sized mass − unsized mass)/unsized mass × 100 (≈ 8–15% for cotton). Filament yarns are sized for cohesion. The beam is then drawn-in through drop wires, healds and reed (or tied-in). Pirn winding prepares weft for shuttle looms." },
      ],
      mcqs: [
        ["EASY", "Sizing is applied to", ["warp yarns", "weft yarns only", "finished fabric", "fibres"], "A", "Abrasion in weaving.", "Sizing"],
        ["EASY", "Sectional warping is preferred for", ["coloured and fancy warps", "long grey runs", "nonwovens", "knitting"], "A", "Pattern.", "Warping"],
        ["MEDIUM", "Yarn weighing 100 g before and 110 g after sizing has add-on of", ["10%", "9%", "110%", "1%"], "A", "Based on unsized.", "Sizing"],
        ["MEDIUM", "A common synthetic size for blends is", ["PVA", "PTFE", "polystyrene", "nylon 6"], "A", "Film former.", "Sizing"],
        ["HARD", "Passing warp ends through drop wires, healds and reed is", ["drawing-in", "beaming", "pirn winding", "doffing"], "A", "Loom preparation.", "Preparation"],
        ["HARD", "Filament warps are sized mainly to provide", ["inter-filament cohesion", "colour", "twist", "bulk"], "A", "Prevent snagging.", "Sizing"],
      ],
    },
    "Shedding mechanisms": {
      lesson: [
        { id: "mot", type: "text", heading: "Loom motions", body: "Primary motions: shedding (separating warp into two layers), picking (weft insertion) and beat-up. Secondary: take-up and let-off. Auxiliary: stop motions, warp protector, temples." },
        { id: "tab", type: "table", caption: "Shedding devices", headers: ["Device", "Capability"], rows: [["Tappet (cam)", "Simple weaves, small repeats (≈ up to 8–10 picks)"], ["Dobby", "Up to ≈ 24–36 heald shafts"], ["Jacquard", "Individual end control: large figured designs"], ["Positive shedding", "Mechanism drives healds both up and down"], ["Negative shedding", "Healds driven one way, returned by springs"], ["Shed types", "Bottom-closed, centre-closed, semi-open, open"]] },
      ],
      mcqs: [
        ["EASY", "The three primary loom motions are shedding, picking and", ["beat-up", "take-up", "let-off", "winding"], "A", "Primary.", "Motions"],
        ["EASY", "Individual control of warp ends is achieved with a", ["jacquard", "tappet", "dobby with 8 shafts", "temple"], "A", "Figured fabrics.", "Shedding"],
        ["MEDIUM", "A dobby can control up to about", ["24–36 heald shafts", "2 shafts", "1000 shafts", "8 picks only"], "A", "Capability.", "Shedding"],
        ["MEDIUM", "In negative shedding, healds are returned by", ["springs", "cams in both directions", "air", "magnets always"], "A", "Definition.", "Shedding"],
        ["HARD", "In an open shed, ends that stay in the same position for successive picks", ["remain stationary", "return to centre", "move every pick", "break"], "A", "Less movement.", "Shed types"],
        ["HARD", "Take-up and let-off are classified as", ["secondary motions", "primary motions", "auxiliary motions", "shedding motions"], "A", "Classification.", "Motions"],
      ],
    },
    "Weft insertion, beat-up and loom timing": {
      lesson: [
        { id: "pick", type: "text", heading: "Shuttle weaving", body: "A picking stick accelerates the shuttle (cone over-pick or under-pick); checking devices decelerate it at the far box. The sley carries the reed and swings on a crank to beat up the weft; the ratio of crank arm to crank radius sets sley eccentricity, which controls dwell time available for shuttle passage. The loom timing diagram (0°–360°) coordinates shedding, picking and beat-up (beat-up at front centre ≈ 0°)." },
        { id: "tab", type: "table", caption: "Effects of settings", headers: ["Setting", "Effect"], rows: [["Sley eccentricity", "More dwell at back centre for picking"], ["Shed timing (early/late)", "Fabric cover and crimp"], ["Cam profile", "Heald motion and yarn strain"]] },
      ],
      mcqs: [
        ["EASY", "Beat-up is performed by the", ["reed carried on the sley", "shuttle", "heald frames", "take-up roller"], "A", "Motion.", "Beat-up"],
        ["EASY", "Shuttle motion is decelerated by", ["checking devices", "picking sticks", "temples", "drop wires"], "A", "Box.", "Picking"],
        ["MEDIUM", "Sley eccentricity mainly affects", ["dwell time for weft insertion", "warp count", "yarn colour", "take-up rate"], "A", "Crank geometry.", "Beat-up"],
        ["MEDIUM", "Beat-up occurs on the timing diagram at about", ["front centre (≈ 0°)", "180°", "90°", "270°"], "A", "Convention.", "Timing"],
        ["HARD", "Early shedding (shed closed before beat-up) tends to", ["increase fabric cover", "reduce cover", "increase pick spacing only", "break weft"], "A", "Crossed shed at beat-up.", "Timing"],
        ["HARD", "Reducing the crank arm-to-crank ratio makes sley motion", ["more eccentric", "less eccentric", "linear", "stationary"], "A", "Kinematics.", "Beat-up"],
      ],
    },
    "Take-up, let-off and auxiliary loom motions": {
      lesson: [
        { id: "tab", type: "table", caption: "Motions", headers: ["Motion", "Function"], rows: [["Take-up (positive)", "Draws fabric forward by a fixed amount per pick; picks per inch set by change wheel"], ["Take-up (negative)", "Fabric drawn according to beat-up resistance"], ["Let-off (negative / positive or electronic)", "Releases warp to maintain uniform tension"], ["Warp stop motion", "Drop wires stop loom on end breakage"], ["Weft stop motion", "Feeler stops loom when weft fails"], ["Warp protector", "Fast or loose reed protects warp if shuttle traps"], ["Weft replenishment", "Automatic cop or shuttle change"]] },
      ],
      mcqs: [
        ["EASY", "Picks per inch on a loom are controlled by the", ["take-up motion", "let-off motion", "shedding cam", "temple"], "A", "Change wheel.", "Take-up"],
        ["EASY", "A broken warp end stops the loom through", ["drop wires (warp stop motion)", "weft feeler", "temple", "reed"], "A", "Electrical contact.", "Stop motions"],
        ["MEDIUM", "Let-off motion maintains", ["uniform warp tension", "pick density", "colour", "selvedge"], "A", "Release warp.", "Let-off"],
        ["MEDIUM", "A warp protector prevents damage when", ["the shuttle is trapped in the shed", "weft runs out", "warp is too slack", "the reed is clean"], "A", "Fast/loose reed.", "Auxiliary"],
        ["HARD", "Positive take-up gives", ["constant pick spacing independent of beat-up resistance", "variable pick spacing", "no take-up", "fabric breakage"], "A", "Fixed advance.", "Take-up"],
        ["HARD", "Automatic looms replenish weft by", ["cop or shuttle changing", "manual piecing", "knitting", "sizing"], "A", "Automation.", "Auxiliary"],
      ],
    },
    "Shuttleless weaving": {
      lesson: [
        { id: "tab", type: "table", caption: "Systems", headers: ["System", "Features"], rows: [["Projectile (gripper)", "Small projectile launched by a torsion bar; wide widths; tucked-in selvedges"], ["Rapier (rigid/flexible; single/double)", "Versatile for many yarns and colours; tip transfer at centre"], ["Air-jet", "Main and relay nozzles with profiled reed; highest speed; needs uniform yarn"], ["Water-jet", "Hydrophobic filament yarns (polyester, nylon)"], ["Multiphase", "Several sheds inserting weft simultaneously; very high rate"], ["Circular looms", "Tubular fabric from tapes (sacks)"]] },
        { id: "sel", type: "callout", variant: "note", body: "Shuttleless looms need special selvedges: tucked-in, leno, fused (thermoplastics) or chain selvedges." },
      ],
      mcqs: [
        ["EASY", "Water-jet looms are suitable for", ["hydrophobic filament yarns", "cotton spun yarns", "wool", "jute"], "A", "Wetting.", "Systems"],
        ["EASY", "The fastest conventional weft insertion system is generally", ["air-jet", "shuttle", "rapier", "projectile"], "A", "Speed.", "Systems"],
        ["MEDIUM", "Relay nozzles and profiled reeds are used in", ["air-jet looms", "rapier looms", "projectile looms", "shuttle looms"], "A", "Air guidance.", "Systems"],
        ["MEDIUM", "Projectile looms use energy stored in a", ["torsion bar", "spring box", "air tank", "water pump"], "A", "Sulzer.", "Systems"],
        ["HARD", "Shuttleless looms require special selvedges because", ["weft is cut at each pick", "warp is continuous", "fabric is tubular", "there is no reed"], "A", "Loose ends.", "Selvedges"],
        ["HARD", "Rapier looms are favoured for", ["versatility with many weft yarns and colours", "only very wide fabrics", "tubular fabrics", "nonwovens"], "A", "Flexibility.", "Systems"],
      ],
    },
    "Woven fabric structures and designs": {
      lesson: [
        { id: "tab", type: "table", caption: "Basic weaves", headers: ["Weave", "Character"], rows: [["Plain (1/1)", "Maximum interlacing; firm; derivatives: rib, matt (basket)"], ["Twill", "Diagonal lines (2/1, 3/1, 2/2); warp- or weft-faced; denim is 3/1; herringbone"], ["Satin / sateen", "Long floats, few interlacings, smooth lustrous face; 5-end satin uses move number 2 or 3"], ["Others", "Honeycomb, huckaback, crepe, leno"]] },
        { id: "plan", type: "text", heading: "Design representation", body: "Weave designs are drawn on point paper with the drawing-in draft (which shaft each end passes through) and the lifting (peg) plan (which shafts rise each pick). The weave repeat defines the smallest unit." },
      ],
      mcqs: [
        ["EASY", "The weave with maximum interlacing is", ["plain weave", "satin", "twill", "honeycomb"], "A", "1/1.", "Weaves"],
        ["EASY", "Denim is commonly a", ["3/1 twill", "plain weave", "satin", "leno"], "A", "Diagonal.", "Weaves"],
        ["MEDIUM", "Satin weaves give a smooth lustrous surface because of", ["long floats", "maximum interlacing", "diagonal ribs", "leno crossing"], "A", "Few interlacings.", "Weaves"],
        ["MEDIUM", "The plan showing which shafts lift on each pick is the", ["lifting (peg) plan", "drawing-in draft", "denting plan", "weave repeat only"], "A", "Representation.", "Design"],
        ["HARD", "A valid move number for a 5-end satin is", ["2 or 3", "1", "5", "4 or 1 only"], "A", "No common factor, not 1 or n − 1.", "Weaves"],
        ["HARD", "Basket (matt) weave is a derivative of", ["plain weave", "twill", "satin", "honeycomb"], "A", "Grouped threads.", "Weaves"],
      ],
    },
    "Weft knitting": {
      lesson: [
        { id: "txt", type: "text", heading: "Principles", body: "Weft knitting forms loops across the fabric width from one yarn, using latch, bearded or compound needles on flat (V-bed) or circular machines. Courses run horizontally and wales vertically; gauge is needles per inch. Stitches: knit (loop), tuck and float (miss)." },
        { id: "tab", type: "table", caption: "Basic structures", headers: ["Structure", "Features"], rows: [["Plain (single jersey)", "One needle bed; curls at edges; ladders; V's on face"], ["Rib (1×1, 2×2)", "Two beds; high widthwise elasticity; same appearance both sides"], ["Interlock", "Two interlocked 1×1 ribs; stable, smooth both sides"], ["Purl", "Loops intermeshed in both directions in the same wale; lengthwise stretch"]] },
      ],
      mcqs: [
        ["EASY", "Weft knitting forms loops", ["across the width from one yarn", "along the length from many warps", "by interlacing two yarn sets", "by bonding fibres"], "A", "Definition.", "Principles"],
        ["EASY", "Horizontal rows of loops in knitting are", ["courses", "wales", "picks", "ends"], "A", "Terminology.", "Principles"],
        ["MEDIUM", "Single jersey fabric tends to", ["curl at the edges", "be identical on both sides", "be inelastic", "never ladder"], "A", "Unbalanced.", "Structures"],
        ["MEDIUM", "Interlock fabric is made on", ["two needle beds", "one needle bed", "a loom", "a braider"], "A", "Double knit.", "Structures"],
        ["HARD", "A loop held by the needle without being knitted forms a", ["tuck stitch", "float stitch", "knit stitch", "purl stitch"], "A", "Stitch types.", "Stitches"],
        ["HARD", "Rib fabrics are valued for", ["high widthwise elasticity", "low extensibility", "curling", "laddering"], "A", "Cuffs.", "Structures"],
      ],
    },
    "Warp knitting": {
      lesson: [
        { id: "txt", type: "text", heading: "Principles", body: "In warp knitting each warp end forms loops along the length, moved between needles by guide bars: swinging motion passes yarn between needles; shogging moves guide bars laterally to lap yarn on different needles. Tricot machines (bearded or compound needles, fine gauge, high speed) and raschel machines (latch needles, coarser, nets and lace) are the main types. Warp knits are generally run-resistant." },
        { id: "tab", type: "table", caption: "Basic constructions", headers: ["Construction", "Lapping"], rows: [["Pillar (chain)", "Same needle every course"], ["Tricot", "1-0/1-2 lapping between adjacent wales"], ["Atlas", "Progressive lapping across several wales"], ["Satin / locknit", "Longer underlaps; two-bar fabrics"]] },
      ],
      mcqs: [
        ["EASY", "In warp knitting, loops are formed by", ["many warp ends along the length", "one weft yarn across", "interlacing", "felting"], "A", "Definition.", "Principles"],
        ["EASY", "Lace and nets are commonly made on", ["raschel machines", "tricot machines only", "rapier looms", "flat knitting machines"], "A", "Latch needles.", "Machines"],
        ["MEDIUM", "Lateral movement of guide bars is called", ["shogging", "swinging", "picking", "beating"], "A", "Terminology.", "Principles"],
        ["MEDIUM", "A pillar stitch laps yarn on", ["the same needle each course", "alternate needles", "three needles", "no needle"], "A", "Chain.", "Constructions"],
        ["HARD", "Tricot lapping notation for a basic tricot stitch is", ["1-0/1-2", "1-0/0-1", "2-3/1-0", "0-0/0-0"], "A", "Adjacent wales.", "Constructions"],
        ["HARD", "Warp-knitted fabrics are generally", ["run-resistant", "prone to laddering like single jersey", "woven", "non-extensible"], "A", "Interlooped laps.", "Properties"],
      ],
    },
    Nonwovens: {
      lesson: [
        { id: "tab", type: "table", caption: "Web formation and bonding", headers: ["Stage", "Methods"], rows: [["Dry-laid web", "Carding, air-laying"], ["Wet-laid web", "Paper-making route"], ["Polymer-laid", "Spunbond (continuous filaments ≈ 15–35 μm, strong) and meltblown (microfibres ≈ 1–5 μm, filtration)"], ["Mechanical bonding", "Needle-punching, hydroentanglement (spunlace), stitch-bonding"], ["Thermal bonding", "Calender point bonding, through-air"], ["Chemical bonding", "Latex or adhesive binders"]] },
        { id: "app", type: "callout", variant: "note", body: "Applications: hygiene products, medical gowns and masks (SMS spunbond–meltblown–spunbond laminates, N95 filters), geotextiles, filters, wipes and automotive parts." },
      ],
      mcqs: [
        ["EASY", "Nonwovens are made", ["directly from fibres or filaments without yarn", "by weaving yarns", "by knitting", "by braiding"], "A", "Definition.", "Principles"],
        ["EASY", "Hydroentanglement is also called", ["spunlacing", "needle-punching", "calendering", "spunbonding"], "A", "Water jets.", "Bonding"],
        ["MEDIUM", "Meltblown nonwovens are used mainly for", ["filtration", "heavy geotextiles only", "denim", "carpets"], "A", "Fine fibres.", "Polymer-laid"],
        ["MEDIUM", "Needle-punching bonds webs by", ["mechanical entanglement with barbed needles", "heat", "adhesive", "water jets"], "A", "Mechanical.", "Bonding"],
        ["HARD", "SMS fabrics combine", ["spunbond and meltblown layers", "spunlace and stitch-bond", "woven and knitted layers", "wet-laid layers"], "A", "Barrier.", "Applications"],
        ["HARD", "Meltblown fibre diameters are typically", ["1–5 μm", "50–100 μm", "1 mm", "0.01 μm"], "A", "Microfibres.", "Polymer-laid"],
      ],
    },
    Braiding: {
      lesson: [
        { id: "txt", type: "text", heading: "Principles", body: "Braiding interlaces three or more yarn sets diagonally to the fabric axis. Maypole braiders move carriers in opposite serpentine paths around horn gears, producing tubular or flat braids. Patterns: diamond (1/1), regular (2/2) and Hercules (3/3); triaxial braids add axial yarns for stability. Braid angle depends on take-up speed relative to carrier speed. Uses: ropes, cables, hoses, medical sutures and composite preforms." },
      ],
      mcqs: [
        ["EASY", "Braiding interlaces yarns", ["diagonally", "at right angles only", "by loops", "by bonding"], "A", "Bias.", "Principles"],
        ["EASY", "The common braiding machine is the", ["maypole braider", "rapier loom", "raschel machine", "ring frame"], "A", "Horn gears.", "Machines"],
        ["MEDIUM", "A 2/2 braid pattern is called", ["regular braid", "diamond braid", "Hercules braid", "triaxial braid"], "A", "Pattern.", "Patterns"],
        ["MEDIUM", "Adding axial yarns to a braid produces a", ["triaxial braid", "diamond braid", "knit", "nonwoven"], "A", "Stability.", "Patterns"],
        ["HARD", "Increasing take-up speed at constant carrier speed", ["reduces braid angle", "increases braid angle", "has no effect", "stops braiding"], "A", "Longer pitch.", "Geometry"],
        ["HARD", "Braided preforms are attractive for composites because they", ["conform to complex shapes with continuous fibres", "contain no fibres", "are isotropic", "are always flat"], "A", "Tubular.", "Applications"],
      ],
    },
    "Woven fabric geometry: Peirce's model and cover": {
      lesson: [
        { id: "f", type: "formula", label: "Peirce plain-weave relations", expression: "crimp c = (l − p)/p;  h₁ + h₂ = D = d₁ + d₂;  approximately h ≈ (4/3)p√c;  cover factor (tex system) K = n√tex/10 (n threads/cm)" },
        { id: "txt", type: "text", heading: "Concepts", body: "Peirce modelled plain-weave threads as circular, inextensible and flexible, linking thread spacing p, length l, crimp angle θ and crimp height h. Fractional cover is d/p; cloth cover combines warp and weft cover allowing for overlap. Maximum (jammed) sett occurs when threads touch. Fabric thickness is approximately the sum of crimp heights and diameters." },
        { id: "ex", type: "example", title: "Crimp height", question: "Thread length 6% longer than spacing; p = 0.5 mm.", steps: ["c = 0.06", "h ≈ (4/3)(0.5)√0.06"], answer: "≈ 0.16 mm" },
      ],
      mcqs: [
        ["EASY", "Crimp is defined as", ["(thread length − fabric length)/fabric length", "fabric length/thread length", "threads per cm", "yarn diameter"], "A", "Definition.", "Crimp"],
        ["EASY", "Peirce's geometrical model applies mainly to", ["plain woven fabrics", "knits", "nonwovens", "braids"], "A", "Classic model.", "Peirce"],
        ["MEDIUM", "In Peirce's model, the sum of warp and weft crimp heights equals", ["the sum of thread diameters", "the thread spacing", "the crimp", "zero"], "A", "h₁ + h₂ = D.", "Peirce"],
        ["MEDIUM", "A thread 6% longer than its spacing has crimp of", ["6%", "94%", "0.6%", "106%"], "A", "Definition.", "Crimp"],
        ["HARD", "With p = 0.5 mm and c = 0.06, crimp height is about", ["0.16 mm", "0.03 mm", "0.5 mm", "1.6 mm"], "A", "(4/3)p√c.", "Peirce"],
        ["HARD", "Maximum sett of a fabric corresponds to a", ["jammed structure where threads touch", "loose structure", "zero crimp", "no interlacing"], "A", "Jamming.", "Cover"],
      ],
    },
    "Knitted loop geometry and tightness factor": {
      lesson: [
        { id: "f", type: "formula", label: "Munden relations (relaxed plain knit)", expression: "courses/unit length = k_c/l;  wales/unit length = k_w/l;  stitch density S = k_s/l² (k_s = k_ck_w ≈ 19 dry relaxed);  tightness factor K = √tex/l (l in mm)" },
        { id: "txt", type: "text", heading: "Meaning", body: "Munden showed that relaxed plain-knit dimensions depend mainly on loop length l, not on yarn type; the k values vary with relaxation state (dry, wet, fully relaxed). Tightness factor (typically ≈ 1.3–1.6 tex^0.5/mm for plain jersey) relates yarn linear density to loop length and controls fabric density, stability and handle." },
        { id: "ex", type: "example", title: "Plain jersey", question: "l = 3 mm, k_s = 19, yarn 20 tex.", steps: ["S = 19/9 ≈ 2.11 loops/mm² ≈ 211 per cm²", "K = √20/3 ≈ 1.49"], answer: "≈ 211 loops/cm²; K ≈ 1.49" },
      ],
      mcqs: [
        ["EASY", "Knitted fabric dimensions depend mainly on", ["loop length", "fibre colour", "needle material", "machine speed only"], "A", "Munden.", "Geometry"],
        ["EASY", "Stitch density equals", ["courses × wales per unit area", "loop length × count", "needles per inch", "twist × count"], "A", "Definition.", "Geometry"],
        ["MEDIUM", "Munden's constants were established for", ["relaxed plain weft-knitted fabrics", "woven twills", "nonwovens", "warp knits only"], "A", "History.", "Geometry"],
        ["MEDIUM", "Tightness factor is defined as", ["√tex/loop length", "loop length/√tex", "courses/wales", "tex × loop length"], "A", "Definition.", "Tightness"],
        ["HARD", "With l = 3 mm and k_s = 19, stitch density is about", ["211 loops/cm²", "63 loops/cm²", "19 loops/cm²", "570 loops/cm²"], "A", "k_s/l².", "Geometry"],
        ["HARD", "A 20 tex yarn knitted at 3 mm loop length has tightness factor about", ["1.49", "6.7", "0.15", "4.5"], "A", "√20/3.", "Tightness"],
      ],
    },
  },

  "Textile Testing": {
    "Sampling and moisture in textiles": {
      lesson: [
        { id: "smp", type: "text", heading: "Sampling", body: "Samples must represent the lot: zoning and core sampling for fibres, cut-squaring and numerical (not length-biased) sampling for fibre length, random packages for yarns, and fabric specimens away from selvedges and staggered diagonally. Required number of tests n = (t·CV/E)² for a given percentage error E." },
        { id: "at", type: "formula", label: "Conditioning and commercial mass", expression: "standard atmosphere 20 ± 2 °C, 65 ± 2% RH (tropical 27 ± 2 °C);  invoice mass = oven-dry mass × (100 + standard regain)/100" },
        { id: "ex", type: "example", title: "Sample size and invoice mass", question: "CV = 10%, allowable error 2% at 95% (t = 1.96); 100 kg oven-dry cotton (regain 8.5%).", steps: ["n = (1.96 × 10/2)² ≈ 96", "Invoice mass = 108.5 kg"], answer: "≈ 96 tests; 108.5 kg" },
      ],
      mcqs: [
        ["EASY", "The standard testing atmosphere is", ["20 °C and 65% RH", "25 °C and 50% RH", "30 °C and 90% RH", "0 °C and 0% RH"], "A", "ISO 139.", "Conditioning"],
        ["EASY", "Textiles are conditioned before testing because", ["moisture affects properties", "colour changes", "weight is constant", "dust settles"], "A", "Hygroscopic.", "Conditioning"],
        ["MEDIUM", "CV 10%, allowable error 2% at 95% confidence needs about", ["96 tests", "10 tests", "20 tests", "400 tests"], "A", "(tCV/E)².", "Sampling"],
        ["MEDIUM", "100 kg oven-dry cotton (regain 8.5%) has invoice mass of", ["108.5 kg", "91.5 kg", "100 kg", "117 kg"], "A", "Formula.", "Commercial mass"],
        ["HARD", "Sampling fibres from a tuft in proportion to length gives a", ["length-biased sample", "numerical sample", "random sample", "zoned sample"], "A", "Bias.", "Sampling"],
        ["HARD", "Halving allowable error requires the number of tests to", ["quadruple", "double", "halve", "stay the same"], "A", "n ∝ 1/E².", "Sampling"],
      ],
    },
    "Fibre testing: length, fineness, maturity and HVI": {
      lesson: [
        { id: "tab", type: "table", caption: "Tests", headers: ["Property", "Methods"], rows: [["Length", "Baer sorter (staple diagram), HVI: UHML, mean length, uniformity index UI = ML/UHML × 100, short fibre content; 2.5% span length (fibrograph)"], ["Fineness", "Micronaire (airflow; depends on fineness and maturity), vibroscope"], ["Maturity", "Maturity ratio by NaOH swelling, polarised light, Shirley FMT"], ["Strength", "Bundle tests (Pressley, Stelometer at 1/8 inch gauge), tenacity in g/tex"], ["Trash and neps", "Shirley trash analyser, AFIS"], ["HVI", "Rapid length, strength, micronaire, colour (Rd, +b), trash"]] },
        { id: "ex", type: "example", title: "Uniformity", question: "Mean length 25 mm, UHML 30 mm.", steps: ["UI = 25/30 × 100"], answer: "≈ 83%" },
      ],
      mcqs: [
        ["EASY", "Micronaire is measured by", ["air flow through a fibre plug", "microscopy only", "tensile testing", "burning"], "A", "Airflow.", "Fineness"],
        ["EASY", "HVI stands for", ["high volume instrument", "high viscosity index", "humidity variation indicator", "hand value index"], "A", "Rapid testing.", "HVI"],
        ["MEDIUM", "Uniformity index is", ["mean length/UHML × 100", "UHML/mean length", "span length × 100", "short fibre %"], "A", "Definition.", "Length"],
        ["MEDIUM", "Micronaire reflects", ["both fineness and maturity", "length only", "strength only", "colour"], "A", "Combined.", "Fineness"],
        ["HARD", "Mean length 25 mm with UHML 30 mm gives UI of about", ["83%", "120%", "75%", "55%"], "A", "25/30.", "Length"],
        ["HARD", "Stelometer bundle strength is commonly tested at a gauge length of", ["1/8 inch", "1 inch", "zero only", "10 inches"], "A", "Standard.", "Strength"],
      ],
    },
    "Yarn testing: count, twist, hairiness, evenness and tensile properties": {
      lesson: [
        { id: "tab", type: "table", caption: "Tests", headers: ["Property", "Method"], rows: [["Count", "Wrap reel and balance"], ["Twist", "Straightened-fibre method; untwist–retwist for singles"], ["Hairiness", "Uster H index, Zweigle S3 counts"], ["Evenness", "Capacitance tester: U%, CV%, thin/thick places, neps; spectrogram for periodic faults; variance–length curve"], ["Faults", "Classimat for seldom-occurring faults"], ["Tensile", "CRE testers; single-end tenacity (RKM), lea strength; CSP = lea strength (lb) × count (Ne)"]] },
        { id: "ex", type: "example", title: "Count strength product", question: "Lea strength 80 lb for 30s yarn.", steps: ["CSP = 80 × 30"], answer: "2400" },
      ],
      mcqs: [
        ["EASY", "Yarn evenness is measured by a", ["capacitance evenness tester", "micronaire", "crockmeter", "launder-ometer"], "A", "Uster.", "Evenness"],
        ["EASY", "Count strength product uses", ["lea strength and count", "single-end strength only", "twist and count", "hairiness"], "A", "CSP.", "Tensile"],
        ["MEDIUM", "Lea strength 80 lb for 30s yarn gives CSP of", ["2400", "110", "2.67", "800"], "A", "80 × 30.", "Tensile"],
        ["MEDIUM", "Periodic yarn faults are identified with a", ["spectrogram", "classimat", "wrap reel", "crease recovery tester"], "A", "Wavelength analysis.", "Evenness"],
        ["HARD", "Twist in single yarns is often measured by the", ["untwist–retwist method", "straightened fibre method only", "burning test", "density column"], "A", "Contraction.", "Twist"],
        ["HARD", "Seldom-occurring yarn faults are classified with", ["Classimat", "spectrogram", "HVI", "Martindale"], "A", "Fault classes.", "Faults"],
      ],
    },
    "Fabric mechanical and low-stress properties": {
      lesson: [
        { id: "tab", type: "table", caption: "Tests", headers: ["Property", "Method"], rows: [["Tensile", "Strip and grab tests"], ["Tear", "Elmendorf (falling pendulum)"], ["Bursting", "Diaphragm bursting tester"], ["Abrasion and pilling", "Martindale, ICI pill box"], ["Stiffness", "Shirley cantilever: bending length c; flexural rigidity G = W·c³ (W = mass per unit area)"], ["Drape", "Cusick drape meter (drape coefficient)"], ["Crease recovery", "Crease recovery angle"], ["Low-stress (objective handle)", "KES-F (tensile, shear, bending, compression, surface; hand values) and SiroFAST (formability)"]] },
        { id: "ex", type: "example", title: "Flexural rigidity", question: "W = 200 g/m² (20 mg/cm²), bending length 2 cm.", steps: ["G = 20 × 2³"], answer: "160 mg·cm" },
      ],
      mcqs: [
        ["EASY", "Tear strength is commonly measured with the", ["Elmendorf tester", "Martindale", "Cusick drape meter", "crockmeter"], "A", "Pendulum.", "Tests"],
        ["EASY", "Abrasion resistance is commonly tested on the", ["Martindale tester", "Elmendorf tester", "Shirley cantilever", "HVI"], "A", "Rubbing.", "Tests"],
        ["MEDIUM", "Flexural rigidity from a cantilever test is", ["W·c³", "W·c", "c²/W", "W/c³"], "A", "Peirce.", "Stiffness"],
        ["MEDIUM", "KES-F is used to evaluate", ["fabric handle through low-stress properties", "colour fastness", "fibre length", "yarn count"], "A", "Kawabata.", "Low-stress"],
        ["HARD", "W = 20 mg/cm² and c = 2 cm give flexural rigidity of", ["160 mg·cm", "40 mg·cm", "80 mg·cm", "8 mg·cm"], "A", "20 × 8.", "Stiffness"],
        ["HARD", "SiroFAST is especially useful for predicting", ["fabric formability in garment making", "dye uptake", "fibre maturity", "yarn twist"], "A", "Tailorability.", "Low-stress"],
      ],
    },
    "Comfort properties: air permeability, wicking, water-vapour and thermal resistance": {
      lesson: [
        { id: "tab", type: "table", caption: "Comfort tests", headers: ["Property", "Measurement"], rows: [["Air permeability", "Air flow per unit area at a set pressure drop (≈ 100 Pa)"], ["Wetting and wicking", "Contact angle; vertical wicking height (Lucas–Washburn: h² ∝ t)"], ["Water-vapour transmission", "Cup methods; sweating guarded hot plate (R_et)"], ["Thermal resistance", "Guarded hot plate or togmeter (R_ct)"], ["Moisture management", "MMT liquid transport indices"]] },
        { id: "f", type: "formula", label: "Thermal units", expression: "1 clo = 0.155 m²·K/W;  1 tog = 0.1 m²·K/W" },
        { id: "ex", type: "example", title: "Insulation", question: "R_ct = 0.31 m²·K/W.", steps: ["0.31/0.155 = 2 clo", "0.31/0.1 = 3.1 tog"], answer: "2 clo; 3.1 tog" },
      ],
      mcqs: [
        ["EASY", "Thermal insulation of clothing is often expressed in", ["clo", "tex", "denier", "CSP"], "A", "Unit.", "Thermal"],
        ["EASY", "Wicking describes", ["capillary transport of liquid along a fabric", "air flow", "heat flow", "colour fading"], "A", "Definition.", "Wicking"],
        ["MEDIUM", "1 clo equals", ["0.155 m²·K/W", "0.1 m²·K/W", "1 m²·K/W", "1.55 m²·K/W"], "A", "Definition.", "Thermal"],
        ["MEDIUM", "Breathability of fabrics is assessed mainly by", ["water-vapour transmission", "tensile strength", "drape", "crease recovery"], "A", "Vapour.", "Water vapour"],
        ["HARD", "A fabric with R_ct = 0.31 m²·K/W has insulation of", ["2 clo", "3.1 clo", "0.5 clo", "1 clo"], "A", "0.31/0.155.", "Thermal"],
        ["HARD", "In the Lucas–Washburn relation, wicking height increases with time as", ["√t", "t", "t²", "constant"], "A", "Capillary flow.", "Wicking"],
      ],
    },
  },

  "Chemical Processing": {
    "Preparatory processes: singeing, desizing, scouring, bleaching and mercerisation": {
      lesson: [
        { id: "imp", type: "text", heading: "Impurities", body: "Cotton carries waxes, pectins, proteins, natural colour and minerals (≈ 4–12%) plus added size; wool carries grease (lanolin), suint and dirt; silk carries sericin." },
        { id: "tab", type: "table", caption: "Processes", headers: ["Process", "Purpose and chemistry"], rows: [["Singeing", "Burns protruding fibres with a gas flame for a clean surface"], ["Desizing", "Enzymatic (amylase for starch), oxidative or acid; PVA by hot water"], ["Scouring", "NaOH boiling removes waxes and pectins, giving absorbency"], ["Bleaching", "Alkaline H₂O₂ (pH ≈ 10.5–11, silicate stabiliser) most common; hypochlorite; sodium chlorite for synthetics"], ["Mercerisation", "Cold 18–25% NaOH under tension: lustre, strength and dye uptake rise; cellulose I → II"], ["Wool and silk", "Wool scouring and carbonising (H₂SO₄ removes vegetable matter); silk degumming"], ["Optical brightening", "Absorbs UV (≈ 340–370 nm), fluoresces blue (≈ 420–470 nm)"]] },
      ],
      mcqs: [
        ["EASY", "Starch size is removed enzymatically using", ["amylase", "lipase", "protease", "cellulase only"], "A", "Starch hydrolysis.", "Desizing"],
        ["EASY", "Mercerisation treats cotton with", ["concentrated NaOH under tension", "dilute acid", "hydrogen peroxide", "soap"], "A", "Mercer.", "Mercerisation"],
        ["MEDIUM", "The most widely used bleaching agent for cotton is", ["hydrogen peroxide", "chlorine gas", "sodium chlorite", "ozone"], "A", "Eco-friendly.", "Bleaching"],
        ["MEDIUM", "Scouring of cotton mainly removes", ["waxes and pectins", "sericin", "lanolin", "size only"], "A", "Absorbency.", "Scouring"],
        ["HARD", "Optical brightening agents work by", ["absorbing UV and emitting blue fluorescence", "bleaching chemically", "adding white pigment", "reflecting infrared"], "A", "Fluorescence.", "Brightening"],
        ["HARD", "Carbonising of wool removes", ["cellulosic vegetable matter with acid", "grease", "suint", "sericin"], "A", "H₂SO₄ and baking.", "Wool"],
      ],
    },
    "Classification of dyes and dye–fibre interaction": {
      lesson: [
        { id: "tab", type: "table", caption: "Dye classes", headers: ["Class", "Fibre and bonding"], rows: [["Direct", "Cellulose; hydrogen bonds and van der Waals; salt aids exhaustion"], ["Reactive", "Cellulose (also wool); covalent bonds formed under alkali; hydrolysis losses"], ["Vat (e.g. indigo)", "Cellulose; reduced to soluble leuco form, then oxidised"], ["Sulphur", "Cellulose; cheap dark shades"], ["Acid", "Wool, silk, nylon; ionic bonds with protonated amino groups"], ["Basic (cationic)", "Acrylic; ionic bonds with anionic sites"], ["Disperse", "Polyester, acetate; non-ionic, solid solution in fibre"], ["Metal-complex, mordant", "Wool, nylon; coordination bonds"]] },
      ],
      mcqs: [
        ["EASY", "Polyester is dyed mainly with", ["disperse dyes", "reactive dyes", "basic dyes", "direct dyes"], "A", "Hydrophobic.", "Classes"],
        ["EASY", "Reactive dyes bond to cotton by", ["covalent bonds", "ionic bonds", "van der Waals only", "solid solution"], "A", "Reactive group.", "Bonding"],
        ["MEDIUM", "Acrylic fibres are dyed with", ["basic (cationic) dyes", "vat dyes", "disperse dyes only", "sulphur dyes"], "A", "Anionic sites.", "Classes"],
        ["MEDIUM", "Indigo is a", ["vat dye", "reactive dye", "acid dye", "disperse dye"], "A", "Leuco form.", "Classes"],
        ["HARD", "Acid dyes bind to wool mainly through", ["ionic attraction to protonated amino groups", "covalent bonds", "solid solution", "hydrophobic interaction only"], "A", "Low pH.", "Bonding"],
        ["HARD", "Vat dyes are applied in the reduced leuco form using", ["sodium hydrosulphite and NaOH", "hydrogen peroxide", "acetic acid", "salt only"], "A", "Reduction.", "Classes"],
      ],
    },
    "Dyeing of natural and synthetic fibres and blends": {
      lesson: [
        { id: "tab", type: "table", caption: "Practice", headers: ["Fibre", "Typical method"], rows: [["Cotton", "Reactive dyes: exhaustion with salt, fixation with soda ash; cold pad-batch; vat (indigo rope dyeing for denim)"], ["Wool", "Acid/levelling dyes at the boil at pH 4–6; metal-complex; reactive"], ["Polyester", "Disperse dyes at ≈ 130 °C (HTHP), with carriers at the boil, or thermosol (≈ 200–210 °C)"], ["Nylon", "Acid dyes"], ["Acrylic", "Basic dyes with retarders"], ["Polyester/cotton", "Disperse + reactive (two-bath or one-bath two-step)"], ["Polyester/wool", "Disperse + acid at ≤ 110 °C to protect wool"]] },
        { id: "mc", type: "callout", variant: "note", body: "Machines: jigger, winch, jet and soft-flow (HTHP), beam and package dyeing (yarn), continuous pad-steam ranges; soft-flow and winch suit knitted fabrics. Liquor ratio (MLR) affects water and energy use." },
      ],
      mcqs: [
        ["EASY", "Disperse dyeing of polyester in HTHP machines is done at about", ["130 °C", "60 °C", "100 °C", "200 °C"], "A", "Above Tg.", "Polyester"],
        ["EASY", "Knitted cotton fabrics are commonly dyed in", ["soft-flow or winch machines", "jiggers only", "thermosol ranges", "stenters"], "A", "Low tension.", "Machines"],
        ["MEDIUM", "In reactive dyeing of cotton, soda ash is added for", ["fixation (covalent reaction)", "exhaustion", "levelling", "reduction"], "A", "Alkali.", "Cotton"],
        ["MEDIUM", "The thermosol process fixes disperse dyes at about", ["200–210 °C", "100 °C", "60 °C", "300 °C"], "A", "Dry heat.", "Polyester"],
        ["HARD", "Polyester/wool blends are dyed at not more than about 110 °C to", ["avoid wool damage", "speed reaction", "dissolve polyester", "remove sericin"], "A", "Protein degradation.", "Blends"],
        ["HARD", "Retarders are used with basic dyes on acrylic to", ["control the dyeing rate for level shades", "increase uptake", "fix dyes covalently", "lower pH only"], "A", "Rapid strike.", "Acrylic"],
      ],
    },
    "Thermodynamics and kinetics of dyeing": {
      lesson: [
        { id: "f", type: "formula", label: "Equilibrium and exhaustion", expression: "standard affinity −Δμ° = RT ln(a_fibre/a_solution);  exhaustion % = (C₀ − C_bath)/C₀ × 100;  Nernst partition K = C_f/C_s" },
        { id: "iso", type: "table", caption: "Sorption isotherms", headers: ["Isotherm", "Typical system"], rows: [["Nernst (linear partition)", "Disperse dyes on polyester"], ["Langmuir (site saturation)", "Acid dyes on wool and nylon"], ["Freundlich", "Direct dyes on cellulose"]] },
        { id: "kin", type: "text", heading: "Kinetics", body: "Dyeing is usually exothermic, so equilibrium uptake falls with temperature, but diffusion into the fibre (Fick's law, diffusion coefficient D, time of half-dyeing) accelerates. Electrolyte, pH and temperature control rate and levelling; migration aids levelness." },
        { id: "ex", type: "example", title: "Exhaustion", question: "2 g dye initially; 0.4 g remains in the bath.", steps: ["(2 − 0.4)/2 × 100"], answer: "80%" },
      ],
      mcqs: [
        ["EASY", "Exhaustion measures", ["the fraction of dye transferred from bath to fibre", "colour fastness", "dye purity", "bath volume"], "A", "Definition.", "Exhaustion"],
        ["EASY", "Disperse dyes on polyester follow the", ["Nernst isotherm", "Langmuir isotherm", "Freundlich isotherm only", "BET isotherm"], "A", "Partition.", "Isotherms"],
        ["MEDIUM", "2 g initial dye with 0.4 g left gives exhaustion of", ["80%", "20%", "40%", "60%"], "A", "Calculation.", "Exhaustion"],
        ["MEDIUM", "Acid dyes on wool fit the", ["Langmuir isotherm", "Nernst isotherm", "BET isotherm", "linear partition"], "A", "Finite sites.", "Isotherms"],
        ["HARD", "Because dyeing is exothermic, raising temperature generally", ["lowers equilibrium uptake but increases rate", "raises equilibrium uptake", "stops diffusion", "has no effect"], "A", "Le Chatelier vs kinetics.", "Kinetics"],
        ["HARD", "Time of half-dyeing is used to characterise", ["dyeing rate", "fastness", "affinity only", "shade"], "A", "Kinetics.", "Kinetics"],
      ],
    },
    "Colour measurement: Beer–Lambert and Kubelka–Munk": {
      lesson: [
        { id: "f", type: "formula", label: "Equations", expression: "Beer–Lambert (solutions): A = εcl, T = 10^(−A);  Kubelka–Munk (opaque textiles): K/S = (1 − R)²/(2R);  ΔE*ab = √(ΔL*² + Δa*² + Δb*²)" },
        { id: "ex", type: "example", title: "Calculations", question: "Reflectance at λmax R = 0.2; absorbance 0.5; ΔL* = 1, Δa* = 2, Δb* = 2.", steps: ["K/S = 0.64/0.4 = 1.6", "T = 10^(−0.5) ≈ 31.6%", "ΔE = √9 = 3"], answer: "K/S = 1.6; T ≈ 32%; ΔE = 3" },
        { id: "col", type: "text", heading: "Colour science", body: "Colour is specified in CIE XYZ or CIELAB (L*, a*, b*); CMC(l:c) colour difference (2:1 for acceptability) better matches perception. Metamerism: two samples match under one illuminant but not another. Colour arises from chromophores (azo, anthraquinone) modified by auxochromes (−OH, −NH₂); extending conjugation shifts absorption to longer wavelengths (bathochromic)." },
      ],
      mcqs: [
        ["EASY", "Beer–Lambert law relates absorbance to", ["concentration and path length", "reflectance of fabric", "fibre length", "temperature only"], "A", "A = εcl.", "Beer–Lambert"],
        ["EASY", "For dyed fabrics, colour strength is measured as", ["K/S", "absorbance", "tex", "regain"], "A", "Kubelka–Munk.", "Kubelka–Munk"],
        ["MEDIUM", "A reflectance of 0.2 gives K/S of", ["1.6", "0.8", "3.2", "0.4"], "A", "(1 − R)²/2R.", "Kubelka–Munk"],
        ["MEDIUM", "Two colours matching under daylight but not under tungsten light show", ["metamerism", "fluorescence", "phototropism", "dichroism"], "A", "Illuminant dependence.", "Colour science"],
        ["HARD", "ΔL* = 1, Δa* = 2 and Δb* = 2 give ΔE*ab of", ["3", "5", "9", "2.2"], "A", "√9.", "Colour difference"],
        ["HARD", "Extending conjugation in a dye molecule usually causes a", ["bathochromic shift to longer wavelength", "hypsochromic shift", "no change", "loss of colour"], "A", "Lower energy gap.", "Colour science"],
      ],
    },
    "Colour fastness testing": {
      lesson: [
        { id: "tab", type: "table", caption: "Fastness tests", headers: ["Test", "Method and assessment"], rows: [["Washing", "ISO 105-C06 in a launder-ometer; grey scales for change of colour and staining (1–5, 5 best)"], ["Light", "Xenon arc exposure; blue wool standards 1–8 (8 best)"], ["Rubbing (crocking)", "Crockmeter, dry and wet"], ["Perspiration", "Acid and alkaline artificial sweat"], ["Sublimation", "Disperse dyes on polyester under heat"], ["Water, dry-cleaning", "Relevant end uses"]] },
      ],
      mcqs: [
        ["EASY", "Rubbing fastness is tested with a", ["crockmeter", "launder-ometer", "xenon arc", "Martindale"], "A", "Crocking.", "Rubbing"],
        ["EASY", "Grey scale ratings range from", ["1 to 5 (5 best)", "1 to 8", "0 to 100", "A to F"], "A", "Scale.", "Assessment"],
        ["MEDIUM", "Light fastness is rated against", ["blue wool standards 1–8", "grey scales 1–5 only", "Munsell chips", "pH paper"], "A", "References.", "Light"],
        ["MEDIUM", "Wash fastness tests commonly use a", ["launder-ometer", "crockmeter", "Elmendorf tester", "HVI"], "A", "Rotating canisters.", "Washing"],
        ["HARD", "Sublimation fastness is most relevant for", ["disperse dyes on polyester", "reactive dyes on cotton", "acid dyes on wool", "vat dyes"], "A", "Vaporisation.", "Sublimation"],
        ["HARD", "Perspiration fastness tests use", ["acidic and alkaline artificial sweat", "seawater", "chlorinated water", "dry heat"], "A", "Two solutions.", "Perspiration"],
      ],
    },
    "Printing methods and styles": {
      lesson: [
        { id: "meth", type: "table", caption: "Methods", headers: ["Method", "Notes"], rows: [["Block and roller", "Traditional; engraved copper rollers"], ["Flat and rotary screen", "Rotary screen is most productive"], ["Transfer printing", "Disperse dyes sublime from paper to polyester at ≈ 200 °C"], ["Inkjet (digital)", "Short runs, unlimited colours"]] },
        { id: "sty", type: "text", heading: "Styles and paste", body: "Direct printing applies colour onto fabric; discharge printing destroys a dyed ground with a reducing agent (sodium formaldehyde sulphoxylate) to white or an illuminated colour; resist printing prevents dye fixation where printed; pigment printing uses binders and crosslinkers on any fibre (no wash-off, poorer rubbing). Printing pastes contain dye, thickener (sodium alginate for reactive dyes, guar, CMC, synthetic thickeners), urea and fixing agents; fixation is by steaming or curing. Faults: misregistration, bleeding, flushing, screen choking, scrimp." },
      ],
      mcqs: [
        ["EASY", "The most productive screen printing method is", ["rotary screen printing", "block printing", "flat screen by hand", "stencil"], "A", "Continuous.", "Methods"],
        ["EASY", "Pigment printing requires a", ["binder", "reducing agent", "mordant", "carrier"], "A", "Adhesion.", "Styles"],
        ["MEDIUM", "Transfer printing is mainly used for", ["polyester with disperse dyes", "cotton with reactive dyes", "wool with acid dyes", "acrylic with basic dyes"], "A", "Sublimation.", "Methods"],
        ["MEDIUM", "Discharge printing removes the ground colour using a", ["reducing agent", "binder", "thickener", "salt"], "A", "Destroys dye.", "Styles"],
        ["HARD", "Sodium alginate is preferred as a thickener for reactive printing because it", ["does not react with reactive dyes", "is cheapest", "is cationic", "fixes the dye"], "A", "No hydroxyl competition.", "Paste"],
        ["HARD", "Misregistration of colours in printing is called", ["out-of-register (misfit)", "bleeding", "flushing", "scrimp"], "A", "Fault.", "Faults"],
      ],
    },
    "Finishing of textiles": {
      lesson: [
        { id: "mech", type: "table", caption: "Mechanical finishing", headers: ["Process", "Effect"], rows: [["Calendering (friction, Schreiner, embossing)", "Lustre, smoothness, patterns"], ["Raising and shearing", "Nap and uniform pile"], ["Sanforising / compacting", "Compressive shrinkage (residual < 1%)"], ["Wool milling, decatising", "Felting; set and lustre"]] },
        { id: "chem", type: "table", caption: "Chemical finishing", headers: ["Finish", "Agents"], rows: [["Stiff / soft", "Starch, resins / silicones, cationic softeners"], ["Wrinkle-resistant (easy care)", "DMDHEU crosslinkers with MgCl₂ (strength loss, formaldehyde); BTCA alternatives"], ["Water repellent", "Fluorocarbons, silicones, waxes"], ["Flame retardant", "Phosphorus finishes (Proban, Pyrovatex) for cotton"], ["Antistatic, soil release", "Hydrophilic finishes for polyester"], ["Wool shrink-resist", "Chlorination–Hercosett"], ["Heat setting", "Stenter at ≈ 180–200 °C for polyester"]] },
        { id: "mat", type: "callout", variant: "note", body: "Minimum application techniques (foam, kiss roll, spray) cut wet pick-up from ≈ 70% (padding) to ≈ 20–30%, saving drying energy." },
      ],
      mcqs: [
        ["EASY", "Sanforising controls", ["residual shrinkage", "colour", "pilling", "flame resistance"], "A", "Compressive shrinkage.", "Mechanical"],
        ["EASY", "Water-repellent finishes commonly use", ["fluorocarbons or silicones", "starch", "salt", "acid dyes"], "A", "Low surface energy.", "Chemical"],
        ["MEDIUM", "Easy-care finishing of cotton crosslinks cellulose using", ["DMDHEU", "PVA", "sodium alginate", "lanolin"], "A", "Resin finishing.", "Chemical"],
        ["MEDIUM", "Heat setting of polyester fabrics is carried out on a", ["stenter", "jigger", "winch", "calender only"], "A", "Tension frame.", "Chemical"],
        ["HARD", "A drawback of DMDHEU crosslinking is", ["strength loss and formaldehyde release", "increased shrinkage", "yellow colour always", "lower crease recovery"], "A", "Brittleness.", "Chemical"],
        ["HARD", "Minimum application techniques save energy mainly by", ["reducing wet pick-up", "raising temperature", "removing chemicals", "adding water"], "A", "Less drying.", "Chemical"],
      ],
    },
    "Textile effluent treatment": {
      lesson: [
        { id: "ch", type: "text", heading: "Characteristics", body: "Dyehouse effluents are coloured, high in COD and dissolved solids (salt from reactive dyeing), variable in pH and temperature and often poorly biodegradable (BOD/COD ≈ 0.2–0.4); some contain metals and surfactants." },
        { id: "tr", type: "table", caption: "Treatment train", headers: ["Stage", "Processes"], rows: [["Primary", "Screening, equalisation, neutralisation"], ["Physico-chemical", "Coagulation–flocculation (alum, ferrous, polyelectrolytes)"], ["Biological", "Activated sludge"], ["Tertiary", "Activated carbon, ozonation, Fenton advanced oxidation, membranes (UF, RO)"], ["Zero liquid discharge", "RO + evaporators with salt recovery (e.g. Tiruppur cluster)"], ["Cleaner production", "Low liquor ratios, low-salt reactive dyes, enzymatic processing"]] },
      ],
      mcqs: [
        ["EASY", "Reactive dyeing effluents are especially high in", ["dissolved salts", "oil", "radioactivity", "pathogens"], "A", "Electrolyte.", "Characteristics"],
        ["EASY", "Colour removal by adsorption commonly uses", ["activated carbon", "sand only", "lime only", "chlorine gas"], "A", "Tertiary.", "Treatment"],
        ["MEDIUM", "A low BOD/COD ratio indicates", ["poor biodegradability", "high biodegradability", "no organics", "high pH"], "A", "Recalcitrant.", "Characteristics"],
        ["MEDIUM", "Coagulation–flocculation often uses", ["alum or ferrous salts with polyelectrolytes", "sodium chloride", "enzymes", "dyes"], "A", "Destabilisation.", "Treatment"],
        ["HARD", "Zero liquid discharge systems typically combine", ["reverse osmosis and evaporators", "only activated sludge", "only screening", "dilution"], "A", "ZLD.", "Treatment"],
        ["HARD", "Fenton's reagent oxidises pollutants using", ["H₂O₂ with Fe²⁺", "ozone only", "chlorine", "UV only"], "A", "Hydroxyl radicals.", "Treatment"],
      ],
    },
  },
};
