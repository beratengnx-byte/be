import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Lightbulb,
  PlayCircle,
  Search,
  Volume2,
  XCircle,
} from 'lucide-react';
import { CURRICULUM_UNITS, CurriculumStage, CurriculumUnit } from '../data/curriculum';
import {
  A2_CURRICULUM_UNITS,
  A2CurriculumStage,
  A2CurriculumUnit,
} from '../data/curriculumA2';
import {
  B1_CURRICULUM_UNITS,
  CurriculumB1Stage,
  CurriculumB1Unit,
} from '../data/curriculumB1';
import { BEGI_VIDEOS } from '../data/videos';
import { BEGI_A2_VIDEOS } from '../data/videosA2';
import { BEGI_B1_VIDEOS } from '../data/videosB1';
import { playSfx, speakGerman } from '../utils/audio';
import { playTapSfx } from '../utils/soundFx';
import type { MistakeItem } from '../utils/srs';
import { AppLevel } from './Header';
import { ClickableGermanText } from './WordLookupModal';

interface CurriculumViewProps {
  level: AppLevel;
  selectedUnitId: string;
  onSelectUnit: (unitId: string) => void;
  completedUnits: string[];
  onToggleCompleteUnit: (unitId: string) => void;
  solvedQuestions: Record<string, number>;
  onSolveQuestion: (questionId: string, selectedOption: number, isCorrect: boolean) => void;
  onRecordMistake: (mistake: Omit<MistakeItem, 'id' | 'createdAt'>) => void;
  onWordClick: (word: string) => void;
  speechRate: number;
}

type AnyCurriculumUnit = CurriculumUnit | A2CurriculumUnit | CurriculumB1Unit;

const A1_STAGES: CurriculumStage[] = [
  'Tümü',
  '1. Temeller & Telaffuz (01–04)',
  '2. Zamirler & Fiiller (05–08)',
  '3. Artikeller & Haller (09–12)',
  '4. Modal, Dativ & İleri A1 (13–18)',
];

const A2_STAGES: A2CurriculumStage[] = [
  'Tümü',
  '1. Bağlaçlar & Yan Cümleler (01–04)',
  '2. Geçmiş Zamanlar & Fiiller (05–09)',
  '3. Haller, Sıfatlar & Derece (10–14)',
  '4. Konjunktiv, Relativ & Sınav (15–18)',
];

const B1_STAGES: CurriculumB1Stage[] = [
  'Tümü',
  '1. Zamanlar & Bağlaçlar (01–05)',
  '2. İlgi Cümleleri & Passiv (06–09)',
  '3. İleri Yapılar & İsim Çekimi (10–14)',
  '4. Püf Noktalar, İş & Goethe B1 (15–18)',
];

export function CurriculumView({
  level,
  selectedUnitId,
  onSelectUnit,
  completedUnits,
  onToggleCompleteUnit,
  solvedQuestions,
  onSolveQuestion,
  onRecordMistake,
  onWordClick,
  speechRate,
}: CurriculumViewProps) {
  const units: AnyCurriculumUnit[] =
    level === 'A1'
      ? CURRICULUM_UNITS
      : level === 'A2'
        ? A2_CURRICULUM_UNITS
        : B1_CURRICULUM_UNITS;
  const stages: string[] =
    level === 'A1' ? A1_STAGES : level === 'A2' ? A2_STAGES : B1_STAGES;
  const videos =
    level === 'A1' ? BEGI_VIDEOS : level === 'A2' ? BEGI_A2_VIDEOS : BEGI_B1_VIDEOS;

  const [stageFilter, setStageFilter] = useState<string>('Tümü');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'focus' | 'all'>('focus');
  const [showRefSheet, setShowRefSheet] = useState(false);
  const [openVideoUnitKey, setOpenVideoUnitKey] = useState<string | null>(null);
  const [wrongAttempts, setWrongAttempts] = useState<Record<string, number>>({});

  const filteredUnits = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return units.filter((unit) => {
      if (stageFilter !== 'Tümü' && unit.stage !== stageFilter) return false;
      if (!q) return true;
      const haystack = [
        unit.num,
        unit.title,
        unit.subtitle,
        unit.rule,
        unit.exampleDe,
        unit.exampleTr,
        unit.remember,
        ...unit.rows.flatMap((r) => r.cells),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [units, stageFilter, searchQuery]);

  const activeUnit: AnyCurriculumUnit = useMemo(() => {
    return (
      filteredUnits.find((u) => u.id === selectedUnitId) ||
      filteredUnits[0] ||
      units[0]
    );
  }, [filteredUnits, selectedUnitId, units]);

  const activeIndex = units.findIndex((u) => u.id === activeUnit.id);
  const prevUnit = activeIndex > 0 ? units[activeIndex - 1] : null;
  const nextUnit = activeIndex < units.length - 1 ? units[activeIndex + 1] : null;

  const progressPercent = Math.round((completedUnits.length / units.length) * 100);

  const handleAnswer = (
    unitTitle: string,
    q: AnyCurriculumUnit['questions'][number],
    optionIdx: number
  ) => {
    if (solvedQuestions[q.id] !== undefined) return;
    const isCorrect = optionIdx === q.correctIndex;
    playSfx(isCorrect);
    if (isCorrect) {
      onSolveQuestion(q.id, optionIdx, true);
    } else {
      setWrongAttempts((prev) => ({ ...prev, [q.id]: optionIdx }));
      onRecordMistake({
        level,
        topic: `${level} Ünite: ${unitTitle}`,
        prompt: q.question,
        correctAnswer: q.options[q.correctIndex],
        userAnswer: q.options[optionIdx],
        explanation: q.explanation,
      });
    }
  };

  const renderUnitSheet = (unit: AnyCurriculumUnit) => {
    const isCompleted = completedUnits.includes(unit.id);
    const linkedVideos = videos.filter((v) => unit.linkedVideoNos.includes(v.no));

    return (
      <article
        key={unit.id}
        className="rounded-xl border border-slate-200 bg-white p-5 sm:p-8 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
          <div className="max-w-2xl">
            <div className="mb-1.5 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>{unit.stage}</span>
              <span aria-hidden="true">·</span>
              <span>
                Ünite {unit.num} / {units.length}
              </span>
              {isCompleted && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    Tamamlandı
                  </span>
                </>
              )}
            </div>
            <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-100">
              {unit.num}. {unit.title}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {unit.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              playTapSfx();
              onToggleCompleteUnit(unit.id);
            }}
            className={`tactile-btn inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
              isCompleted
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {isCompleted ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <Circle className="h-4 w-4 text-slate-400" />
            )}
            <span>{isCompleted ? 'Tamamlandı' : 'Tamamlandı İşaretle'}</span>
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-800/60">
            <p className="text-xs font-semibold tracking-wide text-sky-700 dark:text-sky-400">
              Temel Kural
            </p>
            <p className="mt-1 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              {unit.rule}
            </p>
          </div>

          <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/80">
                  {unit.headers.map((header) => (
                    <th
                      key={header}
                      className="px-4 py-3 text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      {header}
                    </th>
                  ))}
                  <th className="w-20 px-4 py-3 text-right text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Dinle
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {unit.rows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className="transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                  >
                    {row.cells.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-4 py-3 ${
                          cIdx === 0
                            ? 'font-semibold text-slate-900 dark:text-slate-100'
                            : 'text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                    <td className="px-4 py-3 text-right">
                      {row.speakText && (
                        <button
                          type="button"
                          onClick={() => speakGerman(row.speakText!, speechRate)}
                          aria-label={`${row.speakText} sesli dinle`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 transition-colors hover:border-sky-300 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-sky-600 dark:hover:text-sky-400"
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-3 rounded-lg border border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Örnek Cümle (Kelime çekimi için kelimelere tıklayabilirsiniz)
              </p>
              <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
                <ClickableGermanText text={unit.exampleDe} onWordClick={onWordClick} />
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400">{unit.exampleTr}</p>
            </div>
            <button
              type="button"
              onClick={() => speakGerman(unit.exampleDe, speechRate)}
              className="tactile-btn inline-flex items-center gap-2 self-start rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-100 sm:self-center dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <Volume2 className="h-4 w-4 text-sky-600 dark:text-sky-400" />
              <span>Cümleyi Dinle</span>
            </button>
          </div>

          <div className="flex items-start gap-3 rounded-lg bg-amber-50/70 p-4 text-sm text-amber-950 dark:bg-amber-950/30 dark:text-amber-200">
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <div>
              <span className="font-semibold">Hatırla: </span>
              <span>{unit.remember}</span>
            </div>
          </div>

          {linkedVideos.length > 0 && (
            <div className="border-t border-slate-200 pt-5 dark:border-slate-800">
              <p className="mb-2.5 text-xs font-semibold text-slate-600 dark:text-slate-400">
                Bu Konunun BeGi BeGi {level} Video Dersleri
              </p>
              <div className="flex flex-wrap gap-2">
                {linkedVideos.map((vid) => {
                  const key = `${unit.id}-${vid.vid}`;
                  const isOpen = openVideoUnitKey === key;
                  return (
                    <button
                      key={vid.vid}
                      type="button"
                      onClick={() => {
                        playTapSfx();
                        setOpenVideoUnitKey(isOpen ? null : key);
                      }}
                      className={`tactile-tile inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                        isOpen
                          ? 'border-sky-600 bg-sky-50 text-sky-800 dark:border-sky-500 dark:bg-sky-950/50 dark:text-sky-300'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                      }`}
                    >
                      <PlayCircle className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                      <span>
                        {vid.no}. Ders: {vid.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              {linkedVideos.map((vid) => {
                const key = `${unit.id}-${vid.vid}`;
                if (openVideoUnitKey !== key) return null;
                return (
                  <div
                    key={key}
                    className="mt-3 overflow-hidden rounded-lg border border-slate-200 bg-slate-950 dark:border-slate-700"
                  >
                    <div className="aspect-video w-full">
                      <iframe
                        src={`https://www.youtube.com/embed/${vid.vid}`}
                        title={vid.title}
                        allowFullScreen
                        className="h-full w-full border-0"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="border-t border-slate-200 pt-6 dark:border-slate-800">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                Ünite Alıştırmaları (Her doğru +10 XP)
              </h3>
              <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
                {unit.questions.filter((q) => solvedQuestions[q.id] !== undefined).length}/
                {unit.questions.length} Çözüldü
              </span>
            </div>

            <div className="space-y-4">
              {unit.questions.map((q, qIdx) => {
                const solvedChoice = solvedQuestions[q.id];
                const isSolved = solvedChoice !== undefined;
                const wrongChoice = wrongAttempts[q.id];

                return (
                  <div
                    key={q.id}
                    className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40"
                  >
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {qIdx + 1}. {q.question}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {q.options.map((opt, optIdx) => {
                        const isRightOpt = isSolved && optIdx === q.correctIndex;
                        const isWrongOpt = !isSolved && wrongChoice === optIdx;
                        return (
                          <button
                            key={optIdx}
                            type="button"
                            disabled={isSolved}
                            onClick={() => handleAnswer(unit.title, q, optIdx)}
                            className={`tactile-tile inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                              isRightOpt
                                ? 'animate-pop border-emerald-600 bg-emerald-600 text-white'
                                : isWrongOpt
                                  ? 'animate-shake border-rose-500 bg-rose-50 text-rose-800 dark:border-rose-500 dark:bg-rose-950/60 dark:text-rose-200'
                                  : 'border-slate-200 bg-white text-slate-800 hover:border-sky-400 hover:bg-sky-50/50 disabled:cursor-default disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-500'
                            }`}
                          >
                            {isRightOpt && <CheckCircle2 className="h-3.5 w-3.5" />}
                            {isWrongOpt && <XCircle className="h-3.5 w-3.5" />}
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    {isSolved && (
                      <p className="mt-2.5 text-xs font-medium text-emerald-800 dark:text-emerald-300">
                        Doğru: {q.explanation}
                      </p>
                    )}
                    {!isSolved && wrongChoice !== undefined && (
                      <p className="mt-2.5 text-xs font-medium text-rose-700 dark:text-rose-300">
                        Hata Kutunuza eklendi — yukarıdaki tabloyu kontrol edip tekrar deneyin.
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </article>
    );
  };

  return (
    <section className="view-enter space-y-6">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-2xl">
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
            {level === 'A1'
              ? 'Sıfırdan A1 Almanca Müfredatı'
              : level === 'A2'
                ? 'A2 Orta-Başlangıç Almanca Müfredatı'
                : 'B1 Orta Seviye, İş & Goethe Almanca Müfredatı'}
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            {level === 'A1'
              ? 'Alfabeden Perfekt ve sıfat derecelendirmeye kadar 18 ünitede eksiksiz konu anlatımı, sesli örnekler, 62 BeGi BeGi video dersi ve 54 etkileşimli alıştırma.'
              : level === 'A2'
                ? 'Yan cümlelerden (weil/obwohl/dass) Präteritum, Passiv, sıfat çekimi ve Konjunktiv II’ye kadar 18 ünitede eksiksiz A2 konu anlatımı, 27 BeGi BeGi A2 dersi ve 54 alıştırma.'
                : 'Plusquamperfekt, Relativsätze, Passiv zamanları, N-Deklination, ikili bağlaçlar ve Türkler için kritik B1 püf noktalarıyla 18 ünite, 51 BeGi BeGi B1 videosu ve 54 soru.'}
          </p>
        </div>

        <div className="w-full max-w-xs space-y-1.5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-400">
            <span>Genel {level} İlerlemesi</span>
            <span className="font-mono-tabular font-semibold text-slate-900 dark:text-slate-100">
              %{progressPercent}
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              className="h-full bg-sky-600 transition-all duration-300 dark:bg-sky-400"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          {stages.map((stage) => {
            const active = stageFilter === stage;
            const shortLabel = stage === 'Tümü' ? `Tümü (${units.length})` : stage;
            return (
              <button
                key={stage}
                type="button"
                onClick={() => {
                  playTapSfx();
                  setStageFilter(stage);
                }}
                className={`tactile-tile rounded-lg border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap ${
                  active
                    ? 'border-sky-600 bg-sky-50 font-semibold text-sky-900 dark:border-sky-500 dark:bg-sky-950/60 dark:text-sky-200'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-sky-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
                }`}
              >
                {shortLabel}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative flex-1 sm:w-56">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Konu veya kural ara..."
              className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>

          <div className="flex items-center rounded-lg bg-slate-100 p-1 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setViewMode('focus')}
              className={`rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                viewMode === 'focus'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-100'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Odak Modu
            </button>
            <button
              type="button"
              onClick={() => setViewMode('all')}
              className={`rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                viewMode === 'all'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-100'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Liste
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowRefSheet((s) => !s)}
            className={`rounded-lg border px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
              showRefSheet
                ? 'border-sky-600 bg-sky-50 text-sky-800 dark:border-sky-500 dark:bg-sky-950/60 dark:text-sky-300'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            {showRefSheet ? 'Özeti Kapat' : `${level} Özeti`}
          </button>
        </div>
      </div>

      {showRefSheet && level === 'A1' && (
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Hızlı Başvuru: Artikeller & Şahıs Zamirleri (Nominativ · Akkusativ · Dativ)
            </h2>
            <button
              type="button"
              onClick={() => setShowRefSheet(false)}
              className="text-xs font-medium text-slate-500 hover:text-slate-900 dark:hover:text-slate-200"
            >
              Gizle
            </button>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/70">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Hal</th>
                    <th className="px-3 py-2 font-semibold text-blue-700 dark:text-blue-400">der (Eril)</th>
                    <th className="px-3 py-2 font-semibold text-rose-700 dark:text-rose-400">die (Dişil)</th>
                    <th className="px-3 py-2 font-semibold text-emerald-700 dark:text-emerald-400">das (Nötr)</th>
                    <th className="px-3 py-2 font-semibold">Çoğul</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  <tr>
                    <td className="px-3 py-2 font-semibold">Nominativ</td>
                    <td className="px-3 py-2">der / ein</td>
                    <td className="px-3 py-2">die / eine</td>
                    <td className="px-3 py-2">das / ein</td>
                    <td className="px-3 py-2">die / keine</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-semibold">Akkusativ (-i)</td>
                    <td className="px-3 py-2 font-bold text-sky-700 dark:text-sky-400">den / einen</td>
                    <td className="px-3 py-2">die / eine</td>
                    <td className="px-3 py-2">das / ein</td>
                    <td className="px-3 py-2">die / keine</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-semibold">Dativ (-e/-de)</td>
                    <td className="px-3 py-2 font-bold text-sky-700 dark:text-sky-400">dem / einem</td>
                    <td className="px-3 py-2 font-bold text-sky-700 dark:text-sky-400">der / einer</td>
                    <td className="px-3 py-2 font-bold text-sky-700 dark:text-sky-400">dem / einem</td>
                    <td className="px-3 py-2 font-bold text-sky-700 dark:text-sky-400">den (+n)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/70">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Nominativ</th>
                    <th className="px-3 py-2 font-semibold">Akkusativ (Kimi?)</th>
                    <th className="px-3 py-2 font-semibold">Dativ (Kime?)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  <tr><td className="px-3 py-1.5 font-semibold">ich (ben)</td><td className="px-3 py-1.5">mich</td><td className="px-3 py-1.5">mir</td></tr>
                  <tr><td className="px-3 py-1.5 font-semibold">du (sen)</td><td className="px-3 py-1.5">dich</td><td className="px-3 py-1.5">dir</td></tr>
                  <tr><td className="px-3 py-1.5 font-semibold">er / sie / es</td><td className="px-3 py-1.5">ihn / sie / es</td><td className="px-3 py-1.5">ihm / ihr / ihm</td></tr>
                  <tr><td className="px-3 py-1.5 font-semibold">wir / ihr</td><td className="px-3 py-1.5">uns / euch</td><td className="px-3 py-1.5">uns / euch</td></tr>
                  <tr><td className="px-3 py-1.5 font-semibold">sie / Sie</td><td className="px-3 py-1.5">sie / Sie</td><td className="px-3 py-1.5">ihnen / Ihnen</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {showRefSheet && level === 'A2' && (
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Hızlı Başvuru: A2 Yan Cümle Dizilimi, Sıfat Çekimi & Wechselpräpositionen
            </h2>
            <button
              type="button"
              onClick={() => setShowRefSheet(false)}
              className="text-xs font-medium text-slate-500 hover:text-slate-900 dark:hover:text-slate-200"
            >
              Gizle
            </button>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/70">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Bağlaç Türü</th>
                    <th className="px-3 py-2 font-semibold">Bağlaçlar</th>
                    <th className="px-3 py-2 font-semibold">Fiil Yeri</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  <tr>
                    <td className="px-3 py-2 font-semibold">Pozisyon 0</td>
                    <td className="px-3 py-2">und, aber, denn, oder</td>
                    <td className="px-3 py-2">2. sırada (normal)</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-semibold">Bağlaç Zarfı</td>
                    <td className="px-3 py-2">deshalb, trotzdem, dann</td>
                    <td className="px-3 py-2 font-bold text-sky-700 dark:text-sky-400">Hemen ardından (2. sıra)</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-semibold">Yan Cümle</td>
                    <td className="px-3 py-2">weil, da, dass, obwohl, wenn, als, ob</td>
                    <td className="px-3 py-2 font-bold text-sky-700 dark:text-sky-400">Çekimli fiil EN SONDA</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-semibold">Wechselpräp.</td>
                    <td className="px-3 py-2">in, an, auf, unter, über, vor, hinter, neben, zwischen</td>
                    <td className="px-3 py-2">Wohin? Akk · Wo? Dat</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/70">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Sıfat Çekimi</th>
                    <th className="px-3 py-2 font-semibold text-blue-700 dark:text-blue-400">Eril (der/ein)</th>
                    <th className="px-3 py-2 font-semibold text-rose-700 dark:text-rose-400">Dişil (die/eine)</th>
                    <th className="px-3 py-2 font-semibold text-emerald-700 dark:text-emerald-400">Nötr (das/ein)</th>
                    <th className="px-3 py-2 font-semibold">Çoğul</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  <tr>
                    <td className="px-3 py-2 font-semibold">Nom (Belirli)</td>
                    <td className="px-3 py-2">-e</td>
                    <td className="px-3 py-2">-e</td>
                    <td className="px-3 py-2">-e</td>
                    <td className="px-3 py-2 font-bold text-sky-700 dark:text-sky-400">-en</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-semibold">Akk (Belirli)</td>
                    <td className="px-3 py-2 font-bold text-sky-700 dark:text-sky-400">-en</td>
                    <td className="px-3 py-2">-e</td>
                    <td className="px-3 py-2">-e</td>
                    <td className="px-3 py-2 font-bold text-sky-700 dark:text-sky-400">-en</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-semibold">Dat (Belirli/Belirsiz)</td>
                    <td className="px-3 py-2 font-bold text-sky-700 dark:text-sky-400">-en</td>
                    <td className="px-3 py-2 font-bold text-sky-700 dark:text-sky-400">-en</td>
                    <td className="px-3 py-2 font-bold text-sky-700 dark:text-sky-400">-en</td>
                    <td className="px-3 py-2 font-bold text-sky-700 dark:text-sky-400">-en</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-semibold">Nom (Belirsiz)</td>
                    <td className="px-3 py-2 font-bold text-sky-700 dark:text-sky-400">-er</td>
                    <td className="px-3 py-2">-e</td>
                    <td className="px-3 py-2 font-bold text-sky-700 dark:text-sky-400">-es</td>
                    <td className="px-3 py-2">-e / -en</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {showRefSheet && level === 'B1' && (
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Hızlı Başvuru: B1 Relativsätze, Passiv Zamanları & İkili Bağlaçlar
            </h2>
            <button
              type="button"
              onClick={() => setShowRefSheet(false)}
              className="text-xs font-medium text-slate-500 hover:text-slate-900 dark:hover:text-slate-200"
            >
              Gizle
            </button>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/70">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Passiv Zamanı</th>
                    <th className="px-3 py-2 font-semibold">Formül</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  <tr>
                    <td className="px-3 py-2 font-semibold">Präsens</td>
                    <td className="px-3 py-2">wird + Partizip II</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-semibold">Präteritum</td>
                    <td className="px-3 py-2 font-bold text-sky-700 dark:text-sky-400">wurde + Partizip II</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-semibold">Perfekt</td>
                    <td className="px-3 py-2 font-bold text-sky-700 dark:text-sky-400">ist + Partizip II + worden</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-semibold">Modal Passiv</td>
                    <td className="px-3 py-2">muss/kann + Partizip II + werden</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/70">
                  <tr>
                    <th className="px-3 py-2 font-semibold">İkili Bağlaç</th>
                    <th className="px-3 py-2 font-semibold">Türkçe Anlamı</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  <tr><td className="px-3 py-1.5 font-semibold">sowohl ... als auch</td><td className="px-3 py-1.5">hem ... hem de</td></tr>
                  <tr><td className="px-3 py-1.5 font-semibold">weder ... noch</td><td className="px-3 py-1.5">ne ... ne de</td></tr>
                  <tr><td className="px-3 py-1.5 font-semibold">entweder ... oder</td><td className="px-3 py-1.5">ya ... ya da</td></tr>
                  <tr><td className="px-3 py-1.5 font-semibold">je + Komp. ..., desto + Komp.</td><td className="px-3 py-1.5">ne kadar ..., o kadar ...</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {filteredUnits.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Aramanızla eşleşen ünite bulunamadı.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setStageFilter('Tümü');
            }}
            className="mt-3 text-xs font-semibold text-sky-600 hover:underline dark:text-sky-400"
          >
            Filtreleri sıfırla
          </button>
        </div>
      ) : viewMode === 'focus' && !searchQuery.trim() ? (
        <div className="grid gap-6 lg:grid-cols-[280px_1fr] lg:items-start">
          <aside className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
            <p className="px-2 pb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
              {level} Ünite Dizini ({filteredUnits.length})
            </p>
            <div className="space-y-1">
              {filteredUnits.map((u) => {
                const isSelected = u.id === activeUnit.id;
                const isDone = completedUnits.includes(u.id);
                return (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => {
                      playTapSfx();
                      onSelectUnit(u.id);
                    }}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                      isSelected
                        ? 'bg-sky-50 font-semibold text-sky-800 dark:bg-sky-950/60 dark:text-sky-300'
                        : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span className="truncate">
                      <span className="font-mono-tabular mr-1.5 text-slate-400">{u.num}.</span>
                      {u.title}
                    </span>
                    {isDone && (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    )}
                  </button>
                );
              })}
            </div>
          </aside>

          <div className="space-y-4">
            {renderUnitSheet(activeUnit)}

            <div className="flex items-center justify-between">
              <button
                type="button"
                disabled={!prevUnit}
                onClick={() => {
                  playTapSfx();
                  if (prevUnit) onSelectUnit(prevUnit.id);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>{prevUnit ? `${prevUnit.num}. Ünite` : 'İlk Ünite'}</span>
              </button>

              <button
                type="button"
                disabled={!nextUnit}
                onClick={() => {
                  playTapSfx();
                  if (nextUnit) onSelectUnit(nextUnit.id);
                }}
                className="tactile-btn inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <span>{nextUnit ? `Sonraki: ${nextUnit.num}. Ünite` : 'Son Ünite'}</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">{filteredUnits.map((unit) => renderUnitSheet(unit))}</div>
      )}
    </section>
  );
}
