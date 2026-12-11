import React, { useMemo, useState } from 'react';
import { CheckCircle2, ShieldAlert } from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { ERROR_SPOTTING_QUESTIONS } from '../data/errorSpotting';
import { ErrorSpottingQuestion } from '../types';

const CATEGORIES: ('All' | ErrorSpottingQuestion['category'])[] = [
  'All',
  'Tense Errors',
  'Preposition Errors',
  'Pronoun Errors',
  'Gerund Errors',
  'Article Errors',
  'Subject-Verb Agreement',
  'Parallelism',
];

export function ErrorSpottingHub() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ErrorSpottingQuestion['category']>('All');
  const [selectedExam, setSelectedExam] = useState<'All' | 'CDS' | 'AFCAT' | 'NDA'>('All');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const { recordMistake, incrementDailyProgress } = useStudy();

  const filtered = useMemo(() => {
    return ERROR_SPOTTING_QUESTIONS.filter((q) => {
      if (selectedCategory !== 'All' && q.category !== selectedCategory) return false;
      if (selectedExam !== 'All' && q.exam !== selectedExam) return false;
      return true;
    });
  }, [selectedCategory, selectedExam]);

  const handleSelect = async (q: ErrorSpottingQuestion, idx: number) => {
    setAnswers((prev) => ({ ...prev, [q.id]: idx }));
    await incrementDailyProgress(1);
    if (idx !== q.errorSegmentIndex) {
      await recordMistake({
        questionId: q.id,
        exam: q.exam,
        topic: `Error Spotting: ${q.category}`,
        questionPrompt: q.segments.join(' '),
        selectedOption: idx,
        correctOption: q.errorSegmentIndex,
        explanation: `${q.whyWrong} Correct: ${q.correctedSentence}`,
      });
    }
  };

  const solvedCount = filtered.filter((q) => answers[q.id] !== undefined).length;
  const correctCount = filtered.filter((q) => answers[q.id] === q.errorSegmentIndex).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
            Error Spotting Mastery ({ERROR_SPOTTING_QUESTIONS.length} Qs · 7 Core Patterns)
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Select the erroneous segment (a), (b), (c), or (d) No error and review why the rule applies.
          </p>
        </div>

        <div className="font-mono text-xs text-slate-600 dark:text-slate-300 tabular-nums">
          Session Score: {correctCount}/{solvedCount} answered ({filtered.length} shown)
        </div>
      </div>

      {/* Category & Exam Filter Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === cat
                  ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-amber-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400 mr-1">Exam:</span>
          {(['All', 'CDS', 'AFCAT', 'NDA'] as const).map((ex) => (
            <button
              key={ex}
              type="button"
              onClick={() => setSelectedExam(ex)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium border ${
                selectedExam === ex
                  ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
              }`}
            >
              {ex}
            </button>
          ))}
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-4">
        {filtered.map((q, index) => {
          const chosen = answers[q.id];
          const answered = chosen !== undefined;
          return (
            <div
              key={q.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                <span>
                  Q{index + 1} · {q.category} · {q.exam} · {q.difficulty} ·{' '}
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
              </div>

              <div className="mt-3 p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                {q.segments.join('  /  ')}
              </div>

              <div className="mt-3 grid sm:grid-cols-2 gap-2.5">
                {q.segments.map((seg, idx) => {
                  const isCorrect = idx === q.errorSegmentIndex;
                  const isSel = chosen === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelect(q, idx)}
                      className={`text-left px-3.5 py-2.5 rounded-lg border text-sm transition-colors flex items-center justify-between gap-2 ${
                        answered && isCorrect
                          ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold'
                          : answered && isSel
                          ? 'border-rose-600 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200'
                          : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-amber-500'
                      }`}
                    >
                      <span>{seg}</span>
                      {answered && isCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      )}
                      {answered && isSel && !isCorrect && (
                        <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {answered && (
                <div className="mt-4 p-4 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm space-y-1.5">
                  <p className="text-slate-800 dark:text-slate-200">
                    <strong>Why Incorrect:</strong> {q.whyWrong}
                  </p>
                  <p className="text-emerald-700 dark:text-emerald-400 font-medium">
                    <strong>Corrected Sentence:</strong> {q.correctedSentence}
                  </p>
                  <p className="text-amber-800 dark:text-amber-300">
                    <strong>Hindi Note:</strong> {q.hindiNote}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
