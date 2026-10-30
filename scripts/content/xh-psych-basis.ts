// XH · Psychology: Psychometrics, Biological Basis of Behaviour, Perception, Learning and Memory, and Cognition topics:
// lessons and practice MCQs (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const XH_PSYCH_BASIS: Record<string, Record<string, TopicContent>> = {
  Psychometrics: {
    "Foundations of psychological measurement and scaling": {
      lesson: [
        { id: "tab", type: "table", caption: "Levels of measurement (Stevens)", headers: ["Scale", "Properties", "Example"], rows: [["Nominal", "Categories only", "Gender, diagnosis"], ["Ordinal", "Order, unequal intervals", "Ranks, Likert items"], ["Interval", "Equal intervals, arbitrary zero", "Temperature in °C, standard scores"], ["Ratio", "True zero; ratios meaningful", "Reaction time, weight"]] },
        { id: "txt", type: "text", heading: "Measurement and scaling", body: "Psychological measurement assigns numbers to attributes according to rules; constructs are measured indirectly through behaviour. Classical test theory: observed score X = true score T + error E. Item response theory models the probability of a response from latent ability and item parameters (difficulty, discrimination, guessing). Attitude scaling: Thurstone (equal-appearing intervals), Likert (summated ratings), Guttman (cumulative), semantic differential (Osgood). Psychophysical scaling: Fechner, Stevens' power law." },
      ],
      mcqs: [
        ["EASY", "Reaction time measured in milliseconds is on a", ["ratio scale", "nominal scale", "ordinal scale", "interval scale only"], "A", "True zero.", "Levels"],
        ["EASY", "In classical test theory, observed score equals", ["true score plus error", "true score only", "error only", "true score times error"], "A", "X = T + E.", "CTT"],
        ["MEDIUM", "Ranking students by merit gives data on an", ["ordinal scale", "interval scale", "ratio scale", "nominal scale"], "A", "Order only.", "Levels"],
        ["MEDIUM", "The method of summated ratings was developed by", ["Likert", "Thurstone", "Guttman", "Osgood"], "A", "1932.", "Scaling"],
        ["HARD", "Item response theory models responses using", ["latent ability and item parameters", "only total scores", "observer ratings", "reaction times"], "A", "IRT.", "Measurement"],
        ["HARD", "A cumulative scale where agreeing with a stronger item implies agreeing with weaker ones is", ["Guttman scale", "Likert scale", "Thurstone scale", "semantic differential"], "A", "Scalogram.", "Scaling"],
      ],
    },
    "Item construction and item analysis": {
      lesson: [
        { id: "txt", type: "text", heading: "Writing items", body: "Item formats: multiple choice, true/false, matching, completion, essay; Likert and forced-choice items for personality. Good items are clear, unambiguous, free of cues and bias, and match the test blueprint (table of specifications by content and objective). Intelligence test items include verbal (vocabulary, analogies), numerical, spatial and abstract reasoning (matrices, as in Raven's Progressive Matrices)." },
        { id: "f", type: "formula", label: "Item statistics", expression: "difficulty p = number correct/total;  discrimination D = (R_U − R_L)/n (upper and lower 27% groups);  point-biserial item–total correlation" },
        { id: "ex", type: "example", title: "Item analysis", question: "30 of 50 answer correctly; 20 of 25 in the upper group and 8 of 25 in the lower group.", steps: ["p = 0.6", "D = (20 − 8)/25"], answer: "p = 0.6; D = 0.48 (good item)" },
      ],
      mcqs: [
        ["EASY", "The proportion of examinees answering an item correctly is its", ["difficulty index", "discrimination index", "reliability", "validity"], "A", "p value.", "Item analysis"],
        ["EASY", "Raven's Progressive Matrices measure", ["non-verbal abstract reasoning", "vocabulary", "personality", "attitudes"], "A", "Culture-reduced.", "Intelligence items"],
        ["MEDIUM", "If 30 of 50 answer correctly, the difficulty index is", ["0.6", "0.3", "0.4", "30"], "A", "30/50.", "Item analysis"],
        ["MEDIUM", "Upper and lower groups in item analysis are often the top and bottom", ["27%", "50%", "10%", "5%"], "A", "Kelley.", "Item analysis"],
        ["HARD", "With 20 of 25 correct in the upper group and 8 of 25 in the lower, D is", ["0.48", "0.28", "0.80", "0.12"], "A", "(20 − 8)/25.", "Item analysis"],
        ["HARD", "A table of specifications ensures", ["content validity of the test", "high difficulty", "reliability only", "speededness"], "A", "Blueprint.", "Construction"],
      ],
    },
    "Intelligence, ability, aptitude and performance tests": {
      lesson: [
        { id: "tab", type: "table", caption: "Types of tests", headers: ["Type", "Examples"], rows: [["Individual intelligence", "Stanford–Binet; Wechsler scales (WAIS, WISC: verbal and performance indices); Indian adaptations (Bhatia Battery, MISIC)"], ["Group intelligence", "Army Alpha (verbal) and Beta (non-verbal), Raven's matrices"], ["Performance (non-verbal) tests", "Kohs block design, Alexander pass-along, Koh's, Porteus maze, Bhatia's battery"], ["Aptitude", "Differential Aptitude Tests (DAT), GATB; predict future learning"], ["Achievement", "Measures past learning"], ["Ability", "Specific abilities (spatial, mechanical, clerical)"]] },
        { id: "iq", type: "formula", label: "IQ", expression: "ratio IQ = (mental age/chronological age) × 100;  deviation IQ: mean 100, SD 15 (Wechsler)" },
      ],
      mcqs: [
        ["EASY", "A child with mental age 12 and chronological age 10 has a ratio IQ of", ["120", "83", "100", "112"], "A", "12/10 × 100.", "IQ"],
        ["EASY", "Aptitude tests mainly predict", ["future learning or performance", "past achievement", "personality traits", "attitudes"], "A", "Purpose.", "Aptitude"],
        ["MEDIUM", "The Wechsler deviation IQ has mean 100 and standard deviation", ["15", "10", "16 always", "20"], "A", "Convention.", "IQ"],
        ["MEDIUM", "Army Beta was a", ["non-verbal group test", "verbal individual test", "personality test", "projective test"], "A", "WWI.", "Group tests"],
        ["HARD", "Kohs block design is an example of a", ["performance test", "verbal test", "projective test", "achievement test"], "A", "Non-verbal.", "Performance tests"],
        ["HARD", "The Bhatia Battery is an Indian", ["performance test of intelligence", "personality inventory", "aptitude battery for clerks", "attitude scale"], "A", "1955.", "Performance tests"],
      ],
    },
    "Personality questionnaires": {
      lesson: [
        { id: "txt", type: "text", heading: "Self-report inventories", body: "Personality questionnaires assess traits via self-report. Construction strategies: rational/theoretical (Edwards Personal Preference Schedule, based on Murray's needs), empirical criterion keying (MMPI, items chosen because they differentiate clinical groups; validity scales L, F, K), and factor-analytic (Cattell's 16PF, Eysenck's EPQ: extraversion, neuroticism, psychoticism; NEO-PI-R for the Big Five). Limitations: social desirability, faking, acquiescence, self-insight; remedies include lie scales and forced-choice formats. Projective tests (Rorschach, TAT) are alternatives." },
      ],
      mcqs: [
        ["EASY", "The MMPI was constructed by", ["empirical criterion keying", "factor analysis only", "projective method", "rational intuition only"], "A", "Hathaway and McKinley.", "Construction"],
        ["EASY", "Cattell's personality questionnaire is the", ["16PF", "EPQ", "MMPI", "TAT"], "A", "16 factors.", "Factor-analytic"],
        ["MEDIUM", "Eysenck's EPQ measures extraversion, neuroticism and", ["psychoticism", "openness", "agreeableness", "conscientiousness"], "A", "PEN model.", "Factor-analytic"],
        ["MEDIUM", "Lie scales in questionnaires detect", ["socially desirable responding", "intelligence", "reaction time", "psychosis"], "A", "Validity scales.", "Limitations"],
        ["HARD", "The NEO-PI-R measures", ["the Big Five factors", "16 source traits", "needs from Murray", "projective themes"], "A", "Costa and McCrae.", "Factor-analytic"],
        ["HARD", "Forced-choice item formats aim to reduce", ["social desirability bias", "reliability", "test length only", "item difficulty"], "A", "Equal desirability.", "Limitations"],
      ],
    },
    "Reliability, validity and norms": {
      lesson: [
        { id: "rel", type: "text", heading: "Reliability", body: "Consistency of measurement: test–retest (stability), parallel/alternate forms (equivalence), split-half corrected by the Spearman–Brown formula r_tt = 2r_hh/(1 + r_hh), internal consistency (Cronbach's α, KR-20 for dichotomous items) and inter-rater reliability (kappa). Standard error of measurement SEM = SD√(1 − r_tt)." },
        { id: "val", type: "text", heading: "Validity and norms", body: "Validity is the extent to which a test measures what it claims: content validity, criterion-related (concurrent and predictive), construct validity (convergent and discriminant; multitrait–multimethod matrix, Campbell and Fiske; factor analysis); face validity is not technical validity. Reliability is necessary but not sufficient for validity. Norms describe the performance of a standardisation sample: age and grade norms, percentile ranks, standard scores (z, T, stanines, deviation IQ). Standardisation also fixes administration and scoring procedures." },
        { id: "ex", type: "example", title: "Calculations", question: "Split-half r = 0.6; SD = 10 and r_tt = 0.91.", steps: ["r_tt = 1.2/1.6 = 0.75", "SEM = 10 × √0.09 = 3"], answer: "Full-test reliability 0.75; SEM = 3" },
      ],
      mcqs: [
        ["EASY", "Consistency of a test over time is", ["test–retest reliability", "content validity", "construct validity", "norms"], "A", "Stability.", "Reliability"],
        ["EASY", "Cronbach's alpha measures", ["internal consistency", "predictive validity", "test–retest stability", "norm level"], "A", "Reliability.", "Reliability"],
        ["MEDIUM", "A split-half correlation of 0.6 corrected by Spearman–Brown gives", ["0.75", "0.6", "0.36", "1.2"], "A", "2r/(1 + r).", "Reliability"],
        ["MEDIUM", "Correlating a test with a future criterion assesses", ["predictive validity", "content validity", "face validity", "split-half reliability"], "A", "Criterion-related.", "Validity"],
        ["HARD", "With SD = 10 and reliability 0.91, the standard error of measurement is", ["3", "9", "0.9", "1"], "A", "10√0.09.", "Reliability"],
        ["HARD", "The multitrait–multimethod matrix assesses", ["convergent and discriminant validity", "reliability only", "norms", "item difficulty"], "A", "Campbell and Fiske.", "Validity"],
      ],
    },
    "Applications of psychological testing": {
      lesson: [
        { id: "txt", type: "text", heading: "Settings", body: "Education: screening learning disabilities and giftedness, school readiness, placement, achievement and aptitude testing for guidance. Counselling and guidance: interest inventories (Strong, Kuder), aptitude batteries and personality measures for career choice. Clinical: diagnosis and treatment planning (MMPI, Rorschach, WAIS, neuropsychological batteries such as PGI-BBD in India), risk assessment. Organisational: personnel selection (cognitive ability, work samples, assessment centres, situational judgement tests), training needs, appraisal. Military selection and forensic assessment (competency, malingering). Ethical issues: test security, informed consent, cultural fairness and bias, confidentiality and qualified users." },
      ],
      mcqs: [
        ["EASY", "Interest inventories such as Kuder's are used mainly in", ["career counselling", "clinical diagnosis", "neuropsychology", "forensic assessment"], "A", "Guidance.", "Counselling"],
        ["EASY", "Assessment centres are used in", ["organisational selection", "school readiness", "clinical diagnosis", "intelligence norms"], "A", "Multiple exercises.", "Organisational"],
        ["MEDIUM", "A key ethical requirement in testing is", ["test use by qualified professionals", "publishing test items openly", "testing without consent", "using one norm for all cultures"], "A", "Ethics.", "Ethics"],
        ["MEDIUM", "Detecting feigned symptoms in forensic assessment concerns", ["malingering", "giftedness", "aptitude", "interests"], "A", "Forensic.", "Forensic"],
        ["HARD", "The PGI Battery of Brain Dysfunction is used in", ["neuropsychological assessment", "career guidance", "personnel selection", "school achievement"], "A", "India.", "Clinical"],
        ["HARD", "Cultural test bias means that a test", ["predicts differently or unfairly across groups", "is too long", "has high reliability", "is non-verbal"], "A", "Fairness.", "Ethics"],
      ],
    },
  },

  "Biological and Evolutionary Basis of Behaviour": {
    "Heredity, evolution and behaviour": {
      lesson: [
        { id: "txt", type: "text", heading: "Evolutionary foundations", body: "Darwin's theory of natural selection: heritable variation in traits that affect survival and reproduction leads to adaptation over generations. Behaviour too is shaped by selection (ethology: Lorenz's imprinting, fixed action patterns; Tinbergen's four questions). Evolutionary psychology studies psychological adaptations to ancestral environments (mate preferences, kin selection — Hamilton's rule rB > C, reciprocal altruism). Heredity: genes on chromosomes; genotype vs phenotype; most behavioural traits are polygenic and shaped by gene–environment interaction and correlation; epigenetics modifies gene expression without changing DNA sequence." },
      ],
      mcqs: [
        ["EASY", "Natural selection was proposed by", ["Charles Darwin", "Gregor Mendel", "Konrad Lorenz", "Francis Galton"], "A", "1859.", "Evolution"],
        ["EASY", "Lorenz's goslings following him illustrated", ["imprinting", "operant conditioning", "insight", "habituation"], "A", "Ethology.", "Ethology"],
        ["MEDIUM", "Hamilton's rule explains", ["kin-selected altruism", "imprinting", "classical conditioning", "sensory adaptation"], "A", "rB > C.", "Evolution"],
        ["MEDIUM", "Most psychological traits are", ["polygenic and influenced by environment", "determined by one gene", "purely learned", "fixed at conception"], "A", "Complex traits.", "Heredity"],
        ["HARD", "Changes in gene expression without DNA sequence change are studied in", ["epigenetics", "phenomenology", "psychometrics", "ethology"], "A", "Methylation.", "Heredity"],
        ["HARD", "Tinbergen's four questions concern causation, development, function and", ["evolution (phylogeny)", "culture", "language", "learning only"], "A", "1963.", "Ethology"],
      ],
    },
    "Nervous system and brain structures": {
      lesson: [
        { id: "ns", type: "text", heading: "Divisions", body: "Central nervous system: brain and spinal cord. Peripheral nervous system: somatic (voluntary muscles, senses) and autonomic — sympathetic (fight or flight: increases heart rate, dilates pupils) and parasympathetic (rest and digest)." },
        { id: "br", type: "table", caption: "Brain structures", headers: ["Structure", "Function"], rows: [["Medulla, pons", "Breathing, heart rate; sleep and arousal relay"], ["Cerebellum", "Coordination, balance, motor learning"], ["Reticular formation", "Arousal and attention"], ["Thalamus", "Sensory relay (except smell)"], ["Hypothalamus", "Hunger, thirst, temperature, sex; controls pituitary"], ["Limbic system", "Amygdala (fear, emotion), hippocampus (memory formation)"], ["Cerebral cortex", "Frontal (planning, motor, Broca's area), parietal (somatosensory), temporal (hearing, Wernicke's), occipital (vision)"], ["Corpus callosum", "Connects the hemispheres"]] },
      ],
      mcqs: [
        ["EASY", "The 'fight or flight' response is controlled by the", ["sympathetic nervous system", "parasympathetic nervous system", "somatic nervous system", "cerebellum"], "A", "Autonomic.", "Divisions"],
        ["EASY", "Balance and motor coordination depend mainly on the", ["cerebellum", "thalamus", "occipital lobe", "medulla"], "A", "Structure.", "Brain"],
        ["MEDIUM", "The sensory relay station for all senses except smell is the", ["thalamus", "hypothalamus", "amygdala", "pons"], "A", "Relay.", "Brain"],
        ["MEDIUM", "Visual processing occurs primarily in the", ["occipital lobe", "temporal lobe", "frontal lobe", "parietal lobe"], "A", "Lobes.", "Cortex"],
        ["HARD", "The hypothalamus regulates", ["hunger, thirst and body temperature", "fine motor skill", "language comprehension", "visual recognition"], "A", "Homeostasis.", "Brain"],
        ["HARD", "Damage to the hippocampus mainly impairs", ["formation of new declarative memories", "balance", "vision", "hearing"], "A", "Patient H.M.", "Limbic system"],
      ],
    },
    "Neurons and synaptic transmission": {
      lesson: [
        { id: "txt", type: "text", heading: "Neurons", body: "Neurons have dendrites (receive), a cell body (soma), an axon (often myelinated, with nodes of Ranvier) and axon terminals. Types: sensory (afferent), motor (efferent) and interneurons; glial cells support them. Resting potential is about −70 mV, maintained by the sodium–potassium pump. When depolarisation reaches threshold, an action potential fires: Na⁺ rushes in, then K⁺ flows out (repolarisation), followed by a refractory period. It obeys the all-or-none law; intensity is coded by firing rate. Myelin allows saltatory conduction (faster)." },
        { id: "syn", type: "text", heading: "Synaptic transmission", body: "At chemical synapses the action potential triggers Ca²⁺ influx and release of neurotransmitter from vesicles into the synaptic cleft; it binds receptors on the postsynaptic membrane, producing excitatory (EPSP) or inhibitory (IPSP) potentials that summate spatially and temporally. Transmitters are cleared by reuptake or enzymatic breakdown." },
      ],
      mcqs: [
        ["EASY", "The part of the neuron that receives signals is the", ["dendrite", "axon terminal", "myelin sheath", "node of Ranvier"], "A", "Input.", "Neurons"],
        ["EASY", "The resting membrane potential is about", ["−70 mV", "+40 mV", "0 mV", "−200 mV"], "A", "Value.", "Neurons"],
        ["MEDIUM", "The all-or-none law means an action potential", ["either fires fully or not at all", "varies in size with stimulus", "never repeats", "always inhibits"], "A", "Threshold.", "Action potential"],
        ["MEDIUM", "Saltatory conduction occurs in", ["myelinated axons", "dendrites", "unmyelinated axons only", "synaptic clefts"], "A", "Jumping between nodes.", "Neurons"],
        ["HARD", "Neurotransmitter release is triggered by influx of", ["calcium ions", "sodium ions only", "chloride ions", "potassium ions"], "A", "Ca²⁺.", "Synapse"],
        ["HARD", "Summation of postsynaptic potentials over time from one synapse is", ["temporal summation", "spatial summation", "reuptake", "saltatory conduction"], "A", "Integration.", "Synapse"],
      ],
    },
    Neurotransmitters: {
      lesson: [
        { id: "tab", type: "table", caption: "Major neurotransmitters", headers: ["Transmitter", "Functions and links"], rows: [["Acetylcholine", "Muscle action, memory; deficits in Alzheimer's"], ["Dopamine", "Reward, movement, attention; Parkinson's (loss), schizophrenia (excess hypothesis)"], ["Serotonin", "Mood, sleep, appetite; depression (SSRIs)"], ["Norepinephrine", "Arousal, alertness; depression, stress"], ["GABA", "Main inhibitory transmitter; anxiety (benzodiazepines enhance GABA)"], ["Glutamate", "Main excitatory transmitter; learning (LTP)"], ["Endorphins", "Pain relief, pleasure"]] },
      ],
      mcqs: [
        ["EASY", "The main inhibitory neurotransmitter in the brain is", ["GABA", "glutamate", "dopamine", "acetylcholine"], "A", "Inhibition.", "Transmitters"],
        ["EASY", "Endorphins are associated with", ["pain relief", "muscle contraction", "visual processing", "memory loss"], "A", "Natural opioids.", "Transmitters"],
        ["MEDIUM", "Parkinson's disease involves loss of neurons producing", ["dopamine", "serotonin", "GABA", "glutamate"], "A", "Substantia nigra.", "Disorders"],
        ["MEDIUM", "SSRIs used for depression increase the availability of", ["serotonin", "dopamine", "acetylcholine", "GABA"], "A", "Reuptake inhibition.", "Disorders"],
        ["HARD", "Alzheimer's disease is associated with deficits in", ["acetylcholine", "dopamine", "endorphins", "histamine"], "A", "Cholinergic hypothesis.", "Disorders"],
        ["HARD", "Long-term potentiation in learning depends mainly on", ["glutamate", "GABA", "serotonin", "endorphins"], "A", "NMDA receptors.", "Transmitters"],
      ],
    },
    "Hemispheric lateralisation": {
      lesson: [
        { id: "txt", type: "text", heading: "Split brain and specialisation", body: "Each hemisphere controls the opposite side of the body (contralateral control). In most people the left hemisphere specialises in language (speech, grammar), sequential and analytic processing; the right in spatial abilities, face recognition, emotional prosody and holistic processing. Sperry and Gazzaniga's split-brain studies (corpus callosum severed for epilepsy) showed that information presented only to the right hemisphere (left visual field) cannot be named but can be identified with the left hand. Dichotic listening shows a right-ear advantage for speech. Lateralisation differs by handedness and develops over childhood; popular 'left-brained vs right-brained' personality claims are exaggerated." },
      ],
      mcqs: [
        ["EASY", "In most people, language is lateralised to the", ["left hemisphere", "right hemisphere", "cerebellum", "brain stem"], "A", "Broca, Wernicke.", "Lateralisation"],
        ["EASY", "Split-brain research was pioneered by", ["Roger Sperry", "Wilder Penfield", "Paul Broca", "Donald Hebb"], "A", "Nobel 1981.", "Split brain"],
        ["MEDIUM", "In split-brain patients, an object shown only to the left visual field", ["cannot be named but can be picked with the left hand", "can be named easily", "is not seen at all", "is seen by both hemispheres"], "A", "Right hemisphere.", "Split brain"],
        ["MEDIUM", "Face recognition is more strongly associated with the", ["right hemisphere", "left hemisphere", "medulla", "corpus callosum"], "A", "Specialisation.", "Lateralisation"],
        ["HARD", "Dichotic listening typically shows a right-ear advantage for", ["speech sounds", "music only", "environmental noises", "tones"], "A", "Left hemisphere.", "Methods"],
        ["HARD", "The structure cut in split-brain surgery is the", ["corpus callosum", "pons", "hippocampus", "optic nerve"], "A", "Epilepsy.", "Split brain"],
      ],
    },
    "Endocrine system and hormonal regulation of behaviour": {
      lesson: [
        { id: "tab", type: "table", caption: "Glands and hormones", headers: ["Gland", "Hormones and effects"], rows: [["Pituitary ('master gland')", "Growth hormone, ACTH, TSH, gonadotropins, prolactin, oxytocin (bonding), vasopressin"], ["Thyroid", "Thyroxine: metabolism; hypothyroidism → lethargy, cretinism"], ["Adrenal", "Cortisol (stress), adrenaline and noradrenaline (arousal)"], ["Pancreas", "Insulin and glucagon: blood sugar"], ["Gonads", "Testosterone, oestrogen, progesterone: sexual development and behaviour"], ["Pineal", "Melatonin: sleep–wake rhythm"]] },
        { id: "hpa", type: "callout", variant: "note", body: "The HPA axis (hypothalamus → CRH → pituitary → ACTH → adrenal cortex → cortisol) regulates the stress response; hormones act slower and longer than neurotransmitters and influence aggression, mood, maternal behaviour and sexual behaviour." },
      ],
      mcqs: [
        ["EASY", "The 'master gland' is the", ["pituitary", "thyroid", "pineal", "adrenal"], "A", "Controls others.", "Glands"],
        ["EASY", "Melatonin, which regulates sleep, is secreted by the", ["pineal gland", "thyroid", "pancreas", "adrenal medulla"], "A", "Circadian.", "Glands"],
        ["MEDIUM", "The main stress hormone from the adrenal cortex is", ["cortisol", "insulin", "thyroxine", "oxytocin"], "A", "HPA axis.", "Stress"],
        ["MEDIUM", "Oxytocin is associated with", ["social bonding and childbirth", "blood sugar", "metabolic rate", "sleep"], "A", "Bonding hormone.", "Hormones"],
        ["HARD", "In the HPA axis, the pituitary releases", ["ACTH", "CRH", "cortisol", "TSH only"], "A", "Sequence.", "Stress"],
        ["HARD", "Underactivity of the thyroid typically produces", ["lethargy and slowed metabolism", "anxiety and weight loss", "hyperactivity", "insomnia"], "A", "Hypothyroidism.", "Hormones"],
      ],
    },
    "Biological bases of motivation, emotion and memory": {
      lesson: [
        { id: "mot", type: "text", heading: "Motivation", body: "Hunger: lateral hypothalamus (start eating) and ventromedial hypothalamus (satiety), signals from glucose, insulin, ghrelin (hunger) and leptin (fat stores). Thirst: osmotic and hypovolaemic thirst. Sleep: circadian rhythm controlled by the suprachiasmatic nucleus; NREM stages and REM sleep (dreaming, paradoxical sleep) in ~90-minute cycles. Sex: hormones and hypothalamus; Masters and Johnson's sexual response cycle." },
        { id: "em", type: "text", heading: "Emotion and memory", body: "The limbic system (Papez circuit; MacLean) underlies emotion: the amygdala detects threat and forms fear memories (LeDoux's fast 'low road'); prefrontal cortex regulates emotion. Memory: hippocampus consolidates declarative memories (H.M.); cerebellum and basal ganglia support procedural memory; long-term potentiation (Hebb: 'cells that fire together wire together') is a cellular basis of learning." },
      ],
      mcqs: [
        ["EASY", "Satiety is associated with the", ["ventromedial hypothalamus", "lateral hypothalamus", "cerebellum", "occipital lobe"], "A", "Lesions cause overeating.", "Hunger"],
        ["EASY", "Dreaming occurs mainly during", ["REM sleep", "stage 1 NREM only", "deep slow-wave sleep only", "wakefulness"], "A", "Paradoxical sleep.", "Sleep"],
        ["MEDIUM", "The hormone signalling hunger from the stomach is", ["ghrelin", "leptin", "insulin", "melatonin"], "A", "Gut hormone.", "Hunger"],
        ["MEDIUM", "Fear conditioning depends critically on the", ["amygdala", "cerebellum", "thalamus only", "occipital cortex"], "A", "LeDoux.", "Emotion"],
        ["HARD", "The circadian clock is located in the", ["suprachiasmatic nucleus", "amygdala", "hippocampus", "medulla"], "A", "Hypothalamus.", "Sleep"],
        ["HARD", "Hebb's principle 'cells that fire together wire together' underlies", ["synaptic plasticity in learning", "neurotransmitter synthesis", "sleep cycles", "hormone release"], "A", "LTP.", "Memory"],
      ],
    },
    "Methods of physiological psychology": {
      lesson: [
        { id: "tab", type: "table", caption: "Methods", headers: ["Category", "Method"], rows: [["Invasive: anatomical", "Staining and tracing of neural pathways, histology"], ["Degeneration techniques", "Tracing pathways by degeneration after damage"], ["Lesion techniques", "Surgical, electrolytic, chemical (neurotoxin) or reversible (cooling) lesions; natural lesions in patients"], ["Chemical methods", "Drug administration, microdialysis, agonists/antagonists"], ["Microelectrode studies", "Single-unit recording (Hubel and Wiesel), electrical stimulation (Penfield)"], ["Non-invasive: EEG/ERP", "Scalp electrical activity; excellent temporal resolution"], ["Scanning methods", "CT, MRI (structure); PET, fMRI (BOLD signal, function); MEG; TMS (temporary disruption)"]] },
      ],
      mcqs: [
        ["EASY", "EEG records", ["electrical activity of the brain from the scalp", "blood flow", "brain structure only", "hormone levels"], "A", "Electrodes.", "Non-invasive"],
        ["EASY", "fMRI measures brain activity through the", ["BOLD signal (blood oxygenation)", "electrical currents", "radioactive tracers", "magnetic pulses causing disruption"], "A", "Haemodynamic.", "Scanning"],
        ["MEDIUM", "The method with the best temporal resolution is", ["EEG/ERP", "fMRI", "PET", "CT"], "A", "Milliseconds.", "Non-invasive"],
        ["MEDIUM", "Recording the activity of individual neurons uses", ["microelectrodes (single-unit recording)", "CT scans", "EEG caps", "questionnaires"], "A", "Hubel and Wiesel.", "Invasive"],
        ["HARD", "Transcranial magnetic stimulation is used to", ["temporarily disrupt activity in a cortical region", "measure blood oxygen", "image bone", "record hormones"], "A", "Virtual lesion.", "Scanning"],
        ["HARD", "PET scanning relies on", ["radioactive tracers", "magnetic resonance of hydrogen", "scalp electrodes", "X-ray absorption only"], "A", "Positron emission.", "Scanning"],
      ],
    },
    "Behaviour genetics: chromosomal anomalies, twin and adoption studies": {
      lesson: [
        { id: "ca", type: "table", caption: "Chromosomal anomalies", headers: ["Condition", "Karyotype and features"], rows: [["Down syndrome", "Trisomy 21; intellectual disability, characteristic features"], ["Turner syndrome", "XO; female, short stature, spatial difficulties"], ["Klinefelter syndrome", "XXY; male, infertility, sometimes verbal difficulties"], ["Fragile X", "X-linked; leading inherited cause of intellectual disability"], ["PKU (gene, not chromosome)", "Recessive; preventable intellectual disability through diet"]] },
        { id: "tw", type: "text", heading: "Nature–nurture methods", body: "Twin studies compare monozygotic (100% shared genes) and dizygotic (~50%) twins; higher MZ concordance indicates heritability. Falconer's estimate h² ≈ 2(r_MZ − r_DZ). Adoption studies compare adoptees with biological and adoptive parents. Heritability is a population statistic, not a measure of individual determination, and depends on environmental variation. Current view: interaction and correlation of genes and environment (passive, evocative, active)." },
        { id: "ex", type: "example", title: "Falconer", question: "r_MZ = 0.8, r_DZ = 0.5.", steps: ["h² = 2 × 0.3"], answer: "h² ≈ 0.6" },
      ],
      mcqs: [
        ["EASY", "Down syndrome results from", ["trisomy 21", "XO karyotype", "XXY karyotype", "a single recessive gene"], "A", "Extra chromosome.", "Anomalies"],
        ["EASY", "Monozygotic twins share approximately", ["100% of their genes", "50% of their genes", "25% of their genes", "no genes"], "A", "Identical.", "Twin studies"],
        ["MEDIUM", "Klinefelter syndrome has the karyotype", ["XXY", "XO", "XYY only", "XXX"], "A", "Male.", "Anomalies"],
        ["MEDIUM", "With r_MZ = 0.8 and r_DZ = 0.5, Falconer's heritability is about", ["0.6", "0.3", "0.8", "1.3"], "A", "2(0.3).", "Twin studies"],
        ["HARD", "Heritability is best understood as", ["the proportion of trait variance in a population attributable to genetic variance", "the degree to which an individual's trait is genetic", "fixed for all populations", "the same as inheritance"], "A", "Population statistic.", "Nature–nurture"],
        ["HARD", "Children seeking environments that suit their genetic tendencies illustrates", ["active gene–environment correlation", "passive correlation", "evocative correlation", "epigenesis"], "A", "Scarr and McCartney.", "Nature–nurture"],
      ],
    },
  },

  "Perception, Learning, Memory and Forgetting": {
    "Sensation, thresholds and adaptation": {
      lesson: [
        { id: "txt", type: "text", heading: "Psychophysics", body: "Sensation is the detection of physical energy by receptors (transduction). Absolute threshold: minimum intensity detected 50% of the time. Difference threshold (JND): smallest detectable difference. Weber's law: ΔI/I = k (constant fraction). Fechner's law: sensation ∝ log(stimulus intensity); Stevens' power law: S = kIⁿ. Signal detection theory separates sensitivity (d') from response bias (criterion), with hits, misses, false alarms and correct rejections. Sensory adaptation: decreased responsiveness to constant stimulation (e.g. not noticing a smell after a while)." },
        { id: "ex", type: "example", title: "Weber's law", question: "Weber fraction 0.02 for weight; standard 100 g and 500 g.", steps: ["JND = 0.02 × 100 = 2 g", "JND = 0.02 × 500 = 10 g"], answer: "2 g and 10 g" },
      ],
      mcqs: [
        ["EASY", "The minimum stimulus intensity detected 50% of the time is the", ["absolute threshold", "difference threshold", "JND only", "sensory adaptation"], "A", "Definition.", "Thresholds"],
        ["EASY", "Not noticing a constant smell after some time is", ["sensory adaptation", "habituation of memory", "perceptual constancy", "illusion"], "A", "Receptors.", "Adaptation"],
        ["MEDIUM", "With a Weber fraction of 0.02, the JND for a 500 g weight is", ["10 g", "2 g", "25 g", "0.02 g"], "A", "0.02 × 500.", "Weber"],
        ["MEDIUM", "Signal detection theory separates sensitivity from", ["response bias", "absolute threshold", "adaptation", "transduction"], "A", "d' and criterion.", "SDT"],
        ["HARD", "Fechner's law states that sensation is proportional to the", ["logarithm of stimulus intensity", "square of intensity", "intensity itself", "inverse of intensity"], "A", "1860.", "Psychophysics"],
        ["HARD", "In signal detection, saying 'yes' when no signal is present is a", ["false alarm", "hit", "miss", "correct rejection"], "A", "Outcomes.", "SDT"],
      ],
    },
    "Sensory systems": {
      lesson: [
        { id: "tab", type: "table", caption: "Senses", headers: ["Sense", "Receptors and key facts"], rows: [["Vision", "Rods (dim light, periphery) and cones (colour, fovea); trichromatic theory (Young–Helmholtz) and opponent-process theory (Hering); blind spot; feature detectors"], ["Hearing", "Hair cells on the basilar membrane; place theory (high pitch) and frequency theory (low pitch); loudness in decibels"], ["Touch and pain", "Skin receptors; gate-control theory of pain (Melzack and Wall)"], ["Smell and taste", "Olfactory receptors (direct to olfactory bulb); five tastes incl. umami"], ["Kinesthesis", "Body position via proprioceptors in muscles and joints"], ["Vestibular", "Balance via semicircular canals and vestibular sacs"]] },
      ],
      mcqs: [
        ["EASY", "Colour vision depends mainly on", ["cones", "rods", "hair cells", "olfactory receptors"], "A", "Retina.", "Vision"],
        ["EASY", "The sense of balance is called the", ["vestibular sense", "kinesthetic sense", "olfactory sense", "gustatory sense"], "A", "Inner ear.", "Vestibular"],
        ["MEDIUM", "The theory that a neural 'gate' in the spinal cord modulates pain is", ["gate-control theory", "opponent-process theory", "place theory", "trichromatic theory"], "A", "Melzack and Wall.", "Pain"],
        ["MEDIUM", "Afterimages in complementary colours support", ["opponent-process theory", "trichromatic theory only", "place theory", "frequency theory"], "A", "Hering.", "Vision"],
        ["HARD", "Place theory of hearing best explains perception of", ["high-pitched sounds", "low-pitched sounds", "loudness only", "sound localisation only"], "A", "Basilar membrane location.", "Hearing"],
        ["HARD", "The sense of body position from muscles and joints is", ["kinesthesis", "vestibular sense", "nociception", "olfaction"], "A", "Proprioception.", "Kinesthesis"],
      ],
    },
    "Attention and perception": {
      lesson: [
        { id: "txt", type: "text", heading: "Attention", body: "Attention selects information for further processing. Selective attention: Cherry's cocktail party effect; Broadbent's early filter model; Treisman's attenuation model; Deutsch and Deutsch's late selection. Divided attention and capacity models (Kahneman). Treisman's feature integration theory: preattentive feature detection then focused attention binds features (conjunction search is slow). Phenomena: inattentional blindness (gorilla study), change blindness, attentional blink, Stroop effect. Determinants: external (intensity, novelty, movement, contrast) and internal (motives, set, interest). Attention shapes perception — the organisation and interpretation of sensory input through bottom-up and top-down processing." },
      ],
      mcqs: [
        ["EASY", "Hearing your name in a noisy party illustrates the", ["cocktail party effect", "Stroop effect", "attentional blink", "change blindness"], "A", "Cherry.", "Selective attention"],
        ["EASY", "Failing to see an unexpected gorilla while counting passes is", ["inattentional blindness", "change blindness", "sensory adaptation", "illusion"], "A", "Simons and Chabris.", "Phenomena"],
        ["MEDIUM", "Broadbent's model places the attentional filter", ["early, before meaning is analysed", "after full semantic analysis", "at the motor response", "nowhere"], "A", "1958.", "Models"],
        ["MEDIUM", "Treisman's attenuation model holds that unattended messages are", ["weakened but not blocked", "completely blocked", "fully processed", "forgotten instantly"], "A", "Attenuation.", "Models"],
        ["HARD", "Feature integration theory predicts that conjunction search is", ["slow and serial", "fast and parallel", "independent of set size", "automatic"], "A", "Binding.", "Models"],
        ["HARD", "Naming the ink colour of colour words is slowed in the", ["Stroop effect", "McGurk effect", "Hawthorne effect", "Zeigarnik effect"], "A", "Interference.", "Phenomena"],
      ],
    },
    "Perceptual organisation, depth perception and illusions": {
      lesson: [
        { id: "ges", type: "text", heading: "Gestalt principles", body: "'The whole is different from the sum of its parts.' Figure–ground organisation; grouping by proximity, similarity, continuity, closure, common fate, symmetry; Prägnanz (simplicity). Perceptual constancies: size, shape, brightness, colour." },
        { id: "dep", type: "table", caption: "Depth cues", headers: ["Type", "Cues"], rows: [["Binocular", "Retinal disparity, convergence"], ["Monocular (pictorial)", "Linear perspective, relative size, interposition (overlap), texture gradient, aerial perspective, shading, height in the visual field"], ["Monocular (motion)", "Motion parallax, accommodation"]] },
        { id: "ill", type: "callout", variant: "note", body: "Illusions: Müller-Lyer (explained by misapplied size constancy/carpentered world), Ponzo, Ames room, moon illusion, Necker cube (reversible figure); phi phenomenon (apparent motion, Wertheimer). Visual cliff (Gibson and Walk) shows early depth perception." },
      ],
      mcqs: [
        ["EASY", "Seeing a dashed circle as complete illustrates", ["closure", "proximity", "similarity", "common fate"], "A", "Gestalt.", "Gestalt"],
        ["EASY", "A binocular depth cue is", ["retinal disparity", "linear perspective", "interposition", "texture gradient"], "A", "Two eyes.", "Depth"],
        ["MEDIUM", "Apparent motion from flashing lights is the", ["phi phenomenon", "Müller-Lyer illusion", "Ponzo illusion", "moon illusion"], "A", "Wertheimer.", "Illusions"],
        ["MEDIUM", "The visual cliff experiment was conducted by", ["Gibson and Walk", "Hubel and Wiesel", "Sperry and Gazzaniga", "Simons and Chabris"], "A", "1960.", "Depth"],
        ["HARD", "Nearer objects appearing to move faster as you travel is", ["motion parallax", "convergence", "accommodation", "aerial perspective"], "A", "Motion cue.", "Depth"],
        ["HARD", "Cross-cultural research suggests susceptibility to the Müller-Lyer illusion is greater among people from", ["'carpentered' environments", "open rural environments", "all cultures equally", "no culture"], "A", "Segall et al.", "Illusions"],
      ],
    },
    "Classical conditioning": {
      lesson: [
        { id: "txt", type: "text", heading: "Pavlov", body: "An unconditioned stimulus (UCS: food) produces an unconditioned response (UCR: salivation). Repeated pairing of a neutral stimulus (bell) with the UCS makes it a conditioned stimulus (CS) that elicits a conditioned response (CR). Acquisition is best with forward (delay) conditioning and short CS–UCS intervals. Extinction: CR weakens when CS is presented without UCS; spontaneous recovery after rest. Generalisation and discrimination. Higher-order conditioning. Watson and Rayner's 'Little Albert' (conditioned fear). Garcia's taste aversion (one trial, long delay, biological preparedness). Rescorla: contingency/predictiveness matters, not mere contiguity. Applications: phobias, systematic desensitisation." },
      ],
      mcqs: [
        ["EASY", "In Pavlov's experiment, the bell after conditioning is the", ["conditioned stimulus", "unconditioned stimulus", "unconditioned response", "conditioned response"], "A", "CS.", "Pavlov"],
        ["EASY", "Weakening of the CR when the CS is presented alone is", ["extinction", "generalisation", "spontaneous recovery", "acquisition"], "A", "Definition.", "Phenomena"],
        ["MEDIUM", "Reappearance of an extinguished CR after a rest is", ["spontaneous recovery", "discrimination", "higher-order conditioning", "shaping"], "A", "Phenomenon.", "Phenomena"],
        ["MEDIUM", "The 'Little Albert' study conditioned", ["fear of a white rat", "salivation", "pecking", "lever pressing"], "A", "Watson and Rayner.", "Applications"],
        ["HARD", "Garcia's taste aversion studies showed that conditioning", ["can occur in one trial with long delays", "requires many trials", "needs short intervals always", "works for any stimulus equally"], "A", "Preparedness.", "Limits"],
        ["HARD", "Rescorla showed that conditioning depends on", ["the CS predicting the UCS (contingency)", "mere contiguity", "reinforcement schedules", "observation"], "A", "1968.", "Theory"],
      ],
    },
    "Operant conditioning": {
      lesson: [
        { id: "txt", type: "text", heading: "Thorndike and Skinner", body: "Thorndike's law of effect: responses followed by satisfying consequences are strengthened (puzzle box, trial-and-error). Skinner's operant conditioning: positive reinforcement (adding a pleasant stimulus), negative reinforcement (removing an aversive stimulus) — both increase behaviour; positive punishment (adding aversive) and negative punishment (removing pleasant) decrease it. Shaping by successive approximations; primary vs secondary reinforcers; token economies." },
        { id: "sch", type: "table", caption: "Schedules of reinforcement", headers: ["Schedule", "Pattern"], rows: [["Continuous", "Fast acquisition, fast extinction"], ["Fixed ratio", "High rate with post-reinforcement pause"], ["Variable ratio", "Highest, steady rate; most resistant to extinction (gambling)"], ["Fixed interval", "Scalloped pattern"], ["Variable interval", "Moderate steady rate"]] },
      ],
      mcqs: [
        ["EASY", "Thorndike's principle that satisfying consequences strengthen responses is the", ["law of effect", "law of exercise only", "Premack principle", "Yerkes–Dodson law"], "A", "Puzzle box.", "Thorndike"],
        ["EASY", "Removing an aversive stimulus to increase behaviour is", ["negative reinforcement", "positive punishment", "negative punishment", "extinction"], "A", "Definition.", "Reinforcement"],
        ["MEDIUM", "Reinforcing successive approximations to a target behaviour is", ["shaping", "chaining only", "generalisation", "extinction"], "A", "Skinner.", "Techniques"],
        ["MEDIUM", "Slot machines pay off on a", ["variable ratio schedule", "fixed interval schedule", "fixed ratio schedule", "continuous schedule"], "A", "Unpredictable.", "Schedules"],
        ["HARD", "The schedule producing a scalloped response pattern is", ["fixed interval", "variable ratio", "variable interval", "continuous"], "A", "Pause then speed up.", "Schedules"],
        ["HARD", "Taking away a teenager's phone to reduce misbehaviour is", ["negative punishment", "negative reinforcement", "positive punishment", "positive reinforcement"], "A", "Removing pleasant.", "Reinforcement"],
      ],
    },
    "Social and cognitive learning": {
      lesson: [
        { id: "txt", type: "text", heading: "Beyond conditioning", body: "Bandura's social learning (observational learning): Bobo doll studies showed children imitate aggressive models. Processes: attention, retention, reproduction, motivation; vicarious reinforcement; self-efficacy. Cognitive learning: Köhler's insight learning in chimpanzees (sudden solution, 'aha'); Tolman's latent learning and cognitive maps in rats (learning without reinforcement shown when reward is introduced); learning sets (Harlow, 'learning to learn'); Gestalt view of problem solving." },
      ],
      mcqs: [
        ["EASY", "The Bobo doll studies were conducted by", ["Albert Bandura", "B. F. Skinner", "Edward Tolman", "Wolfgang Köhler"], "A", "1961.", "Observational learning"],
        ["EASY", "Köhler's chimpanzees solving problems suddenly demonstrated", ["insight learning", "classical conditioning", "latent learning", "shaping"], "A", "Aha.", "Insight"],
        ["MEDIUM", "Tolman's rats learning a maze without reward showed", ["latent learning", "insight", "extinction", "spontaneous recovery"], "A", "Cognitive maps.", "Latent learning"],
        ["MEDIUM", "Bandura's four processes of observational learning are attention, retention, reproduction and", ["motivation", "extinction", "generalisation", "punishment"], "A", "Model.", "Observational learning"],
        ["HARD", "Harlow's monkeys improving across problems showed", ["learning sets (learning to learn)", "imprinting", "taste aversion", "latent inhibition"], "A", "1949.", "Cognitive learning"],
        ["HARD", "Learning from seeing others rewarded is", ["vicarious reinforcement", "negative reinforcement", "primary reinforcement", "shaping"], "A", "Bandura.", "Observational learning"],
      ],
    },
    "Memory: encoding, storage, retrieval and models": {
      lesson: [
        { id: "mod", type: "table", caption: "Models", headers: ["Model", "Key features"], rows: [["Atkinson–Shiffrin multi-store", "Sensory memory (iconic ~0.5 s, echoic ~2–4 s) → short-term (7 ± 2 items, ~18–30 s; Miller; chunking) → long-term"], ["Baddeley–Hitch working memory", "Central executive, phonological loop, visuospatial sketchpad, episodic buffer"], ["Levels of processing (Craik and Lockhart)", "Deep (semantic) processing yields better retention than shallow"], ["Long-term memory systems (Tulving, Squire)", "Explicit: episodic, semantic; implicit: procedural, priming"], ["Connectionist/PDP", "Distributed representations"]] },
        { id: "ret", type: "text", heading: "Retrieval and reconstruction", body: "Retrieval via recall, recognition and relearning (savings). Encoding specificity and context-/state-dependent memory; serial position effect (primacy, recency). Bartlett's 'War of the Ghosts' showed memory is reconstructive, guided by schemas. Loftus's misinformation effect and false memories; flashbulb memories are vivid but not always accurate." },
      ],
      mcqs: [
        ["EASY", "Short-term memory capacity is about", ["7 ± 2 items", "100 items", "1 item", "unlimited"], "A", "Miller 1956.", "Models"],
        ["EASY", "The multi-store model was proposed by", ["Atkinson and Shiffrin", "Baddeley and Hitch", "Craik and Lockhart", "Tulving and Thomson"], "A", "1968.", "Models"],
        ["MEDIUM", "Better recall of first and last items in a list is the", ["serial position effect", "misinformation effect", "levels effect", "Zeigarnik effect"], "A", "Primacy and recency.", "Retrieval"],
        ["MEDIUM", "Bartlett showed that memory is", ["reconstructive", "a perfect recording", "purely sensory", "unaffected by culture"], "A", "War of the Ghosts.", "Retrieval"],
        ["HARD", "The component of working memory that integrates information across systems is the", ["episodic buffer", "phonological loop", "visuospatial sketchpad", "iconic store"], "A", "Added 2000.", "Models"],
        ["HARD", "Memory for general knowledge such as 'Paris is in France' is", ["semantic memory", "episodic memory", "procedural memory", "sensory memory"], "A", "Tulving.", "Models"],
      ],
    },
    Forgetting: {
      lesson: [
        { id: "txt", type: "text", heading: "Why we forget", body: "Ebbinghaus (nonsense syllables; savings method) showed the forgetting curve: rapid loss soon after learning, then slower decline. Theories: trace decay (memory traces fade with time and disuse); interference — proactive (old learning interferes with new) and retroactive (new learning interferes with old), shown by Jenkins and Dallenbach (less forgetting after sleep); encoding failure (information never stored: details of a coin); retrieval failure (cue-dependent forgetting; tip-of-the-tongue); motivated forgetting (repression). Consolidation failure explains retrograde amnesia. Overlearning and spaced practice reduce forgetting." },
      ],
      mcqs: [
        ["EASY", "The forgetting curve was first described by", ["Hermann Ebbinghaus", "Frederic Bartlett", "Elizabeth Loftus", "Endel Tulving"], "A", "1885.", "Ebbinghaus"],
        ["EASY", "Forgetting because new learning disrupts old memories is", ["retroactive interference", "proactive interference", "trace decay", "encoding failure"], "A", "Backward.", "Interference"],
        ["MEDIUM", "Being unable to recall what a coin looks like in detail illustrates", ["encoding failure", "retroactive interference", "repression", "consolidation"], "A", "Never stored.", "Theories"],
        ["MEDIUM", "Old phone numbers disrupting recall of a new one shows", ["proactive interference", "retroactive interference", "decay", "amnesia"], "A", "Forward.", "Interference"],
        ["HARD", "Jenkins and Dallenbach found less forgetting after sleep than waking, supporting", ["interference theory", "trace decay theory", "repression", "encoding failure"], "A", "1924.", "Interference"],
        ["HARD", "Ebbinghaus measured retention using the", ["savings (relearning) method", "recognition method only", "free recall of stories", "eyewitness reports"], "A", "Nonsense syllables.", "Ebbinghaus"],
      ],
    },
  },

  Cognition: {
    "Elements of thought and cognitive paradigms": {
      lesson: [
        { id: "txt", type: "text", heading: "Building blocks", body: "Thinking manipulates mental representations: concepts (mental categories; classical definitions vs prototypes vs exemplars; hierarchies: superordinate, basic level, subordinate — Rosch), propositions (units of meaning that can be true or false) and images (mental imagery; Shepard's mental rotation; Kosslyn's image scanning; the imagery debate with Pylyshyn). Schemas and scripts organise knowledge." },
        { id: "par", type: "text", heading: "Paradigms", body: "The information-processing approach treats the mind as a symbol-processing system with stages, capacities and serial/parallel processing (computer metaphor, cognitive revolution of the 1950s–60s). The ecological approach (Gibson; Neisser's Cognition and Reality) studies cognition in natural environments: direct perception and affordances. Connectionism models cognition with neural networks; embodied and situated cognition emphasise body and context." },
      ],
      mcqs: [
        ["EASY", "Mental categories that group similar objects are", ["concepts", "propositions", "images", "algorithms"], "A", "Definition.", "Elements"],
        ["EASY", "The information-processing approach compares the mind to a", ["computer", "telephone switchboard only", "steam engine", "garden"], "A", "Metaphor.", "Paradigms"],
        ["MEDIUM", "The best example of a category is its", ["prototype", "exemplar only", "definition", "schema"], "A", "Rosch.", "Concepts"],
        ["MEDIUM", "Gibson's concept of what the environment offers an organism for action is", ["affordances", "schemas", "heuristics", "propositions"], "A", "Ecological.", "Paradigms"],
        ["HARD", "Shepard and Metzler's mental rotation studies showed that reaction time", ["increases with angle of rotation", "is constant", "decreases with angle", "depends only on colour"], "A", "Analogue imagery.", "Imagery"],
        ["HARD", "Neisser's later work criticised lab cognition for lacking", ["ecological validity", "reliability", "computer models", "statistics"], "A", "1976.", "Paradigms"],
      ],
    },
    "Problem solving and metacognition": {
      lesson: [
        { id: "txt", type: "text", heading: "Solving problems", body: "Problems are well-defined or ill-defined. Newell and Simon modelled problem solving as search through a problem space from an initial state to a goal state using operators. Strategies: algorithms (guarantee a solution), heuristics (shortcuts: means–ends analysis, working backward, hill climbing, analogy), trial and error, insight. Stages: preparation, incubation, illumination, verification (Wallas). Obstacles: mental set (Luchins's water jar), functional fixedness (Duncker's candle problem), confirmation bias, irrelevant information. Metacognition — knowing and regulating one's own thinking (Flavell): planning, monitoring and evaluating strategies — improves problem solving." },
      ],
      mcqs: [
        ["EASY", "A step-by-step procedure guaranteeing a solution is an", ["algorithm", "heuristic", "insight", "mental set"], "A", "Definition.", "Strategies"],
        ["EASY", "Thinking about one's own thinking is", ["metacognition", "functional fixedness", "incubation", "insight"], "A", "Flavell.", "Metacognition"],
        ["MEDIUM", "Duncker's candle problem demonstrates", ["functional fixedness", "mental set", "confirmation bias", "anchoring"], "A", "Box as container.", "Obstacles"],
        ["MEDIUM", "Luchins's water jar problems demonstrate", ["mental set", "functional fixedness", "insight", "availability heuristic"], "A", "Einstellung.", "Obstacles"],
        ["HARD", "Reducing the difference between current state and goal by subgoals is", ["means–ends analysis", "trial and error", "working backward only", "brainstorming"], "A", "Newell and Simon.", "Strategies"],
        ["HARD", "Wallas's four stages of creative problem solving are preparation, incubation, illumination and", ["verification", "fixation", "elaboration", "evaluation of others"], "A", "1926.", "Stages"],
      ],
    },
    "Decision making": {
      lesson: [
        { id: "txt", type: "text", heading: "Rational and bounded choice", body: "Normative models (expected utility) assume rational choice; Simon's bounded rationality and satisficing describe choosing the first adequate option. Tversky and Kahneman's heuristics: availability (judging frequency by ease of recall), representativeness (similarity to a prototype; base-rate neglect, conjunction fallacy — 'Linda problem'), anchoring and adjustment. Framing effects: choices change with gain or loss frames. Prospect theory: value function concave for gains, convex for losses, loss aversion; probability weighting. Other biases: overconfidence, sunk cost, confirmation bias, hindsight bias. Dual-process theories (System 1 fast/intuitive, System 2 slow/deliberate)." },
      ],
      mcqs: [
        ["EASY", "Judging likelihood by how easily examples come to mind is the", ["availability heuristic", "representativeness heuristic", "anchoring heuristic", "framing effect"], "A", "Tversky and Kahneman.", "Heuristics"],
        ["EASY", "Choosing the first acceptable option is", ["satisficing", "optimising", "anchoring", "framing"], "A", "Simon.", "Bounded rationality"],
        ["MEDIUM", "The 'Linda problem' illustrates the", ["conjunction fallacy", "sunk cost fallacy", "availability heuristic", "hindsight bias"], "A", "Representativeness.", "Heuristics"],
        ["MEDIUM", "Prospect theory proposes that losses loom", ["larger than equivalent gains", "smaller than gains", "equal to gains", "irrelevant"], "A", "Loss aversion.", "Prospect theory"],
        ["HARD", "Preferring a treatment described as '90% survive' over '10% die' shows", ["a framing effect", "anchoring", "availability", "overconfidence"], "A", "Same outcome.", "Framing"],
        ["HARD", "Ignoring the prior probability of categories when judging is", ["base-rate neglect", "sunk cost", "anchoring", "satisficing"], "A", "Representativeness.", "Heuristics"],
      ],
    },
    "Theories of intelligence and emotional intelligence": {
      lesson: [
        { id: "tab", type: "table", caption: "Theories", headers: ["Theorist", "Theory"], rows: [["Spearman", "Two-factor: general ability g plus specific abilities s"], ["Thurstone", "Seven primary mental abilities (verbal comprehension, word fluency, number, space, memory, perceptual speed, reasoning)"], ["Jensen", "Level I (associative) and Level II (conceptual) abilities; emphasis on g and heritability"], ["Cattell (and Horn)", "Fluid (Gf) and crystallised (Gc) intelligence; CHC model with Carroll"], ["Gardner", "Multiple intelligences: linguistic, logical-mathematical, spatial, musical, bodily-kinaesthetic, interpersonal, intrapersonal, naturalist"], ["Sternberg", "Triarchic theory: analytical (componential), creative (experiential), practical (contextual)"], ["Guilford", "Structure of intellect: operations × contents × products"], ["Das (PASS)", "Planning, Attention, Simultaneous, Successive processing (J. P. Das)"]] },
        { id: "ei", type: "text", heading: "Emotional intelligence", body: "Salovey and Mayer (1990) defined EI as the ability to perceive, use, understand and manage emotions (ability model; MSCEIT); Goleman popularised a broader mixed model (self-awareness, self-regulation, motivation, empathy, social skills). Trait EI models (Petrides) treat it as personality." },
      ],
      mcqs: [
        ["EASY", "The two-factor theory of intelligence (g and s) was proposed by", ["Charles Spearman", "Howard Gardner", "Robert Sternberg", "L. L. Thurstone"], "A", "1904.", "Theories"],
        ["EASY", "Multiple intelligences theory was proposed by", ["Howard Gardner", "Raymond Cattell", "Arthur Jensen", "J. P. Das"], "A", "1983.", "Theories"],
        ["MEDIUM", "Cattell distinguished fluid intelligence from", ["crystallised intelligence", "emotional intelligence", "practical intelligence", "general intelligence"], "A", "Gf and Gc.", "Theories"],
        ["MEDIUM", "Sternberg's triarchic theory includes analytical, creative and", ["practical intelligence", "musical intelligence", "naturalist intelligence", "fluid intelligence"], "A", "Three parts.", "Theories"],
        ["HARD", "The PASS model of intelligence was developed by", ["J. P. Das", "Arthur Jensen", "J. P. Guilford", "Daniel Goleman"], "A", "Planning, Attention, Simultaneous, Successive.", "Theories"],
        ["HARD", "The original ability model of emotional intelligence was proposed by", ["Salovey and Mayer", "Daniel Goleman alone", "Petrides and Furnham", "Bar-On"], "A", "1990.", "Emotional intelligence"],
      ],
    },
    "Measuring intelligence and individual differences": {
      lesson: [
        { id: "txt", type: "text", heading: "Measurement", body: "Binet and Simon (1905) devised the first practical test to identify children needing special education, using mental age. Terman's Stanford–Binet (1916) introduced IQ = MA/CA × 100 (Stern). Wechsler's scales use deviation IQ (mean 100, SD 15) and index scores. Culture-fair tests (Raven's, Cattell's Culture Fair) reduce verbal and cultural content. IQ is normally distributed: about 68% between 85 and 115; intellectual disability is typically IQ below 70 with adaptive deficits (mild 50–69, moderate 35–49, severe 20–34, profound < 20); giftedness above 130. Individual differences reflect heredity, environment, SES, schooling; the Flynn effect is the rise in IQ scores across generations." },
      ],
      mcqs: [
        ["EASY", "The first practical intelligence test was developed by", ["Binet and Simon", "Wechsler", "Terman alone", "Spearman"], "A", "1905.", "History"],
        ["EASY", "About what percentage of people score between IQ 85 and 115?", ["68%", "95%", "50%", "99%"], "A", "±1 SD.", "Distribution"],
        ["MEDIUM", "The rise in average IQ scores over generations is the", ["Flynn effect", "Pygmalion effect", "Hawthorne effect", "Barnum effect"], "A", "Flynn.", "Individual differences"],
        ["MEDIUM", "The Stanford–Binet test was developed by", ["Lewis Terman", "David Wechsler", "Alfred Binet alone", "Raymond Cattell"], "A", "1916.", "History"],
        ["HARD", "Mild intellectual disability corresponds roughly to IQ", ["50–69", "35–49", "20–34", "below 20"], "A", "Classification.", "Distribution"],
        ["HARD", "Culture-fair tests attempt to minimise", ["verbal and culture-specific content", "reliability", "speed only", "non-verbal items"], "A", "Raven's.", "Measurement"],
      ],
    },
    "Heredity, environment, aptitude and creativity": {
      lesson: [
        { id: "txt", type: "text", heading: "Nature, nurture and related abilities", body: "Twin and adoption studies estimate the heritability of IQ at roughly 0.5 in adults (higher than in childhood), but environment — nutrition, schooling, SES, stimulation, cultural tools — matters greatly (Head Start, Abecedarian programme gains). Reaction range: genes set limits within which environment acts. Intelligence is general mental ability; aptitude is potential to acquire specific skills with training; achievement is acquired learning. Creativity involves divergent thinking (Guilford; fluency, flexibility, originality, elaboration; Torrance tests) rather than convergent thinking; the threshold hypothesis suggests intelligence above ~120 is necessary but not sufficient for creativity." },
      ],
      mcqs: [
        ["EASY", "Creativity is most associated with", ["divergent thinking", "convergent thinking", "rote memory", "reaction time"], "A", "Guilford.", "Creativity"],
        ["EASY", "Aptitude refers to", ["potential to acquire a skill with training", "past learning", "personality", "emotional state"], "A", "Definition.", "Aptitude"],
        ["MEDIUM", "The Torrance Tests measure", ["creative thinking", "intelligence quotient", "personality traits", "aptitude for clerical work"], "A", "TTCT.", "Creativity"],
        ["MEDIUM", "Heritability of IQ tends to", ["increase from childhood to adulthood", "decrease with age", "be zero", "be 100%"], "A", "Wilson effect.", "Heredity"],
        ["HARD", "The 'threshold hypothesis' states that above a certain IQ,", ["intelligence and creativity are only weakly related", "creativity always increases", "creativity disappears", "IQ predicts creativity perfectly"], "A", "Around 120.", "Creativity"],
        ["HARD", "The concept that genes set limits within which environment determines outcomes is", ["reaction range", "heritability", "epistasis", "canalisation only"], "A", "Gottesman.", "Heredity"],
      ],
    },
  },
};
