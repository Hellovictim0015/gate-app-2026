// General Aptitude is common to every GATE paper (15 marks); every course starts with these topics.
export const GA_TOPICS: { group: string; topics: string[] }[] = [
  {
    group: "Verbal Aptitude",
    topics: ["Grammar & sentence completion", "Vocabulary: words, idioms, phrases", "Reading comprehension", "Narrative sequencing"],
  },
  {
    group: "Quantitative Aptitude",
    topics: [
      "Data interpretation: graphs & tables",
      "Ratios & percentages",
      "Powers, exponents & logarithms",
      "Permutations & combinations",
      "Series",
      "Mensuration & geometry",
      "Statistics & probability",
    ],
  },
  { group: "Analytical Aptitude", topics: ["Deduction & induction", "Analogy", "Numerical relations & reasoning"] },
  {
    group: "Spatial Aptitude",
    topics: ["Transformations: rotate, mirror, scale", "Assembling & grouping shapes", "Paper folding, cutting & patterns"],
  },
];
