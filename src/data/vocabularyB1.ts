import type { ArtikelChallenge, GermanArticle } from './vocabulary';

export type VocabB1Category =
  | 'Tümü'
  | 'İş, Kariyer & Ekonomi'
  | 'Resmi İşlemler & Hukuk'
  | 'Toplum, Çevre & Teknoloji'
  | 'Sağlık, Psikoloji & Yaşam'
  | 'Akademik & İletişim'
  | 'İleri Fiiller, Sıfatlar & Bağlaçlar';

export interface VocabB1Item {
  id: string;
  article: GermanArticle;
  word: string;
  plural?: string;
  tr: string;
  category: Exclude<VocabB1Category, 'Tümü'>;
  exampleDe: string;
  exampleTr: string;
  clue?: string;
}

const RAW_B1_VOCAB: Omit<VocabB1Item, 'id'>[] = [
  // İş, Kariyer & Ekonomi (20)
  { article: 'die', word: 'Bewerbung', plural: 'die Bewerbungen', tr: 'İş başvurusu', category: 'İş, Kariyer & Ekonomi', exampleDe: 'Ich habe gestern meine Bewerbung abgeschickt.', exampleTr: 'Dün iş başvurumu gönderdim.', clue: '-ung son eki her zaman DIE alır.' },
  { article: 'der', word: 'Lebenslauf', plural: 'die Lebensläufe', tr: 'Özgeçmiş (CV)', category: 'İş, Kariyer & Ekonomi', exampleDe: 'Ein tabellarischer Lebenslauf ist in Deutschland Standard.', exampleTr: 'Tablo biçiminde özgeçmiş Almanya’da standarttır.' },
  { article: 'das', word: 'Vorstellungsgespräch', plural: 'die Vorstellungsgespräche', tr: 'İş görüşmesi / Mülakat', category: 'İş, Kariyer & Ekonomi', exampleDe: 'Am Montag habe ich ein wichtiges Vorstellungsgespräch.', exampleTr: 'Pazartesi önemli bir iş görüşmem var.', clue: 'das Gespräch bileşik kelimesinden gelir.' },
  { article: 'der', word: 'Arbeitsvertrag', plural: 'die Arbeitsverträge', tr: 'İş sözleşmesi', category: 'İş, Kariyer & Ekonomi', exampleDe: 'Bitte lesen Sie den Arbeitsvertrag vor der Unterschrift genau.', exampleTr: 'Lütfen imzalamadan önce iş sözleşmesini dikkatle okuyun.' },
  { article: 'das', word: 'Gehalt', plural: 'die Gehälter', tr: 'Maaş (memur / ofis)', category: 'İş, Kariyer & Ekonomi', exampleDe: 'Das Gehalt wird am Ende des Monats überwiesen.', exampleTr: 'Maaş ay sonunda havale edilir.' },
  { article: 'die', word: 'Erfahrung', plural: 'die Erfahrungen', tr: 'Deneyim / Tecrübe', category: 'İş, Kariyer & Ekonomi', exampleDe: 'Haben Sie schon Erfahrung in diesem Bereich?', exampleTr: 'Bu alanda deneyiminiz var mı?', clue: '-ung son eki her zaman DIE alır.' },
  { article: 'die', word: 'Fähigkeit', plural: 'die Fähigkeiten', tr: 'Yetenek / Kabiliyet', category: 'İş, Kariyer & Ekonomi', exampleDe: 'Teamfähigkeit ist für diese Stelle entscheidend.', exampleTr: 'Ekip çalışmasına yatkınlık bu pozisyon için belirleyicidir.', clue: '-keit son eki her zaman DIE alır.' },
  { article: 'die', word: 'Weiterbildung', plural: 'die Weiterbildungen', tr: 'Mesleki ileri eğitim', category: 'İş, Kariyer & Ekonomi', exampleDe: 'Die Firma bezahlt jedes Jahr eine Weiterbildung.', exampleTr: 'Şirket her yıl bir ileri eğitimi karşılıyor.' },
  { article: 'die', word: 'Verantwortung', plural: 'die Verantwortungen', tr: 'Sorumluluk', category: 'İş, Kariyer & Ekonomi', exampleDe: 'Er trägt viel Verantwortung im Projekt.', exampleTr: 'Projede büyük sorumluluk taşıyor.' },
  { article: 'die', word: 'Kündigung', plural: 'die Kündigungen', tr: 'İşten çıkış / Fesih', category: 'İş, Kariyer & Ekonomi', exampleDe: 'Die Kündigung muss schriftlich erfolgen.', exampleTr: 'Fesih yazılı olarak yapılmalıdır.' },
  { article: 'der', word: 'Kunde', plural: 'die Kunden', tr: 'Müşteri (N-Deklination)', category: 'İş, Kariyer & Ekonomi', exampleDe: 'Wir beraten den Kunden sehr ausführlich.', exampleTr: 'Müşteriye çok ayrıntılı danışmanlık veriyoruz.', clue: 'Eril N-Deklination: den/dem/des Kunden.' },
  { article: 'der', word: 'Kollege', plural: 'die Kollegen', tr: 'İş arkadaşı (N-Deklination)', category: 'İş, Kariyer & Ekonomi', exampleDe: 'Ich frage meinen Kollegen um Hilfe.', exampleTr: 'İş arkadaşımdan yardım istiyorum.' },
  { article: 'die', word: 'Besprechung', plural: 'die Besprechungen', tr: 'Toplantı / Görüşme', category: 'İş, Kariyer & Ekonomi', exampleDe: 'Die Besprechung findet um 10 Uhr statt.', exampleTr: 'Toplantı saat 10’da gerçekleşiyor.' },
  { article: 'das', word: 'Unternehmen', plural: 'die Unternehmen', tr: 'Şirket / İşletme', category: 'İş, Kariyer & Ekonomi', exampleDe: 'Unser Unternehmen sucht neue Fachkräfte.', exampleTr: 'Şirketimiz yeni uzman çalışanlar arıyor.' },
  { article: 'die', word: 'Wirtschaft', plural: 'die Wirtschaften', tr: 'Ekonomi', category: 'İş, Kariyer & Ekonomi', exampleDe: 'Die Wirtschaft wächst in diesem Jahr langsam.', exampleTr: 'Ekonomi bu yıl yavaş büyüyor.', clue: '-schaft son eki her zaman DIE alır.' },
  { article: 'der', word: 'Erfolg', plural: 'die Erfolge', tr: 'Başarı', category: 'İş, Kariyer & Ekonomi', exampleDe: 'Ohne Fleiß gibt es keinen großen Erfolg.', exampleTr: 'Çaba olmadan büyük başarı olmaz.' },
  { article: 'die', word: 'Leistung', plural: 'die Leistungen', tr: 'Performans / Hizmet', category: 'İş, Kariyer & Ekonomi', exampleDe: 'Die Qualität unserer Leistung überzeugt alle.', exampleTr: 'Hizmetimizin kalitesi herkesi ikna ediyor.' },
  { article: 'das', word: 'Praktikum', plural: 'die Praktika', tr: 'Staj', category: 'İş, Kariyer & Ekonomi', exampleDe: 'Während des Studiums habe ich ein Praktikum gemacht.', exampleTr: 'Üniversite eğitimi sırasında staj yaptım.', clue: '-um son ekli kelimeler genellikle DAS alır.' },
  { article: 'der', word: 'Auftrag', plural: 'die Aufträge', tr: 'Sipariş / İş görevi', category: 'İş, Kariyer & Ekonomi', exampleDe: 'Wir haben einen großen Auftrag erhalten.', exampleTr: 'Büyük bir iş siparişi aldık.' },
  { article: 'die', word: 'Überstunde', plural: 'die Überstunden', tr: 'Fazla mesai', category: 'İş, Kariyer & Ekonomi', exampleDe: 'Diese Woche musste ich leider fünf Überstunden machen.', exampleTr: 'Bu hafta maalesef beş saat fazla mesai yapmak zorunda kaldım.' },

  // Resmi İşlemler & Hukuk (20)
  { article: 'der', word: 'Antrag', plural: 'die Anträge', tr: 'Başvuru dilekçesi / Talep', category: 'Resmi İşlemler & Hukuk', exampleDe: 'Sie müssen den Antrag bis Freitag einreichen.', exampleTr: 'Başvuru dilekçesini Cuma gününe kadar sunmalısınız.' },
  { article: 'die', word: 'Anmeldung', plural: 'die Anmeldungen', tr: 'İkamet / Kayıt işlemi', category: 'Resmi İşlemler & Hukuk', exampleDe: 'Für die Anmeldung brauchen Sie Ihren Reisepass.', exampleTr: 'Kayıt işlemi için pasaportunuza ihtiyacınız var.' },
  { article: 'die', word: 'Bescheinigung', plural: 'die Bescheinigungen', tr: 'Resmi belge / Onay yazısı', category: 'Resmi İşlemler & Hukuk', exampleDe: 'Das Amt stellt Ihnen eine aktuelle Bescheinigung aus.', exampleTr: 'Daire size güncel bir onay belgesi düzenler.' },
  { article: 'der', word: 'Aufenthaltstitel', plural: 'die Aufenthaltstitel', tr: 'Oturum izni belgesi', category: 'Resmi İşlemler & Hukuk', exampleDe: 'Mein Aufenthaltstitel wird nächste Woche verlängert.', exampleTr: 'Oturum iznim gelecek hafta uzatılıyor.' },
  { article: 'das', word: 'Bürgeramt', plural: 'die Bürgerämter', tr: 'Belediye nüfus / vatandaşlık dairesi', category: 'Resmi İşlemler & Hukuk', exampleDe: 'Beim Bürgeramt bekommt man oft erst spät einen Termin.', exampleTr: 'Vatandaşlık dairesinde çoğu zaman geç tarihe randevu verilir.' },
  { article: 'die', word: 'Behörde', plural: 'die Behörden', tr: 'Resmi makam / Devlet dairesi', category: 'Resmi İşlemler & Hukuk', exampleDe: 'Viele Behörden bieten mittlerweile Online-Termine an.', exampleTr: 'Pek çok resmi kurum artık çevrimiçi randevu sunuyor.' },
  { article: 'die', word: 'Frist', plural: 'die Fristen', tr: 'Süre / Son tarih', category: 'Resmi İşlemler & Hukuk', exampleDe: 'Bitte achten Sie unbedingt auf die gesetzliche Frist.', exampleTr: 'Lütfen yasal son tarihe mutlaka dikkat edin.' },
  { article: 'die', word: 'Versicherung', plural: 'die Versicherungen', tr: 'Sigorta', category: 'Resmi İşlemler & Hukuk', exampleDe: 'Eine Krankenversicherung ist in Deutschland Pflicht.', exampleTr: 'Almanya’da sağlık sigortası zorunludur.' },
  { article: 'die', word: 'Pflicht', plural: 'die Pflichten', tr: 'Zorunluluk / Görev', category: 'Resmi İşlemler & Hukuk', exampleDe: 'Es ist unsere Pflicht, den Schaden zu melden.', exampleTr: 'Hasarı bildirmek bizim görevimizdir.' },
  { article: 'das', word: 'Recht', plural: 'die Rechte', tr: 'Hak / Hukuk', category: 'Resmi İşlemler & Hukuk', exampleDe: 'Als Mieter haben Sie bestimmte gesetzliche Rechte.', exampleTr: 'Kiracı olarak belirli yasal haklara sahipsiniz.' },
  { article: 'der', word: 'Mietvertrag', plural: 'die Mietverträge', tr: 'Kira sözleşmesi', category: 'Resmi İşlemler & Hukuk', exampleDe: 'Die Nebenkosten stehen genau im Mietvertrag.', exampleTr: 'Aidat ve yan giderler kira sözleşmesinde açıkça yazar.' },
  { article: 'die', word: 'Kaution', plural: 'die Kautionen', tr: 'Depozito / Güvence bedeli', category: 'Resmi İşlemler & Hukuk', exampleDe: 'Die Kaution beträgt höchstens drei Kaltmieten.', exampleTr: 'Depozito en fazla üç çıplak kira tutarındadır.', clue: '-ion son eki her zaman DIE alır.' },
  { article: 'die', word: 'Unterschrift', plural: 'die Unterschriften', tr: 'İmza', category: 'Resmi İşlemler & Hukuk', exampleDe: 'Hier unten fehlt noch Ihre Unterschrift.', exampleTr: 'Aşağıda hâlâ imzanız eksik.' },
  { article: 'die', word: 'Gebühr', plural: 'die Gebühren', tr: 'Harç / İşlem ücreti', category: 'Resmi İşlemler & Hukuk', exampleDe: 'Die Gebühr kann direkt am Automaten bezahlt werden.', exampleTr: 'İşlem ücreti doğrudan otomat üzerinden ödenebilir.' },
  { article: 'das', word: 'Konto', plural: 'die Konten', tr: 'Banka hesabı', category: 'Resmi İşlemler & Hukuk', exampleDe: 'Ich möchte ein Girokonto eröffnen.', exampleTr: 'Bir vadesiz banka hesabı açmak istiyorum.' },
  { article: 'die', word: 'Überweisung', plural: 'die Überweisungen', tr: 'Havale / Para transferi', category: 'Resmi İşlemler & Hukuk', exampleDe: 'Die Überweisung dauert ein bis zwei Werktage.', exampleTr: 'Havale bir ila iki iş günü sürer.' },
  { article: 'die', word: 'Steuer', plural: 'die Steuern', tr: 'Vergi', category: 'Resmi İşlemler & Hukuk', exampleDe: 'Jeder Arbeitnehmer zahlt Steuern und Sozialabgaben.', exampleTr: 'Her çalışan vergi ve sosyal güvenlik kesintisi öder.' },
  { article: 'das', word: 'Dokument', plural: 'die Dokumente', tr: 'Belge / Evrak', category: 'Resmi İşlemler & Hukuk', exampleDe: 'Bewahren Sie alle wichtigen Dokumente sicher auf.', exampleTr: 'Tüm önemli belgeleri güvenli şekilde saklayın.' },
  { article: 'der', word: 'Ausweis', plural: 'die Ausweise', tr: 'Kimlik kartı', category: 'Resmi İşlemler & Hukuk', exampleDe: 'Zeigen Sie mir bitte Ihren Personalausweis.', exampleTr: 'Lütfen kimlik kartınızı gösteriniz.' },
  { article: 'die', word: 'Genehmigung', plural: 'die Genehmigungen', tr: 'Onay / Resmi izin', category: 'Resmi İşlemler & Hukuk', exampleDe: 'Ohne Genehmigung darf man hier nicht parken.', exampleTr: 'İzin olmadan buraya park edilemez.' },

  // Toplum, Çevre & Teknoloji (20)
  { article: 'die', word: 'Umwelt', plural: '—', tr: 'Çevre / Doğa', category: 'Toplum, Çevre & Teknoloji', exampleDe: 'Wir müssen die Umwelt für kommende Generationen schützen.', exampleTr: 'Gelecek nesiller için çevreyi korumalıyız.' },
  { article: 'der', word: 'Klimawandel', plural: '—', tr: 'İklim değişikliği', category: 'Toplum, Çevre & Teknoloji', exampleDe: 'Der Klimawandel betrifft alle Länder weltweit.', exampleTr: 'İklim değişikliği dünyadaki tüm ülkeleri etkiliyor.' },
  { article: 'der', word: 'Müll', plural: '—', tr: 'Çöp / Atık', category: 'Toplum, Çevre & Teknoloji', exampleDe: 'In Deutschland wird der Müll streng getrennt.', exampleTr: 'Almanya’da çöpler sıkı biçimde ayrıştırılır.' },
  { article: 'die', word: 'Energie', plural: 'die Energien', tr: 'Enerji', category: 'Toplum, Çevre & Teknoloji', exampleDe: 'Erneuerbare Energie wird immer wichtiger.', exampleTr: 'Yenilenebilir enerji giderek daha önemli hale geliyor.' },
  { article: 'das', word: 'Netzwerk', plural: 'die Netzwerke', tr: 'Ağ / Sosyal çevre', category: 'Toplum, Çevre & Teknoloji', exampleDe: 'Ein starkes berufliches Netzwerk hilft bei der Jobsuche.', exampleTr: 'Güçlü bir mesleki ağ iş aramada yardımcı olur.' },
  { article: 'die', word: 'Sicherheit', plural: 'die Sicherheiten', tr: 'Güvenlik', category: 'Toplum, Çevre & Teknoloji', exampleDe: 'Datensicherheit spielt im Internet eine zentrale Rolle.', exampleTr: 'Veri güvenliği internette merkezi bir rol oynar.', clue: '-heit son eki her zaman DIE alır.' },
  { article: 'der', word: 'Datenschutz', plural: '—', tr: 'Veri koruma / Gizlilik', category: 'Toplum, Çevre & Teknoloji', exampleDe: 'Der Datenschutz hat hier höchste Priorität.', exampleTr: 'Veri koruma burada en yüksek önceliğe sahiptir.' },
  { article: 'die', word: 'Gesellschaft', plural: 'die Gesellschaften', tr: 'Toplum', category: 'Toplum, Çevre & Teknoloji', exampleDe: 'Unsere Gesellschaft wird immer vielfältiger.', exampleTr: 'Toplumumuz giderek daha çeşitli hale geliyor.', clue: '-schaft son eki her zaman DIE alır.' },
  { article: 'die', word: 'Entwicklung', plural: 'die Entwicklungen', tr: 'Gelişme / Kalkınma', category: 'Toplum, Çevre & Teknoloji', exampleDe: 'Diese technische Entwicklung erleichtert den Alltag.', exampleTr: 'Bu teknik gelişme günlük hayatı kolaylaştırıyor.' },
  { article: 'der', word: 'Fortschritt', plural: 'die Fortschritte', tr: 'İlerleme', category: 'Toplum, Çevre & Teknoloji', exampleDe: 'Du hast beim Sprechen große Fortschritte gemacht.', exampleTr: 'Konuşmada büyük ilerleme kaydettin.' },
  { article: 'die', word: 'Nachricht', plural: 'die Nachrichten', tr: 'Haber / Mesaj', category: 'Toplum, Çevre & Teknoloji', exampleDe: 'Ich lese morgens immer die aktuellen Nachrichten.', exampleTr: 'Sabahları her zaman güncel haberleri okurum.' },
  { article: 'die', word: 'Forschung', plural: 'die Forschungen', tr: 'Araştırma', category: 'Toplum, Çevre & Teknoloji', exampleDe: 'Die Forschung sucht nach neuen Medikamenten.', exampleTr: 'Araştırma dünyası yeni ilaçlar arıyor.' },
  { article: 'das', word: 'Gerät', plural: 'die Geräte', tr: 'Cihaz / Alet', category: 'Toplum, Çevre & Teknoloji', exampleDe: 'Dieses elektronische Gerät spart viel Strom.', exampleTr: 'Bu elektronik cihaz çok elektrik tasarrufu sağlıyor.' },
  { article: 'die', word: 'Verbindung', plural: 'die Verbindungen', tr: 'Bağlantı / Ulaşım hattı', category: 'Toplum, Çevre & Teknoloji', exampleDe: 'Die Internetverbindung im Zug war leider schwach.', exampleTr: 'Trendeki internet bağlantısı maalesef zayıftı.' },
  { article: 'der', word: 'Verkehr', plural: '—', tr: 'Trafik / Ulaşım', category: 'Toplum, Çevre & Teknoloji', exampleDe: 'Der öffentliche Verkehr sollte günstiger sein.', exampleTr: 'Toplu taşıma daha uygun fiyatlı olmalı.' },
  { article: 'die', word: 'Lösung', plural: 'die Lösungen', tr: 'Çözüm', category: 'Toplum, Çevre & Teknoloji', exampleDe: 'Gemeinsam finden wir bestimmt eine faire Lösung.', exampleTr: 'Birlikte mutlaka adil bir çözüm buluruz.' },
  { article: 'das', word: 'Risiko', plural: 'die Risiken', tr: 'Risk', category: 'Toplum, Çevre & Teknoloji', exampleDe: 'Manchmal muss man ein kleines Risiko eingehen.', exampleTr: 'Bazen küçük bir risk almak gerekir.' },
  { article: 'der', word: 'Vorteil', plural: 'die Vorteile', tr: 'Avantaj', category: 'Toplum, Çevre & Teknoloji', exampleDe: 'Ein großer Vorteil ist die flexible Arbeitszeit.', exampleTr: 'Büyük bir avantajı esnek çalışma saatleridir.' },
  { article: 'der', word: 'Nachteil', plural: 'die Nachteile', tr: 'Dezavantaj', category: 'Toplum, Çevre & Teknoloji', exampleDe: 'Jede Entscheidung hat sowohl Vorteile als auch Nachteile.', exampleTr: 'Her kararın hem avantajları hem dezavantajları vardır.' },
  { article: 'die', word: 'Zukunft', plural: '—', tr: 'Gelecek', category: 'Toplum, Çevre & Teknoloji', exampleDe: 'In Zukunft möchte ich fließend Deutsch sprechen.', exampleTr: 'Gelecekte akıcı Almanca konuşmak istiyorum.' },

  // Sağlık, Psikoloji & Yaşam (20)
  { article: 'die', word: 'Gesundheit', plural: '—', tr: 'Sağlık', category: 'Sağlık, Psikoloji & Yaşam', exampleDe: 'Gesundheit ist wichtiger als Geld.', exampleTr: 'Sağlık paradan daha önemlidir.' },
  { article: 'die', word: 'Ernährung', plural: 'die Ernährungen', tr: 'Beslenme', category: 'Sağlık, Psikoloji & Yaşam', exampleDe: 'Eine gesunde Ernährung gibt uns mehr Energie.', exampleTr: 'Sağlıklı beslenme bize daha fazla enerji verir.' },
  { article: 'die', word: 'Bewegung', plural: 'die Bewegungen', tr: 'Hareket / Egzersiz', category: 'Sağlık, Psikoloji & Yaşam', exampleDe: 'Tägliche Bewegung an der frischen Luft tut gut.', exampleTr: 'Temiz havada günlük hareket iyi gelir.' },
  { article: 'die', word: 'Untersuchung', plural: 'die Untersuchungen', tr: 'Muayene / Tetkik', category: 'Sağlık, Psikoloji & Yaşam', exampleDe: 'Die Untersuchung dauert nur zehn Minuten.', exampleTr: 'Muayene yalnızca on dakika sürer.' },
  { article: 'das', word: 'Symptom', plural: 'die Symptome', tr: 'Belirti / Semptom', category: 'Sağlık, Psikoloji & Yaşam', exampleDe: 'Welche Symptome haben Sie genau?', exampleTr: 'Tam olarak hangi belirtileriniz var?' },
  { article: 'das', word: 'Rezept', plural: 'die Rezepte', tr: 'Reçete / Yemek tarifi', category: 'Sağlık, Psikoloji & Yaşam', exampleDe: 'Mit diesem Rezept gehen Sie direkt zur Apotheke.', exampleTr: 'Bu reçeteyle doğrudan eczaneye gidin.' },
  { article: 'die', word: 'Erholung', plural: '—', tr: 'Dinlenme / İyileşme', category: 'Sağlık, Psikoloji & Yaşam', exampleDe: 'Nach dem Stress brauche ich dringend Erholung.', exampleTr: 'Stresten sonra acilen dinlenmeye ihtiyacım var.' },
  { article: 'der', word: 'Stress', plural: '—', tr: 'Stres', category: 'Sağlık, Psikoloji & Yaşam', exampleDe: 'Zu viel Stress schadet dem Schlaf.', exampleTr: 'Çok fazla stres uykuya zarar verir.' },
  { article: 'die', word: 'Gewohnheit', plural: 'die Gewohnheiten', tr: 'Alışkanlık', category: 'Sağlık, Psikoloji & Yaşam', exampleDe: 'Alte Gewohnheiten lassen sich langsam ändern.', exampleTr: 'Eski alışkanlıklar yavaş yavaş değiştirilebilir.' },
  { article: 'das', word: 'Vertrauen', plural: '—', tr: 'Güven', category: 'Sağlık, Psikoloji & Yaşam', exampleDe: 'Gegenseitiges Vertrauen ist in jeder Beziehung wichtig.', exampleTr: 'Karşılıklı güven her ilişkide önemlidir.' },
  { article: 'die', word: 'Geduld', plural: '—', tr: 'Sabır', category: 'Sağlık, Psikoloji & Yaşam', exampleDe: 'Eine Fremdsprache lernt man nur mit Geduld.', exampleTr: 'Bir yabancı dil ancak sabırla öğrenilir.' },
  { article: 'die', word: 'Zufriedenheit', plural: '—', tr: 'Memnuniyet / Tatmin', category: 'Sağlık, Psikoloji & Yaşam', exampleDe: 'Die Zufriedenheit unserer Patienten steht im Mittelpunkt.', exampleTr: 'Hastalarımızın memnuniyeti merkezde yer alır.' },
  { article: 'der', word: 'Nachbar', plural: 'die Nachbarn', tr: 'Komşu (N-Deklination)', category: 'Sağlık, Psikoloji & Yaşam', exampleDe: 'Ich spreche heute mit meinem Nachbarn.', exampleTr: 'Bugün komşumla konuşuyorum.', clue: 'Eril N-Deklination: den/dem/des Nachbarn.' },
  { article: 'die', word: 'Nachbarschaft', plural: 'die Nachbarschaften', tr: 'Komşuluk / Mahalle', category: 'Sağlık, Psikoloji & Yaşam', exampleDe: 'In unserer Nachbarschaft helfen sich alle gegenseitig.', exampleTr: 'Mahallemizde herkes birbirine yardım eder.' },
  { article: 'der', word: 'Umzug', plural: 'die Umzüge', tr: 'Taşınma', category: 'Sağlık, Psikoloji & Yaşam', exampleDe: 'Der Umzug in die neue Wohnung war anstrengend.', exampleTr: 'Yeni daireye taşınmak yorucuydu.' },
  { article: 'die', word: 'Beschwerde', plural: 'die Beschwerden', tr: 'Şikayet / Rahatsızlık', category: 'Sağlık, Psikoloji & Yaşam', exampleDe: 'Haben Sie eine offizielle Beschwerde eingereicht?', exampleTr: 'Resmi bir şikayet dilekçesi verdiniz mi?' },
  { article: 'die', word: 'Verletzung', plural: 'die Verletzungen', tr: 'Yaralanma / İhlal', category: 'Sağlık, Psikoloji & Yaşam', exampleDe: 'Nach der Verletzung musste er pausieren.', exampleTr: 'Yaralanmadan sonra ara vermek zorunda kaldı.' },
  { article: 'der', word: 'Alltag', plural: '—', tr: 'Günlük yaşam', category: 'Sağlık, Psikoloji & Yaşam', exampleDe: 'Im Alltag spreche ich immer öfter Deutsch.', exampleTr: 'Günlük yaşamda giderek daha sık Almanca konuşuyorum.' },
  { article: 'die', word: 'Freizeit', plural: '—', tr: 'Boş zaman', category: 'Sağlık, Psikoloji & Yaşam', exampleDe: 'In meiner Freizeit treibe ich Sport und lese.', exampleTr: 'Boş zamanlarımda spor yapar ve kitap okurum.' },
  { article: 'das', word: 'Gleichgewicht', plural: 'die Gleichgewichte', tr: 'Denge', category: 'Sağlık, Psikoloji & Yaşam', exampleDe: 'Beruf und Privatleben sollten im Gleichgewicht sein.', exampleTr: 'İş ve özel yaşam dengede olmalıdır.' },

  // Akademik & İletişim (20)
  { article: 'die', word: 'Meinung', plural: 'die Meinungen', tr: 'Görüş / Fikir', category: 'Akademik & İletişim', exampleDe: 'Jeder hat das Recht auf eine eigene Meinung.', exampleTr: 'Herkesin kendi fikrine sahip olma hakkı vardır.' },
  { article: 'das', word: 'Argument', plural: 'die Argumente', tr: 'Argüman / Gerekçe', category: 'Akademik & İletişim', exampleDe: 'Dieses Argument hat mich wirklich überzeugt.', exampleTr: 'Bu argüman beni gerçekten ikna etti.' },
  { article: 'die', word: 'Diskussion', plural: 'die Diskussionen', tr: 'Tartışma', category: 'Akademik & İletişim', exampleDe: 'Die Diskussion im Kurs war sehr lebendig.', exampleTr: 'Kurstaki tartışma çok canlıydı.' },
  { article: 'der', word: 'Vorschlag', plural: 'die Vorschläge', tr: 'Öneri / Teklif', category: 'Akademik & İletişim', exampleDe: 'Vielen Dank für deinen praktischen Vorschlag!', exampleTr: 'Pratik önerin için çok teşekkürler!' },
  { article: 'die', word: 'Entscheidung', plural: 'die Entscheidungen', tr: 'Karar', category: 'Akademik & İletişim', exampleDe: 'Es war keine leichte Entscheidung, auszuwandern.', exampleTr: 'Göç etmek kolay bir karar değildi.' },
  { article: 'die', word: 'Präsentation', plural: 'die Präsentationen', tr: 'Sunum', category: 'Akademik & İletişim', exampleDe: 'Für die B1-Prüfung bereite ich eine Präsentation vor.', exampleTr: 'B1 sınavı için bir sunum hazırlıyorum.' },
  { article: 'das', word: 'Thema', plural: 'die Themen', tr: 'Konu / Başlık', category: 'Akademik & İletişim', exampleDe: 'Welches Thema interessiert dich besonders?', exampleTr: 'Hangi konu seni özellikle ilgilendiriyor?' },
  { article: 'der', word: 'Vergleich', plural: 'die Vergleiche', tr: 'Karşılaştırma', category: 'Akademik & İletişim', exampleDe: 'Im Vergleich zum letzten Jahr sprechen wir viel sicherer.', exampleTr: 'Geçen yıla kıyasla çok daha özgüvenli konuşuyoruz.' },
  { article: 'der', word: 'Grund', plural: 'die Gründe', tr: 'Sebep / Neden', category: 'Akademik & İletişim', exampleDe: 'Aus diesem Grund lerne ich intensiv Deutsch.', exampleTr: 'Bu sebepten yoğun şekilde Almanca öğreniyorum.' },
  { article: 'die', word: 'Ursache', plural: 'die Ursachen', tr: 'Ana neden / Köken', category: 'Akademik & İletişim', exampleDe: 'Wir müssen die Ursache des Problems finden.', exampleTr: 'Sorunun ana nedenini bulmalıyız.' },
  { article: 'die', word: 'Folge', plural: 'die Folgen', tr: 'Sonuç / Etki', category: 'Akademik & İletişim', exampleDe: 'Das hatte leider unerwartete Folgen.', exampleTr: 'Bunun maalesef beklenmedik sonuçları oldu.' },
  { article: 'das', word: 'Beispiel', plural: 'die Beispiele', tr: 'Örnek', category: 'Akademik & İletişim', exampleDe: 'Können Sie mir ein konkretes Beispiel nennen?', exampleTr: 'Bana somut bir örnek verebilir misiniz?' },
  { article: 'die', word: 'Erklärung', plural: 'die Erklärungen', tr: 'Açıklama', category: 'Akademik & İletişim', exampleDe: 'Die Erklärung des Lehrers war sehr verständlich.', exampleTr: 'Öğretmenin açıklaması çok anlaşılırdı.' },
  { article: 'der', word: 'Unterschied', plural: 'die Unterschiede', tr: 'Fark', category: 'Akademik & İletişim', exampleDe: 'Verstehst du den Unterschied zwischen wenn und als?', exampleTr: 'Wenn ile als arasındaki farkı anlıyor musun?' },
  { article: 'die', word: 'Möglichkeit', plural: 'die Möglichkeiten', tr: 'İmkan / Olasılık', category: 'Akademik & İletişim', exampleDe: 'Es gibt mehrere Möglichkeiten, das Ziel zu erreichen.', exampleTr: 'Hedefe ulaşmanın birkaç yolu var.' },
  { article: 'die', word: 'Bedeutung', plural: 'die Bedeutungen', tr: 'Anlam / Önem', category: 'Akademik & İletişim', exampleDe: 'Dieses Wort hat je nach Kontext eine andere Bedeutung.', exampleTr: 'Bu kelimenin bağlama göre farklı bir anlamı var.' },
  { article: 'die', word: 'Empfehlung', plural: 'die Empfehlungen', tr: 'Tavsiye', category: 'Akademik & İletişim', exampleDe: 'Auf Ihre Empfehlung hin habe ich diesen Kurs gewählt.', exampleTr: 'Tavsiyeniz üzerine bu kursu seçtim.' },
  { article: 'der', word: 'Zusammenhang', plural: 'die Zusammenhänge', tr: 'Bağlam / İlişki', category: 'Akademik & İletişim', exampleDe: 'In diesem Zusammenhang ist ein Punkt besonders wichtig.', exampleTr: 'Bu bağlamda bir nokta özellikle önemlidir.' },
  { article: 'die', word: 'Prüfung', plural: 'die Prüfungen', tr: 'Sınav', category: 'Akademik & İletişim', exampleDe: 'Ich bereite mich gezielt auf die B1-Prüfung vor.', exampleTr: 'B1 sınavına planlı şekilde hazırlanıyorum.' },
  { article: 'das', word: 'Zertifikat', plural: 'die Zertifikate', tr: 'Sertifika', category: 'Akademik & İletişim', exampleDe: 'Nach bestandener Prüfung erhalten Sie ein Zertifikat.', exampleTr: 'Sınavı geçtikten sonra bir sertifika alırsınız.' },

  // İleri Fiiller, Sıfatlar & Bağlaçlar (20)
  { article: 'yok', word: 'sich bewerben', tr: 'Başvurmak (+ um / auf)', category: 'İleri Fiiller, Sıfatlar & Bağlaçlar', exampleDe: 'Ich bewerbe mich um ein Stipendium.', exampleTr: 'Bir burs için başvuruyorum.' },
  { article: 'yok', word: 'sich beschweren', tr: 'Şikayet etmek (+ über + Akk)', category: 'İleri Fiiller, Sıfatlar & Bağlaçlar', exampleDe: 'Der Gast beschwert sich über den Service.', exampleTr: 'Misafir hizmetten şikayet ediyor.' },
  { article: 'yok', word: 'sich entscheiden', tr: 'Karar vermek (+ für + Akk)', category: 'İleri Fiiller, Sıfatlar & Bağlaçlar', exampleDe: 'Wir haben uns für die zweite Option entschieden.', exampleTr: 'İkinci seçeneğe karar verdik.' },
  { article: 'yok', word: 'überzeugen', tr: 'İkna etmek', category: 'İleri Fiiller, Sıfatlar & Bağlaçlar', exampleDe: 'Seine Fakten haben alle im Raum überzeugt.', exampleTr: 'Sunduğu veriler salondaki herkesi ikna etti.' },
  { article: 'yok', word: 'unterstützen', tr: 'Desteklemek', category: 'İleri Fiiller, Sıfatlar & Bağlaçlar', exampleDe: 'Meine Familie unterstützt mich bei meinem Plan.', exampleTr: 'Ailem planımda beni destekliyor.' },
  { article: 'yok', word: 'vergleichen', tr: 'Karşılaştırmak', category: 'İleri Fiiller, Sıfatlar & Bağlaçlar', exampleDe: 'Man sollte Preise vor dem Kauf vergleichen.', exampleTr: 'Satın almadan önce fiyatları karşılaştırmak gerekir.' },
  { article: 'yok', word: 'vermeiden', tr: 'Kaçınmak / Önlemek', category: 'İleri Fiiller, Sıfatlar & Bağlaçlar', exampleDe: 'Durch gute Vorbereitung kann man Fehler vermeiden.', exampleTr: 'İyi hazırlıkla hatalar önlenebilir.' },
  { article: 'yok', word: 'erreichen', tr: 'Ulaşmak / Başarmak', category: 'İleri Fiiller, Sıfatlar & Bağlaçlar', exampleDe: 'Gemeinsam erreichen wir unser B1-Ziel schneller.', exampleTr: 'Birlikte B1 hedefimize daha hızlı ulaşırız.' },
  { article: 'yok', word: 'stattfinden', tr: 'Gerçekleşmek / Yapılmak', category: 'İleri Fiiller, Sıfatlar & Bağlaçlar', exampleDe: 'Das Treffen findet nächste Woche online statt.', exampleTr: 'Toplantı gelecek hafta çevrimiçi gerçekleşecek.' },
  { article: 'yok', word: 'abhängen (von)', tr: 'Bağlı olmak (+ Dativ)', category: 'İleri Fiiller, Sıfatlar & Bağlaçlar', exampleDe: 'Das hängt vom Wetter und von unserer Zeit ab.', exampleTr: 'Bu havaya ve zamanımıza bağlı.' },
  { article: 'yok', word: 'zuverlässig', tr: 'Güvenilir / Dakik', category: 'İleri Fiiller, Sıfatlar & Bağlaçlar', exampleDe: 'Sie ist eine sehr zuverlässige Mitarbeiterin.', exampleTr: 'O çok güvenilir bir çalışandır.' },
  { article: 'yok', word: 'selbstständig', tr: 'Bağımsız / Kendi işinin sahibi', category: 'İleri Fiiller, Sıfatlar & Bağlaçlar', exampleDe: 'Er kann Aufgaben völlig selbstständig lösen.', exampleTr: 'Görevleri tamamen bağımsız şekilde çözebilir.' },
  { article: 'yok', word: 'notwendig', tr: 'Gerekli / Zorunlu', category: 'İleri Fiiller, Sıfatlar & Bağlaçlar', exampleDe: 'Eine Anmeldung ist vorab unbedingt notwendig.', exampleTr: 'Önceden kayıt yaptırmak kesinlikle gereklidir.' },
  { article: 'yok', word: 'sinnvoll', tr: 'Anlamlı / Mantıklı', category: 'İleri Fiiller, Sıfatlar & Bağlaçlar', exampleDe: 'Es ist sinnvoll, jeden Tag zwanzig Minuten zu üben.', exampleTr: 'Her gün yirmi dakika pratik yapmak mantıklıdır.' },
  { article: 'yok', word: 'ausführlich', tr: 'Ayrıntılı / Kapsamlı', category: 'İleri Fiiller, Sıfatlar & Bağlaçlar', exampleDe: 'Vielen Dank für Ihre ausführliche Rückmeldung.', exampleTr: 'Ayrıntılı geri bildiriminiz için çok teşekkürler.' },
  { article: 'yok', word: 'allerdings', tr: 'Ancak / Ne var ki', category: 'İleri Fiiller, Sıfatlar & Bağlaçlar', exampleDe: 'Das Zimmer ist schön, allerdings etwas laut.', exampleTr: 'Oda güzel ancak biraz gürültülü.' },
  { article: 'yok', word: 'außerdem', tr: 'Ayrıca / Üstelik', category: 'İleri Fiiller, Sıfatlar & Bağlaçlar', exampleDe: 'Er spricht Deutsch und außerdem fließend Englisch.', exampleTr: 'Almanca ve ayrıca akıcı İngilizce konuşuyor.' },
  { article: 'yok', word: 'trotzdem', tr: 'Buna rağmen', category: 'İleri Fiiller, Sıfatlar & Bağlaçlar', exampleDe: 'Es regnete stark; trotzdem gingen wir spazieren.', exampleTr: 'Şiddetli yağmur yağdı; buna rağmen yürüyüşe çıktık.' },
  { article: 'yok', word: 'während', tr: 'Sırasında / İken', category: 'İleri Fiiller, Sıfatlar & Bağlaçlar', exampleDe: 'Während des Kurses machen wir viele Sprechübungen.', exampleTr: 'Kurs sırasında çok sayıda konuşma alıştırması yapıyoruz.' },
  { article: 'yok', word: 'deswegen', tr: 'Bu yüzden / Bundan dolayı', category: 'İleri Fiiller, Sıfatlar & Bağlaçlar', exampleDe: 'Ich hatte Fieber, deswegen blieb ich im Bett.', exampleTr: 'Ateşim vardı, bu yüzden yatakta kaldım.' },
];

export const B1_VOCABULARY_ITEMS: VocabB1Item[] = RAW_B1_VOCAB.map((item, idx) => ({
  id: `b1v${idx + 1}`,
  ...item,
}));

export const B1_ARTIKEL_CHALLENGES: ArtikelChallenge[] = B1_VOCABULARY_ITEMS.filter(
  (item): item is VocabB1Item & { article: 'der' | 'die' | 'das' } => item.article !== 'yok'
).map((item) => ({
  word: item.word,
  tr: item.tr,
  article: item.article,
  hint:
    item.clue ||
    `Doğru biçim: "${item.article} ${item.word}"${item.plural && item.plural !== '—' ? ` (Çoğul: ${item.plural})` : ''}.`,
}));
