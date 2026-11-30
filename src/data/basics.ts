export interface AlphabetLetter {
  upper: string;
  lower: string;
  phoneticTr: string;
  exampleWord: string;
  exampleTr: string;
  isSpecial?: boolean;
}

export const GERMAN_ALPHABET: AlphabetLetter[] = [
  { upper: 'A', lower: 'a', phoneticTr: 'a', exampleWord: 'Apfel', exampleTr: 'Elma' },
  { upper: 'B', lower: 'b', phoneticTr: 'be', exampleWord: 'Buch', exampleTr: 'Kitap' },
  { upper: 'C', lower: 'c', phoneticTr: 'tse', exampleWord: 'Computer', exampleTr: 'Bilgisayar' },
  { upper: 'D', lower: 'd', phoneticTr: 'de', exampleWord: 'Deutsch', exampleTr: 'Almanca' },
  { upper: 'E', lower: 'e', phoneticTr: 'e', exampleWord: 'Essen', exampleTr: 'Yemek' },
  { upper: 'F', lower: 'f', phoneticTr: 'ef', exampleWord: 'Familie', exampleTr: 'Aile' },
  { upper: 'G', lower: 'g', phoneticTr: 'ge', exampleWord: 'Garten', exampleTr: 'Bahçe' },
  { upper: 'H', lower: 'h', phoneticTr: 'ha', exampleWord: 'Haus', exampleTr: 'Ev' },
  { upper: 'I', lower: 'i', phoneticTr: 'i', exampleWord: 'Idee', exampleTr: 'Fikir' },
  { upper: 'J', lower: 'j', phoneticTr: 'yot', exampleWord: 'Jacke', exampleTr: 'Ceket' },
  { upper: 'K', lower: 'k', phoneticTr: 'ka', exampleWord: 'Kaffee', exampleTr: 'Kahve' },
  { upper: 'L', lower: 'l', phoneticTr: 'el', exampleWord: 'Lampe', exampleTr: 'Lamba' },
  { upper: 'M', lower: 'm', phoneticTr: 'em', exampleWord: 'Mutter', exampleTr: 'Anne' },
  { upper: 'N', lower: 'n', phoneticTr: 'en', exampleWord: 'Name', exampleTr: 'İsim' },
  { upper: 'O', lower: 'o', phoneticTr: 'o', exampleWord: 'Obst', exampleTr: 'Meyve' },
  { upper: 'P', lower: 'p', phoneticTr: 'pe', exampleWord: 'Park', exampleTr: 'Park' },
  { upper: 'Q', lower: 'q', phoneticTr: 'ku', exampleWord: 'Quelle', exampleTr: 'Kaynak' },
  { upper: 'R', lower: 'r', phoneticTr: 'er', exampleWord: 'Regen', exampleTr: 'Yağmur' },
  { upper: 'S', lower: 's', phoneticTr: 'es', exampleWord: 'Sonne', exampleTr: 'Güneş' },
  { upper: 'T', lower: 't', phoneticTr: 'te', exampleWord: 'Tisch', exampleTr: 'Masa' },
  { upper: 'U', lower: 'u', phoneticTr: 'u', exampleWord: 'Uhr', exampleTr: 'Saat' },
  { upper: 'V', lower: 'v', phoneticTr: 'fau', exampleWord: 'Vater', exampleTr: 'Baba' },
  { upper: 'W', lower: 'w', phoneticTr: 've', exampleWord: 'Wasser', exampleTr: 'Su' },
  { upper: 'X', lower: 'x', phoneticTr: 'iks', exampleWord: 'Taxi', exampleTr: 'Taksi' },
  { upper: 'Y', lower: 'y', phoneticTr: 'üpsilon', exampleWord: 'Yoga', exampleTr: 'Yoga' },
  { upper: 'Z', lower: 'z', phoneticTr: 'tset', exampleWord: 'Zug', exampleTr: 'Tren' },
  { upper: 'Ä', lower: 'ä', phoneticTr: 'e-a arası', exampleWord: 'Äpfel', exampleTr: 'Elmalar', isSpecial: true },
  { upper: 'Ö', lower: 'ö', phoneticTr: 'ö', exampleWord: 'Öl', exampleTr: 'Yağ', isSpecial: true },
  { upper: 'Ü', lower: 'ü', phoneticTr: 'ü', exampleWord: 'Übung', exampleTr: 'Alıştırma', isSpecial: true },
  { upper: 'ẞ', lower: 'ß', phoneticTr: 'es-tset (ss)', exampleWord: 'Straße', exampleTr: 'Cadde', isSpecial: true },
];

export interface SoundCombo {
  combo: string;
  soundTr: string;
  exampleDe: string;
  exampleReading: string;
  exampleTr: string;
}

export const SOUND_COMBOS: SoundCombo[] = [
  { combo: 'ei', soundTr: 'ay', exampleDe: 'mein', exampleReading: 'mayn', exampleTr: 'benim' },
  { combo: 'ie', soundTr: 'uzun i', exampleDe: 'Liebe', exampleReading: 'liibe', exampleTr: 'aşk / sevgi' },
  { combo: 'eu / äu', soundTr: 'oy', exampleDe: 'Deutsch / Häuser', exampleReading: 'doyç / hoyzer', exampleTr: 'Almanca / evler' },
  { combo: 'sch', soundTr: 'ş', exampleDe: 'Schule', exampleReading: 'şule', exampleTr: 'okul' },
  { combo: 'sp / st (başta)', soundTr: 'şp / şt', exampleDe: 'Sport / Stadt', exampleReading: 'şport / ştat', exampleTr: 'spor / şehir' },
  { combo: 'tsch', soundTr: 'ç', exampleDe: 'Tschüss', exampleReading: 'çüs', exampleTr: 'hoşça kal' },
  { combo: 'ch (a,o,u,au sonrası)', soundTr: 'sert h', exampleDe: 'Buch', exampleReading: 'buh', exampleTr: 'kitap' },
  { combo: 'ch (i,e,ä,ö,ü sonrası)', soundTr: 'yumuşak h', exampleDe: 'ich', exampleReading: 'ih', exampleTr: 'ben' },
  { combo: 'w / v', soundTr: 'v / f', exampleDe: 'Wasser / Vater', exampleReading: 'vaser / fater', exampleTr: 'su / baba' },
  { combo: 'z', soundTr: 'ts', exampleDe: 'Zug / zehn', exampleReading: 'tsug / tsen', exampleTr: 'tren / on' },
  { combo: 'j', soundTr: 'y', exampleDe: 'ja / Jahr', exampleReading: 'ya / yar', exampleTr: 'evet / yıl' },
  { combo: 'qu', soundTr: 'kv', exampleDe: 'Quittung', exampleReading: 'kvitung', exampleTr: 'makbuz / fiş' },
];

export const CORE_NUMBERS: { num: number; de: string; phoneticTr: string }[] = [
  { num: 0, de: 'null', phoneticTr: 'nul' },
  { num: 1, de: 'eins', phoneticTr: 'ayns' },
  { num: 2, de: 'zwei', phoneticTr: 'tsvay' },
  { num: 3, de: 'drei', phoneticTr: 'dray' },
  { num: 4, de: 'vier', phoneticTr: 'fir' },
  { num: 5, de: 'fünf', phoneticTr: 'fünf' },
  { num: 6, de: 'sechs', phoneticTr: 'zeks' },
  { num: 7, de: 'sieben', phoneticTr: 'zibın' },
  { num: 8, de: 'acht', phoneticTr: 'aht' },
  { num: 9, de: 'neun', phoneticTr: 'noyn' },
  { num: 10, de: 'zehn', phoneticTr: 'tsen' },
  { num: 11, de: 'elf', phoneticTr: 'elf' },
  { num: 12, de: 'zwölf', phoneticTr: 'tsvölf' },
  { num: 13, de: 'dreizehn', phoneticTr: 'draytsen' },
  { num: 14, de: 'vierzehn', phoneticTr: 'firtsen' },
  { num: 15, de: 'fünfzehn', phoneticTr: 'fünftsen' },
  { num: 16, de: 'sechzehn', phoneticTr: 'zehtsen' },
  { num: 17, de: 'siebzehn', phoneticTr: 'ziptsen' },
  { num: 18, de: 'achtzehn', phoneticTr: 'ahttsen' },
  { num: 19, de: 'neunzehn', phoneticTr: 'noyntsen' },
  { num: 20, de: 'zwanzig', phoneticTr: 'tsvantsig' },
  { num: 30, de: 'dreißig', phoneticTr: 'draysig' },
  { num: 40, de: 'vierzig', phoneticTr: 'firtsig' },
  { num: 50, de: 'fünfzig', phoneticTr: 'fünftsig' },
  { num: 60, de: 'sechzig', phoneticTr: 'zehtsig' },
  { num: 70, de: 'siebzig', phoneticTr: 'ziptsig' },
  { num: 80, de: 'achtzig', phoneticTr: 'ahttsig' },
  { num: 90, de: 'neunzig', phoneticTr: 'noyntsig' },
  { num: 100, de: 'einhundert', phoneticTr: 'aynhundert' },
  { num: 1000, de: 'eintausend', phoneticTr: 'ayntauzent' },
];

export const WEEKDAYS = [
  { de: 'Montag', phoneticTr: 'montag', tr: 'Pazartesi' },
  { de: 'Dienstag', phoneticTr: 'dinstag', tr: 'Salı' },
  { de: 'Mittwoch', phoneticTr: 'mitvoh', tr: 'Çarşamba' },
  { de: 'Donnerstag', phoneticTr: 'donerstag', tr: 'Perşembe' },
  { de: 'Freitag', phoneticTr: 'fraytag', tr: 'Cuma' },
  { de: 'Samstag', phoneticTr: 'zamstag', tr: 'Cumartesi' },
  { de: 'Sonntag', phoneticTr: 'zontag', tr: 'Pazar' },
];

export const MONTHS_SEASONS = [
  { de: 'Januar', phoneticTr: 'yanuar', tr: 'Ocak' },
  { de: 'Februar', phoneticTr: 'februar', tr: 'Şubat' },
  { de: 'März', phoneticTr: 'merts', tr: 'Mart' },
  { de: 'April', phoneticTr: 'april', tr: 'Nisan' },
  { de: 'Mai', phoneticTr: 'may', tr: 'Mayıs' },
  { de: 'Juni', phoneticTr: 'yuni', tr: 'Haziran' },
  { de: 'Juli', phoneticTr: 'yuli', tr: 'Temmuz' },
  { de: 'August', phoneticTr: 'august', tr: 'Ağustos' },
  { de: 'September', phoneticTr: 'zeptember', tr: 'Eylül' },
  { de: 'Oktober', phoneticTr: 'oktober', tr: 'Ekim' },
  { de: 'November', phoneticTr: 'november', tr: 'Kasım' },
  { de: 'Dezember', phoneticTr: 'detsember', tr: 'Aralık' },
];
