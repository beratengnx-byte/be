import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Circle,
  Play,
  Search,
} from 'lucide-react';
import { BEGI_VIDEOS, VideoCategory } from '../data/videos';
import { BEGI_A2_VIDEOS, VideoA2Category } from '../data/videosA2';
import { BEGI_B1_VIDEOS, VideoB1Category } from '../data/videosB1';
import { playTapSfx } from '../utils/soundFx';
import { AppLevel } from './Header';

interface VideosViewProps {
  level: AppLevel;
  watchedVideos: number[];
  onToggleWatchedVideo: (videoNo: number) => void;
  onJumpToUnit: (unitId: string) => void;
}

const A1_CATEGORIES: VideoCategory[] = [
  'Tümü',
  'Alfabe & Telaffuz',
  'Günlük İfadeler & Sayılar',
  'Fiiller & Zamanlar',
  'Artikeller, Zamirler & Haller',
  'Edatlar, Zarflar & Derecelendirme',
];

const A2_CATEGORIES: VideoA2Category[] = [
  'Tümü',
  'Giriş & Cümle Kurma',
  'Bağlaçlar & Yan Cümleler',
  'Zamanlar, Passiv & Konjunktiv',
  'Sıfatlar & Haller (Genitiv)',
  'Fiiller & Edatlar',
];

const B1_CATEGORIES: VideoB1Category[] = [
  'Tümü',
  'Giriş & Strateji',
  'Zamanlar & Konjunktiv II',
  'Bağlaçlar & İkili Yapılar',
  'Relativsätze & Partizip',
  'Passiv, Genitiv & İsim Çekimi',
];

export function VideosView({
  level,
  watchedVideos,
  onToggleWatchedVideo,
  onJumpToUnit,
}: VideosViewProps) {
  const videos =
    level === 'A1' ? BEGI_VIDEOS : level === 'A2' ? BEGI_A2_VIDEOS : BEGI_B1_VIDEOS;
  const categories: string[] =
    level === 'A1' ? A1_CATEGORIES : level === 'A2' ? A2_CATEGORIES : B1_CATEGORIES;

  const [category, setCategory] = useState<string>('Tümü');
  const [onlyUnwatched, setOnlyUnwatched] = useState(false);
  const [query, setQuery] = useState('');
  const [openVidNo, setOpenVidNo] = useState<number | null>(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return videos.filter((v) => {
      if (onlyUnwatched && watchedVideos.includes(v.no)) return false;
      if (category !== 'Tümü' && v.category !== category) return false;
      if (!q) return true;
      return `${v.no} ${v.title} ${v.category}`.toLowerCase().includes(q);
    });
  }, [videos, category, onlyUnwatched, query, watchedVideos]);

  const progressPercent = Math.round((watchedVideos.length / videos.length) * 100);
  const nextUnwatched = videos.find((v) => !watchedVideos.includes(v.no));

  const handleResumeNext = () => {
    if (!nextUnwatched) return;
    playTapSfx();
    setCategory('Tümü');
    setOnlyUnwatched(false);
    setQuery('');
    setOpenVidNo(nextUnwatched.no);
    window.setTimeout(() => {
      document.getElementById(`begi-lesson-${level}-${nextUnwatched.no}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }, 60);
  };

  return (
    <section className="view-enter space-y-6">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-2xl">
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
            BeGi BeGi {level} Video Dersleri ({videos.length}/{videos.length} Tam Seri)
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            1. dersten {videos.length}. derse kadar BeGi BeGi {level} serisinin doğrulanmış tüm
            dersleri. İzlediğiniz her ders +15 XP kazandırır ve ilgili {level} konu ünitesine
            doğrudan bağlanır.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          <div className="w-full space-y-1.5 sm:w-52">
            <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-400">
              <span>İzleme İlerlemesi</span>
              <span className="font-mono-tabular font-semibold text-slate-900 dark:text-slate-100">
                {watchedVideos.length}/{videos.length} (%{progressPercent})
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="h-full bg-sky-600 transition-all duration-300 dark:bg-sky-400"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {nextUnwatched && (
            <button
              type="button"
              onClick={handleResumeNext}
              className="tactile-btn inline-flex items-center justify-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
            >
              <Play className="h-3.5 w-3.5" />
              <span>Sıradaki: {nextUnwatched.no}. Ders</span>
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                playTapSfx();
                setCategory(cat);
              }}
              className={`tactile-tile rounded-lg border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap ${
                category === cat
                  ? 'border-sky-600 bg-sky-50 font-semibold text-sky-900 dark:border-sky-500 dark:bg-sky-950/60 dark:text-sky-200'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-sky-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              playTapSfx();
              setOnlyUnwatched((u) => !u);
            }}
            className={`rounded-lg border px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
              onlyUnwatched
                ? 'border-sky-600 bg-sky-50 text-sky-800 dark:border-sky-500 dark:bg-sky-950/50 dark:text-sky-300'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            İzlenmeyenler ({videos.length - watchedVideos.length})
          </button>

          <div className="relative flex-1 sm:w-56">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`BeGi BeGi ${level} dersi ara...`}
              className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Seçtiğiniz filtreye uygun video dersi bulunamadı.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('Tümü');
              setOnlyUnwatched(false);
              setQuery('');
            }}
            className="mt-3 text-xs font-semibold text-sky-600 hover:underline dark:text-sky-400"
          >
            Tüm {videos.length} dersi göster
          </button>
        </div>
      ) : (
        <div className="space-y-2.5">
          {filtered.map((v) => {
            const isOpen = openVidNo === v.no;
            const isWatched = watchedVideos.includes(v.no);
            const displayUnitNo = v.linkedUnitId.replace('a2-', '').replace('b1-', '');
            return (
              <div
                key={v.no}
                id={`begi-lesson-${level}-${v.no}`}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-5">
                  <button
                    type="button"
                    onClick={() => {
                      playTapSfx();
                      setOpenVidNo(isOpen ? null : v.no);
                    }}
                    className="flex flex-1 items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-sky-600"
                  >
                    <span className="font-mono-tabular text-xs font-bold text-sky-700 whitespace-nowrap dark:text-sky-400">
                      Ders {String(v.no).padStart(2, '0')}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {v.title}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{v.category}</p>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        playTapSfx();
                        onJumpToUnit(v.linkedUnitId);
                      }}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 whitespace-nowrap hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>Ünite {displayUnitNo}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        playTapSfx();
                        onToggleWatchedVideo(v.no);
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                        isWatched
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {isWatched ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Circle className="h-3.5 w-3.5 text-slate-400" />
                      )}
                      <span>{isWatched ? 'İzlendi' : 'İzlemedim'}</span>
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div className="border-t border-slate-200 bg-slate-950 p-4 dark:border-slate-800">
                    <div className="aspect-video w-full overflow-hidden rounded-lg">
                      <iframe
                        src={`https://www.youtube.com/embed/${v.vid}`}
                        title={`${v.no}. Ders - ${v.title}`}
                        allowFullScreen
                        className="h-full w-full border-0"
                      />
                    </div>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
                      <span>
                        {v.no}. Ders · {v.category}
                      </span>
                      <a
                        href={`https://www.youtube.com/watch?v=${v.vid}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-sky-400 hover:underline"
                      >
                        <span>YouTube’da Aç</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
