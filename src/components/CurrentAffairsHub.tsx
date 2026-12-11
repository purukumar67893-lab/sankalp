import React, { useMemo, useState } from 'react';
import { Bookmark, CheckCircle2, ExternalLink, Globe, Search, ShieldCheck } from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { CURRENT_AFFAIRS_2026, CURRENT_AFFAIRS_QUIZ } from '../data/currentAffairs';
import { CurrentAffairItem, PracticeMCQ } from '../types';

const CA_CATEGORIES: ('All' | CurrentAffairItem['category'])[] = [
  'All',
  'Defence Current Affairs',
  'Awards',
  'Summits',
  'Appointments',
  'International Affairs',
  'Indian Polity & Economy',
  'Environment',
];

export function CurrentAffairsHub() {
  const [caTab, setCaTab] = useState<'dossiers' | 'quiz'>('dossiers');
  const [selectedCat, setSelectedCat] = useState<'All' | CurrentAffairItem['category']>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [verifyQuery, setVerifyQuery] = useState('');
  const [verifyLoading, setVerifyLoading] = useState(false);
  const [verifyResult, setVerifyResult] = useState<{
    summary: string;
    sources: { title: string; uri: string }[];
  } | null>(null);
  const [verifyError, setVerifyError] = useState<string | null>(null);

  const { toggleBookmark, isBookmarked, recordMistake, incrementDailyProgress } = useStudy();

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CURRENT_AFFAIRS_2026.filter((item) => {
      if (selectedCat !== 'All' && item.category !== selectedCat) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.subCategory.toLowerCase().includes(q) ||
        item.hindiNote.includes(q)
      );
    });
  }, [searchQuery, selectedCat]);

  const quizAttempted = CURRENT_AFFAIRS_QUIZ.filter(
    (q) => quizAnswers[q.id] !== undefined
  ).length;
  const quizCorrect = CURRENT_AFFAIRS_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  const handleCaQuizAnswer = async (q: PracticeMCQ, chosenIdx: number) => {
    setQuizAnswers((prev) => ({ ...prev, [q.id]: chosenIdx }));
    await incrementDailyProgress(1);
    if (chosenIdx !== q.correctIndex) {
      await recordMistake({
        questionId: q.id,
        exam: 'CDS',
        topic: `Current Affairs & GK (${q.examHint || '2026'})`,
        questionPrompt: q.prompt,
        selectedOption: chosenIdx,
        correctOption: q.correctIndex,
        explanation: `${q.explanation} (Hindi: ${q.hindiNote})`,
      });
    }
  };

  const handleVerifyLive = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!verifyQuery.trim()) return;
    setVerifyLoading(true);
    setVerifyError(null);
    try {
      const res = await fetch('/api/gemini/current-affairs-verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ queryText: verifyQuery.trim() }),
      });
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.error || 'Verification service unavailable.');
      }
      const data = await res.json();
      setVerifyResult({
        summary: data.summary || '',
        sources: data.sources || [],
      });
    } catch (err) {
      setVerifyError(err instanceof Error ? err.message : 'Unable to verify topic.');
    } finally {
      setVerifyLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Current Affairs 2026 &amp; Defence GK Dossier
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {CURRENT_AFFAIRS_2026.length} structured briefs across Defence Exercises, Commands, Awards, Summits, Appointments, Polity &amp; Environment plus {CURRENT_AFFAIRS_QUIZ.length} practice MCQs.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setCaTab('dossiers')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold border ${
              caTab === 'dossiers'
                ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            Dossiers ({CURRENT_AFFAIRS_2026.length})
          </button>
          <button
            type="button"
            onClick={() => setCaTab('quiz')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold border ${
              caTab === 'quiz'
                ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            Defence GK &amp; CA Quiz ({CURRENT_AFFAIRS_QUIZ.length} Qs)
          </button>
        </div>
      </div>

      {/* Live Google Search Grounded Verification Widget */}
      <div className="bg-slate-900 text-white border border-slate-800 rounded-xl p-5 space-y-3">
        <div className="flex items-center gap-2 text-amber-400 text-xs font-mono uppercase tracking-wider">
          <Globe className="w-4 h-4" />
          Live 2026 Current Affairs Fact-Check (Google Search Grounding)
        </div>
        <form onSubmit={handleVerifyLive} className="flex flex-wrap gap-2.5">
          <input
            type="text"
            value={verifyQuery}
            onChange={(e) => setVerifyQuery(e.target.value)}
            placeholder="Verify latest 2026 appointment, military exercise, Padma awardee, or Ramsar site..."
            className="flex-1 min-w-[240px] px-3.5 py-2 rounded-lg bg-slate-800 border border-slate-700 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-amber-500"
          />
          <button
            type="submit"
            disabled={verifyLoading || !verifyQuery.trim()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-500 text-slate-950 text-xs font-semibold hover:bg-amber-400 disabled:opacity-50"
          >
            <ShieldCheck className="w-4 h-4" />
            {verifyLoading ? 'Verifying...' : 'Verify Fact'}
          </button>
        </form>

        {verifyError && (
          <p className="text-xs text-rose-400">{verifyError}</p>
        )}

        {verifyResult && (
          <div className="mt-2 p-4 rounded-lg bg-slate-800/80 border border-slate-700 space-y-2.5 text-sm">
            <p className="text-slate-100 whitespace-pre-line leading-relaxed">
              {verifyResult.summary}
            </p>
            {verifyResult.sources.length > 0 && (
              <div className="pt-2 border-t border-slate-700">
                <p className="font-mono text-[11px] uppercase text-slate-400 mb-1.5">
                  Verified Sources
                </p>
                <div className="flex flex-wrap gap-2">
                  {verifyResult.sources.map((src, idx) => (
                    <a
                      key={idx}
                      href={src.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-900 border border-slate-700 text-xs text-amber-300 hover:border-amber-500"
                    >
                      <span>{src.title}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {caTab === 'quiz' ? (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs text-slate-600 dark:text-slate-300 tabular-nums">
              Score: {quizCorrect}/{quizAttempted} answered ({CURRENT_AFFAIRS_QUIZ.length} Defence GK &amp; CA Questions)
            </span>
            {quizAttempted > 0 && (
              <button
                type="button"
                onClick={() => setQuizAnswers({})}
                className="text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline"
              >
                Reset Quiz
              </button>
            )}
          </div>

          {CURRENT_AFFAIRS_QUIZ.map((q, idx) => {
            const chosen = quizAnswers[q.id];
            const answered = chosen !== undefined;
            return (
              <div
                key={q.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5"
              >
                <p className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  GK Q{idx + 1} · {q.difficulty} · {q.sourceType}
                  {q.examHint ? ` · ${q.examHint}` : ''}
                </p>
                <p className="mt-2 text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100">
                  {q.prompt}
                </p>
                <div className="mt-3 grid sm:grid-cols-2 gap-2">
                  {q.options.map((opt, oIdx) => (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() => handleCaQuizAnswer(q, oIdx)}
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
      ) : (
        <>
          {/* Category & Search Filter */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3">
            <div className="relative max-w-lg">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by exercise, regiment, award, summit, treaty, or Ramsar site..."
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              {CA_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCat(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                    selectedCat === cat
                      ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Dossiers Grid */}
          <div className="grid lg:grid-cols-2 gap-4">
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
                        <p className="font-mono text-[11px] text-amber-700 dark:text-amber-400">
                          {item.category} · {item.subCategory} · {item.dateOfInfo}
                        </p>
                        <h2 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                          {item.title}
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          toggleBookmark({
                            itemId: item.id,
                            itemType: 'current_affairs',
                            title: item.title,
                            subtitle: `${item.category} (${item.dateOfInfo}) — ${item.summary.slice(0, 100)}`,
                          })
                        }
                        className={`p-1.5 rounded-md border ${
                          saved
                            ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300'
                            : 'border-slate-200 dark:border-slate-700 text-slate-400'
                        }`}
                      >
                        <Bookmark className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="mt-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {item.summary}
                    </p>
                    <p className="mt-2 text-xs font-medium text-amber-800 dark:text-amber-300">
                      Hindi: {item.hindiNote}
                    </p>

                    {item.structuredMeta && (
                      <div className="mt-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 grid sm:grid-cols-2 gap-1.5 text-xs text-slate-700 dark:text-slate-300">
                        {item.structuredMeta.countries && (
                          <p><strong>Countries:</strong> {item.structuredMeta.countries}</p>
                        )}
                        {item.structuredMeta.force && (
                          <p><strong>Force:</strong> {item.structuredMeta.force}</p>
                        )}
                        {item.structuredMeta.who && (
                          <p><strong>Who:</strong> {item.structuredMeta.who}</p>
                        )}
                        {item.structuredMeta.where && (
                          <p><strong>Where:</strong> {item.structuredMeta.where}</p>
                        )}
                        {item.structuredMeta.when && (
                          <p><strong>When:</strong> {item.structuredMeta.when}</p>
                        )}
                        {item.structuredMeta.objective && (
                          <p className="sm:col-span-2">
                            <strong>Objective:</strong> {item.structuredMeta.objective}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    <span>Ref: {item.reference}</span>
                    <span>{item.examRelevance}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
