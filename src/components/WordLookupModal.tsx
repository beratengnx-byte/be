import { useMemo, useState } from 'react';
import { BookOpen, Search, Volume2, X } from 'lucide-react';
import {
  lookupWordEntry,
  WORD_DICTIONARY_ENTRIES,
  WordDictionaryEntry,
} from '../data/masteryAndExams';
import { speakGerman } from '../utils/audio';
import { playTapSfx } from '../utils/soundFx';

interface WordLookupModalProps {
  word: string | null;
  onClose: () => void;
  onSelectWord: (w: string) => void;
  speechRate: number;
}

export function WordLookupModal({
  word,
  onClose,
  onSelectWord,
  speechRate,
}: WordLookupModalProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const activeEntry: WordDictionaryEntry | null = useMemo(() => {
    if (searchTerm.trim()) {
      return lookupWordEntry(searchTerm.trim());
    }
    if (word) {
      return lookupWordEntry(word);
    }
    return null;
  }, [word, searchTerm]);

  const cleanTarget = (searchTerm.trim() || word || '')
    .replace(/[.,!?;:„“"'()[\]—]/g, '')
    .trim();

  if (word === null) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Tıkla-Gör Kelime ve Çekim Sözlüğü"
      onClick={onClose}
    >
      <div
        className="view-enter w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-5 w-5 text-sky-600 dark:text-sky-400" />
            <div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                Tıkla-Gör Fiil Çekimi & İsim Hali Sözlüğü
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Artikel, çoğul, 4 hal (Nom/Akk/Dat/Gen) ve zaman çekimi
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[75vh] space-y-5 overflow-y-auto p-5">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Sözlükte ara (ör. Wohnung, sprechen, Kunde, Vertrag)..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>

          {activeEntry ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/50">
                <div>
                  <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                    {activeEntry.pos}
                    {activeEntry.plural ? ` · Çoğul: ${activeEntry.plural}` : ''}
                  </p>
                  <h3 className="font-display mt-1 text-2xl font-extrabold text-slate-900 dark:text-slate-100">
                    {activeEntry.baseForm}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                    {activeEntry.tr}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    playTapSfx();
                    speakGerman(activeEntry.baseForm, speechRate);
                  }}
                  className="tactile-btn inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                >
                  <Volume2 className="h-4 w-4" />
                  <span>Dinle</span>
                </button>
              </div>

              {activeEntry.articleTip && (
                <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs leading-relaxed text-amber-950 dark:border-amber-800/70 dark:bg-amber-950/30 dark:text-amber-200">
                  <span className="font-bold">Artikel İpucu: </span>
                  {activeEntry.articleTip}
                </div>
              )}

              {activeEntry.cases && (
                <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/70">
                      <tr>
                        <th className="px-3.5 py-2 font-semibold">Hal (Kasus)</th>
                        <th className="px-3.5 py-2 font-semibold">Çekim</th>
                        <th className="px-3.5 py-2 text-right font-semibold">Dinle</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                      {(
                        [
                          ['Nominativ (Kim/Ne?)', activeEntry.cases.nom],
                          ['Akkusativ (-i Hali)', activeEntry.cases.akk],
                          ['Dativ (-e/-de Hali)', activeEntry.cases.dat],
                          ['Genitiv (-in Hali)', activeEntry.cases.gen],
                        ] as const
                      ).map(([label, form]) => (
                        <tr key={label}>
                          <td className="px-3.5 py-2 text-slate-600 dark:text-slate-400">{label}</td>
                          <td className="px-3.5 py-2 font-bold text-slate-900 dark:text-slate-100">
                            {form}
                          </td>
                          <td className="px-3.5 py-2 text-right">
                            <button
                              type="button"
                              onClick={() => speakGerman(form, speechRate)}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:text-sky-600 dark:border-slate-700 dark:text-slate-300"
                              aria-label={`${form} dinle`}
                            >
                              <Volume2 className="h-3.5 w-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeEntry.conjugation && (
                <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/70">
                      <tr>
                        <th className="px-3.5 py-2 font-semibold">Zaman / Kip</th>
                        <th className="px-3.5 py-2 font-semibold">er / sie / es Biçimi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                      <tr>
                        <td className="px-3.5 py-2 text-slate-600 dark:text-slate-400">Präsens (Şimdiki)</td>
                        <td className="px-3.5 py-2 font-bold text-slate-900 dark:text-slate-100">
                          {activeEntry.conjugation.praesensEr}
                        </td>
                      </tr>
                      <tr>
                        <td className="px-3.5 py-2 text-slate-600 dark:text-slate-400">Präteritum (Di’li Geçmiş)</td>
                        <td className="px-3.5 py-2 font-bold text-slate-900 dark:text-slate-100">
                          {activeEntry.conjugation.praeteritum}
                        </td>
                      </tr>
                      <tr>
                        <td className="px-3.5 py-2 text-slate-600 dark:text-slate-400">Perfekt (Günlük Geçmiş)</td>
                        <td className="px-3.5 py-2 font-bold text-slate-900 dark:text-slate-100">
                          {activeEntry.conjugation.perfekt}
                        </td>
                      </tr>
                      <tr>
                        <td className="px-3.5 py-2 text-slate-600 dark:text-slate-400">Konjunktiv II (Dilek/Kibar)</td>
                        <td className="px-3.5 py-2 font-bold text-slate-900 dark:text-slate-100">
                          {activeEntry.conjugation.konjunktiv2}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}

              <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {activeEntry.exampleDe}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {activeEntry.exampleTr}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => speakGerman(activeEntry.exampleDe, speechRate)}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:text-sky-600 dark:border-slate-700 dark:text-slate-300"
                  aria-label="Örnek cümleyi dinle"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center dark:border-slate-800 dark:bg-slate-800/50">
              {cleanTarget ? (
                <>
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    “{cleanTarget}”
                  </p>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    Bu kelimenin çekim kartı henüz temel sözlük listesinde değil, ancak telaffuzunu
                    hemen dinleyebilir veya aşağıdaki temel kelimelerden seçebilirsiniz.
                  </p>
                  <button
                    type="button"
                    onClick={() => speakGerman(cleanTarget, speechRate)}
                    className="tactile-btn mt-3 inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
                  >
                    <Volume2 className="h-4 w-4" />
                    <span>Telaffuzunu Dinle</span>
                  </button>
                </>
              ) : (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  İncelemek için yukarıdan arayın veya aşağıdan bir kelime seçin.
                </p>
              )}
            </div>
          )}

          <div>
            <p className="mb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
              Hızlı Çekim Kartları ({WORD_DICTIONARY_ENTRIES.length})
            </p>
            <div className="flex flex-wrap gap-1.5">
              {WORD_DICTIONARY_ENTRIES.map((entry) => (
                <button
                  key={entry.word}
                  type="button"
                  onClick={() => {
                    playTapSfx();
                    setSearchTerm('');
                    onSelectWord(entry.word);
                  }}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                    activeEntry?.word === entry.word
                      ? 'border-sky-600 bg-sky-50 text-sky-800 dark:border-sky-500 dark:bg-sky-950/60 dark:text-sky-300'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {entry.baseForm}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ClickableGermanTextProps {
  text: string;
  onWordClick: (word: string) => void;
  className?: string;
}

export function ClickableGermanText({
  text,
  onWordClick,
  className = '',
}: ClickableGermanTextProps) {
  const tokens = text.split(/(\s+)/);
  return (
    <span className={className}>
      {tokens.map((tok, i) => {
        if (/^\s+$/.test(tok)) return tok;
        const hasDict = Boolean(lookupWordEntry(tok));
        return (
          <button
            key={i}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              playTapSfx();
              onWordClick(tok);
            }}
            title={hasDict ? 'Kelime çekimi & artikelini gör' : 'Kelimeyi incele ve dinle'}
            className={`inline rounded px-0.5 text-left transition-colors hover:bg-sky-100 hover:text-sky-800 dark:hover:bg-sky-900/60 dark:hover:text-sky-200 ${
              hasDict
                ? 'underline decoration-sky-400/70 decoration-dotted underline-offset-4'
                : ''
            }`}
          >
            {tok}
          </button>
        );
      })}
    </span>
  );
}
