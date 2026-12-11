export interface PdfBookResource {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  category: 'Vocabulary' | 'Grammar Reference' | 'Grammar & Composition' | 'Custom PDF';
  fileSize: string;
  url: string;
  examRelevance: string;
  description: string;
  quickJumps: { label: string; page: number }[];
  isBuiltIn: boolean;
}

export const BUILTIN_PDF_LIBRARY: PdfBookResource[] = [
  {
    id: 'pdf-oxford-3000',
    title: 'The Oxford 3000 Wordlist',
    subtitle: 'Core High-Frequency English Vocabulary Guide',
    author: 'Oxford University Press',
    category: 'Vocabulary',
    fileSize: '364 KB',
    url: '/assets/aistudio/The_Oxford_3000_61a2201c.pdf',
    examRelevance: 'CDS, AFCAT & NDA Synonyms, Antonyms & Cloze Fillers',
    description:
      'Essential 3,000-word core English reference curated by Oxford ELT experts—ideal for daily vocabulary drills, parts-of-speech identification, and elimination in CDS/AFCAT objective sets.',
    quickJumps: [
      { label: 'Wordlist Start (A–C)', page: 1 },
      { label: 'Core Verbs & Nouns (D–H)', page: 3 },
      { label: 'Academic Terms (I–P)', page: 6 },
      { label: 'Final Segment (Q–Z)', page: 10 },
    ],
    isBuiltIn: true,
  },
  {
    id: 'pdf-oxford-guide-grammar',
    title: 'Oxford Guide to English Grammar',
    subtitle: 'Comprehensive Reference on Structure, Tenses & Usage',
    author: 'John Eastwood · Oxford University Press',
    category: 'Grammar Reference',
    fileSize: '5.7 MB',
    url: '/assets/aistudio/Oxford-Guide-to-English-Grammar_6a2080f6.pdf',
    examRelevance: 'CDS Parts of Speech, Conditionals, Prepositions & Error Spotting',
    description:
      'Detailed 40-chapter reference covering clause structure, finite/non-finite verbs, modal auxiliaries, passive voice, prepositions, conditionals, relative clauses, irregular forms, and British-Indian exam grammar.',
    quickJumps: [
      { label: 'Contents', page: 3 },
      { label: 'Verbs & Tenses', page: 82 },
      { label: 'Modal Verbs & Passive', page: 120 },
      { label: 'Nouns & Agreement', page: 182 },
      { label: 'Prepositions & Phrasal Verbs', page: 293 },
      { label: 'Conditionals & Relative Clauses', page: 340 },
      { label: 'Glossary & Index', page: 404 },
    ],
    isBuiltIn: true,
  },
  {
    id: 'pdf-wren-and-martin',
    title: 'High School English Grammar & Composition',
    subtitle: 'Wren & Martin Complete Edition',
    author: 'P.C. Wren & H. Martin',
    category: 'Grammar & Composition',
    fileSize: '2.9 MB',
    url: '/assets/aistudio/the-languagelab-library-high-school-english-grammar-and-composition-wren-and-martin-ZmlD_cd5f3774.pdf',
    examRelevance: 'CDS, NDA & AFCAT Subject-Verb Agreement, Idioms & Sentence Transformation',
    description:
      'The foundational grammar & composition text for UPSC CDS and NDA—featuring Subject-Verb Agreement rules, Transformation of Sentences (Simple/Complex/Compound), Direct-Indirect Speech, and classic idioms.',
    quickJumps: [
      { label: 'Table of Contents', page: 5 },
      { label: 'Parts of Speech & Nouns', page: 15 },
      { label: 'Agreement of Verb with Subject', page: 108 },
      { label: 'Transformation of Sentences', page: 195 },
    ],
    isBuiltIn: true,
  },
];

export interface GrammarBookReference {
  bookId: 'pdf-oxford-guide-grammar' | 'pdf-wren-and-martin' | 'pdf-oxford-3000';
  bookTitle: string;
  chapterLabel: string;
  page: number;
}

export const GRAMMAR_BOOK_REFERENCES: Record<string, GrammarBookReference[]> = {
  tenses: [
    {
      bookId: 'pdf-oxford-guide-grammar',
      bookTitle: 'Oxford Guide to English Grammar',
      chapterLabel: 'Ch 9–10: Tenses & The Future',
      page: 89,
    },
    {
      bookId: 'pdf-wren-and-martin',
      bookTitle: 'Wren & Martin',
      chapterLabel: 'Uses of Tenses & Sequence',
      page: 78,
    },
  ],
  prepositions: [
    {
      bookId: 'pdf-oxford-guide-grammar',
      bookTitle: 'Oxford Guide to English Grammar',
      chapterLabel: 'Ch 27–28: Prepositions & Phrasal Usage',
      page: 293,
    },
    {
      bookId: 'pdf-wren-and-martin',
      bookTitle: 'Wren & Martin',
      chapterLabel: 'Prepositions & Words Followed by Prepositions',
      page: 118,
    },
  ],
  'singular-plural': [
    {
      bookId: 'pdf-wren-and-martin',
      bookTitle: 'Wren & Martin',
      chapterLabel: 'The Noun: Number (Singular & Plural)',
      page: 15,
    },
    {
      bookId: 'pdf-oxford-guide-grammar',
      bookTitle: 'Oxford Guide to English Grammar',
      chapterLabel: 'Ch 38: Irregular Noun Plurals',
      page: 387,
    },
  ],
  pronouns: [
    {
      bookId: 'pdf-wren-and-martin',
      bookTitle: 'Wren & Martin',
      chapterLabel: 'Personal, Relative & Reflexive Pronouns',
      page: 38,
    },
    {
      bookId: 'pdf-oxford-guide-grammar',
      bookTitle: 'Oxford Guide to English Grammar',
      chapterLabel: 'Ch 22: Pronouns & Substitution',
      page: 240,
    },
  ],
  'has-have-had': [
    {
      bookId: 'pdf-oxford-guide-grammar',
      bookTitle: 'Oxford Guide to English Grammar',
      chapterLabel: 'Ch 11: Be, Have and Do',
      page: 111,
    },
    {
      bookId: 'pdf-wren-and-martin',
      bookTitle: 'Wren & Martin',
      chapterLabel: 'Auxiliary Verbs & Perfect Tenses',
      page: 82,
    },
  ],
  'be-verbs': [
    {
      bookId: 'pdf-oxford-guide-grammar',
      bookTitle: 'Oxford Guide to English Grammar',
      chapterLabel: 'Ch 8 & 11: Verb Phrase & Linking Verbs',
      page: 82,
    },
    {
      bookId: 'pdf-wren-and-martin',
      bookTitle: 'Wren & Martin',
      chapterLabel: 'Verbs of Incomplete Predication',
      page: 65,
    },
  ],
  sva: [
    {
      bookId: 'pdf-wren-and-martin',
      bookTitle: 'Wren & Martin',
      chapterLabel: 'Agreement of the Verb with Subject (Proximity Rule)',
      page: 108,
    },
    {
      bookId: 'pdf-oxford-guide-grammar',
      bookTitle: 'Oxford Guide to English Grammar',
      chapterLabel: 'Ch 18: Agreement (Proximity & Group Nouns)',
      page: 198,
    },
  ],
  parallelism: [
    {
      bookId: 'pdf-wren-and-martin',
      bookTitle: 'Wren & Martin',
      chapterLabel: 'Conjunctions, Correlatives & Synthesis',
      page: 135,
    },
    {
      bookId: 'pdf-oxford-guide-grammar',
      bookTitle: 'Oxford Guide to English Grammar',
      chapterLabel: 'Ch 30: And, or, but, so & Correlatives',
      page: 330,
    },
  ],
  'confusing-words': [
    {
      bookId: 'pdf-oxford-3000',
      bookTitle: 'The Oxford 3000 Wordlist',
      chapterLabel: 'Core A1–B2 Word Reference',
      page: 1,
    },
    {
      bookId: 'pdf-oxford-guide-grammar',
      bookTitle: 'Oxford Guide to English Grammar',
      chapterLabel: 'Ch 36 & 39: Word-Building & Irregular Verbs',
      page: 374,
    },
    {
      bookId: 'pdf-wren-and-martin',
      bookTitle: 'Wren & Martin',
      chapterLabel: 'Words Often Confused & Vocabulary',
      page: 195,
    },
  ],
};
