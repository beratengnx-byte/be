import { isSfxEnabled } from './soundFx';

export type StudioVoiceId = 'Kore' | 'Charon' | 'Zephyr';

export const STUDIO_VOICES: { id: StudioVoiceId; label: string; sample: string }[] = [
  { id: 'Kore', label: 'Klara', sample: 'Guten Tag! Ich bin Klara.' },
  { id: 'Charon', label: 'Lukas', sample: 'Hallo! Ich bin Lukas.' },
  { id: 'Zephyr', label: 'Mia', sample: 'Herzlich willkommen! Ich bin Mia.' },
];

const VOICE_STORAGE_KEY = 'dm_tts_voice';

let audioCtx: AudioContext | null = null;
let currentAudioEl: HTMLAudioElement | null = null;
let currentAbort: AbortController | null = null;
let playbackToken = 0;

// In-memory LRU cache of Blob object URLs so repeated words/lines play instantly
const clientAudioCache = new Map<string, string>();
const inFlightRequests = new Map<string, Promise<string | null>>();
const MAX_CLIENT_CACHE = 240;

export function getStudioVoice(): StudioVoiceId {
  if (typeof window === 'undefined') return 'Kore';
  const saved = localStorage.getItem(VOICE_STORAGE_KEY);
  if (saved === 'Kore' || saved === 'Charon' || saved === 'Zephyr') return saved;
  return 'Kore';
}

export function setStudioVoice(voice: StudioVoiceId): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(VOICE_STORAGE_KEY, voice);
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (Ctor) {
      audioCtx = new Ctor();
    }
  }
  return audioCtx;
}

export function playSfx(isCorrect: boolean): void {
  if (!isSfxEnabled()) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = isCorrect ? 'sine' : 'triangle';
    const now = ctx.currentTime;
    if (isCorrect) {
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.08);
    } else {
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.setValueAtTime(175, now + 0.09);
    }
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    osc.start(now);
    osc.stop(now + 0.26);
  } catch {
    // Ignore audio context restrictions
  }
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

function scoreGermanVoice(voice: SpeechSynthesisVoice): number {
  const lang = voice.lang.toLowerCase();
  if (!lang.startsWith('de')) return -1;

  const name = voice.name.toLowerCase();
  let score = 0;

  if (lang === 'de-de' || lang === 'de_de') score += 40;
  else score += 15;

  if (name.includes('natural') || name.includes('neural')) score += 120;
  if (name.includes('google deutsch')) score += 105;
  if (name.includes('google')) score += 85;
  if (name.includes('online')) score += 80;
  if (name.includes('enhanced') || name.includes('premium')) score += 90;
  if (
    name.includes('katja') ||
    name.includes('amala') ||
    name.includes('conrad') ||
    name.includes('killian') ||
    name.includes('anna') ||
    name.includes('helena') ||
    name.includes('petra') ||
    name.includes('yannick')
  ) {
    score += 45;
  }

  if (name.includes('espeak') || name.includes('mbrola') || name.includes('festival')) {
    score -= 100;
  }

  return score;
}

function getBestGermanVoice(): SpeechSynthesisVoice | null {
  if (!isSpeechSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  let best: SpeechSynthesisVoice | null = null;
  let bestScore = -1;
  for (const v of voices) {
    const s = scoreGermanVoice(v);
    if (s > bestScore) {
      bestScore = s;
      best = v;
    }
  }
  return best;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.getVoices();
}

function base64WavToObjectUrl(base64: string): string {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const blob = new Blob([bytes], { type: 'audio/wav' });
  return URL.createObjectURL(blob);
}

function getSpeedMode(rate: number): 'slow' | 'normal' | 'fast' {
  if (rate < 0.85) return 'slow';
  if (rate > 1.05) return 'fast';
  return 'normal';
}

async function fetchStudioAudioUrl(
  text: string,
  rate: number,
  signal?: AbortSignal
): Promise<string | null> {
  const cleanText = text.replace(/\s+/g, ' ').trim().slice(0, 950);
  if (!cleanText) return null;

  const voice = getStudioVoice();
  const speedMode = getSpeedMode(rate);
  const cacheKey = `${voice}:${speedMode}:${cleanText}`;

  const cached = clientAudioCache.get(cacheKey);
  if (cached) {
    clientAudioCache.delete(cacheKey);
    clientAudioCache.set(cacheKey, cached);
    return cached;
  }

  const existingReq = inFlightRequests.get(cacheKey);
  if (existingReq) {
    return existingReq;
  }

  const reqPromise = (async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        return null;
      }

      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: cleanText,
          voice,
          slow: speedMode === 'slow',
          speed: speedMode,
        }),
        signal,
      });

      if (!res.ok) return null;
      const data = (await res.json()) as { audioBase64?: string };
      if (!data.audioBase64) return null;

      const url = base64WavToObjectUrl(data.audioBase64);
      if (clientAudioCache.size >= MAX_CLIENT_CACHE) {
        const oldestKey = clientAudioCache.keys().next().value;
        if (oldestKey) {
          const oldUrl = clientAudioCache.get(oldestKey);
          if (oldUrl) URL.revokeObjectURL(oldUrl);
          clientAudioCache.delete(oldestKey);
        }
      }
      clientAudioCache.set(cacheKey, url);
      return url;
    } catch {
      return null;
    } finally {
      inFlightRequests.delete(cacheKey);
    }
  })();

  inFlightRequests.set(cacheKey, reqPromise);
  return reqPromise;
}

function speakWithWebSpeech(text: string, rate: number, onEnd?: () => void): void {
  if (!isSpeechSupported()) {
    onEnd?.();
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'de-DE';
  utterance.rate = Math.max(0.7, Math.min(1.2, rate));
  utterance.pitch = 1.0;
  const voice = getBestGermanVoice();
  if (voice) {
    utterance.voice = voice;
  }
  if (onEnd) {
    utterance.onend = onEnd;
    utterance.onerror = onEnd;
  }
  window.speechSynthesis.speak(utterance);
}

export function stopSpeaking(): void {
  playbackToken++;
  if (currentAbort) {
    currentAbort.abort();
    currentAbort = null;
  }
  if (currentAudioEl) {
    currentAudioEl.onended = null;
    currentAudioEl.onerror = null;
    currentAudioEl.pause();
    currentAudioEl.src = '';
    currentAudioEl = null;
  }
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}

function playAudioUrl(
  url: string,
  rate: number,
  token: number,
  onEnd?: () => void
): Promise<boolean> {
  return new Promise((resolve) => {
    if (token !== playbackToken) {
      resolve(false);
      return;
    }
    const audio = new Audio(url);
    audio.playbackRate = rate < 0.85 ? 0.94 : rate > 1.05 ? 1.08 : 1.0;
    currentAudioEl = audio;

    const finish = (ok: boolean) => {
      if (currentAudioEl === audio) {
        currentAudioEl = null;
      }
      if (token === playbackToken) {
        onEnd?.();
      }
      resolve(ok);
    };

    audio.onended = () => finish(true);
    audio.onerror = () => finish(false);

    audio.play().catch(() => finish(false));
  });
}

export function speakGerman(text: string, rate = 1.0, onEnd?: () => void): void {
  stopSpeaking();
  const myToken = playbackToken;
  const controller = new AbortController();
  currentAbort = controller;

  const timeoutId = window.setTimeout(() => controller.abort(), 9000);

  void (async () => {
    const url = await fetchStudioAudioUrl(text, rate, controller.signal);
    window.clearTimeout(timeoutId);
    if (myToken !== playbackToken) return;

    if (url) {
      const played = await playAudioUrl(url, rate, myToken, onEnd);
      if (played || myToken !== playbackToken) return;
    }

    if (myToken === playbackToken) {
      speakWithWebSpeech(text, rate, onEnd);
    }
  })();
}

export function speakSequence(
  lines: string[],
  rate = 1.0,
  onStep?: (index: number) => void,
  onDone?: () => void
): () => void {
  stopSpeaking();
  const myToken = playbackToken;
  let cancelled = false;

  if (lines.length === 0) {
    onDone?.();
    return () => {
      cancelled = true;
    };
  }

  const playNext = async (idx: number) => {
    if (cancelled || myToken !== playbackToken || idx >= lines.length) {
      if (!cancelled && myToken === playbackToken) onDone?.();
      return;
    }

    onStep?.(idx);

    if (idx + 1 < lines.length) {
      void fetchStudioAudioUrl(lines[idx + 1], rate);
    }

    const controller = new AbortController();
    currentAbort = controller;
    const timeoutId = window.setTimeout(() => controller.abort(), 9000);
    const url = await fetchStudioAudioUrl(lines[idx], rate, controller.signal);
    window.clearTimeout(timeoutId);

    if (cancelled || myToken !== playbackToken) return;

    if (url) {
      const ok = await playAudioUrl(url, rate, myToken);
      if (ok && !cancelled && myToken === playbackToken) {
        window.setTimeout(() => void playNext(idx + 1), 260);
        return;
      }
      if (cancelled || myToken !== playbackToken) return;
    }

    speakWithWebSpeech(lines[idx], rate, () => {
      if (!cancelled && myToken === playbackToken) {
        window.setTimeout(() => void playNext(idx + 1), 260);
      }
    });
  };

  void playNext(0);

  return () => {
    cancelled = true;
    stopSpeaking();
  };
}

export interface RecordedClip {
  audioBase64: string;
  mimeType: string;
}

export async function startMicRecorder(onLevel?: (level: number) => void): Promise<{
  stop: () => Promise<RecordedClip>;
  cancel: () => void;
}> {
  if (!navigator.mediaDevices?.getUserMedia) {
    throw new Error('Tarayıcınız mikrofon kaydını desteklemiyor.');
  }

  const stream = await navigator.mediaDevices.getUserMedia({
    audio: {
      echoCancellation: true,
      noiseSuppression: true,
      autoGainControl: true,
    },
  });

  let analyserCtx: AudioContext | null = null;
  let rafId = 0;

  if (onLevel) {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (Ctor) {
      analyserCtx = new Ctor();
      const src = analyserCtx.createMediaStreamSource(stream);
      const analyser = analyserCtx.createAnalyser();
      analyser.fftSize = 64;
      src.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);
      const tick = () => {
        analyser.getByteFrequencyData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) sum += data[i];
        const avg = sum / (data.length * 255);
        onLevel(Math.min(1, avg * 2.2));
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    }
  }

  const preferredTypes = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'];
  const supportedType = preferredTypes.find((t) => MediaRecorder.isTypeSupported(t)) || '';
  const recorder = supportedType
    ? new MediaRecorder(stream, { mimeType: supportedType })
    : new MediaRecorder(stream);

  const chunks: BlobPart[] = [];
  recorder.ondataavailable = (e) => {
    if (e.data && e.data.size > 0) chunks.push(e.data);
  };
  recorder.start(100);

  const cleanup = () => {
    if (rafId) cancelAnimationFrame(rafId);
    stream.getTracks().forEach((t) => t.stop());
    if (analyserCtx && analyserCtx.state !== 'closed') {
      void analyserCtx.close().catch(() => {});
    }
  };

  return {
    stop: () =>
      new Promise<RecordedClip>((resolve, reject) => {
        recorder.onstop = async () => {
          try {
            const mime = recorder.mimeType || 'audio/webm';
            const blob = new Blob(chunks, { type: mime });
            cleanup();
            const buf = await blob.arrayBuffer();
            const bytes = new Uint8Array(buf);
            let bin = '';
            for (let i = 0; i < bytes.length; i++) {
              bin += String.fromCharCode(bytes[i]);
            }
            resolve({
              audioBase64: btoa(bin),
              mimeType: mime.split(';')[0],
            });
          } catch (err) {
            cleanup();
            reject(err);
          }
        };
        if (recorder.state !== 'inactive') {
          recorder.stop();
        } else {
          cleanup();
          reject(new Error('Kayıt durduruldu.'));
        }
      }),
    cancel: () => {
      if (recorder.state !== 'inactive') {
        try {
          recorder.stop();
        } catch {
          // Ignore
        }
      }
      cleanup();
    },
  };
}
