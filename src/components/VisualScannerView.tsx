import { useState } from 'react';
import { Camera, CheckCircle2, FileText, Loader2, Upload, Volume2 } from 'lucide-react';
import { speakGerman } from '../utils/audio';
import { playTapSfx } from '../utils/soundFx';
import type { AppLevel } from './Header';

interface ScanResult {
  detectedType: string;
  germanText: string;
  turkishSummary: string;
  actionItems: string[];
  keyTerms: { term: string; meaning: string; articleTip?: string }[];
  audioReadText: string;
}

interface VisualScannerViewProps {
  level: AppLevel;
  speechRate: number;
  onGainXp: (amount: number) => void;
  onUnlockVisualBadge: () => void;
}

async function resizeImageToBase64(file: File): Promise<{ base64: string; mimeType: string; preview: string }> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Dosya okunamadı.'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('Görsel yüklenemedi.'));
    el.src = dataUrl;
  });

  const maxDim = 1280;
  let { width, height } = img;
  if (width > maxDim || height > maxDim) {
    const scale = maxDim / Math.max(width, height);
    width = Math.round(width * scale);
    height = Math.round(height * scale);
  }

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Görsel işleme başarısız.');
  ctx.drawImage(img, 0, 0, width, height);

  const outUrl = canvas.toDataURL('image/jpeg', 0.85);
  const base64 = outUrl.split(',')[1] || '';
  return { base64, mimeType: 'image/jpeg', preview: outUrl };
}

export function VisualScannerView({
  level,
  speechRate,
  onGainXp,
  onUnlockVisualBadge,
}: VisualScannerViewProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ScanResult | null>(null);

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    playTapSfx();
    setError(null);
    setResult(null);
    setLoading(true);
    try {
      const prepared = await resizeImageToBase64(file);
      setPreviewUrl(prepared.preview);

      const res = await fetch('/api/scan-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: prepared.base64,
          mimeType: prepared.mimeType,
          level,
        }),
      });
      const data = (await res.json()) as ScanResult & { error?: string };
      if (!res.ok || !data.turkishSummary) {
        throw new Error(data.error || 'Görsel çözümlenemedi.');
      }
      setResult(data);
      onUnlockVisualBadge();
      onGainXp(20);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Görsel işleme sırasında hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              Almanca Mektup, Form & Tabela Görsel Tarayıcı
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Belediye mektubu (Behördenbrief), kira/fatura kağıdı, eczane prospektüsü veya sokak
              tabelası fotoğrafı yükleyin; yapay zeka Almanca metni çıkarıp Türkçe özetlesin ve
              seslendirsin (+20 XP).
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1.3fr]">
          <div className="space-y-4">
            <label className="tactile-tile flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 p-6 text-center hover:border-sky-500 dark:border-slate-700 dark:bg-slate-800/40">
              <Camera className="h-8 w-8 text-sky-600 dark:text-sky-400" />
              <p className="mt-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                Fotoğraf Seç veya Çek
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                JPG, PNG veya WebP — resmi belge, tabela veya menü
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white dark:bg-sky-500 dark:text-slate-950">
                <Upload className="h-3.5 w-3.5" />
                <span>Görsel Yükle</span>
              </span>
              <input
                type="file"
                accept="image/*"
                capture="environment"
                className="sr-only"
                onChange={(e) => void handleFile(e.target.files?.[0])}
              />
            </label>

            {previewUrl && (
              <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                <img
                  src={previewUrl}
                  alt="Yüklenen Almanca belge önizlemesi"
                  className="max-h-64 w-full bg-slate-950 object-contain"
                />
              </div>
            )}
          </div>

          <div className="space-y-4">
            {loading && (
              <div className="flex items-center gap-3 rounded-xl border border-sky-200 bg-sky-50 p-5 text-sm font-medium text-sky-900 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-200">
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>Görseldeki Almanca metin okunuyor ve Türkçe analiz hazırlanıyor...</span>
              </div>
            )}

            {error && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs font-medium text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200">
                {error}
              </div>
            )}

            {!loading && !result && !error && (
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 text-center dark:border-slate-800 dark:bg-slate-800/40">
                <FileText className="mx-auto h-7 w-7 text-slate-400" />
                <p className="mt-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Henüz görsel taranmadı
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Sol taraftan bir belge veya tabela fotoğrafı yüklediğinizde Almanca transkript,
                  Türkçe özet ve yapmanız gereken adımlar burada listelenir.
                </p>
              </div>
            )}

            {result && (
              <div className="view-enter space-y-4">
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/50">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-sky-700 dark:text-sky-400">
                      Belge Türü: {result.detectedType}
                    </span>
                    {(result.audioReadText || result.germanText) && (
                      <button
                        type="button"
                        onClick={() =>
                          speakGerman(result.audioReadText || result.germanText, speechRate)
                        }
                        className="tactile-btn inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        <span>Metni Almanca Dinle</span>
                      </button>
                    )}
                  </div>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                    {result.turkishSummary}
                  </p>
                </div>

                {Array.isArray(result.actionItems) && result.actionItems.length > 0 && (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 dark:border-emerald-800/70 dark:bg-emerald-950/30">
                    <p className="text-xs font-bold text-emerald-900 dark:text-emerald-200">
                      Yapmanız Gerekenler / Önemli Noktalar
                    </p>
                    <ul className="mt-2 space-y-1.5 text-xs text-emerald-950 dark:text-emerald-100">
                      {result.actionItems.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {result.germanText && (
                  <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Çıkarılan Almanca Metin
                    </p>
                    <p className="mt-1.5 whitespace-pre-wrap text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                      {result.germanText}
                    </p>
                  </div>
                )}

                {Array.isArray(result.keyTerms) && result.keyTerms.length > 0 && (
                  <div>
                    <p className="mb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Belgedeki Kritik Terimler
                    </p>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {result.keyTerms.map((termObj, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => speakGerman(termObj.term, speechRate)}
                          className="tactile-tile flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-left dark:border-slate-800 dark:bg-slate-900"
                        >
                          <div>
                            <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                              {termObj.term}
                            </p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">
                              {termObj.meaning}
                            </p>
                            {termObj.articleTip && (
                              <p className="mt-0.5 text-[10px] text-amber-700 dark:text-amber-300">
                                {termObj.articleTip}
                              </p>
                            )}
                          </div>
                          <Volume2 className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
