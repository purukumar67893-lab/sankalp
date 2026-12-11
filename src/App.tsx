import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BarChart3,
  BookOpen,
  Calendar,
  Compass,
  FileText,
  Flame,
  Globe,
  Home,
  Layers,
  Lock,
  LogOut,
  Menu,
  Moon,
  Newspaper,
  Repeat,
  Search,
  Shield,
  Sun,
  Target,
  Timer,
  X,
} from 'lucide-react';
import { AdminPanel } from './components/AdminPanel';
import { AnalyticsAndRevisionHub } from './components/AnalyticsAndRevisionHub';
import { CurrentAffairsHub } from './components/CurrentAffairsHub';
import { DailyUpdateHub } from './components/DailyUpdateHub';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ErrorSpottingHub } from './components/ErrorSpottingHub';
import { ExamPrepHub } from './components/ExamPrepHub';
import { GrammarHub } from './components/GrammarHub';
import { HomeDashboard } from './components/HomeDashboard';
import { MockTestHub } from './components/MockTestHub';
import { OwsAndIdiomsHub } from './components/OwsAndIdiomsHub';
import { PdfLibraryHub, PdfSelectionRequest } from './components/PdfLibraryHub';
import { PhrasalVerbsHub } from './components/PhrasalVerbsHub';
import { PyqDatabaseHub } from './components/PyqDatabaseHub';
import { ReadingEditorialHub } from './components/ReadingEditorialHub';
import { VocabularyHub } from './components/VocabularyHub';
import { StudyProvider, useStudy } from './context/StudyContext';
import { CURRENT_AFFAIRS_2026 } from './data/currentAffairs';
import { IDIOMS_DB } from './data/idioms';
import { ONE_WORD_SUBSTITUTIONS } from './data/oneWord';
import { OXFORD_3000_WORDS } from './data/oxford3000';
import { OXFORD_GRAMMAR_CHAPTERS } from './data/oxfordGrammarGuide';
import { BUILTIN_PDF_LIBRARY } from './data/pdfLibrary';
import { PHRASAL_VERBS } from './data/phrasalVerbs';
import { PYQ_ITEMS } from './data/pyqs';
import { VOCABULARY_DB } from './data/vocabulary';
import { NavSectionId } from './types';

interface NavGroup {
  heading: string;
  items: { id: NavSectionId; label: string; icon: React.ComponentType<{ className?: string }> }[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    heading: 'Command & Exams',
    items: [
      { id: 'home', label: 'Home Dashboard', icon: Home },
      { id: 'daily-update', label: 'Daily Updates', icon: Calendar },
      { id: 'cds', label: 'CDS Preparation', icon: Shield },
      { id: 'afcat', label: 'AFCAT Preparation', icon: Compass },
      { id: 'nda', label: 'NDA Preparation', icon: Target },
    ],
  },
  {
    heading: 'English Core',
    items: [
      { id: 'grammar', label: 'English Grammar', icon: BookOpen },
      { id: 'error-spotting', label: 'Error Spotting', icon: Layers },
      { id: 'vocabulary', label: 'Vocabulary (1,250+)', icon: BookOpen },
      { id: 'ows', label: 'One-Word Substitution', icon: FileText },
      { id: 'idioms', label: 'Idioms & Proverbs (570+)', icon: Award },
      { id: 'phrasal-verbs', label: 'Phrasal Verbs', icon: Repeat },
      { id: 'comprehension', label: 'Reading Comprehension', icon: FileText },
      { id: 'editorial', label: 'Editorial Analysis', icon: Newspaper },
      { id: 'pdf-library', label: 'Reference PDFs (3 Books)', icon: BookOpen },
    ],
  },
  {
    heading: 'GK, PYQs & Practice',
    items: [
      { id: 'current-affairs', label: 'Current Affairs 2026', icon: Globe },
      { id: 'pyq-db', label: 'PYQ Database', icon: Layers },
      { id: 'mock-test', label: 'Mock Test', icon: Timer },
      { id: 'analytics', label: 'Performance Analysis', icon: BarChart3 },
      { id: 'revision', label: 'Revision Centre', icon: Flame },
      { id: 'admin', label: 'Admin Panel', icon: Lock },
    ],
  },
];

function AcademyShell() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('sda_theme') === 'dark';
    } catch {
      return false;
    }
  });
  const [globalQuery, setGlobalQuery] = useState('');
  const [pdfRequest, setPdfRequest] = useState<PdfSelectionRequest | null>(null);

  const { user, signInWithGoogle, logout, syncError } = useStudy();

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('sda_theme', darkMode ? 'dark' : 'light');
    } catch {
      // ignore storage failure
    }
  }, [darkMode]);

  const navigateTo = (id: NavSectionId) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    setGlobalQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openPdfBook = (bookId: string, page = 1) => {
    setPdfRequest({ bookId, page, nonce: Date.now() });
    navigateTo('pdf-library');
  };

  const quickSearchResults = useMemo(() => {
    const q = globalQuery.trim().toLowerCase();
    if (q.length < 2) return [];
    const results: { label: string; sub: string; target: NavSectionId; pdfBookId?: string; pdfPage?: number }[] = [];

    VOCABULARY_DB.filter((v) => v.word.toLowerCase().includes(q))
      .slice(0, 3)
      .forEach((v) =>
        results.push({ label: `Vocab: ${v.word}`, sub: `${v.meaningEn} (${v.meaningHi})`, target: 'vocabulary' })
      );

    OXFORD_3000_WORDS.filter((w) => w.word.toLowerCase().includes(q))
      .slice(0, 2)
      .forEach((w) =>
        results.push({
          label: `Oxford 3000: ${w.word}`,
          sub: `${w.grammarInfo} · PDF p.${w.page}`,
          target: 'pdf-library',
          pdfBookId: 'pdf-oxford-3000',
          pdfPage: w.page,
        })
      );

    IDIOMS_DB.filter((i) => i.idiom.toLowerCase().includes(q))
      .slice(0, 3)
      .forEach((i) =>
        results.push({ label: `Idiom: ${i.idiom}`, sub: i.meaningEn, target: 'idioms' })
      );

    ONE_WORD_SUBSTITUTIONS.filter((o) => o.word.toLowerCase().includes(q) || o.meaningEn.toLowerCase().includes(q))
      .slice(0, 2)
      .forEach((o) =>
        results.push({ label: `OWS: ${o.word}`, sub: o.meaningEn, target: 'ows' })
      );

    PHRASAL_VERBS.filter((p) => p.verb.toLowerCase().includes(q))
      .slice(0, 2)
      .forEach((p) =>
        results.push({ label: `Phrasal: ${p.verb}`, sub: p.meaningEn, target: 'phrasal-verbs' })
      );

    CURRENT_AFFAIRS_2026.filter((c) => c.title.toLowerCase().includes(q) || c.summary.toLowerCase().includes(q))
      .slice(0, 2)
      .forEach((c) =>
        results.push({ label: `CA 2026: ${c.title}`, sub: `${c.category} · ${c.dateOfInfo}`, target: 'current-affairs' })
      );

    PYQ_ITEMS.filter((p) => p.topic.toLowerCase().includes(q) || p.prompt.toLowerCase().includes(q))
      .slice(0, 2)
      .forEach((p) =>
        results.push({ label: `${p.exam} ${p.year} PYQ: ${p.topic}`, sub: p.prompt.slice(0, 90), target: 'pyq-db' })
      );

    OXFORD_GRAMMAR_CHAPTERS.filter(
      (ch) =>
        ch.title.toLowerCase().includes(q) ||
        ch.summary.toLowerCase().includes(q) ||
        ch.examRules.some((r) => r.toLowerCase().includes(q))
    )
      .slice(0, 2)
      .forEach((ch) =>
        results.push({
          label: `Oxford Grammar Ch ${ch.chapter}: ${ch.title}`,
          sub: `${ch.sectionRange} · PDF p.${ch.pdfPage}`,
          target: 'pdf-library',
          pdfBookId: 'pdf-oxford-guide-grammar',
          pdfPage: ch.pdfPage,
        })
      );

    BUILTIN_PDF_LIBRARY.filter(
      (b) => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q) || b.category.toLowerCase().includes(q)
    )
      .slice(0, 2)
      .forEach((b) =>
        results.push({ label: `PDF: ${b.title}`, sub: b.subtitle, target: 'pdf-library', pdfBookId: b.id, pdfPage: 1 })
      );

    return results.slice(0, 8);
  }, [globalQuery]);

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <HomeDashboard onNavigate={navigateTo} onOpenPdf={openPdfBook} />;
      case 'daily-update':
        return <DailyUpdateHub onNavigate={navigateTo} onOpenPdf={openPdfBook} />;
      case 'cds':
        return <ExamPrepHub exam="CDS" onNavigate={navigateTo} />;
      case 'afcat':
        return <ExamPrepHub exam="AFCAT" onNavigate={navigateTo} />;
      case 'nda':
        return <ExamPrepHub exam="NDA" onNavigate={navigateTo} />;
      case 'grammar':
        return <GrammarHub onOpenPdf={openPdfBook} />;
      case 'error-spotting':
        return <ErrorSpottingHub />;
      case 'vocabulary':
        return <VocabularyHub onOpenPdf={openPdfBook} />;
      case 'ows':
        return <OwsAndIdiomsHub mode="ows" />;
      case 'idioms':
        return <OwsAndIdiomsHub mode="idioms" />;
      case 'phrasal-verbs':
        return <PhrasalVerbsHub />;
      case 'comprehension':
        return <ReadingEditorialHub mode="comprehension" />;
      case 'editorial':
        return <ReadingEditorialHub mode="editorial" />;
      case 'pdf-library':
        return <PdfLibraryHub selectedRequest={pdfRequest} />;
      case 'current-affairs':
        return <CurrentAffairsHub />;
      case 'pyq-db':
        return <PyqDatabaseHub />;
      case 'mock-test':
        return <MockTestHub />;
      case 'analytics':
        return <AnalyticsAndRevisionHub mode="analytics" onNavigate={navigateTo} />;
      case 'revision':
        return <AnalyticsAndRevisionHub mode="revision" onNavigate={navigateTo} />;
      case 'admin':
        return <AdminPanel />;
      default:
        return <HomeDashboard onNavigate={navigateTo} onOpenPdf={openPdfBook} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Strict 3-Zone Top Header Bar */}
      <header className="sticky top-0 z-30 h-16 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200 dark:border-slate-800 px-4 lg:px-6 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            className="lg:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0"
          >
            <Shield className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
            <span className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              Sankalp Defence Academy
            </span>
          </button>
        </div>

        {/* Zone 2: 5 Concise Single-Line Top Links */}
        <nav className="hidden md:flex items-center gap-6 overflow-x-auto">
          {(
            [
              { id: 'home', label: 'Dashboard' },
              { id: 'daily-update', label: 'Daily Updates' },
              { id: 'pyq-db', label: 'PYQ Bank' },
              { id: 'grammar', label: 'Grammar' },
              { id: 'pdf-library', label: 'PDF Library' },
            ] as { id: NavSectionId; label: string }[]
          ).map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => navigateTo(link.id)}
              className={`whitespace-nowrap text-sm font-medium transition-colors ${
                activeSection === link.id
                  ? 'text-amber-700 dark:text-amber-400 font-semibold'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action CTA */}
        <div className="shrink-0">
          {user ? (
            <button
              type="button"
              onClick={() => navigateTo('mock-test')}
              className="whitespace-nowrap px-4 py-2 rounded-lg bg-amber-500 text-slate-950 text-xs sm:text-sm font-semibold hover:bg-amber-400 transition-colors"
            >
              Start Mock Test
            </button>
          ) : (
            <button
              type="button"
              onClick={signInWithGoogle}
              className="whitespace-nowrap px-4 py-2 rounded-lg bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Sign In to Sync
            </button>
          )}
        </div>
      </header>

      <div className="flex-1 flex max-w-[1600px] w-full mx-auto">
        {/* Left Navigation Sidebar */}
        <aside
          className={`${
            mobileMenuOpen ? 'fixed inset-y-0 left-0 top-16 z-20 block' : 'hidden'
          } lg:block w-72 shrink-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 overflow-y-auto`}
        >
          <div className="p-4 space-y-5">
            {/* Global Search */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={globalQuery}
                onChange={(e) => setGlobalQuery(e.target.value)}
                placeholder="Quick search all modules..."
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500"
              />
              {quickSearchResults.length > 0 && (
                <div className="absolute left-0 right-0 mt-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg z-30 max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                  {quickSearchResults.map((res, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() =>
                        res.pdfBookId
                          ? openPdfBook(res.pdfBookId, res.pdfPage || 1)
                          : navigateTo(res.target)
                      }
                      className="w-full text-left px-3 py-2 hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                        {res.label}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {res.sub}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 18 Section Links */}
            {NAV_GROUPS.map((group) => (
              <div key={group.heading} className="space-y-1">
                <p className="px-2.5 font-mono text-[11px] uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  {group.heading}
                </p>
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigateTo(item.id)}
                      className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm transition-colors ${
                        active
                          ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-300 font-semibold'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            ))}

            {/* Workspace Controls: Theme + Account */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
              <button
                type="button"
                onClick={() => setDarkMode((d) => !d)}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <span>{darkMode ? 'Dark Study Mode' : 'Light Study Mode'}</span>
                {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-500" />}
              </button>

              {user ? (
                <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                      {user.displayName || 'Aspirant'}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {user.email}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={logout}
                    className="p-1.5 rounded border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-rose-600"
                    aria-label="Sign out"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={signInWithGoogle}
                  className="w-full py-2 px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  Google Cloud Sync
                </button>
              )}
            </div>
          </div>
        </aside>

        {/* Main Workspace */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
          {syncError && (
            <div className="mb-5 p-3.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200">
              {syncError}
            </div>
          )}
          {renderSection()}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <StudyProvider>
        <AcademyShell />
      </StudyProvider>
    </ErrorBoundary>
  );
}
