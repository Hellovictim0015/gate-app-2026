// XH · Linguistics: Semantics and Pragmatics, Historical Linguistics and Sociolinguistics topics: lessons and practice
// MCQs (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const XH_MEANING: Record<string, Record<string, TopicContent>> = {
  "Semantics and Pragmatics": {
    "Compositionality and truth conditions": {
      lesson: [
        { id: "txt", type: "text", heading: "Meaning of sentences", body: "Frege's principle of compositionality: the meaning of a complex expression is determined by the meanings of its parts and the way they are combined (syntax). This explains how speakers understand novel sentences. Truth-conditional semantics: to know the meaning of a declarative sentence is to know the conditions under which it would be true (Tarski's T-schema: 'Snow is white' is true iff snow is white). Formal semantics (Montague) models meanings with sets, functions and possible worlds. Idioms ('kick the bucket') are non-compositional." },
      ],
      mcqs: [
        ["EASY", "The principle of compositionality is associated with", ["Frege", "Saussure", "Grice", "Austin"], "A", "Frege's principle.", "Compositionality"],
        ["EASY", "Truth-conditional semantics equates sentence meaning with", ["the conditions under which it is true", "the speaker's intention", "its pronunciation", "its frequency"], "A", "Davidson, Tarski.", "Truth conditions"],
        ["MEDIUM", "Idioms such as 'kick the bucket' are problematic for compositionality because", ["their meaning is not derived from their parts", "they have no syntax", "they are always false", "they are rare"], "A", "Non-compositional.", "Compositionality"],
        ["MEDIUM", "Tarski's T-schema has the form", ["'S' is true if and only if p", "S means p", "S implies p", "S is uttered"], "A", "Convention T.", "Truth conditions"],
        ["HARD", "Montague grammar treats natural language semantics using", ["formal logic and model theory", "phonology", "speech acts only", "corpus statistics"], "A", "English as a Formal Language.", "Formal semantics"],
        ["HARD", "Compositionality helps explain speakers' ability to", ["understand sentences they have never heard", "memorise all sentences", "pronounce words", "learn vocabulary"], "A", "Productivity.", "Compositionality"],
      ],
    },
    "Logic for semantics: propositions and quantifiers": {
      lesson: [
        { id: "txt", type: "text", heading: "Propositional and predicate logic", body: "A proposition is what a declarative sentence expresses, true or false. Connectives: negation ¬, conjunction ∧, disjunction ∨ (inclusive), conditional →, biconditional ↔. Predicate logic adds predicates and arguments (Loves(r, s)) and quantifiers: universal ∀ ('Every student sleeps' = ∀x(Student(x) → Sleeps(x))) and existential ∃ ('Some student sleeps' = ∃x(Student(x) ∧ Sleeps(x))). Scope ambiguity: 'Everyone loves someone' = ∀x∃y or ∃y∀x. Generalised quantifier theory treats 'most', 'few' as relations between sets." },
      ],
      mcqs: [
        ["EASY", "The symbol ∀ is the", ["universal quantifier", "existential quantifier", "negation", "conjunction"], "A", "For all.", "Quantifiers"],
        ["EASY", "A conjunction p ∧ q is true when", ["both p and q are true", "either is true", "neither is true", "p is false"], "A", "Truth table.", "Connectives"],
        ["MEDIUM", "'Every student sleeps' is translated as", ["∀x(Student(x) → Sleeps(x))", "∀x(Student(x) ∧ Sleeps(x))", "∃x(Student(x) → Sleeps(x))", "Student → Sleeps"], "A", "Conditional with ∀.", "Quantifiers"],
        ["MEDIUM", "A conditional p → q is false only when", ["p is true and q is false", "p is false", "q is true", "both are false"], "A", "Material conditional.", "Connectives"],
        ["HARD", "'Everyone loves someone' is ambiguous because of", ["quantifier scope", "lexical ambiguity", "phonology", "deixis"], "A", "∀∃ vs ∃∀.", "Scope"],
        ["HARD", "'Most' cannot be expressed with ∀ and ∃ alone, motivating", ["generalised quantifier theory", "speech act theory", "optimality theory", "X-bar theory"], "A", "Barwise and Cooper.", "Quantifiers"],
      ],
    },
    "Lexical semantics": {
      lesson: [
        { id: "tab", type: "table", caption: "Sense relations", headers: ["Relation", "Example"], rows: [["Synonymy", "big / large (rarely perfect)"], ["Antonymy", "Gradable (hot/cold), complementary (dead/alive), converse (buy/sell)"], ["Hyponymy", "rose is a hyponym of flower (hypernym)"], ["Meronymy", "wheel is part of car"], ["Polysemy", "Related senses (head of body / of department)"], ["Homonymy", "Unrelated senses (bank of river / bank for money)"]] },
        { id: "th", type: "text", heading: "Approaches", body: "Componential analysis decomposes meaning into features (bachelor = [+HUMAN, +MALE, +ADULT, −MARRIED]). Prototype theory (Rosch): categories have central and peripheral members (robin vs penguin as birds). Semantic fields, frames (Fillmore), and WordNet's network of relations." },
      ],
      mcqs: [
        ["EASY", "'rose' and 'flower' are related by", ["hyponymy", "antonymy", "meronymy", "homonymy"], "A", "Kind of.", "Sense relations"],
        ["EASY", "'dead' and 'alive' are", ["complementary antonyms", "gradable antonyms", "converses", "synonyms"], "A", "No middle.", "Sense relations"],
        ["MEDIUM", "'buy' and 'sell' are", ["converse antonyms", "synonyms", "complementary antonyms", "hyponyms"], "A", "Reversed roles.", "Sense relations"],
        ["MEDIUM", "Prototype theory was developed by", ["Eleanor Rosch", "Charles Fillmore", "John Lyons", "Jerrold Katz"], "A", "1970s.", "Approaches"],
        ["HARD", "Componential analysis represents 'bachelor' with features such as", ["[+HUMAN, +MALE, +ADULT, −MARRIED]", "[+ANIMATE, −HUMAN]", "[+VERB, +PAST]", "[+PLURAL]"], "A", "Features.", "Approaches"],
        ["HARD", "'wheel' and 'car' are related by", ["meronymy", "hyponymy", "synonymy", "polysemy"], "A", "Part–whole.", "Sense relations"],
      ],
    },
    "Sentence relations: paraphrase, entailment and contradiction": {
      lesson: [
        { id: "txt", type: "text", heading: "Relations", body: "Paraphrase: two sentences with the same truth conditions (active/passive pairs). Entailment: A entails B if whenever A is true B must be true ('Mira killed the snake' ⊨ 'The snake died'); entailments survive in every context and cannot be cancelled. Contradiction: A and B cannot both be true. Tautology: necessarily true ('Bachelors are unmarried'). Analytic versus synthetic truths. Presupposition differs from entailment: it survives negation ('The king of France is (not) bald' presupposes a king exists)." },
      ],
      mcqs: [
        ["EASY", "Active and passive versions of a sentence are typically", ["paraphrases", "contradictions", "tautologies", "presuppositions"], "A", "Same truth conditions.", "Paraphrase"],
        ["EASY", "'He is married' and 'He is a bachelor' are", ["contradictory", "paraphrases", "entailments", "synonymous"], "A", "Cannot both be true.", "Contradiction"],
        ["MEDIUM", "'Mira killed the snake' entails", ["the snake died", "Mira is cruel", "Mira owns a snake", "the snake was poisonous"], "A", "Lexical entailment.", "Entailment"],
        ["MEDIUM", "An entailment, unlike an implicature,", ["cannot be cancelled", "depends on context", "is always false", "survives negation"], "A", "Property.", "Entailment"],
        ["HARD", "A presupposition, unlike an entailment, typically", ["survives negation of the sentence", "disappears under negation", "is never true", "is a paraphrase"], "A", "Negation test.", "Presupposition"],
        ["HARD", "'All cats are animals' is an example of", ["an analytic truth", "a contradiction", "a synthetic truth", "an implicature"], "A", "True by meaning.", "Tautology"],
      ],
    },
    "Semantic interfaces with syntax and pragmatics": {
      lesson: [
        { id: "txt", type: "text", heading: "Interfaces", body: "Syntax–semantics: argument structure and theta roles link verb meaning to syntax (linking theory, Dowty's proto-roles); quantifier scope may be represented at Logical Form via quantifier raising; event semantics (Davidson) treats verbs as predicates of events. Semantics–pragmatics: where literal meaning ends and contextual inference begins — reference resolution, enrichment ('I've had breakfast' today), scalar implicature ('some' → 'not all'), and debates between Gricean, neo-Gricean and Relevance-theoretic accounts (explicature versus implicature)." },
      ],
      mcqs: [
        ["EASY", "Scalar implicature derives 'not all' from", ["'some'", "'every'", "'the'", "'a'"], "A", "Horn scales.", "Semantics–pragmatics"],
        ["EASY", "Linking theory connects", ["verb meaning to syntactic arguments", "sounds to letters", "words to spelling", "dialects to regions"], "A", "Interface.", "Syntax–semantics"],
        ["MEDIUM", "Quantifier raising at Logical Form is used to represent", ["scope relations", "phonological phrasing", "morphology", "deixis"], "A", "May.", "Syntax–semantics"],
        ["MEDIUM", "Davidsonian event semantics treats verbs as", ["predicates of events", "names of individuals", "quantifiers", "connectives"], "A", "1967.", "Syntax–semantics"],
        ["HARD", "In Relevance Theory, the pragmatically enriched proposition expressed is the", ["explicature", "implicature", "presupposition", "entailment"], "A", "Sperber and Wilson.", "Semantics–pragmatics"],
        ["HARD", "Dowty's proto-roles are", ["Proto-Agent and Proto-Patient clusters of properties", "case markers", "phonological features", "speech acts"], "A", "1991.", "Syntax–semantics"],
      ],
    },
    "Speech acts": {
      lesson: [
        { id: "txt", type: "text", heading: "Austin and Searle", body: "Austin (How to Do Things with Words, 1962): utterances perform actions. Performatives ('I promise', 'I name this ship') versus constatives; felicity conditions must be met. Each utterance has a locutionary act (saying with meaning), illocutionary act (the act performed: promising, warning) and perlocutionary act (the effect on the hearer: persuading, frightening). Searle classified illocutions: representatives (assertives), directives, commissives, expressives and declarations. Indirect speech acts: 'Can you pass the salt?' is a request via a question." },
      ],
      mcqs: [
        ["EASY", "How to Do Things with Words was written by", ["J. L. Austin", "John Searle", "Paul Grice", "Ludwig Wittgenstein"], "A", "1962.", "Speech acts"],
        ["EASY", "'I promise to come' is a", ["performative utterance", "constative only", "presupposition", "deictic expression"], "A", "Performs promising.", "Speech acts"],
        ["MEDIUM", "The effect of an utterance on the hearer is the", ["perlocutionary act", "illocutionary act", "locutionary act", "propositional act"], "A", "Austin.", "Speech acts"],
        ["MEDIUM", "'Can you pass the salt?' used as a request is an", ["indirect speech act", "explicit performative", "expressive", "declaration"], "A", "Searle.", "Indirect"],
        ["HARD", "In Searle's taxonomy, 'I now pronounce you married' is a", ["declaration", "commissive", "directive", "expressive"], "A", "Changes reality.", "Classification"],
        ["HARD", "Conditions that must hold for a performative to succeed are", ["felicity conditions", "truth conditions", "Gricean maxims", "binding conditions"], "A", "Austin.", "Speech acts"],
      ],
    },
    "Grice's maxims and implicature": {
      lesson: [
        { id: "tab", type: "table", caption: "Cooperative Principle", headers: ["Maxim", "Requirement"], rows: [["Quantity", "Be as informative as required, not more"], ["Quality", "Say what you believe true and have evidence for"], ["Relation", "Be relevant"], ["Manner", "Be clear: avoid obscurity and ambiguity, be brief and orderly"]] },
        { id: "imp", type: "text", heading: "Implicature", body: "Conversational implicatures arise when speakers observe or flout maxims; hearers infer meaning beyond what is said. 'Some students passed' implicates 'not all' (quantity). Flouting quality yields irony or metaphor. Implicatures are cancellable ('Some, in fact all, passed'), calculable and non-detachable. Generalised implicatures arise in most contexts; particularised ones depend on context. Conventional implicatures (but, even) are tied to words and not cancellable." },
      ],
      mcqs: [
        ["EASY", "Grice's four maxims are quantity, quality, relation and", ["manner", "politeness", "truth", "clarity of speech only"], "A", "Cooperative Principle.", "Maxims"],
        ["EASY", "'Be relevant' is the maxim of", ["relation", "quantity", "quality", "manner"], "A", "Definition.", "Maxims"],
        ["MEDIUM", "Conversational implicatures can be", ["cancelled", "never inferred", "only literal", "entailments"], "A", "Property.", "Implicature"],
        ["MEDIUM", "Saying 'Lovely weather!' in a storm flouts the maxim of", ["quality", "quantity", "relation", "manner"], "A", "Irony.", "Flouting"],
        ["HARD", "The contrast implied by 'but' is a", ["conventional implicature", "conversational implicature", "presupposition", "entailment"], "A", "Tied to the word.", "Implicature"],
        ["HARD", "'Some students passed' implicating 'not all' is based on the maxim of", ["quantity", "quality", "relation", "manner"], "A", "Scalar.", "Implicature"],
      ],
    },
    Presupposition: {
      lesson: [
        { id: "txt", type: "text", heading: "Background assumptions", body: "A presupposition is information taken for granted by an utterance. Triggers: definite descriptions ('the king of France' → a king exists), factive verbs (know, regret → complement is true), change-of-state verbs (stop smoking → used to smoke), iteratives (again), cleft sentences, temporal clauses, wh-questions. Test: presuppositions survive negation, questioning and modals ('constancy under negation'). Projection problem: how presuppositions of parts project to the whole; they can be cancelled or 'filtered' in some contexts ('If France has a king, the king is bald'). Accommodation: hearers add a presupposition to the common ground." },
      ],
      mcqs: [
        ["EASY", "'Ravi stopped smoking' presupposes that", ["Ravi used to smoke", "Ravi never smoked", "Ravi smokes now", "smoking is illegal"], "A", "Change of state.", "Triggers"],
        ["EASY", "'regret' and 'know' are", ["factive verbs", "performative verbs", "causative verbs", "light verbs"], "A", "Triggers.", "Triggers"],
        ["MEDIUM", "The standard test for presupposition is", ["constancy under negation", "cancellability", "truth tables", "minimal pairs"], "A", "Survives negation.", "Tests"],
        ["MEDIUM", "'The king of France is bald' presupposes", ["there is a king of France", "France is a monarchy now with two kings", "baldness is common", "the speaker is French"], "A", "Definite description.", "Triggers"],
        ["HARD", "How presuppositions of embedded clauses survive in complex sentences is the", ["projection problem", "binding problem", "linking problem", "frame problem"], "A", "Langendoen, Karttunen.", "Projection"],
        ["HARD", "When a hearer adds an unstated presupposition to the common ground, this is", ["accommodation", "implicature", "entailment", "deixis"], "A", "Lewis.", "Accommodation"],
      ],
    },
    "Deixis and indexicals": {
      lesson: [
        { id: "txt", type: "text", heading: "Context-dependent reference", body: "Deictic expressions get their reference from the context of utterance. Person deixis (I, you, we: inclusive versus exclusive, e.g. Tamil nām vs nāṅkaḷ), spatial deixis (here, there, this, that, come/go), temporal deixis (now, today, yesterday, tense), social deixis (honorifics: Hindi tū/tum/āp; Japanese keigo), and discourse deixis ('this chapter', 'that point'). Kaplan's logic of indexicals distinguishes character (linguistic rule) from content (what is said in context). The deictic centre (origo) is usually the speaker's here and now." },
      ],
      mcqs: [
        ["EASY", "'here' and 'there' are examples of", ["spatial deixis", "person deixis", "social deixis", "discourse deixis"], "A", "Place.", "Types"],
        ["EASY", "Expressions whose reference depends on the context of utterance are", ["deictic", "anaphoric only", "idiomatic", "presuppositional"], "A", "Definition.", "Deixis"],
        ["MEDIUM", "Honorific pronouns such as Hindi 'āp' mark", ["social deixis", "temporal deixis", "spatial deixis", "discourse deixis"], "A", "Relationship.", "Types"],
        ["MEDIUM", "'In this chapter we will see...' uses", ["discourse deixis", "person deixis only", "spatial deixis only", "temporal deixis only"], "A", "Text reference.", "Types"],
        ["HARD", "Kaplan distinguished an indexical's character from its", ["content", "phonology", "syntax", "frequency"], "A", "Demonstratives.", "Indexicals"],
        ["HARD", "A 'we' that includes the addressee is called", ["inclusive", "exclusive", "honorific", "dual"], "A", "Clusivity.", "Person deixis"],
      ],
    },
    "Discourse analysis": {
      lesson: [
        { id: "txt", type: "text", heading: "Language above the sentence", body: "Discourse analysis studies connected text and talk. Cohesion (Halliday and Hasan): reference, substitution, ellipsis, conjunction and lexical cohesion; coherence is the underlying meaningful connection. Conversation analysis (Sacks, Schegloff, Jefferson): turn-taking, adjacency pairs (question–answer), preference organisation, repair. Information structure: given/new, topic/comment, theme/rheme, focus. Politeness theory (Brown and Levinson): face (positive and negative), face-threatening acts. Critical discourse analysis (Fairclough, van Dijk, Wodak) examines how discourse reproduces power and ideology." },
      ],
      mcqs: [
        ["EASY", "A question followed by an answer forms an", ["adjacency pair", "implicature", "presupposition", "allophone"], "A", "CA.", "Conversation analysis"],
        ["EASY", "Cohesion in English was classically described by", ["Halliday and Hasan", "Brown and Levinson", "Sacks and Schegloff", "Austin and Searle"], "A", "1976.", "Cohesion"],
        ["MEDIUM", "Brown and Levinson's politeness theory is based on the concept of", ["face", "cohesion", "turn-taking", "deixis"], "A", "Goffman.", "Politeness"],
        ["MEDIUM", "Critical discourse analysis focuses on", ["power and ideology in discourse", "phonetic detail", "word formation", "sound change"], "A", "Fairclough.", "CDA"],
        ["HARD", "In the theme–rheme distinction, the theme is", ["the starting point of the clause", "new information always", "the verb", "the final element"], "A", "Prague/Halliday.", "Information structure"],
        ["HARD", "Correcting a misunderstanding in conversation is called", ["repair", "turn allocation", "accommodation", "deixis"], "A", "Schegloff.", "Conversation analysis"],
      ],
    },
  },

  "Historical Linguistics (Language Change)": {
    "Sound change: Grimm's and Verner's laws": {
      lesson: [
        { id: "grimm", type: "table", caption: "Grimm's Law (First Germanic Sound Shift)", headers: ["PIE", "Proto-Germanic", "Cognates"], rows: [["Voiceless stops p t k", "Fricatives f θ x/h", "Latin pater ~ English father; Latin tres ~ three; Latin centum ~ hundred"], ["Voiced stops b d g", "Voiceless stops p t k", "Latin decem ~ ten; Latin genu ~ knee"], ["Voiced aspirates bʰ dʰ gʰ", "Voiced stops/fricatives b d g", "Sanskrit bhrātṛ ~ brother"]] },
        { id: "vern", type: "text", heading: "Verner's Law and regularity", body: "Verner's Law (1875) explained exceptions to Grimm: the Proto-Germanic voiceless fricatives became voiced when the preceding syllable was unaccented in PIE (Sanskrit pitā with final accent ~ Gothic fadar). The Neogrammarians claimed sound laws operate without exceptions (regularity hypothesis); apparent exceptions result from analogy, borrowing or another conditioned law. Types of change: assimilation, lenition, chain shifts (Great Vowel Shift), mergers and splits." },
      ],
      mcqs: [
        ["EASY", "Latin 'pater' and English 'father' illustrate", ["Grimm's Law", "Verner's Law", "the Great Vowel Shift", "umlaut"], "A", "p → f.", "Grimm"],
        ["EASY", "The Neogrammarians held that sound changes are", ["regular and exceptionless", "random", "always borrowed", "caused by writing"], "A", "Regularity.", "Neogrammarians"],
        ["MEDIUM", "Under Grimm's Law, PIE voiced stops became", ["voiceless stops", "fricatives", "nasals", "aspirates"], "A", "d → t.", "Grimm"],
        ["MEDIUM", "Verner's Law depends on the position of the", ["PIE accent", "vowel length", "syllable count", "tone"], "A", "Stress.", "Verner"],
        ["HARD", "Latin 'decem' and English 'ten' show the Grimm's Law change", ["d → t", "t → θ", "k → h", "bʰ → b"], "A", "Voiced to voiceless.", "Grimm"],
        ["HARD", "The Great Vowel Shift was a", ["chain shift of English long vowels", "Germanic consonant shift", "Sanskrit sandhi rule", "loss of tone"], "A", "c. 1400–1700.", "Types"],
      ],
    },
    "Grammaticalisation and semantic change": {
      lesson: [
        { id: "gr", type: "text", heading: "Grammaticalisation", body: "Lexical items become grammatical markers, and grammatical items become more grammatical, through semantic bleaching, phonological reduction, decategorialisation and increased obligatoriness (unidirectionality hypothesis). Examples: English 'going to' → future 'gonna'; Latin 'cantare habeo' → French future 'chanterai'; 'will' (want) → future; Hindi 'rah' (stay) → progressive auxiliary; body-part nouns → adpositions ('back' → behind). Reanalysis and analogy are key mechanisms." },
        { id: "sem", type: "table", caption: "Semantic change", headers: ["Type", "Example"], rows: [["Broadening", "'dog' (a breed) → any dog"], ["Narrowing", "'meat' (food) → flesh"], ["Amelioration", "'nice' (foolish) → pleasant"], ["Pejoration", "'silly' (blessed) → foolish"], ["Metaphor, metonymy", "'grasp' an idea; 'the crown'"]] },
      ],
      mcqs: [
        ["EASY", "English 'going to' becoming a future marker is", ["grammaticalisation", "borrowing", "pejoration", "metathesis"], "A", "Lexical → grammatical.", "Grammaticalisation"],
        ["EASY", "'meat' shifting from 'food' to 'flesh' is", ["narrowing", "broadening", "amelioration", "metaphor"], "A", "Specialisation.", "Semantic change"],
        ["MEDIUM", "Loss of lexical meaning in grammaticalisation is called", ["semantic bleaching", "amelioration", "back-formation", "assimilation"], "A", "Desemanticisation.", "Grammaticalisation"],
        ["MEDIUM", "'nice' once meant 'foolish'; its change shows", ["amelioration", "pejoration", "narrowing", "broadening"], "A", "Improvement.", "Semantic change"],
        ["HARD", "The French future 'chanterai' derives from Latin 'cantare habeo', illustrating", ["grammaticalisation of an auxiliary into an affix", "borrowing", "Grimm's Law", "pidginisation"], "A", "Cline.", "Grammaticalisation"],
        ["HARD", "The claim that grammaticalisation rarely reverses is the", ["unidirectionality hypothesis", "regularity hypothesis", "wave theory", "family tree model"], "A", "Hopper and Traugott.", "Grammaticalisation"],
      ],
    },
    "Comparative method and reconstruction": {
      lesson: [
        { id: "txt", type: "text", heading: "Method", body: "The comparative method reconstructs a proto-language from systematic sound correspondences among cognates in related languages, then states the sound changes leading to each daughter. Principles: majority wins, directionality (plausible changes like k > tʃ before front vowels, not the reverse), and economy. Reconstructed forms are marked with an asterisk (*pəter). Internal reconstruction uses alternations within one language. William Jones (1786) noted the kinship of Sanskrit, Greek and Latin; Proto-Indo-European is the best-known reconstruction. Models: family tree (Schleicher) and wave model (Schmidt)." },
        { id: "ex", type: "example", title: "Correspondence", question: "Sanskrit pitā, Latin pater, Greek patēr, Gothic fadar.", steps: ["Initial p : p : p : f is a regular set", "Majority and Grimm's Law suggest *p"], answer: "Proto-form begins with *p" },
      ],
      mcqs: [
        ["EASY", "Words in related languages descended from a common ancestor are", ["cognates", "loanwords", "calques", "homonyms"], "A", "Definition.", "Method"],
        ["EASY", "Reconstructed forms are marked with", ["an asterisk", "a dagger", "square brackets", "a question mark"], "A", "Convention.", "Method"],
        ["MEDIUM", "The kinship of Sanskrit, Greek and Latin was famously noted in 1786 by", ["William Jones", "Jacob Grimm", "Franz Bopp", "August Schleicher"], "A", "Calcutta address.", "History"],
        ["MEDIUM", "Reconstruction using alternations within a single language is", ["internal reconstruction", "the comparative method", "glottochronology", "dialectology"], "A", "Method.", "Method"],
        ["HARD", "The wave model of language change was proposed by", ["Johannes Schmidt", "August Schleicher", "Karl Verner", "Hermann Paul"], "A", "1872.", "Models"],
        ["HARD", "The directionality principle prefers reconstructions in which", ["the posited changes are phonetically natural", "all languages changed equally", "the youngest language is kept", "spelling is preserved"], "A", "Plausibility.", "Method"],
      ],
    },
    "Language contact and borrowing": {
      lesson: [
        { id: "txt", type: "text", heading: "Contact outcomes", body: "Contact leads to lexical borrowing (loanwords: English from French, Hindi from Persian and English), loan translations/calques ('skyscraper' → French gratte-ciel), structural borrowing (phonology, morphology, syntax), substratum influence (Dravidian retroflexes in Indo-Aryan), superstratum and adstratum, code-switching, language shift, and mixed languages. Thomason and Kaufman's borrowing scale: casual contact borrows content words first; intense contact allows structural borrowing. Nativisation adapts loans to the borrowing language's phonology. Areal convergence produces linguistic areas (Balkans, South Asia)." },
      ],
      mcqs: [
        ["EASY", "A word taken from another language is a", ["loanword", "cognate", "calque only", "neologism from roots"], "A", "Definition.", "Borrowing"],
        ["EASY", "Translating a foreign compound morpheme by morpheme is a", ["calque (loan translation)", "loanword", "pidgin", "blend"], "A", "gratte-ciel.", "Borrowing"],
        ["MEDIUM", "Retroflex consonants in Indo-Aryan are often attributed to", ["Dravidian substratum influence", "English borrowing", "Persian superstratum", "Greek adstratum"], "A", "Contact.", "Substratum"],
        ["MEDIUM", "In casual contact, the first items typically borrowed are", ["content words", "inflectional affixes", "phonemes", "word order"], "A", "Borrowing scale.", "Borrowing"],
        ["HARD", "Thomason and Kaufman's work concerns", ["contact-induced change and borrowing scales", "Grimm's Law", "optimality theory", "speech acts"], "A", "1988.", "Theory"],
        ["HARD", "Adapting a loanword to native phonology is", ["nativisation", "grammaticalisation", "pejoration", "creolisation"], "A", "Integration.", "Borrowing"],
      ],
    },
  },

  "Sociolinguistics (Language and Society)": {
    "Language variation: dialects and sociolects": {
      lesson: [
        { id: "txt", type: "text", heading: "Varieties", body: "A language varies by region (regional dialects), social group (sociolects: class, caste, ethnicity, age, gender), individual (idiolect) and situation (register, style, jargon, slang). Accent concerns pronunciation only; dialect includes grammar and vocabulary. The language/dialect distinction is often political ('a language is a dialect with an army and navy'). Mutual intelligibility, dialect continua (Hindi belt) and standard varieties complicate boundaries. Diglossia (Ferguson 1959): a high variety for formal functions and a low variety for everyday use (Arabic, Tamil)." },
      ],
      mcqs: [
        ["EASY", "A variety associated with a social group is a", ["sociolect", "idiolect", "register", "pidgin"], "A", "Definition.", "Varieties"],
        ["EASY", "An individual's unique way of speaking is their", ["idiolect", "dialect", "register", "creole"], "A", "Definition.", "Varieties"],
        ["MEDIUM", "Accent differs from dialect in that accent concerns", ["pronunciation only", "grammar and vocabulary", "writing", "meaning only"], "A", "Scope.", "Varieties"],
        ["MEDIUM", "Diglossia was described by", ["Charles Ferguson", "William Labov", "Dell Hymes", "John Gumperz"], "A", "1959.", "Diglossia"],
        ["HARD", "Tamil is often cited as a case of", ["diglossia", "creolisation", "language death", "pidginisation"], "A", "Literary vs spoken.", "Diglossia"],
        ["HARD", "Register refers to variation according to", ["situation of use", "region", "social class", "age"], "A", "Use.", "Varieties"],
      ],
    },
    "Linguistic variables and variationist sociolinguistics": {
      lesson: [
        { id: "txt", type: "text", heading: "Labovian sociolinguistics", body: "A linguistic variable has variants that alternate without changing meaning, e.g. (ing): [ɪŋ] vs [ɪn], (r) in New York. Labov's department store study (1966) showed (r) correlates with social class and style; Martha's Vineyard (1963) linked centralised diphthongs to local identity. Trudgill (Norwich) found men favour covert-prestige vernacular forms, women overt-prestige forms. Variables co-vary with class, gender, age, ethnicity and style (attention paid to speech). Apparent-time studies infer change in progress from age differences. Milroy's social network study (Belfast) showed dense networks maintain vernacular norms." },
      ],
      mcqs: [
        ["EASY", "The founder of variationist sociolinguistics is", ["William Labov", "Noam Chomsky", "Edward Sapir", "Charles Hockett"], "A", "1960s.", "Labov"],
        ["EASY", "(ing) alternating between [ɪŋ] and [ɪn] is a", ["linguistic variable", "minimal pair", "morpheme", "phoneme inventory"], "A", "Variants.", "Variables"],
        ["MEDIUM", "Labov's New York department store study examined", ["postvocalic (r)", "vowel harmony", "tone", "case marking"], "A", "1966.", "Labov"],
        ["MEDIUM", "Prestige attached to vernacular forms within a group is", ["covert prestige", "overt prestige", "stigma", "hypercorrection"], "A", "Trudgill.", "Prestige"],
        ["HARD", "Lesley Milroy's Belfast study emphasised", ["social networks", "caste", "writing", "tone"], "A", "Network density.", "Networks"],
        ["HARD", "Inferring language change from differences between age groups is the", ["apparent-time method", "real-time method", "comparative method", "internal reconstruction"], "A", "Labov.", "Change"],
      ],
    },
    "Dialect geography, contact and migration": {
      lesson: [
        { id: "txt", type: "text", heading: "Dialectology", body: "Dialect geography maps the spatial distribution of features using questionnaires and fieldwork (Wenker's German atlas, Gilliéron's French atlas, the Linguistic Survey of India by George Grierson, 1894–1928). Isoglosses mark boundaries of individual features; bundles of isoglosses mark dialect areas. Diffusion spreads innovations from urban centres (wave and gravity models). Migration and contact create new dialects (koinéisation, levelling), urban vernaculars and contact varieties; migrants' languages may be maintained or shift." },
      ],
      mcqs: [
        ["EASY", "A line marking the boundary of a dialect feature is an", ["isogloss", "isotope", "isobar", "isotherm"], "A", "Map.", "Dialectology"],
        ["EASY", "The Linguistic Survey of India was directed by", ["George Grierson", "William Jones", "Max Müller", "Robert Caldwell"], "A", "1894–1928.", "Dialectology"],
        ["MEDIUM", "A bundle of isoglosses usually indicates", ["a major dialect boundary", "a single word difference", "a language family", "a pidgin"], "A", "Clustering.", "Dialectology"],
        ["MEDIUM", "Formation of a new compromise dialect after migration is", ["koinéisation", "pidginisation", "creolisation", "grammaticalisation"], "A", "Levelling.", "Contact"],
        ["HARD", "Trudgill's gravity model predicts that innovations spread", ["from city to city before reaching rural areas", "only by contact between neighbours", "randomly", "from villages to cities"], "A", "Hierarchical diffusion.", "Diffusion"],
        ["HARD", "Gilliéron is known for the", ["linguistic atlas of France", "Linguistic Survey of India", "German atlas", "English Dialect Survey"], "A", "ALF.", "Dialectology"],
      ],
    },
    "Pidgins and creoles": {
      lesson: [
        { id: "txt", type: "text", heading: "Formation", body: "A pidgin is a reduced contact language with no native speakers, arising for limited purposes (trade, plantations) among groups without a common language; its vocabulary usually comes from a dominant lexifier language and it has simplified morphology. A creole arises when a pidgin becomes the native language of a community (nativisation), expanding grammar and vocabulary (Tok Pisin, Haitian Creole, Jamaican). Theories: Bickerton's language bioprogram hypothesis, substrate influence, monogenesis. Post-creole continuum: basilect–mesolect–acrolect; decreolisation toward the standard." },
      ],
      mcqs: [
        ["EASY", "A pidgin", ["has no native speakers", "is always a creole", "is a dialect of the lexifier", "has complex inflection"], "A", "Definition.", "Pidgins"],
        ["EASY", "A pidgin that becomes a community's first language is a", ["creole", "dialect", "jargon", "sociolect"], "A", "Nativisation.", "Creoles"],
        ["MEDIUM", "Tok Pisin is spoken in", ["Papua New Guinea", "Haiti", "Jamaica", "Nigeria"], "A", "National language.", "Creoles"],
        ["MEDIUM", "The language that provides most of a pidgin's vocabulary is the", ["lexifier", "substrate", "adstrate", "acrolect"], "A", "Terminology.", "Pidgins"],
        ["HARD", "Bickerton's language bioprogram hypothesis claims creoles reflect", ["innate linguistic capacities", "substrate languages only", "a single ancestral pidgin", "European grammar"], "A", "1981.", "Theories"],
        ["HARD", "In a post-creole continuum, the variety closest to the standard is the", ["acrolect", "basilect", "mesolect", "lexifier"], "A", "Continuum.", "Continuum"],
      ],
    },
    "Communicative competence": {
      lesson: [
        { id: "txt", type: "text", heading: "Hymes and beyond", body: "Dell Hymes (1972) argued that knowing a language includes knowing when, where, to whom and how to speak appropriately — communicative competence — beyond Chomsky's grammatical competence. His ethnography of communication uses the SPEAKING model (Setting, Participants, Ends, Act sequence, Key, Instrumentalities, Norms, Genre). Canale and Swain (1980) divided communicative competence into grammatical, sociolinguistic, discourse and strategic competence, shaping communicative language teaching. Speech communities share norms of use (Gumperz)." },
      ],
      mcqs: [
        ["EASY", "The concept of communicative competence was proposed by", ["Dell Hymes", "Noam Chomsky", "William Labov", "Basil Bernstein"], "A", "1972.", "Hymes"],
        ["EASY", "Communicative competence includes knowing", ["how to use language appropriately in context", "only grammar rules", "only vocabulary", "only pronunciation"], "A", "Definition.", "Hymes"],
        ["MEDIUM", "Hymes's SPEAKING model belongs to the", ["ethnography of communication", "generative grammar", "historical linguistics", "phonetics"], "A", "Framework.", "Ethnography"],
        ["MEDIUM", "Canale and Swain's framework includes strategic competence, which concerns", ["compensating for communication breakdowns", "grammar", "pronunciation only", "writing"], "A", "1980.", "Canale and Swain"],
        ["HARD", "In SPEAKING, 'K' stands for", ["key (tone or manner)", "knowledge", "kinship", "keyword"], "A", "Acronym.", "Ethnography"],
        ["HARD", "Communicative competence most directly influenced", ["communicative language teaching", "the grammar-translation method", "the comparative method", "Optimality Theory"], "A", "Pedagogy.", "Applications"],
      ],
    },
    "Code-switching, code-mixing and mother tongue": {
      lesson: [
        { id: "txt", type: "text", heading: "Bilingual practices", body: "Code-switching alternates between languages across sentences or turns; code-mixing (intra-sentential switching) inserts elements of one language within a sentence (Hinglish: 'Main kal meeting attend karungi'). Gumperz distinguished situational switching (setting changes) from metaphorical/conversational switching (to signal meaning or identity). Myers-Scotton's Matrix Language Frame model: one language supplies grammatical frame (system morphemes), the other content morphemes; markedness model explains social motivations. Poplack's constraints: free morpheme and equivalence constraints. Mother tongue: first language acquired at home, central in Indian census and education debates; 'other tongues' are additional languages." },
      ],
      mcqs: [
        ["EASY", "Mixing English words within a Hindi sentence is", ["code-mixing", "diglossia", "pidginisation", "borrowing always"], "A", "Intra-sentential.", "Code-mixing"],
        ["EASY", "The first language learned at home is often called the", ["mother tongue", "lingua franca", "superstrate", "acrolect"], "A", "Definition.", "Mother tongue"],
        ["MEDIUM", "The Matrix Language Frame model was proposed by", ["Carol Myers-Scotton", "Shana Poplack", "John Gumperz", "Peter Auer"], "A", "1993.", "Models"],
        ["MEDIUM", "Gumperz's 'metaphorical' code-switching is motivated by", ["communicative meaning or identity", "a change of setting", "lack of vocabulary only", "grammatical rules"], "A", "Blom and Gumperz.", "Code-switching"],
        ["HARD", "Poplack's equivalence constraint predicts switches occur where", ["the two languages' surface word orders coincide", "words are long", "speakers are monolingual", "verbs are absent"], "A", "1980.", "Constraints"],
        ["HARD", "In the Matrix Language Frame model, the matrix language supplies", ["system (grammatical) morphemes", "all content words", "only nouns", "phonology only"], "A", "Frame.", "Models"],
      ],
    },
    "Language policy in India": {
      lesson: [
        { id: "txt", type: "text", heading: "Policy", body: "Articles 343–351 (Part XVII): Hindi in Devanagari is the official language of the Union, with English continuing for official purposes (Official Languages Act 1963, amended 1967). The Eighth Schedule lists 22 languages (originally 14; Sindhi 1967; Konkani, Manipuri, Nepali 1992; Bodo, Dogri, Maithili, Santali 2003). States reorganised largely on linguistic lines (1956). Article 350A: primary education in the mother tongue for linguistic minorities; 350B: Special Officer for linguistic minorities. Three-language formula (1968; NEP 2020 reaffirms flexibility and mother-tongue instruction up to at least Grade 5). Classical language status: Tamil (2004) onwards; 11 languages by 2024 (including Marathi, Pali, Prakrit, Assamese, Bengali added in 2024)." },
      ],
      mcqs: [
        ["EASY", "The Eighth Schedule of the Constitution currently lists", ["22 languages", "14 languages", "18 languages", "28 languages"], "A", "Since 2003.", "Constitution"],
        ["EASY", "The official language of the Union under Article 343 is", ["Hindi in Devanagari script", "English only", "Sanskrit", "all scheduled languages equally"], "A", "Article 343.", "Constitution"],
        ["MEDIUM", "The three-language formula was adopted in national education policy in", ["1968", "1950", "1986 first time", "2020 first time"], "A", "NPE 1968.", "Education"],
        ["MEDIUM", "Article 350A provides for", ["primary education in the mother tongue for linguistic minorities", "Hindi as national language", "abolition of English", "classical language status"], "A", "Minority rights.", "Constitution"],
        ["HARD", "The first language granted classical language status was", ["Tamil (2004)", "Sanskrit (1950)", "Kannada (2008)", "Odia (2014)"], "A", "History.", "Classical languages"],
        ["HARD", "Bodo, Dogri, Maithili and Santali were added to the Eighth Schedule in", ["2003", "1992", "1967", "2011"], "A", "92nd Amendment.", "Constitution"],
      ],
    },
    "Language endangerment, EGIDS and revitalisation": {
      lesson: [
        { id: "txt", type: "text", heading: "Endangerment", body: "Roughly half of the world's ~7000 languages may disappear this century. Causes: shift to dominant languages through economic pressure, education, migration, urbanisation and stigma. Fishman's GIDS (8 stages) measured disruption of intergenerational transmission; the Expanded GIDS (EGIDS, Lewis and Simons 2010) has 13 levels from 0 (International) to 10 (Extinct), with level 6a (Vigorous) the threshold of sustained oral use, 6b Threatened, 7 Shifting, 8a Moribund, 8b Nearly extinct, 9 Dormant. UNESCO's vitality framework uses nine factors. Revitalisation: language nests (Māori Kōhanga Reo), master–apprentice programmes, revival (Hebrew), documentation, schools and media." },
      ],
      mcqs: [
        ["EASY", "The most important factor in language survival is", ["intergenerational transmission", "having a dictionary", "having a script", "government use only"], "A", "Fishman.", "Endangerment"],
        ["EASY", "EGIDS stands for", ["Expanded Graded Intergenerational Disruption Scale", "Endangered Grammar Index", "Ethnologue Global Index", "European Grammar Index"], "A", "Lewis and Simons.", "EGIDS"],
        ["MEDIUM", "On EGIDS, level 10 is", ["Extinct", "International", "Vigorous", "Educational"], "A", "Scale ends.", "EGIDS"],
        ["MEDIUM", "Māori 'Kōhanga Reo' are examples of", ["language nests for revitalisation", "dictionaries", "pidgins", "census categories"], "A", "Immersion pre-schools.", "Revitalisation"],
        ["HARD", "On EGIDS, level 6a 'Vigorous' indicates", ["oral use by all generations, sustainable", "use only by grandparents", "dormancy", "official national use"], "A", "Threshold.", "EGIDS"],
        ["HARD", "The successful revival of a language without native speakers is exemplified by", ["Hebrew", "Latin", "Manx in 1900", "Sanskrit as a mother tongue"], "A", "Ben-Yehuda.", "Revitalisation"],
      ],
    },
    "Language maintenance, documentation and minority languages": {
      lesson: [
        { id: "txt", type: "text", heading: "Maintenance", body: "Language maintenance occurs when a community keeps using its language despite contact pressure, supported by domains (home, religion, education), institutional support, demographic strength, positive attitudes and ethnolinguistic vitality. Majority languages hold power and official status; minority languages (numerically or politically) face shift. In India, the 2011 census recorded 121 languages (with over 10,000 speakers) and many mother tongues; many tribal languages are vulnerable. Documentary linguistics (Himmelmann) creates lasting, multipurpose records — annotated recordings, lexicons, grammars, texts — archived with metadata (ELAR, PARADISEC); in India, SPPEL documents endangered languages." },
      ],
      mcqs: [
        ["EASY", "Language maintenance means a community", ["continues using its language", "shifts to a dominant language", "creates a pidgin", "abandons writing"], "A", "Definition.", "Maintenance"],
        ["EASY", "Documentary linguistics aims to create", ["lasting records of language use", "only grammars of English", "new languages", "spelling reforms"], "A", "Himmelmann.", "Documentation"],
        ["MEDIUM", "The 2011 Indian census listed how many languages with over 10,000 speakers?", ["121", "22", "1652", "780"], "A", "Census.", "Minority languages"],
        ["MEDIUM", "Domains such as home and religion support maintenance because they", ["provide regular contexts of use", "require literacy", "are official", "use English"], "A", "Fishman.", "Maintenance"],
        ["HARD", "India's Scheme for Protection and Preservation of Endangered Languages is", ["SPPEL", "EGIDS", "ELAR", "NEP"], "A", "CIIL.", "Documentation"],
        ["HARD", "A 'minority language' may be defined not only by speaker numbers but also by", ["lack of political power or status", "phoneme count", "word order", "script direction"], "A", "Sociopolitical.", "Minority languages"],
      ],
    },
  },
};
