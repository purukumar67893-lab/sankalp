import { CURRENT_AFFAIRS_2026 } from './currentAffairs';
import { DAILY_EDITORIALS } from './comprehension';
import { ERROR_SPOTTING_QUESTIONS } from './errorSpotting';
import { GRAMMAR_TOPICS } from './grammar';
import { IDIOMS_DB } from './idioms';
import { PHRASAL_VERBS } from './phrasalVerbs';
import { PYQ_ITEMS } from './pyqs';
import { VOCABULARY_DB } from './vocabulary';
import {
  CurrentAffairItem,
  EditorialDossier,
  ErrorSpottingQuestion,
  GrammarTopic,
  IdiomItem,
  PYQItem,
  PhrasalVerbItem,
  PracticeMCQ,
  VocabEntry,
} from '../types';

export interface DailyPracticeQuestion {
  id: string;
  tag: string;
  exam: 'CDS' | 'AFCAT' | 'NDA' | 'Practice';
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  hindiNote: string;
}

export interface DailyEditionPackage {
  dateKey: string;
  formattedDate: string;
  editionNumber: number;
  words: VocabEntry[];
  idioms: IdiomItem[];
  phrasalVerbs: PhrasalVerbItem[];
  grammarTopic: GrammarTopic;
  currentAffair: CurrentAffairItem;
  editorial: EditorialDossier;
  quizQuestions: DailyPracticeQuestion[];
}

export function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatReadableDate(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  return dt.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function getDaySeed(dateKey: string): number {
  const [y, m, d] = dateKey.split('-').map(Number);
  const utcDays = Math.floor(Date.UTC(y, (m || 1) - 1, d || 1) / (1000 * 60 * 60 * 24));
  return Math.max(0, utcDays);
}

function pickRotating<T>(items: T[], startIdx: number, count: number, stride = 1): T[] {
  if (items.length === 0) return [];
  const picked: T[] = [];
  const used = new Set<number>();
  for (let i = 0; i < count && used.size < items.length; i++) {
    let idx = (startIdx + i * stride) % items.length;
    while (used.has(idx)) {
      idx = (idx + 1) % items.length;
    }
    used.add(idx);
    picked.push(items[idx]);
  }
  return picked;
}

export function buildDailyEdition(dateKey = getLocalDateKey()): DailyEditionPackage {
  const daySeed = getDaySeed(dateKey);
  const editionNumber = (daySeed % 365) + 1;

  const words = pickRotating(VOCABULARY_DB, daySeed * 4, 4, 7);
  const idioms = pickRotating(IDIOMS_DB, daySeed * 2, 2, 11);
  const phrasalVerbs = pickRotating(PHRASAL_VERBS, daySeed * 2, 2, 3);
  const grammarTopic = GRAMMAR_TOPICS[daySeed % GRAMMAR_TOPICS.length];
  const currentAffair = CURRENT_AFFAIRS_2026[daySeed % CURRENT_AFFAIRS_2026.length];
  const editorial = DAILY_EDITORIALS[daySeed % DAILY_EDITORIALS.length];

  const pyqPick: PYQItem = PYQ_ITEMS[daySeed % PYQ_ITEMS.length];
  const errPicks: ErrorSpottingQuestion[] = pickRotating(ERROR_SPOTTING_QUESTIONS, daySeed * 2, 2, 5);
  const allGrammarMcqs: { mcq: PracticeMCQ; topicTitle: string }[] = GRAMMAR_TOPICS.flatMap((t) =>
    t.practiceQuestions.map((mcq) => ({ mcq, topicTitle: t.title }))
  );
  const gramPicks = pickRotating(allGrammarMcqs, daySeed * 2, 2, 13);

  const quizQuestions: DailyPracticeQuestion[] = [
    {
      id: `daily-${dateKey}-pyq-${pyqPick.id}`,
      tag: `${pyqPick.exam} ${pyqPick.year} PYQ · ${pyqPick.topic}`,
      exam: pyqPick.exam,
      prompt: pyqPick.prompt,
      options: pyqPick.options,
      correctIndex: pyqPick.correctIndex,
      explanation: pyqPick.explanation,
      hindiNote: pyqPick.hindiNote,
    },
    ...errPicks.map((eq, idx) => ({
      id: `daily-${dateKey}-err-${idx}-${eq.id}`,
      tag: `Error Spotting · ${eq.category}`,
      exam: eq.exam,
      prompt: `Identify the erroneous segment: ${eq.segments.join(' / ')}`,
      options: eq.segments,
      correctIndex: eq.errorSegmentIndex,
      explanation: `${eq.whyWrong} Correct: "${eq.correctedSentence}"`,
      hindiNote: eq.hindiNote,
    })),
    ...gramPicks.map((gp, idx) => ({
      id: `daily-${dateKey}-gram-${idx}-${gp.mcq.id}`,
      tag: `Grammar Drill · ${gp.topicTitle}`,
      exam: 'Practice' as const,
      prompt: gp.mcq.prompt,
      options: gp.mcq.options,
      correctIndex: gp.mcq.correctIndex,
      explanation: gp.mcq.explanation,
      hindiNote: gp.mcq.hindiNote,
    })),
  ];

  return {
    dateKey,
    formattedDate: formatReadableDate(dateKey),
    editionNumber,
    words,
    idioms,
    phrasalVerbs,
    grammarTopic,
    currentAffair,
    editorial,
    quizQuestions,
  };
}
