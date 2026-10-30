// XL · Microbiology: diseases, antimicrobials, microbial genetics and microbial ecology topics: lessons and practice
// MCQs (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const XL_MICRO_APPLIED: Record<string, Record<string, TopicContent>> = {
  "Microbial Diseases and Host Pathogen Interaction": {
    "Normal microbiota and opportunistic infections": {
      lesson: [
        { id: "txt", type: "text", heading: "Resident microbes", body: "The human microbiota (≈ as many bacterial cells as human cells) colonises skin (Staphylococcus epidermidis, Cutibacterium acnes), mouth (Streptococcus mutans, dental plaque), upper respiratory tract, gut (dominated by Bacteroidetes and Firmicutes; densest in colon, ~10¹¹ cells/g) and vagina (Lactobacillus; low pH). Benefits: colonisation resistance against pathogens, vitamin K and B₁₂ synthesis, fermentation of fibre to short-chain fatty acids, immune development. Dysbiosis is linked to inflammatory bowel disease, obesity and Clostridioides difficile infection after antibiotics (treated by faecal microbiota transplantation)." },
        { id: "opp", type: "text", heading: "Opportunistic infections", body: "Opportunists cause disease when host defences are compromised or microbes reach unusual sites: Candida albicans (thrush after antibiotics), Pneumocystis jirovecii pneumonia and cryptococcal meningitis in AIDS, Pseudomonas aeruginosa in burns and cystic fibrosis, E. coli urinary tract infections, Staphylococcus epidermidis on catheters, Aspergillus in neutropenia, cytomegalovirus in transplant recipients." },
      ],
      mcqs: [
        ["EASY", "Normal microbiota protect the host partly by", ["colonisation resistance against pathogens", "causing disease always", "producing toxins", "blocking digestion"], "A", "Competition.", "Microbiota"],
        ["EASY", "Thrush is caused by", ["Candida albicans", "Staphylococcus aureus", "E. coli", "Aspergillus niger"], "A", "Yeast.", "Opportunists"],
        ["MEDIUM", "Gut bacteria synthesise which vitamin used by the host?", ["vitamin K", "vitamin C", "vitamin A", "vitamin D"], "A", "Benefits.", "Microbiota"],
        ["MEDIUM", "Pneumocystis pneumonia is typical in patients with", ["AIDS", "diabetes only", "healthy adults", "dental caries"], "A", "Immunodeficiency.", "Opportunists"],
        ["HARD", "Recurrent Clostridioides difficile infection can be treated by", ["faecal microbiota transplantation", "more broad-spectrum antibiotics only", "vaccination", "antifungals"], "A", "Restore microbiota.", "Microbiota"],
        ["HARD", "The predominant bacteria of a healthy vaginal microbiota are", ["Lactobacillus species", "E. coli", "Staphylococcus aureus", "Clostridium"], "A", "Low pH.", "Microbiota"],
      ],
    },
    "Epidemiology: reservoirs, nosocomial and emerging infections": {
      lesson: [
        { id: "txt", type: "text", heading: "Spread of disease", body: "Classification of infectious diseases: communicable vs non-communicable; acute, chronic, latent; local, systemic; endemic, epidemic, pandemic, sporadic. Reservoirs: humans (cases and carriers — Typhoid Mary), animals (zoonoses: rabies, plague, brucellosis), environment (soil: Clostridium tetani; water: Vibrio, Legionella). Transmission: contact (direct, indirect via fomites), droplet, airborne, vehicle (food, water), vectors (mechanical, biological: Anopheles, Aedes). Measures: incidence, prevalence, morbidity and mortality rates, R₀. Nosocomial (healthcare-associated) infections arise in hospitals: catheter UTIs, ventilator pneumonia, surgical site infections, MRSA, VRE, carbapenem-resistant Enterobacteriaceae; control by hand hygiene, sterilisation, antibiotic stewardship. Emerging and re-emerging diseases: HIV, SARS, MERS, COVID-19, Ebola, Nipah, Zika, MDR-TB; drivers include ecological change, travel, antimicrobial resistance." },
      ],
      mcqs: [
        ["EASY", "Infections acquired in hospitals are called", ["nosocomial infections", "zoonoses", "endemic infections", "latent infections"], "A", "Healthcare-associated.", "Nosocomial"],
        ["EASY", "Diseases transmitted from animals to humans are", ["zoonoses", "nosocomial", "iatrogenic", "congenital"], "A", "Definition.", "Reservoirs"],
        ["MEDIUM", "An inanimate object that transmits infection is a", ["fomite", "vector", "reservoir host", "carrier"], "A", "Indirect contact.", "Transmission"],
        ["MEDIUM", "The number of new cases in a population over a period is the", ["incidence", "prevalence", "mortality", "R₀"], "A", "Measures.", "Measures"],
        ["HARD", "A disease is likely to spread epidemically when", ["R₀ exceeds 1", "R₀ is less than 1", "prevalence is zero", "incidence equals prevalence"], "A", "Threshold.", "Measures"],
        ["HARD", "Nipah virus is an example of an emerging zoonosis whose reservoir is", ["fruit bats", "mosquitoes", "rodents only", "humans only"], "A", "Pteropus.", "Emerging"],
      ],
    },
    "Mechanisms of microbial pathogenicity": {
      lesson: [
        { id: "txt", type: "text", heading: "Virulence factors", body: "Pathogenicity is the ability to cause disease; virulence its degree (LD₅₀, ID₅₀). Steps: entry (portals), adherence (pili/fimbriae, adhesins), colonisation and invasion (invasins; hyaluronidase, collagenase, streptokinase, coagulase), evasion of host defences (capsules, M protein, IgA protease, antigenic variation, intracellular survival — Mycobacterium, Listeria actin tails; siderophores), damage by toxins. Exotoxins: secreted proteins, often A-B type (diphtheria toxin ADP-ribosylates EF-2; cholera toxin activates adenylyl cyclase via Gsα; tetanus and botulinum neurotoxins cleave SNAREs), membrane-damaging toxins (haemolysins), superantigens (TSST-1); toxoids for vaccines. Endotoxin: lipid A of Gram-negative LPS causes fever and septic shock. Secretion systems (type III), pathogenicity islands and plasmid-borne virulence genes." },
      ],
      mcqs: [
        ["EASY", "Endotoxin is the", ["lipid A of lipopolysaccharide", "secreted protein toxin", "capsule", "flagellin"], "A", "Gram-negative.", "Toxins"],
        ["EASY", "Pili help bacteria", ["adhere to host cells", "store food", "resist heat", "photosynthesise"], "A", "Adherence.", "Adherence"],
        ["MEDIUM", "Diphtheria toxin inhibits protein synthesis by ADP-ribosylating", ["elongation factor 2", "Gsα", "ribosomal RNA", "SNARE proteins"], "A", "A-B toxin.", "Toxins"],
        ["MEDIUM", "Superantigens cause disease by", ["non-specifically activating many T cells", "inhibiting protein synthesis", "lysing red cells", "blocking nerve impulses"], "A", "Cytokine storm.", "Toxins"],
        ["HARD", "Inactivated toxins used as vaccines are called", ["toxoids", "endotoxins", "adjuvants", "antitoxins"], "A", "Tetanus toxoid.", "Toxins"],
        ["HARD", "Listeria spreads from cell to cell using", ["host actin polymerisation", "flagella inside cells", "pili", "capsules"], "A", "ActA.", "Invasion"],
      ],
    },
    "Passive immunisation": {
      lesson: [
        { id: "txt", type: "text", heading: "Borrowed antibodies", body: "Passive immunity is protection by transfer of pre-formed antibodies; it is immediate but short-lived (weeks to months) and produces no memory. Natural passive: maternal IgG across the placenta (via FcRn) and IgA in colostrum/breast milk. Artificial passive: antitoxins and antisera (equine anti-snake venom, diphtheria and tetanus antitoxin), human immunoglobulins (HRIG for rabies with vaccine as post-exposure prophylaxis, HBIG for newborns of HBsAg-positive mothers, varicella-zoster immunoglobulin, intravenous IVIG), monoclonal antibodies (palivizumab for RSV, nirsevimab). Risks of animal sera: serum sickness (type III hypersensitivity) and anaphylaxis. Contrast with active immunity (infection or vaccination; slower, long-lasting memory)." },
      ],
      mcqs: [
        ["EASY", "Passive immunity is", ["immediate but short-lived", "slow and lifelong", "produced by vaccination", "based on memory cells"], "A", "No memory.", "Concept"],
        ["EASY", "Maternal antibodies crossing the placenta are of class", ["IgG", "IgM", "IgA", "IgE"], "A", "FcRn.", "Natural"],
        ["MEDIUM", "Anti-snake venom is an example of", ["artificial passive immunisation", "active immunisation", "natural passive immunity", "herd immunity"], "A", "Antiserum.", "Artificial"],
        ["MEDIUM", "Rabies post-exposure prophylaxis combines vaccine with", ["rabies immunoglobulin", "antibiotics", "antivirals only", "interferon"], "A", "HRIG.", "Artificial"],
        ["HARD", "A risk of using horse-derived antisera is", ["serum sickness", "immunological memory", "autoimmunity always", "transplant rejection"], "A", "Type III.", "Risks"],
        ["HARD", "Palivizumab, a monoclonal antibody, protects infants against", ["respiratory syncytial virus", "measles", "polio", "rotavirus"], "A", "RSV.", "Artificial"],
      ],
    },
    "Human bacterial, viral and fungal diseases": {
      lesson: [
        { id: "tab", type: "table", caption: "Representative diseases", headers: ["Disease", "Agent and notes"], rows: [["Tuberculosis", "Mycobacterium tuberculosis; acid-fast; airborne; BCG vaccine; DOTS; MDR/XDR-TB"], ["Cholera", "Vibrio cholerae O1/O139; rice-water stools; ORS"], ["Typhoid", "Salmonella Typhi; faecal–oral; Widal; carriers"], ["Tetanus, diphtheria, pertussis", "Clostridium tetani, Corynebacterium diphtheriae, Bordetella pertussis; DPT vaccine"], ["Leprosy", "Mycobacterium leprae; nerve damage; multidrug therapy"], ["Viral diseases", "Influenza (antigenic drift/shift), measles, polio (eradication), hepatitis B (DNA, vaccine), HIV/AIDS (retrovirus; CD4 T cells; ART), dengue (Aedes; flavivirus), COVID-19 (SARS-CoV-2), rabies"], ["Fungal diseases", "Candidiasis, dermatophytoses (ringworm: Trichophyton), aspergillosis, cryptococcosis, mucormycosis ('black fungus', COVID-19 associated in India 2021), histoplasmosis"]] },
      ],
      mcqs: [
        ["EASY", "Tuberculosis is caused by", ["Mycobacterium tuberculosis", "Vibrio cholerae", "Salmonella Typhi", "Bordetella pertussis"], "A", "Acid-fast.", "Bacterial"],
        ["EASY", "HIV primarily infects", ["CD4⁺ T cells", "red blood cells", "B cells only", "neurons only"], "A", "Retrovirus.", "Viral"],
        ["MEDIUM", "Dengue is transmitted by", ["Aedes mosquitoes", "Anopheles mosquitoes", "sandflies", "ticks"], "A", "Vector.", "Viral"],
        ["MEDIUM", "Ringworm is caused by", ["dermatophyte fungi", "helminth worms", "bacteria", "viruses"], "A", "Trichophyton.", "Fungal"],
        ["HARD", "Major antigenic changes in influenza due to reassortment are called", ["antigenic shift", "antigenic drift", "phase variation", "transformation"], "A", "Pandemics.", "Viral"],
        ["HARD", "Mucormycosis surged in India in 2021 among", ["COVID-19 patients with diabetes and steroid use", "healthy children", "travellers only", "vaccinated people only"], "A", "Black fungus.", "Fungal"],
      ],
    },
  },

  "Control of Micro-organisms: Chemotherapy/Antibiotics": {
    "General characteristics of antimicrobial drugs": {
      lesson: [
        { id: "txt", type: "text", heading: "Properties of good antimicrobials", body: "Selective toxicity (Ehrlich's 'magic bullet'): harm the microbe with minimal host toxicity, measured by the therapeutic index (toxic dose/therapeutic dose). Spectrum: narrow vs broad. Action: bactericidal (kills: β-lactams, aminoglycosides) vs bacteriostatic (inhibits growth: tetracyclines, sulphonamides). Potency measured by MIC (minimum inhibitory concentration, broth dilution, E-test) and MBC; susceptibility by Kirby–Bauer disc diffusion (zone of inhibition). Other factors: pharmacokinetics (absorption, distribution, half-life, routes), side effects (allergy, toxicity, disruption of microbiota), drug interactions, synergy and antagonism in combinations. History: Ehrlich's salvarsan (1910), Domagk's prontosil (sulphonamides, 1935), Fleming's penicillin (1928; developed by Florey and Chain), Waksman's streptomycin (1943)." },
      ],
      mcqs: [
        ["EASY", "Selective toxicity means the drug", ["harms the microbe more than the host", "harms the host more", "has no effect", "acts only on viruses"], "A", "Magic bullet.", "Properties"],
        ["EASY", "The lowest concentration preventing visible growth is the", ["MIC", "MBC", "LD₅₀", "therapeutic index"], "A", "Definition.", "Measurement"],
        ["MEDIUM", "Kirby–Bauer testing measures", ["the zone of inhibition around antibiotic discs", "MBC directly", "drug half-life", "spore counts"], "A", "Disc diffusion.", "Measurement"],
        ["MEDIUM", "Tetracyclines are generally", ["bacteriostatic", "bactericidal", "fungicidal", "virucidal"], "A", "Ribosome.", "Properties"],
        ["HARD", "A high therapeutic index indicates", ["a wide margin of safety", "high toxicity", "narrow spectrum", "low potency"], "A", "Safety.", "Properties"],
        ["HARD", "Streptomycin was discovered by the group of", ["Selman Waksman", "Paul Ehrlich", "Gerhard Domagk", "Alexander Fleming"], "A", "1943.", "History"],
      ],
    },
    "Antibiotics: classes, modes of action and resistance": {
      lesson: [
        { id: "tab", type: "table", caption: "Targets", headers: ["Target", "Antibiotics"], rows: [["Cell wall synthesis", "β-lactams (penicillins, cephalosporins, carbapenems) inhibit transpeptidases (PBPs); vancomycin binds D-Ala–D-Ala; bacitracin"], ["Protein synthesis (30S)", "Aminoglycosides (streptomycin; misreading), tetracyclines (block aminoacyl-tRNA binding)"], ["Protein synthesis (50S)", "Macrolides (erythromycin), chloramphenicol (peptidyl transferase), linezolid, clindamycin"], ["Nucleic acids", "Quinolones (DNA gyrase/topo IV), rifampicin (RNA polymerase β), metronidazole"], ["Folate synthesis", "Sulphonamides (dihydropteroate synthase), trimethoprim (dihydrofolate reductase)"], ["Membranes", "Polymyxins (colistin), daptomycin"]] },
        { id: "res", type: "text", heading: "Resistance", body: "Mechanisms: enzymatic inactivation (β-lactamases including ESBLs, carbapenemases NDM-1; aminoglycoside-modifying enzymes), target modification (PBP2a encoded by mecA in MRSA; vanA changing D-Ala–D-Ala to D-Ala–D-Lac; methylation of 23S rRNA; gyrase mutations), reduced permeability (porin loss), efflux pumps, bypass pathways. Spread by mutation and horizontal gene transfer (plasmids, integrons, transposons). Countermeasures: β-lactamase inhibitors (clavulanate), stewardship, new antibiotics, phage therapy; WHO priority pathogens (ESKAPE)." },
      ],
      mcqs: [
        ["EASY", "Penicillin inhibits", ["cell wall synthesis", "protein synthesis", "DNA gyrase", "folate synthesis"], "A", "PBPs.", "Targets"],
        ["EASY", "Rifampicin inhibits", ["RNA polymerase", "DNA gyrase", "ribosomes", "cell membranes"], "A", "β subunit.", "Targets"],
        ["MEDIUM", "Quinolones target", ["DNA gyrase and topoisomerase IV", "the 30S ribosome", "cell wall", "dihydrofolate reductase"], "A", "Ciprofloxacin.", "Targets"],
        ["MEDIUM", "Methicillin resistance in Staphylococcus aureus is due to", ["PBP2a encoded by mecA", "β-lactamase only", "efflux pumps", "porin loss"], "A", "MRSA.", "Resistance"],
        ["HARD", "Vancomycin resistance (vanA) alters the peptidoglycan precursor terminus to", ["D-Ala–D-Lac", "D-Ala–D-Ala", "L-Ala–L-Ala", "D-Glu"], "A", "Lower affinity.", "Resistance"],
        ["HARD", "Clavulanic acid is combined with amoxicillin to", ["inhibit β-lactamases", "inhibit protein synthesis", "increase absorption", "kill fungi"], "A", "Suicide inhibitor.", "Resistance"],
      ],
    },
    "Antifungal and antiviral drugs": {
      lesson: [
        { id: "af", type: "text", heading: "Antifungals", body: "Selective targets are limited because fungi are eukaryotes. Polyenes (amphotericin B, nystatin) bind ergosterol, forming membrane pores (toxic to kidneys). Azoles (fluconazole, itraconazole, voriconazole, ketoconazole) inhibit lanosterol 14α-demethylase (ergosterol synthesis). Allylamines (terbinafine) inhibit squalene epoxidase. Echinocandins (caspofungin) inhibit β-1,3-glucan synthase (cell wall). Flucytosine is converted to 5-fluorouracil (nucleic acids). Griseofulvin disrupts microtubules (dermatophytes)." },
        { id: "av", type: "text", heading: "Antivirals", body: "Target virus-specific steps: entry and fusion (maraviroc CCR5, enfuvirtide), uncoating (amantadine M2), nucleic acid synthesis — nucleoside analogues (acyclovir activated by viral thymidine kinase; zidovudine and tenofovir as reverse transcriptase inhibitors; NNRTIs like nevirapine; remdesivir; sofosbuvir for HCV NS5B), integrase inhibitors (raltegravir), protease inhibitors (ritonavir, nirmatrelvir), neuraminidase inhibitors (oseltamivir) and interferons. Combination therapy (HAART) limits resistance." },
      ],
      mcqs: [
        ["EASY", "Amphotericin B acts by binding", ["ergosterol", "peptidoglycan", "chitin", "cholesterol only"], "A", "Polyene.", "Antifungals"],
        ["EASY", "Oseltamivir (Tamiflu) inhibits influenza", ["neuraminidase", "reverse transcriptase", "protease", "integrase"], "A", "Release.", "Antivirals"],
        ["MEDIUM", "Azole antifungals inhibit", ["lanosterol 14α-demethylase", "β-1,3-glucan synthase", "squalene epoxidase", "DNA gyrase"], "A", "Ergosterol synthesis.", "Antifungals"],
        ["MEDIUM", "Acyclovir is selective for herpes-infected cells because it is activated by", ["viral thymidine kinase", "host DNA polymerase", "liver enzymes", "reverse transcriptase"], "A", "Prodrug.", "Antivirals"],
        ["HARD", "Echinocandins such as caspofungin inhibit", ["β-1,3-glucan synthesis", "ergosterol synthesis", "microtubules", "protein synthesis"], "A", "Cell wall.", "Antifungals"],
        ["HARD", "Sofosbuvir, used for hepatitis C, inhibits the", ["NS5B RNA polymerase", "protease", "neuraminidase", "integrase"], "A", "Nucleotide analogue.", "Antivirals"],
      ],
    },
  },

  "Microbial Genetics": {
    "Mutations and mutagens": {
      lesson: [
        { id: "tab", type: "table", caption: "Mutation types", headers: ["Type", "Description"], rows: [["Point mutations", "Transitions (purine↔purine) and transversions (purine↔pyrimidine)"], ["Effects on protein", "Silent, missense, nonsense (premature stop), frameshift (insertion/deletion)"], ["Spontaneous", "Tautomeric shifts, deamination, depurination, replication slippage; Luria–Delbrück fluctuation test showed mutations arise before selection"], ["Reversions and suppressors", "True reversion; intragenic and intergenic (suppressor tRNA) suppression"], ["Conditional", "Temperature-sensitive, amber mutants"]] },
        { id: "mg", type: "text", heading: "Mutagens", body: "UV light forms cyclobutane pyrimidine (thymine) dimers and 6-4 photoproducts, repaired by photolyase (photoreactivation), excision repair or error-prone SOS translesion synthesis. Chemical mutagens: base analogues (5-bromouracil, 2-aminopurine — transitions), alkylating agents (EMS, nitrosoguanidine), deaminating agents (nitrous acid: C → U, A → hypoxanthine), hydroxylamine (C:G → T:A), intercalating agents (acridine orange, ethidium bromide — frameshifts); ionising radiation causes strand breaks." },
      ],
      mcqs: [
        ["EASY", "UV light mainly causes", ["thymine dimers", "frameshifts only", "methylation", "double-strand breaks only"], "A", "Pyrimidine dimers.", "Mutagens"],
        ["EASY", "A mutation creating a premature stop codon is", ["nonsense", "missense", "silent", "frameshift"], "A", "Effect.", "Types"],
        ["MEDIUM", "Acridine orange typically causes", ["frameshift mutations", "transitions", "thymine dimers", "transversions only"], "A", "Intercalation.", "Mutagens"],
        ["MEDIUM", "The Luria–Delbrück fluctuation test showed that mutations", ["occur randomly before selection", "are induced by selection", "never occur spontaneously", "are always beneficial"], "A", "1943.", "Spontaneous"],
        ["HARD", "5-Bromouracil causes mainly", ["transitions via tautomeric shifts", "frameshifts", "deletions", "transversions"], "A", "Base analogue.", "Mutagens"],
        ["HARD", "Nitrous acid mutagenises DNA by", ["oxidative deamination of bases", "alkylation", "intercalation", "dimer formation"], "A", "C → U.", "Mutagens"],
      ],
    },
    "Mutant selection and the Ames test": {
      lesson: [
        { id: "sel", type: "text", heading: "Selecting mutants", body: "Mutants are isolated by direct (positive) selection — growth of resistant mutants on medium with antibiotic or phage — or by indirect (negative) selection for auxotrophs: replica plating (Lederberg and Lederberg 1952) transfers colonies from a complete medium master plate to minimal medium; colonies missing on minimal plates are auxotrophs. Penicillin enrichment kills growing prototrophs in minimal medium, enriching non-growing auxotrophs. Screening uses indicator media (lactose non-fermenters on MacConkey)." },
        { id: "ames", type: "text", heading: "Ames test", body: "Bruce Ames's test screens chemicals for mutagenicity (as a proxy for carcinogenicity) using histidine auxotrophs of Salmonella Typhimurium (his⁻, with additional mutations increasing permeability (rfa) and reducing repair (uvrB), plus plasmid pKM101 for error-prone repair). Bacteria plated on minimal medium with a trace of histidine and the test chemical; mutagens increase the number of his⁺ revertant colonies relative to controls. Rat liver extract (S9) is added to mimic metabolic activation of pro-mutagens (e.g. benzo[a]pyrene). Different strains detect base substitutions or frameshifts." },
      ],
      mcqs: [
        ["EASY", "The Ames test detects chemicals that are", ["mutagenic", "antibiotic", "nutritious", "radioactive only"], "A", "Screen.", "Ames"],
        ["EASY", "Replica plating was devised by", ["Joshua and Esther Lederberg", "Bruce Ames", "Luria and Delbrück", "Avery"], "A", "1952.", "Selection"],
        ["MEDIUM", "The Ames test uses Salmonella strains that are auxotrophic for", ["histidine", "tryptophan", "lysine", "leucine"], "A", "his⁻.", "Ames"],
        ["MEDIUM", "Liver S9 extract is added in the Ames test to", ["activate pro-mutagens metabolically", "kill bacteria", "supply histidine", "repair DNA"], "A", "Metabolic activation.", "Ames"],
        ["HARD", "Penicillin enrichment of auxotrophs works because penicillin kills", ["actively growing cells", "non-growing cells", "auxotrophs only", "spores"], "A", "Cell wall synthesis.", "Selection"],
        ["HARD", "The Ames strains carry uvrB mutations to", ["reduce excision repair and increase sensitivity", "increase permeability", "allow growth without histidine", "add antibiotic resistance only"], "A", "Sensitivity.", "Ames"],
      ],
    },
    "Transformation, conjugation and transduction": {
      lesson: [
        { id: "tab", type: "table", caption: "Horizontal gene transfer", headers: ["Process", "Mechanism and history"], rows: [["Transformation", "Uptake of free DNA by competent cells (Griffith 1928 with Streptococcus pneumoniae; Avery, MacLeod and McCarty 1944 showed DNA is the transforming principle); natural competence (Bacillus, Streptococcus), artificial (CaCl₂, electroporation)"], ["Conjugation", "Cell-to-cell transfer via sex pilus (Lederberg and Tatum 1946); F⁺ × F⁻ transfers F plasmid; Hfr strains (integrated F) transfer chromosomal genes in order — interrupted mating maps genes in minutes; F′ plasmids carry chromosomal genes"], ["Generalised transduction", "Phage (P1, P22) mistakenly packages random host DNA (Zinder and Lederberg 1952)"], ["Specialised transduction", "Temperate phage (λ) excises imprecisely, carrying adjacent genes (gal, bio)"]] },
        { id: "rec", type: "text", heading: "Recombination", body: "Transferred DNA is integrated by homologous recombination (RecA-mediated strand invasion, RecBCD at Chi sites, Holliday junctions resolved by RuvABC) or maintained as plasmids. Mapping by cotransduction and cotransformation frequencies." },
      ],
      mcqs: [
        ["EASY", "Uptake of naked DNA from the environment is", ["transformation", "conjugation", "transduction", "transposition"], "A", "Definition.", "Transfer"],
        ["EASY", "Transfer of DNA by bacteriophages is", ["transduction", "transformation", "conjugation", "replication"], "A", "Definition.", "Transfer"],
        ["MEDIUM", "Avery, MacLeod and McCarty showed that the transforming principle is", ["DNA", "protein", "RNA", "polysaccharide"], "A", "1944.", "History"],
        ["MEDIUM", "Hfr strains transfer chromosomal genes because the F factor is", ["integrated into the chromosome", "lost", "in the cytoplasm only", "a phage"], "A", "High frequency.", "Conjugation"],
        ["HARD", "Specialised transduction by phage λ transfers", ["genes adjacent to the attachment site such as gal and bio", "any random host genes", "only plasmids", "whole chromosomes"], "A", "Imprecise excision.", "Transduction"],
        ["HARD", "Interrupted mating experiments map genes by", ["the time of entry into recipients", "recombination frequency in meiosis", "restriction fragments", "cotransduction only"], "A", "Wollman and Jacob.", "Conjugation"],
      ],
    },
    "Plasmids and bacterial transposons": {
      lesson: [
        { id: "pl", type: "text", heading: "Plasmids", body: "Plasmids are extrachromosomal, usually circular, self-replicating DNA molecules. Types: F (fertility), R (resistance; multiple antibiotic resistance genes), Col (colicins), virulence plasmids (Ti of Agrobacterium; enterotoxin plasmids), degradative plasmids (TOL for toluene in Pseudomonas), cryptic plasmids. Properties: copy number (stringent vs relaxed control), host range, incompatibility groups (plasmids with the same replication control cannot coexist), partitioning and addiction (toxin–antitoxin) systems; conjugative vs mobilisable. Used as cloning vectors (pBR322, pUC)." },
        { id: "tn", type: "text", heading: "Transposons", body: "Transposable elements move within or between DNA molecules. Insertion sequences (IS elements: transposase gene flanked by inverted repeats; create target-site duplications), composite transposons (antibiotic resistance genes flanked by two IS elements, e.g. Tn10, Tn5), non-composite (Tn3 family; replicative transposition via cointegrates with resolvase), conjugative transposons, integrons (capture gene cassettes via integrase) and phage Mu. Effects: insertional mutagenesis, gene rearrangements, spread of resistance; used as tools (transposon mutagenesis)." },
      ],
      mcqs: [
        ["EASY", "Plasmids carrying antibiotic resistance genes are", ["R plasmids", "F plasmids", "Col plasmids", "Ti plasmids"], "A", "Resistance.", "Plasmids"],
        ["EASY", "The simplest bacterial transposable elements are", ["insertion sequences", "integrons", "plasmids", "prophages"], "A", "IS elements.", "Transposons"],
        ["MEDIUM", "Two plasmids that cannot stably coexist in a cell belong to the same", ["incompatibility group", "host range", "copy number class", "transposon family"], "A", "Replication control.", "Plasmids"],
        ["MEDIUM", "Composite transposons consist of", ["genes flanked by two IS elements", "a single IS element", "phage genomes", "rRNA operons"], "A", "Tn10, Tn5.", "Transposons"],
        ["HARD", "Integrons capture antibiotic resistance gene cassettes using", ["an integrase", "a transposase only", "RecA", "reverse transcriptase"], "A", "Site-specific.", "Transposons"],
        ["HARD", "Toxin–antitoxin systems on plasmids promote", ["plasmid maintenance by killing plasmid-free daughters", "conjugation", "antibiotic resistance", "replication initiation"], "A", "Addiction.", "Plasmids"],
      ],
    },
    "The E. coli genome": {
      lesson: [
        { id: "txt", type: "text", heading: "Model bacterial genome", body: "Escherichia coli K-12 MG1655 has a single circular chromosome of ~4.6 Mb (sequenced 1997, Blattner) encoding ~4,300 genes; gene density is high (~88% coding), with few non-coding regions, genes organised in operons, and both strands used. Replication begins at oriC (DnaA) and proceeds bidirectionally to the terminus region (ter sites, Tus protein); replication takes ~40 min, yet under fast growth E. coli divides every ~20 min by initiating new rounds before the previous ones finish (multifork replication, Cooper–Helmstetter model). The nucleoid is compacted by supercoiling (gyrase, topoisomerase I) and nucleoid-associated proteins (HU, H-NS, IHF, Fis). Genome comparisons reveal a core genome and accessory genes from horizontal transfer (pathogenicity islands in O157:H7)." },
      ],
      mcqs: [
        ["EASY", "The E. coli K-12 chromosome is about", ["4.6 Mb", "46 Mb", "0.46 Mb", "3 Gb"], "A", "Size.", "Genome"],
        ["EASY", "Bacterial chromosome replication begins at", ["oriC", "ter", "lacZ", "attλ"], "A", "Origin.", "Replication"],
        ["MEDIUM", "E. coli can divide faster than it replicates its chromosome by", ["initiating new rounds before completing previous ones", "skipping replication", "having many chromosomes always", "using plasmids"], "A", "Multifork.", "Replication"],
        ["MEDIUM", "Negative supercoiling of the E. coli chromosome is introduced by", ["DNA gyrase", "DNA ligase", "RecA", "helicase only"], "A", "Topoisomerase II.", "Nucleoid"],
        ["HARD", "Replication termination in E. coli involves", ["Tus binding to ter sites", "DnaA at oriC", "RNA primers", "telomerase"], "A", "Fork trap.", "Replication"],
        ["HARD", "Pathogenic E. coli O157:H7 differs from K-12 largely by", ["horizontally acquired islands with virulence genes", "a linear chromosome", "lack of operons", "eukaryotic introns"], "A", "Accessory genome.", "Genome"],
      ],
    },
    "Phage λ life cycle": {
      lesson: [
        { id: "txt", type: "text", heading: "Lysis versus lysogeny", body: "Bacteriophage λ is a temperate dsDNA phage of E. coli (48.5 kb, cos ends circularise after injection). In the lytic cycle, early (N antitermination), delayed early and late genes (Q antitermination) are expressed, the phage replicates (theta then rolling circle), assembles and lyses the host (holin, endolysin). In lysogeny, the CI repressor binds operators OR and OL, blocking lytic genes, and integrase (int) inserts λ into attB (between gal and bio) by site-specific recombination, forming a prophage. The decision depends on CII stability (degraded by FtsH protease; stabilised when nutrients are poor and at high multiplicity of infection) which activates cI (PRE) and int. Cro represses cI; competition of CI and Cro at OR1–OR3 forms the genetic switch. Induction: DNA damage activates RecA, which promotes CI autocleavage, leading to excision (int + xis) and lysis. Lysogens are immune to superinfection." },
      ],
      mcqs: [
        ["EASY", "Phage λ is a", ["temperate phage", "strictly lytic phage", "RNA phage", "filamentous phage"], "A", "Lysogeny.", "Basics"],
        ["EASY", "The integrated λ genome is called a", ["prophage", "plasmid", "transposon", "virion"], "A", "Lysogen.", "Lysogeny"],
        ["MEDIUM", "The λ repressor that maintains lysogeny is", ["CI", "Cro", "CII", "N"], "A", "cI gene.", "Regulation"],
        ["MEDIUM", "Induction of a λ lysogen by UV involves", ["RecA-stimulated CI autocleavage", "Cro degradation", "integrase activation only", "CII stabilisation"], "A", "SOS.", "Induction"],
        ["HARD", "Lysogeny is favoured by stabilisation of", ["CII", "Cro", "Q", "N"], "A", "Decision.", "Regulation"],
        ["HARD", "Excision of the λ prophage requires", ["integrase and excisionase (Xis)", "Cro alone", "RecA alone", "CI"], "A", "Site-specific.", "Induction"],
      ],
    },
    "Mutation, recombination and reassortment in viruses": {
      lesson: [
        { id: "txt", type: "text", heading: "Viral genetic change", body: "RNA viruses mutate rapidly (~10⁻³–10⁻⁵ per nucleotide per replication) because RNA-dependent RNA polymerases lack proofreading (coronaviruses partly correct errors with an exonuclease, nsp14), forming quasispecies and enabling rapid adaptation, immune escape and drug resistance (HIV reverse transcriptase). DNA viruses mutate more slowly. Recombination occurs when two related viruses co-infect a cell: template switching by the polymerase in RNA viruses (coronaviruses, polio vaccine-derived strains) or homologous recombination in DNA viruses. Reassortment occurs in segmented viruses (influenza: 8 segments; rotavirus) when segments mix during co-infection — the basis of influenza antigenic shift and pandemics (1957, 1968, 2009 H1N1); gradual point mutations in HA and NA cause antigenic drift and seasonal vaccine updates." },
      ],
      mcqs: [
        ["EASY", "Influenza antigenic shift results from", ["reassortment of genome segments", "point mutations only", "recombination of DNA", "integration into host DNA"], "A", "Segmented.", "Reassortment"],
        ["EASY", "RNA viruses mutate rapidly mainly because their polymerases", ["lack proofreading", "are too fast only", "use DNA templates", "are host enzymes"], "A", "Error-prone.", "Mutation"],
        ["MEDIUM", "Gradual mutations in influenza haemagglutinin cause", ["antigenic drift", "antigenic shift", "reassortment", "latency"], "A", "Seasonal.", "Mutation"],
        ["MEDIUM", "The influenza A genome has how many RNA segments?", ["8", "1", "4", "11"], "A", "Segmented.", "Reassortment"],
        ["HARD", "Coronaviruses have unusually low mutation rates for RNA viruses because of", ["a proofreading exonuclease (nsp14)", "DNA genomes", "segmented genomes", "host repair"], "A", "ExoN.", "Mutation"],
        ["HARD", "A population of related viral variants within a host is called a", ["quasispecies", "serotype", "clade", "reassortant"], "A", "Eigen.", "Mutation"],
      ],
    },
    "Microbial genomics": {
      lesson: [
        { id: "txt", type: "text", heading: "Genomes of microbes", body: "The first free-living organism sequenced was Haemophilus influenzae (1995, whole-genome shotgun; TIGR). Microbial genome sizes range from ~0.16 Mb (Carsonella) to >13 Mb (Sorangium); obligate intracellular pathogens and symbionts undergo genome reduction. Genome analysis: assembly, annotation (ORF prediction, homology), comparative genomics, pan-genome (core + accessory genes; open vs closed), pathogenicity and genomic islands (atypical GC content, tRNA-adjacent), CRISPR arrays. Functional genomics: transcriptomics (RNA-seq), proteomics, Tn-seq for essential genes. Applications: outbreak tracking by whole-genome sequencing, antimicrobial resistance prediction, minimal genomes (JCVI-syn3.0 with 473 genes)." },
      ],
      mcqs: [
        ["EASY", "The first free-living organism to have its genome sequenced was", ["Haemophilus influenzae", "E. coli", "Saccharomyces cerevisiae", "Mycoplasma genitalium"], "A", "1995.", "History"],
        ["EASY", "The set of genes shared by all strains of a species is the", ["core genome", "accessory genome", "pan-genome", "plasmidome"], "A", "Definition.", "Pan-genome"],
        ["MEDIUM", "Genome reduction is typical of", ["obligate intracellular bacteria", "free-living soil bacteria", "archaea only", "fungi"], "A", "Gene loss.", "Genome size"],
        ["MEDIUM", "Genomic islands are often recognised by", ["atypical GC content", "identical GC content", "absence of genes", "being rRNA"], "A", "HGT.", "Analysis"],
        ["HARD", "Tn-seq is used to identify", ["genes essential for fitness", "RNA structure", "protein mass", "metabolites"], "A", "Transposon mutagenesis.", "Functional genomics"],
        ["HARD", "The synthetic minimal cell JCVI-syn3.0 has about", ["473 genes", "4,300 genes", "50 genes", "1,500 genes"], "A", "2016.", "Applications"],
      ],
    },
    "Cell cycle in yeast": {
      lesson: [
        { id: "txt", type: "text", heading: "Lower eukaryotic cell cycles", body: "Yeasts are models of the eukaryotic cell cycle (G1, S, G2, M). Saccharomyces cerevisiae divides by budding; its key G1 checkpoint is START (cell size and nutrients) controlled by Cdc28 (CDK1) with G1 cyclins (Cln1–3); Hartwell identified cdc mutants. Schizosaccharomyces pombe divides by fission, with control mainly at G2/M via Cdc2–Cdc13, activated by Cdc25 phosphatase and inhibited by Wee1 kinase (Nurse). Cyclin oscillations, ubiquitin-mediated cyclin degradation by the APC/C and SCF, checkpoints (DNA damage, spindle assembly), closed mitosis (nuclear envelope remains intact). Hartwell, Nurse and Hunt received the 2001 Nobel Prize. Sexual cycles: mating types (a/α in budding yeast; MAT switching by HO endonuclease), meiosis and sporulation (asci)." },
      ],
      mcqs: [
        ["EASY", "Saccharomyces cerevisiae divides by", ["budding", "binary fission", "fragmentation", "spores only"], "A", "Budding yeast.", "Division"],
        ["EASY", "The key cyclin-dependent kinase in budding yeast is", ["Cdc28", "RecA", "DnaA", "FtsZ"], "A", "CDK1.", "Regulation"],
        ["MEDIUM", "In fission yeast, the main control point is at", ["G2/M", "G1/S only", "S phase", "cytokinesis"], "A", "Nurse.", "Regulation"],
        ["MEDIUM", "Wee1 kinase", ["inhibits Cdc2 by phosphorylation", "activates Cdc2", "degrades cyclins", "replicates DNA"], "A", "Size control.", "Regulation"],
        ["HARD", "The 2001 Nobel Prize for cell cycle regulators went to", ["Hartwell, Nurse and Hunt", "Watson, Crick and Wilkins", "Jacob, Monod and Lwoff", "Doudna and Charpentier"], "A", "Cyclins and CDKs.", "History"],
        ["HARD", "Mating-type switching in S. cerevisiae is initiated by", ["HO endonuclease", "Cdc25", "Wee1", "APC/C"], "A", "MAT locus.", "Sexual cycle"],
      ],
    },
  },

  "Microbial Ecology": {
    "Microbial interactions": {
      lesson: [
        { id: "tab", type: "table", caption: "Interactions", headers: ["Interaction", "Example"], rows: [["Mutualism", "Lichens (fungus + alga/cyanobacterium), rumen microbes and cattle, Rhizobium–legume, mycorrhiza, Wolbachia in some insects"], ["Syntrophy", "Cooperative degradation where one partner removes the other's product (H₂ transfer between fermenters and methanogens)"], ["Commensalism", "One benefits, other unaffected (skin microbiota)"], ["Competition", "For nutrients and space; Gause's principle"], ["Amensalism (antagonism)", "Antibiotic production by Streptomyces"], ["Parasitism and predation", "Bdellovibrio preys on Gram-negative bacteria; phages; protozoan grazing"], ["Cooperation/cheating", "Public goods such as siderophores"]] },
      ],
      mcqs: [
        ["EASY", "Lichens are an example of", ["mutualism", "parasitism", "amensalism", "competition"], "A", "Partnership.", "Interactions"],
        ["EASY", "Antibiotic production inhibiting other microbes is", ["amensalism (antagonism)", "mutualism", "commensalism", "syntrophy"], "A", "Interaction.", "Interactions"],
        ["MEDIUM", "Interspecies hydrogen transfer between fermenters and methanogens is", ["syntrophy", "parasitism", "competition", "predation"], "A", "Cooperation.", "Interactions"],
        ["MEDIUM", "Bdellovibrio is a bacterial", ["predator of other bacteria", "symbiont of plants", "methanogen", "nitrogen fixer"], "A", "Predation.", "Interactions"],
        ["HARD", "Rumen microbes benefit cattle mainly by", ["fermenting cellulose into volatile fatty acids", "producing oxygen", "fixing carbon by photosynthesis", "digesting fat only"], "A", "Mutualism.", "Interactions"],
        ["HARD", "Cells benefiting from siderophores without producing them are", ["cheaters", "mutualists", "predators", "syntrophs"], "A", "Public goods.", "Interactions"],
      ],
    },
    "Microbial carbon, nitrogen and sulphur cycles": {
      lesson: [
        { id: "c", type: "text", heading: "Carbon", body: "Primary producers fix CO₂ (photosynthesis, chemolithoautotrophy); decomposers mineralise organic matter (cellulose by fungi and Cellulomonas; lignin mainly by white-rot fungi) to CO₂ aerobically or to CH₄ anaerobically (methanogenesis); methanotrophs (Methylococcus) oxidise methane. Humus formation stores carbon." },
        { id: "n", type: "text", heading: "Nitrogen", body: "N₂ fixation (nitrogenase: Rhizobium, Azotobacter, Clostridium, cyanobacteria) → ammonification (decomposition) → nitrification (Nitrosomonas/ammonia-oxidising archaea: NH₃ → NO₂⁻; Nitrobacter/Nitrospira: NO₂⁻ → NO₃⁻; comammox) → assimilation → denitrification (NO₃⁻ → N₂, N₂O greenhouse gas) and anammox (NH₄⁺ + NO₂⁻ → N₂)." },
        { id: "s", type: "text", heading: "Sulphur", body: "Assimilatory and dissimilatory sulphate reduction (Desulfovibrio → H₂S), sulphide and sulphur oxidation (Thiobacillus, Beggiatoa, green and purple sulphur bacteria), desulphuration of organic S. Acid mine drainage results from oxidation of pyrite by Acidithiobacillus." },
      ],
      mcqs: [
        ["EASY", "Conversion of ammonia to nitrate is", ["nitrification", "denitrification", "ammonification", "nitrogen fixation"], "A", "Oxidation.", "Nitrogen"],
        ["EASY", "Methane is produced by", ["methanogenic archaea", "methanotrophs", "cyanobacteria", "Nitrobacter"], "A", "Methanogenesis.", "Carbon"],
        ["MEDIUM", "Lignin is degraded mainly by", ["white-rot fungi", "lactic acid bacteria", "methanogens", "cyanobacteria"], "A", "Peroxidases.", "Carbon"],
        ["MEDIUM", "Nitrobacter oxidises", ["nitrite to nitrate", "ammonia to nitrite", "nitrate to N₂", "N₂ to ammonia"], "A", "Step 2.", "Nitrogen"],
        ["HARD", "Acid mine drainage is caused by microbial oxidation of", ["pyrite (iron sulphide)", "methane", "nitrate", "cellulose"], "A", "Acidithiobacillus.", "Sulphur"],
        ["HARD", "A greenhouse gas released during incomplete denitrification is", ["nitrous oxide", "ammonia", "nitrate", "dinitrogen"], "A", "N₂O.", "Nitrogen"],
      ],
    },
    "Rhizosphere microbes and symbiotic nitrogen fixation": {
      lesson: [
        { id: "txt", type: "text", heading: "Rhizosphere", body: "The rhizosphere (Hiltner 1904) is the soil zone influenced by roots, enriched by root exudates (rhizosphere effect, R:S ratio). It hosts plant growth-promoting rhizobacteria (PGPR: Pseudomonas, Bacillus, Azospirillum) acting by nitrogen fixation, phosphate solubilisation, siderophores, phytohormones (IAA), ACC deaminase (lowering stress ethylene) and biocontrol; mycorrhizal fungi; and pathogens. Biofertilisers: Rhizobium, Azotobacter, Azospirillum, phosphate-solubilising bacteria, Anabaena/Azolla, VAM." },
        { id: "snf", type: "text", heading: "Symbiotic nitrogen fixation", body: "Legume–rhizobium nodules (Rhizobium, Bradyrhizobium, Sinorhizobium): flavonoid–Nod factor signalling, infection thread, nodule organogenesis; bacteroids fix N₂ using nitrogenase (Fe protein and MoFe protein), protected from O₂ by leghaemoglobin and an oxygen diffusion barrier. Determinate (soybean) vs indeterminate (pea, alfalfa) nodules. Actinorhizal symbiosis: Frankia with Casuarina, Alnus. Cyanobacterial symbioses: Azolla–Anabaena, cycad coralloid roots, Gunnera. Associative fixers: Azospirillum, Gluconacetobacter in sugarcane." },
      ],
      mcqs: [
        ["EASY", "The rhizosphere was first described by", ["Lorenz Hiltner", "Winogradsky", "Beijerinck", "Pasteur"], "A", "1904.", "Rhizosphere"],
        ["EASY", "Frankia forms nitrogen-fixing nodules on", ["Casuarina and Alnus", "soybean", "rice", "wheat"], "A", "Actinorhizal.", "Symbioses"],
        ["MEDIUM", "PGPR lower stress ethylene in plants using", ["ACC deaminase", "nitrogenase", "IAA oxidase", "chitinase"], "A", "Ethylene precursor.", "PGPR"],
        ["MEDIUM", "Soybean nodules are", ["determinate", "indeterminate", "actinorhizal", "stem nodules"], "A", "Nodule type.", "Nodules"],
        ["HARD", "Nitrogenase consists of the Fe protein and the", ["MoFe protein", "haem protein", "Cu protein", "Zn protein"], "A", "Two components.", "Nitrogen fixation"],
        ["HARD", "An associative nitrogen fixer in sugarcane is", ["Gluconacetobacter diazotrophicus", "Rhizobium leguminosarum", "Frankia", "Nitrosomonas"], "A", "Endophyte.", "Symbioses"],
      ],
    },
    Bioremediation: {
      lesson: [
        { id: "txt", type: "text", heading: "Cleaning up with microbes", body: "Bioremediation uses microbes (or plants: phytoremediation) to degrade or immobilise pollutants. In situ approaches: biostimulation (adding nutrients, oxygen, electron acceptors to stimulate native degraders — Exxon Valdez oil spill fertilisation), bioaugmentation (adding specialised strains), bioventing, biosparging, natural attenuation. Ex situ: landfarming, composting, biopiles, bioreactors. Pollutants: petroleum hydrocarbons (alkane monooxygenases, Pseudomonas, Alcanivorax), chlorinated solvents (Dehalococcoides reductive dechlorination), pesticides, PAHs, explosives (TNT), heavy metals (biosorption, reduction of Cr⁶⁺ → Cr³⁺ and U⁶⁺ → U⁴⁺ by Geobacter), plastics (Ideonella sakaiensis PETase). Ananda Chakrabarty's oil-eating Pseudomonas (with plasmids) was the subject of the first patent on a living organism (Diamond v. Chakrabarty, 1980). Limits: bioavailability, toxicity, incomplete degradation." },
      ],
      mcqs: [
        ["EASY", "Adding nutrients to stimulate native degraders is", ["biostimulation", "bioaugmentation", "biosorption", "natural attenuation"], "A", "Definition.", "Approaches"],
        ["EASY", "Using plants to remove pollutants is", ["phytoremediation", "bioventing", "landfarming", "bioleaching"], "A", "Plants.", "Approaches"],
        ["MEDIUM", "The first patent on a genetically engineered microorganism concerned an oil-degrading", ["Pseudomonas", "E. coli", "Bacillus", "Streptomyces"], "A", "Chakrabarty.", "History"],
        ["MEDIUM", "Reductive dechlorination of chlorinated solvents is performed by", ["Dehalococcoides", "Nitrosomonas", "Lactobacillus", "Saccharomyces"], "A", "Organohalide respiration.", "Pollutants"],
        ["HARD", "Ideonella sakaiensis is notable for degrading", ["PET plastic", "lignin", "TNT", "mercury"], "A", "PETase.", "Pollutants"],
        ["HARD", "Geobacter can immobilise uranium by reducing", ["soluble U(VI) to insoluble U(IV)", "U(IV) to U(VI)", "uranium to lead", "nothing"], "A", "Metal reduction.", "Pollutants"],
      ],
    },
    "Uncultivable microorganisms": {
      lesson: [
        { id: "txt", type: "text", heading: "The great plate count anomaly", body: "Direct microscopic counts of environmental samples exceed plate counts by 100–1000-fold: typically < 1% of microbes form colonies on standard media (great plate count anomaly, Staley and Konopka). Reasons: unknown nutritional requirements, dependence on other organisms (syntrophy, signals), slow growth, oligotrophy, dormancy or viable-but-non-culturable states. Culture-independent methods reveal 'microbial dark matter': 16S rRNA amplicon sequencing, FISH, metagenomics, single-cell genomics, candidate phyla radiation (CPR) bacteria and DPANN archaea with tiny genomes, Asgard archaea related to eukaryotes. New cultivation strategies: diffusion chambers and the iChip (yielding teixobactin), co-culture, dilution-to-extinction (SAR11 Pelagibacter), long incubation, low-nutrient media." },
      ],
      mcqs: [
        ["EASY", "The great plate count anomaly refers to", ["far fewer colonies than cells seen microscopically", "too many colonies", "colour of colonies", "fungal contamination"], "A", "< 1% culturable.", "Anomaly"],
        ["EASY", "Uncultured microbes are studied mainly by", ["culture-independent DNA methods", "plate counts only", "Gram staining only", "Koch's postulates"], "A", "Metagenomics.", "Methods"],
        ["MEDIUM", "The iChip cultivation device led to discovery of the antibiotic", ["teixobactin", "penicillin", "streptomycin", "vancomycin"], "A", "2015.", "Cultivation"],
        ["MEDIUM", "SAR11 (Pelagibacter) was cultured by", ["dilution-to-extinction in low-nutrient media", "rich agar plates", "anaerobic jars only", "animal inoculation"], "A", "Oligotroph.", "Cultivation"],
        ["HARD", "Asgard archaea are significant because they", ["are closest prokaryotic relatives of eukaryotes", "cause disease", "fix nitrogen", "are photosynthetic"], "A", "Eukaryogenesis.", "Dark matter"],
        ["HARD", "Cells alive but not forming colonies on media are in the", ["viable but non-culturable state", "lag phase", "log phase", "spore state only"], "A", "VBNC.", "Anomaly"],
      ],
    },
  },
};
