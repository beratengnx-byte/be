import {
  Award,
  BookOpen,
  Camera,
  CheckCircle2,
  ChevronRight,
  Compass,
  Flame,
  GraduationCap,
  Layers,
  Mic,
  Play,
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

function GoalRing({ pct, done }: { pct: number; done: boolean }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
      <circle
        cx="60"
        cy="60"
        r={r}
        fill="none"
        strokeWidth="10"
        className="stroke-slate-200 dark:stroke-slate-800"
      />
      <circle
        cx="60"
        cy="60"
        r={r}
        fill="none"
        strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c - (c * pct) / 100}
        className={`transition-[stroke-dashoffset] duration-700 ${
          done ? 'stroke-gold-400' : 'stroke-sky-600 dark:stroke-sky-400'
        }`}
      />
    </svg>
  );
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
  const allDone = units.length > 0 && units.every((u) => completedInLevel.includes(u.id));
  const levelPct = Math.min(
    100,
    Math.round((completedInLevel.length / Math.max(1, units.length)) * 100)
  );
  const dailyPct = Math.min(100, Math.round((todayXp / Math.max(10, dailyGoalXp)) * 100));
  const goalReached = dailyPct >= 100;

  const levelSummaries: { lvl: AppLevel; done: number; total: number }[] = [
    { lvl: 'A1', done: completedUnitsA1.length, total: CURRICULUM_UNITS.length },
    { lvl: 'A2', done: completedUnitsA2.length, total: A2_CURRICULUM_UNITS.length },
    { lvl: 'B1', done: completedUnitsB1.length, total: B1_CURRICULUM_UNITS.length },
  ];

  const tools = [
    {
      icon: Mic,
      title: 'Canlı Sesli Partner',
      desc: 'Gerçek zamanlı Almanca diyalog ve anlık ses dalgası',
      onClick: () => onNavigateTab('dialogues'),
    },
    {
      icon: Camera,
      title: 'Mektup & Tabela Tarayıcı',
      desc: 'Fotoğraf yükle, Türkçe özet ve resmi evrak analizi al',
      onClick: () => onNavigateTab('dialogues'),
    },
    {
      icon: BookOpen,
      title: 'Çekim & İsim Hali Sözlüğü',
      desc: '4 hal (Nom/Akk/Dat/Gen) ve fiil zaman çekimleri',
      onClick: () => onOpenLookup(),
    },
    {
      icon: Layers,
      title: `${level} Temeller & Partikeller`,
      desc: 'Alfabe, sayılar, tarihler, vurgu ve doch/mal/halt',
      onClick: () => onNavigateTab('basics'),
    },
  ];

  return (
    <section className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-[1.45fr_1fr]">
        {/* Kaldığın yerden devam: sayfanın tek "büyük" öğesi */}
        <div className="brand-hero relative overflow-hidden rounded-3xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-sky-200">
            <span>Aktif kur: {level}</span>
            {placementLevel && (
              <span className="font-mono-tabular">Tespit edilen seviye: {placementLevel}</span>
            )}
          </div>

          <h1 className="font-display mt-5 text-3xl leading-tight font-bold sm:text-4xl">
            {allDone ? `${level} kurunu tamamladın` : `Ünite ${nextUnit.num}: ${nextUnit.title}`}
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-sky-100/90">
            {allDone
              ? 'Üniteleri tekrar edebilir, kelime kartlarıyla pekiştirebilir ya da süreli Goethe sınavını deneyebilirsin.'
              : 'Kaldığın yerden devam et, kelimeleri tekrar kartlarıyla kalıcı hale getir ya da süreli Goethe sınavını dene.'}
          </p>

          <div className="mt-6 max-w-md">
            <div className="font-mono-tabular flex items-center justify-between text-sm text-sky-200">
              <span>{level} ilerlemesi</span>
              <span>
                {completedInLevel.length}/{units.length} ünite
              </span>
            </div>
            <div className="progress-track mt-2 bg-white/15">
              <div className="progress-fill is-gold" style={{ width: `${levelPct}%` }} />
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                playTapSfx();
                onJumpToUnit(level, nextUnit.id);
              }}
              className="gold-chip inline-flex items-center gap-2 rounded-xl px-5 py-3 text-base font-bold transition active:translate-y-px hover:brightness-95"
            >
              <Play className="h-4 w-4" />
              <span>{allDone ? 'Üniteyi tekrar et' : 'Derse devam et'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playTapSfx();
                onOpenPlacement();
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15"
            >
              <Compass className="h-4 w-4" />
              <span>5 dk seviye tespiti</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playTapSfx();
                onStartExam();
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15"
            >
              <GraduationCap className="h-4 w-4" />
              <span>Goethe {level} sınavı</span>
            </button>
          </div>
        </div>

        {/* Günlük hedef */}
        <div className="surface flex flex-col gap-5 rounded-3xl p-6">
          <div className="flex items-center gap-5">
            <div
              className="relative h-32 w-32 shrink-0"
              role="img"
              aria-label={`Günlük hedef: ${todayXp} / ${dailyGoalXp} XP, yüzde ${dailyPct}`}
            >
              <GoalRing pct={dailyPct} done={goalReached} />
              <div className="absolute inset-0 grid place-content-center text-center">
                <span className="font-display font-mono-tabular text-3xl leading-none font-bold text-slate-900 dark:text-slate-100">
                  {todayXp}
                </span>
                <span className="font-mono-tabular mt-1 text-xs text-slate-500 dark:text-slate-400">
                  / {dailyGoalXp} XP
                </span>
              </div>
            </div>

            <div className="min-w-0">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {goalReached ? 'Bugünkü hedef tamam' : 'Bugünkü hedefin'}
              </p>
              <div className="mt-1 flex items-center gap-2">
                <Flame className="h-6 w-6 text-gold-500" />
                <span className="font-display font-mono-tabular text-2xl font-bold text-slate-900 dark:text-slate-100">
                  {streakCount} gün seri
                </span>
              </div>
              <p className="font-mono-tabular mt-1 text-sm font-semibold text-sky-700 dark:text-sky-300">
                Toplam {xp} XP
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm text-slate-500 dark:text-slate-400">Günlük hedef</span>
            <div className="flex items-center gap-1.5">
              {[30, 50, 80, 120].map((goal) => (
                <button
                  key={goal}
                  type="button"
                  aria-pressed={dailyGoalXp === goal}
                  onClick={() => {
                    playTapSfx();
                    onChangeDailyGoalXp(goal);
                  }}
                  className={`font-mono-tabular min-h-9 min-w-11 rounded-lg px-3 py-1.5 text-sm font-bold transition-colors ${
                    dailyGoalXp === goal
                      ? 'bg-sky-800 text-white dark:bg-sky-400 dark:text-slate-950'
                      : 'bg-slate-100 text-slate-600 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {goal}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={() => {
                playTapSfx();
                onNavigateTab('vocabulary');
              }}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 text-left transition-colors hover:border-sky-300 dark:border-slate-800 dark:bg-slate-800/40 dark:hover:border-sky-600"
            >
              <p className="text-sm text-slate-500 dark:text-slate-400">Bugünkü tekrar</p>
              <p className="font-display font-mono-tabular mt-0.5 text-xl font-bold text-slate-900 dark:text-slate-100">
                {dueSrsCount} kart
              </p>
            </button>

            <button
              type="button"
              onClick={() => {
                playTapSfx();
                onNavigateTab('practice');
              }}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 text-left transition-colors hover:border-sky-300 dark:border-slate-800 dark:bg-slate-800/40 dark:hover:border-sky-600"
            >
              <p className="text-sm text-slate-500 dark:text-slate-400">Hata Kutum</p>
              <p className="font-display font-mono-tabular mt-0.5 text-xl font-bold text-slate-900 dark:text-slate-100">
                {mistakesCount} soru
              </p>
            </button>
          </div>
        </div>
      </div>

      {/* Hızlı araçlar */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {tools.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.title}
              type="button"
              onClick={() => {
                playTapSfx();
                t.onClick();
              }}
              className="surface surface-interactive flex items-start gap-3.5 rounded-2xl p-4 text-left"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sky-50 text-sky-700 dark:bg-sky-400/10 dark:text-sky-300">
                <Icon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-bold text-slate-900 dark:text-slate-100">
                  {t.title}
                </span>
                <span className="mt-1 block text-[13px] leading-snug text-slate-500 dark:text-slate-400">
                  {t.desc}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Yol haritası */}
      <div className="surface rounded-3xl p-6">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              {level} yol haritası
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Bir üniteye tıklayarak doğrudan derse geç.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2" role="group" aria-label="Seviye seç">
            {levelSummaries.map((s) => {
              const active = level === s.lvl;
              return (
                <button
                  key={s.lvl}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    playTapSfx();
                    onSelectLevel(s.lvl);
                  }}
                  className={`rounded-xl border px-4 py-2 text-left transition-colors ${
                    active
                      ? 'border-sky-700 bg-sky-50 dark:border-sky-400 dark:bg-sky-400/10'
                      : 'border-slate-200 bg-white hover:border-sky-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-600'
                  }`}
                >
                  <p className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                    {s.lvl}
                  </p>
                  <p className="font-mono-tabular text-xs text-slate-600 dark:text-slate-400">
                    {s.done}/{s.total} ünite
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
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
                className={`flex items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-colors ${
                  isNext
                    ? 'border-sky-600 bg-sky-50/70 dark:border-sky-400 dark:bg-sky-400/10'
                    : 'border-slate-200 bg-white hover:border-sky-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-600'
                }`}
              >
                <span
                  className={`font-display font-mono-tabular grid h-10 w-10 shrink-0 place-items-center rounded-xl text-base font-bold ${
                    isDone
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300'
                      : isNext
                        ? 'bg-sky-700 text-white dark:bg-sky-400 dark:text-slate-950'
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {isDone ? <CheckCircle2 className="h-5 w-5" /> : u.num}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="line-clamp-2 block text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {u.title}
                  </span>
                  {(isNext || isDone) && (
                    <span
                      className={`mt-0.5 block text-xs font-medium ${
                        isNext
                          ? 'text-sky-700 dark:text-sky-300'
                          : 'text-emerald-700 dark:text-emerald-300'
                      }`}
                    >
                      {isNext ? 'Sıradaki ünite' : 'Tamamlandı'}
                    </span>
                  )}
                </span>
                <ChevronRight className="h-4 w-4 shrink-0 text-slate-300 dark:text-slate-600" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Rozetler ve sertifika */}
      <div className="surface rounded-3xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gold-100 text-gold-600 dark:bg-gold-400/15 dark:text-gold-300">
              <Trophy className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                Başarı rozetleri{' '}
                <span className="font-mono-tabular text-base font-semibold text-slate-500 dark:text-slate-400">
                  {badges.length}/{BADGE_DEFINITIONS.length}
                </span>
              </h2>
              <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                Seri, tekrar, canlı konuşma, görsel tarama ve Goethe sınavlarıyla kilit aç.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              playTapSfx();
              onOpenCertificate();
            }}
            className="tactile-btn inline-flex items-center gap-2 rounded-xl border border-gold-300 bg-gold-50 px-4 py-2.5 text-sm font-bold text-gold-700 hover:bg-gold-100 dark:border-gold-500/40 dark:bg-gold-400/10 dark:text-gold-200 dark:hover:bg-gold-400/15"
          >
            <Award className="h-4 w-4" />
            <span>Sertifikamı görüntüle</span>
          </button>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {BADGE_DEFINITIONS.map((b) => {
            const unlocked = badges.includes(b.id);
            return (
              <div
                key={b.id}
                className={`rounded-2xl border p-4 ${
                  unlocked
                    ? 'border-gold-300 bg-gold-50/70 dark:border-gold-500/40 dark:bg-gold-400/10'
                    : 'border-slate-200 bg-slate-50 opacity-60 dark:border-slate-800 dark:bg-slate-900/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{b.title}</p>
                  {unlocked && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  )}
                </div>
                <p className="mt-1 text-[13px] leading-relaxed text-slate-600 dark:text-slate-400">
                  {b.description}
                </p>
                <span className="sr-only">{unlocked ? 'Kazanıldı' : 'Kilitli'}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
