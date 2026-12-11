import React, { useMemo, useState } from 'react';
import { Bookmark, CheckCircle2, Lightbulb, Search } from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { IDIOMS_DB, IDIOMS_WITH_TRICKS, IDIOM_PYQS, REPEATED_IDIOMS } from '../data/idioms';
import { ONE_WORD_SUBSTITUTIONS } from '../data/oneWord';

interface OwsAndIdiomsHubProps {
  mode: 'ows' | 'idioms';
}

const IDIOM_PAGE_SIZE = 24;

export function OwsAndIdiomsHub({ mode }: OwsAndIdiomsHubProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGroup, setSelectedGroup] = useState('All');
  const [onlyRepeated, setOnlyRepeated] = useState(false);
  const [onlyTricks, setOnlyTricks] = useState(false);
  const [owsTab, setOwsTab] = useState<'browse' | 'ows-quiz'>('browse');
  const [idiomTab, setIdiomTab] = useState<'browse' | 'pyq-quiz'>('browse');
  const [page, setPage] = useState(1);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [owsQuizAnswers, setOwsQuizAnswers] = useState<Record<string, number>>({});

  const { toggleBookmark, isBookmarked, recordMistake, incrementDailyProgress } = useStudy();

  const owsQuizQuestions = useMemo(() => {
    const total = ONE_WORD_SUBSTITUTIONS.length;
    return ONE_WORD_SUBSTITUTIONS.slice(0, 30).map((target, i) => {
      const distractors = [
        ONE_WORD_SUBSTITUTIONS[(i + 11) % total],
        ONE_WORD_SUBSTITUTIONS[(i + 23) % total],
        ONE_WORD_SUBSTITUTIONS[(i + 37) % total],
      ];
      const rawOptions = [
        target.word,
        distractors[0].word,
        distractors[1].word,
        distractors[2].word,
      ];
      const rot = (i * 3 + 1) % 4;
      const options: [string, string, string, string] = [
        rawOptions[(4 - rot) % 4],
        rawOptions[(5 - rot) % 4],
        rawOptions[(6 - rot) % 4],
        rawOptions[(7 - rot) % 4],
      ];
      return {
        id: `owsq-${target.id}`,
        word: target.word,
        group: target.relatedGroup,
        root: target.root,
        pyqExam: target.pyqExam,
        prompt: target.meaningEn,
        hindiNote: target.meaningHi,
        example: target.example,
        options,
        correctIndex: Math.max(0, options.indexOf(target.word)),
      };
    });
  }, []);

  const owsGroups = useMemo(() => {
    return ['All', ...Array.from(new Set(ONE_WORD_SUBSTITUTIONS.map((i) => i.relatedGroup)))];
  }, []);

  const idiomCategories = useMemo(() => {
    return ['All', ...Array.from(new Set(IDIOMS_DB.map((i) => i.category))).slice(0, 14)];
  }, []);

  const filteredOws = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ONE_WORD_SUBSTITUTIONS.filter((item) => {
      if (onlyRepeated && !item.isRepeatedPyq) return false;
      if (selectedGroup !== 'All' && item.relatedGroup !== selectedGroup) return false;
      if (!q) return true;
      return (
        item.word.toLowerCase().includes(q) ||
        item.meaningEn.toLowerCase().includes(q) ||
        item.meaningHi.includes(q) ||
        item.root.toLowerCase().includes(q)
      );
    });
  }, [onlyRepeated, searchQuery, selectedGroup]);

  const filteredIdioms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return IDIOMS_DB.filter((item) => {
      if (onlyRepeated && !item.isRepeatedPyq) return false;
      if (onlyTricks && !item.memoryTrick) return false;
      if (selectedGroup !== 'All' && item.category !== selectedGroup) return false;
      if (!q) return true;
      return (
        item.idiom.toLowerCase().includes(q) ||
        item.meaningEn.toLowerCase().includes(q) ||
        item.meaningHi.includes(q) ||
        item.similarExpressions.toLowerCase().includes(q)
      );
    });
  }, [onlyRepeated, onlyTricks, searchQuery, selectedGroup]);

  const totalIdiomPages = Math.max(1, Math.ceil(filteredIdioms.length / IDIOM_PAGE_SIZE));
  const safeIdiomPage = Math.min(page, totalIdiomPages);
  const visibleIdioms = filteredIdioms.slice(
    (safeIdiomPage - 1) * IDIOM_PAGE_SIZE,
    safeIdiomPage * IDIOM_PAGE_SIZE
  );

  const handleOwsQuizAnswer = async (
    q: (typeof owsQuizQuestions)[number],
    idx: number
  ) => {
    setOwsQuizAnswers((prev) => ({ ...prev, [q.id]: idx }));
    await incrementDailyProgress(1);
    if (idx !== q.correctIndex) {
      await recordMistake({
        questionId: q.id,
        exam: 'CDS',
        topic: `One-Word Substitution (${q.group})`,
        questionPrompt: q.prompt,
        selectedOption: idx,
        correctOption: q.correctIndex,
        explanation: `${q.word} (${q.root}): ${q.prompt} — ${q.hindiNote}`,
      });
    }
  };

  const handleQuizAnswer = async (
    q: (typeof IDIOM_PYQS)[number],
    idx: number
  ) => {
    setQuizAnswers((prev) => ({ ...prev, [q.id]: idx }));
    await incrementDailyProgress(1);
    if (idx !== q.correctIndex) {
      await recordMistake({
        questionId: q.id,
        exam: 'CDS',
        topic: 'Idioms & Proverbs',
        questionPrompt: q.prompt,
        selectedOption: idx,
        correctOption: q.correctIndex,
        explanation: q.explanation,
      });
    }
  };

  if (mode === 'ows') {
    const owsAttempted = owsQuizQuestions.filter((q) => owsQuizAnswers[q.id] !== undefined).length;
    const owsCorrect = owsQuizQuestions.filter(
      (q) => owsQuizAnswers[q.id] === q.correctIndex
    ).length;

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              One-Word Substitution ({ONE_WORD_SUBSTITUTIONS.length} Core Entries)
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Grouped by classical root and category (-cracy, -cide, -phobia, Military &amp; Character) with Hindi meanings and PYQ markers.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setOwsTab('browse')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold border ${
                owsTab === 'browse'
                  ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              Browse {ONE_WORD_SUBSTITUTIONS.length} Entries
            </button>
            <button
              type="button"
              onClick={() => setOwsTab('ows-quiz')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold border ${
                owsTab === 'ows-quiz'
                  ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              OWS Practice Quiz ({owsQuizQuestions.length} Qs)
            </button>
          </div>
        </div>

        {owsTab === 'ows-quiz' ? (
          <div className="space-y-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                Score: {owsCorrect}/{owsAttempted} answered ({owsQuizQuestions.length} OWS Questions)
              </span>
              {owsAttempted > 0 && (
                <button
                  type="button"
                  onClick={() => setOwsQuizAnswers({})}
                  className="text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline"
                >
                  Reset Quiz
                </button>
              )}
            </div>

            {owsQuizQuestions.map((q, idx) => {
              const chosen = owsQuizAnswers[q.id];
              const answered = chosen !== undefined;
              return (
                <div
                  key={q.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5"
                >
                  <div className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    OWS Q{idx + 1} · {q.group} · Root: {q.root}
                    {q.pyqExam ? ` · ${q.pyqExam} PYQ` : ''}
                  </div>
                  <p className="mt-2 text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100">
                    Choose the exact one-word substitution for: &ldquo;{q.prompt}&rdquo;
                  </p>
                  <div className="mt-3 grid sm:grid-cols-2 gap-2">
                    {q.options.map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => handleOwsQuizAnswer(q, oIdx)}
                        className={`text-left px-3.5 py-2.5 rounded-lg border text-sm flex items-center justify-between ${
                          answered && oIdx === q.correctIndex
                            ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold'
                            : answered && chosen === oIdx
                            ? 'border-rose-600 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200'
                            : 'border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40 text-slate-800 dark:text-slate-200 hover:border-slate-400'
                        }`}
                      >
                        <span>
                          ({String.fromCharCode(65 + oIdx)}) {opt}
                        </span>
                        {answered && oIdx === q.correctIndex && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        )}
                      </button>
                    ))}
                  </div>
                  {answered && (
                    <div className="mt-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/70 text-xs sm:text-sm space-y-1">
                      <p className="text-slate-800 dark:text-slate-200">
                        <strong>Answer:</strong> {q.word} ({q.root}) — &ldquo;{q.example}&rdquo;
                      </p>
                      <p className="text-amber-800 dark:text-amber-300 font-medium">
                        <strong>Hindi:</strong> {q.hindiNote}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <>
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative flex-1 min-w-[220px]">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search substitution, Hindi meaning, or root..."
                    className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setOnlyRepeated((v) => !v)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold border ${
                    onlyRepeated
                      ? 'bg-amber-500 text-slate-950 border-transparent'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  PYQ Repeated Only
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                {owsGroups.map((grp) => (
                  <button
                    key={grp}
                    type="button"
                    onClick={() => setSelectedGroup(grp)}
                    className={`px-2.5 py-1.5 rounded-md text-xs font-medium border ${
                      selectedGroup === grp
                        ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-300 font-semibold'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {grp}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredOws.map((item) => {
                const saved = isBookmarked(item.id);
                return (
                  <div
                    key={item.id}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-col justify-between gap-2"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                            {item.word}
                          </h2>
                          <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                            {item.relatedGroup} · Root: {item.root}
                            {item.pyqExam ? ` · ${item.pyqExam} PYQ` : ''}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            toggleBookmark({
                              itemId: item.id,
                              itemType: 'ows',
                              title: item.word,
                              subtitle: `${item.meaningEn} — ${item.meaningHi}`,
                            })
                          }
                          className={`p-1.5 rounded-md border ${
                            saved
                              ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300'
                              : 'border-slate-200 dark:border-slate-700 text-slate-400'
                          }`}
                        >
                          <Bookmark className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="mt-2 text-sm text-slate-800 dark:text-slate-200">
                        {item.meaningEn}
                      </p>
                      <p className="mt-1 text-xs font-medium text-amber-800 dark:text-amber-300">
                        Hindi: {item.meaningHi}
                      </p>
                    </div>
                    <p className="text-xs italic text-slate-600 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                      "{item.example}"
                    </p>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Idioms &amp; Proverbs ({IDIOMS_DB.length} Entries)
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Includes {IDIOMS_WITH_TRICKS.length} idioms with easy memory tricks, Hindi meanings, similar expressions &amp; {REPEATED_IDIOMS.length} PYQ-repeated entries.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setIdiomTab('browse')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold border ${
              idiomTab === 'browse'
                ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            Browse {IDIOMS_DB.length} Idioms
          </button>
          <button
            type="button"
            onClick={() => setIdiomTab('pyq-quiz')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold border ${
              idiomTab === 'pyq-quiz'
                ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            PYQ Idiom Quiz ({IDIOM_PYQS.length})
          </button>
        </div>
      </div>

      {idiomTab === 'pyq-quiz' ? (
        <div className="space-y-4">
          {IDIOM_PYQS.map((q, idx) => {
            const chosen = quizAnswers[q.id];
            const answered = chosen !== undefined;
            return (
              <div
                key={q.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5"
              >
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  Idiom Q{idx + 1} · {q.difficulty} · {q.sourceType} · {q.examHint}
                </div>
                <p className="mt-2 text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100">
                  {q.prompt}
                </p>
                <div className="mt-3 grid sm:grid-cols-2 gap-2">
                  {q.options.map((opt, oIdx) => (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() => handleQuizAnswer(q, oIdx)}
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
        <>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Search idiom, proverb, Hindi meaning, or expression..."
                  className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  setOnlyTricks((v) => !v);
                  setPage(1);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border ${
                  onlyTricks
                    ? 'bg-amber-500 text-slate-950 border-transparent'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <Lightbulb className="w-3.5 h-3.5" />
                With Memory Tricks ({IDIOMS_WITH_TRICKS.length})
              </button>

              <button
                type="button"
                onClick={() => {
                  setOnlyRepeated((v) => !v);
                  setPage(1);
                }}
                className={`px-3 py-2 rounded-lg text-xs font-semibold border ${
                  onlyRepeated
                    ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                PYQ Repeated ({REPEATED_IDIOMS.length})
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              {idiomCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedGroup(cat);
                    setPage(1);
                  }}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium border ${
                    selectedGroup === cat
                      ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-300 font-semibold'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="font-mono text-xs text-slate-500 dark:text-slate-400">
            Showing {visibleIdioms.length} of {filteredIdioms.length} matching idioms (Page {safeIdiomPage} / {totalIdiomPages})
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {visibleIdioms.map((item) => {
              const saved = isBookmarked(item.id);
              return (
                <div
                  key={item.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-col justify-between gap-2.5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h2 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                          {item.idiom}
                        </h2>
                        <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          {item.category}
                          {item.pyqExam ? ` · ${item.pyqExam} PYQ` : ''}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          toggleBookmark({
                            itemId: item.id,
                            itemType: 'idiom',
                            title: item.idiom,
                            subtitle: `${item.meaningEn} — ${item.meaningHi}`,
                          })
                        }
                        className={`p-1.5 rounded-md border ${
                          saved
                            ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300'
                            : 'border-slate-200 dark:border-slate-700 text-slate-400'
                        }`}
                      >
                        <Bookmark className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="mt-2 text-sm text-slate-800 dark:text-slate-200">
                      {item.meaningEn}
                    </p>
                    <p className="mt-1 text-xs font-medium text-amber-800 dark:text-amber-300">
                      Hindi: {item.meaningHi}
                    </p>
                    <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
                      <strong>Similar:</strong> {item.similarExpressions}
                    </p>
                    {item.memoryTrick && (
                      <div className="mt-2 p-2.5 rounded-lg bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/40 text-xs text-amber-950 dark:text-amber-200 flex items-start gap-2">
                        <Lightbulb className="w-3.5 h-3.5 mt-0.5 text-amber-600 shrink-0" />
                        <span>
                          <strong>Memory Trick:</strong> {item.memoryTrick}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {totalIdiomPages > 1 && (
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                disabled={safeIdiomPage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold disabled:opacity-40"
              >
                Previous
              </button>
              <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
                Page {safeIdiomPage} of {totalIdiomPages}
              </span>
              <button
                type="button"
                disabled={safeIdiomPage >= totalIdiomPages}
                onClick={() => setPage((p) => Math.min(totalIdiomPages, p + 1))}
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
