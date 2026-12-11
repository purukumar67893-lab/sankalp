import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileText,
  RotateCw,
  Search,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import {
  CefrLevel,
  OXFORD_3000_LEVEL_COUNTS,
  OXFORD_3000_WORDS,
} from '../data/oxford3000';
import {
  OXFORD_3000_ENRICHMENT,
  OXFORD_3000_QUESTIONS,
  OxfordQuizQuestion,
} from '../data/oxford3000Enrichment';
import { PYQ_REPEATED_VOCAB, VOCABULARY_DB, VOCAB_GROUPS } from '../data/vocabulary';
import { VocabEntry } from '../types';

const PAGE_SIZE = 24;
const OXFORD_PAGE_SIZE = 36;
const ENRICHED_OXFORD_COUNT = OXFORD_3000_WORDS.filter(
  (w) => Boolean(OXFORD_3000_ENRICHMENT[w.headword.toLowerCase()])
).length;

function renderFormattedPrompt(text: string) {
  const parts = text.split(/\*\*([^*]+)\*\*/g);
  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <strong key={idx} className="font-bold text-amber-700 dark:text-amber-300">
        {part}
      </strong>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

interface VocabularyHubProps {
  onOpenPdf?: (bookId: string, page?: number) => void;
}

export function VocabularyHub({ onOpenPdf }: VocabularyHubProps) {
  const [selectedGroup, setSelectedGroup] = useState<'All' | VocabEntry['group']>('All');
  const [onlyRepeated, setOnlyRepeated] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState<
    'directory' | 'flashcards' | 'oxford3000' | 'oxford3000-quiz'
  >('directory');
  const [cardIndex, setCardIndex] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);
  const [oxfordLevel, setOxfordLevel] = useState<'All' | CefrLevel>('All');
  const [oxfordSearch, setOxfordSearch] = useState('');
  const [oxfordOnlyEnriched, setOxfordOnlyEnriched] = useState(false);
  const [oxfordPage, setOxfordPage] = useState(1);

  const [quizCefrFilter, setQuizCefrFilter] = useState<'All' | CefrLevel>('All');
  const [quizCategoryFilter, setQuizCategoryFilter] = useState<
    'All' | OxfordQuizQuestion['category']
  >('All');
  const [oxfordQuizAnswers, setOxfordQuizAnswers] = useState<Record<string, number>>({});

  const {
    vocabProgress,
    updateVocabMastery,
    toggleBookmark,
    isBookmarked,
    incrementDailyProgress,
    recordMistake,
  } = useStudy();

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return VOCABULARY_DB.filter((item) => {
      if (onlyRepeated && !item.isRepeatedPyq) return false;
      if (selectedGroup !== 'All' && item.group !== selectedGroup) return false;
      if (!q) return true;
      return (
        item.word.toLowerCase().includes(q) ||
        item.meaningEn.toLowerCase().includes(q) ||
        item.meaningHi.includes(q) ||
        item.synonym.toLowerCase().includes(q) ||
        item.antonym.toLowerCase().includes(q) ||
        item.rootExplanation.toLowerCase().includes(q)
      );
    });
  }, [onlyRepeated, searchQuery, selectedGroup]);

  const filteredOxford = useMemo(() => {
    const q = oxfordSearch.trim().toLowerCase();
    return OXFORD_3000_WORDS.filter((item) => {
      const rich = OXFORD_3000_ENRICHMENT[item.headword.toLowerCase()];
      if (oxfordOnlyEnriched && !rich) return false;
      if (oxfordLevel !== 'All' && !item.levels.includes(oxfordLevel)) return false;
      if (!q) return true;
      return (
        item.word.toLowerCase().includes(q) ||
        item.headword.toLowerCase().includes(q) ||
        item.grammarInfo.toLowerCase().includes(q) ||
        (rich?.meaningEn.toLowerCase().includes(q) ?? false) ||
        (rich?.meaningHi.includes(q) ?? false) ||
        (rich?.synonym.toLowerCase().includes(q) ?? false)
      );
    });
  }, [oxfordLevel, oxfordSearch, oxfordOnlyEnriched]);

  const filteredOxfordQuiz = useMemo(() => {
    return OXFORD_3000_QUESTIONS.filter((q) => {
      if (quizCefrFilter !== 'All' && q.cefrLevel !== quizCefrFilter) return false;
      if (quizCategoryFilter !== 'All' && q.category !== quizCategoryFilter) return false;
      return true;
    });
  }, [quizCefrFilter, quizCategoryFilter]);

  const oxfordQuizAttempted = filteredOxfordQuiz.filter(
    (q) => oxfordQuizAnswers[q.id] !== undefined
  ).length;
  const oxfordQuizCorrect = filteredOxfordQuiz.filter(
    (q) => oxfordQuizAnswers[q.id] === q.correctIndex
  ).length;

  const oxfordTotalPages = Math.max(1, Math.ceil(filteredOxford.length / OXFORD_PAGE_SIZE));
  const safeOxfordPage = Math.min(oxfordPage, oxfordTotalPages);
  const oxfordPageItems = filteredOxford.slice(
    (safeOxfordPage - 1) * OXFORD_PAGE_SIZE,
    safeOxfordPage * OXFORD_PAGE_SIZE
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const activeFlashcard = filtered[cardIndex % Math.max(1, filtered.length)];

  const handleRateCard = async (entry: VocabEntry, level: number) => {
    await updateVocabMastery(entry.id, entry.word, level);
    await incrementDailyProgress(1);
    if (viewMode === 'flashcards') {
      setCardFlipped(false);
      setCardIndex((prev) => (prev + 1) % Math.max(1, filtered.length));
    }
  };

  const handleOxfordQuizAnswer = async (q: OxfordQuizQuestion, chosenIdx: number) => {
    setOxfordQuizAnswers((prev) => ({ ...prev, [q.id]: chosenIdx }));
    await incrementDailyProgress(1);
    if (chosenIdx !== q.correctIndex) {
      await recordMistake({
        questionId: q.id,
        exam: 'CDS',
        topic: `Oxford 3000™ (${q.category} · ${q.cefrLevel})`,
        questionPrompt: q.prompt.replace(/\*\*/g, ''),
        selectedOption: chosenIdx,
        correctOption: q.correctIndex,
        explanation: `${q.explanation} (Hindi: ${q.hindiNote})`,
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Defence Vocabulary &amp; Oxford 3000™ Database
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {VOCABULARY_DB.length.toLocaleString()} root-word &amp; editorial terms ({PYQ_REPEATED_VOCAB.length}{' '}
            PYQ-Repeated), {OXFORD_3000_WORDS.length.toLocaleString()} Oxford 3000™ entries &amp;{' '}
            {OXFORD_3000_QUESTIONS.length} Oxford 3000™ exam MCQs.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setViewMode('directory')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold border whitespace-nowrap shrink-0 ${
              viewMode === 'directory'
                ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            Word Directory
          </button>
          <button
            type="button"
            onClick={() => {
              setViewMode('flashcards');
              setCardIndex(0);
              setCardFlipped(false);
            }}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold border whitespace-nowrap shrink-0 ${
              viewMode === 'flashcards'
                ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            Flashcards
          </button>
          <button
            type="button"
            onClick={() => setViewMode('oxford3000')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold border whitespace-nowrap shrink-0 ${
              viewMode === 'oxford3000'
                ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            Oxford 3000™ ({OXFORD_3000_WORDS.length.toLocaleString()})
          </button>
          <button
            type="button"
            onClick={() => setViewMode('oxford3000-quiz')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold border whitespace-nowrap shrink-0 ${
              viewMode === 'oxford3000-quiz'
                ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            Oxford 3000™ Quiz ({OXFORD_3000_QUESTIONS.length} Qs)
          </button>
          {onOpenPdf && (
            <button
              type="button"
              onClick={() => onOpenPdf('pdf-oxford-3000', 1)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-amber-700 dark:text-amber-400 hover:border-amber-500 whitespace-nowrap shrink-0"
            >
              <FileText className="w-3.5 h-3.5" />
              Oxford 3000 PDF
            </button>
          )}
        </div>
      </div>

      {viewMode !== 'oxford3000' && viewMode !== 'oxford3000-quiz' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[230px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Search word, Hindi meaning, root, synonym, or antonym..."
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setOnlyRepeated((prev) => !prev);
                setPage(1);
              }}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                onlyRepeated
                  ? 'bg-amber-500 text-slate-950 border-transparent'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              PYQ Repeated Only ({PYQ_REPEATED_VOCAB.length})
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
            {(['All', ...VOCAB_GROUPS] as const).map((grp) => (
              <button
                key={grp}
                type="button"
                onClick={() => {
                  setSelectedGroup(grp);
                  setPage(1);
                  setCardIndex(0);
                }}
                className={`px-2.5 py-1.5 rounded-md text-xs font-medium border ${
                  selectedGroup === grp
                    ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-300 font-semibold'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-400'
                }`}
              >
                {grp}
              </button>
            ))}
          </div>
        </div>
      )}

      {viewMode === 'oxford3000-quiz' ? (
        <div className="space-y-5">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {(['All', 'A1', 'A2', 'B1', 'B2'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setQuizCefrFilter(lvl)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                      quizCefrFilter === lvl
                        ? 'bg-amber-500 text-slate-950 border-transparent'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {lvl === 'All' ? 'All Levels' : `CEFR ${lvl}`}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3 font-mono text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                <span>
                  Score: {oxfordQuizCorrect}/{oxfordQuizAttempted || 0} ({filteredOxfordQuiz.length} Qs)
                </span>
                {oxfordQuizAttempted > 0 && (
                  <button
                    type="button"
                    onClick={() => setOxfordQuizAnswers({})}
                    className="font-sans font-semibold text-amber-700 dark:text-amber-400 hover:underline"
                  >
                    Reset Answers
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              {(['All', 'Synonym', 'Antonym', 'Parts of Speech', 'Context Usage'] as const).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setQuizCategoryFilter(cat)}
                    className={`px-2.5 py-1.5 rounded-md text-xs font-medium border ${
                      quizCategoryFilter === cat
                        ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-300 font-semibold'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="space-y-4">
            {filteredOxfordQuiz.map((q, idx) => {
              const chosen = oxfordQuizAnswers[q.id];
              const answered = chosen !== undefined;
              return (
                <div
                  key={q.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                    <span>
                      Q{idx + 1} · {q.category} · CEFR {q.cefrLevel} · {q.difficulty} · Oxford p.{q.pdfPage}
                    </span>
                    {onOpenPdf && (
                      <button
                        type="button"
                        onClick={() => onOpenPdf('pdf-oxford-3000', q.pdfPage)}
                        className="font-sans text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline"
                      >
                        Open PDF p.{q.pdfPage} →
                      </button>
                    )}
                  </div>

                  <p className="mt-2.5 text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                    {renderFormattedPrompt(q.prompt)}
                  </p>

                  <div className="mt-3 grid sm:grid-cols-2 gap-2">
                    {q.options.map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => handleOxfordQuizAnswer(q, oIdx)}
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
                    <div className="mt-3 p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/70 text-xs sm:text-sm space-y-1">
                      <p className="text-slate-800 dark:text-slate-200">
                        <strong>Explanation:</strong> {q.explanation}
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
        </div>
      ) : viewMode === 'oxford3000' ? (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[230px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={oxfordSearch}
                  onChange={(e) => {
                    setOxfordSearch(e.target.value);
                    setOxfordPage(1);
                  }}
                  placeholder="Search Oxford 3000 words, English/Hindi meanings, POS (n., v., adj.)..."
                  className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  setOxfordOnlyEnriched((v) => !v);
                  setOxfordPage(1);
                }}
                className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                  oxfordOnlyEnriched
                    ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                With Full Notes Only ({ENRICHED_OXFORD_COUNT})
              </button>

              <div className="flex flex-wrap gap-1.5">
                {(['All', 'A1', 'A2', 'B1', 'B2'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => {
                      setOxfordLevel(lvl);
                      setOxfordPage(1);
                    }}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                      oxfordLevel === lvl
                        ? 'bg-amber-500 text-slate-950 border-transparent'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {lvl === 'All'
                      ? `All (${OXFORD_3000_WORDS.length.toLocaleString()})`
                      : `${lvl} (${OXFORD_3000_LEVEL_COUNTS[lvl].toLocaleString()})`}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs font-mono text-slate-600 dark:text-slate-400 tabular-nums">
              <span>
                Showing {oxfordPageItems.length} of {filteredOxford.length.toLocaleString()} Oxford 3000™ entries · Page {safeOxfordPage}/{oxfordTotalPages}
              </span>
              {onOpenPdf && (
                <button
                  type="button"
                  onClick={() => onOpenPdf('pdf-oxford-3000', oxfordPageItems[0]?.page || 1)}
                  className="font-sans text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline"
                >
                  View current page in Oxford 3000 PDF →
                </button>
              )}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {oxfordPageItems.map((item) => {
              const saved = isBookmarked(item.id);
              const rich = OXFORD_3000_ENRICHMENT[item.headword.toLowerCase()];
              return (
                <div
                  key={item.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-col justify-between gap-2.5"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] text-amber-700 dark:text-amber-400 tabular-nums">
                          CEFR {item.levels.join(' / ')} · PDF p.{item.page}
                        </p>
                        <h2 className="mt-0.5 font-display text-lg font-bold text-slate-900 dark:text-white truncate">
                          {item.word}
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          toggleBookmark({
                            itemId: item.id,
                            itemType: 'vocab',
                            title: item.word,
                            subtitle: rich
                              ? `${rich.meaningEn} (${rich.meaningHi})`
                              : `Oxford 3000 (${item.grammarInfo})`,
                          })
                        }
                        className={`p-1.5 rounded-md border shrink-0 ${
                          saved
                            ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300'
                            : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:text-slate-700'
                        }`}
                        aria-label={`Bookmark ${item.word}`}
                      >
                        <Bookmark className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-xs font-mono text-slate-600 dark:text-slate-300">
                      {item.grammarInfo || 'Core Oxford 3000™ Entry'}
                    </p>

                    {rich && (
                      <div className="space-y-1.5 pt-1 text-xs">
                        <p className="text-slate-800 dark:text-slate-200 leading-snug">
                          {rich.meaningEn}
                        </p>
                        <p className="font-medium text-amber-800 dark:text-amber-300">
                          Hindi: {rich.meaningHi}
                        </p>
                        <p className="text-slate-600 dark:text-slate-400">
                          <strong>Syn:</strong> {rich.synonym} · <strong>Ant:</strong> {rich.antonym}
                        </p>
                        <p className="italic text-slate-600 dark:text-slate-300">
                          &ldquo;{rich.example}&rdquo;
                        </p>
                        {rich.examTip && (
                          <p className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                            Exam Tip: {rich.examTip}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {onOpenPdf && (
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                      <button
                        type="button"
                        onClick={() => onOpenPdf('pdf-oxford-3000', item.page)}
                        className="font-medium text-amber-700 dark:text-amber-400 hover:underline"
                      >
                        Open PDF p.{item.page} →
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {oxfordTotalPages > 1 && (
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                disabled={safeOxfordPage <= 1}
                onClick={() => setOxfordPage((p) => Math.max(1, p - 1))}
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold disabled:opacity-40"
              >
                Previous
              </button>
              <span className="font-mono text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                Page {safeOxfordPage} of {oxfordTotalPages}
              </span>
              <button
                type="button"
                disabled={safeOxfordPage >= oxfordTotalPages}
                onClick={() => setOxfordPage((p) => Math.min(oxfordTotalPages, p + 1))}
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </div>
      ) : viewMode === 'flashcards' && activeFlashcard ? (
        <div className="max-w-2xl mx-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
            <span>
              Card {(cardIndex % filtered.length) + 1} of {filtered.length} · {activeFlashcard.group}
            </span>
            <span>
              {activeFlashcard.isRepeatedPyq ? 'PYQ Repeated' : 'Editorial / Root'}
            </span>
          </div>

          <div
            onClick={() => setCardFlipped((f) => !f)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') setCardFlipped((f) => !f);
            }}
            className="cursor-pointer min-h-[210px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-6 flex flex-col justify-center items-center text-center"
          >
            <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
              {activeFlashcard.word}
            </h2>
            <p className="mt-2 font-mono text-xs text-slate-500 dark:text-slate-400">
              Root: {activeFlashcard.rootExplanation}
            </p>

            {cardFlipped ? (
              <div className="mt-5 space-y-2 text-sm max-w-lg">
                <p className="text-slate-900 dark:text-slate-100 font-medium">
                  {activeFlashcard.meaningEn}
                </p>
                <p className="text-amber-800 dark:text-amber-300 font-medium">
                  Hindi: {activeFlashcard.meaningHi}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Synonym: {activeFlashcard.synonym} · Antonym: {activeFlashcard.antonym}
                </p>
                <p className="text-xs italic text-slate-600 dark:text-slate-300 pt-1">
                  "{activeFlashcard.example}"
                </p>
              </div>
            ) : (
              <p className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 dark:text-amber-400">
                <RotateCw className="w-3.5 h-3.5" />
                Click card to reveal meaning, Hindi, synonym &amp; example
              </p>
            )}
          </div>

          <div className="space-y-2">
            <p className="text-xs font-mono text-center text-slate-500 dark:text-slate-400">
              Rate recall to schedule next spaced-repetition review:
            </p>
            <div className="grid grid-cols-5 gap-2">
              {[
                { lvl: 1, label: '1 · Hard (1d)' },
                { lvl: 2, label: '2 · Weak (2d)' },
                { lvl: 3, label: '3 · Fair (5d)' },
                { lvl: 4, label: '4 · Good (10d)' },
                { lvl: 5, label: '5 · Master (21d)' },
              ].map((btn) => (
                <button
                  key={btn.lvl}
                  type="button"
                  onClick={() => handleRateCard(activeFlashcard, btn.lvl)}
                  className="py-2 px-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-amber-500 hover:text-slate-950 hover:border-transparent transition-colors"
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={() => {
                setCardFlipped(false);
                setCardIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium"
            >
              <ChevronLeft className="w-4 h-4" /> Previous
            </button>
            <button
              type="button"
              onClick={() => {
                setCardFlipped(false);
                setCardIndex((prev) => (prev + 1) % filtered.length);
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between text-xs font-mono text-slate-600 dark:text-slate-400">
            <span>
              Showing {pageItems.length} of {filtered.length.toLocaleString()} matching words (Page {safePage} / {totalPages})
            </span>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
            {pageItems.map((entry) => {
              const saved = isBookmarked(entry.id);
              const progress = vocabProgress[entry.id];
              return (
                <div
                  key={entry.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                          {entry.word}
                        </h2>
                        <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          {entry.group} {entry.isRepeatedPyq ? '· PYQ Repeated' : ''}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          toggleBookmark({
                            itemId: entry.id,
                            itemType: 'vocab',
                            title: entry.word,
                            subtitle: `${entry.meaningEn} — ${entry.meaningHi}`,
                          })
                        }
                        className={`p-1.5 rounded-md border ${
                          saved
                            ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300'
                            : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:text-slate-700'
                        }`}
                        aria-label={`Bookmark ${entry.word}`}
                      >
                        <Bookmark className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="mt-2 text-sm text-slate-800 dark:text-slate-200">
                      {entry.meaningEn}
                    </p>
                    <p className="mt-1 text-xs font-medium text-amber-800 dark:text-amber-300">
                      Hindi: {entry.meaningHi}
                    </p>
                    <div className="mt-2 text-xs text-slate-600 dark:text-slate-400 space-y-0.5">
                      <p>
                        <strong>Syn:</strong> {entry.synonym} · <strong>Ant:</strong> {entry.antonym}
                      </p>
                      <p>
                        <strong>Root:</strong> {entry.rootExplanation}
                      </p>
                    </div>
                    <p className="mt-2 text-xs italic text-slate-600 dark:text-slate-300">
                      "{entry.example}"
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {progress ? `Mastery ${progress.masteryLevel}/5 · Rev ${progress.nextReviewDate}` : 'Rate recall:'}
                    </span>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => handleRateCard(entry, lvl)}
                          className={`w-6 h-6 rounded text-[11px] font-mono font-semibold border ${
                            progress?.masteryLevel === lvl
                              ? 'bg-emerald-600 text-white border-transparent'
                              : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-amber-500'
                          }`}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold disabled:opacity-40"
              >
                Previous
              </button>
              <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
                Page {safePage} of {totalPages}
              </span>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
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
