// XH · Classical and Modern Western Philosophy topics: lessons and practice MCQs (original content). Keyed by subject,
// then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const XH_WESTERN_PHILOSOPHY: Record<string, Record<string, TopicContent>> = {
  "Classical and Modern Western Philosophy": {
    "Pre-Socratic philosophy": {
      lesson: [
        { id: "tab", type: "table", caption: "The first philosophers", headers: ["Thinker", "Arche / key idea"], rows: [["Thales", "Water is the origin of all things"], ["Anaximander", "The boundless (apeiron)"], ["Anaximenes", "Air (rarefaction and condensation)"], ["Pythagoras", "Number as the principle of reality; transmigration of souls"], ["Heraclitus", "Flux ('you cannot step into the same river twice'); logos; unity of opposites; fire"], ["Parmenides", "Being is one, unchanging; change and non-being are impossible; way of truth vs way of opinion"], ["Zeno", "Paradoxes (Achilles and the tortoise) defending Parmenides"], ["Empedocles", "Four roots with Love and Strife"], ["Anaxagoras", "Infinite seeds; Nous (mind) as cause of order"], ["Democritus, Leucippus", "Atoms and the void"]] },
      ],
      mcqs: [
        ["EASY", "Thales held that the basic stuff of the world is", ["water", "air", "fire", "number"], "A", "Milesian.", "Milesians"],
        ["EASY", "'Everything flows' is associated with", ["Heraclitus", "Parmenides", "Thales", "Democritus"], "A", "Flux.", "Heraclitus"],
        ["MEDIUM", "Parmenides argued that", ["change is impossible and Being is one", "everything is in flux", "atoms move in the void", "number is reality"], "A", "Eleatic.", "Parmenides"],
        ["MEDIUM", "Anaxagoras introduced Nous, meaning", ["mind as the cause of order", "atoms", "the boundless", "strife"], "A", "Mind.", "Anaxagoras"],
        ["HARD", "Anaximenes explained change through", ["rarefaction and condensation of air", "love and strife", "number ratios", "the logos of fire"], "A", "Mechanism.", "Milesians"],
        ["HARD", "Atomism in Greek philosophy was developed by", ["Leucippus and Democritus", "Thales and Anaximander", "Plato and Aristotle", "Zeno and Melissus"], "A", "Atoms and void.", "Atomists"],
      ],
    },
    "Plato's metaphysics and theory of knowledge": {
      lesson: [
        { id: "txt", type: "text", heading: "Forms and knowledge", body: "Plato distinguishes the sensible world of becoming from the intelligible world of eternal, unchanging Forms (Ideas), the true objects of knowledge; particulars participate in Forms. The Form of the Good is supreme (sun analogy). Phaedo: arguments for the immortality of the soul and recollection (anamnesis); Being as Idea. Republic: divided line — eikasia (imagination), pistis (belief) [doxa, opinion] and dianoia (thought), noēsis (understanding) [epistēmē, knowledge]; allegory of the cave. Sophist: being and not-being, the 'greatest kinds' (being, sameness, difference, motion, rest). Dialectic is the highest method, ascending to first principles. Meno: knowledge as recollection; Theaetetus: knowledge as true belief with an account (logos)." },
      ],
      mcqs: [
        ["EASY", "For Plato, the true objects of knowledge are the", ["Forms", "sensible particulars", "atoms", "sense data"], "A", "Theory of Forms.", "Forms"],
        ["EASY", "The allegory of the cave appears in the", ["Republic", "Phaedo", "Meno", "Sophist"], "A", "Book VII.", "Republic"],
        ["MEDIUM", "The highest section of Plato's divided line is", ["noēsis (understanding)", "eikasia", "pistis", "dianoia"], "A", "Dialectic.", "Divided line"],
        ["MEDIUM", "Plato's doctrine that learning is recollection is called", ["anamnesis", "aporia", "elenchus", "mimesis"], "A", "Meno, Phaedo.", "Knowledge"],
        ["HARD", "The 'greatest kinds' (being, same, different, motion, rest) are discussed in the", ["Sophist", "Republic", "Symposium", "Crito"], "A", "Late dialogue.", "Sophist"],
        ["HARD", "In the Theaetetus, knowledge is tentatively defined as", ["true belief with an account", "perception", "opinion", "recollection only"], "A", "Logos.", "Knowledge"],
      ],
    },
    "Aristotle's metaphysics and theory of knowledge": {
      lesson: [
        { id: "txt", type: "text", heading: "Substance and causes", body: "Aristotle studies 'being qua being' (ousia, substance). Against Plato's separate Forms, he holds that form exists in individual substances: a substance is a composite (hylomorphism) of matter (hylē) and form (morphē). Ten categories (substance, quantity, quality, relation, place, time, position, state, action, passion). Four causes: material, formal, efficient, final. Potentiality (dynamis) and actuality (energeia/entelecheia); the Unmoved Mover as pure actuality and final cause." },
        { id: "ep", type: "text", heading: "Knowledge", body: "Knowledge begins with perception and proceeds through memory and experience to universals by induction (epagōgē). Scientific knowledge (epistēmē) is demonstrative, through syllogism from first principles grasped by nous. Distinction of theoretical (sophia — wisdom), practical (phronēsis) and productive (technē) reason. Doxa (opinion) concerns what can be otherwise." },
      ],
      mcqs: [
        ["EASY", "Aristotle's view that substances are compounds of matter and form is", ["hylomorphism", "atomism", "dualism of Forms", "idealism"], "A", "Hylē + morphē.", "Substance"],
        ["EASY", "The cause 'for the sake of which' is the", ["final cause", "material cause", "efficient cause", "formal cause"], "A", "Telos.", "Four causes"],
        ["MEDIUM", "Aristotle's Unmoved Mover is", ["pure actuality and final cause of motion", "a material atom", "a Platonic Form separate from God", "the efficient cause only"], "A", "Metaphysics Λ.", "Metaphysics"],
        ["MEDIUM", "Practical wisdom in Aristotle is", ["phronēsis", "sophia", "technē", "epistēmē"], "A", "Ethics.", "Knowledge"],
        ["HARD", "Aristotle lists how many categories?", ["ten", "four", "six", "two"], "A", "Categories.", "Categories"],
        ["HARD", "Aristotle held that first principles of demonstration are grasped by", ["nous (intellectual intuition)", "syllogism", "sense perception alone", "opinion"], "A", "Posterior Analytics.", "Knowledge"],
      ],
    },
    "Medieval philosophy: Augustine, Anselm and Aquinas": {
      lesson: [
        { id: "tab", type: "table", caption: "Medieval thinkers", headers: ["Thinker", "Key contributions"], rows: [["St Augustine", "Evil as privation of good (privatio boni); free will defence — moral evil from misuse of free will; 'believe in order to understand'; divine illumination; time as distension of the mind"], ["St Anselm", "Ontological argument (Proslogion): God is 'that than which nothing greater can be conceived'; existing in reality is greater than in the understanding alone; Gaunilo's lost island objection"], ["St Thomas Aquinas", "Five Ways (motion, efficient cause, contingency, gradation, design); essence–existence distinction; synthesis of Aristotle and Christianity; natural law; faith and reason compatible"]] },
      ],
      mcqs: [
        ["EASY", "The ontological argument was formulated by", ["St Anselm", "St Augustine", "St Thomas Aquinas", "William of Ockham"], "A", "Proslogion.", "Anselm"],
        ["EASY", "Aquinas's arguments for God's existence are known as the", ["Five Ways", "Four Causes", "Three Stages", "Two Truths"], "A", "Summa Theologiae.", "Aquinas"],
        ["MEDIUM", "Augustine described evil as", ["privation of good", "an independent substance", "an illusion of the senses", "a second god"], "A", "Privatio boni.", "Augustine"],
        ["MEDIUM", "Gaunilo objected to Anselm with the example of the", ["perfect island", "watchmaker", "Chinese room", "ship of Theseus"], "A", "Parody.", "Anselm"],
        ["HARD", "Aquinas's third way argues from", ["contingency to a necessary being", "motion", "design", "degrees of perfection"], "A", "Five Ways.", "Aquinas"],
        ["HARD", "Augustine's free will defence attributes moral evil to", ["misuse of free will by creatures", "God's will", "matter", "fate"], "A", "Theodicy.", "Augustine"],
      ],
    },
    Descartes: {
      lesson: [
        { id: "txt", type: "text", heading: "Method and foundations", body: "Descartes (Meditations, 1641; Discourse on Method) uses methodic doubt — senses deceive, the dream argument, the evil demon — to find an indubitable foundation: 'Cogito ergo sum' (I think, therefore I am). Clear and distinct perception is the criterion of truth, guaranteed by a non-deceiving God, proved by the trademark (causal) argument and the ontological argument. Innate ideas (God, self, mathematics) versus adventitious and factitious ideas. Substance dualism: mind (thinking, unextended) and body (extended, non-thinking) are distinct substances; their interaction (via the pineal gland) raised the mind–body problem. The Cartesian circle objection: God's existence is proved using clear and distinct ideas that God guarantees." },
      ],
      mcqs: [
        ["EASY", "'Cogito ergo sum' was stated by", ["Descartes", "Spinoza", "Locke", "Kant"], "A", "Meditations.", "Cogito"],
        ["EASY", "Descartes' method of attaining certainty is", ["methodic doubt", "dialectic", "induction", "phenomenological reduction"], "A", "Doubt.", "Method"],
        ["MEDIUM", "For Descartes the essence of mind is", ["thought", "extension", "motion", "perception only"], "A", "Res cogitans.", "Dualism"],
        ["MEDIUM", "Descartes located mind–body interaction in the", ["pineal gland", "heart", "brain stem", "liver"], "A", "Passions of the Soul.", "Dualism"],
        ["HARD", "The 'Cartesian circle' objection claims that", ["Descartes uses clear and distinct ideas to prove the God who guarantees them", "the cogito is invalid", "the body does not exist", "innate ideas are learned"], "A", "Arnauld.", "Criticism"],
        ["HARD", "Descartes's criterion of truth is", ["clear and distinct perception", "sense experience", "coherence", "utility"], "A", "Meditation III.", "Method"],
      ],
    },
    "Spinoza and Leibniz": {
      lesson: [
        { id: "sp", type: "text", heading: "Spinoza", body: "Spinoza (Ethics, in geometrical order) holds there is only one substance, God or Nature (Deus sive Natura), infinite, self-caused, with infinitely many attributes, of which we know thought and extension. Individual things are modes. Mind and body are one thing conceived under two attributes (parallelism, dual-aspect monism). Everything follows necessarily; freedom is understanding necessity; the intellectual love of God is the highest good." },
        { id: "lb", type: "text", heading: "Leibniz", body: "Leibniz (Monadology): reality consists of infinitely many simple, unextended, mind-like substances (monads), 'windowless' — no causal interaction; their correspondence is a pre-established harmony set by God. Principles: non-contradiction (truths of reason), sufficient reason (truths of fact), identity of indiscernibles (no two substances are exactly alike), and this is the best of all possible worlds. Innate ideas are like veins in marble." },
      ],
      mcqs: [
        ["EASY", "'Deus sive Natura' expresses the view of", ["Spinoza", "Leibniz", "Descartes", "Berkeley"], "A", "Pantheism.", "Spinoza"],
        ["EASY", "Leibniz called simple substances", ["monads", "modes", "atoms", "ideas"], "A", "Monadology.", "Leibniz"],
        ["MEDIUM", "Spinoza's view of mind and body is", ["parallelism of two attributes of one substance", "interactionist dualism", "occasionalism", "eliminativism"], "A", "Dual aspect.", "Spinoza"],
        ["MEDIUM", "Leibniz explained apparent interaction among monads by", ["pre-established harmony", "occasionalism", "the pineal gland", "causal influx"], "A", "Windowless monads.", "Leibniz"],
        ["HARD", "The principle that no two substances can be exactly alike is the", ["identity of indiscernibles", "principle of sufficient reason", "law of non-contradiction", "principle of plenitude"], "A", "Leibniz.", "Leibniz"],
        ["HARD", "Leibniz grounded truths of fact in the principle of", ["sufficient reason", "non-contradiction", "verification", "falsification"], "A", "Contingent truths.", "Leibniz"],
      ],
    },
    "Locke, Berkeley and Hume": {
      lesson: [
        { id: "lo", type: "text", heading: "Locke", body: "Against innate ideas, the mind is a tabula rasa; ideas come from sensation and reflection, simple and complex. Primary qualities (solidity, extension, figure, motion, number) resemble their objects; secondary qualities (colour, taste, sound) are powers producing ideas. Substance is 'something I know not what'. Three grades of knowledge: intuitive, demonstrative, sensitive. Personal identity consists in continuity of consciousness (memory)." },
        { id: "be", type: "text", heading: "Berkeley", body: "Critiqued abstract general ideas and Locke's primary/secondary distinction; immaterialism: 'esse est percipi' (to be is to be perceived) — only minds and ideas exist; God perceives continuously, guaranteeing order. Solipsism is avoided by God and other minds." },
        { id: "hu", type: "text", heading: "Hume", body: "Impressions (vivid) and ideas (faint copies); relations of ideas versus matters of fact (Hume's fork). Causation is constant conjunction plus habit; necessary connection is not observed. Problem of induction: no non-circular justification for expecting the future to resemble the past. The self is a 'bundle of perceptions'. Hume's scepticism and rejection of metaphysics: commit to the flames books without abstract reasoning or experimental reasoning." },
      ],
      mcqs: [
        ["EASY", "Locke described the mind at birth as a", ["tabula rasa", "monad", "res cogitans", "bundle of perceptions"], "A", "Blank slate.", "Locke"],
        ["EASY", "'Esse est percipi' is Berkeley's principle meaning", ["to be is to be perceived", "to think is to exist", "to act is to be", "to know is to doubt"], "A", "Immaterialism.", "Berkeley"],
        ["MEDIUM", "Hume analysed causation as", ["constant conjunction plus habit", "a necessary connection perceived", "God's direct action", "a category of the understanding"], "A", "Enquiry.", "Hume"],
        ["MEDIUM", "Locke's three grades of knowledge are intuitive, demonstrative and", ["sensitive", "innate", "revealed", "probable"], "A", "Essay IV.", "Locke"],
        ["HARD", "Hume's 'fork' divides propositions into", ["relations of ideas and matters of fact", "analytic and synthetic a priori", "primary and secondary qualities", "simple and complex ideas"], "A", "Enquiry IV.", "Hume"],
        ["HARD", "Locke located personal identity in", ["continuity of consciousness (memory)", "sameness of body", "sameness of soul substance", "social roles"], "A", "Essay II.27.", "Locke"],
      ],
    },
    "Kant's metaphysics and epistemology": {
      lesson: [
        { id: "txt", type: "text", heading: "Critique of Pure Reason (1781)", body: "Kant's 'Copernican revolution': objects conform to our cognition rather than cognition to objects. Judgments: analytic (predicate contained in subject) vs synthetic; a priori vs a posteriori. Mathematics and the foundations of natural science contain synthetic a priori judgments, possible because space and time are pure forms of sensibility (Transcendental Aesthetic) and the twelve categories (e.g. causality, substance) are pure concepts of the understanding, justified by the Transcendental Deduction (the unity of apperception, 'I think' accompanies all representations). We know phenomena (appearances), not noumena (things-in-themselves). Transcendental idealism with empirical realism. Traditional metaphysics (soul, world, God) generates paralogisms, antinomies and the ideal of pure reason: speculative metaphysics is rejected as knowledge." },
      ],
      mcqs: [
        ["EASY", "Kant's Critique of Pure Reason was first published in", ["1781", "1641", "1739", "1807"], "A", "Year.", "Kant"],
        ["EASY", "According to Kant, we can know", ["phenomena, not noumena", "noumena directly", "neither", "only God"], "A", "Limits.", "Phenomena"],
        ["MEDIUM", "For Kant, space and time are", ["pure forms of sensibility", "properties of things-in-themselves", "concepts of understanding", "illusions"], "A", "Transcendental Aesthetic.", "Sensibility"],
        ["MEDIUM", "'7 + 5 = 12' is for Kant a", ["synthetic a priori judgment", "analytic a posteriori judgment", "synthetic a posteriori judgment", "tautology"], "A", "Mathematics.", "Judgments"],
        ["HARD", "The Transcendental Deduction aims to justify", ["the application of categories to experience", "God's existence", "the immortality of the soul", "moral duties"], "A", "Objective validity.", "Categories"],
        ["HARD", "Kant's 'Copernican revolution' holds that", ["objects must conform to our cognition", "cognition conforms to objects", "the sun is the centre of knowledge", "reason is passive"], "A", "Preface B.", "Kant"],
      ],
    },
    Hegel: {
      lesson: [
        { id: "txt", type: "text", heading: "Absolute idealism", body: "Hegel (Phenomenology of Spirit 1807, Science of Logic, Encyclopaedia) holds that reality is the self-development of Spirit (Geist) or the Absolute, which comes to know itself through nature, history and human culture. 'The real is rational and the rational is real.' Dialectic: a concept's internal contradictions drive it to a higher unity that preserves and transcends (Aufhebung/sublation) earlier moments (often summarised, not by Hegel, as thesis–antithesis–synthesis). Logic begins with Being, Nothing and their unity Becoming. Spirit develops as subjective, objective (law, morality, ethical life — family, civil society, state) and absolute spirit (art, religion, philosophy). Master–slave dialectic: self-consciousness requires recognition. History is the progress of the consciousness of freedom." },
      ],
      mcqs: [
        ["EASY", "Phenomenology of Spirit was written by", ["Hegel", "Kant", "Fichte", "Schelling"], "A", "1807.", "Hegel"],
        ["EASY", "Hegel's philosophy is called", ["absolute idealism", "subjective idealism", "materialism", "transcendental idealism"], "A", "Label.", "Hegel"],
        ["MEDIUM", "Aufhebung (sublation) means", ["cancelling and preserving at a higher level", "simple negation", "repetition", "denial of history"], "A", "Dialectic.", "Dialectic"],
        ["MEDIUM", "Hegel's Logic begins with Being and Nothing, whose unity is", ["Becoming", "Essence", "Concept", "Spirit"], "A", "Opening triad.", "Logic"],
        ["HARD", "Absolute Spirit for Hegel comprises art, religion and", ["philosophy", "the state", "civil society", "nature"], "A", "Highest stage.", "Spirit"],
        ["HARD", "Hegel's master–slave dialectic concerns", ["the struggle for recognition", "class struggle in economics", "the origin of language", "logical paradoxes"], "A", "Phenomenology.", "Spirit"],
      ],
    },
    "The Gettier problem": {
      lesson: [
        { id: "txt", type: "text", heading: "JTB and Gettier", body: "The traditional analysis (from Plato's Theaetetus) defines knowledge as justified true belief (JTB). Edmund Gettier (1963, 'Is Justified True Belief Knowledge?') gave counterexamples where a person has a justified true belief that is true by luck: Smith justifiably believes 'Jones will get the job and Jones has ten coins in his pocket', infers 'the man who will get the job has ten coins', which is true because Smith himself gets the job and unknowingly has ten coins." },
        { id: "resp", type: "table", caption: "Responses", headers: ["Response", "Idea"], rows: [["No false lemmas", "Justification must not rest on a false belief"], ["Defeasibility", "No true defeater would undermine the justification"], ["Causal theory (Goldman)", "Belief caused appropriately by the fact"], ["Reliabilism", "Belief produced by a reliable process"], ["Sensitivity/tracking (Nozick)", "If p were false, S would not believe p"], ["Virtue epistemology", "True belief because of cognitive virtue"], ["Knowledge-first (Williamson)", "Knowledge is unanalysable"]] },
      ],
      mcqs: [
        ["EASY", "The traditional analysis of knowledge is", ["justified true belief", "true opinion", "certain perception", "useful belief"], "A", "JTB.", "JTB"],
        ["EASY", "Gettier's paper was published in", ["1963", "1903", "1950", "1981"], "A", "Analysis.", "Gettier"],
        ["MEDIUM", "Gettier cases show that justified true belief may be true by", ["luck", "definition", "perception", "testimony only"], "A", "Epistemic luck.", "Gettier"],
        ["MEDIUM", "Nozick's response to Gettier requires that belief", ["track the truth (sensitivity)", "be infallible", "be innate", "be popular"], "A", "Counterfactual.", "Responses"],
        ["HARD", "The 'no false lemmas' response requires that", ["justification not depend on any false belief", "beliefs be certain", "beliefs be caused by God", "there be no evidence"], "A", "Clark.", "Responses"],
        ["HARD", "Timothy Williamson's 'knowledge first' approach holds that knowledge", ["is basic and not analysable into JTB plus conditions", "is just belief", "does not exist", "requires certainty"], "A", "2000.", "Responses"],
      ],
    },
    "Metaethics: realism, cognitivism and intuitionism": {
      lesson: [
        { id: "tab", type: "table", caption: "Positions", headers: ["Position", "Claim"], rows: [["Ethical realism", "There are objective moral facts independent of opinion"], ["Anti-realism", "No mind-independent moral facts (error theory: Mackie; expressivism; constructivism)"], ["Cognitivism", "Moral judgments express beliefs, truth-apt"], ["Non-cognitivism", "Moral judgments express attitudes: emotivism (Ayer, Stevenson: 'boo/hurrah'), prescriptivism (Hare)"], ["Intuitionism", "Moral truths known by intuition; Moore: 'good' is a simple, indefinable, non-natural property; naturalistic fallacy; open question argument; Ross's prima facie duties"], ["Supernaturalism / divine command theory", "Morality grounded in God's will (Euthyphro dilemma)"], ["Subjectivism", "Moral statements report the speaker's feelings"]] },
      ],
      mcqs: [
        ["EASY", "Emotivism is a form of", ["non-cognitivism", "realism", "intuitionism", "utilitarianism"], "A", "Attitudes.", "Non-cognitivism"],
        ["EASY", "The 'naturalistic fallacy' was identified by", ["G. E. Moore", "A. J. Ayer", "R. M. Hare", "J. L. Mackie"], "A", "Principia Ethica.", "Intuitionism"],
        ["MEDIUM", "Moore held that 'good' is", ["simple, indefinable and non-natural", "pleasure", "what God commands", "what society approves"], "A", "1903.", "Intuitionism"],
        ["MEDIUM", "Mackie's error theory says moral judgments", ["aim at objective truth but are all false", "are true", "are commands", "express emotions only"], "A", "Inventing Right and Wrong.", "Anti-realism"],
        ["HARD", "The Euthyphro dilemma challenges", ["divine command theory", "emotivism", "utilitarianism", "virtue ethics"], "A", "Plato.", "Supernaturalism"],
        ["HARD", "Ross's moral theory posits plural", ["prima facie duties known by intuition", "consequences only", "virtues only", "divine commands"], "A", "The Right and the Good.", "Intuitionism"],
      ],
    },
    "Egoism, altruism and relativism": {
      lesson: [
        { id: "txt", type: "text", heading: "Theories", body: "Psychological egoism claims all human action is self-interested (Hobbes); critics (Butler) note that pleasure results from satisfying desires directed at other things. Ethical egoism claims we ought to pursue our own interest. Altruism: acting for others' good, sometimes at one's own cost (Comte coined the term). Universalism: moral principles apply to all rational agents equally. Cultural relativism: moral rightness is relative to a culture's norms; criticised for making reform and cross-cultural criticism impossible and for confusing descriptive diversity with normative relativity. Subjectivism: rightness depends on individual approval." },
      ],
      mcqs: [
        ["EASY", "The view that we ought always to act in our own interest is", ["ethical egoism", "altruism", "utilitarianism", "universalism"], "A", "Normative.", "Egoism"],
        ["EASY", "The term 'altruism' was coined by", ["Auguste Comte", "Thomas Hobbes", "Joseph Butler", "J. S. Mill"], "A", "Positivism.", "Altruism"],
        ["MEDIUM", "Psychological egoism is a", ["descriptive claim about motivation", "normative theory of duty", "theory of virtue", "form of relativism"], "A", "Is, not ought.", "Egoism"],
        ["MEDIUM", "Cultural relativism holds that moral rightness depends on", ["a culture's norms", "universal reason", "divine command", "individual feelings only"], "A", "Definition.", "Relativism"],
        ["HARD", "A standard objection to cultural relativism is that it", ["makes moral reformers wrong by definition", "is too demanding", "relies on God", "ignores consequences"], "A", "Reformer's dilemma.", "Relativism"],
        ["HARD", "Butler's objection to psychological egoism is that", ["pleasure follows from satisfying desires aimed at other objects", "humans have no desires", "egoism is self-contradictory logically", "altruism is impossible"], "A", "Sermons.", "Egoism"],
      ],
    },
    "Virtue ethics and key ethical concepts": {
      lesson: [
        { id: "txt", type: "text", heading: "Concepts and virtue", body: "Key concepts: good (value, intrinsic vs instrumental), right (what one ought to do), justice (giving each their due), duty and obligation. Aristotle's Nicomachean Ethics: the highest good is eudaimonia (flourishing), activity of the soul in accordance with virtue; moral virtue is a mean between excess and deficiency (courage between rashness and cowardice), developed by habit and guided by practical wisdom (phronēsis). Cardinal virtues (Plato): wisdom, courage, temperance, justice. Modern virtue ethics revived by Anscombe ('Modern Moral Philosophy'), MacIntyre (After Virtue), Hursthouse." },
      ],
      mcqs: [
        ["EASY", "Aristotle's term for human flourishing is", ["eudaimonia", "ataraxia", "apatheia", "hedone"], "A", "Nicomachean Ethics.", "Eudaimonism"],
        ["EASY", "The four cardinal virtues are wisdom, courage, temperance and", ["justice", "charity", "hope", "faith"], "A", "Plato.", "Virtues"],
        ["MEDIUM", "For Aristotle, courage is a mean between", ["rashness and cowardice", "pride and humility", "anger and calm", "wealth and poverty"], "A", "Doctrine of the mean.", "Virtue"],
        ["MEDIUM", "Moral virtue for Aristotle is acquired by", ["habit", "birth", "divine grace", "reading"], "A", "Ethos.", "Virtue"],
        ["HARD", "Contemporary virtue ethics was revived by Anscombe's", ["'Modern Moral Philosophy' (1958)", "A Theory of Justice", "Principia Ethica", "Groundwork"], "A", "Paper.", "Revival"],
        ["HARD", "MacIntyre's After Virtue argues that modern morality", ["lost its coherent teleological framework", "is perfectly rational", "should be utilitarian", "is purely legal"], "A", "1981.", "Revival"],
      ],
    },
    "Kant's moral philosophy": {
      lesson: [
        { id: "txt", type: "text", heading: "Duty and the categorical imperative", body: "In the Groundwork (1785) and Critique of Practical Reason, Kant holds that the only thing good without qualification is a good will. An action has moral worth when done from duty, not merely in accordance with duty or from inclination. Maxims are subjective principles of action. Hypothetical imperatives are conditional ('if you want X, do Y'); the categorical imperative is unconditional: (1) Universal law: act only on a maxim you can will as a universal law; (2) Humanity: treat humanity always as an end and never merely as a means; (3) Autonomy/kingdom of ends. Postulates of practical reason: freedom, immortality of the soul and existence of God. 'Ought implies can'." },
      ],
      mcqs: [
        ["EASY", "For Kant, the only thing good without qualification is", ["a good will", "happiness", "pleasure", "wealth"], "A", "Groundwork.", "Good will"],
        ["EASY", "Kant's supreme moral principle is the", ["categorical imperative", "principle of utility", "golden mean", "veil of ignorance"], "A", "Unconditional.", "Categorical imperative"],
        ["MEDIUM", "'Treat humanity never merely as a means' is the", ["formula of humanity", "formula of universal law", "hypothetical imperative", "principle of utility"], "A", "Second formulation.", "Categorical imperative"],
        ["MEDIUM", "Kant's postulates of practical reason are freedom, immortality and", ["God", "happiness", "society", "nature"], "A", "Critique of Practical Reason.", "Postulates"],
        ["HARD", "A shopkeeper giving correct change only to protect his reputation acts", ["in accordance with duty but not from duty", "from duty", "against duty", "from love"], "A", "Groundwork example.", "Duty"],
        ["HARD", "'If you want to be healthy, exercise' is a", ["hypothetical imperative", "categorical imperative", "maxim of universal law", "postulate"], "A", "Conditional.", "Imperatives"],
      ],
    },
    Utilitarianism: {
      lesson: [
        { id: "txt", type: "text", heading: "Principle of utility", body: "Utilitarianism holds that the right action produces the greatest happiness for the greatest number. Bentham: quantitative hedonism; hedonic calculus (intensity, duration, certainty, propinquity, fecundity, purity, extent); four sanctions (physical, political, moral, religious). J. S. Mill: qualitative hedonism ('better to be Socrates dissatisfied than a fool satisfied'); proof of utility (desired implies desirable, criticised as a fallacy); internal sanction of conscience. Sidgwick (Methods of Ethics): reconciling egoism and utilitarianism. Act versus rule utilitarianism; preference utilitarianism (Hare, Singer). Objections: justice and rights violations, demandingness, measurement of utility." },
      ],
      mcqs: [
        ["EASY", "The hedonic calculus was proposed by", ["Jeremy Bentham", "J. S. Mill", "Henry Sidgwick", "Immanuel Kant"], "A", "1789.", "Bentham"],
        ["EASY", "Utilitarianism judges actions by their", ["consequences for overall happiness", "conformity to duty", "the agent's virtue", "divine command"], "A", "Consequentialism.", "Utility"],
        ["MEDIUM", "Mill's view that some pleasures are higher than others is", ["qualitative hedonism", "quantitative hedonism", "egoism", "deontology"], "A", "Utilitarianism ch. 2.", "Mill"],
        ["MEDIUM", "The view that we should follow rules whose general adoption maximises utility is", ["rule utilitarianism", "act utilitarianism", "ethical egoism", "Kantianism"], "A", "Variant.", "Variants"],
        ["HARD", "For Mill, the ultimate internal sanction of morality is", ["conscience", "law", "religion", "public opinion"], "A", "Chapter 3.", "Sanction"],
        ["HARD", "The Methods of Ethics, which weighs egoism and utilitarianism, was written by", ["Henry Sidgwick", "G. E. Moore", "Jeremy Bentham", "R. M. Hare"], "A", "1874.", "Sidgwick"],
      ],
    },
    "Care ethics and theories of punishment": {
      lesson: [
        { id: "care", type: "text", heading: "Care ethics", body: "Care ethics (Carol Gilligan's In a Different Voice, 1982; Nel Noddings; Joan Tronto; Virginia Held) emphasises relationships, responsiveness, empathy and responsibility over abstract impartial rules, challenging Kohlberg's justice-centred stages. It values dependency and caring labour and has been extended to politics and global ethics." },
        { id: "pun", type: "table", caption: "Theories of punishment", headers: ["Theory", "Justification"], rows: [["Retributive", "Punishment is deserved for wrongdoing, proportionate (Kant, Hegel)"], ["Deterrent", "Prevent future crime by the offender (specific) and others (general) — utilitarian (Bentham)"], ["Reformative/rehabilitative", "Reform the offender (Gandhian emphasis)"], ["Preventive/incapacitation", "Protect society by removing capacity to offend"], ["Restorative justice", "Repair harm through reconciliation between offender, victim and community"]] },
      ],
      mcqs: [
        ["EASY", "In a Different Voice was written by", ["Carol Gilligan", "Nel Noddings", "Virginia Held", "Martha Nussbaum"], "A", "1982.", "Care ethics"],
        ["EASY", "The retributive theory justifies punishment by", ["desert for wrongdoing", "future deterrence", "reforming the offender", "public entertainment"], "A", "Backward-looking.", "Punishment"],
        ["MEDIUM", "Care ethics emphasises", ["relationships and responsiveness", "impartial rules only", "consequences only", "divine commands"], "A", "Theory.", "Care ethics"],
        ["MEDIUM", "The deterrent theory is primarily", ["utilitarian and forward-looking", "retributive", "religious", "virtue-based"], "A", "Bentham.", "Punishment"],
        ["HARD", "Gilligan's care ethics challenged the moral development theory of", ["Lawrence Kohlberg", "Jean Piaget", "Erik Erikson", "B. F. Skinner"], "A", "Justice orientation.", "Care ethics"],
        ["HARD", "Restorative justice aims at", ["repairing harm through reconciliation", "maximum suffering", "permanent incapacitation", "deterrence only"], "A", "Victim–offender.", "Punishment"],
      ],
    },
    "Professional ethics and corporate social responsibility": {
      lesson: [
        { id: "txt", type: "text", heading: "Professional and business ethics", body: "Professions (medicine, law, engineering) have codes of ethics: competence, honesty, confidentiality, avoiding conflicts of interest, duty to the public, whistle-blowing in cases of serious harm. Corporate governance concerns accountability of management to shareholders and stakeholders: board independence, transparency, audit. Shareholder theory (Friedman: the social responsibility of business is to increase profits) versus stakeholder theory (Freeman). Corporate social responsibility (Carroll's pyramid: economic, legal, ethical, philanthropic responsibilities). In India, Companies Act 2013 Section 135 mandates CSR spending of 2% of average net profits for qualifying companies." },
      ],
      mcqs: [
        ["EASY", "Disclosing serious wrongdoing in an organisation to the public or authorities is", ["whistle-blowing", "insider trading", "lobbying", "auditing"], "A", "Definition.", "Professional ethics"],
        ["EASY", "Stakeholder theory is associated with", ["R. Edward Freeman", "Milton Friedman", "Adam Smith", "Archie Carroll"], "A", "1984.", "CSR"],
        ["MEDIUM", "Friedman argued the social responsibility of business is to", ["increase its profits within the rules", "maximise charity", "serve government", "avoid profit"], "A", "1970 essay.", "CSR"],
        ["MEDIUM", "Carroll's pyramid places at the top", ["philanthropic responsibilities", "economic responsibilities", "legal responsibilities", "ethical responsibilities"], "A", "Pyramid.", "CSR"],
        ["HARD", "Under India's Companies Act 2013, qualifying companies must spend on CSR", ["2% of average net profits", "10% of turnover", "1% of revenue", "5% of assets"], "A", "Section 135.", "CSR"],
        ["HARD", "A conflict of interest arises when", ["personal interests could compromise professional judgement", "two professionals disagree", "a client is unhappy", "law is unclear"], "A", "Definition.", "Professional ethics"],
      ],
    },
    "Environmental ethics": {
      lesson: [
        { id: "tab", type: "table", caption: "Positions", headers: ["Position", "Thinker / idea"], rows: [["Anthropocentrism", "Nature as means for human ends"], ["Land ethic", "Aldo Leopold: 'A thing is right when it tends to preserve the integrity, stability and beauty of the biotic community'"], ["Deep ecology", "Arne Naess: intrinsic value of all life, self-realisation, critique of shallow ecology"], ["Animal liberation", "Peter Singer: equal consideration of interests; speciesism"], ["Animal rights", "Tom Regan: animals as subjects-of-a-life with inherent value"], ["Biocentrism", "Paul Taylor: respect for nature"], ["Ecofeminism", "Links domination of women and nature (Vandana Shiva)"]] },
      ],
      mcqs: [
        ["EASY", "The 'land ethic' was proposed by", ["Aldo Leopold", "Arne Naess", "Peter Singer", "Rachel Carson"], "A", "A Sand County Almanac.", "Land ethic"],
        ["EASY", "Deep ecology was founded by", ["Arne Naess", "Aldo Leopold", "Tom Regan", "Paul Taylor"], "A", "1973.", "Deep ecology"],
        ["MEDIUM", "Peter Singer's Animal Liberation criticises", ["speciesism", "biocentrism", "deep ecology", "the land ethic"], "A", "1975.", "Animal ethics"],
        ["MEDIUM", "Treating nature only as a means for human ends is", ["anthropocentrism", "biocentrism", "ecocentrism", "deep ecology"], "A", "Human-centred.", "Positions"],
        ["HARD", "Tom Regan grounds animal rights in animals being", ["subjects-of-a-life", "useful to humans", "capable of reason", "members of moral community by contract"], "A", "The Case for Animal Rights.", "Animal ethics"],
        ["HARD", "Singer's principle for animals is", ["equal consideration of interests", "categorical imperative", "veil of ignorance", "land ethic"], "A", "Utilitarian.", "Animal ethics"],
      ],
    },
    Bioethics: {
      lesson: [
        { id: "txt", type: "text", heading: "Principles and issues", body: "Beauchamp and Childress's four principles: autonomy (respect for self-determination; informed consent), beneficence (promote the patient's good), non-maleficence (do no harm) and justice (fair distribution of benefits and burdens). Doctor–patient relationship models: paternalistic, informative, interpretive, deliberative (Emanuel and Emanuel); confidentiality and truth-telling. Euthanasia: active vs passive, voluntary vs non-voluntary vs involuntary; doctrine of double effect; in India, the Supreme Court permitted passive euthanasia with advance directives (Common Cause v. Union of India, 2018; Aruna Shanbaug case 2011). Other issues: abortion, organ transplantation, cloning, gene editing, research ethics." },
      ],
      mcqs: [
        ["EASY", "The four principles of bioethics are autonomy, beneficence, non-maleficence and", ["justice", "utility", "loyalty", "piety"], "A", "Beauchamp and Childress.", "Principles"],
        ["EASY", "Informed consent expresses respect for", ["autonomy", "beneficence", "justice only", "paternalism"], "A", "Self-determination.", "Principles"],
        ["MEDIUM", "Withdrawing life support at the patient's request is generally classed as", ["passive euthanasia", "active euthanasia", "involuntary euthanasia", "murder in all jurisdictions"], "A", "Omission.", "Euthanasia"],
        ["MEDIUM", "The doctor deciding for the patient's good without consent reflects", ["paternalism", "autonomy", "justice", "confidentiality"], "A", "Model.", "Doctor–patient"],
        ["HARD", "The Indian Supreme Court recognised advance directives for passive euthanasia in", ["Common Cause v. Union of India (2018)", "Kesavananda Bharati (1973)", "Maneka Gandhi (1978)", "Puttaswamy (2017)"], "A", "Living wills.", "Euthanasia"],
        ["HARD", "The doctrine of double effect distinguishes", ["intended harm from foreseen side-effects", "active and passive voice", "two doctors' opinions", "body and mind"], "A", "Aquinas origin.", "Euthanasia"],
      ],
    },
    "Plato and Aristotle on justice and the state": {
      lesson: [
        { id: "pl", type: "text", heading: "Plato", body: "In the Republic, justice in the state is each class doing its own work: rulers (guardians, reason, wisdom), auxiliaries (spirit, courage) and producers (appetite, temperance). Justice in the soul mirrors this: reason ruling spirit and appetite. Philosopher-kings should rule; guardians live communally (no private property or family). Critique of democracy as rule of opinion." },
        { id: "ar", type: "text", heading: "Aristotle", body: "In the Politics, 'man is by nature a political animal' (political naturalism): the polis exists by nature, prior to the individual, for the sake of the good life. State defined as an association of citizens; citizenship is participation in judging and ruling. Six constitutions: monarchy, aristocracy, polity (good) and tyranny, oligarchy, democracy (deviant). Justice: distributive (proportional to merit) and corrective (rectificatory)." },
      ],
      mcqs: [
        ["EASY", "Plato held that the ideal state should be ruled by", ["philosopher-kings", "the majority", "the wealthy", "priests"], "A", "Republic.", "Plato"],
        ["EASY", "'Man is by nature a political animal' was said by", ["Aristotle", "Plato", "Hobbes", "Rousseau"], "A", "Politics I.", "Aristotle"],
        ["MEDIUM", "For Plato, justice in the state means", ["each class performing its own function", "equal shares for all", "rule of law only", "majority rule"], "A", "Harmony.", "Plato"],
        ["MEDIUM", "Aristotle's distributive justice distributes goods", ["in proportion to merit", "equally to all", "by lot", "by force"], "A", "Nicomachean V.", "Aristotle"],
        ["HARD", "Aristotle's good form of rule by the many is", ["polity", "democracy", "aristocracy", "oligarchy"], "A", "Correct constitution.", "Aristotle"],
        ["HARD", "In Plato's soul, spirit (thumos) corresponds in the state to the", ["auxiliaries", "rulers", "producers", "slaves"], "A", "Analogy.", "Plato"],
      ],
    },
    "Social contract theory: Hobbes, Locke and Rousseau": {
      lesson: [
        { id: "tab", type: "table", caption: "Contract theorists", headers: ["Thinker", "State of nature", "Contract and state"], rows: [["Hobbes (Leviathan, 1651)", "War of all against all; life 'solitary, poor, nasty, brutish and short'", "Individuals surrender rights to an absolute sovereign for security"], ["Locke (Two Treatises, 1689)", "Governed by natural law; natural rights to life, liberty, property", "Limited government by consent to protect rights; right of revolution; classical liberalism"], ["Rousseau (Social Contract, 1762)", "Free, good 'noble savage' corrupted by society and property", "Each submits to the general will; popular sovereignty; 'forced to be free'"]] },
      ],
      mcqs: [
        ["EASY", "Leviathan was written by", ["Thomas Hobbes", "John Locke", "Jean-Jacques Rousseau", "John Rawls"], "A", "1651.", "Hobbes"],
        ["EASY", "Locke's natural rights include life, liberty and", ["property", "happiness", "equality of outcome", "security only"], "A", "Two Treatises.", "Locke"],
        ["MEDIUM", "Rousseau's concept for the collective interest of the people is the", ["general will", "will of all", "sovereign's will", "natural law"], "A", "Social Contract.", "Rousseau"],
        ["MEDIUM", "Hobbes's sovereign is", ["absolute", "limited by rights", "elected annually", "a council of philosophers"], "A", "Security.", "Hobbes"],
        ["HARD", "Locke justified a right of revolution when government", ["violates natural rights and trust", "raises taxes", "changes rulers", "loses a war"], "A", "Second Treatise.", "Locke"],
        ["HARD", "Rousseau distinguished the general will from the", ["will of all (sum of private interests)", "sovereign", "natural law", "state of nature"], "A", "Book II.", "Rousseau"],
      ],
    },
    "Marx: dialectical materialism and alienation": {
      lesson: [
        { id: "txt", type: "text", heading: "Marx's philosophy", body: "Marx inverted Hegel's idealist dialectic into materialism: material, economic conditions drive history (historical materialism). The economic base (forces and relations of production) shapes the superstructure (law, politics, ideology). History is the history of class struggle; modes of production succeed one another through contradictions. In the Economic and Philosophical Manuscripts (1844), workers under capitalism are alienated from the product, the activity of labour, their species-being and other people. Capital: labour theory of value, surplus value, commodity fetishism. Critique of capitalism leads to revolution, socialism and a classless communist society ('from each according to his ability, to each according to his needs')." },
      ],
      mcqs: [
        ["EASY", "Marx's view that economic conditions drive history is", ["historical materialism", "absolute idealism", "utilitarianism", "existentialism"], "A", "Doctrine.", "Materialism"],
        ["EASY", "Marx said history is the history of", ["class struggle", "great men", "ideas", "religions"], "A", "Manifesto.", "Class"],
        ["MEDIUM", "Alienation of labour is discussed in the", ["Economic and Philosophical Manuscripts of 1844", "Leviathan", "Phenomenology of Spirit", "Wealth of Nations"], "A", "Early Marx.", "Alienation"],
        ["MEDIUM", "Marx's materialism inverted the dialectic of", ["Hegel", "Kant", "Plato", "Hume"], "A", "Standing on its feet.", "Materialism"],
        ["HARD", "Workers are alienated from their 'species-being', meaning their", ["essential human creative nature", "biological species", "nation", "religion"], "A", "Gattungswesen.", "Alienation"],
        ["HARD", "Commodity fetishism refers to", ["social relations appearing as relations between things", "love of luxury goods", "religious worship", "barter"], "A", "Capital I.", "Capital"],
      ],
    },
    "Rawls and Nozick": {
      lesson: [
        { id: "ra", type: "text", heading: "Rawls", body: "A Theory of Justice (1971): justice as fairness. Principles are chosen in the original position behind a veil of ignorance (not knowing one's class, talents or conception of the good). Two principles: (1) equal basic liberties for all; (2) social and economic inequalities must be attached to offices open to all under fair equality of opportunity and be to the greatest benefit of the least advantaged (difference principle). Lexical priority of liberty. Reflective equilibrium as method." },
        { id: "no", type: "text", heading: "Nozick", body: "Anarchy, State, and Utopia (1974): libertarianism; entitlement theory — holdings are just if acquired justly, transferred justly, or rectified; patterned and end-state theories (like Rawls) violate liberty (Wilt Chamberlain example); taxation of earnings is 'on a par with forced labour'; only a minimal state (night-watchman) is justified; self-ownership." },
      ],
      mcqs: [
        ["EASY", "The 'veil of ignorance' is a device of", ["John Rawls", "Robert Nozick", "Thomas Hobbes", "J. S. Mill"], "A", "Original position.", "Rawls"],
        ["EASY", "Robert Nozick defended a", ["minimal state", "welfare state", "socialist state", "theocracy"], "A", "Libertarianism.", "Nozick"],
        ["MEDIUM", "Rawls's difference principle permits inequalities only if they", ["benefit the least advantaged", "reward merit", "maximise total utility", "are voluntary"], "A", "Second principle.", "Rawls"],
        ["MEDIUM", "Nozick's theory of justice in holdings is the", ["entitlement theory", "difference principle", "capability approach", "general will"], "A", "Historical principle.", "Nozick"],
        ["HARD", "Nozick's Wilt Chamberlain example shows that", ["liberty upsets patterned distributions", "equality is natural", "markets are unjust", "taxation is necessary"], "A", "Argument.", "Nozick"],
        ["HARD", "In Rawls, the first principle (equal basic liberties) has", ["lexical priority over the second", "lower priority", "no priority", "equal weight with efficiency"], "A", "Serial order.", "Rawls"],
      ],
    },
    "Feminist political theory": {
      lesson: [
        { id: "txt", type: "text", heading: "Key thinkers", body: "Simone de Beauvoir (The Second Sex, 1949): woman constructed as the Other; 'one is not born, but rather becomes, a woman'; existentialist analysis of oppression and freedom. Judith Butler (Gender Trouble, 1990): gender is performative, constituted through repeated acts; critique of the sex/gender distinction and of a stable category 'women'. Other strands: liberal feminism (equal rights: Wollstonecraft, Mill's The Subjection of Women), radical feminism (patriarchy; 'the personal is political'), socialist/Marxist feminism, care-based and intersectional feminism, critiques of the public/private divide (Carole Pateman's The Sexual Contract) and Okin's critique of Rawls's family." },
      ],
      mcqs: [
        ["EASY", "'One is not born, but rather becomes, a woman' was written by", ["Simone de Beauvoir", "Judith Butler", "Mary Wollstonecraft", "bell hooks"], "A", "The Second Sex.", "Beauvoir"],
        ["EASY", "Gender Trouble was written by", ["Judith Butler", "Carole Pateman", "Susan Okin", "Iris Young"], "A", "1990.", "Butler"],
        ["MEDIUM", "Butler's key claim is that gender is", ["performative", "biologically determined", "fixed at birth", "irrelevant"], "A", "Repeated acts.", "Butler"],
        ["MEDIUM", "'The personal is political' is a slogan of", ["second-wave radical feminism", "classical liberalism", "utilitarianism", "Hegelianism"], "A", "1960s–70s.", "Strands"],
        ["HARD", "Carole Pateman's The Sexual Contract argues that the social contract", ["presupposes a prior sexual contract subordinating women", "is gender-neutral", "is unnecessary", "is Rawlsian"], "A", "1988.", "Critiques"],
        ["HARD", "The Subjection of Women (1869) was written by", ["J. S. Mill", "Mary Wollstonecraft", "Harriet Taylor alone", "Rousseau"], "A", "Liberal feminism.", "Strands"],
      ],
    },
    "Multiculturalism, civic virtue and the capability approach": {
      lesson: [
        { id: "mc", type: "text", heading: "Multiculturalism", body: "Charles Taylor's 'The Politics of Recognition' (1992): identity is formed dialogically; misrecognition can harm; liberal neutrality may need to accommodate the survival of cultures (Quebec). Kymlicka defends minority group-differentiated rights within liberalism." },
        { id: "cv", type: "text", heading: "Civic virtue and capabilities", body: "Civic virtue (civic republicanism: Aristotle, Machiavelli, Rousseau; Sandel, Pettit's freedom as non-domination) stresses citizens' active participation and commitment to the common good. The capability approach (Amartya Sen; Martha Nussbaum's list of ten central capabilities) assesses justice and well-being by people's real freedoms (capabilities) to achieve valued functionings, rather than resources or utility." },
      ],
      mcqs: [
        ["EASY", "'The Politics of Recognition' was written by", ["Charles Taylor", "Will Kymlicka", "Michael Sandel", "Amartya Sen"], "A", "1992.", "Multiculturalism"],
        ["EASY", "The capability approach was developed by", ["Amartya Sen and Martha Nussbaum", "Rawls and Nozick", "Hobbes and Locke", "Marx and Engels"], "A", "Founders.", "Capability"],
        ["MEDIUM", "The capability approach evaluates well-being by", ["real freedoms to achieve valued functionings", "income only", "utility only", "primary goods only"], "A", "Theory.", "Capability"],
        ["MEDIUM", "Civic republicanism emphasises", ["active participation and the common good", "private life only", "market freedom", "absolute monarchy"], "A", "Tradition.", "Civic virtue"],
        ["HARD", "Philip Pettit's republican conception of freedom is", ["non-domination", "non-interference", "self-realisation", "positive liberty as rule of reason"], "A", "Republicanism.", "Civic virtue"],
        ["HARD", "Nussbaum's version of the capability approach specifies", ["a list of ten central capabilities", "no list at all", "a single capability", "income thresholds"], "A", "Women and Human Development.", "Capability"],
      ],
    },
    "Propositions, truth and validity, and the categorical syllogism": {
      lesson: [
        { id: "txt", type: "text", heading: "Basics", body: "Propositions are true or false; arguments are valid or invalid. A deductive argument is valid if the conclusion must be true when the premises are true; sound if valid with true premises. Categorical propositions: A (All S are P, universal affirmative), E (No S are P), I (Some S are P), O (Some S are not P). A categorical syllogism has three terms (major, minor, middle) in three propositions; mood (e.g. AAA) and figure (position of middle term; four figures). Rules: middle term distributed at least once; no illicit major/minor; no two negative premises; a negative premise requires a negative conclusion. Barbara (AAA-1) is valid." },
        { id: "ex", type: "example", title: "Checking a syllogism", question: "All dogs are animals; all cats are animals; so all cats are dogs.", steps: ["Middle term 'animals' is undistributed in both premises"], answer: "Invalid: fallacy of undistributed middle" },
      ],
      mcqs: [
        ["EASY", "An argument is valid if", ["the conclusion must be true when the premises are true", "all premises are true", "the conclusion is true", "it is persuasive"], "A", "Definition.", "Validity"],
        ["EASY", "'No S are P' is an", ["E proposition", "A proposition", "I proposition", "O proposition"], "A", "Universal negative.", "Propositions"],
        ["MEDIUM", "A valid argument with true premises is", ["sound", "cogent only", "strong", "fallacious"], "A", "Soundness.", "Validity"],
        ["MEDIUM", "'All dogs are animals; all cats are animals; so all cats are dogs' commits", ["undistributed middle", "illicit major", "two negative premises", "existential fallacy"], "A", "Rule.", "Syllogism"],
        ["HARD", "The syllogism Barbara has mood and figure", ["AAA-1", "EAE-2", "AII-3", "EIO-4"], "A", "Mnemonic.", "Syllogism"],
        ["HARD", "In 'Some S are not P' (O), the term distributed is", ["P only", "S only", "both S and P", "neither"], "A", "Distribution.", "Propositions"],
      ],
    },
    "Square of opposition and laws of thought": {
      lesson: [
        { id: "sq", type: "table", caption: "Traditional square of opposition", headers: ["Relation", "Between", "Rule"], rows: [["Contradictories", "A–O, E–I", "Exactly one is true"], ["Contraries", "A–E", "Cannot both be true; may both be false"], ["Subcontraries", "I–O", "Cannot both be false; may both be true"], ["Subalternation", "A→I, E→O", "Truth flows down; falsity flows up"]] },
        { id: "law", type: "text", heading: "Laws of thought", body: "Law of identity (A is A), law of non-contradiction (not both p and ¬p) and law of excluded middle (p or ¬p). Immediate inferences: conversion, obversion, contraposition. Boolean (modern) interpretation drops existential import for universals, so only contradictories survive on the modern square." },
      ],
      mcqs: [
        ["EASY", "A and O propositions are", ["contradictories", "contraries", "subcontraries", "subalterns"], "A", "Square.", "Square"],
        ["EASY", "'p or not-p' expresses the law of", ["excluded middle", "identity", "non-contradiction", "sufficient reason"], "A", "Laws of thought.", "Laws"],
        ["MEDIUM", "If 'All S are P' is true, then 'Some S are P' is", ["true (traditional square)", "false", "undetermined", "contradictory"], "A", "Subalternation.", "Square"],
        ["MEDIUM", "Contraries are A and E propositions, which", ["cannot both be true", "cannot both be false", "always have opposite truth values", "are equivalent"], "A", "Rule.", "Square"],
        ["HARD", "On the modern Boolean square, the only relation that survives is", ["contradiction", "contrariety", "subalternation", "subcontrariety"], "A", "No existential import.", "Square"],
        ["HARD", "The obverse of 'All S are P' is", ["No S are non-P", "All P are S", "Some S are P", "No P are S"], "A", "Obversion.", "Immediate inference"],
      ],
    },
    "Propositional logic and truth tables": {
      lesson: [
        { id: "txt", type: "text", heading: "Truth-functional logic", body: "Symbolic logic uses variables (p, q) and connectives: ~ (not), · or ∧ (and), ∨ (inclusive or), ⊃ or → (if-then), ≡ (iff). A truth function's value depends only on its components' truth values. A truth table lists all 2ⁿ combinations: an argument is valid if no row makes all premises true and the conclusion false. Tautologies are true in every row, contradictions false in every row, contingencies mixed. Material implication p ⊃ q is false only when p is true and q false. Shorter truth-table (reductio) method checks validity by assuming the conclusion false." },
        { id: "ex", type: "example", title: "Affirming the consequent", question: "p ⊃ q; q; therefore p.", steps: ["Row p = F, q = T: premises true, conclusion false"], answer: "Invalid" },
      ],
      mcqs: [
        ["EASY", "A truth table for 3 variables has", ["8 rows", "6 rows", "3 rows", "9 rows"], "A", "2³.", "Truth tables"],
        ["EASY", "p ⊃ q is false only when", ["p is true and q is false", "p is false", "both are false", "both are true"], "A", "Material conditional.", "Connectives"],
        ["MEDIUM", "A statement true in every row of its truth table is a", ["tautology", "contradiction", "contingency", "conditional"], "A", "Definition.", "Truth tables"],
        ["MEDIUM", "'p ⊃ q; q; therefore p' is", ["invalid (affirming the consequent)", "valid modus ponens", "valid modus tollens", "a tautology"], "A", "Fallacy.", "Validity"],
        ["HARD", "Modus tollens has the form", ["p ⊃ q; ~q; therefore ~p", "p ⊃ q; p; therefore q", "p ∨ q; ~p; therefore q", "p ⊃ q; q; therefore p"], "A", "Rule.", "Validity"],
        ["HARD", "~(p · q) is equivalent to", ["~p ∨ ~q", "~p · ~q", "p ∨ q", "p ⊃ q"], "A", "De Morgan.", "Equivalences"],
      ],
    },
    "Quantification and rules of inference": {
      lesson: [
        { id: "txt", type: "text", heading: "Natural deduction", body: "Rules of inference: modus ponens, modus tollens, hypothetical syllogism, disjunctive syllogism, constructive dilemma, simplification, conjunction, addition; replacement rules (De Morgan, commutation, double negation, transposition, material implication, exportation). Quantification theory: (x)(Fx ⊃ Gx) for 'All F are G'; (∃x)(Fx · Gx) for 'Some F are G'. Quantifier rules: universal instantiation (UI), universal generalisation (UG, with restrictions), existential instantiation (EI, using a new constant), existential generalisation (EG). Quantifier negation: ~(x)Fx ≡ (∃x)~Fx." },
      ],
      mcqs: [
        ["EASY", "'p ⊃ q; p; therefore q' is", ["modus ponens", "modus tollens", "disjunctive syllogism", "addition"], "A", "Rule.", "Rules"],
        ["EASY", "'All F are G' is symbolised as", ["(x)(Fx ⊃ Gx)", "(∃x)(Fx · Gx)", "(x)(Fx · Gx)", "(∃x)(Fx ⊃ Gx)"], "A", "Universal conditional.", "Quantification"],
        ["MEDIUM", "'p ∨ q; ~p; therefore q' is", ["disjunctive syllogism", "hypothetical syllogism", "constructive dilemma", "simplification"], "A", "Rule.", "Rules"],
        ["MEDIUM", "~(x)Fx is equivalent to", ["(∃x)~Fx", "(x)~Fx", "~(∃x)Fx", "(∃x)Fx"], "A", "Quantifier negation.", "Quantification"],
        ["HARD", "Existential instantiation requires", ["a new constant not previously used", "any constant", "a variable only", "no restriction"], "A", "Restriction.", "Quantifier rules"],
        ["HARD", "From p, inferring p ∨ q is the rule of", ["addition", "simplification", "conjunction", "exportation"], "A", "Rule.", "Rules"],
      ],
    },
    "Deduction, induction and Mill's methods": {
      lesson: [
        { id: "txt", type: "text", heading: "Deduction and induction", body: "Deductive arguments claim that the conclusion follows necessarily; they are valid or invalid, and conclusions contain nothing beyond the premises. Inductive arguments claim probable support; they are strong or weak and ampliative (generalisation, analogy, causal inference). The problem of induction (Hume) concerns their justification. Causality: Mill's methods (A System of Logic, 1843) identify causes: agreement (common circumstance), difference (the circumstance present only when the effect occurs), joint method, residues (subtract known causes), concomitant variation (variations co-vary)." },
        { id: "ex", type: "example", title: "Method of difference", question: "Two identical plots; only one gets fertiliser and only it yields more.", steps: ["Single differing circumstance"], answer: "Fertiliser is the cause (method of difference)" },
      ],
      mcqs: [
        ["EASY", "Inductive arguments are evaluated as", ["strong or weak", "valid or invalid", "true or false only", "sound or unsound"], "A", "Probability.", "Induction"],
        ["EASY", "Mill's methods were presented in", ["A System of Logic", "Utilitarianism", "On Liberty", "Principia Mathematica"], "A", "1843.", "Mill"],
        ["MEDIUM", "Identifying the one circumstance present only when the effect occurs is the method of", ["difference", "agreement", "residues", "concomitant variation"], "A", "Mill.", "Mill"],
        ["MEDIUM", "Deductive arguments, unlike inductive ones, are", ["non-ampliative", "probable only", "always about causes", "based on analogy"], "A", "Contain no new info.", "Deduction"],
        ["HARD", "Showing that crop yield varies with the amount of rainfall uses the method of", ["concomitant variation", "residues", "agreement", "difference"], "A", "Covariation.", "Mill"],
        ["HARD", "Subtracting the effects of known causes to find the cause of the remainder is the method of", ["residues", "agreement", "difference", "joint method"], "A", "Neptune discovery.", "Mill"],
      ],
    },
  },
};
