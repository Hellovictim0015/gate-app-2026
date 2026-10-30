// XH · Linguistics: Phonetics and Phonology, Morphology and Syntax topics: lessons and practice MCQs (original content).
// Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const XH_GRAMMAR: Record<string, Record<string, TopicContent>> = {
  "Phonetics and Phonology": {
    "Articulatory phonetics: places and manners of articulation": {
      lesson: [
        { id: "pl", type: "table", caption: "Places of articulation", headers: ["Place", "Examples"], rows: [["Bilabial", "p b m"], ["Labiodental", "f v"], ["Dental / interdental", "θ ð; Hindi dental t̪ d̪"], ["Alveolar", "t d n s z l"], ["Retroflex", "ʈ ɖ ɳ ʂ (Hindi ट ड ण)"], ["Post-alveolar / palatal", "ʃ ʒ / j, c ɟ"], ["Velar", "k g ŋ"], ["Uvular, pharyngeal, glottal", "q; ħ ʕ; h ʔ"]] },
        { id: "mn", type: "table", caption: "Manners of articulation", headers: ["Manner", "Description"], rows: [["Plosive (stop)", "Complete closure and release"], ["Nasal", "Oral closure, velum lowered"], ["Fricative", "Narrow constriction, turbulent airflow"], ["Affricate", "Stop + fricative release (tʃ dʒ)"], ["Approximant", "Close approach without turbulence (w j ɹ)"], ["Lateral", "Air flows over sides of tongue (l)"], ["Trill, tap/flap", "Repeated vibration (r); single quick contact (ɾ, ɽ)"]] },
      ],
      mcqs: [
        ["EASY", "[p], [b] and [m] are", ["bilabial", "alveolar", "velar", "labiodental"], "A", "Both lips.", "Place"],
        ["EASY", "A sound produced with complete closure and sudden release is a", ["plosive", "fricative", "approximant", "lateral"], "A", "Manner.", "Manner"],
        ["MEDIUM", "Hindi ट and ड are", ["retroflex stops", "dental stops", "velar stops", "bilabial stops"], "A", "Tongue tip curled.", "Place"],
        ["MEDIUM", "The English 'ch' sound [tʃ] is an", ["affricate", "fricative", "nasal", "approximant"], "A", "Stop + fricative.", "Manner"],
        ["HARD", "The final sound of 'sing' [ŋ] is a", ["velar nasal", "alveolar nasal", "palatal approximant", "glottal stop"], "A", "Back of tongue.", "Place"],
        ["HARD", "[θ] as in 'thin' is a", ["voiceless dental fricative", "voiced alveolar stop", "voiceless velar fricative", "voiced dental fricative"], "A", "IPA.", "Place"],
      ],
    },
    "Vowels and the vowel space": {
      lesson: [
        { id: "txt", type: "text", heading: "Describing vowels", body: "Vowels are produced without significant obstruction and are classified by tongue height (close/high, close-mid, open-mid, open/low), tongue backness (front, central, back) and lip rounding, plus length, nasalisation and tenseness. Daniel Jones's cardinal vowels give reference points. Diphthongs glide from one quality to another ([aɪ] in 'my'); monophthongs are steady. Schwa [ə] is the mid central unrounded vowel, common in unstressed syllables in English. Acoustically, F1 correlates inversely with height and F2 with frontness." },
      ],
      mcqs: [
        ["EASY", "The vowel in 'see' [i] is", ["high front unrounded", "low back rounded", "mid central", "high back rounded"], "A", "Classification.", "Vowels"],
        ["EASY", "The vowel in 'my' is a", ["diphthong", "monophthong", "schwa", "consonant"], "A", "Glide.", "Diphthongs"],
        ["MEDIUM", "Schwa [ə] is a", ["mid central vowel", "high front vowel", "low back vowel", "nasal vowel"], "A", "Unstressed.", "Vowels"],
        ["MEDIUM", "The cardinal vowel system was developed by", ["Daniel Jones", "Henry Sweet", "Peter Ladefoged", "Roman Jakobson"], "A", "Reference vowels.", "Vowels"],
        ["HARD", "The first formant (F1) of a vowel is", ["inversely related to tongue height", "directly related to height", "related to rounding only", "constant across vowels"], "A", "Acoustics.", "Acoustics"],
        ["HARD", "[u] as in 'food' is", ["high back rounded", "high front rounded", "low front unrounded", "mid back unrounded"], "A", "Classification.", "Vowels"],
      ],
    },
    "Phonation and airstream mechanisms": {
      lesson: [
        { id: "txt", type: "text", heading: "Phonation", body: "The larynx controls phonation: voiceless (open glottis), voiced (vibrating vocal folds), breathy voice/murmur (Hindi voiced aspirates bʱ dʱ gʱ), creaky voice, and glottal stop. Voice onset time (VOT) distinguishes voiced, voiceless unaspirated and voiceless aspirated stops; Hindi contrasts four series: p, pʰ, b, bʱ." },
        { id: "air", type: "table", caption: "Airstream mechanisms", headers: ["Mechanism", "Sounds"], rows: [["Pulmonic egressive", "Most speech sounds in all languages"], ["Glottalic egressive", "Ejectives (e.g. in Amharic, Georgian)"], ["Glottalic ingressive", "Implosives (e.g. Sindhi, Hausa)"], ["Velaric ingressive", "Clicks (Zulu, Xhosa, Khoisan languages)"]] },
      ],
      mcqs: [
        ["EASY", "Most speech sounds use the", ["pulmonic egressive airstream", "velaric ingressive airstream", "glottalic ingressive airstream", "glottalic egressive airstream"], "A", "Lungs.", "Airstream"],
        ["EASY", "Voiced sounds are produced with", ["vibrating vocal folds", "an open glottis", "a closed velum only", "lip rounding"], "A", "Phonation.", "Phonation"],
        ["MEDIUM", "Clicks are produced with a", ["velaric ingressive airstream", "pulmonic egressive airstream", "glottalic egressive airstream", "nasal airstream"], "A", "Mechanism.", "Airstream"],
        ["MEDIUM", "Hindi bʱ, dʱ, gʱ are produced with", ["breathy voice (murmur)", "creaky voice", "voicelessness", "ejective release"], "A", "Voiced aspirates.", "Phonation"],
        ["HARD", "Sindhi implosives use the", ["glottalic ingressive airstream", "velaric ingressive airstream", "pulmonic ingressive airstream", "glottalic egressive airstream"], "A", "Larynx lowered.", "Airstream"],
        ["HARD", "Voice onset time distinguishes", ["voiced, unaspirated and aspirated stops", "vowel heights", "tones", "places of articulation"], "A", "Timing of voicing.", "Phonation"],
      ],
    },
    "Acoustic phonetics": {
      lesson: [
        { id: "txt", type: "text", heading: "Sound as waves", body: "Speech is analysed in terms of frequency (Hz; perceived as pitch), amplitude (perceived as loudness) and duration. The source–filter theory: the larynx provides a source (fundamental frequency F0 with harmonics) filtered by the vocal tract's resonances, the formants. Vowels are identified by F1 and F2; consonants by bursts, formant transitions, frication noise and nasal formants. Spectrograms display time, frequency and intensity; waveforms show amplitude over time. Software such as Praat is used for analysis." },
      ],
      mcqs: [
        ["EASY", "The perceptual correlate of fundamental frequency is", ["pitch", "loudness", "duration", "timbre only"], "A", "F0.", "Acoustics"],
        ["EASY", "Resonant frequencies of the vocal tract are called", ["formants", "harmonics", "bursts", "phonemes"], "A", "Definition.", "Formants"],
        ["MEDIUM", "In the source–filter theory, the filter is the", ["vocal tract", "larynx", "lungs", "auditory nerve"], "A", "Fant.", "Theory"],
        ["MEDIUM", "A spectrogram displays", ["frequency against time with intensity as darkness", "amplitude only", "articulators", "phonemes"], "A", "Visualisation.", "Tools"],
        ["HARD", "Fricatives appear on spectrograms as", ["aperiodic noise", "clear formants", "silence only", "a single harmonic"], "A", "Turbulence.", "Consonants"],
        ["HARD", "Place of articulation of stops is cued mainly by", ["formant transitions into the vowel", "F0 level", "vowel length", "loudness"], "A", "Locus.", "Consonants"],
      ],
    },
    "Speech perception and the auditory system": {
      lesson: [
        { id: "aud", type: "text", heading: "Hearing", body: "Sound passes through the outer ear (pinna, canal) to the eardrum, middle ear ossicles (malleus, incus, stapes) that amplify it, and the cochlea in the inner ear, where the basilar membrane performs frequency analysis (tonotopic: high frequencies at the base) and hair cells convert vibrations to neural signals carried by the auditory nerve to the auditory cortex. Human hearing spans about 20–20,000 Hz." },
        { id: "per", type: "text", heading: "Perception", body: "Listeners use multiple cues (VOT, formant transitions, duration). Categorical perception: continua (e.g. /ba/–/pa/) are heard as discrete categories with sharper discrimination at boundaries. The McGurk effect shows visual input influences heard speech. Infants discriminate non-native contrasts but lose this by about 10–12 months (Werker). Motor theory and exemplar models are competing accounts." },
      ],
      mcqs: [
        ["EASY", "Frequency analysis in the ear takes place in the", ["cochlea", "pinna", "eardrum only", "auditory canal"], "A", "Basilar membrane.", "Auditory system"],
        ["EASY", "The range of human hearing is roughly", ["20–20,000 Hz", "1–100 Hz", "100–1000 Hz", "20,000–100,000 Hz"], "A", "Range.", "Auditory system"],
        ["MEDIUM", "Hearing a continuum of sounds as discrete categories is", ["categorical perception", "the McGurk effect", "assimilation", "coarticulation"], "A", "Liberman.", "Perception"],
        ["MEDIUM", "The McGurk effect shows that speech perception is influenced by", ["visual information", "spelling", "grammar", "word frequency only"], "A", "Audiovisual.", "Perception"],
        ["HARD", "Infants typically lose sensitivity to non-native contrasts by about", ["10–12 months", "1 month", "5 years", "puberty"], "A", "Werker and Tees.", "Perception"],
        ["HARD", "The middle ear ossicles mainly", ["amplify and transmit vibrations to the cochlea", "analyse frequency", "convert sound to neural signals", "control balance"], "A", "Impedance matching.", "Auditory system"],
      ],
    },
    "IPA and phonetic transcription": {
      lesson: [
        { id: "txt", type: "text", heading: "The IPA", body: "The International Phonetic Alphabet (International Phonetic Association, 1886 onwards) gives one symbol per sound across languages. The chart has pulmonic consonants (place by manner, voiceless left, voiced right), non-pulmonic consonants, vowels on a quadrilateral, diacritics (aspiration ʰ, nasalisation ˜, dental ̪) and suprasegmentals (primary stress ˈ, length ː, tone marks). Broad (phonemic) transcription uses slashes /kæt/; narrow (phonetic) transcription uses square brackets with detail [kʰæt]." },
      ],
      mcqs: [
        ["EASY", "Phonemic transcription is written between", ["slashes / /", "square brackets [ ]", "angle brackets < >", "braces { }"], "A", "Convention.", "Transcription"],
        ["EASY", "The IPA diacritic ʰ marks", ["aspiration", "nasalisation", "length", "stress"], "A", "Diacritic.", "IPA"],
        ["MEDIUM", "Narrow transcription differs from broad transcription by", ["showing more phonetic detail", "using spelling", "ignoring allophones", "omitting vowels"], "A", "Detail.", "Transcription"],
        ["MEDIUM", "The IPA symbol ː indicates", ["length", "stress", "tone", "syllable boundary"], "A", "Suprasegmental.", "IPA"],
        ["HARD", "In the IPA consonant chart, voiced sounds appear", ["on the right within each cell", "on the left within each cell", "in a separate chart", "only as diacritics"], "A", "Layout.", "IPA"],
        ["HARD", "The symbol [ʃ] represents", ["a voiceless post-alveolar fricative", "a voiced palatal stop", "a velar nasal", "a retroflex flap"], "A", "As in 'ship'.", "IPA"],
      ],
    },
    "Phonemes, allophones and distribution": {
      lesson: [
        { id: "txt", type: "text", heading: "Phonemic analysis", body: "A phoneme is an abstract contrastive unit; allophones are its predictable variants. Minimal pairs (pin/bin) show contrast. Sounds in complementary distribution (never in the same environment) are allophones of one phoneme if phonetically similar: English [pʰ] occurs syllable-initially before stressed vowels, [p] after [s] ('spin'). Free variation: interchangeable without changing meaning (released and unreleased final stops). The same two sounds may be allophones in one language and separate phonemes in another (aspiration is phonemic in Hindi: pal/pʰal)." },
        { id: "ex", type: "example", title: "Analysis", question: "In a language, [s] appears only before [i] and [ʃ] elsewhere; no minimal pairs.", steps: ["Complementary distribution", "Phonetically similar"], answer: "Allophones of one phoneme" },
      ],
      mcqs: [
        ["EASY", "A pair of words differing in only one sound and meaning is a", ["minimal pair", "homophone", "allophone", "morpheme"], "A", "Definition.", "Contrast"],
        ["EASY", "Predictable variants of a phoneme are", ["allophones", "allomorphs", "morphemes", "graphemes"], "A", "Definition.", "Allophones"],
        ["MEDIUM", "Sounds that never occur in the same environment are in", ["complementary distribution", "contrastive distribution", "free variation", "minimal pairs"], "A", "Definition.", "Distribution"],
        ["MEDIUM", "In English, [pʰ] and [p] are", ["allophones of /p/", "separate phonemes", "free variants always", "different morphemes"], "A", "Aspiration predictable.", "Allophones"],
        ["HARD", "Hindi पल and फल show that aspiration in Hindi is", ["phonemic", "allophonic", "free variation", "irrelevant"], "A", "Minimal pair.", "Contrast"],
        ["HARD", "Two sounds in complementary distribution are not treated as one phoneme if they are", ["phonetically dissimilar (like English [h] and [ŋ])", "both voiceless", "both stops", "in free variation"], "A", "Phonetic similarity.", "Distribution"],
      ],
    },
    "Distinctive features and phonological processes": {
      lesson: [
        { id: "df", type: "text", heading: "Distinctive features", body: "Jakobson and later Chomsky and Halle (The Sound Pattern of English, 1968) decomposed segments into binary features such as [±voice], [±nasal], [±continuant], [±sonorant], [±consonantal], [±high], [±back], [±round]. Natural classes share features ([−sonorant] = obstruents). Rules are written A → B / C __ D." },
        { id: "pr", type: "table", caption: "Processes", headers: ["Process", "Example"], rows: [["Assimilation", "in + possible → impossible (place); nasal place assimilation"], ["Dissimilation", "Latin -alis → -aris after l (militaris)"], ["Deletion (elision)", "'family' → [fæmli]"], ["Epenthesis (insertion)", "Hindi स्कूल → [ɪskuːl]"], ["Metathesis", "'ask' → 'aks'"], ["Neutralisation", "German final devoicing: Rad/Rat both [ʁaːt]"], ["Lenition, fortition", "Weakening/strengthening of consonants"], ["Vowel harmony", "Turkish suffix vowels agree with stem"], ["Tone sandhi", "Mandarin third-tone change"]] },
      ],
      mcqs: [
        ["EASY", "'in' + 'possible' becoming 'impossible' shows", ["assimilation", "dissimilation", "metathesis", "epenthesis"], "A", "Place.", "Processes"],
        ["EASY", "Inserting a vowel, as in Hindi [ɪskuːl] for 'school', is", ["epenthesis", "deletion", "metathesis", "assimilation"], "A", "Insertion.", "Processes"],
        ["MEDIUM", "The Sound Pattern of English was written by", ["Chomsky and Halle", "Jakobson and Halle", "Trubetzkoy", "Prince and Smolensky"], "A", "1968.", "Features"],
        ["MEDIUM", "German final devoicing is an example of", ["neutralisation", "vowel harmony", "metathesis", "tone sandhi"], "A", "Contrast lost.", "Processes"],
        ["HARD", "The natural class [−sonorant] consists of", ["obstruents (stops, fricatives, affricates)", "vowels", "nasals and liquids", "glides"], "A", "Features.", "Features"],
        ["HARD", "'ask' pronounced 'aks' illustrates", ["metathesis", "lenition", "dissimilation", "deletion"], "A", "Reordering.", "Processes"],
      ],
    },
    "Syllable structure": {
      lesson: [
        { id: "txt", type: "text", heading: "Components", body: "A syllable has an onset and a rhyme; the rhyme consists of the nucleus (usually a vowel) and coda. CV is universal; languages differ in permitted onsets and codas (phonotactics): English allows 'strengths' (CCCVCCCC), Japanese is largely CV(N). The Sonority Sequencing Principle: sonority rises towards the nucleus and falls after it (vowels > glides > liquids > nasals > fricatives > stops). Maximal Onset Principle: intervocalic consonants are syllabified as onsets where phonotactics allow. Syllable weight (light CV vs heavy CVV, CVC) influences stress." },
      ],
      mcqs: [
        ["EASY", "The obligatory part of most syllables is the", ["nucleus", "onset", "coda", "rhyme only"], "A", "Peak.", "Structure"],
        ["EASY", "In 'cat', the coda is", ["[t]", "[k]", "[æ]", "[kæ]"], "A", "After nucleus.", "Structure"],
        ["MEDIUM", "The Sonority Sequencing Principle states that sonority", ["rises towards the nucleus and falls after it", "falls towards the nucleus", "is constant", "is highest at edges"], "A", "Principle.", "Sonority"],
        ["MEDIUM", "The most sonorous segments are", ["vowels", "stops", "fricatives", "nasals"], "A", "Hierarchy.", "Sonority"],
        ["HARD", "Syllabifying 'extra' as ek.stra rather than eks.tra follows the", ["Maximal Onset Principle", "Obligatory Contour Principle", "Elsewhere Condition", "Projection Principle"], "A", "Onsets first.", "Syllabification"],
        ["HARD", "A heavy syllable typically has", ["a long vowel or a coda", "a single short vowel and no coda", "no nucleus", "a complex onset only"], "A", "Weight.", "Weight"],
      ],
    },
    "Suprasegmentals: stress, tone and intonation": {
      lesson: [
        { id: "txt", type: "text", heading: "Prosody", body: "Suprasegmentals span more than one segment. Stress: relative prominence (loudness, length, pitch); can be fixed (Finnish first syllable, Polish penultimate) or free and contrastive (English 'record' noun vs verb). Tone: lexical pitch distinguishes words in tone languages (Mandarin's four tones: mā, má, mǎ, mà; Punjabi has lexical tone in many words). Intonation: pitch over phrases conveys sentence type, focus and attitude (rising for yes–no questions in English). Rhythm: stress-timed (English) versus syllable-timed (French, many Indian languages) versus mora-timed (Japanese)." },
      ],
      mcqs: [
        ["EASY", "A language where pitch distinguishes word meanings is a", ["tone language", "stress language", "intonation language only", "click language"], "A", "Definition.", "Tone"],
        ["EASY", "The noun 'REcord' and verb 'reCORD' differ in", ["stress", "tone", "vowel harmony", "aspiration"], "A", "Contrastive stress.", "Stress"],
        ["MEDIUM", "Mandarin has how many main lexical tones?", ["four", "two", "six", "nine"], "A", "Plus neutral.", "Tone"],
        ["MEDIUM", "English is usually described as", ["stress-timed", "syllable-timed", "mora-timed", "tone-timed"], "A", "Rhythm.", "Rhythm"],
        ["HARD", "Among Indian languages, lexical tone is notably found in", ["Punjabi", "Hindi", "Tamil", "Bengali"], "A", "From lost voiced aspirates.", "Tone"],
        ["HARD", "Polish word stress falls regularly on the", ["penultimate syllable", "first syllable", "final syllable", "antepenultimate syllable"], "A", "Fixed stress.", "Stress"],
      ],
    },
    "Generative and lexical phonology": {
      lesson: [
        { id: "gp", type: "text", heading: "Generative phonology", body: "SPE (Chomsky and Halle 1968): abstract underlying representations are mapped to surface forms by ordered rules. Rule ordering relations: feeding, bleeding, counterfeeding, counterbleeding. Example: English 'electric/electricity' [k]→[s] (velar softening) relates forms to one underlying stem. Debates concern abstractness." },
        { id: "lp", type: "text", heading: "Lexical phonology", body: "Kiparsky and Mohanan (1982) split phonology into lexical rules applying within the lexicon in levels/strata interleaved with morphology (level 1: stress-shifting affixes like -ity; level 2: neutral affixes like -ness) and post-lexical rules applying across words. Lexical rules are structure-preserving, can have exceptions and apply cyclically; post-lexical rules are automatic and exceptionless. Mohanan applied it to Malayalam." },
      ],
      mcqs: [
        ["EASY", "Generative phonology maps underlying representations to surface forms by", ["ordered rules", "constraints only", "analogy", "borrowing"], "A", "SPE.", "Generative"],
        ["EASY", "Lexical phonology was developed by", ["Kiparsky and Mohanan", "Prince and Smolensky", "Goldsmith", "Trubetzkoy"], "A", "1982.", "Lexical phonology"],
        ["MEDIUM", "When one rule creates the environment for another, the order is", ["feeding", "bleeding", "counterfeeding", "counterbleeding"], "A", "Ordering.", "Generative"],
        ["MEDIUM", "In lexical phonology, '-ity' (stress-shifting) attaches at", ["level 1", "level 2", "post-lexical level", "the phrase level"], "A", "Strata.", "Lexical phonology"],
        ["HARD", "Post-lexical rules are typically", ["automatic and exceptionless", "lexically restricted", "structure-preserving only", "cyclic within words"], "A", "Properties.", "Lexical phonology"],
        ["HARD", "The [k]–[s] alternation in electric/electricity is an example of", ["velar softening", "final devoicing", "vowel harmony", "tone sandhi"], "A", "SPE rule.", "Generative"],
      ],
    },
    "Autosegmental phonology, prosodic morphology and optimality theory": {
      lesson: [
        { id: "auto", type: "text", heading: "Non-linear phonology", body: "Autosegmental phonology (Goldsmith 1976) places features such as tone on separate tiers linked by association lines, explaining tone stability, spreading and floating tones; the Obligatory Contour Principle bans adjacent identical elements. Metrical phonology represents stress with grids and feet. Prosodic morphology (McCarthy and Prince) explains templatic phenomena such as reduplication and Arabic root-and-pattern morphology via prosodic units (mora, syllable, foot)." },
        { id: "ot", type: "text", heading: "Optimality Theory", body: "OT (Prince and Smolensky 1993) replaces rules with ranked, violable universal constraints. GEN generates candidates; EVAL chooses the optimal candidate by the constraint ranking. Constraints are markedness (e.g. NOCODA, *COMPLEX) and faithfulness (MAX: no deletion, DEP: no insertion, IDENT). Languages differ only in ranking; tableaux display evaluations." },
      ],
      mcqs: [
        ["EASY", "Optimality Theory was proposed by", ["Prince and Smolensky", "Chomsky and Halle", "Kiparsky and Mohanan", "Goldsmith"], "A", "1993.", "OT"],
        ["EASY", "Autosegmental phonology treats tone as", ["on a separate tier", "a segmental feature only", "irrelevant", "a morpheme always"], "A", "Tiers.", "Autosegmental"],
        ["MEDIUM", "In OT, constraints are", ["ranked and violable", "inviolable rules", "ordered rewrite rules", "language-specific only"], "A", "Theory.", "OT"],
        ["MEDIUM", "The faithfulness constraint against deletion is", ["MAX", "DEP", "NOCODA", "ONSET"], "A", "Correspondence.", "OT"],
        ["HARD", "The Obligatory Contour Principle prohibits", ["adjacent identical elements on a tier", "complex onsets", "codas", "long vowels"], "A", "OCP.", "Autosegmental"],
        ["HARD", "Prosodic morphology explains reduplication using units such as", ["mora, syllable and foot", "phrase and clause", "noun and verb", "word and sentence"], "A", "Templates.", "Prosodic morphology"],
      ],
    },
  },

  Morphology: {
    "Morphemes, allomorphs and morpheme types": {
      lesson: [
        { id: "txt", type: "text", heading: "Units", body: "A morpheme is the smallest meaningful (or grammatical) unit; allomorphs are its variant forms, conditioned phonologically (English plural /-s, -z, -ɪz/), morphologically (oxen) or lexically. A morph is a concrete realisation. Zero morphs (sheep plural) and suppletion (go/went, good/better) are special cases." },
        { id: "tab", type: "table", caption: "Types", headers: ["Type", "Example"], rows: [["Free vs bound", "book vs -s, un-"], ["Root, stem, base", "Root: core (cycl-); stem: form to which inflections attach"], ["Affixes", "Prefix (un-), suffix (-ness), infix (Tagalog -um-), circumfix (German ge-...-t)"], ["Lexical vs grammatical (functional)", "Content words vs articles, tense markers"], ["Cranberry morpheme", "Occurs in only one word (cran-)"], ["Portmanteau", "One form for several morphemes (French au = à + le)"]] },
      ],
      mcqs: [
        ["EASY", "The smallest meaningful unit of language is the", ["morpheme", "phoneme", "syllable", "word"], "A", "Definition.", "Morpheme"],
        ["EASY", "'-s' in 'books' is a", ["bound morpheme", "free morpheme", "root", "phoneme only"], "A", "Cannot stand alone.", "Types"],
        ["MEDIUM", "The English plural forms /-s/, /-z/ and /-ɪz/ are", ["phonologically conditioned allomorphs", "separate morphemes", "free variants", "suppletive forms"], "A", "Allomorphy.", "Allomorphs"],
        ["MEDIUM", "go/went is an example of", ["suppletion", "infixation", "reduplication", "zero morph"], "A", "Unrelated forms.", "Allomorphs"],
        ["HARD", "'cran-' in 'cranberry' is a", ["cranberry (unique) morpheme", "portmanteau morph", "infix", "free root"], "A", "Occurs once.", "Types"],
        ["HARD", "German ge-...-t in 'gesagt' is a", ["circumfix", "infix", "prefix only", "suffix only"], "A", "Surrounds stem.", "Types"],
      ],
    },
    "Inflection and derivation": {
      lesson: [
        { id: "tab", type: "table", caption: "Contrasts", headers: ["Inflection", "Derivation"], rows: [["Creates forms of the same lexeme (walk, walks, walked)", "Creates new lexemes (happy → happiness)"], ["Does not change word class", "Often changes word class"], ["Highly productive, regular, obligatory for syntax", "Less regular, gaps (curiosity but *furiosity)"], ["Occurs outside derivation (nation-al-ise-s)", "Closer to the root"], ["Relevant to syntax (agreement, case, tense)", "Relevant to lexicon"]] },
        { id: "eng", type: "callout", variant: "note", body: "English has only eight inflectional suffixes: plural -s, possessive -'s, 3sg present -s, past -ed, past participle -en/-ed, progressive -ing, comparative -er, superlative -est." },
      ],
      mcqs: [
        ["EASY", "'happy → happiness' illustrates", ["derivation", "inflection", "compounding", "clipping"], "A", "New lexeme.", "Derivation"],
        ["EASY", "'walk → walked' illustrates", ["inflection", "derivation", "back-formation", "blending"], "A", "Same lexeme.", "Inflection"],
        ["MEDIUM", "The number of inflectional suffixes in English is usually given as", ["eight", "three", "twenty", "fifteen"], "A", "Inventory.", "Inflection"],
        ["MEDIUM", "Derivational affixes typically occur", ["closer to the root than inflectional affixes", "outside inflectional affixes", "only as prefixes", "only in compounds"], "A", "Ordering.", "Derivation"],
        ["HARD", "Which is an inflectional suffix?", ["-est in 'tallest'", "-ness in 'kindness'", "-er in 'teacher'", "-ise in 'modernise'"], "A", "Superlative.", "Inflection"],
        ["HARD", "Inflection differs from derivation in being", ["relevant to syntax and highly productive", "class-changing", "idiosyncratic", "always prefixal"], "A", "Criteria.", "Contrast"],
      ],
    },
    "Compounding and other word-formation processes": {
      lesson: [
        { id: "tab", type: "table", caption: "Processes", headers: ["Process", "Example"], rows: [["Compounding", "blackboard; endocentric (head inside: greenhouse is a house), exocentric (pickpocket), copulative/dvandva (Hindi mātā-pitā)"], ["Conversion (zero derivation)", "a google → to google"], ["Blending", "smog, brunch"], ["Clipping", "lab, phone"], ["Acronym, initialism", "NASA; BBC"], ["Back-formation", "edit from editor"], ["Reduplication", "Hindi khānā-vānā (echo), full reduplication in Indonesian"], ["Coinage, eponym, borrowing", "Kleenex; sandwich; loanwords"]] },
      ],
      mcqs: [
        ["EASY", "'brunch' is an example of", ["blending", "clipping", "compounding", "conversion"], "A", "Breakfast + lunch.", "Processes"],
        ["EASY", "'edit' from 'editor' is", ["back-formation", "blending", "acronym", "conversion"], "A", "Removal of supposed affix.", "Processes"],
        ["MEDIUM", "'pickpocket' is an", ["exocentric compound", "endocentric compound", "acronym", "blend"], "A", "Not a pocket.", "Compounding"],
        ["MEDIUM", "Using 'google' as a verb is", ["conversion", "clipping", "back-formation", "coinage only"], "A", "Zero derivation.", "Processes"],
        ["HARD", "Hindi 'chāy-vāy' is an example of", ["echo reduplication", "blending", "clipping", "infixation"], "A", "South Asian feature.", "Reduplication"],
        ["HARD", "The Sanskrit term for a copulative compound such as mātā-pitā is", ["dvandva", "tatpuruṣa", "bahuvrīhi", "avyayībhāva"], "A", "Compound types.", "Compounding"],
      ],
    },
    "Constraints on word formation and morphological ambiguity": {
      lesson: [
        { id: "txt", type: "text", heading: "Constraints", body: "Word formation is restricted: phonological (-en attaches to monosyllabic stems ending in obstruents: blacken, *greenen), morphological (Latinate affixes like -ity prefer Latinate bases), semantic and pragmatic constraints, and blocking (an existing word blocks a derived synonym: 'thief' blocks *stealer, 'went' blocks *goed). Level ordering (affix ordering) restricts sequences." },
        { id: "amb", type: "text", heading: "Ambiguity", body: "Lexical ambiguity: a word has multiple meanings (bank). Structural (morphological) ambiguity: different bracketings of the same morphemes give different meanings — 'unlockable' = [un-[lockable]] 'cannot be locked' or [[unlock]-able] 'can be unlocked'. Compounds can also be ambiguous ('French teacher')." },
      ],
      mcqs: [
        ["EASY", "'unlockable' has two meanings because of", ["different internal structures", "two pronunciations", "spelling", "stress"], "A", "Bracketing.", "Ambiguity"],
        ["EASY", "'bank' meaning riverside or financial institution shows", ["lexical ambiguity", "structural ambiguity", "suppletion", "blocking"], "A", "Polysemy/homonymy.", "Ambiguity"],
        ["MEDIUM", "The existence of 'thief' preventing '*stealer' is", ["blocking", "back-formation", "suppletion", "clipping"], "A", "Aronoff.", "Constraints"],
        ["MEDIUM", "'*greenen' is ruled out because -en attaches to stems ending in", ["obstruents", "nasals", "vowels", "liquids only"], "A", "Phonological constraint.", "Constraints"],
        ["HARD", "In [un-[lockable]], the meaning is", ["not able to be locked", "able to be unlocked", "locked again", "always locked"], "A", "Negation of adjective.", "Ambiguity"],
        ["HARD", "'French teacher' is ambiguous between", ["a teacher who is French and a teacher of French", "two pronunciations", "two spellings", "a noun and a verb"], "A", "Compound structure.", "Ambiguity"],
      ],
    },
    "Morphology–phonology interface": {
      lesson: [
        { id: "txt", type: "text", heading: "Morphophonology", body: "Morphological operations trigger phonological changes (morphophonemic alternations): English plural and past allomorphy, stress shift (phótograph → photógraphy), trisyllabic laxing (divine/divinity), velar softening (electric/electricity), Sanskrit sandhi (internal and external), Turkish vowel harmony across suffixes, Hindi schwa deletion in compounds and derived forms. Lexical phonology models this interaction through levels. Phonology can also condition morphology (phonologically conditioned allomorphy, prosodic constraints on reduplication)." },
      ],
      mcqs: [
        ["EASY", "Sound changes triggered by combining morphemes are called", ["morphophonemic alternations", "syntactic movements", "semantic shifts", "borrowings"], "A", "Definition.", "Interface"],
        ["EASY", "Sanskrit sandhi involves", ["sound changes at morpheme and word boundaries", "word order", "case marking only", "lexical meaning"], "A", "Joining.", "Sandhi"],
        ["MEDIUM", "'divine/divinity' illustrates", ["trisyllabic laxing", "final devoicing", "nasal assimilation", "tone sandhi"], "A", "Vowel shortening.", "Alternations"],
        ["MEDIUM", "'phótograph' → 'photógraphy' shows", ["stress shift triggered by suffixation", "vowel harmony", "reduplication", "suppletion"], "A", "Level 1 affix.", "Alternations"],
        ["HARD", "Turkish suffix vowels agreeing with stem vowels show", ["vowel harmony across the morphology–phonology interface", "suppletion", "metathesis", "infixation"], "A", "ev-ler vs kız-lar.", "Interface"],
        ["HARD", "Allomorph selection based on the sound shape of the base is", ["phonologically conditioned allomorphy", "lexically conditioned allomorphy", "blocking", "conversion"], "A", "Definition.", "Interface"],
      ],
    },
    "The mental lexicon": {
      lesson: [
        { id: "txt", type: "text", heading: "Words in the mind", body: "The mental lexicon stores knowledge of words: form (phonology, orthography), meaning, syntactic category and argument structure, and morphological relations. Debates: full listing versus decomposition — are complex words stored whole or computed from morphemes? Dual-route models (Pinker's 'Words and Rules'): regular forms (walked) are computed by rule, irregular forms (went) stored. Evidence: frequency effects, priming (morphological priming: 'teacher' primes 'teach'), lexical decision tasks, speech errors (stranding: 'a weekend for maniacs' → 'a maniac for weekends'), tip-of-the-tongue states, and aphasia (agrammatic patients lose regular inflection)." },
      ],
      mcqs: [
        ["EASY", "The mental lexicon is", ["the mental store of word knowledge", "a printed dictionary", "the grammar of syntax", "a phonetic chart"], "A", "Definition.", "Lexicon"],
        ["EASY", "A task asking whether a letter string is a real word is a", ["lexical decision task", "picture naming task", "grammaticality judgement", "eye-tracking only"], "A", "Method.", "Methods"],
        ["MEDIUM", "Pinker's 'Words and Rules' theory claims that regular past tenses are", ["computed by rule", "stored as wholes", "learned by imitation only", "suppletive"], "A", "Dual route.", "Models"],
        ["MEDIUM", "'teacher' speeding recognition of 'teach' is evidence of", ["morphological priming", "phonological deletion", "blocking", "semantic bleaching"], "A", "Decomposition.", "Methods"],
        ["HARD", "Speech errors in which affixes stay in place while stems move ('stranding') suggest", ["morphemes are processed separately", "words are unanalysable", "syntax is absent", "phonemes do not exist"], "A", "Garrett.", "Evidence"],
        ["HARD", "The full-listing hypothesis holds that complex words are", ["stored whole in the lexicon", "always decomposed", "never stored", "processed only by syntax"], "A", "Butterworth.", "Models"],
      ],
    },
    "Theories of morphology": {
      lesson: [
        { id: "tab", type: "table", caption: "Approaches", headers: ["Theory", "Key claim"], rows: [["Item-and-Arrangement", "Words are sequences of morphemes (American structuralism)"], ["Item-and-Process", "Words formed by processes applied to bases"], ["Word-and-Paradigm / paradigm-based", "Whole words and paradigms are basic; realisational rules (Matthews, Stump's Paradigm Function Morphology)"], ["Lexicalist hypothesis", "Word formation happens in the lexicon, not syntax (Chomsky 1970 'Remarks', Lexical Integrity)"], ["Distributed Morphology", "Halle and Marantz (1993): 'syntax all the way down'; late insertion of vocabulary items; impoverishment and fusion"], ["Construction Morphology", "Booij: word-formation schemas pairing form and meaning, with inheritance"]] },
      ],
      mcqs: [
        ["EASY", "Distributed Morphology was proposed by", ["Halle and Marantz", "Prince and Smolensky", "Kiparsky and Mohanan", "Bresnan and Kaplan"], "A", "1993.", "DM"],
        ["EASY", "Construction Morphology is associated with", ["Geert Booij", "Noam Chomsky", "Morris Halle", "Ray Jackendoff only"], "A", "2010.", "Construction"],
        ["MEDIUM", "Distributed Morphology's 'late insertion' means", ["phonological forms are inserted after syntax", "words are inserted before syntax", "morphology precedes phonology", "no syntax exists"], "A", "Vocabulary items.", "DM"],
        ["MEDIUM", "The lexicalist hypothesis holds that", ["word formation occurs in the lexicon, not syntax", "syntax builds all words", "morphemes do not exist", "words have no structure"], "A", "Chomsky 1970.", "Lexicalism"],
        ["HARD", "Word-and-Paradigm models are especially suited to", ["fusional languages with cumulative exponence", "isolating languages only", "phonology", "pragmatics"], "A", "Latin, Sanskrit.", "Paradigm-based"],
        ["HARD", "Item-and-Arrangement treats words as", ["linear sequences of morphemes", "outputs of processes", "paradigm cells", "constructions with schemas"], "A", "Hockett.", "Models"],
      ],
    },
  },

  Syntax: {
    "Constituents, phrase structure rules and X-bar theory": {
      lesson: [
        { id: "txt", type: "text", heading: "Phrase structure", body: "Sentences are hierarchically organised into constituents (phrases). Phrase structure rules (S → NP VP, VP → V NP, NP → Det N) generate tree structures; trees show dominance and precedence. X-bar theory generalises: every phrase XP has a head X, with specifier, complement and adjunct positions: XP → Spec X'; X' → X' Adjunct; X' → X Complement. Heads determine category (endocentricity). Head parameter: head-initial (English VO) versus head-final (Hindi, Japanese OV)." },
        { id: "f", type: "formula", label: "X-bar schema", expression: "XP → (Spec) X';  X' → X' (Adjunct);  X' → X (Complement)" },
      ],
      mcqs: [
        ["EASY", "The head of a noun phrase is a", ["noun", "verb", "determiner always", "preposition"], "A", "Endocentricity.", "Phrase structure"],
        ["EASY", "Tree diagrams represent", ["hierarchical constituent structure", "sound waves", "word meanings only", "spelling"], "A", "Syntax.", "Constituents"],
        ["MEDIUM", "In X-bar theory, the complement is sister to", ["the head X", "XP", "the specifier", "the adjunct"], "A", "Schema.", "X-bar"],
        ["MEDIUM", "Hindi is described as", ["head-final", "head-initial", "headless", "verb-initial"], "A", "SOV, postpositions.", "Head parameter"],
        ["HARD", "Adjuncts in X-bar theory attach as", ["sisters to X' and daughters of X'", "sisters to the head", "specifiers of XP", "heads"], "A", "Recursion at X'.", "X-bar"],
        ["HARD", "The head parameter accounts for differences in", ["word order across languages", "phoneme inventories", "tone", "lexical meaning"], "A", "Principles and parameters.", "Head parameter"],
      ],
    },
    "Constituency diagnostics": {
      lesson: [
        { id: "tab", type: "table", caption: "Tests", headers: ["Test", "Example"], rows: [["Substitution (pro-form)", "[The old man] left → He left; do so for VP"], ["Movement / topicalisation", "[That book], I like"], ["Clefting", "It was [the old man] who left"], ["Coordination", "[The man] and [the woman] left"], ["Fragment answer", "Who left? — [The old man]"], ["Ellipsis", "John will [read the book] and Mary will too"], ["Pseudo-cleft", "What John did was [read the book]"]] },
      ],
      mcqs: [
        ["EASY", "Replacing 'the old man' with 'he' is a", ["substitution test", "movement test", "clefting test", "deletion of phonemes"], "A", "Pro-form.", "Tests"],
        ["EASY", "Constituency tests determine", ["which strings form phrases", "word meanings", "sound changes", "spelling rules"], "A", "Purpose.", "Tests"],
        ["MEDIUM", "'It was the book that John read' applies the", ["cleft test", "coordination test", "ellipsis test", "substitution test"], "A", "Clefting.", "Tests"],
        ["MEDIUM", "The pro-form used to test VP constituency in English is", ["do so", "it", "one only", "there"], "A", "VP substitution.", "Tests"],
        ["HARD", "If 'read the book' can be omitted in 'Mary will too', it is a", ["constituent (VP ellipsis)", "non-constituent", "phoneme", "clause boundary"], "A", "Ellipsis test.", "Tests"],
        ["HARD", "Coordination tests can mislead because", ["non-constituents sometimes coordinate", "constituents never coordinate", "they only test words", "they apply only to nouns"], "A", "Right-node raising.", "Tests"],
      ],
    },
    "Movement and syntactic processes": {
      lesson: [
        { id: "txt", type: "text", heading: "Transformations", body: "Generative grammar relates surface forms to underlying structures by movement. Types: head movement (V-to-T, T-to-C in English questions: 'Will you go?'), A-movement (to argument positions: passive, raising — 'John seems [t to be happy]'), and A'-movement (wh-movement, topicalisation, relativisation). Movement leaves traces or copies. Constraints: island constraints (Ross 1967: complex NP, coordinate structure, wh-islands), subjacency, and the Empty Category Principle. Wh-in-situ languages (Hindi, Chinese) do not overtly move question words." },
      ],
      mcqs: [
        ["EASY", "Moving a question word to the start of a clause is", ["wh-movement", "head movement", "raising", "scrambling"], "A", "A'-movement.", "Movement"],
        ["EASY", "Hindi questions such as 'tum kyā khā rahe ho?' show", ["wh-in-situ", "obligatory wh-fronting", "V2 order", "do-support"], "A", "No fronting.", "Wh"],
        ["MEDIUM", "In 'John seems to be happy', 'John' has undergone", ["raising (A-movement)", "wh-movement", "head movement", "topicalisation"], "A", "Subject-to-subject.", "Movement"],
        ["MEDIUM", "Subject–auxiliary inversion in English questions is an instance of", ["T-to-C head movement", "wh-movement", "passivisation", "extraposition"], "A", "Head movement.", "Movement"],
        ["HARD", "Island constraints were first systematically described by", ["John Ross", "Noam Chomsky in 1957", "Joan Bresnan", "Richard Kayne"], "A", "1967 dissertation.", "Constraints"],
        ["HARD", "'*What did you meet the man who bought?' violates the", ["complex NP constraint", "binding principle A", "theta criterion", "case filter"], "A", "Relative clause island.", "Constraints"],
      ],
    },
    "Theta theory and argument structure": {
      lesson: [
        { id: "txt", type: "text", heading: "Arguments and roles", body: "Predicates select arguments (argument structure / subcategorisation): intransitive (sleep: one), transitive (hit: two), ditransitive (give: three). Thematic (theta) roles include Agent, Patient/Theme, Experiencer, Goal, Source, Location, Instrument and Beneficiary. The Theta Criterion: each argument receives exactly one theta role and each theta role is assigned to exactly one argument. The Projection Principle requires lexical properties to be represented at every syntactic level. Unaccusative verbs (arrive) have an underlying Theme object; unergatives (laugh) have an Agent subject." },
      ],
      mcqs: [
        ["EASY", "In 'Ravi broke the window', 'Ravi' bears the role of", ["Agent", "Theme", "Goal", "Experiencer"], "A", "Doer.", "Theta roles"],
        ["EASY", "'give' is a", ["ditransitive verb", "intransitive verb", "unaccusative verb", "copula"], "A", "Three arguments.", "Argument structure"],
        ["MEDIUM", "The Theta Criterion requires that", ["each argument gets exactly one theta role and vice versa", "every verb has two arguments", "subjects are always agents", "objects have no roles"], "A", "Bijection.", "Theta Criterion"],
        ["MEDIUM", "In 'Mira fears snakes', 'Mira' is an", ["Experiencer", "Agent", "Instrument", "Source"], "A", "Psych verb.", "Theta roles"],
        ["HARD", "'arrive' is classified as", ["unaccusative", "unergative", "transitive", "ditransitive"], "A", "Theme subject.", "Argument structure"],
        ["HARD", "The Projection Principle states that", ["lexical properties are projected at every syntactic level", "all phrases are headed", "movement leaves traces", "case is assigned by tense"], "A", "GB.", "Theory"],
      ],
    },
    "Case theory": {
      lesson: [
        { id: "txt", type: "text", heading: "Abstract Case", body: "Government and Binding theory posits abstract Case: every overt NP must receive Case (the Case Filter). Finite T assigns nominative to the subject; V and P assign accusative/oblique to objects. Passive verbs and raising verbs fail to assign Case, forcing NPs to move (A-movement) to a Case position. Exceptional Case Marking: 'I believe [him to be honest]'. Languages differ in morphological case systems: nominative–accusative versus ergative–absolutive (Basque; split ergativity in Hindi perfective: 'Ram ne roṭī khāī', with verb agreement with the object). Differential object marking: Hindi -ko on specific/animate objects." },
      ],
      mcqs: [
        ["EASY", "The Case Filter requires that every overt NP", ["receives Case", "is a subject", "moves", "is animate"], "A", "GB.", "Case Filter"],
        ["EASY", "Hindi 'ne' marks the subject in", ["perfective transitive clauses (ergative)", "all clauses", "questions only", "imperatives"], "A", "Split ergativity.", "Ergativity"],
        ["MEDIUM", "In the passive, the object moves to subject position because the passive verb", ["cannot assign accusative Case", "has no theta roles", "is intransitive underlyingly always", "lacks tense"], "A", "Case absorption.", "Case theory"],
        ["MEDIUM", "'I believe him to be honest' illustrates", ["Exceptional Case Marking", "ergativity", "pro-drop", "wh-movement"], "A", "ECM.", "Case theory"],
        ["HARD", "In an ergative–absolutive system, the subject of an intransitive verb patterns with", ["the object of a transitive verb", "the subject of a transitive verb", "indirect objects", "adjuncts"], "A", "Absolutive.", "Ergativity"],
        ["HARD", "Hindi -ko on specific or animate direct objects is an example of", ["differential object marking", "ergative case", "nominative case", "genitive case"], "A", "DOM.", "Morphological case"],
      ],
    },
    "Binding theory": {
      lesson: [
        { id: "txt", type: "text", heading: "Binding principles", body: "Binding theory (Chomsky 1981) governs coreference using c-command and the binding domain (roughly the minimal clause). Principle A: an anaphor (himself, each other, Hindi apnā/khud) must be bound in its domain. Principle B: a pronoun (him) must be free in its domain. Principle C: an R-expression (John) must be free everywhere. c-command: A c-commands B if A does not dominate B and the first branching node dominating A dominates B." },
        { id: "ex", type: "example", title: "Applying the principles", question: "Johnᵢ said that Billⱼ admires himself_?", steps: ["Anaphor must be bound in its clause", "Only Bill is in the clause"], answer: "himself = Bill only" },
      ],
      mcqs: [
        ["EASY", "Reflexives like 'himself' are", ["anaphors", "R-expressions", "pronouns", "expletives"], "A", "Classification.", "Binding"],
        ["EASY", "Principle A requires anaphors to be", ["bound in their local domain", "free everywhere", "free in their domain", "subjects"], "A", "Principle A.", "Binding"],
        ["MEDIUM", "In 'John said that Bill admires himself', 'himself' refers to", ["Bill", "John", "either John or Bill", "someone else"], "A", "Local binding.", "Binding"],
        ["MEDIUM", "In 'John admires him', 'him' cannot refer to John because of", ["Principle B", "Principle A", "Principle C", "the Case Filter"], "A", "Pronoun free locally.", "Binding"],
        ["HARD", "'*Heᵢ thinks that Johnᵢ is clever' violates", ["Principle C", "Principle A", "Principle B", "the Theta Criterion"], "A", "R-expression bound.", "Binding"],
        ["HARD", "Binding relations crucially depend on the structural relation of", ["c-command", "linear precedence only", "adjacency", "semantic similarity"], "A", "Reinhart.", "Binding"],
      ],
    },
    "Valency alternations": {
      lesson: [
        { id: "tab", type: "table", caption: "Alternations", headers: ["Alternation", "Effect and example"], rows: [["Passive", "Demotes agent, promotes object: The window was broken (by Ravi)"], ["Antipassive", "Demotes object in ergative languages"], ["Causative", "Adds a causer: Hindi khānā 'eat' → khilānā 'feed' → khilvānā 'cause to feed'"], ["Applicative", "Promotes an oblique to object (Bantu languages)"], ["Causative–inchoative (anticausative)", "Ravi broke the vase / The vase broke"], ["Dative alternation", "give the book to Mira / give Mira the book"], ["Middle", "This book reads easily"], ["Reflexive, reciprocal", "Reduce valency through coreference"]] },
      ],
      mcqs: [
        ["EASY", "The passive voice", ["demotes the agent and promotes the object", "adds a causer", "adds an object", "removes the verb"], "A", "Valency reduction.", "Passive"],
        ["EASY", "Hindi khānā → khilānā illustrates", ["causativisation", "passivisation", "reflexivisation", "antipassive"], "A", "Adds causer.", "Causative"],
        ["MEDIUM", "'Ravi broke the vase / The vase broke' is the", ["causative–inchoative alternation", "dative alternation", "middle alternation", "applicative"], "A", "Levin.", "Alternations"],
        ["MEDIUM", "'This bread cuts easily' is a", ["middle construction", "passive", "causative", "antipassive"], "A", "Generic.", "Middle"],
        ["HARD", "Applicative constructions, common in Bantu languages,", ["promote an oblique argument to object", "remove the subject", "mark tense", "create compounds"], "A", "Valency increase.", "Applicative"],
        ["HARD", "The antipassive is typical of", ["ergative languages", "isolating languages only", "tone languages", "head-initial languages only"], "A", "Object demotion.", "Antipassive"],
      ],
    },
    "Syntactic interfaces and ambiguity": {
      lesson: [
        { id: "txt", type: "text", heading: "Interfaces", body: "Syntax–morphology: agreement, case, clitics and incorporation show that word structure reflects syntax (Baker's Mirror Principle: morpheme order mirrors syntactic derivation). Syntax–phonology: prosodic phrasing reflects syntactic structure (phonological phrases, wanna-contraction blocked across a wh-trace: 'Who do you want to/*wanna win?')." },
        { id: "amb", type: "text", heading: "Ambiguity", body: "Structural ambiguity arises from different constituent structures for the same string: 'I saw the man with the telescope' (PP modifies V or NP); 'old men and women'. Semantic ambiguity without structural difference involves scope ('Every student read some book') or lexical meaning. Garden-path sentences ('The horse raced past the barn fell') show temporary ambiguity in processing." },
      ],
      mcqs: [
        ["EASY", "'I saw the man with the telescope' is", ["structurally ambiguous", "unambiguous", "ungrammatical", "phonologically ambiguous"], "A", "PP attachment.", "Ambiguity"],
        ["EASY", "'The horse raced past the barn fell' is a", ["garden-path sentence", "cleft sentence", "passive with by-phrase", "question"], "A", "Bever.", "Ambiguity"],
        ["MEDIUM", "'Every student read some book' can be ambiguous in", ["quantifier scope", "phonology", "morphology", "spelling"], "A", "Scope.", "Ambiguity"],
        ["MEDIUM", "Baker's Mirror Principle relates", ["morpheme order to syntactic derivation", "phonemes to features", "tone to stress", "words to meanings"], "A", "1985.", "Interfaces"],
        ["HARD", "'wanna' contraction is blocked in 'Who do you want to win?' because of", ["an intervening trace of wh-movement", "a phonological rule of vowels", "Principle A", "the head parameter"], "A", "Syntax–phonology interface.", "Interfaces"],
        ["HARD", "'old men and women' is ambiguous between", ["[old [men and women]] and [[old men] and women]", "two pronunciations", "two meanings of 'old'", "noun and verb readings"], "A", "Scope of modifier.", "Ambiguity"],
      ],
    },
    "Generative grammar and the Minimalist Programme": {
      lesson: [
        { id: "tab", type: "table", caption: "Stages of generative grammar", headers: ["Stage", "Key ideas"], rows: [["Syntactic Structures (1957)", "Phrase structure + transformations; critique of finite-state grammars"], ["Standard Theory (Aspects, 1965)", "Deep and surface structure; competence/performance"], ["Extended Standard Theory, X-bar", "Constraints on transformations"], ["Government and Binding / Principles and Parameters (1981)", "Modules: X-bar, theta, Case, binding, bounding, control; parameters"], ["Minimalist Programme (1995)", "Economy; Merge (external and internal); only LF and PF interfaces; features checked/agreed; phases; Strong Minimalist Thesis"]] },
        { id: "ch", type: "callout", variant: "note", body: "The Chomsky hierarchy classifies formal grammars: regular ⊂ context-free ⊂ context-sensitive ⊂ recursively enumerable; natural languages need at least context-free power (with mildly context-sensitive features)." },
      ],
      mcqs: [
        ["EASY", "The basic structure-building operation in Minimalism is", ["Merge", "Move-α only", "Deletion", "Raising"], "A", "Binary.", "Minimalism"],
        ["EASY", "The Minimalist Program was introduced in", ["1995", "1957", "1965", "1981"], "A", "Chomsky.", "Minimalism"],
        ["MEDIUM", "Minimalism retains only two interface levels:", ["LF and PF", "deep and surface structure", "D-structure and S-structure", "langue and parole"], "A", "Economy.", "Minimalism"],
        ["MEDIUM", "Government and Binding theory organised grammar into", ["interacting modules with parameters", "a single phrase structure rule", "constraint rankings", "constructions only"], "A", "1981.", "GB"],
        ["HARD", "Internal Merge corresponds to what was earlier called", ["movement", "lexical insertion", "deletion", "binding"], "A", "Remerge.", "Minimalism"],
        ["HARD", "In the Chomsky hierarchy, context-free grammars are properly contained in", ["context-sensitive grammars", "regular grammars", "finite-state grammars", "none"], "A", "Hierarchy.", "Formal grammars"],
      ],
    },
    "LFG and HPSG": {
      lesson: [
        { id: "tab", type: "table", caption: "Non-transformational frameworks", headers: ["Framework", "Key properties"], rows: [["Lexical-Functional Grammar (Bresnan and Kaplan, 1982)", "Parallel structures: c-structure (constituents) and f-structure (grammatical functions SUBJ, OBJ as primitives), linked by functional annotations; lexical rules for passive; suited to free word order languages (Hindi, Warlpiri)"], ["Head-driven Phrase Structure Grammar (Pollard and Sag, 1987/1994)", "Typed feature structures, unification, lexicalism; Head Feature Principle, valence principle; no movement"], ["Shared features", "Constraint-based, monostratal, computationally implementable (XLE, LKB)"]] },
      ],
      mcqs: [
        ["EASY", "LFG was developed by", ["Joan Bresnan and Ronald Kaplan", "Pollard and Sag", "Chomsky and Halle", "Prince and Smolensky"], "A", "1982.", "LFG"],
        ["EASY", "HPSG uses", ["typed feature structures and unification", "transformations", "ranked constraints", "phrase structure only without features"], "A", "Formalism.", "HPSG"],
        ["MEDIUM", "In LFG, grammatical functions are represented in", ["f-structure", "c-structure", "phonological form", "logical form"], "A", "Parallel structures.", "LFG"],
        ["MEDIUM", "Both LFG and HPSG are", ["non-transformational and constraint-based", "transformational", "purely semantic", "phonological theories"], "A", "Monostratal.", "Comparison"],
        ["HARD", "The Head Feature Principle in HPSG states that", ["a phrase shares head features with its head daughter", "heads are always initial", "features are deleted", "subjects precede verbs"], "A", "Percolation.", "HPSG"],
        ["HARD", "LFG treats grammatical functions such as SUBJ and OBJ as", ["primitives", "derived from tree positions only", "irrelevant", "semantic roles"], "A", "Theory.", "LFG"],
      ],
    },
    "Universal Grammar and the acquisition problem": {
      lesson: [
        { id: "txt", type: "text", heading: "UG", body: "Universal Grammar is the innate, genetically given language faculty shared by all humans, explaining how children acquire complex grammars quickly, uniformly and from limited, noisy input (the poverty of the stimulus / logical problem of acquisition, 'Plato's problem'). In Principles and Parameters, UG supplies invariant principles plus parameters set by experience (head direction, pro-drop, wh-movement). Core grammar is what follows from UG with parameters set; the periphery includes exceptions, borrowings and historical residues. Linguistic knowledge is tacit (unconscious) rather than explicit (consciously stated rules taught in school). Critics propose usage-based acquisition (Tomasello)." },
      ],
      mcqs: [
        ["EASY", "Universal Grammar refers to", ["the innate language faculty shared by humans", "a single world language", "school grammar", "a writing system"], "A", "Chomsky.", "UG"],
        ["EASY", "The poverty of the stimulus argument says that", ["input underdetermines the grammar children acquire", "children hear perfect input", "language is learned by imitation only", "adults teach grammar explicitly"], "A", "Argument.", "Acquisition"],
        ["MEDIUM", "Pro-drop is an example of a", ["parameter", "principle", "phoneme", "lexical item"], "A", "Variation.", "Parameters"],
        ["MEDIUM", "Native speakers' knowledge of grammar is mainly", ["tacit", "explicit", "learned from textbooks", "written"], "A", "Unconscious.", "Knowledge"],
        ["HARD", "Irregular forms and borrowed patterns belong to the", ["periphery", "core grammar", "UG principles", "parameters"], "A", "Core vs periphery.", "Core and periphery"],
        ["HARD", "A usage-based alternative to UG is associated with", ["Michael Tomasello", "Noam Chomsky", "Richard Kayne", "Luigi Rizzi"], "A", "Constructivist.", "Acquisition"],
      ],
    },
    "Cross-linguistic syntactic phenomena": {
      lesson: [
        { id: "tab", type: "table", caption: "Phenomena", headers: ["Phenomenon", "Description"], rows: [["Pro-drop (null subjects)", "Subjects omitted when recoverable (Hindi, Italian, Tamil)"], ["Scrambling", "Relatively free order of arguments (Hindi, German, Japanese)"], ["Verb-second (V2)", "Finite verb in second position (German, Kashmiri)"], ["Agreement", "Subject/object agreement; Hindi verb agrees with highest unmarked NP"], ["Serial verbs, light verbs", "Hindi compound verbs (khā liyā, so gayā) with vector verbs"], ["Relative clauses", "Postnominal, prenominal, correlatives (Hindi jo... vo)"], ["Control and raising", "PRO subjects: 'John tried [PRO to leave]'"], ["Ellipsis, coordination", "Gapping, sluicing"]] },
      ],
      mcqs: [
        ["EASY", "Omitting the subject when it is recoverable is called", ["pro-drop", "scrambling", "V2", "gapping"], "A", "Null subject.", "Phenomena"],
        ["EASY", "Hindi 'jo... vo' relative constructions are", ["correlatives", "postnominal relatives only", "infinitival relatives", "free relatives in English"], "A", "South Asian.", "Phenomena"],
        ["MEDIUM", "German and Kashmiri are known for", ["verb-second order", "verb-initial order", "no word order", "OSV order"], "A", "V2.", "Phenomena"],
        ["MEDIUM", "Hindi 'khā liyā', where 'le' adds aspectual meaning, is a", ["compound verb with a light/vector verb", "passive", "causative", "serial noun"], "A", "Light verb.", "Phenomena"],
        ["HARD", "In 'John tried to leave', the understood subject of 'leave' is", ["PRO controlled by John", "a trace of raising", "an expletive", "an R-expression"], "A", "Control.", "Phenomena"],
        ["HARD", "Relatively free ordering of arguments as in Hindi and Japanese is", ["scrambling", "gapping", "sluicing", "extraposition"], "A", "Ross term.", "Phenomena"],
      ],
    },
  },
};
