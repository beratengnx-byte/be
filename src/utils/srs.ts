export type SrsRating = 'again' | 'hard' | 'good' | 'easy';

export interface SrsCardState {
  id: string;
  level: 'A1' | 'A2' | 'B1';
  repetitions: number;
  intervalDays: number;
  easeFactor: number;
  nextReviewAt: number;
  lastReviewedAt: number;
  lapses: number;
}

export interface MistakeItem {
  id: string;
  level: 'A1' | 'A2' | 'B1';
  topic: string;
  prompt: string;
  correctAnswer: string;
  userAnswer?: string;
  explanation: string;
  createdAt: number;
}

export interface BadgeDef {
  id: string;
  title: string;
  description: string;
  accent: 'sky' | 'emerald' | 'amber' | 'violet' | 'rose';
}

export const BADGE_DEFINITIONS: BadgeDef[] = [
  {
    id: 'first_step',
    title: 'İlk Adım',
    description: 'İlk üniteni veya ilk alıştırmanı tamamladın.',
    accent: 'sky',
  },
  {
    id: 'streak_3',
    title: '3 Günlük Ritim',
    description: 'Üst üste 3 gün günlük Almanca hedefini tutturdun.',
    accent: 'amber',
  },
  {
    id: 'streak_7',
    title: '7 Günlük Seri',
    description: 'Bir hafta boyunca kesintisiz Almanca çalıştın.',
    accent: 'rose',
  },
  {
    id: 'srs_master',
    title: 'Hafıza Ustası',
    description: 'Aralıklı tekrar (SRS) ile en az 15 kelime kartı pekiştirdin.',
    accent: 'emerald',
  },
  {
    id: 'artikel_pro',
    title: 'Artikel Avcısı',
    description: '250+ XP biriktirerek Almanca artikellere hakimiyet kurdun.',
    accent: 'violet',
  },
  {
    id: 'live_speaker',
    title: 'Canlı Konuşmacı',
    description: 'Sesli konuşma partneri veya telaffuz laboratuvarını kullandın.',
    accent: 'sky',
  },
  {
    id: 'visual_explorer',
    title: 'Görsel Kaşif',
    description: 'Görsel mektup veya tabela tarayıcı ile metin çözdün.',
    accent: 'amber',
  },
  {
    id: 'goethe_ready',
    title: 'Goethe Sınav Hazır',
    description: 'Süreli Goethe A1, A2 veya B1 sınav simülasyonunu geçtin.',
    accent: 'emerald',
  },
];

const DAY_MS = 24 * 60 * 60 * 1000;

export function createInitialSrsCard(id: string, level: 'A1' | 'A2' | 'B1'): SrsCardState {
  const now = Date.now();
  return {
    id,
    level,
    repetitions: 0,
    intervalDays: 0,
    easeFactor: 2.5,
    nextReviewAt: now,
    lastReviewedAt: now,
    lapses: 0,
  };
}

export function reviewSrsCard(
  prev: SrsCardState | undefined,
  id: string,
  level: 'A1' | 'A2' | 'B1',
  rating: SrsRating
): SrsCardState {
  const base = prev || createInitialSrsCard(id, level);
  const now = Date.now();

  let repetitions = base.repetitions;
  let intervalDays = base.intervalDays;
  let easeFactor = base.easeFactor;
  let lapses = base.lapses;

  if (rating === 'again') {
    repetitions = 0;
    intervalDays = 0;
    lapses += 1;
    easeFactor = Math.max(1.3, easeFactor - 0.2);
  } else if (rating === 'hard') {
    repetitions = Math.max(1, repetitions + 1);
    intervalDays = intervalDays <= 1 ? 1 : Math.round(intervalDays * 1.2);
    easeFactor = Math.max(1.3, easeFactor - 0.14);
  } else if (rating === 'good') {
    if (repetitions === 0) intervalDays = 1;
    else if (repetitions === 1) intervalDays = 3;
    else intervalDays = Math.round(intervalDays * easeFactor);
    repetitions += 1;
  } else {
    // easy
    if (repetitions === 0) intervalDays = 3;
    else if (repetitions === 1) intervalDays = 6;
    else intervalDays = Math.round(intervalDays * easeFactor * 1.3);
    repetitions += 1;
    easeFactor = Math.min(3.0, easeFactor + 0.15);
  }

  const nextReviewAt =
    rating === 'again' ? now + 10 * 60 * 1000 : now + Math.max(1, intervalDays) * DAY_MS;

  return {
    id,
    level,
    repetitions,
    intervalDays,
    easeFactor: Number(easeFactor.toFixed(2)),
    nextReviewAt,
    lastReviewedAt: now,
    lapses,
  };
}

export function getNextIntervalLabel(
  prev: SrsCardState | undefined,
  rating: SrsRating
): string {
  const sim = reviewSrsCard(prev, 'preview', prev?.level || 'A1', rating);
  if (rating === 'again') return '10 dk';
  if (sim.intervalDays <= 1) return '1 gün';
  return `${sim.intervalDays} gün`;
}

export function getTodayDateStr(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function getYesterdayDateStr(): string {
  const d = new Date(Date.now() - DAY_MS);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}
