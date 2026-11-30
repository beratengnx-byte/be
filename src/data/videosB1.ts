export type VideoB1Category =
  | 'Tümü'
  | 'Giriş & Strateji'
  | 'Zamanlar & Konjunktiv II'
  | 'Bağlaçlar & İkili Yapılar'
  | 'Relativsätze & Partizip'
  | 'Passiv, Genitiv & İsim Çekimi';

export interface BegiB1Video {
  no: number;
  title: string;
  vid: string;
  category: Exclude<VideoB1Category, 'Tümü'>;
  linkedUnitId: string;
}

export const BEGI_B1_VIDEOS: BegiB1Video[] = [
  { no: 1, title: 'B1 Genel Almanca Giriş ve İçerik Bilgisi', vid: 'lidxjyBAKR4', category: 'Giriş & Strateji', linkedUnitId: 'b1-01' },
  { no: 2, title: 'Almanca B1 Konuları Listesi', vid: 'KEZ3MA7FfVI', category: 'Giriş & Strateji', linkedUnitId: 'b1-01' },
  { no: 3, title: 'Ücretsiz Almanca Ders Çalışma Planı ve Stratejisi', vid: 'onYfDgb1yLQ', category: 'Giriş & Strateji', linkedUnitId: 'b1-18' },
  { no: 4, title: 'Präteritum Fiil Çekimi Türkçe Konu Anlatımı', vid: '8cFMjz20whA', category: 'Zamanlar & Konjunktiv II', linkedUnitId: 'b1-01' },
  { no: 5, title: 'Als Cümleleri — Wenn mi Als mı?', vid: 'sPF9YrD35JE', category: 'Bağlaçlar & İkili Yapılar', linkedUnitId: 'b1-03' },
  { no: 6, title: 'Almanca Plusquamperfekt Konu Anlatımı', vid: 'RXQX3ecVXhY', category: 'Zamanlar & Konjunktiv II', linkedUnitId: 'b1-02' },
  { no: 7, title: 'Almanca "Obwohl" Cümleleri Türkçe Konu Anlatımı', vid: 'hdMZLX3odvQ', category: 'Bağlaçlar & İkili Yapılar', linkedUnitId: 'b1-04' },
  { no: 8, title: 'Gradpartikeln ("überhaupt, gar, besonders, total, wirklich...")', vid: '3H7rP23J0M8', category: 'Giriş & Strateji', linkedUnitId: 'b1-15' },
  { no: 9, title: 'Relativpronomen und Relativsätze: Nominativ und Akkusativ', vid: 'dE1LgmekqXA', category: 'Relativsätze & Partizip', linkedUnitId: 'b1-06' },
  { no: 10, title: 'Relativpronomen und Relativsätze: Dativ', vid: 'C0kZ01Ye2hQ', category: 'Relativsätze & Partizip', linkedUnitId: 'b1-06' },
  { no: 11, title: 'Relativpronomen und Relativsätze: Genitiv', vid: 'o9iFhqg0VBE', category: 'Relativsätze & Partizip', linkedUnitId: 'b1-07' },
  { no: 12, title: 'Relativsätze mit Präpositionen (Edatlı İlgi Cümleleri)', vid: 'CF22-gp9mgk', category: 'Relativsätze & Partizip', linkedUnitId: 'b1-07' },
  { no: 13, title: 'Relativsätze mit "wo" und "was"', vid: 'ex44lhA8vAs', category: 'Relativsätze & Partizip', linkedUnitId: 'b1-07' },
  { no: 14, title: 'Passiv Präsens mit Modalverben', vid: 'ExfAmLiDx5I', category: 'Passiv, Genitiv & İsim Çekimi', linkedUnitId: 'b1-08' },
  { no: 15, title: 'Genitiv mit definitem und indefinitem Artikel', vid: 'FCL8g_X71mI', category: 'Passiv, Genitiv & İsim Çekimi', linkedUnitId: 'b1-04' },
  { no: 16, title: '"Wegen" Türkçe Konu Anlatımı (+ Genitiv)', vid: 'e0OqCqw5kog', category: 'Passiv, Genitiv & İsim Çekimi', linkedUnitId: 'b1-04' },
  { no: 17, title: 'Konjunktiv II mit Modalverben in der Gegenwart', vid: 'lYnH9SYuSB0', category: 'Zamanlar & Konjunktiv II', linkedUnitId: 'b1-09' },
  { no: 18, title: '"Es" Nerede ve Ne Zaman Kullanılır?', vid: 'CoKjSbAuJHU', category: 'Giriş & Strateji', linkedUnitId: 'b1-15' },
  { no: 19, title: 'Konjunktiv II Wenn Cümleleri', vid: 'CB4oR-M_p1g', category: 'Zamanlar & Konjunktiv II', linkedUnitId: 'b1-09' },
  { no: 20, title: '"außerhalb, innerhalb, während" Temporale Präpositionen', vid: 'yGlW3wsPzV4', category: 'Passiv, Genitiv & İsim Çekimi', linkedUnitId: 'b1-03' },
  { no: 21, title: 'Almanca "zu + Infinitiv" Türkçe Konu Anlatımı', vid: 'UqtTqSkDGw4', category: 'Bağlaçlar & İkili Yapılar', linkedUnitId: 'b1-12' },
  { no: 22, title: 'Almanca "um...zu / damit" Cümleleri Konu Anlatımı', vid: 'NRRvqL2e2Ts', category: 'Bağlaçlar & İkili Yapılar', linkedUnitId: 'b1-05' },
  { no: 23, title: 'Almanca "(an)statt / ohne...zu + Infinitiv" Konu Anlatımı', vid: 'dmptvDFYHtU', category: 'Bağlaçlar & İkili Yapılar', linkedUnitId: 'b1-05' },
  { no: 24, title: 'Konjunktiv II Vergangenheit (Geçmiş Zaman Dilek/Koşul)', vid: 'ujVK_FHwtQc', category: 'Zamanlar & Konjunktiv II', linkedUnitId: 'b1-09' },
  { no: 25, title: 'Präposition: "Trotz" + Genitiv Türkçe Konu Anlatımı', vid: 'vpIJEf7Xzu4', category: 'Passiv, Genitiv & İsim Çekimi', linkedUnitId: 'b1-04' },
  { no: 26, title: 'Verben mit Präpositionen Konu Anlatımı (B1 Seviyesi)', vid: 'uWieAYrd2xY', category: 'Passiv, Genitiv & İsim Çekimi', linkedUnitId: 'b1-14' },
  { no: 27, title: 'Almanca "Wenn / Falls" Cümleleri', vid: 'J3FJn1PK9wE', category: 'Bağlaçlar & İkili Yapılar', linkedUnitId: 'b1-03' },
  { no: 28, title: 'Almanca N-Deklination Konu Anlatımı', vid: 'DwbjwcXs5ZM', category: 'Passiv, Genitiv & İsim Çekimi', linkedUnitId: 'b1-11' },
  { no: 29, title: 'Almanca Adjektive als Nomen (İsimleşmiş Sıfatlar)', vid: 'wCN0L6fREL0', category: 'Passiv, Genitiv & İsim Çekimi', linkedUnitId: 'b1-11' },
  { no: 30, title: 'Almanca "während" als Konjunktion und Präposition', vid: 'HiarGhCm2Y4', category: 'Bağlaçlar & İkili Yapılar', linkedUnitId: 'b1-03' },
  { no: 31, title: 'Almanca "bevor" als Konjunktion Konu Anlatımı', vid: 'RwO0aiDtjPU', category: 'Bağlaçlar & İkili Yapılar', linkedUnitId: 'b1-03' },
  { no: 32, title: 'Almanca "Nachdem" Konu Anlatımı', vid: 'qFxQQAtV_Fo', category: 'Zamanlar & Konjunktiv II', linkedUnitId: 'b1-02' },
  { no: 33, title: 'Almanca "als ob" Konu Anlatımı', vid: 'M2m86i7BNao', category: 'Zamanlar & Konjunktiv II', linkedUnitId: 'b1-09' },
  { no: 34, title: 'Almanca İkili Bağlaçlar: "weder...noch"', vid: '0c5y-dZ2tbs', category: 'Bağlaçlar & İkili Yapılar', linkedUnitId: 'b1-10' },
  { no: 35, title: 'Almanca İkili Bağlaçlar: "sowohl...als auch"', vid: 'mnjt7T599Xc', category: 'Bağlaçlar & İkili Yapılar', linkedUnitId: 'b1-10' },
  { no: 36, title: 'Almanca İkili Bağlaçlar: "nicht nur...sondern auch"', vid: 'VNKVcLUiX_k', category: 'Bağlaçlar & İkili Yapılar', linkedUnitId: 'b1-10' },
  { no: 37, title: 'Almanca İkili Bağlaçlar: "zwar...aber"', vid: 'TXqMGl99MfQ', category: 'Bağlaçlar & İkili Yapılar', linkedUnitId: 'b1-10' },
  { no: 38, title: 'Almanca İkili Bağlaçlar: "entweder...oder"', vid: 'evA0KiBuBus', category: 'Bağlaçlar & İkili Yapılar', linkedUnitId: 'b1-10' },
  { no: 39, title: 'Almanca İkili Bağlaçlar: "je...desto / umso"', vid: 'S9Hhxc2mfdc', category: 'Bağlaçlar & İkili Yapılar', linkedUnitId: 'b1-10' },
  { no: 40, title: 'Almanca Gelecek Zaman: FUTUR I', vid: '4gk30m295TA', category: 'Zamanlar & Konjunktiv II', linkedUnitId: 'b1-13' },
  { no: 41, title: 'Almanca Partizip I (Partizip Präsens)', vid: 'qGT3dEXhdMQ', category: 'Relativsätze & Partizip', linkedUnitId: 'b1-12' },
  { no: 42, title: 'Almanca Partizip II (Partizip Perfekt Sıfat Kullanımı)', vid: 'Pd3vSwoTPTU', category: 'Relativsätze & Partizip', linkedUnitId: 'b1-12' },
  { no: 43, title: '"Seit / Seitdem" Bağlacı Konu Anlatımı', vid: 'UOs_hABLzqE', category: 'Bağlaçlar & İkili Yapılar', linkedUnitId: 'b1-03' },
  { no: 44, title: '"Weil / Da" Bağlacı Konu Anlatımı', vid: 'ed39SferFSs', category: 'Bağlaçlar & İkili Yapılar', linkedUnitId: 'b1-04' },
  { no: 45, title: 'Almanca "indem" Bağlacı Konu Anlatımı', vid: '2oSlIG1BOos', category: 'Bağlaçlar & İkili Yapılar', linkedUnitId: 'b1-05' },
  { no: 46, title: 'Almanca "bis" Bağlacı Konu Anlatımı', vid: 'M4TlAvjU4tk', category: 'Bağlaçlar & İkili Yapılar', linkedUnitId: 'b1-03' },
  { no: 47, title: 'Almanca "ohne dass / ohne zu" Bağlaçları', vid: 'VhSceVOjgok', category: 'Bağlaçlar & İkili Yapılar', linkedUnitId: 'b1-05' },
  { no: 48, title: 'Almanca Präposition "außer"', vid: 'gT7u_fqbYBA', category: 'Passiv, Genitiv & İsim Çekimi', linkedUnitId: 'b1-04' },
  { no: 49, title: 'Almanca Passiv Perfekt (Geçmiş Zamanda Edilgen Çatı)', vid: 'qZXlt8PFJaU', category: 'Passiv, Genitiv & İsim Çekimi', linkedUnitId: 'b1-08' },
  { no: 50, title: 'Almanca Passiv Präteritum (Geçmiş Zamanda Edilgen Çatı)', vid: 'mLkuW2vnCO8', category: 'Passiv, Genitiv & İsim Çekimi', linkedUnitId: 'b1-08' },
  { no: 51, title: 'Hızlı ve Etkili Almanca Konuşma Stratejileri', vid: 'McAfTYRL3iE', category: 'Giriş & Strateji', linkedUnitId: 'b1-18' },
];
