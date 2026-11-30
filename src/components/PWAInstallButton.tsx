import { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        title="Android ve iOS cihazına uygulama olarak yükle"
        className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
          isInstallable
            ? 'bg-sky-600 text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400'
            : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
        }`}
      >
        {isInstallable ? (
          <Download className="h-3.5 w-3.5" />
        ) : (
          <Smartphone className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
        )}
        <span>{isIOS ? 'iOS Uygulaması' : isInstallable ? 'Uygulamayı Yükle' : 'Mobil Uygulama'}</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Android ve iOS Uygulama Kurulumu"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-950">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Android & iOS Uygulaması Olarak Yükle
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  DeutschMaster.be cihazınıza uygulama gibi kurulur ve çevrimdışı çalışır.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Kapat"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="font-bold text-slate-900 dark:text-slate-100">
                  iPhone / iPad (iOS Safari)
                </p>
                <ol className="mt-2 list-decimal space-y-1 pl-4">
                  <li>
                    Siteyi <strong>Safari</strong> tarayıcısında açın.
                  </li>
                  <li>
                    Alt veya üst çubuktaki <strong>Paylaş</strong> simgesine dokunun.
                  </li>
                  <li>
                    Aşağı kaydırıp <strong>Ana Ekrana Ekle</strong> (Add to Home Screen) seçeneğine
                    dokunun.
                  </li>
                </ol>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="font-bold text-slate-900 dark:text-slate-100">
                  Android (Google Chrome / Edge)
                </p>
                <ol className="mt-2 list-decimal space-y-1 pl-4">
                  <li>
                    Siteyi <strong>Chrome</strong> tarayıcısında açın.
                  </li>
                  <li>
                    Sağ üstteki üç nokta menüsüne (⋮) dokunun.
                  </li>
                  <li>
                    <strong>Uygulamayı yükle</strong> veya <strong>Ana ekrana ekle</strong>{' '}
                    seçeneğini onaylayın.
                  </li>
                </ol>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-5 w-full rounded-lg bg-slate-900 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
            >
              Anladım
            </button>
          </div>
        </div>
      )}
    </>
  );
}
