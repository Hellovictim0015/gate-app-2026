// XH · English: literary forms, literary history, comparative literature and contemporary literary cultures: lessons and
// practice MCQs (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const XH_ENGLISH: Record<string, Record<string, TopicContent>> = {
  "Literary Forms, Genres, and Modes of Expression": {
    "Poetry: forms and kinds": {
      lesson: [
        { id: "tab", type: "table", caption: "Forms", headers: ["Form", "Features"], rows: [["Sonnet", "14 lines in iambic pentameter: Petrarchan (octave + sestet, volta), Shakespearean (three quatrains + couplet, abab cdcd efef gg), Spenserian (interlinked rhyme)"], ["Ode", "Elevated address: Pindaric, Horatian, irregular (Keats's odes)"], ["Elegy", "Lament for the dead; pastoral elegy (Lycidas, Adonais, Thyrsis)"], ["Ballad", "Narrative song in quatrains (ballad metre 4-3-4-3)"], ["Epic", "Long narrative of heroic action, invocation, in medias res (Paradise Lost); mock-epic (The Rape of the Lock)"], ["Dramatic monologue", "Single speaker to a silent listener revealing character (Browning's 'My Last Duchess')"], ["Villanelle", "19 lines, two refrains, aba rhyme"], ["Free verse", "No regular metre or rhyme (Whitman)"]] },
        { id: "met", type: "callout", variant: "note", title: "Metre", body: "Feet: iamb (˘ ´), trochee (´ ˘), anapaest (˘ ˘ ´), dactyl (´ ˘ ˘), spondee (´ ´). Line lengths: trimeter, tetrameter, pentameter, hexameter. Blank verse is unrhymed iambic pentameter; heroic couplets are rhymed iambic pentameter pairs." },
      ],
      mcqs: [
        ["EASY", "A sonnet has", ["14 lines", "12 lines", "19 lines", "8 lines"], "A", "Definition.", "Sonnet"],
        ["EASY", "Unrhymed iambic pentameter is called", ["blank verse", "free verse", "heroic couplet", "ballad metre"], "A", "Definition.", "Metre"],
        ["MEDIUM", "The Shakespearean sonnet ends with a", ["rhyming couplet", "sestet", "refrain", "tercet"], "A", "gg.", "Sonnet"],
        ["MEDIUM", "Browning's 'My Last Duchess' is an example of", ["a dramatic monologue", "an ode", "an elegy", "a villanelle"], "A", "Silent listener.", "Forms"],
        ["HARD", "A villanelle has", ["19 lines with two refrains", "14 lines", "an octave and sestet", "irregular stanzas"], "A", "Form.", "Forms"],
        ["HARD", "Milton's 'Lycidas' is a", ["pastoral elegy", "mock-epic", "sonnet sequence", "ballad"], "A", "Lament for Edward King.", "Elegy"],
      ],
    },
    "Drama: forms and kinds": {
      lesson: [
        { id: "tab", type: "table", caption: "Dramatic kinds", headers: ["Kind", "Features"], rows: [["Tragedy", "Aristotle: imitation of a serious action arousing pity and fear leading to catharsis; hamartia, peripeteia, anagnorisis"], ["Comedy", "Romantic (Shakespeare), comedy of humours (Jonson), comedy of manners (Restoration: Congreve), sentimental comedy"], ["Revenge tragedy", "Senecan model: Kyd's The Spanish Tragedy, Hamlet"], ["Tragicomedy, problem play", "Mixed modes; Ibsen and Shaw's social problem plays"], ["Morality and mystery plays", "Medieval religious drama (Everyman)"], ["Theatre of the Absurd", "Esslin's term: Beckett, Ionesco, Pinter"], ["Epic theatre", "Brecht's alienation (Verfremdung) effect"]] },
        { id: "dev", type: "callout", variant: "note", body: "Devices: soliloquy, aside, chorus, dramatic irony, play-within-a-play, deus ex machina; the three unities (time, place, action) derived from neoclassical readings of Aristotle." },
      ],
      mcqs: [
        ["EASY", "Catharsis in Aristotle's theory of tragedy refers to", ["purgation of pity and fear", "the hero's death", "comic relief", "the chorus"], "A", "Poetics.", "Tragedy"],
        ["EASY", "Samuel Beckett is associated with the", ["Theatre of the Absurd", "comedy of manners", "revenge tragedy", "morality play"], "A", "Waiting for Godot.", "Absurd"],
        ["MEDIUM", "The tragic hero's error of judgement is called", ["hamartia", "anagnorisis", "peripeteia", "hubris only"], "A", "Aristotle.", "Tragedy"],
        ["MEDIUM", "Brecht's epic theatre uses the", ["alienation effect", "three unities strictly", "catharsis", "deus ex machina"], "A", "Verfremdung.", "Epic theatre"],
        ["HARD", "The Restoration comedy of manners is exemplified by", ["Congreve's The Way of the World", "Jonson's Volpone", "Kyd's The Spanish Tragedy", "Everyman"], "A", "1700.", "Comedy"],
        ["HARD", "A speech in which a character alone on stage reveals thoughts is a", ["soliloquy", "aside", "chorus", "monologue to another character"], "A", "Device.", "Devices"],
      ],
    },
    "Fiction: novel, short story and graphic narrative": {
      lesson: [
        { id: "txt", type: "text", heading: "Novel", body: "The English novel rose in the eighteenth century with Defoe, Richardson (epistolary Pamela, Clarissa), Fielding and Sterne. Sub-genres: picaresque, epistolary, Gothic (Walpole, Radcliffe), historical (Scott), Bildungsroman (Great Expectations, Jane Eyre), realist and naturalist, stream of consciousness (Woolf, Joyce), science fiction, detective, magic realism (Rushdie), metafiction." },
        { id: "ss", type: "text", heading: "Short story and graphic narrative", body: "Poe defined the short story by unity of effect; masters include Chekhov, Maupassant, O. Henry, Joyce (Dubliners: epiphany), Munro, and in India R. K. Narayan. Graphic narratives combine image and text in panels and gutters: Spiegelman's Maus, Satrapi's Persepolis, Orijit Sen's The River of Stories (an early Indian graphic novel)." },
      ],
      mcqs: [
        ["EASY", "Richardson's Pamela is an example of the", ["epistolary novel", "Gothic novel", "historical novel", "picaresque novel"], "A", "Letters.", "Novel"],
        ["EASY", "A novel tracing the hero's growth from youth to maturity is a", ["Bildungsroman", "picaresque", "roman à clef", "novella"], "A", "Formation.", "Novel"],
        ["MEDIUM", "Horace Walpole's The Castle of Otranto began the", ["Gothic novel", "historical novel", "sentimental novel", "detective novel"], "A", "1764.", "Novel"],
        ["MEDIUM", "Joyce's Dubliners uses the device of", ["epiphany", "deus ex machina", "frame narrative", "allegory"], "A", "Sudden revelation.", "Short story"],
        ["HARD", "Art Spiegelman's Maus is a", ["graphic narrative about the Holocaust", "Gothic novel", "verse epic", "picaresque novel"], "A", "Pulitzer 1992.", "Graphic narrative"],
        ["HARD", "Poe emphasised that a short story should achieve", ["a single unified effect", "panoramic scope", "multiple plots", "epistolary form"], "A", "Theory.", "Short story"],
      ],
    },
    "Non-fiction prose and creative non-fiction": {
      lesson: [
        { id: "txt", type: "text", heading: "Forms", body: "Non-fiction prose includes the essay (Bacon's aphoristic essays; Montaigne's personal essai; periodical essays of Addison and Steele in The Spectator; Lamb's Essays of Elia; Hazlitt; Orwell), biography (Boswell's Life of Johnson), autobiography and memoir, letters and diaries (Pepys), travel writing, sermons and polemic (Swift's A Modest Proposal), history and criticism. Creative non-fiction uses literary techniques — scene, dialogue, voice — to tell true stories: literary journalism (New Journalism of Tom Wolfe, Capote's In Cold Blood), memoir and narrative history." },
      ],
      mcqs: [
        ["EASY", "Boswell's Life of Samuel Johnson is a", ["biography", "novel", "verse satire", "drama"], "A", "1791.", "Biography"],
        ["EASY", "The Spectator essays were written mainly by", ["Addison and Steele", "Lamb and Hazlitt", "Bacon and Montaigne", "Swift and Pope"], "A", "Periodical essay.", "Essay"],
        ["MEDIUM", "Swift's 'A Modest Proposal' is a", ["satirical essay", "sonnet", "autobiography", "travelogue"], "A", "Irony.", "Satire"],
        ["MEDIUM", "Charles Lamb wrote under the pen-name", ["Elia", "Isaac Bickerstaff", "Boz", "Mr Spectator"], "A", "Essays of Elia.", "Essay"],
        ["HARD", "Truman Capote's In Cold Blood is often called a", ["non-fiction novel", "Gothic romance", "verse narrative", "epistolary novel"], "A", "Creative non-fiction.", "Creative non-fiction"],
        ["HARD", "Bacon's essays are noted for their", ["aphoristic, compressed style", "long personal digressions", "verse form", "dialogue"], "A", "Style.", "Essay"],
      ],
    },
    "Genre theory and the categorisation of writing": {
      lesson: [
        { id: "txt", type: "text", heading: "Why genres matter", body: "Genre classification goes back to Plato and Aristotle (lyric, epic, dramatic modes; mimesis versus diegesis). Neoclassical critics treated genres as fixed with rules (decorum). Modern theory sees genres as historical, flexible conventions that create a 'horizon of expectations' (Jauss) for readers; texts often mix genres (hybridity). Frye's Anatomy of Criticism classified modes and mythoi (comedy, romance, tragedy, irony/satire). Bakhtin described the novel as a dialogic, heteroglossic genre that absorbs others. Fowler and Todorov treated genres as families or institutionalised codes." },
      ],
      mcqs: [
        ["EASY", "Classifying literature into kinds such as epic, lyric and drama is", ["genre classification", "prosody", "rhetoric", "translation"], "A", "Genre.", "Genre"],
        ["EASY", "Neoclassical criticism insisted that genres follow rules of", ["decorum", "free verse", "stream of consciousness", "intertextuality"], "A", "Propriety.", "Genre"],
        ["MEDIUM", "Jauss described the expectations readers bring to a genre as a", ["horizon of expectations", "objective correlative", "negative capability", "dissociation of sensibility"], "A", "Reception theory.", "Genre"],
        ["MEDIUM", "Northrop Frye's four mythoi are comedy, romance, tragedy and", ["irony/satire", "epic", "lyric", "ode"], "A", "Anatomy of Criticism.", "Genre"],
        ["HARD", "Bakhtin characterised the novel by", ["heteroglossia and dialogism", "strict unity of action", "verse form", "fixed generic rules"], "A", "Many voices.", "Genre"],
        ["HARD", "Plato distinguished narration in the poet's own voice (diegesis) from", ["imitation through characters' speech (mimesis)", "rhyme", "metre", "catharsis"], "A", "Republic.", "Genre"],
      ],
    },
    "Figures of speech": {
      lesson: [
        { id: "tab", type: "table", caption: "Common figures", headers: ["Figure", "Definition"], rows: [["Simile / metaphor", "Explicit comparison with like/as / implicit identification"], ["Metonymy / synecdoche", "Substitution by association (the crown) / part for whole (hands for workers)"], ["Personification, apostrophe", "Human qualities to things / addressing the absent or abstract"], ["Oxymoron, paradox", "Contradictory terms together (sweet sorrow) / seemingly contradictory truth"], ["Hyperbole, litotes", "Exaggeration / understatement by negation (not bad)"], ["Alliteration, assonance, onomatopoeia", "Repeated initial consonants / vowel sounds / sound imitating sense"], ["Chiasmus, zeugma", "Reversed parallel structure / one word governing two in different senses"], ["Transferred epithet", "Adjective shifted to a noun it doesn't logically describe (sleepless night)"]] },
      ],
      mcqs: [
        ["EASY", "'All hands on deck' uses", ["synecdoche", "simile", "oxymoron", "litotes"], "A", "Part for whole.", "Figures"],
        ["EASY", "'Parting is such sweet sorrow' contains", ["an oxymoron", "a simile", "onomatopoeia", "chiasmus"], "A", "Contradiction.", "Figures"],
        ["MEDIUM", "'The pen is mightier than the sword' uses", ["metonymy", "synecdoche", "apostrophe", "zeugma"], "A", "Association.", "Figures"],
        ["MEDIUM", "'She lost her keys and her temper' is an example of", ["zeugma", "chiasmus", "litotes", "hyperbole"], "A", "Two senses.", "Figures"],
        ["HARD", "'He spent a sleepless night' uses a", ["transferred epithet", "metaphor", "paradox", "simile"], "A", "The night isn't sleepless.", "Figures"],
        ["HARD", "'Ask not what your country can do for you; ask what you can do for your country' uses", ["chiasmus", "zeugma", "metonymy", "alliteration only"], "A", "Reversal.", "Figures"],
      ],
    },
    "Narrative and poetic techniques": {
      lesson: [
        { id: "nar", type: "table", caption: "Narrative", headers: ["Technique", "Meaning"], rows: [["Point of view", "First person, third-person omniscient or limited, second person"], ["Unreliable narrator", "Narrator whose account is distorted (Ishiguro's Stevens)"], ["Free indirect discourse", "Third-person narration coloured by a character's voice (Austen)"], ["Stream of consciousness", "Flow of thought and association (Woolf, Joyce)"], ["Frame narrative", "Story within a story (Wuthering Heights, Heart of Darkness)"], ["Analepsis / prolepsis", "Flashback / flash-forward"], ["Story vs discourse (fabula/syuzhet)", "Events in chronological order versus as narrated"]] },
        { id: "poe", type: "callout", variant: "note", title: "Poetic techniques", body: "Imagery, symbolism, conceit (metaphysical conceit: Donne's compasses), enjambment, caesura, refrain, objective correlative (Eliot), persona, tone, irony and ambiguity (Empson)." },
      ],
      mcqs: [
        ["EASY", "A flashback is technically called", ["analepsis", "prolepsis", "enjambment", "caesura"], "A", "Genette.", "Narrative"],
        ["EASY", "Running a sentence over a line break in verse is", ["enjambment", "caesura", "refrain", "rhyme"], "A", "Definition.", "Poetic"],
        ["MEDIUM", "Free indirect discourse is especially associated with", ["Jane Austen", "Geoffrey Chaucer", "John Milton", "Alexander Pope"], "A", "Emma.", "Narrative"],
        ["MEDIUM", "Donne's comparison of lovers to a pair of compasses is a", ["metaphysical conceit", "simile in ballad metre", "dramatic irony", "frame narrative"], "A", "Valediction.", "Poetic"],
        ["HARD", "Russian formalists distinguished fabula from", ["syuzhet", "skaz", "zaum", "byt"], "A", "Story vs plot.", "Narrative"],
        ["HARD", "Heart of Darkness is narrated through a", ["frame narrative", "series of letters", "stream of consciousness only", "second-person voice"], "A", "Marlow told by another narrator.", "Narrative"],
      ],
    },
  },

  "History of English Literature and Literary Studies": {
    "Old and Middle English literature and Chaucer": {
      lesson: [
        { id: "oe", type: "text", heading: "Old English (c. 450–1066)", body: "Alliterative, accentual verse with kennings and caesura: Beowulf (heroic epic), Caedmon's Hymn, The Seafarer, The Wanderer, The Dream of the Rood; prose by King Alfred and the Anglo-Saxon Chronicle." },
        { id: "me", type: "text", heading: "Middle English (1066–c. 1500)", body: "Chaucer (c. 1343–1400), 'father of English poetry', wrote The Canterbury Tales (General Prologue, pilgrims' tales in heroic couplets), Troilus and Criseyde (rhyme royal) and The Book of the Duchess. Contemporaries: Langland (Piers Plowman), the Gawain-poet (Sir Gawain and the Green Knight, alliterative revival), Gower (Confessio Amantis). Malory's Le Morte d'Arthur (printed by Caxton, 1485); mystery, miracle and morality plays (Everyman)." },
      ],
      mcqs: [
        ["EASY", "The Canterbury Tales was written by", ["Geoffrey Chaucer", "William Langland", "John Gower", "Thomas Malory"], "A", "Author.", "Chaucer"],
        ["EASY", "Beowulf is written in", ["Old English", "Middle English", "Latin", "Norman French"], "A", "Language.", "Old English"],
        ["MEDIUM", "A compound metaphor such as 'whale-road' for the sea is a", ["kenning", "conceit", "epithet", "pun"], "A", "OE device.", "Old English"],
        ["MEDIUM", "Sir Gawain and the Green Knight belongs to the", ["alliterative revival", "Elizabethan sonnet tradition", "Augustan satire", "Romantic movement"], "A", "14th century.", "Middle English"],
        ["HARD", "Chaucer's Troilus and Criseyde is written in", ["rhyme royal", "heroic couplets", "blank verse", "terza rima"], "A", "Seven-line stanza.", "Chaucer"],
        ["HARD", "Le Morte d'Arthur was printed in 1485 by", ["William Caxton", "Wynkyn de Worde", "Gutenberg", "Chaucer"], "A", "Printing.", "Middle English"],
      ],
    },
    "Renaissance and Elizabethan literature": {
      lesson: [
        { id: "txt", type: "text", heading: "The English Renaissance", body: "Humanism (More's Utopia), the Petrarchan sonnet introduced by Wyatt and Surrey (who also introduced blank verse), sonnet sequences (Sidney's Astrophil and Stella, Spenser's Amoretti, Shakespeare's Sonnets) and Sidney's Apology for Poetry. Spenser's The Faerie Queene: allegorical romance in the nine-line Spenserian stanza. Drama: University Wits (Marlowe's 'mighty line' in Doctor Faustus and Tamburlaine, Kyd, Greene), Shakespeare's comedies, histories, tragedies and romances, and Ben Jonson's comedy of humours." },
      ],
      mcqs: [
        ["EASY", "The Faerie Queene was written by", ["Edmund Spenser", "Philip Sidney", "Christopher Marlowe", "Thomas Wyatt"], "A", "Author.", "Spenser"],
        ["EASY", "Doctor Faustus was written by", ["Christopher Marlowe", "Ben Jonson", "Thomas Kyd", "John Webster"], "A", "Author.", "Drama"],
        ["MEDIUM", "Blank verse was introduced into English by", ["Henry Howard, Earl of Surrey", "Chaucer", "Milton", "Spenser"], "A", "Aeneid translation.", "Renaissance"],
        ["MEDIUM", "Sidney's An Apology for Poetry defends poetry against", ["Puritan attacks", "Romantic critics", "Augustan satirists", "medieval clergy only"], "A", "Gosson.", "Criticism"],
        ["HARD", "The Spenserian stanza has", ["nine lines ending with an alexandrine", "fourteen lines", "seven lines", "eight lines"], "A", "ababbcbcc.", "Spenser"],
        ["HARD", "Ben Jonson is associated with the", ["comedy of humours", "comedy of manners", "theatre of cruelty", "Gothic novel"], "A", "Every Man in His Humour.", "Drama"],
      ],
    },
    "Seventeenth-century literature": {
      lesson: [
        { id: "txt", type: "text", heading: "Poetry and prose", body: "Metaphysical poets (Johnson's term): Donne, Herbert, Marvell, Vaughan, Crashaw — wit, conceits, argument and colloquial rhythm. Cavalier poets (Herrick, Lovelace, Suckling) and the Tribe of Ben. Jacobean drama: Webster (The Duchess of Malfi), Middleton. Milton: Paradise Lost (1667) in blank verse, Samson Agonistes, Areopagitica (against censorship). Prose: Bacon, Browne's Religio Medici, Burton's Anatomy of Melancholy, the King James Bible (1611), Bunyan's The Pilgrim's Progress (allegory)." },
      ],
      mcqs: [
        ["EASY", "Paradise Lost was written by", ["John Milton", "John Donne", "John Bunyan", "John Dryden"], "A", "Author.", "Milton"],
        ["EASY", "The term 'metaphysical poets' was popularised by", ["Samuel Johnson", "T. S. Eliot", "Wordsworth", "Dryden only"], "A", "Life of Cowley.", "Metaphysical"],
        ["MEDIUM", "'To His Coy Mistress' was written by", ["Andrew Marvell", "Robert Herrick", "George Herbert", "Richard Lovelace"], "A", "Carpe diem.", "Metaphysical"],
        ["MEDIUM", "Milton's Areopagitica argues against", ["licensing and censorship of printing", "monarchy only", "the King James Bible", "rhyme"], "A", "1644.", "Milton"],
        ["HARD", "The Pilgrim's Progress is", ["a prose allegory", "an epic in blank verse", "a sonnet sequence", "a revenge tragedy"], "A", "Bunyan.", "Prose"],
        ["HARD", "The Duchess of Malfi was written by", ["John Webster", "Thomas Middleton", "Philip Massinger", "John Ford"], "A", "Jacobean tragedy.", "Drama"],
      ],
    },
    "Restoration and eighteenth-century literature": {
      lesson: [
        { id: "txt", type: "text", heading: "Neoclassical age", body: "Restoration (1660): Dryden (Absalom and Achitophel, MacFlecknoe; criticism in An Essay of Dramatic Poesy), comedy of manners (Wycherley, Congreve). Augustan age: Pope (The Rape of the Lock, The Dunciad, An Essay on Criticism) in heroic couplets; Swift (Gulliver's Travels); Addison and Steele's periodical essays. Age of Johnson: the Dictionary (1755), Lives of the Poets, Goldsmith, Sheridan. Rise of the novel: Defoe (Robinson Crusoe), Richardson, Fielding (Tom Jones), Sterne (Tristram Shandy). Transitional poets: Gray's Elegy, Collins, Cowper, graveyard poetry." },
      ],
      mcqs: [
        ["EASY", "The Rape of the Lock is a", ["mock-epic", "tragedy", "sonnet sequence", "novel"], "A", "Pope.", "Augustan"],
        ["EASY", "Gulliver's Travels was written by", ["Jonathan Swift", "Daniel Defoe", "Henry Fielding", "Laurence Sterne"], "A", "Author.", "Augustan"],
        ["MEDIUM", "Johnson's Dictionary was published in", ["1755", "1660", "1798", "1611"], "A", "Year.", "Age of Johnson"],
        ["MEDIUM", "Dryden's MacFlecknoe satirises", ["Thomas Shadwell", "John Milton", "Alexander Pope", "Samuel Johnson"], "A", "Dull poet.", "Restoration"],
        ["HARD", "Tristram Shandy is notable for its", ["digressive, self-conscious narration", "strict realism", "epistolary form", "verse"], "A", "Sterne.", "Novel"],
        ["HARD", "Gray's 'Elegy Written in a Country Churchyard' is associated with", ["graveyard poetry", "metaphysical poetry", "Cavalier verse", "Pre-Raphaelites"], "A", "1751.", "Transitional"],
      ],
    },
    "Romantic literature": {
      lesson: [
        { id: "txt", type: "text", heading: "Romanticism (1798–1832)", body: "Lyrical Ballads (1798) by Wordsworth and Coleridge; the 1800 Preface defines poetry as 'the spontaneous overflow of powerful feelings' recollected in tranquillity, in the language of ordinary people. Themes: nature, imagination, the individual, childhood, the sublime, revolution. Coleridge: The Rime of the Ancient Mariner, Kubla Khan, Biographia Literaria (fancy versus imagination, 'willing suspension of disbelief'). Second generation: Byron (Don Juan), Shelley (Prometheus Unbound, A Defence of Poetry, 'Ode to the West Wind'), Keats (odes, 'negative capability'). Blake: Songs of Innocence and of Experience. Prose: Lamb, Hazlitt, De Quincey; novels of Austen, Scott and Mary Shelley's Frankenstein." },
      ],
      mcqs: [
        ["EASY", "Lyrical Ballads was published in", ["1798", "1789", "1832", "1755"], "A", "Year.", "Romanticism"],
        ["EASY", "'Ode to a Nightingale' was written by", ["John Keats", "P. B. Shelley", "Lord Byron", "William Blake"], "A", "1819.", "Romanticism"],
        ["MEDIUM", "Keats's concept of 'negative capability' refers to", ["being in uncertainties without irritable reaching after fact", "poetic diction", "political commitment", "classical restraint"], "A", "Letter.", "Keats"],
        ["MEDIUM", "Coleridge distinguished imagination from", ["fancy", "wit", "judgement", "taste"], "A", "Biographia Literaria.", "Coleridge"],
        ["HARD", "Shelley's A Defence of Poetry calls poets", ["the unacknowledged legislators of the world", "idle singers", "imitators of nature", "makers of rules"], "A", "Famous claim.", "Shelley"],
        ["HARD", "Songs of Innocence and of Experience was written and illustrated by", ["William Blake", "Wordsworth", "Coleridge", "Southey"], "A", "Illuminated printing.", "Blake"],
      ],
    },
    "Victorian literature": {
      lesson: [
        { id: "txt", type: "text", heading: "Victorian age (1837–1901)", body: "Industrialisation, empire, science (Darwin) and religious doubt shape the literature. Poetry: Tennyson (In Memoriam, Idylls of the King), Browning's dramatic monologues, Arnold ('Dover Beach'), Pre-Raphaelites (D. G. and Christina Rossetti), Hopkins (sprung rhythm, published 1918). Novel: Dickens, Thackeray (Vanity Fair), the Brontës, George Eliot (Middlemarch), Gaskell's condition-of-England novels, Hardy (Wessex novels), Stevenson, Wilde. Prose: Carlyle, Ruskin, Mill, Arnold (Culture and Anarchy: 'sweetness and light', criticism of life)." },
      ],
      mcqs: [
        ["EASY", "In Memoriam A.H.H. was written by", ["Alfred Tennyson", "Robert Browning", "Matthew Arnold", "Thomas Hardy"], "A", "Elegy for Hallam.", "Poetry"],
        ["EASY", "Middlemarch was written by", ["George Eliot", "Charlotte Brontë", "Elizabeth Gaskell", "Jane Austen"], "A", "1871–72.", "Novel"],
        ["MEDIUM", "'Sprung rhythm' is associated with", ["Gerard Manley Hopkins", "Robert Browning", "Christina Rossetti", "A. C. Swinburne"], "A", "Prosody.", "Poetry"],
        ["MEDIUM", "Arnold's Culture and Anarchy praises", ["sweetness and light", "industrial progress", "Philistinism", "aestheticism only"], "A", "Phrase.", "Prose"],
        ["HARD", "Gaskell's North and South is an example of the", ["condition-of-England novel", "Gothic novel", "sensation novel only", "Bildungsroman"], "A", "Industrial novel.", "Novel"],
        ["HARD", "Hardy's novels are mostly set in", ["Wessex", "Yorkshire moors", "Lake District", "London"], "A", "Fictional region.", "Novel"],
      ],
    },
    "Modernist literature": {
      lesson: [
        { id: "txt", type: "text", heading: "Modernism (c. 1890s–1940)", body: "Responding to urbanisation, World War I, psychology and loss of certainty, modernists experimented with form: fragmentation, myth, stream of consciousness, multiple perspectives and impersonality. Poetry: Eliot (The Waste Land 1922; 'Tradition and the Individual Talent': impersonality, objective correlative), Pound (Imagism, 'Make it new'), Yeats. Fiction: Joyce (Ulysses 1922, mythic method), Woolf (Mrs Dalloway, To the Lighthouse; 'Modern Fiction'), Conrad, Lawrence, Forster (A Passage to India). War poets: Owen, Sassoon. Drama: Shaw, Synge, O'Casey." },
      ],
      mcqs: [
        ["EASY", "The Waste Land was published in", ["1922", "1914", "1939", "1900"], "A", "Annus mirabilis.", "Poetry"],
        ["EASY", "Ulysses was written by", ["James Joyce", "Virginia Woolf", "D. H. Lawrence", "Joseph Conrad"], "A", "Author.", "Fiction"],
        ["MEDIUM", "Imagism is associated with", ["Ezra Pound", "Thomas Hardy", "Alfred Tennyson", "W. H. Auden"], "A", "Movement.", "Poetry"],
        ["MEDIUM", "Eliot's 'Tradition and the Individual Talent' advocates", ["impersonality in poetry", "emotional self-expression", "rhymed couplets", "realist fiction"], "A", "Essay 1919.", "Criticism"],
        ["HARD", "A Passage to India was written by", ["E. M. Forster", "Rudyard Kipling", "Joseph Conrad", "George Orwell"], "A", "1924.", "Fiction"],
        ["HARD", "'Dulce et Decorum Est' was written by", ["Wilfred Owen", "Siegfried Sassoon", "Rupert Brooke", "Isaac Rosenberg"], "A", "War poetry.", "War poets"],
      ],
    },
    "Post-war and contemporary British literature": {
      lesson: [
        { id: "txt", type: "text", heading: "After 1945", body: "Dystopia and politics (Orwell's Nineteen Eighty-Four), the Movement poets (Larkin), Angry Young Men (Osborne's Look Back in Anger, 1956), the Absurd (Beckett, Pinter), and later Stoppard and Churchill. Poetry: Ted Hughes, Seamus Heaney, Carol Ann Duffy. Fiction: Golding (Lord of the Flies), Murdoch, Lessing, Fowles (The French Lieutenant's Woman: metafiction), McEwan, Ishiguro (The Remains of the Day), Zadie Smith, Hilary Mantel; Black British writing (Selvon, Levy, Evaristo). Postmodern techniques: metafiction, pastiche, historiographic metafiction." },
      ],
      mcqs: [
        ["EASY", "Nineteen Eighty-Four was written by", ["George Orwell", "Aldous Huxley", "William Golding", "Kingsley Amis"], "A", "1949.", "Fiction"],
        ["EASY", "Look Back in Anger is associated with the", ["Angry Young Men", "Theatre of the Absurd", "Movement poets", "Bloomsbury Group"], "A", "Osborne.", "Drama"],
        ["MEDIUM", "Philip Larkin is associated with", ["the Movement", "Imagism", "the Pre-Raphaelites", "the Lake poets"], "A", "1950s.", "Poetry"],
        ["MEDIUM", "The Remains of the Day was written by", ["Kazuo Ishiguro", "Ian McEwan", "Julian Barnes", "Martin Amis"], "A", "1989.", "Fiction"],
        ["HARD", "John Fowles's The French Lieutenant's Woman is notable for", ["metafictional commentary and alternative endings", "epistolary form", "verse", "absurdist dialogue"], "A", "Postmodern.", "Fiction"],
        ["HARD", "Linda Hutcheon's term for novels that self-consciously rewrite history is", ["historiographic metafiction", "magic realism", "new journalism", "stream of consciousness"], "A", "Postmodernism.", "Theory"],
      ],
    },
    "American literature": {
      lesson: [
        { id: "txt", type: "text", heading: "Landmarks", body: "Puritan writing (Bradstreet), the American Renaissance: Emerson ('Self-Reliance', Transcendentalism), Thoreau (Walden), Hawthorne (The Scarlet Letter), Melville (Moby-Dick), Poe, Whitman (Leaves of Grass, free verse) and Dickinson. Realism: Twain (Huckleberry Finn), Henry James. Modernism and the Lost Generation: Fitzgerald (The Great Gatsby), Hemingway (iceberg theory), Faulkner (Yoknapatawpha), Frost, Stevens, W. C. Williams. Harlem Renaissance: Langston Hughes, Zora Neale Hurston. Drama: O'Neill, Miller (Death of a Salesman), Tennessee Williams. Later: Beat writers, Ellison, Baldwin, Morrison (Beloved), Pynchon, contemporary multi-ethnic literature." },
      ],
      mcqs: [
        ["EASY", "Leaves of Grass was written by", ["Walt Whitman", "Emily Dickinson", "Robert Frost", "Edgar Allan Poe"], "A", "Author.", "Poetry"],
        ["EASY", "Moby-Dick was written by", ["Herman Melville", "Nathaniel Hawthorne", "Mark Twain", "Henry James"], "A", "1851.", "American Renaissance"],
        ["MEDIUM", "Transcendentalism is associated with", ["Emerson and Thoreau", "Fitzgerald and Hemingway", "Hughes and Hurston", "Miller and O'Neill"], "A", "Movement.", "American Renaissance"],
        ["MEDIUM", "The Harlem Renaissance included", ["Langston Hughes", "T. S. Eliot", "Ernest Hemingway", "Henry James"], "A", "1920s.", "Harlem Renaissance"],
        ["HARD", "Hemingway's 'iceberg theory' concerns", ["omission and understatement", "stream of consciousness", "Gothic horror", "epic scope"], "A", "Style.", "Modernism"],
        ["HARD", "Toni Morrison's Beloved deals with", ["the legacy of slavery", "the Jazz Age", "the frontier", "the Puritans"], "A", "1987.", "Contemporary"],
      ],
    },
    "Canadian, Australian, African and Caribbean literatures": {
      lesson: [
        { id: "tab", type: "table", caption: "Anglophone and postcolonial literatures", headers: ["Region", "Writers and themes"], rows: [["Canada", "Margaret Atwood (Survival, The Handmaid's Tale), Alice Munro, Michael Ondaatje; survival, wilderness, identity"], ["Australia", "Patrick White, Les Murray, Peter Carey; Aboriginal writers (Oodgeroo Noonuccal, Kim Scott, Alexis Wright)"], ["Africa", "Chinua Achebe (Things Fall Apart), Ngũgĩ wa Thiong'o (Decolonising the Mind), Wole Soyinka, Nadine Gordimer, J. M. Coetzee, Chimamanda Ngozi Adichie"], ["Caribbean", "Derek Walcott (Omeros), V. S. Naipaul, Kamau Brathwaite (nation language), Jean Rhys (Wide Sargasso Sea), Sam Selvon"], ["New Zealand", "Katherine Mansfield, Witi Ihimaera, Keri Hulme"]] },
      ],
      mcqs: [
        ["EASY", "Things Fall Apart was written by", ["Chinua Achebe", "Wole Soyinka", "Ngũgĩ wa Thiong'o", "Ben Okri"], "A", "1958.", "Africa"],
        ["EASY", "The Handmaid's Tale was written by", ["Margaret Atwood", "Alice Munro", "Carol Shields", "Michael Ondaatje"], "A", "Canada.", "Canada"],
        ["MEDIUM", "Ngũgĩ wa Thiong'o's Decolonising the Mind argues for", ["writing in African languages", "writing only in English", "abandoning fiction", "French as a literary language"], "A", "1986.", "Africa"],
        ["MEDIUM", "Derek Walcott's Omeros reworks", ["Homeric epic in a Caribbean setting", "Shakespearean tragedy", "the Ramayana", "Beowulf"], "A", "1990.", "Caribbean"],
        ["HARD", "Jean Rhys's Wide Sargasso Sea rewrites", ["Jane Eyre from Bertha Mason's perspective", "Robinson Crusoe", "The Tempest", "Great Expectations"], "A", "1966.", "Caribbean"],
        ["HARD", "Atwood's critical work Survival identifies a central theme of Canadian literature as", ["survival", "romance", "exile only", "comedy"], "A", "1972.", "Canada"],
      ],
    },
    "Indian writing in English": {
      lesson: [
        { id: "txt", type: "text", heading: "Landmarks", body: "Early: Henry Derozio, Toru Dutt, Sarojini Naidu, Aurobindo (Savitri), Tagore's English Gitanjali (Nobel 1913). The big three of the novel: Mulk Raj Anand (Untouchable), R. K. Narayan (Malgudi), Raja Rao (Kanthapura; foreword on using English to convey Indian sensibility). Post-independence poetry: Nissim Ezekiel, A. K. Ramanujan, Kamala Das, Jayanta Mahapatra, Arun Kolatkar (Jejuri), Dom Moraes. Fiction: Salman Rushdie (Midnight's Children, Booker 1981), Anita Desai, Amitav Ghosh, Vikram Seth, Arundhati Roy (The God of Small Things, Booker 1997), Kiran Desai, Aravind Adiga, Geetanjali Shree (Tomb of Sand in translation, International Booker 2022). Drama: Girish Karnad, Mahesh Dattani." },
      ],
      mcqs: [
        ["EASY", "Midnight's Children was written by", ["Salman Rushdie", "Vikram Seth", "Amitav Ghosh", "R. K. Narayan"], "A", "1981.", "Fiction"],
        ["EASY", "Malgudi is the fictional town of", ["R. K. Narayan", "Mulk Raj Anand", "Raja Rao", "Anita Desai"], "A", "Setting.", "Fiction"],
        ["MEDIUM", "Mulk Raj Anand's Untouchable follows a day in the life of", ["Bakha", "Swami", "Moorthy", "Saleem"], "A", "1935.", "Fiction"],
        ["MEDIUM", "Arun Kolatkar's Jejuri is a", ["poem sequence about a pilgrimage town", "novel", "play", "memoir"], "A", "1976.", "Poetry"],
        ["HARD", "Raja Rao's foreword to Kanthapura discusses", ["conveying an Indian spirit in an alien language", "the decline of the novel", "Romantic poetics", "the death of the author"], "A", "1938.", "Fiction"],
        ["HARD", "The God of Small Things won the Booker Prize in", ["1997", "1981", "2008", "2022"], "A", "Arundhati Roy.", "Fiction"],
      ],
    },
    "Literature and political, social and intellectual movements": {
      lesson: [
        { id: "txt", type: "text", heading: "Intersections", body: "Literature both reflects and shapes movements: the Reformation and the English Bible; the French Revolution and Romanticism; industrialisation and the condition-of-England novel; Darwinism and Victorian doubt; feminism (Wollstonecraft, Woolf's A Room of One's Own, second-wave writing); anti-colonial nationalism (Indian, African and Caribbean writing; Négritude); the Harlem Renaissance and civil rights; the Progressive Writers' Association in India (1936); Dalit literature; environmental movements and ecopoetry; war and anti-war writing." },
      ],
      mcqs: [
        ["EASY", "Woolf's A Room of One's Own argues that a woman needs", ["money and a room of her own to write", "a university degree", "a patron", "a husband's permission"], "A", "1929.", "Feminism"],
        ["EASY", "The Progressive Writers' Association in India was founded in", ["1936", "1857", "1947", "1975"], "A", "Lucknow.", "Indian movements"],
        ["MEDIUM", "Négritude was a movement associated with", ["Aimé Césaire and Léopold Senghor", "Wordsworth and Coleridge", "Pound and Eliot", "Tagore and Iqbal"], "A", "Francophone.", "Anti-colonial"],
        ["MEDIUM", "Mary Wollstonecraft wrote", ["A Vindication of the Rights of Woman", "The Second Sex", "The Feminine Mystique", "Sexual Politics"], "A", "1792.", "Feminism"],
        ["HARD", "The French Revolution most directly influenced", ["the early Romantic poets", "the metaphysical poets", "Chaucer", "the Augustans"], "A", "Wordsworth, Blake.", "Revolution"],
        ["HARD", "Victorian religious doubt was intensified by", ["Darwin's theory of evolution", "the printing press", "the Glorious Revolution", "Puritanism"], "A", "1859.", "Science"],
      ],
    },
    "Literature and allied disciplines": {
      lesson: [
        { id: "txt", type: "text", heading: "Interdisciplinary literary study", body: "Sociology of literature studies production, readership and institutions (Escarpit, Williams, Bourdieu's literary field). Psychology and psychoanalysis inform readings of desire and the unconscious (Freud, Lacan, trauma theory). Philosophy shapes aesthetics, ethics of reading and theory (phenomenology, existentialism, deconstruction). Environment: ecocriticism and the environmental humanities (Buell, Glotfelty). History: New Historicism. Other links: law and literature, medicine (medical humanities), cognitive science (cognitive poetics), digital humanities (distant reading)." },
      ],
      mcqs: [
        ["EASY", "Ecocriticism studies literature in relation to", ["the physical environment", "economics only", "law only", "linguistics only"], "A", "Glotfelty.", "Environment"],
        ["EASY", "Psychoanalytic criticism draws mainly on", ["Freud and Lacan", "Marx and Engels", "Saussure and Peirce", "Darwin and Huxley"], "A", "Unconscious.", "Psychology"],
        ["MEDIUM", "Bourdieu's concept relevant to literary sociology is the", ["field of cultural production", "objective correlative", "anxiety of influence", "negative capability"], "A", "Sociology.", "Sociology"],
        ["MEDIUM", "Franco Moretti's 'distant reading' is associated with", ["digital and quantitative analysis of literature", "close reading of single poems", "psychoanalysis", "phenomenology"], "A", "Digital humanities.", "Digital"],
        ["HARD", "Raymond Williams's 'structure of feeling' links literature to", ["lived social experience of a period", "the unconscious", "pure form", "authorial intention"], "A", "Cultural materialism.", "Sociology"],
        ["HARD", "Cognitive poetics applies insights from", ["cognitive science and linguistics", "astronomy", "theology only", "economics"], "A", "Interdisciplinary.", "Cognition"],
      ],
    },
  },

  "Comparative and World Literatures in English Translation": {
    "Indian literatures in English translation": {
      lesson: [
        { id: "txt", type: "text", heading: "Major works", body: "Classical: Kalidasa's Abhijnanasakuntalam (translated by William Jones, 1789), Sangam poetry translated by A. K. Ramanujan (The Interior Landscape: akam and puram), Bhakti poetry (Kabir, Mirabai; Ramanujan's Speaking of Siva). Modern: Tagore, Premchand (Godaan), U. R. Ananthamurthy (Samskara), Mahasweta Devi (translated by Gayatri Spivak, 'Draupadi'), Vijay Tendulkar, O. V. Vijayan, Ismat Chughtai, Perumal Murugan, Bama (Karukku: Dalit autobiography), Geetanjali Shree (Tomb of Sand, tr. Daisy Rockwell, International Booker 2022), Banu Mushtaq (Heart Lamp, tr. Deepa Bhasthi, International Booker 2025)." },
      ],
      mcqs: [
        ["EASY", "Samskara was written in Kannada by", ["U. R. Ananthamurthy", "Girish Karnad", "Perumal Murugan", "O. V. Vijayan"], "A", "1965.", "Modern"],
        ["EASY", "Tomb of Sand was translated into English by", ["Daisy Rockwell", "Gayatri Spivak", "A. K. Ramanujan", "Arshia Sattar"], "A", "2022 prize.", "Modern"],
        ["MEDIUM", "A. K. Ramanujan's The Interior Landscape translates", ["classical Tamil love poems", "Sanskrit drama", "Bengali novels", "Urdu ghazals"], "A", "Sangam.", "Classical"],
        ["MEDIUM", "Karukku by Bama is a", ["Dalit autobiographical narrative", "Sanskrit epic", "Urdu novel", "Bhakti anthology"], "A", "Tamil, 1992.", "Modern"],
        ["HARD", "Abhijnanasakuntalam was first translated into English by", ["William Jones", "Max Müller", "Edwin Arnold", "Charles Wilkins"], "A", "1789.", "Classical"],
        ["HARD", "Mahasweta Devi's 'Draupadi' was translated with a critical introduction by", ["Gayatri Chakravorty Spivak", "Homi Bhabha", "Aijaz Ahmad", "Edward Said"], "A", "In Other Worlds.", "Modern"],
      ],
    },
    "Literatures of the Global South and cross-cultural exchange": {
      lesson: [
        { id: "txt", type: "text", heading: "World literature", body: "Goethe's idea of Weltliteratur imagined literature circulating beyond nations; Damrosch defines world literature as works that gain in translation and circulate beyond their origin. Global South literatures in translation: Latin American Boom and magic realism (García Márquez's One Hundred Years of Solitude, Borges, Cortázar, Neruda), Arabic (Mahfouz), Turkish (Pamuk), Japanese, Chinese, African literatures in Swahili, Gikuyu and Yoruba. Cross-cultural exchanges: Orientalist translations shaping European Romanticism, the Arabian Nights, Indian influence on Emerson and Eliot, travel between Indian and Latin American magic realism. Casanova's 'world republic of letters' examines unequal literary centres and peripheries." },
      ],
      mcqs: [
        ["EASY", "One Hundred Years of Solitude was written by", ["Gabriel García Márquez", "Jorge Luis Borges", "Pablo Neruda", "Mario Vargas Llosa"], "A", "1967.", "Latin America"],
        ["EASY", "The term Weltliteratur was popularised by", ["Goethe", "Herder", "Schiller", "Kant"], "A", "1827.", "World literature"],
        ["MEDIUM", "Naguib Mahfouz wrote in", ["Arabic", "Turkish", "Persian", "Swahili"], "A", "Nobel 1988.", "Global South"],
        ["MEDIUM", "David Damrosch defines world literature as works that", ["circulate beyond their culture of origin", "are written in English", "are ancient", "win prizes"], "A", "What Is World Literature?", "World literature"],
        ["HARD", "Pascale Casanova's The World Republic of Letters emphasises", ["inequality between literary centres and peripheries", "the death of the author", "the anxiety of influence", "formalist close reading"], "A", "1999.", "World literature"],
        ["HARD", "T. S. Eliot's The Waste Land ends with words from", ["the Upanishads", "the Qur'an", "the Analects", "the Popol Vuh"], "A", "Shantih.", "Cross-cultural"],
      ],
    },
    "Comparative literature: intertextuality, adaptation and cosmopolitanism": {
      lesson: [
        { id: "txt", type: "text", heading: "Frameworks", body: "Comparative literature studies literature across languages, nations and media. Intertextuality (Kristeva, from Bakhtin): every text is a mosaic of quotations; related ideas include Genette's transtextuality (hypertext/hypotext) and Bloom's anxiety of influence. Adaptation studies (Linda Hutcheon) treat adaptations as 'repetition without replication' across media, e.g. Shakespeare in Indian cinema (Maqbool, Omkara, Haider). Rewritings: Wide Sargasso Sea, Coetzee's Foe. Cosmopolitanism imagines belonging beyond the nation (Appiah's 'rooted cosmopolitanism'). Indian approaches: Sisir Kumar Das's history of Indian literature, Indian literature as one literature in many languages." },
      ],
      mcqs: [
        ["EASY", "The term 'intertextuality' was coined by", ["Julia Kristeva", "Roland Barthes", "Harold Bloom", "Edward Said"], "A", "1966.", "Intertextuality"],
        ["EASY", "Vishal Bhardwaj's Haider adapts", ["Hamlet", "Macbeth", "Othello", "King Lear"], "A", "2014.", "Adaptation"],
        ["MEDIUM", "Harold Bloom's theory of poetic influence is called", ["the anxiety of influence", "the death of the author", "the intentional fallacy", "the horizon of expectations"], "A", "1973.", "Influence"],
        ["MEDIUM", "Linda Hutcheon describes adaptation as", ["repetition without replication", "pure copying", "plagiarism", "translation only"], "A", "A Theory of Adaptation.", "Adaptation"],
        ["HARD", "Genette's term for a later text derived from an earlier one is", ["hypertext", "paratext", "metatext", "architext"], "A", "Palimpsests.", "Intertextuality"],
        ["HARD", "Kwame Anthony Appiah's position is often called", ["rooted cosmopolitanism", "radical nationalism", "orientalism", "negative dialectics"], "A", "Cosmopolitanism.", "Cosmopolitanism"],
      ],
    },
    "Translation studies, multilingualism and the politics of language": {
      lesson: [
        { id: "txt", type: "text", heading: "Key ideas", body: "Jakobson distinguished intralingual, interlingual and intersemiotic translation. Nida contrasted formal and dynamic equivalence. Venuti criticised translator invisibility and contrasted domesticating with foreignising translation. Benjamin's 'The Task of the Translator' sees translation as the afterlife of a work. Even-Zohar's polysystem theory and the cultural turn (Bassnett, Lefevere: translation as rewriting) place translation in power relations. Postcolonial translation (Niranjana's Siting Translation) studies colonial translation as a tool of control. In India, multilingualism, the hierarchy of English and bhasha literatures, and translation as a mode of nation-building (Sahitya Akademi, Ganesh Devy's After Amnesia) are central." },
      ],
      mcqs: [
        ["EASY", "Translating between two different languages is called", ["interlingual translation", "intralingual translation", "intersemiotic translation", "transliteration"], "A", "Jakobson.", "Types"],
        ["EASY", "Lawrence Venuti criticised the translator's", ["invisibility", "fidelity", "creativity", "accuracy"], "A", "1995.", "Venuti"],
        ["MEDIUM", "Nida's dynamic equivalence aims at", ["equivalent effect on the target reader", "word-for-word rendering", "preserving foreign syntax", "transliteration"], "A", "Bible translation.", "Equivalence"],
        ["MEDIUM", "Foreignising translation", ["retains the foreignness of the source text", "erases cultural difference", "uses only the target idiom", "abridges the text"], "A", "Venuti.", "Venuti"],
        ["HARD", "Tejaswini Niranjana's Siting Translation examines translation in the context of", ["colonialism", "medieval Europe", "machine translation", "Bible studies only"], "A", "1992.", "Postcolonial"],
        ["HARD", "Walter Benjamin's essay on translation describes it as the original's", ["afterlife", "death", "copy", "shadow"], "A", "Fortleben.", "Theory"],
      ],
    },
  },

  "Contemporary Literary Cultures and Research Methodologies": {
    "Literary awards, prizes and festivals": {
      lesson: [
        { id: "tab", type: "table", caption: "Major prizes", headers: ["Prize", "Note"], rows: [["Nobel Prize in Literature", "Since 1901; Tagore 1913 first Asian laureate"], ["Booker Prize", "Since 1969, fiction in English published in UK/Ireland"], ["International Booker Prize", "Fiction translated into English; shared by author and translator"], ["Pulitzer Prize", "US prizes for fiction, poetry, drama and more"], ["Jnanpith Award", "India's highest literary honour, since 1965 (first: G. Sankara Kurup)"], ["Sahitya Akademi Award", "For works in 24 Indian languages"], ["JCB Prize", "Indian fiction in English or translation, first awarded 2018"]] },
        { id: "fes", type: "callout", variant: "note", body: "Festivals such as the Jaipur Literature Festival (from 2006), Hay Festival, Kolkata and Kerala literature festivals shape publicity, markets and public debate; scholars study prize culture as cultural capital (English's The Economy of Prestige) and the global literary marketplace." },
      ],
      mcqs: [
        ["EASY", "The first Asian Nobel laureate in literature was", ["Rabindranath Tagore", "R. K. Narayan", "V. S. Naipaul", "Kazuo Ishiguro"], "A", "1913.", "Prizes"],
        ["EASY", "India's highest literary award is the", ["Jnanpith Award", "Padma Shri", "Booker Prize", "Pulitzer"], "A", "1965.", "Prizes"],
        ["MEDIUM", "The International Booker Prize is shared by", ["author and translator", "author and publisher", "two authors", "translator and editor"], "A", "Rule.", "Prizes"],
        ["MEDIUM", "The first Jnanpith Award went to", ["G. Sankara Kurup", "Tagore", "Ashapurna Devi", "Kuvempu"], "A", "Malayalam poet.", "Prizes"],
        ["HARD", "James English's The Economy of Prestige studies", ["prize culture and cultural value", "copyright law", "printing history", "oral epics"], "A", "2005.", "Prize culture"],
        ["HARD", "The Jaipur Literature Festival began in", ["2006", "1996", "2016", "1986"], "A", "Year.", "Festivals"],
      ],
    },
    "Literary associations and networks": {
      lesson: [
        { id: "txt", type: "text", heading: "Associations and networks", body: "Literary groups and networks shape movements and careers: the Bloomsbury Group (Woolf, Forster, Keynes), the Inklings (Tolkien, Lewis), the Lake Poets, the Pre-Raphaelite Brotherhood, the Harlem Renaissance salons, PEN International (1921; freedom of expression), the Progressive Writers' Association (1936), the Hungry Generation in Bengal, little magazines and small presses. Institutions: Sahitya Akademi (1954), Modern Language Association (MLA), professional bodies and literary societies; digital networks and social media (Bookstagram) now shape readership." },
      ],
      mcqs: [
        ["EASY", "The Bloomsbury Group included", ["Virginia Woolf and E. M. Forster", "Tolkien and Lewis", "Wordsworth and Southey", "Ginsberg and Kerouac"], "A", "London.", "Groups"],
        ["EASY", "The Sahitya Akademi was established in", ["1954", "1947", "1965", "1975"], "A", "Year.", "Institutions"],
        ["MEDIUM", "The Inklings was an Oxford circle including", ["J. R. R. Tolkien and C. S. Lewis", "Byron and Shelley", "Eliot and Pound", "Achebe and Soyinka"], "A", "1930s.", "Groups"],
        ["MEDIUM", "PEN International is mainly concerned with", ["writers' freedom of expression", "awarding the Nobel Prize", "copyright registration", "printing standards"], "A", "1921.", "Associations"],
        ["HARD", "The Hungry Generation was a 1960s literary movement in", ["Bengali", "Hindi", "Marathi", "Tamil"], "A", "Hungryalist.", "Groups"],
        ["HARD", "Little magazines were important to modernism because they", ["published experimental work outside commercial markets", "paid high fees", "banned poetry", "were state-owned"], "A", "The Egoist, Poetry.", "Networks"],
      ],
    },
    "Research methods in literary studies": {
      lesson: [
        { id: "tab", type: "table", caption: "Methods", headers: ["Method", "Use"], rows: [["Textual analysis / close reading", "Language, form and meaning of texts"], ["Archival research", "Manuscripts, letters, publishing records; textual criticism and editing"], ["Discourse analysis", "Language in social and ideological context (Foucault, CDA)"], ["Ethnographic methods", "Fieldwork on reading communities, oral traditions, performance"], ["Book history", "Production, circulation and reception of books (Darnton's communications circuit)"], ["Digital and AI-assisted methods", "Text mining, topic modelling, stylometry, corpus analysis, multimodal analysis of image and text"]] },
      ],
      mcqs: [
        ["EASY", "Studying manuscripts and letters in libraries is", ["archival research", "survey research", "laboratory experiment", "focus group"], "A", "Method.", "Archives"],
        ["EASY", "Close reading focuses on", ["the language and form of the text", "author biography only", "sales figures", "statistics of readership"], "A", "Method.", "Textual analysis"],
        ["MEDIUM", "Stylometry uses quantitative features of style to", ["attribute authorship", "date paper", "translate texts", "interview readers"], "A", "Computational.", "Digital"],
        ["MEDIUM", "Darnton's 'communications circuit' is a model in", ["book history", "psychoanalysis", "deconstruction", "prosody"], "A", "1982.", "Book history"],
        ["HARD", "Topic modelling in digital humanities", ["identifies clusters of co-occurring words across a corpus", "measures metre", "edits manuscripts", "translates poetry"], "A", "LDA.", "Digital"],
        ["HARD", "Ethnographic methods in literary studies are suited to studying", ["oral and performance traditions in communities", "printed variants only", "metrical patterns", "copyright law"], "A", "Fieldwork.", "Ethnography"],
      ],
    },
    "Research arguments, citation and academic integrity": {
      lesson: [
        { id: "txt", type: "text", heading: "Building research", body: "A research paper states a clear, arguable thesis, reviews existing scholarship, uses primary and secondary evidence, and engages counter-arguments. Citation acknowledges sources and lets readers trace them; common styles in literary studies are MLA (author–page in-text, Works Cited) and Chicago (notes–bibliography). Academic integrity forbids plagiarism (presenting others' words or ideas as one's own, including self-plagiarism and patchwriting), fabrication and falsification. Similarity-checking software (e.g. Turnitin, and in India Shodhganga/Shodhshuddhi resources and UGC regulations of 2018 on plagiarism levels) supports but does not replace judgement. Responsible use of AI tools requires disclosure." },
      ],
      mcqs: [
        ["EASY", "Presenting another's words or ideas as one's own is", ["plagiarism", "paraphrase with citation", "quotation", "annotation"], "A", "Definition.", "Integrity"],
        ["EASY", "MLA style places full references in a list titled", ["Works Cited", "Endnotes only", "Index", "Glossary"], "A", "MLA.", "Citation"],
        ["MEDIUM", "A thesis statement should be", ["specific and arguable", "a statement of obvious fact", "a question without answer", "a list of sources"], "A", "Argument.", "Argument"],
        ["MEDIUM", "Reusing one's own published work without acknowledgement is", ["self-plagiarism", "fair use", "paraphrase", "peer review"], "A", "Integrity.", "Integrity"],
        ["HARD", "In India, plagiarism levels in research are regulated by UGC regulations of", ["2018", "1956", "2005", "2023"], "A", "Promotion of academic integrity.", "Integrity"],
        ["HARD", "Patchwriting refers to", ["copying text and changing a few words without proper citation", "writing in patches over time", "editing manuscripts", "collaborative writing"], "A", "Howard.", "Integrity"],
      ],
    },
  },
};
