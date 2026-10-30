// XH · Sociology: Sociological Theory and Research Methodology and Methods topics: lessons and practice MCQs (original
// content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const XH_SOCIO_THEORY: Record<string, Record<string, TopicContent>> = {
  "Sociological Theory": {
    "Karl Marx": {
      lesson: [
        { id: "txt", type: "text", heading: "Historical materialism and class", body: "Marx held that the mode of production — forces (technology, labour) and relations of production (ownership) — forms the economic base that shapes the superstructure (law, politics, religion, ideology). History moves through modes of production (primitive communism, slavery, feudalism, capitalism) via class struggle. Under capitalism the bourgeoisie owns the means of production and appropriates surplus value from the proletariat; class in itself becomes class for itself through class consciousness; false consciousness and ideology ('the ideas of the ruling class are in every epoch the ruling ideas'). Alienation of workers; commodity fetishism; religion as 'the opium of the people'. Predicted revolution leading to socialism and communism." },
      ],
      mcqs: [
        ["EASY", "For Marx, the motor of history is", ["class struggle", "religion", "ideas", "great individuals"], "A", "Manifesto.", "Class"],
        ["EASY", "Marx called religion the", ["opium of the people", "glue of society", "source of capitalism", "collective conscience"], "A", "1844.", "Religion"],
        ["MEDIUM", "A class aware of its common interests and acting together is a", ["class for itself", "class in itself", "status group", "estate"], "A", "Class consciousness.", "Class"],
        ["MEDIUM", "In Marx's model, law and politics belong to the", ["superstructure", "base", "forces of production", "mode of exchange"], "A", "Base–superstructure.", "Materialism"],
        ["HARD", "Workers' acceptance of ideas against their own class interests is", ["false consciousness", "anomie", "verstehen", "habitus"], "A", "Ideology.", "Ideology"],
        ["HARD", "Marx's sequence of modes of production places feudalism before", ["capitalism", "slavery", "primitive communism", "ancient society"], "A", "Historical stages.", "Materialism"],
      ],
    },
    "Emile Durkheim": {
      lesson: [
        { id: "txt", type: "text", heading: "Social facts and solidarity", body: "Durkheim defined sociology as the study of social facts — ways of acting, thinking and feeling external to individuals and exercising constraint (Rules of Sociological Method, 1895: 'treat social facts as things'). The Division of Labour (1893): mechanical solidarity (likeness, strong collective conscience, repressive law) in simple societies versus organic solidarity (interdependence through specialisation, restitutive law) in modern societies. Suicide (1897): rates vary with social integration and regulation — egoistic, altruistic, anomic, fatalistic. Anomie: normlessness. The Elementary Forms of Religious Life (1912): religion as a unified system of beliefs and practices relative to sacred things, uniting a moral community; totemism; collective effervescence. Functionalist explanations of social institutions." },
      ],
      mcqs: [
        ["EASY", "Durkheim's subject matter of sociology is", ["social facts", "individual motives", "class struggle", "verstehen"], "A", "Rules.", "Social facts"],
        ["EASY", "Normlessness in Durkheim's work is called", ["anomie", "alienation", "rationalisation", "habitus"], "A", "Concept.", "Anomie"],
        ["MEDIUM", "Solidarity based on interdependence through specialisation is", ["organic solidarity", "mechanical solidarity", "segmentary solidarity", "collective effervescence"], "A", "Division of Labour.", "Solidarity"],
        ["MEDIUM", "Suicide resulting from excessive integration (e.g. self-sacrifice) is", ["altruistic", "egoistic", "anomic", "fatalistic"], "A", "Typology.", "Suicide"],
        ["HARD", "Durkheim held that in societies with mechanical solidarity law is mainly", ["repressive", "restitutive", "contractual", "customary only"], "A", "Indicator.", "Solidarity"],
        ["HARD", "In The Elementary Forms, Durkheim studied", ["Australian totemism", "Indian caste", "Protestant sects", "European suicide"], "A", "Arunta.", "Religion"],
      ],
    },
    "Max Weber": {
      lesson: [
        { id: "txt", type: "text", heading: "Interpretive sociology", body: "Weber defined sociology as the interpretive understanding (verstehen) of social action and its causal explanation. Types of social action: instrumentally rational (zweckrational), value-rational (wertrational), affectual and traditional. Ideal types are analytical constructs. The Protestant Ethic and the Spirit of Capitalism (1905): Calvinist predestination and worldly asceticism fostered capitalist rational conduct (elective affinity). Authority (legitimate domination): traditional, charismatic (routinisation of charisma) and rational-legal; bureaucracy as the most rational form (hierarchy, rules, impersonality, expertise) — the 'iron cage'. Stratification: class (market situation), status (honour, lifestyle), party (power). Rationalisation and disenchantment of the world; value neutrality." },
      ],
      mcqs: [
        ["EASY", "Weber's method of interpretive understanding is", ["verstehen", "dialectic", "functionalism", "ethnomethodology"], "A", "Method.", "Method"],
        ["EASY", "The Protestant Ethic and the Spirit of Capitalism was written by", ["Max Weber", "Emile Durkheim", "Karl Marx", "Georg Simmel"], "A", "1905.", "Religion"],
        ["MEDIUM", "Authority based on extraordinary personal qualities is", ["charismatic", "traditional", "rational-legal", "bureaucratic"], "A", "Types.", "Authority"],
        ["MEDIUM", "Weber's three dimensions of stratification are class, status and", ["party", "caste", "estate", "income"], "A", "Multidimensional.", "Stratification"],
        ["HARD", "An analytical construct accentuating features of a phenomenon is an", ["ideal type", "social fact", "total social fact", "habitus"], "A", "Method.", "Method"],
        ["HARD", "Weber's 'iron cage' refers to", ["the constraining rationality of bureaucratic capitalism", "prison reform", "feudal bondage", "caste rules"], "A", "Stahlhartes Gehäuse.", "Rationalisation"],
      ],
    },
    "Malinowski and Radcliffe-Brown": {
      lesson: [
        { id: "mal", type: "text", heading: "Malinowski", body: "Bronislaw Malinowski pioneered intensive fieldwork and participant observation (Trobriand Islands; Argonauts of the Western Pacific, 1922: the Kula ring of ceremonial exchange). His functionalism explained institutions as satisfying basic biological and derived needs of individuals (psychological/biological functionalism), e.g. magic reduces anxiety in uncertain situations." },
        { id: "rb", type: "text", heading: "Radcliffe-Brown", body: "A. R. Radcliffe-Brown developed structural-functionalism: social structure is the network of actually existing social relations; the function of an institution is its contribution to maintaining the social structure (analogy with organisms); studied the Andaman Islanders, kinship (joking and avoidance relationships), totemism. He drew on Durkheim and rejected Malinowski's individual needs." },
      ],
      mcqs: [
        ["EASY", "Argonauts of the Western Pacific was written by", ["Bronislaw Malinowski", "A. R. Radcliffe-Brown", "E. E. Evans-Pritchard", "Margaret Mead"], "A", "1922.", "Malinowski"],
        ["EASY", "The Kula ring is a system of", ["ceremonial exchange", "caste hierarchy", "marriage alliance", "land tenure"], "A", "Trobriands.", "Malinowski"],
        ["MEDIUM", "Malinowski's functionalism explains institutions by", ["individual biological and derived needs", "contributions to social structure only", "class struggle", "rational choice"], "A", "Needs.", "Malinowski"],
        ["MEDIUM", "Radcliffe-Brown studied the", ["Andaman Islanders", "Trobriand Islanders", "Nuer", "Samoans"], "A", "1922.", "Radcliffe-Brown"],
        ["HARD", "Radcliffe-Brown defined function as", ["the contribution of an institution to maintaining social structure", "satisfaction of individual needs", "manifest purpose", "economic utility"], "A", "Structural-functionalism.", "Radcliffe-Brown"],
        ["HARD", "Malinowski argued that Trobriand magic is used mainly", ["in uncertain, risky activities", "in all fishing equally", "only for healing", "never in gardening"], "A", "Anxiety.", "Malinowski"],
      ],
    },
    "Talcott Parsons": {
      lesson: [
        { id: "txt", type: "text", heading: "Systems theory", body: "Parsons (The Structure of Social Action 1937; The Social System 1951) developed a voluntaristic theory of action and later a grand structural-functional theory. Social systems must meet four functional prerequisites — AGIL: Adaptation (economy), Goal attainment (polity), Integration (law, community), Latency/pattern maintenance (family, education, religion). Action systems: behavioural organism, personality, social system and cultural system. Pattern variables describe role orientations: affectivity/affective neutrality, particularism/universalism, ascription/achievement, diffuseness/specificity, collectivity/self orientation. Socialisation internalises values; the sick role; evolutionary universals. Critics: overemphasis on consensus and stability (Mills's 'grand theory', Dahrendorf)." },
      ],
      mcqs: [
        ["EASY", "AGIL was formulated by", ["Talcott Parsons", "Robert Merton", "Emile Durkheim", "Max Weber"], "A", "Functional prerequisites.", "AGIL"],
        ["EASY", "In AGIL, 'G' stands for", ["goal attainment", "group", "growth", "government only"], "A", "Acronym.", "AGIL"],
        ["MEDIUM", "In AGIL, the function performed mainly by the economy is", ["adaptation", "integration", "latency", "goal attainment"], "A", "Subsystems.", "AGIL"],
        ["MEDIUM", "Choosing by fixed criteria for all rather than personal relationships is", ["universalism", "particularism", "ascription", "diffuseness"], "A", "Pattern variables.", "Pattern variables"],
        ["HARD", "C. Wright Mills criticised Parsons's work as", ["grand theory", "abstracted empiricism", "conflict theory", "ethnomethodology"], "A", "Sociological Imagination.", "Critique"],
        ["HARD", "Parsons's concept describing legitimate exemption from roles during illness is the", ["sick role", "status set", "role strain", "anomie"], "A", "The Social System.", "Concepts"],
      ],
    },
    "Robert K. Merton": {
      lesson: [
        { id: "txt", type: "text", heading: "Middle-range functionalism", body: "Merton advocated theories of the middle range between grand theory and raw empiricism. He refined functionalism: manifest functions (intended, recognised) vs latent functions (unintended, unrecognised: the Hopi rain dance builds solidarity); dysfunctions; functional alternatives; critique of postulates of functional unity, universal functionalism and indispensability. Social Theory and Social Structure: strain theory of deviance (anomie as gap between cultural goals and institutional means → conformity, innovation, ritualism, retreatism, rebellion); reference groups and relative deprivation; role set; self-fulfilling prophecy; sociology of science (CUDOS norms)." },
      ],
      mcqs: [
        ["EASY", "Theories of the middle range were advocated by", ["Robert K. Merton", "Talcott Parsons", "C. Wright Mills", "Erving Goffman"], "A", "Concept.", "Middle range"],
        ["EASY", "Unintended and unrecognised consequences are", ["latent functions", "manifest functions", "dysfunctions only", "pattern variables"], "A", "Merton.", "Functions"],
        ["MEDIUM", "In Merton's strain theory, accepting goals but using illegitimate means is", ["innovation", "ritualism", "retreatism", "rebellion"], "A", "Modes of adaptation.", "Deviance"],
        ["MEDIUM", "The group whose standards one uses for self-evaluation is a", ["reference group", "primary group", "status group", "peer group only"], "A", "Merton.", "Reference groups"],
        ["HARD", "A false belief that makes itself come true is a", ["self-fulfilling prophecy", "latent function", "ideal type", "role set"], "A", "Merton 1948.", "Concepts"],
        ["HARD", "Abandoning goals but rigidly following rules is", ["ritualism", "innovation", "conformity", "retreatism"], "A", "Bureaucrat.", "Deviance"],
      ],
    },
    "Lévi-Strauss and structuralism": {
      lesson: [
        { id: "txt", type: "text", heading: "Structural anthropology", body: "Claude Lévi-Strauss applied structural linguistics (Saussure, Jakobson) to culture: social phenomena are systems of signs governed by unconscious structures of the human mind, especially binary oppositions (nature/culture, raw/cooked). The Elementary Structures of Kinship (1949): alliance theory — the incest taboo compels exchange of women between groups; restricted vs generalised exchange; cross-cousin marriage. Myth analysis (Mythologiques): myths are made of mythemes and mediate contradictions. The Savage Mind: 'bricolage' and concrete science. Critiques: ahistorical, neglects agency and practice (Bourdieu)." },
      ],
      mcqs: [
        ["EASY", "Structural anthropology is associated with", ["Claude Lévi-Strauss", "Bronislaw Malinowski", "Clifford Geertz", "Max Weber"], "A", "Founder.", "Structuralism"],
        ["EASY", "Lévi-Strauss analysed culture through", ["binary oppositions", "class struggle", "rational action", "dramaturgy"], "A", "Method.", "Structuralism"],
        ["MEDIUM", "The Elementary Structures of Kinship emphasises", ["exchange and alliance between groups", "descent groups only", "nuclear families", "economic class"], "A", "Alliance theory.", "Kinship"],
        ["MEDIUM", "The smallest units of myth for Lévi-Strauss are", ["mythemes", "phonemes", "memes", "archetypes"], "A", "Myth analysis.", "Myth"],
        ["HARD", "For Lévi-Strauss, the incest taboo is significant because it", ["forces exchange between groups, founding culture", "is biologically determined", "is unique to Europe", "prevents property transfer"], "A", "Nature to culture.", "Kinship"],
        ["HARD", "Lévi-Strauss's concept of improvising with available materials is", ["bricolage", "habitus", "thick description", "verstehen"], "A", "Savage Mind.", "Myth"],
      ],
    },
    "Mead and Schutz": {
      lesson: [
        { id: "mead", type: "text", heading: "G. H. Mead", body: "Mead's social behaviourism (Mind, Self and Society, 1934) founded symbolic interactionism (term coined by Blumer). The self emerges through social interaction and taking the role of the other: 'I' (spontaneous, creative) and 'me' (internalised attitudes of others). Development through play stage (taking specific roles) and game stage (taking the role of the generalised other). Significant symbols (language) enable shared meanings." },
        { id: "sch", type: "text", heading: "Alfred Schutz", body: "Schutz brought Husserl's phenomenology to sociology (The Phenomenology of the Social World, 1932): the everyday lifeworld is taken for granted through the natural attitude; people use typifications and stocks of knowledge at hand; intersubjectivity; 'because' and 'in-order-to' motives; multiple realities. Influenced Berger and Luckmann's The Social Construction of Reality and Garfinkel's ethnomethodology." },
      ],
      mcqs: [
        ["EASY", "Mind, Self and Society presents the ideas of", ["George Herbert Mead", "Alfred Schutz", "Herbert Blumer", "Charles Cooley"], "A", "1934.", "Mead"],
        ["EASY", "Phenomenological sociology was developed by", ["Alfred Schutz", "Talcott Parsons", "Emile Durkheim", "Robert Merton"], "A", "1932.", "Schutz"],
        ["MEDIUM", "For Mead, the organised attitudes of the community taken by the self are the", ["generalised other", "significant other", "looking-glass self", "id"], "A", "Game stage.", "Mead"],
        ["MEDIUM", "The term 'symbolic interactionism' was coined by", ["Herbert Blumer", "G. H. Mead", "Erving Goffman", "Max Weber"], "A", "1937.", "Mead"],
        ["HARD", "Schutz's concept of the mental categories people use to classify experience is", ["typifications", "pattern variables", "mythemes", "ideal speech"], "A", "Stock of knowledge.", "Schutz"],
        ["HARD", "In Mead, the spontaneous, creative aspect of the self is the", ["'I'", "'me'", "generalised other", "superego"], "A", "Two phases.", "Mead"],
      ],
    },
    "Garfinkel's ethnomethodology": {
      lesson: [
        { id: "txt", type: "text", heading: "Methods of everyday life", body: "Harold Garfinkel (Studies in Ethnomethodology, 1967) studied the methods ordinary members use to produce and make sense of social order in everyday situations. Social order is an ongoing accomplishment, not imposed by internalised norms (contrast Parsons). Key ideas: indexicality (meaning depends on context), reflexivity (accounts constitute the settings they describe), the documentary method of interpretation, and accountability. Breaching experiments (e.g. students acting as lodgers at home, or insisting on clarification of ordinary remarks) reveal taken-for-granted background expectancies by disrupting them. The Agnes case study examined the accomplishment of gender. Influenced conversation analysis (Sacks)." },
      ],
      mcqs: [
        ["EASY", "Ethnomethodology was founded by", ["Harold Garfinkel", "Erving Goffman", "Alfred Schutz", "Herbert Blumer"], "A", "1967.", "Founder"],
        ["EASY", "Deliberately disrupting routines to reveal hidden rules is a", ["breaching experiment", "survey", "focus group", "content analysis"], "A", "Method.", "Methods"],
        ["MEDIUM", "Ethnomethodology sees social order as", ["an ongoing practical accomplishment of members", "imposed by internalised norms", "economic", "biologically fixed"], "A", "Versus Parsons.", "Theory"],
        ["MEDIUM", "The dependence of meaning on context is called", ["indexicality", "reflexivity", "reification", "rationalisation"], "A", "Concept.", "Concepts"],
        ["HARD", "Garfinkel's case study of Agnes concerned the", ["accomplishment of gender identity", "Protestant ethic", "suicide rates", "bureaucracy"], "A", "Passing.", "Studies"],
        ["HARD", "Conversation analysis developed from ethnomethodology mainly through", ["Harvey Sacks", "Talcott Parsons", "Robert Merton", "Max Weber"], "A", "Turn-taking.", "Influence"],
      ],
    },
    "Erving Goffman": {
      lesson: [
        { id: "txt", type: "text", heading: "Dramaturgy and interaction order", body: "Goffman (The Presentation of Self in Everyday Life, 1959) used the dramaturgical metaphor: individuals are performers managing impressions before audiences; front stage (performance) and back stage (relaxed, hidden); props, setting, teams and face-work. Asylums (1961): total institutions (mental hospitals, prisons) strip inmates' identities (mortification of self). Stigma (1963): spoiled identity; discredited and discreditable; managing stigma. Frame Analysis (1974): frames organise experience. The interaction order is a domain of study in its own right; civil inattention in public." },
      ],
      mcqs: [
        ["EASY", "The Presentation of Self in Everyday Life was written by", ["Erving Goffman", "Harold Garfinkel", "G. H. Mead", "Clifford Geertz"], "A", "1959.", "Dramaturgy"],
        ["EASY", "Goffman's approach using theatrical metaphors is", ["dramaturgy", "structuralism", "functionalism", "ethnography of speaking"], "A", "Method.", "Dramaturgy"],
        ["MEDIUM", "Places where people relax out of public view are", ["back stage", "front stage", "total institutions", "frames"], "A", "Dramaturgy.", "Dramaturgy"],
        ["MEDIUM", "Prisons and mental hospitals are Goffman's", ["total institutions", "primary groups", "secondary territories", "bureaucracies"], "A", "Asylums.", "Asylums"],
        ["HARD", "Goffman's term for a deeply discrediting attribute is", ["stigma", "anomie", "habitus", "charisma"], "A", "1963.", "Stigma"],
        ["HARD", "Politely ignoring strangers in public is Goffman's", ["civil inattention", "face-work", "role distance", "impression management"], "A", "Interaction order.", "Concepts"],
      ],
    },
    "Clifford Geertz": {
      lesson: [
        { id: "txt", type: "text", heading: "Interpretive anthropology", body: "Geertz (The Interpretation of Cultures, 1973) defined culture as 'webs of significance' that humans have spun, so its analysis is 'not an experimental science in search of law but an interpretive one in search of meaning'. Ethnography is thick description: interpreting the layered meanings of actions (a wink versus a twitch, after Ryle). 'Deep Play: Notes on the Balinese Cockfight' reads the cockfight as a text through which Balinese tell themselves stories about status. Religion as a cultural system of symbols establishing moods and motivations. Works also on Indonesia (Agricultural Involution) and Morocco." },
      ],
      mcqs: [
        ["EASY", "The concept of 'thick description' is associated with", ["Clifford Geertz", "Claude Lévi-Strauss", "Erving Goffman", "Talcott Parsons"], "A", "1973.", "Thick description"],
        ["EASY", "Geertz described culture as", ["webs of significance", "a social fact", "an economic base", "an iron cage"], "A", "Interpretation of Cultures.", "Culture"],
        ["MEDIUM", "Geertz's famous essay on the Balinese cockfight is titled", ["Deep Play", "Thick Description", "Agricultural Involution", "Local Knowledge"], "A", "1972.", "Works"],
        ["MEDIUM", "Geertz's approach to culture is", ["interpretive, seeking meaning", "experimental, seeking laws", "economic", "biological"], "A", "Hermeneutic.", "Culture"],
        ["HARD", "The wink versus twitch example, used to explain thick description, comes from", ["Gilbert Ryle", "Max Weber", "Clifford Geertz himself only", "Ludwig Wittgenstein"], "A", "Borrowed.", "Thick description"],
        ["HARD", "Geertz defined religion as", ["a system of symbols establishing powerful moods and motivations", "the opium of the people", "a social fact about the sacred only", "a mode of production"], "A", "1966 essay.", "Religion"],
      ],
    },
    "Conflict theory: Dahrendorf, Coser and Althusser": {
      lesson: [
        { id: "tab", type: "table", caption: "Conflict theorists", headers: ["Thinker", "Key ideas"], rows: [["Ralf Dahrendorf", "Class and Class Conflict in Industrial Society (1959): conflict arises from unequal distribution of authority in imperatively coordinated associations, not only property; quasi-groups and interest groups"], ["Lewis Coser", "The Functions of Social Conflict (1956): conflict can be functional — strengthening group boundaries, cohesion and adaptation; realistic vs non-realistic conflict; safety-valve institutions"], ["Louis Althusser", "Structural Marxism: Repressive State Apparatuses (police, army) and Ideological State Apparatuses (school, family, church, media); interpellation; relative autonomy of the superstructure; overdetermination"], ["Others", "C. Wright Mills's power elite; Randall Collins"]] },
      ],
      mcqs: [
        ["EASY", "The Functions of Social Conflict was written by", ["Lewis Coser", "Ralf Dahrendorf", "Louis Althusser", "C. Wright Mills"], "A", "1956.", "Coser"],
        ["EASY", "Althusser distinguished ideological state apparatuses from", ["repressive state apparatuses", "economic base", "civil society", "status groups"], "A", "ISAs and RSAs.", "Althusser"],
        ["MEDIUM", "Dahrendorf located the source of conflict in", ["unequal distribution of authority", "ownership of property only", "religion", "biology"], "A", "Authority.", "Dahrendorf"],
        ["MEDIUM", "Schools and the media are, for Althusser,", ["ideological state apparatuses", "repressive state apparatuses", "base structures", "status groups"], "A", "ISA.", "Althusser"],
        ["HARD", "Coser's 'safety-valve' institutions", ["allow hostility to be released without disrupting relations", "increase revolution", "abolish conflict", "repress dissent violently"], "A", "Functions.", "Coser"],
        ["HARD", "Dahrendorf's 'imperatively coordinated associations' are", ["organisations with authority relations", "families", "markets", "castes"], "A", "Concept.", "Dahrendorf"],
      ],
    },
    "Bourdieu, Foucault, Habermas, Giddens and the Frankfurt School": {
      lesson: [
        { id: "tab", type: "table", caption: "Recent theorists", headers: ["Thinker", "Key concepts"], rows: [["Pierre Bourdieu", "Habitus, field, forms of capital (economic, cultural, social, symbolic), symbolic violence, distinction; reproduction through education"], ["Michel Foucault", "Power/knowledge, discourse, disciplinary power and surveillance (Panopticon; Discipline and Punish), biopower, governmentality, genealogy"], ["Jürgen Habermas", "Communicative action, public sphere, lifeworld and system, legitimation crisis"], ["Anthony Giddens", "Structuration theory: duality of structure (structure is both medium and outcome of action); reflexive modernity, time–space distanciation"], ["Frankfurt School", "Critical theory: Horkheimer, Adorno (culture industry), Marcuse (One-Dimensional Man), Fromm, Benjamin; critique of instrumental reason"]] },
      ],
      mcqs: [
        ["EASY", "The concept of habitus is associated with", ["Pierre Bourdieu", "Michel Foucault", "Anthony Giddens", "Jürgen Habermas"], "A", "Dispositions.", "Bourdieu"],
        ["EASY", "Structuration theory was developed by", ["Anthony Giddens", "Pierre Bourdieu", "Talcott Parsons", "Herbert Marcuse"], "A", "1984.", "Giddens"],
        ["MEDIUM", "Foucault used the Panopticon to illustrate", ["disciplinary power through surveillance", "communicative action", "cultural capital", "the culture industry"], "A", "Discipline and Punish.", "Foucault"],
        ["MEDIUM", "The 'culture industry' critique comes from", ["Adorno and Horkheimer", "Bourdieu and Passeron", "Giddens and Beck", "Berger and Luckmann"], "A", "Dialectic of Enlightenment.", "Frankfurt School"],
        ["HARD", "Giddens's 'duality of structure' means structure is", ["both medium and outcome of social practices", "fixed and external", "only economic", "purely mental"], "A", "Constitution of Society.", "Giddens"],
        ["HARD", "Bourdieu's 'symbolic violence' refers to", ["domination accepted as legitimate by the dominated", "physical force", "war", "verbal abuse"], "A", "Concept.", "Bourdieu"],
      ],
    },
    "Indian sociological thinkers": {
      lesson: [
        { id: "tab", type: "table", caption: "Thinkers and contributions", headers: ["Thinker", "Contribution"], rows: [["M. K. Gandhi", "Swaraj, sarvodaya, village self-sufficiency, critique of modern civilisation"], ["B. R. Ambedkar", "Caste as graded inequality and endogamy (Castes in India, 1916), annihilation of caste, social democracy"], ["Radhakamal Mukerjee", "Social ecology, regional sociology, values; Lucknow school"], ["G. S. Ghurye", "Indological approach; Caste and Race in India (1932): six features of caste"], ["M. N. Srinivas", "Field view; Sanskritisation, Westernisation, dominant caste (Rampura)"], ["Irawati Karve", "Kinship Organisation in India: kinship zones (north, central, south, east)"], ["A. R. Desai", "Marxist; Social Background of Indian Nationalism (1948)"], ["André Béteille", "Caste, Class and Power (Sripuram); inequality"], ["Others", "D. P. Mukerji (tradition), Leela Dube (gender, kinship), Yogendra Singh (modernisation of tradition), T. N. Madan"]] },
      ],
      mcqs: [
        ["EASY", "The concept of Sanskritisation was introduced by", ["M. N. Srinivas", "G. S. Ghurye", "A. R. Desai", "Irawati Karve"], "A", "1952.", "Srinivas"],
        ["EASY", "Caste and Race in India was written by", ["G. S. Ghurye", "M. N. Srinivas", "André Béteille", "Radhakamal Mukerjee"], "A", "1932.", "Ghurye"],
        ["MEDIUM", "Kinship Organisation in India, describing kinship zones, was written by", ["Irawati Karve", "Leela Dube", "T. N. Madan", "Iravati Mehta"], "A", "1953.", "Karve"],
        ["MEDIUM", "Social Background of Indian Nationalism was written by", ["A. R. Desai", "D. P. Mukerji", "Yogendra Singh", "Ranajit Guha"], "A", "1948.", "Desai"],
        ["HARD", "Caste, Class and Power, based on Sripuram village, was written by", ["André Béteille", "M. N. Srinivas", "F. G. Bailey", "Kathleen Gough"], "A", "1965.", "Béteille"],
        ["HARD", "Social ecology and regional sociology are associated with", ["Radhakamal Mukerjee", "G. S. Ghurye", "Louis Dumont", "S. C. Dube"], "A", "Lucknow school.", "Mukerjee"],
      ],
    },
  },

  "Research Methodology and Methods": {
    "Philosophy of science: Popper and Kuhn": {
      lesson: [
        { id: "txt", type: "text", heading: "Science and its growth", body: "Karl Popper (The Logic of Scientific Discovery, 1934/1959) rejected induction as the basis of science: theories are bold conjectures that can never be verified but can be falsified; falsifiability demarcates science from non-science (he criticised Marxism and psychoanalysis as unfalsifiable). Science advances by conjectures and refutations. Thomas Kuhn (The Structure of Scientific Revolutions, 1962): normal science operates within a paradigm (shared exemplars, assumptions, methods), solving puzzles; anomalies accumulate into crisis, leading to revolutionary paradigm shifts; competing paradigms are incommensurable. Lakatos (research programmes) and Feyerabend ('anything goes') extended the debate. Implications for social science: multiple paradigms, value-ladenness." },
      ],
      mcqs: [
        ["EASY", "Falsifiability as the criterion of science was proposed by", ["Karl Popper", "Thomas Kuhn", "Auguste Comte", "Max Weber"], "A", "Demarcation.", "Popper"],
        ["EASY", "The Structure of Scientific Revolutions was written by", ["Thomas Kuhn", "Karl Popper", "Imre Lakatos", "Paul Feyerabend"], "A", "1962.", "Kuhn"],
        ["MEDIUM", "For Kuhn, puzzle-solving within an accepted framework is", ["normal science", "revolutionary science", "falsification", "induction"], "A", "Paradigm.", "Kuhn"],
        ["MEDIUM", "Popper criticised psychoanalysis because it was", ["unfalsifiable", "too mathematical", "too experimental", "falsified"], "A", "Demarcation.", "Popper"],
        ["HARD", "Kuhn argued that competing paradigms are", ["incommensurable", "always compatible", "identical", "verified"], "A", "Paradigm shift.", "Kuhn"],
        ["HARD", "'Anything goes' is associated with", ["Paul Feyerabend", "Imre Lakatos", "Karl Popper", "Thomas Kuhn"], "A", "Against Method.", "Others"],
      ],
    },
    "Positivism, hermeneutics and interpretive approaches": {
      lesson: [
        { id: "txt", type: "text", heading: "Epistemologies", body: "Positivism (Comte: law of three stages — theological, metaphysical, positive; Durkheim) holds that society can be studied like nature using observation, measurement and causal laws; emphasises objectivity, quantification and generalisation. Anti-positivist or interpretive approaches hold that human action is meaningful: Dilthey distinguished natural sciences (explanation, Erklären) from human sciences (understanding, Verstehen); Weber's verstehen; hermeneutics (Schleiermacher, Gadamer: fusion of horizons, hermeneutic circle) interprets texts and actions in context; phenomenology and symbolic interactionism. Critical realism (Bhaskar) and critical theory offer further alternatives." },
      ],
      mcqs: [
        ["EASY", "Positivism in sociology was founded by", ["Auguste Comte", "Max Weber", "Wilhelm Dilthey", "Hans-Georg Gadamer"], "A", "Coined 'sociology'.", "Positivism"],
        ["EASY", "Interpretive sociology emphasises", ["the meanings actors give to action", "measurement only", "biological causes", "economic laws"], "A", "Verstehen.", "Interpretive"],
        ["MEDIUM", "Comte's law of three stages ends in the", ["positive (scientific) stage", "metaphysical stage", "theological stage", "industrial stage only"], "A", "Sequence.", "Positivism"],
        ["MEDIUM", "Dilthey distinguished the human sciences by their method of", ["understanding (Verstehen)", "experiment", "statistics", "falsification"], "A", "Geisteswissenschaften.", "Hermeneutics"],
        ["HARD", "Gadamer's concept describing interpretation as meeting of the interpreter's and text's perspectives is", ["fusion of horizons", "ideal type", "thick description", "epoché"], "A", "Truth and Method.", "Hermeneutics"],
        ["HARD", "The 'hermeneutic circle' means that", ["parts are understood through the whole and vice versa", "research is repeated", "theories are circular and invalid", "interpretation is impossible"], "A", "Method.", "Hermeneutics"],
      ],
    },
    "Etic and emic, induction and deduction": {
      lesson: [
        { id: "txt", type: "text", heading: "Perspectives and logics", body: "Kenneth Pike (from phonetic/phonemic) coined emic (insider's categories and meanings) and etic (outsider's, comparative and analytic categories). Ethnographers combine both: Marvin Harris applied etic analysis to sacred cattle in India. Deductive reasoning moves from theory to hypotheses to observations (testing; hypothetico-deductive method, typical of quantitative research). Inductive reasoning moves from observations to patterns to theory (grounded theory; typical of qualitative research). Abductive reasoning infers the best explanation for surprising findings. Research cycles often combine both (Wallace's wheel of science)." },
      ],
      mcqs: [
        ["EASY", "An insider's perspective on a culture is", ["emic", "etic", "deductive", "nomothetic"], "A", "Pike.", "Emic and etic"],
        ["EASY", "Moving from theory to hypotheses to data is", ["deduction", "induction", "abduction", "description"], "A", "Logic.", "Logic"],
        ["MEDIUM", "The terms emic and etic derive from", ["phonemic and phonetic", "economic and ethic", "empirical and ethical", "emotion and ethics"], "A", "Linguistics.", "Emic and etic"],
        ["MEDIUM", "Grounded theory relies mainly on", ["induction", "deduction", "experiment", "simulation"], "A", "Glaser and Strauss.", "Logic"],
        ["HARD", "Inference to the best explanation of a surprising observation is", ["abduction", "deduction", "induction by enumeration", "falsification"], "A", "Peirce.", "Logic"],
        ["HARD", "Marvin Harris's analysis of India's sacred cattle exemplifies an", ["etic, cultural-materialist approach", "emic, interpretive approach", "phenomenological approach", "structuralist approach"], "A", "Cultural materialism.", "Emic and etic"],
      ],
    },
    "Objectivity, reflexivity, ethics and politics of research": {
      lesson: [
        { id: "txt", type: "text", heading: "Values in research", body: "Weber's value neutrality: values guide choice of topics (value relevance) but should not distort findings. Gunnar Myrdal argued researchers should make their value premises explicit. Objectivity is approached through transparency, intersubjective checking and methodological rigour. Reflexivity: researchers critically examine how their own position (class, caste, gender, nationality) and presence shape the research (Bourdieu; feminist standpoint theory, Harding). Ethics: informed consent, avoiding harm, confidentiality, anonymity, honesty, avoiding deception, care with vulnerable groups, reciprocity with communities. Politics of research: funding, power between researcher and researched, 'whose side are we on?' (Becker), representation, use and misuse of findings (Project Camelot)." },
      ],
      mcqs: [
        ["EASY", "Weber's principle that research should not be distorted by personal values is", ["value neutrality", "verstehen", "reflexivity", "standpoint"], "A", "Wertfreiheit.", "Objectivity"],
        ["EASY", "Researchers critically examining their own influence on research is", ["reflexivity", "objectivity", "replication", "validity"], "A", "Definition.", "Reflexivity"],
        ["MEDIUM", "'Whose side are we on?' was asked by", ["Howard Becker", "Max Weber", "Gunnar Myrdal", "Auguste Comte"], "A", "1967.", "Politics"],
        ["MEDIUM", "Feminist standpoint epistemology is associated with", ["Sandra Harding", "Talcott Parsons", "Karl Popper", "Robert Merton"], "A", "Standpoint.", "Reflexivity"],
        ["HARD", "Myrdal recommended dealing with bias by", ["stating value premises explicitly", "ignoring values", "using only statistics", "avoiding controversial topics"], "A", "An American Dilemma.", "Objectivity"],
        ["HARD", "Project Camelot is cited as a case concerning", ["the politics and ethics of government-sponsored research", "a famous survey method", "a sampling error", "a laboratory experiment"], "A", "1964.", "Politics"],
      ],
    },
    "Fact, concept, theory and hypothesis": {
      lesson: [
        { id: "txt", type: "text", heading: "Building blocks", body: "Facts are empirically verifiable observations; concepts are abstractions that classify phenomena (e.g. alienation, anomie) and must be operationalised into variables and indicators (Lazarsfeld). Theory is a set of interrelated propositions explaining phenomena; theory guides research and facts refine theory (Merton: serendipity pattern; theory–research interplay). Hypotheses are testable statements of relationship between variables; sources include theory, analogy, experience and culture; good hypotheses are clear, specific, testable and related to theory. Research questions (open) and objectives (specific aims) shape design. Reading research critically involves evaluating data sources, documents (official statistics, archives), sampling and claims." },
      ],
      mcqs: [
        ["EASY", "A testable statement of relationship between variables is a", ["hypothesis", "concept", "fact", "paradigm"], "A", "Definition.", "Hypothesis"],
        ["EASY", "Translating a concept into measurable indicators is", ["operationalisation", "theorisation", "sampling", "coding"], "A", "Lazarsfeld.", "Concepts"],
        ["MEDIUM", "A set of interrelated propositions explaining phenomena is a", ["theory", "fact", "variable", "indicator"], "A", "Definition.", "Theory"],
        ["MEDIUM", "A good hypothesis should be", ["specific and empirically testable", "vague and broad", "untestable", "value-laden"], "A", "Criteria.", "Hypothesis"],
        ["HARD", "Merton's 'serendipity pattern' refers to", ["unanticipated findings that stimulate new theory", "random sampling", "hypothesis testing failures only", "research ethics"], "A", "Theory–research interplay.", "Theory"],
        ["HARD", "Official statistics as research data are criticised for", ["being socially constructed by agencies' definitions", "being too small", "lacking numbers", "being always fabricated"], "A", "Interpretivist critique.", "Documents"],
      ],
    },
    "Ethnography and qualitative methods": {
      lesson: [
        { id: "txt", type: "text", heading: "Ethnography", body: "Ethnography studies a culture or group through prolonged fieldwork and participant observation (Malinowski, the Chicago School: Whyte's Street Corner Society). The researcher learns the language, builds rapport, uses key informants, writes field notes and seeks emic understanding, producing thick description. Variants: autoethnography, multi-sited ethnography (Marcus), digital ethnography. Issues: access and gatekeepers, going native, observer effects, ethics of covert research, representation ('writing culture' debate: Clifford and Marcus)." },
      ],
      mcqs: [
        ["EASY", "The core method of ethnography is", ["participant observation", "survey questionnaire", "laboratory experiment", "census"], "A", "Fieldwork.", "Ethnography"],
        ["EASY", "Street Corner Society was written by", ["William Foote Whyte", "Erving Goffman", "Robert Park", "Howard Becker"], "A", "1943.", "Ethnography"],
        ["MEDIUM", "Over-identifying with the people studied is called", ["going native", "rapport", "reflexivity", "gatekeeping"], "A", "Risk.", "Issues"],
        ["MEDIUM", "A person who controls access to a field site is a", ["gatekeeper", "key informant", "respondent", "enumerator"], "A", "Access.", "Issues"],
        ["HARD", "Following people, objects or ideas across several locations is", ["multi-sited ethnography", "autoethnography", "survey research", "case study"], "A", "Marcus 1995.", "Variants"],
        ["HARD", "The 'Writing Culture' (1986) debate concerned", ["the politics and poetics of ethnographic representation", "sampling", "statistics", "ethics committees"], "A", "Clifford and Marcus.", "Issues"],
      ],
    },
    "Survey, historical and comparative methods": {
      lesson: [
        { id: "tab", type: "table", caption: "Methods", headers: ["Method", "Features"], rows: [["Survey", "Standardised questions to a sample; describes distributions and tests associations; cross-sectional or longitudinal (panel, cohort); large N, generalisable, but limited depth"], ["Historical method", "Uses archives, documents, oral histories to study change; source criticism (external and internal); historical sociology (Weber, Barrington Moore, Skocpol)"], ["Comparative method", "Compares societies or cases to identify causes (Durkheim called it sociology's method); Mill's methods of agreement and difference; cross-cultural (Human Relations Area Files), case-oriented vs variable-oriented (Ragin)"], ["Statistical methods", "Quantitative analysis of survey and official data; correlation, regression"]] },
      ],
      mcqs: [
        ["EASY", "Collecting standardised data from a sample of respondents is the", ["survey method", "ethnographic method", "historical method", "case study"], "A", "Definition.", "Survey"],
        ["EASY", "Following the same respondents over time is a", ["panel study", "cross-sectional study", "case study", "pilot study"], "A", "Longitudinal.", "Survey"],
        ["MEDIUM", "Checking the authenticity of a historical document is", ["external criticism", "internal criticism", "content analysis", "triangulation"], "A", "Source criticism.", "Historical"],
        ["MEDIUM", "Durkheim regarded which method as the method of sociology?", ["comparative method", "experiment", "survey", "verstehen"], "A", "Rules.", "Comparative"],
        ["HARD", "Theda Skocpol's States and Social Revolutions exemplifies", ["comparative-historical sociology", "survey research", "ethnomethodology", "experimental design"], "A", "1979.", "Comparative"],
        ["HARD", "The Human Relations Area Files support", ["cross-cultural comparison", "historical archives of one nation", "psychological testing", "census enumeration"], "A", "Murdock.", "Comparative"],
      ],
    },
    "Sampling, questionnaires and schedules": {
      lesson: [
        { id: "smp", type: "text", heading: "Sampling", body: "A sample represents a population defined by a sampling frame. Probability sampling: simple random, systematic, stratified (proportionate or disproportionate), cluster and multistage (as in NSSO surveys). Non-probability sampling: convenience, purposive (judgement), quota, snowball (for hidden populations). Sampling error decreases with sample size; non-sampling errors arise from measurement, non-response and frame errors." },
        { id: "tool", type: "text", heading: "Questionnaire vs schedule", body: "A questionnaire is filled in by respondents themselves (mailed or online; cheaper, wider coverage, requires literacy, low response rate). A schedule is filled in by the enumerator/interviewer asking questions face to face (suits non-literate respondents, higher response, interviewer bias possible). Question design: clear wording, avoid leading, double-barrelled and loaded questions; open vs closed questions; pre-testing and pilot studies." },
      ],
      mcqs: [
        ["EASY", "A list of all units from which a sample is drawn is the", ["sampling frame", "sample size", "schedule", "census"], "A", "Definition.", "Sampling"],
        ["EASY", "A schedule differs from a questionnaire in that it is", ["filled in by the interviewer", "self-administered", "always mailed", "only for literate people"], "A", "Distinction.", "Tools"],
        ["MEDIUM", "Sampling hidden populations such as drug users often uses", ["snowball sampling", "simple random sampling", "systematic sampling", "cluster sampling"], "A", "Referral.", "Sampling"],
        ["MEDIUM", "'Do you like your job and your salary?' is a", ["double-barrelled question", "leading question", "open question", "filter question"], "A", "Two issues.", "Tools"],
        ["HARD", "Selecting districts, then villages, then households in stages is", ["multistage sampling", "quota sampling", "convenience sampling", "simple random sampling"], "A", "NSSO.", "Sampling"],
        ["HARD", "Errors from non-response and faulty measurement are", ["non-sampling errors", "sampling errors", "random errors only", "Type I errors"], "A", "Classification.", "Sampling"],
      ],
    },
    "Statistical analysis in sociology": {
      lesson: [
        { id: "txt", type: "text", heading: "Quantitative analysis", body: "Levels of measurement guide techniques. Descriptive statistics: frequency distributions, percentages, measures of central tendency (mean, median, mode) and dispersion (range, standard deviation, coefficient of variation). Bivariate analysis: cross-tabulation with chi-square test of independence; correlation (Pearson's r, Spearman's rho); comparing means (t-test, ANOVA). Multivariate: regression, controlling for third variables (elaboration paradigm: spurious relations, intervening variables — Lazarsfeld). Inequality measures: Gini coefficient, Lorenz curve. Inference from samples uses significance tests and confidence intervals; correlation is not causation." },
        { id: "ex", type: "example", title: "Chi-square degrees of freedom", question: "A 3 × 4 contingency table.", steps: ["df = (r − 1)(c − 1) = 2 × 3"], answer: "df = 6" },
      ],
      mcqs: [
        ["EASY", "The association between two categorical variables is tested with the", ["chi-square test", "t-test", "Pearson's r", "Gini coefficient"], "A", "Cross-tabulation.", "Bivariate"],
        ["EASY", "The most frequent value in a distribution is the", ["mode", "mean", "median", "range"], "A", "Definition.", "Descriptive"],
        ["MEDIUM", "A 3 × 4 contingency table has degrees of freedom", ["6", "12", "7", "5"], "A", "(r − 1)(c − 1).", "Bivariate"],
        ["MEDIUM", "A relationship explained away by a third variable is", ["spurious", "causal", "intervening", "reciprocal"], "A", "Elaboration.", "Multivariate"],
        ["HARD", "The elaboration paradigm in survey analysis was developed by", ["Paul Lazarsfeld", "Karl Pearson", "Emile Durkheim", "C. Wright Mills"], "A", "Columbia school.", "Multivariate"],
        ["HARD", "Comparing variability across groups with different means uses the", ["coefficient of variation", "range", "mode", "median"], "A", "SD/mean.", "Descriptive"],
      ],
    },
    "Data analysis, interpretation and report writing": {
      lesson: [
        { id: "txt", type: "text", heading: "From data to report", body: "Data processing: editing, coding, classification, tabulation and entry (SPSS, R, NVivo/Atlas.ti for qualitative). Qualitative analysis: coding (open, axial, selective), thematic and content analysis, narrative and discourse analysis, constant comparison. Interpretation links findings to research questions and theory, considering alternative explanations, limitations and generalisability. Triangulation (Denzin: data, investigator, theory, methodological) strengthens validity. Case studies provide in-depth understanding of a unit. The research report typically includes title, abstract, introduction and review of literature, objectives/hypotheses, methodology, findings, discussion, conclusion, references and appendices; ethical reporting, clarity and proper citation." },
      ],
      mcqs: [
        ["EASY", "Assigning categories to responses for analysis is", ["coding", "sampling", "tabulation only", "editing only"], "A", "Data processing.", "Processing"],
        ["EASY", "A research report usually begins with an", ["abstract", "appendix", "bibliography", "index"], "A", "Structure.", "Report"],
        ["MEDIUM", "Using multiple methods or data sources to check findings is", ["triangulation", "operationalisation", "replication only", "sampling"], "A", "Denzin.", "Validity"],
        ["MEDIUM", "Software commonly used for qualitative data analysis is", ["NVivo", "SPSS only", "Excel only", "MATLAB"], "A", "CAQDAS.", "Processing"],
        ["HARD", "In grounded theory, relating categories to subcategories is", ["axial coding", "open coding", "selective coding", "content coding"], "A", "Strauss and Corbin.", "Qualitative analysis"],
        ["HARD", "Denzin's types of triangulation include data, investigator, theory and", ["methodological", "statistical", "ethical", "temporal only"], "A", "1970.", "Validity"],
      ],
    },
  },
};
