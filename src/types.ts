export type ExamName = 'CDS' | 'AFCAT' | 'NDA';
export type DifficultyLevel = 'Basic' | 'Moderate' | 'Exam-Level' | 'Advanced';
export type SourceType = 'Verified PYQ' | 'PYQ-Based Practice';

export type NavSectionId =
  | 'home'
  | 'daily-update'
  | 'cds'
  | 'afcat'
  | 'nda'
  | 'grammar'
  | 'error-spotting'
  | 'vocabulary'
  | 'ows'
  | 'idioms'
  | 'phrasal-verbs'
  | 'comprehension'
  | 'editorial'
  | 'current-affairs'
  | 'pyq-db'
  | 'pdf-library'
  | 'mock-test'
  | 'analytics'
  | 'revision'
  | 'admin';

export interface PYQItem {
  id: string;
  exam: ExamName;
  year: 2024 | 2025 | 2026;
  paperShift: string;
  subject: 'English' | 'General Knowledge' | 'Defence & Current Affairs';
  topic: string;
  difficulty: DifficultyLevel;
  sourceType: SourceType;
  repeatCount: number;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  hindiNote: string;
  conceptTag: string;
}

export interface PracticeMCQ {
  id: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  hindiNote: string;
  difficulty: DifficultyLevel;
  sourceType: SourceType;
  examHint?: string;
}

export interface GrammarTopic {
  id: string;
  title: string;
  hindiTitle: string;
  frequencyRank: string;
  easyExplanation: string;
  hindiExplanation: string;
  rulesAndFormulas: { rule: string; formula: string; note: string }[];
  examples: { correct: string; incorrect?: string; note: string }[];
  commonMistakes: { mistake: string; correction: string; why: string }[];
  pyqRefs: { exam: ExamName; year: number; prompt: string; answer: string; explanation: string }[];
  practiceQuestions: PracticeMCQ[];
}

export interface SentenceTransformLesson {
  id: string;
  pattern: string;
  hindiLabel: string;
  rule: string;
  examples: { complex: string; simple: string; explanation: string }[];
  exercises: PracticeMCQ[];
}

export interface ErrorSpottingQuestion {
  id: string;
  category:
    | 'Tense Errors'
    | 'Preposition Errors'
    | 'Pronoun Errors'
    | 'Gerund Errors'
    | 'Article Errors'
    | 'Subject-Verb Agreement'
    | 'Parallelism';
  exam: ExamName;
  sourceType: SourceType;
  difficulty: DifficultyLevel;
  segments: [string, string, string, string]; // (a), (b), (c), (d) No error
  errorSegmentIndex: number; // 0, 1, 2, or 3 (No error)
  whyWrong: string;
  correctedSentence: string;
  hindiNote: string;
}

export interface PhrasalVerbItem {
  id: string;
  verb: string;
  meaningEn: string;
  meaningHi: string;
  synonyms: string[];
  example: string;
  pyqExam?: string;
  isCore?: boolean;
  quiz: PracticeMCQ;
}

export interface VocabEntry {
  id: string;
  word: string;
  meaningEn: string;
  meaningHi: string;
  synonym: string;
  antonym: string;
  example: string;
  rootExplanation: string;
  group:
    | '-phobia'
    | '-cracy'
    | '-cide'
    | '-phile'
    | 'Prefixes & Suffixes'
    | 'Classical Roots'
    | 'Confusing Pairs'
    | 'Editorial High-Frequency'
    | 'PYQ Repeated';
  isRepeatedPyq: boolean;
}

export interface OneWordItem {
  id: string;
  word: string;
  meaningEn: string;
  meaningHi: string;
  example: string;
  relatedGroup: string;
  root: string;
  pyqExam?: string;
  isRepeatedPyq: boolean;
}

export interface IdiomItem {
  id: string;
  idiom: string;
  meaningEn: string;
  meaningHi: string;
  example: string;
  similarExpressions: string;
  memoryTrick?: string;
  category: string;
  pyqExam?: string;
  isRepeatedPyq: boolean;
}

export interface ReadingPassage {
  id: string;
  title: string;
  level: 'CDS' | 'AFCAT' | 'NDA' | 'Editorial';
  sourceLabel: string;
  passage: string;
  centralIdea: string;
  authorViewpoint: string;
  connectivityNotes: string[];
  difficultVocab: { word: string; meaningEn: string; meaningHi: string }[];
  questions: {
    id: string;
    type: 'Inference' | 'Central Idea' | 'Synonym' | 'Antonym' | 'Tone';
    prompt: string;
    options: [string, string, string, string];
    correctIndex: number;
    explanation: string;
  }[];
}

export interface EditorialDossier {
  id: string;
  title: string;
  source: 'The Hindu' | 'The Indian Express';
  dateLabel: string;
  topicTag: string;
  centralIdea: string;
  authorViewpoint: string;
  summaryBrief: string;
  vocabulary: {
    word: string;
    englishMeaning: string;
    hindiMeaning: string;
    synonym: string;
    antonym: string;
    usage: string;
  }[];
  phrases: { phrase: string; meaning: string; hindiMeaning: string }[];
  grammarExamples: { rule: string; sentence: string; breakdown: string }[];
  mcqs: {
    prompt: string;
    options: [string, string, string, string];
    correctIndex: number;
    explanation: string;
  }[];
}

export interface CurrentAffairItem {
  id: string;
  category:
    | 'Awards'
    | 'Summits'
    | 'Appointments'
    | 'International Affairs'
    | 'Defence Current Affairs'
    | 'Indian Polity & Economy'
    | 'Environment';
  subCategory: string;
  title: string;
  dateOfInfo: string;
  reference: string;
  summary: string;
  hindiNote: string;
  examRelevance: string;
  structuredMeta?: {
    who?: string;
    where?: string;
    when?: string;
    objective?: string;
    force?: string;
    countries?: string;
  };
}

export interface UserProfileData {
  uid: string;
  displayName: string;
  targetExam: 'CDS' | 'AFCAT' | 'NDA' | 'ALL';
  streakDays: number;
  dailyGoal: number;
  todayCompleted: number;
  lastActiveDate: string;
}

export interface BookmarkRecord {
  id: string;
  userId: string;
  itemId: string;
  itemType: 'pyq' | 'vocab' | 'ows' | 'idiom' | 'phrasal' | 'grammar' | 'editorial' | 'current_affairs';
  title: string;
  subtitle: string;
}

export interface MistakeEntry {
  id: string;
  userId: string;
  questionId: string;
  exam: 'CDS' | 'AFCAT' | 'NDA' | 'Practice';
  topic: string;
  questionPrompt: string;
  selectedOption: number;
  correctOption: number;
  explanation: string;
  resolved: boolean;
  attempts: number;
}

export interface MockAttemptRecord {
  id: string;
  exam: ExamName;
  title: string;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  skippedCount: number;
  accuracyPct: number;
  timeSpentSec: number;
  grammarCorrect: number;
  grammarTotal: number;
  errorSpottingCorrect: number;
  errorSpottingTotal: number;
  vocabCorrect: number;
  vocabTotal: number;
  idiomsCorrect: number;
  idiomsTotal: number;
  owsCorrect: number;
  owsTotal: number;
  rcCorrect: number;
  rcTotal: number;
  improvementCorrect: number;
  improvementTotal: number;
  createdAtLabel: string;
}
