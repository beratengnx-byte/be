import { useMemo, useState } from 'react';
import {
  Bookmark,
  Brain,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Search,
  Shuffle,
  Trash2,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  ARTIKEL_CHALLENGES,
  GermanArticle,
  VOCABULARY_ITEMS,
  VocabCategory,
} from '../data/vocabulary';
import {
  A2_ARTIKEL_CHALLENGES,
  A2_VOCABULARY_ITEMS,
  A2VocabCategory,
} from '../data/vocabularyA2';
import {
  B1_ARTIKEL_CHALLENGES,
  B1_VOCABULARY_ITEMS,
  VocabB1Category,
} from '../data/vocabularyB1';
import { playSfx, speakGerman } from '../utils/audio';
import { playTapSfx } from '../utils/soundFx';
import {
  getNextIntervalLabel,
  MistakeItem,
  SrsCardState,
  SrsRating,
} from '../utils/srs';
import { AppLevel } from './Header';
import { PronunciationWidget } from './PronunciationWidget';
import { ClickableGermanText } from './WordLookupModal';

interface VocabularyViewProps {
  level: AppLevel;
  reviewWords: string[];
  onToggleReviewWord: (wordId: string) => void;
  srsStates: Record<string, SrsCardState>;
  onReviewSrsCard: (cardId: string, cardLevel: AppLevel, rating: SrsRating) => void;
  mistakes: MistakeItem[];
  onRecordMistake: (mistake: Omit<MistakeItem, 'id' | 'createdAt'>) => void;
  onRemoveMistake: (mistakeId: string) => void;
  onGainXp: (amount: number) => void;
  onUnlockLiveBadge: () => void;
  onWordClick: (word: string) => void;
  speechRate: number;
}

type VocabSubTab = 'flashcards' | 'srs' | 'artikel-game' | 'mistakes';

const A1_CATEGORIES: VocabCategory[] = [
  'Tümü',
  'Günlük Yaşam & Ev',
  'Yiyecek & İçecek',
  'Şehir & Ulaşım',
  'Aile & Kişiler',
  'Zaman & Doğa',
  'Sağlık, Giyim & İş',
  'Temel Fiiller & Sıfatlar',
];

const A2_CATEGORIES: A2VocabCategory[] = [
  'Tümü',
  'İş, Kariyer & Eğitim',
  'Seyahat, Otel & Tatil',
  'Medya, Teknoloji & İletişim',
  'Ev, Taşınma & Eşyalar',
  'Sağlık, Spor & Beslenme',
  'Duygular, Karakter & Sosyal',
  'A2 Fiiller, Sıfatlar & Bağlaçlar',
];

const B1_CATEGORIES: VocabB1Category[] = [
  'Tümü',
  'İş, Kariyer & Ekonomi',
  'Resmi İşlemler & Hukuk',
  'Toplum, Çevre & Teknoloji',
  'Sağlık, Psikoloji & Yaşam',
  'Akademik & İletişim',
  'İleri Fiiller, Sıfatlar & Bağlaçlar',
];

function getArticleStyle(article: GermanArticle) {
  switch (article) {
    case 'der':
      return {
        label: 'der · Eril',
        textClass: 'text-blue-700 dark:text-blue-400',
      };
    case 'die':
      return {
        label: 'die · Dişil',
        textClass: 'text-rose-700 dark:text-rose-400',
      };
    case 'das':
      return {
        label: 'das · Nötr',
        textClass: 'text-emerald-700 dark:text-emerald-400',
      };
    default:
      return {
        label: 'Fiil / Sıfat / Bağlaç',
        textClass: 'text-slate-600 dark:text-slate-400',
      };
  }
}

function shuffleIndices(length: number): number[] {
  const arr = Array.from({ length }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function VocabularyView({
  level,
  reviewWords,
  onToggleReviewWord,
  srsStates,
  onReviewSrsCard,
  mistakes,
  onRecordMistake,
  onRemoveMistake,
  onGainXp,
  onUnlockLiveBadge,
  onWordClick,
  speechRate,
}: VocabularyViewProps) {
  const vocabItems =
    level === 'A1'
      ? VOCABULARY_ITEMS
      : level === 'A2'
        ? A2_VOCABULARY_ITEMS
        : B1_VOCABULARY_ITEMS;

  const artikelChallenges =
    level === 'A1'
      ? ARTIKEL_CHALLENGES
      : level === 'A2'
        ? A2_ARTIKEL_CHALLENGES
        : B1_ARTIKEL_CHALLENGES;

  const categories: string[] =
    level === 'A1' ? A1_CATEGORIES : level === 'A2' ? A2_CATEGORIES : B1_CATEGORIES;

  const [subTab, setSubTab] = useState<VocabSubTab>('flashcards');
  const [category, setCategory] = useState<string>('Tümü');
  const [onlyReview, setOnlyReview] = useState(false);
  const [query, setQuery] = useState('');
  const [cardIdx, setCardIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [srsFlipped, setSrsFlipped] = useState(false);

  const [deckOrder, setDeckOrder] = useState<number[]>(() =>
    shuffleIndices(artikelChallenges.length)
  );
  const [gamePos, setGamePos] = useState(0);
  const [selectedArtikel, setSelectedArtikel] = useState<'der' | 'die' | 'das' | null>(null);
  const [gameStreak, setGameStreak] = useState(0);
  const [gameCorrectCount, setGameCorrectCount] = useState(0);
  const [gameTotalCount, setGameTotalCount] = useState(0);

  const filteredVocab = useMemo(() => {
    const q = query.trim().toLowerCase();
    return vocabItems.filter((item) => {
      if (onlyReview && !reviewWords.includes(item.id)) return false;
      if (category !== 'Tümü' && item.category !== category) return false;
      if (!q) return true;
      return `${item.article} ${item.word} ${item.tr} ${item.exampleDe}`.toLowerCase().includes(q);
    });
  }, [vocabItems, category, onlyReview, query, reviewWords]);

  const dueSrsQueue = useMemo(() => {
    const now = Date.now();
    // Prioritize bookmarked words or cards already in srsStates due now, then unseen cards in current level
    const dueExisting = vocabItems.filter((item) => {
      const st = srsStates[item.id];
      return st && st.nextReviewAt <= now;
    });
    const unseen = vocabItems.filter((item) => !srsStates[item.id]);
    return [...dueExisting, ...unseen];
  }, [vocabItems, srsStates]);

  const activeSrsCard = dueSrsQueue[0];
  const activeSrsState = activeSrsCard ? srsStates[activeSrsCard.id] : undefined;

  const safeIdx = filteredVocab.length > 0 ? Math.min(cardIdx, filteredVocab.length - 1) : 0;
  const currentCard = filteredVocab[safeIdx];
  const currentChallenge = artikelChallenges[deckOrder[gamePos % deckOrder.length]];

  const handleArtikelChoice = (choice: 'der' | 'die' | 'das') => {
    if (selectedArtikel !== null) return;
    setSelectedArtikel(choice);
    const isCorrect = choice === currentChallenge.article;
    playSfx(isCorrect);
    setGameTotalCount((c) => c + 1);
    if (isCorrect) {
      setGameCorrectCount((c) => c + 1);
      setGameStreak((s) => s + 1);
      onGainXp(15);
      speakGerman(`${currentChallenge.article} ${currentChallenge.word}`, speechRate);
    } else {
      setGameStreak(0);
      onRecordMistake({
        level,
        topic: `${level} Artikel Oyunu`,
        prompt: `___ ${currentChallenge.word} (${currentChallenge.tr})`,
        correctAnswer: `${currentChallenge.article} ${currentChallenge.word}`,
        userAnswer: `${choice} ${currentChallenge.word}`,
        explanation: currentChallenge.hint,
      });
    }
  };

  const handleNextArtikel = () => {
    playTapSfx();
    setSelectedArtikel(null);
    if (gamePos + 1 >= deckOrder.length) {
      setDeckOrder(shuffleIndices(artikelChallenges.length));
      setGamePos(0);
    } else {
      setGamePos((p) => p + 1);
    }
  };

  const handleReshuffleGame = () => {
    playTapSfx();
    setDeckOrder(shuffleIndices(artikelChallenges.length));
    setGamePos(0);
    setSelectedArtikel(null);
  };

  const levelMistakes = mistakes.filter((m) => m.level === level);

  return (
    <section className="view-enter space-y-6">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between dark:border-slate-800">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
            {level} Kelime, Akıllı SRS & Artikel Stüdyosu
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            {vocabItems.length} {level} kelime kartı, mikrofonda telaffuz testi, bilimsel SM-2
            aralıklı tekrar (SRS) ve Hata Kutusu.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 self-start rounded-lg bg-slate-100 p-1 dark:bg-slate-900">
          {(
            [
              ['flashcards', `Kelime Kartları (${vocabItems.length})`],
              ['srs', `Akıllı SRS (${dueSrsQueue.length})`],
              ['artikel-game', `Artikel Oyunu (${artikelChallenges.length})`],
              ['mistakes', `Hata Kutum (${levelMistakes.length})`],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                playTapSfx();
                setSubTab(id);
              }}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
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

      {subTab === 'flashcards' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-600 dark:text-slate-400">
            <span className="font-semibold text-blue-700 dark:text-blue-400">der · Eril</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-rose-700 dark:text-rose-400">die · Dişil</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-emerald-700 dark:text-emerald-400">das · Nötr</span>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    playTapSfx();
                    setCategory(cat);
                    setCardIdx(0);
                    setIsFlipped(false);
                  }}
                  className={`tactile-tile rounded-lg border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap ${
                    category === cat
                      ? 'border-sky-600 bg-sky-50 font-semibold text-sky-900 dark:border-sky-500 dark:bg-sky-950/60 dark:text-sky-200'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-sky-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  playTapSfx();
                  setOnlyReview((v) => !v);
                  setCardIdx(0);
                  setIsFlipped(false);
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                  onlyReview
                    ? 'border-amber-500 bg-amber-50 text-amber-800 dark:border-amber-500 dark:bg-amber-950/50 dark:text-amber-300'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                <Bookmark className="h-3.5 w-3.5" />
                <span>Tekrar Listem ({reviewWords.length})</span>
              </button>

              <div className="relative flex-1 sm:w-52">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setCardIdx(0);
                    setIsFlipped(false);
                  }}
                  placeholder="Kelime ara..."
                  className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </div>
            </div>
          </div>

          {!currentCard ? (
            <div className="rounded-xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Bu filtrede kelime kartı bulunmuyor.
              </p>
              <button
                type="button"
                onClick={() => {
                  setOnlyReview(false);
                  setCategory('Tümü');
                  setQuery('');
                }}
                className="mt-3 text-xs font-semibold text-sky-600 hover:underline dark:text-sky-400"
              >
                Tüm kelimeleri göster
              </button>
            </div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-start">
              <div className="space-y-4">
                <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>{currentCard.category}</span>
                    <span className="font-mono-tabular">
                      {safeIdx + 1} / {filteredVocab.length}
                    </span>
                  </div>

                  <div className="my-7 text-center">
                    <p
                      className={`text-xs font-semibold ${getArticleStyle(currentCard.article).textClass}`}
                    >
                      {getArticleStyle(currentCard.article).label}
                    </p>
                    <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
                      <button
                        type="button"
                        onClick={() => onWordClick(currentCard.word)}
                        className="hover:text-sky-700 dark:hover:text-sky-400"
                        title="Çekim ve hal tablosunu aç"
                      >
                        {currentCard.article !== 'yok' ? `${currentCard.article} ` : ''}
                        {currentCard.word}
                      </button>
                    </h2>
                    {currentCard.plural && currentCard.plural !== '—' && (
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        Çoğul: {currentCard.plural}
                      </p>
                    )}

                    <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          speakGerman(
                            currentCard.article !== 'yok'
                              ? `${currentCard.article} ${currentCard.word}`
                              : currentCard.word,
                            speechRate
                          )
                        }
                        className="tactile-btn inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        <Volume2 className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                        <span>Kelimeyi Dinle</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          playTapSfx();
                          setIsFlipped((f) => !f);
                        }}
                        className="tactile-btn rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                      >
                        {isFlipped ? 'Anlamı Gizle' : 'Anlamı & Örneği Göster'}
                      </button>
                    </div>
                  </div>

                  {isFlipped && (
                    <div className="view-enter space-y-3 border-t border-slate-200 pt-5 dark:border-slate-800">
                      <div className="text-center">
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          Türkçe Anlamı
                        </p>
                        <p className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                          {currentCard.tr}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 p-3.5 dark:bg-slate-800/60">
                        <div>
                          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                            <ClickableGermanText
                              text={currentCard.exampleDe}
                              onWordClick={onWordClick}
                            />
                          </p>
                          <p className="text-xs text-slate-600 dark:text-slate-400">
                            {currentCard.exampleTr}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakGerman(currentCard.exampleDe, speechRate)}
                          aria-label="Örnek cümleyi dinle"
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>
                      </div>

                      {currentCard.clue && (
                        <p className="text-xs font-medium text-amber-800 dark:text-amber-300">
                          İpucu: {currentCard.clue}
                        </p>
                      )}
                    </div>
                  )}

                  <div className="mt-5">
                    <PronunciationWidget
                      compact
                      targetText={
                        currentCard.article !== 'yok'
                          ? `${currentCard.article} ${currentCard.word}`
                          : currentCard.word
                      }
                      level={level}
                      speechRate={speechRate}
                      onPracticed={() => {
                        onUnlockLiveBadge();
                        onGainXp(15);
                      }}
                    />
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => {
                        playTapSfx();
                        setCardIdx((i) => (i - 1 + filteredVocab.length) % filteredVocab.length);
                        setIsFlipped(false);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span>Önceki</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        playTapSfx();
                        onToggleReviewWord(currentCard.id);
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        reviewWords.includes(currentCard.id)
                          ? 'border-amber-500 bg-amber-50 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      <Bookmark className="h-3.5 w-3.5" />
                      <span>
                        {reviewWords.includes(currentCard.id)
                          ? 'Tekrar Listesinde'
                          : 'Tekrara Ekle'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        playTapSfx();
                        setCardIdx((i) => (i + 1) % filteredVocab.length);
                        setIsFlipped(false);
                      }}
                      className="tactile-btn inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                    >
                      <span>Sonraki</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="max-h-[580px] overflow-y-auto rounded-xl border border-slate-200 bg-white divide-y divide-slate-200 dark:border-slate-800 dark:bg-slate-900 dark:divide-slate-800">
                {filteredVocab.map((item, idx) => {
                  const style = getArticleStyle(item.article);
                  const active = idx === safeIdx;
                  return (
                    <div
                      key={item.id}
                      className={`flex items-center justify-between gap-3 px-4 py-3 transition-colors ${
                        active ? 'bg-sky-50/80 dark:bg-sky-950/40' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          playTapSfx();
                          setCardIdx(idx);
                          setIsFlipped(true);
                        }}
                        className="min-w-0 flex-1 text-left"
                      >
                        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {item.article !== 'yok' && (
                            <span className={`mr-1.5 ${style.textClass}`}>{item.article}</span>
                          )}
                          {item.word}
                        </p>
                        <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                          {item.tr}
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          speakGerman(
                            item.article !== 'yok' ? `${item.article} ${item.word}` : item.word,
                            speechRate
                          )
                        }
                        aria-label={`${item.word} dinle`}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-200 text-slate-500 hover:text-sky-600 dark:border-slate-700 dark:text-slate-400"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {subTab === 'srs' && (
        <div className="mx-auto max-w-xl rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              <div>
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  Akıllı Aralıklı Tekrar (SM-2 SRS)
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Zorlandığınız kelimeler daha sık, kolay bildikleriniz daha uzun aralıkla çıkar
                </p>
              </div>
            </div>
            <span className="font-mono-tabular text-xs font-bold text-slate-700 dark:text-slate-300">
              {dueSrsQueue.length} Bekleyen
            </span>
          </div>

          {!activeSrsCard ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-500" />
              <p className="mt-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                Bugünkü {level} SRS tekrar kuyruğunu tamamladınız!
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Yeni tekrar zamanı geldiğinde kartlar otomatik olarak burada görünecektir.
              </p>
            </div>
          ) : (
            <div className="space-y-6 pt-6">
              <div className="text-center">
                <p
                  className={`text-xs font-semibold ${getArticleStyle(activeSrsCard.article).textClass}`}
                >
                  {activeSrsCard.category} · {getArticleStyle(activeSrsCard.article).label}
                </p>
                <h3 className="font-display mt-2 text-3xl font-extrabold text-slate-900 dark:text-slate-100">
                  {activeSrsCard.article !== 'yok' ? `${activeSrsCard.article} ` : ''}
                  {activeSrsCard.word}
                </h3>

                <div className="mt-4 flex justify-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      speakGerman(
                        activeSrsCard.article !== 'yok'
                          ? `${activeSrsCard.article} ${activeSrsCard.word}`
                          : activeSrsCard.word,
                        speechRate
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <Volume2 className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                    <span>Dinle</span>
                  </button>

                  {!srsFlipped && (
                    <button
                      type="button"
                      onClick={() => {
                        playTapSfx();
                        setSrsFlipped(true);
                      }}
                      className="tactile-btn rounded-lg bg-sky-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
                    >
                      Cevabı Göster
                    </button>
                  )}
                </div>
              </div>

              {srsFlipped && (
                <div className="view-enter space-y-4 border-t border-slate-200 pt-5 dark:border-slate-800">
                  <div className="rounded-xl bg-slate-50 p-4 text-center dark:bg-slate-800/60">
                    <p className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                      {activeSrsCard.tr}
                    </p>
                    <p className="mt-1.5 text-xs font-medium text-slate-700 dark:text-slate-300">
                      {activeSrsCard.exampleDe}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {activeSrsCard.exampleTr}
                    </p>
                  </div>

                  <div>
                    <p className="mb-2 text-center text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Hatırlama düzeyini seç (+10 XP):
                    </p>
                    <div className="grid grid-cols-4 gap-2">
                      {(
                        [
                          ['again', 'Tekrar Et', 'border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-200'],
                          ['hard', 'Zor', 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200'],
                          ['good', 'İyi', 'border-sky-300 bg-sky-50 text-sky-800 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-200'],
                          ['easy', 'Kolay', 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200'],
                        ] as const
                      ).map(([rating, label, tone]) => (
                        <button
                          key={rating}
                          type="button"
                          onClick={() => {
                            playSfx(rating !== 'again');
                            onReviewSrsCard(activeSrsCard.id, level, rating);
                            onGainXp(rating === 'again' ? 3 : 10);
                            setSrsFlipped(false);
                          }}
                          className={`tactile-tile flex flex-col items-center rounded-xl border p-2.5 text-center ${tone}`}
                        >
                          <span className="text-xs font-bold">{label}</span>
                          <span className="mt-0.5 font-mono-tabular text-[10px] opacity-80">
                            {getNextIntervalLabel(activeSrsState, rating)}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {subTab === 'artikel-game' && (
        <div className="mx-auto max-w-xl rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
            <div className="flex items-center gap-3">
              <span className="font-mono-tabular font-semibold text-slate-900 dark:text-slate-100">
                Seri: {gameStreak}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">
                Doğru: {gameCorrectCount}/{gameTotalCount}
              </span>
              <span aria-hidden="true">·</span>
              <span>Her doğru +15 XP</span>
            </div>

            <button
              type="button"
              onClick={handleReshuffleGame}
              className="inline-flex items-center gap-1 font-medium text-sky-700 hover:underline dark:text-sky-400"
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span>Karıştır</span>
            </button>
          </div>

          <div className="my-8 text-center">
            <p className="font-mono-tabular text-xs text-slate-400">
              Soru {(gamePos % deckOrder.length) + 1} / {deckOrder.length}
            </p>
            <h2 className="font-display mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl dark:text-slate-100">
              {selectedArtikel ? `${currentChallenge.article} ` : '___ '}
              {currentChallenge.word}
            </h2>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
              ({currentChallenge.tr})
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {(['der', 'die', 'das'] as const).map((art) => {
              const style = getArticleStyle(art);
              const isChosen = selectedArtikel === art;
              const isCorrectOption = currentChallenge.article === art;
              let btnStyle =
                'border-slate-200 bg-slate-50 text-slate-900 hover:border-sky-400 hover:bg-sky-50/50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100';

              if (selectedArtikel !== null) {
                if (isCorrectOption) {
                  btnStyle = 'animate-pop border-emerald-600 bg-emerald-600 text-white';
                } else if (isChosen) {
                  btnStyle =
                    'animate-shake border-rose-500 bg-rose-50 text-rose-800 dark:bg-rose-950/60 dark:text-rose-200';
                } else {
                  btnStyle =
                    'border-slate-200 bg-slate-50 text-slate-400 opacity-60 dark:border-slate-800 dark:bg-slate-900';
                }
              }

              return (
                <button
                  key={art}
                  type="button"
                  disabled={selectedArtikel !== null}
                  onClick={() => handleArtikelChoice(art)}
                  className={`tactile-tile flex flex-col items-center justify-center rounded-xl border-2 px-3 py-4 transition-colors ${btnStyle}`}
                >
                  <span className="font-display text-lg font-bold">{art}</span>
                  <span
                    className={`mt-0.5 text-[11px] font-medium ${
                      selectedArtikel !== null && isCorrectOption ? 'text-emerald-50' : style.textClass
                    }`}
                  >
                    {art === 'der' ? 'Eril' : art === 'die' ? 'Dişil' : 'Nötr'}
                  </span>
                </button>
              );
            })}
          </div>

          {selectedArtikel !== null && (
            <div className="mt-6 space-y-4 border-t border-slate-200 pt-5 dark:border-slate-800">
              <div
                className={`flex items-start gap-2.5 rounded-lg p-3.5 text-sm ${
                  selectedArtikel === currentChallenge.article
                    ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                    : 'bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
                }`}
              >
                {selectedArtikel === currentChallenge.article ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                )}
                <div>
                  <p className="font-semibold">
                    {selectedArtikel === currentChallenge.article
                      ? `Doğru! +15 XP — ${currentChallenge.article} ${currentChallenge.word}`
                      : `Yanlış — Doğrusu: ${currentChallenge.article} ${currentChallenge.word}`}
                  </p>
                  <p className="mt-0.5 text-xs opacity-90">{currentChallenge.hint}</p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() =>
                    speakGerman(
                      `${currentChallenge.article} ${currentChallenge.word}`,
                      speechRate
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <Volume2 className="h-4 w-4" />
                  <span>Telaffuzu Dinle</span>
                </button>

                <button
                  type="button"
                  onClick={handleNextArtikel}
                  className="tactile-btn inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                >
                  <span>Sonraki Kelime</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {selectedArtikel === null && (
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={handleNextArtikel}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Pas Geç</span>
              </button>
            </div>
          )}
        </div>
      )}

      {subTab === 'mistakes' && (
        <div className="mx-auto max-w-3xl space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              {level} Hata Kutum ({levelMistakes.length} Kayıt)
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Yanlış yaptığınız artikel, test ve sınav soruları otomatik olarak burada toplanır.
              Tekrar edip öğrendikten sonra kutudan çıkarabilirsiniz.
            </p>
          </div>

          {levelMistakes.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
              <CheckCircle2 className="mx-auto h-7 w-7 text-emerald-500" />
              <p className="mt-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                {level} hata kutunuz şu anda tertemiz!
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {levelMistakes.map((m) => (
                <div
                  key={m.id}
                  className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                        {m.topic}
                      </p>
                      <p className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-100">
                        {m.prompt}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => speakGerman(m.correctAnswer, speechRate)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:text-sky-600 dark:border-slate-700 dark:text-slate-300"
                        aria-label="Doğru cevabı dinle"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          playTapSfx();
                          onRemoveMistake(m.id);
                        }}
                        className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Öğrendim</span>
                      </button>
                    </div>
                  </div>
                  <div className="mt-3 rounded-lg bg-slate-50 p-3 text-xs dark:bg-slate-800/60">
                    <p className="font-semibold text-emerald-700 dark:text-emerald-400">
                      Doğrusu: {m.correctAnswer}
                    </p>
                    {m.userAnswer && (
                      <p className="mt-0.5 text-rose-700 dark:text-rose-400">
                        Sizin yanıtınız: {m.userAnswer}
                      </p>
                    )}
                    <p className="mt-1 text-slate-600 dark:text-slate-400">{m.explanation}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
