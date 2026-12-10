import React, { useState } from 'react';
import { ArrowRight, Bookmark, CheckCircle2, ShieldAlert } from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { PYQ_ITEMS, PYQ_TREND_MATRIX } from '../data/pyqs';
import { ExamName, NavSectionId } from '../types';

interface ExamPrepHubProps {
  exam: ExamName;
  onNavigate: (section: NavSectionId) => void;
}

const EXAM_META: Record<
  ExamName,
  {
    fullName: string;
    conductor: string;
    englishBlueprint: string;
    gkAndStrategy: string;
    negativeMarking: string;
    image: string;
    priorityTopics: { topic: string; weightage: string; focusNote: string }[];
  }
> = {
  CDS: {
    fullName: 'Combined Defence Services (CDS I & II) 2026',
    conductor: 'Union Public Service Commission (UPSC)',
    englishBlueprint:
      '120 Questions · 100 Marks · 2 Hours. Heavy weightage on Spotting Errors (10), Synonyms & Antonyms (20), Idioms & Phrases (10), Ordering of Words/Sentences (20), Cloze Test (10), Parts of Speech (10), and Reading Comprehension (10–15).',
    gkAndStrategy:
      'Clear sectional cutoff (20% minimum) first, then maximize English (70+ score target) to lift total merit for IMA/INA/AFA and OTA.',
    negativeMarking: '1/3rd negative marking per wrong answer (-0.27 marks in English).',
    image: '/src/assets/images/card_cds_officer_1796904243398.jpg',
    priorityTopics: [
      { topic: 'Synonyms, Antonyms & Contextual Usage', weightage: '25–30 Qs', focusNote: 'The Hindu / Indian Express editorial words & root pairs' },
      { topic: 'Parts of Speech & Grammar Usage', weightage: '15–20 Qs', focusNote: 'Prepositions, participles, SVA, relative pronouns' },
      { topic: 'Spotting Errors & Sentence Improvement', weightage: '20 Qs', focusNote: 'Tense sequence, conditionals, parallelism' },
      { topic: 'Idioms, Phrases & Comprehension', weightage: '20–25 Qs', focusNote: 'Classical idioms (Fabian, Pyrrhic, Gordian) + inference RC' },
    ],
  },
  AFCAT: {
    fullName: 'Air Force Common Admission Test (AFCAT 1 & 2) 2026',
    conductor: 'Indian Air Force (IAF)',
    englishBlueprint:
      '30 Questions in Verbal Ability (out of 100 total Qs · 300 Marks · 2 Hours). Tests rapid accuracy in Synonyms/Antonyms, Idioms & Phrases, One-Word Substitution, Cloze Passage, and Error Detection.',
    gkAndStrategy:
      'High-speed exam (~40 seconds per English Q). Mastering 500+ idioms and repeated OWS sets yields near-perfect accuracy in under 15 minutes.',
    negativeMarking: '+3 marks correct, -1 mark wrong (33% negative marking).',
    image: '/src/assets/images/card_afcat_cockpit_1796904243059.jpg',
    priorityTopics: [
      { topic: 'One-Word Substitution (-cracy, -phobia, -cide)', weightage: '4–5 Qs', focusNote: 'Direct root-word recognition' },
      { topic: 'Idioms & Phrases', weightage: '4–5 Qs', focusNote: 'Memory-trick backed rapid recall' },
      { topic: 'Synonyms & Antonyms', weightage: '6–8 Qs', focusNote: 'PYQ repeated vocabulary pool' },
      { topic: 'Error Spotting & Cloze Fillers', weightage: '8–10 Qs', focusNote: 'Fixed prepositions & phrasal verbs' },
    ],
  },
  NDA: {
    fullName: 'National Defence Academy & Naval Academy (NDA I & II) 2026',
    conductor: 'Union Public Service Commission (UPSC)',
    englishBlueprint:
      'GAT Part-A: 50 Questions · 200 Marks (part of 600-mark GAT paper). Tests Spotting Errors (10), Synonyms (10), Antonyms (10), Idioms & Phrases (10), and Sentence Improvement / Comprehension (10).',
    gkAndStrategy:
      'English constitutes one-third of GAT marks and has the highest return per hour of study. Target 150+/200 in Part-A.',
    negativeMarking: '+4 marks correct, -1.33 marks wrong.',
    image: '/src/assets/images/card_nda_cadets_1796904243774.jpg',
    priorityTopics: [
      { topic: 'Vocabulary (Synonyms + Antonyms in Sentences)', weightage: '20 Qs', focusNote: 'Sentence-clue elimination technique' },
      { topic: 'Spotting Errors', weightage: '10 Qs', focusNote: 'SVA, Tenses, Articles, Prepositions' },
      { topic: 'Idioms & Proverbs', weightage: '10 Qs', focusNote: 'Classic military & proverb idioms' },
      { topic: 'Fillers & Reading Comprehension', weightage: '10 Qs', focusNote: 'Phrasal verbs + central idea questions' },
    ],
  },
};

export function ExamPrepHub({ exam, onNavigate }: ExamPrepHubProps) {
  const meta = EXAM_META[exam];
  const { publishedCustomPyqs, toggleBookmark, isBookmarked, recordMistake, incrementDailyProgress } = useStudy();
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  const examQuestions = [...publishedCustomPyqs, ...PYQ_ITEMS].filter((q) => q.exam === exam);
  const examTrends = PYQ_TREND_MATRIX.filter((t) => t.exam === exam);

  const handleSelectOption = async (qId: string, idx: number, q: (typeof examQuestions)[number]) => {
    if (selectedAnswers[qId] !== undefined) return;
    setSelectedAnswers((prev) => ({ ...prev, [qId]: idx }));
    await incrementDailyProgress(1);
    if (idx !== q.correctIndex) {
      await recordMistake({
        questionId: q.id,
        exam: q.exam,
        topic: q.topic,
        questionPrompt: q.prompt,
        selectedOption: idx,
        correctOption: q.correctIndex,
        explanation: q.explanation,
      });
    }
  };

  const renderPromptText = (text: string) =>
    text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
      part.startsWith('**') && part.endsWith('**') ? (
        <strong key={i} className="font-bold underline decoration-amber-500/60 underline-offset-2">
          {part.slice(2, -2)}
        </strong>
      ) : (
        <React.Fragment key={i}>{part}</React.Fragment>
      )
    );

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden grid lg:grid-cols-12">
        <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-amber-700 dark:text-amber-400">
              {meta.conductor}
            </p>
            <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              {meta.fullName}
            </h1>
            <p className="mt-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {meta.englishBlueprint}
            </p>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
              Strategy: {meta.gkAndStrategy}
            </p>
            <p className="mt-1 font-mono text-xs text-rose-700 dark:text-rose-400">
              Marking Rule: {meta.negativeMarking}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('mock-test')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-amber-500 text-slate-950 font-semibold text-sm hover:bg-amber-400"
            >
              Attempt {exam} Mock Test
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('grammar')}
              className="px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              Revise Core Grammar
            </button>
            <button
              type="button"
              onClick={() => onNavigate('current-affairs')}
              className="px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              2026 Defence CA
            </button>
          </div>
        </div>

        <div className="lg:col-span-4 min-h-[200px] bg-slate-100 dark:bg-slate-800">
          <img
            src={meta.image}
            alt={meta.fullName}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Topic Weightage + PYQ Trend Matrix */}
      <section className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-4">
            {exam} High-Yield Topic Weightage
          </h2>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {meta.priorityTopics.map((row) => (
              <div key={row.topic} className="py-3 first:pt-0 last:pb-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {row.topic}
                  </span>
                  <span className="font-mono text-xs font-semibold text-amber-700 dark:text-amber-400">
                    {row.weightage}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{row.focusNote}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-4">
            2024–2026 Paper Trend Observations
          </h2>
          <div className="space-y-3">
            {examTrends.map((t) => (
              <div key={t.exam} className="space-y-2.5">
                <p className="font-mono text-xs text-amber-700 dark:text-amber-400">
                  {t.paperPattern}
                </p>
                {t.highYieldTopics.map((row) => (
                  <div
                    key={row.topic}
                    className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/70"
                  >
                    <div className="flex items-center justify-between text-xs font-mono text-slate-600 dark:text-slate-400">
                      <span>{row.topic}</span>
                      <span className="text-amber-700 dark:text-amber-400 font-semibold">
                        {row.weight}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">
                      Trend: {row.trend}
                    </p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Exam PYQ & Practice Drill */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              {exam} Curated PYQ &amp; Pattern Drill ({examQuestions.length})
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Actual PYQs and PYQ-Based Practice items are clearly distinguished on every question card.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {examQuestions.map((q, index) => {
            const chosen = selectedAnswers[q.id];
            const answered = chosen !== undefined;
            const saved = isBookmarked(q.id);
            return (
              <div
                key={q.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                  <span>
                    Q{index + 1} · {q.exam} {q.year} ({q.paperShift}) · {q.topic} · {q.difficulty} ·{' '}
                    <strong
                      className={
                        q.sourceType === 'Verified PYQ'
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-amber-700 dark:text-amber-400'
                      }
                    >
                      {q.sourceType}
                    </strong>
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      toggleBookmark({
                        itemId: q.id,
                        itemType: 'pyq',
                        title: `${q.exam} ${q.year}: ${q.topic}`,
                        subtitle: q.prompt.slice(0, 140),
                      })
                    }
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md border text-xs font-sans font-medium ${
                      saved
                        ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                    {saved ? 'Saved' : 'Save'}
                  </button>
                </div>

                <p className="mt-3 text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100 whitespace-pre-line">
                  {renderPromptText(q.prompt)}
                </p>

                <div className="mt-4 grid sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, idx) => {
                    const isCorrect = idx === q.correctIndex;
                    const isSelected = chosen === idx;
                    const cleanOpt = opt.replace(/^\([a-dA-D]\)\s*/, '');
                    let btnStyle =
                      'border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40 text-slate-800 dark:text-slate-200 hover:border-amber-500';
                    if (answered) {
                      if (isCorrect) {
                        btnStyle =
                          'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold';
                      } else if (isSelected) {
                        btnStyle =
                          'border-rose-600 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSelectOption(q.id, idx, q)}
                        className={`text-left px-3.5 py-2.5 rounded-lg border text-sm transition-colors flex items-center justify-between gap-2 ${btnStyle}`}
                      >
                        <span>
                          <span className="font-mono text-xs mr-2 opacity-70">
                            ({String.fromCharCode(65 + idx)})
                          </span>
                          {cleanOpt}
                        </span>
                        {answered && isCorrect && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        )}
                        {answered && isSelected && !isCorrect && (
                          <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <div className="mt-4 p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm space-y-1.5">
                    <p className="text-slate-800 dark:text-slate-200 leading-relaxed">
                      <span className="font-semibold">Explanation:</span> {q.explanation}
                    </p>
                    {q.hindiNote && (
                      <p className="text-amber-800 dark:text-amber-300 leading-relaxed">
                        <span className="font-semibold">Hindi Note:</span> {q.hindiNote}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
