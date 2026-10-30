// XH · Linguistics typology, methods and applied linguistics, and Contemporary Indian Philosophy topics: lessons and
// practice MCQs (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const XH_APPLIED: Record<string, Record<string, TopicContent>> = {
  "Typology and Universals (Language Classification)": {
    "Morphological typology": {
      lesson: [
        { id: "tab", type: "table", caption: "Classical types", headers: ["Type", "Characteristics", "Examples"], rows: [["Isolating (analytic)", "Words largely monomorphemic; grammar by word order and particles", "Mandarin, Vietnamese"], ["Agglutinative", "Many morphemes per word, each with one meaning, clearly segmentable", "Turkish, Tamil, Japanese"], ["Fusional (inflectional)", "Affixes fuse several meanings (cumulative exponence)", "Latin, Sanskrit, Russian"], ["Polysynthetic / incorporating", "Very long words incorporating arguments", "Inuktitut, Mohawk"]] },
        { id: "idx", type: "callout", variant: "note", body: "Greenberg quantified typology with indices such as the index of synthesis (morphemes per word) and index of agglutination. Most languages mix types; English is mostly analytic with some fusional morphology." },
      ],
      mcqs: [
        ["EASY", "Mandarin Chinese is a classic example of an", ["isolating language", "agglutinative language", "fusional language", "polysynthetic language"], "A", "Typology.", "Types"],
        ["EASY", "Turkish and Tamil are typically classified as", ["agglutinative", "isolating", "fusional", "polysynthetic"], "A", "Segmentable morphemes.", "Types"],
        ["MEDIUM", "A single Latin ending expressing case, number and gender together shows", ["fusional (cumulative) morphology", "agglutination", "isolation", "incorporation"], "A", "Fusion.", "Types"],
        ["MEDIUM", "Languages forming very long words that incorporate objects are", ["polysynthetic", "isolating", "analytic", "tonal"], "A", "Inuktitut.", "Types"],
        ["HARD", "Greenberg's index of synthesis measures", ["morphemes per word", "words per sentence", "phonemes per morpheme", "tones per syllable"], "A", "Quantitative typology.", "Indices"],
        ["HARD", "English is best described as", ["largely analytic with some fusional features", "purely polysynthetic", "fully agglutinative", "tonal and isolating"], "A", "Mixed.", "Types"],
      ],
    },
    "Genetic classification and language families": {
      lesson: [
        { id: "txt", type: "text", heading: "Families", body: "Genetic classification groups languages descended from a common ancestor, established through the comparative method. Major families: Indo-European (Indo-Iranian, Germanic, Romance, Slavic, Celtic, Hellenic), Sino-Tibetan, Niger-Congo, Austronesian, Afro-Asiatic, Dravidian, Austroasiatic, Uralic, Turkic. Isolates have no known relatives (Basque; in India, Nihali, Burushaski). Language trees use subgroups based on shared innovations. Typological similarity is not evidence of genetic relationship." },
      ],
      mcqs: [
        ["EASY", "English and Hindi both belong to the", ["Indo-European family", "Dravidian family", "Sino-Tibetan family", "Austroasiatic family"], "A", "Genetic.", "Families"],
        ["EASY", "A language with no known relatives is an", ["isolate", "creole", "pidgin", "dialect"], "A", "Basque.", "Isolates"],
        ["MEDIUM", "Burushaski is", ["a language isolate", "an Indo-Aryan language", "a Dravidian language", "a Tibeto-Burman language"], "A", "Gilgit-Baltistan.", "Isolates"],
        ["MEDIUM", "Subgroups within a family are best established by", ["shared innovations", "shared retentions", "typological similarity", "geographical proximity"], "A", "Method.", "Classification"],
        ["HARD", "Genetic classification differs from typological classification because it is based on", ["common descent", "structural similarity", "geography", "script"], "A", "Ancestry.", "Classification"],
        ["HARD", "Austronesian languages are spread across", ["Madagascar to Polynesia", "South Asia only", "Europe", "the Americas"], "A", "Vast range.", "Families"],
      ],
    },
    "Greenberg's universals and word-order typology": {
      lesson: [
        { id: "txt", type: "text", heading: "Universals", body: "Universals may be absolute (all languages have vowels) or statistical tendencies, and unconditional or implicational (if P then Q). Greenberg (1963) proposed 45 universals from a 30-language sample, e.g. Universal 3: VSO languages are prepositional; Universal 4: SOV languages are overwhelmingly postpositional. Word-order correlations: OV languages tend to have postpositions, genitive–noun, and verb–auxiliary order; VO languages the reverse (head-direction harmony). Most common basic orders: SOV (~45%) and SVO (~42%); object-initial orders are rare. Implicational hierarchies: the accessibility hierarchy for relativisation (Keenan and Comrie)." },
      ],
      mcqs: [
        ["EASY", "The two most common basic word orders are", ["SOV and SVO", "VOS and OVS", "OSV and VSO", "VSO and VOS"], "A", "Frequencies.", "Word order"],
        ["EASY", "Hindi has basic word order", ["SOV", "SVO", "VSO", "VOS"], "A", "Verb-final.", "Word order"],
        ["MEDIUM", "Greenberg found that SOV languages are mostly", ["postpositional", "prepositional", "without adpositions", "verb-initial"], "A", "Universal 4.", "Universals"],
        ["MEDIUM", "'If a language has X, it has Y' is an", ["implicational universal", "absolute universal", "tendency without condition", "areal feature"], "A", "Form.", "Universals"],
        ["HARD", "Keenan and Comrie's hierarchy concerns", ["accessibility to relativisation", "sonority", "tone", "case marking in nouns only"], "A", "1977.", "Hierarchies"],
        ["HARD", "Greenberg's 1963 universals were based on a sample of about", ["30 languages", "300 languages", "3 languages", "3000 languages"], "A", "Sample.", "Universals"],
      ],
    },
    "South Asia as a linguistic area": {
      lesson: [
        { id: "fam", type: "table", caption: "Families of South Asia", headers: ["Family", "Languages"], rows: [["Indo-Aryan (Indo-European)", "Hindi, Bengali, Marathi, Gujarati, Punjabi, Odia, Assamese"], ["Dravidian", "Tamil, Telugu, Kannada, Malayalam; Brahui, Gondi, Kurukh"], ["Austro-Asiatic (Munda, Khasian)", "Santali, Mundari, Ho, Khasi"], ["Tibeto-Burman (Sino-Tibetan)", "Manipuri (Meitei), Bodo, Mizo, Garo, Nagamese contact varieties"], ["Others", "Andamanese, isolates (Nihali, Burushaski)"]] },
        { id: "areal", type: "text", heading: "Areal features (Emeneau 1956, Masica)", body: "Despite different families, South Asian languages share retroflex consonants, SOV order with postpositions, dative (experiencer) subjects, conjunctive participles, compound/light verbs, echo-word reduplication, quotative markers and classifiers in some. This convergence through contact makes India a linguistic area (Sprachbund)." },
      ],
      mcqs: [
        ["EASY", "Santali belongs to the", ["Austro-Asiatic family", "Dravidian family", "Indo-Aryan family", "Tibeto-Burman family"], "A", "Munda.", "Families"],
        ["EASY", "Retroflex consonants are an", ["areal feature of South Asian languages", "exclusively Indo-Aryan innovation never found in Dravidian", "English feature", "absent in India"], "A", "Emeneau.", "Areal"],
        ["MEDIUM", "India as a linguistic area was influentially argued by", ["Murray Emeneau", "Joseph Greenberg", "William Labov", "George Grierson only"], "A", "1956.", "Areal"],
        ["MEDIUM", "Dative subjects with verbs of experience ('mujhe bhūkh lagī hai') are", ["a South Asian areal feature", "unique to English", "a Bantu feature", "found only in Tamil"], "A", "Convergence.", "Areal"],
        ["HARD", "Brahui, spoken in Pakistan, belongs to the", ["Dravidian family", "Indo-Aryan family", "Iranian family", "Munda family"], "A", "Northern outlier.", "Families"],
        ["HARD", "Manipuri (Meitei) is a", ["Tibeto-Burman language", "Dravidian language", "Austro-Asiatic language", "Indo-Aryan language"], "A", "Eighth Schedule.", "Families"],
      ],
    },
    "Constitutional provisions for languages in India": {
      lesson: [
        { id: "tab", type: "table", caption: "Key provisions", headers: ["Article", "Provision"], rows: [["29", "Protection of the distinct language, script and culture of citizens"], ["30", "Minorities' right to establish educational institutions"], ["120, 210", "Languages in Parliament and state legislatures"], ["343–344", "Official language of the Union; Official Language Commission"], ["345–347", "Official languages of states"], ["348", "Language of Supreme Court, High Courts and legislation (English unless provided otherwise)"], ["350, 350A, 350B", "Representations in any language; mother-tongue instruction at primary stage; Special Officer for linguistic minorities"], ["351", "Directive to promote the spread of Hindi"], ["Eighth Schedule", "22 scheduled languages"]] },
      ],
      mcqs: [
        ["EASY", "The Article that directs the Union to promote the spread of Hindi is", ["351", "343", "29", "348"], "A", "Directive.", "Provisions"],
        ["EASY", "The right of citizens to conserve their language, script and culture is in Article", ["29", "343", "350B", "120"], "A", "Fundamental right.", "Provisions"],
        ["MEDIUM", "The language of the Supreme Court is governed by Article", ["348", "345", "351", "30"], "A", "Courts.", "Provisions"],
        ["MEDIUM", "A Special Officer for linguistic minorities is provided under Article", ["350B", "350A", "344", "29"], "A", "Commissioner.", "Provisions"],
        ["HARD", "Article 344 provides for", ["a commission and committee on the official language", "state official languages", "minority institutions", "the Eighth Schedule"], "A", "Official Language Commission.", "Provisions"],
        ["HARD", "Official languages of states are dealt with in Article", ["345", "343", "350A", "120"], "A", "States.", "Provisions"],
      ],
    },
  },

  "Methods of Analysis (How to Do Linguistics)": {
    "Fieldwork, experiments and elicitation": {
      lesson: [
        { id: "txt", type: "text", heading: "Gathering data", body: "Linguistic fieldwork collects primary data from speakers in their communities, often on under-documented languages: recording natural discourse (narratives, conversations) and elicitation. Elicitation techniques: translation from a contact language, word lists (Swadesh list), paradigm elicitation, grammaticality and acceptability judgements, picture and video stimuli (e.g. Frog Story, Pear Story), map tasks and questionnaires. Experiments in the lab or field (reaction times, eye-tracking, ERP) test hypotheses about processing. Good practice: consultant training, metadata, high-quality recording, triangulating elicited and naturalistic data, and avoiding leading questions (the observer's paradox in sociolinguistic interviews)." },
      ],
      mcqs: [
        ["EASY", "Asking a speaker to judge whether a sentence is acceptable is a", ["grammaticality judgement task", "corpus annotation", "spectrogram", "census"], "A", "Elicitation.", "Elicitation"],
        ["EASY", "The Swadesh list is a list of", ["basic vocabulary items", "grammar rules", "phonetic symbols", "language families"], "A", "Core vocabulary.", "Elicitation"],
        ["MEDIUM", "The 'Pear Story' and 'Frog Story' are", ["stimuli for eliciting narratives", "corpora", "phonological rules", "language families"], "A", "Chafe; Mayer.", "Elicitation"],
        ["MEDIUM", "Labov's 'observer's paradox' refers to", ["observing natural speech while being observed changes it", "observers cannot hear", "data contradicts theory", "speakers refuse to talk"], "A", "Problem.", "Fieldwork"],
        ["HARD", "Eye-tracking in psycholinguistic experiments measures", ["where and how long people look during processing", "brain waves", "vocal fold vibration", "lexical frequency"], "A", "Method.", "Experiments"],
        ["HARD", "Elicitation through translation alone risks", ["interference from the contact language's structure", "too much natural data", "no data", "excessive metadata"], "A", "Calques.", "Elicitation"],
      ],
    },
    "Sampling and data analysis in linguistics": {
      lesson: [
        { id: "txt", type: "text", heading: "Sampling", body: "Sampling should match the research question: random or stratified samples of speakers by age, gender, class (variationist studies), judgement or snowball sampling in fieldwork, and language samples for typology controlled for genealogical and areal bias. Small numbers of informants may suffice for describing grammar but not for variation." },
        { id: "an", type: "text", heading: "Analysis", body: "Quantitative methods: frequencies, percentages, cross-tabulation, chi-square tests, t-tests, correlation, regression and mixed-effects models (speaker and item as random effects); variable-rule analysis (Goldvarb, Rbrul). Qualitative methods: interpretive analysis of discourse, conversation analysis, ethnography. Mixed methods combine both." },
      ],
      mcqs: [
        ["EASY", "Dividing speakers by age and gender before random sampling is", ["stratified sampling", "snowball sampling", "convenience sampling", "census"], "A", "Strata.", "Sampling"],
        ["EASY", "Counting how often a variant occurs is a", ["quantitative method", "qualitative method", "phonetic transcription", "elicitation"], "A", "Frequency.", "Analysis"],
        ["MEDIUM", "Testing whether variant choice depends on social class (categorical data) commonly uses", ["the chi-square test", "Grimm's Law", "the comparative method", "X-bar theory"], "A", "Contingency tables.", "Analysis"],
        ["MEDIUM", "Mixed-effects models in linguistics treat speakers and items as", ["random effects", "fixed constants", "irrelevant", "dependent variables"], "A", "Modern practice.", "Analysis"],
        ["HARD", "Typological samples are controlled to avoid", ["genealogical and areal bias", "random variation", "too many languages", "phonological detail"], "A", "Dryer.", "Sampling"],
        ["HARD", "Goldvarb and Rbrul are tools for", ["variable-rule (multivariate) analysis of variation", "phonetic transcription", "syntactic parsing", "lexicography"], "A", "Variationist.", "Analysis"],
      ],
    },
    "Research ethics in linguistics": {
      lesson: [
        { id: "txt", type: "text", heading: "Ethical responsibilities", body: "Researchers must obtain informed consent (written, oral or recorded as culturally appropriate), explain purposes and uses of data, protect privacy and confidentiality (anonymisation where requested), avoid harm, and respect community ownership and intellectual property of language materials. Ethics review boards approve protocols. Collaborative and community-based research gives speakers active roles, shares benefits (materials for schools, archives accessible to communities) and credits consultants. Special care is needed with minors, vulnerable groups, sacred or restricted knowledge, and covert recording." },
      ],
      mcqs: [
        ["EASY", "Before recording speakers, researchers must obtain", ["informed consent", "payment from speakers", "government ownership", "a dictionary"], "A", "Ethics.", "Consent"],
        ["EASY", "Removing identifying information from data is", ["anonymisation", "transcription", "glossing", "elicitation"], "A", "Privacy.", "Privacy"],
        ["MEDIUM", "Community-based language research emphasises", ["collaboration and benefits for the speech community", "researcher ownership only", "secret recording", "publication speed"], "A", "Czaykowska-Higgins.", "Collaboration"],
        ["MEDIUM", "Recording people without their knowledge is", ["generally unethical without special approval", "always required", "standard practice", "legally neutral everywhere"], "A", "Covert recording.", "Consent"],
        ["HARD", "Sacred or restricted knowledge in recordings should be", ["archived with access restrictions agreed with the community", "published openly", "deleted always", "sold"], "A", "Access protocols.", "Ownership"],
        ["HARD", "Oral consent may be preferred over written consent where", ["literacy or cultural norms make signatures inappropriate", "speakers are literate professors", "consent is unnecessary", "data are anonymous"], "A", "Culturally appropriate.", "Consent"],
      ],
    },
    "Corpora: development, annotation, types and analysis": {
      lesson: [
        { id: "txt", type: "text", heading: "Corpus linguistics", body: "A corpus is a principled, machine-readable collection of authentic texts or transcribed speech, designed to be representative and balanced (e.g. Brown Corpus 1961, British National Corpus, Kolhapur Corpus of Indian English, EMILLE for South Asian languages). Types: general vs specialised, written vs spoken, synchronic vs diachronic, monolingual vs parallel (translations) vs comparable, learner corpora, monitor corpora. Annotation adds POS tags, lemmas, syntactic trees (treebanks), semantic or discourse labels; inter-annotator agreement (Cohen's kappa) checks reliability. Analysis: frequency lists, concordances (KWIC), collocations (mutual information, log-likelihood), keyness, n-grams, type–token ratio." },
        { id: "ex", type: "example", title: "Type–token ratio", question: "A text has 1000 tokens and 400 distinct word types.", steps: ["TTR = 400/1000"], answer: "0.4" },
      ],
      mcqs: [
        ["EASY", "A corpus is", ["a principled collection of authentic texts", "a single dictionary entry", "a grammar rule", "a phoneme inventory"], "A", "Definition.", "Corpora"],
        ["EASY", "A corpus of texts with their translations is a", ["parallel corpus", "monitor corpus", "learner corpus", "spoken corpus"], "A", "Types.", "Types"],
        ["MEDIUM", "A display of a word with its surrounding context lines is a", ["concordance (KWIC)", "frequency list", "treebank", "lexicon"], "A", "Key word in context.", "Analysis"],
        ["MEDIUM", "A syntactically annotated corpus is a", ["treebank", "word list", "comparable corpus", "lexicon"], "A", "Annotation.", "Annotation"],
        ["HARD", "1000 tokens and 400 types give a type–token ratio of", ["0.4", "2.5", "0.6", "400"], "A", "Types/tokens.", "Analysis"],
        ["HARD", "Reliability of manual annotation is measured by", ["inter-annotator agreement such as Cohen's kappa", "type–token ratio", "mutual information", "log-likelihood keyness"], "A", "Agreement.", "Annotation"],
      ],
    },
  },

  "Applied Linguistics (Linguistics in the Real World)": {
    "First language acquisition": {
      lesson: [
        { id: "st", type: "table", caption: "Milestones", headers: ["Age (approx.)", "Stage"], rows: [["0–6 months", "Cooing; perception of many contrasts"], ["6–10 months", "Canonical babbling (ba-ba)"], ["~12 months", "First words; holophrases"], ["18–24 months", "Vocabulary spurt; two-word (telegraphic) stage"], ["2–4 years", "Grammatical morphemes (Brown's 14 morphemes); overregularisation ('goed')"], ["4–5+ years", "Complex sentences; later pragmatics and literacy"]] },
        { id: "th", type: "text", heading: "Theories", body: "Behaviourist (Skinner: imitation and reinforcement) — challenged by Chomsky's 1959 review. Nativist: innate Language Acquisition Device/UG; poverty of the stimulus; critical period hypothesis (Lenneberg; Genie case). Interactionist/social (Vygotsky's ZPD, Bruner's LASS — child-directed speech). Usage-based/constructivist (Tomasello): learning from patterns and intention-reading. Connectionist and statistical learning (Saffran: infants track transitional probabilities)." },
      ],
      mcqs: [
        ["EASY", "A child saying 'goed' instead of 'went' shows", ["overregularisation", "imitation", "babbling", "code-mixing"], "A", "Rule application.", "Stages"],
        ["EASY", "The critical period hypothesis was proposed by", ["Eric Lenneberg", "B. F. Skinner", "Jean Piaget", "Roger Brown"], "A", "1967.", "Theories"],
        ["MEDIUM", "Chomsky's 1959 review criticised", ["Skinner's Verbal Behavior", "Piaget's stages", "Vygotsky's ZPD", "Brown's morphemes"], "A", "Behaviourism.", "Theories"],
        ["MEDIUM", "Bruner's LASS refers to", ["the Language Acquisition Support System", "a phonological rule", "a corpus", "a syntactic parameter"], "A", "Social support.", "Theories"],
        ["HARD", "Saffran and colleagues showed that infants can segment speech using", ["transitional probabilities between syllables", "spelling", "grammar instruction", "semantic features only"], "A", "1996.", "Statistical learning"],
        ["HARD", "Roger Brown's longitudinal studies identified the order of acquisition of", ["14 grammatical morphemes", "phonemes only", "vowels", "word orders"], "A", "Adam, Eve, Sarah.", "Stages"],
      ],
    },
    "Speech production and comprehension": {
      lesson: [
        { id: "prod", type: "text", heading: "Production", body: "Levelt's model: conceptualisation (message), formulation (lemma selection, grammatical encoding, phonological encoding) and articulation, with self-monitoring. Evidence from speech errors (spoonerisms, exchanges, blends — Fromkin, Garrett), tip-of-the-tongue states and picture-naming latencies. Dell's spreading-activation model allows interaction between levels." },
        { id: "comp", type: "text", heading: "Comprehension", body: "Word recognition: cohort model (Marslen-Wilson) — candidates activated by initial sounds and narrowed until the uniqueness point; TRACE (interactive connectionist). Lexical access is affected by frequency, neighbourhood density and context. Sentence processing: garden-path model (Frazier: minimal attachment, late closure) versus constraint-based models; real-time measures include self-paced reading, eye-tracking and ERPs (N400 for semantic anomaly, P600 for syntactic anomaly)." },
      ],
      mcqs: [
        ["EASY", "Saying 'You have hissed all my mystery lectures' for 'missed all my history lectures' is a", ["spoonerism", "garden path", "overregularisation", "code-switch"], "A", "Exchange error.", "Production"],
        ["EASY", "Levelt's model includes conceptualisation, formulation and", ["articulation", "elicitation", "annotation", "translation"], "A", "Stages.", "Production"],
        ["MEDIUM", "The cohort model of word recognition was proposed by", ["William Marslen-Wilson", "Lyn Frazier", "Willem Levelt", "Gary Dell"], "A", "1987.", "Comprehension"],
        ["MEDIUM", "The ERP component associated with semantic anomaly is the", ["N400", "P600", "P300", "MMN"], "A", "Kutas and Hillyard.", "Comprehension"],
        ["HARD", "Frazier's principle of minimal attachment prefers", ["the parse with the fewest nodes", "the longest parse", "late closure only", "semantic plausibility above all"], "A", "Garden-path model.", "Comprehension"],
        ["HARD", "The P600 ERP component is typically elicited by", ["syntactic violations", "semantic anomalies", "visual flashes", "pure tones"], "A", "Osterhout and Holcomb.", "Comprehension"],
      ],
    },
    "Language and the brain": {
      lesson: [
        { id: "txt", type: "text", heading: "Neurolinguistics", body: "Language is lateralised to the left hemisphere in most right-handers. Broca's area (left inferior frontal gyrus) is linked to speech production and syntax: Broca's aphasia gives non-fluent, telegraphic speech with relatively preserved comprehension. Wernicke's area (left posterior superior temporal gyrus) is linked to comprehension: Wernicke's aphasia gives fluent but meaningless speech and poor comprehension. The arcuate fasciculus connects them (damage: conduction aphasia, impaired repetition). The Wernicke–Geschwind model is now replaced by dual-stream models (Hickok and Poeppel: dorsal and ventral streams). Methods: lesion studies, fMRI, PET, EEG/ERP, MEG, TMS, dichotic listening, Wada test." },
      ],
      mcqs: [
        ["EASY", "Language is lateralised to the left hemisphere in", ["most right-handed people", "nobody", "only left-handers", "only children"], "A", "Lateralisation.", "Lateralisation"],
        ["EASY", "Non-fluent, telegraphic speech is typical of", ["Broca's aphasia", "Wernicke's aphasia", "conduction aphasia", "dyslexia"], "A", "Frontal lesion.", "Aphasia"],
        ["MEDIUM", "Fluent but meaningless speech with poor comprehension indicates", ["Wernicke's aphasia", "Broca's aphasia", "global aphasia", "stuttering"], "A", "Temporal lesion.", "Aphasia"],
        ["MEDIUM", "The fibre tract linking Broca's and Wernicke's areas is the", ["arcuate fasciculus", "corpus callosum", "optic nerve", "cerebellum"], "A", "Conduction aphasia.", "Anatomy"],
        ["HARD", "Impaired repetition with relatively good comprehension and fluent speech suggests", ["conduction aphasia", "Broca's aphasia", "Wernicke's aphasia", "anomia only"], "A", "Arcuate damage.", "Aphasia"],
        ["HARD", "The dual-stream model of speech processing was proposed by", ["Hickok and Poeppel", "Broca and Wernicke", "Geschwind and Levitsky", "Penfield and Roberts"], "A", "2007.", "Models"],
      ],
    },
    "Bilingualism and language and cognition": {
      lesson: [
        { id: "bil", type: "text", heading: "Bilingualism", body: "Types: simultaneous versus sequential, balanced versus dominant, additive versus subtractive (Lambert), compound/coordinate/subordinate (Weinreich). Both languages are active during processing (non-selective access); bilinguals manage interference via inhibitory control (Green). Proposed cognitive effects (bilingual advantage in executive function, delayed dementia onset) are debated. Heritage speakers and multilingualism are the norm in India." },
        { id: "cog", type: "text", heading: "Language and cognition", body: "Questions about how language, mind and experience relate: linguistic relativity, thinking for speaking (Slobin), language of thought (Fodor), modularity versus domain-general cognition, embodiment and conceptual metaphor (Lakoff and Johnson: ARGUMENT IS WAR), Vygotsky's inner speech and Piaget's view that thought precedes language." },
      ],
      mcqs: [
        ["EASY", "Learning a second language while maintaining the first is", ["additive bilingualism", "subtractive bilingualism", "language death", "pidginisation"], "A", "Lambert.", "Bilingualism"],
        ["EASY", "Conceptual metaphor theory was developed by", ["Lakoff and Johnson", "Austin and Searle", "Brown and Levinson", "Halle and Marantz"], "A", "1980.", "Cognition"],
        ["MEDIUM", "Weinreich's classification of bilinguals includes compound, coordinate and", ["subordinate", "additive", "simultaneous", "balanced"], "A", "1953.", "Bilingualism"],
        ["MEDIUM", "Slobin's 'thinking for speaking' proposes that", ["language shapes thought during the act of speaking", "thought is impossible without speech", "language is innate", "speech is unnecessary for thought"], "A", "Weak relativity.", "Cognition"],
        ["HARD", "Green's inhibitory control model explains how bilinguals", ["suppress the non-target language", "forget one language", "never mix languages", "process only one language at a time"], "A", "1998.", "Bilingualism"],
        ["HARD", "Fodor's 'language of thought' hypothesis claims that thinking occurs in", ["an internal representational system (mentalese)", "the speaker's native language", "images only", "no medium"], "A", "1975.", "Cognition"],
      ],
    },
    "Computational linguistics: modelling, corpora and parsing": {
      lesson: [
        { id: "txt", type: "text", heading: "Modelling language computationally", body: "Formal grammars (regular, context-free) and automata model language; finite-state transducers model morphology and phonology. Statistical NLP learns from corpora: n-gram language models (P(wₙ | wₙ₋₁)), Hidden Markov Models for POS tagging, probabilistic context-free grammars. Parsing assigns structure: constituency parsing (CKY algorithm, chart parsing), dependency parsing (transition-based and graph-based; Universal Dependencies treebanks). Evaluation uses precision, recall, F1 and attachment scores; resources include annotated corpora and WordNets (IndoWordNet)." },
        { id: "ex", type: "example", title: "Bigram probability", question: "'the' occurs 1000 times; 'the cat' occurs 20 times.", steps: ["P(cat | the) = 20/1000"], answer: "0.02" },
      ],
      mcqs: [
        ["EASY", "Assigning grammatical structure to a sentence by computer is", ["parsing", "tagging only", "tokenisation", "stemming"], "A", "Definition.", "Parsing"],
        ["EASY", "An n-gram language model predicts a word from", ["the previous n − 1 words", "the next sentence", "its spelling", "its meaning only"], "A", "Markov assumption.", "Modelling"],
        ["MEDIUM", "If 'the' occurs 1000 times and 'the cat' 20 times, the bigram P(cat | the) is", ["0.02", "0.2", "20", "0.002"], "A", "Count ratio.", "Modelling"],
        ["MEDIUM", "Part-of-speech tagging has classically used", ["Hidden Markov Models", "Grimm's Law", "optimality theory", "spectrograms"], "A", "Statistical tagging.", "Modelling"],
        ["HARD", "The CKY algorithm parses grammars in", ["Chomsky Normal Form", "dependency format only", "finite-state form", "OT tableaux"], "A", "Dynamic programming.", "Parsing"],
        ["HARD", "Universal Dependencies provides", ["cross-linguistically consistent dependency treebanks", "phonetic alphabets", "language family trees", "speech recognisers"], "A", "Project.", "Parsing"],
      ],
    },
    "Large language models": {
      lesson: [
        { id: "txt", type: "text", heading: "LLMs", body: "Large language models are neural networks, typically based on the Transformer architecture (Vaswani et al. 2017, 'Attention Is All You Need'), trained on very large text corpora to predict tokens (subword units from byte-pair encoding or similar). Self-attention lets each token weigh all others in context. Pre-training is followed by fine-tuning and alignment methods such as instruction tuning and reinforcement learning from human feedback (RLHF). Capabilities include text generation, translation, summarisation and in-context learning from prompts. Linguistic questions: do LLMs learn syntax (probing studies), how they relate to poverty-of-the-stimulus arguments, hallucination, bias from training data, low-resource language coverage and evaluation." },
      ],
      mcqs: [
        ["EASY", "Most modern large language models are based on the", ["Transformer architecture", "finite-state automaton", "Hidden Markov Model only", "X-bar theory"], "A", "2017.", "Architecture"],
        ["EASY", "LLMs are pre-trained mainly to", ["predict the next token", "translate only", "parse trees", "recognise speech only"], "A", "Objective.", "Training"],
        ["MEDIUM", "'Attention Is All You Need' introduced", ["the Transformer", "word2vec", "LSTMs", "n-grams"], "A", "Vaswani et al.", "Architecture"],
        ["MEDIUM", "RLHF stands for", ["reinforcement learning from human feedback", "recursive language for high frequency", "rule learning for human features", "random lexical hashing function"], "A", "Alignment.", "Training"],
        ["HARD", "Byte-pair encoding is used in LLMs for", ["subword tokenisation", "phonetic transcription", "parsing", "evaluation"], "A", "Tokenisation.", "Training"],
        ["HARD", "A known weakness of LLMs is producing fluent but false statements, called", ["hallucination", "overregularisation", "code-mixing", "scrambling"], "A", "Term.", "Issues"],
      ],
    },
    "NLP applications: speech recognition, morphological analysis and sentiment analysis": {
      lesson: [
        { id: "tab", type: "table", caption: "Applications", headers: ["Application", "Approach and evaluation"], rows: [["Automatic speech recognition", "Acoustic + language models (HMM–GMM, now end-to-end neural); evaluated by word error rate WER = (S + D + I)/N"], ["Morphological analysis", "Finite-state analysers, stemming vs lemmatisation; vital for agglutinative and Indian languages"], ["Sentiment analysis", "Lexicon-based or machine-learning classifiers; polarity, aspect-based sentiment; precision/recall/F1"], ["Machine translation", "Rule-based → statistical → neural; BLEU score"], ["Others", "Named entity recognition, text-to-speech, information retrieval, chatbots"]] },
        { id: "ex", type: "example", title: "Word error rate", question: "Reference of 50 words; 3 substitutions, 1 deletion, 1 insertion.", steps: ["WER = 5/50"], answer: "10%" },
      ],
      mcqs: [
        ["EASY", "Speech recognition systems are commonly evaluated with", ["word error rate", "BLEU only", "type–token ratio", "kappa"], "A", "WER.", "ASR"],
        ["EASY", "Classifying a review as positive or negative is", ["sentiment analysis", "parsing", "stemming", "transcription"], "A", "Polarity.", "Sentiment"],
        ["MEDIUM", "3 substitutions, 1 deletion and 1 insertion in a 50-word reference give WER of", ["10%", "8%", "5%", "2%"], "A", "5/50.", "ASR"],
        ["MEDIUM", "Reducing 'studies' to 'study' using dictionary knowledge is", ["lemmatisation", "stemming only", "tokenisation", "tagging"], "A", "Lemma.", "Morphology"],
        ["HARD", "Machine translation quality is often scored automatically with", ["BLEU", "WER", "N400", "VIF"], "A", "Papineni et al.", "MT"],
        ["HARD", "Morphological analysers are especially important for Indian languages because they are", ["morphologically rich", "isolating", "tonal", "unwritten"], "A", "Agglutination.", "Morphology"],
      ],
    },
    "Second language acquisition: learning versus acquisition": {
      lesson: [
        { id: "txt", type: "text", heading: "SLA theories", body: "Krashen's Monitor Model: acquisition (subconscious, through comprehensible input i + 1) versus learning (conscious rule knowledge acting only as a monitor); natural order; affective filter. Interaction hypothesis (Long): negotiation of meaning; output hypothesis (Swain); noticing hypothesis (Schmidt). Interlanguage (Selinker): learners' evolving system, with fossilisation. Contrastive analysis predicted errors from L1–L2 differences; error analysis (Corder) studies actual errors. Individual differences and cognitive resources: aptitude, working memory, motivation (integrative/instrumental, Gardner), age (critical period), anxiety and strategies." },
      ],
      mcqs: [
        ["EASY", "Krashen distinguished acquisition from", ["learning", "teaching", "translation", "testing"], "A", "Monitor Model.", "Krashen"],
        ["EASY", "Selinker's term for a learner's evolving L2 system is", ["interlanguage", "pidgin", "idiolect", "creole"], "A", "1972.", "Interlanguage"],
        ["MEDIUM", "Krashen's 'i + 1' refers to", ["input slightly beyond current competence", "one new word daily", "error correction", "grammar drills"], "A", "Comprehensible input.", "Krashen"],
        ["MEDIUM", "When interlanguage features stop developing, this is", ["fossilisation", "overregularisation", "transfer", "accommodation"], "A", "Selinker.", "Interlanguage"],
        ["HARD", "Schmidt's noticing hypothesis claims that", ["input must be consciously noticed to become intake", "all learning is unconscious", "output is unnecessary", "grammar teaching is harmful"], "A", "1990.", "Theories"],
        ["HARD", "Gardner distinguished integrative motivation from", ["instrumental motivation", "intrinsic aptitude", "working memory", "anxiety"], "A", "Socio-educational model.", "Individual differences"],
      ],
    },
    "Language teaching methods and assessment": {
      lesson: [
        { id: "tab", type: "table", caption: "Methods", headers: ["Method", "Features"], rows: [["Grammar-translation", "Rules, translation, reading and writing"], ["Direct method", "Target language only; oral focus"], ["Audio-lingual", "Habit formation through drills (behaviourism, structuralism)"], ["Communicative Language Teaching", "Meaningful communication; communicative competence"], ["Task-based language teaching", "Real-world tasks drive learning"], ["Humanistic methods", "Silent Way, Suggestopedia, Community Language Learning, Total Physical Response"], ["Content and Language Integrated Learning", "Subject content through L2"]] },
        { id: "as", type: "text", heading: "Assessment", body: "Tests differ by purpose (proficiency, achievement, diagnostic, placement) and approach (formative vs summative; norm- vs criterion-referenced). Qualities: validity, reliability, practicality, authenticity, washback (impact on teaching). Frameworks: CEFR levels A1–C2." },
      ],
      mcqs: [
        ["EASY", "Pattern drills and habit formation characterise the", ["audio-lingual method", "communicative approach", "grammar-translation method", "task-based approach"], "A", "Behaviourism.", "Methods"],
        ["EASY", "Total Physical Response was developed by", ["James Asher", "Caleb Gattegno", "Georgi Lozanov", "Charles Curran"], "A", "Commands + actions.", "Methods"],
        ["MEDIUM", "The effect of a test on teaching and learning is called", ["washback", "validity", "reliability", "practicality"], "A", "Impact.", "Assessment"],
        ["MEDIUM", "CEFR proficiency levels range from", ["A1 to C2", "1 to 10", "basic to native only", "F to A"], "A", "Council of Europe.", "Assessment"],
        ["HARD", "Assessment during a course to guide learning is", ["formative", "summative", "norm-referenced placement", "proficiency"], "A", "Purpose.", "Assessment"],
        ["HARD", "Suggestopedia is associated with", ["Georgi Lozanov", "Caleb Gattegno", "James Asher", "Stephen Krashen"], "A", "Relaxed learning.", "Methods"],
      ],
    },
    "Clinical linguistics: language disorders and therapy": {
      lesson: [
        { id: "tab", type: "table", caption: "Disorders", headers: ["Type", "Examples"], rows: [["Developmental", "Developmental language disorder (specific language impairment), developmental dyslexia, speech sound disorders, stuttering, language in autism and Down syndrome"], ["Acquired", "Aphasias after stroke or injury, dysarthria (motor speech), apraxia of speech, dementia-related language decline, right-hemisphere communication disorders"]] },
        { id: "th", type: "text", heading: "Assessment and therapy", body: "Speech-language pathologists assess with standardised tests (e.g. Western Aphasia Battery, Boston Diagnostic Aphasia Examination), language sampling and phonological analysis, adapted to multilingual contexts. Evidence-based therapies: Melodic Intonation Therapy for non-fluent aphasia, constraint-induced language therapy, phonological and semantic feature analysis for naming, augmentative and alternative communication (AAC), fluency shaping for stuttering, parent-mediated interventions for children." },
      ],
      mcqs: [
        ["EASY", "Stuttering is a disorder of", ["fluency", "vocabulary", "grammar only", "writing"], "A", "Classification.", "Disorders"],
        ["EASY", "Aphasia caused by a stroke is an", ["acquired disorder", "developmental disorder", "dialect", "accent"], "A", "Onset.", "Disorders"],
        ["MEDIUM", "Weak muscle control causing slurred speech is", ["dysarthria", "apraxia of speech", "aphasia", "dyslexia"], "A", "Motor.", "Disorders"],
        ["MEDIUM", "Melodic Intonation Therapy is used mainly for", ["non-fluent aphasia", "dyslexia", "stuttering", "autism"], "A", "Right hemisphere singing.", "Therapy"],
        ["HARD", "A child with language difficulties without hearing loss or intellectual disability may have", ["developmental language disorder", "Broca's aphasia", "dysarthria", "dementia"], "A", "Formerly SLI.", "Disorders"],
        ["HARD", "AAC in clinical linguistics stands for", ["augmentative and alternative communication", "auditory analysis of consonants", "aphasia assessment criteria", "acquired articulation control"], "A", "Devices and symbols.", "Therapy"],
      ],
    },
  },

  "Contemporary Indian Philosophy": {
    "Swami Vivekananda": {
      lesson: [
        { id: "txt", type: "text", heading: "Practical Vedānta", body: "Vivekananda (1863–1902), disciple of Ramakrishna, interpreted Advaita as Practical Vedānta: the divinity of every soul means service to humanity is worship of God ('service to man is service to God'). Religion is realisation, not doctrine; all religions are paths to the same truth (universal religion; Chicago Parliament of Religions, 1893). He synthesised the four yogas (jñāna, bhakti, karma, rāja). On the soul's destiny: the Ātman is already free and immortal; realisation of immortality is uncovering this, not acquiring it. He founded the Ramakrishna Mission (1897)." },
      ],
      mcqs: [
        ["EASY", "Vivekananda addressed the Parliament of Religions in Chicago in", ["1893", "1857", "1905", "1920"], "A", "Year.", "Life"],
        ["EASY", "Vivekananda's interpretation of Advaita is called", ["Practical Vedānta", "Integral Yoga", "Viśiṣṭādvaita", "Navya-Nyāya"], "A", "Doctrine.", "Practical Vedānta"],
        ["MEDIUM", "For Vivekananda, religion is essentially", ["realisation", "ritual", "doctrine", "dogma"], "A", "Experience.", "Religion"],
        ["MEDIUM", "Vivekananda founded the", ["Ramakrishna Mission", "Brahmo Samaj", "Arya Samaj", "Theosophical Society"], "A", "1897.", "Life"],
        ["HARD", "On immortality, Vivekananda held that the soul", ["is already free and immortal and needs only realisation", "becomes immortal through rituals", "is mortal", "is created at birth"], "A", "Advaita.", "Soul"],
        ["HARD", "Vivekananda's synthesis combines jñāna, bhakti, karma and", ["rāja yoga", "haṭha yoga only", "tantra", "mīmāṃsā"], "A", "Four yogas.", "Practical Vedānta"],
      ],
    },
    "Sri Aurobindo": {
      lesson: [
        { id: "txt", type: "text", heading: "Integral philosophy", body: "Aurobindo (1872–1950) held that reality is Sachchidānanda; creation is involution of Spirit into Matter followed by evolution of consciousness: Matter → Life → Mind → Overmind → Supermind. The Supermind (truth-consciousness) mediates between Sachchidānanda and the lower hemisphere of Mind, Life and Matter. Integral Yoga aims not at escape but at transformation of the whole being and the divinisation of earthly life through psychic and spiritual transformation, leading to a gnostic being. Major works: The Life Divine, The Synthesis of Yoga, Savitri." },
      ],
      mcqs: [
        ["EASY", "Integral Yoga is associated with", ["Sri Aurobindo", "Vivekananda", "Radhakrishnan", "Gandhi"], "A", "Philosophy.", "Integral Yoga"],
        ["EASY", "The Life Divine was written by", ["Sri Aurobindo", "Rabindranath Tagore", "K. C. Bhattacharyya", "J. Krishnamurti"], "A", "Work.", "Works"],
        ["MEDIUM", "For Aurobindo, evolution is preceded by", ["involution of Spirit into Matter", "random variation", "divine absence", "material accident"], "A", "Doctrine.", "Evolution"],
        ["MEDIUM", "The level above Mind that Aurobindo called truth-consciousness is", ["Supermind", "Overmind only", "Life", "Matter"], "A", "Hierarchy.", "Supermind"],
        ["HARD", "Aurobindo's yoga aims at", ["transformation and divinisation of earthly life", "escape from the world", "ritual purity", "logical analysis"], "A", "Integral.", "Integral Yoga"],
        ["HARD", "In Aurobindo, the intermediate plane between Mind and Supermind is", ["Overmind", "Psychic being", "Prāṇa", "Annamaya"], "A", "Gradations.", "Supermind"],
      ],
    },
    "Muhammad Iqbal": {
      lesson: [
        { id: "txt", type: "text", heading: "Philosophy of the self", body: "Iqbal (1877–1938), in The Reconstruction of Religious Thought in Islam and Asrār-i-Khudī, made the self (khudī) central: the ego is real, dynamic and capable of growth through action, love and striving; God is the Ultimate Ego, and the finite ego approaches but is not absorbed in God. He criticised passive mysticism and pantheistic self-negation. His ideal human (mard-i-momin), influenced by but distinct from Nietzsche's Übermensch, realises divine attributes. Intuition (heart) complements intellect in knowing reality; religious experience is a source of knowledge." },
      ],
      mcqs: [
        ["EASY", "Iqbal's central concept is", ["khudī (selfhood)", "māyā", "satyāgraha", "anātman"], "A", "Asrār-i-Khudī.", "Self"],
        ["EASY", "The Reconstruction of Religious Thought in Islam was written by", ["Muhammad Iqbal", "Syed Ahmad Khan", "Maulana Azad", "Rumi"], "A", "1930.", "Works"],
        ["MEDIUM", "For Iqbal, God is the", ["Ultimate Ego", "impersonal void", "illusion", "unknowable thing-in-itself"], "A", "Doctrine.", "God"],
        ["MEDIUM", "Iqbal criticised forms of mysticism that", ["negate the self passively", "emphasise action", "affirm the ego", "value intuition"], "A", "Critique.", "Self"],
        ["HARD", "Iqbal's ideal human is called", ["mard-i-momin", "sthitaprajña", "bodhisattva", "jīvanmukta"], "A", "Perfect believer.", "Superman"],
        ["HARD", "For Iqbal, intuition relates to intellect as", ["a complementary higher form of knowing", "its opposite and enemy", "irrelevant", "identical"], "A", "Heart and mind.", "Knowledge"],
      ],
    },
    "Rabindranath Tagore": {
      lesson: [
        { id: "txt", type: "text", heading: "Religion of Man", body: "Tagore (1861–1941) in The Religion of Man (Hibbert Lectures 1930) described a humanist spirituality: the divine is realised in the 'surplus' in human beings — creativity, love and the sense of unity with all — the Universal Man (Jīvan-devatā). On education: freedom, harmony with nature, creativity and joy rather than rote learning; founded Santiniketan school (1901) and Visva-Bharati (1921), 'where the world makes a home in a single nest'. On nationalism (Nationalism, 1917): critical of the aggressive, mechanical nation-state and narrow patriotism; favoured humanity and cooperation over the nation." },
      ],
      mcqs: [
        ["EASY", "Visva-Bharati was founded by", ["Rabindranath Tagore", "Sri Aurobindo", "Gandhi", "Vivekananda"], "A", "1921.", "Education"],
        ["EASY", "Tagore's Hibbert Lectures were published as", ["The Religion of Man", "The Life Divine", "Hind Swaraj", "The Idealist View of Life"], "A", "1930.", "Religion"],
        ["MEDIUM", "Tagore's view of nationalism was", ["critical of the aggressive nation-state", "enthusiastically militaristic", "indifferent", "purely economic"], "A", "Nationalism 1917.", "Nationalism"],
        ["MEDIUM", "Tagore's educational ideal emphasised", ["freedom, nature and creativity", "rote memorisation", "strict examinations", "vocational training only"], "A", "Santiniketan.", "Education"],
        ["HARD", "Tagore located the divine in the human 'surplus' of", ["creativity and love beyond biological need", "material wealth", "rituals", "political power"], "A", "Religion of Man.", "Religion"],
        ["HARD", "Tagore's concept of the inner divine guiding one's life is", ["Jīvan-devatā", "Ātman-Brahman identity", "Īśvara-praṇidhāna", "Puruṣa"], "A", "Life-god.", "Religion"],
      ],
    },
    "K. C. Bhattacharyya": {
      lesson: [
        { id: "txt", type: "text", heading: "Subject as freedom", body: "Krishna Chandra Bhattacharyya (1875–1949). 'Swaraj in Ideas' (1928) warned against cultural subjection — uncritical acceptance of Western ideas — and called for independent thinking rooted in one's own tradition while engaging others. His concept of philosophy: philosophy is not knowledge of objects but elaboration of beliefs about the subject; he distinguished empirical, pure objective, spiritual and transcendental thought. In The Subject as Freedom he described progressive stages of the subject freeing itself from objectivity: bodily, psychic and spiritual subjectivity. He interpreted the doctrine of Māyā and the Absolute as alternately truth, freedom and value." },
      ],
      mcqs: [
        ["EASY", "'Swaraj in Ideas' was written by", ["K. C. Bhattacharyya", "Gandhi", "Tagore", "Radhakrishnan"], "A", "1928.", "Swaraj in Ideas"],
        ["EASY", "'Swaraj in Ideas' warns against", ["cultural subjection in thought", "political independence", "science", "religious diversity"], "A", "Theme.", "Swaraj in Ideas"],
        ["MEDIUM", "The Subject as Freedom describes stages of subjectivity: bodily, psychic and", ["spiritual", "economic", "social", "linguistic"], "A", "Stages.", "Subject"],
        ["MEDIUM", "For K. C. Bhattacharyya, philosophy is", ["elaboration of beliefs about the subject, not knowledge of objects", "a natural science", "literary criticism", "theology only"], "A", "Concept.", "Philosophy"],
        ["HARD", "K. C. Bhattacharyya described the Absolute alternately as truth, freedom and", ["value", "power", "matter", "time"], "A", "Alternation.", "Absolute"],
        ["HARD", "The freedom of the subject consists in", ["progressive dissociation from objectivity", "acquiring possessions", "political rights", "sensory pleasure"], "A", "Theory.", "Subject"],
      ],
    },
    "S. Radhakrishnan": {
      lesson: [
        { id: "txt", type: "text", heading: "Idealist view of life", body: "Radhakrishnan (1888–1975), philosopher and later President of India, defended spiritual idealism (An Idealist View of Life, 1932): reality is spiritual and life has meaning and value. Intellect is analytical and useful but partial; intuition (integral experience) grasps reality directly and is the basis of religious experience, completing rather than contradicting intellect. Māyā does not mean the world is unreal but that it is dependent and not self-sufficient. The Hindu View of Life presents Hinduism as tolerant, experiential and evolving; he advocated a universal religion of spirit uniting religions." },
      ],
      mcqs: [
        ["EASY", "An Idealist View of Life was written by", ["S. Radhakrishnan", "Sri Aurobindo", "Tagore", "Daya Krishna"], "A", "1932.", "Works"],
        ["EASY", "Radhakrishnan held that the highest form of knowledge is", ["intuition", "sense perception", "inference only", "testimony only"], "A", "Integral experience.", "Intuition"],
        ["MEDIUM", "For Radhakrishnan, māyā means that the world is", ["dependent and not self-sufficient, not unreal", "completely unreal", "an illusion of the senses only", "eternal"], "A", "Interpretation.", "Māyā"],
        ["MEDIUM", "The Hindu View of Life emphasises Hinduism's", ["tolerance and experiential basis", "rigid dogma", "exclusivism", "rejection of reason"], "A", "1926.", "Religion"],
        ["HARD", "Radhakrishnan saw intuition and intellect as", ["complementary", "contradictory", "identical", "unrelated"], "A", "Synthesis.", "Intuition"],
        ["HARD", "Radhakrishnan advocated a", ["universal religion of the spirit", "single state religion", "abandonment of religion", "return to Vedic ritual only"], "A", "Ecumenism.", "Religion"],
      ],
    },
    "J. Krishnamurti": {
      lesson: [
        { id: "txt", type: "text", heading: "Freedom from the known", body: "Jiddu Krishnamurti (1895–1986) rejected all authority, organisations and methods in spiritual matters ('Truth is a pathless land', dissolving the Order of the Star, 1929). Thought is the response of memory — the known — and is limited, mechanical and divisive; the self (the 'me') is a construct of thought and conditioning. Freedom from the known comes not through effort or technique but through choiceless awareness: observing without judging, the observer being the observed. Psychological revolution in the individual is the basis of social change." },
      ],
      mcqs: [
        ["EASY", "'Truth is a pathless land' was declared by", ["J. Krishnamurti", "Vivekananda", "Aurobindo", "Gandhi"], "A", "1929.", "Freedom"],
        ["EASY", "Krishnamurti's key method-less insight is", ["choiceless awareness", "Integral Yoga", "satyāgraha", "Practical Vedānta"], "A", "Observation.", "Awareness"],
        ["MEDIUM", "For Krishnamurti, thought is", ["the response of memory and therefore limited", "the source of truth", "divine revelation", "pure intuition"], "A", "The known.", "Thought"],
        ["MEDIUM", "Freedom from the Known argues that freedom comes through", ["understanding conditioning without authority", "following a guru", "ritual practice", "political action alone"], "A", "Work.", "Freedom"],
        ["HARD", "Krishnamurti's phrase 'the observer is the observed' means", ["there is no separate self apart from what it observes", "observation is impossible", "the self controls thought", "objects are illusions"], "A", "Non-duality of perception.", "Self"],
        ["HARD", "In 1929 Krishnamurti dissolved the", ["Order of the Star in the East", "Theosophical Society", "Ramakrishna Mission", "Brahmo Samaj"], "A", "Rejected messiah role.", "Life"],
      ],
    },
    "M. K. Gandhi": {
      lesson: [
        { id: "txt", type: "text", heading: "Truth and non-violence", body: "Gandhi held that Truth is God (revising 'God is Truth'); truth is pursued through ahiṃsā (non-violence), which is not passivity but active love and the courage of the strong. Satyāgraha ('truth-force'): resisting injustice by non-violent non-cooperation and self-suffering to convert the opponent; ends and means are inseparable. Swarāj: self-rule beginning with self-control of the individual, extending to village self-sufficiency (Gram Swaraj), sarvodaya (welfare of all) and trusteeship. Hind Swaraj (1909) criticises modern civilisation — railways, lawyers, doctors, machinery — as materialistic and enslaving." },
      ],
      mcqs: [
        ["EASY", "Hind Swaraj was written in", ["1909", "1920", "1930", "1947"], "A", "On a ship from London.", "Hind Swaraj"],
        ["EASY", "Satyāgraha means", ["truth-force", "self-rule", "welfare of all", "non-cooperation only"], "A", "Literally.", "Satyāgraha"],
        ["MEDIUM", "Gandhi revised 'God is Truth' to", ["Truth is God", "God is Love", "Truth is relative", "God is power"], "A", "1931.", "Truth"],
        ["MEDIUM", "Gandhi held that ends and means are", ["inseparable", "unrelated", "justified by ends", "irrelevant"], "A", "Means matter.", "Ethics"],
        ["HARD", "In Hind Swaraj Gandhi criticised modern civilisation for", ["materialism and moral degradation", "insufficient industrialisation", "excessive spirituality", "lack of railways"], "A", "Critique.", "Hind Swaraj"],
        ["HARD", "Gandhi's idea that the wealthy hold wealth for the community is", ["trusteeship", "sarvodaya", "swadeshi", "satyāgraha"], "A", "Economic idea.", "Swaraj"],
      ],
    },
    "B. R. Ambedkar": {
      lesson: [
        { id: "txt", type: "text", heading: "Democracy and social justice", body: "Ambedkar (1891–1956), chair of the Drafting Committee, shaped the Constitution's basic features: sovereignty, democratic republic, fundamental rights, abolition of untouchability (Article 17), directive principles, parliamentary democracy, federalism with a strong centre and independent judiciary. In Annihilation of Caste (1936) he argued that caste is a division of labourers, not of labour, and is sanctioned by scripture, requiring its rejection. Untouchability is the most extreme expression of graded inequality. Democracy is 'a mode of associated living' based on liberty, equality and fraternity; political democracy needs social democracy. He converted to Buddhism (Navayana) in 1956." },
      ],
      mcqs: [
        ["EASY", "Ambedkar chaired the Constitution's", ["Drafting Committee", "Constituent Assembly", "Planning Commission", "Finance Commission"], "A", "Role.", "Constitution"],
        ["EASY", "Annihilation of Caste was written in", ["1936", "1909", "1950", "1925"], "A", "Year.", "Caste"],
        ["MEDIUM", "Untouchability was abolished by Article", ["17", "14", "21", "32"], "A", "Constitution.", "Constitution"],
        ["MEDIUM", "Ambedkar described caste as a division of", ["labourers, not of labour", "labour only", "income", "regions"], "A", "Annihilation of Caste.", "Caste"],
        ["HARD", "For Ambedkar, political democracy requires", ["social democracy based on liberty, equality and fraternity", "monarchy", "one-party rule", "caste councils"], "A", "1949 speech.", "Democracy"],
        ["HARD", "Ambedkar's reinterpretation of Buddhism is known as", ["Navayana", "Mahāyāna", "Vajrayāna", "Theravāda"], "A", "1956.", "Buddhism"],
      ],
    },
    "Daya Krishna": {
      lesson: [
        { id: "txt", type: "text", heading: "Three myths", body: "Daya Krishna (1924–2007), in 'Three Myths about Indian Philosophy' (1966), challenged the received image: (1) that Indian philosophy is essentially spiritual and oriented to mokṣa — much of it is logic and epistemology; (2) that Indian philosophy is a set of fixed schools (darśanas) with unchanging doctrines — the schools developed through debate and change; (3) that Indian philosophy is authority-based and other-worldly, unlike Western critical thought. He promoted the saṃvāda (dialogue) project between traditional pandits and modern philosophers and argued for treating Indian philosophy as a living, critical enterprise." },
      ],
      mcqs: [
        ["EASY", "'Three Myths about Indian Philosophy' was written by", ["Daya Krishna", "K. C. Bhattacharyya", "Radhakrishnan", "B. K. Matilal"], "A", "1966.", "Myths"],
        ["EASY", "One myth Daya Krishna challenged is that Indian philosophy is", ["essentially spiritual and mokṣa-oriented", "logical", "argumentative", "historical"], "A", "Myth 1.", "Myths"],
        ["MEDIUM", "Daya Krishna argued that the darśanas", ["evolved through debate rather than being fixed", "never changed", "are identical", "are purely religious texts"], "A", "Myth 2.", "Myths"],
        ["MEDIUM", "The saṃvāda project involved dialogue between", ["traditional pandits and modern philosophers", "politicians and scientists", "poets and painters", "economists and lawyers"], "A", "Dialogue.", "Saṃvāda"],
        ["HARD", "Daya Krishna's critique aims to present Indian philosophy as", ["a living, critical enterprise", "a closed body of revelation", "mythology", "folk religion"], "A", "Aim.", "Myths"],
        ["HARD", "Contrary to the 'spiritual' myth, large parts of Indian philosophy deal with", ["logic and epistemology", "only ritual", "only devotion", "only politics"], "A", "Nyāya, pramāṇa.", "Myths"],
      ],
    },
  },
};
