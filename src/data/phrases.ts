export type PhraseCategory =
  | 'Tümü'
  | 'Tanışma & Nezaket'
  | 'Kafe & Restoran'
  | 'Alışveriş & Ödeme'
  | 'Yol, Ulaşım & Otel'
  | 'Sağlık & Acil Durum'
  | 'İş & Günlük İletişim';

export interface EverydayPhrase {
  id: string;
  category: Exclude<PhraseCategory, 'Tümü'>;
  de: string;
  pronunciation: string;
  tr: string;
  note?: string;
}

export const EVERYDAY_PHRASES: EverydayPhrase[] = [
  // Tanışma & Nezaket (8)
  {
    id: 'p1',
    category: 'Tanışma & Nezaket',
    de: 'Guten Morgen! Wie geht es Ihnen?',
    pronunciation: 'Guten morgen! Vi geyt es iinen?',
    tr: 'Günaydın! Nasılsınız?',
    note: 'Resmi hitap (tanımadığınız kişilere / iş yerinde).',
  },
  {
    id: 'p2',
    category: 'Tanışma & Nezaket',
    de: 'Danke, mir geht es gut. Und dir?',
    pronunciation: 'Danke, mir geyt es gut. Unt dir?',
    tr: 'Teşekkürler, iyiyim. Ya sen?',
    note: 'Arkadaşlara / samimi ortamlarda kullanılır.',
  },
  {
    id: 'p3',
    category: 'Tanışma & Nezaket',
    de: 'Entschuldigung, sprechen Sie Englisch oder Türkisch?',
    pronunciation: 'Entşuldigung, şprehın zi Engliş oder Türkiş?',
    tr: 'Affedersiniz, İngilizce veya Türkçe konuşuyor musunuz?',
  },
  {
    id: 'p4',
    category: 'Tanışma & Nezaket',
    de: 'Ich spreche nur ein bisschen Deutsch.',
    pronunciation: 'İş şprehe nur ayn bishın Doyç.',
    tr: 'Sadece biraz Almanca konuşuyorum.',
  },
  {
    id: 'p5',
    category: 'Tanışma & Nezaket',
    de: 'Können Sie das bitte langsamer wiederholen?',
    pronunciation: 'Können zi das bite langzamer viderholın?',
    tr: 'Bunu lütfen daha yavaş tekrar edebilir misiniz?',
  },
  {
    id: 'p6',
    category: 'Tanışma & Nezaket',
    de: 'Kein Problem, gern geschehen!',
    pronunciation: 'Kayn problem, gern geşe-en!',
    tr: 'Sorun değil, rica ederim!',
  },
  {
    id: 'p7',
    category: 'Tanışma & Nezaket',
    de: 'Es tut mir sehr leid.',
    pronunciation: 'Es tut mir zer layt.',
    tr: 'Çok üzgünüm / Kusura bakmayın.',
  },
  {
    id: 'p8',
    category: 'Tanışma & Nezaket',
    de: 'Schönen Tag noch! Bis morgen!',
    pronunciation: 'Şönen tag noh! Bis morgen!',
    tr: 'İyi günler dilerim! Yarın görüşmek üzere!',
  },

  // Kafe & Restoran (8)
  {
    id: 'p9',
    category: 'Kafe & Restoran',
    de: 'Einen Tisch für zwei Personen, bitte.',
    pronunciation: 'Aynen tiş für tsvay perzonen, bite.',
    tr: 'İki kişilik bir masa, lütfen.',
  },
  {
    id: 'p10',
    category: 'Kafe & Restoran',
    de: 'Kann ich bitte die Speisekarte haben?',
    pronunciation: 'Kan iş bite di şpayzekarte habın?',
    tr: 'Menüyü alabilir miyim lütfen?',
  },
  {
    id: 'p11',
    category: 'Kafe & Restoran',
    de: 'Ich hätte gern einen Kaffee mit Milch.',
    pronunciation: 'İş hette gern aynen kafe mit milh.',
    tr: 'Sütlü bir kahve rica ediyorum.',
  },
  {
    id: 'p12',
    category: 'Kafe & Restoran',
    de: 'Ein Glas stilles Wasser, bitte.',
    pronunciation: 'Ayn glas ştiles vaser, bite.',
    tr: 'Bir bardak gazsız su, lütfen.',
    note: 'Almanya’da sadece "Wasser" derseniz çoğu zaman gazlı (mit Kohlensäure) getirilir!',
  },
  {
    id: 'p13',
    category: 'Kafe & Restoran',
    de: 'Zum Hieressen oder zum Mitnehmen?',
    pronunciation: 'Tsum hir-esen oder tsum mitnemın?',
    tr: 'Burada mı yiyeceksiniz yoksa paket mi?',
    note: 'Fırın ve fast-food kasiyerlerinin en sık sorduğu sorudur.',
  },
  {
    id: 'p14',
    category: 'Kafe & Restoran',
    de: 'Guten Appetit!',
    pronunciation: 'Guten apetit!',
    tr: 'Afiyet olsun!',
  },
  {
    id: 'p15',
    category: 'Kafe & Restoran',
    de: 'Die Rechnung, bitte! Wir möchten zahlen.',
    pronunciation: 'Di rehnung, bite! Vir möhten tsalen.',
    tr: 'Hesap, lütfen! Ödemek istiyoruz.',
  },
  {
    id: 'p16',
    category: 'Kafe & Restoran',
    de: 'Stimmt so, danke!',
    pronunciation: 'Ştimt zo, danke!',
    tr: 'Üstü kalsın, teşekkürler!',
  },

  // Alışveriş & Ödeme (8)
  {
    id: 'p17',
    category: 'Alışveriş & Ödeme',
    de: 'Was kostet das zusammen?',
    pronunciation: 'Vas kostet das tsuzamen?',
    tr: 'Bunların hepsi toplam ne kadar?',
  },
  {
    id: 'p18',
    category: 'Alışveriş & Ödeme',
    de: 'Das ist mir leider zu teuer.',
    pronunciation: 'Das ist mir layder tsu toyer.',
    tr: 'Bu benim için maalesef çok pahalı.',
  },
  {
    id: 'p19',
    category: 'Alışveriş & Ödeme',
    de: 'Haben Sie das auch eine Nummer größer?',
    pronunciation: 'Habın zi das auh ayne numer gröser?',
    tr: 'Bunun bir beden büyüğü de var mı?',
  },
  {
    id: 'p20',
    category: 'Alışveriş & Ödeme',
    de: 'Wo ist hier die Umkleidekabine?',
    pronunciation: 'Vo ist hir di umklaydekabine?',
    tr: 'Burada deneme kabini nerede?',
  },
  {
    id: 'p21',
    category: 'Alışveriş & Ödeme',
    de: 'Kann ich mit Karte bezahlen?',
    pronunciation: 'Kan iş mit karte betsalen?',
    tr: 'Kartla ödeyebilir miyim?',
  },
  {
    id: 'p22',
    category: 'Alışveriş & Ödeme',
    de: 'Nein danke, ich habe meine eigene Tasche.',
    pronunciation: 'Nayn danke, iş habe mayne aygene taşe.',
    tr: 'Hayır teşekkürler, kendi çantam var.',
  },
  {
    id: 'p23',
    category: 'Alışveriş & Ödeme',
    de: 'Brauchen Sie den Kassenbon?',
    pronunciation: 'Brauhın zi den kasenbon?',
    tr: 'Fişe ihtiyacınız var mı?',
  },
  {
    id: 'p24',
    category: 'Alışveriş & Ödeme',
    de: 'Ich schaue mich nur um, danke.',
    pronunciation: 'İş şaue mih nur um, danke.',
    tr: 'Sadece bakıyorum, teşekkürler.',
  },

  // Yol, Ulaşım & Otel (8)
  {
    id: 'p25',
    category: 'Yol, Ulaşım & Otel',
    de: 'Entschuldigung, wie komme ich zum Bahnhof?',
    pronunciation: 'Entşuldigung, vi kome iş tsum banhof?',
    tr: 'Affedersiniz, tren garına nasıl gidebilirim?',
  },
  {
    id: 'p26',
    category: 'Yol, Ulaşım & Otel',
    de: 'Gehen Sie immer geradeaus, dann rechts.',
    pronunciation: 'Geyın zi imer geradeaus, dan rehts.',
    tr: 'Sürekli düz gidin, sonra sağa dönün.',
  },
  {
    id: 'p27',
    category: 'Yol, Ulaşım & Otel',
    de: 'Ist es weit bis zum Zentrum?',
    pronunciation: 'İst es vayt bis tsum tsentrum?',
    tr: 'Merkeze kadar uzak mı?',
  },
  {
    id: 'p28',
    category: 'Yol, Ulaşım & Otel',
    de: 'Wann fährt der nächste Bus ab?',
    pronunciation: 'Van fert der nehste bus ap?',
    tr: 'Bir sonraki otobüs ne zaman kalkıyor?',
  },
  {
    id: 'p29',
    category: 'Yol, Ulaşım & Otel',
    de: 'Von welchem Gleis fährt der Zug nach Berlin?',
    pronunciation: 'Fon velhem glays fert der tsug nah Berlin?',
    tr: 'Berlin treni hangi perondan kalkıyor?',
  },
  {
    id: 'p30',
    category: 'Yol, Ulaşım & Otel',
    de: 'Muss ich hier umsteigen?',
    pronunciation: 'Mus iş hir umştaygen?',
    tr: 'Burada aktarma yapmam gerekiyor mu?',
  },
  {
    id: 'p31',
    category: 'Yol, Ulaşım & Otel',
    de: 'Ich habe ein Zimmer auf den Namen Yılmaz reserviert.',
    pronunciation: 'İş habe ayn tsimer auf den namen Yılmaz rezervirt.',
    tr: 'Yılmaz adına bir oda ayırttım.',
  },
  {
    id: 'p32',
    category: 'Yol, Ulaşım & Otel',
    de: 'Wie ist das WLAN-Passwort, bitte?',
    pronunciation: 'Vi ist das velan-pasvort, bite?',
    tr: 'Wi-Fi şifresi nedir acaba?',
  },

  // Sağlık & Acil Durum (8)
  {
    id: 'p33',
    category: 'Sağlık & Acil Durum',
    de: 'Mir ist heute nicht gut.',
    pronunciation: 'Mir ist hoyte niht gut.',
    tr: 'Bugün kendimi iyi hissetmiyorum.',
  },
  {
    id: 'p34',
    category: 'Sağlık & Acil Durum',
    de: 'Ich habe starke Kopfschmerzen.',
    pronunciation: 'İş habe ştarke kopfşmertsen.',
    tr: 'Şiddetli baş ağrım var.',
  },
  {
    id: 'p35',
    category: 'Sağlık & Acil Durum',
    de: 'Ich brauche dringend einen Arzt.',
    pronunciation: 'İş brauhe dringent aynen artst.',
    tr: 'Acilen bir doktora ihtiyacım var.',
  },
  {
    id: 'p36',
    category: 'Sağlık & Acil Durum',
    de: 'Wo ist die nächste Apotheke?',
    pronunciation: 'Vo ist di nehste apoteke?',
    tr: 'En yakın eczane nerede?',
  },
  {
    id: 'p37',
    category: 'Sağlık & Acil Durum',
    de: 'Haben Sie etwas gegen Fieber?',
    pronunciation: 'Habın zi etvas geygen fiber?',
    tr: 'Ateş için bir ilacınız var mı?',
  },
  {
    id: 'p38',
    category: 'Sağlık & Acil Durum',
    de: 'Gute Besserung!',
    pronunciation: 'Gute beserung!',
    tr: 'Geçmiş olsun!',
  },
  {
    id: 'p39',
    category: 'Sağlık & Acil Durum',
    de: 'Hilfe! Rufen Sie bitte einen Krankenwagen!',
    pronunciation: 'Hilfe! Rufen zi bite aynen krankenvagen!',
    tr: 'İmdat! Lütfen bir ambulans çağırın!',
  },
  {
    id: 'p40',
    category: 'Sağlık & Acil Durum',
    de: 'Ich habe meinen Pass verloren.',
    pronunciation: 'İş habe maynen pas ferloren.',
    tr: 'Pasaportumu kaybettim.',
  },

  // İş & Günlük İletişim (8)
  {
    id: 'p41',
    category: 'İş & Günlük İletişim',
    de: 'Ich möchte einen Termin vereinbaren.',
    pronunciation: 'İş möhte aynen termin fer-aynbaren.',
    tr: 'Bir randevu almak istiyorum.',
  },
  {
    id: 'p42',
    category: 'İş & Günlük İletişim',
    de: 'Passt es Ihnen am Freitag um zehn Uhr?',
    pronunciation: 'Past es iinen am fraytag um tsen ur?',
    tr: 'Cuma günü saat on size uygun mu?',
  },
  {
    id: 'p43',
    category: 'İş & Günlük İletişim',
    de: 'Ich bin gleich zurück.',
    pronunciation: 'İş bin glayh tsurük.',
    tr: 'Hemen döneceğim.',
  },
  {
    id: 'p44',
    category: 'İş & Günlük İletişim',
    de: 'Können Sie mir bitte kurz helfen?',
    pronunciation: 'Können zi mir bite kurts helfen?',
    tr: 'Bana kısaca yardım edebilir misiniz lütfen?',
  },
  {
    id: 'p45',
    category: 'İş & Günlük İletişim',
    de: 'Wie schreibt man das Wort?',
    pronunciation: 'Vi şraybt man das vort?',
    tr: 'Bu kelime nasıl yazılır?',
  },
  {
    id: 'p46',
    category: 'İş & Günlük İletişim',
    de: 'Was bedeutet das auf Türkisch?',
    pronunciation: 'Vas bedoytet das auf Türkiş?',
    tr: 'Bu Türkçe’de ne anlama geliyor?',
  },
  {
    id: 'p47',
    category: 'İş & Günlük İletişim',
    de: 'Tut mir leid, ich habe mich verspätet.',
    pronunciation: 'Tut mir layt, iş habe mih ferşpetet.',
    tr: 'Özür dilerim, geciktim.',
  },
  {
    id: 'p48',
    category: 'İş & Günlük İletişim',
    de: 'Viel Erfolg und alles Gute!',
    pronunciation: 'Fil erfolk unt ales gute!',
    tr: 'Başarılar ve her şey gönlünce olsun!',
  },
];
