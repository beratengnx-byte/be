import { Award, Printer, X } from 'lucide-react';
import type { ExamAttemptRecord } from '../utils/firebase';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  learnerName: string;
  onChangeLearnerName: (name: string) => void;
  xp: number;
  streakCount: number;
  completedA1Count: number;
  completedA2Count: number;
  completedB1Count: number;
  examHistory: ExamAttemptRecord[];
}

export function CertificateModal({
  isOpen,
  onClose,
  learnerName,
  onChangeLearnerName,
  xp,
  streakCount,
  completedA1Count,
  completedA2Count,
  completedB1Count,
  examHistory,
}: CertificateModalProps) {
  if (!isOpen) return null;

  const passedB1 = examHistory.some((e) => e.level === 'B1' && e.passed);
  const passedA2 = examHistory.some((e) => e.level === 'A2' && e.passed);
  const highestLevel =
    completedB1Count >= 12 || passedB1
      ? 'B1 Orta Seviye Tamamlama'
      : completedA2Count >= 12 || passedA2
        ? 'A2 Orta-Başlangıç Tamamlama'
        : 'A1–B1 Gelişim & Başarı Belgesi';

  const today = new Date().toLocaleDateString('tr-TR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs print:static print:bg-white print:p-0"
      role="dialog"
      aria-modal="true"
      aria-label="DeutschAkademie Başarı Sertifikası"
      onClick={onClose}
    >
      <div
        className="view-enter w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl print:max-w-none print:border-0 print:shadow-none dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 print:hidden dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-amber-500" />
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Kişisel DeutschAkademie Başarı Sertifikası
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="tactile-btn inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Yazdır / PDF Kaydet</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Kapat"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="space-y-5 p-6 sm:p-8">
          <div className="print:hidden">
            <label
              htmlFor="cert-name-input"
              className="block text-xs font-semibold text-slate-600 dark:text-slate-400"
            >
              Sertifikada Görünecek Ad Soyad
            </label>
            <input
              id="cert-name-input"
              type="text"
              maxLength={60}
              value={learnerName}
              onChange={(e) => onChangeLearnerName(e.target.value)}
              placeholder="Adınız Soyadınız"
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>

          <div className="rounded-2xl border-4 border-double border-slate-300 bg-slate-50/70 p-6 text-center sm:p-10 dark:border-slate-700 dark:bg-slate-950">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-sky-700 dark:text-sky-400">
              DeutschAkademie · Zertifikat
            </p>
            <h3 className="font-display mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-slate-100">
              {highestLevel}
            </h3>
            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
              Bu başarı belgesi aşağıdaki öğreniciye takdim edilmiştir:
            </p>
            <p className="font-display mt-2 text-2xl font-extrabold text-slate-900 underline decoration-sky-500/60 decoration-2 underline-offset-8 dark:text-slate-100">
              {learnerName.trim() || 'Değerli DeutschAkademie Öğrencisi'}
            </p>

            <p className="mx-auto mt-5 max-w-md text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              DeutschAkademie Sıfırdan A1, A2 ve B1 Almanca müfredatı, Goethe sınav simülasyonları
              ve günlük yaşam modüllerinde gösterdiği istikrarlı çalışma ve yüksek başarı nedeniyle
              verilmiştir.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Toplam XP</p>
                <p className="font-mono-tabular mt-0.5 text-base font-extrabold text-slate-900 dark:text-slate-100">
                  {xp}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-[11px] text-slate-500 dark:text-slate-400">A1 Üniteleri</p>
                <p className="font-mono-tabular mt-0.5 text-base font-extrabold text-slate-900 dark:text-slate-100">
                  {completedA1Count}/18
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-[11px] text-slate-500 dark:text-slate-400">A2 Üniteleri</p>
                <p className="font-mono-tabular mt-0.5 text-base font-extrabold text-slate-900 dark:text-slate-100">
                  {completedA2Count}/18
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-[11px] text-slate-500 dark:text-slate-400">B1 Üniteleri</p>
                <p className="font-mono-tabular mt-0.5 text-base font-extrabold text-slate-900 dark:text-slate-100">
                  {completedB1Count}/18
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4 text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
              <span>Tarih: {today}</span>
              <span>Aktif Seri: {streakCount} Gün</span>
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                DeutschAkademie Akademik Kurulu
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
