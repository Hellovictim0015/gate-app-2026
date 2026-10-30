// XH · Classical Indian Philosophy topics: lessons and practice MCQs (original content). Keyed by subject, then topic,
// exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const XH_INDIAN_PHILOSOPHY: Record<string, Record<string, TopicContent>> = {
  "Classical Indian Philosophy": {
    "Sāṅkhya": {
      lesson: [
        { id: "txt", type: "text", heading: "Dualism of Puruṣa and Prakṛti", body: "Sāṅkhya (Kapila; systematised in Īśvarakṛṣṇa's Sāṅkhyakārikā) is a dualistic, originally non-theistic system. Puruṣa is pure, inactive consciousness, many in number; Prakṛti is unconscious, active primordial matter composed of three guṇas — sattva (illumination), rajas (activity), tamas (inertia) — in equilibrium before creation. Their proximity disturbs the balance and Prakṛti evolves 23 tattvas: mahat/buddhi, ahaṃkāra, manas, five sense organs, five organs of action, five tanmātras and five gross elements (25 tattvas in all with Puruṣa and Prakṛti). Satkāryavāda: the effect pre-exists in the cause (pariṇāmavāda: real transformation). Liberation (kaivalya) is discriminative knowledge (viveka) of Puruṣa as distinct from Prakṛti. Pramāṇas: perception, inference, testimony." },
      ],
      mcqs: [
        ["EASY", "The two ultimate realities of Sāṅkhya are", ["Puruṣa and Prakṛti", "Brahman and Māyā", "Jīva and Ajīva", "Śiva and Śakti"], "A", "Dualism.", "Metaphysics"],
        ["EASY", "The three guṇas are sattva, rajas and", ["tamas", "karma", "dharma", "manas"], "A", "Constituents of Prakṛti.", "Guṇas"],
        ["MEDIUM", "Satkāryavāda holds that the effect", ["pre-exists in its cause", "is newly created", "is illusory", "has no cause"], "A", "Causation.", "Causation"],
        ["MEDIUM", "The total number of tattvas in classical Sāṅkhya is", ["25", "16", "7", "9"], "A", "Including Puruṣa and Prakṛti.", "Evolution"],
        ["HARD", "Liberation in Sāṅkhya is called", ["kaivalya", "nirvāṇa", "apavarga", "sāyujya"], "A", "Isolation of Puruṣa.", "Liberation"],
        ["HARD", "The foundational text of classical Sāṅkhya is the", ["Sāṅkhyakārikā of Īśvarakṛṣṇa", "Yogasūtra of Patañjali", "Nyāyasūtra of Gautama", "Brahmasūtra of Bādarāyaṇa"], "A", "Text.", "Texts"],
      ],
    },
    Yoga: {
      lesson: [
        { id: "txt", type: "text", heading: "Patañjali's Yoga", body: "Yoga accepts Sāṅkhya metaphysics but adds Īśvara, a special Puruṣa untouched by afflictions, karma and its fruits, and an object of devotion (Īśvara-praṇidhāna). Yoga is 'cittavṛttinirodha' — cessation of the modifications of the mind (citta). Five vṛttis: valid cognition, error, verbal construction, sleep, memory. Five kleśas (afflictions): avidyā, asmitā, rāga, dveṣa, abhiniveśa. The eightfold path (aṣṭāṅga): yama, niyama, āsana, prāṇāyāma, pratyāhāra, dhāraṇā, dhyāna, samādhi. Samādhi leads to kaivalya. Theory of error follows Sāṅkhya (viveka-akhyāti, non-discrimination)." },
      ],
      mcqs: [
        ["EASY", "Patañjali defines yoga as", ["cessation of the modifications of the mind", "union with the body", "physical exercise", "ritual worship"], "A", "Yogasūtra 1.2.", "Definition"],
        ["EASY", "The eighth limb of aṣṭāṅga yoga is", ["samādhi", "dhyāna", "prāṇāyāma", "yama"], "A", "Final limb.", "Aṣṭāṅga"],
        ["MEDIUM", "Yoga differs from classical Sāṅkhya by accepting", ["Īśvara", "the guṇas", "Prakṛti", "satkāryavāda"], "A", "Theism.", "Īśvara"],
        ["MEDIUM", "The first of the five kleśas is", ["avidyā", "rāga", "dveṣa", "abhiniveśa"], "A", "Root affliction.", "Kleśa"],
        ["HARD", "Withdrawal of the senses from their objects is", ["pratyāhāra", "dhāraṇā", "niyama", "āsana"], "A", "Fifth limb.", "Aṣṭāṅga"],
        ["HARD", "Abhiniveśa, one of the kleśas, means", ["clinging to life (fear of death)", "ignorance", "egoism", "aversion"], "A", "Affliction.", "Kleśa"],
      ],
    },
    "Nyāya": {
      lesson: [
        { id: "pr", type: "text", heading: "Pramāṇas", body: "Nyāya (Gautama's Nyāyasūtra) is realist logic and epistemology. Four pramāṇas: perception (pratyakṣa: nirvikalpaka and savikalpaka), inference (anumāna), comparison (upamāna) and testimony (śabda). The five-membered syllogism: pratijñā (thesis: the hill has fire), hetu (reason: because it has smoke), udāharaṇa (example: wherever smoke, there fire, as in a kitchen), upanaya (application), nigamana (conclusion). Vyāpti (invariable concomitance) underlies inference." },
        { id: "hv", type: "table", caption: "Hetvābhāsa (fallacies of reason)", headers: ["Fallacy", "Meaning"], rows: [["Savyabhicāra", "Inconclusive (reason found with and without the property)"], ["Viruddha", "Contradictory reason"], ["Satpratipakṣa", "Counterbalanced by another reason"], ["Asiddha", "Unproved reason"], ["Bādhita", "Contradicted by other pramāṇa"]] },
        { id: "o", type: "callout", variant: "note", body: "Nyāya holds asatkāryavāda (effect is new), proves Īśvara as efficient cause by inference, accepts parataḥprāmāṇya (validity known extrinsically) and anyathākhyāti (error: misplaced perception). Navya-Nyāya (Gaṅgeśa's Tattvacintāmaṇi) developed a technical logical language." },
      ],
      mcqs: [
        ["EASY", "The Nyāyasūtra is attributed to", ["Gautama (Akṣapāda)", "Kaṇāda", "Jaimini", "Patañjali"], "A", "Founder.", "Texts"],
        ["EASY", "Nyāya accepts how many pramāṇas?", ["four", "one", "six", "three"], "A", "Perception, inference, comparison, testimony.", "Pramāṇa"],
        ["MEDIUM", "Invariable concomitance underlying inference is", ["vyāpti", "hetu", "pakṣa", "upanaya"], "A", "Basis of anumāna.", "Inference"],
        ["MEDIUM", "A reason found both with and without the property to be proved is", ["savyabhicāra", "viruddha", "asiddha", "bādhita"], "A", "Inconclusive.", "Hetvābhāsa"],
        ["HARD", "Navya-Nyāya was founded by", ["Gaṅgeśa", "Udayana", "Vātsyāyana", "Dharmakīrti"], "A", "Tattvacintāmaṇi.", "Navya-Nyāya"],
        ["HARD", "Nyāya's theory of causation is", ["asatkāryavāda", "satkāryavāda", "vivartavāda", "pratītyasamutpāda"], "A", "Effect is new.", "Causation"],
      ],
    },
    "Vaiśeṣika": {
      lesson: [
        { id: "txt", type: "text", heading: "Categories and atomism", body: "Vaiśeṣika (Kaṇāda's Vaiśeṣikasūtra) is a realist ontology closely allied with Nyāya. Padārthas (categories): substance (dravya), quality (guṇa), action (karma), generality (sāmānya), particularity (viśeṣa, giving the school its name), inherence (samavāya); later non-existence (abhāva) as seventh. Nine substances: earth, water, fire, air, ākāśa, time, space, self, mind. Atomism (paramāṇuvāda): the four elements consist of eternal, partless atoms; two atoms form a dyad (dvyaṇuka), three dyads a triad (tryaṇuka), the smallest visible unit. Creation and dissolution are driven by adṛṣṭa and, for later theistic Vaiśeṣika, God's will. Accepts perception and inference; validity is extrinsic (parataḥprāmāṇya)." },
      ],
      mcqs: [
        ["EASY", "The founder of Vaiśeṣika is", ["Kaṇāda", "Kapila", "Gautama", "Jaimini"], "A", "Vaiśeṣikasūtra.", "Texts"],
        ["EASY", "Vaiśeṣika is famous for its theory of", ["atomism", "momentariness", "illusion", "two truths"], "A", "Paramāṇuvāda.", "Atomism"],
        ["MEDIUM", "The category that gives Vaiśeṣika its name is", ["viśeṣa (particularity)", "sāmānya", "samavāya", "dravya"], "A", "Name.", "Categories"],
        ["MEDIUM", "Vaiśeṣika counts how many substances?", ["nine", "six", "seven", "five"], "A", "Dravyas.", "Categories"],
        ["HARD", "Three dyads combine to form a", ["tryaṇuka (triad)", "dvyaṇuka", "paramāṇu", "mahat"], "A", "Smallest visible.", "Atomism"],
        ["HARD", "Non-existence (abhāva) was added as the", ["seventh category", "first substance", "fourth guṇa", "second pramāṇa"], "A", "Later addition.", "Categories"],
      ],
    },
    "Mīmāṃsā": {
      lesson: [
        { id: "txt", type: "text", heading: "Pūrva Mīmāṃsā", body: "Founded by Jaimini (Mīmāṃsāsūtra), Mīmāṃsā interprets Vedic injunctions. Dharma is that which is enjoined by Vedic command (codanā). The Vedas are eternal and authorless (apauruṣeya). Rituals produce apūrva, an unseen potency linking action to its later fruit. Validity of knowledge is intrinsic (svataḥprāmāṇya). Two schools: Kumārila Bhaṭṭa (six pramāṇas: perception, inference, comparison, testimony, postulation/arthāpatti, non-cognition/anupalabdhi; error as viparītakhyāti) and Prabhākara (five pramāṇas, rejecting anupalabdhi; error as akhyāti — non-apprehension). Later Mīmāṃsakas accepted mokṣa as cessation of embodiment by exhausting karma." },
      ],
      mcqs: [
        ["EASY", "The Mīmāṃsāsūtra is attributed to", ["Jaimini", "Bādarāyaṇa", "Kaṇāda", "Kapila"], "A", "Founder.", "Texts"],
        ["EASY", "Mīmāṃsā regards the Vedas as", ["authorless (apauruṣeya)", "composed by God", "human compositions", "irrelevant"], "A", "Eternal.", "Veda"],
        ["MEDIUM", "The unseen potency produced by ritual is", ["apūrva", "adṛṣṭa only in Sāṅkhya", "māyā", "vāsanā"], "A", "Mīmāṃsā term.", "Apūrva"],
        ["MEDIUM", "Kumārila accepts how many pramāṇas?", ["six", "four", "five", "three"], "A", "Includes anupalabdhi.", "Pramāṇa"],
        ["HARD", "Prabhākara's theory of error is", ["akhyāti", "anyathākhyāti", "anirvacanīyakhyāti", "ātmakhyāti"], "A", "Non-apprehension.", "Error"],
        ["HARD", "Mīmāṃsā holds that the validity of knowledge is", ["intrinsic (svataḥprāmāṇya)", "extrinsic", "unknowable", "conventional"], "A", "Self-validity.", "Validity"],
      ],
    },
    "Advaita Vedānta": {
      lesson: [
        { id: "txt", type: "text", heading: "Śaṅkara's non-dualism", body: "Advaita (Gauḍapāda, Śaṅkara) holds that Brahman — pure existence-consciousness-bliss (saccidānanda), without attributes (nirguṇa) — alone is real; the world is appearance (vivartavāda), and the individual self (jīva) is identical with Brahman (Ātman = Brahman: 'tat tvam asi'). Adhyāsa (superimposition): ignorance superimposes the not-self on the self, as a rope is mistaken for a snake. Māyā/avidyā is anirvacanīya — neither real nor unreal. Īśvara is Brahman as conditioned by māyā (saguṇa Brahman), creator from the empirical (vyāvahārika) standpoint. Three levels of reality: pāramārthika, vyāvahārika, prātibhāsika. Mokṣa is realisation of identity through knowledge (jñāna), possible while alive (jīvanmukti). Error: anirvacanīyakhyāti." },
      ],
      mcqs: [
        ["EASY", "The chief exponent of Advaita Vedānta is", ["Śaṅkara", "Rāmānuja", "Madhva", "Nimbārka"], "A", "8th century.", "Advaita"],
        ["EASY", "For Advaita, the ultimate reality is", ["nirguṇa Brahman", "Prakṛti", "atoms", "Īśvara as distinct creator only"], "A", "Non-dual.", "Brahman"],
        ["MEDIUM", "Superimposition of the not-self on the self is called", ["adhyāsa", "apūrva", "vyāpti", "kaivalya"], "A", "Śaṅkara's introduction.", "Adhyāsa"],
        ["MEDIUM", "Advaita's theory of causation is", ["vivartavāda (apparent transformation)", "pariṇāmavāda", "asatkāryavāda", "ārambhavāda"], "A", "Appearance.", "Causation"],
        ["HARD", "Advaita describes māyā as anirvacanīya, meaning", ["indescribable as either real or unreal", "completely real", "completely non-existent", "material"], "A", "Status.", "Māyā"],
        ["HARD", "Liberation while still embodied is", ["jīvanmukti", "videhamukti only", "kaivalya", "sāyujya"], "A", "Advaita.", "Mokṣa"],
      ],
    },
    "Viśiṣṭādvaita, Dvaita and other Vedānta schools": {
      lesson: [
        { id: "tab", type: "table", caption: "Vedānta schools", headers: ["School", "Thinker", "Key ideas"], rows: [["Viśiṣṭādvaita (qualified non-dualism)", "Rāmānuja", "Tattva-traya: cit (selves), acit (matter), Īśvara; selves and world are the body of Brahman (śarīra–śarīrī); Brahman is saguṇa; mokṣa through bhakti and prapatti (surrender) and God's grace; refutation of māyāvāda (seven objections, saptavidha anupapatti)"], ["Dvaita (dualism)", "Madhva", "Five eternal differences (pañca-bheda): God–soul, God–matter, soul–soul, soul–matter, matter–matter; Viṣṇu supreme; gradation of souls"], ["Dvaitādvaita (bhedābheda)", "Nimbārka", "Difference and non-difference"], ["Śuddhādvaita", "Vallabha", "Pure non-dualism without māyā; puṣṭimārga (path of grace)"], ["Acintya-bhedābheda", "Caitanya", "Inconceivable difference-in-identity"]] },
      ],
      mcqs: [
        ["EASY", "Viśiṣṭādvaita was propounded by", ["Rāmānuja", "Śaṅkara", "Madhva", "Vallabha"], "A", "Qualified non-dualism.", "Viśiṣṭādvaita"],
        ["EASY", "Dvaita Vedānta was founded by", ["Madhva", "Nimbārka", "Rāmānuja", "Caitanya"], "A", "Dualism.", "Dvaita"],
        ["MEDIUM", "Rāmānuja's tattva-traya consists of cit, acit and", ["Īśvara", "māyā", "Prakṛti only", "avidyā"], "A", "Three realities.", "Viśiṣṭādvaita"],
        ["MEDIUM", "Madhva's pañca-bheda refers to", ["five eternal differences", "five sheaths", "five elements", "five skandhas"], "A", "Dualism.", "Dvaita"],
        ["HARD", "Rāmānuja's doctrine that the world and selves are Brahman's body is", ["śarīra–śarīrī relation", "vivartavāda", "adhyāsa", "anekāntavāda"], "A", "Body–soul relation.", "Viśiṣṭādvaita"],
        ["HARD", "Dvaitādvaita (difference and non-difference) is associated with", ["Nimbārka", "Vallabha", "Madhva", "Śaṅkara"], "A", "Bhedābheda.", "Other schools"],
      ],
    },
    "Theories of error (khyātivāda)": {
      lesson: [
        { id: "tab", type: "table", caption: "Khyātivāda (seeing shell as silver)", headers: ["Theory", "School", "Explanation"], rows: [["Ātmakhyāti", "Yogācāra Buddhism", "Internal idea projected as external"], ["Asatkhyāti", "Mādhyamika", "Apprehension of the non-existent"], ["Akhyāti", "Prabhākara Mīmāṃsā", "Non-apprehension of the difference between a perception (this) and a memory (silver)"], ["Viparītakhyāti", "Kumārila Bhaṭṭa", "Apprehension of one thing as another (reversal)"], ["Anyathākhyāti", "Nyāya–Vaiśeṣika", "Silver perceived elsewhere is presented here (extraordinary perception)"], ["Anirvacanīyakhyāti", "Advaita", "The illusory silver is indescribable — neither real nor unreal"], ["Satkhyāti", "Rāmānuja", "All cognitions are of the real; shell contains silver particles"], ["Viveka-akhyāti", "Sāṅkhya–Yoga", "Non-discrimination"]] },
      ],
      mcqs: [
        ["EASY", "Khyātivāda deals with theories of", ["perceptual error", "creation", "liberation", "ethics"], "A", "Shell–silver.", "Error"],
        ["EASY", "Advaita's theory of error is", ["anirvacanīyakhyāti", "anyathākhyāti", "akhyāti", "satkhyāti"], "A", "Indescribable.", "Error"],
        ["MEDIUM", "Nyāya's theory of error is", ["anyathākhyāti", "ātmakhyāti", "asatkhyāti", "akhyāti"], "A", "Elsewhere-ness.", "Error"],
        ["MEDIUM", "Prabhākara explains error as", ["non-apprehension of difference between perception and memory", "projection of an idea", "seeing the non-existent", "indescribable appearance"], "A", "Akhyāti.", "Error"],
        ["HARD", "Ātmakhyāti, projecting an inner idea outward, belongs to", ["Yogācāra", "Mādhyamika", "Nyāya", "Viśiṣṭādvaita"], "A", "Idealism.", "Error"],
        ["HARD", "Rāmānuja's satkhyāti holds that", ["all cognition is of the real", "error is of the non-existent", "error is indescribable", "no cognition is valid"], "A", "Realism.", "Error"],
      ],
    },
    "Cārvāka": {
      lesson: [
        { id: "txt", type: "text", heading: "Indian materialism", body: "Cārvāka (Lokāyata; attributed to Bṛhaspati) accepts perception as the only pramāṇa. Inference is rejected because vyāpti (universal concomitance) cannot be established by perception of finitely many cases; testimony is unreliable. Only four elements (earth, water, fire, air) are real (ākāśa is not perceived). Consciousness emerges from the combination of elements like the intoxicating power of fermented ingredients; there is no soul apart from the body, no rebirth, God, karma or mokṣa. Ethics: hedonism — pleasure (kāma) and wealth (artha) are the goals; death is liberation. Our knowledge comes mainly from opponents' presentations (pūrvapakṣa)." },
      ],
      mcqs: [
        ["EASY", "Cārvāka accepts as the only pramāṇa", ["perception", "inference", "testimony", "comparison"], "A", "Empiricism.", "Epistemology"],
        ["EASY", "Cārvāka ethics is", ["hedonism", "asceticism", "duty for duty's sake", "devotion"], "A", "Pleasure.", "Ethics"],
        ["MEDIUM", "Cārvāka rejects inference because", ["vyāpti cannot be established by perception", "it is too complex", "the Vedas forbid it", "it is circular in mathematics"], "A", "Problem of induction.", "Epistemology"],
        ["MEDIUM", "Cārvāka accepts how many elements?", ["four", "five", "nine", "two"], "A", "Ākāśa rejected.", "Metaphysics"],
        ["HARD", "Cārvāka explains consciousness as", ["emergent from combination of material elements", "an eternal soul", "divine spark", "an illusion"], "A", "Like intoxicant.", "Metaphysics"],
        ["HARD", "Another name for the Cārvāka school is", ["Lokāyata", "Ājīvika", "Sautrāntika", "Pāśupata"], "A", "Worldly.", "School"],
      ],
    },
    Jainism: {
      lesson: [
        { id: "ep", type: "text", heading: "Epistemology", body: "Jainism (Mahāvīra, 24th Tīrthaṅkara) holds reality to be many-sided: anekāntavāda. Nayavāda: partial standpoints. Syādvāda: sevenfold predication (saptabhaṅgī) — 'in some respect (syāt) it is', 'is not', 'is and is not', 'is indescribable', and combinations. Pramāṇas: pratyakṣa (direct: avadhi, manaḥparyāya, kevala-jñāna — omniscience) and parokṣa (indirect: mati, śruta)." },
        { id: "on", type: "text", heading: "Ontology and ethics", body: "Two categories: jīva (souls, conscious, infinite in number) and ajīva (matter/pudgala, dharma — medium of motion, adharma — medium of rest, ākāśa, kāla). Karma is subtle matter that binds the soul (āsrava, bandha); liberation (mokṣa/kevala) requires stopping influx (saṃvara) and shedding karma (nirjarā) through the three jewels — right faith, right knowledge, right conduct. Five vows: ahiṃsā, satya, asteya, brahmacarya, aparigraha — mahāvratas for monks, aṇuvratas (lesser vows) for householders." },
      ],
      mcqs: [
        ["EASY", "The doctrine of many-sidedness of reality is", ["anekāntavāda", "anātmavāda", "kṣaṇikavāda", "māyāvāda"], "A", "Jaina.", "Epistemology"],
        ["EASY", "The two basic categories in Jainism are", ["jīva and ajīva", "puruṣa and prakṛti", "nāma and rūpa", "Brahman and māyā"], "A", "Ontology.", "Ontology"],
        ["MEDIUM", "Syādvāda involves", ["sevenfold conditional predication", "five-membered syllogism", "two truths", "eightfold path"], "A", "Saptabhaṅgī.", "Epistemology"],
        ["MEDIUM", "Vows for householders in Jainism are called", ["aṇuvratas", "mahāvratas", "pāramitās", "brahmavihāras"], "A", "Lesser vows.", "Ethics"],
        ["HARD", "The Jaina term for shedding accumulated karma is", ["nirjarā", "saṃvara", "āsrava", "bandha"], "A", "Path to liberation.", "Karma"],
        ["HARD", "In Jainism, 'dharma' as a substance means the", ["medium of motion", "moral law", "duty", "religion"], "A", "Ajīva.", "Ontology"],
      ],
    },
    "Early Buddhism: skandhas, anitya, anātman and dependent origination": {
      lesson: [
        { id: "txt", type: "text", heading: "Core teachings", body: "The Ti-piṭaka (Pāli canon: Vinaya, Sutta, Abhidhamma) records the Buddha's teaching. Four Noble Truths: suffering (duḥkha), its origin (craving), its cessation (nirvāṇa) and the Eightfold Path. Three marks: impermanence (anitya), suffering, not-self (anātman). The person is five aggregates (pañca-skandha): form (rūpa), feeling (vedanā), perception (saṃjñā), mental formations (saṃskāra), consciousness (vijñāna) — no permanent self beyond them. Doctrine of momentariness (kṣaṇikavāda): everything exists only for a moment (developed in Abhidharma and Sautrāntika). Dependent origination (pratītyasamutpāda): 'this being, that arises' — the twelve links from ignorance to old age and death explain rebirth without a soul. Pramāṇas (Dignāga, Dharmakīrti): perception and inference only." },
      ],
      mcqs: [
        ["EASY", "The five aggregates are called", ["skandhas", "kleśas", "guṇas", "tattvas"], "A", "Person.", "Skandhas"],
        ["EASY", "The Buddhist doctrine of no permanent self is", ["anātmavāda", "ātmavāda", "anekāntavāda", "satkāryavāda"], "A", "Not-self.", "Anātman"],
        ["MEDIUM", "Dependent origination is called", ["pratītyasamutpāda", "pariṇāmavāda", "vivartavāda", "syādvāda"], "A", "Causation.", "Dependent origination"],
        ["MEDIUM", "The twelve links (nidānas) of dependent origination begin with", ["ignorance (avidyā)", "birth", "craving", "consciousness"], "A", "First link.", "Dependent origination"],
        ["HARD", "Buddhist logicians Dignāga and Dharmakīrti accept as pramāṇas", ["perception and inference only", "perception only", "all six", "testimony only"], "A", "Two.", "Pramāṇa"],
        ["HARD", "The skandha corresponding to volitional mental formations is", ["saṃskāra", "vedanā", "saṃjñā", "rūpa"], "A", "Fourth aggregate.", "Skandhas"],
      ],
    },
    "Buddhist schools: Sarvāstivāda, Sautrāntika, Mādhyamika and Yogācāra": {
      lesson: [
        { id: "tab", type: "table", caption: "Four schools", headers: ["School", "Position"], rows: [["Sarvāstivāda (Vaibhāṣika)", "Realism: dharmas exist in past, present and future; external objects directly perceived"], ["Sautrāntika", "Representationalism: external objects exist but are inferred from mental images; momentariness"], ["Mādhyamika (Nāgārjuna)", "Emptiness (śūnyatā) — all dharmas lack intrinsic nature (svabhāva) because dependently originated; middle way; doctrine of two truths: conventional (saṃvṛti) and ultimate (paramārtha); prasaṅga method"], ["Yogācāra–Vijñānavāda (Asaṅga, Vasubandhu)", "Mind-only (vijñaptimātratā): no external objects; ālaya-vijñāna (storehouse consciousness) holds karmic seeds; three natures"]] },
      ],
      mcqs: [
        ["EASY", "Śūnyavāda (emptiness) is associated with", ["Nāgārjuna", "Vasubandhu", "Dignāga", "Buddhaghosa"], "A", "Mādhyamika.", "Mādhyamika"],
        ["EASY", "Yogācāra holds that reality is", ["mind-only (consciousness)", "matter only", "atoms", "empty of mind but full of matter"], "A", "Vijñānavāda.", "Yogācāra"],
        ["MEDIUM", "The school holding that external objects are inferred, not directly perceived, is", ["Sautrāntika", "Sarvāstivāda", "Mādhyamika", "Yogācāra"], "A", "Representationalism.", "Sautrāntika"],
        ["MEDIUM", "The storehouse consciousness in Yogācāra is", ["ālaya-vijñāna", "manas", "skandha", "tathāgatagarbha only"], "A", "Seeds.", "Yogācāra"],
        ["HARD", "Mādhyamika's doctrine of two truths distinguishes", ["conventional and ultimate truth", "perception and inference", "Brahman and māyā", "jīva and ajīva"], "A", "Saṃvṛti and paramārtha.", "Mādhyamika"],
        ["HARD", "Sarvāstivāda literally means", ["the doctrine that all exists", "the doctrine of emptiness", "mind-only", "momentariness only"], "A", "Three times.", "Sarvāstivāda"],
      ],
    },
    "Buddhist ethics and the Bodhisattva ideal": {
      lesson: [
        { id: "tab", type: "table", caption: "Ethical teachings", headers: ["Teaching", "Content"], rows: [["Eightfold Path", "Right view, intention, speech, action, livelihood, effort, mindfulness, concentration (śīla, samādhi, prajñā)"], ["Pañcaśīla", "Abstain from killing, stealing, sexual misconduct, false speech, intoxicants"], ["Brahmavihāras", "Loving-kindness (maitrī), compassion (karuṇā), sympathetic joy (muditā), equanimity (upekṣā)"], ["Six pāramitās (Mahāyāna)", "Giving (dāna), morality (śīla), patience (kṣānti), energy (vīrya), meditation (dhyāna), wisdom (prajñā)"], ["Bodhisattva ideal", "Postponing final nirvāṇa to liberate all beings; compassion and wisdom"], ["Upāyakauśalya", "Skilful means: adapting teaching to the hearer"], ["Trikāya", "Three bodies of the Buddha: dharmakāya, saṃbhogakāya, nirmāṇakāya"]] },
      ],
      mcqs: [
        ["EASY", "The Bodhisattva ideal is central to", ["Mahāyāna Buddhism", "Cārvāka", "Mīmāṃsā", "Jainism"], "A", "Compassion.", "Bodhisattva"],
        ["EASY", "The four brahmavihāras include loving-kindness, compassion, sympathetic joy and", ["equanimity", "wisdom", "energy", "patience"], "A", "Upekṣā.", "Brahmavihāras"],
        ["MEDIUM", "The six pāramitās end with", ["prajñā (wisdom)", "dāna", "śīla", "vīrya"], "A", "Perfection of wisdom.", "Pāramitās"],
        ["MEDIUM", "Upāyakauśalya means", ["skilful means", "emptiness", "momentariness", "right speech"], "A", "Mahāyāna.", "Skilful means"],
        ["HARD", "The three bodies of the Buddha are dharmakāya, saṃbhogakāya and", ["nirmāṇakāya", "rūpakāya only", "vajrakāya", "ālayakāya"], "A", "Trikāya.", "Trikāya"],
        ["HARD", "The fifth precept of pañcaśīla is abstention from", ["intoxicants", "killing", "stealing", "false speech"], "A", "Order.", "Pañcaśīla"],
      ],
    },
    "Philosophy of the Upaniṣads": {
      lesson: [
        { id: "txt", type: "text", heading: "Monism", body: "The Upaniṣads (Vedānta, end of the Vedas) teach that Brahman, the ultimate reality, is identical with Ātman, the innermost self. Mahāvākyas: 'tat tvam asi' (Chāndogya), 'aham brahmāsmi' (Bṛhadāraṇyaka), 'ayam ātmā brahma' (Māṇḍūkya), 'prajñānam brahma' (Aitareya). Brahman is described negatively as 'neti neti' and positively as saccidānanda. The Taittirīya's pañca-kośa doctrine: the self is covered by five sheaths — annamaya (food), prāṇamaya (vital), manomaya (mental), vijñānamaya (intellectual), ānandamaya (bliss). Mundaka distinguishes parā-vidyā (higher knowledge of the imperishable) from aparā-vidyā (lower knowledge: Vedas, ritual, sciences). Māṇḍūkya's four states: waking, dream, deep sleep, turīya." },
      ],
      mcqs: [
        ["EASY", "'Tat tvam asi' occurs in the", ["Chāndogya Upaniṣad", "Kaṭha Upaniṣad", "Māṇḍūkya Upaniṣad", "Īśa Upaniṣad"], "A", "Uddālaka to Śvetaketu.", "Mahāvākya"],
        ["EASY", "The Upaniṣadic identity is between", ["Ātman and Brahman", "Puruṣa and Prakṛti", "jīva and ajīva", "dharma and karma"], "A", "Monism.", "Monism"],
        ["MEDIUM", "The five sheaths (pañca-kośa) are described in the", ["Taittirīya Upaniṣad", "Kena Upaniṣad", "Muṇḍaka Upaniṣad", "Praśna Upaniṣad"], "A", "Ānandavallī.", "Pañca-kośa"],
        ["MEDIUM", "Parā-vidyā is", ["knowledge of the imperishable Brahman", "knowledge of rituals", "grammar", "astronomy"], "A", "Muṇḍaka.", "Vidyā"],
        ["HARD", "The innermost of the five sheaths is", ["ānandamaya kośa", "annamaya kośa", "manomaya kośa", "prāṇamaya kośa"], "A", "Bliss.", "Pañca-kośa"],
        ["HARD", "The fourth state of consciousness in the Māṇḍūkya Upaniṣad is", ["turīya", "suṣupti", "svapna", "jāgrat"], "A", "Beyond.", "States"],
      ],
    },
    "Bhagavadgītā": {
      lesson: [
        { id: "txt", type: "text", heading: "Teachings", body: "The Gītā (in the Mahābhārata) is Kṛṣṇa's counsel to Arjuna. Karma-yoga: act according to one's svadharma without attachment to fruits ('karmaṇy evādhikāras te mā phaleṣu kadācana'), offering actions to God. Niṣkāma karma resolves the conflict between action and renunciation. The sthitaprajña (one of steady wisdom, ch. 2) is free from desire and fear, equanimous in pleasure and pain. Lokasaṃgraha: acting for the welfare and maintenance of the world. Synthesis of jñāna, bhakti and karma yogas. Svadharma is better than paradharma well performed. The imperishable self cannot be slain." },
      ],
      mcqs: [
        ["EASY", "The Bhagavadgītā is part of the", ["Mahābhārata", "Rāmāyaṇa", "Ṛgveda", "Manusmṛti"], "A", "Bhīṣma Parva.", "Text"],
        ["EASY", "Acting without attachment to the fruits of action is", ["niṣkāma karma", "sakāma karma", "prapatti", "nirjarā"], "A", "Desireless action.", "Karma-yoga"],
        ["MEDIUM", "The person of steady wisdom in the Gītā is the", ["sthitaprajña", "bodhisattva", "arhat", "tīrthaṅkara"], "A", "Chapter 2.", "Sthitaprajña"],
        ["MEDIUM", "Lokasaṃgraha means", ["acting for the welfare of the world", "renouncing the world", "ritual sacrifice", "knowledge of Brahman"], "A", "Gītā 3.", "Lokasaṃgraha"],
        ["HARD", "The Gītā says one's own dharma, though imperfect, is better than", ["another's dharma well performed", "no dharma", "knowledge", "devotion"], "A", "Svadharma.", "Svadharma"],
        ["HARD", "The Gītā's ethical teaching is best described as a", ["synthesis of action, knowledge and devotion", "rejection of action", "pure hedonism", "materialism"], "A", "Integration.", "Synthesis"],
      ],
    },
    "Dharmaśāstras: dharma, ṛta, puruṣārthas and varṇāśrama": {
      lesson: [
        { id: "tab", type: "table", caption: "Key concepts", headers: ["Concept", "Meaning"], rows: [["Ṛta", "Vedic cosmic and moral order, precursor of dharma"], ["Dharma", "Duty, righteousness, law sustaining society; sources: Śruti, Smṛti, sadācāra, conscience"], ["Puruṣārthas", "Four aims of life: dharma, artha (wealth), kāma (pleasure), mokṣa (liberation)"], ["Śreyas and preyas", "The good versus the pleasant (Kaṭha Upaniṣad)"], ["Varṇāśramadharma", "Duties by varṇa (social order) and āśrama (stage of life: brahmacarya, gṛhastha, vānaprastha, saṃnyāsa)"], ["Svadharma vs sādhāraṇa dharma", "Particular duties vs universal duties (non-violence, truth, non-stealing)"], ["Ṛṇa", "Three debts: to gods (deva), sages (ṛṣi), ancestors (pitṛ)"], ["Yajña", "Sacrifice; later five great sacrifices of the householder"]] },
      ],
      mcqs: [
        ["EASY", "The four puruṣārthas are dharma, artha, kāma and", ["mokṣa", "karma", "yajña", "ṛta"], "A", "Aims of life.", "Puruṣārthas"],
        ["EASY", "The Vedic concept of cosmic order is", ["ṛta", "māyā", "apūrva", "śūnyatā"], "A", "Precursor of dharma.", "Ṛta"],
        ["MEDIUM", "The distinction between śreyas and preyas appears in the", ["Kaṭha Upaniṣad", "Gītā only", "Nyāyasūtra", "Yogasūtra"], "A", "Naciketas.", "Śreyas"],
        ["MEDIUM", "The householder stage of life is", ["gṛhastha", "brahmacarya", "vānaprastha", "saṃnyāsa"], "A", "Āśramas.", "Varṇāśrama"],
        ["HARD", "Universal duties binding on all, such as truthfulness, are", ["sādhāraṇa dharma", "svadharma", "āpaddharma", "varṇadharma"], "A", "Common.", "Dharma"],
        ["HARD", "The three ṛṇas are debts to the gods, the sages and", ["the ancestors", "the king", "the guru only", "the poor"], "A", "Pitṛ-ṛṇa.", "Ṛṇa"],
      ],
    },
    "Law of karma": {
      lesson: [
        { id: "txt", type: "text", heading: "Karma and rebirth", body: "The law of karma holds that every voluntary action produces consequences for the agent, in this or future lives — a moral law of cause and effect. Types: sañcita (accumulated), prārabdha (begun to bear fruit, shaping the present life), kriyamāṇa/āgāmi (being produced now). Knowledge destroys sañcita and prevents āgāmi but prārabdha must be exhausted. Different schools explain the mechanism: apūrva (Mīmāṃsā), adṛṣṭa (Nyāya–Vaiśeṣika), karmic matter (Jainism), intention-driven karma without a self (Buddhism), Īśvara as dispenser (theistic schools). Objections: fatalism versus freedom, the problem of the first karma (answered by beginninglessness)." },
      ],
      mcqs: [
        ["EASY", "The law of karma links actions with", ["their moral consequences for the agent", "random fate", "divine whim only", "social status alone"], "A", "Moral causation.", "Karma"],
        ["EASY", "Karma that has begun to bear fruit in the present life is", ["prārabdha", "sañcita", "āgāmi", "kriyamāṇa"], "A", "Types.", "Types"],
        ["MEDIUM", "Accumulated karma from past lives yet to bear fruit is", ["sañcita", "prārabdha", "āgāmi", "nirjarā"], "A", "Store.", "Types"],
        ["MEDIUM", "In Jainism karma is understood as", ["subtle matter binding the soul", "an unseen potency", "an illusion", "intention only"], "A", "Pudgala.", "Schools"],
        ["HARD", "According to Vedānta, the knowledge of Brahman cannot destroy", ["prārabdha karma", "sañcita karma", "āgāmi karma", "any karma"], "A", "Body continues.", "Types"],
        ["HARD", "The objection that karma implies fatalism is answered by holding that", ["present free action shapes future results", "all is predetermined", "karma is unreal", "God controls everything arbitrarily"], "A", "Freedom.", "Objections"],
      ],
    },
    "Kāśmīra Śaivism and Śaivasiddhānta": {
      lesson: [
        { id: "ks", type: "text", heading: "Kāśmīra Śaivism (Pratyabhijñā)", body: "Non-dual Śaiva philosophy (Vasugupta, Somānanda, Utpaladeva, Abhinavagupta). Śiva is pure consciousness (prakāśa) that is also self-aware (vimarśa), whose power (Śakti) manifests the universe freely (svātantrya) through 36 tattvas; the world is real as Śiva's self-expression (ābhāsavāda), not illusion. Bondage is forgetting; liberation is recognition (pratyabhijñā) of oneself as Śiva. Kriyā (action) is an essential aspect of the divine." },
        { id: "ss", type: "text", heading: "Śaivasiddhānta", body: "Dualistic/pluralistic Tamil Śaiva system (Meykaṇḍar's Śivajñānabodham). Three eternal realities: pati (God, Śiva), paśu (souls) and pāśa (bonds: āṇava — innate impurity, karma, māyā). Śiva acts through his grace (arul, śakti). Proofs: the world as effect needs an intelligent cause. Liberation: souls freed from bonds by grace attain union with Śiva while remaining distinct." },
      ],
      mcqs: [
        ["EASY", "Pratyabhijñā means", ["recognition", "liberation through action", "devotion", "illusion"], "A", "Kāśmīra Śaivism.", "Kāśmīra Śaivism"],
        ["EASY", "The three realities of Śaivasiddhānta are pati, paśu and", ["pāśa", "prakṛti", "puruṣa", "pramāṇa"], "A", "God, souls, bonds.", "Śaivasiddhānta"],
        ["MEDIUM", "The major Kashmiri Śaiva philosopher who also wrote on aesthetics is", ["Abhinavagupta", "Meykaṇḍar", "Basava", "Madhva"], "A", "Tantrāloka.", "Kāśmīra Śaivism"],
        ["MEDIUM", "In Kāśmīra Śaivism the world is", ["a real manifestation of Śiva's freedom", "an illusion", "independent matter", "non-existent"], "A", "Ābhāsavāda.", "Kāśmīra Śaivism"],
        ["HARD", "The innate impurity binding souls in Śaivasiddhānta is", ["āṇava mala", "apūrva", "avidyā only", "adṛṣṭa"], "A", "Three malas.", "Śaivasiddhānta"],
        ["HARD", "Śaivasiddhānta's foundational text Śivajñānabodham is by", ["Meykaṇḍar", "Vasugupta", "Utpaladeva", "Rāmānuja"], "A", "13th century.", "Śaivasiddhānta"],
      ],
    },
    "Vīraśaivism, Śāktism and Vaiṣṇavism": {
      lesson: [
        { id: "tab", type: "table", caption: "Traditions", headers: ["Tradition", "Philosophical basis"], rows: [["Vīraśaivism (Liṅgāyata)", "Basavaṇṇa and vacana poets (12th century Karnataka); Śaktiviśiṣṭādvaita — Śiva qualified by Śakti; iṣṭaliṅga worn on the body; ṣaṭsthala (six stages) of spiritual ascent; rejection of caste and ritualism; dignity of labour (kāyaka)"], ["Śāktism", "The Goddess (Devī/Śakti) as supreme reality and power; Devī Māhātmya; Tantra; Śrīvidyā; Śiva and Śakti inseparable, Śakti as active principle"], ["Vaiṣṇavism", "Viṣṇu/Kṛṣṇa as supreme personal God; bhakti and prapatti; avatāras; schools of Rāmānuja, Madhva, Nimbārka, Vallabha, Caitanya; Pāñcarātra theology"]] },
      ],
      mcqs: [
        ["EASY", "Vīraśaivism is associated with", ["Basavaṇṇa", "Rāmānuja", "Śaṅkara", "Abhinavagupta"], "A", "12th century.", "Vīraśaivism"],
        ["EASY", "Śāktism worships the supreme reality as", ["the Goddess (Śakti)", "Viṣṇu", "Śiva only as ascetic", "Brahmā"], "A", "Devī.", "Śāktism"],
        ["MEDIUM", "The philosophy of Vīraśaivism is called", ["Śaktiviśiṣṭādvaita", "Śuddhādvaita", "Dvaita", "Pratyabhijñā"], "A", "Qualified by Śakti.", "Vīraśaivism"],
        ["MEDIUM", "Vīraśaivism's six-stage spiritual path is", ["ṣaṭsthala", "aṣṭāṅga", "pañca-kośa", "trikāya"], "A", "Six stages.", "Vīraśaivism"],
        ["HARD", "The Vīraśaiva concept of dignity of work is", ["kāyaka", "dāsoha only", "sevā", "yajña"], "A", "Labour as worship.", "Vīraśaivism"],
        ["HARD", "The Devī Māhātmya is a key text of", ["Śāktism", "Vaiṣṇavism", "Jainism", "Mīmāṃsā"], "A", "Mārkaṇḍeya Purāṇa.", "Śāktism"],
      ],
    },
  },
};
