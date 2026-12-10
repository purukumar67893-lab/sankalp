import React, { useMemo, useState } from 'react';
import { Bookmark, ChevronLeft, ChevronRight, RotateCw, Search } from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { PYQ_REPEATED_VOCAB, VOCABULARY_DB, VOCAB_GROUPS } from '../data/vocabulary';
import { VocabEntry } from '../types';

const PAGE_SIZE = 24;

export function VocabularyHub() {
  const [selectedGroup, setSelectedGroup] = useState<'All' | VocabEntry['group']>('All');
  const [onlyRepeated, setOnlyRepeated] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState<'directory' | 'flashcards'>('directory');
  const [cardIndex, setCardIndex] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);

  const { vocabProgress, updateVocabMastery, toggleBookmark, isBookmarked, incrementDailyProgress } = useStudy();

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

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Defence Vocabulary Database ({VOCABULARY_DB.length.toLocaleString()} Words)
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Root-word clusters (-phobia, -cracy, -cide, -phile), Confusing Pairs, Editorial words &amp;{' '}
            {PYQ_REPEATED_VOCAB.length} PYQ-Repeated terms with Hindi meanings and spaced repetition.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setViewMode('directory')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold border ${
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
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold border ${
              viewMode === 'flashcards'
                ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            Spaced-Repetition Flashcards
          </button>
        </div>
      </div>

      {/* Filters & Search */}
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
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors ${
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

      {viewMode === 'flashcards' && activeFlashcard ? (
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
