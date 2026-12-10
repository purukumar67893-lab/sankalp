import React, { useState } from 'react';
import { BookOpen, CheckCircle2, HelpCircle, Sparkles } from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { GRAMMAR_TOPICS, SENTENCE_TRANSFORMATION_LESSONS } from '../data/grammar';
import { PracticeMCQ } from '../types';

export function GrammarHub() {
  const [selectedTopicId, setSelectedTopicId] = useState<string>(GRAMMAR_TOPICS[0].id);
  const [activeTab, setActiveTab] = useState<'lesson' | 'practice' | 'transform'>('lesson');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [aiQuestions, setAiQuestions] = useState<PracticeMCQ[]>([]);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const { recordMistake, incrementDailyProgress, profile } = useStudy();
  const topic = GRAMMAR_TOPICS.find((t) => t.id === selectedTopicId) || GRAMMAR_TOPICS[0];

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
            9 core defence grammar topics (20 practice questions each) + Complex-to-Simple transformation lessons
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('lesson')}
            className={`px-3.5 py-2 rounded-lg text-sm font-semibold border transition-colors ${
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
            className={`px-3.5 py-2 rounded-lg text-sm font-semibold border transition-colors ${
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
            className={`px-3.5 py-2 rounded-lg text-sm font-semibold border transition-colors ${
              activeTab === 'transform'
                ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            Complex ↔ Simple Sentences
          </button>
        </div>
      </div>

      {activeTab !== 'transform' ? (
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
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Complex to Simple Sentence Transformation
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Convert Clauses ↔ Phrases using Participles, Gerunds, Infinitives, Despite, In spite of, Due to, Although, and Because of without changing meaning.
            </p>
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
