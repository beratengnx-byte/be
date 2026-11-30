export interface A2PronunciationRule {
  pattern: string;
  ruleTr: string;
  exampleDe: string;
  exampleReading: string;
  exampleTr: string;
}

export const A2_PRONUNCIATION_RULES: A2PronunciationRule[] = [
  {
    pattern: '-tion (İsim sonu)',
    ruleTr: '"-tsyon" şeklinde okunur; vurgu her zaman bu hecededir.',
    exampleDe: 'Station / Information',
    exampleReading: 'ştatsyon / informatsyon',
    exampleTr: 'istasyon / bilgi',
  },
  {
    pattern: '-ieren (Fiil sonu)',
    ruleTr: '"-iren" şeklinde uzun i ile okunur; Perfekt yaparken "ge-" almaz.',
    exampleDe: 'telefonieren / reparieren',
    exampleReading: 'telefoniren / repariren',
    exampleTr: 'telefon etmek / tamir etmek',
  },
  {
    pattern: '-ig (Kelime sonu)',
    ruleTr: 'Sonda "-ig" sesi yumuşak "-ih" (ich gibi) okunur; ek alınca "-ig-" olur.',
    exampleDe: 'wichtig / zwanzig',
    exampleReading: 'vihtih / tsvantsih',
    exampleTr: 'önemli / yirmi',
  },
  {
    pattern: 'Ayrılabilen ön ek (ab-, an-, auf-, ein-)',
    ruleTr: 'Vurgu her zaman ilk hecedeki ön ektedir.',
    exampleDe: 'einkaufen / umsteigen',
    exampleReading: 'AYN-kaufen / UM-ştaygen',
    exampleTr: 'alışveriş yapmak / aktarma yapmak',
  },
  {
    pattern: 'Ayrılmayan ön ek (be-, er-, ver-, ent-)',
    ruleTr: 'Vurgu ön ekte değil, kök fiildedir; Perfekt’te "ge-" almaz.',
    exampleDe: 'verstehen / bezahlen',
    exampleReading: 'fer-ŞTE-en / be-TSA-len',
    exampleTr: 'anlamak / ödemek',
  },
  {
    pattern: 'pf (Başta ve ortada)',
    ruleTr: 'Dudaklar "p" için kapanır, hemen ardından nefesle "f" çıkar.',
    exampleDe: 'empfehlen / Pferd',
    exampleReading: 'empfelen / pferd',
    exampleTr: 'tavsiye etmek / at',
  },
  {
    pattern: 'ng / nk',
    ruleTr: '"ng" tek geniz sesi verir (g sertleşmez); "nk" ise "-nk" olarak biter.',
    exampleDe: 'Wohnung / Geschenk',
    exampleReading: 'vonung / geşenk',
    exampleTr: 'daire / hediye',
  },
  {
    pattern: 'ch (Kelime başında e/i öncesi)',
    ruleTr: 'Genellikle yumuşak "h" veya "ş"ye yakın bir ses çıkar.',
    exampleDe: 'Chemie / China',
    exampleReading: 'hemi / hina',
    exampleTr: 'kimya / Çin',
  },
  {
    pattern: 'ph / th (Yabancı köken)',
    ruleTr: '"ph" → "f", "th" → düz "t" gibi okunur.',
    exampleDe: 'Physik / Theater',
    exampleReading: 'füzik / teater',
    exampleTr: 'fizik / tiyatro',
  },
  {
    pattern: 'Sonda -er / -el',
    ruleTr: 'Sondaki "-er" hafif "-a" tınısıyla yumuşak okunur.',
    exampleDe: 'besser / Computer',
    exampleReading: 'besa / kompyuta',
    exampleTr: 'daha iyi / bilgisayar',
  },
];

export interface OrdinalItem {
  num: number;
  base: string;
  withAm: string;
  phoneticTr: string;
  note?: string;
}

export const ORDINAL_NUMBERS: OrdinalItem[] = [
  { num: 1, base: 'erste', withAm: 'am ersten', phoneticTr: 'am erstın', note: 'Düzensiz (eins → erste)' },
  { num: 2, base: 'zweite', withAm: 'am zweiten', phoneticTr: 'am tsvaytın' },
  { num: 3, base: 'dritte', withAm: 'am dritten', phoneticTr: 'am drittın', note: 'Düzensiz (drei → dritte)' },
  { num: 4, base: 'vierte', withAm: 'am vierten', phoneticTr: 'am firtın' },
  { num: 5, base: 'fünfte', withAm: 'am fünften', phoneticTr: 'amünftın' },
  { num: 6, base: 'sechste', withAm: 'am sechsten', phoneticTr: 'am zekstın' },
  { num: 7, base: 'siebte', withAm: 'am siebten', phoneticTr: 'am ziptın', note: 'Kısa kök: sieb-' },
  { num: 8, base: 'achte', withAm: 'am achten', phoneticTr: 'am ahtın', note: 'Tek "t" ile yazılır' },
  { num: 9, base: 'neunte', withAm: 'am neunten', phoneticTr: 'am noyntın' },
  { num: 10, base: 'zehnte', withAm: 'am zehnten', phoneticTr: 'am tsentın' },
  { num: 15, base: 'fünfzehnte', withAm: 'am fünfzehnten', phoneticTr: 'am fünftsentın' },
  { num: 20, base: 'zwanzigste', withAm: 'am zwanzigsten', phoneticTr: 'am tsvantsigstın', note: '20+ sayılar "-ste" alır' },
  { num: 21, base: 'einundzwanzigste', withAm: 'am einundzwanzigsten', phoneticTr: 'am aynundtsvantsigstın' },
  { num: 30, base: 'dreißigste', withAm: 'am dreißigsten', phoneticTr: 'am draysigstın' },
  { num: 31, base: 'einunddreißigste', withAm: 'am einunddreißigsten', phoneticTr: 'am aynunddraysigstın' },
  { num: 100, base: 'hundertste', withAm: 'zum hundertsten', phoneticTr: 'tsum hundertstın' },
];

export const LARGE_NUMBERS_AND_FRACTIONS: {
  label: string;
  de: string;
  phoneticTr: string;
  tr: string;
}[] = [
  { label: '10.000', de: 'zehntausend', phoneticTr: 'tsentauzent', tr: 'on bin' },
  { label: '100.000', de: 'einhunderttausend', phoneticTr: 'aynhunderttauzent', tr: 'yüz bin' },
  { label: '1.000.000', de: 'eine Million', phoneticTr: 'ayne milyon', tr: 'bir milyon' },
  { label: '1/2 (Yarım)', de: 'die Hälfte / halb', phoneticTr: 'di helfte', tr: 'yarısı / yarım' },
  { label: '1/3', de: 'ein Drittel', phoneticTr: 'ayn drittel', tr: 'üçte bir' },
  { label: '1/4', de: 'ein Viertel', phoneticTr: 'ayn firtel', tr: 'dörtte bir / çeyrek' },
  { label: '50 %', de: 'fünfzig Prozent', phoneticTr: 'fünftsig protsent', tr: 'yüzde elli' },
  { label: '1,5 Liter', de: 'eineinhalb Liter', phoneticTr: 'aynaynhalb lita', tr: 'bir buçuk litre' },
  { label: '12,90 €', de: 'zwölf Euro neunzig', phoneticTr: 'tsvölf oyro noyntsig', tr: 'on iki euro doksan cent' },
  { label: '2x', de: 'zweimal', phoneticTr: 'tsvaymal', tr: 'iki kez / iki defa' },
];

export const A2_TIME_EXPRESSIONS: {
  de: string;
  phoneticTr: string;
  tr: string;
  example: string;
}[] = [
  { de: 'vorgestern', phoneticTr: 'forgestern', tr: 'evvelsi gün', example: 'Vorgestern war ich im Büro.' },
  { de: 'übermorgen', phoneticTr: 'übırmorgen', tr: 'öbür gün (yarından sonra)', example: 'Übermorgen fahre ich nach Köln.' },
  { de: 'vor zwei Jahren', phoneticTr: 'for tsvay yaren', tr: 'iki yıl önce', example: 'Vor zwei Jahren habe ich angefangen.' },
  { de: 'in drei Wochen', phoneticTr: 'in dray vohen', tr: 'üç hafta sonra', example: 'In drei Wochen beginnt der Kurs.' },
  { de: 'seit letztem Monat', phoneticTr: 'zayt letstım monat', tr: 'geçen aydan beri', example: 'Ich wohne seit letztem Monat hier.' },
  { de: 'ab nächstem Montag', phoneticTr: 'ab nekstım montag', tr: 'gelecek pazartesiden itibaren', example: 'Ab nächstem Montag habe ich Urlaub.' },
  { de: 'täglich / wöchentlich', phoneticTr: 'teglih / vöhentlih', tr: 'günlük / haftalık', example: 'Ich übe täglich 20 Minuten.' },
  { de: 'meistens / selten', phoneticTr: 'maystıns / zelten', tr: 'çoğunlukla / nadiren', example: 'Meistens fahre ich mit der U-Bahn.' },
];

export function yearToGerman(year: number): string {
  if (year < 1100 || year >= 2000) {
    if (year === 2000) return 'zweitausend';
    if (year > 2000 && year < 2010) {
      const ones = ['', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun'];
      return `zweitausend${ones[year - 2000]}`;
    }
    if (year >= 2010 && year <= 2099) {
      const rem = year - 2000;
      const tensWords: Record<number, string> = {
        10: 'zehn', 11: 'elf', 12: 'zwölf', 13: 'dreizehn', 14: 'vierzehn',
        15: 'fünfzehn', 16: 'sechzehn', 17: 'siebzehn', 18: 'achtzehn', 19: 'neunzehn',
      };
      if (tensWords[rem]) return `zweitausend${tensWords[rem]}`;
      const ones = ['', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun'];
      const tens = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
      const o = rem % 10;
      const t = Math.floor(rem / 10);
      const remStr = o === 0 ? tens[t] : `${ones[o]}und${tens[t]}`;
      return `zweitausend${remStr}`;
    }
    return String(year);
  }
  const century = Math.floor(year / 100);
  const rest = year % 100;
  const twoDigits = (n: number): string => {
    const special: Record<number, string> = {
      10: 'zehn', 11: 'elf', 12: 'zwölf', 13: 'dreizehn', 14: 'vierzehn',
      15: 'fünfzehn', 16: 'sechzehn', 17: 'siebzehn', 18: 'achtzehn', 19: 'neunzehn',
    };
    if (n === 0) return '';
    if (n < 10) return ['', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun'][n];
    if (special[n]) return special[n];
    const ones = ['', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun'];
    const tens = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
    const o = n % 10;
    const t = Math.floor(n / 10);
    return o === 0 ? tens[t] : `${ones[o]}und${tens[t]}`;
  };
  return `${twoDigits(century)}hundert${twoDigits(rest)}`;
}
