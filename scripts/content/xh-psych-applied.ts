// XH · Psychology: Personality, Motivation and Emotion, Social, Developmental, Clinical and Organisational, and Applied
// topics: lessons and practice MCQs (original content). Keyed by subject, then topic, exactly as in
// db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const XH_PSYCH_APPLIED: Record<string, Record<string, TopicContent>> = {
  Personality: {
    "Psychoanalytic theories of personality": {
      lesson: [
        { id: "fr", type: "text", heading: "Freud", body: "Structure: id (pleasure principle), ego (reality principle), superego (conscience, ideals). Levels: conscious, preconscious, unconscious. Psychosexual stages: oral, anal, phallic (Oedipus/Electra complex), latency, genital; fixation produces adult traits. Defence mechanisms protect the ego from anxiety: repression, denial, projection, displacement, reaction formation, rationalisation, regression, sublimation." },
        { id: "neo", type: "table", caption: "Neo-Freudians", headers: ["Theorist", "Contribution"], rows: [["Carl Jung", "Analytical psychology: collective unconscious, archetypes (persona, shadow, anima/animus, self), introversion/extraversion"], ["Alfred Adler", "Individual psychology: inferiority feelings, striving for superiority, birth order, style of life"], ["Karen Horney", "Basic anxiety; moving toward, against, away from people; critique of penis envy"], ["Erik Erikson", "Psychosocial stages across the lifespan"], ["Erich Fromm", "Social character, escape from freedom"]] },
      ],
      mcqs: [
        ["EASY", "In Freud's theory, the conscience is part of the", ["superego", "id", "ego", "preconscious only"], "A", "Structure.", "Freud"],
        ["EASY", "Channelling unacceptable impulses into socially valued activities is", ["sublimation", "projection", "denial", "regression"], "A", "Defence mechanism.", "Defences"],
        ["MEDIUM", "The Oedipus complex arises in the", ["phallic stage", "oral stage", "anal stage", "latency stage"], "A", "Psychosexual stages.", "Freud"],
        ["MEDIUM", "Attributing one's own unacceptable feelings to others is", ["projection", "displacement", "rationalisation", "reaction formation"], "A", "Defence.", "Defences"],
        ["HARD", "The concept of the collective unconscious belongs to", ["Carl Jung", "Alfred Adler", "Karen Horney", "Erich Fromm"], "A", "Analytical psychology.", "Neo-Freudians"],
        ["HARD", "Adler emphasised", ["feelings of inferiority and striving for superiority", "archetypes", "the death instinct", "basic anxiety only"], "A", "Individual psychology.", "Neo-Freudians"],
      ],
    },
    "Behaviourist, social-cognitive and humanistic theories": {
      lesson: [
        { id: "tab", type: "table", caption: "Approaches", headers: ["Approach", "Key ideas"], rows: [["Behaviourist (Skinner)", "Personality is learned behaviour shaped by reinforcement history"], ["Social-cognitive (Bandura)", "Reciprocal determinism among person, behaviour and environment; self-efficacy; observational learning"], ["Rotter", "Locus of control (internal vs external); expectancy × reinforcement value"], ["Mischel", "Person–situation debate; cognitive-affective personality system; delay of gratification"], ["Kelly", "Personal construct theory; Role Construct Repertory Test"], ["Humanistic: Rogers", "Self-concept, congruence, unconditional positive regard, fully functioning person"], ["Humanistic: Maslow", "Hierarchy of needs culminating in self-actualisation; peak experiences"]] },
      ],
      mcqs: [
        ["EASY", "Unconditional positive regard is a concept of", ["Carl Rogers", "B. F. Skinner", "Julian Rotter", "Albert Bandura"], "A", "Humanistic.", "Humanistic"],
        ["EASY", "Self-actualisation is at the top of the hierarchy proposed by", ["Abraham Maslow", "George Kelly", "Walter Mischel", "Sigmund Freud"], "A", "Hierarchy of needs.", "Humanistic"],
        ["MEDIUM", "Believing outcomes depend on one's own actions indicates an", ["internal locus of control", "external locus of control", "inferiority complex", "low self-efficacy"], "A", "Rotter.", "Social-cognitive"],
        ["MEDIUM", "Bandura's reciprocal determinism links", ["person, behaviour and environment", "id, ego and superego", "genes and hormones", "needs and drives"], "A", "Triad.", "Social-cognitive"],
        ["HARD", "Personal construct theory was proposed by", ["George Kelly", "Walter Mischel", "Gordon Allport", "Henry Murray"], "A", "1955.", "Cognitive"],
        ["HARD", "Mischel's critique sparked the", ["person–situation debate", "nature–nurture debate", "mind–body debate", "free will debate"], "A", "1968.", "Social-cognitive"],
      ],
    },
    "Trait and type theories": {
      lesson: [
        { id: "tab", type: "table", caption: "Theories", headers: ["Theory", "Content"], rows: [["Hippocrates–Galen types", "Sanguine, choleric, melancholic, phlegmatic humours"], ["Sheldon somatotypes", "Endomorph, mesomorph, ectomorph"], ["Jung, MBTI", "Introvert–extravert types"], ["Type A / Type B", "Competitive, hostile, time-urgent vs relaxed (Friedman and Rosenman; heart disease)"], ["Allport", "Cardinal, central and secondary traits; idiographic approach"], ["Cattell", "16 source traits from factor analysis (16PF)"], ["Eysenck", "PEN: extraversion, neuroticism, psychoticism; biological basis (cortical arousal)"], ["Big Five (McCrae and Costa)", "Openness, conscientiousness, extraversion, agreeableness, neuroticism (OCEAN)"], ["Indian: triguna", "Sattva, rajas, tamas personality dimensions"]] },
      ],
      mcqs: [
        ["EASY", "The Big Five traits include openness, conscientiousness, extraversion, agreeableness and", ["neuroticism", "psychoticism", "dominance", "intelligence"], "A", "OCEAN.", "Big Five"],
        ["EASY", "Allport's most dominant, pervasive traits are", ["cardinal traits", "central traits", "secondary traits", "source traits"], "A", "Hierarchy.", "Allport"],
        ["MEDIUM", "Eysenck's three dimensions are extraversion, neuroticism and", ["psychoticism", "openness", "agreeableness", "conscientiousness"], "A", "PEN.", "Eysenck"],
        ["MEDIUM", "Type A personality has been linked to", ["coronary heart disease", "schizophrenia", "dyslexia", "low arousal"], "A", "Friedman and Rosenman.", "Types"],
        ["HARD", "Sheldon's muscular body type is the", ["mesomorph", "endomorph", "ectomorph", "melancholic"], "A", "Somatotype.", "Types"],
        ["HARD", "Cattell derived his 16 source traits using", ["factor analysis", "clinical interviews only", "projective tests", "case studies"], "A", "Method.", "Cattell"],
      ],
    },
    "Biology of personality": {
      lesson: [
        { id: "txt", type: "text", heading: "Biological bases", body: "Twin and adoption studies estimate heritability of Big Five traits at about 40–50%; non-shared environment explains much of the rest. Eysenck: introverts have higher baseline cortical arousal (ascending reticular activating system), so they avoid stimulation; neuroticism relates to limbic reactivity. Gray's reinforcement sensitivity theory: behavioural activation system (BAS; reward sensitivity) and behavioural inhibition system (BIS; anxiety). Cloninger's temperament dimensions linked to neurotransmitters (novelty seeking–dopamine, harm avoidance–serotonin). Kagan's behavioural inhibition in infants. Temperament (Thomas and Chess: easy, difficult, slow-to-warm-up) is the early biological core of personality." },
      ],
      mcqs: [
        ["EASY", "Early-appearing, biologically based behavioural style is called", ["temperament", "character", "self-concept", "attitude"], "A", "Infants.", "Temperament"],
        ["EASY", "Heritability of Big Five traits is roughly", ["40–50%", "0%", "100%", "5%"], "A", "Twin studies.", "Genetics"],
        ["MEDIUM", "Eysenck proposed that introverts have", ["higher baseline cortical arousal", "lower arousal", "no arousal differences", "more dopamine always"], "A", "ARAS.", "Arousal"],
        ["MEDIUM", "Thomas and Chess classified infant temperament as easy, difficult and", ["slow-to-warm-up", "anxious", "avoidant", "secure"], "A", "NYLS.", "Temperament"],
        ["HARD", "Gray's behavioural inhibition system is associated with", ["anxiety and sensitivity to punishment", "reward seeking", "psychoticism", "intelligence"], "A", "RST.", "Neural systems"],
        ["HARD", "Cloninger linked novelty seeking mainly to", ["dopamine", "serotonin", "norepinephrine", "GABA"], "A", "Temperament model.", "Neural systems"],
      ],
    },
    "Assessment of personality": {
      lesson: [
        { id: "tab", type: "table", caption: "Methods", headers: ["Method", "Examples"], rows: [["Self-report inventories", "MMPI-2, 16PF, EPQ, NEO-PI-R"], ["Projective tests", "Rorschach inkblots (Exner scoring), Thematic Apperception Test (Murray), sentence completion, Draw-a-Person; based on projection of unconscious needs"], ["Behavioural assessment", "Observation, rating scales, functional analysis"], ["Interviews", "Structured clinical interviews"], ["Situational tests", "Assessment centres, Hartshorne and May character tests"], ["Other", "Q-sort (Rogers), repertory grid (Kelly), implicit measures"]] },
      ],
      mcqs: [
        ["EASY", "The Rorschach test uses", ["inkblots", "pictures of social scenes", "true/false items", "word lists"], "A", "Projective.", "Projective"],
        ["EASY", "The Thematic Apperception Test was developed by", ["Henry Murray (with Morgan)", "Hermann Rorschach", "Raymond Cattell", "Hans Eysenck"], "A", "1935.", "Projective"],
        ["MEDIUM", "Projective tests assume that people", ["project unconscious needs onto ambiguous stimuli", "answer honestly about themselves", "behave consistently across situations", "cannot be tested"], "A", "Rationale.", "Projective"],
        ["MEDIUM", "The Q-sort technique is associated with", ["Carl Rogers", "Hans Eysenck", "Henry Murray", "B. F. Skinner"], "A", "Self-concept.", "Other methods"],
        ["HARD", "A major criticism of projective tests is", ["low reliability and validity of scoring", "excessive objectivity", "use of numbers", "ease of faking good"], "A", "Psychometrics.", "Projective"],
        ["HARD", "The Exner Comprehensive System is used to score the", ["Rorschach", "TAT", "MMPI", "16PF"], "A", "Scoring.", "Projective"],
      ],
    },
  },

  "Motivation, Emotion and Stress and Coping": {
    "Theories of motivation": {
      lesson: [
        { id: "tab", type: "table", caption: "Approaches", headers: ["Theory", "Explanation"], rows: [["Instinct (McDougall)", "Innate, unlearned patterns"], ["Drive-reduction (Hull)", "Biological needs create drives; behaviour reduces drive to restore homeostasis"], ["Arousal (Yerkes–Dodson)", "Optimal arousal: performance best at moderate arousal, lower for complex tasks"], ["Incentive", "External goals pull behaviour"], ["Humanistic (Maslow)", "Hierarchy: physiological, safety, belongingness, esteem, self-actualisation"], ["Self-determination (Deci and Ryan)", "Intrinsic motivation from autonomy, competence, relatedness"], ["Opponent-process (Solomon)", "Emotional after-effects drive behaviour (addiction)"]] },
      ],
      mcqs: [
        ["EASY", "Drive-reduction theory was proposed by", ["Clark Hull", "Abraham Maslow", "William McDougall", "Edward Deci"], "A", "1943.", "Theories"],
        ["EASY", "The lowest level of Maslow's hierarchy is", ["physiological needs", "safety needs", "esteem needs", "self-actualisation"], "A", "Base.", "Maslow"],
        ["MEDIUM", "The Yerkes–Dodson law states that performance is best at", ["moderate arousal", "maximum arousal", "minimum arousal", "zero stress"], "A", "Inverted U.", "Arousal"],
        ["MEDIUM", "Self-determination theory identifies the needs for autonomy, competence and", ["relatedness", "safety", "power", "achievement"], "A", "Deci and Ryan.", "Intrinsic"],
        ["HARD", "For complex tasks, the Yerkes–Dodson optimal arousal level is", ["lower than for simple tasks", "higher than for simple tasks", "the same", "zero"], "A", "Task difficulty.", "Arousal"],
        ["HARD", "Instinct theories were criticised mainly because they", ["named behaviours rather than explaining them", "were too quantitative", "ignored biology", "relied on reinforcement"], "A", "Circularity.", "Theories"],
      ],
    },
    "Achievement, intrinsic motivation, aggression and curiosity": {
      lesson: [
        { id: "txt", type: "text", heading: "Social motives", body: "Achievement motivation (McClelland and Atkinson; measured with TAT): high-nAch people prefer moderate risks, take responsibility and seek feedback; Atkinson's model: tendency = motive × expectancy × incentive (hope of success vs fear of failure). McClelland also studied needs for power and affiliation. Intrinsic motivation is doing something for its own sake; the overjustification effect: external rewards can undermine intrinsic interest (Lepper, Greene and Nisbett). Aggression: frustration–aggression hypothesis (Dollard; revised by Berkowitz), social learning, biological factors. Curiosity and exploration (Berlyne): drives to seek novelty and information, optimal complexity." },
      ],
      mcqs: [
        ["EASY", "People high in achievement motivation tend to prefer tasks of", ["moderate difficulty", "very low difficulty", "impossible difficulty", "no difficulty"], "A", "Atkinson.", "Achievement"],
        ["EASY", "Achievement motivation was studied extensively by", ["David McClelland", "Clark Hull", "Carl Rogers", "Leon Festinger"], "A", "nAch.", "Achievement"],
        ["MEDIUM", "Rewarding an already enjoyable activity can reduce interest; this is the", ["overjustification effect", "Zeigarnik effect", "mere exposure effect", "Hawthorne effect"], "A", "Lepper et al.", "Intrinsic"],
        ["MEDIUM", "The frustration–aggression hypothesis was proposed by", ["Dollard and colleagues", "Bandura and Walters", "Lorenz", "Berlyne"], "A", "1939.", "Aggression"],
        ["HARD", "In Atkinson's model, motivation to achieve equals motive × expectancy ×", ["incentive value", "arousal", "drive", "habit strength"], "A", "Formula.", "Achievement"],
        ["HARD", "Berlyne's work concerns", ["curiosity and exploratory behaviour", "aggression", "achievement", "hunger"], "A", "Collative variables.", "Curiosity"],
      ],
    },
    "Nature and theories of emotion": {
      lesson: [
        { id: "txt", type: "text", heading: "Components", body: "Emotion involves physiological arousal, expressive behaviour and conscious experience. Basic emotions (Ekman: happiness, sadness, fear, anger, surprise, disgust) have universal facial expressions. Plutchik's wheel of emotions." },
        { id: "th", type: "table", caption: "Theories", headers: ["Theory", "Sequence"], rows: [["James–Lange", "Stimulus → bodily response → emotion ('we feel afraid because we tremble')"], ["Cannon–Bard", "Stimulus → thalamus triggers bodily response and emotion simultaneously"], ["Schachter–Singer two-factor", "Arousal + cognitive label = emotion (epinephrine experiment)"], ["Lazarus cognitive appraisal", "Appraisal of meaning precedes emotion"], ["Facial feedback hypothesis", "Facial expressions influence emotional experience"], ["Zajonc", "Affect can precede cognition (mere exposure)"]] },
      ],
      mcqs: [
        ["EASY", "The theory that we feel afraid because we tremble is the", ["James–Lange theory", "Cannon–Bard theory", "two-factor theory", "appraisal theory"], "A", "Body first.", "Theories"],
        ["EASY", "Universal facial expressions of basic emotions were studied by", ["Paul Ekman", "Stanley Schachter", "Richard Lazarus", "Walter Cannon"], "A", "Cross-cultural.", "Expression"],
        ["MEDIUM", "The Schachter–Singer theory holds that emotion results from", ["arousal plus a cognitive label", "thalamic activity alone", "facial muscles only", "unconscious drives"], "A", "Two factors.", "Theories"],
        ["MEDIUM", "Cannon–Bard theory proposes that bodily arousal and emotional experience occur", ["simultaneously", "with body first", "with emotion first", "never together"], "A", "Thalamus.", "Theories"],
        ["HARD", "Lazarus emphasised that emotion depends on", ["cognitive appraisal", "facial feedback", "thalamic relay", "reinforcement"], "A", "Appraisal.", "Theories"],
        ["HARD", "Zajonc argued, against Lazarus, that", ["affect can occur without prior cognition", "cognition always precedes emotion", "emotions are learned", "arousal is irrelevant"], "A", "Debate.", "Theories"],
      ],
    },
    "Stress, stressors and the general adaptation syndrome": {
      lesson: [
        { id: "txt", type: "text", heading: "Stress", body: "Stress is the process of perceiving and responding to demands (stressors) that tax or exceed resources. Stressors: catastrophes, major life changes (Holmes and Rahe's Social Readjustment Rating Scale; life change units), daily hassles (Lazarus), chronic stress, frustration and conflict (approach–approach, avoidance–avoidance, approach–avoidance). Cognitive factors: Lazarus's transactional model — primary appraisal (is it threatening?) and secondary appraisal (can I cope?); perceived control and optimism reduce stress." },
        { id: "gas", type: "text", heading: "General adaptation syndrome (Selye)", body: "Alarm reaction (sympathetic arousal, adrenaline), resistance (sustained coping, cortisol), exhaustion (depleted resources, vulnerability to illness). Effects of stress: suppressed immunity (psychoneuroimmunology), cardiovascular disease, anxiety, depression, burnout, PTSD; eustress (positive) vs distress." },
      ],
      mcqs: [
        ["EASY", "The general adaptation syndrome was described by", ["Hans Selye", "Richard Lazarus", "Holmes and Rahe", "Walter Cannon"], "A", "1936.", "GAS"],
        ["EASY", "The first stage of the GAS is", ["alarm reaction", "resistance", "exhaustion", "recovery"], "A", "Sequence.", "GAS"],
        ["MEDIUM", "The Social Readjustment Rating Scale measures", ["life change units", "daily hassles", "coping styles", "personality"], "A", "Holmes and Rahe.", "Stressors"],
        ["MEDIUM", "In Lazarus's model, evaluating whether one can cope is", ["secondary appraisal", "primary appraisal", "reappraisal only", "alarm"], "A", "Transactional model.", "Cognitive factors"],
        ["HARD", "Choosing between two undesirable options is an", ["avoidance–avoidance conflict", "approach–approach conflict", "approach–avoidance conflict", "double approach conflict"], "A", "Lewin.", "Stressors"],
        ["HARD", "The study of how stress affects immune function is", ["psychoneuroimmunology", "psychophysics", "psychometrics", "neuropsychology"], "A", "Field.", "Effects"],
      ],
    },
    "Coping with stress": {
      lesson: [
        { id: "txt", type: "text", heading: "Strategies", body: "Lazarus and Folkman distinguished problem-focused coping (changing the stressor: planning, seeking information, taking action) from emotion-focused coping (managing emotional distress: reappraisal, distraction, seeking emotional support, acceptance, relaxation). Problem-focused coping suits controllable stressors; emotion-focused coping suits uncontrollable ones. Avoidant coping and substance use are maladaptive in the long run. Resources: social support, hardiness (Kobasa: commitment, control, challenge), optimism, self-efficacy, resilience. Techniques: relaxation training, meditation and yoga, biofeedback, exercise, cognitive restructuring, stress inoculation training (Meichenbaum), time management." },
      ],
      mcqs: [
        ["EASY", "Making a plan to solve the source of stress is", ["problem-focused coping", "emotion-focused coping", "avoidant coping", "denial"], "A", "Lazarus and Folkman.", "Strategies"],
        ["EASY", "Seeking comfort from friends to feel better is mainly", ["emotion-focused coping", "problem-focused coping", "repression", "sublimation"], "A", "Emotional support.", "Strategies"],
        ["MEDIUM", "Kobasa's hardiness includes commitment, control and", ["challenge", "compliance", "conformity", "competition"], "A", "Three Cs.", "Resources"],
        ["MEDIUM", "Emotion-focused coping is most useful when the stressor is", ["uncontrollable", "easily changeable", "trivial", "absent"], "A", "Fit.", "Strategies"],
        ["HARD", "Stress inoculation training was developed by", ["Donald Meichenbaum", "Aaron Beck", "Albert Ellis", "Hans Selye"], "A", "CBT approach.", "Techniques"],
        ["HARD", "Biofeedback helps coping by", ["giving information about physiological states to control them", "removing stressors", "using drugs", "hypnotising patients"], "A", "Self-regulation.", "Techniques"],
      ],
    },
  },

  "Social Psychology": {
    "Attribution and impression formation": {
      lesson: [
        { id: "att", type: "text", heading: "Attribution", body: "Heider: people act as naive scientists, attributing behaviour to internal (dispositional) or external (situational) causes. Jones and Davis's correspondent inference theory. Kelley's covariation model uses consensus, distinctiveness and consistency (low consensus, low distinctiveness, high consistency → internal attribution). Weiner: locus, stability, controllability in achievement attributions. Biases: fundamental attribution error (overestimating dispositions for others), actor–observer bias, self-serving bias, false consensus effect." },
        { id: "imp", type: "text", heading: "Impression formation", body: "Asch's central traits (warm–cold) and primacy effect; halo effect; Anderson's averaging/weighted averaging model; first impressions from thin slices; nonverbal cues." },
      ],
      mcqs: [
        ["EASY", "Overestimating dispositional causes of others' behaviour is the", ["fundamental attribution error", "self-serving bias", "halo effect", "false consensus effect"], "A", "Ross.", "Biases"],
        ["EASY", "Attribution theory was founded by", ["Fritz Heider", "Solomon Asch", "Harold Kelley", "Bernard Weiner"], "A", "1958.", "Attribution"],
        ["MEDIUM", "Kelley's covariation model uses consensus, distinctiveness and", ["consistency", "controllability", "stability", "locus"], "A", "Three dimensions.", "Attribution"],
        ["MEDIUM", "Asch found that 'warm' versus 'cold' acted as", ["central traits in impression formation", "peripheral traits", "stereotypes", "attitudes"], "A", "1946.", "Impressions"],
        ["HARD", "Low consensus, low distinctiveness and high consistency lead to", ["an internal attribution", "an external attribution", "a situational attribution", "no attribution"], "A", "Kelley.", "Attribution"],
        ["HARD", "Taking credit for success but blaming circumstances for failure is the", ["self-serving bias", "actor–observer bias", "fundamental attribution error", "primacy effect"], "A", "Bias.", "Biases"],
      ],
    },
    "Social categorisation and implicit personality theory": {
      lesson: [
        { id: "txt", type: "text", heading: "Social cognition", body: "Social categorisation groups people into categories (ingroup/outgroup), simplifying perception but producing stereotypes, outgroup homogeneity effect and ingroup favouritism (Tajfel's minimal group paradigm). Schemas guide attention and memory; heuristics and automatic processing (Bargh) operate with dual processes. Implicit personality theories are lay beliefs about which traits go together (e.g. intelligent people are also kind), producing halo effects; Bruner and Tagiuri introduced the concept; also Dweck's implicit theories (entity vs incremental mindsets). Implicit Association Test measures automatic associations." },
      ],
      mcqs: [
        ["EASY", "Perceiving outgroup members as all alike is the", ["outgroup homogeneity effect", "ingroup bias", "halo effect", "contrast effect"], "A", "Bias.", "Categorisation"],
        ["EASY", "Beliefs about which traits go together are", ["implicit personality theories", "attributions", "attitudes", "norms"], "A", "Bruner and Tagiuri.", "Implicit personality"],
        ["MEDIUM", "Tajfel's minimal group studies showed that", ["trivial group assignment produces ingroup favouritism", "groups require conflict to form", "people prefer outgroups", "categorisation is rare"], "A", "1970s.", "Categorisation"],
        ["MEDIUM", "The Implicit Association Test measures", ["automatic associations via reaction times", "explicit attitudes", "intelligence", "personality types"], "A", "Greenwald.", "Implicit cognition"],
        ["HARD", "Dweck's 'incremental' implicit theory holds that abilities are", ["malleable through effort", "fixed", "innate only", "irrelevant"], "A", "Growth mindset.", "Implicit personality"],
        ["HARD", "Assuming an attractive person is also intelligent reflects the", ["halo effect", "contrast effect", "primacy effect", "false consensus"], "A", "Implicit theory.", "Implicit personality"],
      ],
    },
    "Conformity, compliance and obedience": {
      lesson: [
        { id: "txt", type: "text", heading: "Social influence", body: "Conformity: Sherif's autokinetic effect (norm formation) and Asch's line judgement studies (about one-third conformity on critical trials; reduced by a dissenter). Normative influence (to be liked) vs informational influence (to be right); Kelman's compliance, identification, internalisation. Minority influence (Moscovici): consistent minorities can change majority views. Compliance techniques: foot-in-the-door, door-in-the-face, low-ball, that's-not-all, reciprocity (Cialdini). Obedience: Milgram (about 65% gave maximum 450 V shocks); factors: proximity of victim and authority, legitimacy, agentic state. Zimbardo's prison study on roles." },
      ],
      mcqs: [
        ["EASY", "The line-judgement conformity experiments were conducted by", ["Solomon Asch", "Stanley Milgram", "Muzafer Sherif", "Philip Zimbardo"], "A", "1951.", "Conformity"],
        ["EASY", "Obeying an authority figure was studied by", ["Stanley Milgram", "Solomon Asch", "Leon Festinger", "Robert Cialdini"], "A", "1963.", "Obedience"],
        ["MEDIUM", "Conforming because others have better information is", ["informational influence", "normative influence", "compliance", "obedience"], "A", "Deutsch and Gerard.", "Conformity"],
        ["MEDIUM", "Starting with a small request before a larger one is the", ["foot-in-the-door technique", "door-in-the-face technique", "low-ball technique", "that's-not-all technique"], "A", "Compliance.", "Compliance"],
        ["HARD", "In Milgram's baseline study, about what proportion went to the maximum shock?", ["65%", "5%", "30%", "100%"], "A", "Result.", "Obedience"],
        ["HARD", "Moscovici showed that a minority influences a majority mainly through", ["consistency", "numbers", "authority", "rewards"], "A", "Blue–green slides.", "Minority influence"],
      ],
    },
    "Attitudes: formation and change": {
      lesson: [
        { id: "txt", type: "text", heading: "Attitudes", body: "Attitudes are evaluations with affective, behavioural and cognitive components (ABC model). Formation: classical and operant conditioning, observational learning, mere exposure (Zajonc), direct experience, socialisation; functions (Katz): utilitarian, knowledge, ego-defensive, value-expressive. Attitude–behaviour link: LaPiere's study; theory of planned behaviour (Ajzen: attitudes, subjective norms, perceived behavioural control → intention). Measurement: Thurstone, Likert, semantic differential, IAT." },
        { id: "chg", type: "text", heading: "Persuasion", body: "Yale communication model: source (credibility, attractiveness), message (one- vs two-sided, fear appeals), channel, audience. Elaboration likelihood model (Petty and Cacioppo): central route (argument quality, high motivation and ability; durable change) vs peripheral route (cues like source attractiveness). Heider's balance theory; inoculation against persuasion (McGuire); sleeper effect; reactance." },
      ],
      mcqs: [
        ["EASY", "The ABC model of attitudes includes affect, behaviour and", ["cognition", "conformity", "competence", "culture"], "A", "Components.", "Attitudes"],
        ["EASY", "Liking something more after repeated exposure is the", ["mere exposure effect", "sleeper effect", "boomerang effect", "halo effect"], "A", "Zajonc.", "Formation"],
        ["MEDIUM", "In the elaboration likelihood model, persuasion through argument quality uses the", ["central route", "peripheral route", "heuristic shortcut", "sleeper route"], "A", "Petty and Cacioppo.", "Persuasion"],
        ["MEDIUM", "Ajzen's theory of planned behaviour adds to attitudes and norms", ["perceived behavioural control", "cognitive dissonance", "arousal", "personality traits"], "A", "TPB.", "Attitude–behaviour"],
        ["HARD", "A message from a low-credibility source becoming more persuasive over time is the", ["sleeper effect", "mere exposure effect", "inoculation effect", "reactance"], "A", "Hovland.", "Persuasion"],
        ["HARD", "McGuire's inoculation theory protects attitudes by", ["exposing people to weak counter-arguments with refutations", "repeating the message", "using attractive sources", "fear appeals"], "A", "Vaccination analogy.", "Persuasion"],
      ],
    },
    "Cognitive dissonance": {
      lesson: [
        { id: "txt", type: "text", heading: "Festinger (1957)", body: "Cognitive dissonance is the discomfort from holding inconsistent cognitions (beliefs, attitudes, behaviours). People reduce it by changing a cognition, adding consonant cognitions or reducing the importance of the conflict. Festinger and Carlsmith (1959): participants paid $1 to tell others a boring task was fun later rated it more enjoyable than those paid $20 (insufficient justification). Other paradigms: effort justification (Aronson and Mills' initiation), post-decision dissonance (spreading of alternatives), free-choice paradigm. Alternatives: Bem's self-perception theory (we infer attitudes from our behaviour); self-affirmation and impression management accounts." },
      ],
      mcqs: [
        ["EASY", "Cognitive dissonance theory was proposed by", ["Leon Festinger", "Fritz Heider", "Daryl Bem", "Solomon Asch"], "A", "1957.", "Theory"],
        ["EASY", "Dissonance arises from", ["inconsistent cognitions", "physiological hunger", "conformity pressure only", "lack of information"], "A", "Definition.", "Theory"],
        ["MEDIUM", "In Festinger and Carlsmith's study, the boring task was rated most enjoyable by those paid", ["$1", "$20", "nothing", "$100"], "A", "Insufficient justification.", "Evidence"],
        ["MEDIUM", "Valuing a group more after a severe initiation illustrates", ["effort justification", "mere exposure", "sleeper effect", "deindividuation"], "A", "Aronson and Mills.", "Evidence"],
        ["HARD", "Bem's alternative explanation of dissonance findings is", ["self-perception theory", "balance theory", "social comparison theory", "attribution theory"], "A", "1967.", "Alternatives"],
        ["HARD", "After a choice, rating the chosen option higher and the rejected lower is", ["spreading of alternatives", "reactance", "sleeper effect", "social loafing"], "A", "Brehm.", "Evidence"],
      ],
    },
    "Prejudice and discrimination": {
      lesson: [
        { id: "txt", type: "text", heading: "Concepts and causes", body: "Prejudice is a negative attitude towards a group; stereotypes are generalised beliefs; discrimination is unjust behaviour. Causes: realistic conflict over resources (Sherif's Robbers Cave), social identity theory (Tajfel and Turner: self-esteem from group membership), authoritarian personality (Adorno; F-scale), social dominance orientation, scapegoating (frustration–aggression), socialisation and conformity, cognitive categorisation. Forms: modern/symbolic and aversive racism, benevolent and hostile sexism, caste prejudice. Reduction: contact hypothesis (Allport: equal status, common goals, cooperation, institutional support), superordinate goals, jigsaw classroom (Aronson), recategorisation (common ingroup identity), education." },
      ],
      mcqs: [
        ["EASY", "A negative attitude towards members of a group is", ["prejudice", "discrimination", "stereotype", "conformity"], "A", "Definition.", "Concepts"],
        ["EASY", "The contact hypothesis was proposed by", ["Gordon Allport", "Muzafer Sherif", "Henri Tajfel", "Theodor Adorno"], "A", "1954.", "Reduction"],
        ["MEDIUM", "The Robbers Cave experiment supports", ["realistic conflict theory", "self-perception theory", "cognitive dissonance theory", "attribution theory"], "A", "Sherif.", "Causes"],
        ["MEDIUM", "The F-scale measures", ["authoritarian personality", "intelligence", "extraversion", "need for achievement"], "A", "Adorno.", "Causes"],
        ["HARD", "Aronson's cooperative learning technique to reduce prejudice is the", ["jigsaw classroom", "minimal group paradigm", "foot-in-the-door", "Q-sort"], "A", "1971.", "Reduction"],
        ["HARD", "Sherif reduced intergroup hostility at Robbers Cave through", ["superordinate goals", "competition", "separation", "punishment"], "A", "Cooperation.", "Reduction"],
      ],
    },
    "Aggression and prosocial behaviour": {
      lesson: [
        { id: "ag", type: "text", heading: "Aggression", body: "Aggression is behaviour intended to harm: hostile vs instrumental. Explanations: instinct (Freud's thanatos, Lorenz), biology (testosterone, low serotonin, amygdala), frustration–aggression (Berkowitz's cognitive neoassociation; weapons effect), social learning (Bandura), general aggression model (Anderson), media violence, deindividuation, situational factors (heat, alcohol, provocation)." },
        { id: "pro", type: "text", heading: "Prosocial behaviour", body: "Helping benefits others. Bystander effect (Latané and Darley, Kitty Genovese case): diffusion of responsibility, pluralistic ignorance, audience inhibition; five-step decision model (notice, interpret as emergency, assume responsibility, know how to help, decide). Motives: kin selection, reciprocity norm, social responsibility, empathy–altruism hypothesis (Batson) vs negative-state relief. Situational factors: mood, time pressure (Good Samaritan study), similarity, urban–rural differences." },
      ],
      mcqs: [
        ["EASY", "Reduced likelihood of helping when others are present is the", ["bystander effect", "halo effect", "social facilitation", "sleeper effect"], "A", "Latané and Darley.", "Prosocial"],
        ["EASY", "Aggression used as a means to another goal is", ["instrumental aggression", "hostile aggression", "displaced aggression", "relational aggression only"], "A", "Types.", "Aggression"],
        ["MEDIUM", "Diffusion of responsibility explains", ["the bystander effect", "conformity in Asch's studies", "cognitive dissonance", "the halo effect"], "A", "Mechanism.", "Prosocial"],
        ["MEDIUM", "Batson's empathy–altruism hypothesis claims that empathy produces", ["genuinely altruistic motivation", "selfish helping only", "aggression", "conformity"], "A", "Altruism.", "Prosocial"],
        ["HARD", "Darley and Batson's Good Samaritan study found helping depended most on", ["time pressure", "religiosity", "personality", "topic of talk"], "A", "Hurry.", "Prosocial"],
        ["HARD", "The 'weapons effect' was demonstrated by", ["Berkowitz and LePage", "Bandura and Ross", "Latané and Darley", "Sherif and Hovland"], "A", "1967.", "Aggression"],
      ],
    },
    "Beliefs, values and power": {
      lesson: [
        { id: "txt", type: "text", heading: "Belief systems and values", body: "Beliefs are propositions held true; belief systems organise them (Rokeach: open vs closed mind, dogmatism). Values are enduring beliefs about desirable end-states and modes of conduct: Rokeach's terminal and instrumental values; Schwartz's universal values circumplex (self-direction, stimulation, hedonism, achievement, power, security, conformity, tradition, benevolence, universalism); Hofstede's cultural dimensions (individualism–collectivism, power distance, uncertainty avoidance, masculinity–femininity, long-term orientation)." },
        { id: "pw", type: "text", heading: "Power", body: "French and Raven's bases of social power: reward, coercive, legitimate, referent, expert (and later informational). Power can corrupt (approach/inhibition theory) and affects perspective taking; legitimacy and dependence shape influence." },
      ],
      mcqs: [
        ["EASY", "French and Raven identified bases of power including reward, coercive, legitimate, referent and", ["expert", "economic", "physical", "cultural"], "A", "1959.", "Power"],
        ["EASY", "Hofstede's dimensions include individualism–collectivism and", ["power distance", "neuroticism", "self-efficacy", "dogmatism"], "A", "Culture.", "Values"],
        ["MEDIUM", "Rokeach distinguished terminal values from", ["instrumental values", "cultural values", "moral values", "economic values"], "A", "Value Survey.", "Values"],
        ["MEDIUM", "Power based on admiration and identification is", ["referent power", "coercive power", "legitimate power", "reward power"], "A", "Bases.", "Power"],
        ["HARD", "Schwartz's theory arranges universal values in a", ["circumplex of compatible and conflicting values", "strict hierarchy", "single dimension", "pyramid"], "A", "1992.", "Values"],
        ["HARD", "Rokeach's concept of dogmatism refers to", ["a closed belief system", "a value type", "a power base", "a cultural dimension"], "A", "Open and Closed Mind.", "Beliefs"],
      ],
    },
    "Group dynamics and intergroup relations": {
      lesson: [
        { id: "grp", type: "text", heading: "Groups", body: "Group development (Tuckman: forming, storming, norming, performing, adjourning). Norms, roles, status, cohesiveness. Social facilitation (Triplett; Zajonc: presence of others improves dominant/simple responses, impairs complex ones), social loafing (Ringelmann; reduced effort in groups), deindividuation, group polarisation (discussion strengthens initial leanings), groupthink (Janis: cohesive groups seek concurrence; Bay of Pigs), leadership and decision rules." },
        { id: "ig", type: "text", heading: "Intergroup relations and conflict", body: "Theories: realistic conflict theory (Sherif), social identity theory (Tajfel and Turner: categorisation, identification, comparison; strategies of social mobility, creativity and competition), relative deprivation, social dominance theory, system justification. Conflict resolution: negotiation, mediation, arbitration, superordinate goals, GRIT (Osgood: graduated reciprocation in tension reduction)." },
      ],
      mcqs: [
        ["EASY", "Reduced individual effort in groups is", ["social loafing", "social facilitation", "groupthink", "polarisation"], "A", "Ringelmann.", "Groups"],
        ["EASY", "Tuckman's stages of group development begin with", ["forming", "storming", "norming", "performing"], "A", "Sequence.", "Groups"],
        ["MEDIUM", "Groupthink was described by", ["Irving Janis", "Henri Tajfel", "Robert Zajonc", "Bruce Tuckman"], "A", "1972.", "Groups"],
        ["MEDIUM", "Group discussion strengthening members' initial views is", ["group polarisation", "social loafing", "deindividuation", "risky shift reversal"], "A", "Moscovici.", "Groups"],
        ["HARD", "Zajonc explained social facilitation through", ["arousal enhancing dominant responses", "evaluation apprehension only", "distraction only", "reduced motivation"], "A", "Drive theory.", "Groups"],
        ["HARD", "Osgood's GRIT strategy reduces conflict through", ["unilateral, reciprocated conciliatory steps", "military deterrence", "arbitration only", "group polarisation"], "A", "Cold War.", "Intergroup"],
      ],
    },
  },

  "Development Across the Life Span": {
    "Genetic foundations and prenatal development": {
      lesson: [
        { id: "txt", type: "text", heading: "Beginnings", body: "Humans have 23 pairs of chromosomes (22 autosomes, one pair of sex chromosomes: XX or XY); genes are DNA segments coding proteins. Dominant–recessive inheritance, polygenic traits, genetic disorders (PKU, sickle-cell, Down syndrome). Nature vs nurture: development reflects their interaction (epigenesis). Prenatal periods: germinal (0–2 weeks; zygote implants), embryonic (3–8 weeks; organs form — most vulnerable to teratogens), foetal (9 weeks–birth; growth, age of viability ~22–24 weeks). Teratogens: alcohol (foetal alcohol syndrome), smoking, rubella, drugs (thalidomide), radiation, maternal stress and malnutrition. Critical and sensitive periods." },
      ],
      mcqs: [
        ["EASY", "Humans normally have how many pairs of chromosomes?", ["23", "46", "22", "24"], "A", "Karyotype.", "Genetics"],
        ["EASY", "Environmental agents causing prenatal harm are", ["teratogens", "neurotransmitters", "hormones", "alleles"], "A", "Definition.", "Prenatal"],
        ["MEDIUM", "Major organs form during the", ["embryonic period", "germinal period", "foetal period", "neonatal period"], "A", "3–8 weeks.", "Prenatal"],
        ["MEDIUM", "Heavy maternal drinking can cause", ["foetal alcohol syndrome", "Down syndrome", "Turner syndrome", "PKU"], "A", "Teratogen.", "Prenatal"],
        ["HARD", "The germinal period lasts about", ["the first two weeks after conception", "the first trimester", "weeks 9–38", "the first month after birth"], "A", "Zygote.", "Prenatal"],
        ["HARD", "Thalidomide caused limb defects mainly when taken during", ["the embryonic period", "the last trimester", "labour", "infancy"], "A", "Critical period.", "Prenatal"],
      ],
    },
    "Physical and cognitive development": {
      lesson: [
        { id: "pia", type: "table", caption: "Piaget's stages", headers: ["Stage", "Achievements"], rows: [["Sensorimotor (0–2)", "Object permanence, circular reactions"], ["Preoperational (2–7)", "Symbolic thought, egocentrism (three-mountain task), centration, lack of conservation, animism"], ["Concrete operational (7–11)", "Conservation, reversibility, classification, seriation"], ["Formal operational (11+)", "Abstract, hypothetical-deductive reasoning"]] },
        { id: "oth", type: "text", heading: "Other views and physical growth", body: "Piaget's processes: schemas, assimilation, accommodation, equilibration. Vygotsky: sociocultural theory, zone of proximal development, scaffolding, private speech. Information-processing approaches: memory, speed, executive functions. Physical development: cephalocaudal and proximodistal growth, reflexes (rooting, Moro, Babinski), motor milestones, puberty (adolescent growth spurt), brain plasticity and synaptic pruning; adulthood: peak and gradual decline; fluid abilities decline earlier than crystallised." },
      ],
      mcqs: [
        ["EASY", "Understanding that objects exist when out of sight is", ["object permanence", "conservation", "egocentrism", "animism"], "A", "Sensorimotor.", "Piaget"],
        ["EASY", "The zone of proximal development was proposed by", ["Lev Vygotsky", "Jean Piaget", "Erik Erikson", "Lawrence Kohlberg"], "A", "Sociocultural.", "Vygotsky"],
        ["MEDIUM", "Conservation is typically achieved in the", ["concrete operational stage", "preoperational stage", "sensorimotor stage", "formal operational stage"], "A", "7–11.", "Piaget"],
        ["MEDIUM", "Modifying existing schemas to fit new information is", ["accommodation", "assimilation", "equilibration", "centration"], "A", "Piaget.", "Piaget"],
        ["HARD", "Growth proceeding from head to tail is", ["cephalocaudal", "proximodistal", "lateral", "reflexive"], "A", "Direction.", "Physical"],
        ["HARD", "Piaget's three-mountain task assessed", ["egocentrism", "conservation", "object permanence", "seriation"], "A", "Perspective taking.", "Piaget"],
      ],
    },
    "Psychosocial development": {
      lesson: [
        { id: "er", type: "table", caption: "Erikson's eight stages", headers: ["Stage (age)", "Crisis"], rows: [["Infancy", "Trust vs mistrust"], ["Early childhood", "Autonomy vs shame and doubt"], ["Preschool", "Initiative vs guilt"], ["School age", "Industry vs inferiority"], ["Adolescence", "Identity vs role confusion"], ["Young adulthood", "Intimacy vs isolation"], ["Middle adulthood", "Generativity vs stagnation"], ["Late adulthood", "Integrity vs despair"]] },
        { id: "att", type: "text", heading: "Attachment and identity", body: "Bowlby's attachment theory; Harlow's monkeys (contact comfort over food); Ainsworth's Strange Situation: secure, insecure-avoidant, insecure-resistant (ambivalent), and disorganised (Main). Parenting styles (Baumrind): authoritative, authoritarian, permissive (and neglectful). Marcia's identity statuses: diffusion, foreclosure, moratorium, achievement. Adolescent egocentrism (Elkind: imaginary audience, personal fable)." },
      ],
      mcqs: [
        ["EASY", "Erikson's adolescent crisis is", ["identity vs role confusion", "trust vs mistrust", "integrity vs despair", "industry vs inferiority"], "A", "Stage 5.", "Erikson"],
        ["EASY", "The Strange Situation procedure was developed by", ["Mary Ainsworth", "John Bowlby", "Harry Harlow", "Diana Baumrind"], "A", "Attachment.", "Attachment"],
        ["MEDIUM", "Harlow's monkeys preferred the cloth mother, showing the importance of", ["contact comfort", "feeding", "imprinting", "punishment"], "A", "1958.", "Attachment"],
        ["MEDIUM", "Warm but firm parenting with reasoning is", ["authoritative", "authoritarian", "permissive", "neglectful"], "A", "Baumrind.", "Parenting"],
        ["HARD", "Committing to an identity without exploration is Marcia's", ["foreclosure", "moratorium", "achievement", "diffusion"], "A", "Statuses.", "Identity"],
        ["HARD", "Erikson's crisis of middle adulthood is", ["generativity vs stagnation", "intimacy vs isolation", "integrity vs despair", "initiative vs guilt"], "A", "Stage 7.", "Erikson"],
      ],
    },
    "Moral development": {
      lesson: [
        { id: "txt", type: "text", heading: "Theories", body: "Piaget: heteronomous morality (rules fixed by authority, judge by consequences) to autonomous morality (rules as agreements, judge by intentions). Kohlberg (Heinz dilemma): preconventional (1: punishment and obedience; 2: instrumental exchange), conventional (3: good boy/good girl; 4: law and order), postconventional (5: social contract; 6: universal ethical principles). Critiques: Gilligan's ethic of care (gender bias), cultural bias (Shweder's ethics of autonomy, community and divinity), gap between moral reasoning and behaviour. Haidt's social intuitionist model: moral judgements arise from intuitions; moral foundations theory." },
      ],
      mcqs: [
        ["EASY", "The Heinz dilemma was used by", ["Lawrence Kohlberg", "Jean Piaget", "Carol Gilligan", "Erik Erikson"], "A", "Moral reasoning.", "Kohlberg"],
        ["EASY", "Kohlberg's first level of moral reasoning is", ["preconventional", "conventional", "postconventional", "autonomous"], "A", "Levels.", "Kohlberg"],
        ["MEDIUM", "'Law and order' orientation is Kohlberg's stage", ["4", "2", "5", "6"], "A", "Conventional.", "Kohlberg"],
        ["MEDIUM", "Piaget called morality based on fixed rules from authority", ["heteronomous morality", "autonomous morality", "postconventional morality", "care ethics"], "A", "Moral realism.", "Piaget"],
        ["HARD", "Gilligan criticised Kohlberg for", ["neglecting a care orientation common among women", "ignoring cognition", "using too many stages", "studying adults only"], "A", "1982.", "Critiques"],
        ["HARD", "Haidt's social intuitionist model proposes that moral judgements are driven mainly by", ["quick intuitions with reasoning afterwards", "deliberate reasoning", "punishment", "religious instruction only"], "A", "2001.", "Critiques"],
      ],
    },
    "Adulthood and theories of ageing": {
      lesson: [
        { id: "txt", type: "text", heading: "Adult development", body: "Levinson's seasons of a man's life (mid-life transition); Erikson's later stages; Vaillant's adaptation. Cognitive ageing: crystallised intelligence stable or rising, fluid intelligence and processing speed decline (Schaie's Seattle Longitudinal Study); wisdom. Biological theories of ageing: programmed (Hayflick limit on cell divisions, telomere shortening, genetic clock) and damage/error theories (wear and tear, free radicals, cross-linking, immunological decline). Psychosocial theories: disengagement theory (mutual withdrawal), activity theory (staying active promotes well-being), continuity theory, socioemotional selectivity theory (Carstensen: focus on emotionally meaningful goals), selective optimisation with compensation (Baltes). Death and dying: Kübler-Ross stages (denial, anger, bargaining, depression, acceptance)." },
      ],
      mcqs: [
        ["EASY", "The theory that older people should stay active for well-being is", ["activity theory", "disengagement theory", "continuity theory", "wear-and-tear theory"], "A", "Psychosocial.", "Psychosocial theories"],
        ["EASY", "Kübler-Ross's first stage of dying is", ["denial", "anger", "bargaining", "acceptance"], "A", "Five stages.", "Death and dying"],
        ["MEDIUM", "The limit on the number of times human cells can divide is the", ["Hayflick limit", "Flynn effect", "Yerkes–Dodson law", "Weber fraction"], "A", "Programmed ageing.", "Biological theories"],
        ["MEDIUM", "With age, the type of intelligence that tends to remain stable is", ["crystallised intelligence", "fluid intelligence", "processing speed", "working memory span"], "A", "Horn and Cattell.", "Cognition"],
        ["HARD", "Carstensen's socioemotional selectivity theory says older adults prioritise", ["emotionally meaningful relationships", "new information", "large social networks", "risk taking"], "A", "Time horizons.", "Psychosocial theories"],
        ["HARD", "Baltes's model of successful ageing is", ["selective optimisation with compensation", "disengagement", "activity theory", "wear and tear"], "A", "SOC.", "Psychosocial theories"],
      ],
    },
  },

  "Clinical Psychology and Organizational Behavior": {
    "Psychological disorders and diagnosis": {
      lesson: [
        { id: "txt", type: "text", heading: "Conceptions and classification", body: "Abnormality criteria: statistical deviance, social norm violation, distress, dysfunction/maladaptiveness, danger (the four Ds). Models: biological (medical), psychodynamic, behavioural, cognitive, humanistic, sociocultural and the biopsychosocial and diathesis–stress models. Classification: DSM-5-TR (American Psychiatric Association, 2022) and ICD-11 (WHO). Categories include anxiety disorders (generalised anxiety, panic, phobias), obsessive–compulsive, trauma-related (PTSD), depressive and bipolar disorders, schizophrenia spectrum (positive and negative symptoms), personality disorders, neurodevelopmental (ADHD, autism spectrum), substance use and neurocognitive disorders. Assessment: clinical interview, mental status examination, psychological tests, behavioural observation, rating scales (BDI, HAM-D)." },
      ],
      mcqs: [
        ["EASY", "The DSM is published by the", ["American Psychiatric Association", "World Health Organization", "American Psychological Association", "Indian Psychiatric Society"], "A", "DSM-5-TR.", "Classification"],
        ["EASY", "Hallucinations and delusions are", ["positive symptoms of schizophrenia", "negative symptoms", "symptoms of phobia", "symptoms of ADHD"], "A", "Excesses.", "Disorders"],
        ["MEDIUM", "The model proposing that a predisposition interacts with stress is the", ["diathesis–stress model", "medical model only", "humanistic model", "learning model"], "A", "Vulnerability.", "Models"],
        ["MEDIUM", "The WHO's classification system is the", ["ICD", "DSM", "MMPI", "BDI"], "A", "ICD-11.", "Classification"],
        ["HARD", "Flat affect and social withdrawal in schizophrenia are", ["negative symptoms", "positive symptoms", "cognitive symptoms only", "manic symptoms"], "A", "Deficits.", "Disorders"],
        ["HARD", "Recurrent unexpected panic attacks with worry about further attacks characterise", ["panic disorder", "generalised anxiety disorder", "specific phobia", "OCD"], "A", "Criteria.", "Disorders"],
      ],
    },
    "Psychodynamic and experiential therapies": {
      lesson: [
        { id: "txt", type: "text", heading: "Insight therapies", body: "Psychoanalysis (Freud) brings unconscious conflicts to awareness through free association, dream analysis, interpretation of resistance and transference; working through leads to insight. Brief psychodynamic and interpersonal therapies are shorter and focused. Phenomenological/experiential (humanistic) therapies emphasise present experience and growth: Rogers's client-centred therapy (genuineness/congruence, unconditional positive regard, accurate empathy; non-directive), Perls's Gestalt therapy (awareness, here and now, empty-chair technique), existential therapy (Frankl's logotherapy — finding meaning; Yalom)." },
      ],
      mcqs: [
        ["EASY", "Free association is a technique of", ["psychoanalysis", "behaviour therapy", "REBT", "biological therapy"], "A", "Freud.", "Psychodynamic"],
        ["EASY", "Client-centred therapy was developed by", ["Carl Rogers", "Fritz Perls", "Albert Ellis", "Aaron Beck"], "A", "Humanistic.", "Experiential"],
        ["MEDIUM", "The client redirecting feelings about parents onto the therapist is", ["transference", "resistance", "catharsis", "countertransference"], "A", "Psychoanalysis.", "Psychodynamic"],
        ["MEDIUM", "The empty-chair technique belongs to", ["Gestalt therapy", "psychoanalysis", "token economy", "REBT"], "A", "Perls.", "Experiential"],
        ["HARD", "Rogers's core conditions are genuineness, unconditional positive regard and", ["accurate empathy", "interpretation", "confrontation", "reinforcement"], "A", "Necessary and sufficient.", "Experiential"],
        ["HARD", "Logotherapy, focused on finding meaning, was developed by", ["Viktor Frankl", "Rollo May", "Irvin Yalom", "Fritz Perls"], "A", "Man's Search for Meaning.", "Experiential"],
      ],
    },
    "Behaviour, cognitive and rational emotive behaviour therapies": {
      lesson: [
        { id: "beh", type: "text", heading: "Behaviour therapy", body: "Applies learning principles: systematic desensitisation (Wolpe: relaxation + anxiety hierarchy, reciprocal inhibition), flooding and exposure with response prevention (OCD), aversion therapy, token economies, modelling, social skills training, contingency management, biofeedback." },
        { id: "cog", type: "text", heading: "Cognitive therapies", body: "Beck's cognitive therapy: identify and challenge automatic thoughts and cognitive distortions (overgeneralisation, catastrophising, all-or-nothing thinking) arising from the cognitive triad of negative views of self, world and future in depression. Ellis's Rational Emotive Behaviour Therapy (REBT): ABC model — Activating event, Beliefs (irrational 'musts', 'shoulds'), Consequences; therapy adds D (Disputing) and E (Effective new beliefs). CBT integrates both; third-wave approaches: mindfulness-based cognitive therapy, ACT, DBT." },
      ],
      mcqs: [
        ["EASY", "Systematic desensitisation was developed by", ["Joseph Wolpe", "Albert Ellis", "Aaron Beck", "B. F. Skinner"], "A", "1958.", "Behaviour therapy"],
        ["EASY", "REBT was developed by", ["Albert Ellis", "Aaron Beck", "Carl Rogers", "Viktor Frankl"], "A", "1955.", "REBT"],
        ["MEDIUM", "In Ellis's ABC model, B stands for", ["beliefs", "behaviour", "biology", "bias"], "A", "Irrational beliefs.", "REBT"],
        ["MEDIUM", "Beck's cognitive triad in depression concerns negative views of self, world and", ["future", "past", "body", "parents"], "A", "Triad.", "Cognitive therapy"],
        ["HARD", "Exposure with response prevention is a treatment of choice for", ["obsessive–compulsive disorder", "schizophrenia", "dementia", "ADHD"], "A", "Evidence-based.", "Behaviour therapy"],
        ["HARD", "Rewarding desired behaviour with exchangeable tokens is a", ["token economy", "aversion therapy", "flooding", "Gestalt technique"], "A", "Operant.", "Behaviour therapy"],
      ],
    },
    "Meditation and biological therapies": {
      lesson: [
        { id: "med", type: "text", heading: "Meditation", body: "Concentrative meditation (focusing on a mantra or breath, e.g. Transcendental Meditation) and mindfulness meditation (non-judgemental awareness of the present; Kabat-Zinn's Mindfulness-Based Stress Reduction; Vipassana). Effects: reduced stress, anxiety and depressive relapse, lower blood pressure, altered attention networks; yoga and pranayama are used in Indian clinical settings." },
        { id: "bio", type: "table", caption: "Biological therapies", headers: ["Treatment", "Use"], rows: [["Antipsychotics", "Schizophrenia (dopamine antagonists; typical and atypical); side effect tardive dyskinesia"], ["Antidepressants", "SSRIs, SNRIs, tricyclics, MAOIs"], ["Mood stabilisers", "Lithium for bipolar disorder"], ["Anxiolytics", "Benzodiazepines (GABA enhancement); dependence risk"], ["Electroconvulsive therapy", "Severe, treatment-resistant depression"], ["Brain stimulation, psychosurgery", "rTMS, deep brain stimulation; rare lesion surgery"]] },
      ],
      mcqs: [
        ["EASY", "Lithium is used mainly to treat", ["bipolar disorder", "schizophrenia", "phobias", "ADHD"], "A", "Mood stabiliser.", "Biological"],
        ["EASY", "Mindfulness-Based Stress Reduction was developed by", ["Jon Kabat-Zinn", "Aaron Beck", "Hans Selye", "Albert Ellis"], "A", "1979.", "Meditation"],
        ["MEDIUM", "Antipsychotic drugs mainly block receptors for", ["dopamine", "serotonin only", "GABA", "acetylcholine"], "A", "Dopamine hypothesis.", "Biological"],
        ["MEDIUM", "ECT is used today mainly for", ["severe treatment-resistant depression", "mild anxiety", "learning disability", "insomnia"], "A", "Indication.", "Biological"],
        ["HARD", "Benzodiazepines act by enhancing", ["GABA activity", "dopamine release", "serotonin reuptake", "glutamate"], "A", "Anxiolytics.", "Biological"],
        ["HARD", "Mindfulness meditation differs from concentrative meditation by", ["non-judgemental awareness of all present experience", "focusing only on a mantra", "using drugs", "avoiding attention"], "A", "Styles.", "Meditation"],
      ],
    },
    "Organisational behaviour, diversity and culture": {
      lesson: [
        { id: "txt", type: "text", heading: "OB foundations", body: "Organisational behaviour studies individuals, groups and structures in organisations to improve effectiveness and well-being; roots in scientific management (Taylor), the Hawthorne studies (Mayo: social factors) and human relations. Workforce diversity: demographic (age, gender, caste, ethnicity, disability) and deep-level (values, personality); benefits for creativity, risks of conflict; inclusion and diversity management. Organisational culture (Schein): artefacts, espoused values and basic assumptions; strong vs weak cultures; socialisation of newcomers; national culture dimensions (Hofstede) shape management. Organisational demography studies composition and tenure distribution." },
      ],
      mcqs: [
        ["EASY", "The Hawthorne studies highlighted", ["social factors in worker productivity", "scientific management only", "pay as the sole motivator", "lighting as the only factor"], "A", "Mayo.", "Foundations"],
        ["EASY", "Schein's deepest level of organisational culture is", ["basic underlying assumptions", "artefacts", "espoused values", "dress codes"], "A", "Three levels.", "Culture"],
        ["MEDIUM", "Scientific management was developed by", ["Frederick Taylor", "Elton Mayo", "Edgar Schein", "Henri Fayol"], "A", "1911.", "Foundations"],
        ["MEDIUM", "Differences in values and personality are", ["deep-level diversity", "surface-level diversity", "demographic diversity", "structural diversity"], "A", "Harrison.", "Diversity"],
        ["HARD", "The process by which newcomers learn an organisation's culture is", ["organisational socialisation", "groupthink", "job enrichment", "downsizing"], "A", "Onboarding.", "Culture"],
        ["HARD", "Organisational demography refers to", ["the composition of an organisation's workforce", "the organisation's market share", "its legal structure", "its location"], "A", "Pfeffer.", "Diversity"],
      ],
    },
    "Decision making, power and politics in organisations": {
      lesson: [
        { id: "txt", type: "text", heading: "Decisions", body: "Rational decision model (define problem, criteria, alternatives, evaluate, choose) versus bounded rationality and satisficing (Simon), intuitive decision making, garbage-can model, escalation of commitment, group decision techniques (brainstorming, nominal group technique, Delphi), and biases (overconfidence, anchoring, confirmation, framing)." },
        { id: "pol", type: "text", heading: "Power and politics", body: "Power is the capacity to influence others; bases (French and Raven) and dependence (resources that are important, scarce, non-substitutable). Influence tactics: rational persuasion, inspirational appeals, consultation, ingratiation, exchange, coalitions, pressure. Organisational politics: actions to influence outcomes not formally sanctioned; driven by ambiguity, scarce resources and zero-sum reward systems; impression management; perceived politics lowers satisfaction and raises turnover." },
      ],
      mcqs: [
        ["EASY", "Choosing the first satisfactory option is", ["satisficing", "optimising", "brainstorming", "escalation"], "A", "Simon.", "Decisions"],
        ["EASY", "Collecting anonymous expert judgements over several rounds is the", ["Delphi technique", "nominal group technique", "brainstorming", "devil's advocacy"], "A", "Group technique.", "Decisions"],
        ["MEDIUM", "Continuing to invest in a failing project is", ["escalation of commitment", "satisficing", "anchoring", "groupthink"], "A", "Staw.", "Decisions"],
        ["MEDIUM", "Dependence-based power is greatest when a resource is", ["important, scarce and non-substitutable", "abundant", "unimportant", "easily replaced"], "A", "Dependence.", "Power"],
        ["HARD", "Organisational politics tends to increase when", ["resources are scarce and roles ambiguous", "goals are very clear", "resources are abundant", "rewards are not zero-sum"], "A", "Antecedents.", "Politics"],
        ["HARD", "The garbage-can model describes decisions in", ["organised anarchies with fluid participation", "perfectly rational firms", "military hierarchies only", "small families"], "A", "Cohen, March, Olsen.", "Decisions"],
      ],
    },
    "Leadership theories and styles": {
      lesson: [
        { id: "tab", type: "table", caption: "Theories", headers: ["Approach", "Key ideas"], rows: [["Trait", "Great man; traits like intelligence, dominance (limited predictive power)"], ["Behavioural", "Ohio State (initiating structure, consideration); Michigan (employee- vs production-oriented); Blake–Mouton managerial grid; Lewin's autocratic, democratic, laissez-faire styles"], ["Contingency", "Fiedler (LPC score; situation favourableness), Hersey–Blanchard situational leadership (readiness), House's path–goal theory, Vroom–Yetton decision model"], ["Leader–member exchange", "In-group and out-group dyads"], ["Transformational vs transactional", "Burns, Bass: inspiration, intellectual stimulation, individualised consideration vs contingent reward"], ["Others", "Charismatic, servant, authentic leadership; Indian nurturant–task leader (J. B. P. Sinha)"]] },
      ],
      mcqs: [
        ["EASY", "Lewin's three leadership styles are autocratic, democratic and", ["laissez-faire", "charismatic", "transactional", "servant"], "A", "1939.", "Styles"],
        ["EASY", "Leadership that inspires followers to transcend self-interest is", ["transformational", "transactional", "laissez-faire", "autocratic"], "A", "Bass.", "Theories"],
        ["MEDIUM", "Fiedler's contingency model measures leaders with the", ["LPC scale", "managerial grid", "MBTI", "16PF"], "A", "Least preferred co-worker.", "Contingency"],
        ["MEDIUM", "The managerial grid was developed by", ["Blake and Mouton", "Hersey and Blanchard", "Vroom and Yetton", "Burns and Bass"], "A", "1964.", "Behavioural"],
        ["HARD", "The nurturant–task leadership model was proposed by", ["J. B. P. Sinha", "Udai Pareek", "Durganand Sinha", "Ashis Nandy"], "A", "Indian context.", "Theories"],
        ["HARD", "House's path–goal theory says leaders should", ["clarify paths to goals and remove obstacles", "keep a fixed style", "avoid followers", "focus on traits only"], "A", "1971.", "Contingency"],
      ],
    },
    "Positive organisational behaviour and performance management": {
      lesson: [
        { id: "pob", type: "text", heading: "Positive OB", body: "Positive organisational behaviour (Luthans) studies measurable, developable strengths: psychological capital (PsyCap: hope, efficacy, resilience, optimism — HERO), work engagement (vigour, dedication, absorption), flow, organisational citizenship behaviour, thriving and well-being; draws on positive psychology (Seligman)." },
        { id: "pm", type: "text", heading: "Performance management", body: "Setting goals (Locke's goal-setting theory: specific, difficult goals with feedback), appraisal methods (rating scales, BARS, 360-degree feedback, MBO), and rewards and punishment based on reinforcement (organisational behaviour modification: positive reinforcement most effective; punishment should be immediate, consistent and focused on behaviour). Expectancy theory (Vroom: expectancy × instrumentality × valence) and equity theory (Adams) explain reactions to rewards; Herzberg's hygiene factors and motivators." },
      ],
      mcqs: [
        ["EASY", "Psychological capital includes hope, efficacy, resilience and", ["optimism", "obedience", "intelligence", "income"], "A", "HERO.", "Positive OB"],
        ["EASY", "Locke's goal-setting theory recommends goals that are", ["specific and challenging", "vague and easy", "unrelated to feedback", "set only by others"], "A", "1968.", "Performance"],
        ["MEDIUM", "In Vroom's expectancy theory, motivation = expectancy × instrumentality ×", ["valence", "equity", "hygiene", "ability"], "A", "1964.", "Performance"],
        ["MEDIUM", "Feedback from supervisors, peers, subordinates and self is", ["360-degree feedback", "MBO", "forced ranking", "BARS"], "A", "Appraisal.", "Performance"],
        ["HARD", "Herzberg called salary and working conditions", ["hygiene factors", "motivators", "valences", "intrinsic rewards"], "A", "Two-factor theory.", "Performance"],
        ["HARD", "Behaviourally anchored rating scales (BARS) combine rating scales with", ["specific behavioural examples", "personality tests", "peer nominations", "sales figures only"], "A", "Appraisal.", "Performance"],
      ],
    },
  },

  "Applications of Psychology": {
    "Educational psychology, counselling and guidance": {
      lesson: [
        { id: "txt", type: "text", heading: "Psychology in schools", body: "Applications of learning theories: reinforcement and shaping, programmed instruction (Skinner), mastery learning (Bloom), discovery learning (Bruner), scaffolding (Vygotsky), constructivist classrooms; Bloom's taxonomy of objectives. Motivation in school: intrinsic motivation, goal orientation (mastery vs performance), attribution retraining, self-efficacy, teacher expectancy (Rosenthal and Jacobson's Pygmalion effect). Factors in achievement: intelligence, motivation, SES, home environment, teaching quality, peer influence, self-regulated learning. Counselling and guidance: educational, vocational and personal guidance; directive (Williamson) and non-directive (Rogers) counselling; career development theories (Super, Holland's RIASEC types); special needs and inclusive education." },
      ],
      mcqs: [
        ["EASY", "Teachers' expectations affecting student performance is the", ["Pygmalion effect", "Hawthorne effect", "halo effect", "Barnum effect"], "A", "Rosenthal and Jacobson.", "Motivation"],
        ["EASY", "Holland's theory classifies vocational personalities with the code", ["RIASEC", "OCEAN", "PEN", "HERO"], "A", "Six types.", "Guidance"],
        ["MEDIUM", "Bloom's mastery learning holds that most students can master material given", ["enough time and corrective feedback", "high IQ only", "punishment", "competition"], "A", "1968.", "Learning"],
        ["MEDIUM", "Non-directive counselling is associated with", ["Carl Rogers", "E. G. Williamson", "Donald Super", "B. F. Skinner"], "A", "Client-centred.", "Guidance"],
        ["HARD", "Students aiming to understand material rather than outperform others have a", ["mastery goal orientation", "performance goal orientation", "external locus", "fixed mindset"], "A", "Dweck, Ames.", "Motivation"],
        ["HARD", "Donald Super's theory emphasises", ["career development across life stages and self-concept", "trait matching only", "luck", "personality types only"], "A", "Life-span, life-space.", "Guidance"],
      ],
    },
    "Psychology in groups and organisations": {
      lesson: [
        { id: "txt", type: "text", heading: "Applying theories at work", body: "Motivation theories (Maslow, Herzberg, McClelland, Vroom, equity, goal-setting, self-determination) inform job design (job enrichment; Hackman and Oldham's job characteristics model: skill variety, task identity, task significance, autonomy, feedback), reward systems and employee engagement. Learning theories underpin training (transfer of training, Kirkpatrick's four levels: reaction, learning, behaviour, results), and organisational behaviour modification. Emotions at work: emotional labour (Hochschild), affective events, EI in leadership. Perception: attribution errors in appraisal, stereotypes in selection, halo effects. Group dynamics: team building, cohesion, managing conflict, avoiding groupthink, communication networks." },
      ],
      mcqs: [
        ["EASY", "The job characteristics model was developed by", ["Hackman and Oldham", "Herzberg and Mausner", "Vroom and Yetton", "Blake and Mouton"], "A", "1976.", "Job design"],
        ["EASY", "Managing displayed emotions as part of a job is", ["emotional labour", "emotional intelligence", "burnout", "flow"], "A", "Hochschild.", "Emotions"],
        ["MEDIUM", "Kirkpatrick's four levels of training evaluation end with", ["results", "reaction", "learning", "behaviour"], "A", "Model.", "Training"],
        ["MEDIUM", "Job enrichment draws on", ["Herzberg's motivators", "Taylor's time studies", "Pavlovian conditioning", "Freud's defences"], "A", "Vertical loading.", "Job design"],
        ["HARD", "In the job characteristics model, autonomy produces the critical psychological state of", ["experienced responsibility for outcomes", "knowledge of results", "experienced meaningfulness only", "job security"], "A", "Mediating states.", "Job design"],
        ["HARD", "Transfer of training refers to", ["applying learned skills on the job", "moving employees between jobs", "outsourcing training", "promotion"], "A", "Baldwin and Ford.", "Training"],
      ],
    },
    "Personal space, crowding and territoriality": {
      lesson: [
        { id: "txt", type: "text", heading: "Environmental psychology", body: "Personal space is the portable invisible boundary around a person (Sommer). Hall's proxemics zones: intimate (0–45 cm), personal (45 cm–1.2 m), social (1.2–3.6 m), public (> 3.6 m); preferred distances vary with culture, gender, status and relationship; invasion produces discomfort and compensatory behaviour. Density is physical (people per area); crowding is the subjective feeling of too little space, depending on control, social support and culture. Calhoun's rat 'behavioural sink' studies; human effects of crowding include stress, withdrawal, reduced helping and aggression in some conditions. Territoriality (Altman): primary (home), secondary (club, regular seat) and public territories, marked and defended to regulate privacy and social interaction." },
      ],
      mcqs: [
        ["EASY", "The study of interpersonal distance is called", ["proxemics", "kinesics", "ergonomics", "phonetics"], "A", "Edward Hall.", "Personal space"],
        ["EASY", "The subjective feeling of too little space is", ["crowding", "density", "territoriality", "privacy"], "A", "Distinction.", "Crowding"],
        ["MEDIUM", "In Hall's scheme, conversations between friends usually occur in the", ["personal distance zone", "intimate zone", "social zone", "public zone"], "A", "45 cm–1.2 m.", "Personal space"],
        ["MEDIUM", "One's home is an example of a", ["primary territory", "secondary territory", "public territory", "interaction territory"], "A", "Altman.", "Territoriality"],
        ["HARD", "Calhoun's high-density rat colonies produced the", ["behavioural sink", "visual cliff", "learned helplessness", "Skinner box"], "A", "1962.", "Crowding"],
        ["HARD", "Feelings of crowding are reduced when people have", ["perceived control over the situation", "higher density", "less privacy", "more noise"], "A", "Control.", "Crowding"],
      ],
    },
    "Mental health and wellbeing interventions": {
      lesson: [
        { id: "txt", type: "text", heading: "Promotion and prevention", body: "WHO defines mental health as a state of well-being in which a person realises their abilities, copes with normal stresses, works productively and contributes to the community. Prevention levels: primary (prevent onset: life skills education, stress management), secondary (early detection and intervention), tertiary (rehabilitation, relapse prevention). Positive psychology interventions (Seligman's PERMA: positive emotion, engagement, relationships, meaning, accomplishment): gratitude journaling, strengths use, kindness. Community mental health, task-sharing with lay counsellors, tele-mental health (Tele-MANAS, 2022), school and workplace programmes, suicide prevention. In India: National Mental Health Programme (1982), District Mental Health Programme, Mental Healthcare Act 2017 (rights-based, decriminalised suicide attempts)." },
      ],
      mcqs: [
        ["EASY", "Preventing the onset of disorders through education is", ["primary prevention", "secondary prevention", "tertiary prevention", "rehabilitation"], "A", "Levels.", "Prevention"],
        ["EASY", "Seligman's model of well-being is", ["PERMA", "HERO", "OCEAN", "RIASEC"], "A", "Flourish.", "Positive psychology"],
        ["MEDIUM", "India's rights-based mental health law is the", ["Mental Healthcare Act 2017", "Mental Health Act 1987 only", "Persons with Disabilities Act 1995", "Lunacy Act 1912"], "A", "2017.", "India"],
        ["MEDIUM", "Rehabilitation and relapse prevention are forms of", ["tertiary prevention", "primary prevention", "secondary prevention", "promotion"], "A", "Levels.", "Prevention"],
        ["HARD", "India's National Mental Health Programme was launched in", ["1982", "1947", "2017", "1996"], "A", "Year.", "India"],
        ["HARD", "Training lay health workers to deliver basic psychological care is", ["task-sharing", "psychoanalysis", "deinstitutionalisation only", "psychosurgery"], "A", "Global mental health.", "Interventions"],
      ],
    },
  },
};
