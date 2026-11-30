import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Briefcase,
  Building2,
  CheckCircle2,
  Eye,
  EyeOff,
  Home,
  Loader2,
  Mic,
  Play,
  Search,
  Sparkles,
  Square,
  Stethoscope,
  Volume2,
} from 'lucide-react';
import { DIALOGUE_SCENARIOS, WRITING_TEMPLATES } from '../data/dialogues';
import { A2_DIALOGUE_SCENARIOS, A2_WRITING_TEMPLATES } from '../data/dialoguesA2';
import { B1_DIALOGUE_SCENARIOS, B1_WRITING_TEMPLATES } from '../data/dialoguesB1';
import { LIFE_GUIDES } from '../data/masteryAndExams';
import { EVERYDAY_PHRASES, PhraseCategory } from '../data/phrases';
import { A2_EVERYDAY_PHRASES, A2PhraseCategory } from '../data/phrasesA2';
import { EVERYDAY_PHRASES_B1, PhraseB1Category } from '../data/phrasesB1';
import { speakGerman, speakSequence, stopSpeaking } from '../utils/audio';
import { playTapSfx } from '../utils/soundFx';
import { AppLevel } from './Header';
import { LiveVoicePartner } from './LiveVoicePartner';
import { PronunciationWidget } from './PronunciationWidget';
import { VisualScannerView } from './VisualScannerView';
import { ClickableGermanText } from './WordLookupModal';

interface DialoguesViewProps {
  level: AppLevel;
  speechRate: number;
  onGainXp: (amount: number) => void;
  onUnlockLiveBadge: () => void;
  onUnlockVisualBadge: () => void;
  onWordClick: (word: string) => void;
}

type SpeechSubTab = 'live' | 'phrases' | 'dialogues' | 'life' | 'writing';

interface WritingGradeResult {
  score: number;
  maxScore: number;
  criteriaBreakdown: { label: string; score: number; max: number; comment: string }[];
  correctedText: string;
  toneVersion: string;
  inlineCorrections: { wrong: string; right: string; reasonTr: string }[];
  feedbackTr: string;
  bonusPhrases: string[];
}

const A1_PHRASE_CATEGORIES: PhraseCategory[] = [
  'Tümü',
  'Tanışma & Nezaket',
  'Kafe & Restoran',
  'Alışveriş & Ödeme',
  'Yol, Ulaşım & Otel',
  'Sağlık & Acil Durum',
  'İş & Günlük İletişim',
];

const A2_PHRASE_CATEGORIES: A2PhraseCategory[] = [
  'Tümü',
  'Fikir Belirtme & Tartışma',
  'Şikayet & Kibar Rica',
  'İş & Randevu',
  'Seyahat & Konaklama',
  'Geçmiş & Planlar',
  'Duygular & Tebrik',
];

const B1_PHRASE_CATEGORIES: PhraseB1Category[] = [
  'Tümü',
  'Fikir & Tartışma',
  'İş & Kariyer',
  'Resmi İşlemler & Banka',
  'Günlük & Sosyal Yaşam',
  'Sağlık & Şikayet',
  'Sınav Redemittel',
];

export function DialoguesView({
  level,
  speechRate,
  onGainXp,
  onUnlockLiveBadge,
  onUnlockVisualBadge,
  onWordClick,
}: DialoguesViewProps) {
  const phrases =
    level === 'A1'
      ? EVERYDAY_PHRASES
      : level === 'A2'
        ? A2_EVERYDAY_PHRASES
        : EVERYDAY_PHRASES_B1;
  const phraseCategories: string[] =
    level === 'A1'
      ? A1_PHRASE_CATEGORIES
      : level === 'A2'
        ? A2_PHRASE_CATEGORIES
        : B1_PHRASE_CATEGORIES;
  const dialogues =
    level === 'A1'
      ? DIALOGUE_SCENARIOS
      : level === 'A2'
        ? A2_DIALOGUE_SCENARIOS
        : B1_DIALOGUE_SCENARIOS;
  const writingTemplates =
    level === 'A1'
      ? WRITING_TEMPLATES
      : level === 'A2'
        ? A2_WRITING_TEMPLATES
        : B1_WRITING_TEMPLATES;

  const [subTab, setSubTab] = useState<SpeechSubTab>('phrases');
  const [phraseCategory, setPhraseCategory] = useState<string>('Tümü');
  const [phraseQuery, setPhraseQuery] = useState('');
  const [showPronunciations, setShowPronunciations] = useState(true);
  const [openMicPhraseId, setOpenMicPhraseId] = useState<string | null>(null);

  const [selectedId, setSelectedId] = useState(dialogues[0].id);
  const [showTranslations, setShowTranslations] = useState(true);
  const [playingLineIdx, setPlayingLineIdx] = useState<number | null>(null);
  const cancelSeqRef = useRef<(() => void) | null>(null);

  const [draftPrompt, setDraftPrompt] = useState(
    `${level} seviyesinde bir arkadaşa veya resmi kuruma e-posta / mesaj yazın.`
  );
  const [draftText, setDraftText] = useState('');
  const [targetTone, setTargetTone] = useState<'auto' | 'sie' | 'du'>('auto');
  const [gradingWriting, setGradingWriting] = useState(false);
  const [writingError, setWritingError] = useState<string | null>(null);
  const [writingResult, setWritingResult] = useState<WritingGradeResult | null>(null);

  useEffect(() => {
    setPhraseCategory('Tümü');
    setSelectedId(dialogues[0].id);
    setWritingResult(null);
    setWritingError(null);
    setDraftPrompt(`${level} seviyesinde bir arkadaşa veya resmi kuruma e-posta / mesaj yazın.`);
  }, [level]);

  const activeScenario = dialogues.find((d) => d.id === selectedId) || dialogues[0];

  const filteredPhrases = useMemo(() => {
    const q = phraseQuery.trim().toLowerCase();
    return phrases.filter((p) => {
      if (phraseCategory !== 'Tümü' && p.category !== phraseCategory) return false;
      if (!q) return true;
      return `${p.de} ${p.pronunciation} ${p.tr} ${p.category}`.toLowerCase().includes(q);
    });
  }, [phrases, phraseCategory, phraseQuery]);

  const handleStopSequence = () => {
    cancelSeqRef.current?.();
    cancelSeqRef.current = null;
    stopSpeaking();
    setPlayingLineIdx(null);
  };

  useEffect(() => {
    return () => {
      cancelSeqRef.current?.();
      stopSpeaking();
    };
  }, [selectedId, subTab]);

  const handlePlayAll = () => {
    playTapSfx();
    if (playingLineIdx !== null) {
      handleStopSequence();
      return;
    }
    const lines = activeScenario.lines.map((l) => l.de);
    cancelSeqRef.current = speakSequence(
      lines,
      speechRate,
      (idx) => setPlayingLineIdx(idx),
      () => {
        setPlayingLineIdx(null);
        cancelSeqRef.current = null;
      }
    );
  };

  const handleGradeDraft = async (overrideTone?: 'auto' | 'sie' | 'du') => {
    const clean = draftText.trim();
    if (!clean || gradingWriting) return;
    const toneToUse = overrideTone ?? targetTone;
    playTapSfx();
    setGradingWriting(true);
    setWritingError(null);

    try {
      const res = await fetch('/api/grade-exam', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          level,
          section: 'schreiben',
          promptText: draftPrompt,
          userText: clean,
          targetTone: toneToUse === 'auto' ? undefined : toneToUse,
        }),
      });
      const data = (await res.json()) as WritingGradeResult & { error?: string };
      if (!res.ok || typeof data.score !== 'number') {
        throw new Error(data.error || 'Yazı değerlendirilemedi.');
      }
      setWritingResult(data);
      onGainXp(20);
    } catch (err) {
      setWritingError(err instanceof Error ? err.message : 'Değerlendirme hatası oluştu.');
    } finally {
      setGradingWriting(false);
    }
  };

  const renderGuideIcon = (iconName: 'building' | 'stethoscope' | 'home' | 'briefcase') => {
    switch (iconName) {
      case 'building':
        return <Building2 className="h-5 w-5 text-sky-600 dark:text-sky-400" />;
      case 'stethoscope':
        return <Stethoscope className="h-5 w-5 text-rose-600 dark:text-rose-400" />;
      case 'home':
        return <Home className="h-5 w-5 text-amber-600 dark:text-amber-400" />;
      case 'briefcase':
        return <Briefcase className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />;
    }
  };

  return (
    <section className="view-enter space-y-6">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
            {level} Konuşma, Gerçek Yaşam & Yazma Stüdyosu
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Canlı sesli partner, {phrases.length} kalıp ve mikrofon testi, {dialogues.length}{' '}
            senaryo, resmi evrak/doktor yaşam rehberi, görsel tarayıcı ve yapay zeka yazma
            düzenleyici.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 self-start rounded-lg bg-slate-100 p-1 dark:bg-slate-900">
          {(
            [
              ['live', 'Canlı Sesli Partner'],
              ['phrases', `Kalıplar (${phrases.length})`],
              ['dialogues', `Diyaloglar (${dialogues.length})`],
              ['life', 'Yaşam Rehberi & Tarayıcı'],
              ['writing', 'Sınav Yazma & AI Düzenleyici'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                playTapSfx();
                setSubTab(id);
              }}
              className={`rounded-md px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                subTab === id
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-100'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {subTab === 'live' && (
        <LiveVoicePartner
          level={level}
          speechRate={speechRate}
          onGainXp={onGainXp}
          onUnlockLiveBadge={onUnlockLiveBadge}
        />
      )}

      {subTab === 'phrases' && (
        <div className="space-y-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-900">
              {phraseCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    playTapSfx();
                    setPhraseCategory(cat);
                  }}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    phraseCategory === cat
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-100'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowPronunciations((s) => !s)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 whitespace-nowrap hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              >
                {showPronunciations ? (
                  <EyeOff className="h-3.5 w-3.5" />
                ) : (
                  <Eye className="h-3.5 w-3.5" />
                )}
                <span>{showPronunciations ? 'Okunuşları Gizle' : 'Okunuşları Göster'}</span>
              </button>

              <div className="relative flex-1 sm:w-56">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={phraseQuery}
                  onChange={(e) => setPhraseQuery(e.target.value)}
                  placeholder="Kalıp veya anlam ara..."
                  className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </div>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {filteredPhrases.map((phrase) => {
              const micOpen = openMicPhraseId === phrase.id;
              return (
                <div
                  key={phrase.id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1.5">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {phrase.category}
                      </p>
                      <p className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                        <ClickableGermanText text={phrase.de} onWordClick={onWordClick} />
                      </p>
                      {showPronunciations && (
                        <p className="font-mono-tabular text-xs font-medium text-sky-700 dark:text-sky-400">
                          Okunuşu: {phrase.pronunciation}
                        </p>
                      )}
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        {phrase.tr}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          playTapSfx();
                          setOpenMicPhraseId((prev) => (prev === phrase.id ? null : phrase.id));
                        }}
                        aria-label={`${phrase.de} telaffuzunu test et`}
                        title="Mikrofonla telaffuz testi"
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
                          micOpen
                            ? 'border-sky-500 bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-400 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        <Mic className="h-4 w-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => speakGerman(phrase.de, speechRate)}
                        aria-label={`${phrase.de} sesli dinle`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:border-sky-400 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-sky-400"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {phrase.note && (
                    <p className="border-t border-slate-100 pt-2.5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                      Not: {phrase.note}
                    </p>
                  )}

                  {micOpen && (
                    <PronunciationWidget
                      targetText={phrase.de}
                      level={level}
                      speechRate={speechRate}
                      compact
                      onPracticed={() => {
                        onUnlockLiveBadge();
                        onGainXp(15);
                      }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {subTab === 'dialogues' && (
        <div className="grid gap-6 lg:grid-cols-[270px_1fr] lg:items-start">
          <aside className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
            <p className="px-2 pb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
              {level} Konuşma Senaryoları
            </p>
            <div className="space-y-1">
              {dialogues.map((sc) => {
                const active = sc.id === activeScenario.id;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => {
                      playTapSfx();
                      handleStopSequence();
                      setSelectedId(sc.id);
                    }}
                    className={`w-full rounded-lg px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                      active
                        ? 'bg-sky-50 font-semibold text-sky-800 dark:bg-sky-950/60 dark:text-sky-300'
                        : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    {sc.title}
                  </button>
                );
              })}
            </div>
          </aside>

          <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {activeScenario.levelNote}
                </p>
                <h2 className="font-display mt-1 text-xl font-bold text-slate-900 dark:text-slate-100">
                  {activeScenario.title}
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {activeScenario.context}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowTranslations((s) => !s)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  {showTranslations ? (
                    <EyeOff className="h-3.5 w-3.5" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" />
                  )}
                  <span>{showTranslations ? 'Çeviriyi Gizle' : 'Çeviriyi Göster'}</span>
                </button>

                <button
                  type="button"
                  onClick={handlePlayAll}
                  className={`tactile-btn inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold text-white transition-colors ${
                    playingLineIdx !== null
                      ? 'bg-rose-600 hover:bg-rose-700'
                      : 'bg-sky-600 hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950'
                  }`}
                >
                  {playingLineIdx !== null ? (
                    <>
                      <Square className="h-3.5 w-3.5" />
                      <span>Durdur</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" />
                      <span>Tamamını Dinle</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {activeScenario.lines.map((line, idx) => {
                const isSpeaking = playingLineIdx === idx;
                return (
                  <div
                    key={idx}
                    className={`flex items-start justify-between gap-4 rounded-lg border p-3.5 transition-colors ${
                      isSpeaking
                        ? 'border-sky-500 bg-sky-50/70 dark:border-sky-500 dark:bg-sky-950/50'
                        : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-800/40'
                    }`}
                  >
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                        {line.speaker}
                      </p>
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        <ClickableGermanText text={line.de} onWordClick={onWordClick} />
                      </p>
                      {showTranslations && (
                        <p className="text-xs text-slate-600 dark:text-slate-400">{line.tr}</p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        handleStopSequence();
                        speakGerman(line.de, speechRate);
                      }}
                      aria-label={`${line.de} dinle`}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
              <p className="mb-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                Bu Diyalogdaki Kritik Kalıplar
              </p>
              <div className="grid gap-2 sm:grid-cols-3">
                {activeScenario.keyPhrases.map((kp, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => speakGerman(kp.de, speechRate)}
                    className="tactile-tile rounded-lg border border-slate-200 p-3 text-left transition-colors hover:border-sky-400 dark:border-slate-800 dark:hover:border-sky-600"
                  >
                    <p className="text-xs font-bold text-slate-900 dark:text-slate-100">{kp.de}</p>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{kp.tr}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {subTab === 'life' && (
        <div className="space-y-8">
          <VisualScannerView
            level={level}
            speechRate={speechRate}
            onGainXp={onGainXp}
            onUnlockVisualBadge={onUnlockVisualBadge}
          />

          <div className="space-y-4">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                Almanya & Avrupa Gerçek Yaşam Rehberi
              </h2>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                Belediye ikamet kaydı, doktor/sağlık sigortası, kira sözleşmesi ve iş başvurusu
                formları için adım adım kontrol listeleri ve kritik sözlük.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {LIFE_GUIDES.map((guide) => (
                <div
                  key={guide.id}
                  className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-start gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
                    {renderGuideIcon(guide.iconName)}
                    <div>
                      <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                        {guide.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                        {guide.subtitle}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Adım Adım Kontrol Listesi
                    </p>
                    <ul className="mt-2 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                      {guide.checklist.map((step, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Resmi Form Sözlüğü
                    </p>
                    <div className="mt-2 space-y-1.5">
                      {guide.formGlossary.map((term, i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs dark:bg-slate-800/50"
                        >
                          <div>
                            <span className="font-bold text-slate-900 dark:text-slate-100">
                              <ClickableGermanText text={term.de} onWordClick={onWordClick} />
                            </span>
                            <span className="ml-2 text-slate-500 dark:text-slate-400">
                              — {term.tr}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => speakGerman(term.de, speechRate)}
                            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded border border-slate-200 bg-white text-slate-600 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                            aria-label={`${term.de} dinle`}
                          >
                            <Volume2 className="h-3 w-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5 border-t border-slate-100 pt-3 dark:border-slate-800">
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Hemen Kullanılacak Cümleler
                    </p>
                    {guide.keyPhrases.map((kp, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => speakGerman(kp.de, speechRate)}
                        className="tactile-tile flex w-full items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-left text-xs dark:border-slate-800 dark:bg-slate-800/40"
                      >
                        <div>
                          <p className="font-bold text-slate-900 dark:text-slate-100">{kp.de}</p>
                          <p className="text-slate-500 dark:text-slate-400">{kp.tr}</p>
                        </div>
                        <Volume2 className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {subTab === 'writing' && (
        <div className="space-y-8">
          <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                  Goethe {level} Yapay Zeka Yazma Düzenleyici & Resmi/Samimi Üslup Çevirici
                </h2>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Kendi e-postanızı yazın veya aşağıdaki şablonlardan birini editöre aktarın;
                  sistem 25 üzerinden resmi puanlama, satır içi hata düzeltmesi ve{' '}
                  <strong>du ↔ Sie</strong> dönüşümü yapar (+20 XP).
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-5 lg:grid-cols-[1.15fr_1fr]">
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                    Konu / Görev Tanımı
                  </label>
                  <input
                    type="text"
                    value={draftPrompt}
                    onChange={(e) => setDraftPrompt(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                    Almanca Metniniz
                  </label>
                  <textarea
                    rows={7}
                    value={draftText}
                    onChange={(e) => setDraftText(e.target.value)}
                    placeholder="Sehr geehrte Damen und Herren, / Liebe Anna, ..."
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
                    {(
                      [
                        ['auto', 'Otomatik Üslup'],
                        ['sie', 'Resmi "Sie" Çevir'],
                        ['du', 'Samimi "du" Çevir'],
                      ] as const
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => {
                          playTapSfx();
                          setTargetTone(id);
                        }}
                        className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                          targetTone === id
                            ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                            : 'text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    disabled={!draftText.trim() || gradingWriting}
                    onClick={() => void handleGradeDraft()}
                    className="tactile-btn inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-sky-700 disabled:opacity-50 dark:bg-sky-500 dark:text-slate-950"
                  >
                    {gradingWriting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>İnceleniyor...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4" />
                        <span>Puanla & Düzelt (+20 XP)</span>
                      </>
                    )}
                  </button>
                </div>

                {writingError && (
                  <p className="rounded-lg bg-rose-50 p-3 text-xs font-medium text-rose-800 dark:bg-rose-950/40 dark:text-rose-200">
                    {writingError}
                  </p>
                )}
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                {!writingResult ? (
                  <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                    <Sparkles className="h-7 w-7 text-slate-400" />
                    <p className="mt-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                      Sınav Rubriği & Üslup Analizi
                    </p>
                    <p className="mt-1 max-w-xs text-xs text-slate-500 dark:text-slate-400">
                      Metninizi sol tarafa yazıp analiz ettiğinizde kriter bazlı puanlama, düzeltme
                      listesi ve alternatif Sie/du sürümü burada görünür.
                    </p>
                  </div>
                ) : (
                  <div className="view-enter space-y-3.5 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-700">
                      <span className="font-bold text-slate-700 dark:text-slate-300">
                        Goethe {level} Puanı
                      </span>
                      <span className="font-mono-tabular text-lg font-extrabold text-sky-700 dark:text-sky-400">
                        {writingResult.score} / {writingResult.maxScore || 25}
                      </span>
                    </div>

                    <p className="leading-relaxed text-slate-700 dark:text-slate-300">
                      {writingResult.feedbackTr}
                    </p>

                    {writingResult.inlineCorrections.length > 0 && (
                      <div className="space-y-1.5">
                        <p className="font-bold text-slate-700 dark:text-slate-300">
                          Satır İçi Düzeltmeler:
                        </p>
                        {writingResult.inlineCorrections.map((c, i) => (
                          <div
                            key={i}
                            className="rounded-lg border border-slate-200 bg-white p-2.5 dark:border-slate-700 dark:bg-slate-900"
                          >
                            <p>
                              <span className="line-through text-rose-600 dark:text-rose-400">
                                {c.wrong}
                              </span>{' '}
                              →{' '}
                              <span className="font-bold text-emerald-700 dark:text-emerald-400">
                                {c.right}
                              </span>
                            </p>
                            <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                              {c.reasonTr}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-3 dark:border-emerald-800 dark:bg-emerald-950/30">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-bold text-emerald-900 dark:text-emerald-200">
                          Düzeltilmiş Örnek Metin
                        </p>
                        <button
                          type="button"
                          onClick={() => speakGerman(writingResult.correctedText, speechRate)}
                          className="inline-flex items-center gap-1 text-emerald-800 hover:underline dark:text-emerald-300"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                          <span>Dinle</span>
                        </button>
                      </div>
                      <p className="mt-1 whitespace-pre-wrap leading-relaxed text-emerald-950 dark:text-emerald-100">
                        {writingResult.correctedText}
                      </p>
                    </div>

                    {writingResult.toneVersion && (
                      <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
                        <p className="font-bold text-slate-700 dark:text-slate-300">
                          Alternatif Üslup (Sie / du)
                        </p>
                        <p className="mt-1 whitespace-pre-wrap text-slate-700 dark:text-slate-300">
                          {writingResult.toneVersion}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {writingTemplates.map((tpl) => {
              const fullText = `${tpl.salutation}\n${tpl.opening} ${tpl.bodyExample}\n${tpl.closing}`;
              return (
                <div
                  key={tpl.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
                >
                  <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                    {tpl.type}
                  </p>
                  <h3 className="font-display mt-1 text-base font-bold text-slate-900 dark:text-slate-100">
                    {tpl.title}
                  </h3>

                  <div className="mt-4 space-y-2 rounded-lg bg-slate-50 p-4 font-sans text-sm text-slate-800 dark:bg-slate-800/60 dark:text-slate-200">
                    <p className="font-semibold">
                      <ClickableGermanText text={tpl.salutation} onWordClick={onWordClick} />
                    </p>
                    <p>
                      <ClickableGermanText text={tpl.opening} onWordClick={onWordClick} />
                    </p>
                    <p>
                      <ClickableGermanText text={tpl.bodyExample} onWordClick={onWordClick} />
                    </p>
                    <p className="whitespace-pre-line font-semibold">{tpl.closing}</p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs text-slate-600 dark:text-slate-400">{tpl.tip}</p>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          playTapSfx();
                          setDraftPrompt(`${tpl.type}: ${tpl.title}`);
                          setDraftText(fullText);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="rounded-lg border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300"
                      >
                        Editöre Aktar
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          speakGerman(
                            `${tpl.salutation} ${tpl.opening} ${tpl.bodyExample} ${tpl.closing}`,
                            speechRate
                          )
                        }
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        <span>Dinle</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
