import { useState } from 'react';
import {
  AudioLines,
  Bell,
  BellOff,
  Cloud,
  Flame,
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

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur print:hidden dark:border-slate-800 dark:bg-slate-950/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:gap-6">
          <button
            type="button"
            onClick={() => {
              playTapSfx();
              onSelectTab('home');
            }}
            className="font-display text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:text-slate-100"
          >
            DeutschAkademie
          </button>

          <nav className="hidden lg:flex items-center gap-4 xl:gap-5" aria-label="Ana menü">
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
                  className={`relative py-1 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 ${
                    isActive
                      ? 'text-sky-700 font-semibold dark:text-sky-400'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-3.5 h-0.5 bg-sky-600 dark:bg-sky-400"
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
            className="tactile-btn rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            Goethe Sınavı
          </button>
        </div>
      </header>

      <div className="border-b border-slate-200 bg-slate-100/70 print:hidden dark:border-slate-800 dark:bg-slate-900/60">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-medium text-slate-600 dark:text-slate-400">
            <div
              className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-800"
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
                    className={`rounded-md px-2.5 py-1 text-xs font-bold whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {lvl}
                  </button>
                );
              })}
            </div>

            <span className="inline-flex items-center gap-1 font-mono-tabular font-semibold text-slate-900 dark:text-slate-100">
              <Flame className="h-3.5 w-3.5 text-amber-500" />
              {streakCount} Gün
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular font-semibold text-slate-900 dark:text-slate-100">
              {xp} XP
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">
              {completedUnitsCount}/{totalUnits} Ünite
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">
              {watchedVideosCount}/{totalVideos} Video
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <PWAInstallButton />

            {user ? (
              <div className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                <Cloud
                  className={`h-3.5 w-3.5 ${
                    cloudSyncStatus === 'error'
                      ? 'text-rose-500'
                      : cloudSyncStatus === 'syncing'
                        ? 'text-amber-500'
                        : 'text-emerald-600 dark:text-emerald-400'
                  }`}
                />
                <span className="max-w-[110px] truncate font-semibold">
                  {user.displayName || user.email || 'Hesap'}
                </span>
                <button
                  type="button"
                  onClick={onSignOut}
                  title="Çıkış Yap"
                  aria-label="Google hesabından çıkış yap"
                  className="ml-1 rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-rose-600 dark:hover:bg-slate-700"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={onGoogleSignIn}
                title="İlerlemeni cihazlar arasında kaydetmek için Google ile giriş yap"
                className="tactile-btn inline-flex items-center gap-1.5 rounded-md border border-sky-200 bg-sky-50 px-2.5 py-1.5 text-xs font-semibold text-sky-800 whitespace-nowrap shrink-0 hover:bg-sky-100 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>Google ile Senkronize Et</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleCycleVoice}
              title="Hochdeutsch seslendirmen seç (Klara / Lukas / Mia)"
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <AudioLines className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
              <span>{activeVoice.label}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playTapSfx();
                onCycleSpeechRate();
              }}
              title="Almanca okuma hızını değiştir (0.75x / 1.0x / 1.15x)"
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <Volume2 className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
              <span>{speedLabel}</span>
            </button>

            <button
              type="button"
              onClick={onToggleSfx}
              title={sfxEnabled ? 'Mikro ses efektlerini kapat' : 'Mikro ses efektlerini aç'}
              aria-label={sfxEnabled ? 'Ses efektlerini kapat' : 'Ses efektlerini aç'}
              className="inline-flex items-center justify-center rounded-md border border-slate-200 bg-white p-1.5 text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {sfxEnabled ? (
                <Bell className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
              ) : (
                <BellOff className="h-3.5 w-3.5 text-slate-400" />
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
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="h-3.5 w-3.5" />
                  <span>Koyu</span>
                </>
              ) : (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-400" />
                  <span>Açık</span>
                </>
              )}
            </button>
          </div>
        </div>

        <nav
          className="mx-auto flex max-w-6xl items-center gap-1 overflow-x-auto px-4 pb-2 lg:hidden"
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
                className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950'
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
