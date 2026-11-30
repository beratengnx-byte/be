import { initializeApp } from 'firebase/app';
import {
  browserLocalPersistence,
  getAuth,
  GoogleAuthProvider,
  setPersistence,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  type Timestamp,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import type { MistakeItem, SrsCardState } from './srs';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

void setPersistence(auth, browserLocalPersistence).catch(() => {
  // Ignore persistence setup issues in restricted frames
});

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function testConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();

export async function signInWithGooglePopup(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signOutFirebase(): Promise<void> {
  await signOut(auth);
}

export interface SyncableProgress {
  displayName?: string;
  level: 'A1' | 'A2' | 'B1';
  placementLevel?: 'A1' | 'A2' | 'B1';
  xp: number;
  streakCount: number;
  streakLastDate: string;
  dailyGoalXp: number;
  todayXp: number;
  todayDate: string;
  voice: 'Kore' | 'Charon' | 'Zephyr';
  speechRate: number;
  sfxEnabled: boolean;
  completedUnitsA1: string[];
  completedUnitsA2: string[];
  completedUnitsB1: string[];
  solvedQuestionsA1: Record<string, number>;
  solvedQuestionsA2: Record<string, number>;
  solvedQuestionsB1: Record<string, number>;
  watchedVideosA1: number[];
  watchedVideosA2: number[];
  watchedVideosB1: number[];
  reviewWordsA1: string[];
  reviewWordsA2: string[];
  reviewWordsB1: string[];
  srsStates: Record<string, SrsCardState>;
  mistakes: MistakeItem[];
  badges: string[];
}

export interface ExamAttemptRecord {
  id?: string;
  level: 'A1' | 'A2' | 'B1';
  totalScore: number;
  maxScore: number;
  passed: boolean;
  sections: Record<string, number>;
  createdAtMs?: number;
}

function uniqueStrings(arr: string[], max: number): string[] {
  return [...new Set(arr.filter((s) => typeof s === 'string' && s.length > 0))].slice(0, max);
}

function uniqueInts(arr: number[], max: number): number[] {
  return [...new Set(arr.filter((n) => Number.isInteger(n) && n > 0))].slice(0, max);
}

function capRecord<T>(obj: Record<string, T>, max: number): Record<string, T> {
  const entries = Object.entries(obj).slice(0, max);
  return Object.fromEntries(entries);
}

export function mergeSyncableProgress(
  local: SyncableProgress,
  cloud: Partial<SyncableProgress> | null
): SyncableProgress {
  if (!cloud) return local;

  const mergedSrs: Record<string, SrsCardState> = { ...(cloud.srsStates || {}) };
  for (const [cardId, localCard] of Object.entries(local.srsStates || {})) {
    const cloudCard = mergedSrs[cardId];
    if (!cloudCard || (localCard.lastReviewedAt || 0) >= (cloudCard.lastReviewedAt || 0)) {
      mergedSrs[cardId] = localCard;
    }
  }

  const mistakeMap = new Map<string, MistakeItem>();
  for (const item of [...(cloud.mistakes || []), ...(local.mistakes || [])]) {
    if (item && typeof item.id === 'string') {
      const existing = mistakeMap.get(item.id);
      if (!existing || item.createdAt >= existing.createdAt) {
        mistakeMap.set(item.id, item);
      }
    }
  }

  const mergedTodayDate =
    local.todayDate >= (cloud.todayDate || '') ? local.todayDate : cloud.todayDate || local.todayDate;

  const mergedTodayXp =
    local.todayDate === (cloud.todayDate || '')
      ? Math.max(local.todayXp, cloud.todayXp || 0)
      : local.todayDate > (cloud.todayDate || '')
        ? local.todayXp
        : cloud.todayXp || 0;

  return {
    displayName: local.displayName || cloud.displayName || '',
    level: local.level,
    placementLevel: local.placementLevel || cloud.placementLevel,
    xp: Math.max(local.xp, typeof cloud.xp === 'number' ? cloud.xp : 0),
    streakCount: Math.max(
      local.streakCount,
      typeof cloud.streakCount === 'number' ? cloud.streakCount : 0
    ),
    streakLastDate:
      local.streakLastDate >= (cloud.streakLastDate || '')
        ? local.streakLastDate
        : cloud.streakLastDate || '',
    dailyGoalXp: local.dailyGoalXp || cloud.dailyGoalXp || 50,
    todayXp: mergedTodayXp,
    todayDate: mergedTodayDate,
    voice: local.voice,
    speechRate: local.speechRate,
    sfxEnabled: local.sfxEnabled,
    completedUnitsA1: uniqueStrings(
      [...local.completedUnitsA1, ...(cloud.completedUnitsA1 || [])],
      30
    ),
    completedUnitsA2: uniqueStrings(
      [...local.completedUnitsA2, ...(cloud.completedUnitsA2 || [])],
      30
    ),
    completedUnitsB1: uniqueStrings(
      [...local.completedUnitsB1, ...(cloud.completedUnitsB1 || [])],
      30
    ),
    solvedQuestionsA1: capRecord(
      { ...(cloud.solvedQuestionsA1 || {}), ...local.solvedQuestionsA1 },
      150
    ),
    solvedQuestionsA2: capRecord(
      { ...(cloud.solvedQuestionsA2 || {}), ...local.solvedQuestionsA2 },
      150
    ),
    solvedQuestionsB1: capRecord(
      { ...(cloud.solvedQuestionsB1 || {}), ...local.solvedQuestionsB1 },
      150
    ),
    watchedVideosA1: uniqueInts(
      [...local.watchedVideosA1, ...(cloud.watchedVideosA1 || [])],
      80
    ),
    watchedVideosA2: uniqueInts(
      [...local.watchedVideosA2, ...(cloud.watchedVideosA2 || [])],
      60
    ),
    watchedVideosB1: uniqueInts(
      [...local.watchedVideosB1, ...(cloud.watchedVideosB1 || [])],
      80
    ),
    reviewWordsA1: uniqueStrings([...local.reviewWordsA1, ...(cloud.reviewWordsA1 || [])], 200),
    reviewWordsA2: uniqueStrings([...local.reviewWordsA2, ...(cloud.reviewWordsA2 || [])], 200),
    reviewWordsB1: uniqueStrings([...local.reviewWordsB1, ...(cloud.reviewWordsB1 || [])], 200),
    srsStates: capRecord(mergedSrs, 600),
    mistakes: [...mistakeMap.values()].sort((a, b) => b.createdAt - a.createdAt).slice(0, 120),
    badges: uniqueStrings([...local.badges, ...(cloud.badges || [])], 30),
  };
}

export async function loadCloudProgress(userId: string): Promise<{
  data: Partial<SyncableProgress> | null;
  exists: boolean;
}> {
  const path = `users/${userId}`;
  try {
    const snap = await getDoc(doc(db, 'users', userId));
    if (!snap.exists()) {
      return { data: null, exists: false };
    }
    return { data: snap.data() as Partial<SyncableProgress>, exists: true };
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, path);
  }
}

export async function saveCloudProgress(
  userId: string,
  progress: SyncableProgress,
  isNewDoc: boolean
): Promise<void> {
  const path = `users/${userId}`;
  const clampedXp = Math.max(0, Math.min(1000000, Math.round(progress.xp)));
  const payload: Record<string, unknown> = {
    userId,
    displayName: (progress.displayName || auth.currentUser?.displayName || '').slice(0, 80),
    level: progress.level,
    xp: clampedXp,
    streakCount: Math.max(0, Math.min(10000, Math.round(progress.streakCount))),
    streakLastDate: (progress.streakLastDate || '').slice(0, 16),
    dailyGoalXp: Math.max(10, Math.min(500, Math.round(progress.dailyGoalXp || 50))),
    todayXp: Math.max(0, Math.min(50000, Math.round(progress.todayXp || 0))),
    todayDate: (progress.todayDate || '').slice(0, 16),
    voice: progress.voice,
    speechRate: Math.max(0.5, Math.min(1.5, progress.speechRate)),
    sfxEnabled: Boolean(progress.sfxEnabled),
    completedUnitsA1: uniqueStrings(progress.completedUnitsA1, 30),
    completedUnitsA2: uniqueStrings(progress.completedUnitsA2, 30),
    completedUnitsB1: uniqueStrings(progress.completedUnitsB1, 30),
    solvedQuestionsA1: capRecord(progress.solvedQuestionsA1, 150),
    solvedQuestionsA2: capRecord(progress.solvedQuestionsA2, 150),
    solvedQuestionsB1: capRecord(progress.solvedQuestionsB1, 150),
    watchedVideosA1: uniqueInts(progress.watchedVideosA1, 80),
    watchedVideosA2: uniqueInts(progress.watchedVideosA2, 60),
    watchedVideosB1: uniqueInts(progress.watchedVideosB1, 80),
    reviewWordsA1: uniqueStrings(progress.reviewWordsA1, 200),
    reviewWordsA2: uniqueStrings(progress.reviewWordsA2, 200),
    reviewWordsB1: uniqueStrings(progress.reviewWordsB1, 200),
    srsStates: capRecord(progress.srsStates, 600),
    mistakes: progress.mistakes.slice(0, 120),
    badges: uniqueStrings(progress.badges, 30),
    updatedAt: serverTimestamp(),
  };

  if (progress.placementLevel) {
    payload.placementLevel = progress.placementLevel;
  }

  try {
    if (isNewDoc) {
      payload.createdAt = serverTimestamp();
      await setDoc(doc(db, 'users', userId), payload);
    } else {
      await setDoc(doc(db, 'users', userId), payload, { merge: true });
    }
  } catch (err) {
    handleFirestoreError(err, isNewDoc ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function saveExamAttemptToCloud(
  userId: string,
  attempt: Omit<ExamAttemptRecord, 'id' | 'createdAtMs'>
): Promise<void> {
  const path = `users/${userId}/exams`;
  try {
    await addDoc(collection(db, 'users', userId, 'exams'), {
      userId,
      level: attempt.level,
      totalScore: Math.max(0, Math.min(200, Math.round(attempt.totalScore))),
      maxScore: Math.max(1, Math.min(200, Math.round(attempt.maxScore))),
      passed: Boolean(attempt.passed),
      sections: capRecord(attempt.sections, 6),
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function loadExamHistoryFromCloud(userId: string): Promise<ExamAttemptRecord[]> {
  const path = `users/${userId}/exams`;
  try {
    const q = query(
      collection(db, 'users', userId, 'exams'),
      orderBy('createdAt', 'desc'),
      limit(15)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const raw = d.data() as {
        level: 'A1' | 'A2' | 'B1';
        totalScore: number;
        maxScore: number;
        passed: boolean;
        sections: Record<string, number>;
        createdAt?: Timestamp;
      };
      return {
        id: d.id,
        level: raw.level,
        totalScore: raw.totalScore,
        maxScore: raw.maxScore,
        passed: raw.passed,
        sections: raw.sections || {},
        createdAtMs: raw.createdAt?.toMillis?.() || Date.now(),
      };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}
