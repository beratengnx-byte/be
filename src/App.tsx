import { Component, type ErrorInfo, type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { BasicsView } from './components/BasicsView';
import { CertificateModal } from './components/CertificateModal';
import { CurriculumView } from './components/CurriculumView';
import { DialoguesView } from './components/DialoguesView';
import { Footer } from './components/Footer';
import { AppLevel, AppTab, Header } from './components/Header';
import { HomeDashboardView } from './components/HomeDashboardView';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PlacementModal } from './components/PlacementModal';
import { PracticeMode, PracticeView } from './components/PracticeView';
import { TutorChatDrawer } from './components/TutorChatDrawer';
import { VideosView } from './components/VideosView';
import { VocabularyView } from './components/VocabularyView';
import { WordLookupModal } from './components/WordLookupModal';
import { CURRICULUM_UNITS } from './data/curriculum';
import { A2_CURRICULUM_UNITS } from './data/curriculumA2';
import { B1_CURRICULUM_UNITS } from './data/curriculumB1';
import { BEGI_VIDEOS } from './data/videos';
import { BEGI_A2_VIDEOS } from './data/videosA2';
import { BEGI_B1_VIDEOS } from './data/videosB1';
import { VOCABULARY_ITEMS } from './data/vocabulary';
import { A2_VOCABULARY_ITEMS } from './data/vocabularyA2';
import { B1_VOCABULARY_ITEMS } from './data/vocabularyB1';
import { getStudioVoice, setStudioVoice } from './utils/audio';
import {
  auth,
  type ExamAttemptRecord,
  loadCloudProgress,
  loadExamHistoryFromCloud,
  mergeSyncableProgress,
  saveCloudProgress,
  saveExamAttemptToCloud,
  signInWithGooglePopup,
  signOutFirebase,
  type SyncableProgress,
} from './utils/firebase';
import { isSfxEnabled, playBadgeSfx, setSfxEnabledStorage } from './utils/soundFx';
import {
  getTodayDateStr,
  getYesterdayDateStr,
  type MistakeItem,
  reviewSrsCard,
  type SrsCardState,
  type SrsRating,
} from './utils/srs';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function readIntStorage(key: string, fallback: number): number {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = parseInt(raw, 10);
    return Number.isFinite(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class AppErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(err: Error): ErrorBoundaryState {
    return { hasError: true, message: err.message || 'Beklenmeyen bir hata oluştu.' };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('DeutschAkademie Boundary Error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
          <div className="max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-lg dark:border-slate-800 dark:bg-slate-900">
            <h1 className="font-display text-xl font-bold">Bir Hata Oluştu</h1>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
              Uygulama geçici bir sorunla karşılaştı. Sayfayı yenileyerek kaldığınız yerden devam
              edebilirsiniz.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-4 rounded-xl bg-sky-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-sky-700"
            >
              Sayfayı Yenile
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function AppContent() {
  const [level, setLevel] = useState<AppLevel>(() => {
    const stored = localStorage.getItem('dm_level');
    if (stored === 'B1') return 'B1';
    if (stored === 'A2') return 'A2';
    return 'A1';
  });

  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [practiceMode, setPracticeMode] = useState<PracticeMode>('quiz');
  const [selectedUnitIdA1, setSelectedUnitIdA1] = useState<string>('01');
  const [selectedUnitIdA2, setSelectedUnitIdA2] = useState<string>('a2-01');
  const [selectedUnitIdB1, setSelectedUnitIdB1] = useState<string>('b1-01');

  const [xp, setXp] = useState<number>(() => readIntStorage('dm_xp', 0));
  const [dailyGoalXp, setDailyGoalXp] = useState<number>(() =>
    readIntStorage('da_daily_goal_xp', 50)
  );
  const [todayDate, setTodayDate] = useState<string>(
    () => localStorage.getItem('da_today_date') || getTodayDateStr()
  );
  const [todayXp, setTodayXp] = useState<number>(() => {
    const storedDate = localStorage.getItem('da_today_date');
    if (storedDate !== getTodayDateStr()) return 0;
    return readIntStorage('da_today_xp', 0);
  });
  const [streakCount, setStreakCount] = useState<number>(() =>
    readIntStorage('da_streak_count', 0)
  );
  const [streakLastDate, setStreakLastDate] = useState<string>(
    () => localStorage.getItem('da_streak_last_date') || ''
  );
  const [placementLevel, setPlacementLevel] = useState<AppLevel | undefined>(() => {
    const stored = localStorage.getItem('da_placement_level');
    if (stored === 'A1' || stored === 'A2' || stored === 'B1') return stored;
    return undefined;
  });
  const [learnerName, setLearnerName] = useState<string>(
    () => localStorage.getItem('da_learner_name') || ''
  );

  const [completedUnitsA1, setCompletedUnitsA1] = useState<string[]>(() =>
    readStorage<string[]>('dm_completed_units', [])
  );
  const [completedUnitsA2, setCompletedUnitsA2] = useState<string[]>(() =>
    readStorage<string[]>('dm_completed_units_a2', [])
  );
  const [completedUnitsB1, setCompletedUnitsB1] = useState<string[]>(() =>
    readStorage<string[]>('dm_completed_units_b1', [])
  );

  const [solvedQuestionsA1, setSolvedQuestionsA1] = useState<Record<string, number>>(() =>
    readStorage<Record<string, number>>('dm_solved_questions', {})
  );
  const [solvedQuestionsA2, setSolvedQuestionsA2] = useState<Record<string, number>>(() =>
    readStorage<Record<string, number>>('dm_solved_questions_a2', {})
  );
  const [solvedQuestionsB1, setSolvedQuestionsB1] = useState<Record<string, number>>(() =>
    readStorage<Record<string, number>>('dm_solved_questions_b1', {})
  );

  const [watchedVideosA1, setWatchedVideosA1] = useState<number[]>(() =>
    readStorage<number[]>('dm_watched_videos', [])
  );
  const [watchedVideosA2, setWatchedVideosA2] = useState<number[]>(() =>
    readStorage<number[]>('dm_watched_videos_a2', [])
  );
  const [watchedVideosB1, setWatchedVideosB1] = useState<number[]>(() =>
    readStorage<number[]>('dm_watched_videos_b1', [])
  );

  const [reviewWordsA1, setReviewWordsA1] = useState<string[]>(() =>
    readStorage<string[]>('dm_review_words', [])
  );
  const [reviewWordsA2, setReviewWordsA2] = useState<string[]>(() =>
    readStorage<string[]>('dm_review_words_a2', [])
  );
  const [reviewWordsB1, setReviewWordsB1] = useState<string[]>(() =>
    readStorage<string[]>('dm_review_words_b1', [])
  );

  const [srsStates, setSrsStates] = useState<Record<string, SrsCardState>>(() =>
    readStorage<Record<string, SrsCardState>>('da_srs_states', {})
  );
  const [mistakes, setMistakes] = useState<MistakeItem[]>(() =>
    readStorage<MistakeItem[]>('da_mistakes', [])
  );
  const [badges, setBadges] = useState<string[]>(() =>
    readStorage<string[]>('da_badges', [])
  );
  const [examHistory, setExamHistory] = useState<ExamAttemptRecord[]>(() =>
    readStorage<ExamAttemptRecord[]>('da_exam_history', [])
  );

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const stored = localStorage.getItem('dm_theme');
    return stored === 'dark' ? 'dark' : 'light';
  });

  const [speechRate, setSpeechRate] = useState<number>(() => {
    const stored = parseFloat(localStorage.getItem('dm_speech_rate') || '1.0');
    if (stored < 0.85) return 0.75;
    if (stored > 1.05) return 1.15;
    return 1.0;
  });

  const [sfxEnabled, setSfxEnabled] = useState<boolean>(() => isSfxEnabled());

  const [lookupWord, setLookupWord] = useState<string | null>(null);
  const [placementOpen, setPlacementOpen] = useState(false);
  const [certOpen, setCertOpen] = useState(false);

  const [user, setUser] = useState<User | null>(null);
  const [cloudSyncStatus, setCloudSyncStatus] = useState<'idle' | 'syncing' | 'synced' | 'error'>(
    'idle'
  );
  const [authNotice, setAuthNotice] = useState<string | null>(null);
  const isApplyingCloudRef = useRef(false);
  const hasLoadedCloudRef = useRef(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    localStorage.setItem('dm_theme', theme);
  }, [theme]);

  useEffect(() => localStorage.setItem('dm_level', level), [level]);
  useEffect(() => localStorage.setItem('dm_xp', String(xp)), [xp]);
  useEffect(() => localStorage.setItem('da_daily_goal_xp', String(dailyGoalXp)), [dailyGoalXp]);
  useEffect(() => localStorage.setItem('da_today_date', todayDate), [todayDate]);
  useEffect(() => localStorage.setItem('da_today_xp', String(todayXp)), [todayXp]);
  useEffect(() => localStorage.setItem('da_streak_count', String(streakCount)), [streakCount]);
  useEffect(() => localStorage.setItem('da_streak_last_date', streakLastDate), [streakLastDate]);
  useEffect(() => {
    if (placementLevel) localStorage.setItem('da_placement_level', placementLevel);
    else localStorage.removeItem('da_placement_level');
  }, [placementLevel]);
  useEffect(() => localStorage.setItem('da_learner_name', learnerName), [learnerName]);

  useEffect(
    () => localStorage.setItem('dm_completed_units', JSON.stringify(completedUnitsA1)),
    [completedUnitsA1]
  );
  useEffect(
    () => localStorage.setItem('dm_completed_units_a2', JSON.stringify(completedUnitsA2)),
    [completedUnitsA2]
  );
  useEffect(
    () => localStorage.setItem('dm_completed_units_b1', JSON.stringify(completedUnitsB1)),
    [completedUnitsB1]
  );

  useEffect(
    () => localStorage.setItem('dm_solved_questions', JSON.stringify(solvedQuestionsA1)),
    [solvedQuestionsA1]
  );
  useEffect(
    () => localStorage.setItem('dm_solved_questions_a2', JSON.stringify(solvedQuestionsA2)),
    [solvedQuestionsA2]
  );
  useEffect(
    () => localStorage.setItem('dm_solved_questions_b1', JSON.stringify(solvedQuestionsB1)),
    [solvedQuestionsB1]
  );

  useEffect(
    () => localStorage.setItem('dm_watched_videos', JSON.stringify(watchedVideosA1)),
    [watchedVideosA1]
  );
  useEffect(
    () => localStorage.setItem('dm_watched_videos_a2', JSON.stringify(watchedVideosA2)),
    [watchedVideosA2]
  );
  useEffect(
    () => localStorage.setItem('dm_watched_videos_b1', JSON.stringify(watchedVideosB1)),
    [watchedVideosB1]
  );

  useEffect(
    () => localStorage.setItem('dm_review_words', JSON.stringify(reviewWordsA1)),
    [reviewWordsA1]
  );
  useEffect(
    () => localStorage.setItem('dm_review_words_a2', JSON.stringify(reviewWordsA2)),
    [reviewWordsA2]
  );
  useEffect(
    () => localStorage.setItem('dm_review_words_b1', JSON.stringify(reviewWordsB1)),
    [reviewWordsB1]
  );

  useEffect(() => localStorage.setItem('da_srs_states', JSON.stringify(srsStates)), [srsStates]);
  useEffect(() => localStorage.setItem('da_mistakes', JSON.stringify(mistakes)), [mistakes]);
  useEffect(() => localStorage.setItem('da_badges', JSON.stringify(badges)), [badges]);
  useEffect(
    () => localStorage.setItem('da_exam_history', JSON.stringify(examHistory)),
    [examHistory]
  );
  useEffect(() => localStorage.setItem('dm_speech_rate', String(speechRate)), [speechRate]);

  const unlockBadge = useCallback((badgeId: string) => {
    setBadges((prev) => {
      if (prev.includes(badgeId)) return prev;
      playBadgeSfx();
      return [...prev, badgeId];
    });
  }, []);

  // Automatic badge evaluator
  useEffect(() => {
    const toUnlock: string[] = [];
    if (
      xp > 0 ||
      completedUnitsA1.length > 0 ||
      completedUnitsA2.length > 0 ||
      completedUnitsB1.length > 0
    ) {
      toUnlock.push('first_step');
    }
    if (streakCount >= 3) toUnlock.push('streak_3');
    if (streakCount >= 7) toUnlock.push('streak_7');
    if (Object.keys(srsStates).length >= 15) toUnlock.push('srs_master');
    if (xp >= 250) toUnlock.push('artikel_pro');

    if (toUnlock.some((id) => !badges.includes(id))) {
      setBadges((prev) => {
        const next = [...new Set([...prev, ...toUnlock])];
        if (next.length > prev.length) playBadgeSfx();
        return next;
      });
    }
  }, [xp, streakCount, srsStates, completedUnitsA1, completedUnitsA2, completedUnitsB1, badges]);

  const buildCurrentProgress = useCallback((): SyncableProgress => {
    return {
      displayName: learnerName || user?.displayName || '',
      level,
      placementLevel,
      xp,
      streakCount,
      streakLastDate,
      dailyGoalXp,
      todayXp,
      todayDate,
      voice: getStudioVoice(),
      speechRate,
      sfxEnabled,
      completedUnitsA1,
      completedUnitsA2,
      completedUnitsB1,
      solvedQuestionsA1,
      solvedQuestionsA2,
      solvedQuestionsB1,
      watchedVideosA1,
      watchedVideosA2,
      watchedVideosB1,
      reviewWordsA1,
      reviewWordsA2,
      reviewWordsB1,
      srsStates,
      mistakes,
      badges,
    };
  }, [
    learnerName,
    user,
    level,
    placementLevel,
    xp,
    streakCount,
    streakLastDate,
    dailyGoalXp,
    todayXp,
    todayDate,
    speechRate,
    sfxEnabled,
    completedUnitsA1,
    completedUnitsA2,
    completedUnitsB1,
    solvedQuestionsA1,
    solvedQuestionsA2,
    solvedQuestionsB1,
    watchedVideosA1,
    watchedVideosA2,
    watchedVideosB1,
    reviewWordsA1,
    reviewWordsA2,
    reviewWordsB1,
    srsStates,
    mistakes,
    badges,
  ]);

  // Firebase Auth & Initial Cloud Load + Merge
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      if (!firebaseUser) {
        hasLoadedCloudRef.current = false;
        setCloudSyncStatus('idle');
        return;
      }

      if (!learnerName && firebaseUser.displayName) {
        setLearnerName(firebaseUser.displayName);
      }

      void (async () => {
        setCloudSyncStatus('syncing');
        try {
          const { data: cloudData, exists } = await loadCloudProgress(firebaseUser.uid);
          const merged = mergeSyncableProgress(buildCurrentProgress(), cloudData);
          const cloudExams = await loadExamHistoryFromCloud(firebaseUser.uid);

          isApplyingCloudRef.current = true;
          setXp(merged.xp);
          setStreakCount(merged.streakCount);
          setStreakLastDate(merged.streakLastDate);
          setDailyGoalXp(merged.dailyGoalXp);
          setTodayXp(merged.todayXp);
          setTodayDate(merged.todayDate);
          if (merged.placementLevel) setPlacementLevel(merged.placementLevel);
          if (merged.displayName && !learnerName) setLearnerName(merged.displayName);
          if (merged.voice) setStudioVoice(merged.voice);
          setCompletedUnitsA1(merged.completedUnitsA1);
          setCompletedUnitsA2(merged.completedUnitsA2);
          setCompletedUnitsB1(merged.completedUnitsB1);
          setSolvedQuestionsA1(merged.solvedQuestionsA1);
          setSolvedQuestionsA2(merged.solvedQuestionsA2);
          setSolvedQuestionsB1(merged.solvedQuestionsB1);
          setWatchedVideosA1(merged.watchedVideosA1);
          setWatchedVideosA2(merged.watchedVideosA2);
          setWatchedVideosB1(merged.watchedVideosB1);
          setReviewWordsA1(merged.reviewWordsA1);
          setReviewWordsA2(merged.reviewWordsA2);
          setReviewWordsB1(merged.reviewWordsB1);
          setSrsStates(merged.srsStates);
          setMistakes(merged.mistakes);
          setBadges(merged.badges);

          if (cloudExams.length > 0) {
            setExamHistory((prev) => {
              const seen = new Set(cloudExams.map((e) => e.id || `${e.level}-${e.createdAtMs}`));
              const localOnly = prev.filter(
                (p) => !seen.has(p.id || `${p.level}-${p.createdAtMs}`)
              );
              return [...cloudExams, ...localOnly].slice(0, 15);
            });
          }

          await saveCloudProgress(firebaseUser.uid, merged, !exists);
          hasLoadedCloudRef.current = true;
          setCloudSyncStatus('synced');
        } catch (err) {
          console.error('Cloud sync failed:', err);
          setCloudSyncStatus('error');
        } finally {
          window.setTimeout(() => {
            isApplyingCloudRef.current = false;
          }, 250);
        }
      })();
    });

    return () => unsub();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Debounced Cloud Sync on state updates while authenticated
  useEffect(() => {
    if (!user || !hasLoadedCloudRef.current || isApplyingCloudRef.current) return;
    const timer = window.setTimeout(() => {
      setCloudSyncStatus('syncing');
      void saveCloudProgress(user.uid, buildCurrentProgress(), false)
        .then(() => setCloudSyncStatus('synced'))
        .catch(() => setCloudSyncStatus('error'));
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [user, buildCurrentProgress]);

  const handleGainXp = useCallback(
    (amount: number) => {
      if (amount <= 0) return;
      const today = getTodayDateStr();
      const yesterday = getYesterdayDateStr();

      setXp((prev) => prev + amount);
      setTodayDate(today);
      setTodayXp((prev) => (todayDate === today ? prev + amount : amount));

      if (streakLastDate !== today) {
        setStreakCount((prev) => (streakLastDate === yesterday ? Math.max(1, prev + 1) : 1));
        setStreakLastDate(today);
      }
    },
    [todayDate, streakLastDate]
  );

  const selectedUnitId =
    level === 'A1' ? selectedUnitIdA1 : level === 'A2' ? selectedUnitIdA2 : selectedUnitIdB1;
  const setSelectedUnitId =
    level === 'A1'
      ? setSelectedUnitIdA1
      : level === 'A2'
        ? setSelectedUnitIdA2
        : setSelectedUnitIdB1;

  const completedUnits =
    level === 'A1' ? completedUnitsA1 : level === 'A2' ? completedUnitsA2 : completedUnitsB1;
  const setCompletedUnits =
    level === 'A1'
      ? setCompletedUnitsA1
      : level === 'A2'
        ? setCompletedUnitsA2
        : setCompletedUnitsB1;

  const solvedQuestions =
    level === 'A1' ? solvedQuestionsA1 : level === 'A2' ? solvedQuestionsA2 : solvedQuestionsB1;
  const setSolvedQuestions =
    level === 'A1'
      ? setSolvedQuestionsA1
      : level === 'A2'
        ? setSolvedQuestionsA2
        : setSolvedQuestionsB1;

  const watchedVideos =
    level === 'A1' ? watchedVideosA1 : level === 'A2' ? watchedVideosA2 : watchedVideosB1;
  const setWatchedVideos =
    level === 'A1'
      ? setWatchedVideosA1
      : level === 'A2'
        ? setWatchedVideosA2
        : setWatchedVideosB1;

  const reviewWords =
    level === 'A1' ? reviewWordsA1 : level === 'A2' ? reviewWordsA2 : reviewWordsB1;
  const setReviewWords =
    level === 'A1' ? setReviewWordsA1 : level === 'A2' ? setReviewWordsA2 : setReviewWordsB1;

  const currentUnitsList =
    level === 'A1'
      ? CURRICULUM_UNITS
      : level === 'A2'
        ? A2_CURRICULUM_UNITS
        : B1_CURRICULUM_UNITS;

  const totalUnits = currentUnitsList.length;
  const totalVideos =
    level === 'A1'
      ? BEGI_VIDEOS.length
      : level === 'A2'
        ? BEGI_A2_VIDEOS.length
        : BEGI_B1_VIDEOS.length;

  const currentVocabList =
    level === 'A1'
      ? VOCABULARY_ITEMS
      : level === 'A2'
        ? A2_VOCABULARY_ITEMS
        : B1_VOCABULARY_ITEMS;

  const dueSrsCount = useMemo(() => {
    const now = Date.now();
    return currentVocabList.filter((item) => {
      const st = srsStates[item.id];
      return !st || st.nextReviewAt <= now;
    }).length;
  }, [currentVocabList, srsStates]);

  const handleToggleCompleteUnit = (unitId: string) => {
    setCompletedUnits((prev) => {
      if (prev.includes(unitId)) {
        return prev.filter((id) => id !== unitId);
      }
      handleGainXp(25);
      return [...prev, unitId];
    });
  };

  const handleSolveQuestion = (
    questionId: string,
    selectedOption: number,
    isCorrect: boolean
  ) => {
    if (!isCorrect) return;
    setSolvedQuestions((prev) => {
      if (prev[questionId] !== undefined) return prev;
      handleGainXp(10);
      return { ...prev, [questionId]: selectedOption };
    });
  };

  const handleToggleWatchedVideo = (videoNo: number) => {
    setWatchedVideos((prev) => {
      if (prev.includes(videoNo)) {
        return prev.filter((n) => n !== videoNo);
      }
      handleGainXp(15);
      return [...prev, videoNo];
    });
  };

  const handleToggleReviewWord = (wordId: string) => {
    setReviewWords((prev) =>
      prev.includes(wordId) ? prev.filter((id) => id !== wordId) : [...prev, wordId]
    );
  };

  const handleReviewSrsCard = (cardId: string, cardLevel: AppLevel, rating: SrsRating) => {
    setSrsStates((prev) => ({
      ...prev,
      [cardId]: reviewSrsCard(prev[cardId], cardId, cardLevel, rating),
    }));
  };

  const handleRecordMistake = (mistake: Omit<MistakeItem, 'id' | 'createdAt'>) => {
    setMistakes((prev) => {
      const duplicate = prev.find(
        (m) => m.level === mistake.level && m.prompt === mistake.prompt
      );
      if (duplicate) return prev;
      const item: MistakeItem = {
        ...mistake,
        id: `m-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        createdAt: Date.now(),
      };
      return [item, ...prev].slice(0, 120);
    });
  };

  const handleRemoveMistake = (mistakeId: string) => {
    setMistakes((prev) => prev.filter((m) => m.id !== mistakeId));
  };

  const handleSaveExamAttempt = (attempt: Omit<ExamAttemptRecord, 'id' | 'createdAtMs'>) => {
    const localRec: ExamAttemptRecord = {
      ...attempt,
      id: `ex-${Date.now()}`,
      createdAtMs: Date.now(),
    };
    setExamHistory((prev) => [localRec, ...prev].slice(0, 15));

    if (user) {
      void saveExamAttemptToCloud(user.uid, attempt).catch(() => {
        // Cloud attempt save failure handled cleanly in console by helper
      });
    }
  };

  const handleJumpToUnit = (targetUnitId: string, targetLevel?: AppLevel) => {
    const lvlToUse = targetLevel || level;
    if (lvlToUse !== level) setLevel(lvlToUse);
    if (lvlToUse === 'A1') setSelectedUnitIdA1(targetUnitId);
    else if (lvlToUse === 'A2') setSelectedUnitIdA2(targetUnitId);
    else setSelectedUnitIdB1(targetUnitId);
    setActiveTab('curriculum');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCycleSpeechRate = () => {
    setSpeechRate((prev) => {
      if (prev < 0.85) return 1.0;
      if (prev < 1.05) return 1.15;
      return 0.75;
    });
  };

  const handleToggleSfx = () => {
    setSfxEnabled((prev) => {
      const next = !prev;
      setSfxEnabledStorage(next);
      return next;
    });
  };

  const handleGoogleSignIn = async () => {
    setAuthNotice(null);
    try {
      await signInWithGooglePopup();
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (!msg.includes('popup-closed-by-user')) {
        setAuthNotice('Google ile giriş penceresi açılamadı veya engellendi. Lütfen tekrar deneyin.');
      }
    }
  };

  const handleSignOut = async () => {
    setAuthNotice(null);
    await signOutFirebase();
  };

  const handleResetLocalProgress = () => {
    const keys = [
      'dm_xp',
      'da_today_xp',
      'da_today_date',
      'da_streak_count',
      'da_streak_last_date',
      'da_placement_level',
      'dm_completed_units',
      'dm_completed_units_a2',
      'dm_completed_units_b1',
      'dm_solved_questions',
      'dm_solved_questions_a2',
      'dm_solved_questions_b1',
      'dm_watched_videos',
      'dm_watched_videos_a2',
      'dm_watched_videos_b1',
      'dm_review_words',
      'dm_review_words_a2',
      'dm_review_words_b1',
      'da_srs_states',
      'da_mistakes',
      'da_badges',
      'da_exam_history',
    ];
    keys.forEach((k) => localStorage.removeItem(k));
    setXp(0);
    setTodayXp(0);
    setStreakCount(0);
    setStreakLastDate('');
    setPlacementLevel(undefined);
    setCompletedUnitsA1([]);
    setCompletedUnitsA2([]);
    setCompletedUnitsB1([]);
    setSolvedQuestionsA1({});
    setSolvedQuestionsA2({});
    setSolvedQuestionsB1({});
    setWatchedVideosA1([]);
    setWatchedVideosA2([]);
    setWatchedVideosB1([]);
    setReviewWordsA1([]);
    setReviewWordsA2([]);
    setReviewWordsB1([]);
    setSrsStates({});
    setMistakes([]);
    setBadges([]);
    setExamHistory([]);
  };

  const activeUnitTitle =
    currentUnitsList.find((u) => u.id === selectedUnitId)?.title || currentUnitsList[0]?.title;

  const weakWords = useMemo(() => {
    return currentVocabList
      .filter((v) => reviewWords.includes(v.id))
      .slice(0, 6)
      .map((v) => (v.article !== 'yok' ? `${v.article} ${v.word}` : v.word));
  }, [currentVocabList, reviewWords]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header
        level={level}
        onSelectLevel={(nextLvl) => {
          setLevel(nextLvl);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          if (tab !== 'practice') setPracticeMode('quiz');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onQuickExam={() => {
          setPracticeMode('goethe');
          setActiveTab('practice');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        xp={xp}
        streakCount={streakCount}
        completedUnitsCount={completedUnits.length}
        totalUnits={totalUnits}
        watchedVideosCount={watchedVideos.length}
        totalVideos={totalVideos}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        speechRate={speechRate}
        onCycleSpeechRate={handleCycleSpeechRate}
        sfxEnabled={sfxEnabled}
        onToggleSfx={handleToggleSfx}
        user={user}
        cloudSyncStatus={cloudSyncStatus}
        onGoogleSignIn={() => void handleGoogleSignIn()}
        onSignOut={() => void handleSignOut()}
      />

      {authNotice && (
        <div className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-center text-xs font-medium text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/50 dark:text-amber-200">
          {authNotice}
        </div>
      )}

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
        {activeTab === 'home' && (
          <HomeDashboardView
            level={level}
            onSelectLevel={setLevel}
            xp={xp}
            todayXp={todayXp}
            dailyGoalXp={dailyGoalXp}
            onChangeDailyGoalXp={setDailyGoalXp}
            streakCount={streakCount}
            placementLevel={placementLevel}
            completedUnitsA1={completedUnitsA1}
            completedUnitsA2={completedUnitsA2}
            completedUnitsB1={completedUnitsB1}
            dueSrsCount={dueSrsCount}
            mistakesCount={mistakes.length}
            badges={badges}
            onNavigateTab={(tab) => {
              if (tab === 'practice') setPracticeMode('mistakes');
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onJumpToUnit={(lvl, unitId) => handleJumpToUnit(unitId, lvl)}
            onOpenPlacement={() => setPlacementOpen(true)}
            onOpenCertificate={() => setCertOpen(true)}
            onOpenLookup={() => setLookupWord('')}
            onStartExam={() => {
              setPracticeMode('goethe');
              setActiveTab('practice');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'basics' && (
          <BasicsView key={level} level={level} onGainXp={handleGainXp} speechRate={speechRate} />
        )}

        {activeTab === 'curriculum' && (
          <CurriculumView
            key={level}
            level={level}
            selectedUnitId={selectedUnitId}
            onSelectUnit={setSelectedUnitId}
            completedUnits={completedUnits}
            onToggleCompleteUnit={handleToggleCompleteUnit}
            solvedQuestions={solvedQuestions}
            onSolveQuestion={handleSolveQuestion}
            onRecordMistake={handleRecordMistake}
            onWordClick={(w) => setLookupWord(w)}
            speechRate={speechRate}
          />
        )}

        {activeTab === 'videos' && (
          <VideosView
            key={level}
            level={level}
            watchedVideos={watchedVideos}
            onToggleWatchedVideo={handleToggleWatchedVideo}
            onJumpToUnit={(unitId) => handleJumpToUnit(unitId)}
          />
        )}

        {activeTab === 'vocabulary' && (
          <VocabularyView
            key={level}
            level={level}
            reviewWords={reviewWords}
            onToggleReviewWord={handleToggleReviewWord}
            srsStates={srsStates}
            onReviewSrsCard={handleReviewSrsCard}
            mistakes={mistakes}
            onRecordMistake={handleRecordMistake}
            onRemoveMistake={handleRemoveMistake}
            onGainXp={handleGainXp}
            onUnlockLiveBadge={() => unlockBadge('live_speaker')}
            onWordClick={(w) => setLookupWord(w)}
            speechRate={speechRate}
          />
        )}

        {activeTab === 'practice' && (
          <PracticeView
            key={level}
            level={level}
            initialMode={practiceMode}
            onGainXp={handleGainXp}
            mistakes={mistakes}
            onRecordMistake={handleRecordMistake}
            onRemoveMistake={handleRemoveMistake}
            examHistory={examHistory}
            onSaveExamAttempt={handleSaveExamAttempt}
            onUnlockGoetheBadge={() => unlockBadge('goethe_ready')}
            speechRate={speechRate}
          />
        )}

        {activeTab === 'dialogues' && (
          <DialoguesView
            key={level}
            level={level}
            speechRate={speechRate}
            onGainXp={handleGainXp}
            onUnlockLiveBadge={() => unlockBadge('live_speaker')}
            onUnlockVisualBadge={() => unlockBadge('visual_explorer')}
            onWordClick={(w) => setLookupWord(w)}
          />
        )}
      </main>

      <Footer onResetLocalProgress={handleResetLocalProgress} />

      <WordLookupModal
        word={lookupWord}
        onClose={() => setLookupWord(null)}
        onSelectWord={(w) => setLookupWord(w)}
        speechRate={speechRate}
      />

      <PlacementModal
        isOpen={placementOpen}
        onClose={() => setPlacementOpen(false)}
        onApplyPlacement={(lvl, unitId) => {
          setPlacementLevel(lvl);
          setPlacementOpen(false);
          handleJumpToUnit(unitId, lvl);
        }}
      />

      <CertificateModal
        isOpen={certOpen}
        onClose={() => setCertOpen(false)}
        learnerName={learnerName}
        onChangeLearnerName={setLearnerName}
        xp={xp}
        streakCount={streakCount}
        completedA1Count={completedUnitsA1.length}
        completedA2Count={completedUnitsA2.length}
        completedB1Count={completedUnitsB1.length}
        examHistory={examHistory}
      />

      <OfflineIndicator />
      <TutorChatDrawer
        level={level}
        speechRate={speechRate}
        learningContext={{
          currentUnitTitle: activeUnitTitle,
          completedUnitsCount: completedUnits.length,
          streakCount,
          weakWords,
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <AppErrorBoundary>
      <AppContent />
    </AppErrorBoundary>
  );
}
