import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Loader2,
  MessageSquare,
  RotateCcw,
  Send,
  Volume2,
  X,
} from 'lucide-react';
import { speakGerman } from '../utils/audio';
import { playTapSfx } from '../utils/soundFx';
import { AppLevel } from './Header';

export type TutorPersona = 'tutor' | 'conversation' | 'exam';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

export interface TutorLearningContext {
  currentUnitTitle?: string;
  completedUnitsCount?: number;
  streakCount?: number;
  weakWords?: string[];
}

interface TutorChatDrawerProps {
  level: AppLevel;
  speechRate: number;
  learningContext?: TutorLearningContext;
}

interface PersonaConfig {
  id: TutorPersona;
  label: string;
  subtitle: string;
  welcome: string;
  starters: string[];
}

const PERSONAS_BY_LEVEL: Record<AppLevel, PersonaConfig[]> = {
  A1: [
    {
      id: 'tutor',
      label: 'A1 Öğretmen',
      subtitle: 'Gramer, artikel ve kelime sorularını Türkçe açıklar',
      welcome:
        'Merhaba! Ben DeutschAkademie A1 Almanca Öğretmenin. Artikel (der/die/das), cümle dizilimi, fiil çekimi veya anlamadığın herhangi bir konuyu Türkçe sorabilirsin.',
      starters: [
        'der, die, das nasıl kolay ayırt edilir?',
        'Akkusativ ile Dativ farkını basitçe anlat',
        '"Ben Berlin\'de yaşıyorum" Almanca nasıl söylenir?',
      ],
    },
    {
      id: 'conversation',
      label: 'Konuşma Partneri',
      subtitle: 'Seninle basit Almanca sohbet eder ve Türkçe çevirir',
      welcome:
        'Hallo! Wie geht es dir heute? (Merhaba! Bugün nasılsın?) Benimle basit A1 Almanca veya Türkçe-Almanca karışık sohbet edebilirsin.',
      starters: [
        'Hallo! Mir geht es gut. Und dir?',
        'Benimle kafede sipariş verme diyaloğu yap',
        'Süpermarkette alışveriş pratiği yapalım',
      ],
    },
    {
      id: 'exam',
      label: 'Goethe A1 Koçu',
      subtitle: 'A1 mektup yazma ve konuşma sınavı hazırlığı',
      welcome:
        'Goethe A1 Sınav Koçuna hoş geldin. Yazdığın kısa A1 mektupları kontrol edebilirim ya da seninle sınavın Sprechen bölümünü çalışabiliriz.',
      starters: [
        'Kendimi tanıtan 4 cümlemi kontrol eder misin?',
        'Bana Goethe A1 Schreiben için kısa bir örnek soru ver',
        'Sprechen Bölüm 2 için kelime kartı sorusu sor',
      ],
    },
  ],
  A2: [
    {
      id: 'tutor',
      label: 'A2 Öğretmen',
      subtitle: 'Yan cümleler, sıfat çekimi ve zamanları Türkçe açıklar',
      welcome:
        'Merhaba! Ben DeutschAkademie A2 Almanca Öğretmenin. Yan cümleler (weil/dass/obwohl), Präteritum, Konjunktiv II, Passiv veya sıfat çekimi hakkında dilediğini Türkçe sorabilirsin.',
      starters: [
        '"weil" ile "denn" arasındaki cümle dizilimi farkı nedir?',
        'Geçmişte "wenn" mi yoksa "als" mı kullanılır?',
        'Belirli artikel sonrası sıfat çekimini kısaca özetle',
      ],
    },
    {
      id: 'conversation',
      label: 'A2 Partneri',
      subtitle: 'Günlük A2 Almanca sohbet eder, bağlaç ve tepkileri öğretir',
      welcome:
        'Hallo! Schön, dass du heute Zeit hast. (Merhaba! Bugün vaktin olmasına sevindim.) İş, seyahat, tatil veya günlük planlar üzerine A2 Almanca sohbet edebiliriz.',
      starters: [
        'Am Wochenende war ich in Berlin, weil das Wetter schön war.',
        'Benimle iş görüşmesi (Vorstellungsgespräch) provası yap',
        'Otelde oda değiştirme diyaloğu yapalım',
      ],
    },
    {
      id: 'exam',
      label: 'Goethe A2 Koçu',
      subtitle: 'A2 e-posta/SMS yazma ve ortak planlama (Sprechen)',
      welcome:
        'Goethe A2 Sınav Koçuna hoş geldin. Yazdığın A2 e-postalarını/SMS’lerini kontrol edebilirim ya da Sprechen Teil 3 (ortak etkinlik planlama) pratiği yapabiliriz.',
      starters: [
        'Bana Goethe A2 Schreiben (SMS veya E-Mail) görevi ver',
        'Sprechen Teil 3 için hafta sonu gezisi planlayalım',
        'Kibar bir şikayet e-postası için 3 temel A2 kalıbı ver',
      ],
    },
  ],
  B1: [
    {
      id: 'tutor',
      label: 'B1 Öğretmen',
      subtitle: 'Relativsatz, Plusquamperfekt, Konjunktiv II & iş dili',
      welcome:
        'Merhaba! Ben DeutschAkademie B1 Öğretmenin. Relativsätze, Passiv Präteritum, N-Deklination, TeKaMoLo, ikili bağlaçlar (je...desto, weder...noch) ve resmi/iş Almancası konularında her detayı sorabilirsin.',
      starters: [
        'Türklerin en çok karıştırdığı Relativsatz ile dass farkı nedir?',
        'N-Deklination hangi kelimelere uygulanır?',
        'TeKaMoLo cümle içi zarf sırasını örnekle göster',
      ],
    },
    {
      id: 'conversation',
      label: 'B1 Partneri',
      subtitle: 'Akıcı iş, doktor, belediye ve fikir tartışması pratiği',
      welcome:
        'Guten Tag! Schön, dass wir uns heute unterhalten können. İş görüşmesi, kiralık daire, resmi işlemler veya güncel konular üzerine akıcı B1 Almanca konuşabiliriz.',
      starters: [
        'Benimle iş görüşmesi (Vorstellungsgespräch) simülasyonu yap',
        'Ev sahibine bozuk kalorifer için resmi itiraz yazalım',
        'Homeoffice avantajları üzerine B1 tartışması yapalım',
      ],
    },
    {
      id: 'exam',
      label: 'Goethe B1 Koçu',
      subtitle: 'Forum görüş yazısı, sunum (Teil 2) ve tam sınav rubriği',
      welcome:
        'Goethe B1 Sınav Koçuna hoş geldin. Schreiben Aufgabe 1–3 metinlerini resmi rubriğe göre puanlayabilirim veya Sprechen Teil 2 sunumunu adım adım kurgulayabiliriz.',
      starters: [
        'Bana Goethe B1 Schreiben Aufgabe 2 (Forum) konusu ver',
        'Sprechen Teil 2 sunumu için 5 aşamalı iskelet çıkar',
        'Aufgabe 3 resmi özür mektubu için puan getiren kalıplar ver',
      ],
    },
  ],
};

function getStorageKey(level: AppLevel) {
  if (level === 'B1') return 'dm_tutor_chat_b1_v1';
  if (level === 'A2') return 'dm_tutor_chat_a2_v1';
  return 'dm_tutor_chat_v1';
}

function loadSavedChats(level: AppLevel): Record<TutorPersona, ChatMessage[]> {
  const empty: Record<TutorPersona, ChatMessage[]> = {
    tutor: [],
    conversation: [],
    exam: [],
  };
  try {
    const raw = localStorage.getItem(getStorageKey(level));
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Partial<Record<TutorPersona, ChatMessage[]>>;
    return {
      tutor: Array.isArray(parsed.tutor) ? parsed.tutor : [],
      conversation: Array.isArray(parsed.conversation) ? parsed.conversation : [],
      exam: Array.isArray(parsed.exam) ? parsed.exam : [],
    };
  } catch {
    return empty;
  }
}

export function TutorChatDrawer({
  level,
  speechRate,
  learningContext,
}: TutorChatDrawerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [persona, setPersona] = useState<TutorPersona>('tutor');
  const [chatsByPersona, setChatsByPersona] = useState<Record<TutorPersona, ChatMessage[]>>(() =>
    loadSavedChats(level)
  );
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  const personas = PERSONAS_BY_LEVEL[level];
  const currentPersona = personas.find((p) => p.id === persona) || personas[0];
  const messages = chatsByPersona[persona];

  useEffect(() => {
    setChatsByPersona(loadSavedChats(level));
    setErrorMsg(null);
  }, [level]);

  useEffect(() => {
    try {
      localStorage.setItem(getStorageKey(level), JSON.stringify(chatsByPersona));
    } catch {
      // Ignore storage quota errors
    }
  }, [chatsByPersona, level]);

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, messages.length, isLoading, persona]);

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || isLoading) return;

    playTapSfx();
    setErrorMsg(null);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text,
    };

    const nextHistory = [...messages, userMsg];
    setChatsByPersona((prev) => ({
      ...prev,
      [persona]: nextHistory,
    }));
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          level,
          persona,
          model: 'gemini-4-hydrogen',
          learningContext,
          messages: nextHistory.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };
      if (!response.ok || !data.reply) {
        throw new Error(data.error || 'Yanıt alınamadı. Lütfen tekrar deneyin.');
      }

      const modelMsg: ChatMessage = {
        id: `m-${Date.now()}`,
        role: 'model',
        text: data.reply,
      };

      setChatsByPersona((prev) => ({
        ...prev,
        [persona]: [...nextHistory, modelMsg],
      }));
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Bağlantı hatası oluştu.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    playTapSfx();
    setErrorMsg(null);
    setChatsByPersona((prev) => ({
      ...prev,
      [persona]: [],
    }));
  };

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          onClick={() => {
            playTapSfx();
            setIsOpen(true);
            setTimeout(() => inputRef.current?.focus(), 80);
          }}
          className="tactile-btn fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-xs font-semibold text-white shadow-lg transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 print:hidden sm:right-6 sm:bottom-6 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
        >
          <MessageSquare className="h-4 w-4" />
          <span className="whitespace-nowrap">{level} Almanca Koça Sor</span>
        </button>
      )}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-white print:hidden sm:inset-auto sm:right-5 sm:bottom-5 sm:h-[600px] sm:max-h-[calc(100vh-2.5rem)] sm:w-[420px] sm:rounded-2xl sm:border sm:border-slate-200 sm:shadow-2xl dark:bg-slate-950 sm:dark:border-slate-800"
          role="dialog"
          aria-label={`${level} Almanca Koçu Sohbeti`}
        >
          <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800">
            <div>
              <h2 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                DeutschAkademie {level} Koçu
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {currentPersona.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleClearChat}
                title="Sohbeti temizle"
                aria-label="Sohbeti temizle"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Sohbeti kapat"
                aria-label="Sohbeti kapat"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="border-b border-slate-200 bg-slate-50/70 px-3 py-2 dark:border-slate-800 dark:bg-slate-900/60">
            <div className="grid grid-cols-3 gap-1 rounded-lg bg-slate-200/70 p-0.5 dark:bg-slate-800">
              {personas.map((p) => {
                const active = p.id === persona;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      playTapSfx();
                      setPersona(p.id);
                      setErrorMsg(null);
                    }}
                    className={`rounded-md px-2 py-1.5 text-[11px] font-semibold whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
              {currentPersona.welcome}
            </div>

            {messages.length === 0 && (
              <div className="space-y-1.5 pt-1">
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Hızlı başlangıç soruları:
                </p>
                {currentPersona.starters.map((starter) => (
                  <button
                    key={starter}
                    type="button"
                    onClick={() => void sendMessage(starter)}
                    className="tactile-tile block w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-left text-xs font-medium text-slate-700 transition-colors hover:border-sky-400 hover:bg-sky-50/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-600"
                  >
                    {starter}
                  </button>
                ))}
              </div>
            )}

            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                      isUser
                        ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                        : 'border border-slate-200 bg-white text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
                    }`}
                  >
                    <p>{msg.text}</p>
                    {!isUser && (
                      <div className="mt-2 flex justify-end border-t border-slate-100 pt-1.5 dark:border-slate-800">
                        <button
                          type="button"
                          onClick={() => speakGerman(msg.text, speechRate)}
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-sky-700 dark:text-slate-400 dark:hover:text-sky-400"
                        >
                          <Volume2 className="h-3 w-3" />
                          <span>Sesli Dinle</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-sky-600 dark:text-sky-400" />
                  <span>Yanıt hazırlanıyor...</span>
                </div>
              </div>
            )}

            {errorMsg && (
              <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage(input);
            }}
            className="border-t border-slate-200 p-3 dark:border-slate-800"
          >
            <div className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    void sendMessage(input);
                  }
                }}
                placeholder="Almanca veya Türkçe sorunuzu yazın..."
                className="max-h-28 min-h-[40px] flex-1 resize-none rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                aria-label="Mesaj gönder"
                className="tactile-btn inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-600 text-white transition-colors hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
