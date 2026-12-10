import React, { useState } from 'react';
import { Bookmark, CheckCircle2, Newspaper, Sparkles } from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { DAILY_EDITORIALS, READING_PASSAGES } from '../data/comprehension';
import { EditorialDossier } from '../types';

interface ReadingEditorialHubProps {
  mode: 'comprehension' | 'editorial';
}

export function ReadingEditorialHub({ mode }: ReadingEditorialHubProps) {
  const [selectedPassageId, setSelectedPassageId] = useState(READING_PASSAGES[0].id);
  const [selectedEditorialId, setSelectedEditorialId] = useState(DAILY_EDITORIALS[0].id);
  const [customTopic, setCustomTopic] = useState('');
  const [customSource, setCustomSource] = useState<'The Hindu' | 'The Indian Express'>('The Hindu');
  const [generatedEditorials, setGeneratedEditorials] = useState<EditorialDossier[]>([]);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const { toggleBookmark, isBookmarked, recordMistake, incrementDailyProgress } = useStudy();

  const allEditorials = [...generatedEditorials, ...DAILY_EDITORIALS];
  const passage = READING_PASSAGES.find((p) => p.id === selectedPassageId) || READING_PASSAGES[0];
  const editorial = allEditorials.find((e) => e.id === selectedEditorialId) || allEditorials[0];

  const handleMcqAnswer = async (
    qKey: string,
    topic: string,
    prompt: string,
    options: [string, string, string, string],
    correctIndex: number,
    explanation: string,
    chosenIdx: number
  ) => {
    setAnswers((prev) => ({ ...prev, [qKey]: chosenIdx }));
    await incrementDailyProgress(1);
    if (chosenIdx !== correctIndex) {
      await recordMistake({
        questionId: qKey,
        exam: 'CDS',
        topic,
        questionPrompt: prompt,
        selectedOption: chosenIdx,
        correctOption: correctIndex,
        explanation: `${explanation} Correct answer: ${options[correctIndex]}`,
      });
    }
  };

  const handleGenerateEditorial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTopic.trim()) return;
    setAiLoading(true);
    setAiError(null);
    try {
      const res = await fetch('/api/gemini/editorial', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: customTopic.trim(),
          source: customSource,
        }),
      });
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.error || 'Failed to generate editorial analysis.');
      }
      const data = await res.json();
      const editorialPayload = data.editorial ?? data;
      const created: EditorialDossier = {
        id: `ed-ai-${Date.now()}`,
        title: editorialPayload.title || customTopic.trim(),
        source: customSource,
        dateLabel: editorialPayload.dateLabel || 'Generated Study Dossier',
        topicTag: editorialPayload.topicTag || 'Strategic & Editorial',
        centralIdea: editorialPayload.centralIdea || '',
        authorViewpoint: editorialPayload.authorViewpoint || '',
        summaryBrief: editorialPayload.summaryBrief || '',
        vocabulary: editorialPayload.vocabulary || [],
        phrases: editorialPayload.phrases || [],
        grammarExamples: editorialPayload.grammarExamples || [],
        mcqs: editorialPayload.mcqs || [],
      };
      setGeneratedEditorials((prev) => [created, ...prev]);
      setSelectedEditorialId(created.id);
      setCustomTopic('');
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'Unable to generate editorial dossier.');
    } finally {
      setAiLoading(false);
    }
  };

  if (mode === 'comprehension') {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Passage &amp; Reading Comprehension Trainer
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Learn to solve CDS, AFCAT &amp; NDA passages using central idea, author viewpoint, sentence connectivity cues, and vocabulary context.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {READING_PASSAGES.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedPassageId(p.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                p.id === passage.id
                  ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              {p.level}: {p.title}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
              <p className="font-mono text-xs text-amber-700 dark:text-amber-400 uppercase tracking-wider">
                {passage.level} · {passage.sourceLabel}
              </p>
              <h2 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                {passage.title}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed">
                {passage.passage}
              </p>
            </div>

            <div className="space-y-4">
              {passage.questions.map((q, idx) => {
                const key = `${passage.id}_${q.id}`;
                const chosen = answers[key];
                const answered = chosen !== undefined;
                return (
                  <div
                    key={q.id}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5"
                  >
                    <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      Question {idx + 1} · {q.type}
                    </p>
                    <p className="mt-2 text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100">
                      {q.prompt}
                    </p>
                    <div className="mt-3 space-y-2">
                      {q.options.map((opt, oIdx) => (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() =>
                            handleMcqAnswer(
                              key,
                              `RC (${passage.level})`,
                              q.prompt,
                              q.options,
                              q.correctIndex,
                              q.explanation,
                              oIdx
                            )
                          }
                          className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-sm flex items-center justify-between ${
                            answered && oIdx === q.correctIndex
                              ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold'
                              : answered && chosen === oIdx
                              ? 'border-rose-600 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200'
                              : 'border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40 text-slate-800 dark:text-slate-200'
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
                      <p className="mt-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/70 text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                        <strong>Explanation:</strong> {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Passage Logic Breakdown
              </h3>
              <div>
                <p className="font-mono text-xs text-amber-700 dark:text-amber-400 uppercase">
                  Central Idea
                </p>
                <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                  {passage.centralIdea}
                </p>
              </div>
              <div>
                <p className="font-mono text-xs text-amber-700 dark:text-amber-400 uppercase">
                  Author’s Viewpoint &amp; Tone
                </p>
                <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                  {passage.authorViewpoint}
                </p>
              </div>
              <div>
                <p className="font-mono text-xs text-amber-700 dark:text-amber-400 uppercase">
                  Sentence Connectivity
                </p>
                <ul className="mt-1.5 space-y-1.5 text-xs text-slate-600 dark:text-slate-400 list-disc pl-4">
                  {passage.connectivityNotes.map((note, idx) => (
                    <li key={idx}>{note}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white mb-3">
                Difficult Vocabulary from Passage
              </h3>
              <div className="space-y-2.5">
                {passage.difficultVocab.map((v) => (
                  <div
                    key={v.word}
                    className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs"
                  >
                    <p className="font-bold text-sm text-slate-900 dark:text-white">{v.word}</p>
                    <p className="mt-0.5 text-slate-700 dark:text-slate-300">{v.meaningEn}</p>
                    <p className="mt-0.5 text-amber-800 dark:text-amber-300">Hindi: {v.meaningHi}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Daily Editorial Analysis (The Hindu &amp; The Indian Express)
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Original analytical summaries, high-yield vocabulary, phrases, grammar dissections &amp; 5 exam MCQs per editorial.
          </p>
        </div>
      </div>

      {/* Custom Editorial Generator */}
      <form
        onSubmit={handleGenerateEditorial}
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-wrap items-center gap-3"
      >
        <Newspaper className="w-4 h-4 text-amber-600 shrink-0" />
        <input
          type="text"
          value={customTopic}
          onChange={(e) => setCustomTopic(e.target.value)}
          placeholder="Generate study dossier on any topic (e.g., Maritime Security in Red Sea, AI Defence Doctrine)..."
          className="flex-1 min-w-[240px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500"
        />
        <select
          value={customSource}
          onChange={(e) => setCustomSource(e.target.value as 'The Hindu' | 'The Indian Express')}
          className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-800 dark:text-slate-200"
        >
          <option value="The Hindu">The Hindu Style</option>
          <option value="The Indian Express">The Indian Express Style</option>
        </select>
        <button
          type="submit"
          disabled={aiLoading || !customTopic.trim()}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-500 text-slate-950 text-xs font-semibold hover:bg-amber-400 disabled:opacity-50"
        >
          <Sparkles className="w-3.5 h-3.5" />
          {aiLoading ? 'Creating Dossier...' : 'Generate Editorial Brief'}
        </button>
      </form>

      {aiError && (
        <div className="p-3.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-800 dark:text-rose-200">
          {aiError}
        </div>
      )}

      {/* Editorial Tabs */}
      <div className="flex flex-wrap gap-2">
        {allEditorials.map((ed) => (
          <button
            key={ed.id}
            type="button"
            onClick={() => setSelectedEditorialId(ed.id)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold border ${
              ed.id === editorial.id
                ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            {ed.source}: {ed.title}
          </button>
        ))}
      </div>

      {/* Selected Editorial Body */}
      <div className="space-y-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono text-xs text-amber-700 dark:text-amber-400">
                {editorial.source} · {editorial.dateLabel} · {editorial.topicTag}
              </p>
              <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                {editorial.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={() =>
                toggleBookmark({
                  itemId: editorial.id,
                  itemType: 'editorial',
                  title: editorial.title,
                  subtitle: `${editorial.source} — ${editorial.centralIdea}`,
                })
              }
              className={`p-2 rounded-lg border ${
                isBookmarked(editorial.id)
                  ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-400'
              }`}
            >
              <Bookmark className="w-4 h-4" />
            </button>
          </div>

          <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed">
            {editorial.summaryBrief}
          </p>

          <div className="grid md:grid-cols-2 gap-4 pt-2">
            <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm">
              <p className="font-mono text-xs uppercase text-slate-500 dark:text-slate-400">
                Central Idea
              </p>
              <p className="mt-1 text-slate-800 dark:text-slate-200">{editorial.centralIdea}</p>
            </div>
            <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm">
              <p className="font-mono text-xs uppercase text-slate-500 dark:text-slate-400">
                Author’s Viewpoint
              </p>
              <p className="mt-1 text-slate-800 dark:text-slate-200">{editorial.authorViewpoint}</p>
            </div>
          </div>
        </div>

        {/* Vocabulary & Phrases */}
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white mb-3">
              Editorial Vocabulary (Synonyms, Antonyms &amp; Hindi)
            </h3>
            <div className="space-y-3">
              {editorial.vocabulary.map((v) => (
                <div
                  key={v.word}
                  className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-bold text-base text-slate-900 dark:text-white">
                      {v.word}
                    </span>
                    <span className="text-amber-800 dark:text-amber-300 font-medium">
                      {v.hindiMeaning}
                    </span>
                  </div>
                  <p className="mt-1 text-slate-700 dark:text-slate-300">{v.englishMeaning}</p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    <strong>Syn:</strong> {v.synonym} · <strong>Ant:</strong> {v.antonym}
                  </p>
                  <p className="mt-1 text-xs italic text-slate-600 dark:text-slate-400">
                    "{v.usage}"
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white mb-3">
                Important Editorial Phrases
              </h3>
              <div className="space-y-2.5">
                {editorial.phrases.map((ph) => (
                  <div
                    key={ph.phrase}
                    className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs"
                  >
                    <p className="font-bold text-sm text-slate-900 dark:text-white">{ph.phrase}</p>
                    <p className="mt-0.5 text-slate-700 dark:text-slate-300">{ph.meaning}</p>
                    <p className="mt-0.5 text-amber-800 dark:text-amber-300">
                      Hindi: {ph.hindiMeaning}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white mb-3">
                Grammar Examples from Editorial
              </h3>
              <div className="space-y-3 text-xs">
                {editorial.grammarExamples.map((g, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1"
                  >
                    <p className="font-semibold text-amber-700 dark:text-amber-400">{g.rule}</p>
                    <p className="italic text-slate-800 dark:text-slate-200">"{g.sentence}"</p>
                    <p className="text-slate-600 dark:text-slate-400">{g.breakdown}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 5 Exam-Level MCQs */}
        <div className="space-y-4">
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Editorial Exam-Level MCQs ({editorial.mcqs.length})
          </h3>
          {editorial.mcqs.map((q, idx) => {
            const key = `${editorial.id}_mcq_${idx}`;
            const chosen = answers[key];
            const answered = chosen !== undefined;
            return (
              <div
                key={key}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5"
              >
                <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  Editorial MCQ {idx + 1} · PYQ-Based Practice
                </p>
                <p className="mt-2 text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100">
                  {q.prompt}
                </p>
                <div className="mt-3 grid sm:grid-cols-2 gap-2">
                  {q.options.map((opt, oIdx) => (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() =>
                        handleMcqAnswer(
                          key,
                          `Editorial: ${editorial.title}`,
                          q.prompt,
                          q.options,
                          q.correctIndex,
                          q.explanation,
                          oIdx
                        )
                      }
                      className={`text-left px-3.5 py-2.5 rounded-lg border text-sm flex items-center justify-between ${
                        answered && oIdx === q.correctIndex
                          ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold'
                          : answered && chosen === oIdx
                          ? 'border-rose-600 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200'
                          : 'border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40 text-slate-800 dark:text-slate-200'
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
                  <p className="mt-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/70 text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                    <strong>Explanation:</strong> {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
