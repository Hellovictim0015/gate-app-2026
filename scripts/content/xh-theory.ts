// XH · Critical Theories and Intellectual Traditions, and Language and Linguistics (Fundamental Concepts) topics: lessons
// and practice MCQs (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const XH_THEORY: Record<string, Record<string, TopicContent>> = {
  "Critical Theories and Intellectual Traditions": {
    "Classical and humanist criticism: Plato to Arnold": {
      lesson: [
        { id: "tab", type: "table", caption: "Landmarks", headers: ["Critic", "Key idea"], rows: [["Plato", "Art is imitation of an imitation, twice removed from the Forms; poets banished from the ideal Republic"], ["Aristotle (Poetics)", "Mimesis as natural and instructive; plot as soul of tragedy; catharsis; unity of action"], ["Horace (Ars Poetica)", "Poetry should delight and instruct (dulce et utile); decorum"], ["Longinus (On the Sublime)", "Five sources of sublimity; great thoughts and strong emotion"], ["Sidney", "Poet as maker; poetry superior to history and philosophy"], ["Dryden, Pope, Johnson", "Neoclassical judgement, nature and rules; Johnson's Preface to Shakespeare"], ["Wordsworth, Coleridge", "Romantic expressive theory; imagination"], ["Arnold", "Poetry as 'criticism of life'; touchstone method; disinterestedness; 'the best that has been thought and said'"]] },
      ],
      mcqs: [
        ["EASY", "Aristotle called plot the", ["soul of tragedy", "least important element", "spectacle", "chorus"], "A", "Poetics.", "Aristotle"],
        ["EASY", "Plato considered art to be", ["an imitation twice removed from reality", "the highest truth", "divine revelation", "pure form"], "A", "Republic X.", "Plato"],
        ["MEDIUM", "Horace held that poetry should", ["delight and instruct", "only delight", "only instruct", "shock"], "A", "Ars Poetica.", "Horace"],
        ["MEDIUM", "Arnold's 'touchstone' method compares poetry with", ["short passages from great masters", "rules of metre", "biographies", "prose"], "A", "The Study of Poetry.", "Arnold"],
        ["HARD", "On the Sublime is attributed to", ["Longinus", "Quintilian", "Horace", "Plotinus"], "A", "Treatise.", "Longinus"],
        ["HARD", "Arnold defined poetry as", ["a criticism of life", "the spontaneous overflow of feeling", "emotion recollected in tranquillity", "the best words in the best order"], "A", "Phrase.", "Arnold"],
      ],
    },
    "New Criticism and formalism": {
      lesson: [
        { id: "txt", type: "text", heading: "Russian formalism", body: "Shklovsky's 'Art as Technique': art defamiliarises (ostranenie) the habitual; literariness lies in devices; fabula versus syuzhet; Jakobson's poetic function; Propp's morphology of the folktale (31 functions)." },
        { id: "nc", type: "text", heading: "New Criticism", body: "Anglo-American critics (I. A. Richards, Empson, Brooks, Ransom, Tate, Wimsatt and Beardsley) treated the poem as an autonomous verbal artefact read closely for tension, irony, paradox and ambiguity. They rejected the intentional fallacy (judging by the author's intention) and the affective fallacy (judging by the reader's emotion), and the 'heresy of paraphrase' (Brooks). Richards's Practical Criticism and Empson's Seven Types of Ambiguity shaped close reading." },
      ],
      mcqs: [
        ["EASY", "Defamiliarisation is a concept of", ["Russian formalism", "New Historicism", "Marxism", "psychoanalysis"], "A", "Shklovsky.", "Formalism"],
        ["EASY", "New Criticism emphasises", ["close reading of the text itself", "author biography", "historical context", "reader response"], "A", "Autonomy.", "New Criticism"],
        ["MEDIUM", "The 'intentional fallacy' was formulated by", ["Wimsatt and Beardsley", "Brooks and Warren", "Richards and Ogden", "Shklovsky and Jakobson"], "A", "1946.", "New Criticism"],
        ["MEDIUM", "Seven Types of Ambiguity was written by", ["William Empson", "I. A. Richards", "Cleanth Brooks", "F. R. Leavis"], "A", "1930.", "New Criticism"],
        ["HARD", "Cleanth Brooks's 'heresy of paraphrase' argues that", ["a poem's meaning cannot be reduced to a prose statement", "poems should be summarised", "intention matters most", "rhyme is unnecessary"], "A", "The Well Wrought Urn.", "New Criticism"],
        ["HARD", "Propp's Morphology of the Folktale identified", ["31 narrative functions", "seven types of ambiguity", "four master tropes", "five sources of sublimity"], "A", "1928.", "Formalism"],
      ],
    },
    "Structuralism and semiotics": {
      lesson: [
        { id: "txt", type: "text", heading: "Foundations", body: "Saussure: the linguistic sign is an arbitrary union of signifier and signified; meaning arises from differences within a system (langue) rather than individual utterances (parole); synchronic versus diachronic study; syntagmatic and paradigmatic relations. Peirce's semiotics classifies signs as icon, index and symbol." },
        { id: "lit", type: "text", heading: "Structuralist criticism", body: "Lévi-Strauss analysed myths through binary oppositions (mythemes). Barthes's Mythologies decoded cultural myths (connotation, second-order signification). Narratology: Genette (order, duration, frequency, mood, voice; focalisation), Todorov, Greimas (actantial model). Culler's structuralist poetics studies literary competence. Structuralism sought the underlying systems that make meaning possible." },
      ],
      mcqs: [
        ["EASY", "Saussure divided the sign into", ["signifier and signified", "icon and index", "langue and parole", "form and content"], "A", "Course in General Linguistics.", "Saussure"],
        ["EASY", "In Peirce's semiotics, smoke as a sign of fire is", ["an index", "an icon", "a symbol", "a signified"], "A", "Causal link.", "Peirce"],
        ["MEDIUM", "Saussure called the abstract system of language", ["langue", "parole", "langage", "discourse"], "A", "System.", "Saussure"],
        ["MEDIUM", "Barthes's Mythologies analyses", ["everyday cultural signs and myths", "Greek tragedy", "Romantic poetry", "Indian aesthetics"], "A", "1957.", "Barthes"],
        ["HARD", "Genette's term for the perspective through which a narrative is presented is", ["focalisation", "analepsis", "diegesis", "duration"], "A", "Narrative Discourse.", "Narratology"],
        ["HARD", "Lévi-Strauss analysed myths through", ["binary oppositions", "psychoanalysis", "class struggle", "reader response"], "A", "Structural anthropology.", "Structuralism"],
      ],
    },
    "Marxist literary theory": {
      lesson: [
        { id: "txt", type: "text", heading: "Key ideas", body: "Base and superstructure: economic relations shape culture and ideology. Lukács defended realism and the 'typical' showing social totality. The Frankfurt School (Adorno, Horkheimer) criticised the culture industry; Benjamin examined art in the age of mechanical reproduction (loss of aura). Gramsci: hegemony and organic intellectuals. Althusser: ideology interpellates individuals as subjects through ideological state apparatuses. Raymond Williams: cultural materialism, 'structure of feeling'. Macherey: the text's silences. Jameson: 'Always historicize!'; the political unconscious; postmodernism as the cultural logic of late capitalism. Eagleton: Marxism and Literary Criticism, Literary Theory." },
      ],
      mcqs: [
        ["EASY", "In Marxist theory, culture belongs to the", ["superstructure", "base", "mode of production only", "forces of production"], "A", "Model.", "Base and superstructure"],
        ["EASY", "The concept of hegemony is associated with", ["Antonio Gramsci", "Georg Lukács", "Walter Benjamin", "Terry Eagleton"], "A", "Prison Notebooks.", "Gramsci"],
        ["MEDIUM", "Althusser's term for how ideology turns individuals into subjects is", ["interpellation", "reification", "alienation", "commodification"], "A", "Hailing.", "Althusser"],
        ["MEDIUM", "Benjamin argued that mechanical reproduction destroys the work of art's", ["aura", "plot", "rhyme", "author"], "A", "1935 essay.", "Benjamin"],
        ["HARD", "Jameson's The Political Unconscious opens with the slogan", ["'Always historicize!'", "'Make it new'", "'Art for art's sake'", "'The author is dead'"], "A", "1981.", "Jameson"],
        ["HARD", "Lukács championed which literary mode?", ["critical realism", "modernist experimentalism", "surrealism", "absurdism"], "A", "Realism debate.", "Lukács"],
      ],
    },
    "Feminist literary theory and gender studies": {
      lesson: [
        { id: "tab", type: "table", caption: "Feminist criticism", headers: ["Strand / figure", "Contribution"], rows: [["Wollstonecraft, Woolf", "Early critiques; androgynous mind; women's material conditions"], ["Simone de Beauvoir", "The Second Sex: 'One is not born, but rather becomes, a woman'; woman as Other"], ["Kate Millett", "Sexual Politics: patriarchal ideology in literature"], ["Showalter", "Gynocriticism; feminine, feminist, female phases"], ["Gilbert and Gubar", "The Madwoman in the Attic: anxiety of authorship"], ["French feminism", "Cixous (écriture féminine), Irigaray, Kristeva (semiotic chora)"], ["Judith Butler", "Gender as performative (Gender Trouble)"], ["Intersectionality", "Crenshaw, bell hooks; Black and postcolonial feminism (Mohanty's 'Under Western Eyes')"]] },
      ],
      mcqs: [
        ["EASY", "The Second Sex was written by", ["Simone de Beauvoir", "Kate Millett", "Elaine Showalter", "Hélène Cixous"], "A", "1949.", "Beauvoir"],
        ["EASY", "Judith Butler describes gender as", ["performative", "biologically fixed", "irrelevant", "purely linguistic"], "A", "Gender Trouble.", "Butler"],
        ["MEDIUM", "Showalter's term for criticism focused on women as writers is", ["gynocriticism", "écriture féminine", "phallogocentrism", "intersectionality"], "A", "1979.", "Showalter"],
        ["MEDIUM", "The Madwoman in the Attic was written by", ["Sandra Gilbert and Susan Gubar", "Cixous and Clément", "Butler and Sedgwick", "hooks and Lorde"], "A", "1979.", "Gilbert and Gubar"],
        ["HARD", "Écriture féminine is associated with", ["Hélène Cixous", "Kate Millett", "Virginia Woolf", "Toril Moi"], "A", "Laugh of the Medusa.", "French feminism"],
        ["HARD", "The term 'intersectionality' was introduced by", ["Kimberlé Crenshaw", "bell hooks", "Audre Lorde", "Chandra Mohanty"], "A", "1989.", "Intersectionality"],
      ],
    },
    "Psychoanalytic criticism": {
      lesson: [
        { id: "txt", type: "text", heading: "Freud and after", body: "Freud: the unconscious, repression, the Oedipus complex, id/ego/superego, dream-work (condensation and displacement), the uncanny. Applied to literature (Ernest Jones on Hamlet). Jung: collective unconscious and archetypes (influencing myth criticism, Frye). Lacan: 'the unconscious is structured like a language'; mirror stage; Imaginary, Symbolic and Real; desire and the Other. Kristeva: abjection. Bloom's anxiety of influence recasts poetic history in Oedipal terms. Trauma theory (Caruth) reads belatedness and unrepresentable experience." },
      ],
      mcqs: [
        ["EASY", "The concept of the unconscious is central to", ["Sigmund Freud", "Karl Marx", "Ferdinand de Saussure", "Matthew Arnold"], "A", "Psychoanalysis.", "Freud"],
        ["EASY", "Jung's theory introduced the", ["collective unconscious and archetypes", "mirror stage", "Oedipus complex", "base and superstructure"], "A", "Jung.", "Jung"],
        ["MEDIUM", "Lacan claimed that the unconscious is", ["structured like a language", "purely biological", "absent", "collective"], "A", "Famous claim.", "Lacan"],
        ["MEDIUM", "Freud's dream-work includes condensation and", ["displacement", "interpellation", "différance", "defamiliarisation"], "A", "Interpretation of Dreams.", "Freud"],
        ["HARD", "Lacan's three orders are the Imaginary, the Symbolic and the", ["Real", "Abject", "Uncanny", "Sublime"], "A", "Orders.", "Lacan"],
        ["HARD", "Kristeva's concept of the abject refers to", ["what is cast off to establish the self's boundaries", "the sublime", "the ego ideal", "the collective unconscious"], "A", "Powers of Horror.", "Kristeva"],
      ],
    },
    "Existentialism and literature": {
      lesson: [
        { id: "txt", type: "text", heading: "Ideas and texts", body: "Existentialism holds that 'existence precedes essence' (Sartre): humans have no fixed nature and must create meaning through free choices, bearing responsibility and anguish; bad faith is self-deception denying freedom. Kierkegaard (the leap of faith), Nietzsche (death of God), Heidegger (authenticity, being-towards-death). Camus's absurd: the clash between human longing for meaning and a silent universe (The Myth of Sisyphus, The Stranger); revolt rather than suicide. Literary expressions: Sartre's Nausea and No Exit ('Hell is other people'), Beauvoir, Dostoevsky, Kafka, the Theatre of the Absurd, Indian writers such as Nirmal Verma and Arun Joshi." },
      ],
      mcqs: [
        ["EASY", "'Existence precedes essence' was stated by", ["Jean-Paul Sartre", "Albert Camus", "Søren Kierkegaard", "Martin Heidegger"], "A", "1946 lecture.", "Sartre"],
        ["EASY", "The Myth of Sisyphus was written by", ["Albert Camus", "Sartre", "Kafka", "Beckett"], "A", "1942.", "Camus"],
        ["MEDIUM", "In Sartre, denying one's own freedom through self-deception is", ["bad faith", "anguish", "the absurd", "authenticity"], "A", "Mauvaise foi.", "Sartre"],
        ["MEDIUM", "'Hell is other people' comes from", ["No Exit", "Nausea", "The Stranger", "The Trial"], "A", "Huis clos.", "Sartre"],
        ["HARD", "Camus's response to the absurd is", ["revolt and lucid acceptance", "suicide", "religious faith", "nihilistic despair"], "A", "Sisyphus happy.", "Camus"],
        ["HARD", "Arun Joshi's The Strange Case of Billy Biswas is often read as", ["an existentialist novel", "a Gothic romance", "a historical epic", "a detective story"], "A", "1971.", "Indian"],
      ],
    },
    "Poststructuralism and deconstruction": {
      lesson: [
        { id: "txt", type: "text", heading: "Key ideas", body: "Derrida's deconstruction shows that texts undermine their own hierarchies (speech/writing, presence/absence); meaning is endlessly deferred and differs (différance); there is no transcendental signified; 'there is nothing outside the text'; critique of logocentrism. Barthes's 'The Death of the Author' (1967) frees meaning from authorial intention ('the birth of the reader'); readerly versus writerly texts. Foucault: discourse, power/knowledge, the author-function. The Yale School (de Man, Hillis Miller, Hartman, Bloom) applied deconstruction to literature; aporia names an undecidable impasse." },
      ],
      mcqs: [
        ["EASY", "Deconstruction is associated with", ["Jacques Derrida", "Claude Lévi-Strauss", "Northrop Frye", "F. R. Leavis"], "A", "Of Grammatology.", "Derrida"],
        ["EASY", "'The Death of the Author' was written by", ["Roland Barthes", "Michel Foucault", "Paul de Man", "Julia Kristeva"], "A", "1967.", "Barthes"],
        ["MEDIUM", "Derrida's coinage combining 'differ' and 'defer' is", ["différance", "aporia", "logocentrism", "jouissance"], "A", "Neologism.", "Derrida"],
        ["MEDIUM", "Foucault's essay 'What Is an Author?' proposes the", ["author-function", "intentional fallacy", "implied author", "anxiety of influence"], "A", "1969.", "Foucault"],
        ["HARD", "Barthes distinguished readerly texts from", ["writerly texts", "oral texts", "sacred texts", "realist texts only"], "A", "S/Z.", "Barthes"],
        ["HARD", "An aporia in deconstruction is", ["an undecidable impasse of meaning", "a figure of speech for exaggeration", "a type of rhyme", "a narrative flashback"], "A", "Doubt.", "Deconstruction"],
      ],
    },
    "Modernism and postmodernism as theory": {
      lesson: [
        { id: "tab", type: "table", caption: "Contrasts", headers: ["Modernism", "Postmodernism"], rows: [["Fragmentation lamented; search for order (myth, art)", "Fragmentation celebrated; play"], ["Depth, interiority, epiphany", "Surface, simulation, pastiche"], ["High art versus mass culture", "Blurring of high and popular"], ["Grand narratives questioned but sought", "'Incredulity toward metanarratives' (Lyotard)"]] },
        { id: "th", type: "text", heading: "Theorists", body: "Lyotard, The Postmodern Condition (1979). Baudrillard: simulacra and hyperreality. Jameson: postmodernism as the cultural logic of late capitalism; pastiche versus parody. Hutcheon: historiographic metafiction and complicit critique. Ihab Hassan's tables of differences. Literary techniques: metafiction, intertextuality, irony, unreliable histories, magical realism." },
      ],
      mcqs: [
        ["EASY", "Lyotard defined postmodernism as incredulity toward", ["metanarratives", "realism", "poetry", "science"], "A", "1979.", "Lyotard"],
        ["EASY", "The concept of hyperreality is associated with", ["Jean Baudrillard", "T. S. Eliot", "Georg Lukács", "Matthew Arnold"], "A", "Simulacra and Simulation.", "Baudrillard"],
        ["MEDIUM", "Jameson calls postmodernism the cultural logic of", ["late capitalism", "feudalism", "early modernity", "socialism"], "A", "1991.", "Jameson"],
        ["MEDIUM", "Fiction that draws attention to its own fictionality is", ["metafiction", "realism", "naturalism", "allegory"], "A", "Self-reflexive.", "Techniques"],
        ["HARD", "Jameson distinguishes postmodern pastiche from parody as", ["blank parody without satirical impulse", "more political", "older", "a kind of tragedy"], "A", "Neutral mimicry.", "Jameson"],
        ["HARD", "Modernists such as Eliot used myth mainly to", ["impose order on contemporary chaos", "celebrate fragmentation", "reject the past", "parody religion only"], "A", "Mythic method.", "Modernism"],
      ],
    },
    "New Historicism and cultural materialism": {
      lesson: [
        { id: "txt", type: "text", heading: "Approaches", body: "New Historicism (Stephen Greenblatt, Renaissance Self-Fashioning) reads literary and non-literary texts side by side (parallel reading, anecdote), assuming the 'textuality of history and historicity of texts' (Montrose) and attending to power, subversion and containment, influenced by Foucault. Cultural materialism (British: Dollimore and Sinfield, Political Shakespeare; drawing on Raymond Williams) emphasises the political use of texts in the present and the possibility of dissidence. Both reject a stable background 'history' separate from literature." },
      ],
      mcqs: [
        ["EASY", "New Historicism is most associated with", ["Stephen Greenblatt", "Cleanth Brooks", "Northrop Frye", "Harold Bloom"], "A", "Founder.", "New Historicism"],
        ["EASY", "Cultural materialism draws especially on", ["Raymond Williams", "I. A. Richards", "Carl Jung", "Roman Jakobson"], "A", "British.", "Cultural materialism"],
        ["MEDIUM", "Montrose's chiasmus describes the", ["textuality of history and historicity of texts", "death of the author", "intentional fallacy", "anxiety of influence"], "A", "Formula.", "New Historicism"],
        ["MEDIUM", "Political Shakespeare was edited by", ["Dollimore and Sinfield", "Greenblatt and Gallagher", "Wimsatt and Beardsley", "Gilbert and Gubar"], "A", "1985.", "Cultural materialism"],
        ["HARD", "New Historicists often debate whether power produces and then", ["contains subversion", "rejects all texts", "ignores history", "abolishes authors"], "A", "Containment thesis.", "New Historicism"],
        ["HARD", "Compared with New Historicism, cultural materialism places more emphasis on", ["present-day political uses of texts", "formal unity", "authorial intention", "archetypes"], "A", "Activism.", "Cultural materialism"],
      ],
    },
    Postcolonialism: {
      lesson: [
        { id: "tab", type: "table", caption: "Key thinkers", headers: ["Thinker", "Concept"], rows: [["Frantz Fanon", "Black Skin, White Masks; The Wretched of the Earth: psychology of colonialism, national culture"], ["Edward Said", "Orientalism (1978): the West's discursive construction of the 'Orient'; contrapuntal reading"], ["Gayatri Spivak", "'Can the Subaltern Speak?'; strategic essentialism; epistemic violence"], ["Homi Bhabha", "Hybridity, mimicry, ambivalence, third space"], ["Ngũgĩ, Achebe", "Language debate; Achebe's critique of Conrad's Heart of Darkness"], ["Ashcroft, Griffiths, Tiffin", "The Empire Writes Back: abrogation and appropriation of English"]] },
      ],
      mcqs: [
        ["EASY", "Orientalism was written by", ["Edward Said", "Homi Bhabha", "Frantz Fanon", "Gayatri Spivak"], "A", "1978.", "Said"],
        ["EASY", "'Can the Subaltern Speak?' was written by", ["Gayatri Chakravorty Spivak", "Ranajit Guha", "Partha Chatterjee", "Dipesh Chakrabarty"], "A", "1988.", "Spivak"],
        ["MEDIUM", "Homi Bhabha's key concepts include", ["hybridity and mimicry", "hegemony and interpellation", "différance", "catharsis"], "A", "The Location of Culture.", "Bhabha"],
        ["MEDIUM", "The Wretched of the Earth was written by", ["Frantz Fanon", "Aimé Césaire", "Albert Memmi", "Edward Said"], "A", "1961.", "Fanon"],
        ["HARD", "Achebe criticised Heart of Darkness for", ["dehumanising Africans", "excessive realism", "its length", "its narrator's optimism"], "A", "1975 lecture.", "Achebe"],
        ["HARD", "The Empire Writes Back describes postcolonial use of English through", ["abrogation and appropriation", "translation only", "mimesis and catharsis", "base and superstructure"], "A", "1989.", "Language"],
      ],
    },
    "Posthumanism and ecocriticism": {
      lesson: [
        { id: "post", type: "text", heading: "Posthumanism", body: "Posthumanism questions the human as a bounded, rational, superior subject. Haraway's 'A Cyborg Manifesto' (1985) uses the cyborg to blur human/machine and human/animal boundaries; Hayles's How We Became Posthuman studies information and embodiment; Braidotti's The Posthuman; animal studies and new materialism (Bennett's vibrant matter)." },
        { id: "eco", type: "text", heading: "Ecocriticism", body: "Ecocriticism (Glotfelty, Buell) studies literature and the environment: nature writing, pastoral and wilderness, ecofeminism, environmental justice, postcolonial ecocriticism (Nixon's 'slow violence'), and the Anthropocene. Amitav Ghosh's The Great Derangement argues that the realist novel has failed to address climate change." },
      ],
      mcqs: [
        ["EASY", "'A Cyborg Manifesto' was written by", ["Donna Haraway", "Rosi Braidotti", "N. Katherine Hayles", "Jane Bennett"], "A", "1985.", "Posthumanism"],
        ["EASY", "Ecocriticism studies literature's relationship with", ["the natural environment", "the stock market", "phonetics", "copyright"], "A", "Definition.", "Ecocriticism"],
        ["MEDIUM", "Rob Nixon's concept of 'slow violence' refers to", ["gradual, dispersed environmental harm", "war violence", "domestic violence", "sudden disasters only"], "A", "2011.", "Ecocriticism"],
        ["MEDIUM", "Amitav Ghosh's The Great Derangement concerns", ["climate change and the novel", "Partition", "colonial trade", "Bengali poetry"], "A", "2016.", "Ecocriticism"],
        ["HARD", "N. Katherine Hayles's How We Became Posthuman focuses on", ["information, cybernetics and embodiment", "medieval romance", "Marxist economics", "Sanskrit poetics"], "A", "1999.", "Posthumanism"],
        ["HARD", "Jane Bennett's 'vibrant matter' belongs to", ["new materialism", "New Criticism", "structuralism", "existentialism"], "A", "2010.", "Posthumanism"],
      ],
    },
    "Cultural studies": {
      lesson: [
        { id: "txt", type: "text", heading: "The Birmingham School and after", body: "Cultural studies emerged at Birmingham's Centre for Contemporary Cultural Studies (1964: Richard Hoggart, Raymond Williams's 'culture is ordinary', E. P. Thompson, Stuart Hall). It studies everyday and popular culture, media, subcultures (Hebdige) and identity in relation to power. Hall's encoding/decoding model: audiences read media in dominant, negotiated or oppositional ways. Influences: Gramsci's hegemony, Althusser, semiotics. Later work addresses race, diaspora, gender, globalisation and consumption." },
      ],
      mcqs: [
        ["EASY", "The Birmingham Centre for Contemporary Cultural Studies was founded by", ["Richard Hoggart", "F. R. Leavis", "T. S. Eliot", "I. A. Richards"], "A", "1964.", "Origins"],
        ["EASY", "Raymond Williams famously said that culture is", ["ordinary", "elite", "dead", "universal art only"], "A", "1958 essay.", "Williams"],
        ["MEDIUM", "Stuart Hall's encoding/decoding model identifies readings that are dominant, negotiated and", ["oppositional", "formalist", "archetypal", "aesthetic"], "A", "1973.", "Hall"],
        ["MEDIUM", "Dick Hebdige's Subculture: The Meaning of Style studied", ["youth subcultures such as punk", "Romantic poets", "folk tales", "Shakespearean drama"], "A", "1979.", "Subcultures"],
        ["HARD", "Cultural studies drew on Gramsci mainly for the concept of", ["hegemony", "différance", "catharsis", "the uncanny"], "A", "Consent.", "Theory"],
        ["HARD", "Hoggart's The Uses of Literacy examined", ["working-class culture and mass media", "Elizabethan drama", "linguistic universals", "Sanskrit poetics"], "A", "1957.", "Origins"],
      ],
    },
    "Film, media, memory and trauma studies": {
      lesson: [
        { id: "film", type: "text", heading: "Film and media", body: "Film studies analyses mise-en-scène, cinematography, editing (Eisenstein's montage), sound and narrative; auteur theory (Cahiers du cinéma, Sarris); Laura Mulvey's 'Visual Pleasure and Narrative Cinema' (1975) introduced the 'male gaze'; Bazin's realism; apparatus theory. Media studies: McLuhan ('the medium is the message', global village), remediation, new media and digital cultures." },
        { id: "mem", type: "text", heading: "Memory and trauma", body: "Memory studies: Halbwachs's collective memory, Pierre Nora's lieux de mémoire, Marianne Hirsch's postmemory (second-generation memory of trauma). Trauma studies: Cathy Caruth's Unclaimed Experience (trauma as belated and unassimilated), testimony (Felman and Laub), applied to Holocaust and Partition literature (Urvashi Butalia's The Other Side of Silence)." },
      ],
      mcqs: [
        ["EASY", "Laura Mulvey introduced the concept of the", ["male gaze", "auteur", "global village", "montage"], "A", "1975.", "Film"],
        ["EASY", "'The medium is the message' was said by", ["Marshall McLuhan", "André Bazin", "Stuart Hall", "Walter Benjamin"], "A", "1964.", "Media"],
        ["MEDIUM", "Marianne Hirsch's 'postmemory' describes", ["the second generation's relation to inherited trauma", "forgetting", "digital memory", "collective archives only"], "A", "Concept.", "Memory"],
        ["MEDIUM", "Cathy Caruth's Unclaimed Experience is a key text in", ["trauma studies", "film editing", "ecocriticism", "narratology"], "A", "1996.", "Trauma"],
        ["HARD", "Pierre Nora's lieux de mémoire are", ["sites where collective memory crystallises", "film studios", "archives of trauma testimony only", "psychoanalytic symptoms"], "A", "Realms of memory.", "Memory"],
        ["HARD", "Urvashi Butalia's The Other Side of Silence collects", ["oral histories of the Partition", "Holocaust testimonies", "film criticism", "Dalit poetry"], "A", "1998.", "Trauma"],
      ],
    },
    "Dalit and subaltern studies": {
      lesson: [
        { id: "sub", type: "text", heading: "Subaltern studies", body: "The Subaltern Studies collective (Ranajit Guha, from 1982; Partha Chatterjee, Dipesh Chakrabarty, Gyanendra Pandey, Shahid Amin) challenged elite nationalist and colonial historiography by recovering the politics of peasants and the marginalised. Spivak questioned whether the subaltern can speak within dominant discourse." },
        { id: "dal", type: "text", heading: "Dalit literature", body: "Dalit literature voices caste oppression and resistance, inspired by Phule and Ambedkar; the Dalit Panthers (1972) and Marathi poetry (Namdeo Dhasal) energised it. Autobiographies (Omprakash Valmiki's Joothan, Bama's Karukku, Sharankumar Limbale's The Outcaste and his Towards an Aesthetic of Dalit Literature) reject upper-caste aesthetics in favour of experience, testimony and social commitment." },
      ],
      mcqs: [
        ["EASY", "The Subaltern Studies collective was founded by", ["Ranajit Guha", "Edward Said", "Romila Thapar", "Bipan Chandra"], "A", "1982.", "Subaltern"],
        ["EASY", "Joothan is an autobiography by", ["Omprakash Valmiki", "Bama", "Namdeo Dhasal", "Baburao Bagul"], "A", "Hindi, 1997.", "Dalit literature"],
        ["MEDIUM", "The Dalit Panthers were founded in", ["1972 in Maharashtra", "1947 in Delhi", "1990 in Tamil Nadu", "1925 in Bengal"], "A", "Year.", "Dalit literature"],
        ["MEDIUM", "Towards an Aesthetic of Dalit Literature was written by", ["Sharankumar Limbale", "Arjun Dangle", "Daya Pawar", "Kancha Ilaiah"], "A", "Critique.", "Dalit literature"],
        ["HARD", "Subaltern historians criticised existing Indian historiography as", ["elitist (colonial and nationalist)", "too Marxist", "too local", "anti-national"], "A", "Guha.", "Subaltern"],
        ["HARD", "Dalit aesthetics prioritises", ["lived experience and social commitment", "Sanskrit rasa theory", "art for art's sake", "formal perfection only"], "A", "Limbale.", "Dalit literature"],
      ],
    },
    "Medical and digital humanities": {
      lesson: [
        { id: "med", type: "text", heading: "Medical humanities", body: "Medical humanities bring literature, history, philosophy and arts to illness and care. Rita Charon's narrative medicine trains clinicians in close reading and attentive listening. Illness narratives (pathographies), disability studies, Susan Sontag's Illness as Metaphor, Arthur Kleinman's distinction between illness experience and disease, and graphic medicine." },
        { id: "dig", type: "text", heading: "Digital humanities", body: "Digital humanities use computational methods (digitised archives, text encoding with TEI, corpus analysis, distant reading, network analysis, mapping/GIS, topic modelling) and study digital culture (electronic literature, hypertext fiction, social media). Debates concern access, archives in the Global South, algorithmic bias and AI." },
      ],
      mcqs: [
        ["EASY", "Narrative medicine was pioneered by", ["Rita Charon", "Susan Sontag", "Franco Moretti", "Arthur Kleinman"], "A", "Columbia.", "Medical humanities"],
        ["EASY", "Illness as Metaphor was written by", ["Susan Sontag", "Virginia Woolf", "Oliver Sacks", "Michel Foucault"], "A", "1978.", "Medical humanities"],
        ["MEDIUM", "TEI in digital humanities refers to", ["standards for encoding texts", "a translation theory", "a film technique", "a medical test"], "A", "Text Encoding Initiative.", "Digital humanities"],
        ["MEDIUM", "Kleinman distinguished disease from", ["illness as lived experience", "health", "medicine", "therapy"], "A", "Illness narratives.", "Medical humanities"],
        ["HARD", "Graphic medicine refers to", ["comics about illness and care", "medical illustrations in textbooks only", "radiology images", "statistical charts"], "A", "Field.", "Medical humanities"],
        ["HARD", "Hypertext fiction such as afternoon, a story is studied as", ["electronic literature", "oral poetry", "medieval romance", "verse drama"], "A", "Michael Joyce.", "Digital humanities"],
      ],
    },
    "Indian poetics: rasa, dhvani, vakrokti, alamkara, riti and aucitya": {
      lesson: [
        { id: "tab", type: "table", caption: "Schools of Sanskrit poetics", headers: ["School", "Thinker", "Central idea"], rows: [["Rasa", "Bharata (Nāṭyaśāstra)", "Aesthetic relish arising from vibhāva, anubhāva and vyabhicāri bhāva combining with sthāyī bhāva; eight (later nine with śānta) rasas"], ["Alamkāra", "Bhāmaha, Daṇḍin", "Figures of speech as the essence of poetry"], ["Rīti", "Vāmana", "Style (Vaidarbhī, Gauḍī, Pāñcālī) is the soul of poetry"], ["Dhvani", "Ānandavardhana (Dhvanyāloka), Abhinavagupta", "Suggestion (vyañjanā) is the soul of poetry"], ["Vakrokti", "Kuntaka", "Oblique, striking expression"], ["Aucitya", "Kṣemendra", "Propriety/appropriateness as the life of rasa"]] },
      ],
      mcqs: [
        ["EASY", "The Nāṭyaśāstra is attributed to", ["Bharata", "Ānandavardhana", "Kuntaka", "Vāmana"], "A", "Rasa theory.", "Rasa"],
        ["EASY", "Dhvani theory holds that the soul of poetry is", ["suggestion", "figures of speech", "style", "metre"], "A", "Dhvanyāloka.", "Dhvani"],
        ["MEDIUM", "Vakrokti (oblique expression) was propounded by", ["Kuntaka", "Kṣemendra", "Daṇḍin", "Bhāmaha"], "A", "Vakroktijīvita.", "Vakrokti"],
        ["MEDIUM", "Vāmana declared that the soul of poetry is", ["rīti (style)", "rasa", "dhvani", "aucitya"], "A", "Kāvyālaṃkārasūtra.", "Riti"],
        ["HARD", "Aucitya (propriety) as the life of poetry was emphasised by", ["Kṣemendra", "Abhinavagupta", "Bharata", "Mammaṭa"], "A", "Aucityavicāracarcā.", "Aucitya"],
        ["HARD", "The ninth rasa added to Bharata's eight is", ["śānta", "śṛṅgāra", "vīra", "karuṇa"], "A", "Tranquillity.", "Rasa"],
      ],
    },
  },

  "Language and Linguistics (Fundamental Concepts)": {
    "What is language: spoken, written and signed": {
      lesson: [
        { id: "txt", type: "text", heading: "Language and its modalities", body: "Language is a rule-governed system of arbitrary symbols used for communication and thought, shared by a speech community. Speech is primary (ontogenetically and historically); writing is a secondary representation (logographic, syllabic, alphabetic, abugida systems such as Devanagari). Sign languages (e.g. Indian Sign Language, ASL) are full natural languages with phonology (handshape, location, movement, orientation), morphology and syntax, not mimed versions of spoken languages. All human languages are equally complex in principle." },
      ],
      mcqs: [
        ["EASY", "Linguists regard sign languages as", ["full natural languages", "gestural codes for spoken language", "artificial systems", "pantomime"], "A", "Stokoe.", "Signed"],
        ["EASY", "Devanagari is an example of an", ["abugida", "alphabet only", "logographic script", "syllabary without vowels"], "A", "Consonant + inherent vowel.", "Writing"],
        ["MEDIUM", "Linguists consider speech primary to writing because", ["all communities speak but not all write", "writing is older", "writing is more complex", "speech is always formal"], "A", "Primacy.", "Spoken"],
        ["MEDIUM", "The phonological parameters of signs include handshape, location, movement and", ["orientation", "pitch", "voicing", "stress only"], "A", "Parameters.", "Signed"],
        ["HARD", "Chinese characters are primarily", ["logographic (morphosyllabic)", "alphabetic", "abugida", "featural"], "A", "Scripts.", "Writing"],
        ["HARD", "The claim that no language is 'primitive' reflects", ["the equal complexity of all natural languages", "the superiority of written languages", "the simplicity of creoles", "the decline of language"], "A", "Principle.", "Language"],
      ],
    },
    "Description versus prescription": {
      lesson: [
        { id: "txt", type: "text", heading: "Two attitudes", body: "Descriptive linguistics records how people actually speak and write, treating all varieties as rule-governed systems. Prescriptive grammar lays down norms of 'correct' usage (e.g. 'don't split infinitives', 'don't end a sentence with a preposition'), often based on Latin models, social prestige or tradition. Linguistics is descriptive and explanatory; standard languages arise through codification by dictionaries, grammars and institutions (e.g. académies). Non-standard varieties (e.g. double negation in many dialects) are grammatical in their own systems." },
      ],
      mcqs: [
        ["EASY", "Descriptive linguistics aims to", ["describe how people actually use language", "prescribe correct usage", "ban dialects", "teach spelling"], "A", "Definition.", "Description"],
        ["EASY", "'Never split an infinitive' is a", ["prescriptive rule", "descriptive generalisation", "phonological rule", "universal"], "A", "Usage norm.", "Prescription"],
        ["MEDIUM", "Many prescriptive rules of English were modelled on", ["Latin grammar", "Sanskrit grammar", "Old Norse", "French phonology"], "A", "History.", "Prescription"],
        ["MEDIUM", "From a descriptive viewpoint, double negatives in a dialect are", ["grammatical within that dialect's rules", "always errors", "illogical", "evidence of decline"], "A", "Systematic.", "Description"],
        ["HARD", "The establishment of a standard language through dictionaries and grammars is", ["codification", "pidginisation", "grammaticalisation", "lexicalisation"], "A", "Haugen.", "Standardisation"],
        ["HARD", "Linguists' rejection of prescriptivism rests on the idea that", ["correctness is socially, not linguistically, determined", "no rules exist", "writing is primary", "all speakers are wrong"], "A", "Social prestige.", "Prescription"],
      ],
    },
    "Language, culture and identity": {
      lesson: [
        { id: "txt", type: "text", heading: "Language and culture", body: "Language carries a community's cultural heritage: kinship terms, honorifics (e.g. tu/tum/aap), proverbs, oral traditions and knowledge of the environment. Speakers use language to express social and personal identities — ethnicity, region, caste, gender, class, religion and youth membership — through accent, dialect, code choice and style. Language shift and loss can erode cultural knowledge, which motivates documentation and revitalisation. Acts of identity (Le Page and Tabouret-Keller): speakers adopt linguistic features of groups they wish to be identified with." },
      ],
      mcqs: [
        ["EASY", "Hindi's tu/tum/aap distinction reflects", ["social relations encoded in pronouns", "tense", "plurality only", "regional pronunciation"], "A", "Honorifics.", "Culture"],
        ["EASY", "Using a particular accent to signal belonging to a group expresses", ["social identity", "grammatical tense", "phonological universals", "linguistic determinism"], "A", "Identity.", "Identity"],
        ["MEDIUM", "Le Page and Tabouret-Keller's 'acts of identity' suggest that speakers", ["adopt features of groups they identify with", "speak only one variety", "cannot change accents", "imitate writing"], "A", "1985.", "Identity"],
        ["MEDIUM", "Language loss threatens cultural heritage because", ["knowledge encoded in the language may be lost", "speakers become monolingual", "grammar becomes simpler", "writing disappears"], "A", "Heritage.", "Culture"],
        ["HARD", "Elaborate kinship vocabularies in many Indian languages illustrate", ["cultural salience reflected in lexicon", "linguistic determinism proved", "phonological complexity", "borrowing from English"], "A", "Lexical encoding.", "Culture"],
        ["HARD", "Ethnolinguistic vitality depends on status, demography and", ["institutional support", "phoneme inventory", "word order", "script type"], "A", "Giles et al.", "Identity"],
      ],
    },
    "Linguistic relativity and determinism": {
      lesson: [
        { id: "txt", type: "text", heading: "Sapir–Whorf hypothesis", body: "Whorf, following Sapir, argued that the structure of a language influences how its speakers perceive and think about the world (e.g. his claims about Hopi time). Strong form (linguistic determinism): language determines thought; widely rejected. Weak form (linguistic relativity): language influences habitual thought, memory and attention; supported by modern experiments on colour terms (Russian light/dark blue), spatial frames of reference (absolute versus relative, e.g. Guugu Yimithirr), grammatical gender and number. Universalists (Berlin and Kay on basic colour terms) stress shared cognition." },
      ],
      mcqs: [
        ["EASY", "The idea that language shapes thought is known as the", ["Sapir–Whorf hypothesis", "Chomsky hierarchy", "Grimm's law", "critical period hypothesis"], "A", "Name.", "Relativity"],
        ["EASY", "The strong claim that language determines thought is called", ["linguistic determinism", "linguistic relativity", "universalism", "functionalism"], "A", "Strong form.", "Determinism"],
        ["MEDIUM", "Speakers of Guugu Yimithirr use cardinal directions instead of left/right, illustrating", ["effects of spatial frames of reference", "lack of spatial concepts", "phonological universals", "pidginisation"], "A", "Levinson.", "Relativity"],
        ["MEDIUM", "Berlin and Kay's work on basic colour terms supports", ["universal constraints on colour naming", "strong determinism", "the absence of colour words", "Grimm's law"], "A", "1969.", "Universalism"],
        ["HARD", "Russian speakers distinguishing light and dark blue faster across categories supports", ["weak linguistic relativity", "strong determinism", "no influence of language", "innate colour terms"], "A", "Winawer et al.", "Relativity"],
        ["HARD", "Whorf's claims about Hopi concepts of time were later criticised by", ["Ekkehart Malotki", "Franz Boas", "Leonard Bloomfield", "Noam Chomsky"], "A", "Hopi Time.", "Relativity"],
      ],
    },
    "Design features of language": {
      lesson: [
        { id: "tab", type: "table", caption: "Hockett's design features (selected)", headers: ["Feature", "Meaning"], rows: [["Arbitrariness", "No natural link between form and meaning"], ["Duality of patterning", "Meaningless sounds combine into meaningful units"], ["Productivity (openness)", "Novel messages can be created and understood"], ["Displacement", "Talk about things remote in time and space"], ["Cultural transmission", "Learned from the community, not inherited"], ["Discreteness", "Units are distinct (pin vs bin)"], ["Interchangeability, specialisation, prevarication, reflexivity", "Further properties distinguishing human language from animal communication"]] },
        { id: "an", type: "callout", variant: "note", body: "Bee dances show limited displacement; vervet monkey calls are referential but closed; only human language combines all features, especially productivity, duality and reflexivity." },
      ],
      mcqs: [
        ["EASY", "Talking about yesterday's events illustrates", ["displacement", "arbitrariness", "duality", "discreteness"], "A", "Remote in time.", "Features"],
        ["EASY", "The design features of language were proposed by", ["Charles Hockett", "Noam Chomsky", "Ferdinand de Saussure", "Edward Sapir"], "A", "1960.", "Features"],
        ["MEDIUM", "Combining meaningless sounds into meaningful words is", ["duality of patterning", "productivity", "displacement", "interchangeability"], "A", "Double articulation.", "Features"],
        ["MEDIUM", "Different words for 'tree' across languages illustrate", ["arbitrariness", "displacement", "reflexivity", "discreteness"], "A", "Saussure.", "Features"],
        ["HARD", "The ability to use language to talk about language itself is", ["reflexivity", "prevarication", "specialisation", "openness"], "A", "Metalanguage.", "Features"],
        ["HARD", "Honeybee dances show some displacement but lack", ["productivity of unlimited novel messages", "any information", "reference to food", "direction"], "A", "Closed system.", "Animal communication"],
      ],
    },
    "Levels of adequacy of grammars": {
      lesson: [
        { id: "txt", type: "text", heading: "Chomsky's levels", body: "Observational adequacy: the grammar correctly generates the observed data (corpus). Descriptive adequacy: it also captures native speakers' intuitions (grammaticality, ambiguity, relatedness of sentences). Explanatory adequacy: the linguistic theory explains how a child can acquire the descriptively adequate grammar from limited data — through Universal Grammar. Minimalism adds the aim of going 'beyond explanatory adequacy' by explaining UG itself through general principles of efficient computation." },
      ],
      mcqs: [
        ["EASY", "A grammar that merely accounts for the observed data achieves", ["observational adequacy", "descriptive adequacy", "explanatory adequacy", "minimal adequacy"], "A", "Lowest level.", "Adequacy"],
        ["EASY", "The levels of adequacy were proposed by", ["Noam Chomsky", "Leonard Bloomfield", "Edward Sapir", "Kenneth Pike"], "A", "1964–65.", "Adequacy"],
        ["MEDIUM", "Descriptive adequacy requires capturing", ["native speakers' intuitions", "only corpus frequencies", "historical change", "spelling"], "A", "Competence.", "Adequacy"],
        ["MEDIUM", "Explanatory adequacy concerns", ["how children acquire grammar from limited data", "dialect variation", "writing systems", "speech errors"], "A", "UG.", "Adequacy"],
        ["HARD", "Recognising that 'Flying planes can be dangerous' is ambiguous is part of", ["descriptive adequacy", "observational adequacy only", "phonetic adequacy", "pragmatic adequacy"], "A", "Intuitions.", "Adequacy"],
        ["HARD", "The Minimalist aim 'beyond explanatory adequacy' seeks to explain", ["why UG has the properties it has", "corpus data", "spelling reform", "language teaching"], "A", "Third factor.", "Adequacy"],
      ],
    },
    "Creativity and productivity": {
      lesson: [
        { id: "txt", type: "text", heading: "Infinite use of finite means", body: "Speakers produce and understand sentences they have never heard. Chomsky stressed this 'creative aspect of language use': a finite set of rules and words generates an infinite set of sentences, made possible by recursion (embedding a phrase or clause within one of the same type: 'the cat that chased the rat that ate the cheese...'). Morphological productivity refers to how freely a process applies to new words (-ness is more productive than -th). Creativity is rule-governed, distinct from literary creativity or rule-breaking." },
      ],
      mcqs: [
        ["EASY", "Speakers' ability to produce novel sentences shows", ["linguistic creativity", "imitation only", "displacement", "arbitrariness"], "A", "Chomsky.", "Creativity"],
        ["EASY", "Embedding a clause within a clause of the same type is", ["recursion", "assimilation", "borrowing", "reduplication"], "A", "Definition.", "Recursion"],
        ["MEDIUM", "Recursion allows a finite grammar to generate", ["an infinite number of sentences", "only short sentences", "a fixed list of sentences", "only questions"], "A", "Infinity.", "Recursion"],
        ["MEDIUM", "Which suffix is more productive in present-day English?", ["-ness", "-th", "-ric", "-dom only in old words"], "A", "New words.", "Productivity"],
        ["HARD", "Humboldt's phrase 'infinite use of finite means' was adopted by", ["Chomsky", "Saussure", "Bloomfield", "Halliday"], "A", "Cartesian Linguistics.", "Creativity"],
        ["HARD", "Rule-governed creativity in linguistics differs from", ["rule-changing creativity such as poetic innovation", "recursion", "productivity", "competence"], "A", "Distinction.", "Creativity"],
      ],
    },
    "Competence and performance": {
      lesson: [
        { id: "txt", type: "text", heading: "Chomsky's distinction", body: "Competence is the speaker-hearer's tacit (subconscious) knowledge of the grammar of their language; performance is the actual use of language in concrete situations, affected by memory limits, distraction, slips, false starts and processing load. Generative grammar models idealised competence of an ideal speaker-listener in a homogeneous speech community. Compare Saussure's langue/parole (social system vs individual acts). Hymes criticised the narrowness of competence and proposed communicative competence, which includes knowing when and how to use language appropriately." },
      ],
      mcqs: [
        ["EASY", "Competence refers to a speaker's", ["tacit knowledge of the grammar", "actual speech output", "writing ability", "vocabulary size only"], "A", "Chomsky.", "Competence"],
        ["EASY", "A slip of the tongue is a matter of", ["performance", "competence", "langue", "Universal Grammar"], "A", "Use.", "Performance"],
        ["MEDIUM", "Chomsky's competence is often compared with Saussure's", ["langue", "parole", "signifier", "diachrony"], "A", "System.", "Comparison"],
        ["MEDIUM", "Difficulty understanding deeply centre-embedded sentences reflects limits of", ["performance (memory)", "competence", "phonology", "morphology"], "A", "Processing load.", "Performance"],
        ["HARD", "Hymes proposed communicative competence to include", ["knowledge of appropriate use in context", "only grammar", "phonetic detail", "writing conventions"], "A", "1972.", "Communicative competence"],
        ["HARD", "Generative grammar studies competence of an", ["ideal speaker-listener in a homogeneous community", "average speaker", "illiterate speaker only", "bilingual community only"], "A", "Aspects 1965.", "Competence"],
      ],
    },
    "Schools of linguistics: European, American and Indian traditions": {
      lesson: [
        { id: "tab", type: "table", caption: "Traditions", headers: ["Tradition", "Key figures and ideas"], rows: [["Indian grammatical tradition", "Pāṇini's Aṣṭādhyāyī (c. 4th century BCE): about 4000 sūtras, generative rule system with meta-rules; Kātyāyana, Patañjali (Mahābhāṣya); Bhartṛhari's sphoṭa theory (Vākyapadīya)"], ["Comparative-historical (19th c.)", "Jones (1786), Grimm, the Neogrammarians"], ["European structuralism", "Saussure; Prague School (Trubetzkoy, Jakobson: phonology, distinctive features, functional sentence perspective); Copenhagen (Hjelmslev: glossematics); London (Firth, Halliday)"], ["American structuralism", "Boas, Sapir, Bloomfield (behaviourist, discovery procedures); Harris"], ["Generative grammar", "Chomsky (1957, Syntactic Structures) onwards"], ["Functional and cognitive", "Halliday's systemic functional grammar; cognitive linguistics (Lakoff, Langacker)"]] },
      ],
      mcqs: [
        ["EASY", "The Aṣṭādhyāyī was composed by", ["Pāṇini", "Patañjali", "Bhartṛhari", "Kātyāyana"], "A", "Sanskrit grammar.", "Indian tradition"],
        ["EASY", "Syntactic Structures (1957) was written by", ["Noam Chomsky", "Leonard Bloomfield", "Zellig Harris", "Roman Jakobson"], "A", "Generative grammar.", "Generative"],
        ["MEDIUM", "Sphoṭa theory of meaning is associated with", ["Bhartṛhari", "Pāṇini", "Yāska", "Bharata"], "A", "Vākyapadīya.", "Indian tradition"],
        ["MEDIUM", "The Prague School is known especially for work on", ["phonology and distinctive features", "transformational syntax", "glossematics", "corpus linguistics"], "A", "Trubetzkoy.", "European"],
        ["HARD", "Bloomfield's American structuralism was influenced by", ["behaviourist psychology", "psychoanalysis", "phenomenology", "rasa theory"], "A", "Language 1933.", "American"],
        ["HARD", "Patañjali's commentary on Pāṇini is the", ["Mahābhāṣya", "Nirukta", "Vākyapadīya", "Nāṭyaśāstra"], "A", "Great commentary.", "Indian tradition"],
      ],
    },
  },
};
