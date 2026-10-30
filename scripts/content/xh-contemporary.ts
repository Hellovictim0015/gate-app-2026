// XH · Contemporary Western Philosophy and Psychology Research Methods and Statistics topics: lessons and practice MCQs
// (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const XH_CONTEMPORARY: Record<string, Record<string, TopicContent>> = {
  "Contemporary Western Philosophy": {
    "Frege: sense and reference": {
      lesson: [
        { id: "txt", type: "text", heading: "Über Sinn und Bedeutung (1892)", body: "Frege distinguished the reference (Bedeutung) of an expression — the object it picks out — from its sense (Sinn) — the mode of presentation of that object. 'The Morning Star' and 'The Evening Star' have the same reference (Venus) but different senses, explaining why 'The Morning Star is the Evening Star' is informative while 'The Morning Star is the Morning Star' is trivial. The reference of a sentence is its truth value; its sense is the thought expressed. In indirect contexts (belief reports) expressions refer to their customary sense. Frege also founded modern predicate logic (Begriffsschrift, 1879) and the context principle." },
      ],
      mcqs: [
        ["EASY", "Frege distinguished sense from", ["reference", "syntax", "phonology", "use"], "A", "Sinn and Bedeutung.", "Sense and reference"],
        ["EASY", "'Morning Star' and 'Evening Star' have the same", ["reference", "sense", "spelling", "connotation"], "A", "Venus.", "Sense and reference"],
        ["MEDIUM", "For Frege, the reference of a declarative sentence is its", ["truth value", "thought", "author", "grammar"], "A", "The True / the False.", "Sentences"],
        ["MEDIUM", "Frege's distinction explains why identity statements can be", ["informative", "always trivial", "meaningless", "false"], "A", "Different modes of presentation.", "Sense and reference"],
        ["HARD", "In belief contexts, Frege held that expressions refer to their", ["customary sense", "customary reference", "speaker", "truth value"], "A", "Indirect reference.", "Indirect contexts"],
        ["HARD", "Frege's Begriffsschrift (1879) founded", ["modern predicate logic", "phenomenology", "pragmatism", "existentialism"], "A", "Concept-script.", "Logic"],
      ],
    },
    "Logical positivism": {
      lesson: [
        { id: "txt", type: "text", heading: "The Vienna Circle", body: "Logical positivists (Schlick, Carnap, Neurath; A. J. Ayer's Language, Truth and Logic, 1936) held the verification principle: a statement is cognitively meaningful only if it is analytic (true by meaning, including logic and mathematics) or empirically verifiable. Metaphysical, theological and ethical statements are therefore neither true nor false but meaningless (elimination of metaphysics, Carnap's 'The Elimination of Metaphysics through Logical Analysis of Language'). Ethics became emotivism. Problems: the principle seems neither analytic nor verifiable (self-refuting); strong verification excludes universal laws; weak verification (Ayer) proved too liberal. Popper proposed falsifiability as a criterion of demarcation of science, not of meaning." },
      ],
      mcqs: [
        ["EASY", "The verification principle is associated with", ["logical positivism", "existentialism", "phenomenology", "pragmatism"], "A", "Vienna Circle.", "Verification"],
        ["EASY", "Language, Truth and Logic was written by", ["A. J. Ayer", "Rudolf Carnap", "Moritz Schlick", "Karl Popper"], "A", "1936.", "Ayer"],
        ["MEDIUM", "For logical positivists, metaphysical statements are", ["cognitively meaningless", "false", "true by definition", "probable"], "A", "Elimination.", "Metaphysics"],
        ["MEDIUM", "A common objection to the verification principle is that it", ["is itself neither analytic nor verifiable", "is too religious", "ignores logic", "is falsifiable"], "A", "Self-refutation.", "Critique"],
        ["HARD", "Popper's falsifiability was proposed as a criterion of", ["demarcation of science", "meaning", "truth", "analyticity"], "A", "Not meaning.", "Critique"],
        ["HARD", "Ethical statements for Ayer are", ["expressions of emotion", "verifiable facts", "analytic truths", "divine commands"], "A", "Emotivism.", "Ethics"],
      ],
    },
    "G. E. Moore": {
      lesson: [
        { id: "txt", type: "text", heading: "Common sense and realism", body: "Moore led the British revolt against idealism ('The Refutation of Idealism', 1903: the act of consciousness is distinct from its object, against 'esse est percipi'). 'A Defence of Common Sense' (1925) lists propositions everyone knows with certainty (I have a body; the earth has existed for many years) that philosophy must not deny. 'Proof of an External World' (1939): 'Here is one hand, and here is another' — so external objects exist. He distinguished understanding a proposition from knowing its analysis and helped found analytic philosophy and the method of analysis. In ethics: Principia Ethica (naturalistic fallacy)." },
      ],
      mcqs: [
        ["EASY", "'Here is one hand' is from Moore's", ["Proof of an External World", "Principia Ethica", "Refutation of Idealism", "Some Main Problems"], "A", "1939.", "External world"],
        ["EASY", "Moore defended", ["common sense", "absolute idealism", "solipsism", "mysticism"], "A", "1925.", "Common sense"],
        ["MEDIUM", "In 'The Refutation of Idealism', Moore distinguished", ["the act of consciousness from its object", "sense from reference", "language from thought", "fact from value"], "A", "1903.", "Idealism"],
        ["MEDIUM", "Moore, with Russell, led the revolt against", ["British idealism", "logical positivism", "pragmatism", "phenomenology"], "A", "Bradley, McTaggart.", "Idealism"],
        ["HARD", "Moore held that one can know a common-sense proposition while", ["not knowing its correct analysis", "doubting it", "not understanding it", "rejecting it"], "A", "Analysis.", "Common sense"],
        ["HARD", "Moore's Principia Ethica introduced the", ["naturalistic fallacy", "verification principle", "picture theory", "categorical imperative"], "A", "1903.", "Ethics"],
      ],
    },
    "Bertrand Russell": {
      lesson: [
        { id: "txt", type: "text", heading: "Analysis and atomism", body: "Russell's theory of definite descriptions ('On Denoting', 1905) analyses 'The present King of France is bald' as: there is exactly one present King of France and whatever is a present King of France is bald — false (not meaningless) since no such king exists; descriptions are incomplete symbols, not names. Knowledge by acquaintance versus knowledge by description. Logical atomism (1918): the world consists of atomic facts mirrored by atomic propositions in an ideal language; analysis reveals logical form. With Whitehead, Principia Mathematica sought to derive mathematics from logic (logicism); Russell's paradox (the set of all sets that are not members of themselves) undermined naive set theory. He rejected idealism with Moore." },
      ],
      mcqs: [
        ["EASY", "'On Denoting' (1905) presents Russell's theory of", ["definite descriptions", "sense and reference", "language games", "speech acts"], "A", "Theory.", "Descriptions"],
        ["EASY", "Principia Mathematica was co-authored with", ["A. N. Whitehead", "G. E. Moore", "Wittgenstein", "Frege"], "A", "1910–13.", "Logicism"],
        ["MEDIUM", "On Russell's analysis, 'The present King of France is bald' is", ["false", "true", "meaningless", "neither true nor false"], "A", "Existence clause fails.", "Descriptions"],
        ["MEDIUM", "Russell's logical atomism holds that the world consists of", ["atomic facts", "monads", "Forms", "sense data only"], "A", "1918 lectures.", "Atomism"],
        ["HARD", "Russell's paradox concerns", ["the set of all sets that are not members of themselves", "the liar sentence", "the sorites", "the ship of Theseus"], "A", "1901.", "Paradox"],
        ["HARD", "Russell distinguished knowledge by acquaintance from knowledge by", ["description", "testimony", "intuition", "faith"], "A", "1910–11.", "Epistemology"],
      ],
    },
    Wittgenstein: {
      lesson: [
        { id: "early", type: "text", heading: "Early: Tractatus (1921)", body: "The world is the totality of facts; propositions picture possible states of affairs (picture theory of meaning) by sharing logical form with them. Elementary propositions are truth functions' bases. What cannot be said (logic's form, ethics, the mystical) can only be shown: 'Whereof one cannot speak, thereof one must be silent.' Philosophy is an activity of clarification, not a doctrine." },
        { id: "late", type: "text", heading: "Later: Philosophical Investigations (1953)", body: "Meaning is use in a language-game; language-games are embedded in forms of life. Words like 'game' are united by family resemblances, not essences. Rule-following cannot be explained by an inner interpretation. The private language argument: a language understandable only by its speaker, referring to private sensations, is impossible because there would be no criterion of correctness. Philosophical problems arise when 'language goes on holiday'; philosophy is therapy." },
      ],
      mcqs: [
        ["EASY", "The picture theory of meaning belongs to Wittgenstein's", ["Tractatus", "Philosophical Investigations", "On Certainty", "Blue Book"], "A", "Early.", "Early"],
        ["EASY", "Later Wittgenstein held that meaning is", ["use", "reference only", "mental image", "truth condition only"], "A", "Investigations §43.", "Later"],
        ["MEDIUM", "'Family resemblance' explains how concepts such as 'game'", ["lack a common essence", "have strict definitions", "are innate", "are private"], "A", "§66–67.", "Later"],
        ["MEDIUM", "The Tractatus ends with the claim that", ["whereof one cannot speak one must be silent", "meaning is use", "philosophy is science", "language is private"], "A", "Proposition 7.", "Early"],
        ["HARD", "The private language argument holds that a private language is impossible because", ["there is no criterion of correctness", "sensations do not exist", "language is innate", "words must be written"], "A", "§243ff.", "Later"],
        ["HARD", "For later Wittgenstein, language-games are embedded in", ["forms of life", "atomic facts", "logical form", "the transcendental ego"], "A", "Lebensform.", "Later"],
      ],
    },
    "Gilbert Ryle": {
      lesson: [
        { id: "txt", type: "text", heading: "Ordinary language analysis", body: "In 'Systematically Misleading Expressions' (1932), Ryle argued that the grammatical form of sentences often misrepresents their logical form (e.g. 'Unpunctuality is reprehensible' seems to name a thing), and philosophy must restate them to reveal the real form. The Concept of Mind (1949) attacked Cartesian dualism as 'the dogma of the Ghost in the Machine', based on a category mistake (like asking where the university is after seeing the colleges). Mental terms describe dispositions to behave (logical behaviourism). He distinguished knowing how (skills) from knowing that (propositions)." },
      ],
      mcqs: [
        ["EASY", "'The ghost in the machine' is Ryle's phrase for", ["Cartesian dualism", "materialism", "idealism", "behaviourism"], "A", "Concept of Mind.", "Dualism"],
        ["EASY", "The Concept of Mind was published in", ["1949", "1921", "1953", "1936"], "A", "Year.", "Dualism"],
        ["MEDIUM", "Ryle diagnosed dualism as resting on a", ["category mistake", "naturalistic fallacy", "false dilemma", "circular argument"], "A", "University example.", "Dualism"],
        ["MEDIUM", "Ryle distinguished knowing how from", ["knowing that", "knowing why", "knowing who", "believing that"], "A", "Skills vs facts.", "Knowledge"],
        ["HARD", "'Systematically Misleading Expressions' argues that grammatical form", ["can disguise logical form", "always mirrors logical form", "is irrelevant", "is innate"], "A", "1932.", "Analysis"],
        ["HARD", "Ryle analysed mental terms such as 'intelligent' as", ["dispositions to behave", "inner episodes", "brain states", "spiritual substances"], "A", "Logical behaviourism.", "Dualism"],
      ],
    },
    "W. V. O. Quine": {
      lesson: [
        { id: "txt", type: "text", heading: "Two Dogmas of Empiricism (1951)", body: "Quine attacked two dogmas of logical empiricism: (1) the analytic–synthetic distinction — attempts to define analyticity via synonymy, definition or semantic rules are circular; (2) reductionism — the idea that each statement can be confirmed individually by experience. Instead, 'our statements about the external world face the tribunal of sense experience not individually but only as a corporate body' (confirmation holism); the web of belief can be revised anywhere, even logic, though we prefer minimal revisions near the periphery. Later: naturalised epistemology, indeterminacy of translation ('gavagai'), ontological commitment ('to be is to be the value of a variable')." },
      ],
      mcqs: [
        ["EASY", "'Two Dogmas of Empiricism' was written by", ["W. V. O. Quine", "Rudolf Carnap", "A. J. Ayer", "P. F. Strawson"], "A", "1951.", "Two Dogmas"],
        ["EASY", "One dogma Quine attacked is the", ["analytic–synthetic distinction", "existence of God", "mind–body dualism", "categorical imperative"], "A", "First dogma.", "Two Dogmas"],
        ["MEDIUM", "Quine's view that statements face experience as a whole is", ["confirmation holism", "reductionism", "verificationism", "foundationalism"], "A", "Web of belief.", "Holism"],
        ["MEDIUM", "Quine argued that attempts to define analyticity are", ["circular", "successful", "empirical", "unnecessary"], "A", "Synonymy.", "Two Dogmas"],
        ["HARD", "The 'gavagai' example illustrates", ["indeterminacy of translation", "private language", "category mistake", "bad faith"], "A", "Word and Object.", "Translation"],
        ["HARD", "Quine's criterion of ontological commitment is", ["to be is to be the value of a variable", "to be is to be perceived", "to be is to be useful", "to be is to be named"], "A", "On What There Is.", "Ontology"],
      ],
    },
    "P. F. Strawson": {
      lesson: [
        { id: "txt", type: "text", heading: "Persons and reference", body: "In Individuals (1959), Strawson practised descriptive metaphysics (describing our actual conceptual scheme) as against revisionary metaphysics. Material bodies and persons are basic particulars. The concept of a person is primitive: a person is an entity to which both states of consciousness (P-predicates) and corporeal characteristics (M-predicates) are ascribable; one can ascribe states to oneself only if one can ascribe them to others. This rejects both Cartesian dualism and the no-ownership view. In 'On Referring' (1950) he criticised Russell: sentences are not true or false, statements are; when a presupposition fails, the statement is neither true nor false." },
      ],
      mcqs: [
        ["EASY", "Strawson's Individuals introduced the idea of", ["descriptive metaphysics", "logical atomism", "picture theory", "verificationism"], "A", "1959.", "Metaphysics"],
        ["EASY", "For Strawson, the concept of a person is", ["primitive", "derived from mind", "derived from body", "illusory"], "A", "Individuals ch. 3.", "Person"],
        ["MEDIUM", "Predicates ascribing consciousness are Strawson's", ["P-predicates", "M-predicates", "Q-predicates", "R-predicates"], "A", "Terminology.", "Person"],
        ["MEDIUM", "'On Referring' criticised", ["Russell's theory of descriptions", "Frege's sense", "Moore's common sense", "Quine's holism"], "A", "1950.", "Reference"],
        ["HARD", "Strawson held that 'The King of France is bald', said today, is", ["neither true nor false because a presupposition fails", "false", "true", "meaningless"], "A", "Presupposition.", "Reference"],
        ["HARD", "Strawson argued that one can ascribe states of consciousness to oneself only if", ["one can ascribe them to others", "one is a Cartesian ego", "one has no body", "language is private"], "A", "Argument.", "Person"],
      ],
    },
    "Husserl's phenomenology": {
      lesson: [
        { id: "txt", type: "text", heading: "Philosophy as rigorous science", body: "Husserl aimed to make philosophy a rigorous science grounded in the description of experience ('to the things themselves'). Consciousness is intentional — always consciousness of something (from Brentano); intentional acts (noesis) have intended contents (noema). The phenomenological reduction (epoché) brackets the natural attitude's belief in the existence of the world to study phenomena as given; eidetic reduction seeks essences through imaginative variation; transcendental reduction reveals the transcendental ego. Intersubjectivity (Cartesian Meditations) explains how others are constituted through empathy; the lifeworld (Lebenswelt) grounds the sciences (Crisis)." },
      ],
      mcqs: [
        ["EASY", "The founder of phenomenology is", ["Edmund Husserl", "Martin Heidegger", "Jean-Paul Sartre", "Franz Brentano"], "A", "Logical Investigations.", "Phenomenology"],
        ["EASY", "Intentionality means that consciousness is always", ["consciousness of something", "unconscious", "linguistic", "bodily only"], "A", "Brentano.", "Intentionality"],
        ["MEDIUM", "Bracketing the natural attitude is called", ["epoché", "noema", "Dasein", "aufhebung"], "A", "Reduction.", "Reduction"],
        ["MEDIUM", "Husserl's term for the intended object as intended is the", ["noema", "noesis", "hyle", "eidos only"], "A", "Ideas I.", "Intentionality"],
        ["HARD", "Eidetic reduction aims to grasp essences through", ["imaginative free variation", "statistical analysis", "deduction from axioms", "introspective psychology"], "A", "Method.", "Reduction"],
        ["HARD", "The 'lifeworld' is developed in Husserl's", ["Crisis of European Sciences", "Logical Investigations", "Being and Time", "Ideas I"], "A", "1936.", "Lifeworld"],
      ],
    },
    Heidegger: {
      lesson: [
        { id: "txt", type: "text", heading: "Being and Time (1927)", body: "Heidegger raised the question of the meaning of Being, forgotten since Plato. The human being is Dasein ('being-there'), the being for whom its own Being is an issue. Dasein's basic state is being-in-the-world: practical involvement with ready-to-hand equipment (Zuhandenheit) rather than detached observation of present-at-hand objects (Vorhandenheit). Dasein is thrown (thrownness), projects possibilities, falls into the inauthentic 'they' (das Man). Care (Sorge) is Dasein's being; anxiety discloses the nothing; authentic existence is being-towards-death, owning one's finitude. Temporality is the meaning of care. Later Heidegger criticised technology as enframing (Gestell)." },
      ],
      mcqs: [
        ["EASY", "Being and Time was written by", ["Martin Heidegger", "Edmund Husserl", "Jean-Paul Sartre", "Karl Jaspers"], "A", "1927.", "Heidegger"],
        ["EASY", "Heidegger's term for human existence is", ["Dasein", "Geist", "monad", "cogito"], "A", "Being-there.", "Dasein"],
        ["MEDIUM", "Equipment encountered in practical use is", ["ready-to-hand", "present-at-hand", "noumenal", "eidetic"], "A", "Zuhanden.", "Being-in-the-world"],
        ["MEDIUM", "Inauthentic existence absorbed in conformity is life in the", ["'they' (das Man)", "lifeworld", "kingdom of ends", "general will"], "A", "Fallenness.", "Authenticity"],
        ["HARD", "For Heidegger, authentic existence involves", ["being-towards-death", "denial of finitude", "pure contemplation", "following the crowd"], "A", "Finitude.", "Authenticity"],
        ["HARD", "Heidegger names the being of Dasein as", ["care (Sorge)", "will to power", "intentionality", "substance"], "A", "Division I.", "Dasein"],
      ],
    },
    Sartre: {
      lesson: [
        { id: "txt", type: "text", heading: "Being and Nothingness (1943)", body: "Sartre distinguishes being-in-itself (en-soi: things, full, self-identical) from being-for-itself (pour-soi: consciousness, a nothingness that negates and transcends); being-for-others arises under the Look of another. Since existence precedes essence, humans are 'condemned to be free' and wholly responsible, experiencing anguish. Bad faith (mauvaise foi) is self-deception that denies either our freedom (facticity) or our facticity (transcendence): the café waiter playing at being a waiter. Existentialism Is a Humanism (1946): in choosing for oneself one chooses for all humanity." },
      ],
      mcqs: [
        ["EASY", "Being and Nothingness was written by", ["Jean-Paul Sartre", "Albert Camus", "Simone de Beauvoir", "Maurice Merleau-Ponty"], "A", "1943.", "Sartre"],
        ["EASY", "Sartre said humans are 'condemned to be", ["free'", "happy'", "rational'", "alone'"], "A", "Phrase.", "Freedom"],
        ["MEDIUM", "Being-for-itself refers to", ["consciousness", "things", "God", "society"], "A", "Pour-soi.", "Types of being"],
        ["MEDIUM", "Sartre's café waiter illustrates", ["bad faith", "authenticity", "the general will", "category mistake"], "A", "Playing a role.", "Bad faith"],
        ["HARD", "The Look of the Other in Sartre reveals", ["being-for-others", "being-in-itself", "pure freedom", "God"], "A", "Shame.", "Types of being"],
        ["HARD", "In Existentialism Is a Humanism Sartre argues that in choosing for oneself one", ["chooses an image of humanity for all", "chooses only privately", "obeys God", "follows nature"], "A", "1946.", "Freedom"],
      ],
    },
    "Merleau-Ponty": {
      lesson: [
        { id: "txt", type: "text", heading: "Phenomenology of Perception (1945)", body: "Merleau-Ponty grounded phenomenology in embodiment: the lived body (le corps propre) is not an object but our perspective on and anchorage in the world, the subject of perception. Perception is primary — pre-reflective and meaningful before thought (the primacy of perception), against both empiricism (sensations) and intellectualism (judgement). Motor intentionality, body schema and habit show practical understanding (phantom limb, Schneider case). Consciousness is embodied and situated; later work (The Visible and the Invisible) introduced 'flesh' as the intertwining of perceiver and perceived." },
      ],
      mcqs: [
        ["EASY", "Phenomenology of Perception was written by", ["Maurice Merleau-Ponty", "Edmund Husserl", "Jean-Paul Sartre", "Emmanuel Levinas"], "A", "1945.", "Merleau-Ponty"],
        ["EASY", "Merleau-Ponty emphasised the role of the", ["lived body", "pure ego", "logical form", "unconscious"], "A", "Embodiment.", "Embodiment"],
        ["MEDIUM", "Merleau-Ponty's 'primacy of perception' claims perception is", ["pre-reflective and meaningful before thought", "a form of judgement", "a set of sensations", "illusory"], "A", "Thesis.", "Perception"],
        ["MEDIUM", "Merleau-Ponty criticised both empiricism and", ["intellectualism", "phenomenology", "existentialism", "Marxism"], "A", "Two errors.", "Perception"],
        ["HARD", "Merleau-Ponty's late concept of 'flesh' describes", ["the intertwining of perceiver and perceived", "the body as machine", "pure consciousness", "sense data"], "A", "Visible and Invisible.", "Later work"],
        ["HARD", "Practical bodily understanding of how to move is called", ["motor intentionality", "epoché", "bad faith", "noema"], "A", "Concept.", "Embodiment"],
      ],
    },
    "William James": {
      lesson: [
        { id: "txt", type: "text", heading: "Pragmatism", body: "James popularised pragmatism (Pragmatism, 1907; building on Peirce): the meaning of an idea lies in its practical consequences for experience; true ideas are those we can assimilate, validate, corroborate and verify — truth 'happens to an idea', it is made true by events ('the true is only the expedient in our way of thinking'). Radical empiricism: relations are experienced. 'The Will to Believe': in genuine options that evidence cannot settle, we may believe by passional nature. The Varieties of Religious Experience (1902): religious experience judged by its fruits; mystical states are ineffable, noetic, transient, passive. Principles of Psychology: stream of consciousness." },
      ],
      mcqs: [
        ["EASY", "The Varieties of Religious Experience was written by", ["William James", "John Dewey", "C. S. Peirce", "Josiah Royce"], "A", "1902.", "James"],
        ["EASY", "For pragmatism, the meaning of an idea lies in its", ["practical consequences", "correspondence to Forms", "origin", "logical form only"], "A", "Peirce, James.", "Pragmatism"],
        ["MEDIUM", "James's theory of truth holds that truth", ["happens to an idea through verification", "is eternal correspondence", "is coherence only", "is undefinable"], "A", "Pragmatism 1907.", "Truth"],
        ["MEDIUM", "'The Will to Believe' defends belief in", ["genuine options that evidence cannot settle", "anything one likes", "only scientific claims", "no religious claims"], "A", "1896.", "Belief"],
        ["HARD", "James listed mystical experience as ineffable, noetic, transient and", ["passive", "rational", "public", "permanent"], "A", "Four marks.", "Religion"],
        ["HARD", "James's 'stream of consciousness' appears in", ["The Principles of Psychology", "Pragmatism", "Essays in Radical Empiricism", "The Meaning of Truth"], "A", "1890.", "Psychology"],
      ],
    },
    "John Dewey": {
      lesson: [
        { id: "txt", type: "text", heading: "Instrumentalism", body: "Dewey's pragmatism (instrumentalism) treats ideas as tools for solving problems. Inquiry (Logic: The Theory of Inquiry, 1938) is the controlled transformation of an indeterminate, problematic situation into a unified one; knowing is an active process, not spectating ('spectator theory of knowledge' rejected). Truth as 'warranted assertibility'. Fallibilism: all beliefs are revisable. Experience is an interaction of organism and environment. Education (Democracy and Education, 1916; Experience and Education): learning by doing, the school as a democratic community, continuity and interaction of experience; education as growth." },
      ],
      mcqs: [
        ["EASY", "Democracy and Education was written by", ["John Dewey", "William James", "C. S. Peirce", "Richard Rorty"], "A", "1916.", "Education"],
        ["EASY", "Dewey's educational slogan is", ["learning by doing", "knowledge for its own sake", "rote learning", "teacher-centred instruction"], "A", "Progressive education.", "Education"],
        ["MEDIUM", "Dewey replaced 'truth' with", ["warranted assertibility", "correspondence", "coherence", "revelation"], "A", "Logic 1938.", "Inquiry"],
        ["MEDIUM", "Dewey rejected the", ["spectator theory of knowledge", "theory of inquiry", "fallibilism", "experimentalism"], "A", "Quest for Certainty.", "Inquiry"],
        ["HARD", "For Dewey, inquiry transforms", ["an indeterminate situation into a unified one", "ideas into Forms", "matter into spirit", "doubt into dogma"], "A", "Definition.", "Inquiry"],
        ["HARD", "Dewey's version of pragmatism is often called", ["instrumentalism", "pragmaticism", "radical empiricism", "neopragmatism"], "A", "Ideas as tools.", "Pragmatism"],
      ],
    },
    Nietzsche: {
      lesson: [
        { id: "txt", type: "text", heading: "Key ideas", body: "Nietzsche criticised Enlightenment faith in reason and progress, and Christian–Platonic metaphysics. 'God is dead' (The Gay Science): the collapse of the transcendent foundation of values, threatening nihilism. Will to power: the basic drive of life to grow, overcome and create. On the Genealogy of Morals (1887): master morality (good/bad, noble self-affirmation) versus slave morality (good/evil, born of ressentiment); bad conscience and the ascetic ideal. Thus Spoke Zarathustra: the Übermensch (overman) creates new values; eternal recurrence as test of life-affirmation (amor fati). Perspectivism: there are no facts, only interpretations." },
      ],
      mcqs: [
        ["EASY", "'God is dead' was proclaimed by", ["Friedrich Nietzsche", "Søren Kierkegaard", "Karl Marx", "Arthur Schopenhauer"], "A", "Gay Science.", "Nietzsche"],
        ["EASY", "Nietzsche's ideal of the one who creates new values is the", ["Übermensch (overman)", "sthitaprajña", "philosopher-king", "bodhisattva"], "A", "Zarathustra.", "Overman"],
        ["MEDIUM", "In the Genealogy of Morals, slave morality arises from", ["ressentiment", "rational calculation", "divine command", "natural law"], "A", "First essay.", "Genealogy"],
        ["MEDIUM", "Nietzsche's view that all knowledge is interpretation from a perspective is", ["perspectivism", "positivism", "phenomenalism", "absolutism"], "A", "Doctrine.", "Epistemology"],
        ["HARD", "The thought of eternal recurrence serves as", ["a test of affirmation of life", "a scientific cosmology only", "a proof of God", "a moral law"], "A", "Amor fati.", "Overman"],
        ["HARD", "Master morality evaluates in terms of", ["good and bad", "good and evil", "right and wrong only", "pleasure and pain"], "A", "Noble.", "Genealogy"],
      ],
    },
    "Richard Rorty": {
      lesson: [
        { id: "txt", type: "text", heading: "Neopragmatism", body: "In Philosophy and the Mirror of Nature (1979), Rorty criticised representationalism — the picture of the mind as a mirror representing reality and of philosophy as the foundational discipline judging representations. Knowledge is a matter of social justification and conversation, not accurate representation (epistemological behaviourism). He drew on Wittgenstein, Heidegger, Dewey, Quine and Sellars. Truth is not correspondence but what our peers let us get away with saying; philosophy should be edifying rather than systematic. Contingency, Irony, and Solidarity (1989): the liberal ironist; solidarity is created, not discovered." },
      ],
      mcqs: [
        ["EASY", "Philosophy and the Mirror of Nature was written by", ["Richard Rorty", "Hilary Putnam", "W. V. O. Quine", "Donald Davidson"], "A", "1979.", "Rorty"],
        ["EASY", "Rorty criticised", ["representationalism", "pragmatism", "conversation", "solidarity"], "A", "Mirror of nature.", "Representationalism"],
        ["MEDIUM", "Rorty's alternative to foundational epistemology is", ["epistemological behaviourism (social justification)", "Cartesian certainty", "logical atomism", "phenomenological reduction"], "A", "Approach.", "Representationalism"],
        ["MEDIUM", "Rorty preferred 'edifying' philosophy to", ["systematic philosophy", "literature", "conversation", "politics"], "A", "Distinction.", "Philosophy"],
        ["HARD", "Rorty's 'liberal ironist' appears in", ["Contingency, Irony, and Solidarity", "Mirror of Nature", "Consequences of Pragmatism", "Achieving Our Country"], "A", "1989.", "Politics"],
        ["HARD", "Rorty is described as a", ["neopragmatist", "logical positivist", "phenomenologist", "Thomist"], "A", "Label.", "Rorty"],
      ],
    },
    Habermas: {
      lesson: [
        { id: "txt", type: "text", heading: "Communicative rationality", body: "Habermas, of the Frankfurt School's second generation, developed communicative action (The Theory of Communicative Action, 1981): action oriented to mutual understanding rather than strategic success. Speech raises validity claims — truth, rightness and sincerity (and comprehensibility) — which can be redeemed through argument. Communicative rationality underlies discourse ethics: norms are valid only if all affected could agree in a practical discourse. The ideal speech situation: free, equal, uncoerced participation. Lifeworld versus system (money and power); 'colonisation of the lifeworld'. Public sphere (1962). Knowledge and Human Interests: technical, practical and emancipatory interests." },
      ],
      mcqs: [
        ["EASY", "The Theory of Communicative Action was written by", ["Jürgen Habermas", "Theodor Adorno", "Max Horkheimer", "Herbert Marcuse"], "A", "1981.", "Habermas"],
        ["EASY", "Communicative action aims at", ["mutual understanding", "strategic success", "domination", "profit"], "A", "Definition.", "Communicative action"],
        ["MEDIUM", "Habermas's validity claims include truth, rightness and", ["sincerity", "beauty", "utility", "power"], "A", "Claims.", "Validity claims"],
        ["MEDIUM", "Habermas's ethics is called", ["discourse ethics", "virtue ethics", "care ethics", "utilitarianism"], "A", "Theory.", "Discourse ethics"],
        ["HARD", "The 'colonisation of the lifeworld' refers to", ["system imperatives of money and power invading everyday life", "imperial conquest", "linguistic borrowing", "urban sprawl"], "A", "Critique.", "Lifeworld"],
        ["HARD", "Habermas's three knowledge-constitutive interests are technical, practical and", ["emancipatory", "aesthetic", "religious", "economic"], "A", "1968.", "Interests"],
      ],
    },
  },

  "Research Methods and Statistics": {
    "Philosophical worldviews and research approaches": {
      lesson: [
        { id: "tab", type: "table", caption: "Worldviews (Creswell)", headers: ["Worldview", "Assumptions", "Typical approach"], rows: [["Postpositivist", "Objective reality, determinism, measurement, theory testing", "Quantitative"], ["Constructivist / interpretivist", "Multiple constructed realities, meanings from participants", "Qualitative"], ["Transformative", "Research tied to politics, empowerment and social justice", "Qualitative or mixed"], ["Pragmatic", "Focus on what works for the research problem", "Mixed methods"]] },
        { id: "des", type: "text", heading: "Designs", body: "Quantitative designs: experimental, quasi-experimental, survey, correlational. Qualitative designs: narrative, phenomenology, grounded theory, ethnography, case study. Mixed methods: convergent parallel, explanatory sequential (quant → qual), exploratory sequential (qual → quant). Choice depends on the problem, the researcher's worldview and audience." },
      ],
      mcqs: [
        ["EASY", "A worldview assuming objective reality and theory testing is", ["postpositivism", "constructivism", "transformative", "phenomenology"], "A", "Quantitative.", "Worldviews"],
        ["EASY", "Combining quantitative and qualitative methods is", ["mixed methods research", "ethnography", "meta-analysis", "case study"], "A", "Definition.", "Designs"],
        ["MEDIUM", "The worldview most associated with mixed methods is", ["pragmatism", "postpositivism", "constructivism", "positivism"], "A", "What works.", "Worldviews"],
        ["MEDIUM", "Collecting quantitative data first, then qualitative data to explain it, is", ["explanatory sequential design", "exploratory sequential design", "convergent parallel design", "grounded theory"], "A", "Mixed design.", "Designs"],
        ["HARD", "Generating theory inductively from data through constant comparison is", ["grounded theory", "experimental design", "survey research", "meta-analysis"], "A", "Glaser and Strauss.", "Designs"],
        ["HARD", "The transformative worldview emphasises", ["social justice and empowerment of marginalised groups", "objectivity", "practical utility only", "measurement"], "A", "Creswell.", "Worldviews"],
      ],
    },
    "Research problems, variables, hypotheses and sampling": {
      lesson: [
        { id: "txt", type: "text", heading: "Designing research", body: "A research problem identifies an issue needing study; the purpose statement states the intent; research questions or hypotheses specify what will be tested. Variables: independent (manipulated or predictor), dependent (outcome), extraneous/confounding, moderator (changes the strength of a relation), mediator (explains the relation). Operational definitions specify how a construct is measured (e.g. anxiety = score on a scale). Hypotheses: null (H₀: no effect) and alternative (H₁; directional or non-directional). Sampling: probability (simple random, stratified, cluster, systematic) and non-probability (convenience, purposive, quota, snowball); sample size via power analysis." },
      ],
      mcqs: [
        ["EASY", "The variable manipulated by the experimenter is the", ["independent variable", "dependent variable", "confounding variable", "mediator"], "A", "Definition.", "Variables"],
        ["EASY", "Specifying how a construct will be measured is an", ["operational definition", "hypothesis", "theory", "sample"], "A", "Definition.", "Variables"],
        ["MEDIUM", "A variable that explains how the IV affects the DV is a", ["mediator", "moderator", "confound", "control variable"], "A", "Mechanism.", "Variables"],
        ["MEDIUM", "The hypothesis stating no effect or difference is the", ["null hypothesis", "alternative hypothesis", "research question", "directional hypothesis"], "A", "H₀.", "Hypotheses"],
        ["HARD", "Recruiting participants through referrals from existing participants is", ["snowball sampling", "quota sampling", "cluster sampling", "stratified sampling"], "A", "Hidden populations.", "Sampling"],
        ["HARD", "A variable that changes the strength of the relation between IV and DV is a", ["moderator", "mediator", "dependent variable", "constant"], "A", "Interaction.", "Variables"],
      ],
    },
    "Interviews, questionnaires and observation": {
      lesson: [
        { id: "tab", type: "table", caption: "Methods", headers: ["Method", "Features"], rows: [["Structured interview", "Fixed questions and order; comparable data"], ["Semi-structured interview", "Guide with flexible probing"], ["Unstructured interview", "Conversational, in-depth"], ["Self-completion questionnaire (survey)", "Closed/open items, Likert scales; cheap, anonymous; response bias, low response rates"], ["Naturalistic observation", "Behaviour in natural settings"], ["Participant observation", "Researcher joins the group (overt or covert)"], ["Structured observation", "Coding schemes, time or event sampling; inter-observer reliability"]] },
        { id: "bias", type: "callout", variant: "note", body: "Threats: social desirability, acquiescence, leading questions, interviewer effects, observer bias and reactivity (Hawthorne effect)." },
      ],
      mcqs: [
        ["EASY", "An interview with fixed questions in fixed order is", ["structured", "unstructured", "semi-structured", "narrative"], "A", "Definition.", "Interviews"],
        ["EASY", "A scale from 'strongly agree' to 'strongly disagree' is a", ["Likert scale", "Guttman scale only", "Thurstone scale only", "semantic differential"], "A", "Questionnaire.", "Questionnaires"],
        ["MEDIUM", "Participants changing behaviour because they are observed is the", ["Hawthorne effect", "placebo effect", "halo effect", "Pygmalion effect"], "A", "Reactivity.", "Observation"],
        ["MEDIUM", "Answering in a way that looks good to others is", ["social desirability bias", "acquiescence", "sampling error", "regression to the mean"], "A", "Bias.", "Questionnaires"],
        ["HARD", "Agreement between two coders observing the same behaviour is", ["inter-observer reliability", "test–retest reliability", "construct validity", "internal consistency"], "A", "Observation.", "Observation"],
        ["HARD", "Tendency to agree with items regardless of content is", ["acquiescence bias", "social desirability", "central tendency bias", "recall bias"], "A", "Yea-saying.", "Questionnaires"],
      ],
    },
    "Experiments, quasi-experiments and field studies": {
      lesson: [
        { id: "txt", type: "text", heading: "Experimental control", body: "A true experiment manipulates an IV, randomly assigns participants to conditions and controls extraneous variables, allowing causal inference (internal validity). Quasi-experiments lack random assignment (pre-existing groups, natural experiments; non-equivalent groups, interrupted time series), so confounds are harder to rule out. Field experiments manipulate variables in natural settings (higher ecological validity, less control); field studies observe in natural settings. Threats to internal validity: history, maturation, testing, instrumentation, regression to the mean, selection, mortality (attrition). External validity: generalisability across people, settings and times. Controls: placebo, double-blind procedures, counterbalancing." },
      ],
      mcqs: [
        ["EASY", "The key feature of a true experiment is", ["random assignment to conditions", "large samples", "field setting", "questionnaires"], "A", "Causality.", "Experiments"],
        ["EASY", "A study comparing pre-existing groups without random assignment is", ["quasi-experimental", "a true experiment", "a case study", "a survey only"], "A", "Definition.", "Quasi-experiments"],
        ["MEDIUM", "When neither participants nor experimenters know the condition, the design is", ["double-blind", "single-blind", "counterbalanced", "open-label"], "A", "Control of expectancy.", "Controls"],
        ["MEDIUM", "Generalisability of findings to other settings is", ["external validity", "internal validity", "reliability", "construct validity"], "A", "Definition.", "Validity"],
        ["HARD", "Extreme scorers tending to score nearer the mean on retest illustrates", ["regression to the mean", "maturation", "history", "instrumentation"], "A", "Threat.", "Validity"],
        ["HARD", "Loss of participants during a study threatening validity is", ["experimental mortality (attrition)", "testing", "selection", "history"], "A", "Threat.", "Validity"],
      ],
    },
    "Qualitative methods: focus groups, narratives, case studies and ethnography": {
      lesson: [
        { id: "tab", type: "table", caption: "Qualitative methods", headers: ["Method", "Features"], rows: [["Focus group discussion", "6–10 participants discuss a topic guided by a moderator; group interaction generates data"], ["Narrative research", "Stories of individuals' lives, restoried chronologically"], ["Case study", "In-depth study of a person, group or event using multiple sources (Freud's Little Hans, H.M.)"], ["Ethnography", "Long-term immersion in a culture via participant observation"], ["Phenomenology", "Essence of lived experience (IPA: interpretative phenomenological analysis)"], ["Analysis", "Thematic analysis (Braun and Clarke), coding, grounded theory, discourse analysis"]] },
        { id: "q", type: "callout", variant: "note", body: "Quality criteria (Lincoln and Guba): credibility, transferability, dependability, confirmability; strategies include triangulation, member checking, thick description and reflexivity." },
      ],
      mcqs: [
        ["EASY", "A moderated group discussion to gather views is a", ["focus group", "case study", "survey", "experiment"], "A", "Definition.", "Focus groups"],
        ["EASY", "Long-term immersion in a community is", ["ethnography", "a survey", "a lab experiment", "psychometrics"], "A", "Fieldwork.", "Ethnography"],
        ["MEDIUM", "Thematic analysis was systematised in psychology by", ["Braun and Clarke", "Glaser and Strauss", "Lincoln and Guba", "Campbell and Stanley"], "A", "2006.", "Analysis"],
        ["MEDIUM", "Checking interpretations with participants is", ["member checking", "triangulation", "blinding", "randomisation"], "A", "Credibility.", "Quality"],
        ["HARD", "Lincoln and Guba's counterpart of external validity is", ["transferability", "credibility", "dependability", "confirmability"], "A", "Trustworthiness.", "Quality"],
        ["HARD", "Interpretative phenomenological analysis focuses on", ["participants' lived experience and meaning-making", "statistical prediction", "biological markers", "content counts only"], "A", "Smith.", "Analysis"],
      ],
    },
    "Research ethics in psychology": {
      lesson: [
        { id: "txt", type: "text", heading: "Principles", body: "Ethical codes (APA; BPS; ICMR guidelines in India) require informed consent, the right to withdraw, confidentiality and anonymity, protection from physical and psychological harm, minimal deception justified by scientific value and followed by debriefing, special protection for vulnerable groups (children need guardian consent), and approval by an ethics committee/IRB. Controversial studies — Milgram's obedience experiments and Zimbardo's Stanford prison experiment — prompted stricter rules. Reporting ethics: honesty, no fabrication, falsification or plagiarism, data sharing, avoiding p-hacking and HARKing; pre-registration improves transparency (replication crisis)." },
      ],
      mcqs: [
        ["EASY", "Explaining the true purpose of a study to participants afterwards is", ["debriefing", "deception", "randomisation", "piloting"], "A", "Ethics.", "Principles"],
        ["EASY", "Participants must be told they may", ["withdraw at any time", "never leave", "not ask questions", "be identified publicly"], "A", "Right to withdraw.", "Principles"],
        ["MEDIUM", "Milgram's obedience studies raised concerns mainly about", ["psychological harm and deception", "sampling error", "statistical power", "use of animals"], "A", "1963.", "History"],
        ["MEDIUM", "Research proposals involving human participants are reviewed by an", ["ethics committee (IRB)", "editor only", "statistician only", "funding agency only"], "A", "Approval.", "Principles"],
        ["HARD", "Presenting a post hoc hypothesis as if planned is", ["HARKing", "p-hacking", "pre-registration", "debriefing"], "A", "Hypothesising After Results are Known.", "Reporting"],
        ["HARD", "Pre-registration of studies aims to", ["reduce selective reporting and increase transparency", "speed publication", "avoid ethics review", "hide data"], "A", "Replication crisis.", "Reporting"],
      ],
    },
    "Central tendency, dispersion and the normal curve": {
      lesson: [
        { id: "txt", type: "text", heading: "Descriptive statistics", body: "Central tendency: mean (sensitive to outliers), median (middle value; robust; best for skewed data), mode. Dispersion: range, quartile deviation, mean deviation, variance, standard deviation. In a positively skewed distribution mean > median > mode. Standard scores: z = (X − μ)/σ; T = 50 + 10z." },
        { id: "npc", type: "text", heading: "Normal probability curve", body: "Symmetric, bell-shaped, mean = median = mode, asymptotic tails; about 68.26% of cases lie within ±1σ, 95.44% within ±2σ and 99.73% within ±3σ. Kurtosis describes peakedness (leptokurtic, mesokurtic, platykurtic). Many psychological traits approximate normality; the NPC is used for scaling, percentiles and grouping." },
        { id: "ex", type: "example", title: "Calculations", question: "Scores 2, 4, 6, 8, 10; IQ 115 with μ = 100, σ = 15.", steps: ["Mean = 6; variance = (16 + 4 + 0 + 4 + 16)/5 = 8; SD ≈ 2.83", "z = (115 − 100)/15 = 1"], answer: "Mean 6, SD 2.83; z = 1 (≈ 84th percentile)" },
      ],
      mcqs: [
        ["EASY", "The measure of central tendency least affected by extreme scores is the", ["median", "mean", "range", "standard deviation"], "A", "Robust.", "Central tendency"],
        ["EASY", "In a normal distribution, mean, median and mode are", ["equal", "all different", "zero", "undefined"], "A", "Symmetry.", "Normal curve"],
        ["MEDIUM", "About what percentage of cases lie within ±1σ of the mean in a normal curve?", ["68%", "95%", "50%", "99.7%"], "A", "68.26%.", "Normal curve"],
        ["MEDIUM", "An IQ of 115 (μ = 100, σ = 15) has a z-score of", ["1", "15", "1.5", "0.15"], "A", "Formula.", "Standard scores"],
        ["HARD", "In a positively skewed distribution", ["mean > median > mode", "mode > median > mean", "all are equal", "median > mean > mode"], "A", "Tail to right.", "Skewness"],
        ["HARD", "The population SD of 2, 4, 6, 8, 10 is about", ["2.83", "8", "6", "4"], "A", "√8.", "Dispersion"],
      ],
    },
    "Parametric and non-parametric tests, effect size and power": {
      lesson: [
        { id: "tab", type: "table", caption: "Choosing tests", headers: ["Parametric", "Non-parametric equivalent"], rows: [["Independent t-test", "Mann–Whitney U"], ["Paired t-test", "Wilcoxon signed-rank"], ["One-way ANOVA", "Kruskal–Wallis H"], ["Repeated-measures ANOVA", "Friedman test"], ["Pearson r", "Spearman ρ, Kendall τ"], ["—", "Chi-square for frequencies"]] },
        { id: "eff", type: "text", heading: "Assumptions, effect size and power", body: "Parametric tests assume interval/ratio data, normality and homogeneity of variance; non-parametric tests suit ordinal data or violated assumptions. Type I error (α): rejecting a true H₀; Type II (β): failing to reject a false H₀. Power = 1 − β, increased by larger samples, larger effects, higher α and lower variability; conventionally 0.80. Effect size: Cohen's d = (M₁ − M₂)/SD (0.2 small, 0.5 medium, 0.8 large); η², r." },
        { id: "ex", type: "example", title: "Cohen's d", question: "Means 105 and 100, pooled SD 10.", steps: ["d = 5/10"], answer: "d = 0.5 (medium)" },
      ],
      mcqs: [
        ["EASY", "The non-parametric alternative to the independent t-test is the", ["Mann–Whitney U test", "Friedman test", "paired t-test", "F-test"], "A", "Equivalents.", "Tests"],
        ["EASY", "Statistical power equals", ["1 − β", "α", "β", "1 − α"], "A", "Definition.", "Power"],
        ["MEDIUM", "Means of 105 and 100 with SD 10 give a Cohen's d of", ["0.5", "5", "0.05", "1.05"], "A", "Formula.", "Effect size"],
        ["MEDIUM", "Rejecting a true null hypothesis is a", ["Type I error", "Type II error", "power failure", "sampling bias"], "A", "α.", "Errors"],
        ["HARD", "The non-parametric alternative to repeated-measures ANOVA is the", ["Friedman test", "Kruskal–Wallis test", "Mann–Whitney test", "chi-square test"], "A", "Equivalents.", "Tests"],
        ["HARD", "Which of these increases statistical power?", ["increasing sample size", "lowering α from .05 to .01", "increasing error variance", "reducing effect size"], "A", "Factors.", "Power"],
      ],
    },
    "Correlation: product-moment, rank, partial and multiple": {
      lesson: [
        { id: "f", type: "formula", label: "Correlation formulas", expression: "Pearson r = Σ(x − x̄)(y − ȳ)/√(Σ(x − x̄)²Σ(y − ȳ)²);  Spearman ρ = 1 − 6Σd²/(n(n² − 1));  partial r₁₂.₃ = (r₁₂ − r₁₃r₂₃)/√((1 − r₁₃²)(1 − r₂₃²))" },
        { id: "txt", type: "text", heading: "Interpretation", body: "Correlation ranges from −1 to +1; r² is the coefficient of determination (shared variance). Correlation does not imply causation; restricted range lowers r; outliers distort it. Partial correlation removes the influence of a third variable from both; multiple correlation R is the correlation between a criterion and the best linear combination of several predictors." },
        { id: "ex", type: "example", title: "Examples", question: "Spearman with n = 5, Σd² = 4; partial with r₁₂ = 0.5, r₁₃ = 0.4, r₂₃ = 0.6.", steps: ["ρ = 1 − 24/120 = 0.8", "r₁₂.₃ = (0.5 − 0.24)/√(0.84 × 0.64) = 0.26/0.733"], answer: "ρ = 0.8; r₁₂.₃ ≈ 0.35" },
      ],
      mcqs: [
        ["EASY", "A correlation of −0.9 indicates a", ["strong negative relationship", "weak relationship", "positive relationship", "no relationship"], "A", "Sign and size.", "Correlation"],
        ["EASY", "Correlation between ranks is measured by", ["Spearman's rho", "Pearson's r only", "phi", "biserial r"], "A", "Rank order.", "Rank"],
        ["MEDIUM", "If r = 0.6, the proportion of shared variance is", ["0.36", "0.6", "0.06", "0.77"], "A", "r².", "Correlation"],
        ["MEDIUM", "With n = 5 and Σd² = 4, Spearman's rho is", ["0.8", "0.2", "0.6", "0.96"], "A", "Formula.", "Rank"],
        ["HARD", "With r₁₂ = 0.5, r₁₃ = 0.4 and r₂₃ = 0.6, the partial r₁₂.₃ is about", ["0.35", "0.50", "0.26", "0.74"], "A", "Formula.", "Partial"],
        ["HARD", "Restricting the range of scores on one variable usually", ["lowers the correlation", "raises the correlation", "has no effect", "makes it negative"], "A", "Attenuation.", "Correlation"],
      ],
    },
    "Special correlations: biserial, point-biserial, tetrachoric and phi": {
      lesson: [
        { id: "tab", type: "table", caption: "When to use", headers: ["Coefficient", "Variables"], rows: [["Point-biserial r_pb", "One continuous and one genuinely dichotomous variable (e.g. item right/wrong vs total score)"], ["Biserial r_b", "One continuous and one artificially dichotomised continuous variable (pass/fail on a normally distributed trait)"], ["Tetrachoric r_t", "Both variables artificially dichotomised continuous normal variables"], ["Phi φ", "Both variables genuinely dichotomous (2 × 2 table): φ = (ad − bc)/√((a + b)(c + d)(a + c)(b + d)); φ² = χ²/N"], ["Contingency coefficient C", "Larger nominal tables"]] },
        { id: "ex", type: "example", title: "Phi", question: "2 × 2 table a = 30, b = 10, c = 10, d = 30.", steps: ["(900 − 100)/√(40·40·40·40) = 800/1600"], answer: "φ = 0.5" },
      ],
      mcqs: [
        ["EASY", "The phi coefficient is used when both variables are", ["genuinely dichotomous", "continuous", "ranked", "interval"], "A", "2 × 2.", "Phi"],
        ["EASY", "Point-biserial correlation relates a continuous variable with a", ["true dichotomous variable", "ranked variable", "second continuous variable", "nominal variable with many categories"], "A", "Item analysis.", "Point-biserial"],
        ["MEDIUM", "Correlating a test score with pass/fail on an underlying normal trait uses", ["biserial correlation", "phi", "Spearman's rho", "tetrachoric only"], "A", "Artificial dichotomy.", "Biserial"],
        ["MEDIUM", "Both variables artificially dichotomised from normal distributions require", ["tetrachoric correlation", "phi coefficient", "point-biserial", "Pearson r"], "A", "Definition.", "Tetrachoric"],
        ["HARD", "For a = 30, b = 10, c = 10, d = 30, φ equals", ["0.5", "0.8", "0.25", "0.75"], "A", "Formula.", "Phi"],
        ["HARD", "Phi is related to chi-square by", ["φ² = χ²/N", "φ = χ² × N", "φ = √N/χ²", "φ = χ²"], "A", "Relation.", "Phi"],
      ],
    },
    "Regression in psychology": {
      lesson: [
        { id: "f", type: "formula", label: "Simple regression", expression: "Ŷ = a + bX;  b = r(S_Y/S_X);  a = Ȳ − bX̄;  standard error of estimate S_Y√(1 − r²)" },
        { id: "txt", type: "text", heading: "Multiple regression", body: "Multiple regression predicts a criterion from several predictors: Ŷ = a + b₁X₁ + b₂X₂ + …; standardised beta weights allow comparison of predictors; R² indicates variance explained. Methods of entry: simultaneous, hierarchical (theory-driven blocks; ΔR²), stepwise (statistical). Assumptions: linearity, independence, homoscedasticity, normal residuals, no severe multicollinearity. Logistic regression handles binary outcomes. Moderation (interaction terms) and mediation (Baron and Kenny; bootstrapped indirect effects) are tested with regression." },
        { id: "ex", type: "example", title: "Slope", question: "r = 0.6, S_Y = 10, S_X = 5, X̄ = 20, Ȳ = 50.", steps: ["b = 0.6 × 2 = 1.2", "a = 50 − 24 = 26"], answer: "Ŷ = 26 + 1.2X" },
      ],
      mcqs: [
        ["EASY", "In Ŷ = a + bX, b is the", ["slope", "intercept", "correlation", "residual"], "A", "Definition.", "Simple regression"],
        ["EASY", "R² in multiple regression indicates", ["proportion of variance explained", "number of predictors", "sample size", "slope"], "A", "Fit.", "Multiple regression"],
        ["MEDIUM", "With r = 0.6, S_Y = 10 and S_X = 5, the slope b is", ["1.2", "0.3", "3", "0.6"], "A", "r(S_Y/S_X).", "Simple regression"],
        ["MEDIUM", "Entering predictors in theoretically ordered blocks is", ["hierarchical regression", "stepwise regression", "logistic regression", "simultaneous regression"], "A", "ΔR².", "Multiple regression"],
        ["HARD", "Predicting a binary outcome such as pass/fail uses", ["logistic regression", "linear regression only", "factor analysis", "ANCOVA"], "A", "Binary DV.", "Variants"],
        ["HARD", "The Baron and Kenny procedure tests", ["mediation", "reliability", "factor structure", "normality"], "A", "1986.", "Mediation"],
      ],
    },
    "Factor analysis": {
      lesson: [
        { id: "txt", type: "text", heading: "Purpose and steps", body: "Factor analysis reduces many correlated variables to a few latent factors (Spearman's g; Thurstone's primary abilities; Cattell's 16PF). Assumptions: adequate sample size (often ≥ 5–10 per variable), linear relations, sampling adequacy (KMO > 0.6, Bartlett's test significant). Extraction: principal components, principal axis factoring, maximum likelihood. Number of factors: Kaiser's criterion (eigenvalue > 1), scree plot, parallel analysis. Rotation simplifies structure: orthogonal (varimax; uncorrelated factors) or oblique (promax, oblimin; correlated factors). Interpretation uses factor loadings (≥ 0.3–0.4); communality h² is the sum of squared loadings of a variable. Exploratory (EFA) vs confirmatory (CFA, structural equation modelling)." },
        { id: "ex", type: "example", title: "Communality", question: "A variable loads 0.6 on F1 and 0.5 on F2 (orthogonal).", steps: ["0.36 + 0.25"], answer: "h² = 0.61" },
      ],
      mcqs: [
        ["EASY", "Factor analysis aims to", ["reduce many variables to fewer latent factors", "compare group means", "predict a single outcome", "test reliability only"], "A", "Data reduction.", "Purpose"],
        ["EASY", "Varimax is an", ["orthogonal rotation", "oblique rotation", "extraction method", "reliability coefficient"], "A", "Uncorrelated factors.", "Rotation"],
        ["MEDIUM", "Kaiser's criterion retains factors with eigenvalues", ["greater than 1", "less than 1", "equal to 0", "greater than 10"], "A", "Rule.", "Extraction"],
        ["MEDIUM", "Loadings of 0.6 and 0.5 on two orthogonal factors give a communality of", ["0.61", "1.1", "0.30", "0.11"], "A", "Sum of squares.", "Interpretation"],
        ["HARD", "Testing a hypothesised factor structure uses", ["confirmatory factor analysis", "exploratory factor analysis", "cluster analysis", "ANOVA"], "A", "SEM.", "Types"],
        ["HARD", "The Kaiser–Meyer–Olkin statistic assesses", ["sampling adequacy for factor analysis", "reliability", "normality", "effect size"], "A", "KMO.", "Assumptions"],
      ],
    },
    "Experimental designs": {
      lesson: [
        { id: "tab", type: "table", caption: "Designs", headers: ["Design", "Features"], rows: [["Between-subjects (independent groups)", "Different participants per condition; random assignment"], ["Repeated measures (within-subjects)", "Same participants in all conditions; fewer participants, controls individual differences; order effects controlled by counterbalancing (ABBA, Latin square)"], ["Matched pairs", "Participants matched on relevant variables"], ["Factorial", "Two or more IVs (e.g. 2 × 3); main effects and interactions"], ["Randomised block", "Participants grouped into homogeneous blocks, then randomised within blocks"], ["Single-subject (N = 1)", "ABAB reversal, multiple baseline (behaviour analysis)"], ["Cohort / longitudinal / cross-sectional", "Development studies; cohort effects; cross-sequential designs combine them"]] },
      ],
      mcqs: [
        ["EASY", "A design in which the same participants experience all conditions is", ["repeated measures", "between-subjects", "matched pairs", "cohort"], "A", "Within-subjects.", "Designs"],
        ["EASY", "A 2 × 3 factorial design has how many conditions?", ["6", "5", "2", "3"], "A", "2 × 3.", "Factorial"],
        ["MEDIUM", "Order effects in repeated-measures designs are controlled by", ["counterbalancing", "random sampling", "blinding", "matching"], "A", "ABBA.", "Repeated measures"],
        ["MEDIUM", "An interaction in a factorial design means", ["the effect of one IV depends on the level of another", "both IVs have main effects", "no effects exist", "the DV is categorical"], "A", "Definition.", "Factorial"],
        ["HARD", "The ABAB reversal design is used in", ["single-subject research", "cohort studies", "factorial surveys", "meta-analysis"], "A", "Behaviour analysis.", "Single-subject"],
        ["HARD", "Differences due to generation rather than age in cross-sectional studies are", ["cohort effects", "practice effects", "order effects", "demand characteristics"], "A", "Confound.", "Developmental designs"],
      ],
    },
    "ANCOVA and MANOVA": {
      lesson: [
        { id: "txt", type: "text", heading: "Extensions of ANOVA", body: "ANCOVA (analysis of covariance) compares group means on a DV while statistically controlling a continuous covariate (e.g. pre-test score), adjusting means and reducing error variance; assumes homogeneity of regression slopes and a reliable covariate unaffected by treatment. MANOVA (multivariate ANOVA) tests group differences on two or more correlated DVs simultaneously, controlling Type I error inflation from multiple ANOVAs; test statistics include Wilks' lambda, Pillai's trace, Hotelling's trace and Roy's largest root; significant results are followed by univariate ANOVAs or discriminant analysis. MANCOVA combines both." },
      ],
      mcqs: [
        ["EASY", "ANCOVA controls statistically for a", ["covariate", "second dependent variable", "random factor only", "categorical outcome"], "A", "Definition.", "ANCOVA"],
        ["EASY", "MANOVA is used when there are", ["two or more dependent variables", "one dependent variable", "no independent variable", "only ranks"], "A", "Multivariate.", "MANOVA"],
        ["MEDIUM", "A key assumption of ANCOVA is", ["homogeneity of regression slopes", "sphericity only", "no covariates", "equal sample sizes always"], "A", "Assumption.", "ANCOVA"],
        ["MEDIUM", "A common MANOVA test statistic is", ["Wilks' lambda", "Cohen's d", "Spearman's rho", "Cronbach's alpha"], "A", "Statistic.", "MANOVA"],
        ["HARD", "MANOVA is preferred to several separate ANOVAs because it", ["controls inflation of Type I error across correlated DVs", "always has more power", "needs no assumptions", "uses ranks"], "A", "Rationale.", "MANOVA"],
        ["HARD", "Using pre-test scores as a covariate in ANCOVA mainly", ["reduces error variance and adjusts group means", "increases error", "removes the IV", "creates interactions"], "A", "Purpose.", "ANCOVA"],
      ],
    },
  },
};
