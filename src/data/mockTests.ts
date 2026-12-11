import { READING_PASSAGES } from './comprehension';
import { ERROR_SPOTTING_QUESTIONS } from './errorSpotting';
import { GRAMMAR_TOPICS, SENTENCE_TRANSFORMATION_LESSONS } from './grammar';
import { IDIOMS_DB, IDIOM_PYQS } from './idioms';
import { ONE_WORD_SUBSTITUTIONS } from './oneWord';
import { OXFORD_3000_QUESTIONS } from './oxford3000Enrichment';
import { OXFORD_GRAMMAR_QUESTIONS } from './oxfordGrammarQuestions';
import { PYQ_ITEMS } from './pyqs';
import { PYQ_REPEATED_VOCAB } from './vocabulary';
import { DifficultyLevel, ExamName, SourceType } from '../types';

export type MockSectionKey =
  | 'grammar'
  | 'errorSpotting'
  | 'vocab'
  | 'idioms'
  | 'ows'
  | 'rc'
  | 'improvement';

export interface MockQuestionItem {
  id: string;
  section: MockSectionKey;
  sectionLabel: string;
  topic: string;
  prompt: string;
  passageExcerpt?: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  hindiNote: string;
  difficulty: DifficultyLevel;
  sourceType: SourceType;
}

export interface MockBlueprint {
  id: string;
  exam: ExamName;
  title: string;
  subtitle: string;
  durationMinutes: number;
  questionCount: number;
  markingNote: string;
}

export const MOCK_BLUEPRINTS: MockBlueprint[] = [
  {
    id: 'mock-cds-full',
    exam: 'CDS',
    title: 'CDS English Full-Pattern Drill (25 Qs)',
    subtitle: 'Error Spotting, Grammar Usage, Synonyms/Antonyms, Idioms, OWS, Sentence Transformation & Reading Comprehension',
    durationMinutes: 25,
    questionCount: 25,
    markingNote: '+1.00 correct · -0.33 negative (UPSC CDS Paper I English pattern)',
  },
  {
    id: 'mock-afcat-full',
    exam: 'AFCAT',
    title: 'AFCAT Verbal Ability Speed Mock (25 Qs)',
    subtitle: 'High-speed Verbal Ability: Error Detection, Idioms & Phrases, One-Word Substitution, Synonyms & Passage Inference',
    durationMinutes: 20,
    questionCount: 25,
    markingNote: '+3.00 correct · -1.00 negative (IAF AFCAT Verbal Section pattern)',
  },
  {
    id: 'mock-nda-full',
    exam: 'NDA',
    title: 'NDA GAT Part-A English Mock (25 Qs)',
    subtitle: 'Balanced NDA English: Spotting Errors, Vocabulary, Idioms, Grammar Fillers, Transformation & Comprehension',
    durationMinutes: 25,
    questionCount: 25,
    markingNote: '+4.00 correct · -1.33 negative (UPSC NDA GAT Part A pattern)',
  },
];

function deterministicShuffle<T>(items: T[], seedOffset: number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = (i * 17 + seedOffset * 13 + 7) % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

export function buildMockTestQuestions(exam: ExamName, variantSeed = 1): MockQuestionItem[] {
  const questions: MockQuestionItem[] = [];
  const seed = (exam === 'CDS' ? 3 : exam === 'AFCAT' ? 7 : 11) + variantSeed;

  // 1. Grammar (2 Core Topic Qs + 3 Oxford Guide Grammar Qs = 5 Qs)
  const allGrammarMcqs = GRAMMAR_TOPICS.flatMap((topic) =>
    topic.practiceQuestions.map((q) => ({
      ...q,
      topicTitle: topic.title,
    }))
  );
  const pickedGrammar = deterministicShuffle(allGrammarMcqs, seed).slice(0, 2);
  pickedGrammar.forEach((q, idx) => {
    questions.push({
      id: `mk-${exam}-gram-${idx}-${q.id}`,
      section: 'grammar',
      sectionLabel: 'Grammar & Fillers',
      topic: q.topicTitle,
      prompt: q.prompt,
      options: q.options,
      correctIndex: q.correctIndex,
      explanation: q.explanation,
      hindiNote: q.hindiNote,
      difficulty: q.difficulty,
      sourceType: q.sourceType,
    });
  });

  const pickedOxfordGrammar = deterministicShuffle(OXFORD_GRAMMAR_QUESTIONS, seed + 4).slice(0, 3);
  pickedOxfordGrammar.forEach((q, idx) => {
    questions.push({
      id: `mk-${exam}-oxgram-${idx}-${q.id}`,
      section: 'grammar',
      sectionLabel: `Oxford Grammar (${q.sectionRef})`,
      topic: `Oxford Ch ${q.chapter}: ${q.chapterTitle} · p.${q.pdfPage}`,
      prompt: q.prompt,
      options: q.options,
      correctIndex: q.correctIndex,
      explanation: q.explanation,
      hindiNote: q.hindiNote,
      difficulty: q.difficulty,
      sourceType: q.sourceType,
    });
  });

  // 2. Error Spotting (4 Qs)
  const pickedErrors = deterministicShuffle(ERROR_SPOTTING_QUESTIONS, seed + 1).slice(0, 4);
  pickedErrors.forEach((q, idx) => {
    questions.push({
      id: `mk-${exam}-err-${idx}-${q.id}`,
      section: 'errorSpotting',
      sectionLabel: 'Error Spotting',
      topic: q.category,
      prompt: `Identify the segment that contains a grammatical error:\n${q.segments.join('  ')}`,
      options: q.segments,
      correctIndex: q.errorSegmentIndex,
      explanation: `${q.whyWrong} Correct sentence: "${q.correctedSentence}"`,
      hindiNote: q.hindiNote,
      difficulty: q.difficulty,
      sourceType: q.sourceType,
    });
  });

  // 3. Vocabulary & Oxford 3000™ Synonyms/Antonyms/Usage (4 Qs)
  const oxfordVocabPool = deterministicShuffle(OXFORD_3000_QUESTIONS, seed + 2);
  const pickedOx = oxfordVocabPool.slice(0, 2);
  pickedOx.forEach((oq, idx) => {
    questions.push({
      id: `mk-${exam}-ox-${idx}-${oq.id}`,
      section: 'vocab',
      sectionLabel: `Oxford 3000™ (${oq.category})`,
      topic: `Oxford 3000™ ${oq.cefrLevel} · p.${oq.pdfPage}`,
      prompt: oq.prompt,
      options: oq.options,
      correctIndex: oq.correctIndex,
      explanation: oq.explanation,
      hindiNote: oq.hindiNote,
      difficulty: oq.difficulty,
      sourceType: oq.sourceType,
    });
  });

  const vocabPool = deterministicShuffle(PYQ_REPEATED_VOCAB, seed + 2);
  for (let i = 0; i < 2; i++) {
    const target = vocabPool[i];
    const distractors = vocabPool.slice(10 + i * 3, 13 + i * 3);
    const isAntonym = i % 2 === 1;
    const correctAns = isAntonym ? target.antonym : target.synonym;
    const rawOptions = [
      correctAns,
      isAntonym ? distractors[0].antonym : distractors[0].synonym,
      isAntonym ? distractors[1].antonym : distractors[1].synonym,
      isAntonym ? distractors[2].antonym : distractors[2].synonym,
    ];
    const rotate = (i + seed) % 4;
    const rotated: [string, string, string, string] = [
      rawOptions[(4 - rotate) % 4],
      rawOptions[(5 - rotate) % 4],
      rawOptions[(6 - rotate) % 4],
      rawOptions[(7 - rotate) % 4],
    ];
    const correctIndex = rotated.indexOf(correctAns);

    questions.push({
      id: `mk-${exam}-voc-${i}-${target.id}`,
      section: 'vocab',
      sectionLabel: isAntonym ? 'Vocabulary (Antonym)' : 'Vocabulary (Synonym)',
      topic: 'PYQ Repeated Vocabulary',
      prompt: isAntonym
        ? `Choose the word NEAREST IN OPPOSITE MEANING (Antonym) to "${target.word.toUpperCase()}":`
        : `Choose the word NEAREST IN MEANING (Synonym) to "${target.word.toUpperCase()}":`,
      options: rotated,
      correctIndex: correctIndex >= 0 ? correctIndex : 0,
      explanation: `"${target.word}" means "${target.meaningEn}" (Root: ${target.rootExplanation}). Synonym: ${target.synonym}; Antonym: ${target.antonym}.`,
      hindiNote: `${target.word} का अर्थ: ${target.meaningHi}।`,
      difficulty: 'Exam-Level',
      sourceType: 'PYQ-Based Practice',
    });
  }

  // 4. Idioms & Proverbs (3 Qs)
  const pickedIdiomPyqs = deterministicShuffle(IDIOM_PYQS, seed + 3).slice(0, 2);
  pickedIdiomPyqs.forEach((q, idx) => {
    questions.push({
      id: `mk-${exam}-idm-pyq-${idx}-${q.id}`,
      section: 'idioms',
      sectionLabel: 'Idioms & Phrases',
      topic: 'Idioms & Proverbs',
      prompt: q.prompt,
      options: q.options,
      correctIndex: q.correctIndex,
      explanation: q.explanation,
      hindiNote: q.hindiNote,
      difficulty: q.difficulty,
      sourceType: q.sourceType,
    });
  });
  const idiomPool = deterministicShuffle(IDIOMS_DB, seed + 4);
  const idmTarget = idiomPool[0];
  const idmWrong = idiomPool.slice(1, 4);
  const idmOptsRaw = [
    idmTarget.meaningEn,
    idmWrong[0].meaningEn,
    idmWrong[1].meaningEn,
    idmWrong[2].meaningEn,
  ];
  const idmRotate = seed % 4;
  const idmOpts: [string, string, string, string] = [
    idmOptsRaw[(4 - idmRotate) % 4],
    idmOptsRaw[(5 - idmRotate) % 4],
    idmOptsRaw[(6 - idmRotate) % 4],
    idmOptsRaw[(7 - idmRotate) % 4],
  ];
  questions.push({
    id: `mk-${exam}-idm-dyn-${idmTarget.id}`,
    section: 'idioms',
    sectionLabel: 'Idioms & Phrases',
    topic: idmTarget.category,
    prompt: `Select the most appropriate meaning of the idiom: "${idmTarget.idiom}"`,
    options: idmOpts,
    correctIndex: Math.max(0, idmOpts.indexOf(idmTarget.meaningEn)),
    explanation: `"${idmTarget.idiom}" means: ${idmTarget.meaningEn}. Similar: ${idmTarget.similarExpressions}.`,
    hindiNote: `${idmTarget.meaningHi}${idmTarget.memoryTrick ? ` (Trick: ${idmTarget.memoryTrick})` : ''}`,
    difficulty: 'Moderate',
    sourceType: 'PYQ-Based Practice',
  });

  // 5. One-Word Substitution (3 Qs)
  const owsPool = deterministicShuffle(ONE_WORD_SUBSTITUTIONS, seed + 5);
  for (let i = 0; i < 3; i++) {
    const target = owsPool[i];
    const wrong = owsPool.slice(6 + i * 3, 9 + i * 3);
    const raw = [target.word, wrong[0].word, wrong[1].word, wrong[2].word];
    const rot = (i + seed + 1) % 4;
    const opts: [string, string, string, string] = [
      raw[(4 - rot) % 4],
      raw[(5 - rot) % 4],
      raw[(6 - rot) % 4],
      raw[(7 - rot) % 4],
    ];
    questions.push({
      id: `mk-${exam}-ows-${i}-${target.id}`,
      section: 'ows',
      sectionLabel: 'One-Word Substitution',
      topic: target.relatedGroup,
      prompt: `Choose the accurate one-word substitution for: "${target.meaningEn}"`,
      options: opts,
      correctIndex: Math.max(0, opts.indexOf(target.word)),
      explanation: `"${target.word}" (${target.root}) — ${target.meaningEn}. Example: ${target.example}`,
      hindiNote: `${target.word}: ${target.meaningHi}।`,
      difficulty: 'Exam-Level',
      sourceType: 'PYQ-Based Practice',
    });
  }

  // 6. Reading Comprehension (3 Qs from level-matched passage, rotating by variantSeed)
  const levelPassages = READING_PASSAGES.filter((p) => p.level === exam);
  const passagePool = levelPassages.length > 0 ? levelPassages : READING_PASSAGES;
  const matchedPassage = passagePool[(variantSeed - 1) % passagePool.length];
  matchedPassage.questions.slice(0, 3).forEach((q, idx) => {
    questions.push({
      id: `mk-${exam}-rc-${idx}-${q.id}`,
      section: 'rc',
      sectionLabel: `Reading Comprehension (${q.type})`,
      topic: matchedPassage.title,
      passageExcerpt: matchedPassage.passage,
      prompt: q.prompt,
      options: q.options,
      correctIndex: q.correctIndex,
      explanation: q.explanation,
      hindiNote: `Central Idea: ${matchedPassage.centralIdea}`,
      difficulty: 'Exam-Level',
      sourceType: 'PYQ-Based Practice',
    });
  });

  // 7. Sentence Improvement & Transformation + Exam PYQ Anchor (3 Qs)
  const stQuestions = SENTENCE_TRANSFORMATION_LESSONS.flatMap((l) =>
    l.exercises.map((ex) => ({ ...ex, pattern: l.pattern }))
  );
  const pickedTransform = deterministicShuffle(stQuestions, seed + 6).slice(0, 2);
  pickedTransform.forEach((q, idx) => {
    questions.push({
      id: `mk-${exam}-imp-${idx}-${q.id}`,
      section: 'improvement',
      sectionLabel: 'Sentence Transformation',
      topic: q.pattern,
      prompt: q.prompt,
      options: q.options,
      correctIndex: q.correctIndex,
      explanation: q.explanation,
      hindiNote: q.hindiNote,
      difficulty: q.difficulty,
      sourceType: q.sourceType,
    });
  });

  const examPyqPool = deterministicShuffle(
    PYQ_ITEMS.filter((p) => p.exam === exam && p.subject === 'English'),
    seed + 7
  );
  const examPyqAnchor = examPyqPool[0] || PYQ_ITEMS[0];
  questions.push({
    id: `mk-${exam}-pyq-anchor-${examPyqAnchor.id}`,
    section: 'improvement',
    sectionLabel: `${examPyqAnchor.exam} ${examPyqAnchor.year} Anchor`,
    topic: examPyqAnchor.topic,
    prompt: `[${examPyqAnchor.paperShift}] ${examPyqAnchor.prompt}`,
    options: examPyqAnchor.options,
    correctIndex: examPyqAnchor.correctIndex,
    explanation: examPyqAnchor.explanation,
    hindiNote: examPyqAnchor.hindiNote,
    difficulty: examPyqAnchor.difficulty,
    sourceType: examPyqAnchor.sourceType,
  });

  return questions.slice(0, 25);
}
