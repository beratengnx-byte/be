const ONES = [
  'null',
  'eins',
  'zwei',
  'drei',
  'vier',
  'fünf',
  'sechs',
  'sieben',
  'acht',
  'neun',
];

const TEENS = [
  'zehn',
  'elf',
  'zwölf',
  'dreizehn',
  'vierzehn',
  'fünfzehn',
  'sechzehn',
  'siebzehn',
  'achtzehn',
  'neunzehn',
];

const TENS = [
  '',
  'zehn',
  'zwanzig',
  'dreißig',
  'vierzig',
  'fünfzig',
  'sechzig',
  'siebzig',
  'achtzig',
  'neunzig',
];

function twoDigitsToGerman(n: number): string {
  if (n < 10) return ONES[n];
  if (n < 20) return TEENS[n - 10];
  const unit = n % 10;
  const ten = Math.floor(n / 10);
  if (unit === 0) return TENS[ten];
  const unitWord = unit === 1 ? 'ein' : ONES[unit];
  return `${unitWord}und${TENS[ten]}`;
}

function threeDigitsToGerman(n: number): string {
  if (n < 100) return twoDigitsToGerman(n);
  const hundred = Math.floor(n / 100);
  const rest = n % 100;
  const hundredWord = hundred === 1 ? 'einhundert' : `${ONES[hundred]}hundert`;
  return rest === 0 ? hundredWord : `${hundredWord}${twoDigitsToGerman(rest)}`;
}

export function numberToGerman(num: number): string {
  const n = Math.max(0, Math.min(9999, Math.floor(num)));
  if (n < 1000) return threeDigitsToGerman(n);
  const thousand = Math.floor(n / 1000);
  const rest = n % 1000;
  const thousandWord = thousand === 1 ? 'eintausend' : `${ONES[thousand]}tausend`;
  return rest === 0 ? thousandWord : `${thousandWord}${threeDigitsToGerman(rest)}`;
}

export function formatOfficialTimeGerman(hour24: number, minute: number): string {
  const hWord = hour24 === 1 ? 'ein' : numberToGerman(hour24);
  if (minute === 0) return `Es ist ${hWord} Uhr.`;
  const mWord = minute === 1 ? 'eins' : numberToGerman(minute);
  return `Es ist ${hWord} Uhr ${mWord}.`;
}

export function formatCasualTimeGerman(hour24: number, minute: number): string {
  const h12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  const nextH12 = (h12 % 12) + 1;
  const hWord = h12 === 1 ? 'eins' : numberToGerman(h12);
  const nextWord = nextH12 === 1 ? 'eins' : numberToGerman(nextH12);

  if (minute === 0) return `Es ist ${hWord} Uhr.`;
  if (minute === 15) return `Es ist Viertel nach ${hWord}.`;
  if (minute === 30) return `Es ist halb ${nextWord}.`;
  if (minute === 45) return `Es ist Viertel vor ${nextWord}.`;
  if (minute < 25) return `Es ist ${numberToGerman(minute)} nach ${hWord}.`;
  if (minute > 35) return `Es ist ${numberToGerman(60 - minute)} vor ${nextWord}.`;
  if (minute < 30) return `Es ist ${numberToGerman(30 - minute)} vor halb ${nextWord}.`;
  return `Es ist ${numberToGerman(minute - 30)} nach halb ${nextWord}.`;
}
