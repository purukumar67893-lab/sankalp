import React, { useMemo, useState } from 'react';
import { Bookmark, CheckCircle2, Search } from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { PHRASAL_VERBS } from '../data/phrasalVerbs';

export function PhrasalVerbsHub() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'core' | 'quiz'>('all');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const { toggleBookmark, isBookmarked, recordMistake, incrementDailyProgress } = useStudy();

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PHRASAL_VERBS.filter((item) => {
      if (filterMode === 'core' && !item.isCore) return false;
      if (!q) return true;
      return (
        item.verb.toLowerCase().includes(q) ||
        item.meaningEn.toLowerCase().includes(q) ||
        item.meaningHi.includes(q) ||
        item.synonyms.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [filterMode, searchQuery]);

  const handleQuizAnswer = async (pvId: string, verb: string, idx: number, quiz: (typeof PHRASAL_VERBS)[number]['quiz']) => {
    setQuizAnswers((prev) => ({ ...prev, [quiz.id]: idx }));
    await incrementDailyProgress(1);
    if (idx !== quiz.correctIndex) {
      await recordMistake({
        questionId: `${pvId}_${quiz.id}`,
        exam: 'Practice',
        topic: `Phrasal Verb: ${verb}`,
        questionPrompt: quiz.prompt,
        selectedOption: idx,
        correctOption: quiz.correctIndex,
        explanation: quiz.explanation,
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Phrases &amp; Phrasal Verbs
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 tabular-nums">
            {PHRASAL_VERBS.length} essential defence exam phrasal verbs (Carry out, Cut down on, Live up to, Call off, Look into, Put off, Come across, Break down) with Hindi meanings, synonyms &amp; quizzes.
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[220px] max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search phrasal verb, meaning, or synonym..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setFilterMode('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap shrink-0 tabular-nums ${
              filterMode === 'all'
                ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            All ({PHRASAL_VERBS.length})
          </button>
          <button
            type="button"
            onClick={() => setFilterMode('core')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap shrink-0 tabular-nums ${
              filterMode === 'core'
                ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            Core Must-Know ({PHRASAL_VERBS.filter((v) => v.isCore).length})
          </button>
          <button
            type="button"
            onClick={() => setFilterMode('quiz')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap shrink-0 ${
              filterMode === 'quiz'
                ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            Practice Quiz Mode
          </button>
        </div>
      </div>

      {filterMode === 'quiz' ? (
        <div className="space-y-4">
          {filtered.map((item, idx) => {
            const q = item.quiz;
            const chosen = quizAnswers[q.id];
            const answered = chosen !== undefined;
            return (
              <div
                key={q.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5"
              >
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  Quiz {idx + 1} · {item.verb} · {q.sourceType} · {item.pyqExam || 'High-Yield Practice'}
                </div>
                <p className="mt-2 text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100">
                  {q.prompt}
                </p>
                <div className="mt-3 grid sm:grid-cols-2 gap-2">
                  {q.options.map((opt, oIdx) => (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() => handleQuizAnswer(item.id, item.verb, oIdx, q)}
                      className={`text-left px-3.5 py-2.5 rounded-lg border text-sm flex items-center justify-between ${
                        answered && oIdx === q.correctIndex
                          ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold'
                          : answered && chosen === oIdx
                          ? 'border-rose-600 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200'
                          : 'border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40 text-slate-800 dark:text-slate-200'
                      }`}
                    >
                      <span>({String.fromCharCode(65 + oIdx)}) {opt}</span>
                      {answered && oIdx === q.correctIndex && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      )}
                    </button>
                  ))}
                </div>
                {answered && (
                  <div className="mt-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/70 text-xs sm:text-sm space-y-1">
                    <p className="text-slate-800 dark:text-slate-200">
                      <strong>Explanation:</strong> {q.explanation}
                    </p>
                    <p className="text-amber-800 dark:text-amber-300">
                      <strong>Hindi:</strong> {q.hindiNote}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map((item) => {
            const saved = isBookmarked(item.id);
            return (
              <div
                key={item.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                        {item.verb}
                      </h2>
                      <p className="font-mono text-xs text-amber-700 dark:text-amber-400">
                        {item.isCore ? 'Core Must-Know · ' : ''}
                        {item.pyqExam || 'Defence Practice'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        toggleBookmark({
                          itemId: item.id,
                          itemType: 'phrasal',
                          title: item.verb,
                          subtitle: `${item.meaningEn} (${item.meaningHi})`,
                        })
                      }
                      className={`p-2 rounded-lg border ${
                        saved
                          ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300'
                          : 'border-slate-200 dark:border-slate-700 text-slate-500'
                      }`}
                      aria-label={`Bookmark ${item.verb}`}
                    >
                      <Bookmark className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="mt-2.5 text-sm text-slate-800 dark:text-slate-200 font-medium">
                    {item.meaningEn}
                  </p>
                  <p className="mt-1 text-sm text-amber-800 dark:text-amber-300">
                    Hindi: {item.meaningHi}
                  </p>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                    <strong>Synonyms:</strong> {item.synonyms.join(', ')}
                  </p>
                  <p className="mt-2 text-xs italic text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-lg">
                    "{item.example}"
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
