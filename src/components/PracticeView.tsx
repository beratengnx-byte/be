import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Shuffle,
  Trash2,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  A1_QUIZ_QUESTIONS,
  LISTENING_ITEMS,
  SATZBAU_ITEMS,
} from '../data/exercises';
import {
  A2_LISTENING_ITEMS,
  A2_QUIZ_QUESTIONS,
  A2_SATZBAU_ITEMS,
} from '../data/exercisesA2';
import {
  B1_LISTENING_ITEMS,
  B1_QUIZ_QUESTIONS,
  B1_SATZBAU_ITEMS,
} from '../data/exercisesB1';
import { GOLDEN_TIPS, REDEMITTEL_VAULT } from '../data/masteryAndExams';
import { playSfx, speakGerman } from '../utils/audio';
import type { ExamAttemptRecord } from '../utils/firebase';
import { playTapSfx } from '../utils/soundFx';
import type { MistakeItem } from '../utils/srs';
import { ExamSimulationView } from './ExamSimulationView';
import { AppLevel } from './Header';

export type PracticeMode =
  | 'quiz'
  | 'satzbau'
  | 'horen'
  | 'goethe'
  | 'tips'
  | 'mistakes';

interface PracticeViewProps {
  level: AppLevel;
  initialMode?: PracticeMode;
  onGainXp: (amount: number) => void;
  mistakes: MistakeItem[];
  onRecordMistake: (mistake: Omit<MistakeItem, 'id' | 'createdAt'>) => void;
  onRemoveMistake: (mistakeId: string) => void;
  examHistory: ExamAttemptRecord[];
  onSaveExamAttempt: (attempt: Omit<ExamAttemptRecord, 'id' | 'createdAtMs'>) => void;
  onUnlockGoetheBadge: () => void;
  speechRate: number;
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function PracticeView({
  level,
  initialMode = 'quiz',
  onGainXp,
  mistakes,
  onRecordMistake,
  onRemoveMistake,
  examHistory,
  onSaveExamAttempt,
  onUnlockGoetheBadge,
  speechRate,
}: PracticeViewProps) {
  const quizQuestions =
    level === 'A1'
      ? A1_QUIZ_QUESTIONS
      : level === 'A2'
        ? A2_QUIZ_QUESTIONS
        : B1_QUIZ_QUESTIONS;
  const satzbauItems =
    level === 'A1'
      ? SATZBAU_ITEMS
      : level === 'A2'
        ? A2_SATZBAU_ITEMS
        : B1_SATZBAU_ITEMS;
  const listeningItems =
    level === 'A1'
      ? LISTENING_ITEMS
      : level === 'A2'
        ? A2_LISTENING_ITEMS
        : B1_LISTENING_ITEMS;

  const [mode, setMode] = useState<PracticeMode>(initialMode);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  const [quizDeck, setQuizDeck] = useState(() => shuffleArray(quizQuestions));
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizSelected, setQuizSelected] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);

  const [sbIdx, setSbIdx] = useState(0);
  const [placedTokenIndices, setPlacedTokenIndices] = useState<number[]>([]);
  const [sbStatus, setSbStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [showSbHint, setShowSbHint] = useState(false);

  const [horenIdx, setHorenIdx] = useState(0);
  const [horenSelected, setHorenSelected] = useState<number | null>(null);

  const currentQuiz = quizDeck[quizIdx] || quizDeck[0];
  const currentSb = satzbauItems[sbIdx] || satzbauItems[0];
  const currentHoren = listeningItems[horenIdx] || listeningItems[0];

  const handleQuizAnswer = (optIdx: number) => {
    if (quizSelected !== null) return;
    setQuizSelected(optIdx);
    const isOk = optIdx === currentQuiz.correctIndex;
    playSfx(isOk);
    if (isOk) {
      setQuizScore((s) => s + 1);
      onGainXp(20);
    } else {
      onRecordMistake({
        level,
        topic: `${level} Karma Test · ${currentQuiz.topic}`,
        prompt: currentQuiz.prompt,
        correctAnswer: currentQuiz.options[currentQuiz.correctIndex],
        userAnswer: currentQuiz.options[optIdx],
        explanation: currentQuiz.explanation,
      });
    }
  };

  const handleNextQuiz = () => {
    playTapSfx();
    setQuizSelected(null);
    if (quizIdx + 1 >= quizDeck.length) {
      setQuizDeck(shuffleArray(quizQuestions));
      setQuizIdx(0);
      setQuizScore(0);
    } else {
      setQuizIdx((i) => i + 1);
    }
  };

  const builtSentence = placedTokenIndices.map((idx) => currentSb.words[idx]).join(' ');

  const handlePickWord = (wordIdx: number) => {
    if (sbStatus === 'correct' || placedTokenIndices.includes(wordIdx)) return;
    playTapSfx();
    setSbStatus('idle');
    setPlacedTokenIndices((prev) => [...prev, wordIdx]);
  };

  const handleRemoveWord = (posInBuilt: number) => {
    if (sbStatus === 'correct') return;
    playTapSfx();
    setSbStatus('idle');
    setPlacedTokenIndices((prev) => prev.filter((_, i) => i !== posInBuilt));
  };

  const handleCheckSatzbau = () => {
    if (placedTokenIndices.length === 0) return;
    const isOk = builtSentence.trim() === currentSb.solution.trim();
    playSfx(isOk);
    setSbStatus(isOk ? 'correct' : 'wrong');
    if (isOk) {
      onGainXp(20);
      speakGerman(currentSb.solution, speechRate);
    } else {
      onRecordMistake({
        level,
        topic: `${level} Cümle Kurma (Satzbau)`,
        prompt: currentSb.tr,
        correctAnswer: currentSb.solution,
        userAnswer: builtSentence.trim(),
        explanation: currentSb.hint,
      });
    }
  };

  const handleNextSatzbau = () => {
    playTapSfx();
    setSbIdx((i) => (i + 1) % satzbauItems.length);
    setPlacedTokenIndices([]);
    setSbStatus('idle');
    setShowSbHint(false);
  };

  const handleHorenAnswer = (optIdx: number) => {
    if (horenSelected !== null) return;
    setHorenSelected(optIdx);
    const isOk = optIdx === currentHoren.correctIndex;
    playSfx(isOk);
    if (isOk) {
      onGainXp(20);
    } else {
      onRecordMistake({
        level,
        topic: `${level} Hören · ${currentHoren.category}`,
        prompt: currentHoren.question,
        correctAnswer: currentHoren.options[currentHoren.correctIndex],
        userAnswer: currentHoren.options[optIdx],
        explanation: currentHoren.explanation,
      });
    }
  };

  const handleNextHoren = () => {
    playTapSfx();
    setHorenSelected(null);
    setHorenIdx((i) => (i + 1) % listeningItems.length);
  };

  const levelMistakes = mistakes.filter((m) => m.level === level);
  const relevantTips = GOLDEN_TIPS.filter((t) => t.level === level || level === 'B1');
  const relevantRedemittel = REDEMITTEL_VAULT.filter(
    (r) => r.level === level || r.section === 'Lesen & Hören Taktikleri'
  );

  return (
    <section className="view-enter space-y-6">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
            {level} Alıştırma, Püf Noktalar & Goethe Sınavı
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Karma gramer testi, cümle kurma, dinleme, Türkler için altın kurallar, Redemittel
            kalıpları ve süreli Goethe {level} tam sınav simülasyonu.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 self-start rounded-lg bg-slate-100 p-1 dark:bg-slate-900">
          {(
            [
              ['quiz', `Karma Test (${quizQuestions.length})`],
              ['satzbau', `Cümle Kur (${satzbauItems.length})`],
              ['horen', `Dinle (${listeningItems.length})`],
              ['goethe', `Goethe ${level} Sınavı`],
              ['tips', 'Püf Nokta & Kalıplar'],
              ['mistakes', `Hata Kutum (${levelMistakes.length})`],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                playTapSfx();
                setMode(id);
              }}
              className={`rounded-md px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                mode === id
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-100'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {mode === 'quiz' && (
        <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <span>
              {currentQuiz.topic} · +20 XP
            </span>
            <div className="flex items-center gap-3">
              <span className="font-mono-tabular font-semibold text-slate-900 dark:text-slate-100">
                Skor: {quizScore} · Soru {quizIdx + 1}/{quizDeck.length}
              </span>
              <button
                type="button"
                onClick={() => {
                  playTapSfx();
                  setQuizDeck(shuffleArray(quizQuestions));
                  setQuizIdx(0);
                  setQuizSelected(null);
                  setQuizScore(0);
                }}
                className="inline-flex items-center gap-1 text-sky-700 hover:underline dark:text-sky-400"
              >
                <Shuffle className="h-3.5 w-3.5" />
                <span>Sıfırla</span>
              </button>
            </div>
          </div>

          <h2 className="font-display my-7 text-xl font-bold text-slate-900 sm:text-2xl dark:text-slate-100">
            {currentQuiz.prompt}
          </h2>

          <div className="grid gap-3 sm:grid-cols-2">
            {currentQuiz.options.map((opt, idx) => {
              const isChosen = quizSelected === idx;
              const isCorrectOpt = idx === currentQuiz.correctIndex;
              let cls =
                'border-slate-200 bg-slate-50 text-slate-900 hover:border-sky-400 hover:bg-sky-50/50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100';

              if (quizSelected !== null) {
                if (isCorrectOpt) {
                  cls = 'animate-pop border-emerald-600 bg-emerald-600 text-white';
                } else if (isChosen) {
                  cls =
                    'animate-shake border-rose-500 bg-rose-50 text-rose-800 dark:bg-rose-950/60 dark:text-rose-200';
                } else {
                  cls =
                    'border-slate-200 bg-slate-50 text-slate-400 opacity-60 dark:border-slate-800 dark:bg-slate-900';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={quizSelected !== null}
                  onClick={() => handleQuizAnswer(idx)}
                  className={`tactile-tile flex items-center justify-between rounded-xl border px-4 py-3.5 text-left text-sm font-semibold transition-colors ${cls}`}
                >
                  <span>{opt}</span>
                  {quizSelected !== null && isCorrectOpt && <CheckCircle2 className="h-4 w-4" />}
                  {quizSelected !== null && !isCorrectOpt && isChosen && (
                    <XCircle className="h-4 w-4" />
                  )}
                </button>
              );
            })}
          </div>

          {quizSelected !== null && (
            <div className="mt-6 space-y-4 border-t border-slate-200 pt-5 dark:border-slate-800">
              <div
                className={`rounded-lg p-3.5 text-sm ${
                  quizSelected === currentQuiz.correctIndex
                    ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                    : 'bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
                }`}
              >
                <p className="font-semibold">
                  {quizSelected === currentQuiz.correctIndex
                    ? 'Doğru cevap! +20 XP'
                    : `Doğru cevap: "${currentQuiz.options[currentQuiz.correctIndex]}" (Hata Kutunuza kaydedildi)`}
                </p>
                <p className="mt-1 text-xs opacity-90">{currentQuiz.explanation}</p>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleNextQuiz}
                  className="tactile-btn inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                >
                  <span>
                    {quizIdx + 1 >= quizDeck.length ? 'Testi Yeniden Başlat' : 'Sonraki Soru'}
                  </span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {mode === 'satzbau' && (
        <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <span>{level} Cümle Kurma (Satzbau) · +20 XP</span>
            <span className="font-mono-tabular font-semibold text-slate-900 dark:text-slate-100">
              {sbIdx + 1} / {satzbauItems.length}
            </span>
          </div>

          <div className="mt-6">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Aşağıdaki Türkçe cümleyi Almanca olarak kurun:
            </p>
            <h2 className="font-display mt-1 text-xl font-bold text-slate-900 dark:text-slate-100">
              {currentSb.tr}
            </h2>
          </div>

          <div className="mt-5 min-h-[68px] rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-slate-800/50">
            {placedTokenIndices.length === 0 ? (
              <p className="py-2 text-center text-xs text-slate-400">
                Aşağıdaki kelimelere sırayla tıklayarak cümleyi oluşturun...
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {placedTokenIndices.map((wordIdx, pos) => (
                  <button
                    key={`${wordIdx}-${pos}`}
                    type="button"
                    disabled={sbStatus === 'correct'}
                    onClick={() => handleRemoveWord(pos)}
                    className="tactile-tile rounded-lg border border-sky-300 bg-white px-3 py-1.5 text-sm font-semibold text-slate-900 shadow-xs transition-colors hover:border-rose-400 dark:border-sky-700 dark:bg-slate-900 dark:text-slate-100"
                  >
                    {currentSb.words[wordIdx]}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {currentSb.words.map((word, idx) => {
              const isUsed = placedTokenIndices.includes(idx);
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isUsed || sbStatus === 'correct'}
                  onClick={() => handlePickWord(idx)}
                  className={`tactile-tile rounded-lg border px-3 py-2 text-sm font-semibold transition-colors ${
                    isUsed
                      ? 'border-slate-200 bg-slate-100 text-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-700'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-sky-400 hover:bg-sky-50/50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {word}
                </button>
              );
            })}
          </div>

          {showSbHint && (
            <p className="mt-4 rounded-lg bg-amber-50 p-3 text-xs font-medium text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
              İpucu: {currentSb.hint}
            </p>
          )}

          {sbStatus === 'correct' && (
            <div className="animate-pop mt-4 flex items-center justify-between gap-3 rounded-lg bg-emerald-50 p-3.5 text-sm font-semibold text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>Harika! Doğru söz dizimi (+20 XP).</span>
              </div>
              <button
                type="button"
                onClick={() => speakGerman(currentSb.solution, speechRate)}
                className="inline-flex items-center gap-1 rounded-md border border-emerald-300 bg-white px-2.5 py-1 text-xs text-emerald-800 dark:border-emerald-700 dark:bg-slate-900 dark:text-emerald-300"
              >
                <Volume2 className="h-3.5 w-3.5" />
                <span>Dinle</span>
              </button>
            </div>
          )}

          {sbStatus === 'wrong' && (
            <div className="animate-shake mt-4 rounded-lg bg-rose-50 p-3.5 text-xs font-medium text-rose-900 dark:bg-rose-950/50 dark:text-rose-200">
              <p className="font-semibold">Söz dizimi henüz tam değil.</p>
              <p className="mt-0.5">Doğru sıralama: {currentSb.solution}</p>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowSbHint((h) => !h)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <HelpCircle className="h-3.5 w-3.5" />
                <span>İpucu</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setPlacedTokenIndices([]);
                  setSbStatus('idle');
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Temizle</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              {sbStatus !== 'correct' && (
                <button
                  type="button"
                  disabled={placedTokenIndices.length !== currentSb.words.length}
                  onClick={handleCheckSatzbau}
                  className="tactile-btn rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-sky-500 dark:text-slate-950"
                >
                  Kontrol Et
                </button>
              )}

              <button
                type="button"
                onClick={handleNextSatzbau}
                className="tactile-btn inline-flex items-center gap-1 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-slate-800 dark:text-slate-100"
              >
                <span>Sonraki</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {mode === 'horen' && (
        <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <span>{currentHoren.category} · Dinle & Anla (+20 XP)</span>
            <span className="font-mono-tabular font-semibold text-slate-900 dark:text-slate-100">
              {horenIdx + 1} / {listeningItems.length}
            </span>
          </div>

          <div className="my-6 rounded-xl bg-slate-50 p-5 text-center dark:bg-slate-800/60">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Ses kaydını dinleyin ve aşağıdaki soruyu yanıtlayın
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => speakGerman(currentHoren.spokenText, speechRate)}
                className="tactile-btn inline-flex items-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <Volume2 className="h-4 w-4" />
                <span>Kaydı Dinle</span>
              </button>

              <button
                type="button"
                onClick={() => speakGerman(currentHoren.spokenText, 0.72)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                <span>Yavaş Dinle (0.72x)</span>
              </button>
            </div>
          </div>

          <h2 className="font-display mb-4 text-lg font-bold text-slate-900 dark:text-slate-100">
            {currentHoren.question}
          </h2>

          <div className="space-y-2.5">
            {currentHoren.options.map((opt, idx) => {
              const isChosen = horenSelected === idx;
              const isCorrectOpt = idx === currentHoren.correctIndex;
              let cls =
                'border-slate-200 bg-slate-50 text-slate-900 hover:border-sky-400 hover:bg-sky-50/50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100';

              if (horenSelected !== null) {
                if (isCorrectOpt) {
                  cls = 'animate-pop border-emerald-600 bg-emerald-600 text-white';
                } else if (isChosen) {
                  cls =
                    'animate-shake border-rose-500 bg-rose-50 text-rose-800 dark:bg-rose-950/60 dark:text-rose-200';
                } else {
                  cls =
                    'border-slate-200 bg-slate-50 text-slate-400 opacity-60 dark:border-slate-800 dark:bg-slate-900';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={horenSelected !== null}
                  onClick={() => handleHorenAnswer(idx)}
                  className={`tactile-tile flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-colors ${cls}`}
                >
                  <span>{opt}</span>
                  {horenSelected !== null && isCorrectOpt && <CheckCircle2 className="h-4 w-4" />}
                  {horenSelected !== null && !isCorrectOpt && isChosen && (
                    <XCircle className="h-4 w-4" />
                  )}
                </button>
              );
            })}
          </div>

          {horenSelected !== null && (
            <div className="mt-6 space-y-4 border-t border-slate-200 pt-5 dark:border-slate-800">
              <div className="rounded-lg bg-slate-50 p-4 text-sm dark:bg-slate-800/60">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Duyulan Metin (Transkript)
                </p>
                <p className="mt-1 font-semibold text-slate-900 dark:text-slate-100">
                  “{currentHoren.spokenText}”
                </p>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                  {currentHoren.explanation}
                </p>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleNextHoren}
                  className="tactile-btn inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                >
                  <span>Sonraki Kayıt</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {mode === 'goethe' && (
        <ExamSimulationView
          level={level}
          speechRate={speechRate}
          examHistory={examHistory}
          onGainXp={onGainXp}
          onRecordMistake={onRecordMistake}
          onSaveExamAttempt={onSaveExamAttempt}
          onUnlockGoetheBadge={onUnlockGoetheBadge}
        />
      )}

      {mode === 'tips' && (
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-amber-500" />
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Türkler İçin Altın Artikel & Gramer Püf Noktaları
              </h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {relevantTips.map((tip) => (
                <div
                  key={tip.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <p className="text-xs font-bold text-sky-700 dark:text-sky-400">
                    {tip.level} · {tip.category}
                  </p>
                  <h3 className="font-display mt-1 text-base font-bold text-slate-900 dark:text-slate-100">
                    {tip.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {tip.ruleTr}
                  </p>
                  <div className="mt-3 rounded-lg bg-slate-100 px-3 py-2 font-mono-tabular text-xs font-bold text-slate-900 dark:bg-slate-800 dark:text-slate-100">
                    {tip.formula}
                  </div>
                  <div className="mt-3 space-y-1.5">
                    {tip.examples.map((ex, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs dark:bg-slate-800/50"
                      >
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-slate-100">
                            {ex.de}
                          </p>
                          <p className="text-slate-500 dark:text-slate-400">{ex.tr}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakGerman(ex.de, speechRate)}
                          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                          aria-label="Örneği dinle"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                  <p className="mt-3 text-[11px] font-medium text-amber-800 dark:text-amber-300">
                    Tuzak Notu: {tip.trapNote}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              Puan Getiren Redemittel Kalıpları & Sınav Taktikleri
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {relevantRedemittel.map((grp) => (
                <div
                  key={grp.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                    {grp.level} · {grp.section}
                  </p>
                  <h3 className="font-display mt-1 text-base font-bold text-slate-900 dark:text-slate-100">
                    {grp.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
                    {grp.tacticTr}
                  </p>
                  <div className="mt-3 space-y-2">
                    {grp.phrases.map((ph, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => speakGerman(ph.de, speechRate)}
                        className="tactile-tile flex w-full items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50/70 p-3 text-left dark:border-slate-800 dark:bg-slate-800/40"
                      >
                        <div>
                          <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                            {ph.de}
                          </p>
                          <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                            {ph.tr} · <span className="font-semibold">{ph.when}</span>
                          </p>
                        </div>
                        <Volume2 className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {mode === 'mistakes' && (
        <div className="mx-auto max-w-3xl space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              {level} Hata Kutum ({levelMistakes.length} Kayıt)
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Karma test, dinleme, cümle kurma ve Goethe sınavlarında yanlış yaptığınız sorular
              buraya kaydedilir.
            </p>
          </div>

          {levelMistakes.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
              <CheckCircle2 className="mx-auto h-7 w-7 text-emerald-500" />
              <p className="mt-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                {level} hata kutunuz boş — harika gidiyorsunuz!
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {levelMistakes.map((m) => (
                <div
                  key={m.id}
                  className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                        {m.topic}
                      </p>
                      <p className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-100">
                        {m.prompt}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => speakGerman(m.correctAnswer, speechRate)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:text-sky-600 dark:border-slate-700 dark:text-slate-300"
                        aria-label="Doğru cevabı dinle"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          playTapSfx();
                          onRemoveMistake(m.id);
                        }}
                        className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Öğrendim</span>
                      </button>
                    </div>
                  </div>
                  <div className="mt-3 rounded-lg bg-slate-50 p-3 text-xs dark:bg-slate-800/60">
                    <p className="font-semibold text-emerald-700 dark:text-emerald-400">
                      Doğrusu: {m.correctAnswer}
                    </p>
                    {m.userAnswer && (
                      <p className="mt-0.5 text-rose-700 dark:text-rose-400">
                        Sizin yanıtınız: {m.userAnswer}
                      </p>
                    )}
                    <p className="mt-1 text-slate-600 dark:text-slate-400">{m.explanation}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
