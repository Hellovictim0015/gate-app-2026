// AR · Design and Graphics and Environmental Planning and Landscape topics: lessons and practice MCQs (original
// content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const AR_DESIGN: Record<string, Record<string, TopicContent>> = {
  "Design and Graphics": {
    "Architectural graphics and drawing conventions": {
      lesson: [
        { id: "conv", type: "table", caption: "Conventions", headers: ["Item", "Convention"], rows: [["Line weights", "Thick for cut elements, medium for edges in view, thin for dimensions and hatching"], ["Hidden lines", "Short dashes"], ["Centre lines", "Long–short chain"], ["Section cut", "Cutting plane line with arrows and labels; cut material hatched"], ["Common scales", "Site 1:500–1:200, plans 1:100–1:50, details 1:20–1:5"], ["North point", "Shown on every plan and site plan"]] },
        { id: "scale", type: "text", heading: "Scales", body: "A scale 1 : n means 1 unit on paper represents n units in reality; the representative fraction is 1/n. At 1:100, 1 cm represents 1 m; at 1:50, 2 cm represents 1 m. Graphic scales remain valid when a drawing is enlarged or reduced." },
      ],
      mcqs: [
        ["EASY", "At a scale of 1:100, a 5 m wall is drawn", ["5 cm long", "50 cm long", "0.5 cm long", "5 mm long"], "A", "5 m/100.", "Scales"],
        ["EASY", "Hidden edges are drawn as", ["short dashed lines", "thick continuous lines", "chain lines", "freehand lines"], "A", "Convention.", "Lines"],
        ["MEDIUM", "Elements cut by the section plane are drawn with", ["the thickest lines", "the thinnest lines", "dashed lines", "chain lines"], "A", "Emphasise the cut.", "Sections"],
        ["MEDIUM", "A graphic (bar) scale is useful because it", ["stays correct when the drawing is resized", "is more accurate than any ratio", "replaces dimensions", "shows north"], "A", "Scales with the image.", "Scales"],
        ["HARD", "A room 4.5 m long drawn at 1:50 measures", ["9 cm", "4.5 cm", "22.5 cm", "90 mm at 1:100"], "A", "4500/50 mm.", "Scales"],
        ["HARD", "A long–short chain line typically represents", ["a centre line or axis", "a hidden edge", "a cut edge", "a dimension line"], "A", "Convention.", "Lines"],
      ],
    },
    "Visual composition in 2D and 3D": {
      lesson: [
        { id: "el", type: "text", heading: "Elements and principles", body: "Elements: point, line, plane, volume, shape, colour, texture and light. Principles: balance (symmetrical, asymmetrical, radial), rhythm and repetition, emphasis and hierarchy, contrast, unity and harmony, proportion and scale. Gestalt laws (proximity, similarity, closure, continuity, figure–ground) explain how viewers group elements." },
        { id: "col", type: "table", caption: "Colour terms", headers: ["Term", "Meaning"], rows: [["Hue", "Colour family (red, blue…)"], ["Value", "Lightness or darkness"], ["Chroma / saturation", "Intensity or purity"], ["Complementary", "Opposite on the colour wheel"], ["Analogous", "Adjacent on the colour wheel"], ["Warm and cool", "Warm colours advance, cool colours recede"]] },
      ],
      mcqs: [
        ["EASY", "Balance achieved by unequal elements arranged to feel equal is", ["asymmetrical balance", "symmetrical balance", "radial balance", "no balance"], "A", "Informal balance.", "Balance"],
        ["EASY", "Colours opposite each other on the colour wheel are", ["complementary", "analogous", "monochromatic", "tertiary"], "A", "Definition.", "Colour"],
        ["MEDIUM", "The Gestalt law by which nearby elements are seen as a group is", ["proximity", "closure", "similarity", "continuity"], "A", "Definition.", "Gestalt"],
        ["MEDIUM", "Warm colours in an interior tend to make surfaces appear", ["closer", "farther", "larger", "transparent"], "A", "Advancing colours.", "Colour"],
        ["HARD", "The lightness or darkness of a colour is its", ["value", "hue", "chroma", "temperature"], "A", "Munsell value.", "Colour"],
        ["HARD", "Reading an object as figure against background relates to", ["figure–ground perception", "rhythm", "proportion", "radial balance"], "A", "Gestalt principle.", "Gestalt"],
      ],
    },
    "Form and surface development": {
      lesson: [
        { id: "form", type: "text", heading: "Form", body: "Platonic solids and primary forms (cube, sphere, cylinder, cone, pyramid) can be transformed additively, subtractively or dimensionally. Form is perceived through its shape, size, colour, texture, position, orientation and visual inertia." },
        { id: "dev", type: "table", caption: "Surface development", headers: ["Solid", "Development"], rows: [["Cube / prism", "Parallel-line development: rectangles side by side plus end faces"], ["Cylinder", "Rectangle of length πd and height h"], ["Cone", "Radial-line development: a sector of radius equal to slant height l, angle 360° × r/l"], ["Pyramid", "Triangles about the apex"], ["Sphere", "Not exactly developable (approximated by gores or zones)"]] },
      ],
      mcqs: [
        ["EASY", "The development of a cylinder's curved surface is a", ["rectangle", "sector", "triangle", "circle"], "A", "Unrolled.", "Development"],
        ["EASY", "The development of a cone's lateral surface is a", ["circular sector", "rectangle", "trapezium", "square"], "A", "Radial-line method.", "Development"],
        ["MEDIUM", "For a cone with base radius 3 cm and slant height 9 cm, the sector angle is", ["120°", "60°", "90°", "180°"], "A", "360 × 3/9.", "Development"],
        ["MEDIUM", "A cylinder of diameter 7 cm has a development length of about", ["22 cm", "7 cm", "44 cm", "14 cm"], "A", "πd.", "Development"],
        ["HARD", "Which surface cannot be developed exactly?", ["sphere", "cone", "cylinder", "prism"], "A", "Double curvature.", "Development"],
        ["HARD", "Removing portions from a primary solid is a", ["subtractive transformation", "additive transformation", "dimensional transformation", "radial organisation"], "A", "Form transformations.", "Form"],
      ],
    },
    "Anthropometrics and ergonomics": {
      lesson: [
        { id: "def", type: "text", heading: "Concepts", body: "Anthropometry measures human body dimensions (static: standing height, eye level, reach; dynamic: functional reach and clearance). Design typically uses percentiles: clearances (doorway height, passage width) are set by the 95th percentile, reach by the 5th percentile. Ergonomics fits tasks and spaces to people for comfort, safety and efficiency." },
        { id: "tab", type: "table", caption: "Typical dimensions", headers: ["Element", "Approximate value"], rows: [["Seat height", "400–450 mm"], ["Dining / work table height", "720–760 mm"], ["Kitchen counter height", "850–900 mm"], ["Standing eye level", "≈ 1500–1600 mm"], ["Door height", "≥ 2100 mm"], ["Wheelchair turning circle", "≈ 1500 mm"]] },
      ],
      mcqs: [
        ["EASY", "The study of human body measurements is", ["anthropometry", "ergonomics", "sociometry", "ekistics"], "A", "Definition.", "Concepts"],
        ["EASY", "A comfortable dining table height is about", ["750 mm", "450 mm", "1000 mm", "600 mm"], "A", "Typical.", "Dimensions"],
        ["MEDIUM", "Clearance dimensions such as door height are designed for the", ["95th percentile user", "5th percentile user", "50th percentile user", "average child"], "A", "Accommodate larger users.", "Percentiles"],
        ["MEDIUM", "Maximum reach heights (e.g. shelves) should suit the", ["5th percentile user", "95th percentile user", "99th percentile user", "tallest user"], "A", "Smaller users must reach.", "Percentiles"],
        ["HARD", "A wheelchair needs a turning space of about", ["1500 mm diameter", "900 mm diameter", "2500 mm diameter", "600 mm diameter"], "A", "Accessibility standards.", "Dimensions"],
        ["HARD", "Kitchen counter height is normally", ["850–900 mm", "650–700 mm", "1050–1100 mm", "450–500 mm"], "A", "Standing work.", "Dimensions"],
      ],
    },
    "Ratio, proportion, scale and organisation of space": {
      lesson: [
        { id: "prop", type: "text", heading: "Proportioning systems", body: "The golden section φ = (1 + √5)/2 ≈ 1.618 divides a line so that the whole is to the larger part as the larger is to the smaller; it relates to the Fibonacci series. Other systems: classical orders, Renaissance theories (Palladio's room ratios), Ken (Japanese mat module), and Le Corbusier's Modulor, based on a 1.83 m man and the golden section. Scale is size relative to a standard (human scale, generic scale)." },
        { id: "org", type: "table", caption: "Spatial organisations (Ching)", headers: ["Type", "Character"], rows: [["Centralised", "Dominant central space with secondary spaces"], ["Linear", "Spaces along a line"], ["Radial", "Linear arms from a centre"], ["Clustered", "Grouped by proximity"], ["Grid", "Spaces within a regular field"]] },
      ],
      mcqs: [
        ["EASY", "The golden ratio is approximately", ["1.618", "1.414", "1.5", "2"], "A", "(1 + √5)/2.", "Proportion"],
        ["EASY", "Le Corbusier's proportioning system is the", ["Modulor", "Ken", "Golden Mean only", "Vitruvian Man"], "A", "Based on human figure.", "Proportion"],
        ["MEDIUM", "The ratio of successive Fibonacci numbers approaches", ["the golden ratio", "√2", "π", "2"], "A", "Limit of Fₙ₊₁/Fₙ.", "Proportion"],
        ["MEDIUM", "Spaces arranged by proximity sharing a common trait form a", ["clustered organisation", "linear organisation", "grid organisation", "radial organisation"], "A", "Ching.", "Organisation"],
        ["HARD", "The Japanese module based on the tatami mat is the", ["Ken", "Modulor", "cubit", "Shaku only"], "A", "Traditional unit.", "Proportion"],
        ["HARD", "Linear arms extending from a central space form a", ["radial organisation", "clustered organisation", "grid organisation", "centralised organisation only"], "A", "Ching.", "Organisation"],
      ],
    },
    "Plans, elevations and sections of buildings": {
      lesson: [
        { id: "def", type: "text", heading: "Orthographic building drawings", body: "A plan is a horizontal section, usually cut about 1.2 m above floor level, looking down; it shows walls, openings, door swings and furniture. Elevations are external views of each face. Sections are vertical cuts showing floor-to-floor heights, slabs, stairs and foundations. Site plans show plot boundaries, setbacks, access and north." },
        { id: "list", type: "callout", variant: "tip", body: "In plans, windows are shown with sill lines and doors with swing arcs; levels are marked relative to a datum (±0.00 at plinth or finished floor)." },
      ],
      mcqs: [
        ["EASY", "A floor plan is a", ["horizontal section viewed from above", "vertical section", "external view", "perspective"], "A", "Cut about 1.2 m up.", "Plans"],
        ["EASY", "An elevation shows", ["an external face of a building", "a horizontal cut", "the roof only", "foundations"], "A", "Definition.", "Elevations"],
        ["MEDIUM", "Floor-to-floor heights and slab thicknesses are best read from a", ["section", "plan", "site plan", "key plan"], "A", "Vertical cut.", "Sections"],
        ["MEDIUM", "The plan cutting plane is typically taken at about", ["1.2 m above the floor", "0.3 m above the floor", "at ceiling level", "2.4 m above the floor"], "A", "Through openings.", "Plans"],
        ["HARD", "Setbacks and plot boundaries are shown on a", ["site plan", "section", "elevation", "detail"], "A", "Context drawing.", "Site plans"],
        ["HARD", "A door swing arc in plan indicates", ["the direction and clearance of opening", "a window", "a level change", "a column"], "A", "Convention.", "Plans"],
      ],
    },
    "Horizontal and vertical circulation": {
      lesson: [
        { id: "h", type: "text", heading: "Horizontal circulation", body: "Corridors, lobbies and passages connect spaces; widths depend on occupancy and egress (NBC: at least 1.0 m in residences, wider in public buildings). Circulation patterns may be linear, radial, spiral, grid, network or composite (Ching). Efficiency is the ratio of usable to gross area." },
        { id: "v", type: "formula", label: "Stair design", expression: "Blondel rule: 2R + T ≈ 600–650 mm;  NBC residential: riser ≤ 190 mm, tread ≥ 250 mm;  ramps for wheelchairs ≤ 1:12" },
        { id: "ex", type: "example", title: "Stair flight", question: "Floor-to-floor height 3.0 m with 150 mm risers. How many risers and treads in a straight flight?", steps: ["Risers = 3000/150 = 20", "Treads = risers − 1 = 19"], answer: "20 risers, 19 treads" },
      ],
      mcqs: [
        ["EASY", "In a straight flight, the number of treads equals", ["number of risers − 1", "number of risers", "number of risers + 1", "twice the risers"], "A", "Top landing.", "Stairs"],
        ["EASY", "A wheelchair ramp should be no steeper than", ["1:12", "1:5", "1:20", "1:3"], "A", "Accessibility.", "Ramps"],
        ["MEDIUM", "With a 3.0 m floor height and 150 mm risers, the number of risers is", ["20", "19", "15", "30"], "A", "3000/150.", "Stairs"],
        ["MEDIUM", "Blondel's rule relates riser R and tread T as", ["2R + T ≈ 600–650 mm", "R + T = 300 mm", "R = T", "R × T = 450 cm²"], "A", "Step length.", "Stairs"],
        ["HARD", "For R = 175 mm, Blondel's rule suggests a tread of about", ["275 mm", "175 mm", "350 mm", "200 mm"], "A", "625 − 350.", "Stairs"],
        ["HARD", "A ramp rising 600 mm at 1:12 needs a horizontal length of", ["7.2 m", "6 m", "1.2 m", "12 m"], "A", "0.6 × 12.", "Ramps"],
      ],
    },
    "Universal design and barrier-free environments": {
      lesson: [
        { id: "pr", type: "table", caption: "Seven principles of universal design", headers: ["Principle", "Meaning"], rows: [["Equitable use", "Useful to people with diverse abilities"], ["Flexibility in use", "Accommodates preferences"], ["Simple and intuitive", "Easy to understand"], ["Perceptible information", "Communicates via multiple senses"], ["Tolerance for error", "Minimises hazards"], ["Low physical effort", "Comfortable, efficient"], ["Size and space for approach and use", "Suitable for all body sizes and mobility"]] },
        { id: "bf", type: "text", heading: "Barrier-free provisions (India)", body: "The Harmonised Guidelines (2016/2021) and NBC require ramps (≤ 1:12) with handrails, clear door widths of about 900 mm, accessible toilets with grab bars, tactile paving (guiding and warning tiles), lifts with Braille buttons, and accessible parking near entrances. The Rights of Persons with Disabilities Act 2016 mandates accessibility." },
      ],
      mcqs: [
        ["EASY", "Universal design aims to make environments usable by", ["all people, to the greatest extent possible", "only wheelchair users", "only the elderly", "only children"], "A", "Inclusive design.", "Principles"],
        ["EASY", "Tactile paving primarily assists", ["people with visual impairments", "cyclists", "vehicles", "drainage"], "A", "Underfoot cues.", "Provisions"],
        ["MEDIUM", "The Indian law mandating accessibility in public buildings is the", ["Rights of Persons with Disabilities Act, 2016", "Factories Act", "RERA", "Land Acquisition Act"], "A", "RPwD Act.", "Policy"],
        ["MEDIUM", "A recommended clear door width for wheelchair access is about", ["900 mm", "600 mm", "700 mm", "1500 mm"], "A", "Guidelines.", "Provisions"],
        ["HARD", "'Tolerance for error' as a universal design principle means", ["minimising hazards from accidental actions", "allowing construction errors", "using larger tolerances in drawings", "ignoring codes"], "A", "Mace's principles.", "Principles"],
        ["HARD", "Warning (dotted) tactile tiles are placed", ["before hazards such as stairs and crossings", "along the whole route", "inside rooms", "only at toilets"], "A", "Guiding vs warning tiles.", "Provisions"],
      ],
    },
    "Building bye-laws, codes and standards": {
      lesson: [
        { id: "bl", type: "text", heading: "Bye-laws", body: "Local building bye-laws control land use, setbacks, ground coverage, floor area ratio (FAR/FSI), height, parking, open space and fire safety. The Model Building Bye-Laws 2016 (MoHUA) guide states. The National Building Code of India (NBC 2016, BIS) sets standards for structure, fire, services and accessibility." },
        { id: "f", type: "formula", label: "Development controls", expression: "FAR = total built-up area on all floors/plot area;  ground coverage = built footprint/plot area × 100" },
        { id: "ex", type: "example", title: "FAR and floors", question: "Plot 1000 m², FAR 2.0, ground coverage 40%. Maximum floors if each floor uses the full coverage?", steps: ["Built-up allowed = 2000 m²", "Footprint = 400 m²; floors = 2000/400"], answer: "5 floors" },
      ],
      mcqs: [
        ["EASY", "FAR equals", ["total built-up area ÷ plot area", "footprint ÷ plot area", "height ÷ width", "plot area ÷ built-up area"], "A", "Definition.", "Controls"],
        ["EASY", "The National Building Code of India is published by", ["Bureau of Indian Standards", "Council of Architecture", "NITI Aayog", "MoEFCC"], "A", "BIS.", "Codes"],
        ["MEDIUM", "A 1000 m² plot with FAR 2.0 allows a total built-up area of", ["2000 m²", "1000 m²", "500 m²", "4000 m²"], "A", "1000 × 2.", "Controls"],
        ["MEDIUM", "With 40% coverage on that plot and full-coverage floors, the number of floors is", ["5", "2", "4", "10"], "A", "2000/400.", "Controls"],
        ["HARD", "Ground coverage of 50% on a 600 m² plot permits a footprint of", ["300 m²", "600 m²", "1200 m²", "50 m²"], "A", "0.5 × 600.", "Controls"],
        ["HARD", "Model Building Bye-Laws 2016 were issued by", ["Ministry of Housing and Urban Affairs", "BIS", "Council of Architecture", "Ministry of Environment"], "A", "MoHUA (then MoUD).", "Codes"],
      ],
    },
    "Engineering curves": {
      lesson: [
        { id: "con", type: "table", caption: "Conic sections (eccentricity e = distance to focus/distance to directrix)", headers: ["Curve", "e"], rows: [["Circle", "0"], ["Ellipse", "0 < e < 1"], ["Parabola", "1"], ["Hyperbola", "> 1"]] },
        { id: "oth", type: "text", heading: "Other curves", body: "A cycloid is traced by a point on a circle rolling on a straight line (epicycloid and hypocycloid on a circle). An involute is traced by the end of a string unwound from a circle (gear profiles). Archimedean spirals increase radius uniformly with angle. Ellipses can be drawn by concentric-circle, oblong or trammel methods." },
      ],
      mcqs: [
        ["EASY", "A parabola has eccentricity", ["1", "0", "less than 1", "greater than 1"], "A", "Definition.", "Conics"],
        ["EASY", "An ellipse has eccentricity", ["between 0 and 1", "exactly 1", "greater than 1", "negative"], "A", "Definition.", "Conics"],
        ["MEDIUM", "The curve traced by a point on a circle rolling along a line is a", ["cycloid", "involute", "spiral", "hyperbola"], "A", "Definition.", "Roulettes"],
        ["MEDIUM", "Gear tooth profiles commonly use the", ["involute", "cycloid only", "parabola", "ellipse"], "A", "Constant pressure angle.", "Involutes"],
        ["HARD", "A circle rolling outside another circle generates an", ["epicycloid", "hypocycloid", "involute", "Archimedean spiral"], "A", "Outside rolling.", "Roulettes"],
        ["HARD", "A conic with eccentricity 1.5 is a", ["hyperbola", "ellipse", "parabola", "circle"], "A", "e > 1.", "Conics"],
      ],
    },
    "Orthographic and isometric projection": {
      lesson: [
        { id: "orth", type: "text", heading: "Orthographic projection", body: "Parallel projectors perpendicular to the plane give true-shape views: front view (elevation), top view (plan) and side views. In first-angle projection (BIS standard in India) the plan is drawn below the elevation and the left view on the right; in third-angle projection the plan is above and the left view on the left." },
        { id: "iso", type: "formula", label: "Isometric", expression: "axes at 120°; isometric scale = √(2/3) ≈ 0.816 of true length; isometric drawing uses true lengths along axes" },
      ],
      mcqs: [
        ["EASY", "In isometric drawing the axes are separated by", ["120°", "90°", "60°", "45°"], "A", "Equal foreshortening.", "Isometric"],
        ["EASY", "India (BIS) follows", ["first-angle projection", "third-angle projection", "isometric only", "oblique projection"], "A", "Standard.", "Orthographic"],
        ["MEDIUM", "The isometric scale factor is about", ["0.816", "0.5", "0.707", "1"], "A", "√(2/3).", "Isometric"],
        ["MEDIUM", "In first-angle projection the top view is placed", ["below the front view", "above the front view", "to the left", "beside the side view"], "A", "Convention.", "Orthographic"],
        ["HARD", "A 100 mm edge drawn with the isometric scale measures about", ["82 mm", "100 mm", "71 mm", "50 mm"], "A", "0.816 × 100.", "Isometric"],
        ["HARD", "Lines not parallel to the isometric axes are", ["not drawn to true length", "always true length", "omitted", "drawn at 45°"], "A", "Non-isometric lines.", "Isometric"],
      ],
    },
    "One-point and two-point perspectives": {
      lesson: [
        { id: "def", type: "text", heading: "Perspective terms", body: "Perspective projects through a single station point (the eye). The picture plane intersects the ground at the ground line; the horizon line is at eye level. Parallel lines not parallel to the picture plane converge to vanishing points on the horizon. In one-point perspective one face is parallel to the picture plane (interiors, streets); in two-point perspective vertical edges stay vertical and two sets of horizontals vanish to two points; three-point adds vertical convergence." },
        { id: "tip", type: "callout", variant: "tip", body: "Raising the horizon gives a bird's-eye view; lowering it below ground line gives a worm's-eye view. Objects behind the picture plane appear smaller than true scale." },
      ],
      mcqs: [
        ["EASY", "In one-point perspective the number of vanishing points is", ["1", "2", "3", "0"], "A", "Definition.", "Types"],
        ["EASY", "The horizon line in perspective corresponds to the", ["eye level of the observer", "ground line", "roof line", "picture plane edge"], "A", "Definition.", "Terms"],
        ["MEDIUM", "In two-point perspective vertical lines", ["remain vertical", "converge upward", "converge to the horizon", "become curved"], "A", "Picture plane vertical.", "Types"],
        ["MEDIUM", "Lines parallel to the picture plane", ["do not converge", "vanish to one point", "vanish to two points", "become hidden"], "A", "No vanishing.", "Terms"],
        ["HARD", "A bird's-eye view is obtained by placing the horizon", ["well above the object", "below the ground line", "on the ground line", "at mid-height"], "A", "High eye level.", "Views"],
        ["HARD", "Objects placed in front of the picture plane appear", ["larger than true scale", "smaller than true scale", "true size", "invisible"], "A", "Closer to eye.", "Terms"],
      ],
    },
    "Light, shade and shadow": {
      lesson: [
        { id: "def", type: "text", heading: "Sciography", body: "Shade is the unlit part of an object's surface; shadow is the dark area cast on another surface. In architectural drawings the convention assumes parallel light rays at 45° in both plan and elevation (the true angle with the ground is 35°16′), so the shadow depth in elevation equals the projection of the casting element." },
        { id: "ex", type: "example", title: "Chajja shadow", question: "A sunshade projects 600 mm from a wall. Find the depth of its shadow on the wall (45° convention).", steps: ["45° rays: vertical drop equals horizontal projection"], answer: "600 mm" },
      ],
      mcqs: [
        ["EASY", "The part of an object turned away from light is in", ["shade", "shadow", "highlight", "reflection"], "A", "Definition.", "Terms"],
        ["EASY", "The conventional light direction in architectural sciography is", ["45° in plan and elevation", "90° vertical", "30° only", "parallel to the wall"], "A", "Convention.", "Convention"],
        ["MEDIUM", "A 600 mm projection casts a shadow on the wall of depth", ["600 mm", "300 mm", "1200 mm", "850 mm"], "A", "45° rays.", "Shadows"],
        ["MEDIUM", "The true angle of the conventional light ray with the ground is about", ["35°16′", "45°", "60°", "30°"], "A", "Body diagonal of a cube.", "Convention"],
        ["HARD", "The shadow of a vertical pole on flat ground under 45° convention (in plan) is", ["a 45° line of length equal to the pole height × √2 in plan", "a point", "a vertical line", "a circle"], "A", "Diagonal of the plan square.", "Shadows"],
        ["HARD", "Shadows in elevation help to read", ["depth and projections of building elements", "the plan area", "floor heights only", "the scale"], "A", "Depth cue.", "Use"],
      ],
    },
  },

  "Environmental Planning and Landscape": {
    "Environmental and sustainability principles for the built environment": {
      lesson: [
        { id: "pr", type: "table", caption: "Principles", headers: ["Principle", "Meaning"], rows: [["Sustainable development (Brundtland 1987)", "Meeting present needs without compromising future generations"], ["Triple bottom line", "Environmental, social and economic sustainability"], ["Precautionary principle", "Act to prevent serious harm despite uncertainty"], ["Polluter pays", "Those causing pollution bear its cost"], ["Intergenerational equity", "Fair resources for future generations"], ["Resource management", "Reduce, reuse, recycle; conserve water, energy, materials and land"]] },
        { id: "eco", type: "text", heading: "Natural and man-made ecosystems", body: "Natural ecosystems cycle matter and run on solar energy; man-made systems (cities, farms) import energy and materials and export wastes. Ecological design mimics natural cycles: closed loops, local resources, biodiversity and resilience." },
      ],
      mcqs: [
        ["EASY", "The Brundtland Commission report (1987) defined", ["sustainable development", "carbon credits", "ecological footprint", "green buildings"], "A", "Our Common Future.", "Principles"],
        ["EASY", "The three pillars of sustainability are", ["environmental, social and economic", "land, water and air", "plan, section and elevation", "reduce, reuse and recycle"], "A", "Triple bottom line.", "Principles"],
        ["MEDIUM", "Acting to prevent serious environmental harm despite scientific uncertainty is the", ["precautionary principle", "polluter pays principle", "subsidiarity principle", "proximity principle"], "A", "Rio Principle 15.", "Principles"],
        ["MEDIUM", "Cities differ from natural ecosystems because they", ["depend on imported energy and materials", "are self-sufficient", "produce no waste", "have no inputs"], "A", "Urban metabolism.", "Ecosystems"],
        ["HARD", "Making a factory pay for cleaning the river it polluted applies the", ["polluter pays principle", "precautionary principle", "public trust doctrine only", "eminent domain"], "A", "Cost internalisation.", "Principles"],
        ["HARD", "Fair access to resources for future generations is", ["intergenerational equity", "intragenerational equity", "carrying capacity", "biocapacity"], "A", "Definition.", "Principles"],
      ],
    },
    "Urban ecosystem approach": {
      lesson: [
        { id: "def", type: "text", heading: "City as an ecosystem", body: "The urban ecosystem approach treats a city as interacting biotic (people, vegetation, wildlife) and abiotic (land, water, air, buildings) components with flows of energy, water, materials and waste — urban metabolism. Planning aims to close loops, protect ecosystem services and build resilience." },
        { id: "gi", type: "table", caption: "Green and blue infrastructure", headers: ["Element", "Services"], rows: [["Urban forests and parks", "Cooling, carbon storage, recreation"], ["Wetlands and lakes", "Flood buffering, water purification, biodiversity"], ["Green corridors", "Habitat connectivity"], ["Green roofs and walls", "Stormwater retention, insulation, heat-island mitigation"]] },
      ],
      mcqs: [
        ["EASY", "Urban metabolism refers to", ["flows of energy, water and materials through a city", "population growth", "traffic flow", "building height"], "A", "Inputs and outputs.", "Concepts"],
        ["EASY", "Urban wetlands provide", ["flood buffering and water purification", "only recreation", "traffic relief", "no services"], "A", "Ecosystem services.", "Blue infrastructure"],
        ["MEDIUM", "Green corridors mainly improve", ["habitat connectivity", "parking supply", "FAR", "property tax"], "A", "Wildlife movement.", "Green infrastructure"],
        ["MEDIUM", "Green roofs help by", ["retaining stormwater and reducing heat gain", "increasing runoff", "raising surface temperature", "reducing insulation"], "A", "Multiple benefits.", "Green infrastructure"],
        ["HARD", "Closing material loops in the urban ecosystem approach corresponds to", ["circular resource flows", "linear take–make–dispose", "urban sprawl", "zoning"], "A", "Circularity.", "Concepts"],
        ["HARD", "Benefits people obtain from ecosystems are called", ["ecosystem services", "externalities", "public goods only", "amenities"], "A", "Millennium Ecosystem Assessment.", "Concepts"],
      ],
    },
    "Ecological footprint and carrying capacity": {
      lesson: [
        { id: "def", type: "text", heading: "Definitions", body: "The ecological footprint is the biologically productive area (global hectares, gha) needed to supply a population's resources and absorb its wastes, especially CO₂. Biocapacity is the productive area available. Overshoot occurs when footprint exceeds biocapacity. Carrying capacity is the maximum population an area can sustain indefinitely." },
        { id: "f", type: "formula", label: "Number of Earths", expression: "Earths required = footprint per person/biocapacity per person" },
        { id: "ex", type: "example", title: "Overshoot", question: "Footprint 3 gha/person, biocapacity 1.5 gha/person. How many Earths?", steps: ["3/1.5"], answer: "2 Earths (ecological deficit)" },
      ],
      mcqs: [
        ["EASY", "Ecological footprint is measured in", ["global hectares", "tonnes of CO₂ only", "kilowatt-hours", "cubic metres"], "A", "Area unit.", "Units"],
        ["EASY", "Overshoot means", ["footprint exceeds biocapacity", "biocapacity exceeds footprint", "zero emissions", "population decline"], "A", "Deficit.", "Concepts"],
        ["MEDIUM", "With a footprint of 3 gha and biocapacity of 1.5 gha per person, the Earths needed are", ["2", "1.5", "4.5", "0.5"], "A", "3/1.5.", "Computation"],
        ["MEDIUM", "The largest component of most national footprints is usually", ["carbon (energy) footprint", "built-up land", "fishing grounds", "forest products"], "A", "Absorbing CO₂.", "Components"],
        ["HARD", "Carrying capacity is", ["the maximum population an area can sustain indefinitely", "the current population", "the footprint per person", "the built-up area"], "A", "Definition.", "Concepts"],
        ["HARD", "The concept of ecological footprint was developed by", ["Wackernagel and Rees", "Ian McHarg", "Doxiadis", "Ebenezer Howard"], "A", "1990s.", "History"],
      ],
    },
    "Carbon footprint of buildings and cities": {
      lesson: [
        { id: "f", type: "formula", label: "Estimating emissions", expression: "emissions = activity data × emission factor;  e.g. kWh × kg CO₂/kWh" },
        { id: "scope", type: "table", caption: "GHG Protocol scopes", headers: ["Scope", "Covers"], rows: [["Scope 1", "Direct emissions (on-site fuel, vehicles)"], ["Scope 2", "Purchased electricity and heat"], ["Scope 3", "Other indirect: materials, transport, waste, commuting"]] },
        { id: "ex", type: "example", title: "Office electricity", question: "A building uses 10,000 kWh/year; grid factor 0.8 kg CO₂/kWh.", steps: ["10,000 × 0.8 = 8000 kg"], answer: "8 t CO₂ per year (Scope 2)" },
        { id: "bld", type: "callout", variant: "note", body: "Building life-cycle carbon = embodied carbon (materials, construction) + operational carbon (energy in use). Net-zero buildings minimise demand, then supply renewables and offset the remainder." },
      ],
      mcqs: [
        ["EASY", "Emissions from purchased electricity are", ["Scope 2", "Scope 1", "Scope 3", "not counted"], "A", "GHG Protocol.", "Scopes"],
        ["EASY", "Carbon footprint is usually expressed in", ["tonnes of CO₂-equivalent", "hectares", "kWh", "litres"], "A", "Includes other GHGs.", "Units"],
        ["MEDIUM", "10,000 kWh at 0.8 kg CO₂/kWh emits", ["8 t CO₂", "80 t CO₂", "0.8 t CO₂", "12.5 t CO₂"], "A", "8000 kg.", "Computation"],
        ["MEDIUM", "Emissions from producing cement used in a building are", ["embodied carbon", "operational carbon", "Scope 2", "avoided emissions"], "A", "Materials.", "Embodied"],
        ["HARD", "Employee commuting emissions fall under", ["Scope 3", "Scope 1", "Scope 2", "no scope"], "A", "Value chain.", "Scopes"],
        ["HARD", "The usual hierarchy for net-zero buildings is", ["reduce demand, supply renewables, then offset", "offset first", "add renewables only", "ignore embodied carbon"], "A", "Efficiency first.", "Net zero"],
      ],
    },
    "Sustainable site planning": {
      lesson: [
        { id: "pr", type: "text", heading: "Principles", body: "Analyse topography, soil, hydrology, vegetation, climate and context before planning. Orient buildings for solar access and prevailing breezes; follow contours to minimise cut and fill; preserve topsoil, mature trees and natural drainage; cluster development to protect open space; limit impervious surfaces and manage stormwater on site; and provide pedestrian-friendly access." },
        { id: "ra", type: "table", caption: "Rating-system site credits (GRIHA, IGBC, LEED)", headers: ["Credit", "Intent"], rows: [["Site selection", "Avoid sensitive land, use previously developed sites"], ["Topsoil preservation", "Protect fertile soil during construction"], ["Reduced hardscape", "Lower runoff and heat island"], ["Rainwater management", "Recharge and reuse"], ["Tree preservation", "Retain existing trees, compensatory planting"]] },
      ],
      mcqs: [
        ["EASY", "Building along contours mainly reduces", ["cut and fill", "rainfall", "FAR", "sunlight"], "A", "Earthwork.", "Principles"],
        ["EASY", "Preserving topsoil during construction protects", ["fertile soil for landscaping", "groundwater depth", "air quality only", "building height"], "A", "Rating credit.", "Credits"],
        ["MEDIUM", "Clustering buildings on a site helps to", ["preserve larger contiguous open spaces", "increase runoff", "raise land cost", "eliminate services"], "A", "Compact footprint.", "Principles"],
        ["MEDIUM", "Reducing impervious hardscape primarily lowers", ["stormwater runoff and heat-island effect", "construction speed", "FAR", "solar gain on roofs"], "A", "Permeable surfaces.", "Credits"],
        ["HARD", "In hot-humid climates, buildings should be oriented to", ["capture prevailing breezes", "block all wind", "face west", "maximise thermal mass"], "A", "Ventilation.", "Orientation"],
        ["HARD", "Selecting previously developed land rather than greenfield is called", ["brownfield or infill development", "sprawl", "greenbelt development", "leapfrogging"], "A", "Land conservation.", "Site selection"],
      ],
    },
    "Contour and slope analysis": {
      lesson: [
        { id: "c", type: "text", heading: "Contours", body: "Contours join points of equal elevation; the contour interval is the vertical spacing. Closely spaced contours indicate steep slopes, widely spaced gentle slopes. V-shaped contours point upstream in valleys and downhill on ridges. Contours never cross (except overhangs) and close on themselves." },
        { id: "f", type: "formula", label: "Slope", expression: "gradient = vertical interval/horizontal distance;  slope % = 100 × rise/run;  angle = tan⁻¹(rise/run)" },
        { id: "use", type: "table", caption: "Slope suitability (typical)", headers: ["Slope", "Suitability"], rows: [["0–5%", "Most uses, roads, playing fields"], ["5–15%", "Residential with care, terracing"], ["15–25%", "Limited development, stepped buildings"], ["> 25%", "Avoid building; conserve"]] },
      ],
      mcqs: [
        ["EASY", "Closely spaced contours indicate", ["a steep slope", "a gentle slope", "flat land", "a lake"], "A", "Rapid elevation change.", "Contours"],
        ["EASY", "The vertical distance between successive contours is the", ["contour interval", "horizontal equivalent", "gradient", "datum"], "A", "Definition.", "Contours"],
        ["MEDIUM", "Contours at 2 m interval spaced 20 m apart give a slope of", ["10%", "20%", "1%", "5%"], "A", "2/20.", "Slope"],
        ["MEDIUM", "In a valley, V-shaped contours point", ["upstream (uphill)", "downstream", "north", "randomly"], "A", "Rule of Vs.", "Contours"],
        ["HARD", "A slope of 100% corresponds to an angle of", ["45°", "90°", "30°", "60°"], "A", "tan 45° = 1.", "Slope"],
        ["HARD", "Slopes steeper than about 25% are generally", ["avoided for building and conserved", "ideal for playgrounds", "best for roads", "used for parking"], "A", "Erosion risk.", "Suitability"],
      ],
    },
    "Landscape planning and design": {
      lesson: [
        { id: "proc", type: "text", heading: "Process", body: "Landscape design proceeds from site inventory and analysis (climate, soils, hydrology, vegetation, views) through programme and concept to master plan and detailed design. Elements: landform, water, vegetation, paving and structures. Hardscape includes paths, walls and furniture; softscape is planting and turf." },
        { id: "pr", type: "table", caption: "Design principles", headers: ["Principle", "Application"], rows: [["Unity", "Consistent theme and materials"], ["Scale and proportion", "Relating spaces to people and buildings"], ["Sequence", "Movement through spaces and views (vistas, focal points)"], ["Enclosure", "Defining rooms with planting, walls and landform"], ["Native planting", "Lower water and maintenance; supports biodiversity"]] },
      ],
      mcqs: [
        ["EASY", "Paving, walls and benches are part of the", ["hardscape", "softscape", "groundcover", "canopy"], "A", "Built elements.", "Elements"],
        ["EASY", "Trees, shrubs and lawns form the", ["softscape", "hardscape", "streetscape", "skyline"], "A", "Living elements.", "Elements"],
        ["MEDIUM", "Using native species mainly reduces", ["water and maintenance needs", "biodiversity", "shade", "property value"], "A", "Adapted plants.", "Principles"],
        ["MEDIUM", "A framed long view terminating in a focal point is a", ["vista", "glade", "parterre", "berm"], "A", "Landscape term.", "Principles"],
        ["HARD", "A raised earth mound used to screen or shape space is a", ["berm", "swale", "ha-ha", "pergola"], "A", "Landform.", "Elements"],
        ["HARD", "A sunken fence that keeps livestock out without blocking views is a", ["ha-ha", "berm", "swale", "bosquet"], "A", "English landscape gardens.", "Elements"],
      ],
    },
    "Landscape suitability analysis": {
      lesson: [
        { id: "mc", type: "text", heading: "McHarg's overlay method", body: "Ian McHarg's 'Design with Nature' (1969) mapped natural factors — geology, soils, slope, hydrology, vegetation, wildlife, historic and scenic value — as transparent layers, overlaying them to reveal land intrinsically suited or unsuited to each use. GIS weighted overlay automates this." },
        { id: "f", type: "formula", label: "Weighted overlay", expression: "suitability score S = Σ wᵢ rᵢ, with weights wᵢ summing to 1 and factor ratings rᵢ" },
        { id: "ex", type: "example", title: "Scoring a parcel", question: "Weights: slope 0.5, soil 0.3, access 0.2; ratings 4, 3, 5.", steps: ["S = 0.5×4 + 0.3×3 + 0.2×5", "= 2 + 0.9 + 1"], answer: "3.9" },
      ],
      mcqs: [
        ["EASY", "'Design with Nature' was written by", ["Ian McHarg", "Kevin Lynch", "Ebenezer Howard", "Christopher Alexander"], "A", "1969.", "McHarg"],
        ["EASY", "McHarg's method combines factor maps by", ["overlaying layers", "averaging photos", "random sampling", "traffic modelling"], "A", "Transparency overlays.", "McHarg"],
        ["MEDIUM", "In a weighted overlay, the weights usually sum to", ["1", "0", "the number of factors", "100 per factor"], "A", "Normalised.", "Weighted overlay"],
        ["MEDIUM", "Weights 0.5, 0.3, 0.2 with ratings 4, 3, 5 give a score of", ["3.9", "4", "12", "3.5"], "A", "2 + 0.9 + 1.", "Weighted overlay"],
        ["HARD", "Constraint layers in suitability analysis (e.g. floodplains) are often applied as", ["Boolean masks that exclude land", "weights of 1", "ratings of 5", "buffers that increase scores"], "A", "Exclusion.", "Method"],
        ["HARD", "GIS weighted overlay is the digital successor of", ["McHarg's sieve mapping", "Burgess's concentric zones", "Christaller's hexagons", "Lynch's mental maps"], "A", "Overlay tradition.", "Method"],
      ],
    },
    "Plant characteristics and planting design": {
      lesson: [
        { id: "char", type: "table", caption: "Plant characteristics", headers: ["Attribute", "Design use"], rows: [["Form and habit", "Columnar, spreading, weeping, conical"], ["Size at maturity", "Spacing, scale and clearances"], ["Foliage", "Evergreen (screening, windbreak) or deciduous (seasonal sun)"], ["Texture and colour", "Visual interest and contrast"], ["Root system", "Distance from foundations and services"], ["Water and soil needs", "Xeriscaping, native species"]] },
        { id: "cl", type: "text", heading: "Climatic planting", body: "In India, deciduous trees on the south and west allow winter sun and shade summer walls; evergreen belts on the windward side form windbreaks (protection up to about 10–15 times tree height downwind). Avoid deep-rooted species (e.g. Ficus) close to foundations and pipes. Avenue trees such as neem, gulmohar, Indian rosewood and amaltas are common." },
      ],
      mcqs: [
        ["EASY", "Trees that shed leaves seasonally are", ["deciduous", "evergreen", "coniferous only", "succulent"], "A", "Definition.", "Foliage"],
        ["EASY", "Dense evergreen rows on the windward side act as", ["windbreaks", "sun traps", "water features", "pergolas"], "A", "Shelter belts.", "Climatic planting"],
        ["MEDIUM", "Deciduous trees on the south of a building in North India", ["shade in summer and admit winter sun", "block winter sun", "do nothing", "increase cooling load"], "A", "Seasonal leaves.", "Climatic planting"],
        ["MEDIUM", "Ficus species should not be planted close to buildings mainly because of", ["aggressive roots", "low shade", "short life", "poisonous leaves"], "A", "Foundation damage.", "Roots"],
        ["HARD", "A windbreak effectively reduces wind speed downwind for about", ["10–15 times its height", "1 times its height", "100 times its height", "only at the trunk"], "A", "Shelter zone.", "Windbreaks"],
        ["HARD", "Landscaping with drought-tolerant species to save water is", ["xeriscaping", "hydroponics", "topiary", "espalier"], "A", "Water-wise design.", "Planting"],
      ],
    },
    "Landscape conservation and social forestry": {
      lesson: [
        { id: "con", type: "text", heading: "Conservation", body: "Landscape conservation protects natural and cultural landscapes through protected areas, buffer zones, ecological corridors, restoration of degraded land, watershed management and controls on development in sensitive zones (eco-sensitive zones, coastal regulation zones). Cultural landscapes combine natural and human heritage (UNESCO categories)." },
        { id: "sf", type: "table", caption: "Social forestry (National Commission on Agriculture, 1976)", headers: ["Component", "Description"], rows: [["Farm forestry", "Trees on farmland by farmers"], ["Community forestry", "Plantations on common land for local use"], ["Extension forestry", "Strip plantations along roads, canals and railways"], ["Agroforestry", "Trees integrated with crops or livestock"], ["Recreation forestry", "Urban and peri-urban green belts"]] },
      ],
      mcqs: [
        ["EASY", "Social forestry aims mainly to", ["meet local needs while reducing pressure on natural forests", "clear forests for farming", "export timber only", "build roads"], "A", "Community benefit.", "Social forestry"],
        ["EASY", "Plantations along roads, canals and railways are", ["extension (strip) forestry", "farm forestry", "virgin forests", "sacred groves"], "A", "Linear strips.", "Social forestry"],
        ["MEDIUM", "The term social forestry was introduced in India by the", ["National Commission on Agriculture (1976)", "Forest Act 1927", "Planning Commission 1951", "CRZ notification"], "A", "1976 report.", "History"],
        ["MEDIUM", "Integrating trees with crops is", ["agroforestry", "silviculture only", "monoculture", "afforestation"], "A", "Definition.", "Social forestry"],
        ["HARD", "Buffer zones around protected areas serve to", ["reduce edge effects and human pressure", "increase development", "replace the core zone", "attract industry"], "A", "Transition areas.", "Conservation"],
        ["HARD", "Landscapes combining natural features and human activity recognised by UNESCO are", ["cultural landscapes", "biosphere cores", "national parks", "wetlands only"], "A", "World Heritage category.", "Conservation"],
      ],
    },
    "Historical gardens": {
      lesson: [
        { id: "tab", type: "table", caption: "Garden traditions", headers: ["Tradition", "Features and examples"], rows: [["Persian / Mughal", "Charbagh: four parts divided by water channels, axial symmetry, terraces — Humayun's Tomb, Taj Mahal, Shalimar Bagh, Nishat Bagh"], ["Italian Renaissance", "Terraced hillside villas, axes, fountains — Villa d'Este, Villa Lante"], ["French formal", "Grand axes, parterres, canals, vistas — Versailles and Vaux-le-Vicomte (Le Nôtre)"], ["English landscape", "Naturalistic lawns, lakes, clumps, ha-ha — Stourhead; Capability Brown"], ["Japanese", "Symbolic, borrowed scenery (shakkei), dry Zen gardens — Ryōan-ji, Katsura"], ["Chinese", "Rocks, water, pavilions, framed views — Suzhou gardens"]] },
      ],
      mcqs: [
        ["EASY", "The Mughal garden divided into four parts by water channels is the", ["charbagh", "parterre", "karesansui", "ha-ha"], "A", "Four gardens.", "Mughal"],
        ["EASY", "Versailles gardens were designed by", ["André Le Nôtre", "Capability Brown", "Frederick Law Olmsted", "Humphry Repton"], "A", "French formal.", "French"],
        ["MEDIUM", "Ryōan-ji is an example of a", ["Japanese dry (Zen) garden", "Mughal charbagh", "English landscape park", "Italian villa garden"], "A", "Raked gravel and rocks.", "Japanese"],
        ["MEDIUM", "Naturalistic parks with lakes and rolling lawns characterise the", ["English landscape garden", "French formal garden", "Mughal garden", "Islamic courtyard"], "A", "18th century.", "English"],
        ["HARD", "Incorporating distant hills into a garden composition is called", ["shakkei (borrowed scenery)", "parterre", "bosquet", "charbagh"], "A", "Japanese technique.", "Japanese"],
        ["HARD", "Terraced Mughal gardens on a hillside in Srinagar include", ["Nishat Bagh", "Lodhi Garden", "Lalbagh", "Brindavan Gardens"], "A", "Dal Lake.", "Mughal"],
      ],
    },
  },
};
