import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { User, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  BOOTSTRAP_ADMIN_EMAIL,
  OperationType,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  testConnection,
} from '../firebase';
import {
  BookmarkRecord,
  DifficultyLevel,
  ExamName,
  MistakeEntry,
  MockAttemptRecord,
  PYQItem,
  SourceType,
  UserProfileData,
} from '../types';

export interface VocabProgressRecord {
  wordId: string;
  word: string;
  masteryLevel: number; // 1..5
  nextReviewDate: string; // YYYY-MM-DD
}

export interface CustomQuestionRecord {
  id: string;
  exam: ExamName;
  year: number;
  paperShift: string;
  subject: string;
  topic: string;
  difficulty: DifficultyLevel;
  sourceType: SourceType;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  hindiNote: string;
  isPublished: boolean;
  createdBy: string;
}

interface StudyContextValue {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  firebaseOnline: boolean;
  syncError: string | null;
  profile: UserProfileData;
  bookmarks: BookmarkRecord[];
  mistakes: MistakeEntry[];
  mockAttempts: MockAttemptRecord[];
  vocabProgress: Record<string, VocabProgressRecord>;
  customQuestions: CustomQuestionRecord[];
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  updateProfileSettings: (updates: Partial<Pick<UserProfileData, 'displayName' | 'targetExam' | 'dailyGoal'>>) => Promise<void>;
  incrementDailyProgress: (count?: number) => Promise<void>;
  toggleBookmark: (item: Omit<BookmarkRecord, 'id' | 'userId'>) => Promise<void>;
  isBookmarked: (itemId: string) => boolean;
  recordMistake: (entry: Omit<MistakeEntry, 'id' | 'userId' | 'resolved' | 'attempts'>) => Promise<void>;
  toggleMistakeResolved: (mistakeId: string) => Promise<void>;
  saveMockAttempt: (attempt: Omit<MockAttemptRecord, 'id' | 'createdAtLabel'>) => Promise<void>;
  updateVocabMastery: (wordId: string, word: string, masteryLevel: number) => Promise<void>;
  upsertCustomQuestion: (
    q: Omit<CustomQuestionRecord, 'id' | 'createdBy'>,
    existingId?: string
  ) => Promise<void>;
  deleteCustomQuestion: (questionId: string) => Promise<void>;
  publishedCustomPyqs: PYQItem[];
}

const StudyContext = createContext<StudyContextValue | null>(null);

function todayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

function addDaysIso(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function sanitizeId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 120);
  return cleaned || 'item';
}

const DEFAULT_PROFILE: UserProfileData = {
  uid: 'guest',
  displayName: 'Defence Aspirant',
  targetExam: 'CDS',
  streakDays: 1,
  dailyGoal: 25,
  todayCompleted: 0,
  lastActiveDate: todayIsoDate(),
};

export function StudyProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [firebaseOnline, setFirebaseOnline] = useState(true);
  const [syncError, setSyncError] = useState<string | null>(null);

  const [profile, setProfile] = useState<UserProfileData>(() => {
    try {
      const saved = localStorage.getItem('sda_guest_profile');
      if (saved) return JSON.parse(saved) as UserProfileData;
    } catch {
      // ignore storage failure
    }
    return DEFAULT_PROFILE;
  });

  const [bookmarks, setBookmarks] = useState<BookmarkRecord[]>(() => {
    try {
      const saved = localStorage.getItem('sda_guest_bookmarks');
      return saved ? (JSON.parse(saved) as BookmarkRecord[]) : [];
    } catch {
      return [];
    }
  });

  const [mistakes, setMistakes] = useState<MistakeEntry[]>(() => {
    try {
      const saved = localStorage.getItem('sda_guest_mistakes');
      return saved ? (JSON.parse(saved) as MistakeEntry[]) : [];
    } catch {
      return [];
    }
  });

  const [mockAttempts, setMockAttempts] = useState<MockAttemptRecord[]>(() => {
    try {
      const saved = localStorage.getItem('sda_guest_mocks');
      return saved ? (JSON.parse(saved) as MockAttemptRecord[]) : [];
    } catch {
      return [];
    }
  });

  const [vocabProgress, setVocabProgress] = useState<Record<string, VocabProgressRecord>>(() => {
    try {
      const saved = localStorage.getItem('sda_guest_vocab');
      return saved ? (JSON.parse(saved) as Record<string, VocabProgressRecord>) : {};
    } catch {
      return {};
    }
  });

  const [customQuestions, setCustomQuestions] = useState<CustomQuestionRecord[]>([]);

  // Persist guest changes locally when signed out
  useEffect(() => {
    if (!user) {
      try {
        localStorage.setItem('sda_guest_profile', JSON.stringify(profile));
        localStorage.setItem('sda_guest_bookmarks', JSON.stringify(bookmarks));
        localStorage.setItem('sda_guest_mistakes', JSON.stringify(mistakes));
        localStorage.setItem('sda_guest_mocks', JSON.stringify(mockAttempts));
        localStorage.setItem('sda_guest_vocab', JSON.stringify(vocabProgress));
      } catch {
        // ignore storage quota errors
      }
    }
  }, [user, profile, bookmarks, mistakes, mockAttempts, vocabProgress]);

  useEffect(() => {
    testConnection().then((ok) => setFirebaseOnline(ok));
  }, []);

  const loadUserCloudData = useCallback(async (signedUser: User) => {
    setSyncError(null);
    const uid = signedUser.uid;
    const today = todayIsoDate();

    // Determine admin status
    let adminFlag = signedUser.email === BOOTSTRAP_ADMIN_EMAIL;
    if (!adminFlag && signedUser.emailVerified) {
      try {
        const adminSnap = await getDoc(doc(db, 'admins', uid));
        if (adminSnap.exists()) {
          adminFlag = true;
        }
      } catch {
        adminFlag = false;
      }
    }
    setIsAdmin(adminFlag);

    if (!signedUser.emailVerified) {
      setSyncError('Please verify your email on your Google account to sync cloud progress.');
      return;
    }

    // 1. User profile
    const profileRef = doc(db, 'users', uid);
    try {
      const snap = await getDoc(profileRef);
      if (snap.exists()) {
        const data = snap.data() as UserProfileData;
        let streakDays = data.streakDays ?? 1;
        let todayCompleted = data.todayCompleted ?? 0;
        if (data.lastActiveDate !== today) {
          const prevDate = new Date(data.lastActiveDate);
          const nowDate = new Date(today);
          const diffDays = Math.round((nowDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24));
          streakDays = diffDays === 1 ? streakDays + 1 : 1;
          todayCompleted = 0;
          await updateDoc(profileRef, {
            streakDays,
            todayCompleted,
            lastActiveDate: today,
            updatedAt: serverTimestamp(),
          });
        }
        setProfile({
          uid,
          displayName: data.displayName || signedUser.displayName || 'Defence Aspirant',
          targetExam: data.targetExam || 'CDS',
          streakDays,
          dailyGoal: data.dailyGoal || 25,
          todayCompleted,
          lastActiveDate: today,
        });
      } else {
        const initialProfile: UserProfileData = {
          uid,
          displayName: (signedUser.displayName || 'Defence Aspirant').slice(0, 120),
          targetExam: 'CDS',
          streakDays: 1,
          dailyGoal: 25,
          todayCompleted: 0,
          lastActiveDate: today,
        };
        await setDoc(profileRef, {
          ...initialProfile,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setProfile(initialProfile);
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `users/${uid}`);
    }

    // 2. Bookmarks
    try {
      const bmQuery = query(collection(db, 'users', uid, 'bookmarks'), where('userId', '==', uid));
      const bmSnap = await getDocs(bmQuery);
      setBookmarks(
        bmSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            userId: data.userId,
            itemId: data.itemId,
            itemType: data.itemType,
            title: data.title,
            subtitle: data.subtitle,
          };
        })
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, `users/${uid}/bookmarks`);
    }

    // 3. Mistakes
    try {
      const mQuery = query(collection(db, 'users', uid, 'mistakes'), where('userId', '==', uid));
      const mSnap = await getDocs(mQuery);
      setMistakes(
        mSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            userId: data.userId,
            questionId: data.questionId,
            exam: data.exam,
            topic: data.topic,
            questionPrompt: data.questionPrompt,
            selectedOption: data.selectedOption,
            correctOption: data.correctOption,
            explanation: data.explanation,
            resolved: Boolean(data.resolved),
            attempts: data.attempts ?? 1,
          };
        })
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, `users/${uid}/mistakes`);
    }

    // 4. Mock Attempts
    try {
      const maQuery = query(collection(db, 'users', uid, 'mockAttempts'), where('userId', '==', uid));
      const maSnap = await getDocs(maQuery);
      setMockAttempts(
        maSnap.docs.map((d) => {
          const data = d.data();
          const created = data.createdAt?.toDate ? data.createdAt.toDate() : new Date();
          return {
            id: d.id,
            exam: data.exam,
            title: data.title,
            totalQuestions: data.totalQuestions,
            correctCount: data.correctCount,
            wrongCount: data.wrongCount,
            skippedCount: data.skippedCount,
            accuracyPct: data.accuracyPct,
            timeSpentSec: data.timeSpentSec,
            grammarCorrect: data.grammarCorrect,
            grammarTotal: data.grammarTotal,
            errorSpottingCorrect: data.errorSpottingCorrect,
            errorSpottingTotal: data.errorSpottingTotal,
            vocabCorrect: data.vocabCorrect,
            vocabTotal: data.vocabTotal,
            idiomsCorrect: data.idiomsCorrect,
            idiomsTotal: data.idiomsTotal,
            owsCorrect: data.owsCorrect,
            owsTotal: data.owsTotal,
            rcCorrect: data.rcCorrect,
            rcTotal: data.rcTotal,
            improvementCorrect: data.improvementCorrect,
            improvementTotal: data.improvementTotal,
            createdAtLabel: created.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
          };
        })
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, `users/${uid}/mockAttempts`);
    }

    // 5. Vocab Progress
    try {
      const vpQuery = query(collection(db, 'users', uid, 'vocabProgress'), where('userId', '==', uid));
      const vpSnap = await getDocs(vpQuery);
      const vpMap: Record<string, VocabProgressRecord> = {};
      vpSnap.docs.forEach((d) => {
        const data = d.data();
        vpMap[data.wordId] = {
          wordId: data.wordId,
          word: data.word,
          masteryLevel: data.masteryLevel,
          nextReviewDate: data.nextReviewDate,
        };
      });
      setVocabProgress(vpMap);
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, `users/${uid}/vocabProgress`);
    }

    // 6. Custom Questions (published for all signed-in users; all docs for admins)
    try {
      const cqRef = collection(db, 'customQuestions');
      const cqQuery = adminFlag ? cqRef : query(cqRef, where('isPublished', '==', true));
      const cqSnap = await getDocs(cqQuery);
      setCustomQuestions(
        cqSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            exam: data.exam,
            year: data.year,
            paperShift: data.paperShift,
            subject: data.subject,
            topic: data.topic,
            difficulty: data.difficulty,
            sourceType: data.sourceType,
            prompt: data.prompt,
            options: data.options as [string, string, string, string],
            correctIndex: data.correctIndex,
            explanation: data.explanation,
            hindiNote: data.hindiNote || '',
            isPublished: Boolean(data.isPublished),
            createdBy: data.createdBy,
          };
        })
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'customQuestions');
    }
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (signedUser) => {
      setUser(signedUser);
      if (signedUser) {
        try {
          await loadUserCloudData(signedUser);
        } catch (err) {
          setSyncError(err instanceof Error ? err.message : 'Cloud sync encountered an error.');
        }
      } else {
        setIsAdmin(false);
        setCustomQuestions([]);
      }
      setAuthReady(true);
    });
    return () => unsub();
  }, [loadUserCloudData]);

  const signInWithGoogle = useCallback(async () => {
    setSyncError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setSyncError(err instanceof Error ? err.message : 'Google sign-in cancelled or failed.');
    }
  }, []);

  const logout = useCallback(async () => {
    await signOut(auth);
  }, []);

  const updateProfileSettings = useCallback(
    async (updates: Partial<Pick<UserProfileData, 'displayName' | 'targetExam' | 'dailyGoal'>>) => {
      const next: UserProfileData = {
        ...profile,
        ...updates,
        displayName: (updates.displayName ?? profile.displayName).slice(0, 120) || 'Defence Aspirant',
        dailyGoal: Math.min(500, Math.max(1, Math.round(updates.dailyGoal ?? profile.dailyGoal))),
      };
      setProfile(next);

      if (user && user.emailVerified) {
        try {
          await updateDoc(doc(db, 'users', user.uid), {
            displayName: next.displayName,
            targetExam: next.targetExam,
            dailyGoal: next.dailyGoal,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
        }
      }
    },
    [profile, user]
  );

  const incrementDailyProgress = useCallback(
    async (count = 1) => {
      const today = todayIsoDate();
      const nextCompleted = Math.min(1000, profile.todayCompleted + count);
      const next: UserProfileData = {
        ...profile,
        todayCompleted: nextCompleted,
        lastActiveDate: today,
      };
      setProfile(next);

      if (user && user.emailVerified) {
        try {
          await updateDoc(doc(db, 'users', user.uid), {
            todayCompleted: nextCompleted,
            lastActiveDate: today,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
        }
      }
    },
    [profile, user]
  );

  const toggleBookmark = useCallback(
    async (item: Omit<BookmarkRecord, 'id' | 'userId'>) => {
      const cleanItemId = sanitizeId(item.itemId);
      const existing = bookmarks.find((b) => b.itemId === cleanItemId || b.itemId === item.itemId);
      const bmDocId = existing?.id || `bm_${cleanItemId}`;

      if (existing) {
        setBookmarks((prev) => prev.filter((b) => b.id !== existing.id));
        if (user && user.emailVerified) {
          try {
            await deleteDoc(doc(db, 'users', user.uid, 'bookmarks', existing.id));
          } catch (err) {
            handleFirestoreError(err, OperationType.DELETE, `users/${user.uid}/bookmarks/${existing.id}`);
          }
        }
        return;
      }

      const newRecord: BookmarkRecord = {
        id: bmDocId,
        userId: user?.uid || 'guest',
        itemId: cleanItemId,
        itemType: item.itemType,
        title: item.title.slice(0, 240) || 'Saved Item',
        subtitle: item.subtitle.slice(0, 300),
      };
      setBookmarks((prev) => [newRecord, ...prev]);

      if (user && user.emailVerified) {
        try {
          await setDoc(doc(db, 'users', user.uid, 'bookmarks', bmDocId), {
            userId: user.uid,
            itemId: newRecord.itemId,
            itemType: newRecord.itemType,
            title: newRecord.title,
            subtitle: newRecord.subtitle,
            createdAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, `users/${user.uid}/bookmarks/${bmDocId}`);
        }
      }
    },
    [bookmarks, user]
  );

  const isBookmarked = useCallback(
    (itemId: string) => {
      const clean = sanitizeId(itemId);
      return bookmarks.some((b) => b.itemId === itemId || b.itemId === clean);
    },
    [bookmarks]
  );

  const recordMistake = useCallback(
    async (entry: Omit<MistakeEntry, 'id' | 'userId' | 'resolved' | 'attempts'>) => {
      const cleanQid = sanitizeId(entry.questionId);
      const mistakeDocId = `mk_${cleanQid}`;
      const existing = mistakes.find((m) => m.id === mistakeDocId || m.questionId === cleanQid);

      const nextAttempts = Math.min(500, (existing?.attempts || 0) + 1);
      const nextRecord: MistakeEntry = {
        id: mistakeDocId,
        userId: user?.uid || 'guest',
        questionId: cleanQid,
        exam: entry.exam,
        topic: entry.topic.slice(0, 100) || 'General',
        questionPrompt: entry.questionPrompt.slice(0, 1200) || 'Question',
        selectedOption: Math.min(3, Math.max(0, entry.selectedOption)),
        correctOption: Math.min(3, Math.max(0, entry.correctOption)),
        explanation: entry.explanation.slice(0, 2000) || 'Review rule.',
        resolved: false,
        attempts: nextAttempts,
      };

      setMistakes((prev) => {
        const filtered = prev.filter((m) => m.id !== mistakeDocId);
        return [nextRecord, ...filtered];
      });

      if (user && user.emailVerified) {
        const ref = doc(db, 'users', user.uid, 'mistakes', mistakeDocId);
        try {
          if (existing) {
            await updateDoc(ref, {
              resolved: false,
              attempts: nextAttempts,
              selectedOption: nextRecord.selectedOption,
              updatedAt: serverTimestamp(),
            });
          } else {
            await setDoc(ref, {
              userId: user.uid,
              questionId: nextRecord.questionId,
              exam: nextRecord.exam,
              topic: nextRecord.topic,
              questionPrompt: nextRecord.questionPrompt,
              selectedOption: nextRecord.selectedOption,
              correctOption: nextRecord.correctOption,
              explanation: nextRecord.explanation,
              resolved: false,
              attempts: 1,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          }
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}/mistakes/${mistakeDocId}`);
        }
      }
    },
    [mistakes, user]
  );

  const toggleMistakeResolved = useCallback(
    async (mistakeId: string) => {
      const target = mistakes.find((m) => m.id === mistakeId);
      if (!target) return;
      const nextResolved = !target.resolved;

      setMistakes((prev) =>
        prev.map((m) => (m.id === mistakeId ? { ...m, resolved: nextResolved } : m))
      );

      if (user && user.emailVerified) {
        try {
          await updateDoc(doc(db, 'users', user.uid, 'mistakes', mistakeId), {
            resolved: nextResolved,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}/mistakes/${mistakeId}`);
        }
      }
    },
    [mistakes, user]
  );

  const saveMockAttempt = useCallback(
    async (attempt: Omit<MockAttemptRecord, 'id' | 'createdAtLabel'>) => {
      const attemptId = `attempt_${Date.now()}`;
      const record: MockAttemptRecord = {
        ...attempt,
        id: attemptId,
        createdAtLabel: new Date().toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
      };
      setMockAttempts((prev) => [record, ...prev]);

      if (user && user.emailVerified) {
        try {
          await setDoc(doc(db, 'users', user.uid, 'mockAttempts', attemptId), {
            userId: user.uid,
            exam: attempt.exam,
            title: attempt.title.slice(0, 180),
            totalQuestions: attempt.totalQuestions,
            correctCount: attempt.correctCount,
            wrongCount: attempt.wrongCount,
            skippedCount: attempt.skippedCount,
            accuracyPct: attempt.accuracyPct,
            timeSpentSec: attempt.timeSpentSec,
            grammarCorrect: attempt.grammarCorrect,
            grammarTotal: attempt.grammarTotal,
            errorSpottingCorrect: attempt.errorSpottingCorrect,
            errorSpottingTotal: attempt.errorSpottingTotal,
            vocabCorrect: attempt.vocabCorrect,
            vocabTotal: attempt.vocabTotal,
            idiomsCorrect: attempt.idiomsCorrect,
            idiomsTotal: attempt.idiomsTotal,
            owsCorrect: attempt.owsCorrect,
            owsTotal: attempt.owsTotal,
            rcCorrect: attempt.rcCorrect,
            rcTotal: attempt.rcTotal,
            improvementCorrect: attempt.improvementCorrect,
            improvementTotal: attempt.improvementTotal,
            createdAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, `users/${user.uid}/mockAttempts/${attemptId}`);
        }
      }
    },
    [user]
  );

  const updateVocabMastery = useCallback(
    async (wordId: string, word: string, masteryLevel: number) => {
      const cleanId = sanitizeId(wordId);
      const level = Math.min(5, Math.max(1, Math.round(masteryLevel)));
      const spacingDays = level === 1 ? 1 : level === 2 ? 2 : level === 3 ? 5 : level === 4 ? 10 : 21;
      const nextReviewDate = addDaysIso(spacingDays);
      const existed = Boolean(vocabProgress[cleanId]);

      setVocabProgress((prev) => ({
        ...prev,
        [cleanId]: {
          wordId: cleanId,
          word: word.slice(0, 120),
          masteryLevel: level,
          nextReviewDate,
        },
      }));

      if (user && user.emailVerified) {
        const ref = doc(db, 'users', user.uid, 'vocabProgress', cleanId);
        try {
          if (existed) {
            await updateDoc(ref, {
              masteryLevel: level,
              nextReviewDate,
              updatedAt: serverTimestamp(),
            });
          } else {
            await setDoc(ref, {
              userId: user.uid,
              wordId: cleanId,
              word: word.slice(0, 120),
              masteryLevel: level,
              nextReviewDate,
              updatedAt: serverTimestamp(),
            });
          }
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}/vocabProgress/${cleanId}`);
        }
      }
    },
    [user, vocabProgress]
  );

  const upsertCustomQuestion = useCallback(
    async (q: Omit<CustomQuestionRecord, 'id' | 'createdBy'>, existingId?: string) => {
      if (!user || !isAdmin) {
        throw new Error('Admin sign-in is required to publish questions.');
      }
      const qId = existingId ? sanitizeId(existingId) : `cq_${Date.now()}`;
      const sanitizedOptions: [string, string, string, string] = [
        q.options[0].trim().slice(0, 300),
        q.options[1].trim().slice(0, 300),
        q.options[2].trim().slice(0, 300),
        q.options[3].trim().slice(0, 300),
      ];
      const payload = {
        exam: q.exam,
        year: Math.min(2030, Math.max(2015, Math.round(q.year))),
        paperShift: q.paperShift.trim().slice(0, 80),
        subject: q.subject.trim().slice(0, 80),
        topic: q.topic.trim().slice(0, 100),
        difficulty: q.difficulty,
        sourceType: q.sourceType,
        prompt: q.prompt.trim().slice(0, 1500),
        options: sanitizedOptions,
        correctIndex: Math.min(3, Math.max(0, Math.round(q.correctIndex))),
        explanation: q.explanation.trim().slice(0, 2500),
        hindiNote: q.hindiNote.trim().slice(0, 800),
        isPublished: Boolean(q.isPublished),
      };

      const ref = doc(db, 'customQuestions', qId);
      try {
        if (existingId) {
          await updateDoc(ref, {
            ...payload,
            updatedAt: serverTimestamp(),
          });
        } else {
          await setDoc(ref, {
            ...payload,
            createdBy: user.uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }

        setCustomQuestions((prev) => {
          const updatedItem: CustomQuestionRecord = {
            id: qId,
            ...payload,
            createdBy: user.uid,
          };
          const without = prev.filter((item) => item.id !== qId);
          return [updatedItem, ...without];
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `customQuestions/${qId}`);
      }
    },
    [isAdmin, user]
  );

  const deleteCustomQuestion = useCallback(
    async (questionId: string) => {
      if (!user || !isAdmin) return;
      try {
        await deleteDoc(doc(db, 'customQuestions', questionId));
        setCustomQuestions((prev) => prev.filter((q) => q.id !== questionId));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `customQuestions/${questionId}`);
      }
    },
    [isAdmin, user]
  );

  const publishedCustomPyqs: PYQItem[] = useMemo(() => {
    return customQuestions
      .filter((q) => q.isPublished)
      .map((q) => ({
        id: q.id,
        exam: q.exam,
        year: (q.year === 2024 || q.year === 2025 || q.year === 2026 ? q.year : 2026) as 2024 | 2025 | 2026,
        paperShift: q.paperShift,
        subject: (q.subject === 'English' ||
        q.subject === 'General Knowledge' ||
        q.subject === 'Defence & Current Affairs'
          ? q.subject
          : 'English') as PYQItem['subject'],
        topic: q.topic,
        difficulty: q.difficulty,
        sourceType: q.sourceType,
        repeatCount: 1,
        prompt: q.prompt,
        options: q.options,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
        hindiNote: q.hindiNote,
        conceptTag: 'Admin Published',
      }));
  }, [customQuestions]);

  return (
    <StudyContext.Provider
      value={{
        user,
        authReady,
        isAdmin,
        firebaseOnline,
        syncError,
        profile,
        bookmarks,
        mistakes,
        mockAttempts,
        vocabProgress,
        customQuestions,
        signInWithGoogle,
        logout,
        updateProfileSettings,
        incrementDailyProgress,
        toggleBookmark,
        isBookmarked,
        recordMistake,
        toggleMistakeResolved,
        saveMockAttempt,
        updateVocabMastery,
        upsertCustomQuestion,
        deleteCustomQuestion,
        publishedCustomPyqs,
      }}
    >
      {children}
    </StudyContext.Provider>
  );
}

export function useStudy() {
  const ctx = useContext(StudyContext);
  if (!ctx) throw new Error('useStudy must be used within StudyProvider');
  return ctx;
}
