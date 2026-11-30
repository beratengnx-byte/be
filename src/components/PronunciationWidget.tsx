import { useEffect, useRef, useState } from 'react';
import { Loader2, Mic, Square, Volume2 } from 'lucide-react';
import { speakGerman, startMicRecorder } from '../utils/audio';
import { playTapSfx } from '../utils/soundFx';

interface PronunciationResult {
  score: number;
  accuracyLabel: string;
  heardText: string;
  turkishSummary: string;
  phonemeTips: string[];
}

interface PronunciationWidgetProps {
  targetText: string;
  level: 'A1' | 'A2' | 'B1';
  speechRate: number;
  compact?: boolean;
  onPracticed?: (score: number) => void;
}

export function PronunciationWidget({
  targetText,
  level,
  speechRate,
  compact = false,
  onPracticed,
}: PronunciationWidgetProps) {
  const [recording, setRecording] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [audioLevel, setAudioLevel] = useState(0);
  const [result, setResult] = useState<PronunciationResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const recorderRef = useRef<{ stop: () => Promise<{ audioBase64: string; mimeType: string }>; cancel: () => void } | null>(null);

  useEffect(() => {
    setResult(null);
    setError(null);
  }, [targetText]);

  useEffect(() => {
    return () => {
      recorderRef.current?.cancel();
    };
  }, []);

  const handleToggleRecord = async () => {
    playTapSfx();
    if (recording && recorderRef.current) {
      setRecording(false);
      setAudioLevel(0);
      setAnalyzing(true);
      setError(null);
      try {
        const clip = await recorderRef.current.stop();
        recorderRef.current = null;

        const res = await fetch('/api/pronounce', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            targetText,
            level,
            audioBase64: clip.audioBase64,
            mimeType: clip.mimeType,
          }),
        });
        const data = (await res.json()) as PronunciationResult & { error?: string };
        if (!res.ok || typeof data.score !== 'number') {
          throw new Error(data.error || 'Telaffuz değerlendirmesi alınamadı.');
        }
        setResult(data);
        onPracticed?.(data.score);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Ses analizi başarısız oldu.');
      } finally {
        setAnalyzing(false);
      }
      return;
    }

    setError(null);
    setResult(null);
    try {
      const rec = await startMicRecorder((lvl) => setAudioLevel(lvl));
      recorderRef.current = rec;
      setRecording(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Mikrofon izni verilmedi veya cihazda mikrofon yok.'
      );
    }
  };

  const bars = [0.45, 0.75, 1.0, 0.85, 0.6, 0.9, 0.5];

  return (
    <div
      className={`rounded-xl border border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-800/40 ${
        compact ? 'p-3.5' : 'p-4 sm:p-5'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            Mikrofonla Telaffuz Testi
          </p>
          {!compact && (
            <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
              Hedef: “{targetText}”
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => speakGerman(targetText, speechRate)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <Volume2 className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
            <span>Örnek</span>
          </button>

          <button
            type="button"
            disabled={analyzing}
            onClick={handleToggleRecord}
            className={`tactile-btn inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-white transition-colors disabled:opacity-50 ${
              recording
                ? 'bg-rose-600 hover:bg-rose-700'
                : 'bg-sky-600 hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400'
            }`}
          >
            {analyzing ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>Analiz ediliyor...</span>
              </>
            ) : recording ? (
              <>
                <Square className="h-3.5 w-3.5" />
                <span>Durdur & Ölç</span>
              </>
            ) : (
              <>
                <Mic className="h-3.5 w-3.5" />
                <span>Oku & Ölç</span>
              </>
            )}
          </button>
        </div>
      </div>

      {recording && (
        <div className="mt-3 flex items-center justify-between gap-3 rounded-lg border border-rose-200 bg-rose-50/70 px-3 py-2 dark:border-rose-900/60 dark:bg-rose-950/30">
          <span className="text-xs font-medium text-rose-800 dark:text-rose-200">
            Dinleniyor — Almanca metni net şekilde okuyun...
          </span>
          <div className="flex h-5 items-end gap-1" aria-hidden="true">
            {bars.map((mult, idx) => {
              const hPct = Math.max(20, Math.min(100, Math.round(20 + audioLevel * 80 * mult)));
              return (
                <span
                  key={idx}
                  className="w-1 rounded-full bg-rose-600 transition-[height] duration-75 dark:bg-rose-400"
                  style={{ height: `${hPct}%` }}
                />
              );
            })}
          </div>
        </div>
      )}

      {error && (
        <p className="mt-2.5 text-xs font-medium text-rose-700 dark:text-rose-300">{error}</p>
      )}

      {result && (
        <div className="view-enter mt-3 space-y-2 rounded-lg border border-slate-200 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className={`font-mono-tabular text-lg font-extrabold ${
                  result.score >= 80
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : result.score >= 55
                      ? 'text-amber-600 dark:text-amber-400'
                      : 'text-rose-600 dark:text-rose-400'
                }`}
              >
                {result.score}/100
              </span>
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                · {result.accuracyLabel}
              </span>
            </div>
            {result.heardText && (
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Duyulan: “{result.heardText}”
              </span>
            )}
          </div>
          <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {result.turkishSummary}
          </p>
          {Array.isArray(result.phonemeTips) && result.phonemeTips.length > 0 && (
            <ul className="space-y-1 border-t border-slate-100 pt-2 text-[11px] text-slate-600 dark:border-slate-800 dark:text-slate-400">
              {result.phonemeTips.map((tip, i) => (
                <li key={i}>• {tip}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
