import { useEffect, useRef, useState } from 'react';
import { Languages, Mic, MicOff, PhoneOff, Radio, Send, Volume2 } from 'lucide-react';
import { getStudioVoice, speakGerman } from '../utils/audio';
import { playTapSfx } from '../utils/soundFx';
import type { AppLevel } from './Header';

interface LiveVoicePartnerProps {
  level: AppLevel;
  speechRate: number;
  onGainXp: (amount: number) => void;
  onUnlockLiveBadge: () => void;
}

interface LiveTranscriptLine {
  id: string;
  speaker: 'Sen' | 'Partner';
  turnId?: number;
  text: string;
  trText?: string;
}

const LIVE_SCENARIOS = [
  {
    id: 'cafe',
    title: 'Kafe & Restoran',
    desc: 'Sipariş verme, özel istek ve hesap ödeme pratiği',
  },
  {
    id: 'doctor',
    title: 'Doktor & Eczane',
    desc: 'Şikayet anlatma, randevu ve reçete konuşması',
  },
  {
    id: 'job',
    title: 'İş Görüşmesi (Bewerbung)',
    desc: 'Deneyim anlatma, güçlü yönler ve maaş/çalışma saatleri',
  },
  {
    id: 'goethe',
    title: 'Goethe Sınav Provası',
    desc: 'Sınav formatında tanıtma, kart soruları ve ortak planlama',
  },
  {
    id: 'free',
    title: 'Serbest Almanca Sohbet',
    desc: 'Günlük yaşam, hobiler ve şehir hayatı üzerine doğal konuşma',
  },
];

function resampleTo16k(input: Float32Array, sourceRate: number): Float32Array {
  if (sourceRate === 16000) return input;
  const ratio = sourceRate / 16000;
  const outLength = Math.max(1, Math.round(input.length / ratio));
  const out = new Float32Array(outLength);
  for (let i = 0; i < outLength; i++) {
    const pos = i * ratio;
    const idx = Math.floor(pos);
    const frac = pos - idx;
    const s0 = input[idx] ?? 0;
    const s1 = input[Math.min(idx + 1, input.length - 1)] ?? s0;
    out[i] = s0 + (s1 - s0) * frac;
  }
  return out;
}

function float32ToPcm16Base64(float32: Float32Array): string {
  const pcm16 = new Int16Array(float32.length);
  for (let i = 0; i < float32.length; i++) {
    const s = Math.max(-1, Math.min(1, float32[i]));
    pcm16[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
  }
  const bytes = new Uint8Array(pcm16.buffer);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin);
}

function base64Pcm24ToFloat32(base64: string): Float32Array {
  const bin = atob(base64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  const int16 = new Int16Array(bytes.buffer);
  const float32 = new Float32Array(int16.length);
  for (let i = 0; i < int16.length; i++) {
    float32[i] = int16[i] / 32768;
  }
  return float32;
}

function createAudioCtx(preferredRate: number): AudioContext {
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) throw new Error('Tarayıcınız Web Audio API desteklemiyor.');
  try {
    return new Ctor({ sampleRate: preferredRate });
  } catch {
    return new Ctor();
  }
}

export function LiveVoicePartner({
  level,
  speechRate,
  onGainXp,
  onUnlockLiveBadge,
}: LiveVoicePartnerProps) {
  const [scenarioId, setScenarioId] = useState(LIVE_SCENARIOS[0].id);
  const [status, setStatus] = useState<'idle' | 'connecting' | 'connected' | 'error'>('idle');
  const [micMuted, setMicMuted] = useState(false);
  const [showTurkishSubtitles, setShowTurkishSubtitles] = useState(true);
  const [micLevel, setMicLevel] = useState(0);
  const [textInput, setTextInput] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [micWarning, setMicWarning] = useState<string | null>(null);
  const [transcripts, setTranscripts] = useState<LiveTranscriptLine[]>([]);

  const wsRef = useRef<WebSocket | null>(null);
  const micCtxRef = useRef<AudioContext | null>(null);
  const playCtxRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const activeSourcesRef = useRef<AudioBufferSourceNode[]>([]);
  const mutedRef = useRef(false);
  const connectTimerRef = useRef<number | null>(null);
  const statusRef = useRef<'idle' | 'connecting' | 'connected' | 'error'>('idle');

  useEffect(() => {
    mutedRef.current = micMuted;
  }, [micMuted]);

  useEffect(() => {
    statusRef.current = status;
  }, [status]);

  const stopPlaybackQueue = () => {
    for (const src of activeSourcesRef.current) {
      try {
        src.stop();
      } catch {
        // Ignore already stopped sources
      }
    }
    activeSourcesRef.current = [];
    if (playCtxRef.current) {
      nextStartTimeRef.current = playCtxRef.current.currentTime;
    }
  };

  const cleanupSession = () => {
    if (connectTimerRef.current) {
      window.clearTimeout(connectTimerRef.current);
      connectTimerRef.current = null;
    }
    stopPlaybackQueue();
    if (processorRef.current) {
      try {
        processorRef.current.disconnect();
      } catch {
        // Ignore
      }
      processorRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (micCtxRef.current && micCtxRef.current.state !== 'closed') {
      void micCtxRef.current.close().catch(() => {});
    }
    micCtxRef.current = null;
    if (playCtxRef.current && playCtxRef.current.state !== 'closed') {
      void playCtxRef.current.close().catch(() => {});
    }
    playCtxRef.current = null;
    if (wsRef.current) {
      try {
        wsRef.current.close();
      } catch {
        // Ignore
      }
      wsRef.current = null;
    }
    setMicLevel(0);
  };

  useEffect(() => {
    return () => cleanupSession();
  }, []);

  const appendTranscript = (speaker: 'Sen' | 'Partner', rawChunk: string, turnId?: number) => {
    if (!rawChunk || !rawChunk.trim()) return;
    setTranscripts((prev) => {
      const last = prev[prev.length - 1];
      const sameTurn =
        last &&
        last.speaker === speaker &&
        (turnId === undefined || last.turnId === undefined || last.turnId === turnId);
      if (sameTurn) {
        const merged = `${last.text}${rawChunk}`.replace(/\s+/g, ' ').trimStart();
        return [...prev.slice(0, -1), { ...last, turnId: turnId ?? last.turnId, text: merged }];
      }
      return [
        ...prev,
        {
          id: `${Date.now()}-${Math.random()}`,
          speaker,
          turnId,
          text: rawChunk.replace(/\s+/g, ' ').trimStart(),
        },
      ];
    });
  };

  const applyTurkishSubtitle = (
    speaker: 'Sen' | 'Partner',
    turnId: number | undefined,
    trText: string
  ) => {
    const cleanTr = trText.trim();
    if (!cleanTr) return;
    setTranscripts((prev) => {
      for (let i = prev.length - 1; i >= 0; i--) {
        const item = prev[i];
        if (item.speaker === speaker && (turnId === undefined || item.turnId === turnId)) {
          const next = [...prev];
          next[i] = { ...item, trText: cleanTr };
          return next;
        }
      }
      for (let i = prev.length - 1; i >= 0; i--) {
        if (prev[i].speaker === speaker) {
          const next = [...prev];
          next[i] = { ...prev[i], trText: cleanTr };
          return next;
        }
      }
      return prev;
    });
  };

  const schedulePcm24 = (base64: string) => {
    const ctx = playCtxRef.current;
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }
    const float32 = base64Pcm24ToFloat32(base64);
    const buffer = ctx.createBuffer(1, float32.length, 24000);
    buffer.getChannelData(0).set(float32);
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.connect(ctx.destination);

    const startAt = Math.max(ctx.currentTime + 0.015, nextStartTimeRef.current);
    src.start(startAt);
    nextStartTimeRef.current = startAt + buffer.duration;
    activeSourcesRef.current.push(src);
    src.onended = () => {
      activeSourcesRef.current = activeSourcesRef.current.filter((s) => s !== src);
    };
  };

  const handleStartLive = async () => {
    playTapSfx();
    cleanupSession();
    setErrorMsg(null);
    setMicWarning(null);
    setTranscripts([]);
    setMicMuted(false);
    setStatus('connecting');

    try {
      // Create playback context immediately inside click handler so browser autoplay permits audio
      const playCtx = createAudioCtx(24000);
      const micCtx = createAudioCtx(16000);
      playCtxRef.current = playCtx;
      micCtxRef.current = micCtx;
      nextStartTimeRef.current = playCtx.currentTime;
      void playCtx.resume().catch(() => {});
      void micCtx.resume().catch(() => {});

      const selectedScenario =
        LIVE_SCENARIOS.find((s) => s.id === scenarioId)?.title || 'Serbest Almanca Sohbet';
      const voice = getStudioVoice();
      const wsProto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const wsUrl = `${wsProto}//${window.location.host}/api/live?level=${encodeURIComponent(level)}&voice=${encodeURIComponent(voice)}&scenario=${encodeURIComponent(selectedScenario)}`;

      // Start WebSocket connection AND microphone permission request simultaneously
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      connectTimerRef.current = window.setTimeout(() => {
        if (statusRef.current === 'connecting') {
          setErrorMsg(
            'Canlı ses sunucusuna bağlanırken zaman aşımı oluştu. Lütfen tekrar deneyin.'
          );
          setStatus('error');
          cleanupSession();
        }
      }, 12000);

      let micReady = false;
      let wsOpen = false;
      let micStream: MediaStream | null = null;
      let audioPipelineStarted = false;

      const startAudioPipelineIfReady = () => {
        if (audioPipelineStarted || !wsOpen || !micReady || !micStream) return;
        audioPipelineStarted = true;

        const source = micCtx.createMediaStreamSource(micStream);
        const processor = micCtx.createScriptProcessor(1024, 1, 1);
        processorRef.current = processor;

        processor.onaudioprocess = (e) => {
          const rawInput = e.inputBuffer.getChannelData(0);
          let peak = 0;
          for (let i = 0; i < rawInput.length; i++) {
            const abs = Math.abs(rawInput[i]);
            if (abs > peak) peak = abs;
          }
          setMicLevel(mutedRef.current ? 0 : Math.min(1, peak * 3));

          if (!mutedRef.current && ws.readyState === WebSocket.OPEN) {
            const pcm16k = resampleTo16k(rawInput, micCtx.sampleRate);
            const b64 = float32ToPcm16Base64(pcm16k);
            ws.send(JSON.stringify({ type: 'audio', data: b64 }));
          }
        };

        // Route through silent gain so mic monitor echo doesn't play back to speakers
        const silentGain = micCtx.createGain();
        silentGain.gain.value = 0;
        source.connect(processor);
        processor.connect(silentGain);
        silentGain.connect(micCtx.destination);
      };

      ws.onopen = () => {
        wsOpen = true;
        startAudioPipelineIfReady();
      };

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(String(event.data)) as {
            type?: string;
            data?: string;
            text?: string;
            turnId?: number;
            speaker?: 'Sen' | 'Partner';
            trText?: string;
            message?: string;
          };
          if (msg.type === 'ready') {
            if (connectTimerRef.current) {
              window.clearTimeout(connectTimerRef.current);
              connectTimerRef.current = null;
            }
            setStatus('connected');
            onUnlockLiveBadge();
            onGainXp(25);
          } else if (msg.type === 'audio' && msg.data) {
            schedulePcm24(msg.data);
          } else if (msg.type === 'inputTranscript' && msg.text) {
            appendTranscript('Sen', msg.text, msg.turnId);
          } else if (msg.type === 'outputTranscript' && msg.text) {
            appendTranscript('Partner', msg.text, msg.turnId);
          } else if (msg.type === 'subtitleTr' && msg.trText && msg.speaker) {
            applyTurkishSubtitle(msg.speaker, msg.turnId, msg.trText);
          } else if (msg.type === 'interrupted') {
            stopPlaybackQueue();
          } else if (msg.type === 'error') {
            if (connectTimerRef.current) {
              window.clearTimeout(connectTimerRef.current);
              connectTimerRef.current = null;
            }
            setErrorMsg(msg.message || 'Canlı oturumda bir hata oluştu.');
            setStatus('error');
            cleanupSession();
          }
        } catch {
          // Ignore malformed WS message
        }
      };

      ws.onerror = () => {
        setErrorMsg('Canlı ses bağlantısı kurulamadı. Lütfen tekrar deneyin.');
        setStatus('error');
        cleanupSession();
      };

      ws.onclose = () => {
        if (wsRef.current === ws) {
          cleanupSession();
          setStatus((prev) => (prev === 'error' ? 'error' : 'idle'));
        }
      };

      if (navigator.mediaDevices?.getUserMedia) {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({
            audio: {
              echoCancellation: true,
              noiseSuppression: true,
              autoGainControl: true,
            },
          });

          if (wsRef.current !== ws) {
            stream.getTracks().forEach((t) => t.stop());
            return;
          }

          streamRef.current = stream;
          micStream = stream;
          micReady = true;
          startAudioPipelineIfReady();
        } catch {
          if (wsRef.current === ws) {
            setMicMuted(true);
            setMicWarning(
              'Mikrofon erişimi açılamadı; sesli dinlemeye ve aşağıdaki alandan yazılı yanıt göndermeye devam edebilirsiniz.'
            );
          }
        }
      } else {
        setMicMuted(true);
        setMicWarning(
          'Tarayıcı mikrofon API erişimi bulunamadı; sesli dinleme ve yazılı yanıt modu aktif.'
        );
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Canlı ses oturumu başlatılamadı. Lütfen tekrar deneyin.'
      );
      setStatus('error');
      cleanupSession();
    }
  };

  const handleStopLive = () => {
    playTapSfx();
    cleanupSession();
    setStatus('idle');
  };

  const handleSendTextTurn = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = textInput.trim();
    if (!clean || !wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) return;
    playTapSfx();
    wsRef.current.send(JSON.stringify({ type: 'text', text: clean }));
    appendTranscript('Sen', clean);
    setTextInput('');
  };

  const waveBars = [0.35, 0.7, 0.95, 1.0, 0.8, 0.55, 0.9, 0.65, 0.4];
  const latestLine = transcripts[transcripts.length - 1];
  const latestPartnerLine = [...transcripts].reverse().find((l) => l.speaker === 'Partner');
  const activeSubtitleLine = latestLine || latestPartnerLine;

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              Canlı Sesli Almanca Konuşma Partneri ({level})
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Gerçek zamanlı mikrofon görüşmesi yapın: Partneriniz saniyeler içinde Hochdeutsch ile
              sizi karşılar, canlı Almanca ve Türkçe altyazı ile akışı anında takip edebilirsiniz.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playTapSfx();
                setShowTurkishSubtitles((v) => !v);
              }}
              className={`tactile-btn inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold ${
                showTurkishSubtitles
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:border-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-300'
                  : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <Languages className="h-4 w-4" />
              <span>{showTurkishSubtitles ? 'TR Altyazı Açık' : 'TR Altyazı Kapalı'}</span>
            </button>

            {status === 'connected' || status === 'connecting' ? (
              <>
                <button
                  type="button"
                  onClick={() => setMicMuted((m) => !m)}
                  className={`tactile-btn inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold ${
                    micMuted
                      ? 'border-amber-500 bg-amber-50 text-amber-800 dark:border-amber-500 dark:bg-amber-950/50 dark:text-amber-300'
                      : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {micMuted ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                  <span>{micMuted ? 'Mikrofon Kapalı' : 'Mikrofon Açık'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleStopLive}
                  className="tactile-btn inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700"
                >
                  <PhoneOff className="h-4 w-4" />
                  <span>Görüşmeyi Bitir</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => void handleStartLive()}
                className="tactile-btn inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <Radio className="h-4 w-4" />
                <span>Canlı Görüşmeyi Başlat (+25 XP)</span>
              </button>
            )}
          </div>
        </div>

        <div className="mt-5">
          <p className="mb-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
            1. Konuşma Senaryosu Seçin
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {LIVE_SCENARIOS.map((sc) => {
              const active = sc.id === scenarioId;
              return (
                <button
                  key={sc.id}
                  type="button"
                  disabled={status === 'connected' || status === 'connecting'}
                  onClick={() => {
                    playTapSfx();
                    setScenarioId(sc.id);
                  }}
                  className={`tactile-tile rounded-xl border p-3.5 text-left disabled:opacity-60 ${
                    active
                      ? 'border-sky-600 bg-sky-50/70 dark:border-sky-500 dark:bg-sky-950/50'
                      : 'border-slate-200 bg-slate-50/60 hover:border-sky-300 dark:border-slate-800 dark:bg-slate-800/40'
                  }`}
                >
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{sc.title}</p>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{sc.desc}</p>
                </button>
              );
            })}
          </div>
        </div>

        {status === 'connected' && (
          <div className="mt-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-800 dark:bg-emerald-950/30">
              <div className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-600 dark:bg-emerald-400" />
                <div>
                  <p className="text-sm font-bold text-emerald-950 dark:text-emerald-200">
                    Canlı Ses Bağlantısı Aktif ({level})
                  </p>
                  <p className="text-xs text-emerald-800 dark:text-emerald-300">
                    Doğrudan mikrofonunuza Almanca konuşun — partneriniz anlık sesli yanıt verir.
                  </p>
                </div>
              </div>

              <div className="flex h-7 items-end gap-1" aria-hidden="true">
                {waveBars.map((mult, idx) => {
                  const h = Math.max(20, Math.min(100, Math.round(20 + micLevel * 80 * mult)));
                  return (
                    <span
                      key={idx}
                      className="w-1.5 rounded-full bg-emerald-600 transition-[height] duration-75 dark:bg-emerald-400"
                      style={{ height: `${h}%` }}
                    />
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-950 px-4 py-3.5 text-white shadow-sm dark:border-slate-700">
              <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                <span>
                  Canlı Altyazı • {activeSubtitleLine ? activeSubtitleLine.speaker : 'Partner'}
                </span>
                <span>DE {showTurkishSubtitles ? '→ TR' : ''}</span>
              </div>
              {activeSubtitleLine ? (
                <div className="mt-1.5 space-y-1">
                  <p className="text-sm font-semibold leading-snug text-white sm:text-base">
                    {activeSubtitleLine.text}
                  </p>
                  {showTurkishSubtitles && (
                    <p className="text-xs leading-snug text-emerald-300 sm:text-sm">
                      {activeSubtitleLine.trText || 'Türkçe altyazı hazırlanıyor...'}
                    </p>
                  )}
                </div>
              ) : (
                <p className="mt-1.5 text-xs text-slate-400">
                  Partneriniz konuşmaya başladığında Almanca ve Türkçe altyazı burada anlık akacak.
                </p>
              )}
            </div>

            <form onSubmit={handleSendTextTurn} className="flex items-center gap-2">
              <input
                type="text"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                placeholder="İsterseniz Almanca veya Türkçe kısa bir mesaj da gönderebilirsiniz..."
                className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
              <button
                type="submit"
                disabled={!textInput.trim()}
                className="tactile-btn inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-40 dark:bg-sky-500 dark:text-slate-950"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Gönder</span>
              </button>
            </form>
          </div>
        )}

        {status === 'connecting' && (
          <div className="mt-5 rounded-xl border border-sky-200 bg-sky-50/70 p-4 text-xs font-semibold text-sky-900 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-200">
            Mikrofon hazırlanıyor ve canlı ses stüdyosuna bağlanılıyor...
          </div>
        )}

        {micWarning && (
          <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs font-medium text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200">
            {micWarning}
          </div>
        )}

        {errorMsg && (
          <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs font-medium text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200">
            {errorMsg}
          </div>
        )}

        {transcripts.length > 0 && (
          <div className="mt-6 space-y-2.5 border-t border-slate-200 pt-5 dark:border-slate-800">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Canlı Konuşma Dökümü {showTurkishSubtitles ? '(Almanca + Türkçe Altyazı)' : ''}
            </p>
            <div className="max-h-72 space-y-2.5 overflow-y-auto pr-1">
              {transcripts.map((line) => (
                <div
                  key={line.id}
                  className={`flex items-start justify-between gap-3 rounded-xl border p-3 text-xs ${
                    line.speaker === 'Sen'
                      ? 'border-sky-200 bg-sky-50/50 dark:border-sky-900 dark:bg-sky-950/30'
                      : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/50'
                  }`}
                >
                  <div>
                    <p className="font-bold text-slate-900 dark:text-slate-100">{line.speaker}</p>
                    <p className="mt-0.5 leading-relaxed text-slate-800 dark:text-slate-200">
                      {line.text}
                    </p>
                    {showTurkishSubtitles && line.trText && (
                      <p className="mt-1 border-l-2 border-emerald-500 pl-2 text-[11px] leading-relaxed text-emerald-800 dark:text-emerald-300">
                        {line.trText}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => speakGerman(line.text, speechRate)}
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                    aria-label="Cümleyi tekrar dinle"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
