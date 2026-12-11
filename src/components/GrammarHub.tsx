import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  FileText,
  HelpCircle,
  Search,
  Sparkles,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { GRAMMAR_TOPICS, SENTENCE_TRANSFORMATION_LESSONS } from '../data/grammar';
import {
  OXFORD_GRAMMAR_CHAPTERS,
  OXFORD_GRAMMAR_GLOSSARY,
  OXFORD_GRAMMAR_PARTS,
  OxfordGrammarPart,
} from '../data/oxfordGrammarGuide';
import {
  OXFORD_CHAPTER_EXTRAS,
  OXFORD_GRAMMAR_QUESTIONS,
  OxfordGrammarQuizQuestion,
} from '../data/oxfordGrammarQuestions';
import { GRAMMAR_BOOK_REFERENCES } from '../data/pdfLibrary';
import { DifficultyLevel, PracticeMCQ } from '../types';

interface GrammarHubProps {
  onOpenPdf?: (bookId: string, page?: number) => void;
}

export function GrammarHub({ onOpenPdf }: GrammarHubProps) {
  const [selectedTopicId, setSelectedTopicId] = useState<string>(GRAMMAR_TOPICS[0].id);
  const [activeTab, setActiveTab] = useState<
    'lesson' | 'practice' | 'transform' | 'oxford-guide' | 'oxford-quiz'
  >('lesson');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [aiQuestions, setAiQuestions] = useState<PracticeMCQ[]>([]);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [oxfordPartFilter, setOxfordPartFilter] = useState<'All' | OxfordGrammarPart>('All');
  const [oxfordQuery, setOxfordQuery] = useState('');
  const [showOxfordGlossary, setShowOxfordGlossary] = useState(false);
  const [selectedChapterId, setSelectedChapterId] = useState<string>(
    OXFORD_GRAMMAR_CHAPTERS[0].id
  );
  const [oxfordQuizPartFilter, setOxfordQuizPartFilter] = useState<'All' | OxfordGrammarPart>('All');
  const [oxfordQuizChapterFilter, setOxfordQuizChapterFilter] = useState<'All' | number>('All');
  const [oxfordQuizDiffFilter, setOxfordQuizDiffFilter] = useState<'All' | DifficultyLevel>('All');

  const { recordMistake, incrementDailyProgress, profile, toggleBookmark, isBookmarked } =
    useStudy();
  const topic = GRAMMAR_TOPICS.find((t) => t.id === selectedTopicId) || GRAMMAR_TOPICS[0];

  const filteredOxfordChapters = useMemo(() => {
    const q = oxfordQuery.trim().toLowerCase();
    return OXFORD_GRAMMAR_CHAPTERS.filter((ch) => {
      if (oxfordPartFilter !== 'All' && ch.part !== oxfordPartFilter) return false;
      if (!q) return true;
      const extra = OXFORD_CHAPTER_EXTRAS[ch.chapter];
      return (
        ch.title.toLowerCase().includes(q) ||
        ch.summary.toLowerCase().includes(q) ||
        ch.sectionRange.toLowerCase().includes(q) ||
        `ch ${ch.chapter}`.includes(q) ||
        `chapter ${ch.chapter}`.includes(q) ||
        ch.examRules.some((r) => r.toLowerCase().includes(q)) ||
        (extra &&
          (extra.hindiTip.toLowerCase().includes(q) ||
            extra.examples.some(
              (ex) =>
                ex.pattern.toLowerCase().includes(q) ||
                ex.example.toLowerCase().includes(q)
            ) ||
            (extra.quickTable &&
              (extra.quickTable.title.toLowerCase().includes(q) ||
                extra.quickTable.headers.some((h) => h.toLowerCase().includes(q)) ||
                extra.quickTable.rows.some((row) =>
                  row.some((cell) => cell.toLowerCase().includes(q))
                )))))
      );
    });
  }, [oxfordPartFilter, oxfordQuery]);

  const activeOxfordChapter =
    filteredOxfordChapters.find((c) => c.id === selectedChapterId) ||
    filteredOxfordChapters[0] ||
    OXFORD_GRAMMAR_CHAPTERS[0];

  const filteredGlossary = useMemo(() => {
    const q = oxfordQuery.trim().toLowerCase();
    if (!q) return OXFORD_GRAMMAR_GLOSSARY;
    return OXFORD_GRAMMAR_GLOSSARY.filter(
      (g) =>
        g.term.toLowerCase().includes(q) ||
        g.definition.toLowerCase().includes(q) ||
        (g.ref && g.ref.toLowerCase().includes(q))
    );
  }, [oxfordQuery]);

  const handleAnswer = async (q: PracticeMCQ, idx: number, topicLabel: string) => {
    setSelectedAnswers((prev) => ({ ...prev, [q.id]: idx }));
    await incrementDailyProgress(1);
    if (idx !== q.correctIndex) {
      await recordMistake({
        questionId: q.id,
        exam: profile.targetExam === 'ALL' ? 'Practice' : profile.targetExam,
        topic: topicLabel,
        questionPrompt: q.prompt,
        selectedOption: idx,
        correctOption: q.correctIndex,
        explanation: q.explanation,
      });
    }
  };

  const handleGenerateAiPractice = async () => {
    setAiLoading(true);
    setAiError(null);
    try {
      const res = await fetch('/api/gemini/practice-questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          exam: profile.targetExam === 'ALL' ? 'CDS' : profile.targetExam,
          topic: topic.title,
          difficulty: 'Exam-Level',
          count: 5,
        }),
      });
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.error || 'Unable to generate practice questions right now.');
      }
      const data = await res.json();
      const generated: PracticeMCQ[] = (data.questions || []).map(
        (
          item: {
            prompt: string;
            options: [string, string, string, string];
            correctIndex: number;
            explanation: string;
            hindiNote: string;
            difficulty?: PracticeMCQ['difficulty'];
          },
          i: number
        ) => ({
          id: `ai-gram-${topic.id}-${Date.now()}-${i}`,
          prompt: item.prompt,
          options: item.options,
          correctIndex: item.correctIndex,
          explanation: item.explanation,
          hindiNote: item.hindiNote || '',
          difficulty: item.difficulty || 'Exam-Level',
          sourceType: 'PYQ-Based Practice',
          examHint: 'AI PYQ-Pattern Drill',
        })
      );
      setAiQuestions(generated);
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'AI generation error.');
    } finally {
      setAiLoading(false);
    }
  };

  const filteredOxfordQuizQuestions = useMemo(() => {
    return OXFORD_GRAMMAR_QUESTIONS.filter((q) => {
      if (oxfordQuizPartFilter !== 'All' && q.part !== oxfordQuizPartFilter) return false;
      if (oxfordQuizChapterFilter !== 'All' && q.chapter !== oxfordQuizChapterFilter) return false;
      if (oxfordQuizDiffFilter !== 'All' && q.difficulty !== oxfordQuizDiffFilter) return false;
      return true;
    });
  }, [oxfordQuizPartFilter, oxfordQuizChapterFilter, oxfordQuizDiffFilter]);

  const oxfordQuizSolvedCount = OXFORD_GRAMMAR_QUESTIONS.filter(
    (q) => selectedAnswers[q.id] !== undefined
  ).length;
  const oxfordQuizCorrectCount = OXFORD_GRAMMAR_QUESTIONS.filter(
    (q) => selectedAnswers[q.id] === q.correctIndex
  ).length;

  const handleOxfordQuizAnswer = async (q: OxfordGrammarQuizQuestion, idx: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [q.id]: idx }));
    await incrementDailyProgress(1);
    if (idx !== q.correctIndex) {
      await recordMistake({
        questionId: q.id,
        exam: profile.targetExam === 'ALL' ? 'Practice' : profile.targetExam,
        topic: `Oxford Ch ${q.chapter}: ${q.chapterTitle} (${q.sectionRef})`,
        questionPrompt: q.prompt,
        selectedOption: idx,
        correctOption: q.correctIndex,
        explanation: q.explanation,
      });
    }
  };

  const handleResetOxfordQuiz = () => {
    setSelectedAnswers((prev) => {
      const next = { ...prev };
      for (const q of OXFORD_GRAMMAR_QUESTIONS) {
        delete next[q.id];
      }
      return next;
    });
  };

  const activeChapterExtra = OXFORD_CHAPTER_EXTRAS[activeOxfordChapter.chapter];
  const activeChapterQuizCount = OXFORD_GRAMMAR_QUESTIONS.filter(
    (q) => q.chapter === activeOxfordChapter.chapter
  ).length;

  const topicSolvedCount = topic.practiceQuestions.filter(
    (q) => selectedAnswers[q.id] !== undefined
  ).length;
  const topicCorrectCount = topic.practiceQuestions.filter(
    (q) => selectedAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            English Grammar &amp; Sentence Transformation
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            9 core defence topics (180 Qs) + Complex-to-Simple transformation + Oxford Guide (40 Chapters · {OXFORD_GRAMMAR_QUESTIONS.length} Quiz Qs)
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('lesson')}
            className={`px-3.5 py-2 rounded-lg text-sm font-semibold border transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'lesson'
                ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            Rules &amp; PYQs
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('practice')}
            className={`px-3.5 py-2 rounded-lg text-sm font-semibold border transition-colors whitespace-nowrap shrink-0 tabular-nums ${
              activeTab === 'practice'
                ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            20 Practice Questions ({topicSolvedCount}/20)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('transform')}
            className={`px-3.5 py-2 rounded-lg text-sm font-semibold border transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'transform'
                ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            Complex ↔ Simple Sentences
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('oxford-guide')}
            className={`px-3.5 py-2 rounded-lg text-sm font-semibold border transition-colors whitespace-nowrap shrink-0 tabular-nums ${
              activeTab === 'oxford-guide'
                ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            Oxford Guide (40 Chapters)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('oxford-quiz')}
            className={`px-3.5 py-2 rounded-lg text-sm font-semibold border transition-colors whitespace-nowrap shrink-0 tabular-nums ${
              activeTab === 'oxford-quiz'
                ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            Oxford Quiz ({oxfordQuizSolvedCount}/{OXFORD_GRAMMAR_QUESTIONS.length})
          </button>
        </div>
      </div>

      {activeTab === 'oxford-guide' ? (
        <div className="space-y-5">
          {/* Oxford Guide Controls */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-xs text-amber-700 dark:text-amber-400">
                  John Eastwood · Oxford University Press · 40 Chapters + Glossary
                </p>
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                  Oxford Guide to English Grammar
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowOxfordGlossary((s) => !s)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                    showOxfordGlossary
                      ? 'bg-amber-500 text-slate-950 border-transparent'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-amber-500'
                  }`}
                >
                  {showOxfordGlossary
                    ? 'Back to 40 Chapters'
                    : `Grammar Glossary (${OXFORD_GRAMMAR_GLOSSARY.length} Terms)`}
                </button>
                {onOpenPdf && (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenPdf(
                        'pdf-oxford-guide-grammar',
                        showOxfordGlossary ? 404 : activeOxfordChapter.pdfPage
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 dark:bg-slate-800 text-white text-xs font-semibold hover:opacity-90 whitespace-nowrap shrink-0"
                  >
                    <FileText className="w-3.5 h-3.5 text-amber-400" />
                    {showOxfordGlossary
                      ? 'Open Glossary PDF (p.404)'
                      : `Open Full PDF (p.${activeOxfordChapter.pdfPage})`}
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={oxfordQuery}
                  onChange={(e) => setOxfordQuery(e.target.value)}
                  placeholder={
                    showOxfordGlossary
                      ? 'Search grammar terms (e.g. subjunctive, gerund, cleft, proximity)...'
                      : 'Search all 40 chapters, rules, or sections (e.g. §152, passive, subjunctive, dangling)...'
                  }
                  className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500"
                />
              </div>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {showOxfordGlossary
                  ? `${filteredGlossary.length} terms`
                  : `${filteredOxfordChapters.length} / 40 chapters`}
              </span>
            </div>

            {!showOxfordGlossary && (
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setOxfordPartFilter('All')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                    oxfordPartFilter === 'All'
                      ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-amber-500'
                  }`}
                >
                  All Parts (40)
                </button>
                {OXFORD_GRAMMAR_PARTS.map((part) => (
                  <button
                    key={part}
                    type="button"
                    onClick={() => setOxfordPartFilter(part)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                      oxfordPartFilter === part
                        ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-amber-500'
                    }`}
                  >
                    {part}
                  </button>
                ))}
              </div>
            )}
          </div>

          {showOxfordGlossary ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredGlossary.map((item) => (
                <div
                  key={item.term}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      {item.term}
                    </h3>
                    {item.ref && (
                      <span className="font-mono text-[11px] text-amber-700 dark:text-amber-400 shrink-0">
                        {item.ref}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.definition}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid lg:grid-cols-12 gap-6 items-start">
              {/* Chapter List */}
              <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 max-h-[680px] overflow-y-auto space-y-1">
                {filteredOxfordChapters.length === 0 ? (
                  <p className="p-4 text-sm text-slate-500 dark:text-slate-400 text-center">
                    No chapters match your search. Clear the filter to browse all 40 chapters.
                  </p>
                ) : (
                  filteredOxfordChapters.map((ch) => {
                    const active = ch.id === activeOxfordChapter.id;
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => setSelectedChapterId(ch.id)}
                        className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors ${
                          active
                            ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-200 border border-amber-300 dark:border-amber-700'
                            : 'hover:bg-slate-50 dark:hover:bg-slate-800/70 text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold truncate">
                            Ch {ch.chapter}. {ch.title}
                          </span>
                          <span className="font-mono text-[11px] text-amber-700 dark:text-amber-400 shrink-0 tabular-nums">
                            {ch.sectionRange}
                          </span>
                        </div>
                        <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                          {ch.part} · Book p.{ch.bookPage} · PDF p.{ch.pdfPage}
                        </div>
                      </button>
                    );
                  })
                )}
              </div>

              {/* Chapter Detail */}
              <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs text-amber-700 dark:text-amber-400 tabular-nums">
                      Part: {activeOxfordChapter.part} · {activeOxfordChapter.sectionRange} · Book p.
                      {activeOxfordChapter.bookPage} (PDF p.{activeOxfordChapter.pdfPage})
                    </p>
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mt-1">
                      Chapter {activeOxfordChapter.chapter}: {activeOxfordChapter.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        toggleBookmark({
                          itemId: activeOxfordChapter.id,
                          itemType: 'grammar',
                          title: `Oxford Ch ${activeOxfordChapter.chapter}: ${activeOxfordChapter.title}`,
                          subtitle: `${activeOxfordChapter.sectionRange} · PDF p.${activeOxfordChapter.pdfPage}`,
                        })
                      }
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        isBookmarked(activeOxfordChapter.id)
                          ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-amber-500'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                      {isBookmarked(activeOxfordChapter.id) ? 'Saved' : 'Save Chapter'}
                    </button>
                    {onOpenPdf && (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenPdf('pdf-oxford-guide-grammar', activeOxfordChapter.pdfPage)
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-amber-500 text-slate-950 text-xs font-semibold hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0 tabular-nums"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        Open PDF p.{activeOxfordChapter.pdfPage}
                      </button>
                    )}
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Chapter Overview
                  </p>
                  <p className="mt-1.5 text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                    {activeOxfordChapter.summary}
                  </p>
                </div>

                {activeChapterExtra && (
                  <div className="p-4 rounded-lg bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/50 space-y-1.5">
                    <p className="font-mono text-xs uppercase tracking-wider text-amber-800 dark:text-amber-400">
                      सरल हिंदी नियम (Bilingual Exam Note)
                    </p>
                    <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                      {activeChapterExtra.hindiTip}
                    </p>
                  </div>
                )}

                <div className="space-y-3">
                  <h4 className="font-display text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    High-Yield Defence Exam Rules &amp; Examples
                  </h4>
                  <div className="space-y-2.5">
                    {activeOxfordChapter.examRules.map((rule, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed"
                      >
                        {rule}
                      </div>
                    ))}
                  </div>
                </div>

                {activeChapterExtra && activeChapterExtra.examples.length > 0 && (
                  <div className="space-y-2.5">
                    <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Key Sentence Patterns &amp; Common Traps (PDF Verified)
                    </p>
                    <div className="grid sm:grid-cols-2 gap-2.5">
                      {activeChapterExtra.examples.map((ex, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 space-y-1 text-xs"
                        >
                          <p className="font-mono text-[11px] text-amber-700 dark:text-amber-400">
                            {ex.pattern}
                          </p>
                          <p className="text-emerald-800 dark:text-emerald-300 font-medium">
                            {ex.example}
                          </p>
                          {ex.contrast && (
                            <p className="text-rose-700 dark:text-rose-400">{ex.contrast}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeChapterExtra?.quickTable && (
                  <div className="space-y-2.5">
                    <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {activeChapterExtra.quickTable.title}
                    </p>
                    <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse text-xs sm:text-sm tabular-nums">
                          <thead>
                            <tr className="bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800">
                              {activeChapterExtra.quickTable.headers.map((header, hIdx) => (
                                <th
                                  key={hIdx}
                                  scope="col"
                                  className="px-3.5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 whitespace-nowrap"
                                >
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {activeChapterExtra.quickTable.rows.map((row, rIdx) => (
                              <tr
                                key={rIdx}
                                className="border-b border-slate-100 dark:border-slate-800/80 last:border-b-0"
                              >
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={`px-3.5 py-2.5 align-top leading-relaxed ${
                                      cIdx === 0
                                        ? 'font-medium text-slate-900 dark:text-slate-100'
                                        : 'text-slate-700 dark:text-slate-300'
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                    {activeChapterQuizCount} Oxford Guide MCQs available for Chapter {activeOxfordChapter.chapter}
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    {activeChapterQuizCount > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setOxfordQuizPartFilter('All');
                          setOxfordQuizChapterFilter(activeOxfordChapter.chapter);
                          setOxfordQuizDiffFilter('All');
                          setActiveTab('oxford-quiz');
                        }}
                        className="px-3.5 py-2 rounded-lg bg-amber-500 text-slate-950 text-xs font-semibold hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0 tabular-nums"
                      >
                        Practice Ch {activeOxfordChapter.chapter} Quiz ({activeChapterQuizCount} Qs) →
                      </button>
                    )}
                    {activeOxfordChapter.relatedTopicId && (
                      <button
                        type="button"
                        onClick={() => {
                          if (activeOxfordChapter.relatedTopicId) {
                            setSelectedTopicId(activeOxfordChapter.relatedTopicId);
                          }
                          setActiveTab('practice');
                        }}
                        className="px-3.5 py-2 rounded-lg bg-slate-900 dark:bg-slate-800 text-white text-xs font-semibold hover:opacity-90 whitespace-nowrap shrink-0"
                      >
                        Related Topic Drill (20 Qs) →
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : activeTab === 'oxford-quiz' ? (
        <div className="space-y-5">
          {/* Oxford Quiz Controls */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-xs text-amber-700 dark:text-amber-400 tabular-nums">
                  Oxford Guide to English Grammar · All 40 Chapters (§1–§308) · PDF Linked
                </p>
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                  Oxford Grammar Practice Quiz ({OXFORD_GRAMMAR_QUESTIONS.length} Questions)
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                  Solved: {oxfordQuizSolvedCount}/{OXFORD_GRAMMAR_QUESTIONS.length} · Correct:{' '}
                  {oxfordQuizCorrectCount}
                </span>
                {oxfordQuizSolvedCount > 0 && (
                  <button
                    type="button"
                    onClick={handleResetOxfordQuiz}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-amber-500 whitespace-nowrap shrink-0"
                  >
                    Reset Quiz
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <label
                  htmlFor="oxford-quiz-chapter"
                  className="text-xs font-medium text-slate-600 dark:text-slate-400 whitespace-nowrap"
                >
                  Chapter:
                </label>
                <select
                  id="oxford-quiz-chapter"
                  value={oxfordQuizChapterFilter}
                  onChange={(e) => {
                    const val = e.target.value;
                    setOxfordQuizChapterFilter(val === 'All' ? 'All' : Number(val));
                  }}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500"
                >
                  <option value="All">All 40 Chapters ({OXFORD_GRAMMAR_QUESTIONS.length} Qs)</option>
                  {OXFORD_GRAMMAR_CHAPTERS.map((ch) => {
                    const count = OXFORD_GRAMMAR_QUESTIONS.filter(
                      (q) => q.chapter === ch.chapter
                    ).length;
                    return (
                      <option key={ch.id} value={ch.chapter}>
                        Ch {ch.chapter}. {ch.title} ({count} Q{count === 1 ? '' : 's'})
                      </option>
                    );
                  })}
                </select>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {(['All', 'Basic', 'Moderate', 'Exam-Level', 'Advanced'] as const).map((diff) => (
                  <button
                    key={diff}
                    type="button"
                    onClick={() => setOxfordQuizDiffFilter(diff)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                      oxfordQuizDiffFilter === diff
                        ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-amber-500'
                    }`}
                  >
                    {diff}
                  </button>
                ))}
              </div>

              <span className="ml-auto font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                Showing {filteredOxfordQuizQuestions.length} Qs
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setOxfordQuizPartFilter('All');
                  setOxfordQuizChapterFilter('All');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                  oxfordQuizPartFilter === 'All'
                    ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-amber-500'
                }`}
              >
                All Parts
              </button>
              {OXFORD_GRAMMAR_PARTS.map((part) => (
                <button
                  key={part}
                  type="button"
                  onClick={() => {
                    setOxfordQuizPartFilter(part);
                    setOxfordQuizChapterFilter('All');
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                    oxfordQuizPartFilter === part
                      ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-amber-500'
                  }`}
                >
                  {part}
                </button>
              ))}
            </div>
          </div>

          {filteredOxfordQuizQuestions.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center space-y-3">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                No questions match the selected chapter/difficulty combination.
              </p>
              <button
                type="button"
                onClick={() => {
                  setOxfordQuizPartFilter('All');
                  setOxfordQuizChapterFilter('All');
                  setOxfordQuizDiffFilter('All');
                }}
                className="px-4 py-2 rounded-lg bg-amber-500 text-slate-950 text-xs font-semibold hover:bg-amber-400"
              >
                Show All {OXFORD_GRAMMAR_QUESTIONS.length} Questions
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredOxfordQuizQuestions.map((q, idx) => {
                const chosen = selectedAnswers[q.id];
                const answered = chosen !== undefined;
                return (
                  <div
                    key={q.id}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                      <span>
                        Q{idx + 1} · Ch {q.chapter}: {q.chapterTitle} · {q.sectionRef} · {q.difficulty} ·{' '}
                        {q.sourceType}
                      </span>
                      {onOpenPdf && (
                        <button
                          type="button"
                          onClick={() => onOpenPdf('pdf-oxford-guide-grammar', q.pdfPage)}
                          className="text-amber-700 dark:text-amber-400 font-semibold hover:underline whitespace-nowrap shrink-0"
                        >
                          Open PDF p.{q.pdfPage} →
                        </button>
                      )}
                    </div>

                    <p className="mt-2 text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100">
                      {q.prompt}
                    </p>

                    <div className="mt-3 grid sm:grid-cols-2 gap-2">
                      {q.options.map((opt, oIdx) => {
                        const isCorrect = oIdx === q.correctIndex;
                        const isSel = chosen === oIdx;
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            onClick={() => handleOxfordQuizAnswer(q, oIdx)}
                            className={`text-left px-3.5 py-2.5 rounded-lg border text-sm transition-colors flex items-center justify-between gap-2 ${
                              answered && isCorrect
                                ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold'
                                : answered && isSel
                                ? 'border-rose-600 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200'
                                : 'border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40 text-slate-800 dark:text-slate-200 hover:border-amber-500'
                            }`}
                          >
                            <span>
                              <span className="font-mono text-xs mr-1.5 opacity-75">
                                ({String.fromCharCode(65 + oIdx)})
                              </span>
                              {opt}
                            </span>
                            {answered && isCorrect && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {answered && (
                      <div className="mt-3 p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/70 text-xs sm:text-sm space-y-1.5">
                        <p className="text-slate-800 dark:text-slate-200">
                          <strong>Rule ({q.conceptTag}):</strong> {q.explanation}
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
          )}
        </div>
      ) : activeTab !== 'transform' ? (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Topic Selector */}
          <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 space-y-1">
            <p className="px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
              9 Grammar Modules
            </p>
            {GRAMMAR_TOPICS.map((t, idx) => {
              const active = t.id === topic.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setSelectedTopicId(t.id);
                    setAiQuestions([]);
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors ${
                    active
                      ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-200 border border-amber-300 dark:border-amber-700'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/70 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold">
                      {idx + 1}. {t.title}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {t.hindiTitle} · {t.frequencyRank}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Lesson or Practice Content */}
          <div className="lg:col-span-8 space-y-6">
            {activeTab === 'lesson' ? (
              <>
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                        {topic.title}
                      </h2>
                      <p className="text-sm font-medium text-amber-700 dark:text-amber-400">
                        {topic.hindiTitle} · {topic.frequencyRank}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('practice')}
                      className="px-3.5 py-2 rounded-lg bg-amber-500 text-slate-950 text-xs font-semibold hover:bg-amber-400"
                    >
                      Practice 20 Questions
                    </button>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                      <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Easy Explanation (English)
                      </p>
                      <p className="mt-1.5 text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                        {topic.easyExplanation}
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/50">
                      <p className="font-mono text-xs uppercase tracking-wider text-amber-800 dark:text-amber-400">
                        सरल व्याख्या (Hindi)
                      </p>
                      <p className="mt-1.5 text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                        {topic.hindiExplanation}
                      </p>
                    </div>
                  </div>

                  {onOpenPdf && (GRAMMAR_BOOK_REFERENCES[topic.id]?.length ?? 0) > 0 && (
                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2.5">
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                        Reference Books for This Topic:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {GRAMMAR_BOOK_REFERENCES[topic.id].map((ref) => (
                          <button
                            key={`${ref.bookId}-${ref.page}`}
                            type="button"
                            onClick={() => onOpenPdf(ref.bookId, ref.page)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-amber-500 transition-colors whitespace-nowrap shrink-0"
                          >
                            {ref.bookTitle}: {ref.chapterLabel} (p.{ref.page})
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Rules & Formulas */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-amber-600" />
                    Rules &amp; Formulas
                  </h3>
                  <div className="space-y-3">
                    {topic.rulesAndFormulas.map((r, i) => (
                      <div
                        key={i}
                        className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40"
                      >
                        <div className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                          {r.rule}
                        </div>
                        <div className="mt-1 font-mono text-xs text-sky-700 dark:text-sky-400">
                          Formula: {r.formula}
                        </div>
                        <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{r.note}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Examples & Common Mistakes */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white mb-3">
                      Exam Examples
                    </h3>
                    <div className="space-y-3">
                      {topic.examples.map((ex, i) => (
                        <div key={i} className="text-xs sm:text-sm space-y-1 pb-3 border-b border-slate-100 dark:border-slate-800 last:border-b-0 last:pb-0">
                          {ex.incorrect && (
                            <p className="text-rose-700 dark:text-rose-400 line-through">
                              {ex.incorrect}
                            </p>
                          )}
                          <p className="text-emerald-700 dark:text-emerald-400 font-medium">
                            {ex.correct}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">{ex.note}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white mb-3">
                      Common Exam Traps
                    </h3>
                    <div className="space-y-3">
                      {topic.commonMistakes.map((m, i) => (
                        <div key={i} className="text-xs sm:text-sm space-y-1 pb-3 border-b border-slate-100 dark:border-slate-800 last:border-b-0 last:pb-0">
                          <p className="text-rose-700 dark:text-rose-400">Avoid: {m.mistake}</p>
                          <p className="text-emerald-700 dark:text-emerald-400 font-medium">
                            Use: {m.correction}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">{m.why}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* PYQ Refs */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white mb-3">
                    CDS / AFCAT / NDA Previous Year References
                  </h3>
                  <div className="space-y-3">
                    {topic.pyqRefs.map((ref, i) => (
                      <div key={i} className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-sm">
                        <p className="font-mono text-xs text-emerald-700 dark:text-emerald-400">
                          {ref.exam} {ref.year} · Verified PYQ Pattern
                        </p>
                        <p className="mt-1 font-medium text-slate-900 dark:text-slate-100">
                          {ref.prompt}
                        </p>
                        <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">
                          <strong>Answer:</strong> {ref.answer} — {ref.explanation}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              /* 20 Practice Questions + Gemini AI Extra Practice */
              <div className="space-y-4">
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {topic.title} — 20 Exam Practice Questions
                    </h2>
                    <p className="text-xs text-slate-600 dark:text-slate-400 font-mono mt-0.5">
                      Progress: {topicSolvedCount}/20 answered · {topicCorrectCount} correct (wrong answers auto-saved to Revision Mistakes)
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={aiLoading}
                    onClick={handleGenerateAiPractice}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 text-xs font-semibold hover:opacity-90 disabled:opacity-50"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    {aiLoading ? 'Generating Drill...' : 'Generate 5 Extra Practice Qs'}
                  </button>
                </div>

                {aiError && (
                  <div className="p-3.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-800 dark:text-rose-200">
                    {aiError}
                  </div>
                )}

                {aiQuestions.length > 0 && (
                  <div className="space-y-3">
                    <p className="font-mono text-xs uppercase tracking-wider text-amber-700 dark:text-amber-400">
                      Freshly Generated PYQ-Based Practice Drill
                    </p>
                    {aiQuestions.map((q, idx) => {
                      const chosen = selectedAnswers[q.id];
                      const answered = chosen !== undefined;
                      return (
                        <div
                          key={q.id}
                          className="bg-amber-50/40 dark:bg-slate-900 border border-amber-300 dark:border-amber-700/60 rounded-xl p-5"
                        >
                          <div className="text-xs font-mono text-amber-800 dark:text-amber-400">
                            AI Drill {idx + 1} · {q.difficulty} · PYQ-Based Practice (Not an actual PYQ)
                          </div>
                          <p className="mt-2 text-sm font-medium text-slate-900 dark:text-slate-100">
                            {q.prompt}
                          </p>
                          <div className="mt-3 grid sm:grid-cols-2 gap-2">
                            {q.options.map((opt, oIdx) => (
                              <button
                                key={oIdx}
                                type="button"
                                onClick={() => handleAnswer(q, oIdx, topic.title)}
                                className={`text-left px-3 py-2 rounded-lg border text-sm ${
                                  answered && oIdx === q.correctIndex
                                    ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold'
                                    : answered && chosen === oIdx
                                    ? 'border-rose-600 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200'
                                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200'
                                }`}
                              >
                                ({String.fromCharCode(65 + oIdx)}) {opt}
                              </button>
                            ))}
                          </div>
                          {answered && (
                            <div className="mt-3 text-xs text-slate-700 dark:text-slate-300 space-y-1">
                              <p>
                                <strong>Explanation:</strong> {q.explanation}
                              </p>
                              {q.hindiNote && (
                                <p className="text-amber-800 dark:text-amber-300">
                                  <strong>Hindi:</strong> {q.hindiNote}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {topic.practiceQuestions.map((q, idx) => {
                  const chosen = selectedAnswers[q.id];
                  const answered = chosen !== undefined;
                  return (
                    <div
                      key={q.id}
                      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5"
                    >
                      <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
                        <span>
                          Q{idx + 1} of 20 · {q.difficulty} · {q.sourceType}
                        </span>
                        {q.examHint && <span>{q.examHint}</span>}
                      </div>
                      <p className="mt-2 text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100">
                        {q.prompt}
                      </p>
                      <div className="mt-3 grid sm:grid-cols-2 gap-2">
                        {q.options.map((opt, oIdx) => {
                          const isCorrect = oIdx === q.correctIndex;
                          const isSel = chosen === oIdx;
                          return (
                            <button
                              key={oIdx}
                              type="button"
                              onClick={() => handleAnswer(q, oIdx, topic.title)}
                              className={`text-left px-3.5 py-2.5 rounded-lg border text-sm transition-colors flex items-center justify-between gap-2 ${
                                answered && isCorrect
                                  ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold'
                                  : answered && isSel
                                  ? 'border-rose-600 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200'
                                  : 'border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40 text-slate-800 dark:text-slate-200 hover:border-amber-500'
                              }`}
                            >
                              <span>
                                <span className="font-mono text-xs mr-1.5 opacity-75">
                                  ({String.fromCharCode(65 + oIdx)})
                                </span>
                                {opt}
                              </span>
                              {answered && isCorrect && (
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                      {answered && (
                        <div className="mt-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/70 text-xs sm:text-sm space-y-1">
                          <p className="text-slate-800 dark:text-slate-200">
                            <strong>Answer Key:</strong> {q.explanation}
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
            )}
          </div>
        </div>
      ) : (
        /* Complex to Simple Sentence Transformation Section */
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Complex to Simple Sentence Transformation
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Convert Clauses ↔ Phrases using Participles, Gerunds, Infinitives, Despite, In spite of, Due to, Although, and Because of without changing meaning.
              </p>
            </div>
            {onOpenPdf && (
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onOpenPdf('pdf-wren-and-martin', 195)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-amber-500 whitespace-nowrap shrink-0"
                >
                  <FileText className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                  Wren &amp; Martin: Transformation (p.195)
                </button>
                <button
                  type="button"
                  onClick={() => onOpenPdf('pdf-oxford-guide-grammar', 3)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-amber-500 whitespace-nowrap shrink-0"
                >
                  <FileText className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                  Oxford Grammar Index (p.3)
                </button>
              </div>
            )}
          </div>

          {SENTENCE_TRANSFORMATION_LESSONS.map((lesson) => (
            <div
              key={lesson.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4"
            >
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {lesson.pattern}
                </h3>
                <p className="text-xs font-medium text-amber-700 dark:text-amber-400 mt-0.5">
                  {lesson.hindiLabel}
                </p>
                <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">{lesson.rule}</p>
              </div>

              <div className="grid md:grid-cols-2 gap-3">
                {lesson.examples.map((ex, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm space-y-1.5"
                  >
                    <p className="text-slate-700 dark:text-slate-300">
                      <strong>Complex:</strong> {ex.complex}
                    </p>
                    <p className="text-emerald-700 dark:text-emerald-400 font-medium">
                      <strong>Simple:</strong> {ex.simple}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{ex.explanation}</p>
                  </div>
                ))}
              </div>

              {lesson.exercises.map((q) => {
                const chosen = selectedAnswers[q.id];
                const answered = chosen !== undefined;
                return (
                  <div
                    key={q.id}
                    className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3"
                  >
                    <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                      <HelpCircle className="w-3.5 h-3.5 text-amber-600" />
                      <span>
                        Exam Exercise · {q.difficulty} · {q.sourceType}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {q.prompt}
                    </p>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {q.options.map((opt, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleAnswer(q, idx, lesson.pattern)}
                          className={`text-left px-3 py-2 rounded-lg border text-sm ${
                            answered && idx === q.correctIndex
                              ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold'
                              : answered && chosen === idx
                              ? 'border-rose-600 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200'
                              : 'border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40 text-slate-800 dark:text-slate-200'
                          }`}
                        >
                          ({String.fromCharCode(65 + idx)}) {opt}
                        </button>
                      ))}
                    </div>
                    {answered && (
                      <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/70 text-xs sm:text-sm space-y-1">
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
          ))}
        </div>
      )}
    </div>
  );
}
