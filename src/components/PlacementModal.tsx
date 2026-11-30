import { useState } from 'react';
import { CheckCircle2, Compass, X } from 'lucide-react';
import { PLACEMENT_QUESTIONS } from '../data/masteryAndExams';
import { playSfx } from '../utils/audio';
import { playTapSfx } from '../utils/soundFx';
import type { AppLevel } from './Header';

interface PlacementModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyPlacement: (level: AppLevel, unitId: string) => void;
}

export function PlacementModal({ isOpen, onClose, onApplyPlacement }: PlacementModalProps) {
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);

  if (!isOpen) return null;

  const current = PLACEMENT_QUESTIONS[idx];

  const computeResult = () => {
    let a1Ok = 0;
    let a2Ok = 0;
    let b1Ok = 0;
    for (const q of PLACEMENT_QUESTIONS) {
      if (answers[q.id] === q.correctIndex) {
        if (q.tier === 'A1') a1Ok++;
        if (q.tier === 'A2') a2Ok++;
        if (q.tier === 'B1') b1Ok++;
      }
    }
    if (a1Ok >= 3 && a2Ok >= 3 && b1Ok >= 2) {
      return {
        level: 'B1' as AppLevel,
        unitId: 'b1-01',
        title: 'B1 Orta Seviye Hazırsınız',
        summary: `A1 (${a1Ok}/4), A2 (${a2Ok}/4) ve B1 (${b1Ok}/4) performansı ile doğrudan B1 modülünden başlayabilirsiniz.`,
      };
    }
    if (a1Ok >= 3 && a2Ok >= 2) {
      return {
        level: 'A2' as AppLevel,
        unitId: 'a2-01',
        title: 'A2 Orta-Başlangıç Seviyesi',
        summary: `A1 temeliniz sağlam (${a1Ok}/4). A2 yan cümleler ve zamanlar ile devam etmeniz en verimli rota olacaktır.`,
      };
    }
    return {
      level: 'A1' as AppLevel,
      unitId: a1Ok >= 2 ? '09' : '01',
      title: 'A1 Temel Seviye',
      summary:
        a1Ok >= 2
          ? 'Temel kelimeleri biliyorsunuz; 9. ünite (Artikeller ve Akkusativ) ile sağlam bir geçiş yapabilirsiniz.'
          : 'Sıfırdan A1 (1. Ünite) ile temel artikelleri ve fiil çekimlerini oturtarak ilerlemeniz en doğrusu.',
    };
  };

  const handleSelect = (optIdx: number) => {
    playTapSfx();
    const isOk = optIdx === current.correctIndex;
    playSfx(isOk);
    const nextAnswers = { ...answers, [current.id]: optIdx };
    setAnswers(nextAnswers);

    if (idx + 1 >= PLACEMENT_QUESTIONS.length) {
      setFinished(true);
    } else {
      setIdx((i) => i + 1);
    }
  };

  const handleReset = () => {
    setIdx(0);
    setAnswers({});
    setFinished(false);
  };

  const res = finished ? computeResult() : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="5 Dakikalık Akıllı Seviye Tespit Sınavı"
    >
      <div className="view-enter w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <Compass className="h-5 w-5 text-sky-600 dark:text-sky-400" />
            <div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                5 Dakikalık Akıllı Seviye Tespiti
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                12 kısa soru ile ideal A1 / A2 / B1 başlangıç noktanızı belirleyin
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
          {!finished ? (
            <div className="space-y-5">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-sky-700 dark:text-sky-400">
                  Kademe: {current.tier}
                </span>
                <span className="font-mono-tabular">
                  Soru {idx + 1} / {PLACEMENT_QUESTIONS.length}
                </span>
              </div>

              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className="h-full bg-sky-600 transition-all duration-200 dark:bg-sky-400"
                  style={{ width: `${Math.round(((idx + 1) / PLACEMENT_QUESTIONS.length) * 100)}%` }}
                />
              </div>

              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                {current.prompt}
              </h3>

              <div className="grid gap-2.5">
                {current.options.map((opt, optIdx) => (
                  <button
                    key={optIdx}
                    type="button"
                    onClick={() => handleSelect(optIdx)}
                    className="tactile-tile rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left text-sm font-semibold text-slate-800 hover:border-sky-500 hover:bg-sky-50/50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            res && (
              <div className="space-y-5 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-sky-700 dark:text-sky-400">
                    Önerilen Başlangıç Seviyesi: {res.level}
                  </p>
                  <h3 className="font-display mt-1 text-xl font-extrabold text-slate-900 dark:text-slate-100">
                    {res.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{res.summary}</p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                  >
                    Testi Tekrarla
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onApplyPlacement(res.level, res.unitId);
                      onClose();
                    }}
                    className="tactile-btn rounded-xl bg-sky-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
                  >
                    {res.level} Seviyesine Geç & Başla
                  </button>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}
