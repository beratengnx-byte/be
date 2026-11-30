import { useState } from 'react';
import { X } from 'lucide-react';

type FooterTopic = 'about' | 'guide' | 'privacy' | 'terms' | 'faq';

interface FooterProps {
  onResetLocalProgress: () => void;
}

const TOPIC_CONTENT: Record<
  FooterTopic,
  { title: string; paragraphs: string[] }
> = {
  about: {
    title: 'DeutschAkademie Hakkında',
    paragraphs: [
      'DeutschAkademie, Türkçe konuşan öğrenciler için sıfırdan A1, A2 ve B1 seviyesine kadar eksiksiz Almanca öğrenme ve Goethe-Zertifikat sınav hazırlık platformudur.',
      'Platformumuz; BeGi BeGi video ders serilerini yapılandırılmış ünitelerle eşleştirir, Türkler için özel artikel ve gramer püf noktalarını sunar ve Hochdeutsch ses teknolojisiyle gerçek konuşma pratiği sağlar.',
    ],
  },
  guide: {
    title: 'Goethe-Zertifikat A1 / A2 / B1 Sınav Rehberi',
    paragraphs: [
      'Goethe-Zertifikat A1, A2 ve B1 sınavları dört temel modülden oluşur: Lesen (Okuma), Hören (Dinleme), Schreiben (Yazma) ve Sprechen (Konuşma). Her modülden geçer puan için en az %60 başarı hedeflenir.',
      'DeutschAkademie içerisindeki Alıştırma & Sınav bölümünde süreli tam simülasyonlara katılabilir, yazdığınız metinleri resmi Goethe rubriğine göre satır içi düzeltmelerle puanlatabilirsiniz.',
    ],
  },
  privacy: {
    title: 'Gizlilik Politikası',
    paragraphs: [
      'DeutschAkademie yerel-öncelikli (local-first) çalışır. İlerlemeniz, kelime tekrar kartlarınız (SRS) ve hata kutunuz varsayılan olarak tarayıcınızda saklanır.',
      'İsteğe bağlı Google ile Giriş yaptığınızda ilerleme verileriniz yalnızca size ait güvenli bulut profilinizde şifreli bağlantı üzerinden senkronize edilir ve üçüncü taraflarla paylaşılmaz. Ses ve görsel analiz istekleri yalnızca anlık değerlendirme için işlenir.',
    ],
  },
  terms: {
    title: 'Kullanım Şartları',
    paragraphs: [
      'DeutschAkademie eğitim amaçlı sunulan etkileşimli bir Almanca öğrenme platformudur. Video ders bağlantıları BeGi BeGi YouTube kanalının herkese açık eğitim oynatma listelerinden gömülü oynatıcı ile sunulur.',
      'Platformdaki yapay zekâ değerlendirmeleri ve sınav simülasyonları hazırlık desteği sağlar; resmi sertifikasyon sınavları yetkili Goethe-Institut merkezlerinde gerçekleştirilir.',
    ],
  },
  faq: {
    title: 'Sık Sorulan Sorular (SSS)',
    paragraphs: [
      'Sıfırdan günde ne kadar çalışmalıyım? Günde 20–30 dakika (1 ünite + SRS kelime tekrarı + 5 dakika sesli konuşma) ile 3–4 ayda A1–A2 temeli, 6–8 ayda B1 seviyesine ulaşabilirsiniz.',
      'Verilerim kaybolur mu? Google hesabınızla giriş yaptığınızda tüm XP, seri, tamamlanan üniteler, SRS kartları ve sınav geçmişiniz cihazlar arasında otomatik eşitlenir.',
    ],
  },
};

export function Footer({ onResetLocalProgress }: FooterProps) {
  const [activeTopic, setActiveTopic] = useState<FooterTopic | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <>
      <footer className="border-t border-slate-200 bg-white py-8 text-xs text-slate-500 print:hidden dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <p className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
              DeutschAkademie
            </p>
            <p className="mt-0.5">
              Sıfırdan A1, A2 ve B1 Almanca · Günlük Yaşam, İş Almancası & Goethe Sınav Platformu
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {(
              [
                ['about', 'Hakkımızda'],
                ['guide', 'Goethe Sınav Rehberi'],
                ['faq', 'SSS'],
                ['privacy', 'Gizlilik'],
                ['terms', 'Kullanım Şartları'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTopic(id)}
                className="font-medium text-slate-600 transition-colors hover:text-sky-700 dark:text-slate-400 dark:hover:text-sky-400"
              >
                {label}
              </button>
            ))}

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="text-slate-400 underline-offset-2 hover:text-rose-600 hover:underline dark:hover:text-rose-400"
              >
                Yerel İlerlemeyi Sıfırla
              </button>
            ) : (
              <span className="inline-flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onResetLocalProgress();
                    setConfirmReset(false);
                  }}
                  className="font-semibold text-rose-600 hover:underline dark:text-rose-400"
                >
                  Eminim, Sıfırla
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                >
                  Vazgeç
                </button>
              </span>
            )}
          </div>
        </div>
      </footer>

      {activeTopic && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveTopic(null)}
        >
          <div
            className="view-enter w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                {TOPIC_CONTENT[activeTopic].title}
              </h2>
              <button
                type="button"
                onClick={() => setActiveTopic(null)}
                aria-label="Kapat"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {TOPIC_CONTENT[activeTopic].paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
