import { useEffect, useRef, useState } from 'react';
import { Calendar, CheckCircle2, Shuffle, Volume2, XCircle } from 'lucide-react';
import {
  CORE_NUMBERS,
  GERMAN_ALPHABET,
  MONTHS_SEASONS,
  SOUND_COMBOS,
  WEEKDAYS,
} from '../data/basics';
import {
  A2_PRONUNCIATION_RULES,
  A2_TIME_EXPRESSIONS,
  LARGE_NUMBERS_AND_FRACTIONS,
  ORDINAL_NUMBERS,
  yearToGerman,
} from '../data/basicsA2';
import {
  B1_MODAL_PARTICLES,
  B1_PRONUNCIATION_RULES,
  B1_STAT_EXPRESSIONS,
} from '../data/basicsB1';
import { playSfx, speakGerman, speakSequence, stopSpeaking } from '../utils/audio';
import {
  formatCasualTimeGerman,
  formatOfficialTimeGerman,
  numberToGerman,
} from '../utils/germanNumbers';
import { playTapSfx } from '../utils/soundFx';
import { AppLevel } from './Header';
import { PronunciationWidget } from './PronunciationWidget';

interface BasicsViewProps {
  level: AppLevel;
  onGainXp: (amount: number) => void;
  speechRate: number;
}

type BasicsSubTab = 'alphabet' | 'numbers' | 'time';
type A2BasicsSubTab = 'rules' | 'numbers' | 'dates';
type B1BasicsSubTab = 'rules' | 'particles' | 'stats';

function generateNumberQuiz() {
  const answer = Math.floor(Math.random() * 98) + 2;
  const opts = new Set<number>([answer]);
  while (opts.size < 4) {
    const candidate = Math.floor(Math.random() * 98) + 2;
    opts.add(candidate);
  }
  const options = Array.from(opts).sort(() => Math.random() - 0.5);
  return { answer, options };
}

function getOrdinalStem(day: number): string {
  const irregular: Record<number, string> = {
    1: 'erste',
    3: 'dritte',
    7: 'siebte',
    8: 'achte',
    16: 'sechzehnte',
    17: 'siebzehnte',
  };
  if (irregular[day]) return irregular[day];
  if (day < 20) return `${numberToGerman(day)}te`;
  if (day === 20) return 'zwanzigste';
  if (day === 30) return 'dreißigste';
  if (day === 21) return 'einundzwanzigste';
  if (day === 23) return 'dreiundzwanzigste';
  if (day === 27) return 'siebenundzwanzigste';
  if (day === 28) return 'achtundzwanzigste';
  if (day === 31) return 'einunddreißigste';
  return `${numberToGerman(day)}ste`;
}

export function BasicsView({ level, onGainXp, speechRate }: BasicsViewProps) {
  const [subTab, setSubTab] = useState<BasicsSubTab>('alphabet');
  const [a2SubTab, setA2SubTab] = useState<A2BasicsSubTab>('rules');
  const [b1SubTab, setB1SubTab] = useState<B1BasicsSubTab>('rules');
  const [b1PracticeWord, setB1PracticeWord] = useState('Krankenversicherungskarte');

  const [selectedLetter, setSelectedLetter] = useState(GERMAN_ALPHABET[0]);
  const [spellInput, setSpellInput] = useState('BERLIN');
  const [spellingActiveIdx, setSpellingActiveIdx] = useState<number | null>(null);
  const cancelSpellRef = useRef<(() => void) | null>(null);

  const [numberInput, setNumberInput] = useState(47);
  const [numQuiz, setNumQuiz] = useState(() => generateNumberQuiz());
  const [numQuizPicked, setNumQuizPicked] = useState<number | null>(null);

  const [clockHour, setClockHour] = useState(14);
  const [clockMinute, setClockMinute] = useState(30);

  // A2 Year & Date states
  const [yearInput, setYearInput] = useState(1995);
  const [dateDay, setDateDay] = useState(15);
  const [dateMonth, setDateMonth] = useState(MONTHS_SEASONS[4].de);

  useEffect(() => {
    return () => {
      cancelSpellRef.current?.();
      stopSpeaking();
    };
  }, []);

  const letterLookup = new Map(
    GERMAN_ALPHABET.map((l) => [l.upper.toLowerCase(), l])
  );

  const spellTokens = spellInput
    .trim()
    .split('')
    .map((ch) => {
      const lower = ch.toLowerCase();
      const found = letterLookup.get(lower === 'ß' ? 'ß' : lower);
      return {
        char: ch,
        phonetic: found?.phoneticTr || ch,
        speak: found ? found.upper : ch,
      };
    })
    .filter((t) => t.char.trim().length > 0);

  const handleSpellPlay = () => {
    if (spellingActiveIdx !== null) {
      cancelSpellRef.current?.();
      stopSpeaking();
      setSpellingActiveIdx(null);
      return;
    }
    if (spellTokens.length === 0) return;
    cancelSpellRef.current = speakSequence(
      spellTokens.map((t) => t.speak),
      Math.min(speechRate, 0.85),
      (idx) => setSpellingActiveIdx(idx),
      () => {
        setSpellingActiveIdx(null);
        cancelSpellRef.current = null;
      }
    );
  };

  const handlePickNumberQuiz = (val: number) => {
    if (numQuizPicked !== null) return;
    setNumQuizPicked(val);
    const isOk = val === numQuiz.answer;
    playSfx(isOk);
    if (isOk) {
      onGainXp(10);
    }
  };

  const handleNextNumberQuiz = () => {
    const next = generateNumberQuiz();
    setNumQuiz(next);
    setNumQuizPicked(null);
    speakGerman(numberToGerman(next.answer), speechRate);
  };

  if (level === 'B1') {
    return (
      <section className="view-enter space-y-6">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between dark:border-slate-800">
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
              B1 İleri Temeller: Vurgu, Modal Partikeller & İstatistik
            </h1>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Bileşik kelimelerde vurgu (Komposita), cümleye doğal Almanca ruhu katan modal
              partikeller (doch, mal, halt, ja) ve sunum/grafik ifadeleri.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 self-start rounded-lg bg-slate-100 p-1 dark:bg-slate-900">
            {(
              [
                ['rules', `B1 Telaffuz & Vurgu (${B1_PRONUNCIATION_RULES.length})`],
                ['particles', `Modal Partikeller (${B1_MODAL_PARTICLES.length})`],
                ['stats', `Grafik & Oran (${B1_STAT_EXPRESSIONS.length})`],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  playTapSfx();
                  setB1SubTab(id);
                }}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                  b1SubTab === id
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-100'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {b1SubTab === 'rules' && (
          <div className="space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                B1 İleri Telaffuz, Tonlama & Bileşik İsim Vurgusu
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Satıra tıklayarak seçili kelimeyi aşağıdaki mikrofon testine gönderebilir veya
                doğrudan dinleyebilirsiniz.
              </p>

              <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50 text-xs dark:border-slate-800 dark:bg-slate-800/70">
                    <tr>
                      <th className="px-4 py-2.5 font-semibold">Kural / Kalıp</th>
                      <th className="px-4 py-2.5 font-semibold">Türkçe Açıklama</th>
                      <th className="px-4 py-2.5 font-semibold">Örnek & Okunuş</th>
                      <th className="w-24 px-4 py-2.5 text-right font-semibold">Dinle / Seç</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {B1_PRONUNCIATION_RULES.map((row) => (
                      <tr
                        key={row.pattern}
                        className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                      >
                        <td className="px-4 py-3 font-bold text-sky-700 dark:text-sky-400">
                          {row.pattern}
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-700 dark:text-slate-300">
                          {row.ruleTr}
                        </td>
                        <td className="px-4 py-3 text-slate-900 dark:text-slate-100">
                          <p className="font-semibold">{row.exampleDe}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            ({row.exampleReading}) · {row.exampleTr}
                          </p>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                playTapSfx();
                                const firstExample = row.exampleDe.split('/')[0].trim();
                                setB1PracticeWord(firstExample);
                                speakGerman(row.exampleDe.replace(/\s*\/\s*/g, ', '), speechRate);
                              }}
                              aria-label={`${row.exampleDe} dinle ve seç`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:text-sky-700 dark:border-slate-700 dark:text-slate-300"
                            >
                              <Volume2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
              <PronunciationWidget
                targetText={b1PracticeWord}
                level="B1"
                speechRate={speechRate}
                onPracticed={() => onGainXp(15)}
              />
            </div>
          </div>
        )}

        {b1SubTab === 'particles' && (
          <div className="grid gap-4 md:grid-cols-2">
            {B1_MODAL_PARTICLES.map((p) => (
              <div
                key={p.particle}
                className="tactile-tile flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-lg font-extrabold text-sky-700 dark:text-sky-400">
                      {p.particle}
                    </span>
                    <button
                      type="button"
                      onClick={() => speakGerman(p.exampleDe, speechRate)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:text-sky-600 dark:border-slate-700 dark:text-slate-300"
                      aria-label={`${p.exampleDe} dinle`}
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mt-1 text-xs font-bold text-slate-900 dark:text-slate-100">
                    {p.meaningTr}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {p.usage}
                  </p>
                </div>

                <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800/60">
                  <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                    {p.exampleDe}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {p.exampleTr}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {b1SubTab === 'stats' && (
          <div className="grid gap-3 sm:grid-cols-2">
            {B1_STAT_EXPRESSIONS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => speakGerman(item.de, speechRate)}
                className="tactile-tile flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <p className="text-xs font-bold text-sky-700 dark:text-sky-400">{item.label}</p>
                  <p className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-100">
                    {item.de}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{item.tr}</p>
                </div>
                <Volume2 className="h-4 w-4 shrink-0 text-slate-400" />
              </button>
            ))}
          </div>
        )}
      </section>
    );
  }

  if (level === 'A2') {
    const ordinalStem = getOrdinalStem(dateDay);
    const dateWithAm = `am ${ordinalStem}n ${dateMonth}`;
    const dateNominative = `Heute ist der ${ordinalStem} ${dateMonth}.`;

    return (
      <section className="space-y-6">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between dark:border-slate-800">
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
              A2 Başlangıç: Telaffuz, Sıra Sayıları & Tarihler
            </h1>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              A2 seviyesinde vurgu kuralları, sıra sayıları (1.–100.), yıl okuma (1100–2099),
              kesirler ve tarih/zaman zarfları.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 self-start rounded-lg bg-slate-100 p-1 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setA2SubTab('rules')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                a2SubTab === 'rules'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-100'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              A2 Telaffuz & Vurgu ({A2_PRONUNCIATION_RULES.length})
            </button>
            <button
              type="button"
              onClick={() => setA2SubTab('numbers')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                a2SubTab === 'numbers'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-100'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Sıra & Büyük Sayılar
            </button>
            <button
              type="button"
              onClick={() => setA2SubTab('dates')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                a2SubTab === 'dates'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-100'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Tarih & Zaman Zarfları
            </button>
          </div>
        </div>

        {a2SubTab === 'rules' && (
          <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              A2 İleri Telaffuz, Ekler ve Vurgu Kuralları
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Uzun A2 kelimelerinde (-tion, -ieren, -ig, ayrılan/ayrılmayan ön ekler) doğru vurgu ve
              okunuşu dinleyerek pekiştirin.
            </p>

            <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs dark:border-slate-800 dark:bg-slate-800/70">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold">Kural / Kalıp</th>
                    <th className="px-4 py-2.5 font-semibold">Türkçe Açıklama</th>
                    <th className="px-4 py-2.5 font-semibold">Örnek & Okunuş</th>
                    <th className="px-4 py-2.5 font-semibold">Anlamı</th>
                    <th className="w-16 px-4 py-2.5 text-right font-semibold">Dinle</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {A2_PRONUNCIATION_RULES.map((row) => (
                    <tr key={row.pattern} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="px-4 py-3 font-bold text-sky-700 dark:text-sky-400">
                        {row.pattern}
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-700 dark:text-slate-300">
                        {row.ruleTr}
                      </td>
                      <td className="px-4 py-3 text-slate-900 dark:text-slate-100">
                        <span className="font-semibold">{row.exampleDe}</span>{' '}
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          ({row.exampleReading})
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-600 dark:text-slate-400">
                        {row.exampleTr}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => speakGerman(row.exampleDe.replace(/\s*\/\s*/g, ', '), speechRate)}
                          aria-label={`${row.exampleDe} dinle`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:text-sky-700 dark:border-slate-700 dark:text-slate-300"
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {a2SubTab === 'numbers' && (
          <div className="space-y-8">
            <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                Sıra Sayıları (Ordinalzahlen · 1. – 100.)
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                1–19 arası "-te", 20 ve sonrası "-ste" alır. "am" ile tarih söylerken sonuna "-n" eklenir.
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {ORDINAL_NUMBERS.map((item) => (
                  <button
                    key={item.num}
                    type="button"
                    onClick={() => speakGerman(item.withAm, speechRate)}
                    className="flex items-start justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50/70 p-3 text-left transition-colors hover:border-sky-400 hover:bg-sky-50/50 dark:border-slate-800 dark:bg-slate-800/40 dark:hover:border-sky-600"
                  >
                    <div>
                      <p className="font-mono-tabular text-xs font-extrabold text-sky-700 dark:text-sky-400">
                        {item.num}. ({item.base})
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-slate-900 dark:text-slate-100">
                        {item.withAm}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        ({item.phoneticTr})
                      </p>
                      {item.note && (
                        <p className="mt-1 text-[11px] font-medium text-amber-700 dark:text-amber-300">
                          {item.note}
                        </p>
                      )}
                    </div>
                    <Volume2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Almanca Yıl Okuma Aracı (1100 – 2099)
                </h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  2000 öncesi yıllar yüzlük gruplara bölünür (1995 = neunzehnhundertfünfundneunzig),
                  2000 sonrası normal sayı gibi okunur.
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <input
                    type="number"
                    min={1100}
                    max={2099}
                    value={yearInput}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      setYearInput(Number.isNaN(val) ? 2000 : Math.max(1100, Math.min(2099, val)));
                    }}
                    className="font-mono-tabular w-32 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-lg font-bold text-slate-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const rnd = Math.floor(Math.random() * (2035 - 1950 + 1)) + 1950;
                      setYearInput(rnd);
                      speakGerman(yearToGerman(rnd), speechRate);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                  >
                    <Shuffle className="h-3.5 w-3.5" />
                    <span>Rastgele</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => speakGerman(yearToGerman(yearInput), speechRate)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>Dinle</span>
                  </button>
                </div>

                <div className="mt-4 rounded-lg bg-slate-50 p-4 dark:bg-slate-800/60">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Almanca Yıl Okunuşu
                  </p>
                  <p className="font-display mt-1 break-words text-xl font-bold text-slate-900 dark:text-slate-100">
                    {yearToGerman(yearInput)}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {[1989, 1995, 2000, 2010, 2026].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        setYearInput(preset);
                        speakGerman(yearToGerman(preset), speechRate);
                      }}
                      className="font-mono-tabular rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-sky-400 hover:bg-sky-50/50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Büyük Sayılar, Kesirler, Yüzdeler & Fiyatlar
                </h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Dinlemek için herhangi bir ifadeye tıklayın.
                </p>

                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  {LARGE_NUMBERS_AND_FRACTIONS.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => speakGerman(item.de.replace(/\s*\/\s*/g, ', '), speechRate)}
                      className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2.5 text-left transition-colors hover:border-sky-400 dark:border-slate-800 dark:bg-slate-800/40"
                    >
                      <div>
                        <p className="font-mono-tabular text-xs font-bold text-sky-700 dark:text-sky-400">
                          {item.label} · {item.tr}
                        </p>
                        <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                          {item.de}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          ({item.phoneticTr})
                        </p>
                      </div>
                      <Volume2 className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {a2SubTab === 'dates' && (
          <div className="space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    İnteraktif Tarih Oluşturucu (Das Datum)
                  </h2>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Gün ve ayı seçerek Almanca hem "Bugün ayın kaçı?" hem de "... tarihinde"
                    yapılarını dinleyin.
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 text-lg font-extrabold text-sky-700 dark:text-sky-400">
                  <Calendar className="h-5 w-5" />
                  <span className="font-mono-tabular">
                    {dateDay}. {dateMonth}
                  </span>
                </div>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <div className="mb-1 flex justify-between text-xs font-medium text-slate-600 dark:text-slate-400">
                    <label htmlFor="a2-date-day">Gün: {dateDay}.</label>
                    <span className="font-mono-tabular">1 – 31</span>
                  </div>
                  <input
                    id="a2-date-day"
                    type="range"
                    min={1}
                    max={31}
                    value={dateDay}
                    onChange={(e) => setDateDay(Number(e.target.value))}
                    className="w-full accent-sky-600"
                  />
                </div>

                <div>
                  <label
                    htmlFor="a2-date-month"
                    className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400"
                  >
                    Ay Seçimi
                  </label>
                  <select
                    id="a2-date-month"
                    value={dateMonth}
                    onChange={(e) => setDateMonth(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  >
                    {MONTHS_SEASONS.map((m) => (
                      <option key={m.de} value={m.de}>
                        {m.de} ({m.tr})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 p-4 dark:bg-slate-800/60">
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Tarihte ("Wann? → am ...-en")
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-slate-900 dark:text-slate-100">
                      {dateWithAm}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakGerman(dateWithAm, speechRate)}
                    aria-label="Tarih edatlı halini dinle"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 p-4 dark:bg-slate-800/60">
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Bugünün Tarihi ("Welcher Tag ist heute?")
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-slate-900 dark:text-slate-100">
                      {dateNominative}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakGerman(dateNominative, speechRate)}
                    aria-label="Bugünün tarihini dinle"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                A2 Zaman Zarfları ve Edatlı İfadeler (seit · vor · in · ab)
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Örnek cümleyi sesli dinlemek için karta tıklayın.
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {A2_TIME_EXPRESSIONS.map((item) => (
                  <button
                    key={item.de}
                    type="button"
                    onClick={() => speakGerman(item.example, speechRate)}
                    className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50/70 p-4 text-left transition-colors hover:border-sky-400 dark:border-slate-800 dark:bg-slate-800/40"
                  >
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        {item.de}{' '}
                        <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                          ({item.phoneticTr})
                        </span>
                      </p>
                      <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                        {item.tr}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-300">{item.example}</p>
                    </div>
                    <Volume2 className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between dark:border-slate-800">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
            A1 Başlangıç: Alfabe, Sayılar & Zaman
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Almancaya ilk adım: 30 harflik sesli alfabe, isim kodlama (Buchstabieren), harf
            birleşimleri, 0–9999 sayılar ve saat/takvim okuma.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 self-start rounded-lg bg-slate-100 p-1 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setSubTab('alphabet')}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
              subTab === 'alphabet'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-100'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Alfabe & Telaffuz (30)
          </button>
          <button
            type="button"
            onClick={() => setSubTab('numbers')}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
              subTab === 'numbers'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-100'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Sayılar (0–9999)
          </button>
          <button
            type="button"
            onClick={() => setSubTab('time')}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
              subTab === 'time'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-100'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Saatler, Günler & Aylar
          </button>
        </div>
      </div>

      {subTab === 'alphabet' && (
        <div className="space-y-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_320px] lg:items-start">
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  Alman Alfabesi (26 Harf + 4 Özel Harf)
                </h2>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Dinlemek için harfe tıklayın
                </span>
              </div>

              <div className="grid grid-cols-5 gap-2 sm:grid-cols-6 md:grid-cols-8">
                {GERMAN_ALPHABET.map((item) => {
                  const isActive = selectedLetter.upper === item.upper;
                  return (
                    <button
                      key={item.upper}
                      type="button"
                      onClick={() => {
                        setSelectedLetter(item);
                        speakGerman(`${item.upper}, wie ${item.exampleWord}`, speechRate);
                      }}
                      className={`flex flex-col items-center justify-center rounded-lg border px-2 py-2.5 transition-colors ${
                        isActive
                          ? 'border-sky-600 bg-sky-50 text-sky-900 dark:border-sky-500 dark:bg-sky-950/60 dark:text-sky-200'
                          : item.isSpecial
                            ? 'border-amber-200 bg-amber-50/50 text-slate-900 hover:border-amber-400 dark:border-amber-800/70 dark:bg-amber-950/20 dark:text-slate-100'
                            : 'border-slate-200 bg-slate-50/70 text-slate-900 hover:border-sky-300 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-100'
                      }`}
                    >
                      <span className="font-display text-lg font-extrabold leading-tight">
                        {item.upper} {item.lower}
                      </span>
                      <span className="mt-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {item.phoneticTr}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Seçili Harf Detayı
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <div>
                    <p className="font-display text-4xl font-extrabold text-slate-900 dark:text-slate-100">
                      {selectedLetter.upper} {selectedLetter.lower}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-sky-700 dark:text-sky-400">
                      Okunuşu: “{selectedLetter.phoneticTr}”
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      speakGerman(
                        `${selectedLetter.upper}, wie ${selectedLetter.exampleWord}`,
                        speechRate
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-2 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
                  >
                    <Volume2 className="h-4 w-4" />
                    <span>Dinle</span>
                  </button>
                </div>

                <div className="mt-4 rounded-lg bg-slate-50 p-3 dark:bg-slate-800/60">
                  <p className="text-xs text-slate-500 dark:text-slate-400">Örnek Kelime</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {selectedLetter.exampleWord}{' '}
                    <span className="font-normal text-slate-600 dark:text-slate-400">
                      ({selectedLetter.exampleTr})
                    </span>
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                  Harf Kodlama (Buchstabieren)
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Adınızı veya bir kelimeyi yazın, Almanca harf harf nasıl kodlandığını dinleyin.
                </p>

                <div className="mt-3 flex gap-2">
                  <input
                    type="text"
                    maxLength={18}
                    value={spellInput}
                    onChange={(e) => setSpellInput(e.target.value)}
                    placeholder="Örn: BERLIN"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold uppercase text-slate-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                  <button
                    type="button"
                    onClick={handleSpellPlay}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>{spellingActiveIdx !== null ? 'Durdur' : 'Kodla'}</span>
                  </button>
                </div>

                {spellTokens.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {spellTokens.map((t, idx) => (
                      <span
                        key={idx}
                        className={`rounded-md border px-2 py-1 text-xs font-medium transition-colors ${
                          spellingActiveIdx === idx
                            ? 'border-sky-600 bg-sky-50 font-bold text-sky-900 dark:border-sky-400 dark:bg-sky-950 dark:text-sky-200'
                            : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {t.char.toUpperCase()} ({t.phonetic})
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Almanca Harf Birleşimleri ve Okunuş Kuralları
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Bu 12 kuralı öğrendiğinizde gördüğünüz neredeyse tüm Almanca kelimeleri doğru
              okuyabilirsiniz.
            </p>

            <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs dark:border-slate-800 dark:bg-slate-800/70">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold">Harf Grubu</th>
                    <th className="px-4 py-2.5 font-semibold">Türkçe Sesi</th>
                    <th className="px-4 py-2.5 font-semibold">Örnek & Okunuş</th>
                    <th className="px-4 py-2.5 font-semibold">Anlamı</th>
                    <th className="w-16 px-4 py-2.5 text-right font-semibold">Dinle</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {SOUND_COMBOS.map((row) => (
                    <tr key={row.combo} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="font-mono-tabular px-4 py-2.5 font-bold text-sky-700 dark:text-sky-400">
                        {row.combo}
                      </td>
                      <td className="px-4 py-2.5 font-semibold text-slate-900 dark:text-slate-100">
                        {row.soundTr}
                      </td>
                      <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">
                        <span className="font-semibold">{row.exampleDe}</span>{' '}
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          ({row.exampleReading})
                        </span>
                      </td>
                      <td className="px-4 py-2.5 text-slate-600 dark:text-slate-400">
                        {row.exampleTr}
                      </td>
                      <td className="px-4 py-2.5 text-right">
                        <button
                          type="button"
                          onClick={() => speakGerman(row.exampleDe, speechRate)}
                          aria-label={`${row.exampleDe} dinle`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:text-sky-700 dark:border-slate-700 dark:text-slate-300"
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {subTab === 'numbers' && (
        <div className="space-y-8">
          <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Temel Sayılar (0–20, Onluklar ve Büyük Sayılar)
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Sesli dinlemek için herhangi bir sayı kartına tıklayın.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5">
              {CORE_NUMBERS.map((n) => (
                <button
                  key={n.num}
                  type="button"
                  onClick={() => speakGerman(n.de, speechRate)}
                  className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2.5 text-left transition-colors hover:border-sky-400 hover:bg-sky-50/50 dark:border-slate-800 dark:bg-slate-800/40 dark:hover:border-sky-600"
                >
                  <div>
                    <p className="font-mono-tabular text-sm font-extrabold text-sky-700 dark:text-sky-400">
                      {n.num}
                    </p>
                    <p className="text-xs font-bold text-slate-900 dark:text-slate-100">{n.de}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      ({n.phoneticTr})
                    </p>
                  </div>
                  <Volume2 className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                İstediğin Sayıyı Yaz & Dinle (0 – 9999)
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                21–99 arası sayılar önce birler + "und" + onlar şeklinde kurulur (ör. 47 = sieben +
                und + vierzig).
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <input
                  type="number"
                  min={0}
                  max={9999}
                  value={numberInput}
                  onChange={(e) => {
                    const val = parseInt(e.target.value, 10);
                    setNumberInput(Number.isNaN(val) ? 0 : Math.max(0, Math.min(9999, val)));
                  }}
                  className="font-mono-tabular w-32 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-lg font-bold text-slate-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
                <button
                  type="button"
                  onClick={() => {
                    const rnd = Math.floor(Math.random() * 999) + 1;
                    setNumberInput(rnd);
                    speakGerman(numberToGerman(rnd), speechRate);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                >
                  <Shuffle className="h-3.5 w-3.5" />
                  <span>Rastgele</span>
                </button>
                <button
                  type="button"
                  onClick={() => speakGerman(numberToGerman(numberInput), speechRate)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  <span>Dinle</span>
                </button>
              </div>

              <div className="mt-4 rounded-lg bg-slate-50 p-4 dark:bg-slate-800/60">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Almanca Yazılışı
                </p>
                <p className="font-display mt-1 break-words text-xl font-bold text-slate-900 dark:text-slate-100">
                  {numberToGerman(numberInput)}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {[7, 16, 17, 21, 47, 89, 105, 2026].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setNumberInput(preset);
                      speakGerman(numberToGerman(preset), speechRate);
                    }}
                    className="font-mono-tabular rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-sky-400 hover:bg-sky-50/50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    Sayı Dinleme Pratiği (+10 XP)
                  </h2>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Sesi dinleyin ve söylenen sayıyı işaretleyin.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => speakGerman(numberToGerman(numQuiz.answer), speechRate)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
                >
                  <Volume2 className="h-4 w-4" />
                  <span>Sayıyı Dinle</span>
                </button>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {numQuiz.options.map((opt) => {
                  const isChosen = numQuizPicked === opt;
                  const isRight = opt === numQuiz.answer;
                  let cls =
                    'border-slate-200 bg-slate-50 text-slate-900 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100';
                  if (numQuizPicked !== null) {
                    if (isRight) {
                      cls = 'border-emerald-600 bg-emerald-600 text-white';
                    } else if (isChosen) {
                      cls =
                        'border-rose-500 bg-rose-50 text-rose-800 dark:bg-rose-950/60 dark:text-rose-200';
                    } else {
                      cls =
                        'border-slate-200 bg-slate-50 text-slate-400 opacity-60 dark:border-slate-800 dark:bg-slate-900';
                    }
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={numQuizPicked !== null}
                      onClick={() => handlePickNumberQuiz(opt)}
                      className={`font-mono-tabular flex items-center justify-center gap-2 rounded-xl border py-4 text-xl font-extrabold transition-colors ${cls}`}
                    >
                      <span>{opt}</span>
                      {numQuizPicked !== null && isRight && <CheckCircle2 className="h-4 w-4" />}
                      {numQuizPicked !== null && !isRight && isChosen && (
                        <XCircle className="h-4 w-4" />
                      )}
                    </button>
                  );
                })}
              </div>

              {numQuizPicked !== null && (
                <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-4 text-xs dark:border-slate-800">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    {numQuiz.answer} = {numberToGerman(numQuiz.answer)}
                  </span>
                  <button
                    type="button"
                    onClick={handleNextNumberQuiz}
                    className="rounded-lg bg-slate-900 px-3.5 py-2 font-semibold text-white hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950"
                  >
                    Yeni Sayı
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {subTab === 'time' && (
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  İnteraktif Saat Okuma (Die Uhrzeit)
                </h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Saati ve dakikayı kaydırarak hem resmi hem günlük konuşma okunuşunu dinleyin.
                </p>
              </div>
              <span className="font-mono-tabular text-3xl font-extrabold text-sky-700 dark:text-sky-400">
                {String(clockHour).padStart(2, '0')}:{String(clockMinute).padStart(2, '0')}
              </span>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <div className="mb-1 flex justify-between text-xs font-medium text-slate-600 dark:text-slate-400">
                  <label htmlFor="basics-hour">Saat: {clockHour}</label>
                  <span className="font-mono-tabular">0 – 23</span>
                </div>
                <input
                  id="basics-hour"
                  type="range"
                  min={0}
                  max={23}
                  value={clockHour}
                  onChange={(e) => setClockHour(Number(e.target.value))}
                  className="w-full accent-sky-600"
                />
              </div>

              <div>
                <div className="mb-1 flex justify-between text-xs font-medium text-slate-600 dark:text-slate-400">
                  <label htmlFor="basics-min">Dakika: {clockMinute}</label>
                  <span className="font-mono-tabular">00 – 55</span>
                </div>
                <input
                  id="basics-min"
                  type="range"
                  min={0}
                  max={55}
                  step={5}
                  value={clockMinute}
                  onChange={(e) => setClockMinute(Number(e.target.value))}
                  className="w-full accent-sky-600"
                />
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 p-4 dark:bg-slate-800/60">
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Resmi (Offiziell)
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900 dark:text-slate-100">
                    {formatOfficialTimeGerman(clockHour, clockMinute)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    speakGerman(formatOfficialTimeGerman(clockHour, clockMinute), speechRate)
                  }
                  aria-label="Resmi saati dinle"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 p-4 dark:bg-slate-800/60">
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Günlük Konuşma (Umgangssprache)
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900 dark:text-slate-100">
                    {formatCasualTimeGerman(clockHour, clockMinute)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    speakGerman(formatCasualTimeGerman(clockHour, clockMinute), speechRate)
                  }
                  aria-label="Günlük saati dinle"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                Haftanın Günleri (der · "am" ile kullanılır)
              </h3>
              <div className="mt-3 divide-y divide-slate-200 dark:divide-slate-800">
                {WEEKDAYS.map((day) => (
                  <button
                    key={day.de}
                    type="button"
                    onClick={() => speakGerman(`am ${day.de}`, speechRate)}
                    className="flex w-full items-center justify-between py-2.5 text-left hover:text-sky-700 dark:hover:text-sky-400"
                  >
                    <div>
                      <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        {day.de}
                      </span>
                      <span className="ml-2 text-xs text-slate-500 dark:text-slate-400">
                        ({day.phoneticTr})
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                      <span>{day.tr}</span>
                      <Volume2 className="h-3.5 w-3.5 text-slate-400" />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                Aylar (der · "im" ile kullanılır)
              </h3>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {MONTHS_SEASONS.map((m) => (
                  <button
                    key={m.de}
                    type="button"
                    onClick={() => speakGerman(`im ${m.de}`, speechRate)}
                    className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-left transition-colors hover:border-sky-400 dark:border-slate-800 dark:bg-slate-800/40"
                  >
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-slate-100">{m.de}</p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {m.tr} · {m.phoneticTr}
                      </p>
                    </div>
                    <Volume2 className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
