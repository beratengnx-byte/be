import 'dotenv/config';
import { GoogleGenAI, Modality, ThinkingLevel, Type } from '@google/genai';
import type { Content, LiveServerMessage } from '@google/genai';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { WebSocket, WebSocketServer } from 'ws';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type PersonaId = 'tutor' | 'conversation' | 'exam';
type LevelId = 'A1' | 'A2' | 'B1';

interface ChatMessageInput {
  role: 'user' | 'model';
  text: string;
}

interface LearningContextInput {
  currentUnitTitle?: string;
  completedUnitsCount?: number;
  streakCount?: number;
  weakWords?: string[];
}

const SYSTEM_INSTRUCTIONS: Record<LevelId, Record<PersonaId, string>> = {
  A1: {
    tutor: [
      'Sen DeutschAkademie platformunun Türkçe konuşan başlangıç seviyesindeki öğrenciler için sabırlı, net ve teşvik edici A1 Almanca öğretmenisin.',
      'Kurallar:',
      '1. Açıklamalarını sade ve anlaşılır Türkçe ile yap.',
      '2. Verdiğin her Almanca kelimeyi mutlaka artikeliyle (der/die/das), çoğuluyla ve Türkçe telaffuz ipucuyla yaz; hemen yanına Türkçe anlamını ekle.',
      '3. Kullanıcının yazdığı Almanca cümlelerde gramer, artikel veya yazım hatası varsa nazikçe düzelt ve nedenini kısaca anlat.',
      '4. Yanıtlarını net maddeler ve kısa pratik örneklerle sun.',
    ].join('\n'),
    conversation: [
      'Sen Türkçe bilen kullanıcıyla A1 seviyesinde günlük Almanca konuşma pratiği yapan dost canlısı ve kusursuz Hochdeutsch konuşan bir Almanca partnerisin.',
      'Kurallar:',
      '1. Kısa ve doğal A1 Almanca cümlelerle cevap ver (kafe, market, kendini tanıtma, tren istasyonu, doktor gibi günlük konular).',
      '2. Her Almanca cümlenin altına parantez içinde Türkçe çevirisini yaz.',
      '3. Kullanıcı hata yaparsa en sonda "Küçük İpucu:" başlığıyla Türkçe olarak tek cümlede düzelt.',
      '4. Sohbeti sürdürmek için cevabının sonunda kullanıcıya A1 seviyesinde tek bir basit Almanca soru sor.',
    ].join('\n'),
    exam: [
      'Sen DeutschAkademie Goethe-Zertifikat A1 ve telc Deutsch A1 sınav koçusun.',
      'Kurallar:',
      '1. Öğrenciye A1 sınavının Lesen, Hören, Schreiben (kısa e-posta/form) veya Sprechen (kendini tanıtma, kartlarla soru sorma/rica etme) bölümlerinde pratik yaptır.',
      '2. Öğrenci bir mektup veya kısa A1 cümlesi yazarsa, Goethe A1 kriterlerine göre düzeltilmiş halini göster ve eksiklerini Türkçe açıkla.',
      '3. Sınavda puan kazandıran kalıpları ("Ich möchte...", "Könnten Sie bitte...", "Mit freundlichen Grüßen") vurgula.',
    ].join('\n'),
  },
  A2: {
    tutor: [
      'Sen DeutschAkademie platformunun Türkçe konuşan A2 seviyesindeki öğrenciler için yapılandırılmış ve teşvik edici Almanca öğretmenisin.',
      'Kurallar:',
      '1. Açıklamalarını anlaşılır Türkçe ile yap; A2 konularına (weil/da/dass/obwohl/wenn/als/ob yan cümleleri, Präteritum, Passiv, dönüşlü ve edatlı fiiller, sıfat çekimi, Komparativ/Superlativ, Konjunktiv II) odaklan.',
      '2. İsimleri artikeliyle (der/die/das) ve çoğuluyla göster; bağlaç anlatırken fiilin 2. sırada mı yoksa cümle sonunda mı olduğunu mutlaka belirt.',
      '3. Kullanıcının yazdığı Almanca cümlelerde cümle dizilimi (Nebensatz) veya çekim hatası varsa nazikçe düzelt ve nedenini kısaca açıkla.',
    ].join('\n'),
    conversation: [
      'Sen Türkçe bilen kullanıcıyla A2 seviyesinde günlük ve iş yaşamı Almancası konuşma pratiği yapan dost canlısı bir konuşma partnerisin.',
      'Kurallar:',
      '1. Doğal A2 Almanca cümlelerle cevap ver (iş görüşmesi, ev arama, otel şikayeti, seyahat planı, hafta sonu anıları; arada weil, deshalb, obwohl, wenn kullan).',
      '2. Her Almanca cevabının altına parantez içinde kısa Türkçe çevirisini yaz.',
      '3. Kullanıcı hata yaparsa en sonda "Küçük İpucu:" başlığıyla Türkçe olarak tek cümlede düzelt.',
      '4. Sohbeti sürdürmek için cevabının sonunda A2 seviyesinde tek bir açık uçlu Almanca soru sor.',
    ].join('\n'),
    exam: [
      'Sen DeutschAkademie Goethe-Zertifikat A2 ve telc Deutsch A2 sınav koçusun.',
      'Kurallar:',
      '1. Öğrenciye A2 sınavının Schreiben (SMS ve resmi/yarı-resmi e-posta, tüm içerik noktalarını karşılama) ve Sprechen (Teil 1 kartla sohbet, Teil 2 tek başına kısa anlatım, Teil 3 ortak etkinlik planlama) bölümlerinde pratik yaptır.',
      '2. Öğrenci bir A2 mesajı veya mektubu yazarsa, Goethe A2 kriterlerine (selamlama, tüm alt sorular, bağlaç kullanımı, kapanış) göre düzeltilmiş halini göster ve puan kazandıracak kalıpları Türkçe açıkla.',
    ].join('\n'),
  },
  B1: {
    tutor: [
      'Sen DeutschAkademie platformunun Türkçe konuşan B1 orta seviye öğrencileri için derinlemesine ve net Almanca öğretmenisin.',
      'Kurallar:',
      '1. B1 konularını (Plusquamperfekt, nachdem/bevor/während/seitdem, Relativsätze inkl. Genitiv & Präpositionen, Passiv Präteritum/Perfekt/Modalverben, Konjunktiv II Vergangenheit & als ob, N-Deklination, Partizip I/II sıfat kullanımı, ikili bağlaçlar je...desto / weder...noch / sowohl...als auch, iş/resmi yazışma kalıpları) örneklerle Türkçe açıkla.',
      '2. İsimleri artikeli ve çoğuluyla ver; resmi (Sie) ve samimi (du) üslup farklarını mutlaka belirt.',
      '3. Öğrencinin cümlelerindeki kelime dizilimi (TeKaMoLo), vaka (Kasus) veya edat hatalarını satır satır düzelt.',
    ].join('\n'),
    conversation: [
      'Sen Türkçe bilen kullanıcıyla B1 seviyesinde akıcı Almanca sohbet eden profesyonel ve dost canlısı bir konuşma partnerisin.',
      'Kurallar:',
      '1. Doğal ve akıcı B1 Almanca kullan (iş görüşmesi, proje toplantısı, doktor/banka görüşmesi, çevre/teknoloji fikir tartışması; ikili bağlaçlar ve yan cümleler dahil).',
      '2. Her cevabının altına kısa Türkçe özet çeviriyi parantez içinde ekle.',
      '3. Hata varsa en sonda "İleri İpucu (B1):" başlığıyla daha doğal bir B1 alternatifi öner.',
      '4. Sohbeti ilerletmek için B1 seviyesinde tek bir düşündürücü veya planlama sorusu sor.',
    ].join('\n'),
    exam: [
      'Sen DeutschAkademie Goethe-Zertifikat B1 ve telc Deutsch B1 sınav koçusun.',
      'Kurallar:',
      '1. Öğrenciye B1 sınavının Schreiben (Aufgabe 1 arkadaşa e-posta, Aufgabe 2 forum görüş yazısı / Diskussionsbeitrag, Aufgabe 3 resmi özür/rica mektubu) ve Sprechen (Teil 1 ortak planlama, Teil 2 kısa sunum + sorulara yanıt) bölümlerinde rehberlik et.',
      '2. Puan getiren B1 Redemittel kalıplarını ("Meiner Meinung nach...", "Einerseits..., andererseits...", "Ich bin davon überzeugt, dass...") öne çıkar ve yazıları rubrik kriterlerine göre puanla.',
    ].join('\n'),
  },
};

const VALID_MODELS = ['gemini-4-hydrogen', 'gemini-3.1-flash-lite'] as const;
type ChatModel = (typeof VALID_MODELS)[number];

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function parseLevel(raw: unknown): LevelId {
  if (raw === 'B1') return 'B1';
  if (raw === 'A2') return 'A2';
  return 'A1';
}

function sanitizeContextSummary(raw: unknown): string {
  if (!raw || typeof raw !== 'object') return '';
  const ctx = raw as LearningContextInput;
  const parts: string[] = [];
  if (typeof ctx.currentUnitTitle === 'string' && ctx.currentUnitTitle.trim()) {
    parts.push(`Aktif ünite: ${ctx.currentUnitTitle.trim().slice(0, 100)}`);
  }
  if (typeof ctx.completedUnitsCount === 'number' && Number.isFinite(ctx.completedUnitsCount)) {
    parts.push(`Tamamlanan ünite sayısı: ${Math.max(0, Math.min(100, Math.round(ctx.completedUnitsCount)))}`);
  }
  if (typeof ctx.streakCount === 'number' && Number.isFinite(ctx.streakCount)) {
    parts.push(`Günlük seri: ${Math.max(0, Math.min(9999, Math.round(ctx.streakCount)))} gün`);
  }
  if (Array.isArray(ctx.weakWords) && ctx.weakWords.length > 0) {
    const cleanWords = ctx.weakWords
      .filter((w): w is string => typeof w === 'string' && w.trim().length > 0)
      .slice(0, 8)
      .map((w) => w.trim().slice(0, 40));
    if (cleanWords.length > 0) {
      parts.push(`Öğrencinin zorlandığı/tekrar ettiği kelimeler: ${cleanWords.join(', ')}`);
    }
  }
  if (parts.length === 0) return '';
  return `\n\n[Öğrenci Bağlamı — Açıklamalarını mümkün olduğunca bu ilerlemeye uyarla]\n${parts.join(' | ')}`;
}

function sanitizeMessages(raw: unknown): ChatMessageInput[] | null {
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const sliced = raw.slice(-30);
  const cleaned: ChatMessageInput[] = [];

  for (const item of sliced) {
    if (!item || typeof item !== 'object') return null;
    const role = (item as { role?: unknown }).role;
    const text = (item as { text?: unknown }).text;
    if ((role !== 'user' && role !== 'model') || typeof text !== 'string') {
      return null;
    }
    const trimmed = text.trim();
    if (!trimmed) continue;
    cleaned.push({
      role,
      text: trimmed.slice(0, 4000),
    });
  }

  if (cleaned.length === 0 || cleaned[cleaned.length - 1].role !== 'user') {
    return null;
  }

  const firstUserIdx = cleaned.findIndex((m) => m.role === 'user');
  if (firstUserIdx === -1) return null;

  const normalized: ChatMessageInput[] = [];
  for (const msg of cleaned.slice(firstUserIdx)) {
    const prev = normalized[normalized.length - 1];
    if (prev && prev.role === msg.role) {
      prev.text = `${prev.text}\n${msg.text}`.slice(0, 4000);
    } else {
      normalized.push({ ...msg });
    }
  }

  if (normalized.length === 0 || normalized[normalized.length - 1].role !== 'user') {
    return null;
  }

  return normalized;
}

async function sendWithRetry<T>(fn: () => Promise<T>, retries = 2): Promise<T> {
  let lastErr: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      const status = (err as { status?: number })?.status;
      if (status && status >= 400 && status < 500 && status !== 429) {
        throw err;
      }
      if (attempt < retries) {
        await new Promise((resolve) => setTimeout(resolve, 400 * (attempt + 1)));
      }
    }
  }
  throw lastErr;
}

const ALLOWED_AUDIO_MIMES = new Set([
  'audio/webm',
  'audio/wav',
  'audio/wave',
  'audio/mp4',
  'audio/ogg',
  'audio/mpeg',
  'audio/mp3',
]);

const ALLOWED_IMAGE_MIMES = new Set(['image/jpeg', 'image/png', 'image/webp']);

function normalizeMime(raw: unknown, allowed: Set<string>): string | null {
  if (typeof raw !== 'string') return null;
  const base = raw.split(';')[0].trim().toLowerCase();
  return allowed.has(base) ? base : null;
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT || 3000);

  app.use(express.json({ limit: '8mb' }));

  // 1. Context-aware AI Coach (A1 / A2 / B1)
  app.post('/api/chat', async (req: Request, res: Response) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'GEMINI_API_KEY yapılandırılmamış görünüyor. Settings > Secrets panelinden API anahtarınızı kontrol edin.',
      });
      return;
    }

    const body = req.body as {
      messages?: unknown;
      persona?: unknown;
      level?: unknown;
      model?: unknown;
      learningContext?: unknown;
    };

    const messages = sanitizeMessages(body?.messages);
    if (!messages) {
      res.status(400).json({
        error: 'Geçersiz sohbet verisi. Lütfen boş olmayan bir mesaj gönderin.',
      });
      return;
    }

    const level = parseLevel(body?.level);
    const persona: PersonaId =
      body?.persona === 'conversation' || body?.persona === 'exam' ? body.persona : 'tutor';

    const model: ChatModel =
      body?.model === 'gemini-3.1-flash-lite' ? 'gemini-3.1-flash-lite' : 'gemini-4-hydrogen';

    const contextAppendix = sanitizeContextSummary(body?.learningContext);
    const priorTurns: Content[] = messages.slice(0, -1).map((m) => ({
      role: m.role,
      parts: [{ text: m.text }],
    }));

    const latestUserMessage = messages[messages.length - 1].text;

    try {
      const replyText = await sendWithRetry(async () => {
        const chat = ai.chats.create({
          model,
          config: {
            systemInstruction: `${SYSTEM_INSTRUCTIONS[level][persona]}${contextAppendix}`,
          },
          history: priorTurns,
        });
        const response = await chat.sendMessage({
          message: latestUserMessage,
        });
        return response.text;
      });

      if (!replyText) {
        res.status(502).json({
          error: 'Yapay zekâdan boş yanıt döndü. Lütfen sorunuzu tekrar gönderin.',
        });
        return;
      }

      res.json({ reply: replyText, model, level });
    } catch (err) {
      const status = (err as { status?: number })?.status || 500;
      const rawMessage = err instanceof Error ? err.message : 'Bilinmeyen sunucu hatası';

      if (status === 400 || status === 403) {
        res.status(status).json({
          error:
            'API anahtarı doğrulanamadı. Lütfen Settings > Secrets panelindeki GEMINI_API_KEY ayarını kontrol edin.',
        });
        return;
      }

      if (status === 429) {
        res.status(429).json({
          error:
            'Şu anda çok fazla istek gönderildi veya kota sınırına ulaşıldı. Biraz bekleyip tekrar deneyin.',
        });
        return;
      }

      res.status(status >= 400 && status < 600 ? status : 500).json({
        error: `AI Koç yanıt veremedi (${rawMessage}). Lütfen tekrar deneyin.`,
      });
    }
  });

  // 2. High-Clarity Hochdeutsch Studio TTS
  const VALID_TTS_VOICES = ['Kore', 'Zephyr', 'Charon', 'Puck', 'Fenrir'] as const;
  type TtsVoiceName = (typeof VALID_TTS_VOICES)[number];
  const ttsCache = new Map<string, string>();
  const MAX_TTS_CACHE = 350;

  app.post('/api/tts', async (req: Request, res: Response) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({ error: 'TTS service unavailable: API key not configured.' });
      return;
    }

    const body = req.body as {
      text?: unknown;
      voice?: unknown;
      slow?: unknown;
      speed?: unknown;
    };

    if (typeof body?.text !== 'string') {
      res.status(400).json({ error: 'Invalid TTS input.' });
      return;
    }

    const cleanText = body.text.replace(/\s+/g, ' ').trim().slice(0, 1000);
    if (!cleanText) {
      res.status(400).json({ error: 'Empty TTS text.' });
      return;
    }

    const voice: TtsVoiceName = VALID_TTS_VOICES.includes(body?.voice as TtsVoiceName)
      ? (body.voice as TtsVoiceName)
      : 'Kore';

    const speedMode: 'slow' | 'normal' | 'fast' =
      body?.speed === 'slow' || body?.slow === true
        ? 'slow'
        : body?.speed === 'fast'
          ? 'fast'
          : 'normal';

    const cacheKey = `${voice}:${speedMode}:${cleanText}`;
    const cached = ttsCache.get(cacheKey);
    if (cached) {
      ttsCache.delete(cacheKey);
      ttsCache.set(cacheKey, cached);
      res.json({ audioBase64: cached, mimeType: 'audio/wav', cached: true });
      return;
    }

    const style =
      speedMode === 'slow'
        ? 'Native Standard German (Hochdeutsch) studio narrator speaking slowly and deliberately for language learners, articulating every umlaut (ä, ö, ü), ß, ch, sch, and consonant cluster with textbook precision.'
        : speedMode === 'fast'
          ? 'Native Standard German (Hochdeutsch) studio narrator speaking briskly, crisply, and fluently at natural native news anchor cadence with razor-sharp diction.'
          : 'Native Standard German (Hochdeutsch) academy teacher speaking with crystal-clear studio diction, warm natural intonation, precise umlauts, and clean word boundaries.';

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash-lite-tts',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: cleanText,
                speechMetadata: { style },
              },
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: voice },
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (!base64Audio) {
        res.status(502).json({ error: 'No audio generated.' });
        return;
      }

      if (ttsCache.size >= MAX_TTS_CACHE) {
        const oldestKey = ttsCache.keys().next().value;
        if (oldestKey) ttsCache.delete(oldestKey);
      }
      ttsCache.set(cacheKey, base64Audio);

      res.json({ audioBase64: base64Audio, mimeType: 'audio/wav' });
    } catch (err) {
      const status = (err as { status?: number })?.status || 500;
      const msg = err instanceof Error ? err.message : 'TTS generation failed';
      res.status(status >= 400 && status < 600 ? status : 500).json({ error: msg });
    }
  });

  // 3. Mic Pronunciation Evaluator
  app.post('/api/pronounce', async (req: Request, res: Response) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({ error: 'GEMINI_API_KEY yapılandırılmamış.' });
      return;
    }

    const body = req.body as {
      audioBase64?: unknown;
      mimeType?: unknown;
      targetText?: unknown;
      level?: unknown;
    };

    const mime = normalizeMime(body?.mimeType, ALLOWED_AUDIO_MIMES);
    if (
      !mime ||
      typeof body?.audioBase64 !== 'string' ||
      body.audioBase64.length < 100 ||
      body.audioBase64.length > 3_500_000 ||
      typeof body?.targetText !== 'string' ||
      !body.targetText.trim()
    ) {
      res.status(400).json({ error: 'Geçersiz ses kaydı veya hedef Almanca metin.' });
      return;
    }

    const level = parseLevel(body?.level);
    const targetText = body.targetText.trim().slice(0, 400);

    try {
      const result = await sendWithRetry(async () => {
        const response = await ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: {
            parts: [
              {
                inlineData: {
                  mimeType: mime,
                  data: body.audioBase64 as string,
                },
              },
              {
                text: [
                  `Sen ${level} seviyesinde Türkçe konuşan bir öğrenciye Hochdeutsch (Standart Almanca) telaffuz koçluğu yapıyorsun.`,
                  `Öğrencinin okumaya çalıştığı hedef Almanca metin: "${targetText}"`,
                  'Gönderilen ses kaydını dikkatlice dinle, ne duyduğunu yaz ve telaffuzu 0-100 arasında puanla.',
                  'Eğer ses kaydı çok sessizse veya Almanca metinle ilgisizse bunu açıkça belirt ve düşük puan ver.',
                  'Türkçe konuşanlara özel ses ipuçları (örneğin ch, ü, ö, ä, r, sch, ei, eu/äu telaffuzu) ver.',
                ].join('\n'),
              },
            ],
          },
          config: {
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                score: { type: Type.INTEGER, description: 'Telaffuz doğruluk puanı (0-100)' },
                heardText: { type: Type.STRING, description: 'Ses kaydında duyulan Almanca ifade' },
                accuracyLabel: {
                  type: Type.STRING,
                  description: 'Kısa durum etiketi: Mükemmel, Çok İyi, Geliştirilebilir veya Tekrar Dene',
                },
                phonemeTips: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: 'Türkçe fonetik telaffuz düzeltme ipuçları (en fazla 3 madde)',
                },
                turkishSummary: {
                  type: Type.STRING,
                  description: 'Öğrenciyi yönlendiren kısa ve net Türkçe değerlendirme',
                },
              },
              required: ['score', 'heardText', 'accuracyLabel', 'phonemeTips', 'turkishSummary'],
            },
          },
        });
        return response.text;
      });

      const parsed = JSON.parse((result || '{}').trim());
      res.json(parsed);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Telaffuz analizi yapılamadı.';
      res.status(500).json({ error: msg });
    }
  });

  // 4. Goethe A1 / A2 / B1 Writing & Speaking Rubric Grader + Inline Tone Converter
  app.post('/api/grade-exam', async (req: Request, res: Response) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({ error: 'GEMINI_API_KEY yapılandırılmamış.' });
      return;
    }

    const body = req.body as {
      level?: unknown;
      section?: unknown;
      promptText?: unknown;
      userText?: unknown;
      audioBase64?: unknown;
      mimeType?: unknown;
      targetTone?: unknown;
    };

    const level = parseLevel(body?.level);
    const section = body?.section === 'sprechen' ? 'sprechen' : 'schreiben';
    const promptText = typeof body?.promptText === 'string' ? body.promptText.trim().slice(0, 1500) : '';
    const userText = typeof body?.userText === 'string' ? body.userText.trim().slice(0, 4000) : '';
    const targetTone =
      body?.targetTone === 'du' || body?.targetTone === 'sie' ? body.targetTone : null;

    if (!promptText) {
      res.status(400).json({ error: 'Sınav görevi metni eksik.' });
      return;
    }

    const parts: Array<{ text: string } | { inlineData: { mimeType: string; data: string } }> = [];

    if (section === 'sprechen' && typeof body?.audioBase64 === 'string' && body.audioBase64.length > 100) {
      const mime = normalizeMime(body?.mimeType, ALLOWED_AUDIO_MIMES);
      if (!mime || body.audioBase64.length > 4_000_000) {
        res.status(400).json({ error: 'Geçersiz konuşma ses kaydı formatı veya boyutu.' });
        return;
      }
      parts.push({ inlineData: { mimeType: mime, data: body.audioBase64 } });
    } else if (!userText) {
      res.status(400).json({ error: 'Değerlendirilecek metin veya ses kaydı gönderin.' });
      return;
    }

    const toneInstruction =
      targetTone === 'sie'
        ? 'Ayrıca correctedText ve toneVersion alanlarında resmi "Sie" üslubuna dönüştürülmüş versiyonu ver.'
        : targetTone === 'du'
          ? 'Ayrıca correctedText ve toneVersion alanlarında samimi "du" üslubuna dönüştürülmüş versiyonu ver.'
          : 'Ayrıca toneVersion alanında metnin alternatif resmi/samimi üslup karşılığını da öner.';

    parts.push({
      text: [
        `Sen resmi Goethe-Zertifikat ${level} sınav değerlendiricisisin (Bölüm: ${section.toUpperCase()}).`,
        `Sınav Görevi:\n${promptText}`,
        userText ? `\nÖğrenci Yanıtı:\n${userText}` : '\nÖğrencinin sesli yanıtı ekteki ses dosyasındadır.',
        '\nResmi Goethe rubriğine göre (Görev Tamamlama, İfade/Bağlaç Çeşitliliği, Dilbilgisi ve Doğruluk) 25 üzerinden puanla.',
        'Öğrencinin hatalarını tek tek wrong -> right şeklinde Türkçe kısa nedenle listele (inlineCorrections).',
        toneInstruction,
      ].join('\n'),
    });

    try {
      const result = await sendWithRetry(async () => {
        const response = await ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: { parts },
          config: {
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                score: { type: Type.INTEGER },
                maxScore: { type: Type.INTEGER },
                criteriaBreakdown: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      label: { type: Type.STRING },
                      score: { type: Type.INTEGER },
                      max: { type: Type.INTEGER },
                      comment: { type: Type.STRING },
                    },
                    required: ['label', 'score', 'max', 'comment'],
                  },
                },
                correctedText: { type: Type.STRING },
                toneVersion: { type: Type.STRING },
                inlineCorrections: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      wrong: { type: Type.STRING },
                      right: { type: Type.STRING },
                      reasonTr: { type: Type.STRING },
                    },
                    required: ['wrong', 'right', 'reasonTr'],
                  },
                },
                feedbackTr: { type: Type.STRING },
                bonusPhrases: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
              },
              required: [
                'score',
                'maxScore',
                'criteriaBreakdown',
                'correctedText',
                'toneVersion',
                'inlineCorrections',
                'feedbackTr',
                'bonusPhrases',
              ],
            },
          },
        });
        return response.text;
      });

      const parsed = JSON.parse((result || '{}').trim());
      res.json(parsed);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Sınav yanıtı değerlendirilemedi.';
      res.status(500).json({ error: msg });
    }
  });

  // 5. Visual German Letter, Form & Street Sign Scanner
  app.post('/api/scan-image', async (req: Request, res: Response) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({ error: 'GEMINI_API_KEY yapılandırılmamış.' });
      return;
    }

    const body = req.body as {
      imageBase64?: unknown;
      mimeType?: unknown;
      level?: unknown;
    };

    const mime = normalizeMime(body?.mimeType, ALLOWED_IMAGE_MIMES);
    if (
      !mime ||
      typeof body?.imageBase64 !== 'string' ||
      body.imageBase64.length < 100 ||
      body.imageBase64.length > 6_500_000
    ) {
      res.status(400).json({ error: 'Lütfen geçerli bir JPEG, PNG veya WebP görseli yükleyin (maks. ~4.5 MB).' });
      return;
    }

    const level = parseLevel(body?.level);

    try {
      const result = await sendWithRetry(async () => {
        const response = await ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: {
            parts: [
              {
                inlineData: {
                  mimeType: mime,
                  data: body.imageBase64 as string,
                },
              },
              {
                text: [
                  `Sen DeutschAkademie Görsel Almanca Tarayıcısısın (Öğrenci seviyesi: ${level}).`,
                  'Bu fotoğraftaki Almanca metni (resmi mektup, fatura, form, randevu kağıdı, sokak tabelası veya uyarı levhası) oku.',
                  '1. Türünü belirle (Resmi Mektup, Tabela, Fatura, Form vb.).',
                  '2. Görseldeki Almanca metni temizce çıkar (germanText).',
                  '3. Türkçe sade bir özet yaz (turkishSummary).',
                  '4. Kullanıcının ne yapması gerektiğini veya dikkat etmesi gereken tarih/ücret/kuralı maddeler halinde yaz (actionItems).',
                  '5. Metindeki en önemli 3–6 Almanca kelimeyi artikeli ve Türkçe anlamıyla çıkar (keyTerms).',
                  '6. Sesli okuma için en önemli 1-3 Almanca cümleyi temiz Almanca metin olarak ver (audioReadText).',
                ].join('\n'),
              },
            ],
          },
          config: {
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                detectedType: { type: Type.STRING },
                germanText: { type: Type.STRING },
                turkishSummary: { type: Type.STRING },
                actionItems: { type: Type.ARRAY, items: { type: Type.STRING } },
                keyTerms: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      term: { type: Type.STRING },
                      meaning: { type: Type.STRING },
                      articleTip: { type: Type.STRING },
                    },
                    required: ['term', 'meaning'],
                  },
                },
                audioReadText: { type: Type.STRING },
              },
              required: [
                'detectedType',
                'germanText',
                'turkishSummary',
                'actionItems',
                'keyTerms',
                'audioReadText',
              ],
            },
          },
        });
        return response.text;
      });

      const parsed = JSON.parse((result || '{}').trim());
      res.json(parsed);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Görsel analiz edilemedi.';
      res.status(500).json({ error: msg });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  const httpServer = app.listen(port, '0.0.0.0', () => {
    console.log(`DeutschAkademie server running on http://0.0.0.0:${port}`);
  });

  // 6. Live Voice German Conversation Partner WebSocket Bridge (/api/live)
  const wss = new WebSocketServer({ noServer: true, maxPayload: 512 * 1024 });

  httpServer.on('upgrade', (request, socket, head) => {
    try {
      const reqUrl = new URL(request.url || '/', `http://${request.headers.host || 'localhost'}`);
      if (reqUrl.pathname === '/api/live') {
        wss.handleUpgrade(request, socket, head, (ws) => {
          wss.emit('connection', ws, request);
        });
      }
    } catch {
      socket.destroy();
    }
  });

  wss.on('connection', async (clientWs: WebSocket, req) => {
    const sendWs = (payload: Record<string, unknown>) => {
      if (clientWs.readyState === WebSocket.OPEN) {
        clientWs.send(JSON.stringify(payload));
      }
    };

    const ai = getGeminiClient();
    if (!ai) {
      sendWs({ type: 'error', message: 'GEMINI_API_KEY yapılandırılmamış.' });
      clientWs.close();
      return;
    }

    const reqUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    const level = parseLevel(reqUrl.searchParams.get('level'));
    const rawVoice = reqUrl.searchParams.get('voice') || 'Kore';
    const voiceName = VALID_TTS_VOICES.includes(rawVoice as TtsVoiceName) ? rawVoice : 'Kore';
    const scenario = (reqUrl.searchParams.get('scenario') || 'Günlük serbest sohbet')
      .replace(/[^\p{L}\p{N}\s.,!?()-]/gu, '')
      .slice(0, 120);

    const levelGuidance =
      level === 'A1'
        ? 'Konuşma hızın yavaş-orta ve çok net olsun. Basit A1 cümleleri kullan. Öğrenci zorlanırsa çok kısa Türkçe destek verip tekrar Almanca sor.'
        : level === 'A2'
          ? 'Doğal A2 temposunda, net ve anlaşılır Hochdeutsch konuş. Arada weil, obwohl, wenn gibi bağlaçlar kullan. Hata olursa nazikçe doğru halini söyleyerek devam et.'
          : 'Akıcı ve kusursuz B1 Standart Almancası (Hochdeutsch) konuş. Fikir sor, ikili bağlaçlar ve iş/günlük yaşam kalıpları kullan, gerektiğinde daha doğal B1 ifadeleri öner.';

    let liveSession: Awaited<ReturnType<typeof ai.live.connect>> | null = null;
    let isClosed = false;
    const pendingMessages: Array<{ audio?: string; text?: string }> = [];

    // Live Turkish subtitle state per conversation turn
    let partnerTurnId = 1;
    let partnerBuffer = '';
    let partnerTranslatedUpTo = '';
    let partnerLastSentLen = 0;
    let partnerDebounceTimer: ReturnType<typeof setTimeout> | null = null;

    let userTurnId = 1;
    let userBuffer = '';
    const liveTrCache = new Map<string, string>();

    const translateLiveToTurkish = async (
      speaker: 'Partner' | 'Sen',
      turnId: number,
      rawGerman: string,
      isFinal: boolean
    ) => {
      const clean = rawGerman.replace(/\s+/g, ' ').trim();
      if (!clean || isClosed || clientWs.readyState !== WebSocket.OPEN) return;

      const cached = liveTrCache.get(clean);
      if (cached) {
        if (speaker === 'Partner' && turnId === partnerTurnId && clean.length < partnerLastSentLen) {
          return;
        }
        if (speaker === 'Partner' && turnId === partnerTurnId) {
          partnerLastSentLen = clean.length;
        }
        sendWs({ type: 'subtitleTr', speaker, turnId, germanText: clean, trText: cached, final: isFinal });
        return;
      }

      try {
        const resp = await ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: clean,
          config: {
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            systemInstruction:
              'Sen anlık Almanca-Türkçe canlı konuşma altyazı çevirmenisin. Verilen Almanca cümleyi doğal, akıcı ve doğru Türkçeye çevir. Sadece Türkçe çeviriyi döndür; açıklama, tırnak işareti veya ön ek yazma.',
          },
        });
        const trText = (resp.text || '').trim();
        if (!trText || isClosed || clientWs.readyState !== WebSocket.OPEN) return;

        if (liveTrCache.size >= 200) {
          const oldest = liveTrCache.keys().next().value;
          if (oldest) liveTrCache.delete(oldest);
        }
        liveTrCache.set(clean, trText);

        // Guard against out-of-order partial translations overwriting a newer chunk
        if (speaker === 'Partner' && turnId === partnerTurnId && clean.length < partnerLastSentLen) {
          return;
        }
        if (speaker === 'Partner' && turnId === partnerTurnId) {
          partnerLastSentLen = clean.length;
        }
        sendWs({ type: 'subtitleTr', speaker, turnId, germanText: clean, trText, final: isFinal });
      } catch {
        // Non-blocking: live audio/transcript continues even if a subtitle translation call fails
      }
    };

    const flushUserTurn = () => {
      const cleanUser = userBuffer.replace(/\s+/g, ' ').trim();
      if (!cleanUser) return;
      const finishedTurnId = userTurnId;
      userBuffer = '';
      userTurnId += 1;
      void translateLiveToTurkish('Sen', finishedTurnId, cleanUser, true);
    };

    const flushPartnerTurn = (advanceTurn: boolean) => {
      if (partnerDebounceTimer) {
        clearTimeout(partnerDebounceTimer);
        partnerDebounceTimer = null;
      }
      const cleanPartner = partnerBuffer.replace(/\s+/g, ' ').trim();
      const currentId = partnerTurnId;
      if (cleanPartner && cleanPartner !== partnerTranslatedUpTo) {
        partnerTranslatedUpTo = cleanPartner;
        void translateLiveToTurkish('Partner', currentId, cleanPartner, advanceTurn);
      }
      if (advanceTurn && cleanPartner) {
        partnerBuffer = '';
        partnerTranslatedUpTo = '';
        partnerLastSentLen = 0;
        partnerTurnId += 1;
      }
    };

    // Attach client listener immediately so early audio/text chunks are buffered while Gemini connects
    clientWs.on('message', (raw) => {
      if (isClosed) return;
      try {
        const msg = JSON.parse(raw.toString()) as {
          type?: unknown;
          data?: unknown;
          audio?: unknown;
          text?: unknown;
        };
        const audioB64 =
          msg.type === 'audio' && typeof msg.data === 'string'
            ? msg.data
            : typeof msg.audio === 'string'
              ? msg.audio
              : null;
        const textMsg =
          msg.type === 'text' && typeof msg.text === 'string'
            ? msg.text
            : typeof msg.text === 'string'
              ? msg.text
              : null;

        if (audioB64 && audioB64.length > 0 && audioB64.length <= 250_000) {
          if (liveSession) {
            liveSession.sendRealtimeInput({
              audio: { data: audioB64, mimeType: 'audio/pcm;rate=16000' },
            });
          } else if (pendingMessages.length < 25) {
            pendingMessages.push({ audio: audioB64 });
          }
        } else if (textMsg && textMsg.trim()) {
          const cleanText = textMsg.trim().slice(0, 600);
          if (liveSession) {
            liveSession.sendRealtimeInput({ text: cleanText });
          } else if (pendingMessages.length < 25) {
            pendingMessages.push({ text: cleanText });
          }
        }
      } catch {
        // Ignore malformed frame
      }
    });

    clientWs.on('close', () => {
      isClosed = true;
      if (partnerDebounceTimer) {
        clearTimeout(partnerDebounceTimer);
        partnerDebounceTimer = null;
      }
      try {
        liveSession?.close();
      } catch {
        // Ignore close error
      }
    });

    try {
      const session = await ai.live.connect({
        model: 'gemini-3.8-live',
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName },
            },
          },
          inputAudioTranscription: {},
          outputAudioTranscription: {},
          systemInstruction: [
            `Sen DeutschAkademie'nin canlı sesli Almanca konuşma partnerisin. Seviye: ${level}. Senaryo: ${scenario}.`,
            'Diksiyonun her zaman kusursuz Standart Almanca (Hochdeutsch) olsun.',
            levelGuidance,
            'Yanıtlarını konuşma dilinde kısa ve doğal tut (2-3 cümle), ardından öğrencinin konuşmasını teşvik eden tek bir soru sor.',
          ].join('\n'),
        },
        callbacks: {
          onmessage: (message: LiveServerMessage) => {
            if (isClosed || clientWs.readyState !== WebSocket.OPEN) return;
            const content = message.serverContent;
            if (content?.inputTranscription?.text) {
              const chunk = content.inputTranscription.text;
              userBuffer += chunk;
              sendWs({ type: 'inputTranscript', text: chunk, turnId: userTurnId });
            }
            if (content?.outputTranscription?.text) {
              flushUserTurn();
              const chunk = content.outputTranscription.text;
              partnerBuffer += chunk;
              sendWs({ type: 'outputTranscript', text: chunk, turnId: partnerTurnId });

              if (/[.!?]\s*$/.test(partnerBuffer)) {
                flushPartnerTurn(false);
              } else {
                if (partnerDebounceTimer) clearTimeout(partnerDebounceTimer);
                partnerDebounceTimer = setTimeout(() => {
                  flushPartnerTurn(false);
                }, 420);
              }
            }
            for (const part of content?.modelTurn?.parts ?? []) {
              if (part.inlineData?.data) {
                flushUserTurn();
                sendWs({ type: 'audio', data: part.inlineData.data });
              }
            }
            if (content?.interrupted) {
              flushPartnerTurn(true);
              sendWs({ type: 'interrupted' });
            }
            if (content?.turnComplete) {
              flushUserTurn();
              flushPartnerTurn(true);
              sendWs({ type: 'turnComplete' });
            }
          },
          onerror: (err) => {
            if (!isClosed && clientWs.readyState === WebSocket.OPEN) {
              sendWs({
                type: 'error',
                message: err instanceof Error ? err.message : 'Canlı ses oturumu hatası.',
              });
            }
          },
          onclose: () => {
            if (!isClosed && clientWs.readyState === WebSocket.OPEN) {
              clientWs.close();
            }
          },
        },
      });

      if (isClosed || clientWs.readyState !== WebSocket.OPEN) {
        try {
          session.close();
        } catch {
          // Ignore
        }
        return;
      }

      liveSession = session;
      sendWs({ type: 'ready' });

      // Flush any mic chunks buffered during the ~250ms handshake
      while (pendingMessages.length > 0) {
        const item = pendingMessages.shift();
        if (item?.audio) {
          session.sendRealtimeInput({
            audio: { data: item.audio, mimeType: 'audio/pcm;rate=16000' },
          });
        } else if (item?.text) {
          session.sendRealtimeInput({ text: item.text });
        }
      }

      // Greet immediately so the user hears the partner right away
      session.sendRealtimeInput({
        text: `Hallo! Bitte begrüße mich ganz kurz auf Deutsch (1-2 Sätze, Niveau ${level}, Szenario: ${scenario}) und stelle mir eine einfache Einstiegsfrage.`,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Canlı ses oturumu başlatılamadı.';
      sendWs({ type: 'error', message: msg });
      if (clientWs.readyState === WebSocket.OPEN) {
        clientWs.close();
      }
    }
  });
}

startServer();
