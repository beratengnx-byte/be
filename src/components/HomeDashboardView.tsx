import {
  Award,
  BookOpen,
  Camera,
  CheckCircle2,
  Compass,
  Flame,
  GraduationCap,
  Layers,
  Mic,
  Play,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react';
import { CURRICULUM_UNITS } from '../data/curriculum';
import { A2_CURRICULUM_UNITS } from '../data/curriculumA2';
import { B1_CURRICULUM_UNITS } from '../data/curriculumB1';
import { BADGE_DEFINITIONS } from '../utils/srs';
import { playTapSfx } from '../utils/soundFx';
import type { AppLevel, AppTab } from './Header';

interface HomeDashboardViewProps {
  level: AppLevel;
  onSelectLevel: (lvl: AppLevel) => void;
  xp: number;
  todayXp: number;
  dailyGoalXp: number;
  onChangeDailyGoalXp: (goal: number) => void;
  streakCount: number;
  placementLevel?: AppLevel;
  completedUnitsA1: string[];
  completedUnitsA2: string[];
  completedUnitsB1: string[];
  dueSrsCount: number;
  mistakesCount: number;
  badges: string[];
  onNavigateTab: (tab: AppTab) => void;
  onJumpToUnit: (lvl: AppLevel, unitId: string) => void;
  onOpenPlacement: () => void;
  onOpenCertificate: () => void;
  onOpenLookup: () => void;
  onStartExam: () => void;
}

export function HomeDashboardView({
  level,
  onSelectLevel,
  xp,
  todayXp,
  dailyGoalXp,
  onChangeDailyGoalXp,
  streakCount,
  placementLevel,
  completedUnitsA1,
  completedUnitsA2,
  completedUnitsB1,
  dueSrsCount,
  mistakesCount,
  badges,
  onNavigateTab,
  onJumpToUnit,
  onOpenPlacement,
  onOpenCertificate,
  onOpenLookup,
  onStartExam,
}: HomeDashboardViewProps) {
  const units =
    level === 'A1'
      ? CURRICULUM_UNITS
      : level === 'A2'
        ? A2_CURRICULUM_UNITS
        : B1_CURRICULUM_UNITS;

  const completedInLevel =
    level === 'A1'
      ? completedUnitsA1
      : level === 'A2'
        ? completedUnitsA2
        : completedUnitsB1;

  const nextUnit = units.find((u) => !completedInLevel.includes(u.id)) || units[0];
  const dailyPct = Math.min(100, Math.round((todayXp / Math.max(10, dailyGoalXp)) * 100));

  const levelSummaries: {
    lvl: AppLevel;
    title: string;
    done: number;
    total: number;
  }[] = [
    { lvl: 'A1', title: 'Sıfırdan A1 Temel', done: completedUnitsA1.length, total: 18 },
    { lvl: 'A2', title: 'A2 Orta-Başlangıç', done: completedUnitsA2.length, total: 18 },
    { lvl: 'B1', title: 'B1 İş, Yaşam & Goethe', done: completedUnitsB1.length, total: 18 },
  ];

  const getBadgeTone = (accent: string, unlocked: boolean) => {
    if (!unlocked) {
      return 'border-slate-200 bg-slate-50/60 opacity-55 dark:border-slate-800 dark:bg-slate-900/40';
    }
    switch (accent) {
      case 'emerald':
        return 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/35';
      case 'amber':
        return 'border-amber-300 bg-amber-50/70 dark:border-amber-800 dark:bg-amber-950/35';
      case 'rose':
        return 'border-rose-300 bg-rose-50/70 dark:border-rose-800 dark:bg-rose-950/35';
      case 'violet':
        return 'border-violet-300 bg-violet-50/70 dark:border-violet-800 dark:bg-violet-950/35';
      default:
        return 'border-sky-300 bg-sky-50/70 dark:border-sky-800 dark:bg-sky-950/35';
    }
  };

  return (
    <section className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-[1.45fr_1fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-sky-700 dark:text-sky-400">
            <span>DeutschAkademie · Sıfırdan A1–B1 Almanca Üssü</span>
            {placementLevel && (
              <span className="font-mono-tabular">Tespit Seviyesi: {placementLevel}</span>
            )}
          </div>

          <h1 className="font-display mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
            Sıfırdan B1’e Adım Adım, Sınav & Gerçek Yaşam Odaklı
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Aktif kurunuz <strong className="text-slate-900 dark:text-slate-100">{level}</strong>.
            Sıradaki ünitenizden devam edin, aralıklı tekrar (SRS) ile kelimeleri kalıcı hale
            getirin veya süreli Goethe sınav simülasyonuna girin.
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => {
                playTapSfx();
                onJumpToUnit(level, nextUnit.id);
              }}
              className="tactile-btn inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-bold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
            >
              <Play className="h-4 w-4" />
              <span>
                Devam Et: {level} Ünite {nextUnit.num}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                playTapSfx();
                onOpenPlacement();
              }}
              className="tactile-btn inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-bold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Compass className="h-4 w-4 text-sky-600 dark:text-sky-400" />
              <span>5 Dk Seviye Tespiti</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playTapSfx();
                onStartExam();
              }}
              className="tactile-btn inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs font-bold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <GraduationCap className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span>Goethe {level} Sınavı</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Günlük Seri & XP Hedefi
              </p>
              <div className="mt-1 flex items-center gap-2">
                <Flame className="h-5 w-5 text-amber-500" />
                <span className="font-display font-mono-tabular text-2xl font-extrabold text-slate-900 dark:text-slate-100">
                  {streakCount} Gün Seri
                </span>
              </div>
            </div>

            <div className="text-right">
              <p className="text-xs text-slate-500 dark:text-slate-400">Toplam Puan</p>
              <p className="font-mono-tabular text-lg font-extrabold text-sky-700 dark:text-sky-400">
                {xp} XP
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-600 dark:text-slate-400">
                Bugün Kazanılan
              </span>
              <span className="font-mono-tabular font-bold text-slate-900 dark:text-slate-100">
                {todayXp} / {dailyGoalXp} XP (%{dailyPct})
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className={`h-full transition-all duration-300 ${
                  dailyPct >= 100
                    ? 'bg-emerald-500'
                    : 'bg-sky-600 dark:bg-sky-400'
                }`}
                style={{ width: `${dailyPct}%` }}
              />
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-[11px] text-slate-500 dark:text-slate-400">Günlük Hedef:</span>
              <div className="flex items-center gap-1">
                {[30, 50, 80, 120].map((goal) => (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => {
                      playTapSfx();
                      onChangeDailyGoalXp(goal);
                    }}
                    className={`rounded-md px-2 py-1 font-mono-tabular text-[11px] font-bold transition-colors ${
                      dailyGoalXp === goal
                        ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950'
                        : 'bg-slate-100 text-slate-600 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {goal}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 border-t border-slate-200 pt-3 dark:border-slate-800">
            <button
              type="button"
              onClick={() => {
                playTapSfx();
                onNavigateTab('vocabulary');
              }}
              className="tactile-tile rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-left dark:border-slate-800 dark:bg-slate-800/40"
            >
              <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                Bugünkü SRS Tekrarı
              </p>
              <p className="font-mono-tabular mt-0.5 text-lg font-extrabold text-slate-900 dark:text-slate-100">
                {dueSrsCount} Kart
              </p>
            </button>

            <button
              type="button"
              onClick={() => {
                playTapSfx();
                onNavigateTab('practice');
              }}
              className="tactile-tile rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-left dark:border-slate-800 dark:bg-slate-800/40"
            >
              <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                Hata Kutum
              </p>
              <p className="font-mono-tabular mt-0.5 text-lg font-extrabold text-slate-900 dark:text-slate-100">
                {mistakesCount} Soru
              </p>
            </button>
          </div>
        </div>
      </div>

      {/* Quick Mastery & Real-World Tools */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <button
          type="button"
          onClick={() => {
            playTapSfx();
            onNavigateTab('dialogues');
          }}
          className="tactile-tile flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left dark:border-slate-800 dark:bg-slate-900"
        >
          <Mic className="mt-0.5 h-5 w-5 shrink-0 text-sky-600 dark:text-sky-400" />
          <div>
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Canlı Sesli Partner
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Gerçek zamanlı Almanca diyalog & anlık ses dalgası
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            playTapSfx();
            onNavigateTab('dialogues');
          }}
          className="tactile-tile flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left dark:border-slate-800 dark:bg-slate-900"
        >
          <Camera className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
          <div>
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Mektup & Tabela Tarayıcı
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Fotoğraf yükle, Türkçe özet & resmi evrak analizi al
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            playTapSfx();
            onOpenLookup();
          }}
          className="tactile-tile flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left dark:border-slate-800 dark:bg-slate-900"
        >
          <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <div>
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Çekim & İsim Hali Sözlüğü
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              4 hal (Nom/Akk/Dat/Gen) ve fiil zaman çekimleri
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            playTapSfx();
            onNavigateTab('basics');
          }}
          className="tactile-tile flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left dark:border-slate-800 dark:bg-slate-900"
        >
          <Layers className="mt-0.5 h-5 w-5 shrink-0 text-violet-600 dark:text-violet-400" />
          <div>
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {level} Temeller & Partikeller
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Alfabe, sayılar, tarihler, vurgu ve doch/mal/halt
            </p>
          </div>
        </button>
      </div>

      {/* Stage-by-Stage Level Roadmap */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              A1 → A2 → B1 Seviye Yol Haritası ({level})
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              İstediğiniz seviyeyi seçin ve ünite kutucuğuna tıklayarak doğrudan derse geçin.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {levelSummaries.map((s) => {
              const active = level === s.lvl;
              return (
                <button
                  key={s.lvl}
                  type="button"
                  onClick={() => {
                    playTapSfx();
                    onSelectLevel(s.lvl);
                  }}
                  className={`tactile-tile rounded-xl border px-3 py-2 text-left ${
                    active
                      ? 'border-sky-600 bg-sky-50/80 dark:border-sky-500 dark:bg-sky-950/50'
                      : 'border-slate-200 bg-slate-50/60 hover:border-sky-300 dark:border-slate-800 dark:bg-slate-800/40'
                  }`}
                >
                  <p className="font-display text-xs font-extrabold text-slate-900 dark:text-slate-100">
                    {s.lvl}
                  </p>
                  <p className="font-mono-tabular text-[11px] text-slate-600 dark:text-slate-400">
                    {s.done}/{s.total} Ünite
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {units.map((u) => {
            const isDone = completedInLevel.includes(u.id);
            const isNext = nextUnit.id === u.id && !isDone;
            return (
              <button
                key={u.id}
                type="button"
                onClick={() => {
                  playTapSfx();
                  onJumpToUnit(level, u.id);
                }}
                className={`tactile-tile flex items-center justify-between gap-3 rounded-xl border p-3.5 text-left ${
                  isDone
                    ? 'border-emerald-300 bg-emerald-50/60 dark:border-emerald-800 dark:bg-emerald-950/30'
                    : isNext
                      ? 'border-sky-500 bg-sky-50/70 dark:border-sky-500 dark:bg-sky-950/40'
                      : 'border-slate-200 bg-slate-50/50 hover:border-sky-400 dark:border-slate-800 dark:bg-slate-800/30'
                }`}
              >
                <div className="min-w-0">
                  <p className="font-mono-tabular text-[11px] font-bold text-slate-500 dark:text-slate-400">
                    Ünite {u.num} {isNext ? '· Sıradaki' : ''}
                  </p>
                  <p className="truncate text-xs font-bold text-slate-900 dark:text-slate-100">
                    {u.title}
                  </p>
                </div>
                {isDone ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                ) : isNext ? (
                  <Target className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
                ) : (
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-slate-300 dark:text-slate-600" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Gamified Badges & Certificate */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <Trophy className="h-5 w-5 text-amber-500" />
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Başarı Rozetleri ({badges.length}/{BADGE_DEFINITIONS.length})
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Düzenli seri, SRS tekrarı, canlı konuşma, görsel tarama ve Goethe sınavlarıyla
                rozetlerin kilidini açın.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              playTapSfx();
              onOpenCertificate();
            }}
            className="tactile-btn inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2 text-xs font-bold text-amber-900 hover:bg-amber-100 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200"
          >
            <Award className="h-4 w-4" />
            <span>Başarı Sertifikamı Görüntüle</span>
          </button>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {BADGE_DEFINITIONS.map((b) => {
            const unlocked = badges.includes(b.id);
            return (
              <div
                key={b.id}
                className={`rounded-xl border p-4 transition-colors ${getBadgeTone(b.accent, unlocked)}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{b.title}</p>
                  {unlocked && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  )}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {b.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
