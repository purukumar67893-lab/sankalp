import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  Repeat,
  RotateCcw,
  Target,
  Trash2,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { GRAMMAR_TOPICS } from '../data/grammar';
import { PYQ_ITEMS } from '../data/pyqs';
import { PYQ_REPEATED_VOCAB, VOCABULARY_DB } from '../data/vocabulary';
import { NavSectionId } from '../types';

interface AnalyticsAndRevisionHubProps {
  mode: 'analytics' | 'revision';
  onNavigate: (section: NavSectionId) => void;
}

export function AnalyticsAndRevisionHub({ mode, onNavigate }: AnalyticsAndRevisionHubProps) {
  const {
    profile,
    updateProfileSettings,
    mockAttempts,
    mistakes,
    toggleMistakeResolved,
    bookmarks,
    toggleBookmark,
    vocabProgress,
    updateVocabMastery,
  } = useStudy();

  const [goalInput, setGoalInput] = useState(profile.dailyGoal);
  const [examInput, setExamInput] = useState(profile.targetExam);
  const [mistakeFilter, setMistakeFilter] = useState<'open' | 'resolved' | 'all'>('open');
  const [revisionTab, setRevisionTab] = useState<
    'vocab' | 'mistakes' | 'bookmarks' | 'weekly-grammar' | 'repeated-pyqs'
  >('vocab');

  const sectionAnalytics = useMemo(() => {
    const totals = {
      Grammar: { c: 0, t: 0, nav: 'grammar' as NavSectionId },
      'Error Spotting': { c: 0, t: 0, nav: 'error-spotting' as NavSectionId },
      Vocabulary: { c: 0, t: 0, nav: 'vocabulary' as NavSectionId },
      'Idioms & Proverbs': { c: 0, t: 0, nav: 'idioms' as NavSectionId },
      'One-Word Sub.': { c: 0, t: 0, nav: 'ows' as NavSectionId },
      Comprehension: { c: 0, t: 0, nav: 'comprehension' as NavSectionId },
      Transformation: { c: 0, t: 0, nav: 'grammar' as NavSectionId },
    };

    mockAttempts.forEach((m) => {
      totals.Grammar.c += m.grammarCorrect;
      totals.Grammar.t += m.grammarTotal;
      totals['Error Spotting'].c += m.errorSpottingCorrect;
      totals['Error Spotting'].t += m.errorSpottingTotal;
      totals.Vocabulary.c += m.vocabCorrect;
      totals.Vocabulary.t += m.vocabTotal;
      totals['Idioms & Proverbs'].c += m.idiomsCorrect;
      totals['Idioms & Proverbs'].t += m.idiomsTotal;
      totals['One-Word Sub.'].c += m.owsCorrect;
      totals['One-Word Sub.'].t += m.owsTotal;
      totals.Comprehension.c += m.rcCorrect;
      totals.Comprehension.t += m.rcTotal;
      totals.Transformation.c += m.improvementCorrect;
      totals.Transformation.t += m.improvementTotal;
    });

    return Object.entries(totals).map(([name, val]) => ({
      name,
      correct: val.c,
      total: val.t,
      pct: val.t > 0 ? Math.round((val.c / val.t) * 100) : 0,
      nav: val.nav,
    }));
  }, [mockAttempts]);

  const weakTopics = useMemo(() => {
    return sectionAnalytics.filter((s) => s.total > 0 && s.pct < 65);
  }, [sectionAnalytics]);

  const todayStr = new Date().toISOString().slice(0, 10);
  const dueVocabList = useMemo(() => {
    const dueIds = new Set(
      Object.values(vocabProgress)
        .filter((vp) => vp.nextReviewDate <= todayStr || vp.masteryLevel <= 3)
        .map((vp) => vp.wordId)
    );
    const dueFromProgress = VOCABULARY_DB.filter((v) => dueIds.has(v.id));
    if (dueFromProgress.length >= 12) return dueFromProgress.slice(0, 20);
    // Top up with high-frequency PYQ repeated words not yet mastered
    const unratedPyqs = PYQ_REPEATED_VOCAB.filter((v) => !vocabProgress[v.id]);
    return [...dueFromProgress, ...unratedPyqs].slice(0, 20);
  }, [todayStr, vocabProgress]);

  const filteredMistakes = useMemo(() => {
    if (mistakeFilter === 'open') return mistakes.filter((m) => !m.resolved);
    if (mistakeFilter === 'resolved') return mistakes.filter((m) => m.resolved);
    return mistakes;
  }, [mistakeFilter, mistakes]);

  const repeatedPyqs = useMemo(
    () => PYQ_ITEMS.filter((p) => p.repeatCount >= 3),
    []
  );

  if (mode === 'analytics') {
    const avgAcc =
      mockAttempts.length > 0
        ? Math.round(mockAttempts.reduce((acc, a) => acc + a.accuracyPct, 0) / mockAttempts.length)
        : 0;

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Performance Analysis &amp; Weak-Topic Radar
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Topic-wise accuracy across mocks, mistake diagnosis, and study goal calibration.
            </p>
          </div>
        </div>

        {/* Study Settings Calibration */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-wrap items-end gap-4">
          <div>
            <label className="block text-xs font-mono text-slate-500 dark:text-slate-400 mb-1">
              Target Exam Track
            </label>
            <select
              value={examInput}
              onChange={(e) => setExamInput(e.target.value as typeof examInput)}
              className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100"
            >
              <option value="CDS">CDS</option>
              <option value="AFCAT">AFCAT</option>
              <option value="NDA">NDA</option>
              <option value="ALL">All Three (CDS + AFCAT + NDA)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-500 dark:text-slate-400 mb-1">
              Daily Practice Target (Drills/Day)
            </label>
            <input
              type="number"
              min={5}
              max={200}
              value={goalInput}
              onChange={(e) => setGoalInput(Number(e.target.value))}
              className="w-32 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100"
            />
          </div>

          <button
            type="button"
            onClick={() => updateProfileSettings({ targetExam: examInput, dailyGoal: goalInput })}
            className="px-4 py-2 rounded-lg bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 text-xs font-semibold hover:opacity-90"
          >
            Save Preferences
          </button>

          <div className="ml-auto font-mono text-xs text-slate-600 dark:text-slate-400">
            Tests Logged: {mockAttempts.length} · Avg Accuracy: {mockAttempts.length ? `${avgAcc}%` : '—'}
          </div>
        </div>

        {/* 7-Section Accuracy Breakdown */}
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Topic-Wise Mock Accuracy
            </h2>
            {mockAttempts.length === 0 ? (
              <div className="p-6 rounded-lg bg-slate-50 dark:bg-slate-800/50 text-center space-y-3">
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Attempt at least one CDS, AFCAT, or NDA mock test to populate your 7-section accuracy breakdown.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('mock-test')}
                  className="px-4 py-2 rounded-lg bg-amber-500 text-slate-950 text-xs font-semibold"
                >
                  Take Your First Mock Test
                </button>
              </div>
            ) : (
              <div className="space-y-3.5">
                {sectionAnalytics.map((sec) => (
                  <div key={sec.name} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {sec.name}
                      </span>
                      <span className="font-mono text-slate-600 dark:text-slate-400">
                        {sec.correct}/{sec.total} ({sec.pct}%)
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full transition-all ${
                          sec.pct >= 75
                            ? 'bg-emerald-600'
                            : sec.pct >= 50
                            ? 'bg-amber-500'
                            : 'bg-rose-600'
                        }`}
                        style={{ width: `${sec.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              Weak-Topic Action Queue
            </h2>
            {weakTopics.length === 0 ? (
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {mockAttempts.length === 0
                  ? 'No weak topics flagged yet. Complete a mock or practice drill to diagnose weak areas.'
                  : 'All attempted sections are currently scoring 65% or higher. Keep revising unresolved mistakes!'}
              </p>
            ) : (
              <div className="space-y-2.5">
                {weakTopics.map((w) => (
                  <div
                    key={w.name}
                    className="p-3.5 rounded-lg bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/60 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {w.name} ({w.pct}%)
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {w.correct} right out of {w.total} questions
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate(w.nav)}
                      className="px-3 py-1.5 rounded-md bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 text-xs font-semibold shrink-0"
                    >
                      Drill Now
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                Open Mistakes Logged: {mistakes.filter((m) => !m.resolved).length}
              </p>
              <button
                type="button"
                onClick={() => onNavigate('revision')}
                className="mt-2 w-full py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                Open Smart Revision Centre
              </button>
            </div>
          </div>
        </div>

        {/* Mock History Table */}
        {mockAttempts.length > 0 && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-4">
              Mock Test History Log
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-500 dark:text-slate-400">
                    <th className="py-2 pr-4">Date</th>
                    <th className="py-2 pr-4">Exam</th>
                    <th className="py-2 pr-4">Test Title</th>
                    <th className="py-2 pr-4">Score</th>
                    <th className="py-2 pr-4">Accuracy</th>
                    <th className="py-2">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {mockAttempts.map((m) => (
                    <tr key={m.id}>
                      <td className="py-2.5 pr-4 font-mono text-xs text-slate-500 dark:text-slate-400">
                        {m.createdAtLabel}
                      </td>
                      <td className="py-2.5 pr-4 font-bold text-slate-900 dark:text-white">
                        {m.exam}
                      </td>
                      <td className="py-2.5 pr-4 text-slate-700 dark:text-slate-300">{m.title}</td>
                      <td className="py-2.5 pr-4 font-mono text-xs">
                        {m.correctCount}/{m.totalQuestions}
                      </td>
                      <td className="py-2.5 pr-4 font-mono text-xs font-semibold text-amber-700 dark:text-amber-400">
                        {m.accuracyPct}%
                      </td>
                      <td className="py-2.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                        {Math.floor(m.timeSpentSec / 60)}m {m.timeSpentSec % 60}s
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Smart Revision Centre &amp; Spaced Repetition
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Daily due vocabulary, weekly grammar revision plan, repeated PYQs, mistake resolution, and bookmarks.
          </p>
        </div>
      </div>

      {/* Revision Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'vocab' as const, label: `Daily Vocab Due (${dueVocabList.length})` },
          { id: 'mistakes' as const, label: `Mistake Tracker (${mistakes.filter((m) => !m.resolved).length} Open)` },
          { id: 'bookmarks' as const, label: `Bookmarks (${bookmarks.length})` },
          { id: 'weekly-grammar' as const, label: 'Weekly Grammar Checklist (9)' },
          { id: 'repeated-pyqs' as const, label: `Repeated PYQs (${repeatedPyqs.length})` },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setRevisionTab(t.id)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold border ${
              revisionTab === t.id
                ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {revisionTab === 'vocab' && (
        <div className="grid md:grid-cols-2 gap-4">
          {dueVocabList.map((v) => {
            const prog = vocabProgress[v.id];
            return (
              <div
                key={v.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {v.word}
                  </h2>
                  <span className="font-mono text-[11px] text-amber-700 dark:text-amber-400">
                    {prog ? `Level ${prog.masteryLevel}/5` : 'New High-Yield'}
                  </span>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300">{v.meaningEn}</p>
                <p className="text-xs text-amber-800 dark:text-amber-300">Hindi: {v.meaningHi}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Syn: {v.synonym} · Ant: {v.antonym}
                </p>
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                  <span className="text-xs text-slate-500 dark:text-slate-400">Mark recall:</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => updateVocabMastery(v.id, v.word, lvl)}
                        className="px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700 font-mono text-xs hover:bg-amber-500 hover:text-slate-950 hover:border-transparent"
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
      )}

      {revisionTab === 'mistakes' && (
        <div className="space-y-4">
          <div className="flex gap-2">
            {(['open', 'resolved', 'all'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setMistakeFilter(f)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold border capitalize ${
                  mistakeFilter === f
                    ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {filteredMistakes.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              No mistakes in this view yet. Practice Grammar, Error Spotting, or Mock Tests to track missed rules here automatically.
            </div>
          ) : (
            <div className="space-y-3">
              {filteredMistakes.map((m) => (
                <div
                  key={m.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                    <span className="text-amber-700 dark:text-amber-400">
                      {m.exam} · {m.topic} · Missed {m.attempts}x
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleMistakeResolved(m.id)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded border text-xs font-sans font-semibold ${
                        m.resolved
                          ? 'border-emerald-600 text-emerald-700 dark:text-emerald-400'
                          : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {m.resolved ? <RotateCcw className="w-3 h-3" /> : <CheckCircle2 className="w-3 h-3" />}
                      {m.resolved ? 'Reopen Mistake' : 'Mark Resolved'}
                    </button>
                  </div>
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100 whitespace-pre-line">
                    {m.questionPrompt}
                  </p>
                  <p className="text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-lg">
                    {m.explanation}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {revisionTab === 'bookmarks' && (
        <div className="space-y-3">
          {bookmarks.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              No bookmarks saved yet. Click Save / Bookmark on any PYQ, word, idiom, phrasal verb, editorial, or current affairs card.
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {bookmarks.map((bm) => (
                <div
                  key={bm.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase text-amber-700 dark:text-amber-400 flex items-center gap-1">
                      <Bookmark className="w-3 h-3" /> {bm.itemType}
                    </p>
                    <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white truncate">
                      {bm.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                      {bm.subtitle}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      toggleBookmark({
                        itemId: bm.itemId,
                        itemType: bm.itemType,
                        title: bm.title,
                        subtitle: bm.subtitle,
                      })
                    }
                    className="p-1.5 rounded border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-rose-600"
                    aria-label="Remove bookmark"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {revisionTab === 'weekly-grammar' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Target className="w-4 h-4 text-amber-600" />
            Weekly Grammar Revision Schedule (9 Core Topics)
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {GRAMMAR_TOPICS.map((t, idx) => (
              <div
                key={t.id}
                className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 flex flex-col justify-between gap-2"
              >
                <div>
                  <p className="font-mono text-[11px] text-amber-700 dark:text-amber-400">
                    Day {(idx % 7) + 1} · {t.frequencyRank}
                  </p>
                  <p className="font-semibold text-sm text-slate-900 dark:text-white mt-0.5">
                    {t.title}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{t.hindiTitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('grammar')}
                  className="text-left text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline"
                >
                  Open Rules &amp; 20 Qs →
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {revisionTab === 'repeated-pyqs' && (
        <div className="space-y-3">
          {repeatedPyqs.map((q) => (
            <div
              key={q.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2"
            >
              <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400">
                  <Repeat className="w-3.5 h-3.5" />
                  Repeated {q.repeatCount}x · {q.exam} {q.year} · {q.topic}
                </span>
                <span>{q.sourceType}</span>
              </div>
              <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{q.prompt}</p>
              <p className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold">
                Answer: ({String.fromCharCode(65 + q.correctIndex)}) {q.options[q.correctIndex]}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400">{q.explanation}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
