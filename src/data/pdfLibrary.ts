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
      'Detailed systematic reference covering clause structure, finite/non-finite verbs, modal auxiliaries, prepositions, relative clauses, and standard British-Indian exam grammar conventions.',
    quickJumps: [
      { label: 'Contents & Index', page: 3 },
      { label: 'Verbs & Tenses', page: 75 },
      { label: 'Conditionals & Modals', page: 113 },
      { label: 'Prepositions & Phrasal Usage', page: 283 },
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
