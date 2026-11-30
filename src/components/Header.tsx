import { useState } from 'react';
import {
  AudioLines,
  Bell,
  BellOff,
  Cloud,
  Flame,
  GraduationCap,
  LogIn,
  LogOut,
  Moon,
  Sun,
  Volume2,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import {
  getStudioVoice,
  setStudioVoice,
  speakGerman,
  STUDIO_VOICES,
  StudioVoiceId,
} from '../utils/audio';
import { playTapSfx } from '../utils/soundFx';
import { PWAInstallButton } from './PWAInstallButton';

export type AppLevel = 'A1' | 'A2' | 'B1';
export type AppTab =
  | 'home'
  | 'basics'
  | 'curriculum'
  | 'videos'
  | 'vocabulary'
  | 'practice'
  | 'dialogues';

interface HeaderProps {
  level: AppLevel;
  onSelectLevel: (lvl: AppLevel) => void;
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  onQuickExam: () => void;
  xp: number;
  streakCount: number;
  completedUnitsCount: number;
  totalUnits: number;
  watchedVideosCount: number;
  totalVideos: number;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  speechRate: number;
  onCycleSpeechRate: () => void;
  sfxEnabled: boolean;
  onToggleSfx: () => void;
  user: User | null;
  cloudSyncStatus: 'idle' | 'syncing' | 'synced' | 'error';
  onGoogleSignIn: () => void;
  onSignOut: () => void;
}

const toolBtn =
  'inline-flex h-10 min-w-10 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-sm font-medium text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50 sm:h-9 sm:min-w-9 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700';

export function Header({
  level,
  onSelectLevel,
  activeTab,
  onSelectTab,
  onQuickExam,
  xp,
  streakCount,
  completedUnitsCount,
  totalUnits,
  watchedVideosCount,
  totalVideos,
  theme,
  onToggleTheme,
  speechRate,
  onCycleSpeechRate,
  sfxEnabled,
  onToggleSfx,
  user,
  cloudSyncStatus,
  onGoogleSignIn,
  onSignOut,
}: HeaderProps) {
  const [studioVoice, setVoiceState] = useState<StudioVoiceId>(() => getStudioVoice());

  const activeVoice =
    STUDIO_VOICES.find((v) => v.id === studioVoice) || STUDIO_VOICES[0];

  const handleCycleVoice = () => {
    playTapSfx();
    const idx = STUDIO_VOICES.findIndex((v) => v.id === studioVoice);
    const next = STUDIO_VOICES[(idx + 1) % STUDIO_VOICES.length];
    setVoiceState(next.id);
    setStudioVoice(next.id);
    speakGerman(next.sample, speechRate);
  };

  const navItems: { id: AppTab; label: string }[] = [
    { id: 'home', label: 'Ana Sayfa' },
    { id: 'basics', label: 'Temeller' },
    { id: 'curriculum', label: 'Müfredat' },
    { id: 'videos', label: 'Videolar' },
    { id: 'vocabulary', label: 'Kelime & SRS' },
    { id: 'practice', label: 'Alıştırma' },
    { id: 'dialogues', label: 'Konuşma & Yaşam' },
  ];

  const speedLabel =
    speechRate < 0.85
      ? 'Hız: Yavaş (0.75x)'
      : speechRate > 1.05
        ? 'Hız: Hızlı (1.15x)'
        : 'Hız: Normal (1.0x)';

  const speedShort = speechRate < 0.85 ? '0.75×' : speechRate > 1.05 ? '1.15×' : '1.0×';

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md print:hidden dark:border-slate-800/80 dark:bg-slate-950/85">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:gap-8">
          <button
            type="button"
            onClick={() => {
              playTapSfx();
              onSelectTab('home');
            }}
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap"
            aria-label="DeutschAkademie ana sayfa"
          >
            <span
              aria-hidden="true"
              className="font-display grid h-9 w-9 place-items-center rounded-xl bg-sky-800 text-xl font-bold text-gold-300 shadow-sm dark:bg-sky-700"
            >
              Ä
            </span>
            <span className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
              DeutschAkademie
            </span>
          </button>

          <nav className="hidden items-center gap-5 lg:flex xl:gap-6" aria-label="Ana menü">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    playTapSfx();
                    onSelectTab(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative shrink-0 py-1 text-sm whitespace-nowrap transition-colors duration-150 ${
                    isActive
                      ? 'font-semibold text-sky-800 dark:text-sky-300'
                      : 'font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[15px] h-[3px] rounded-t-full bg-gold-400"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => {
              playTapSfx();
              onQuickExam();
            }}
            className="tactile-btn inline-flex shrink-0 items-center gap-2 rounded-lg bg-sky-700 px-3.5 py-2.5 text-sm font-semibold whitespace-nowrap text-white transition-colors duration-150 hover:bg-sky-800 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300"
          >
            <GraduationCap className="h-4 w-4" />
            <span>Goethe Sınavı</span>
          </button>
        </div>
      </header>

      <div className="border-b border-slate-200 bg-slate-100/70 print:hidden dark:border-slate-800 dark:bg-slate-900/60">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5">
            <div
              className="inline-flex items-center rounded-xl border border-slate-200 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-800"
              role="group"
              aria-label="Kur seviyesi seçimi"
            >
              {(['A1', 'A2', 'B1'] as const).map((lvl) => {
                const active = level === lvl;
                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => {
                      playTapSfx();
                      onSelectLevel(lvl);
                    }}
                    aria-pressed={active}
                    className={`font-display min-w-11 rounded-[10px] px-3 py-1.5 text-sm font-bold whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-sky-800 text-white dark:bg-sky-400 dark:text-slate-950'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {lvl}
                  </button>
                );
              })}
            </div>

            <span
              className="font-mono-tabular inline-flex items-center gap-1.5 rounded-full bg-gold-100 px-3 py-1.5 text-sm font-semibold text-gold-700 dark:bg-gold-400/15 dark:text-gold-300"
              title="Günlük seri"
            >
              <Flame className="h-4 w-4 text-gold-500" />
              {streakCount} gün
            </span>

            <span
              className="font-mono-tabular inline-flex items-center rounded-full bg-sky-100 px-3 py-1.5 text-sm font-semibold text-sky-800 dark:bg-sky-400/15 dark:text-sky-200"
              title="Toplam puan"
            >
              {xp} XP
            </span>

            <span className="font-mono-tabular hidden gap-4 text-sm text-slate-600 sm:inline-flex dark:text-slate-400">
              <span>
                {completedUnitsCount}/{totalUnits} ünite
              </span>
              <span>
                {watchedVideosCount}/{totalVideos} video
              </span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <PWAInstallButton />

            {user ? (
              <div className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-sm font-medium text-slate-700 sm:h-9 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                <Cloud
                  className={`h-4 w-4 ${
                    cloudSyncStatus === 'error'
                      ? 'text-rose-500'
                      : cloudSyncStatus === 'syncing'
                        ? 'text-gold-500'
                        : 'text-emerald-600 dark:text-emerald-400'
                  }`}
                />
                <span className="max-w-[110px] truncate font-semibold">
                  {user.displayName || user.email || 'Hesap'}
                </span>
                <button
                  type="button"
                  onClick={onSignOut}
                  title="Çıkış yap"
                  aria-label="Google hesabından çıkış yap"
                  className="ml-1 rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-rose-600 dark:hover:bg-slate-700"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={onGoogleSignIn}
                title="İlerlemeni cihazlar arasında kaydetmek için Google ile giriş yap"
                className="tactile-btn inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 text-sm font-semibold whitespace-nowrap text-sky-800 hover:bg-sky-100 sm:h-9 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300"
              >
                <LogIn className="h-4 w-4" />
                <span>Google ile senkronize et</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleCycleVoice}
              title="Almanca seslendirmeni seç (Klara / Lukas / Mia)"
              className={toolBtn}
            >
              <AudioLines className="h-4 w-4 text-sky-600 dark:text-sky-400" />
              <span>{activeVoice.label}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playTapSfx();
                onCycleSpeechRate();
              }}
              title={`${speedLabel}. Okuma hızını değiştirmek için tıkla (0.75x / 1.0x / 1.15x)`}
              aria-label={speedLabel}
              className={toolBtn}
            >
              <Volume2 className="h-4 w-4 text-sky-600 dark:text-sky-400" />
              <span className="font-mono-tabular">{speedShort}</span>
            </button>

            <button
              type="button"
              onClick={onToggleSfx}
              title={sfxEnabled ? 'Ses efektlerini kapat' : 'Ses efektlerini aç'}
              aria-label={sfxEnabled ? 'Ses efektlerini kapat' : 'Ses efektlerini aç'}
              className={toolBtn}
            >
              {sfxEnabled ? (
                <Bell className="h-4 w-4 text-sky-600 dark:text-sky-400" />
              ) : (
                <BellOff className="h-4 w-4 text-slate-400" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                playTapSfx();
                onToggleTheme();
              }}
              title={theme === 'light' ? 'Koyu temaya geç' : 'Açık temaya geç'}
              aria-label={theme === 'light' ? 'Koyu temaya geç' : 'Açık temaya geç'}
              className={toolBtn}
            >
              {theme === 'light' ? (
                <Moon className="h-4 w-4" />
              ) : (
                <Sun className="h-4 w-4 text-gold-400" />
              )}
            </button>
          </div>
        </div>

        <nav
          className="mx-auto flex max-w-6xl items-center gap-1.5 overflow-x-auto px-4 pb-3 lg:hidden"
          aria-label="Mobil menü"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  playTapSfx();
                  onSelectTab(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`shrink-0 rounded-lg px-3.5 py-2.5 text-sm font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-sky-800 text-white dark:bg-sky-400 dark:text-slate-950'
                    : 'text-slate-600 hover:bg-slate-200/70 dark:text-slate-400 dark:hover:bg-slate-800'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>
    </>
  );
}
