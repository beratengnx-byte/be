import { useEffect, useRef, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  Loader2,
  Mic,
  Play,
  RotateCcw,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import { GOETHE_EXAM_PACKS } from '../data/masteryAndExams';
import { playSfx, speakGerman, startMicRecorder } from '../utils/audio';
import type { ExamAttemptRecord } from '../utils/firebase';
import { playTapSfx } from '../utils/soundFx';
import type { MistakeItem } from '../utils/srs';
import type { AppLevel } from './Header';

interface GradeExamResponse {
  score: number;
  maxScore: number;
  criteriaBreakdown: { label: string; score: number; max: number; comment: string }[];
  correctedText: string;
  toneVersion: string;
  inlineCorrections: { wrong: string; right: string; reasonTr: string }[];
  feedbackTr: string;
  bonusPhrases: string[];
}

interface ExamSimulationViewProps {
  level: AppLevel;
  speechRate: number;
  examHistory: ExamAttemptRecord[];
  onGainXp: (amount: number) => void;
  onRecordMistake: (mistake: Omit<MistakeItem, 'id' | 'createdAt'>) => void;
  onSaveExamAttempt: (attempt: Omit<ExamAttemptRecord, 'id' | 'createdAtMs'>) => void;
  onUnlockGoetheBadge: () => void;
}

type ExamStep = 'intro' | 'lesen' | 'hoeren' | 'schreiben' | 'sprechen' | 'results';

export function ExamSimulationView({
  level,
  speechRate,
  examHistory,
  onGainXp,
  onRecordMistake,
  onSaveExamAttempt,
  onUnlockGoetheBadge,
}: ExamSimulationViewProps) {
  const pack = GOETHE_EXAM_PACKS[level];

  const [step, setStep] = useState<ExamStep>('intro');
  const [secondsLeft, setSecondsLeft] = useState(pack.totalMinutes * 60);

  const [lesenAnswers, setLesenAnswers] = useState<Record<string, number>>({});
  const [hoerenAnswers, setHoerenAnswers] = useState<Record<string, number>>({});

  const [writingText, setWritingText] = useState('');
  const [writingGrade, setWritingGrade] = useState<GradeExamResponse | null>(null);
  const [writingLoading, setWritingLoading] = useState(false);
  const [writingError, setWritingError] = useState<string | null>(null);

  const [speakingRecording, setSpeakingRecording] = useState(false);
  const [speakingLevel, setSpeakingLevel] = useState(0);
  const [speakingClip, setSpeakingClip] = useState<{ audioBase64: string; mimeType: string } | null>(
    null
  );
  const [speakingNotes, setSpeakingNotes] = useState('');
  const [speakingGrade, setSpeakingGrade] = useState<GradeExamResponse | null>(null);
  const [speakingLoading, setSpeakingLoading] = useState(false);
  const [speakingError, setSpeakingError] = useState<string | null>(null);

  const [finalResult, setFinalResult] = useState<{
    lesenPts: number;
    hoerenPts: number;
    schreibenPts: number;
    sprechenPts: number;
    total: number;
    passed: boolean;
  } | null>(null);

  const recorderRef = useRef<{
    stop: () => Promise<{ audioBase64: string; mimeType: string }>;
    cancel: () => void;
  } | null>(null);

  useEffect(() => {
    setStep('intro');
    setSecondsLeft(pack.totalMinutes * 60);
    setLesenAnswers({});
    setHoerenAnswers({});
    setWritingText('');
    setWritingGrade(null);
    setSpeakingClip(null);
    setSpeakingNotes('');
    setSpeakingGrade(null);
    setFinalResult(null);
  }, [level, pack.totalMinutes]);

  useEffect(() => {
    if (step === 'intro' || step === 'results') return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [step]);

  useEffect(() => {
    return () => recorderRef.current?.cancel();
  }, []);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const wordCount = writingText.trim() ? writingText.trim().split(/\s+/).length : 0;

  const handleStartExam = () => {
    playTapSfx();
    setSecondsLeft(pack.totalMinutes * 60);
    setLesenAnswers({});
    setHoerenAnswers({});
    setWritingText('');
    setWritingGrade(null);
    setWritingError(null);
    setSpeakingClip(null);
    setSpeakingNotes('');
    setSpeakingGrade(null);
    setSpeakingError(null);
    setFinalResult(null);
    setStep('lesen');
  };

  const handleGradeWriting = async (targetTone?: 'du' | 'sie') => {
    if (!writingText.trim() || writingLoading) return;
    playTapSfx();
    setWritingLoading(true);
    setWritingError(null);
    try {
      const promptText = `${pack.schreibenPrompt.title}\n${pack.schreibenPrompt.instructionsTr}\nMaddeler:\n${pack.schreibenPrompt.bulletsDe.join('\n')}`;
      const res = await fetch('/api/grade-exam', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          level,
          section: 'schreiben',
          promptText,
          userText: writingText.trim(),
          targetTone,
        }),
      });
      const data = (await res.json()) as GradeExamResponse & { error?: string };
      if (!res.ok || typeof data.score !== 'number') {
        throw new Error(data.error || 'Yazma değerlendirmesi alınamadı.');
      }
      setWritingGrade(data);
    } catch (err) {
      setWritingError(err instanceof Error ? err.message : 'Yazma puanlanamadı.');
    } finally {
      setWritingLoading(false);
    }
  };

  const handleToggleSpeakingMic = async () => {
    playTapSfx();
    if (speakingRecording && recorderRef.current) {
      setSpeakingRecording(false);
      setSpeakingLevel(0);
      try {
        const clip = await recorderRef.current.stop();
        recorderRef.current = null;
        setSpeakingClip(clip);
      } catch (err) {
        setSpeakingError(err instanceof Error ? err.message : 'Ses kaydı tamamlanamadı.');
      }
      return;
    }

    setSpeakingError(null);
    setSpeakingClip(null);
    try {
      const rec = await startMicRecorder((lvl) => setSpeakingLevel(lvl));
      recorderRef.current = rec;
      setSpeakingRecording(true);
    } catch (err) {
      setSpeakingError(
        err instanceof Error ? err.message : 'Mikrofon erişimi alınamadı.'
      );
    }
  };

  const handleGradeSpeaking = async () => {
    if ((!speakingClip && !speakingNotes.trim()) || speakingLoading) return;
    playTapSfx();
    setSpeakingLoading(true);
    setSpeakingError(null);
    try {
      const promptText = `${pack.sprechenPrompt.title}\n${pack.sprechenPrompt.instructionsTr}\nGörev: ${pack.sprechenPrompt.taskDe}`;
      const res = await fetch('/api/grade-exam', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          level,
          section: 'sprechen',
          promptText,
          userText: speakingNotes.trim() || undefined,
          audioBase64: speakingClip?.audioBase64,
          mimeType: speakingClip?.mimeType,
        }),
      });
      const data = (await res.json()) as GradeExamResponse & { error?: string };
      if (!res.ok || typeof data.score !== 'number') {
        throw new Error(data.error || 'Konuşma değerlendirmesi alınamadı.');
      }
      setSpeakingGrade(data);
    } catch (err) {
      setSpeakingError(err instanceof Error ? err.message : 'Konuşma puanlanamadı.');
    } finally {
      setSpeakingLoading(false);
    }
  };

  const handleFinishExam = () => {
    playTapSfx();
    let lesenRight = 0;
    pack.lesen.forEach((task) => {
      if (lesenAnswers[task.id] === task.correctIndex) {
        lesenRight++;
      } else {
        onRecordMistake({
          level,
          topic: `Goethe ${level} Lesen`,
          prompt: task.question,
          correctAnswer: task.options[task.correctIndex],
          userAnswer:
            lesenAnswers[task.id] !== undefined
              ? task.options[lesenAnswers[task.id]]
              : 'Boş bırakıldı',
          explanation: task.explanation,
        });
      }
    });

    let hoerenRight = 0;
    pack.hoeren.forEach((task) => {
      if (hoerenAnswers[task.id] === task.correctIndex) {
        hoerenRight++;
      } else {
        onRecordMistake({
          level,
          topic: `Goethe ${level} Hören`,
          prompt: task.question,
          correctAnswer: task.options[task.correctIndex],
          userAnswer:
            hoerenAnswers[task.id] !== undefined
              ? task.options[hoerenAnswers[task.id]]
              : 'Boş bırakıldı',
          explanation: task.explanation,
        });
      }
    });

    const lesenPts = Math.round((lesenRight / pack.lesen.length) * 25);
    const hoerenPts = Math.round((hoerenRight / pack.hoeren.length) * 25);
    const schreibenPts = writingGrade
      ? Math.max(0, Math.min(25, Math.round((writingGrade.score / (writingGrade.maxScore || 25)) * 25)))
      : writingText.trim().split(/\s+/).length >= pack.schreibenPrompt.minWords
        ? 15
        : writingText.trim()
          ? 8
          : 0;
    const sprechenPts = speakingGrade
      ? Math.max(0, Math.min(25, Math.round((speakingGrade.score / (speakingGrade.maxScore || 25)) * 25)))
      : speakingClip || speakingNotes.trim()
        ? 14
        : 0;

    const total = lesenPts + hoerenPts + schreibenPts + sprechenPts;
    const passed = total >= 60;

    playSfx(passed);
    setFinalResult({ lesenPts, hoerenPts, schreibenPts, sprechenPts, total, passed });
    setStep('results');

    onGainXp(passed ? 150 : 60);
    if (passed) onUnlockGoetheBadge();

    onSaveExamAttempt({
      level,
      totalScore: total,
      maxScore: 100,
      passed,
      sections: {
        lesen: lesenPts,
        hoeren: hoerenPts,
        schreiben: schreibenPts,
        sprechen: sprechenPts,
      },
    });
  };

  if (step === 'intro') {
    const levelHistory = examHistory.filter((e) => e.level === level);
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
            <div>
              <p className="text-xs font-bold text-sky-700 dark:text-sky-400">
                Resmi Format · Geçme Barajı %60 (60/100)
              </p>
              <h2 className="font-display mt-1 text-2xl font-extrabold text-slate-900 dark:text-slate-100">
                {pack.title}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                4 becerinin tamamını ({pack.totalMinutes} dakikalık sayaç ile) tek oturumda test
                edin. Başarılı olduğunuzda “Goethe Sınav Hazır” rozeti ve +150 XP kazanırsınız.
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
              <Clock className="h-4 w-4 text-sky-600 dark:text-sky-400" />
              <span className="font-mono-tabular">{pack.totalMinutes} Dakika</span>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              { name: '1. Lesen (Okuma)', detail: `${pack.lesen.length} özgün metin ve çoktan seçmeli soru (25 Puan)` },
              { name: '2. Hören (Dinleme)', detail: `${pack.hoeren.length} Hochdeutsch stüdyo anonsu/görüşmesi (25 Puan)` },
              { name: '3. Schreiben (Yazma)', detail: `${pack.schreibenPrompt.minWords}+ kelime + AI rubrik puanı (25 Puan)` },
              { name: '4. Sprechen (Konuşma)', detail: 'Mikrofon kaydı veya metin + AI değerlendirmesi (25 Puan)' },
            ].map((sec) => (
              <div
                key={sec.name}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40"
              >
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{sec.name}</p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{sec.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={handleStartExam}
              className="tactile-btn inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-bold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
            >
              <Play className="h-4 w-4" />
              <span>{level} Sınav Simülasyonunu Başlat</span>
            </button>
          </div>
        </div>

        {levelHistory.length > 0 && (
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
              Önceki {level} Sınav Denemeleriniz
            </h3>
            <div className="mt-3 space-y-2">
              {levelHistory.slice(0, 5).map((item, idx) => (
                <div
                  key={item.id || idx}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-800/40"
                >
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    Goethe {item.level} ·{' '}
                    <span className="font-mono-tabular">
                      {item.totalScore}/{item.maxScore}
                    </span>
                  </span>
                  <span
                    className={`font-semibold ${
                      item.passed
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-rose-700 dark:text-rose-400'
                    }`}
                  >
                    {item.passed ? 'Geçti (%60+)' : 'Geliştirilmeli'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      {step !== 'results' && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                ['lesen', '1. Lesen'],
                ['hoeren', '2. Hören'],
                ['schreiben', '3. Schreiben'],
                ['sprechen', '4. Sprechen'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setStep(id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  step === id
                    ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950'
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono-tabular text-xs font-bold ${
              secondsLeft < 120
                ? 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300'
                : 'border-slate-200 bg-slate-50 text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            <span>{formatTime(secondsLeft)}</span>
          </div>
        </div>
      )}

      {step === 'lesen' && (
        <div className="space-y-4">
          {pack.lesen.map((task, idx) => (
            <div
              key={task.id}
              className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                Lesen Metin {idx + 1} · {task.passageTitle}
              </p>
              <div className="mt-2.5 rounded-lg bg-slate-50 p-4 text-sm leading-relaxed text-slate-800 dark:bg-slate-800/60 dark:text-slate-200">
                {task.passage}
              </div>
              <p className="mt-4 text-sm font-bold text-slate-900 dark:text-slate-100">
                {task.question}
              </p>
              <div className="mt-3 space-y-2">
                {task.options.map((opt, optIdx) => {
                  const chosen = lesenAnswers[task.id] === optIdx;
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => {
                        playTapSfx();
                        setLesenAnswers((prev) => ({ ...prev, [task.id]: optIdx }));
                      }}
                      className={`tactile-tile flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-xs font-semibold ${
                        chosen
                          ? 'border-sky-600 bg-sky-50 text-sky-900 dark:border-sky-500 dark:bg-sky-950/50 dark:text-sky-200'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                      }`}
                    >
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setStep('hoeren')}
              className="tactile-btn rounded-xl bg-sky-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
            >
              2. Bölüm: Hören’e Geç
            </button>
          </div>
        </div>
      )}

      {step === 'hoeren' && (
        <div className="space-y-4">
          {pack.hoeren.map((task, idx) => (
            <div
              key={task.id}
              className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                    Hören Kayıt {idx + 1} · {task.title}
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-100">
                    {task.question}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => speakGerman(task.audioScript, speechRate)}
                    className="tactile-btn inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
                  >
                    <Volume2 className="h-4 w-4" />
                    <span>Kaydı Dinle</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => speakGerman(task.audioScript, 0.72)}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    Yavaş
                  </button>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                {task.options.map((opt, optIdx) => {
                  const chosen = hoerenAnswers[task.id] === optIdx;
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => {
                        playTapSfx();
                        setHoerenAnswers((prev) => ({ ...prev, [task.id]: optIdx }));
                      }}
                      className={`tactile-tile flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-xs font-semibold ${
                        chosen
                          ? 'border-sky-600 bg-sky-50 text-sky-900 dark:border-sky-500 dark:bg-sky-950/50 dark:text-sky-200'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                      }`}
                    >
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setStep('schreiben')}
              className="tactile-btn rounded-xl bg-sky-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
            >
              3. Bölüm: Schreiben’e Geç
            </button>
          </div>
        </div>
      )}

      {step === 'schreiben' && (
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4 dark:border-slate-800">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                {pack.schreibenPrompt.title}
              </h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                {pack.schreibenPrompt.instructionsTr}
              </p>
            </div>
            <span className="font-mono-tabular text-xs font-bold text-sky-700 dark:text-sky-400">
              {wordCount} / min {pack.schreibenPrompt.minWords} kelime
            </span>
          </div>

          <ul className="mt-4 space-y-1.5 rounded-lg bg-slate-50 p-4 text-xs text-slate-800 dark:bg-slate-800/60 dark:text-slate-200">
            {pack.schreibenPrompt.bulletsDe.map((b, i) => (
              <li key={i}>• {b}</li>
            ))}
          </ul>

          <textarea
            rows={7}
            value={writingText}
            onChange={(e) => setWritingText(e.target.value)}
            placeholder="Almanca e-posta veya metninizi buraya yazın..."
            className="mt-4 w-full rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={!writingText.trim() || writingLoading}
                onClick={() => void handleGradeWriting()}
                className="tactile-btn inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 disabled:opacity-40 dark:bg-sky-500 dark:text-slate-950"
              >
                {writingLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : null}
                <span>Goethe Rubriğiyle Puanla</span>
              </button>

              <button
                type="button"
                disabled={!writingText.trim() || writingLoading}
                onClick={() => void handleGradeWriting('sie')}
                className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300"
              >
                Resmi “Sie” Yap
              </button>

              <button
                type="button"
                disabled={!writingText.trim() || writingLoading}
                onClick={() => void handleGradeWriting('du')}
                className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300"
              >
                Samimi “du” Yap
              </button>
            </div>

            <button
              type="button"
              onClick={() => setStep('sprechen')}
              className="tactile-btn rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 dark:bg-slate-800 dark:text-slate-100"
            >
              4. Bölüm: Sprechen’e Geç
            </button>
          </div>

          {writingError && (
            <p className="mt-3 text-xs font-medium text-rose-700 dark:text-rose-300">
              {writingError}
            </p>
          )}

          {writingGrade && (
            <div className="view-enter mt-5 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50">
              <div className="flex items-center justify-between">
                <span className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  Schreiben Puanı: {writingGrade.score}/{writingGrade.maxScore}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {writingGrade.feedbackTr}
              </p>

              {writingGrade.inlineCorrections.length > 0 && (
                <div className="space-y-1.5 border-t border-slate-200 pt-3 dark:border-slate-700">
                  <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                    Satır İçi Düzeltmeler
                  </p>
                  {writingGrade.inlineCorrections.map((c, idx) => (
                    <div key={idx} className="text-xs">
                      <span className="line-through text-rose-600 dark:text-rose-400">
                        {c.wrong}
                      </span>{' '}
                      →{' '}
                      <span className="font-bold text-emerald-700 dark:text-emerald-400">
                        {c.right}
                      </span>{' '}
                      <span className="text-slate-500 dark:text-slate-400">({c.reasonTr})</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="rounded-lg bg-white p-3 text-xs dark:bg-slate-900">
                <p className="font-semibold text-slate-500 dark:text-slate-400">
                  Düzeltilmiş Örnek Metin
                </p>
                <p className="mt-1 whitespace-pre-wrap font-medium text-slate-900 dark:text-slate-100">
                  {writingGrade.correctedText}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {step === 'sprechen' && (
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
            {pack.sprechenPrompt.title}
          </h3>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            {pack.sprechenPrompt.instructionsTr}
          </p>
          <div className="mt-3 rounded-lg bg-slate-50 p-3.5 text-sm font-semibold text-slate-900 dark:bg-slate-800/60 dark:text-slate-100">
            {pack.sprechenPrompt.taskDe}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void handleToggleSpeakingMic()}
              className={`tactile-btn inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white ${
                speakingRecording
                  ? 'bg-rose-600 hover:bg-rose-700'
                  : 'bg-sky-600 hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950'
              }`}
            >
              {speakingRecording ? <Square className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
              <span>
                {speakingRecording ? 'Kaydı Durdur' : 'Mikrofonla Konuşma Kaydet'}
              </span>
            </button>

            {speakingRecording && (
              <span className="font-mono-tabular text-xs font-semibold text-rose-700 dark:text-rose-300">
                Ses Seviyesi: %{Math.round(speakingLevel * 100)}
              </span>
            )}

            {speakingClip && !speakingRecording && (
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                Ses kaydı hazır!
              </span>
            )}
          </div>

          <textarea
            rows={3}
            value={speakingNotes}
            onChange={(e) => setSpeakingNotes(e.target.value)}
            placeholder="İsteğe bağlı: Mikrofonunuz kapalıysa konuşma metninizi buraya yazarak da puanlatabilirsiniz..."
            className="mt-4 w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={(!speakingClip && !speakingNotes.trim()) || speakingLoading}
              onClick={() => void handleGradeSpeaking()}
              className="tactile-btn inline-flex items-center gap-1.5 rounded-lg border border-sky-600 bg-sky-50 px-4 py-2 text-xs font-semibold text-sky-900 hover:bg-sky-100 disabled:opacity-40 dark:border-sky-500 dark:bg-sky-950/50 dark:text-sky-200"
            >
              {speakingLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : null}
              <span>Konuşmayı AI ile Puanla</span>
            </button>

            <button
              type="button"
              onClick={handleFinishExam}
              className="tactile-btn inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
            >
              <Award className="h-4 w-4" />
              <span>Sınavı Bitir & Karneyi Gör</span>
            </button>
          </div>

          {speakingError && (
            <p className="mt-3 text-xs font-medium text-rose-700 dark:text-rose-300">
              {speakingError}
            </p>
          )}

          {speakingGrade && (
            <div className="view-enter mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs dark:border-slate-800 dark:bg-slate-800/50">
              <p className="font-bold text-slate-900 dark:text-slate-100">
                Sprechen Puanı: {speakingGrade.score}/{speakingGrade.maxScore}
              </p>
              <p className="mt-1 text-slate-700 dark:text-slate-300">{speakingGrade.feedbackTr}</p>
            </div>
          )}
        </div>
      )}

      {step === 'results' && finalResult && (
        <div className="view-enter space-y-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
            <div>
              <p
                className={`text-xs font-bold ${
                  finalResult.passed
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-rose-700 dark:text-rose-400'
                }`}
              >
                {finalResult.passed ? 'TEBRİKLER · SINAV GEÇİLDİ (+150 XP)' : 'BARAJ %60 ALTI (+60 XP)'}
              </p>
              <h2 className="font-display mt-1 text-2xl font-extrabold text-slate-900 dark:text-slate-100">
                Goethe {level} Sınav Karnesi
              </h2>
            </div>

            <div className="text-right">
              <p className="font-mono-tabular text-3xl font-extrabold text-slate-900 dark:text-slate-100">
                {finalResult.total} / 100
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Geçme Notu: 60</p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            {[
              ['Lesen', finalResult.lesenPts],
              ['Hören', finalResult.hoerenPts],
              ['Schreiben', finalResult.schreibenPts],
              ['Sprechen', finalResult.sprechenPts],
            ].map(([label, pts]) => (
              <div
                key={String(label)}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-center dark:border-slate-800 dark:bg-slate-800/40"
              >
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{label}</p>
                <p className="font-mono-tabular mt-1 text-xl font-extrabold text-slate-900 dark:text-slate-100">
                  {pts}/25
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-3 border-t border-slate-200 pt-4 dark:border-slate-800">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Lesen & Hören Cevap Anahtarı
            </h3>
            {[...pack.lesen, ...pack.hoeren].map((q) => {
              const userAns =
                lesenAnswers[q.id] !== undefined ? lesenAnswers[q.id] : hoerenAnswers[q.id];
              const ok = userAns === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className="flex items-start gap-2.5 rounded-lg border border-slate-200 p-3 text-xs dark:border-slate-800"
                >
                  {ok ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                  )}
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-slate-100">{q.question}</p>
                    <p className="mt-0.5 text-slate-600 dark:text-slate-400">
                      Doğru Cevap: <span className="font-bold">{q.options[q.correctIndex]}</span> —{' '}
                      {q.explanation}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleStartExam}
              className="tactile-btn inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Yeni Simülasyon Başlat</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
