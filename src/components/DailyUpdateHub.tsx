import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Bookmark,
  Calendar,
  CheckCircle2,
  ExternalLink,
  FileText,
  Globe,
  RefreshCw,
  ShieldAlert,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import {
  DailyPracticeQuestion,
  buildDailyEdition,
  getLocalDateKey,
} from '../data/dailyUpdates';
import { GRAMMAR_BOOK_REFERENCES } from '../data/pdfLibrary';
import { NavSectionId } from '../types';

interface LiveDailyBriefing {
  dateKey: string;
  generatedAt: string;
  headline: string;
  defenceUpdates: {
    title: string;
    category: string;
    summary: string;
    hindiNote: string;
    examRelevance: string;
  }[];
  editorialTheme: {
    title: string;
    source: string;
    summary: string;
    centralIdea: string;
  };
  sources: { uri: string; title: string }[];
}

interface DailyUpdateHubProps {
  onNavigate: (section: NavSectionId) => void;
  onOpenPdf?: (bookId: string, page?: number) => void;
}

const LIVE_DAILY_CACHE_KEY = 'sda_live_daily_briefing_v1';

export function DailyUpdateHub({ onNavigate, onOpenPdf }: DailyUpdateHubProps) {
  const [dateKey, setDateKey] = useState<string>(() => getLocalDateKey());
  const [liveBriefing, setLiveBriefing] = useState<LiveDailyBriefing | null>(() => {
    try {
      const raw = localStorage.getItem(LIVE_DAILY_CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as LiveDailyBriefing;
      return parsed.dateKey === getLocalDateKey() ? parsed : null;
    } catch {
      return null;
    }
  });
  const [liveLoading, setLiveLoading] = useState(false);
  const [liveError, setLiveError] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const { toggleBookmark, isBookmarked, recordMistake, incrementDailyProgress } = useStudy();

  const edition = useMemo(() => buildDailyEdition(dateKey), [dateKey]);

  // Automatically roll over at midnight or when tab regains focus on a new day
  useEffect(() => {
    const syncDate = () => {
      const current = getLocalDateKey();
      setDateKey((prev) => (prev !== current ? current : prev));
    };
    const interval = window.setInterval(syncDate, 60_000);
    window.addEventListener('focus', syncDate);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener('focus', syncDate);
    };
  }, []);

  const fetchLiveBriefing = useCallback(
    async (force = false) => {
      setLiveLoading(true);
      setLiveError(null);
      try {
        const res = await fetch('/api/daily-briefing', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ dateKey, force }),
        });
        const body = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(body.error || 'Unable to load today’s live briefing.');
        }
        if (body.briefing) {
          setLiveBriefing(body.briefing as LiveDailyBriefing);
          try {
            localStorage.setItem(LIVE_DAILY_CACHE_KEY, JSON.stringify(body.briefing));
          } catch {
            // ignore storage errors
          }
        }
      } catch (err) {
        setLiveError(err instanceof Error ? err.message : 'Unable to fetch today’s live update.');
      } finally {
        setLiveLoading(false);
      }
    },
    [dateKey]
  );

  // Automatically fetch today's live briefing if not already cached for today
  useEffect(() => {
    if (!liveBriefing || liveBriefing.dateKey !== dateKey) {
      fetchLiveBriefing(false);
    }
  }, [dateKey, liveBriefing, fetchLiveBriefing]);

  const handleSelectQuiz = async (q: DailyPracticeQuestion, idx: number) => {
    if (answers[q.id] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [q.id]: idx }));
    await incrementDailyProgress(1);
    if (idx !== q.correctIndex) {
      await recordMistake({
        questionId: q.id,
        exam: q.exam,
        topic: q.tag,
        questionPrompt: q.prompt,
        selectedOption: idx,
        correctOption: q.correctIndex,
        explanation: q.explanation,
      });
    }
  };

  const solvedQuizCount = edition.quizQuestions.filter((q) => answers[q.id] !== undefined).length;
  const correctQuizCount = edition.quizQuestions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-amber-700 dark:text-amber-400 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            Daily Edition #{edition.editionNumber} · {edition.formattedDate}
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Today&apos;s Daily Study Update
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Automatically refreshes every day with live Defence Current Affairs, fresh Vocabulary, Idioms, Grammar Rule, and a 5-question Practice Set.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => fetchLiveBriefing(true)}
            disabled={liveLoading}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500 text-slate-950 text-xs sm:text-sm font-semibold hover:bg-amber-400 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
          >
            <RefreshCw className={`w-4 h-4 ${liveLoading ? 'animate-spin' : ''}`} />
            {liveLoading ? 'Updating Live...' : 'Refresh Today’s Briefing'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('pdf-library')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-semibold hover:border-amber-500 transition-colors whitespace-nowrap shrink-0"
          >
            <FileText className="w-4 h-4" />
            Open Reference PDFs
          </button>
        </div>
      </div>

      {/* Live Daily Defence & Editorial Briefing */}
      <section className="bg-slate-900 text-white border border-slate-800 rounded-2xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-amber-400">
            <Globe className="w-4 h-4" />
            Live Daily Defence &amp; Editorial Digest ({dateKey})
          </div>
          {liveBriefing && (
            <span className="font-mono text-[11px] text-slate-400">
              Updated {new Date(liveBriefing.generatedAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
            </span>
          )}
        </div>

        {liveError && (
          <div className="p-3.5 rounded-lg bg-rose-950/50 border border-rose-800 text-xs text-rose-200">
            Live news refresh unavailable right now ({liveError}). Showing today&apos;s scheduled study capsule below.
          </div>
        )}

        {liveLoading && !liveBriefing ? (
          <p className="text-sm text-slate-300">Fetching today&apos;s verified defence and editorial updates...</p>
        ) : liveBriefing ? (
          <div className="space-y-4">
            <h2 className="font-display text-xl font-bold text-white">
              {liveBriefing.headline}
            </h2>

            {liveBriefing.defenceUpdates.length > 0 && (
              <div className="grid md:grid-cols-2 gap-3.5">
                {liveBriefing.defenceUpdates.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-slate-800/70 border border-slate-700 space-y-1.5"
                  >
                    <p className="font-mono text-[11px] text-amber-400">{item.category}</p>
                    <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{item.summary}</p>
                    <p className="text-xs text-amber-300">Hindi: {item.hindiNote}</p>
                    <p className="text-[11px] font-mono text-slate-400">{item.examRelevance}</p>
                  </div>
                ))}
              </div>
            )}

            {liveBriefing.editorialTheme?.summary && (
              <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700 space-y-1.5">
                <p className="font-mono text-[11px] text-amber-400">
                  Today&apos;s Editorial Focus · {liveBriefing.editorialTheme.source}
                </p>
                <h3 className="font-display text-base font-bold text-white">
                  {liveBriefing.editorialTheme.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {liveBriefing.editorialTheme.summary}
                </p>
                <p className="text-xs text-emerald-300">
                  <strong>Central Idea:</strong> {liveBriefing.editorialTheme.centralIdea}
                </p>
              </div>
            )}

            {liveBriefing.sources.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="font-mono text-[11px] text-slate-400">Sources:</span>
                {liveBriefing.sources.map((s, idx) => (
                  <a
                    key={idx}
                    href={s.uri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 border border-slate-700 text-xs text-amber-300 hover:border-amber-500"
                  >
                    <span className="truncate max-w-[200px]">{s.title}</span>
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>
                ))}
              </div>
            )}
          </div>
        ) : null}
      </section>

      {/* Daily Words + Daily Idioms & Phrasal Verbs */}
      <section className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Today&apos;s 4 Vocabulary Words
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Daily rotation from 1,250+ root-based words
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('vocabulary')}
              className="text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline"
            >
              Full Word Bank →
            </button>
          </div>

          <div className="grid sm:grid-cols-2 gap-3.5">
            {edition.words.map((w) => {
              const saved = isBookmarked(w.id);
              return (
                <div
                  key={w.id}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-mono text-[11px] text-amber-700 dark:text-amber-400">
                        {w.group}
                      </p>
                      <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                        {w.word}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        toggleBookmark({
                          itemId: w.id,
                          itemType: 'vocab',
                          title: w.word,
                          subtitle: `${w.meaningEn} (${w.meaningHi})`,
                        })
                      }
                      className={`p-1.5 rounded border ${
                        saved
                          ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300'
                          : 'border-slate-200 dark:border-slate-700 text-slate-400'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300">{w.meaningEn}</p>
                  <p className="text-xs text-amber-800 dark:text-amber-300 font-medium">
                    Hindi: {w.meaningHi}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Syn: {w.synonym} · Ant: {w.antonym}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Daily Idioms + Phrasal Verbs + Grammar Spotlight */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Today&apos;s Idioms &amp; Phrasal Verbs
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('idioms')}
                className="text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline"
              >
                All Idioms →
              </button>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {edition.idioms.map((idm) => (
                <div key={idm.id} className="py-2.5 first:pt-0">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {idm.idiom}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{idm.meaningEn}</p>
                  <p className="text-xs text-amber-800 dark:text-amber-300">
                    Hindi: {idm.meaningHi}
                  </p>
                </div>
              ))}
              {edition.phrasalVerbs.map((pv) => (
                <div key={pv.id} className="py-2.5 last:pb-0">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {pv.verb} <span className="font-mono text-[11px] text-slate-400">· Phrasal</span>
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{pv.meaningEn}</p>
                  <p className="text-xs text-amber-800 dark:text-amber-300">
                    Hindi: {pv.meaningHi}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2.5">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[11px] text-amber-700 dark:text-amber-400">
                Today&apos;s Grammar Rule Spotlight
              </p>
              <BookOpen className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            </div>
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              {edition.grammarTopic.title}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {edition.grammarTopic.easyExplanation}
            </p>
            <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
              Hindi: {edition.grammarTopic.hindiExplanation}
            </p>
            <div className="pt-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onNavigate('grammar')}
                className="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 text-xs font-semibold"
              >
                Practice Topic (20 Qs)
              </button>
              <button
                type="button"
                onClick={() => {
                  const wrenRef = (GRAMMAR_BOOK_REFERENCES[edition.grammarTopic.id] || []).find(
                    (r) => r.bookId === 'pdf-wren-and-martin'
                  );
                  if (onOpenPdf) {
                    onOpenPdf('pdf-wren-and-martin', wrenRef?.page || 108);
                  } else {
                    onNavigate('pdf-library');
                  }
                }}
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-amber-500"
              >
                Verify in Wren &amp; Martin PDF
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Daily Curated GK & Editorial Spotlight */}
      <section className="grid md:grid-cols-2 gap-5">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2">
          <p className="font-mono text-[11px] text-amber-700 dark:text-amber-400">
            Daily Defence GK Spotlight · {edition.currentAffair.category}
          </p>
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            {edition.currentAffair.title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {edition.currentAffair.summary}
          </p>
          <p className="text-xs text-amber-800 dark:text-amber-300">
            Hindi: {edition.currentAffair.hindiNote}
          </p>
          <button
            type="button"
            onClick={() => onNavigate('current-affairs')}
            className="text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline pt-1"
          >
            Open Full Current Affairs 2026 Dossier →
          </button>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2">
          <p className="font-mono text-[11px] text-amber-700 dark:text-amber-400">
            Daily Editorial Digest · {edition.editorial.source}
          </p>
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            {edition.editorial.title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {edition.editorial.summaryBrief}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            <strong>Central Idea:</strong> {edition.editorial.centralIdea}
          </p>
          <button
            type="button"
            onClick={() => onNavigate('editorial')}
            className="text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline pt-1"
          >
            Solve Full Editorial &amp; RC MCQs →
          </button>
        </div>
      </section>

      {/* Daily 5-Question Practice Set */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Today&apos;s 5-Question Mixed Drill
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              1 Verified PYQ + 2 Error Spotting + 2 Grammar Drills rotated automatically for {edition.formattedDate}.
            </p>
          </div>
          <span className="font-mono text-xs text-slate-600 dark:text-slate-300">
            Daily Score: {correctQuizCount}/{solvedQuizCount} answered
          </span>
        </div>

        <div className="space-y-4">
          {edition.quizQuestions.map((q, idx) => {
            const chosen = answers[q.id];
            const answered = chosen !== undefined;
            return (
              <div
                key={q.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5"
              >
                <p className="font-mono text-xs text-amber-700 dark:text-amber-400">
                  Daily Q{idx + 1} · {q.tag}
                </p>
                <p className="mt-2 text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100">
                  {q.prompt}
                </p>

                <div className="mt-3 grid sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, oIdx) => {
                    const isCorrect = oIdx === q.correctIndex;
                    const isSel = chosen === oIdx;
                    const cleanOpt = opt.replace(/^\([a-dA-D]\)\s*/, '');
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => handleSelectQuiz(q, oIdx)}
                        className={`text-left px-3.5 py-2.5 rounded-lg border text-sm flex items-center justify-between gap-2 ${
                          answered && isCorrect
                            ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold'
                            : answered && isSel
                            ? 'border-rose-600 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200'
                            : 'border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40 text-slate-800 dark:text-slate-200 hover:border-amber-500'
                        }`}
                      >
                        <span>
                          ({String.fromCharCode(65 + oIdx)}) {cleanOpt}
                        </span>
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
                  <div className="mt-4 p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm space-y-1.5">
                    <p className="text-slate-800 dark:text-slate-200 leading-relaxed">
                      <strong>Explanation:</strong> {q.explanation}
                    </p>
                    {q.hindiNote && (
                      <p className="text-amber-800 dark:text-amber-300 leading-relaxed">
                        <strong>Hindi Note:</strong> {q.hindiNote}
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
