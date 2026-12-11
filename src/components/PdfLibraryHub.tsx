import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Download,
  ExternalLink,
  FileText,
  FolderPlus,
  Link2,
  NotebookPen,
  Search,
  Trash2,
  Upload,
} from 'lucide-react';
import { OXFORD_3000_WORDS } from '../data/oxford3000';
import {
  OXFORD_GRAMMAR_CHAPTERS,
  OXFORD_GRAMMAR_GLOSSARY,
} from '../data/oxfordGrammarGuide';
import { BUILTIN_PDF_LIBRARY, PdfBookResource } from '../data/pdfLibrary';

export interface PdfSelectionRequest {
  bookId: string;
  page: number;
  nonce: number;
}

interface PdfLibraryHubProps {
  selectedRequest?: PdfSelectionRequest | null;
}

interface StoredCustomPdfMeta {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  fileSize: string;
  url: string;
  isLocalFile: boolean;
  addedAt: string;
}

const CUSTOM_PDF_STORAGE_KEY = 'sda_custom_pdfs_v1';
const PDF_NOTES_STORAGE_KEY = 'sda_pdf_study_notes_v1';

export function PdfLibraryHub({ selectedRequest }: PdfLibraryHubProps) {
  const [customPdfs, setCustomPdfs] = useState<StoredCustomPdfMeta[]>(() => {
    try {
      const raw = localStorage.getItem(CUSTOM_PDF_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as StoredCustomPdfMeta[];
      // Blob URLs from previous browser sessions expire on reload; clear stale blob URLs cleanly
      return parsed.map((item) => (item.isLocalFile ? { ...item, url: '' } : item));
    } catch {
      return [];
    }
  });

  const [notesByPdf, setNotesByPdf] = useState<Record<string, string>>(() => {
    try {
      const raw = localStorage.getItem(PDF_NOTES_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, string>) : {};
    } catch {
      return {};
    }
  });

  const [categoryFilter, setCategoryFilter] = useState<
    'All' | PdfBookResource['category']
  >('All');
  const [selectedId, setSelectedId] = useState<string>(
    selectedRequest?.bookId || BUILTIN_PDF_LIBRARY[0].id
  );
  const [activePage, setActivePage] = useState<number>(selectedRequest?.page || 1);
  const [pageInput, setPageInput] = useState<string>(String(selectedRequest?.page || 1));
  const [oxfordInlineView, setOxfordInlineView] = useState(false);
  const [oxfordInlineQuery, setOxfordInlineQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [linkTitle, setLinkTitle] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [linkAuthor, setLinkAuthor] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const blobUrlsRef = useRef<string[]>([]);

  useEffect(() => {
    if (!selectedRequest) return;
    setCategoryFilter('All');
    setSelectedId(selectedRequest.bookId);
    const safePg = Math.max(1, Math.min(2000, Math.round(selectedRequest.page || 1)));
    setActivePage(safePg);
    setPageInput(String(safePg));
    setOxfordInlineView(false);
  }, [selectedRequest]);

  useEffect(() => {
    try {
      // Do not persist transient blob URLs
      const serializable = customPdfs.map((item) =>
        item.isLocalFile ? { ...item, url: '' } : item
      );
      localStorage.setItem(CUSTOM_PDF_STORAGE_KEY, JSON.stringify(serializable));
    } catch {
      // ignore storage quota errors
    }
  }, [customPdfs]);

  useEffect(() => {
    try {
      localStorage.setItem(PDF_NOTES_STORAGE_KEY, JSON.stringify(notesByPdf));
    } catch {
      // ignore storage quota errors
    }
  }, [notesByPdf]);

  useEffect(() => {
    return () => {
      blobUrlsRef.current.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  const allBooks: PdfBookResource[] = useMemo(() => {
    const mappedCustom: PdfBookResource[] = customPdfs.map((c) => ({
      id: c.id,
      title: c.title,
      subtitle: c.subtitle || 'User-Added Study PDF',
      author: c.author || 'Personal Study Material',
      category: 'Custom PDF',
      fileSize: c.fileSize,
      url: c.url,
      examRelevance: 'Custom Defence / English Study Material',
      description: c.isLocalFile
        ? c.url
          ? 'Loaded from your device for this session.'
          : 'Local PDF metadata saved. Re-select the PDF file from your device to view it again.'
        : `Linked external PDF added on ${c.addedAt}.`,
      quickJumps: [{ label: 'Cover / Page 1', page: 1 }],
      isBuiltIn: false,
    }));
    return [...BUILTIN_PDF_LIBRARY, ...mappedCustom];
  }, [customPdfs]);

  const filteredBooks = useMemo(() => {
    if (categoryFilter === 'All') return allBooks;
    return allBooks.filter((b) => b.category === categoryFilter);
  }, [allBooks, categoryFilter]);

  const activeBook =
    allBooks.find((b) => b.id === selectedId) || filteredBooks[0] || BUILTIN_PDF_LIBRARY[0];

  const handleSelectBook = (book: PdfBookResource) => {
    setSelectedId(book.id);
    setActivePage(1);
    setPageInput('1');
    setOxfordInlineView(false);
  };

  const oxfordFilteredWords = useMemo(() => {
    if (activeBook.id !== 'pdf-oxford-3000') return [];
    const q = oxfordInlineQuery.trim().toLowerCase();
    return OXFORD_3000_WORDS.filter((w) => {
      if (q) {
        return (
          w.word.toLowerCase().includes(q) ||
          w.grammarInfo.toLowerCase().includes(q)
        );
      }
      return w.page === Math.min(11, Math.max(1, activePage));
    });
  }, [activeBook.id, activePage, oxfordInlineQuery]);

  const oxfordFilteredChapters = useMemo(() => {
    if (activeBook.id !== 'pdf-oxford-guide-grammar') return [];
    const q = oxfordInlineQuery.trim().toLowerCase();
    if (!q) return OXFORD_GRAMMAR_CHAPTERS;
    return OXFORD_GRAMMAR_CHAPTERS.filter(
      (ch) =>
        ch.title.toLowerCase().includes(q) ||
        ch.summary.toLowerCase().includes(q) ||
        ch.part.toLowerCase().includes(q) ||
        ch.sectionRange.toLowerCase().includes(q) ||
        `ch ${ch.chapter}`.includes(q) ||
        ch.examRules.some((r) => r.toLowerCase().includes(q))
    );
  }, [activeBook.id, oxfordInlineQuery]);

  const oxfordFilteredGlossary = useMemo(() => {
    if (activeBook.id !== 'pdf-oxford-guide-grammar') return [];
    const q = oxfordInlineQuery.trim().toLowerCase();
    if (!q) return [];
    return OXFORD_GRAMMAR_GLOSSARY.filter(
      (g) => g.term.toLowerCase().includes(q) || g.definition.toLowerCase().includes(q)
    );
  }, [activeBook.id, oxfordInlineQuery]);

  const handleJumpPage = (page: number) => {
    const safePage = Math.max(1, Math.min(2000, Math.round(page)));
    setActivePage(safePage);
    setPageInput(String(safePage));
  };

  const handleLocalPdfUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setFormError('Please select a valid .pdf file.');
      return;
    }
    setFormError(null);
    const objectUrl = URL.createObjectURL(file);
    blobUrlsRef.current.push(objectUrl);

    const sizeLabel =
      file.size >= 1024 * 1024
        ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
        : `${Math.max(1, Math.round(file.size / 1024))} KB`;

    const cleanName = file.name.replace(/\.pdf$/i, '').replace(/[_-]+/g, ' ');
    const newId = `pdf-local-${Date.now()}`;
    const entry: StoredCustomPdfMeta = {
      id: newId,
      title: cleanName || file.name,
      subtitle: 'Uploaded Local PDF',
      author: 'Local File',
      fileSize: sizeLabel,
      url: objectUrl,
      isLocalFile: true,
      addedAt: new Date().toISOString().slice(0, 10),
    };
    setCustomPdfs((prev) => [entry, ...prev]);
    setSelectedId(newId);
    setActivePage(1);
    setPageInput('1');
    setShowAddForm(false);
    e.target.value = '';
  };

  const handleAddPdfUrl = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const trimmedUrl = linkUrl.trim();
    const trimmedTitle = linkTitle.trim();
    if (!trimmedTitle || !trimmedUrl) {
      setFormError('Please enter both a book title and a valid PDF URL.');
      return;
    }
    if (!/^https?:\/\//i.test(trimmedUrl) && !trimmedUrl.startsWith('/')) {
      setFormError('URL must start with https://, http://, or /');
      return;
    }

    const newId = `pdf-url-${Date.now()}`;
    const entry: StoredCustomPdfMeta = {
      id: newId,
      title: trimmedTitle,
      subtitle: 'External PDF Resource',
      author: linkAuthor.trim() || 'Added Reference',
      fileSize: 'Web PDF',
      url: trimmedUrl,
      isLocalFile: false,
      addedAt: new Date().toISOString().slice(0, 10),
    };
    setCustomPdfs((prev) => [entry, ...prev]);
    setSelectedId(newId);
    setActivePage(1);
    setPageInput('1');
    setLinkTitle('');
    setLinkUrl('');
    setLinkAuthor('');
    setShowAddForm(false);
  };

  const handleDeleteCustom = (id: string) => {
    setCustomPdfs((prev) => prev.filter((item) => item.id !== id));
    if (selectedId === id) {
      setSelectedId(BUILTIN_PDF_LIBRARY[0].id);
      setActivePage(1);
      setPageInput('1');
    }
  };

  const iframeSrc = activeBook.url ? `${activeBook.url}#page=${activePage}` : '';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Reference Books &amp; PDF Library
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Read The Oxford 3000, Oxford Guide to English Grammar, and Wren &amp; Martin directly in-app, jump to key exam chapters, or add your own PDFs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf,.pdf"
            onChange={handleLocalPdfUpload}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500 text-slate-950 text-xs sm:text-sm font-semibold hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0"
          >
            <Upload className="w-4 h-4" />
            Open Local PDF
          </button>
          <button
            type="button"
            onClick={() => setShowAddForm((s) => !s)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-semibold hover:border-amber-500 transition-colors whitespace-nowrap shrink-0"
          >
            <FolderPlus className="w-4 h-4" />
            Add PDF Link
          </button>
        </div>
      </div>

      {showAddForm && (
        <form
          onSubmit={handleAddPdfUrl}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Link2 className="w-4 h-4 text-amber-600" />
              Add External Study PDF URL
            </h2>
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            <input
              type="text"
              value={linkTitle}
              onChange={(e) => setLinkTitle(e.target.value)}
              placeholder="Book or PDF Title (e.g. CDS II 2025 Paper)"
              className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100"
            />
            <input
              type="text"
              value={linkAuthor}
              onChange={(e) => setLinkAuthor(e.target.value)}
              placeholder="Author / Source (optional)"
              className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100"
            />
            <input
              type="url"
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
              placeholder="https://.../document.pdf"
              className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100"
            />
          </div>

          {formError && <p className="text-xs text-rose-600 dark:text-rose-400">{formError}</p>}

          <div className="flex items-center gap-2">
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 text-xs font-semibold"
            >
              Save to Library
            </button>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {(
          ['All', 'Vocabulary', 'Grammar Reference', 'Grammar & Composition', 'Custom PDF'] as const
        ).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategoryFilter(cat)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
              categoryFilter === cat
                ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-amber-500'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Main Split: Book Shelf + Embedded Reader */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Shelf List */}
        <div className="lg:col-span-4 space-y-3">
          {filteredBooks.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 text-center text-sm text-slate-500 dark:text-slate-400">
              No PDFs in this category yet. Click &ldquo;Open Local PDF&rdquo; or &ldquo;Add PDF Link&rdquo; above.
            </div>
          ) : (
            filteredBooks.map((book) => {
              const isSelected = book.id === activeBook.id;
              return (
                <div
                  key={book.id}
                  onClick={() => handleSelectBook(book)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectBook(book);
                    }
                  }}
                  className={`cursor-pointer rounded-xl border p-4 transition-colors ${
                    isSelected
                      ? 'bg-amber-50/70 dark:bg-amber-950/30 border-amber-500'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-amber-500/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] text-amber-700 dark:text-amber-400">
                        {book.category} · {book.fileSize}
                      </p>
                      <h2 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white leading-snug">
                        {book.title}
                      </h2>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                        {book.author}
                      </p>
                    </div>
                    <FileText className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-1" />
                  </div>

                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {book.description}
                  </p>

                  <div className="mt-3 pt-2.5 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    <span className="truncate">{book.examRelevance}</span>
                    {!book.isBuiltIn && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteCustom(book.id);
                        }}
                        className="p-1 rounded text-slate-400 hover:text-rose-600"
                        aria-label={`Remove ${book.title}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Interactive PDF Reader & Notes */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
            {/* Reader Toolbar */}
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-amber-700 dark:text-amber-400">
                  {activeBook.category} · {activeBook.fileSize} · Page {activePage}
                </p>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white truncate">
                  {activeBook.title}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const parsed = Number(pageInput);
                    if (!Number.isNaN(parsed) && parsed > 0) {
                      handleJumpPage(parsed);
                    }
                  }}
                  className="flex items-center gap-1.5"
                >
                  <label htmlFor="pdf-page-jump" className="text-xs font-mono text-slate-500">
                    Page:
                  </label>
                  <input
                    id="pdf-page-jump"
                    type="number"
                    min={1}
                    max={2000}
                    value={pageInput}
                    onChange={(e) => setPageInput(e.target.value)}
                    className="w-16 px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono text-slate-900 dark:text-slate-100"
                  />
                  <button
                    type="submit"
                    className="px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-amber-500"
                  >
                    Go
                  </button>
                </form>

                {(activeBook.id === 'pdf-oxford-3000' ||
                  activeBook.id === 'pdf-oxford-guide-grammar') && (
                  <button
                    type="button"
                    onClick={() => setOxfordInlineView((v) => !v)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      oxfordInlineView
                        ? 'bg-amber-500 text-slate-950 border-transparent'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-amber-500'
                    }`}
                  >
                    {oxfordInlineView
                      ? 'Show PDF Viewer'
                      : activeBook.id === 'pdf-oxford-3000'
                      ? 'Searchable Text View'
                      : 'Chapter Index View'}
                  </button>
                )}

                {activeBook.url && (
                  <>
                    <a
                      href={activeBook.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-amber-500"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Full Tab
                    </a>
                    <a
                      href={activeBook.url}
                      download
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 text-xs font-semibold"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download
                    </a>
                  </>
                )}
              </div>
            </div>

            {/* Chapter Quick Jumps */}
            <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5" /> Quick Chapters:
              </span>
              {activeBook.quickJumps.map((jump) => (
                <button
                  key={jump.label}
                  type="button"
                  onClick={() => handleJumpPage(jump.page)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors ${
                    activePage === jump.page
                      ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 font-semibold'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-amber-500'
                  }`}
                >
                  {jump.label} (p.{jump.page})
                </button>
              ))}
            </div>

            {/* Embedded PDF Frame or Inline Searchable View */}
            {activeBook.id === 'pdf-oxford-3000' && oxfordInlineView ? (
              <div className="p-4 sm:p-5 space-y-4 max-h-[620px] overflow-y-auto bg-slate-50/50 dark:bg-slate-950">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="relative flex-1 min-w-[220px]">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={oxfordInlineQuery}
                      onChange={(e) => setOxfordInlineQuery(e.target.value)}
                      placeholder="Filter all 3,000 words (or clear to view active PDF page)..."
                      className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {oxfordInlineQuery.trim()
                      ? `${oxfordFilteredWords.length} matches across all 11 pages`
                      : `PDF Page ${Math.min(11, Math.max(1, activePage))} / 11 · ${oxfordFilteredWords.length} words`}
                  </span>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {oxfordFilteredWords.slice(0, 180).map((entry) => (
                    <div
                      key={entry.id}
                      className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-sm text-slate-900 dark:text-white truncate">
                          {entry.word}
                        </span>
                        <span className="font-mono text-[11px] text-amber-700 dark:text-amber-400 shrink-0 tabular-nums">
                          {entry.levels.join('/')} · p.{entry.page}
                        </span>
                      </div>
                      <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate mt-0.5">
                        {entry.grammarInfo}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : activeBook.id === 'pdf-oxford-guide-grammar' && oxfordInlineView ? (
              <div className="p-4 sm:p-5 space-y-4 max-h-[620px] overflow-y-auto bg-slate-50/50 dark:bg-slate-950">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="relative flex-1 min-w-[220px]">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={oxfordInlineQuery}
                      onChange={(e) => setOxfordInlineQuery(e.target.value)}
                      placeholder="Search all 40 chapters, grammar rules, or glossary terms..."
                      className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {oxfordFilteredChapters.length} / 40 Chapters · 453 PDF Pages
                  </span>
                </div>

                <div className="space-y-3">
                  {oxfordFilteredChapters.map((ch) => (
                    <div
                      key={ch.id}
                      className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-mono text-[11px] text-amber-700 dark:text-amber-400 tabular-nums">
                            {ch.part} · {ch.sectionRange} · Book p.{ch.bookPage}
                          </p>
                          <h3 className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                            Chapter {ch.chapter}: {ch.title}
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            handleJumpPage(ch.pdfPage);
                            setOxfordInlineView(false);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 text-xs font-semibold hover:bg-amber-400 whitespace-nowrap shrink-0 tabular-nums"
                        >
                          Open PDF p.{ch.pdfPage} →
                        </button>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {ch.summary}
                      </p>
                      <ul className="space-y-1 pt-1">
                        {ch.examRules.slice(0, 2).map((rule, rIdx) => (
                          <li
                            key={rIdx}
                            className="text-[11px] sm:text-xs text-slate-700 dark:text-slate-300 leading-relaxed"
                          >
                            • {rule}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {oxfordFilteredGlossary.length > 0 && (
                  <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                        Glossary Matches ({oxfordFilteredGlossary.length})
                      </h4>
                      <button
                        type="button"
                        onClick={() => {
                          handleJumpPage(404);
                          setOxfordInlineView(false);
                        }}
                        className="text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline whitespace-nowrap shrink-0"
                      >
                        Open Glossary PDF p.404 →
                      </button>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-2.5">
                      {oxfordFilteredGlossary.slice(0, 12).map((g) => (
                        <div
                          key={g.term}
                          className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                        >
                          <p className="text-xs font-bold text-slate-900 dark:text-white">
                            {g.term}{' '}
                            {g.ref && (
                              <span className="font-mono font-normal text-amber-700 dark:text-amber-400">
                                ({g.ref})
                              </span>
                            )}
                          </p>
                          <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                            {g.definition}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : iframeSrc ? (
              <div className="bg-slate-100 dark:bg-slate-950 h-[620px] w-full">
                <object
                  key={`${activeBook.id}-${activePage}`}
                  data={iframeSrc}
                  type="application/pdf"
                  aria-label={activeBook.title}
                  className="w-full h-full"
                >
                  <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-3">
                    <FileText className="w-9 h-9 text-amber-600 dark:text-amber-400" />
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      Inline PDF plugin is blocked in this browser frame
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 max-w-md">
                      Open {activeBook.title} in a full tab or download it directly.
                      {activeBook.id === 'pdf-oxford-3000' &&
                        ' You can also switch to Searchable Text View above to browse all words inline.'}
                      {activeBook.id === 'pdf-oxford-guide-grammar' &&
                        ' You can also switch to Chapter Index View above to browse all 40 chapters and key rules inline.'}
                    </p>
                    <div className="flex flex-wrap justify-center gap-2.5 pt-1">
                      <a
                        href={activeBook.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-500 text-slate-950 text-xs font-semibold"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Open PDF in New Tab
                      </a>
                      <a
                        href={activeBook.url}
                        download
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-800 dark:text-slate-200"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Download PDF
                      </a>
                    </div>
                  </div>
                </object>
              </div>
            ) : (
              <div className="p-10 text-center space-y-3">
                <FileText className="w-8 h-8 text-amber-600 mx-auto" />
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  Re-select local PDF to open in viewer
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                  Browser security clears local file handles after a page refresh. Select the PDF again to resume reading alongside your saved study notes below.
                </p>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500 text-slate-950 text-xs font-semibold"
                >
                  <Upload className="w-3.5 h-3.5" />
                  Select PDF File
                </button>
              </div>
            )}
          </div>

          {/* Personal Study Notes per PDF */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <NotebookPen className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                Study Notes for {activeBook.title}
              </h3>
              <span className="font-mono text-[11px] text-slate-400">Saved automatically</span>
            </div>
            <textarea
              rows={3}
              value={notesByPdf[activeBook.id] || ''}
              onChange={(e) =>
                setNotesByPdf((prev) => ({
                  ...prev,
                  [activeBook.id]: e.target.value,
                }))
              }
              placeholder="Write page numbers, grammar rules, or tough words from this PDF (e.g., Wren & Martin p.108 Proximity Rule)..."
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
