/**
 * Adds the hand-written lessons and practice MCQs in scripts/content/ to every course.
 *   npm run db:content            (validate, then write)
 *   npm run db:content -- --check (validate only)
 * Content is matched by branch, subject and topic name: one General Aptitude lesson fills the GA
 * topic of all 30 courses, while ME content goes only to the ME course. A topic that already has a lesson keeps it; MCQs are added only to topics
 * that have none. Safe to run again.
 */
import { lessonBlocks, practiceMcqInput } from "../lib/validation/content";
import { AE_CORE } from "./content/ae-core";
import { AE_FLIGHT } from "./content/ae-flight";
import { AG_MACHINERY } from "./content/ag-machinery";
import { AG_PROCESS } from "./content/ag-process";
import { AG_WATER } from "./content/ag-water";
import { BM_BODY } from "./content/bm-body";
import { BM_INSTRUMENTATION } from "./content/bm-instrumentation";
import { BT_BIOLOGY } from "./content/bt-biology";
import { BT_MOLECULAR } from "./content/bt-molecular";
import { BT_PROCESS } from "./content/bt-process";
import { BT_TOOLS } from "./content/bt-tools";
import { CE_GEO_WATER } from "./content/ce-geo-water";
import { CE_INFRA } from "./content/ce-infra";
import { CE_STRUCTURES } from "./content/ce-structures";
import { CH_BASICS } from "./content/ch-basics";
import { CH_PLANT } from "./content/ch-plant";
import { CH_TRANSFER } from "./content/ch-transfer";
import { CS_HARDWARE } from "./content/cs-hardware";
import { CS_MATH } from "./content/cs-math";
import { CS_PROGRAMMING } from "./content/cs-programming";
import { CS_SYSTEMS } from "./content/cs-systems";
import { CY_DYNAMICS } from "./content/cy-dynamics";
import { CY_INORGANIC } from "./content/cy-inorganic";
import { CY_NATURAL } from "./content/cy-natural";
import { CY_PERICYCLIC } from "./content/cy-pericyclic";
import { CY_PHYSICAL } from "./content/cy-physical";
import { CY_STRUCTURE } from "./content/cy-structure";
import { CY_SYNTHESIS } from "./content/cy-synthesis";
import { DA_BASICS } from "./content/da-basics";
import { DA_ML } from "./content/da-ml";
import { EC_BASICS } from "./content/ec-basics";
import { EC_COMMS } from "./content/ec-comms";
import { EE_BASICS } from "./content/ee-basics";
import { EE_CONTROL } from "./content/ee-control";
import { EE_ELECTRONICS } from "./content/ee-electronics";
import { EE_POWER } from "./content/ee-power";
import { ES_AIR } from "./content/es-air";
import { ES_BIO } from "./content/es-bio";
import { ES_MANAGEMENT } from "./content/es-management";
import { ES_WATER } from "./content/es-water";
import { EY_BEHAVIOUR } from "./content/ey-behaviour";
import { EY_ECOLOGY } from "./content/ey-ecology";
import { EY_EVOLUTION } from "./content/ey-evolution";
import { GE_CORE } from "./content/ge-core";
import { GE_IMAGE } from "./content/ge-image";
import { GA_QUANT } from "./content/ga-quant";
import { GA_REASONING } from "./content/ga-reasoning";
import { GA_VERBAL } from "./content/ga-verbal";
import { IN_CORE } from "./content/in-core";
import { IN_SENSORS } from "./content/in-sensors";
import { NM_HYDRO } from "./content/nm-hydro";
import { NM_MARINE } from "./content/nm-marine";
import { NM_SHIP } from "./content/nm-ship";
import { PE_DRILLING } from "./content/pe-drilling";
import { PE_EVALUATION } from "./content/pe-evaluation";
import { PE_PRODUCTION } from "./content/pe-production";
import { PE_RESERVOIR } from "./content/pe-reservoir";
import { PH_MECHANICS } from "./content/ph-mechanics";
import { PH_OPTICS } from "./content/ph-optics";
import { PH_QUANTUM } from "./content/ph-quantum";
import { PH_SOLIDS } from "./content/ph-solids";
import { PI_CORE } from "./content/pi-core";
import { PI_OPS } from "./content/pi-ops";
import { MN_GEO } from "./content/mn-geo";
import { MN_METHODS } from "./content/mn-methods";
import { MN_PLANNING } from "./content/mn-planning";
import { MN_SAFETY } from "./content/mn-safety";
import { MT_MECHANICAL } from "./content/mt-mechanical";
import { MT_PHYSICAL } from "./content/mt-physical";
import { MT_PROCESSING } from "./content/mt-processing";
import { MT_THERMO } from "./content/mt-thermo";
import { MA_ALGEBRA } from "./content/ma-algebra";
import { MA_ANALYSIS } from "./content/ma-analysis";
import { MA_EQUATIONS } from "./content/ma-equations";
import { MA_TOPOLOGY } from "./content/ma-topology";
import { ME_DESIGN } from "./content/me-design";
import { ME_FLUIDS } from "./content/me-fluids";
import { ME_INDUSTRIAL } from "./content/me-industrial";
import { ME_MANUFACTURING } from "./content/me-manufacturing";
import { ME_MATH } from "./content/me-math";
import { ME_MECHANICS } from "./content/me-mechanics";
import { ME_THERMAL } from "./content/me-thermal";
import { ST_FOUNDATIONS } from "./content/st-foundations";
import { ST_METHODS } from "./content/st-methods";
import { ST_INFERENCE } from "./content/st-inference";
import { ST_PROCESSES } from "./content/st-processes";
import { ST_DISTRIBUTIONS } from "./content/st-distributions";
import { AR_DESIGN } from "./content/ar-design";
import { AR_URBAN } from "./content/ar-urban";
import { AR_HISTORY } from "./content/ar-history";
import { AR_CONSTRUCTION } from "./content/ar-construction";
import { AR_SERVICES } from "./content/ar-services";
import { AR_PRACTICE } from "./content/ar-practice";
import { AR_POLICY } from "./content/ar-policy";
import { AR_PLANNING } from "./content/ar-planning";
import { GG_EARTH } from "./content/gg-earth";
import { GG_SURFACE } from "./content/gg-surface";
import { GG_MINERALS } from "./content/gg-minerals";
import { GG_PETROLOGY } from "./content/gg-petrology";
import { GG_RESOURCES } from "./content/gg-resources";
import { GG_INTERIOR } from "./content/gg-interior";
import { GG_FIELDS } from "./content/gg-fields";
import { GG_SEISMIC } from "./content/gg-seismic";
import { XE_CORE } from "./content/xe-core";
import { XE_POLYMERS } from "./content/xe-polymers";
import { XE_PROCESSING } from "./content/xe-processing";
import { XE_FOOD } from "./content/xe-food";
import { XE_FOOD_PRODUCTS } from "./content/xe-food-products";
import { XE_ATMOSPHERE } from "./content/xe-atmosphere";
import { XE_ENERGY } from "./content/xe-energy";
import { XE_TEXTILE_YARN } from "./content/xe-textile-yarn";
import { XE_TEXTILE_FABRIC } from "./content/xe-textile-fabric";
import { XH_MICRO } from "./content/xh-micro";
import { XH_MACRO } from "./content/xh-macro";
import { XH_QUANT } from "./content/xh-quant";
import { XH_ENGLISH } from "./content/xh-english";
import { XH_THEORY } from "./content/xh-theory";
import { XH_GRAMMAR } from "./content/xh-grammar";
import { XH_MEANING } from "./content/xh-meaning";
import { XH_APPLIED } from "./content/xh-applied";
import { XH_INDIAN_PHILOSOPHY } from "./content/xh-indian-philosophy";
import { XH_WESTERN_PHILOSOPHY } from "./content/xh-western-philosophy";
import { XH_CONTEMPORARY } from "./content/xh-contemporary";
import { XH_PSYCH_BASIS } from "./content/xh-psych-basis";
import { XH_PSYCH_APPLIED } from "./content/xh-psych-applied";
import { XH_SOCIO_THEORY } from "./content/xh-socio-theory";
import { XH_SOCIO_CONCEPTS } from "./content/xh-socio-concepts";
import { XH_SOCIO_INDIA } from "./content/xh-socio-india";
import { XL_CHEMISTRY } from "./content/xl-chemistry";
import { XL_BIOCHEM } from "./content/xl-biochem";
import { XL_PLANT_PHYSIOLOGY } from "./content/xl-plant-physiology";
import { XL_APPLIED_BOTANY } from "./content/xl-applied-botany";
import { XL_MICRO_BASICS } from "./content/xl-micro-basics";
import { XL_MICRO_APPLIED } from "./content/xl-micro-applied";
import { XL_ZOOLOGY } from "./content/xl-zoology";
import type { TopicContent } from "./content/types";
import { GA_TOPICS } from "./ga-topics";
import { connect, newId } from "./script-db";

interface ContentSet {
  /** Branch codes whose courses get this content; "ALL" for common subjects like General Aptitude. */
  branches: string[] | "ALL";
  subject: string;
  topics: Record<string, TopicContent>;
}

/** Picks topics out of a content file, for a course that files them under a different subject. */
function pick(from: Record<string, TopicContent>, ...names: string[]): Record<string, TopicContent> {
  return Object.fromEntries(names.map((name) => [name, from[name]]));
}

const CONTENT: ContentSet[] = [
  { branches: "ALL", subject: "General Aptitude", topics: { ...GA_VERBAL, ...GA_QUANT, ...GA_REASONING } },
  ...Object.entries({
      ...ME_MATH,
      ...ME_MECHANICS,
      ...ME_DESIGN,
      ...ME_FLUIDS,
      ...ME_THERMAL,
      ...ME_MANUFACTURING,
      ...ME_INDUSTRIAL,
    }).map(
    ([subject, topics]): ContentSet => ({ branches: ["ME"], subject, topics }),
  ),
  ...Object.entries({ ...CS_MATH, ...CS_HARDWARE, ...CS_PROGRAMMING, ...CS_SYSTEMS }).map(
    ([subject, topics]): ContentSet => ({ branches: ["CS", "DA"], subject, topics }),
  ),
  // EE, EC, CE, IN, CH and DA share the ME Engineering Mathematics topics (DA also CS maths, programming,
  // algorithms and databases, and EC/EE probability and linear algebra); EC and IN share EE's circuits, signals,
  // control, measurement and electronics topics and CS's digital logic; IN also shares EC's topics; CE and CH share
  // ME's fluid mechanics (CE also mechanics, CH also heat transfer and thermodynamics); CH shares EE's and IN's
  // control and instrumentation topics and CE's drag topic; PI, AE and MT share ME's core (AE and MT also CE's numerical
  // methods; MT also CH's thermodynamics, kinetics and mass transfer). Only matching topic names are filled. Topics of their own are in ee-*, ec-*, ce-*, in-*,
  // ch-*, da-*, pi-*, ae-*, mt-*, pe-*, mn-*, ge-*, nm-*, ag-*, es-*, ey-*, bm-*, bt-*, ma-*, ph-*, cy-*, st-*, ar-*, gg-*, xe-*, xh-* and xl-*. Sets stay separate because the files reuse subject names.
  ...Object.entries(ME_MATH).map(([subject, topics]): ContentSet => ({ branches: ["EE", "EC", "CE", "IN", "CH", "DA", "PI", "AE", "MT", "PE", "MN", "GE", "NM", "AG", "ES", "BM", "BT", "MA"], subject, topics })),
  ...Object.entries({ ...EE_BASICS, ...EE_POWER, ...EE_CONTROL, ...EE_ELECTRONICS }).map(
    ([subject, topics]): ContentSet => ({ branches: ["EE", "EC", "CE", "IN", "CH", "DA", "PI", "AE", "MT", "PE", "MN", "GE", "NM", "AG", "ES", "BM", "BT", "MA"], subject, topics }),
  ),
  ...Object.entries(CS_HARDWARE).map(([subject, topics]): ContentSet => ({ branches: ["EC", "IN", "BM"], subject, topics })),
  ...Object.entries({ ...EC_BASICS, ...EC_COMMS }).map(([subject, topics]): ContentSet => ({ branches: ["EC", "IN", "DA", "BM"], subject, topics })),
  ...Object.entries({ ...IN_CORE, ...IN_SENSORS }).map(([subject, topics]): ContentSet => ({ branches: ["IN", "CH", "BM"], subject, topics })),
  ...Object.entries({ ...ME_MECHANICS, ...ME_FLUIDS }).map(([subject, topics]): ContentSet => ({ branches: ["CE", "CH", "ES"], subject, topics })),
  ...Object.entries({ ...CE_STRUCTURES, ...CE_GEO_WATER, ...CE_INFRA }).map(([subject, topics]): ContentSet => ({ branches: ["CE", "AE", "MT", "MN", "NM", "AG", "ES", "BM", "BT", "MA"], subject, topics })),
  { branches: ["CH"], subject: "Fluid Mechanics", topics: CE_GEO_WATER["Fluid Mechanics"] },
  ...Object.entries(ME_THERMAL).map(([subject, topics]): ContentSet => ({ branches: ["CH"], subject, topics })),
  ...Object.entries({ ...CH_BASICS, ...CH_TRANSFER, ...CH_PLANT }).map(([subject, topics]): ContentSet => ({ branches: ["CH", "AG"], subject, topics })),
  ...Object.entries({ ...DA_BASICS, ...DA_ML }).map(([subject, topics]): ContentSet => ({ branches: ["DA"], subject, topics })),
  ...Object.entries({ ...ME_MECHANICS, ...ME_DESIGN, ...ME_FLUIDS, ...ME_THERMAL, ...ME_MANUFACTURING, ...ME_INDUSTRIAL }).map(
    ([subject, topics]): ContentSet => ({ branches: ["PI", "AE", "MT", "MN", "NM", "AG"], subject, topics }),
  ),
  { branches: ["PI"], subject: "Fluid Mechanics", topics: CH_BASICS["Fluid Mechanics"] },
  ...Object.entries({ ...PI_CORE, ...PI_OPS }).map(([subject, topics]): ContentSet => ({ branches: ["PI"], subject, topics })),
  { branches: ["AE"], subject: "Complex Variables", topics: CH_BASICS["Complex Variables"] },
  { branches: ["AE"], subject: "Probability and Statistics", topics: CS_MATH["Probability and Statistics"] },
  {
    branches: ["AE"],
    subject: "Compressible Flow",
    topics: pick(ME_FLUIDS["Fluid Mechanics"], "One-dimensional compressible flow", "Flow through converging and converging-diverging nozzles"),
  },
  {
    branches: ["AE"],
    subject: "Air-Breathing Engines",
    topics: {
      ...pick(ME_THERMAL["Power Engineering"], "Gas power cycles"),
      ...pick(ME_THERMAL["I.C. Engines"], "Basics of combustion: air–fuel ratio and equivalence ratio"),
    },
  },
  ...Object.entries({ ...AE_FLIGHT, ...AE_CORE }).map(([subject, topics]): ContentSet => ({ branches: ["AE"], subject, topics })),
  // MT files shared topics under its own subject names.
  ...Object.entries({
    Calculus: pick(EC_BASICS["Complex Variables"], "Sequences, series and convergence tests"),
    "Solution Thermodynamics": {
      ...pick(CH_BASICS["Chemical Engineering Thermodynamics"], "Partial molar properties and chemical potential"),
      ...pick(CH_BASICS["Process Calculations"], "Gibbs phase rule and degrees of freedom"),
    },
    "Reaction Equilibria": pick(CH_BASICS["Chemical Engineering Thermodynamics"], "Chemical reaction equilibrium"),
    "Mass Transfer Fundamentals": CH_TRANSFER["Mass Transfer Fundamentals"],
    "Rate Processes": pick(CH_TRANSFER["Chemical Reaction Engineering"], "Theories of reaction rates", "Kinetics of homogeneous reactions"),
    "Mineral Processing": pick(CH_BASICS["Mechanical Operations"], "Size reduction", "Screening and classification"),
    "Crystal Structure and Defects": pick(ME_MANUFACTURING["Engineering Materials"], "Crystal structure of common metals, phase diagrams, heat treatment"),
    "Mechanics of Materials": {
      ...pick(AE_CORE["Mechanics of Materials"], "Three-dimensional Hooke's law, plane stress and plane strain"),
      ...pick(ME_MANUFACTURING["Engineering Materials"], "Engineering and true stress-strain diagrams"),
      ...pick(ME_DESIGN["Machine Design"], "Failure theories"),
    },
    Fatigue: pick(ME_DESIGN["Machine Design"], "Fatigue strength and the S-N diagram"),
    "Electronic Properties": pick(
      EC_BASICS["Semiconductor Physics"],
      "Energy bands in solids",
      "Intrinsic and extrinsic semiconductors",
      "Drift, diffusion, mobility and resistivity",
    ),
    "Magnetic Properties": pick(IN_CORE["Electromagnetic Fields"], "B–H curve and magnetic materials"),
  }).map(([subject, topics]): ContentSet => ({ branches: ["MT"], subject, topics })),
  ...Object.entries({ ...MT_THERMO, ...MT_PROCESSING, ...MT_PHYSICAL, ...MT_MECHANICAL }).map(([subject, topics]): ContentSet => ({ branches: ["MT"], subject, topics })),
  // PE files shared topics under its own subject names.
  ...Object.entries({
    "Complex Variables": CH_BASICS["Complex Variables"],
    "Production Engineering": pick(ME_FLUIDS["Fluid Mechanics"], "Flow through pipes and head losses in pipes, bends and fittings"),
    "Offshore Structures": pick(ME_FLUIDS["Fluid Mechanics"], "Fluid statics, forces on submerged bodies, stability of floating bodies"),
    "Surface Facilities": {
      ...pick(ME_MECHANICS["Mechanics of Materials"], "Thin-walled pressure vessels"),
      ...pick(CH_TRANSFER["Heat Transfer Equipment"], "Double pipe and shell-and-tube exchanger design"),
      ...pick(ME_THERMAL.Turbomachinery, "Pumps and pump characteristics", "Air and gas compressors"),
    },
  }).map(([subject, topics]): ContentSet => ({ branches: ["PE"], subject, topics })),
  ...Object.entries({ ...PE_DRILLING, ...PE_RESERVOIR, ...PE_PRODUCTION, ...PE_EVALUATION }).map(([subject, topics]): ContentSet => ({ branches: ["PE"], subject, topics })),
  // MN files shared topics under its own subject names.
  ...Object.entries({
    Calculus: pick(EC_BASICS["Complex Variables"], "Sequences, series and convergence tests"),
    "Probability and Statistics": {
      ...pick(CS_MATH["Probability and Statistics"], "Conditional probability and Bayes theorem"),
      ...pick(DA_BASICS["Probability and Statistics"], "Hypothesis tests: z, t and chi-squared"),
      ...pick(EC_BASICS["Probability and Statistics"], "Exponential distribution and joint probability"),
    },
    "Mine Surveying": pick(
      CE_INFRA.Surveying,
      "Principles and errors of surveying",
      "Levelling",
      "Traversing and triangulation",
      "Total station and GNSS",
      "Photogrammetry",
    ),
    "Engineering Mechanics": pick(ME_MECHANICS["Mechanics of Materials"], "Shear force and bending moment diagrams"),
    "Rock Mechanics": pick(CE_GEO_WATER["Foundation Engineering"], "Stability of slopes"),
    "Mining Machinery": {
      ...pick(ME_THERMAL.Turbomachinery, "Pumps and pump characteristics"),
      ...pick(CH_BASICS["Mechanical Operations"], "Size reduction"),
    },
    "Surface Environment": {
      ...pick(CE_INFRA["Air Pollution"], "Air pollutants and their sources", "Air pollution control and air quality index"),
      ...pick(CE_INFRA["Water Supply"], "Water quality and standards"),
    },
    "Systems Engineering": {
      ...pick(
        PI_CORE["Reliability and Maintenance"],
        "Reliability, availability and maintainability",
        "Failure distributions, MTBF and MTTR",
        "System reliability",
      ),
      ...pick(
        ME_INDUSTRIAL["Operations Research"],
        "Linear programming and the simplex method",
        "Transportation and assignment problems",
        "PERT and CPM",
        "Simple queuing models",
      ),
      ...pick(ME_INDUSTRIAL["Production Planning and Control"], "Inventory Control – deterministic models"),
    },
  }).map(([subject, topics]): ContentSet => ({ branches: ["MN"], subject, topics })),
  ...Object.entries({ ...MN_GEO, ...MN_METHODS, ...MN_SAFETY, ...MN_PLANNING }).map(([subject, topics]): ContentSet => ({ branches: ["MN"], subject, topics })),
  // GE files shared topics under its own subject names.
  ...Object.entries({
    "Probability and Statistics": pick(DA_BASICS["Probability and Statistics"], "Hypothesis tests: z, t and chi-squared"),
    "Maps and Projections": pick(CE_INFRA.Surveying, "Maps, scale and projections"),
    "Land Surveying": {
      ...pick(CE_INFRA.Surveying, "Principles and errors of surveying", "Levelling", "Traversing and triangulation", "Total station and GNSS"),
      ...pick(MN_GEO["Mine Surveying"], "Tacheometry"),
    },
    "Aerial Photogrammetry": pick(CE_INFRA.Surveying, "Photogrammetry"),
    "Signals and Sampling": pick(EE_BASICS["Signals and Systems"], "Sampling theorem", "LTI and causal systems"),
    "Image Transformation": {
      ...pick(DA_ML["Unsupervised Learning"], "Principal component analysis"),
      ...pick(DA_ML["Supervised Learning"], "Linear discriminant analysis"),
    },
    "Image Classification": pick(DA_ML["Unsupervised Learning"], "K-means and k-medoids"),
  }).map(([subject, topics]): ContentSet => ({ branches: ["GE"], subject, topics })),
  ...Object.entries({ ...GE_CORE, ...GE_IMAGE }).map(([subject, topics]): ContentSet => ({ branches: ["GE"], subject, topics })),
  // NM files shared topics under its own subject names.
  ...Object.entries({
    "Mechanics of Materials": pick(ME_DESIGN["Machine Design"], "Failure theories"),
    "Marine Hydrodynamics": {
      ...pick(AE_CORE["Potential Flow"], "Elementary flows: source, sink, doublet and vortex", "Superposition and flow past a cylinder"),
      ...pick(
        AE_CORE["Airfoils and Wings"],
        "Kutta–Joukowski theorem and the Kutta condition",
        "Thin airfoil theory",
        "Finite wings: lifting-line theory and induced drag",
      ),
    },
    "Oceanography, Offshore and Ports": pick(
      PE_PRODUCTION["Offshore Structures"],
      "Ocean environment and offshore operations",
      "Fixed platforms and mobile offshore units",
      "Station keeping: mooring and dynamic positioning",
    ),
    Thermodynamics: {
      ...pick(ME_THERMAL["Power Engineering"], "Gas power cycles"),
      ...pick(ME_THERMAL["I.C. Engines"], "Air-standard Otto, Diesel and dual cycles"),
      ...pick(
        ME_THERMAL["Refrigeration and Air-conditioning"],
        "Vapour and gas refrigeration and heat pump cycles",
        "Properties of moist air",
        "Psychrometric chart and basic psychrometric processes",
      ),
    },
    "Marine Auxiliary Machinery and Systems": pick(ME_THERMAL.Turbomachinery, "Pumps and pump characteristics", "Air and gas compressors"),
  }).map(([subject, topics]): ContentSet => ({ branches: ["NM"], subject, topics })),
  ...Object.entries({ ...NM_HYDRO, ...NM_SHIP, ...NM_MARINE }).map(([subject, topics]): ContentSet => ({ branches: ["NM"], subject, topics })),
  // AG files shared topics under its own subject names.
  ...Object.entries({
    Calculus: pick(EC_BASICS["Complex Variables"], "Sequences, series and convergence tests"),
    "I.C. Engines": {
      ...pick(NM_MARINE.Thermodynamics, "Combustion and knock in SI and CI engines"),
      ...pick(NM_MARINE["Marine Diesel Engines"], "Engine power, torque and fuel consumption"),
    },
    Surveying: pick(MN_GEO["Mine Surveying"], "Curves and contouring"),
    "Soil and Water Erosion": pick(CE_GEO_WATER.Irrigation, "Earthen dams and seepage"),
    "Irrigation Methods": pick(CE_GEO_WATER.Irrigation, "Irrigation methods and crop water requirements", "Canals: lined and unlined"),
    "Groundwater Hydrology": pick(CE_GEO_WATER.Hydrology, "Well hydraulics and aquifers"),
    "Wells and Pumps": pick(ME_THERMAL.Turbomachinery, "Pumps and pump characteristics"),
    "Evaporation and Drying": {
      ...pick(CH_TRANSFER["Heat Transfer Equipment"], "Evaporators: single and multiple effect"),
      ...pick(CH_TRANSFER["Mass Transfer Operations"], "Drying"),
      ...pick(ME_THERMAL["Refrigeration and Air-conditioning"], "Properties of moist air", "Psychrometric chart and basic psychrometric processes"),
    },
    "Mechanical Operations": pick(CH_TRANSFER["Mass Transfer Operations"], "Membrane separations"),
    "Food Process Engineering": pick(CH_BASICS["Process Calculations"], "Material balances without reaction", "Energy balances"),
    "Food Preservation": pick(ME_THERMAL["Refrigeration and Air-conditioning"], "Vapour and gas refrigeration and heat pump cycles"),
  }).map(([subject, topics]): ContentSet => ({ branches: ["AG"], subject, topics })),
  ...Object.entries({ ...AG_MACHINERY, ...AG_WATER, ...AG_PROCESS }).map(([subject, topics]): ContentSet => ({ branches: ["AG"], subject, topics })),
  // ES files shared topics under its own subject names.
  ...Object.entries({
    Calculus: pick(EC_BASICS["Complex Variables"], "Sequences, series and convergence tests"),
    "Probability and Statistics": {
      ...pick(DA_BASICS["Probability and Statistics"], "Probability axioms and independence", "Hypothesis tests: z, t and chi-squared"),
      ...pick(CS_MATH["Probability and Statistics"], "Conditional probability and Bayes theorem", "Uniform, normal, exponential, Poisson and binomial distributions"),
    },
    Hydrology: pick(AG_WATER["Watershed Management"], "Water budgeting, rainwater harvesting and farm ponds"),
    "Groundwater Resources": {
      ...pick(AG_WATER["Groundwater Hydrology"], "Groundwater occurrence and exploration"),
      ...pick(CE_GEO_WATER.Hydrology, "Well hydraulics and aquifers"),
    },
    Hydraulics: pick(CE_GEO_WATER.Irrigation, "Canals: lined and unlined"),
    "Principles of Water Chemistry": pick(CE_INFRA["Water Supply"], "Water quality and standards"),
    "Kinetics and Reactor Design": {
      ...pick(CH_BASICS["Process Calculations"], "Material balances without reaction"),
      ...pick(CH_TRANSFER["Chemical Reaction Engineering"], "Kinetics of homogeneous reactions", "Ideal reactors: batch, CSTR and PFR"),
    },
    "Gaseous Pollutants": {
      ...pick(CH_TRANSFER["Mass Transfer Fundamentals"], "Fick's laws"),
      ...pick(CH_TRANSFER["Mass Transfer Operations"], "Gas absorption", "Adsorption"),
    },
    "Noise Pollution": pick(MN_SAFETY["Surface Environment"], "Noise pollution and control"),
  }).map(([subject, topics]): ContentSet => ({ branches: ["ES"], subject, topics })),
  ...Object.entries({ ...ES_WATER, ...ES_BIO, ...ES_AIR, ...ES_MANAGEMENT }).map(([subject, topics]): ContentSet => ({ branches: ["ES"], subject, topics })),
  // EY files shared statistics topics under its own subject names.
  ...Object.entries({
    "Mathematics and Statistics in Ecology": {
      ...pick(CS_MATH["Discrete Mathematics"], "Combinatorics: counting"),
      ...pick(DA_BASICS["Probability and Statistics"], "Probability axioms and independence", "Confidence intervals"),
      ...pick(CS_MATH["Probability and Statistics"], "Conditional probability and Bayes theorem", "Uniform, normal, exponential, Poisson and binomial distributions", "Mean, median, mode and standard deviation"),
    },
    "Study Design and Statistical Methods": {
      ...pick(DA_BASICS["Probability and Statistics"], "Hypothesis tests: z, t and chi-squared"),
      ...pick(EE_BASICS["Probability and Statistics"], "Correlation and regression"),
    },
  }).map(([subject, topics]): ContentSet => ({ branches: ["EY"], subject, topics })),
  ...Object.entries({ ...EY_ECOLOGY, ...EY_EVOLUTION, ...EY_BEHAVIOUR }).map(([subject, topics]): ContentSet => ({ branches: ["EY"], subject, topics })),
  // BM files shared statistics topics under its own subject names.
  {
    branches: ["BM"],
    subject: "Probability and Statistics",
    topics: {
      ...pick(DA_BASICS["Probability and Statistics"], "Hypothesis tests: z, t and chi-squared"),
      ...pick(EY_BEHAVIOUR["Study Design and Statistical Methods"], "p-values, Type I and Type II errors and power"),
    },
  },
  ...Object.entries({ ...BM_INSTRUMENTATION, ...BM_BODY }).map(([subject, topics]): ContentSet => ({ branches: ["BM"], subject, topics })),
  // BT files shared topics under its own subject names.
  ...Object.entries({
    Calculus: pick(EC_BASICS["Complex Variables"], "Sequences, series and convergence tests"),
    "Probability and Statistics": pick(CS_MATH["Probability and Statistics"], "Conditional probability and Bayes theorem"),
    Biochemistry: {
      ...pick(ES_BIO["Cell Chemistry and Cell Biology"], "Biomolecules: proteins, nucleic acids, lipids and polysaccharides"),
      ...pick(ES_BIO["Microbial Metabolism"], "Glycolysis, TCA cycle and electron transport", "Enzymes and enzyme kinetics"),
    },
    Microbiology: {
      ...pick(ES_BIO.Microorganisms, "Classification and diversity of microorganisms"),
      ...pick(ES_BIO["Cell Chemistry and Cell Biology"], "Cell structure, membranes and cell walls", "Antimicrobial resistance and quorum sensing"),
      ...pick(ES_BIO["Growth and Control of Microorganisms"], "Microbial growth and Monod kinetics"),
    },
    "Genetics and Evolutionary Biology": {
      ...pick(EY_EVOLUTION["Population and Quantitative Genetics"], "Mendelian genetics", "Epistasis and epigenetic inheritance", "Hardy–Weinberg equilibrium", "Genetic drift and effective population size"),
      ...pick(EY_EVOLUTION["Fundamentals of Evolution"], "Natural selection, fitness and adaptation"),
      ...pick(EY_EVOLUTION["Molecular Evolution and Phylogenetics"], "Neutral theory"),
      ...pick(EY_EVOLUTION.Macroevolution, "Species concepts", "Speciation and extinction"),
    },
    "Bioreaction Engineering": {
      ...pick(CH_TRANSFER["Chemical Reaction Engineering"], "Kinetics of homogeneous reactions", "Ideal reactors: batch, CSTR and PFR", "Enzyme and microbial kinetics", "Diffusion effects in catalysis"),
      ...pick(ES_BIO["Growth and Control of Microorganisms"], "Batch and continuous culture"),
    },
    "Upstream and Downstream Processing": {
      ...pick(CH_BASICS["Mechanical Operations"], "Centrifuges and cyclones", "Filtration"),
      ...pick(CH_TRANSFER["Mass Transfer Operations"], "Membrane separations", "Liquid–liquid extraction", "Adsorption", "Drying"),
      ...pick(IN_SENSORS["Industrial Instrumentation"], "Pressure measurement", "Flow measurement", "Temperature measurement"),
      ...pick(IN_CORE["Process Control and Actuators"], "Control valves", "On-off control and PID tuning", "Cascade, feedforward and ratio control"),
      ...pick(CH_PLANT["Process Dynamics"], "First- and second-order process responses"),
      ...pick(EE_CONTROL["Control Systems"], "Feedback and transfer functions"),
    },
    "Analytical Tools": pick(IN_SENSORS["Instrument Networks and Optical Instrumentation"], "Spectrophotometry and mass spectrometry"),
    "Computational Tools": pick(EY_EVOLUTION["Molecular Evolution and Phylogenetics"], "Phylogenetic methods: parsimony, likelihood and Bayesian"),
  }).map(([subject, topics]): ContentSet => ({ branches: ["BT"], subject, topics })),
  ...Object.entries({ ...BT_BIOLOGY, ...BT_MOLECULAR, ...BT_PROCESS, ...BT_TOOLS }).map(([subject, topics]): ContentSet => ({ branches: ["BT"], subject, topics })),
  // MA files shared engineering-mathematics and operations-research topics under its own subject names.
  ...Object.entries({
    "Linear Algebra": {
      ...pick(EC_BASICS["Linear Algebra"], "Vector spaces, basis and linear independence"),
      ...pick(DA_BASICS["Linear Algebra"], "Quadratic forms"),
    },
    "Numerical Methods": pick(CE_STRUCTURES["Numerical Methods"], "Interpolation: Newton and Lagrange polynomials", "Numerical differentiation and error analysis"),
    "Linear Programming": {
      ...pick(ME_INDUSTRIAL["Operations Research"], "Linear programming and the simplex method", "Transportation and assignment problems"),
      ...pick(PI_OPS["Operations Research"], "Duality and sensitivity analysis"),
    },
  }).map(([subject, topics]): ContentSet => ({ branches: ["MA"], subject, topics })),
  ...Object.entries({ ...MA_ANALYSIS, ...MA_EQUATIONS, ...MA_ALGEBRA, ...MA_TOPOLOGY }).map(([subject, topics]): ContentSet => ({ branches: ["MA"], subject, topics })),
  // PH files shared mathematics, thermodynamics, electromagnetics, materials and electronics topics under its own subjects.
  ...Object.entries({
    "Measurements and Error Analysis": {
      ...pick(EE_CONTROL["Electrical and Electronic Measurements"], "Error analysis"),
      ...pick(IN_CORE["Analog Electronics"], "Interference, shielding and grounding"),
    },
    "Mathematical Physics": {
      ...pick(MA_ANALYSIS["Linear Algebra"], "Inner product spaces and the Gram–Schmidt process", "Diagonalisation"),
      ...pick(CS_MATH["Linear Algebra"], "Eigenvalues and eigenvectors"),
      ...pick(ME_MATH["Differential Equations"], "First order equations (linear and nonlinear)", "Higher order linear equations with constant coefficients"),
      ...pick(ME_MATH["Complex Variables"], "Cauchy–Riemann equations", "Cauchy's integral theorem and integral formula"),
      ...pick(EE_BASICS["Complex Variables"], "Residue theorem"),
      ...pick(MA_EQUATIONS["Complex Variables"], "Zeros and singularities"),
      ...pick(ME_MATH.Calculus, "Fourier series"),
      ...pick(EE_BASICS["Signals and Systems"], "Fourier transform"),
    },
    "Thermodynamics and Statistical Mechanics": pick(ME_THERMAL.Thermodynamics, "Zeroth and first laws", "Second law and entropy", "Thermodynamic relations"),
    "Electromagnetic Theory": {
      ...pick(
        EE_BASICS["Electromagnetic Fields"],
        "Coulomb's law, field intensity and flux density",
        "Gauss's law and divergence",
        "Dielectrics and capacitance",
        "Biot–Savart's law, Ampere's law and curl",
        "Faraday's law and Lorentz force",
      ),
      ...pick(IN_CORE["Electromagnetic Fields"], "B–H curve and magnetic materials"),
      ...pick(EC_COMMS["Maxwell's Equations"], "Differential and integral forms", "Boundary conditions", "Wave equation and Poynting vector"),
      ...pick(EC_COMMS["Plane Waves"], "Propagation in media and skin depth", "Reflection and refraction", "Polarization"),
    },
    "Optical Physics": pick(EC_COMMS["Plane Waves"], "Phase and group velocity"),
    "Solid State Physics": {
      ...pick(MT_PHYSICAL["Materials Characterisation"], "X-ray diffraction and Bragg's law"),
      ...pick(MT_PROCESSING["Bonding and Structure"], "Classification of materials and chemical bonding"),
      ...pick(EC_BASICS["Semiconductor Physics"], "Energy bands in solids", "Intrinsic and extrinsic semiconductors", "Drift, diffusion, mobility and resistivity"),
    },
    Electronics: {
      ...pick(EC_BASICS["Semiconductor Devices"], "P-N junction", "BJT", "MOSFET and scaling"),
      ...pick(EE_ELECTRONICS["Analog Electronics"], "Feedback amplifiers and oscillators", "Operational amplifiers", "Active filters: Sallen–Key and Butterworth", "VCOs and timers"),
      ...pick(IN_CORE["Analog Electronics"], "Comparators and multivibrators"),
      ...pick(CS_HARDWARE["Digital Logic"], "Boolean algebra", "Combinational circuits", "Sequential circuits"),
      ...pick(EE_ELECTRONICS["Digital Electronics"], "A/D and D/A converters"),
    },
  }).map(([subject, topics]): ContentSet => ({ branches: ["PH"], subject, topics })),
  ...Object.entries({ ...PH_MECHANICS, ...PH_OPTICS, ...PH_QUANTUM, ...PH_SOLIDS }).map(([subject, topics]): ContentSet => ({ branches: ["PH"], subject, topics })),
  // CY files shared quantum, spectroscopy, thermodynamics, kinetics, solid-state and analytical topics under its own subjects.
  ...Object.entries({
    "Quantum Chemistry": pick(
      PH_QUANTUM["Quantum Mechanics"],
      "Wave–particle duality and the wavefunction",
      "Operators and the Hilbert-space formalism",
      "Uncertainty principle",
      "Time-independent Schrödinger equation",
      "Particle in a box (one and three dimensions)",
      "Step potential and tunnelling",
      "Harmonic oscillator and degeneracy",
      "Orbital and spin angular momentum",
      "Central potentials and the hydrogen atom",
      "Variational method",
      "Time-independent perturbation theory",
    ),
    Spectroscopy: pick(
      PH_QUANTUM["Atomic and Molecular Physics"],
      "Spectra of one- and many-electron atoms",
      "L–S and j–j coupling",
      "Electric dipole selection rules",
      "Rotational and vibrational spectra of diatomic molecules",
      "Raman spectroscopy",
      "Electronic spectra and the Franck–Condon principle",
      "NMR and ESR spectroscopy",
    ),
    "Chemical Thermodynamics": {
      ...pick(ME_THERMAL.Thermodynamics, "Zeroth and first laws", "Second law and entropy", "Thermodynamic relations"),
      ...pick(MT_THERMO.Thermodynamics, "Free energy functions and criteria of equilibrium"),
      ...pick(CH_BASICS["Chemical Engineering Thermodynamics"], "Partial molar properties and chemical potential", "Fugacity", "Activity coefficients and excess properties", "Chemical reaction equilibrium"),
    },
    "Solutions and Electrochemistry": pick(ES_WATER["Fundamentals of Environmental Chemistry"], "Concentration, activity and chemical equilibria"),
    "Phase Equilibria": {
      ...pick(CH_BASICS["Process Calculations"], "Gibbs phase rule and degrees of freedom"),
      ...pick(MT_THERMO["Solution Thermodynamics"], "Binary phase diagrams and the lever rule"),
      ...pick(CH_TRANSFER["Mass Transfer Operations"], "Distillation"),
    },
    "Statistical Thermodynamics": pick(PH_MECHANICS["Thermodynamics and Statistical Mechanics"], "Microcanonical, canonical and grand canonical ensembles", "Partition function and thermodynamic quantities"),
    "Kinetics and Reaction Dynamics": pick(CH_TRANSFER["Chemical Reaction Engineering"], "Kinetics of homogeneous reactions", "Theories of reaction rates", "Enzyme and microbial kinetics"),
    "Surfaces and Interfaces": {
      ...pick(CH_TRANSFER["Mass Transfer Operations"], "Adsorption"),
      ...pick(CH_TRANSFER["Chemical Reaction Engineering"], "Heterogeneous catalytic kinetics"),
    },
    "Main Group Elements": pick(CH_PLANT["Chemical Technology"], "Fertilizers: ammonia and urea", "Synthesis gas and sulfuric acid"),
    "Bioinorganic Chemistry": pick(BT_BIOLOGY.Biochemistry, "Biological membranes and transport"),
    "Solid State Chemistry": {
      ...pick(PH_SOLIDS["Solid State Physics"], "Crystal lattices and Miller indices"),
      ...pick(MT_PHYSICAL["Materials Characterisation"], "X-ray diffraction and Bragg's law"),
      ...pick(EC_BASICS["Semiconductor Physics"], "Energy bands in solids"),
    },
    "Instrumental Methods of Analysis": {
      ...pick(IN_SENSORS["Instrument Networks and Optical Instrumentation"], "Spectrophotometry and mass spectrometry"),
      ...pick(BT_TOOLS["Analytical Tools"], "Spectroscopy: fluorescence, CD, IR and NMR"),
      ...pick(PH_QUANTUM["Atomic and Molecular Physics"], "X-ray and Mössbauer spectroscopy"),
    },
    "Experimental Techniques in Organic Chemistry": pick(BT_PROCESS["Upstream and Downstream Processing"], "Chromatography"),
  }).map(([subject, topics]): ContentSet => ({ branches: ["CY"], subject, topics })),
  ...Object.entries({ ...CY_PHYSICAL, ...CY_DYNAMICS, ...CY_INORGANIC, ...CY_STRUCTURE, ...CY_SYNTHESIS, ...CY_PERICYCLIC, ...CY_NATURAL }).map(([subject, topics]): ContentSet => ({ branches: ["CY"], subject, topics })),
  // ST files shared calculus, matrix-theory and probability topics under its own subject names.
  ...Object.entries({
    Calculus: {
      ...pick(CS_MATH.Calculus, "Limits, continuity and differentiability", "Maxima and minima"),
      ...pick(MA_ANALYSIS["Real Analysis"], "Power series", "Continuity and uniform continuity"),
      ...pick(ME_MATH.Calculus, "Mean value theorems and indeterminate forms", "Taylor series (one and two variables)", "Definite and improper integrals"),
    },
    "Functions of Several Variables": {
      ...pick(ME_MATH.Calculus, "Partial and total derivatives", "Directional derivatives", "Double and triple integrals"),
      ...pick(MA_ANALYSIS.Calculus, "Saddle points and Lagrange multipliers", "Jacobians and change of variables"),
    },
    "Matrix Theory": {
      ...pick(EC_BASICS["Linear Algebra"], "Vector spaces, basis and linear independence"),
      ...pick(CS_MATH["Linear Algebra"], "Matrices and determinants", "Systems of linear equations", "Eigenvalues and eigenvectors"),
      ...pick(
        MA_ANALYSIS["Linear Algebra"],
        "Linear transformations, rank and nullity",
        "Inner product spaces and the Gram–Schmidt process",
        "Characteristic and minimal polynomials; Cayley–Hamilton theorem",
        "Symmetric, Hermitian, normal, orthogonal and unitary matrices",
        "Diagonalisation",
      ),
      ...pick(DA_BASICS["Linear Algebra"], "Quadratic forms", "Projection, orthogonal and idempotent matrices", "Singular value decomposition"),
    },
    Probability: {
      ...pick(DA_BASICS["Probability and Statistics"], "Probability axioms and independence", "Cumulative distribution functions and conditional densities"),
      ...pick(CS_MATH["Probability and Statistics"], "Conditional probability and Bayes theorem", "Random variables"),
    },
    "Joint Distributions": pick(DA_BASICS["Probability and Statistics"], "Conditional expectation and variance"),
    "Convergence of Random Variables": pick(DA_BASICS["Probability and Statistics"], "Central limit theorem"),
    "Interval Estimation": pick(DA_BASICS["Probability and Statistics"], "Confidence intervals"),
    "Testing of Hypotheses": pick(DA_BASICS["Probability and Statistics"], "Hypothesis tests: z, t and chi-squared"),
  }).map(([subject, topics]): ContentSet => ({ branches: ["ST"], subject, topics })),
  ...Object.entries({ ...ST_FOUNDATIONS, ...ST_DISTRIBUTIONS, ...ST_PROCESSES, ...ST_INFERENCE, ...ST_METHODS }).map(([subject, topics]): ContentSet => ({ branches: ["ST"], subject, topics })),
  // AR files shared environmental, structural, services, transportation, statistics and geo-informatics topics under its own subjects.
  ...Object.entries({
    "Environmental Planning and Landscape": {
      ...pick(ES_BIO["Global Environmental Issues"], "Ecology, ecosystems and biodiversity", "Climate change and urban heat islands"),
      ...pick(CE_INFRA["Air Pollution"], "Air pollutants and their sources", "Air pollution control and air quality index"),
      ...pick(MN_SAFETY["Surface Environment"], "Noise pollution and control"),
      ...pick(ES_MANAGEMENT["Sustainable Development"], "Sustainable development and the SDGs", "Carbon pricing, emission trading and ESG"),
      ...pick(ES_AIR["Municipal Solid Wastes"], "Circular economy and life-cycle energy analysis"),
      ...pick(ES_MANAGEMENT["Environmental Management"], "Life cycle assessment", "Environmental impact assessment"),
    },
    "Building Construction and Materials": pick(CE_INFRA["Construction Materials"], "Cement", "Concrete and mix design"),
    "Structural Systems": {
      ...pick(ME_MECHANICS["Mechanics of Materials"], "Shear force and bending moment diagrams", "Bending and shear stresses", "Euler’s theory of columns"),
      ...pick(
        CE_STRUCTURES["Concrete Structures"],
        "Working stress and limit state concepts",
        "Limit state design of beams",
        "Design of slabs",
        "Design of columns",
        "Design of isolated footings",
      ),
      ...pick(CE_STRUCTURES["Steel Structures"], "Tension members", "Compression members and column bases"),
      ...pick(CE_STRUCTURES["Structural Analysis"], "Three-hinged arches and cables"),
    },
    "Building Services": pick(ES_WATER["Wastewater Engineering"], "Wastewater recycling, sewage farming and zero liquid discharge", "Sewer and storm-water drain design"),
    "Project Management and Professional Practice": pick(CE_INFRA["Construction Management"], "Construction equipment", "CPM and PERT", "Estimation and costing"),
    "Planning History, Theory and Techniques": pick(ES_WATER["Wastewater Engineering"], "Population forecasting"),
    "Infrastructure, Services and Utilities": {
      ...pick(CE_INFRA["Water Supply"], "Water demand", "Water quality and standards", "Sedimentation and coagulation", "Filtration and disinfection", "Distribution systems"),
      ...pick(AG_WATER["Groundwater Hydrology"], "Groundwater occurrence and exploration"),
      ...pick(CE_GEO_WATER.Hydrology, "Well hydraulics and aquifers"),
      ...pick(CE_INFRA["Wastewater Engineering"], "Sewerage and wastewater quantity", "Primary and secondary treatment", "Sludge treatment and effluent standards"),
      ...pick(CE_INFRA["Municipal Solid Wastes"], "Solid waste characteristics and generation", "Collection and transportation", "Processing, recovery and landfills"),
      ...pick(ES_AIR["Municipal Solid Wastes"], "Composting and anaerobic digestion"),
      ...pick(ES_AIR["Solid and Hazardous Waste Management"], "Integrated solid waste management and Indian rules"),
    },
    "Urban Land Use and Transportation": {
      ...pick(CE_INFRA["Transportation Planning"], "Four-step travel demand modelling"),
      ...pick(
        CE_INFRA["Traffic Engineering"],
        "Traffic flow parameters and relationships",
        "Traffic studies and peak hour factor",
        "Signal design by Webster's method",
        "Intersections, signs and capacity",
      ),
      ...pick(CE_INFRA["Transportation Infrastructure"], "Highway cross-section and classification"),
    },
    "Data Analysis, Remote Sensing and Geo-informatics": {
      ...pick(CS_MATH["Probability and Statistics"], "Mean, median, mode and standard deviation"),
      ...pick(EE_BASICS["Probability and Statistics"], "Correlation and regression"),
      ...pick(DA_BASICS["Probability and Statistics"], "Hypothesis tests: z, t and chi-squared"),
      ...pick(
        GE_CORE["Remote Sensing"],
        "Physical principles and spectral signatures",
        "Resolutions, platforms and sensors",
        "Remote sensing data products",
        "Visual and digital image interpretation",
      ),
      ...pick(CE_INFRA.Surveying, "Photogrammetry"),
      ...pick(GE_CORE["Aerial Photogrammetry"], "Photo scale and flying height"),
      ...pick(
        GE_CORE.GIS,
        "GIS fundamentals and data sources",
        "Spatial data models and structures",
        "Spatial databases",
        "Spatial interpolation, buffer and overlay",
        "Terrain modelling and network analysis",
      ),
      ...pick(GE_IMAGE["Image Corrections"], "Geometric correction, registration and resampling"),
      ...pick(CS_SYSTEMS.Databases, "ER model", "SQL"),
      ...pick(DA_BASICS["Programming and Data Structures"], "Python programming basics"),
    },
  }).map(([subject, topics]): ContentSet => ({ branches: ["AR"], subject, topics })),
  ...Object.entries({ ...AR_DESIGN, ...AR_URBAN, ...AR_HISTORY, ...AR_CONSTRUCTION, ...AR_SERVICES, ...AR_PRACTICE, ...AR_POLICY, ...AR_PLANNING }).map(([subject, topics]): ContentSet => ({ branches: ["AR"], subject, topics })),
  // GG files shared rock mechanics, petroleum, logging, geodesy, remote sensing, signals, potential theory, thermodynamics and statistics topics.
  ...Object.entries({
    "Minerals and Rocks": pick(MN_GEO["Mining Geology"], "Minerals and their properties"),
    "Remote Sensing, Engineering Geology and Hazards": {
      ...pick(GE_CORE["Remote Sensing"], "Physical principles and spectral signatures"),
      ...pick(MN_GEO["Rock Mechanics"], "Geotechnical properties of rocks"),
      ...pick(CE_GEO_WATER["Soil Mechanics"], "Phase relationships and index properties"),
    },
    "Structural Geology": pick(MN_GEO["Mining Geology"], "Structural geology: folds, faults and joints"),
    "Crystallography and Mineralogy": {
      ...pick(PH_SOLIDS["Solid State Physics"], "Crystal lattices and Miller indices"),
      ...pick(MT_PHYSICAL["Materials Characterisation"], "X-ray diffraction and Bragg's law"),
    },
    Geochemistry: {
      ...pick(CE_INFRA["Water Supply"], "Water quality and standards"),
      ...pick(ES_WATER["Principles of Water Chemistry"], "Carbonate system and alkalinity"),
    },
    "Geological Thermodynamics": {
      ...pick(MT_THERMO.Thermodynamics, "Free energy functions and criteria of equilibrium"),
      ...pick(CY_DYNAMICS["Phase Equilibria"], "Clausius–Clapeyron equation"),
      ...pick(CH_BASICS["Process Calculations"], "Gibbs phase rule and degrees of freedom"),
    },
    "Resource Geology": {
      ...pick(PE_DRILLING["Petroleum Geology and Exploration"], "Origin, migration and accumulation of petroleum", "Clastic and carbonate reservoir rocks"),
      ...pick(MN_PLANNING["Mine Planning"], "Sampling methods", "Reserve estimation and geostatistics"),
    },
    "Engineering Geology": {
      ...pick(MN_GEO["Rock Mechanics"], "Rock failure criteria", "Rock mass classification: RQD, RMR and Q", "In-situ stress measurement and instrumentation"),
      ...pick(CE_GEO_WATER["Foundation Engineering"], "Stability of slopes"),
    },
    Hydrogeology: {
      ...pick(AG_WATER["Groundwater Hydrology"], "Groundwater occurrence and exploration"),
      ...pick(PE_RESERVOIR["Flow Through Porous Media"], "Darcy's law and single-phase flow"),
      ...pick(CE_GEO_WATER.Hydrology, "Well hydraulics and aquifers"),
    },
    "Remote Sensing and GIS": {
      ...pick(GE_CORE["Remote Sensing"], "Resolutions, platforms and sensors", "Visual and digital image interpretation"),
      ...pick(GE_IMAGE["Image Classification"], "Supervised classification"),
      ...pick(GE_CORE.GIS, "Spatial data models and structures", "Spatial interpolation, buffer and overlay"),
    },
    Geodesy: {
      ...pick(GE_CORE["Maps and Projections"], "Coordinate systems and datums: geoid, spheroid and WGS-84"),
      ...pick(GE_CORE.GNSS, "GNSS principles and components", "GNSS errors and corrections"),
    },
    "Potential and Time-Varying Fields": {
      ...pick(
        PH_OPTICS["Electromagnetic Theory"],
        "Laplace's equation and boundary value problems",
        "Method of images",
        "Scalar and vector potentials; Coulomb and Lorentz gauges",
      ),
      ...pick(MA_EQUATIONS["Partial Differential Equations"], "Laplace equation and separation of variables"),
    },
    "Electromagnetic Methods": {
      ...pick(EC_COMMS["Maxwell's Equations"], "Differential and integral forms"),
      ...pick(EC_COMMS["Plane Waves"], "Propagation in media and skin depth"),
    },
    "Reservoir Geophysics": pick(PE_DRILLING["Rock and Fluid Properties"], "Porosity, permeability and saturation"),
    "Geophysical Signal Processing": {
      ...pick(EE_BASICS["Signals and Systems"], "Sampling theorem", "Fourier transform", "Z-transform"),
      ...pick(EC_BASICS["Signals and Systems"], "DTFT and DFT", "FIR and IIR filter design"),
      ...pick(IN_CORE["Signals and Systems"], "Correlation of signals"),
    },
    "Geophysical Well Logging": pick(
      PE_EVALUATION["Well Logging"],
      "Spontaneous potential log",
      "Resistivity logs and Archie's equation",
      "Porosity logs: density, neutron and sonic",
      "Gamma-ray logs",
      "LWD, imaging and NMR logging",
      "Cement evaluation and casing inspection logs",
      "Log interpretation and cross-plots",
    ),
    "Geophysical Inversion": {
      ...pick(ST_DISTRIBUTIONS["Standard Univariate Distributions"], "Normal distribution", "Poisson distribution"),
      ...pick(ST_INFERENCE["Point Estimation"], "Maximum likelihood estimation and its properties"),
    },
  }).map(([subject, topics]): ContentSet => ({ branches: ["GG"], subject, topics })),
  ...Object.entries({ ...GG_EARTH, ...GG_SURFACE, ...GG_MINERALS, ...GG_PETROLOGY, ...GG_RESOURCES, ...GG_INTERIOR, ...GG_FIELDS, ...GG_SEISMIC }).map(([subject, topics]): ContentSet => ({ branches: ["GG"], subject, topics })),
  // XE files shared mathematics, fluids, materials, solid mechanics, thermodynamics, unit operations, energy and environment topics.
  ...Object.entries({
    "Linear Algebra": {
      ...pick(ME_MATH["Linear Algebra"], "Matrix algebra"),
      ...pick(CS_MATH["Linear Algebra"], "Systems of linear equations", "Eigenvalues and eigenvectors"),
      ...pick(MA_ANALYSIS["Linear Algebra"], "Characteristic and minimal polynomials; Cayley–Hamilton theorem", "Diagonalisation"),
    },
    "Calculus": {
      ...pick(CS_MATH["Calculus"], "Limits, continuity and differentiability", "Maxima and minima"),
      ...pick(ME_MATH["Calculus"], "Mean value theorems and indeterminate forms", "Taylor series (one and two variables)", "Definite and improper integrals", "Partial and total derivatives", "Directional derivatives", "Double and triple integrals"),
      ...pick(MA_ANALYSIS["Calculus"], "Saddle points and Lagrange multipliers"),
      ...pick(EC_BASICS["Complex Variables"], "Sequences, series and convergence tests"),
      ...pick(MA_ANALYSIS["Real Analysis"], "Power series"),
    },
    "Vector Calculus": {
      ...pick(ME_MATH["Calculus"], "Gradient, divergence and curl; vector identities", "Line, surface and volume integrals", "Gauss, Stokes and Green's theorems"),
    },
    "Complex Variables": {
      ...pick(CH_BASICS["Complex Variables"], "Complex numbers and polar form"),
      ...pick(ME_MATH["Complex Variables"], "Analytic functions", "Cauchy–Riemann equations"),
    },
    "Ordinary Differential Equations": {
      ...pick(ME_MATH["Differential Equations"], "First order equations (linear and nonlinear)", "Higher order linear equations with constant coefficients", "Euler–Cauchy equation"),
      ...pick(MA_EQUATIONS["Differential Equations"], "Second order linear equations with variable coefficients", "Series solutions and the Frobenius method", "Sturm–Liouville problems"),
    },
    "Partial Differential Equations": {
      ...pick(MA_EQUATIONS["Partial Differential Equations"], "Classification and canonical forms of second-order equations", "Heat equation", "Wave equation and d'Alembert's formula", "Laplace equation and separation of variables"),
      ...pick(ME_MATH["Calculus"], "Fourier series"),
    },
    "Probability and Statistics": {
      ...pick(DA_BASICS["Probability and Statistics"], "Probability axioms and independence"),
      ...pick(CS_MATH["Probability and Statistics"], "Conditional probability and Bayes theorem", "Random variables"),
      ...pick(ME_MATH["Probability and Statistics"], "Binomial, Poisson and normal distributions"),
      ...pick(EE_BASICS["Probability and Statistics"], "Correlation and regression"),
    },
    "Numerical Methods": {
      ...pick(MA_TOPOLOGY["Numerical Methods"], "Direct methods for linear systems: Gaussian elimination, LU and Cholesky", "Root finding: bisection, secant, Newton–Raphson and fixed-point methods"),
      ...pick(CE_STRUCTURES["Numerical Methods"], "Interpolation: Newton and Lagrange polynomials"),
      ...pick(ME_MATH["Numerical Methods"], "Trapezoidal and Simpson's rules", "Single and multi-step methods for ODEs"),
    },
    "Fluid Mechanics": {
      ...pick(ME_FLUIDS["Fluid Mechanics"], "Fluid properties", "Fluid statics, forces on submerged bodies, stability of floating bodies", "Fluid acceleration", "Control-volume analysis of mass, momentum and energy", "Differential equations of continuity and momentum", "Bernoulli's equation", "Viscous flow of incompressible fluids", "Dimensional analysis", "Flow through pipes and head losses in pipes, bends and fittings", "Elementary turbulent flow", "Velocity potential", "Boundary layer"),
      ...pick(CH_BASICS["Fluid Mechanics"], "Non-Newtonian fluids"),
      ...pick(CE_GEO_WATER["Hydraulics"], "Flow measurement in pipes and channels", "Hydraulic similitude"),
      ...pick(CE_GEO_WATER["Fluid Mechanics"], "Lift and drag on immersed bodies"),
    },
    "Structure of Materials": {
      ...pick(MT_PROCESSING["Bonding and Structure"], "Classification of materials and chemical bonding", "Structures of metals, ionic and covalent solids"),
      ...pick(GG_MINERALS["Crystallography and Mineralogy"], "Crystal symmetry, forms and twinning"),
      ...pick(PH_SOLIDS["Solid State Physics"], "Crystal lattices and Miller indices"),
      ...pick(MT_PROCESSING["Ceramics"], "Radius ratio and ceramic crystal structures", "Defects in ceramics: Schottky, Frenkel and non-stoichiometry"),
      ...pick(MT_PROCESSING["Polymers"], "Molecular weight and degree of polymerisation", "Thermoplastics, thermosets and copolymers", "Crystallinity of polymers"),
      ...pick(MT_PHYSICAL["Crystal Structure and Defects"], "Point defects and their equilibrium concentration", "Interfaces: coherent, semi-coherent and incoherent"),
      ...pick(MT_MECHANICAL["Dislocation Theory"], "Edge, screw and mixed dislocations", "Stress fields and energy of dislocations"),
    },
    "Thermodynamics, Kinetics and Phase Transformations": {
      ...pick(CH_BASICS["Process Calculations"], "Gibbs phase rule and degrees of freedom"),
      ...pick(MT_THERMO["Solution Thermodynamics"], "Free energy–composition diagrams", "Binary phase diagrams and the lever rule"),
      ...pick(MT_PHYSICAL["Phase Transformations"], "Eutectic and peritectic solidification", "Driving force and homogeneous nucleation", "Heterogeneous nucleation", "Growth kinetics and the Avrami equation", "Precipitation and coarsening", "Eutectoid and martensitic transformations", "Glass transition in ceramics and polymers"),
      ...pick(CH_TRANSFER["Chemical Reaction Engineering"], "Kinetics of homogeneous reactions"),
      ...pick(MT_PHYSICAL["Diffusion in Solids"], "Atomic mechanisms and temperature dependence of diffusion", "Fick's second law and carburising"),
      ...pick(MT_PHYSICAL["Heat Treatment"], "TTT and CCT diagrams"),
    },
    "Properties of Materials": {
      ...pick(ME_MANUFACTURING["Engineering Materials"], "Engineering and true stress-strain diagrams"),
      ...pick(MT_MECHANICAL["Mechanics of Materials"], "Plastic deformation by slip and twinning"),
      ...pick(MT_MECHANICAL["Strengthening Mechanisms"], "Work hardening", "Grain-boundary strengthening: Hall–Petch", "Solid-solution strengthening", "Precipitation and dispersion strengthening"),
      ...pick(MT_MECHANICAL["Fracture"], "Griffith theory"),
      ...pick(ME_DESIGN["Machine Design"], "Fatigue strength and the S-N diagram"),
      ...pick(MT_MECHANICAL["High Temperature Deformation"], "Creep mechanisms and deformation maps"),
      ...pick(MT_PROCESSING["Composites"], "Isostrain and isostress loading"),
      ...pick(PH_SOLIDS["Solid State Physics"], "Free electron theory", "Hall effect", "Dielectric properties and ferroelectricity", "Diamagnetism and paramagnetism", "Ferromagnetism, antiferromagnetism and ferrimagnetism", "Heat capacity of solids: Einstein and Debye models"),
      ...pick(EC_BASICS["Semiconductor Physics"], "Energy bands in solids", "Intrinsic and extrinsic semiconductors", "Drift, diffusion, mobility and resistivity"),
      ...pick(IN_CORE["Electromagnetic Fields"], "B–H curve and magnetic materials"),
    },
    "Characterisation of Materials": {
      ...pick(MT_PHYSICAL["Materials Characterisation"], "X-ray diffraction and Bragg's law", "Optical and electron microscopy"),
      ...pick(ME_MECHANICS["Mechanics of Materials"], "Mechanical properties of materials, toughness, hardness, impact strength"),
    },
    "Processing of Materials": {
      ...pick(MT_PHYSICAL["Heat Treatment"], "Annealing, normalising, hardening and tempering", "Heat treatment of cast irons and aluminium alloys"),
      ...pick(ME_MANUFACTURING["Casting, Forming and Joining Processes"], "Fundamentals of powder metallurgy and its applications"),
    },
    "Degradation of Materials": {
      ...pick(MT_THERMO["Electrochemistry"], "Electrode potentials and electrochemical cells"),
      ...pick(MT_PHYSICAL["Corrosion"], "Forms of corrosion", "Corrosion prevention"),
    },
    "Mechanics of Rigid Bodies": {
      ...pick(ME_MECHANICS["Engineering Mechanics"], "Free-body diagrams and equilibrium", "Plane trusses and frames", "Friction and its applications including rolling resistance, belt-pulley, brakes, clutches, screw jack, wedge, vehicles, etc", "Virtual work", "Kinematics and dynamics of rigid bodies in plane motion", "Impulse and momentum (linear and angular) and energy formulations"),
    },
    "Mechanics of Deformable Bodies": {
      ...pick(ME_MECHANICS["Mechanics of Materials"], "Stress and strain, elastic constants and their relationships", "Stress and strain components transformations in 2D", "Mohr’s circle for plane stress and plane strain", "Thermal stresses", "Shear force and bending moment diagrams", "Bending and shear stresses", "Deflection of beams", "Energy methods", "Torsion of circular shafts", "Euler’s theory of columns", "Thin-walled pressure vessels"),
      ...pick(AE_CORE["Mechanics of Materials"], "Three-dimensional Hooke's law, plane stress and plane strain"),
      ...pick(ME_DESIGN["Machine Design"], "Failure theories"),
      ...pick(CE_STRUCTURES["Mechanics of Materials"], "Combined stresses"),
    },
    "Vibrations": {
      ...pick(ME_DESIGN["Vibrations"], "Free and forced vibration (single and two degrees of freedom)", "Damping estimation and effects", "Vibration isolation and transmissibility"),
    },
    "Thermodynamics": {
      ...pick(ME_THERMAL["Thermodynamics"], "Thermodynamic systems and processes", "Properties of pure substances", "Ideal and real gases", "Zeroth and first laws", "Analysis of closed and open systems", "Second law and entropy", "Availability and irreversibility", "Thermodynamic relations"),
      ...pick(CY_DYNAMICS["Phase Equilibria"], "Clausius–Clapeyron equation"),
      ...pick(CY_PHYSICAL["Chemical Thermodynamics"], "Third law and absolute entropy"),
      ...pick(ME_THERMAL["Power Engineering"], "Vapour power cycles", "Gas power cycles"),
      ...pick(ME_THERMAL["I.C. Engines"], "Air-standard Otto, Diesel and dual cycles"),
      ...pick(ME_THERMAL["Refrigeration and Air-conditioning"], "Vapour and gas refrigeration and heat pump cycles", "Properties of moist air", "Psychrometric chart and basic psychrometric processes"),
    },
    "Polymer Chemistry": {
      ...pick(MT_PROCESSING["Polymers"], "Thermoplastics, thermosets and copolymers"),
    },
    "Polymer Characterisation": {
      ...pick(MT_PROCESSING["Polymers"], "Crystallinity of polymers"),
    },
    "Polymer Materials": {
      ...pick(MT_PROCESSING["Composites"], "Reinforcements and matrices"),
    },
    "Compounding and Rheology": {
      ...pick(CH_BASICS["Fluid Mechanics"], "Non-Newtonian fluids"),
    },
    "Polymer Testing and Sustainability": {
      ...pick(ES_MANAGEMENT["Environmental Management"], "Life cycle assessment"),
    },
    "Food Chemistry and Nutrition": {
      ...pick(ES_BIO["Microbial Metabolism"], "Enzymes and enzyme kinetics"),
    },
    "Food Engineering": {
      ...pick(CH_BASICS["Process Calculations"], "Material balances without reaction", "Energy balances"),
      ...pick(ME_FLUIDS["Heat Transfer"], "Heat exchangers: LMTD and NTU methods"),
      ...pick(CH_TRANSFER["Mass Transfer Fundamentals"], "Fick's laws"),
      ...pick(CH_TRANSFER["Heat Transfer Equipment"], "Evaporators: single and multiple effect"),
      ...pick(CH_TRANSFER["Mass Transfer Operations"], "Drying", "Humidification and dehumidification"),
    },
    "Atmospheric Science": {
      ...pick(ES_BIO["Global Environmental Issues"], "Greenhouse gases, radiative forcing and GWP"),
    },
    "Energy Resources and Conversion": {
      ...pick(AR_HISTORY["Climatology and Environmentally Responsive Design"], "Solar geometry and solar architecture"),
      ...pick(ME_THERMAL["Turbomachinery"], "Pelton wheel", "Francis and Kaplan turbines"),
    },
    "Energy Storage, Economics, Environment and Efficiency": {
      ...pick(CE_INFRA["Air Pollution"], "Air pollutants and their sources"),
      ...pick(ES_BIO["Global Environmental Issues"], "Climate change and urban heat islands"),
      ...pick(EE_POWER["Power System Analysis"], "Power factor correction"),
      ...pick(AR_SERVICES["Building Services"], "Illumination and lighting design"),
    },
  }).map(([subject, topics]): ContentSet => ({ branches: ["XE"], subject, topics })),
  ...Object.entries({ ...XE_CORE, ...XE_POLYMERS, ...XE_PROCESSING, ...XE_FOOD, ...XE_FOOD_PRODUCTS, ...XE_ATMOSPHERE, ...XE_ENERGY, ...XE_TEXTILE_YARN, ...XE_TEXTILE_FABRIC }).map(([subject, topics]): ContentSet => ({ branches: ["XE"], subject, topics })),
  // XH: probability, regression, linear programming and ANOVA topics shared with CS, ST, DA, ME and EY.
  ...Object.entries({
    "Statistics, Econometrics and Mathematical Economics": {
      ...pick(CS_MATH["Probability and Statistics"], "Conditional probability and Bayes theorem"),
      ...pick(ST_DISTRIBUTIONS["Standard Univariate Distributions"], "Normal distribution"),
      ...pick(DA_BASICS["Probability and Statistics"], "Central limit theorem", "Hypothesis tests: z, t and chi-squared"),
      ...pick(ST_METHODS["Regression Analysis"], "Simple linear regression", "Gauss–Markov theorem"),
      ...pick(ME_INDUSTRIAL["Operations Research"], "Linear programming and the simplex method"),
    },
    "Research Methods and Statistics": {
      ...pick(EY_BEHAVIOUR["Study Design and Statistical Methods"], "Analysis of variance (ANOVA)"),
    },
  }).map(([subject, topics]): ContentSet => ({ branches: ["XH"], subject, topics })),
  ...Object.entries({ ...XH_MICRO, ...XH_MACRO, ...XH_QUANT, ...XH_ENGLISH, ...XH_THEORY, ...XH_GRAMMAR, ...XH_MEANING, ...XH_APPLIED, ...XH_INDIAN_PHILOSOPHY, ...XH_WESTERN_PHILOSOPHY, ...XH_CONTEMPORARY, ...XH_PSYCH_BASIS, ...XH_PSYCH_APPLIED, ...XH_SOCIO_THEORY, ...XH_SOCIO_CONCEPTS, ...XH_SOCIO_INDIA }).map(([subject, topics]): ContentSet => ({ branches: ["XH"], subject, topics })),
  // XL: chemistry, biochemistry, molecular biology, microbiology, immunology, plant biotechnology, ecology, evolution, behaviour and food technology topics shared with CY, BT, EY and XE.
  ...Object.entries({
    "Atomic Structure and Periodicity": {
      ...pick(PH_QUANTUM["Quantum Mechanics"], "Wave–particle duality and the wavefunction", "Uncertainty principle"),
    },
    "Structure and Bonding": {
      ...pick(CY_PHYSICAL["Chemical Bonding"], "MO diagrams of homo- and heteronuclear diatomics", "Hybridisation"),
      ...pick(CY_INORGANIC["Main Group Elements"], "VSEPR and shapes of molecules", "Acid–base concepts: Lewis, Brønsted and HSAB"),
    },
    "S, p and d Block Elements": {
      ...pick(CY_INORGANIC["Main Group Elements"], "Hydrides, halides, oxides and oxoacids"),
      ...pick(CY_INORGANIC["Transition Metals"], "Coordination compounds: structure and isomerism", "Crystal field theory, CFSE and Jahn–Teller distortion", "Magnetic properties of complexes"),
    },
    "Bioinorganic Chemistry": {
      ...pick(CY_STRUCTURE["Bioinorganic Chemistry"], "Oxygen binding and transport: haemoglobin and myoglobin", "Electron-transfer proteins: cytochromes and iron–sulfur proteins"),
    },
    "Electrochemistry": {
      ...pick(CY_DYNAMICS["Solutions and Electrochemistry"], "Ionic mobility, conductivity and Kohlrausch's law", "Nernst equation and cell thermodynamics"),
    },
    "Reaction Kinetics": {
      ...pick(CH_TRANSFER["Chemical Reaction Engineering"], "Kinetics of homogeneous reactions", "Enzyme and microbial kinetics"),
    },
    "Thermodynamics": {
      ...pick(ME_THERMAL["Thermodynamics"], "Zeroth and first laws", "Second law and entropy"),
      ...pick(CY_PHYSICAL["Chemical Thermodynamics"], "Thermochemistry and standard states"),
      ...pick(MT_THERMO["Thermodynamics"], "Free energy functions and criteria of equilibrium"),
      ...pick(CH_BASICS["Chemical Engineering Thermodynamics"], "Chemical reaction equilibrium"),
    },
    "Structure-Reactivity Correlations and Organic Reaction Mechanisms": {
      ...pick(CY_STRUCTURE["General Concepts"], "Acidity and basicity of organic compounds", "Aromaticity"),
      ...pick(CY_STRUCTURE["Stereochemistry"], "Chirality, absolute configuration and optical purity", "Geometrical isomerism and atropisomerism", "Conformational analysis"),
      ...pick(CY_SYNTHESIS["Types of Reactions"], "Nucleophilic substitution: SN1 and SN2", "Elimination reactions", "Aromatic substitution"),
      ...pick(CY_PERICYCLIC["Oxidation"], "Hydroboration–oxidation"),
    },
    "Chemistry of Biomolecules": {
      ...pick(CY_NATURAL["Biomolecules"], "Amino acids: physicochemical properties", "Protein sequencing and structure", "Nucleic acids", "Carbohydrates: mono- and disaccharides"),
    },
    "Structure and Function of Biomolecules": {
      ...pick(ES_BIO["Cell Chemistry and Cell Biology"], "Biomolecules: proteins, nucleic acids, lipids and polysaccharides"),
    },
    "Enzymes and General Principles of Metabolism": {
      ...pick(ES_BIO["Microbial Metabolism"], "Enzymes and enzyme kinetics"),
      ...pick(BT_BIOLOGY["Biochemistry"], "Enzyme classification and catalytic mechanisms", "Regulation of metabolism"),
    },
    "Metabolic Pathways and Associated Disorders": {
      ...pick(ES_BIO["Microbial Metabolism"], "Glycolysis, TCA cycle and electron transport"),
      ...pick(BT_BIOLOGY["Biochemistry"], "Fatty acid oxidation and lipid metabolism", "Amino acid and nucleotide metabolism", "Photosynthesis"),
      ...pick(CY_STRUCTURE["Bioinorganic Chemistry"], "Nitrogen fixation and nitrogenase"),
    },
    "Analytical Techniques": {
      ...pick(BT_PROCESS["Upstream and Downstream Processing"], "Chromatography"),
      ...pick(BT_TOOLS["Analytical Tools"], "Electrophoresis", "Immunoassays: ELISA, RIA and immunoblotting", "Flow cytometry"),
      ...pick(BT_TOOLS["Molecular Tools"], "DNA–protein and protein–protein interaction methods", "DNA sequencing: Sanger and next-generation", "Polymerase chain reaction", "Site-directed mutagenesis"),
      ...pick(IN_SENSORS["Instrument Networks and Optical Instrumentation"], "Spectrophotometry and mass spectrometry"),
      ...pick(BT_BIOLOGY["Immunology"], "Polyclonal and monoclonal antibodies"),
    },
    "Cell Structure and Function": {
      ...pick(BT_MOLECULAR["Cell Biology"], "Eukaryotic cell structure", "Post-translational modifications and protein trafficking", "Cell signalling and signal transduction"),
      ...pick(BT_BIOLOGY["Biochemistry"], "Biological membranes and transport"),
      ...pick(BT_BIOLOGY["Microbiology"], "Two-component signalling systems"),
    },
    "Gene Expression and Its Regulation, and DNA Repair": {
      ...pick(BT_MOLECULAR["Molecular Biology"], "DNA replication", "Transcription and RNA processing", "Translation", "Mutation, DNA damage and repair", "Regulation of gene expression in eukaryotes"),
    },
    "Plant Systematics": {
      ...pick(EY_EVOLUTION["Diversity of Life"], "Classical taxonomy and cladistics"),
    },
    "Genetics and Genomics": {
      ...pick(BT_MOLECULAR["Cell Biology"], "Cell cycle and its control"),
      ...pick(EY_EVOLUTION["Population and Quantitative Genetics"], "Mendelian genetics", "Epistasis and epigenetic inheritance"),
      ...pick(BT_MOLECULAR["Genetics and Evolutionary Biology"], "Linkage, recombination and chromosome mapping", "Extrachromosomal inheritance", "Transposable elements"),
      ...pick(BT_MOLECULAR["Molecular Biology"], "Non-coding RNA and RNA interference"),
      ...pick(BT_TOOLS["Molecular Tools"], "Genomics and proteomics"),
      ...pick(BT_TOOLS["Computational Tools"], "Biological databases and search tools"),
    },
    "Plant Breeding, Genetic Modification, Genome Editing": {
      ...pick(BT_PROCESS["Plant Biotechnology"], "Totipotency, organogenesis and regeneration", "Artificial seeds and somaclonal variation", "Protoplast fusion: somatic hybrids and cybrids", "Gene transfer methods for transgenic plants", "Plastid transformation"),
      ...pick(BT_PROCESS["Animal Biotechnology"], "Cell preservation and cryopreservation"),
      ...pick(BT_TOOLS["Molecular Tools"], "CRISPR–Cas genome editing"),
    },
    "Ecology and Environment": {
      ...pick(EY_ECOLOGY["Community Ecology"], "Community assembly, structure and succession"),
      ...pick(EY_ECOLOGY["Ecosystem Ecology"], "Food webs and energy flow", "Carbon and nitrogen cycles", "Global biomes and biogeographic realms", "Biogeography, flora and fauna of India"),
      ...pick(EY_BEHAVIOUR["Global Change"], "Climate change: causes, impacts, adaptation and mitigation"),
      ...pick(EY_EVOLUTION["Macroevolution"], "Speciation and extinction"),
      ...pick(EY_BEHAVIOUR["Biodiversity and Conservation"], "Endemism, hotspots and protected areas", "Global conservation initiatives: CBD, IUCN and CITES"),
    },
    "Methods in Microbiology": {
      ...pick(BT_TOOLS["Analytical Tools"], "Microscopy: light, fluorescence, confocal and electron"),
    },
    "Microbial Taxonomy and Diversity": {
      ...pick(ES_BIO["Microorganisms"], "Classification and diversity of microorganisms"),
      ...pick(BT_BIOLOGY["Microbiology"], "Viruses: structure and classification"),
    },
    "Prokaryotic Cells: Structure and Function": {
      ...pick(ES_BIO["Cell Chemistry and Cell Biology"], "Cell structure, membranes and cell walls"),
    },
    "Microbial Growth": {
      ...pick(ES_BIO["Growth and Control of Microorganisms"], "Microbial growth and Monod kinetics", "Batch and continuous culture"),
    },
    "Microbial Diseases and Host Pathogen Interaction": {
      ...pick(BT_BIOLOGY["Microbiology"], "Microbial diseases and host–pathogen interactions"),
      ...pick(BT_BIOLOGY["Immunology"], "Innate immunity and inflammation", "Humoral and cell-mediated immunity", "Immunological memory and vaccines", "Tolerance, autoimmunity and immunodeficiency"),
    },
    "Microbial Genetics": {
      ...pick(BT_BIOLOGY["Microbiology"], "Operons: lac, trp and ara"),
    },
    "Microbial Ecology": {
      ...pick(BT_TOOLS["Computational Tools"], "Omics and metagenomics"),
    },
    "Animal Diversity": {
      ...pick(EY_EVOLUTION["Molecular Evolution and Phylogenetics"], "Phylogenetic methods: parsimony, likelihood and Bayesian"),
    },
    "Evolution": {
      ...pick(EY_EVOLUTION["Diversity of Life"], "Origin and history of life on Earth"),
      ...pick(EY_EVOLUTION["Fundamentals of Evolution"], "Lamarckism and Darwinism", "Natural selection, fitness and adaptation"),
      ...pick(EY_EVOLUTION["Macroevolution"], "Species concepts", "Speciation and extinction"),
    },
    "Genetics": {
      ...pick(EY_EVOLUTION["Population and Quantitative Genetics"], "Mendelian genetics", "Hardy–Weinberg equilibrium"),
      ...pick(BT_MOLECULAR["Genetics and Evolutionary Biology"], "Chromosomal variation and sex determination", "Extrachromosomal inheritance", "Linkage, recombination and chromosome mapping", "Human genetic disorders"),
    },
    "Cell Biology": {
      ...pick(BT_TOOLS["Analytical Tools"], "Microscopy: light, fluorescence, confocal and electron"),
      ...pick(BT_MOLECULAR["Cell Biology"], "Eukaryotic cell structure", "Cell cycle and its control"),
    },
    "Gene Expression in Eukaryotes": {
      ...pick(BT_MOLECULAR["Molecular Biology"], "Regulation of gene expression in eukaryotes"),
      ...pick(BT_MOLECULAR["Genetics and Evolutionary Biology"], "Transposable elements"),
    },
    "Animal Anatomy and Physiology": {
      ...pick(BM_BODY["Physiological Systems"], "Respiratory system", "Circulatory system", "Nervous system", "Excretory system", "Endocrine system"),
    },
    "Parasitology and Immunology": {
      ...pick(BT_BIOLOGY["Immunology"], "Lymphoid organs and cells of the immune system", "Humoral and cell-mediated immunity"),
    },
    "Development Biology": {
      ...pick(BT_PROCESS["Animal Biotechnology"], "Stem cell technology"),
    },
    "Ecology": {
      ...pick(EY_ECOLOGY["Fundamental Concepts"], "Ecosystem components and levels of organisation", "Niches and habitats"),
      ...pick(EY_ECOLOGY["Ecosystem Ecology"], "Food webs and energy flow", "Carbon and nitrogen cycles"),
      ...pick(EY_ECOLOGY["Population Ecology"], "Exponential and logistic growth"),
      ...pick(EY_ECOLOGY["Community Ecology"], "Species richness, evenness and diversity indices"),
      ...pick(EY_BEHAVIOUR["Biodiversity and Conservation"], "Global conservation initiatives: CBD, IUCN and CITES", "Endemism, hotspots and protected areas"),
    },
    "Animal Behaviour": {
      ...pick(EY_BEHAVIOUR["Ethology and Sensory Ecology"], "Proximate and ultimate causes of behaviour", "Innate and learned behaviour", "Animal communication"),
      ...pick(EY_BEHAVIOUR["Foraging and Reproduction"], "Mating systems", "Sexual selection and sexual conflict", "Territoriality and space use"),
      ...pick(EY_BEHAVIOUR["Social Behaviour"], "Kin selection and Hamilton's rule"),
    },
    "Food Chemistry and Nutrition": {
      ...pick(XE_FOOD["Food Chemistry and Nutrition"], "Carbohydrates in foods: structure and functionality", "Starch gelatinisation and retrogradation", "Food proteins: classification and denaturation", "Food lipids: rancidity and oxidation", "Food pigments and flavours", "Balanced diet and protein quality", "Vitamins and minerals in nutrition", "Anti-nutrients, nutraceuticals and functional foods", "Food adulteration and its detection", "Chemical changes during processing: browning reactions"),
      ...pick(ES_BIO["Microbial Metabolism"], "Enzymes and enzyme kinetics"),
    },
    "Food Microbiology": {
      ...pick(XE_FOOD["Food Microbiology"], "Microbial growth and thermal death kinetics: D, z and F values", "Food spoilage microorganisms", "Foodborne pathogens", "Fermented foods", "Probiotics, prebiotics and synbiotics"),
    },
    "Food Products Technology": {
      ...pick(XE_FOOD_PRODUCTS["Food Products Technology"], "Thermal processing: blanching, pasteurisation and sterilisation", "Chilling and freezing of foods", "Dehydration and intermediate moisture foods", "Preservatives, additives and hurdle technology", "Non-thermal and novel processing technologies", "Food packaging", "Cereal processing: rice, wheat and maize", "Bakery and extruded products", "Pulse and oilseed processing", "Fruit and vegetable products", "Dairy products", "Meat, poultry and fish processing", "Tea, coffee, cocoa and spices", "Food waste utilisation", "Food safety, quality standards and HACCP"),
    },
    "Food Engineering": {
      ...pick(CH_BASICS["Process Calculations"], "Material balances without reaction", "Energy balances"),
      ...pick(XE_FOOD["Food Engineering"], "Size reduction, homogenisation and mechanical separations", "Spray drying and freeze drying", "Food freezing and crystallisation"),
      ...pick(ME_FLUIDS["Heat Transfer"], "Heat exchangers: LMTD and NTU methods"),
      ...pick(CH_TRANSFER["Mass Transfer Fundamentals"], "Fick's laws"),
      ...pick(CH_TRANSFER["Heat Transfer Equipment"], "Evaporators: single and multiple effect"),
      ...pick(CH_TRANSFER["Mass Transfer Operations"], "Drying", "Humidification and dehumidification"),
    },
  }).map(([subject, topics]): ContentSet => ({ branches: ["XL"], subject, topics })),
  ...Object.entries({ ...XL_CHEMISTRY, ...XL_BIOCHEM, ...XL_PLANT_PHYSIOLOGY, ...XL_APPLIED_BOTANY, ...XL_MICRO_BASICS, ...XL_MICRO_APPLIED, ...XL_ZOOLOGY }).map(([subject, topics]): ContentSet => ({ branches: ["XL"], subject, topics })),
];

/** Validates everything up front with the admin's own rules, so a bad item never reaches the database. */
function validate() {
  return CONTENT.map((set) => {
    const topics: Record<string, { blocks: unknown; mcqs: ReturnType<typeof practiceMcqInput.parse>[] }> = {};
    for (const [topic, c] of Object.entries(set.topics)) {
      const where = `${set.branches === "ALL" ? "All" : set.branches.join(",")} · ${set.subject} › ${topic}`;
      const blocks = lessonBlocks.safeParse(c.lesson);
      if (!blocks.success) throw new Error(`${where}: lesson: ${blocks.error.issues[0].message} at ${blocks.error.issues[0].path.join(".")}`);
      const ids = c.lesson.map((b) => b.id);
      if (new Set(ids).size !== ids.length) throw new Error(`${where}: duplicate lesson block ids`);
      const mcqs = c.mcqs.map(([difficulty, text, options, correctOption, explanation, tag], i) => {
        if (new Set(options).size !== options.length) throw new Error(`${where}: MCQ ${i + 1}: two options are the same`);
        const m = practiceMcqInput.safeParse({ difficulty, order: i + 1, text, options: [...options], correctOption, explanation, tag });
        if (!m.success) throw new Error(`${where}: MCQ ${i + 1}: ${m.error.issues[0].message}`);
        return m.data;
      });
      const texts = mcqs.map((m) => m.text);
      if (new Set(texts).size !== texts.length) throw new Error(`${where}: duplicate MCQ text`);
      topics[topic] = { blocks: blocks.data, mcqs };
    }
    return { ...set, topics };
  });
}

/** Every General Aptitude topic should have content. */
function checkGeneralAptitude() {
  const ga = CONTENT.find((s) => s.subject === "General Aptitude")!.topics;
  const missing = GA_TOPICS.flatMap((g) => g.topics).filter((t) => !ga[t]);
  if (missing.length) throw new Error(`General Aptitude topics without content: ${missing.join(", ")}`);
}

async function main() {
  const content = validate();
  checkGeneralAptitude();
  const lessons = content.reduce((n, set) => n + Object.keys(set.topics).length, 0);
  const mcqs = content.reduce((n, set) => n + Object.values(set.topics).reduce((k, c) => k + c.mcqs.length, 0), 0);
  console.log(`✓ content valid: ${lessons} lessons, ${mcqs} practice MCQs`);
  if (process.argv.includes("--check")) return;

  const pool = connect();
  let lessonsAdded = 0;
  let mcqTopics = 0;
  let mcqsAdded = 0;
  for (const { branches, subject, topics } of content) {
    const [rows] = await pool.query(
      `SELECT t.id, t.name,
              EXISTS (SELECT 1 FROM lessons l WHERE l.topicId = t.id) AS hasLesson,
              (SELECT COUNT(*) FROM practice_mcqs m WHERE m.topicId = t.id) AS mcqCount
         FROM topics t
         JOIN subjects s ON s.id = t.subjectId
         JOIN course_sections cs ON cs.id = s.sectionId
         JOIN courses c ON c.id = cs.courseId
         JOIN branches b ON b.id = c.branchId
        WHERE s.name = ? AND t.name IN (?) ${branches === "ALL" ? "" : "AND b.code IN (?)"}`,
      branches === "ALL" ? [subject, Object.keys(topics)] : [subject, Object.keys(topics), branches],
    );
    for (const t of rows as { id: string; name: string; hasLesson: number; mcqCount: number }[]) {
      const c = topics[t.name];
      if (!t.hasLesson) {
        await pool.query("INSERT IGNORE INTO lessons (id, topicId, blocks) VALUES (?, ?, ?)", [newId(), t.id, JSON.stringify(c.blocks)]);
        lessonsAdded++;
      }
      if (t.mcqCount === 0 && c.mcqs.length) {
        await pool.query(
          "INSERT INTO practice_mcqs (id, topicId, difficulty, `order`, text, imageUrl, options, correctOption, explanation, tag) VALUES ?",
          [c.mcqs.map((m) => [newId(), t.id, m.difficulty, m.order, m.text, m.imageUrl, JSON.stringify(m.options), m.correctOption, m.explanation, m.tag])],
        );
        mcqTopics++;
        mcqsAdded += c.mcqs.length;
      }
    }
  }
  console.log(`✓ ${lessonsAdded} lessons added; ${mcqsAdded} MCQs added to ${mcqTopics} topics (topics that already had content were left alone)`);
  await pool.end();
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
