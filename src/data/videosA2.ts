export type VideoA2Category =
  | 'Tümü'
  | 'Giriş & Cümle Kurma'
  | 'Bağlaçlar & Yan Cümleler'
  | 'Zamanlar, Passiv & Konjunktiv'
  | 'Sıfatlar & Haller (Genitiv)'
  | 'Fiiller & Edatlar';

export interface BegiA2Video {
  no: number;
  title: string;
  vid: string;
  category: Exclude<VideoA2Category, 'Tümü'>;
  linkedUnitId: string;
}

export const BEGI_A2_VIDEOS: BegiA2Video[] = [
  { no: 1, title: 'A2 Genel Almanca Giriş ve İçerik Bilgisi', vid: 'IJYhnB2gvng', category: 'Giriş & Cümle Kurma', linkedUnitId: 'a2-01' },
  { no: 2, title: 'A2 Almanca Konuları Listesi', vid: 'UzO624ohcE4', category: 'Giriş & Cümle Kurma', linkedUnitId: 'a2-01' },
  { no: 3, title: 'Almanca Ders Çalışma Planı ve Stratejisi', vid: 'onYfDgb1yLQ', category: 'Giriş & Cümle Kurma', linkedUnitId: 'a2-18' },
  { no: 4, title: 'Genitiv (İsmin -in Hali) Konu Anlatımı', vid: 'RTa1sgeloFE', category: 'Sıfatlar & Haller (Genitiv)', linkedUnitId: 'a2-10' },
  { no: 5, title: 'weil - da - damit - um...zu Bağlaçları Konu Anlatımı', vid: 'YJkX0sgtgyM', category: 'Bağlaçlar & Yan Cümleler', linkedUnitId: 'a2-01' },
  { no: 6, title: 'Passiv Präsens (Edilgen Çatı) Konu Anlatımı', vid: 'VWRlKBHU_4w', category: 'Zamanlar, Passiv & Konjunktiv', linkedUnitId: 'a2-09' },
  { no: 7, title: 'Präteritum Geçmiş Zaman: "haben" ve "sein"', vid: 'YWK3WEL-RZM', category: 'Zamanlar, Passiv & Konjunktiv', linkedUnitId: 'a2-05' },
  { no: 8, title: 'Präteritum Modalverben (Modal Fiillerde Geçmiş Zaman)', vid: 'YzlR3SHfDZo', category: 'Zamanlar, Passiv & Konjunktiv', linkedUnitId: 'a2-05' },
  { no: 9, title: 'A2 Almanca Cümle Kurma Alıştırmaları & Örnek Cümleler', vid: 'tK527nDn50g', category: 'Giriş & Cümle Kurma', linkedUnitId: 'a2-06' },
  { no: 10, title: 'Sıfat Çekimleri: Adjektivdeklination im Nominativ', vid: 's-QAUqUkof8', category: 'Sıfatlar & Haller (Genitiv)', linkedUnitId: 'a2-12' },
  { no: 11, title: 'Sıfat Çekimleri: Adjektivdeklination im Akkusativ und Dativ', vid: 'KAZiyux5wM0', category: 'Sıfatlar & Haller (Genitiv)', linkedUnitId: 'a2-12' },
  { no: 12, title: 'Yön Zarfları: raus / runter / rein / rüber / rauf', vid: 'fbRABUq68Ec', category: 'Fiiller & Edatlar', linkedUnitId: 'a2-14' },
  { no: 13, title: 'Reflexive Verben (Dönüşlü Fiiller — "sich" ne demek?)', vid: 'HSWGdogJXWg', category: 'Fiiller & Edatlar', linkedUnitId: 'a2-07' },
  { no: 14, title: 'Wenn Cümleleri Konu Anlatımı', vid: 'IJpSxb7bNQA', category: 'Bağlaçlar & Yan Cümleler', linkedUnitId: 'a2-02' },
  { no: 15, title: 'Verben mit Präpositionen (Edatlı Fiiller)', vid: 'DxypaA5b_OU', category: 'Fiiller & Edatlar', linkedUnitId: 'a2-08' },
  { no: 16, title: 'Almanca "dass" Bağlacı Konu Anlatımı', vid: 'LHATedWnsEg', category: 'Bağlaçlar & Yan Cümleler', linkedUnitId: 'a2-01' },
  { no: 17, title: 'Präpositionaladverbien: Worauf, Darauf, Wofür, Woran', vid: 'aRsRciBM9YU', category: 'Fiiller & Edatlar', linkedUnitId: 'a2-08' },
  { no: 18, title: 'Trotzdem (Buna Rağmen) Konu Anlatımı', vid: 'r__LjSrq7nk', category: 'Bağlaçlar & Yan Cümleler', linkedUnitId: 'a2-02' },
  { no: 19, title: 'Weil Cümleleri Detaylı Konu Anlatımı', vid: 'Q-XTYCcnQN8', category: 'Bağlaçlar & Yan Cümleler', linkedUnitId: 'a2-01' },
  { no: 20, title: 'Konjunktiv II: Wünsche (hätte - wäre - würde)', vid: 'QU7uP_MPxIk', category: 'Zamanlar, Passiv & Konjunktiv', linkedUnitId: 'a2-15' },
  { no: 21, title: 'Komparativ & Superlativ (Sıfatların Derecelendirilmesi)', vid: 'xmyGCLaRkeE', category: 'Sıfatlar & Haller (Genitiv)', linkedUnitId: 'a2-13' },
  { no: 22, title: 'Lokale Präpositionen: bei - in - zu - von - aus', vid: 'dwMinMMc728', category: 'Fiiller & Edatlar', linkedUnitId: 'a2-14' },
  { no: 23, title: 'Ob Cümleleri Konu Anlatımı (Dolaylı Evet/Hayır)', vid: 'OpDmt6Fhccc', category: 'Bağlaçlar & Yan Cümleler', linkedUnitId: 'a2-03' },
  { no: 24, title: 'Deshalb / Deswegen (Bu Yüzden) Konu Anlatımı', vid: '881OtwBEDMs', category: 'Bağlaçlar & Yan Cümleler', linkedUnitId: 'a2-04' },
  { no: 25, title: 'Indirekte Fragen mit Fragepronomen (Dolaylı W-Soruları)', vid: 'lTnq84won98', category: 'Bağlaçlar & Yan Cümleler', linkedUnitId: 'a2-03' },
  { no: 26, title: '"Lassen" als Hilfsverb (Yardımcı Fiil Olarak Lassen)', vid: 'nZR_1sxaXOY', category: 'Zamanlar, Passiv & Konjunktiv', linkedUnitId: 'a2-09' },
  { no: 27, title: 'Hızlı ve Etkili Almanca Konuşma Stratejileri', vid: 'McAfTYRL3iE', category: 'Giriş & Cümle Kurma', linkedUnitId: 'a2-18' },
];
