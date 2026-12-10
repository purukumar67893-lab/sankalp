import React, { useMemo, useState } from 'react';
import { Bookmark, CheckCircle2, Repeat, Search, ShieldAlert } from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { PYQ_ITEMS, PYQ_TREND_MATRIX, REPEATED_CONCEPTS_2024_2026 } from '../data/pyqs';
import { DifficultyLevel, ExamName, PYQItem, SourceType } from '../types';

export function PyqDatabaseHub() {
  const [activeTab, setActiveTab] = useState<'database' | 'repeated' | 'trends'>('database');
  const [examFilter, setExamFilter] = useState<'All' | ExamName>('All');
  const [yearFilter, setYearFilter] = useState<'All' | 2024 | 2025 | 2026>('All');
  const [subjectFilter, setSubjectFilter] = useState<'All' | PYQItem['subject']>('All');
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | DifficultyLevel>('All');
  const [sourceFilter, setSourceFilter] = useState<'All' | SourceType>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const { publishedCustomPyqs, toggleBookmark, isBookmarked, recordMistake, incrementDailyProgress } = useStudy();

  const combinedPyqs = useMemo(
    () => [...publishedCustomPyqs, ...PYQ_ITEMS],
    [publishedCustomPyqs]
  );

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return combinedPyqs.filter((item) => {
      if (activeTab === 'repeated' && item.repeatCount < 3) return false;
      if (examFilter !== 'All' && item.exam !== examFilter) return false;
      if (yearFilter !== 'All' && item.year !== yearFilter) return false;
      if (subjectFilter !== 'All' && item.subject !== subjectFilter) return false;
      if (difficultyFilter !== 'All' && item.difficulty !== difficultyFilter) return false;
      if (sourceFilter !== 'All' && item.sourceType !== sourceFilter) return false;
      if (!q) return true;
      return (
        item.prompt.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q) ||
        item.conceptTag.toLowerCase().includes(q) ||
        item.paperShift.toLowerCase().includes(q)
      );
    });
  }, [
    activeTab,
    combinedPyqs,
    difficultyFilter,
    examFilter,
    searchQuery,
    sourceFilter,
    subjectFilter,
    yearFilter,
  ]);

  const handleSelect = async (q: PYQItem, idx: number) => {
    if (answers[q.id] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [q.id]: idx }));
    await incrementDailyProgress(1);
    if (idx !== q.correctIndex) {
      await recordMistake({
        questionId: q.id,
        exam: q.exam,
        topic: q.topic,
        questionPrompt: q.prompt,
        selectedOption: idx,
        correctOption: q.correctIndex,
        explanation: q.explanation,
      });
    }
  };

  const renderPromptText = (text: string) =>
    text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
      part.startsWith('**') && part.endsWith('**') ? (
        <strong key={i} className="font-bold underline decoration-amber-500/60 underline-offset-2">
          {part.slice(2, -2)}
        </strong>
      ) : (
        <React.Fragment key={i}>{part}</React.Fragment>
      )
    );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            PYQ Analysis &amp; Question Database (2024–2026)
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Strictly separates <strong className="text-emerald-700 dark:text-emerald-400">Verified PYQ</strong> items from{' '}
            <strong className="text-amber-700 dark:text-amber-400">PYQ-Based Practice</strong> drills across CDS, AFCAT, and NDA.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('database')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold border ${
              activeTab === 'database'
                ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            All Questions ({combinedPyqs.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('repeated')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border ${
              activeTab === 'repeated'
                ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            <Repeat className="w-3.5 h-3.5" />
            Most Repeated Questions
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('trends')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold border ${
              activeTab === 'trends'
                ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            2024–2026 Trend Matrix
          </button>
        </div>
      </div>

      {activeTab === 'trends' ? (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-4">
              Frequently Repeated Concepts &amp; Upcoming Exam Predictors
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-500 dark:text-slate-400">
                    <th className="py-2.5 pr-4">Concept</th>
                    <th className="py-2.5 pr-4">High-Yield Examples</th>
                    <th className="py-2.5 pr-4">Repeat Frequency</th>
                    <th className="py-2.5">Hindi Revision Tip</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {REPEATED_CONCEPTS_2024_2026.map((row, idx) => (
                    <tr key={idx}>
                      <td className="py-3 pr-4 font-semibold text-slate-900 dark:text-white">
                        {row.concept}
                      </td>
                      <td className="py-3 pr-4 text-xs text-slate-600 dark:text-slate-400">
                        {row.examples}
                      </td>
                      <td className="py-3 pr-4 font-mono text-xs text-amber-700 dark:text-amber-400">
                        {row.frequency}
                      </td>
                      <td className="py-3 text-xs text-slate-700 dark:text-slate-300">
                        {row.hindiTip}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-4">
              Exam-Wise Topic Weightage &amp; 2024–2026 Shift Trends
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              {PYQ_TREND_MATRIX.map((t) => (
                <div
                  key={t.exam}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 space-y-3"
                >
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      {t.exam}
                    </h3>
                    <p className="font-mono text-[11px] text-amber-700 dark:text-amber-400 mt-0.5">
                      {t.paperPattern}
                    </p>
                  </div>
                  <div className="space-y-2">
                    {t.highYieldTopics.map((row) => (
                      <div
                        key={row.topic}
                        className="pt-2 border-t border-slate-200/70 dark:border-slate-700/70 text-xs"
                      >
                        <div className="flex items-center justify-between gap-2 font-semibold text-slate-800 dark:text-slate-200">
                          <span>{row.topic}</span>
                          <span className="font-mono text-amber-700 dark:text-amber-400 shrink-0">
                            {row.weight}
                          </span>
                        </div>
                        <p className="mt-0.5 text-slate-500 dark:text-slate-400">{row.trend}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Multi-Dimensional Filter Bar */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3">
            <div className="relative max-w-xl">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search question text, topic, paper shift, or concept..."
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              <select
                value={examFilter}
                onChange={(e) => setExamFilter(e.target.value as 'All' | ExamName)}
                className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-800 dark:text-slate-200"
              >
                <option value="All">All Exams</option>
                <option value="CDS">CDS</option>
                <option value="AFCAT">AFCAT</option>
                <option value="NDA">NDA</option>
              </select>

              <select
                value={yearFilter}
                onChange={(e) =>
                  setYearFilter(e.target.value === 'All' ? 'All' : (Number(e.target.value) as 2024 | 2025 | 2026))
                }
                className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-800 dark:text-slate-200"
              >
                <option value="All">All Years (2024–2026)</option>
                <option value="2026">2026</option>
                <option value="2025">2025</option>
                <option value="2024">2024</option>
              </select>

              <select
                value={subjectFilter}
                onChange={(e) => setSubjectFilter(e.target.value as 'All' | PYQItem['subject'])}
                className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-800 dark:text-slate-200"
              >
                <option value="All">All Subjects</option>
                <option value="English">English</option>
                <option value="General Knowledge">General Knowledge</option>
                <option value="Defence & Current Affairs">Defence &amp; Current Affairs</option>
              </select>

              <select
                value={difficultyFilter}
                onChange={(e) => setDifficultyFilter(e.target.value as 'All' | DifficultyLevel)}
                className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-800 dark:text-slate-200"
              >
                <option value="All">All Difficulty Levels</option>
                <option value="Basic">Basic</option>
                <option value="Moderate">Moderate</option>
                <option value="Exam-Level">Exam-Level</option>
                <option value="Advanced">Advanced</option>
              </select>

              <select
                value={sourceFilter}
                onChange={(e) => setSourceFilter(e.target.value as 'All' | SourceType)}
                className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-800 dark:text-slate-200"
              >
                <option value="All">All Sources</option>
                <option value="Verified PYQ">Verified PYQ Only</option>
                <option value="PYQ-Based Practice">PYQ-Based Practice Only</option>
              </select>
            </div>
          </div>

          <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
            Showing {filtered.length} matching questions
          </p>

          <div className="space-y-4">
            {filtered.map((q, idx) => {
              const chosen = answers[q.id];
              const answered = chosen !== undefined;
              const saved = isBookmarked(q.id);
              return (
                <div
                  key={q.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                    <span>
                      #{idx + 1} · {q.exam} {q.year} ({q.paperShift}) · {q.subject} · {q.topic} · {q.difficulty} ·{' '}
                      <strong
                        className={
                          q.sourceType === 'Verified PYQ'
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-amber-700 dark:text-amber-400'
                        }
                      >
                        {q.sourceType}
                      </strong>
                      {q.repeatCount >= 3 ? ` · Repeated ${q.repeatCount}x` : ''}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        toggleBookmark({
                          itemId: q.id,
                          itemType: 'pyq',
                          title: `${q.exam} ${q.year}: ${q.topic}`,
                          subtitle: q.prompt.slice(0, 140),
                        })
                      }
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded border text-xs font-sans font-medium ${
                        saved
                          ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                      {saved ? 'Saved' : 'Save'}
                    </button>
                  </div>

                  <p className="mt-3 text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100 whitespace-pre-line">
                    {renderPromptText(q.prompt)}
                  </p>

                  <div className="mt-4 grid sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, oIdx) => {
                      const isCorrect = oIdx === q.correctIndex;
                      const isSel = chosen === oIdx;
                      const cleanOpt = opt.replace(/^\([a-dA-D]\)\s*/, '');
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => handleSelect(q, oIdx)}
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
        </>
      )}
    </div>
  );
}
