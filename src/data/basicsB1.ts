export interface B1PronunciationRule {
  pattern: string;
  ruleTr: string;
  exampleDe: string;
  exampleReading: string;
  exampleTr: string;
}

export const B1_PRONUNCIATION_RULES: B1PronunciationRule[] = [
  {
    pattern: 'um- / über- / unter- (Çift Anlamlı Ön Ekler)',
    ruleTr: 'Ayrılabilen anlamda vurgu ön ektedir (ÜM-fahren); ayrılamayan soyut anlamda vurgu kökte olur (um-FAH-ren).',
    exampleDe: 'übersetzen (karşıya geçirmek) vs. übersetzen (çeviri yapmak)',
    exampleReading: 'Ü-ber-zetsen vs. über-ZET-sen',
    exampleTr: 'vurgulu ayrılır / vurgulanan kök ayrılmaz',
  },
  {
    pattern: 'Fugen-s & Bileşik İsim Vurgusu (Komposita)',
    ruleTr: 'Uzun bileşik isimlerde ana vurgu daima İLK kelimededir; aralardaki -s- sadece birleştirme sesidir.',
    exampleDe: 'Krankenversicherungskarte / Arbeitsvertrag',
    exampleReading: 'KRAN-ken-fer-zi-he-rungs-karte / AR-bayts-fer-trak',
    exampleTr: 'sağlık sigortası kartı / iş sözleşmesi',
  },
  {
    pattern: '-lich / -schaft / -heit / -keit (B1 İsim & Sıfat Ekleri)',
    ruleTr: 'Vurgu kök hecededir; son ekler yumuşak ve net okunur (-lih, -şaft, -hayt, -kayt).',
    exampleDe: 'Freundlichkeit / Verantwortung / Wissenschaft',
    exampleReading: 'FROYND-lih-kayt / fer-ANT-vor-tung / VİS-sen-şaft',
    exampleTr: 'nezaket / sorumluluk / bilim',
  },
  {
    pattern: 'Dehnungs-h & Çift Ünlü (Uzun Sesler)',
    ruleTr: 'Ünlüden sonraki h (sehr, Jahr) veya aa/ee/oo (Staat, Meer) sesi en az 2 kat uzatır; h okunmaz.',
    exampleDe: 'Empfehlung / Erfahrung / Staat / Boot',
    exampleReading: 'emp-FE-lung / er-FA-rung / ştaat / boot',
    exampleTr: 'tavsiye / deneyim / devlet / tekne',
  },
  {
    pattern: 'Glottisschlag (Sesli Harf Kesmesi)',
    ruleTr: 'Ön ek ile kök yan yana geldiğinde sesler birbirine ulanmaz, hafif durakla ayrılır (be-arbeiten, ver-einbaren).',
    exampleDe: 'bearbeiten / vereinbaren / Theater',
    exampleReading: 'be-AR-bay-tın / fer-AYN-ba-rın / te-A-ter',
    exampleTr: 'işlemek / kararlaştırmak / tiyatro',
  },
  {
    pattern: 'Yabancı Kökenli B1 Kelimeleri (-anz, -enz, -tät)',
    ruleTr: 'Akademik ve resmi kelimelerde vurgu her zaman son ektedir: -TÄT, -ENZ, -ANZ, -MENT.',
    exampleDe: 'Universität / Konkurrenz / Dokument / Toleranz',
    exampleReading: 'uni-ver-zi-TÊT / kon-ku-RENTS / doku-MENT / tole-RANTS',
    exampleTr: 'üniversite / rekabet / belge / hoşgörü',
  },
  {
    pattern: '-pf- & -tz- Ünsüz Kümeleri',
    ruleTr: 'Kelime başında veya ortasında pf dudak patlamasıyla (p+f birlikte) net çıkarılır.',
    exampleDe: 'Empfehlung / Pflicht / plötzlich / unterstützen',
    exampleReading: 'emp-FE-lung / pflİht / PLÖTS-lih / unter-ŞTÜT-sen',
    exampleTr: 'tavsiye / görev / aniden / desteklemek',
  },
  {
    pattern: 'Satzmelodie (Yan Cümlede Tonlama)',
    ruleTr: 'Virgülden önce ses tonu hafif yükselir, ana cümle sonunda düşer. Konuşmayı doğal B1 akışına taşır.',
    exampleDe: 'Obwohl es regnet, gehen wir spazieren.',
    exampleReading: 'Ob-VOOL es REG-net (↗), GE-en vir şpa-TSİ-rın (↘)',
    exampleTr: 'Yağmur yağmasına rağmen yürüyüşe çıkıyoruz.',
  },
];

export interface B1ModalParticle {
  particle: string;
  meaningTr: string;
  usage: string;
  exampleDe: string;
  exampleTr: string;
}

export const B1_MODAL_PARTICLES: B1ModalParticle[] = [
  {
    particle: 'doch',
    meaningTr: 'Ama / Zaten / Hadi ya (ikna ve sitem)',
    usage: 'Karşıdaki kişinin zaten bildiği bir şeyi hatırlatırken veya ricayı yumuşatırken.',
    exampleDe: 'Komm doch einfach mit! Das weißt du doch!',
    exampleTr: 'Hadi sen de gel! Bunu zaten biliyorsun ya!',
  },
  {
    particle: 'mal',
    meaningTr: 'Bir / Şöyle bir (ricayı yumuşatma)',
    usage: 'Emri veya soruyu daha kibar ve gündelik hale getirir.',
    exampleDe: 'Schau mal bitte kurz auf diese E-Mail.',
    exampleTr: 'Şu e-postaya kısaca bir bakar mısın lütfen.',
  },
  {
    particle: 'halt / eben',
    meaningTr: 'İşte / Yapacak bir şey yok (kabullenme)',
    usage: 'Değiştirilemeyen bir durumu doğal şekilde ifade eder.',
    exampleDe: 'Das Leben in Berlin ist halt manchmal teuer.',
    exampleTr: 'Berlin’de yaşam işte bazen pahalı oluyor.',
  },
  {
    particle: 'ja',
    meaningTr: 'Görüldüğü üzere / Zaten / Meğer (şaşırma & ortak bilgi)',
    usage: 'İki tarafın da bildiği gerçeği vurgularken veya hafif şaşkınlıkta.',
    exampleDe: 'Du sprichst ja schon richtig gut Deutsch!',
    exampleTr: 'Sen şimdiden gerçekten çok iyi Almanca konuşuyorsun ya!',
  },
  {
    particle: 'eigentlich',
    meaningTr: 'Aslında / Sahi (konu açma & yumuşatma)',
    usage: 'Kibar soru sorarken veya asıl durumu belirtirken.',
    exampleDe: 'Wie spät ist es eigentlich? Eigentlich wollte ich früher gehen.',
    exampleTr: 'Saat kaç sahi? Aslında daha erken çıkmak istiyordum.',
  },
  {
    particle: 'überhaupt',
    meaningTr: 'Hiç / Zaten / Aslında',
    usage: 'Soru ve olumsuzluklarda vurguyu güçlendirir.',
    exampleDe: 'Hast du überhaupt Zeit für dieses Projekt?',
    exampleTr: 'Bu proje için hiç vaktin var mı ki?',
  },
];

export interface B1StatExpression {
  label: string;
  de: string;
  tr: string;
}

export const B1_STAT_EXPRESSIONS: B1StatExpression[] = [
  { label: 'Yüzde (%65)', de: 'fünfundsechzig Prozent', tr: 'yüzde altmış beş' },
  { label: 'Oran Artışı', de: 'Die Zahl ist um zwanzig Prozent gestiegen.', tr: 'Sayı yüzde yirmi arttı.' },
  { label: 'Oran Düşüşü', de: 'Der Verbrauch ist leicht gesunken.', tr: 'Tüketim hafifçe düştü.' },
  { label: 'Çoğunluk', de: 'Die Mehrheit der Befragten findet das gut.', tr: 'Ankete katılanların çoğunluğu bunu iyi buluyor.' },
  { label: 'Yaklaşık Değer', de: 'rund / ungefähr dreißig Prozent', tr: 'yaklaşık yüzde otuz' },
  { label: 'Yarıdan Fazlası', de: 'mehr als die Hälfte', tr: 'yarısından fazlası' },
];
