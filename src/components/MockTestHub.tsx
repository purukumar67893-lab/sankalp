import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Flag, RotateCcw } from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import {
  MOCK_BLUEPRINTS,
  MockBlueprint,
  MockQuestionItem,
  MockSectionKey,
  buildMockTestQuestions,
} from '../data/mockTests';

const SECTION_LABELS: Record<MockSectionKey, string> = {
  grammar: 'Grammar',
  errorSpotting: 'Error Spotting',
  vocab: 'Vocabulary',
  idioms: 'Idioms & Phrases',
  ows: 'One-Word Sub.',
  rc: 'Comprehension',
  improvement: 'Transformation',
};

export function MockTestHub() {
  const [activeBlueprint, setActiveBlueprint] = useState<MockBlueprint | null>(null);
  const [variantSeed, setVariantSeed] = useState(1);
  const [questions, setQuestions] = useState<MockQuestionItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [responses, setResponses] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const { saveMockAttempt, recordMistake, incrementDailyProgress } = useStudy();

  useEffect(() => {
    if (!activeBlueprint || submitted || secondsLeft <= 0) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeBlueprint, submitted, secondsLeft]);

  const startTest = (bp: MockBlueprint, seed = variantSeed) => {
    const built = buildMockTestQuestions(bp.exam, seed);
    setActiveBlueprint(bp);
    setQuestions(built);
    setCurrentIndex(0);
    setResponses({});
    setSecondsLeft(bp.durationMinutes * 60);
    setSubmitted(false);
  };

  const handleSubmitTest = async () => {
    if (!activeBlueprint || submitted) return;
    setSubmitted(true);

    let correctCount = 0;
    let wrongCount = 0;
    let skippedCount = 0;

    const sectionStats: Record<MockSectionKey, { c: number; t: number }> = {
      grammar: { c: 0, t: 0 },
      errorSpotting: { c: 0, t: 0 },
      vocab: { c: 0, t: 0 },
      idioms: { c: 0, t: 0 },
      ows: { c: 0, t: 0 },
      rc: { c: 0, t: 0 },
      improvement: { c: 0, t: 0 },
    };

    for (const q of questions) {
      sectionStats[q.section].t += 1;
      const chosen = responses[q.id];
      if (chosen === undefined) {
        skippedCount += 1;
      } else if (chosen === q.correctIndex) {
        correctCount += 1;
        sectionStats[q.section].c += 1;
      } else {
        wrongCount += 1;
        await recordMistake({
          questionId: q.id,
          exam: activeBlueprint.exam,
          topic: `${SECTION_LABELS[q.section]}: ${q.topic}`,
          questionPrompt: q.prompt,
          selectedOption: chosen,
          correctOption: q.correctIndex,
          explanation: q.explanation,
        });
      }
    }

    const total = questions.length;
    const accuracyPct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const timeSpentSec = Math.max(1, activeBlueprint.durationMinutes * 60 - secondsLeft);

    await incrementDailyProgress(Math.max(1, correctCount + wrongCount));
    await saveMockAttempt({
      exam: activeBlueprint.exam,
      title: `${activeBlueprint.title} (Set ${variantSeed})`,
      totalQuestions: total,
      correctCount,
      wrongCount,
      skippedCount,
      accuracyPct,
      timeSpentSec,
      grammarCorrect: sectionStats.grammar.c,
      grammarTotal: sectionStats.grammar.t,
      errorSpottingCorrect: sectionStats.errorSpotting.c,
      errorSpottingTotal: sectionStats.errorSpotting.t,
      vocabCorrect: sectionStats.vocab.c,
      vocabTotal: sectionStats.vocab.t,
      idiomsCorrect: sectionStats.idioms.c,
      idiomsTotal: sectionStats.idioms.t,
      owsCorrect: sectionStats.ows.c,
      owsTotal: sectionStats.ows.t,
      rcCorrect: sectionStats.rc.c,
      rcTotal: sectionStats.rc.t,
      improvementCorrect: sectionStats.improvement.c,
      improvementTotal: sectionStats.improvement.t,
    });
  };

  if (!activeBlueprint) {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Mock Test Generator (CDS · AFCAT · NDA)
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Combines Grammar, Error Spotting, Vocabulary, Idioms, One-Word Substitution, Reading Comprehension, and Sentence Transformation with 7-section accuracy scoring.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">Paper Set:</span>
            {[1, 2, 3, 4, 5].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setVariantSeed(s)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border ${
                  variantSeed === s
                    ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                Set {s}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {MOCK_BLUEPRINTS.map((bp) => (
            <div
              key={bp.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between gap-5"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-amber-700 dark:text-amber-400">
                  {bp.exam} · {bp.durationMinutes} Mins · {bp.questionCount} Qs
                </p>
                <h2 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {bp.title}
                </h2>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {bp.subtitle}
                </p>
                <p className="mt-3 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  {bp.markingNote}
                </p>
              </div>
              <button
                type="button"
                onClick={() => startTest(bp, variantSeed)}
                className="w-full py-2.5 px-4 rounded-lg bg-amber-500 text-slate-950 font-semibold text-sm hover:bg-amber-400 transition-colors"
              >
                Start {bp.exam} Mock (Set {variantSeed})
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (submitted) {
    const total = questions.length;
    const correctCount = questions.filter((q) => responses[q.id] === q.correctIndex).length;
    const wrongCount = questions.filter(
      (q) => responses[q.id] !== undefined && responses[q.id] !== q.correctIndex
    ).length;
    const skippedCount = total - correctCount - wrongCount;
    const accuracyPct = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    const sectionSummary = (Object.keys(SECTION_LABELS) as MockSectionKey[]).map((key) => {
      const subset = questions.filter((q) => q.section === key);
      const corr = subset.filter((q) => responses[q.id] === q.correctIndex).length;
      return {
        key,
        label: SECTION_LABELS[key],
        correct: corr,
        total: subset.length,
      };
    });

    return (
      <div className="space-y-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase text-emerald-700 dark:text-emerald-400">
              Mock Test Submitted &amp; Saved to Performance Analytics
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
              {activeBlueprint.title} — Score Report
            </h1>
            <p className="mt-1 font-mono text-xs text-slate-600 dark:text-slate-400">
              Correct: {correctCount} · Wrong: {wrongCount} · Skipped: {skippedCount} · Accuracy: {accuracyPct}%
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => startTest(activeBlueprint, variantSeed + 1)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-500 text-slate-950 text-xs font-semibold"
            >
              <RotateCcw className="w-3.5 h-3.5" /> New Variant
            </button>
            <button
              type="button"
              onClick={() => setActiveBlueprint(null)}
              className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              All Mock Papers
            </button>
          </div>
        </div>

        {/* Section-wise breakdown */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {sectionSummary.map((sec) => {
            const pct = sec.total > 0 ? Math.round((sec.correct / sec.total) * 100) : 0;
            return (
              <div
                key={sec.key}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5"
              >
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {sec.label}
                </p>
                <p className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-white">
                  {sec.correct}/{sec.total}
                </p>
                <p className="font-mono text-[11px] text-amber-700 dark:text-amber-400">{pct}%</p>
              </div>
            );
          })}
        </div>

        {/* Full Answer Review */}
        <div className="space-y-4">
          {questions.map((q, idx) => {
            const chosen = responses[q.id];
            const isCorrect = chosen === q.correctIndex;
            return (
              <div
                key={q.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2.5"
              >
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-500 dark:text-slate-400">
                    Q{idx + 1} · {q.sectionLabel} · {q.sourceType}
                  </span>
                  <span
                    className={
                      chosen === undefined
                        ? 'text-slate-500'
                        : isCorrect
                        ? 'text-emerald-600 dark:text-emerald-400 font-bold'
                        : 'text-rose-600 dark:text-rose-400 font-bold'
                    }
                  >
                    {chosen === undefined ? 'Skipped' : isCorrect ? 'Correct' : 'Incorrect'}
                  </span>
                </div>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100 whitespace-pre-line">
                  {q.prompt}
                </p>
                <p className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold">
                  Correct Option: ({String.fromCharCode(65 + q.correctIndex)}) {q.options[q.correctIndex]}
                </p>
                {chosen !== undefined && !isCorrect && (
                  <p className="text-xs text-rose-700 dark:text-rose-400">
                    Your Answer: ({String.fromCharCode(65 + chosen)}) {q.options[chosen]}
                  </p>
                )}
                <p className="text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/70 p-3 rounded-lg">
                  {q.explanation}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const activeQ = questions[currentIndex];
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const answeredCount = Object.keys(responses).length;

  return (
    <div className="space-y-6">
      {/* Exam Top Control Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-mono text-xs text-amber-700 dark:text-amber-400">
            {activeBlueprint.exam} Mock Simulator · Question {currentIndex + 1} of {questions.length}
          </p>
          <h1 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            {activeBlueprint.title}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 font-mono text-sm font-bold text-slate-900 dark:text-white">
            <Clock className="w-4 h-4 text-amber-600" />
            {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
          </div>
          <button
            type="button"
            onClick={handleSubmitTest}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-500"
          >
            <Flag className="w-3.5 h-3.5" />
            Submit ({answeredCount}/{questions.length})
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
            <span>
              {activeQ.sectionLabel} · {activeQ.topic}
            </span>
            <span>
              {activeQ.difficulty} · {activeQ.sourceType}
            </span>
          </div>

          {activeQ.passageExcerpt && (
            <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <p className="font-mono text-[11px] uppercase text-amber-700 dark:text-amber-400 mb-1">
                Reading Passage
              </p>
              {activeQ.passageExcerpt}
            </div>
          )}

          <p className="text-base font-medium text-slate-900 dark:text-white whitespace-pre-line leading-relaxed">
            {activeQ.prompt}
          </p>

          <div className="space-y-2.5 pt-1">
            {activeQ.options.map((opt, idx) => {
              const selected = responses[activeQ.id] === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setResponses((prev) => ({ ...prev, [activeQ.id]: idx }))}
                  className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-center justify-between ${
                    selected
                      ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-200 font-semibold'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50/40 dark:bg-slate-800/40 text-slate-800 dark:text-slate-200 hover:border-slate-400'
                  }`}
                >
                  <span>
                    <span className="font-mono text-xs mr-2">
                      ({String.fromCharCode(65 + idx)})
                    </span>
                    {opt}
                  </span>
                  {selected && <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold disabled:opacity-40"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Previous
            </button>

            <button
              type="button"
              onClick={() =>
                setResponses((prev) => {
                  const copy = { ...prev };
                  delete copy[activeQ.id];
                  return copy;
                })
              }
              className="text-xs font-medium text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
            >
              Clear Choice
            </button>

            <button
              type="button"
              disabled={currentIndex >= questions.length - 1}
              onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 text-xs font-semibold disabled:opacity-40"
            >
              Next <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Question Palette */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
          <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
            Question Navigation Palette
          </h2>
          <div className="grid grid-cols-5 gap-2">
            {questions.map((q, idx) => {
              const isCurrent = idx === currentIndex;
              const isAnswered = responses[q.id] !== undefined;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`py-2 rounded-lg font-mono text-xs font-semibold border transition-colors ${
                    isCurrent
                      ? 'border-slate-900 dark:border-amber-400 ring-2 ring-amber-500/40 bg-amber-500 text-slate-950'
                      : isAnswered
                      ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Answered: {answeredCount} · Remaining: {questions.length - answeredCount}
          </p>
          <button
            type="button"
            onClick={() => setActiveBlueprint(null)}
            className="w-full py-2 px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            Exit Mock Test
          </button>
        </div>
      </div>
    </div>
  );
}
