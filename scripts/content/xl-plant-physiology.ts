// XL · Botany: Plant Development, Plant Physiology and Biochemistry, and Genetics and Genomics topics: lessons and
// practice MCQs (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const XL_PLANT_PHYSIOLOGY: Record<string, Record<string, TopicContent>> = {
  "Plant Development; Cell and Tissue Morphogenesis": {
    "Angiosperm life cycle and gametophyte development": {
      lesson: [
        { id: "txt", type: "text", heading: "Alternation of generations", body: "Angiosperms alternate between a dominant diploid sporophyte and highly reduced haploid gametophytes. Male gametophyte: in the anther, microspore mother cells undergo meiosis (microsporogenesis) to give tetrads of microspores; each forms a pollen grain by mitosis into a vegetative (tube) cell and generative cell, which divides into two sperm cells (2- or 3-celled pollen). Anther wall layers: epidermis, endothecium, middle layers and tapetum (nourishes pollen; forms sporopollenin exine with Ubisch bodies). Female gametophyte: in the ovule, a megaspore mother cell undergoes meiosis; typically one functional megaspore (monosporic) undergoes three mitoses to form the 7-celled, 8-nucleate Polygonum-type embryo sac: egg apparatus (egg + 2 synergids with filiform apparatus), central cell with two polar nuclei, and three antipodals." },
      ],
      mcqs: [
        ["EASY", "The dominant generation in angiosperms is the", ["sporophyte", "gametophyte", "protonema", "prothallus"], "A", "Diploid.", "Life cycle"],
        ["EASY", "The Polygonum-type embryo sac is", ["7-celled and 8-nucleate", "8-celled and 8-nucleate", "4-celled", "16-nucleate"], "A", "Typical.", "Female gametophyte"],
        ["MEDIUM", "The anther wall layer that nourishes developing pollen is the", ["tapetum", "endothecium", "epidermis", "middle layer"], "A", "Nutritive.", "Male gametophyte"],
        ["MEDIUM", "The tough outer pollen wall is made of", ["sporopollenin", "cellulose", "lignin", "suberin"], "A", "Exine.", "Male gametophyte"],
        ["HARD", "The filiform apparatus is found in", ["synergids", "antipodals", "egg cell", "central cell"], "A", "Guides pollen tube.", "Female gametophyte"],
        ["HARD", "In the Polygonum-type embryo sac, the functional megaspore undergoes how many mitotic divisions?", ["three", "one", "two", "four"], "A", "1 → 8 nuclei.", "Female gametophyte"],
      ],
    },
    "Cell fate, tissue patterning and stomatal spacing": {
      lesson: [
        { id: "txt", type: "text", heading: "Patterning", body: "Plant cells cannot migrate, so position (rather than lineage) largely determines fate, through cell-to-cell signalling. Root epidermis of Arabidopsis: cells over the junction of two cortical cells (H position) become hair cells; others become non-hair cells, controlled by WEREWOLF, GLABRA2, CAPRICE. Trichome spacing uses lateral inhibition: GL1–GL3–TTG1 activator complex promotes trichome fate while TRY and CPC proteins move to neighbours and inhibit it. Stomatal patterning follows the 'one-cell spacing rule': SPEECHLESS, MUTE and FAMA drive successive stomatal lineage steps; secreted EPIDERMAL PATTERNING FACTOR peptides (EPF1, EPF2) acting through TOO MANY MOUTHS and ERECTA-family receptors prevent stomata forming adjacent to each other; stomagen promotes density." },
      ],
      mcqs: [
        ["EASY", "Plant cell fate is determined mainly by", ["position and cell–cell signalling", "cell migration", "lineage alone", "random chance"], "A", "No migration.", "Concepts"],
        ["EASY", "Stomatal spacing follows the", ["one-cell spacing rule", "two-cell rule", "no rule", "random distribution"], "A", "Patterning.", "Stomata"],
        ["MEDIUM", "Trichome spacing in Arabidopsis is achieved by", ["lateral inhibition by TRY and CPC", "cell death", "auxin gradients only", "light"], "A", "Activator–inhibitor.", "Trichomes"],
        ["MEDIUM", "The transcription factor initiating the stomatal lineage is", ["SPEECHLESS", "FAMA", "GLABRA2", "LEAFY"], "A", "Lineage.", "Stomata"],
        ["HARD", "EPF1 and EPF2 peptides limit stomatal formation via receptors including", ["TOO MANY MOUTHS and ERECTA family", "BRI1", "TIR1", "CRE1"], "A", "Signalling.", "Stomata"],
        ["HARD", "In Arabidopsis root epidermis, hair cells form over", ["the junction of two cortical cells", "a single cortical cell", "the endodermis", "the pericycle"], "A", "H position.", "Root epidermis"],
      ],
    },
    "Embryogenesis and apical meristems": {
      lesson: [
        { id: "emb", type: "text", heading: "Embryogenesis", body: "After fertilisation the zygote divides asymmetrically into a small apical cell (forms most of the embryo) and a larger basal cell (forms the suspensor and hypophysis, which contributes to the root meristem). Dicot stages: globular → heart → torpedo → mature embryo (cotyledons, shoot apex, hypocotyl, radicle). Auxin transport (PIN proteins) establishes the apical–basal axis." },
        { id: "sam", type: "text", heading: "Apical meristems", body: "Shoot apical meristem (SAM): central zone of stem cells, peripheral zone (organ initiation) and rib zone; layers L1, L2, L3. WUSCHEL (organising centre) maintains stem cells, while CLAVATA3 peptide signals through CLV1 to repress WUS — a negative feedback loop. SHOOTMERISTEMLESS keeps cells undifferentiated. Root apical meristem: quiescent centre surrounded by initials; maintained by PLETHORA, SCARECROW and SHORT-ROOT, with WOX5 in the quiescent centre and CLE40 signalling; phyllotaxis arises from auxin maxima." },
      ],
      mcqs: [
        ["EASY", "The first division of the zygote produces", ["an apical and a basal cell", "two identical cells", "four cells", "an endosperm cell"], "A", "Asymmetric.", "Embryogenesis"],
        ["EASY", "The stage following the globular embryo in dicots is the", ["heart stage", "torpedo stage", "mature stage", "zygote"], "A", "Sequence.", "Embryogenesis"],
        ["MEDIUM", "Stem cells in the shoot apical meristem are maintained by", ["WUSCHEL", "AGAMOUS", "LEAFY", "PHYB"], "A", "Organising centre.", "SAM"],
        ["MEDIUM", "CLAVATA3 acts to", ["repress WUSCHEL expression", "activate WUSCHEL", "promote flowering", "form roots"], "A", "Feedback.", "SAM"],
        ["HARD", "The suspensor derives from the", ["basal cell", "apical cell", "endosperm", "integuments"], "A", "Basal lineage.", "Embryogenesis"],
        ["HARD", "Root stem cell niche maintenance requires", ["PLETHORA, SCARECROW and SHORT-ROOT", "CONSTANS and FT", "phytochrome only", "ABA"], "A", "Root regulators.", "RAM"],
      ],
    },
    "Photoperiodism and vernalisation": {
      lesson: [
        { id: "pp", type: "text", heading: "Photoperiodism", body: "Garner and Allard (1920) found flowering depends on day length. Short-day plants (actually long-night: Xanthium, soybean, chrysanthemum) flower when nights exceed a critical length; a night break with red light prevents flowering (reversed by far-red). Long-day plants (wheat, spinach, Arabidopsis) flower when nights are shorter than critical; day-neutral plants (tomato) are unaffected. Leaves perceive photoperiod; the signal 'florigen' is FLOWERING LOCUS T (FT) protein, induced by CONSTANS under long days in Arabidopsis, moving through phloem to the shoot apex where it interacts with FD to activate floral meristem genes (AP1, LEAFY). The circadian clock and phytochromes/cryptochromes measure day length (external coincidence model)." },
        { id: "vn", type: "text", heading: "Vernalisation", body: "Prolonged cold promotes flowering in winter annuals and biennials (winter wheat, Arabidopsis winter accessions). In Arabidopsis, FLC (a floral repressor) is high before cold; FRIGIDA upregulates it; cold induces epigenetic silencing of FLC (Polycomb, H3K27me3; VIN3, COOLAIR), which is mitotically stable but reset in the next generation. Gibberellins can substitute for cold in some plants." },
      ],
      mcqs: [
        ["EASY", "Short-day plants actually respond to", ["night length", "day temperature", "soil moisture", "light intensity"], "A", "Long nights.", "Photoperiodism"],
        ["EASY", "Vernalisation means promotion of flowering by", ["prolonged cold", "long days", "drought", "high temperature"], "A", "Definition.", "Vernalisation"],
        ["MEDIUM", "Florigen in Arabidopsis is the protein", ["FT", "FLC", "CO", "LFY"], "A", "Mobile signal.", "Photoperiodism"],
        ["MEDIUM", "In short-day plants, a red-light night break", ["prevents flowering", "promotes flowering", "has no effect", "kills the plant"], "A", "Phytochrome.", "Photoperiodism"],
        ["HARD", "Vernalisation in Arabidopsis epigenetically silences", ["FLC", "FT", "CONSTANS", "LEAFY"], "A", "Repressor.", "Vernalisation"],
        ["HARD", "Photoperiod is perceived mainly by the", ["leaves", "roots", "shoot apex only", "flowers"], "A", "Grafting experiments.", "Photoperiodism"],
      ],
    },
    "ABC model, double fertilisation and seed development": {
      lesson: [
        { id: "abc", type: "text", heading: "ABC(E) model", body: "Floral organ identity in four whorls is specified by combinations of homeotic genes (Coen and Meyerowitz): A alone → sepals (APETALA1, APETALA2); A + B → petals (B: APETALA3, PISTILLATA); B + C → stamens; C alone → carpels (AGAMOUS). A and C are mutually antagonistic. E-class SEPALLATA genes are required for all inner organs (quartet model). ag mutants have flowers with repeated sepals and petals; ap3/pi mutants replace petals and stamens with sepals and carpels." },
        { id: "df", type: "text", heading: "Pollination to seed", body: "Pollen germinates on the stigma (compatible), and the tube grows through the style guided by synergid signals (LUREs) to the micropyle. Double fertilisation (Nawaschin 1898): one sperm fuses with the egg (zygote, 2n); the other with the two polar nuclei (triple fusion → primary endosperm nucleus, 3n). Endosperm (nuclear, cellular, helobial) nourishes the embryo; seed coat from integuments; fruit from ovary wall. Self-incompatibility (gametophytic, sporophytic) prevents inbreeding." },
      ],
      mcqs: [
        ["EASY", "Double fertilisation is characteristic of", ["angiosperms", "gymnosperms", "ferns", "mosses"], "A", "Unique.", "Fertilisation"],
        ["EASY", "Triple fusion produces the", ["primary endosperm nucleus", "zygote", "seed coat", "pollen tube"], "A", "3n.", "Fertilisation"],
        ["MEDIUM", "In the ABC model, petals require", ["A and B genes", "B and C genes", "A only", "C only"], "A", "Whorl 2.", "ABC"],
        ["MEDIUM", "An agamous mutant flower lacks", ["stamens and carpels", "sepals", "petals", "all organs"], "A", "C function.", "ABC"],
        ["HARD", "SEPALLATA genes belong to the", ["E class", "A class", "B class", "C class"], "A", "ABCE.", "ABC"],
        ["HARD", "Double fertilisation was discovered by", ["Nawaschin", "Strasburger", "Amici", "Mendel"], "A", "1898.", "Fertilisation"],
      ],
    },
    "Photoreceptors and photomorphogenesis": {
      lesson: [
        { id: "tab", type: "table", caption: "Photoreceptors", headers: ["Photoreceptor", "Light and roles"], rows: [["Phytochromes (phyA–E)", "Red/far-red reversible: Pr (absorbs 660 nm) ⇌ Pfr (730 nm, active); germination, de-etiolation, shade avoidance, flowering; Pfr moves to nucleus and degrades PIF transcription factors"], ["Cryptochromes (cry1, cry2)", "Blue/UV-A, flavin chromophore; de-etiolation, circadian entrainment, flowering"], ["Phototropins (phot1, phot2)", "Blue light, LOV domains; phototropism, chloroplast movement, stomatal opening"], ["UVR8", "UV-B perception"], ["ZTL/FKF1", "Blue-light, clock and flowering"]] },
        { id: "pm", type: "text", heading: "Photomorphogenesis", body: "Dark-grown seedlings are etiolated (skotomorphogenesis: long hypocotyl, apical hook, closed yellow cotyledons). Light triggers de-etiolation: COP1 (E3 ligase that degrades HY5 in darkness) is inactivated, HY5 accumulates and activates light-responsive genes. Low R:FR under canopies triggers shade avoidance. Lettuce seed germination is promoted by red and reversed by far-red (Borthwick and Hendricks). Xylem and phloem differentiation also respond to light and hormones." },
      ],
      mcqs: [
        ["EASY", "Phytochrome exists in two interconvertible forms absorbing", ["red and far-red light", "blue and green light", "UV-B and UV-C", "infrared only"], "A", "Pr/Pfr.", "Phytochrome"],
        ["EASY", "Phototropism is mediated mainly by", ["phototropins", "phytochrome A only", "UVR8", "chlorophyll"], "A", "Blue light.", "Phototropin"],
        ["MEDIUM", "The active form of phytochrome is", ["Pfr", "Pr", "both equally", "neither"], "A", "Far-red absorbing.", "Phytochrome"],
        ["MEDIUM", "Dark-grown seedlings with long hypocotyls and apical hooks are", ["etiolated", "de-etiolated", "vernalised", "senescent"], "A", "Skotomorphogenesis.", "Photomorphogenesis"],
        ["HARD", "In darkness, COP1 promotes degradation of", ["HY5", "PIFs", "phytochrome B", "auxin"], "A", "E3 ligase.", "Photomorphogenesis"],
        ["HARD", "Shade avoidance is triggered by", ["a low red:far-red ratio", "high blue light", "UV-B", "darkness"], "A", "Canopy.", "Phytochrome"],
      ],
    },
    "Hormonal control of plant development": {
      lesson: [
        { id: "tab", type: "table", caption: "Hormones in development", headers: ["Hormone", "Developmental roles"], rows: [["Auxin", "Apical dominance, root initiation, vascular differentiation, phyllotaxis, tropisms, embryo axis"], ["Cytokinin", "Cell division, shoot formation in culture (high cytokinin:auxin), delay of senescence, release of lateral buds, root meristem size"], ["Gibberellins", "Stem elongation, seed germination (α-amylase in aleurone), bolting, fruit growth; DELLA degradation"], ["Brassinosteroids", "Cell elongation, xylem differentiation, photomorphogenesis repression; dwarf mutants (det2, bri1)"]] },
        { id: "int", type: "callout", variant: "note", body: "Hormones interact: Skoog and Miller showed the auxin:cytokinin ratio determines root (high auxin) vs shoot (high cytokinin) regeneration in tobacco callus; GA and ABA act antagonistically in seed dormancy and germination." },
      ],
      mcqs: [
        ["EASY", "Apical dominance is maintained mainly by", ["auxin", "cytokinin", "ethylene", "ABA"], "A", "Shoot tip.", "Auxin"],
        ["EASY", "Bolting of rosette plants is promoted by", ["gibberellins", "ABA", "ethylene", "cytokinin only"], "A", "Elongation.", "Gibberellins"],
        ["MEDIUM", "In tissue culture, a high cytokinin:auxin ratio promotes", ["shoot formation", "root formation", "callus death", "dormancy"], "A", "Skoog and Miller.", "Interaction"],
        ["MEDIUM", "Gibberellins promote cereal seed germination by inducing", ["α-amylase in the aleurone layer", "ABA synthesis", "ethylene", "dormancy"], "A", "Barley.", "Gibberellins"],
        ["HARD", "Arabidopsis det2 and bri1 mutants are dwarfs deficient in", ["brassinosteroid synthesis or signalling", "auxin transport", "gibberellin degradation", "cytokinin oxidase"], "A", "BRs.", "Brassinosteroids"],
        ["HARD", "Delay of leaf senescence is a classic effect of", ["cytokinins", "ethylene", "ABA", "jasmonate"], "A", "Richmond–Lang.", "Cytokinin"],
      ],
    },
  },

  "Plant Physiology and Biochemistry": {
    "Plant water relations and transport": {
      lesson: [
        { id: "f", type: "formula", label: "Water potential", expression: "Ψ = Ψs + Ψp (+ Ψg);  Ψs = −iCRT (R = 0.00831 L MPa mol⁻¹ K⁻¹);  water moves from higher to lower Ψ" },
        { id: "txt", type: "text", heading: "Uptake and transport", body: "Water enters roots via the apoplast (cell walls), symplast (through plasmodesmata) and transmembrane routes (aquaporins); the Casparian strip forces apoplastic water and ions into the symplast at the endodermis, giving selectivity. Ions are taken up actively by transporters driven by the H⁺-ATPase proton gradient. Ascent of sap: cohesion–tension theory (Dixon and Joly) — transpiration pulls a continuous water column under tension; root pressure (guttation) is minor. Transpiration is regulated by stomata; it cools leaves and drives mineral transport. Cavitation (embolism) breaks columns." },
        { id: "ex", type: "example", title: "Water potential", question: "Cell Ψs = −0.8 MPa, Ψp = 0.5 MPa; 0.1 M sucrose at 300 K.", steps: ["Cell Ψ = −0.3 MPa", "Solution Ψs = −0.1 × 0.00831 × 300 ≈ −0.25 MPa"], answer: "Water moves from the solution (−0.25) into the cell (−0.3)" },
      ],
      mcqs: [
        ["EASY", "Water moves from regions of", ["higher to lower water potential", "lower to higher water potential", "equal potential", "lower solute to higher pressure only"], "A", "Gradient.", "Water potential"],
        ["EASY", "The ascent of sap in tall trees is best explained by", ["cohesion–tension theory", "root pressure", "capillarity", "osmosis in leaves only"], "A", "Dixon and Joly.", "Transport"],
        ["MEDIUM", "A cell with Ψs −0.8 MPa and Ψp 0.5 MPa has water potential", ["−0.3 MPa", "−1.3 MPa", "+0.3 MPa", "0 MPa"], "A", "Sum.", "Water potential"],
        ["MEDIUM", "The movement of water through cell walls and intercellular spaces is the", ["apoplastic pathway", "symplastic pathway", "transmembrane pathway only", "phloem pathway"], "A", "Routes.", "Uptake"],
        ["HARD", "The solute potential of 0.1 M sucrose at 300 K is about", ["−0.25 MPa", "−2.5 MPa", "−0.025 MPa", "+0.25 MPa"], "A", "−CRT.", "Water potential"],
        ["HARD", "Water channels in plant membranes are", ["aquaporins", "porins", "connexins", "gap junctions"], "A", "Proteins.", "Uptake"],
      ],
    },
    "Stomatal movements": {
      lesson: [
        { id: "txt", type: "text", heading: "Mechanism", body: "Stomata open when guard cells take up water and swell; radial micellation of cellulose microfibrils makes them bow apart. Blue light (via phototropins) activates the plasma membrane H⁺-ATPase; hyperpolarisation opens inward K⁺ channels; K⁺ enters with Cl⁻ and malate²⁻ (from starch breakdown), and sucrose accumulates later in the day, lowering Ψ and drawing water in. Closure: abscisic acid (drought) acts through PYR/PYL receptors, PP2C inhibition and SnRK2 (OST1) kinase activation, activating anion channels (SLAC1) and outward K⁺ channels, causing ion and water loss; Ca²⁺, ROS and NO are second messengers. High CO₂ closes stomata; low CO₂ and light open them. CAM plants open stomata at night. Older starch–sugar theory (Steward) has been superseded by K⁺ ion theory (Levitt, Fischer)." },
      ],
      mcqs: [
        ["EASY", "Stomata open when guard cells", ["gain water and become turgid", "lose water", "die", "divide"], "A", "Turgor.", "Mechanism"],
        ["EASY", "The ion most important for stomatal opening is", ["K⁺", "Na⁺", "Fe²⁺", "Mg²⁺"], "A", "K⁺ theory.", "Mechanism"],
        ["MEDIUM", "Stomatal closure under drought is triggered by", ["abscisic acid", "gibberellin", "cytokinin", "auxin"], "A", "Stress hormone.", "Closure"],
        ["MEDIUM", "Blue light promotes stomatal opening by activating the", ["plasma membrane H⁺-ATPase", "SLAC1 channel", "PP2C phosphatase", "Na⁺/K⁺ pump"], "A", "Phototropin.", "Opening"],
        ["HARD", "The kinase activated in ABA signalling of guard cells is", ["SnRK2 (OST1)", "PIN1", "TIR1", "CTR1"], "A", "Core pathway.", "Closure"],
        ["HARD", "Malate in guard cells is produced from", ["starch breakdown and PEP carboxylation", "photorespiration", "nitrate", "lipids only"], "A", "Counter-ion.", "Opening"],
      ],
    },
    "Nitrogen metabolism in plants": {
      lesson: [
        { id: "txt", type: "text", heading: "Assimilation", body: "Plants absorb nitrate (NO₃⁻) and ammonium. Nitrate is reduced by nitrate reductase (cytosol; NADH; molybdenum cofactor; induced by nitrate and light) to nitrite, then nitrite reductase (plastid; reduced ferredoxin) to ammonium. Ammonium is assimilated by the GS–GOGAT cycle: glutamine synthetase (glutamate + NH₄⁺ + ATP → glutamine) and glutamate synthase (GOGAT: glutamine + 2-oxoglutarate → 2 glutamate). Transamination distributes amino nitrogen. Biological nitrogen fixation by nitrogenase in rhizobia (legume nodules; leghaemoglobin keeps O₂ low; nod factors), Frankia, cyanobacteria: N₂ + 8H⁺ + 8e⁻ + 16 ATP → 2NH₃ + H₂. Legumes export ureides or amides. Photorespiratory ammonia is re-assimilated." },
      ],
      mcqs: [
        ["EASY", "Nitrate is first reduced to nitrite by", ["nitrate reductase", "nitrite reductase", "nitrogenase", "glutamine synthetase"], "A", "Step 1.", "Assimilation"],
        ["EASY", "Leghaemoglobin in root nodules", ["protects nitrogenase from oxygen", "fixes nitrogen", "absorbs nitrate", "makes nodules green"], "A", "O₂ buffer.", "Fixation"],
        ["MEDIUM", "The main pathway of ammonium assimilation is", ["GS–GOGAT", "urea cycle", "glyoxylate cycle", "Calvin cycle"], "A", "Glutamine.", "Assimilation"],
        ["MEDIUM", "Nitrite reductase in leaves uses electrons from", ["reduced ferredoxin", "NADH", "FADH₂", "ATP"], "A", "Chloroplast.", "Assimilation"],
        ["HARD", "The ATP cost of reducing one N₂ by nitrogenase is", ["16 ATP", "2 ATP", "8 ATP", "32 ATP"], "A", "Stoichiometry.", "Fixation"],
        ["HARD", "Nitrate reductase contains which metal cofactor?", ["molybdenum", "copper", "nickel", "cobalt"], "A", "MoCo.", "Assimilation"],
      ],
    },
    "Light reactions of photosynthesis": {
      lesson: [
        { id: "txt", type: "text", heading: "Z-scheme", body: "Light is captured by antenna pigments (chlorophyll a, b, carotenoids) and funnelled to reaction centres. Photosystem II (P680) oxidises water via the oxygen-evolving complex (Mn₄CaO₅; Kok's S-state cycle), releasing O₂ and H⁺ in the lumen; electrons pass to plastoquinone, cytochrome b₆f (Q cycle pumps protons), plastocyanin, photosystem I (P700), ferredoxin and ferredoxin–NADP⁺ reductase to make NADPH. The proton gradient drives chloroplast ATP synthase (photophosphorylation, Jagendorf's acid-bath experiment). Cyclic electron flow around PSI makes ATP only. Emerson enhancement effect and red drop showed two photosystems. Quantum requirement ≈ 8–10 photons per O₂. Herbicides: DCMU blocks PSII→PQ, paraquat diverts PSI electrons." },
      ],
      mcqs: [
        ["EASY", "Oxygen evolved in photosynthesis comes from", ["water", "CO₂", "glucose", "chlorophyll"], "A", "Ruben and Kamen.", "Light reactions"],
        ["EASY", "The reaction centre of photosystem I is", ["P700", "P680", "P870", "P960"], "A", "Absorption max.", "Photosystems"],
        ["MEDIUM", "Cyclic photophosphorylation produces", ["ATP only", "NADPH only", "ATP, NADPH and O₂", "O₂ only"], "A", "PSI cycle.", "Electron flow"],
        ["MEDIUM", "The Emerson enhancement effect provided evidence for", ["two photosystems", "the Calvin cycle", "C4 photosynthesis", "photorespiration"], "A", "Red drop.", "History"],
        ["HARD", "DCMU inhibits photosynthesis by blocking electron flow from", ["PSII to plastoquinone", "PSI to ferredoxin", "water to PSII", "cytochrome b₆f to plastocyanin"], "A", "Herbicide.", "Inhibitors"],
        ["HARD", "The manganese cluster of the oxygen-evolving complex cycles through", ["five S-states (S₀–S₄)", "two states", "three states", "eight states"], "A", "Kok cycle.", "Light reactions"],
      ],
    },
    "C3, C4 and CAM pathways and photorespiration": {
      lesson: [
        { id: "tab", type: "table", caption: "Carbon fixation strategies", headers: ["Feature", "C3", "C4", "CAM"], rows: [["First product", "3-PGA", "Oxaloacetate (PEPC)", "Oxaloacetate at night"], ["Separation", "None", "Spatial: mesophyll and bundle sheath (Kranz)", "Temporal: night CO₂ uptake, day decarboxylation"], ["Photorespiration", "High", "Very low", "Low"], ["CO₂ compensation point", "High (~50 ppm)", "Low (~5 ppm)", "Variable"], ["Energy per CO₂", "3 ATP + 2 NADPH", "5 ATP + 2 NADPH", "Higher"], ["Examples", "Rice, wheat", "Maize, sugarcane, sorghum", "Pineapple, cacti, Opuntia"]] },
        { id: "pr", type: "text", heading: "Photorespiration", body: "Rubisco also has oxygenase activity: RuBP + O₂ → 3-PGA + 2-phosphoglycolate. Photorespiration (C2 cycle) salvages carbon through chloroplast, peroxisome and mitochondrion, releasing CO₂ and NH₃ and consuming ATP; it increases with temperature and O₂/CO₂ ratio. C4 and CAM concentrate CO₂ around Rubisco to suppress it. The Calvin cycle (carboxylation, reduction, regeneration) fixes CO₂ using ATP and NADPH; Rubisco is light-activated by Rubisco activase and stromal pH/Mg²⁺." },
      ],
      mcqs: [
        ["EASY", "The first stable product of C3 photosynthesis is", ["3-phosphoglycerate", "oxaloacetate", "malate", "pyruvate"], "A", "Calvin.", "C3"],
        ["EASY", "Kranz anatomy is characteristic of", ["C4 plants", "C3 plants", "CAM plants", "algae"], "A", "Bundle sheath.", "C4"],
        ["MEDIUM", "CAM plants take up CO₂ mainly", ["at night", "at noon", "only in winter", "through roots"], "A", "Temporal separation.", "CAM"],
        ["MEDIUM", "Photorespiration results from the", ["oxygenase activity of Rubisco", "carboxylase activity of PEPC", "light reactions", "glycolysis"], "A", "O₂ fixation.", "Photorespiration"],
        ["HARD", "C4 plants require per CO₂ fixed about", ["5 ATP and 2 NADPH", "3 ATP and 2 NADPH", "2 ATP and 3 NADPH", "1 ATP"], "A", "Extra pumping.", "C4"],
        ["HARD", "Photorespiration involves which organelles?", ["chloroplast, peroxisome and mitochondrion", "chloroplast and nucleus", "vacuole and Golgi", "ribosomes only"], "A", "C2 cycle.", "Photorespiration"],
      ],
    },
    "Plant respiration": {
      lesson: [
        { id: "txt", type: "text", heading: "Respiration in plants", body: "Plants respire like other eukaryotes: glycolysis (cytosol and plastid), TCA cycle and electron transport chain in mitochondria. Plant-specific features: alternative oxidase (AOX; cyanide-resistant, passes electrons from ubiquinone to O₂ without proton pumping, generating heat — thermogenic Arum spadix) and external/internal rotenone-insensitive NAD(P)H dehydrogenases; PEP carboxylase and malic enzyme bypasses; pyrophosphate-dependent enzymes. Respiratory quotient RQ = CO₂ released/O₂ consumed: carbohydrates 1.0, fats ~0.7, proteins ~0.8, organic acids > 1 (malic acid 1.33), anaerobic → infinity. Climacteric fruits show a respiratory burst during ripening. Growth vs maintenance respiration." },
      ],
      mcqs: [
        ["EASY", "The respiratory quotient for carbohydrates is", ["1.0", "0.7", "0.5", "1.33"], "A", "Glucose.", "RQ"],
        ["EASY", "Cyanide-resistant respiration in plants is due to", ["alternative oxidase", "cytochrome oxidase", "ATP synthase", "Rubisco"], "A", "AOX.", "Plant features"],
        ["MEDIUM", "The RQ of fats is about", ["0.7", "1.0", "1.33", "infinity"], "A", "More O₂ needed.", "RQ"],
        ["MEDIUM", "Heat production in the Arum spadix uses", ["alternative oxidase", "photorespiration", "fermentation", "Rubisco"], "A", "Thermogenesis.", "Plant features"],
        ["HARD", "Malic acid as respiratory substrate gives an RQ of about", ["1.33", "0.7", "1.0", "0.9"], "A", "Organic acid.", "RQ"],
        ["HARD", "Climacteric fruits such as banana show during ripening a", ["burst of respiration and ethylene", "fall in respiration", "loss of mitochondria", "increase in photosynthesis"], "A", "Climacteric.", "Respiration"],
      ],
    },
    "Abiotic stress responses and abscisic acid": {
      lesson: [
        { id: "txt", type: "text", heading: "Stresses and responses", body: "Drought: ABA accumulation, stomatal closure, osmotic adjustment (proline, glycine betaine, sugars), LEA proteins and dehydrins, root growth. Salinity: osmotic and ionic phases; Na⁺ exclusion by SOS pathway (SOS3–SOS2 kinase activates SOS1 Na⁺/H⁺ antiporter) and vacuolar sequestration (NHX), HKT transporters. Freezing: cold acclimation via CBF/DREB transcription factors, membrane lipid changes, antifreeze proteins. Heat: heat shock proteins (HSFs). Metal toxicity: phytochelatins, metallothioneins, vacuolar compartmentation; hyperaccumulators (Thlaspi). Oxidative stress: ROS scavenging (SOD, ascorbate peroxidase, catalase, glutathione)." },
        { id: "aba", type: "text", heading: "Role of ABA", body: "ABA is synthesised from carotenoids (zeaxanthin → violaxanthin → neoxanthin → xanthoxin; NCED is rate-limiting). Signalling: ABA binds PYR/PYL/RCAR receptors, which inhibit PP2C phosphatases (ABI1), releasing SnRK2 kinases that activate ion channels (stomatal closure) and transcription factors (ABF/AREB binding ABRE elements) for stress genes. ABA also maintains seed dormancy and desiccation tolerance." },
      ],
      mcqs: [
        ["EASY", "The 'stress hormone' of plants is", ["abscisic acid", "gibberellin", "cytokinin", "auxin"], "A", "ABA.", "ABA"],
        ["EASY", "An osmolyte accumulated under drought is", ["proline", "glucose-6-phosphate", "ethylene", "auxin"], "A", "Osmotic adjustment.", "Drought"],
        ["MEDIUM", "The SOS pathway helps plants tolerate", ["salinity", "flooding", "freezing", "heat"], "A", "Na⁺ export.", "Salinity"],
        ["MEDIUM", "ABA is synthesised from", ["carotenoids", "tryptophan", "methionine", "mevalonate-derived gibberellins"], "A", "Xanthoxin.", "ABA"],
        ["HARD", "ABA receptors PYR/PYL inhibit", ["PP2C phosphatases", "SnRK2 kinases", "CTR1", "DELLA proteins"], "A", "Core module.", "ABA"],
        ["HARD", "CBF/DREB transcription factors are central to", ["cold acclimation", "salt exclusion", "metal chelation", "heat shock only"], "A", "Freezing tolerance.", "Freezing"],
      ],
    },
    "Plant secondary metabolites": {
      lesson: [
        { id: "tab", type: "table", caption: "Major classes", headers: ["Class", "Biosynthesis and examples"], rows: [["Terpenoids", "From IPP/DMAPP (mevalonate pathway in cytosol; MEP/DOXP pathway in plastids): monoterpenes (menthol, limonene), sesquiterpenes (artemisinin), diterpenes (taxol, gibberellins), triterpenes, carotenoids, rubber"], ["Alkaloids", "Nitrogenous, from amino acids: morphine and codeine (tyrosine), nicotine (ornithine/aspartate), caffeine (purine), quinine, vinblastine/vincristine (terpenoid indole, Catharanthus)"], ["Phenylpropanoids", "Shikimate pathway → phenylalanine → PAL → cinnamic acid → lignin, coumarins, tannins"], ["Flavonoids", "Chalcone synthase (malonyl-CoA + p-coumaroyl-CoA) → flavones, flavonols, anthocyanins, isoflavonoids"]] },
        { id: "fn", type: "callout", variant: "note", body: "Functions: defence against herbivores and pathogens (phytoalexins), UV protection, pollinator attraction (pigments, scents), allelopathy, signalling (flavonoids in nodulation); many are drugs and industrial products." },
      ],
      mcqs: [
        ["EASY", "Morphine is an example of an", ["alkaloid", "terpenoid", "flavonoid", "lignin"], "A", "Nitrogenous.", "Alkaloids"],
        ["EASY", "Terpenoids are built from", ["isoprene units", "amino acids", "nucleotides", "fatty acids only"], "A", "C5 units.", "Terpenoids"],
        ["MEDIUM", "The entry enzyme of phenylpropanoid metabolism is", ["phenylalanine ammonia-lyase", "chalcone synthase", "HMG-CoA reductase", "Rubisco"], "A", "PAL.", "Phenylpropanoids"],
        ["MEDIUM", "Artemisinin, an antimalarial, is a", ["sesquiterpene lactone", "alkaloid", "flavonoid", "steroid"], "A", "Artemisia.", "Terpenoids"],
        ["HARD", "Plastid isoprenoid synthesis uses the", ["MEP (DOXP) pathway", "mevalonate pathway", "shikimate pathway", "glyoxylate pathway"], "A", "Compartmentation.", "Terpenoids"],
        ["HARD", "The first committed enzyme of flavonoid biosynthesis is", ["chalcone synthase", "PAL", "cinnamate 4-hydroxylase", "isopentenyl transferase"], "A", "Polyketide.", "Flavonoids"],
      ],
    },
    Auxin: {
      lesson: [
        { id: "txt", type: "text", heading: "Auxin", body: "The main natural auxin is indole-3-acetic acid (IAA), synthesised mainly from tryptophan (TAA/YUCCA pathway) in young leaves and shoot tips. Polar auxin transport (basipetal in shoots) via AUX1/LAX influx and PIN efflux carriers (chemiosmotic model) creates gradients. Perception: auxin acts as 'molecular glue' between the TIR1/AFB F-box receptor (SCF E3 ligase) and Aux/IAA repressors, causing their ubiquitination and degradation, freeing ARF transcription factors. Responses: cell elongation (acid growth: H⁺-ATPase activation, expansins), phototropism and gravitropism (Cholodny–Went; statoliths), apical dominance, adventitious and lateral roots, vascular differentiation, parthenocarpy, abscission delay. Synthetic auxins: NAA, IBA (rooting), 2,4-D (dicot herbicide)." },
      ],
      mcqs: [
        ["EASY", "The principal natural auxin is", ["indole-3-acetic acid", "gibberellic acid", "zeatin", "abscisic acid"], "A", "IAA.", "Auxin"],
        ["EASY", "2,4-D is used as a", ["selective herbicide for broad-leaved weeds", "rooting hormone only", "ripening agent", "fungicide"], "A", "Synthetic auxin.", "Applications"],
        ["MEDIUM", "Polar auxin efflux is mediated by", ["PIN proteins", "TIR1", "DELLA", "ETR1"], "A", "Carriers.", "Transport"],
        ["MEDIUM", "The acid growth hypothesis explains auxin-induced", ["cell elongation", "cell division", "flowering", "senescence"], "A", "Wall loosening.", "Responses"],
        ["HARD", "Auxin promotes degradation of Aux/IAA proteins by binding", ["TIR1/AFB F-box receptors", "PYR/PYL", "CRE1", "GID1"], "A", "Molecular glue.", "Signalling"],
        ["HARD", "The main biosynthetic route of IAA proceeds from tryptophan through the", ["TAA–YUCCA pathway", "MEP pathway", "shikimate–PAL pathway", "Yang cycle"], "A", "Indole-3-pyruvate.", "Biosynthesis"],
      ],
    },
    "Cytokinins and gibberellins": {
      lesson: [
        { id: "ck", type: "text", heading: "Cytokinins", body: "Adenine derivatives (zeatin, kinetin — discovered by Miller and Skoog from autoclaved DNA; synthetic BAP). Synthesised by isopentenyl transferase (IPT) mainly in roots; degraded by cytokinin oxidase. Signalling via a two-component phosphorelay: histidine kinase receptors (AHK/CRE1) → AHP → type-B ARR transcription factors (type-A ARRs are negative feedback). Effects: cell division with auxin, shoot formation, delay of senescence, lateral bud growth, nutrient mobilisation. Agrobacterium ipt gene causes crown gall overgrowth." },
        { id: "ga", type: "text", heading: "Gibberellins", body: "Diterpenoid acids (GA₁, GA₄ active; GA₃ from Gibberella fujikuroi — 'foolish seedling' disease of rice, Kurosawa). Synthesis from GGPP via ent-kaurene (inhibited by paclobutrazol). Signalling: GA binds GID1 receptor, promoting interaction with DELLA repressors and their SCF^SLY1/GID2-mediated degradation. Effects: stem elongation, germination (α-amylase), bolting, fruit set (seedless grapes), sex expression. Green Revolution semi-dwarf wheat (Rht) and rice (sd1) alleles affect DELLA and GA biosynthesis respectively." },
      ],
      mcqs: [
        ["EASY", "Kinetin is a", ["cytokinin", "gibberellin", "auxin", "brassinosteroid"], "A", "Adenine derivative.", "Cytokinins"],
        ["EASY", "The 'foolish seedling' disease of rice led to the discovery of", ["gibberellins", "auxins", "cytokinins", "ethylene"], "A", "Gibberella.", "Gibberellins"],
        ["MEDIUM", "Cytokinin signalling uses a", ["two-component phosphorelay", "cAMP cascade", "nuclear receptor", "ion channel"], "A", "AHK–AHP–ARR.", "Cytokinins"],
        ["MEDIUM", "Gibberellins act by promoting degradation of", ["DELLA proteins", "Aux/IAA proteins", "PP2C", "EIN3"], "A", "Derepression.", "Gibberellins"],
        ["HARD", "The Green Revolution semi-dwarf wheat Rht alleles encode", ["mutant DELLA proteins insensitive to GA", "GA oxidases", "auxin carriers", "cytokinin oxidases"], "A", "Rht-B1b.", "Gibberellins"],
        ["HARD", "Cytokinins are synthesised by", ["isopentenyl transferase", "NCED", "ACC synthase", "YUCCA"], "A", "IPT.", "Cytokinins"],
      ],
    },
    "Ethylene, brassinosteroids and strigolactones": {
      lesson: [
        { id: "eth", type: "text", heading: "Ethylene", body: "Gaseous hormone from methionine via SAM → ACC (ACC synthase, rate-limiting) → ethylene (ACC oxidase); Yang cycle recycles methionine. Receptors (ETR1 family, copper cofactor, ER membrane) activate CTR1 kinase in the absence of ethylene; ethylene binding inactivates CTR1, allowing EIN2 cleavage and EIN3/EIL1 transcription. Effects: fruit ripening (climacteric), triple response of etiolated seedlings, abscission, senescence, flooding responses (aerenchyma), epinasty. Inhibitors: 1-MCP, silver ions, AVG; ethephon releases ethylene." },
        { id: "br", type: "text", heading: "Brassinosteroids and strigolactones", body: "Brassinosteroids (brassinolide) are plant steroids perceived at the cell surface by BRI1 receptor kinase with BAK1, inhibiting BIN2 kinase and activating BZR1/BES1 transcription factors; promote elongation, xylem differentiation, pollen tube growth. Strigolactones are carotenoid-derived (D27, CCD7, CCD8); perceived by D14 α/β hydrolase with MAX2/D3 F-box degrading D53/SMXL repressors; inhibit shoot branching, stimulate germination of parasitic Striga and Orobanche, and promote arbuscular mycorrhizal hyphal branching." },
      ],
      mcqs: [
        ["EASY", "Fruit ripening is promoted by", ["ethylene", "cytokinin", "gibberellin", "auxin only"], "A", "Ripening hormone.", "Ethylene"],
        ["EASY", "Strigolactones inhibit", ["shoot branching", "root growth entirely", "flowering", "germination of all seeds"], "A", "Branching hormone.", "Strigolactones"],
        ["MEDIUM", "The immediate precursor of ethylene is", ["ACC", "SAM", "methionine", "tryptophan"], "A", "ACC oxidase.", "Ethylene"],
        ["MEDIUM", "Brassinosteroids are perceived by the receptor", ["BRI1", "TIR1", "ETR1", "GID1"], "A", "Receptor kinase.", "Brassinosteroids"],
        ["HARD", "In the absence of ethylene, receptors keep active the negative regulator", ["CTR1", "EIN2", "EIN3", "ACS"], "A", "Inverse agonist.", "Ethylene"],
        ["HARD", "Strigolactones also act as germination stimulants for", ["parasitic plants such as Striga", "all crops", "mosses only", "fungi only"], "A", "Rhizosphere.", "Strigolactones"],
      ],
    },
    "Salicylic acid, jasmonates and peptide hormones": {
      lesson: [
        { id: "txt", type: "text", heading: "Defence-related hormones", body: "Salicylic acid (SA), made mainly via isochorismate synthase (ICS1) in plastids and partly via PAL, mediates defence against biotrophic pathogens and systemic acquired resistance: SA changes the redox state, monomerising NPR1, which enters the nucleus and activates PR genes with TGA factors. Methyl salicylate is a mobile signal; SA also causes thermogenesis. Jasmonates (jasmonic acid, active JA-Ile) are oxylipins from linolenic acid (13-LOX, AOS, AOC; OPDA); JA-Ile binds COI1 F-box with JAZ repressors, degrading JAZ and freeing MYC2; JA mediates defence against herbivores and necrotrophs (proteinase inhibitors, wound response), and pollen development. SA and JA pathways are often antagonistic. Peptide hormones: systemin (tomato wound signal), CLAVATA3, EPFs, RALF, phytosulfokine, PSK; perceived by receptor-like kinases." },
      ],
      mcqs: [
        ["EASY", "Systemic acquired resistance is mediated by", ["salicylic acid", "jasmonic acid only", "gibberellin", "cytokinin"], "A", "SAR.", "Salicylic acid"],
        ["EASY", "Jasmonates are synthesised from", ["linolenic acid", "tryptophan", "carotenoids", "methionine"], "A", "Oxylipins.", "Jasmonates"],
        ["MEDIUM", "The receptor for JA-Ile is", ["COI1 with JAZ", "NPR1", "BRI1", "GID1"], "A", "Co-receptor.", "Jasmonates"],
        ["MEDIUM", "Systemin is a peptide hormone that signals", ["wounding in tomato", "flowering in Arabidopsis", "ripening in banana", "germination in rice"], "A", "First peptide hormone.", "Peptides"],
        ["HARD", "NPR1 activation by SA involves", ["reduction of oligomers to monomers that enter the nucleus", "phosphorylation by CTR1", "degradation by TIR1", "binding to ETR1"], "A", "Redox switch.", "Salicylic acid"],
        ["HARD", "SA and JA defence pathways are generally", ["mutually antagonistic", "identical", "independent of each other always", "activated only together"], "A", "Crosstalk.", "Crosstalk"],
      ],
    },
    "Hormone–receptor–repressor signalling": {
      lesson: [
        { id: "txt", type: "text", heading: "A common logic", body: "Several plant hormone pathways share a derepression mechanism: in the absence of hormone, transcriptional repressors block responses; hormone binding promotes the repressor's interaction with an F-box protein of an SCF E3 ubiquitin ligase, leading to polyubiquitination and 26S proteasome degradation, releasing transcription factors. Examples: auxin (TIR1/AFB–Aux/IAA–ARF), gibberellin (GID1 + SLY1/GID2–DELLA–PIFs), jasmonate (COI1–JAZ–MYC2), strigolactone and karrikin (D14/KAI2 + MAX2–SMXL/D53). Other pathways use phosphatase or kinase switches: ABA (PYR/PYL inhibit PP2C, releasing SnRK2), brassinosteroid (BRI1 inhibits BIN2), ethylene (receptors keep CTR1 active; hormone inactivates it), cytokinin phosphorelay." },
      ],
      mcqs: [
        ["EASY", "Many plant hormones act by triggering degradation of", ["transcriptional repressors", "receptors only", "DNA", "ribosomes"], "A", "Derepression.", "Logic"],
        ["EASY", "Proteins tagged by ubiquitin are degraded by the", ["26S proteasome", "lysosome only", "ribosome", "nucleolus"], "A", "UPS.", "Logic"],
        ["MEDIUM", "In GA signalling, the repressor degraded is", ["DELLA", "Aux/IAA", "JAZ", "PP2C"], "A", "Example.", "Examples"],
        ["MEDIUM", "In jasmonate signalling, the repressor degraded is", ["JAZ", "DELLA", "EIN3", "BIN2"], "A", "Example.", "Examples"],
        ["HARD", "Which hormone pathway relies on inhibition of PP2C phosphatases rather than repressor degradation?", ["abscisic acid", "auxin", "gibberellin", "jasmonate"], "A", "PYR/PYL.", "Other switches"],
        ["HARD", "The F-box protein shared by strigolactone and karrikin signalling is", ["MAX2", "TIR1", "COI1", "SLY1"], "A", "D3 in rice.", "Examples"],
      ],
    },
    "Senescence and programmed cell death": {
      lesson: [
        { id: "txt", type: "text", heading: "Senescence", body: "Leaf senescence is an active, genetically programmed process of nutrient remobilisation: chlorophyll degradation (stay-green SGR, pheophorbide a oxygenase), protein breakdown by proteases and autophagy, export of nitrogen and phosphorus to developing organs; regulated by age, ethylene, ABA, JA, SA (promoting) and cytokinins (delaying), NAC transcription factors (ORE1) and senescence-associated genes (SAGs). Monocarpic plants senesce entirely after reproduction." },
        { id: "pcd", type: "text", heading: "Programmed cell death", body: "Developmental PCD: xylem tracheary element differentiation, tapetum degeneration, suspensor elimination, aerenchyma formation, aleurone cells after germination. Defence PCD: the hypersensitive response restricts biotrophic pathogens at infection sites (ROS burst, SA). Plants lack classical caspases but have caspase-like activities (metacaspases, vacuolar processing enzyme); vacuolar rupture is a common execution step." },
      ],
      mcqs: [
        ["EASY", "Leaf senescence is delayed by", ["cytokinins", "ethylene", "abscisic acid", "jasmonic acid"], "A", "Anti-senescence.", "Senescence"],
        ["EASY", "Xylem vessel formation involves", ["programmed cell death", "cell fusion only", "mitosis", "necrosis by pathogens"], "A", "Dead at maturity.", "PCD"],
        ["MEDIUM", "The hypersensitive response restricts pathogens by", ["localised programmed cell death", "growing faster", "closing all stomata", "producing gibberellins"], "A", "Defence PCD.", "PCD"],
        ["MEDIUM", "Senescence is primarily a process of", ["nutrient remobilisation", "random decay", "cell division", "photosynthetic increase"], "A", "Programmed.", "Senescence"],
        ["HARD", "Stay-green mutants are defective in", ["chlorophyll degradation", "auxin transport", "flowering", "photosynthesis"], "A", "SGR.", "Senescence"],
        ["HARD", "Plant caspase-like proteases involved in PCD include", ["metacaspases and vacuolar processing enzyme", "trypsin and chymotrypsin", "caspase-3 identical to animals", "Rubisco"], "A", "Plant-specific.", "PCD"],
      ],
    },
  },

  "Genetics and Genomics": {
    "Eukaryotic genome organisation and evolution": {
      lesson: [
        { id: "txt", type: "text", heading: "Genome structure", body: "Eukaryotic nuclear genomes are packaged into chromatin (nucleosomes, 30 nm fibres, loops, territories) on linear chromosomes with centromeres, telomeres and replication origins. They contain genes with introns, regulatory elements, much non-coding DNA, repetitive DNA (satellites, tandem repeats, transposable elements — retrotransposons make up most of the maize genome) and organellar genomes. The C-value paradox: genome size does not correlate with complexity (Paris japonica ~150 Gb; Arabidopsis ~135 Mb). Genome evolution: whole-genome duplications (polyploidy; most angiosperms are palaeopolyploid), segmental and tandem duplications, gene family expansion, neofunctionalisation and subfunctionalisation, transposon activity, chromosomal rearrangements and endosymbiotic gene transfer from organelles." },
      ],
      mcqs: [
        ["EASY", "The lack of correlation between genome size and organismal complexity is the", ["C-value paradox", "Hardy–Weinberg principle", "central dogma", "Chargaff rule"], "A", "Concept.", "Genome size"],
        ["EASY", "The basic unit of chromatin is the", ["nucleosome", "ribosome", "centromere", "plasmid"], "A", "Histone octamer.", "Chromatin"],
        ["MEDIUM", "Most of the maize genome consists of", ["retrotransposons", "protein-coding genes", "chloroplast DNA", "telomeres"], "A", "Repeats.", "Repeats"],
        ["MEDIUM", "Whole-genome duplication followed by diploidisation is common in", ["angiosperms", "bacteria", "viruses", "mitochondria"], "A", "Palaeopolyploidy.", "Evolution"],
        ["HARD", "A duplicated gene acquiring a new function is", ["neofunctionalisation", "subfunctionalisation", "pseudogenisation", "gene conversion"], "A", "Fates.", "Evolution"],
        ["HARD", "Transfer of genes from chloroplasts and mitochondria to the nucleus is", ["endosymbiotic gene transfer", "horizontal transposition between plants", "conjugation", "transduction"], "A", "Organelle evolution.", "Evolution"],
      ],
    },
    "Chromosomal aberrations": {
      lesson: [
        { id: "num", type: "text", heading: "Numerical", body: "Euploidy: changes in whole sets — monoploid (x), autopolyploidy (same genome, e.g. triploid banana, seedless watermelon; induced by colchicine) and allopolyploidy (different genomes combined: bread wheat AABBDD hexaploid, Brassica napus AACC — Triangle of U; Raphanobrassica). Aneuploidy: loss or gain of individual chromosomes — monosomy (2n − 1), nullisomy (2n − 2), trisomy (2n + 1; Datura trisomics, Down syndrome), tetrasomy, caused by non-disjunction." },
        { id: "str", type: "table", caption: "Structural aberrations", headers: ["Type", "Consequence"], rows: [["Deletion", "Loss of a segment; pseudodominance; deletion loops in pairing"], ["Duplication", "Extra segment; Bar eye in Drosophila; gene evolution"], ["Inversion (paracentric/pericentric)", "Inversion loop; suppresses recombinants (crossover products unbalanced; dicentric bridges in paracentric)"], ["Translocation (reciprocal)", "Cross-shaped pairing, semi-sterility; ring/chain in Oenothera; Robertsonian fusions; Philadelphia chromosome"]] },
      ],
      mcqs: [
        ["EASY", "Bread wheat is a", ["hexaploid", "diploid", "triploid", "tetraploid"], "A", "AABBDD.", "Euploidy"],
        ["EASY", "A trisomic individual has chromosome number", ["2n + 1", "2n − 1", "3n", "2n + 2"], "A", "Aneuploidy.", "Aneuploidy"],
        ["MEDIUM", "Colchicine induces polyploidy by", ["inhibiting spindle formation", "breaking chromosomes", "promoting crossing over", "removing centromeres"], "A", "Microtubules.", "Euploidy"],
        ["MEDIUM", "Bar eye in Drosophila results from a", ["duplication", "deletion", "inversion", "translocation"], "A", "Tandem.", "Structural"],
        ["HARD", "Heterozygotes for reciprocal translocations often show", ["semi-sterility", "complete fertility always", "polyploidy", "no meiotic change"], "A", "Unbalanced gametes.", "Structural"],
        ["HARD", "Brassica napus is an allotetraploid of", ["B. rapa and B. oleracea", "B. nigra and B. oleracea", "B. rapa and B. nigra", "Raphanus and Brassica"], "A", "Triangle of U.", "Euploidy"],
      ],
    },
    "Model organisms in plant genetics": {
      lesson: [
        { id: "tab", type: "table", caption: "Models", headers: ["Organism", "Features"], rows: [["Arabidopsis thaliana", "Small genome (~135 Mb, 5 chromosomes, sequenced 2000), short life cycle (~6 weeks), selfing, many seeds, easy Agrobacterium floral-dip transformation, T-DNA insertion mutant collections"], ["Rice (Oryza sativa)", "Model monocot/cereal; ~430 Mb genome sequenced 2002–05; crop relevance"], ["Maize", "McClintock's transposons, genetics of heterosis, cytogenetics"], ["Medicago truncatula, Lotus japonicus", "Legume–rhizobium symbiosis"], ["Brachypodium distachyon", "Temperate grass model"], ["Physcomitrium (Physcomitrella) patens", "Moss; high homologous recombination"], ["Chlamydomonas reinhardtii", "Unicellular alga; flagella, photosynthesis"], ["Nicotiana benthamiana", "Transient expression, virus-induced gene silencing"]] },
      ],
      mcqs: [
        ["EASY", "The most widely used model flowering plant is", ["Arabidopsis thaliana", "Zea mays", "Pinus", "Triticum aestivum"], "A", "Model.", "Arabidopsis"],
        ["EASY", "Arabidopsis has how many chromosomes in its haploid set?", ["5", "10", "12", "7"], "A", "n = 5.", "Arabidopsis"],
        ["MEDIUM", "Arabidopsis is easily transformed by", ["Agrobacterium floral dip", "biolistics only", "protoplast fusion only", "electroporation only"], "A", "In planta.", "Arabidopsis"],
        ["MEDIUM", "Transposable elements were discovered in", ["maize", "rice", "Arabidopsis", "pea"], "A", "McClintock.", "Maize"],
        ["HARD", "The moss Physcomitrium patens is valued for its", ["high rate of homologous recombination", "large flowers", "C4 photosynthesis", "nitrogen fixation"], "A", "Gene targeting.", "Others"],
        ["HARD", "Nicotiana benthamiana is widely used for", ["transient expression and VIGS", "nitrogen fixation", "C4 studies", "seed oil production"], "A", "Agroinfiltration.", "Others"],
      ],
    },
  },
};
