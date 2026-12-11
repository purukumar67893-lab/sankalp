import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  Flame,
  Layers,
  Newspaper,
  Shield,
  Target,
  TrendingUp,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { DAILY_EDITORIALS, READING_PASSAGES } from '../data/comprehension';
import { CURRENT_AFFAIRS_2026, CURRENT_AFFAIRS_QUIZ } from '../data/currentAffairs';
import { buildDailyEdition, getLocalDateKey } from '../data/dailyUpdates';
import { ERROR_SPOTTING_QUESTIONS } from '../data/errorSpotting';
import { IDIOMS_DB, IDIOMS_WITH_TRICKS } from '../data/idioms';
import { ONE_WORD_SUBSTITUTIONS } from '../data/oneWord';
import { OXFORD_3000_QUESTIONS } from '../data/oxford3000Enrichment';
import { OXFORD_GRAMMAR_QUESTIONS } from '../data/oxfordGrammarQuestions';
import { BUILTIN_PDF_LIBRARY } from '../data/pdfLibrary';
import { PHRASAL_VERBS } from '../data/phrasalVerbs';
import { PYQ_ITEMS, REPEATED_CONCEPTS_2024_2026 } from '../data/pyqs';
import { VOCABULARY_DB } from '../data/vocabulary';
import { NavSectionId } from '../types';

interface HomeDashboardProps {
  onNavigate: (section: NavSectionId) => void;
  onOpenPdf?: (bookId: string, page?: number) => void;
}

const EXAM_CARDS: {
  id: 'cds' | 'afcat' | 'nda';
  title: string;
  subtitle: string;
  pattern: string;
  image: string;
  alt: string;
}[] = [
  {
    id: 'cds',
    title: 'CDS (I & II) 2026',
    subtitle: 'UPSC Combined Defence Services · IMA, INA, AFA & OTA',
    pattern: '120 English Qs · 2 Hours · Grammar, Idioms, RC & Vocab',
    image: '/src/assets/images/card_cds_officer_1796904243398.jpg',
    alt: 'Indian Army officer cadet briefing in tactical academy hall',
  },
  {
    id: 'afcat',
    title: 'AFCAT 2026',
    subtitle: 'Indian Air Force · Flying & Ground Duty Technical/Non-Tech',
    pattern: '30 Verbal Qs (100 Total) · High-Speed Synonyms, Idioms & Cloze',
    image: '/src/assets/images/card_afcat_cockpit_1796904243059.jpg',
    alt: 'Modern fighter jet cockpit and flight training briefing',
  },
  {
    id: 'nda',
    title: 'NDA (I & II) 2026',
    subtitle: 'UPSC National Defence Academy · GAT Part-A English & GK',
    pattern: '50 English Qs (200 Marks) · Error Spotting, Usage & Vocab',
    image: '/src/assets/images/card_nda_cadets_1796904243774.jpg',
    alt: 'National Defence Academy cadets marching at sunrise parade',
  },
];

export function HomeDashboard({ onNavigate, onOpenPdf }: HomeDashboardProps) {
  const { profile, bookmarks, mistakes, mockAttempts, vocabProgress } = useStudy();
  const [dateKey, setDateKey] = useState<string>(() => getLocalDateKey());

  useEffect(() => {
    const syncDate = () => {
      const current = getLocalDateKey();
      setDateKey((prev) => (prev !== current ? current : prev));
    };
    const timer = window.setInterval(syncDate, 60_000);
    window.addEventListener('focus', syncDate);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', syncDate);
    };
  }, []);

  const dailyEdition = useMemo(() => buildDailyEdition(dateKey), [dateKey]);
  const goalPct = Math.min(100, Math.round((profile.todayCompleted / Math.max(1, profile.dailyGoal)) * 100));
  const unresolvedMistakes = mistakes.filter((m) => !m.resolved).length;
  const masteredVocabCount = Object.values(vocabProgress).filter((v) => v.masteryLevel >= 4).length;
  const avgMockAccuracy =
    mockAttempts.length > 0
      ? Math.round(mockAttempts.reduce((acc, m) => acc + m.accuracyPct, 0) / mockAttempts.length)
      : 0;

  return (
    <div className="space-y-8">
      {/* Editorial Military Hero */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900 text-white">
        <div className="grid lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
                CDS · AFCAT · NDA 2024–2026 Preparation System
              </p>
              <h1 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
                Master Defence English, PYQ Patterns &amp; Current Affairs 2026
              </h1>
              <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
                Welcome back, {profile.displayName}. Structured lessons in English and Hindi, verified
                previous-year analysis, {VOCABULARY_DB.length.toLocaleString()}+ root-based words,{' '}
                {IDIOMS_DB.length}+ idioms ({IDIOMS_WITH_TRICKS.length} memory tricks), and exam-calibrated mocks.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('mock-test')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-amber-500 text-slate-950 font-semibold text-sm hover:bg-amber-400 transition-colors"
              >
                Launch {profile.targetExam === 'ALL' ? 'CDS' : profile.targetExam} Mock Test
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('pyq-db')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-700 bg-slate-800/80 text-slate-100 text-sm font-medium hover:bg-slate-800 transition-colors"
              >
                Explore PYQ Bank
              </button>
              <button
                type="button"
                onClick={() => onNavigate('revision')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-700 text-slate-200 text-sm font-medium hover:bg-slate-800/60 transition-colors"
              >
                Daily Revision ({unresolvedMistakes} open mistakes)
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[220px] lg:min-h-[300px] bg-slate-800">
            <img
              src="/src/assets/images/hero_defence_academy_1796904242504.jpg"
              alt="Defence academy command desk with tactical maps and officer study materials"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-slate-900 via-slate-900/40 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 bg-slate-950/85 backdrop-blur-sm border border-slate-700/80 rounded-xl p-4">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span className="font-mono uppercase tracking-wider text-amber-400">
                  Daily Target · {profile.targetExam}
                </span>
                <span className="font-mono font-semibold text-white">
                  {profile.todayCompleted} / {profile.dailyGoal} drills ({goalPct}%)
                </span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-amber-500 transition-all duration-300"
                  style={{ width: `${goalPct}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Metrics Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Study Streak</span>
            <Flame className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold text-slate-900 dark:text-white">
            {profile.streakDays} {profile.streakDays === 1 ? 'Day' : 'Days'}
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Daily Goal: {profile.todayCompleted}/{profile.dailyGoal} items
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Vocab Mastered</span>
            <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold text-slate-900 dark:text-white">
            {masteredVocabCount} / {VOCABULARY_DB.length}
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Spaced repetition active
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Mock Accuracy</span>
            <TrendingUp className="w-4 h-4 text-sky-600 dark:text-sky-400" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold text-slate-900 dark:text-white">
            {mockAttempts.length > 0 ? `${avgMockAccuracy}%` : '—'}
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            {mockAttempts.length} {mockAttempts.length === 1 ? 'test' : 'tests'} logged
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Saved &amp; Mistakes</span>
            <Target className="w-4 h-4 text-rose-600 dark:text-rose-400" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold text-slate-900 dark:text-white">
            {bookmarks.length} / {unresolvedMistakes}
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Bookmarks / Unresolved errors
          </p>
        </div>
      </section>

      {/* Today's Automatic Daily Update & PDF Books Strip */}
      <section className="grid lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="font-mono text-xs text-amber-700 dark:text-amber-400 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                Daily Edition #{dailyEdition.editionNumber} · {dailyEdition.formattedDate}
              </p>
              <h2 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                Today&apos;s Auto-Updated Capsule
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('daily-update')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-500 text-slate-950 text-xs font-semibold hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0"
            >
              Open Daily Update
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/70">
              <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">Word of the Day</p>
              <p className="mt-1 font-semibold text-sm text-slate-900 dark:text-white">
                {dailyEdition.words[0]?.word}
              </p>
              <p className="text-xs text-amber-800 dark:text-amber-300 truncate">
                {dailyEdition.words[0]?.meaningHi}
              </p>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/70">
              <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">Idiom of the Day</p>
              <p className="mt-1 font-semibold text-sm text-slate-900 dark:text-white truncate">
                {dailyEdition.idioms[0]?.idiom}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 truncate">
                {dailyEdition.idioms[0]?.meaningEn}
              </p>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/70">
              <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">Grammar Spotlight</p>
              <p className="mt-1 font-semibold text-sm text-slate-900 dark:text-white truncate">
                {dailyEdition.grammarTopic.title}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 truncate">
                5 Daily Drill Qs + Live GK
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-mono text-xs text-amber-700 dark:text-amber-400 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" />
                {BUILTIN_PDF_LIBRARY.length} Reference PDFs Ready
              </p>
              <h2 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                Oxford &amp; Wren &amp; Martin PDFs
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('pdf-library')}
              className="px-3.5 py-2 rounded-lg bg-slate-900 dark:bg-slate-800 text-white text-xs font-semibold hover:opacity-90 whitespace-nowrap shrink-0"
            >
              Read PDFs
            </button>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {BUILTIN_PDF_LIBRARY.map((pdf) => (
              <button
                key={pdf.id}
                type="button"
                onClick={() => (onOpenPdf ? onOpenPdf(pdf.id, 1) : onNavigate('pdf-library'))}
                className="w-full py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-2 text-left hover:text-amber-700 dark:hover:text-amber-400 transition-colors"
              >
                <span className="font-medium text-slate-800 dark:text-slate-200 truncate">
                  {pdf.title}
                </span>
                <span className="font-mono text-[11px] text-amber-700 dark:text-amber-400 shrink-0 tabular-nums">
                  {pdf.fileSize} · Open →
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Three Dedicated Exam Hubs */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Exam-Specific Preparation Tracks
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Dedicated weightage blueprints, PYQs, and strategy guides for each commission entry
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {EXAM_CARDS.map((card) => (
            <div
              key={card.id}
              className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden flex flex-col hover:border-amber-500/70 transition-colors"
            >
              <div className="h-40 bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <img
                  src={card.image}
                  alt={card.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-amber-700 dark:text-amber-400">
                    {card.subtitle}
                  </p>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {card.pattern}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(card.id)}
                  className="inline-flex items-center justify-between w-full px-3.5 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm font-semibold hover:bg-amber-500 hover:text-slate-950 transition-colors"
                >
                  <span>Open {card.id.toUpperCase()} Hub</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Curriculum Jump Grid + High-Frequency PYQ Patterns */}
      <section className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Complete Curriculum Modules
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Bilingual English + Hindi explanations across all defence exam sections
              </p>
            </div>
            <Layers className="w-5 h-5 text-slate-400" />
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { id: 'daily-update' as NavSectionId, label: 'Daily Updates (Auto-Refreshed)', meta: 'Daily Words, Idioms, GK & 5-Q Quiz', icon: Calendar },
              { id: 'pdf-library' as NavSectionId, label: 'Reference PDFs (3 Books + Upload)', meta: 'Oxford 3000, Oxford Guide & Wren & Martin', icon: FileText },
              { id: 'grammar' as NavSectionId, label: 'English Grammar & Oxford Guide', meta: `180 Topic MCQs + 40 Chs + ${OXFORD_GRAMMAR_QUESTIONS.length} Oxford Qs`, icon: BookOpen },
              { id: 'error-spotting' as NavSectionId, label: `Error Spotting (${ERROR_SPOTTING_QUESTIONS.length} Qs)`, meta: '7 Categories · Tense, Prep, Pronoun, Gerund, SVA', icon: CheckCircle2 },
              { id: 'vocabulary' as NavSectionId, label: `Vocabulary & Oxford 3000™`, meta: `${VOCABULARY_DB.length}+ Roots · 3,000 Words · ${OXFORD_3000_QUESTIONS.length} Oxford Qs`, icon: Shield },
              { id: 'ows' as NavSectionId, label: `One-Word Substitution (${ONE_WORD_SUBSTITUTIONS.length})`, meta: '-cracy, -cide, -phobia, Military + Quiz', icon: Target },
              { id: 'idioms' as NavSectionId, label: `Idioms & Proverbs (${IDIOMS_DB.length}+)`, meta: `${IDIOMS_WITH_TRICKS.length} Memory Tricks + PYQs`, icon: Award },
              { id: 'phrasal-verbs' as NavSectionId, label: `Phrasal Verbs (${PHRASAL_VERBS.length})`, meta: 'Carry out, Put off, Look into + Quiz', icon: Clock },
              { id: 'comprehension' as NavSectionId, label: `Reading Comprehension (${READING_PASSAGES.length})`, meta: 'CDS, AFCAT & NDA Passages + Logic', icon: BookOpen },
              { id: 'editorial' as NavSectionId, label: `Daily Editorial Analysis (${DAILY_EDITORIALS.length})`, meta: 'The Hindu & Indian Express + AI', icon: Newspaper },
              { id: 'current-affairs' as NavSectionId, label: 'Current Affairs 2026', meta: `${CURRENT_AFFAIRS_2026.length} Dossiers + ${CURRENT_AFFAIRS_QUIZ.length}-Q GK Quiz`, icon: TrendingUp },
              { id: 'analytics' as NavSectionId, label: 'Performance & Weak Topics', meta: 'Topic Accuracy & Mistake Log', icon: Layers },
            ].map((mod) => {
              const Icon = mod.icon;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => onNavigate(mod.id)}
                  className="text-left p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-amber-500/70 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors flex items-start gap-3"
                >
                  <Icon className="w-4 h-4 mt-0.5 text-amber-600 dark:text-amber-400 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                      {mod.label}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                      {mod.meta}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Most Repeated PYQ Concepts
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  2024–2026 cycle · {PYQ_ITEMS.length} curated items in database
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('pyq-db')}
                className="text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline"
              >
                View all
              </button>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {REPEATED_CONCEPTS_2024_2026.slice(0, 5).map((item, idx) => (
                <div key={idx} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {item.concept}
                    </span>
                    <span className="font-mono text-xs text-amber-700 dark:text-amber-400 shrink-0">
                      {item.frequency}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    {item.examples}
                  </p>
                  <p className="mt-0.5 text-[11px] text-amber-800 dark:text-amber-300">
                    {item.hindiTip}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('pyq-db')}
            className="mt-5 w-full py-2.5 px-4 rounded-lg bg-slate-900 dark:bg-slate-800 text-white text-sm font-semibold hover:bg-slate-800 dark:hover:bg-slate-700 transition-colors"
          >
            Open Most Repeated Questions Drill
          </button>
        </div>
      </section>
    </div>
  );
}
