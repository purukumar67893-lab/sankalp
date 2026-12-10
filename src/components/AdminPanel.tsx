import React, { useState } from 'react';
import { Lock, Plus, ShieldCheck, Trash2 } from 'lucide-react';
import { CustomQuestionRecord, useStudy } from '../context/StudyContext';
import { DifficultyLevel, ExamName, SourceType } from '../types';

export function AdminPanel() {
  const { user, isAdmin, signInWithGoogle, customQuestions, upsertCustomQuestion, deleteCustomQuestion } =
    useStudy();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [exam, setExam] = useState<ExamName>('CDS');
  const [year, setYear] = useState<number>(2026);
  const [paperShift, setPaperShift] = useState('CDS I 2026');
  const [subject, setSubject] = useState('English');
  const [topic, setTopic] = useState('Spotting Errors');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('Exam-Level');
  const [sourceType, setSourceType] = useState<SourceType>('PYQ-Based Practice');
  const [prompt, setPrompt] = useState('');
  const [optA, setOptA] = useState('');
  const [optB, setOptB] = useState('');
  const [optC, setOptC] = useState('');
  const [optD, setOptD] = useState('');
  const [correctIndex, setCorrectIndex] = useState<number>(0);
  const [explanation, setExplanation] = useState('');
  const [hindiNote, setHindiNote] = useState('');
  const [isPublished, setIsPublished] = useState(true);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const resetForm = () => {
    setEditingId(null);
    setPrompt('');
    setOptA('');
    setOptB('');
    setOptC('');
    setOptD('');
    setCorrectIndex(0);
    setExplanation('');
    setHindiNote('');
    setIsPublished(true);
  };

  const loadForEdit = (q: CustomQuestionRecord) => {
    setEditingId(q.id);
    setExam(q.exam);
    setYear(q.year);
    setPaperShift(q.paperShift);
    setSubject(q.subject);
    setTopic(q.topic);
    setDifficulty(q.difficulty);
    setSourceType(q.sourceType);
    setPrompt(q.prompt);
    setOptA(q.options[0]);
    setOptB(q.options[1]);
    setOptC(q.options[2]);
    setOptD(q.options[3]);
    setCorrectIndex(q.correctIndex);
    setExplanation(q.explanation);
    setHindiNote(q.hindiNote);
    setIsPublished(q.isPublished);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    if (prompt.trim().length < 5 || explanation.trim().length < 5) {
      setStatusMsg('Prompt and explanation must each be at least 5 characters.');
      return;
    }
    if (!optA.trim() || !optB.trim() || !optC.trim() || !optD.trim()) {
      setStatusMsg('All four options (A, B, C, D) are required.');
      return;
    }

    setSubmitting(true);
    try {
      await upsertCustomQuestion(
        {
          exam,
          year,
          paperShift,
          subject,
          topic,
          difficulty,
          sourceType,
          prompt,
          options: [optA, optB, optC, optD],
          correctIndex,
          explanation,
          hindiNote,
          isPublished,
        },
        editingId || undefined
      );
      setStatusMsg(editingId ? 'Question updated in Firestore.' : 'Question published to Firestore.');
      resetForm();
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : 'Unable to save question.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!user) {
    return (
      <div className="max-w-xl mx-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center space-y-4">
        <Lock className="w-8 h-8 text-amber-600 mx-auto" />
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Educator Admin Console
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Sign in with an authorized educator account to add, edit, or publish PYQ and practice questions to the shared Firestore bank.
        </p>
        <button
          type="button"
          onClick={signInWithGoogle}
          className="px-5 py-2.5 rounded-lg bg-amber-500 text-slate-950 font-semibold text-sm hover:bg-amber-400"
        >
          Sign In with Google
        </button>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="max-w-xl mx-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center space-y-3">
        <Lock className="w-8 h-8 text-rose-600 mx-auto" />
        <h1 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          Admin Access Restricted
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Signed in as <span className="font-mono">{user.email}</span>. Only authorized educator accounts can write to the shared question bank. Your personal bookmarks, mock attempts, and mistakes remain synced to your private profile.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-mono text-xs text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" /> Verified Admin Session · {user.email}
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Question Bank Admin Console
          </h1>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Plus className="w-4 h-4 text-amber-600" />
            {editingId ? 'Edit Question' : 'Add New PYQ or Practice Question'}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs font-semibold text-slate-500 hover:underline"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label className="block text-xs font-mono text-slate-500 mb-1">Exam</label>
            <select
              value={exam}
              onChange={(e) => setExam(e.target.value as ExamName)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            >
              <option value="CDS">CDS</option>
              <option value="AFCAT">AFCAT</option>
              <option value="NDA">NDA</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-mono text-slate-500 mb-1">Year</label>
            <input
              type="number"
              min={2015}
              max={2030}
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-slate-500 mb-1">Difficulty</label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            >
              <option value="Basic">Basic</option>
              <option value="Moderate">Moderate</option>
              <option value="Exam-Level">Exam-Level</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-mono text-slate-500 mb-1">Source Classification</label>
            <select
              value={sourceType}
              onChange={(e) => setSourceType(e.target.value as SourceType)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            >
              <option value="PYQ-Based Practice">PYQ-Based Practice</option>
              <option value="Verified PYQ">Verified PYQ</option>
            </select>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-mono text-slate-500 mb-1">Paper / Shift</label>
            <input
              type="text"
              maxLength={80}
              value={paperShift}
              onChange={(e) => setPaperShift(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-slate-500 mb-1">Subject</label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            >
              <option value="English">English</option>
              <option value="General Knowledge">General Knowledge</option>
              <option value="Defence & Current Affairs">Defence &amp; Current Affairs</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-mono text-slate-500 mb-1">Topic</label>
            <input
              type="text"
              maxLength={100}
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-500 mb-1">Question Prompt</label>
          <textarea
            rows={3}
            maxLength={1500}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Enter exact question prompt..."
            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            required
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <input
            type="text"
            maxLength={300}
            value={optA}
            onChange={(e) => setOptA(e.target.value)}
            placeholder="Option (A)"
            className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            required
          />
          <input
            type="text"
            maxLength={300}
            value={optB}
            onChange={(e) => setOptB(e.target.value)}
            placeholder="Option (B)"
            className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            required
          />
          <input
            type="text"
            maxLength={300}
            value={optC}
            onChange={(e) => setOptC(e.target.value)}
            placeholder="Option (C)"
            className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            required
          />
          <input
            type="text"
            maxLength={300}
            value={optD}
            onChange={(e) => setOptD(e.target.value)}
            placeholder="Option (D)"
            className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            required
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-3 items-center">
          <div>
            <label className="block text-xs font-mono text-slate-500 mb-1">Correct Option</label>
            <select
              value={correctIndex}
              onChange={(e) => setCorrectIndex(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            >
              <option value={0}>Option (A)</option>
              <option value={1}>Option (B)</option>
              <option value={2}>Option (C)</option>
              <option value={3}>Option (D)</option>
            </select>
          </div>
          <label className="inline-flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 mt-4">
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
              className="rounded border-slate-300"
            />
            Publish immediately to student PYQ Database
          </label>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-mono text-slate-500 mb-1">English Explanation</label>
            <textarea
              rows={2}
              maxLength={2500}
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-slate-500 mb-1">Hindi Note (Optional)</label>
            <textarea
              rows={2}
              maxLength={800}
              value={hindiNote}
              onChange={(e) => setHindiNote(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            />
          </div>
        </div>

        {statusMsg && (
          <p className="text-xs font-medium text-amber-700 dark:text-amber-400">{statusMsg}</p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="px-5 py-2.5 rounded-lg bg-amber-500 text-slate-950 font-semibold text-sm hover:bg-amber-400 disabled:opacity-50"
        >
          {submitting ? 'Saving...' : editingId ? 'Update Question' : 'Save & Publish Question'}
        </button>
      </form>

      {/* Published/Draft Custom Questions List */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          Firestore Custom Questions ({customQuestions.length})
        </h2>
        {customQuestions.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            No custom questions added yet. Use the form above to add new exam items.
          </p>
        ) : (
          <div className="space-y-3">
            {customQuestions.map((q) => (
              <div
                key={q.id}
                className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 flex flex-wrap items-start justify-between gap-3"
              >
                <div className="space-y-1 max-w-2xl">
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {q.exam} {q.year} · {q.topic} · {q.sourceType} ·{' '}
                    {q.isPublished ? 'Published' : 'Draft'}
                  </p>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">{q.prompt}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => loadForEdit(q)}
                    className="px-3 py-1.5 rounded border border-slate-300 dark:border-slate-700 text-xs font-semibold"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteCustomQuestion(q.id)}
                    className="p-1.5 rounded border border-rose-200 dark:border-rose-800 text-rose-600"
                    aria-label="Delete question"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
