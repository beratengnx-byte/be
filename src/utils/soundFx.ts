const SFX_STORAGE_KEY = 'da_sfx_enabled';

let sfxCtx: AudioContext | null = null;

function getSfxAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!sfxCtx) {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (Ctor) {
      sfxCtx = new Ctor();
    }
  }
  return sfxCtx;
}

export function isSfxEnabled(): boolean {
  if (typeof window === 'undefined') return true;
  const saved = localStorage.getItem(SFX_STORAGE_KEY);
  return saved !== 'false';
}

export function setSfxEnabledStorage(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(SFX_STORAGE_KEY, enabled ? 'true' : 'false');
}

export function playTapSfx(): void {
  if (!isSfxEnabled()) return;
  try {
    const ctx = getSfxAudioContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') void ctx.resume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'sine';
    const now = ctx.currentTime;
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.045);
    gain.gain.setValueAtTime(0.055, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.start(now);
    osc.stop(now + 0.055);
  } catch {
    // Ignore audio context restriction
  }
}

export function playBadgeSfx(): void {
  if (!isSfxEnabled()) return;
  try {
    const ctx = getSfxAudioContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') void ctx.resume();
    const notes = [523.25, 659.25, 783.99, 1046.5];
    const now = ctx.currentTime;
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      const t = now + i * 0.075;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.09, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
      osc.start(t);
      osc.stop(t + 0.25);
    });
  } catch {
    // Ignore
  }
}
