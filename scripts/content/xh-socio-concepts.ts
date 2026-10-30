// XH · Sociology: Sociological Concepts, Agrarian Sociology and Rural Transformation, and Family, Marriage and Kinship
// topics: lessons and practice MCQs (original content). Keyed by subject, then topic, exactly as in
// db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const XH_SOCIO_CONCEPTS: Record<string, Record<string, TopicContent>> = {
  "Sociological Concepts": {
    "Social structure, status and role": {
      lesson: [
        { id: "txt", type: "text", heading: "Structure", body: "Social structure is the relatively enduring pattern of social relationships, positions and institutions (Radcliffe-Brown: network of actual relations; Nadel: role network; Lévi-Strauss: underlying models). Status is a social position: ascribed (by birth: caste, sex) or achieved (by effort: occupation); master status dominates identity (Hughes); status set is all statuses a person holds. Role is the expected behaviour attached to a status (Linton: status is a position, role its dynamic aspect). Merton's role set (multiple roles attached to one status); role conflict (between roles), role strain (within a role); role distance (Goffman)." },
      ],
      mcqs: [
        ["EASY", "A status acquired at birth, such as caste, is", ["ascribed status", "achieved status", "master status", "role set"], "A", "Linton.", "Status"],
        ["EASY", "The expected behaviour of a status is a", ["role", "norm only", "value", "institution"], "A", "Dynamic aspect.", "Role"],
        ["MEDIUM", "The array of roles attached to a single status is Merton's", ["role set", "status set", "role conflict", "reference group"], "A", "1957.", "Role"],
        ["MEDIUM", "Tension between demands of two different roles is", ["role conflict", "role strain", "role distance", "anomie"], "A", "Between roles.", "Role"],
        ["HARD", "A status that dominates others in shaping identity is a", ["master status", "ascribed status", "achieved status", "latent status"], "A", "Everett Hughes.", "Status"],
        ["HARD", "The distinction between status as a position and role as its behavioural aspect was made by", ["Ralph Linton", "Robert Merton", "Talcott Parsons", "S. F. Nadel"], "A", "1936.", "Status"],
      ],
    },
    "Culture, values and norms": {
      lesson: [
        { id: "txt", type: "text", heading: "Culture", body: "Tylor (1871): culture is 'that complex whole which includes knowledge, belief, art, morals, law, custom and any other capabilities and habits acquired by man as a member of society'. Material and non-material culture; Ogburn's cultural lag (non-material culture lags behind material change). Values are shared ideas about what is desirable; norms are rules of behaviour: folkways (mild), mores (strongly sanctioned), taboos, laws (Sumner). Sanctions enforce norms. Ethnocentrism (judging other cultures by one's own) versus cultural relativism. Subculture and counterculture; cultural diffusion; high and popular culture." },
      ],
      mcqs: [
        ["EASY", "Culture as 'that complex whole' was defined by", ["E. B. Tylor", "Max Weber", "Clifford Geertz", "William Ogburn"], "A", "1871.", "Culture"],
        ["EASY", "Judging other cultures by one's own standards is", ["ethnocentrism", "cultural relativism", "acculturation", "diffusion"], "A", "Bias.", "Culture"],
        ["MEDIUM", "Folkways and mores were distinguished by", ["William Graham Sumner", "Emile Durkheim", "Robert Merton", "Ruth Benedict"], "A", "1906.", "Norms"],
        ["MEDIUM", "When non-material culture lags behind technology, this is", ["cultural lag", "counterculture", "anomie", "diffusion"], "A", "Ogburn.", "Culture"],
        ["HARD", "Strongly sanctioned norms with moral significance are", ["mores", "folkways", "fashions", "customs only"], "A", "Sumner.", "Norms"],
        ["HARD", "A group rejecting dominant values and proposing alternatives forms a", ["counterculture", "subculture only", "folk society", "reference group"], "A", "Opposition.", "Culture"],
      ],
    },
    "Socialisation and the self": {
      lesson: [
        { id: "txt", type: "text", heading: "Becoming social", body: "Socialisation is the lifelong process by which individuals learn culture and develop a self. Agents: family, peers, school, media, religion, workplace. Primary (childhood) and secondary socialisation; anticipatory socialisation (preparing for future roles); resocialisation (in total institutions); gender socialisation. Theories of self: Cooley's looking-glass self (we imagine how we appear to others, imagine their judgement, and feel pride or shame); Mead's I, me and generalised other; Freud's id, ego, superego; Goffman's presentation of self. Feral and isolated children (e.g. Anna, Isabelle, Genie) show the necessity of social interaction." },
      ],
      mcqs: [
        ["EASY", "The 'looking-glass self' was proposed by", ["Charles Horton Cooley", "G. H. Mead", "Erving Goffman", "Sigmund Freud"], "A", "1902.", "Self"],
        ["EASY", "The family is the main agent of", ["primary socialisation", "secondary socialisation only", "resocialisation", "anticipatory socialisation only"], "A", "Childhood.", "Socialisation"],
        ["MEDIUM", "Learning the values of a group one hopes to join is", ["anticipatory socialisation", "resocialisation", "primary socialisation", "desocialisation"], "A", "Merton.", "Socialisation"],
        ["MEDIUM", "Radical change of identity in total institutions is", ["resocialisation", "primary socialisation", "anticipatory socialisation", "enculturation only"], "A", "Goffman.", "Socialisation"],
        ["HARD", "Cases of isolated children such as Genie demonstrate", ["the necessity of social interaction for development", "innate language without input", "irrelevance of socialisation", "biological determinism"], "A", "Evidence.", "Socialisation"],
        ["HARD", "Cooley's looking-glass self involves imagining others' judgement and", ["experiencing a self-feeling such as pride or shame", "forgetting oneself", "repressing desires", "rational calculation"], "A", "Three elements.", "Self"],
      ],
    },
    "Community, network, identity and diaspora": {
      lesson: [
        { id: "txt", type: "text", heading: "Concepts", body: "Community: Tönnies's Gemeinschaft (community: close, personal, traditional ties) vs Gesellschaft (society/association: impersonal, contractual); MacIver: community as an area of common life with community sentiment; Redfield's folk–urban continuum. Social networks: patterns of ties among actors (Barnes coined the term; Granovetter's 'strength of weak ties' for job information; density, centrality; social capital — Putnam, Coleman, Bourdieu). Identity: sense of self in relation to social categories (caste, religion, region, gender, nation); identities are constructed, multiple and situational. Diaspora: dispersed populations retaining links with a homeland (Indian indentured and new diasporas; Safran, Cohen, Vertovec; transnationalism; remittances)." },
      ],
      mcqs: [
        ["EASY", "Gemeinschaft and Gesellschaft were distinguished by", ["Ferdinand Tönnies", "Emile Durkheim", "Robert Redfield", "Max Weber"], "A", "1887.", "Community"],
        ["EASY", "A population dispersed from its homeland but retaining links is a", ["diaspora", "caste", "tribe", "class"], "A", "Definition.", "Diaspora"],
        ["MEDIUM", "Granovetter's 'strength of weak ties' shows that", ["acquaintances often provide new information such as job leads", "close friends always help most", "networks are irrelevant", "weak ties cause anomie"], "A", "1973.", "Networks"],
        ["MEDIUM", "The term 'social network' in social anthropology was introduced by", ["John Barnes", "Mark Granovetter", "Robert Putnam", "Pierre Bourdieu"], "A", "1954.", "Networks"],
        ["HARD", "Redfield's continuum contrasts", ["folk and urban societies", "caste and class", "mechanical and organic solidarity", "base and superstructure"], "A", "Yucatan.", "Community"],
        ["HARD", "Putnam's Bowling Alone concerns declining", ["social capital", "economic capital", "cultural capital", "symbolic capital"], "A", "2000.", "Networks"],
      ],
    },
    "Habitus, agency and personhood": {
      lesson: [
        { id: "txt", type: "text", heading: "Structure and agency", body: "Bourdieu's habitus is a system of durable, transposable dispositions acquired through socialisation in a class position, generating practices and tastes without conscious calculation ('structured structures predisposed to function as structuring structures'); practice results from habitus × capital within a field. Agency is the capacity of individuals to act independently and make choices; the structure–agency debate is addressed by Giddens's structuration and Archer's morphogenesis. Personhood concerns cultural conceptions of the person: Marcel Mauss's 'category of the person'; McKim Marriott's 'dividual' in South Asia (persons exchange substances and are partible), contrasted with Western bounded individualism; Dumont's homo hierarchicus vs homo aequalis." },
      ],
      mcqs: [
        ["EASY", "The concept of habitus is associated with", ["Pierre Bourdieu", "Talcott Parsons", "Max Weber", "Karl Marx"], "A", "Dispositions.", "Habitus"],
        ["EASY", "The capacity of individuals to act independently is", ["agency", "structure", "anomie", "habitus"], "A", "Definition.", "Agency"],
        ["MEDIUM", "For Bourdieu, practice results from habitus and capital operating within a", ["field", "caste", "market only", "state"], "A", "Formula.", "Habitus"],
        ["MEDIUM", "The essay on 'the category of the person' was written by", ["Marcel Mauss", "Emile Durkheim", "Louis Dumont", "Clifford Geertz"], "A", "1938.", "Personhood"],
        ["HARD", "McKim Marriott described South Asian persons as", ["dividuals exchanging substances", "bounded individuals", "economic maximisers", "Cartesian selves"], "A", "Ethnosociology.", "Personhood"],
        ["HARD", "Margaret Archer's approach to structure and agency is", ["morphogenesis", "structuration", "ethnomethodology", "functionalism"], "A", "Realist.", "Agency"],
      ],
    },
    "Bureaucracy, power and authority": {
      lesson: [
        { id: "txt", type: "text", heading: "Power and its forms", body: "Weber: power is the probability of carrying out one's will despite resistance; authority is legitimate power (traditional, charismatic, rational-legal). Bureaucracy, the purest form of rational-legal authority: hierarchy of offices, written rules, specialised trained officials, impersonality, career based on merit, separation of office and person. Dysfunctions: red tape, goal displacement and 'trained incapacity' (Merton), iron law of oligarchy (Michels), McDonaldisation (Ritzer). Other views of power: Lukes's three dimensions (decision-making, non-decision/agenda-setting, shaping preferences), Mills's power elite, Foucault's capillary power/knowledge, Parsons's power as generalised capacity." },
      ],
      mcqs: [
        ["EASY", "Legitimate power is called", ["authority", "coercion", "influence only", "force"], "A", "Weber.", "Authority"],
        ["EASY", "The 'iron law of oligarchy' was formulated by", ["Robert Michels", "Max Weber", "C. Wright Mills", "Steven Lukes"], "A", "1911.", "Bureaucracy"],
        ["MEDIUM", "Merton's term for bureaucrats following rules as ends in themselves is", ["goal displacement", "charisma", "anomie", "role set"], "A", "Bureaucratic personality.", "Bureaucracy"],
        ["MEDIUM", "Ritzer's thesis about the spread of fast-food rationality is", ["McDonaldisation", "iron cage", "Gesellschaft", "post-Fordism"], "A", "1993.", "Bureaucracy"],
        ["HARD", "Lukes's third dimension of power involves", ["shaping people's preferences and perceptions", "decision-making only", "physical coercion", "elections"], "A", "Radical view.", "Power"],
        ["HARD", "The Power Elite (1956) was written by", ["C. Wright Mills", "Robert Dahl", "Ralph Miliband", "Floyd Hunter"], "A", "USA.", "Power"],
      ],
    },
    "Economy and polity as institutions": {
      lesson: [
        { id: "eco", type: "text", heading: "Economy", body: "Economic sociology: Polanyi's forms of integration — reciprocity, redistribution and market exchange; 'embeddedness' of economy in society and the double movement against self-regulating markets (The Great Transformation). Mauss's The Gift: obligation to give, receive and reciprocate (total social fact). Division of labour, industrialism, Fordism and post-Fordism, informal sector (Keith Hart), consumption (Veblen's conspicuous consumption)." },
        { id: "pol", type: "text", heading: "Polity", body: "Political institutions: state (Weber: monopoly of legitimate use of force in a territory), government, parties, pressure groups, citizenship. Types: stateless societies (segmentary lineage: Evans-Pritchard's Nuer), chiefdoms, states. Theories: pluralism (Dahl), elitism (Pareto, Mosca, Mills), Marxism (instrumental vs structural state: Miliband–Poulantzas). Democracy, political participation, civil society." },
      ],
      mcqs: [
        ["EASY", "The Gift was written by", ["Marcel Mauss", "Karl Polanyi", "Thorstein Veblen", "Emile Durkheim"], "A", "1925.", "Economy"],
        ["EASY", "Weber defined the state as having a monopoly of", ["legitimate use of physical force", "economic production", "religion", "education"], "A", "Politics as a Vocation.", "Polity"],
        ["MEDIUM", "Polanyi's three forms of economic integration are reciprocity, redistribution and", ["market exchange", "barter only", "feudal tribute", "planning"], "A", "Great Transformation.", "Economy"],
        ["MEDIUM", "'Conspicuous consumption' was coined by", ["Thorstein Veblen", "Karl Marx", "Pierre Bourdieu", "Georg Simmel"], "A", "1899.", "Economy"],
        ["HARD", "Evans-Pritchard's study of the Nuer described a", ["segmentary lineage system without a state", "centralised kingdom", "feudal system", "caste system"], "A", "1940.", "Polity"],
        ["HARD", "The Miliband–Poulantzas debate concerned", ["the relation between capitalist class and the state", "kinship terminology", "religion and science", "urbanisation"], "A", "Marxist state theory.", "Polity"],
      ],
    },
    Religion: {
      lesson: [
        { id: "txt", type: "text", heading: "Sociology of religion", body: "Durkheim: religion is a unified system of beliefs and practices relative to sacred things that unite adherents in a moral community; it reflects and reinforces society. Weber: religion shapes economic ethics (Protestant ethic; studies of Hinduism, China); theodicy; charisma and its routinisation; church, sect and denomination (Troeltsch). Marx: opium of the people, ideology. Others: Geertz (cultural system), Berger (sacred canopy, secularisation and later desecularisation), Bellah (civil religion). Secularisation debates; fundamentalism and new religious movements. In India: Hinduism's purity–pollution, sects (Bhakti, Lingayat), syncretism (Sufi shrines), popular religion (Srinivas's Coorg study)." },
      ],
      mcqs: [
        ["EASY", "Durkheim defined religion in relation to", ["sacred things", "the economy", "the state", "class struggle"], "A", "Elementary Forms.", "Theories"],
        ["EASY", "The church–sect typology is associated with", ["Ernst Troeltsch", "Karl Marx", "Clifford Geertz", "Peter Berger"], "A", "Weber's student.", "Types"],
        ["MEDIUM", "The concept of 'civil religion' was developed by", ["Robert Bellah", "Max Weber", "Bryan Wilson", "Peter Berger"], "A", "1967.", "Theories"],
        ["MEDIUM", "The declining social significance of religion is called", ["secularisation", "sanctification", "routinisation", "fundamentalism"], "A", "Debate.", "Secularisation"],
        ["HARD", "Peter Berger's The Sacred Canopy describes religion as", ["providing a meaningful order (nomos) for society", "the opium of the people", "a mode of production", "an iron cage"], "A", "1967.", "Theories"],
        ["HARD", "Srinivas's Religion and Society among the Coorgs introduced the concept of", ["Sanskritisation", "dominant caste", "Westernisation", "little tradition"], "A", "1952.", "India"],
      ],
    },
    "Education, law and customs": {
      lesson: [
        { id: "edu", type: "text", heading: "Education", body: "Functionalist views: education socialises, selects and allocates by merit (Durkheim; Davis and Moore; Parsons). Conflict views: education reproduces inequality — Bowles and Gintis's correspondence principle; Bourdieu's cultural capital and cultural reproduction; Illich's deschooling; hidden curriculum. Interactionist: labelling and teacher expectations. In India: access, caste and gender gaps, RTE Act 2009, NEP 2020." },
        { id: "law", type: "text", heading: "Law and customs", body: "Customs are long-established practices with social sanction; law is formal rules enforced by the state. Durkheim: repressive and restitutive law reflect solidarity; Weber: formal-rational law; Maine: 'from status to contract'; legal pluralism (customary, religious and state law coexisting; caste panchayats, personal laws); law as an instrument of social change (abolition of untouchability, Hindu Code Bills)." },
      ],
      mcqs: [
        ["EASY", "Bourdieu linked educational success to", ["cultural capital", "IQ only", "school buildings", "teacher salaries"], "A", "Reproduction.", "Education"],
        ["EASY", "'From status to contract' was stated by", ["Henry Maine", "Max Weber", "Emile Durkheim", "Karl Marx"], "A", "Ancient Law, 1861.", "Law"],
        ["MEDIUM", "Bowles and Gintis's correspondence principle claims schooling", ["mirrors the hierarchy of the workplace", "is meritocratic", "promotes revolution", "is irrelevant"], "A", "1976.", "Education"],
        ["MEDIUM", "The coexistence of state, customary and religious law is", ["legal pluralism", "legal positivism", "codification", "natural law"], "A", "Concept.", "Law"],
        ["HARD", "Unwritten lessons in values and obedience taught by schools form the", ["hidden curriculum", "formal curriculum", "cultural lag", "role set"], "A", "Jackson.", "Education"],
        ["HARD", "Ivan Illich argued for", ["deschooling society", "compulsory schooling expansion", "vocational streaming", "boarding schools"], "A", "1971.", "Education"],
      ],
    },
    "Caste and class": {
      lesson: [
        { id: "caste", type: "text", heading: "Caste", body: "Ghurye's features: segmental division, hierarchy, restrictions on feeding and social intercourse, civil and religious disabilities and privileges, lack of unrestricted choice of occupation, endogamy. Varna (fourfold scheme) vs jati (endogamous local groups). Dumont (Homo Hierarchicus): caste rests on the ideology of purity and pollution, with hierarchy as encompassment of the impure by the pure. Critiques: Berreman (caste as a system of power and exploitation, comparable to race), Gupta (difference rather than single hierarchy). Jajmani system (Wiser). Ambedkar: endogamy as the essence; graded inequality." },
        { id: "class", type: "text", heading: "Class and inequality", body: "Class: economic position in production (Marx) or market situation (Weber). Social difference becomes hierarchy and marginalisation when tied to unequal access to resources. Caste–class nexus in India; Béteille showed caste, class and power increasingly diverged in Sripuram; new middle classes; Dalit and OBC mobilisation." },
      ],
      mcqs: [
        ["EASY", "Homo Hierarchicus was written by", ["Louis Dumont", "G. S. Ghurye", "M. N. Srinivas", "André Béteille"], "A", "1966.", "Caste"],
        ["EASY", "Marriage within one's own caste is", ["endogamy", "exogamy", "hypergamy", "polygamy"], "A", "Rule.", "Caste"],
        ["MEDIUM", "Dumont saw the ideology underlying caste as", ["purity and pollution", "class exploitation", "racial difference", "occupational choice"], "A", "Opposition.", "Caste"],
        ["MEDIUM", "The jajmani system was described by", ["William Wiser", "Louis Dumont", "Gerald Berreman", "F. G. Bailey"], "A", "1936.", "Caste"],
        ["HARD", "Gerald Berreman compared caste with", ["race-based stratification as a system of power", "Weberian class only", "occupational guilds", "kinship groups"], "A", "1960.", "Caste"],
        ["HARD", "Béteille's study of Sripuram showed that caste, class and power", ["were becoming increasingly differentiated", "remained completely overlapping", "disappeared", "were unrelated always"], "A", "1965.", "Class"],
      ],
    },
    "Gender, sexuality and disability": {
      lesson: [
        { id: "txt", type: "text", heading: "Social construction of difference", body: "Sex refers to biological differences; gender to socially constructed roles and identities (Oakley). Patriarchy (Walby's six structures), gendered division of labour, the double burden, glass ceiling, intersectionality (Crenshaw). Sexuality is socially regulated (Foucault's History of Sexuality); heteronormativity; LGBTQ+ rights (India: NALSA judgment 2014 recognised transgender persons; Navtej Singh Johar 2018 decriminalised consensual same-sex relations). Disability: medical model (individual impairment) vs social model (Oliver: disability results from barriers in society); Rights of Persons with Disabilities Act 2016 in India (21 disabilities)." },
      ],
      mcqs: [
        ["EASY", "Socially constructed roles of men and women are called", ["gender", "sex", "kinship", "caste"], "A", "Oakley.", "Gender"],
        ["EASY", "The social model of disability locates disability in", ["social barriers", "individual impairment only", "genetics", "medical diagnosis"], "A", "Oliver.", "Disability"],
        ["MEDIUM", "Sylvia Walby identified patriarchy in", ["six structures", "two spheres only", "the family alone", "the economy alone"], "A", "Theorizing Patriarchy.", "Gender"],
        ["MEDIUM", "India's Supreme Court decriminalised consensual same-sex relations in", ["Navtej Singh Johar v. Union of India (2018)", "NALSA v. Union of India (2014)", "Vishaka v. State of Rajasthan (1997)", "Shah Bano (1985)"], "A", "Section 377.", "Sexuality"],
        ["HARD", "The NALSA judgment (2014) concerned", ["legal recognition of transgender persons", "sexual harassment at work", "triple talaq", "dowry"], "A", "Third gender.", "Sexuality"],
        ["HARD", "The Rights of Persons with Disabilities Act 2016 recognises", ["21 types of disabilities", "7 types", "3 types", "50 types"], "A", "Expanded list.", "Disability"],
      ],
    },
    "Race, tribe and ethnicity": {
      lesson: [
        { id: "txt", type: "text", heading: "Concepts", body: "Race is a socially constructed classification based on perceived physical differences; biologically discredited but socially consequential (racism, institutional racism, Du Bois's 'colour line'). Ethnicity is shared cultural identity (language, religion, descent, homeland); primordialist (Geertz, Shils) vs instrumentalist and constructivist (Barth: ethnic boundaries maintained through interaction) views. Tribe: in India, Scheduled Tribes (Article 342) identified by primitive traits, distinctive culture, geographical isolation, shyness of contact and backwardness (Lokur Committee 1965); debates on isolation, assimilation and integration (Verrier Elwin vs G. S. Ghurye's 'backward Hindus'; Nehru's Panchsheel for tribes); Virginius Xaxa on tribes as distinct societies; Fifth and Sixth Schedules; PESA 1996; Forest Rights Act 2006." },
      ],
      mcqs: [
        ["EASY", "Scheduled Tribes are notified under Article", ["342", "341", "17", "370"], "A", "Constitution.", "Tribe"],
        ["EASY", "Shared cultural identity based on language, religion or descent is", ["ethnicity", "race", "class", "caste only"], "A", "Definition.", "Ethnicity"],
        ["MEDIUM", "Fredrik Barth emphasised that ethnic groups are maintained by", ["boundaries through interaction", "biological descent only", "isolation", "religion only"], "A", "1969.", "Ethnicity"],
        ["MEDIUM", "Ghurye described tribes as", ["backward Hindus", "separate nations", "racial groups", "castes of artisans"], "A", "Debate with Elwin.", "Tribe"],
        ["HARD", "The Lokur Committee (1965) concerned", ["criteria for identifying Scheduled Tribes", "land reforms", "Panchayati Raj", "language policy"], "A", "Criteria.", "Tribe"],
        ["HARD", "The Forest Rights Act recognising tribal forest rights was passed in", ["2006", "1996", "1980", "2013"], "A", "FRA.", "Tribe"],
      ],
    },
    "Theories of social change": {
      lesson: [
        { id: "tab", type: "table", caption: "Theories", headers: ["Theory", "Key idea"], rows: [["Evolutionary (unilinear)", "Comte, Spencer (militant to industrial; survival of the fittest), Morgan (savagery, barbarism, civilisation)"], ["Multilinear evolution", "Steward: different paths of cultural evolution"], ["Diffusionism", "Change through borrowing from other cultures (British and German diffusionists)"], ["Cyclical", "Spengler, Toynbee (challenge and response), Sorokin (ideational–sensate cycles), Pareto (circulation of elites)"], ["Functionalist", "Parsons: differentiation and adaptive upgrading; equilibrium"], ["Conflict", "Marx: contradictions and class struggle drive change"], ["Technological", "Ogburn's cultural lag; Veblen"]] },
      ],
      mcqs: [
        ["EASY", "Spencer viewed society as evolving like an", ["organism", "machine", "atom", "cycle"], "A", "Organic analogy.", "Evolutionary"],
        ["EASY", "Change through cultural borrowing is", ["diffusion", "evolution", "revolution", "invention"], "A", "Diffusionism.", "Diffusion"],
        ["MEDIUM", "Morgan's stages of evolution are savagery, barbarism and", ["civilisation", "industrialism", "capitalism", "socialism"], "A", "Ancient Society.", "Evolutionary"],
        ["MEDIUM", "'Challenge and response' is Toynbee's", ["cyclical theory of civilisations", "linear evolution", "diffusion theory", "conflict theory"], "A", "Study of History.", "Cyclical"],
        ["HARD", "Sorokin's cyclical theory alternates between", ["ideational and sensate cultures", "lions and foxes", "base and superstructure", "Gemeinschaft and Gesellschaft"], "A", "Social and Cultural Dynamics.", "Cyclical"],
        ["HARD", "Multilinear evolution was proposed by", ["Julian Steward", "Lewis Henry Morgan", "Herbert Spencer", "Leslie White"], "A", "1955.", "Evolutionary"],
      ],
    },
    "Modernisation, development and globalisation": {
      lesson: [
        { id: "txt", type: "text", heading: "Processes", body: "Modernisation: transformation from traditional to modern society through industrialisation, urbanisation, rationalisation, secularisation, democratisation and individualism. In India, Yogendra Singh's Modernization of Indian Tradition analyses little and great traditions (Redfield; Marriott's universalisation and parochialisation) and orthogenetic vs heterogenetic change. Development: from growth to human development and capabilities. Globalisation: intensification of worldwide social relations linking distant localities (Giddens); time–space compression (Harvey); flows (Appadurai's scapes: ethnoscapes, mediascapes, technoscapes, financescapes, ideoscapes); glocalisation (Robertson); debates on homogenisation vs hybridisation, risk society (Beck), network society (Castells)." },
      ],
      mcqs: [
        ["EASY", "Modernization of Indian Tradition was written by", ["Yogendra Singh", "M. N. Srinivas", "A. R. Desai", "S. C. Dube"], "A", "1973.", "Modernisation"],
        ["EASY", "Globalisation as 'time–space compression' is associated with", ["David Harvey", "Max Weber", "Talcott Parsons", "Robert Redfield"], "A", "1989.", "Globalisation"],
        ["MEDIUM", "Appadurai's five 'scapes' include ethnoscapes, mediascapes, technoscapes, financescapes and", ["ideoscapes", "landscapes", "soundscapes", "castescapes"], "A", "1990.", "Globalisation"],
        ["MEDIUM", "The concept of 'glocalisation' was popularised by", ["Roland Robertson", "Ulrich Beck", "Manuel Castells", "Anthony Giddens"], "A", "Global and local.", "Globalisation"],
        ["HARD", "Marriott's concepts describing interaction of little and great traditions are", ["universalisation and parochialisation", "Sanskritisation and Westernisation", "involution and evolution", "fission and fusion"], "A", "Kishan Garhi.", "Modernisation"],
        ["HARD", "Ulrich Beck characterised late modernity as a", ["risk society", "network society", "information society only", "post-industrial society only"], "A", "1986.", "Globalisation"],
      ],
    },
    "Social mobility, Sanskritisation and Westernisation": {
      lesson: [
        { id: "txt", type: "text", heading: "Mobility", body: "Social mobility is movement between positions: vertical (upward/downward) vs horizontal; intergenerational vs intragenerational; individual vs group; structural mobility (from changes in occupational structure) vs exchange mobility; open vs closed systems. Sanskritisation (Srinivas): a lower caste or tribe adopts the customs, rituals and lifestyle of a higher, often 'twice-born', caste to claim higher status — positional change without structural change; reference models vary (Kshatriya, Vaishya). Westernisation: changes from British rule — technology, institutions, ideology, values (humanitarianism, rationalism). Related: dominant caste (numerical strength, economic and political power, ritual status), de-Sanskritisation, educational and occupational mobility, reservations." },
      ],
      mcqs: [
        ["EASY", "Sanskritisation was introduced by", ["M. N. Srinivas", "Yogendra Singh", "G. S. Ghurye", "Louis Dumont"], "A", "Coorgs.", "Sanskritisation"],
        ["EASY", "Movement of a person between social classes during their own lifetime is", ["intragenerational mobility", "intergenerational mobility", "horizontal mobility", "structural mobility only"], "A", "Types.", "Mobility"],
        ["MEDIUM", "Sanskritisation produces", ["positional change without structural change", "abolition of caste", "class revolution", "Westernisation"], "A", "Srinivas.", "Sanskritisation"],
        ["MEDIUM", "Mobility resulting from changes in the occupational structure is", ["structural mobility", "exchange mobility", "horizontal mobility", "downward mobility"], "A", "Types.", "Mobility"],
        ["HARD", "Srinivas's 'dominant caste' combines numerical strength, economic and political power and", ["relatively high ritual status", "foreign origin", "urban residence", "tribal status"], "A", "Rampura.", "Concepts"],
        ["HARD", "Westernisation according to Srinivas refers to changes resulting from", ["over 150 years of British rule", "Sanskrit texts", "Islamic influence", "tribal customs"], "A", "Definition.", "Westernisation"],
      ],
    },
  },

  "Agrarian Sociology and Rural Transformation": {
    "Rural and peasant society and the caste–tribe continuum": {
      lesson: [
        { id: "txt", type: "text", heading: "Peasants and villages", body: "Peasants are rural cultivators who control land, produce mainly for subsistence and pay surplus to dominant groups (Wolf); 'part-societies with part-cultures' (Kroeber, Redfield). Chayanov's theory of peasant household economy: labour–consumer balance rather than profit. Shanin: peasants as a distinct social category. Village studies in India (Dube's Shamirpet, Srinivas's Rampura, Marriott's Kishan Garhi) debated the village as a 'little republic' (Metcalfe) vs part of wider networks. Caste–tribe continuum (F. G. Bailey, Surajit Sinha): tribes and castes are poles of a continuum; tribes moving towards caste status (tribe-caste transformation, Rajput model)." },
      ],
      mcqs: [
        ["EASY", "Peasant societies were called 'part-societies with part-cultures' by", ["Kroeber and Redfield", "Marx and Engels", "Durkheim and Mauss", "Weber and Simmel"], "A", "Concept.", "Peasants"],
        ["EASY", "The idea of a caste–tribe continuum is associated with", ["F. G. Bailey", "Louis Dumont", "Talcott Parsons", "Karl Marx"], "A", "1961.", "Continuum"],
        ["MEDIUM", "Chayanov explained peasant economy in terms of", ["labour–consumer balance in the household", "profit maximisation", "class struggle", "state planning"], "A", "1925.", "Peasants"],
        ["MEDIUM", "S. C. Dube's village study was of", ["Shamirpet", "Rampura", "Kishan Garhi", "Sripuram"], "A", "Indian Village 1955.", "Village studies"],
        ["HARD", "The description of Indian villages as 'little republics' is attributed to", ["Charles Metcalfe", "Henry Maine only", "M. N. Srinivas", "Louis Dumont"], "A", "1830.", "Village studies"],
        ["HARD", "Eric Wolf defined peasants by their", ["payment of surplus to dominant outsiders", "market specialisation", "nomadism", "urban residence"], "A", "Peasants 1966.", "Peasants"],
      ],
    },
    "Agrarian social structure and class relations": {
      lesson: [
        { id: "txt", type: "text", heading: "Agrarian classes", body: "Agrarian structure is the pattern of ownership, control and use of land and the relations among those involved. Classifications: Daniel Thorner's malik (landlords), kisan (working peasants) and mazdoor (labourers); Marxist categories of landlords, rich, middle and poor peasants, and agricultural labourers (Lenin, Mao). Tenancy forms: sharecropping, fixed rent; bonded labour; patron–client ties. Colonial land revenue systems — zamindari (Permanent Settlement 1793), ryotwari, mahalwari — shaped landlord dominance. Emergent class relations: capitalist farmers after the Green Revolution, wage labour, casualisation, feminisation of agriculture, and the overlap of caste and class (upper/middle castes as landowners, Dalits as labourers)." },
      ],
      mcqs: [
        ["EASY", "Daniel Thorner's agrarian classes are malik, kisan and", ["mazdoor", "zamindar", "ryot", "jajman"], "A", "1956.", "Classes"],
        ["EASY", "The Permanent Settlement of 1793 created", ["zamindari land revenue", "ryotwari system", "mahalwari system", "cooperative farms"], "A", "Cornwallis.", "Colonial"],
        ["MEDIUM", "A system where cultivators pay revenue directly to the state is", ["ryotwari", "zamindari", "jagirdari", "mahalwari"], "A", "Munro.", "Colonial"],
        ["MEDIUM", "Paying rent as a share of the crop is", ["sharecropping", "fixed rent", "bonded labour", "contract farming"], "A", "Tenancy.", "Tenancy"],
        ["HARD", "The growing share of women in agricultural labour is called", ["feminisation of agriculture", "de-peasantisation", "proletarianisation of men", "Sanskritisation"], "A", "Trend.", "Change"],
        ["HARD", "The mahalwari system assessed revenue on", ["the village community (mahal) as a unit", "individual cultivators only", "zamindars only", "temples"], "A", "North-west provinces.", "Colonial"],
      ],
    },
    "Feudalism and the mode of production debate": {
      lesson: [
        { id: "txt", type: "text", heading: "The debate (1970s)", body: "Indian scholars debated the character of the agrarian mode of production in the Economic and Political Weekly. Amit Bhaduri argued for semi-feudalism: landlords combining rent, usury and trade kept sharecroppers in debt bondage and had no incentive to adopt productivity-raising technology. Utsa Patnaik and Ashok Rudra examined capitalist tendencies (labour–exploitation criterion, capitalist farmers using hired labour and reinvesting profit). Others (Hamza Alavi: colonial mode of production; Jairus Banaji; Gail Omvedt) offered alternatives. R. S. Sharma's Indian feudalism thesis concerns early medieval India (land grants, decline of trade), challenged by Harbans Mukhia." },
      ],
      mcqs: [
        ["EASY", "The mode of production debate in India took place mainly in the", ["1970s", "1920s", "1990s", "2010s"], "A", "EPW.", "Debate"],
        ["EASY", "Amit Bhaduri described Indian agriculture as", ["semi-feudal", "fully capitalist", "socialist", "tribal"], "A", "1973.", "Debate"],
        ["MEDIUM", "In Bhaduri's model, landlords resisted technology because", ["usury and debt bondage yielded more income", "technology was unavailable", "the state banned it", "peasants refused"], "A", "Argument.", "Debate"],
        ["MEDIUM", "Utsa Patnaik's work emphasised the growth of", ["capitalist farming relations", "feudal tribute", "tribal economies", "barter"], "A", "Debate.", "Debate"],
        ["HARD", "The 'colonial mode of production' thesis was advanced by", ["Hamza Alavi", "Amit Bhaduri", "R. S. Sharma", "Daniel Thorner"], "A", "1975.", "Debate"],
        ["HARD", "The 'Indian feudalism' thesis about early medieval India was proposed by", ["R. S. Sharma", "Harbans Mukhia", "Irfan Habib", "Romila Thapar"], "A", "1965.", "Feudalism"],
      ],
    },
    "De-peasantisation and agrarian change": {
      lesson: [
        { id: "txt", type: "text", heading: "Agrarian change", body: "De-peasantisation is the decline of the peasantry as a class through proletarianisation, land loss, migration and diversification into non-farm work (Bryceson); 'agrarian distress' in India includes stagnant incomes, indebtedness, farmer suicides (NCRB data), shrinking holdings (marginalisation), rising input costs and climate risk. Capitalist transformation (Lenin's differentiation of the peasantry; Kautsky's agrarian question) versus persistence of small farms. The decline of the agrarian economy's share in GDP while employment remains high; rural non-farm employment, circular migration, feminisation; 'jobless growth' and 'agrarian crisis' debates (Vaidyanathan, Reddy and Mishra)." },
      ],
      mcqs: [
        ["EASY", "The decline of the peasantry as a class is called", ["de-peasantisation", "Sanskritisation", "gentrification", "urbanisation only"], "A", "Definition.", "Concept"],
        ["EASY", "Farmer suicides in India are an indicator of", ["agrarian distress", "agricultural surplus", "rural prosperity", "land reform success"], "A", "NCRB.", "Distress"],
        ["MEDIUM", "Lenin analysed the 'differentiation of the peasantry' into", ["rich and poor strata", "castes", "tribes", "religions"], "A", "Development of Capitalism in Russia.", "Theory"],
        ["MEDIUM", "Kautsky's classic work concerns the", ["agrarian question", "Protestant ethic", "division of labour", "Indian village"], "A", "1899.", "Theory"],
        ["HARD", "Shrinking average landholding size leads to", ["marginalisation of farmers", "concentration only", "larger farms", "no change"], "A", "Fragmentation.", "Change"],
        ["HARD", "Workers moving between village and city seasonally engage in", ["circular migration", "permanent emigration", "de-urbanisation", "chain migration only"], "A", "Breman.", "Change"],
      ],
    },
    "Land reforms": {
      lesson: [
        { id: "txt", type: "text", heading: "Goals and outcomes", body: "Post-independence land reforms aimed at equity and productivity: abolition of intermediaries (zamindari abolition acts, early 1950s; largely successful), tenancy reforms (security of tenure, rent regulation, ownership to tillers; Operation Barga in West Bengal 1978 and Kerala's reforms were most effective), land ceilings and redistribution of surplus land (limited success because of loopholes and benami transfers), consolidation of holdings (successful in Punjab, Haryana, western UP), and Bhoodan movement (Vinoba Bhave, 1951). Outcomes favoured upper and middle peasants (new dominant castes) more than the landless; concealed tenancy grew. Contemporary issues: land records digitisation, leasing laws, land acquisition (RFCTLARR Act 2013), women's land rights." },
      ],
      mcqs: [
        ["EASY", "The Bhoodan movement was started by", ["Vinoba Bhave", "Jayaprakash Narayan", "Mahatma Gandhi", "Charan Singh"], "A", "1951.", "Movements"],
        ["EASY", "The most successful component of Indian land reforms was", ["abolition of intermediaries", "land ceilings", "redistribution of surplus land", "cooperative farming"], "A", "Zamindari abolition.", "Outcomes"],
        ["MEDIUM", "Operation Barga recorded and protected", ["sharecroppers in West Bengal", "landlords in Punjab", "tribals in Odisha", "plantation workers in Assam"], "A", "1978.", "Tenancy"],
        ["MEDIUM", "Land ceiling laws were undermined mainly by", ["benami and fictitious transfers", "excess surplus", "court support", "high productivity"], "A", "Evasion.", "Ceilings"],
        ["HARD", "Land reforms in India mainly benefited", ["upper and middle peasant castes", "landless labourers most", "absentee landlords", "urban industrialists"], "A", "Outcome.", "Outcomes"],
        ["HARD", "The law governing compensation and rehabilitation in land acquisition is the", ["RFCTLARR Act 2013", "Land Acquisition Act 1894 only", "FRA 2006", "PESA 1996"], "A", "Fair compensation.", "Contemporary"],
      ],
    },
    "Panchayati Raj and rural development": {
      lesson: [
        { id: "pr", type: "text", heading: "Panchayati Raj", body: "Balwantrai Mehta Committee (1957) recommended a three-tier system (village, block, district); Ashok Mehta Committee (1978) suggested two tiers. The 73rd Constitutional Amendment (1992) gave constitutional status: Gram Sabha, three-tier panchayats, five-year terms, State Election Commissions, State Finance Commissions, reservation for SCs/STs and at least one-third for women (raised to 50% in many states), Eleventh Schedule (29 subjects). PESA 1996 extended panchayats to Fifth Schedule areas. Studies show women's reservation changed public goods provision (Chattopadhyay and Duflo) but elite capture and proxy leadership persist." },
        { id: "rd", type: "text", heading: "Rural development and community development", body: "Community Development Programme (2 October 1952) with blocks and village-level workers; IRDP (1978/80), food for work, MGNREGA (2005), NRLM (Aajeevika), PMGSY, PMAY-G; target versus participatory approaches; critique of top-down development." },
      ],
      mcqs: [
        ["EASY", "The 73rd Constitutional Amendment concerns", ["Panchayati Raj institutions", "urban local bodies", "language policy", "fundamental duties"], "A", "1992.", "Panchayati Raj"],
        ["EASY", "The Community Development Programme was launched in", ["1952", "1947", "1978", "1992"], "A", "2 October.", "Rural development"],
        ["MEDIUM", "The three-tier Panchayati Raj system was recommended by the", ["Balwantrai Mehta Committee", "Ashok Mehta Committee", "Lokur Committee", "Sarkaria Commission"], "A", "1957.", "Panchayati Raj"],
        ["MEDIUM", "The 73rd Amendment reserves for women at least", ["one-third of seats", "one-half of seats", "one-quarter", "10%"], "A", "Constitutional minimum.", "Panchayati Raj"],
        ["HARD", "PESA (1996) extends panchayat provisions to", ["Fifth Schedule (Scheduled) Areas", "urban areas", "Union Territories only", "Sixth Schedule areas"], "A", "Tribal self-rule.", "Panchayati Raj"],
        ["HARD", "The Eleventh Schedule lists subjects for panchayats numbering", ["29", "18", "12", "22"], "A", "Functions.", "Panchayati Raj"],
      ],
    },
    "Green Revolution": {
      lesson: [
        { id: "txt", type: "text", heading: "Technology and its effects", body: "From the mid-1960s, high-yielding varieties (HYV) of wheat and rice (Norman Borlaug; M. S. Swaminathan in India), with irrigation, chemical fertilisers, pesticides, credit and minimum support prices, raised foodgrain output, first in Punjab, Haryana and western UP (Intensive Agricultural District Programme). Sociological consequences (Francine Frankel, G. S. Bhalla, Harry Cleaver, 'Green Revolution and Its Contradictions'): regional and inter-class inequality, rise of capitalist farmers and new rural elites, mechanisation and labour displacement, tenant evictions, agrarian unrest, migrant labour from eastern India, ecological damage (soil degradation, groundwater depletion, pesticide health effects), loss of crop diversity. Calls for a sustainable 'evergreen revolution'." },
      ],
      mcqs: [
        ["EASY", "The Green Revolution in India is associated with", ["M. S. Swaminathan", "Verghese Kurien", "Vinoba Bhave", "C. Subramaniam only as scientist"], "A", "Scientist.", "History"],
        ["EASY", "The Green Revolution relied on", ["high-yielding varieties, irrigation and fertilisers", "organic farming only", "land redistribution", "shifting cultivation"], "A", "Package.", "Technology"],
        ["MEDIUM", "The Green Revolution first succeeded mainly with", ["wheat in Punjab and Haryana", "pulses in Bihar", "millets in Rajasthan", "cotton in Gujarat"], "A", "Regional.", "History"],
        ["MEDIUM", "A major social consequence was", ["increased regional and class inequality", "abolition of caste", "decline of capitalist farming", "equal gains for all"], "A", "Frankel.", "Consequences"],
        ["HARD", "Francine Frankel's study of the Green Revolution emphasised", ["its political and distributional costs", "its ecological benefits only", "its effect on urbanisation", "its role in Sanskritisation"], "A", "1971.", "Consequences"],
        ["HARD", "Swaminathan's term for productivity growth without ecological harm is the", ["evergreen revolution", "white revolution", "blue revolution", "yellow revolution"], "A", "Sustainability.", "Consequences"],
      ],
    },
    "Peasant and farmers' movements": {
      lesson: [
        { id: "txt", type: "text", heading: "Movements in India", body: "Colonial and early: Indigo revolt (1859–60), Deccan riots (1875), Champaran satyagraha (1917), Kheda, Bardoli (1928), Moplah rebellion (1921), Kisan Sabhas (All India Kisan Sabha 1936, Swami Sahajanand Saraswati). Post-independence: Tebhaga movement (Bengal, 1946–47, sharecroppers demanding two-thirds of crop), Telangana armed struggle (1946–51), Naxalbari (1967). New farmers' movements of the 1980s (Shetkari Sanghatana — Sharad Joshi; Bharatiya Kisan Union — Mahendra Singh Tikait; Karnataka Rajya Raitha Sangha): market-oriented demands for remunerative prices, cheaper inputs and subsidies ('Bharat vs India'). The 2020–21 protests against three farm laws led to their repeal in 2021. Scholars: D. N. Dhanagare (Peasant Movements in India), Kathleen Gough, A. R. Desai." },
      ],
      mcqs: [
        ["EASY", "The Tebhaga movement demanded for sharecroppers", ["two-thirds of the crop", "full land ownership immediately", "lower wages", "abolition of irrigation"], "A", "Bengal 1946.", "Movements"],
        ["EASY", "Champaran satyagraha (1917) was led by", ["Mahatma Gandhi", "Swami Sahajanand", "Sharad Joshi", "Charan Singh"], "A", "Indigo cultivators.", "Movements"],
        ["MEDIUM", "Shetkari Sanghatana was led by", ["Sharad Joshi", "Mahendra Singh Tikait", "Nanjundaswamy", "Vinoba Bhave"], "A", "Maharashtra.", "New farmers' movements"],
        ["MEDIUM", "New farmers' movements of the 1980s focused mainly on", ["remunerative prices and input subsidies", "land redistribution", "tenancy rights only", "caste abolition"], "A", "Market issues.", "New farmers' movements"],
        ["HARD", "Peasant Movements in India was written by", ["D. N. Dhanagare", "A. R. Desai", "Kathleen Gough", "Ranajit Guha"], "A", "1983.", "Scholars"],
        ["HARD", "Sharad Joshi's slogan contrasting rural and urban interests was", ["'Bharat versus India'", "'Land to the tiller'", "'Jai Jawan Jai Kisan'", "'Quit India'"], "A", "Urban bias.", "New farmers' movements"],
      ],
    },
  },

  "Family, Marriage and Kinship": {
    "Theoretical approaches to kinship": {
      lesson: [
        { id: "tab", type: "table", caption: "Approaches", headers: ["Approach", "Key ideas"], rows: [["Structural-functionalist (descent theory)", "Radcliffe-Brown, Fortes, Evans-Pritchard: unilineal descent groups (lineages, clans) as corporate units ensuring order and continuity"], ["Alliance theory", "Lévi-Strauss, Dumont: marriage exchange between groups is central; cross-cousin marriage; affinity"], ["Cultural approach", "David Schneider's American Kinship: kinship as a cultural system of symbols (blood and law); critique of the genealogical method"], ["New kinship studies", "Janet Carsten's relatedness, kinship made through practices (feeding, living together); assisted reproduction, chosen families"], ["Indian studies", "Irawati Karve's kinship zones; Dumont on Dravidian kinship; Trautmann"]] },
      ],
      mcqs: [
        ["EASY", "Alliance theory of kinship is associated with", ["Claude Lévi-Strauss", "Meyer Fortes", "David Schneider", "Janet Carsten"], "A", "Exchange.", "Alliance"],
        ["EASY", "Descent theory emphasises", ["unilineal descent groups", "marriage exchange", "cultural symbols only", "chosen families"], "A", "Fortes.", "Descent"],
        ["MEDIUM", "David Schneider analysed kinship as", ["a cultural system of symbols", "biological facts", "economic exchange", "political alliance only"], "A", "American Kinship 1968.", "Cultural"],
        ["MEDIUM", "Janet Carsten's concept broadening kinship is", ["relatedness", "descent", "affinity", "consanguinity"], "A", "Langkawi.", "New kinship"],
        ["HARD", "Dumont applied alliance theory especially to", ["Dravidian kinship terminology", "European families", "African lineages", "American kinship"], "A", "South India.", "Alliance"],
        ["HARD", "Irawati Karve divided India into kinship zones numbering", ["four", "two", "six", "eight"], "A", "North, central, south, east.", "Indian studies"],
      ],
    },
    "Gender, power, inheritance and authority in the family": {
      lesson: [
        { id: "txt", type: "text", heading: "Power in families", body: "Families are sites of power and inequality, not only harmony. Patriarchy shapes authority (male headship), decision-making, division of domestic labour and control over resources and sexuality. Rules of residence (patrilocal, matrilocal, neolocal), descent (patrilineal, matrilineal — e.g. Nairs and Khasis — bilateral) and inheritance determine succession. In India, the Mitakshara (coparcenary by birth for sons) and Dayabhaga schools; Hindu Succession (Amendment) Act 2005 made daughters coparceners; Supreme Court's Vineeta Sharma (2020) confirmed this. Bina Agarwal's A Field of One's Own: women's land rights and bargaining power. Dowry, son preference, declining child sex ratio. Feminist critiques of the family (Oakley, Delphy)." },
      ],
      mcqs: [
        ["EASY", "A system where descent is traced through the mother is", ["matrilineal", "patrilineal", "bilateral", "neolocal"], "A", "Descent.", "Descent"],
        ["EASY", "Living with the husband's family after marriage is", ["patrilocal residence", "matrilocal residence", "neolocal residence", "avunculocal residence"], "A", "Residence.", "Residence"],
        ["MEDIUM", "The Hindu Succession (Amendment) Act 2005 made daughters", ["coparceners with equal rights", "excluded from inheritance", "heirs only to movable property", "dependent on husbands"], "A", "Reform.", "Inheritance"],
        ["MEDIUM", "A Field of One's Own, on women's land rights in South Asia, was written by", ["Bina Agarwal", "Leela Dube", "Sharmila Rege", "Veena Das"], "A", "1994.", "Inheritance"],
        ["HARD", "The Mitakshara system gives sons rights in ancestral property", ["by birth (coparcenary)", "only after the father's death", "never", "only by will"], "A", "Vijnaneshwara.", "Inheritance"],
        ["HARD", "The Khasi of Meghalaya are known for being", ["matrilineal", "patrilineal", "polyandrous only", "nomadic"], "A", "Youngest daughter inherits.", "Descent"],
      ],
    },
    "Reproduction, children, youth and the elderly": {
      lesson: [
        { id: "txt", type: "text", heading: "Life course in the family", body: "Reproduction is social as well as biological: fertility decisions shaped by son preference, kin pressure, state policy (family planning), and technologies (sex-selective abortion, banned by the PCPNDT Act 1994; assisted reproduction and surrogacy, regulated by the Surrogacy (Regulation) Act 2021). Childhood is socially constructed (Ariès); children's rights (UNCRC), child labour, child marriage. Youth as a social category: education, unemployment, youth cultures and aspirations, demographic dividend. The elderly: ageing population, changing joint family support, intergenerational transfers, Maintenance and Welfare of Parents and Senior Citizens Act 2007, old-age homes, feminisation of ageing (widows)." },
      ],
      mcqs: [
        ["EASY", "The idea that childhood is socially constructed is associated with", ["Philippe Ariès", "Talcott Parsons", "Max Weber", "Karl Marx"], "A", "Centuries of Childhood.", "Childhood"],
        ["EASY", "Sex-selective prenatal diagnosis is banned in India by the", ["PCPNDT Act", "RTE Act", "MGNREGA", "Dowry Prohibition Act"], "A", "1994.", "Reproduction"],
        ["MEDIUM", "The law requiring children to maintain elderly parents is the", ["Maintenance and Welfare of Parents and Senior Citizens Act 2007", "Hindu Marriage Act 1955", "Juvenile Justice Act", "Special Marriage Act"], "A", "Ageing.", "Elderly"],
        ["MEDIUM", "The higher proportion of women among the very old is called", ["feminisation of ageing", "demographic dividend", "youth bulge", "sex ratio at birth"], "A", "Longevity.", "Elderly"],
        ["HARD", "India's Surrogacy (Regulation) Act 2021 permits", ["altruistic surrogacy only", "commercial surrogacy freely", "no surrogacy", "surrogacy only for foreigners"], "A", "Regulation.", "Reproduction"],
        ["HARD", "A rapid increase in the share of young people in a population is a", ["youth bulge", "baby bust", "greying population", "replacement fertility"], "A", "Demography.", "Youth"],
      ],
    },
    "Emotions and emergent forms of family": {
      lesson: [
        { id: "txt", type: "text", heading: "Changing families", body: "Sociology of emotions: emotions are socially shaped (Hochschild's 'feeling rules' and emotional labour); modern intimacy shifts towards the 'pure relationship' based on mutual satisfaction (Giddens, The Transformation of Intimacy); love and companionate marriage; care as emotional work largely done by women. Debates on the joint family in India: Kolenda and Shah showed persistence of jointness in values and ties despite nuclear households ('fissioned' households; joint family as a process). Emergent forms: nuclear and single-parent families, female-headed households, live-in relationships (legally recognised by the Supreme Court), same-sex couples, transnational/'astronaut' families, families of choice, single-person households, blended families." },
      ],
      mcqs: [
        ["EASY", "Hochschild's concept of norms governing appropriate feelings is", ["feeling rules", "habitus", "anomie", "role set"], "A", "Managed Heart.", "Emotions"],
        ["EASY", "Families spread across countries are", ["transnational families", "joint families", "extended families only", "nuclear families"], "A", "Migration.", "Emergent forms"],
        ["MEDIUM", "Giddens's 'pure relationship' is based on", ["mutual emotional satisfaction", "economic necessity", "kin obligations", "religious rules"], "A", "Transformation of Intimacy.", "Emotions"],
        ["MEDIUM", "A. M. Shah argued that the Indian joint family", ["persists through household cycles and ties", "has disappeared completely", "never existed", "is only urban"], "A", "Household dimension.", "Joint family"],
        ["HARD", "Studies showing a household passing through nuclear and joint phases treat the joint family as a", ["developmental process", "fixed structure", "legal fiction", "Western import"], "A", "Cycle.", "Joint family"],
        ["HARD", "Households where parents work abroad leaving children with kin are sometimes called", ["astronaut or transnational families", "joint families", "communes", "kibbutzim"], "A", "Migration.", "Emergent forms"],
      ],
    },
    "Changing marriage practices and care systems": {
      lesson: [
        { id: "txt", type: "text", heading: "Marriage", body: "Forms: monogamy, polygyny, polyandry (fraternal, e.g. Toda, Khasa); rules: endogamy, exogamy (gotra, village), hypergamy (anuloma) and hypogamy (pratiloma), preferential cross-cousin marriage in South India. Transactions: bride wealth, dowry (Dowry Prohibition Act 1961), stridhan. Changes: rising age at marriage, love and 'arranged love' marriages, inter-caste and inter-religious marriages (Special Marriage Act 1954), matrimonial websites, divorce and remarriage, single living; persistence of caste endogamy and honour-based control." },
        { id: "care", type: "text", heading: "Care systems", body: "Care for children, sick and elderly shifts from extended kin to nuclear households, markets (paid domestic workers, crèches, old-age homes) and the state (ICDS/anganwadis, pensions). The 'care deficit' and global care chains (Hochschild) link migrant women's care work across countries; care remains gendered and undervalued." },
      ],
      mcqs: [
        ["EASY", "Marriage of a woman to a man of higher caste is", ["hypergamy (anuloma)", "hypogamy (pratiloma)", "exogamy", "polyandry"], "A", "Classical terms.", "Marriage"],
        ["EASY", "Inter-caste and inter-religious civil marriages are registered under the", ["Special Marriage Act 1954", "Hindu Marriage Act 1955 only", "Dowry Prohibition Act", "Muslim Personal Law"], "A", "Civil marriage.", "Marriage"],
        ["MEDIUM", "Fraternal polyandry was traditionally practised by the", ["Todas of the Nilgiris", "Nairs only through monogamy", "Rajputs", "Jats"], "A", "Ethnography.", "Marriage"],
        ["MEDIUM", "The Dowry Prohibition Act was passed in", ["1961", "1955", "1984", "2005"], "A", "Year.", "Marriage"],
        ["HARD", "Hochschild's 'global care chains' describe", ["migrant women providing care across countries", "supply chains of goods", "kinship terminology", "health insurance"], "A", "2000.", "Care"],
        ["HARD", "Anganwadis are part of which programme?", ["ICDS", "MGNREGA", "PMAY", "NRLM"], "A", "Child development.", "Care"],
      ],
    },
    "Family laws": {
      lesson: [
        { id: "txt", type: "text", heading: "Personal laws and reforms", body: "India has religion-based personal laws on marriage, divorce, maintenance, adoption and inheritance. Hindu Code Bills (1955–56): Hindu Marriage Act (monogamy, divorce), Hindu Succession Act, Hindu Minority and Guardianship Act, Hindu Adoptions and Maintenance Act. Muslim personal law (Shariat Application Act 1937; Dissolution of Muslim Marriages Act 1939); Shah Bano case (1985) and the Muslim Women (Protection of Rights on Divorce) Act 1986; Shayara Bano (2017) set aside instant triple talaq, followed by the Muslim Women (Protection of Rights on Marriage) Act 2019. Christian and Parsi marriage laws; Special Marriage Act 1954 (secular). Article 44 directive on a Uniform Civil Code; Uttarakhand enacted a UCC in 2024. Protection of Women from Domestic Violence Act 2005; maintenance under Section 125 CrPC (now Section 144 BNSS)." },
      ],
      mcqs: [
        ["EASY", "The Hindu Marriage Act was passed in", ["1955", "1947", "1961", "1986"], "A", "Hindu Code.", "Hindu law"],
        ["EASY", "The Uniform Civil Code is a directive principle under Article", ["44", "14", "21", "370"], "A", "DPSP.", "UCC"],
        ["MEDIUM", "The Shah Bano case (1985) concerned", ["maintenance for a divorced Muslim woman", "triple talaq", "temple entry", "dowry death"], "A", "Section 125.", "Muslim law"],
        ["MEDIUM", "Instant triple talaq was set aside by the Supreme Court in", ["Shayara Bano (2017)", "Shah Bano (1985)", "Danial Latifi (2001)", "Navtej Johar (2018)"], "A", "2017.", "Muslim law"],
        ["HARD", "The first Indian state to enact a Uniform Civil Code after independence was", ["Uttarakhand (2024)", "Gujarat (2023)", "Kerala (2010)", "Punjab (2015)"], "A", "Goa's code predates.", "UCC"],
        ["HARD", "The Dissolution of Muslim Marriages Act (1939) gave", ["Muslim women grounds to seek divorce", "men unilateral divorce", "inheritance to daughters", "polygamy abolition"], "A", "Judicial divorce.", "Muslim law"],
      ],
    },
    "Domestic violence and honour killing": {
      lesson: [
        { id: "txt", type: "text", heading: "Violence within families", body: "Domestic violence includes physical, sexual, emotional/verbal and economic abuse by intimate partners or relatives; it is rooted in patriarchal power, dowry demands, alcohol and normalisation. Laws: Section 498A IPC (cruelty, now Section 85–86 BNS), dowry death (Section 304B IPC), Protection of Women from Domestic Violence Act 2005 (civil remedies: protection orders, residence rights, monetary relief), Dowry Prohibition Act. NFHS data show high prevalence and under-reporting. Honour killing: murder (usually of women or couples) by family members to restore perceived family or caste honour, often against inter-caste, inter-religious or same-gotra marriages; khap panchayats in north India; Supreme Court's Shakti Vahini v. Union of India (2018) issued guidelines to prevent honour crimes and protect couples' right to choose partners." },
      ],
      mcqs: [
        ["EASY", "The civil law protecting women from domestic violence was enacted in", ["2005", "1961", "1983", "2013"], "A", "PWDVA.", "Laws"],
        ["EASY", "Honour killings are typically motivated by", ["perceived violation of family or caste honour", "property disputes only", "political rivalry", "religious conversion only"], "A", "Concept.", "Honour killing"],
        ["MEDIUM", "Caste-based village councils in north India linked to honour crimes are", ["khap panchayats", "gram sabhas", "nyaya panchayats", "zila parishads"], "A", "Haryana.", "Honour killing"],
        ["MEDIUM", "Economic abuse under the PWDVA includes", ["deprivation of financial resources", "physical assault only", "verbal insults only", "sexual harassment at work"], "A", "Definition.", "Laws"],
        ["HARD", "Supreme Court guidelines against honour crimes were issued in", ["Shakti Vahini v. Union of India (2018)", "Vishaka v. Rajasthan (1997)", "Lata Singh v. UP (2006) only", "Shah Bano (1985)"], "A", "2018.", "Honour killing"],
        ["HARD", "Large-scale Indian data on domestic violence prevalence come from the", ["National Family Health Survey", "Census of India", "PLFS", "ASI"], "A", "NFHS.", "Data"],
      ],
    },
  },
};
