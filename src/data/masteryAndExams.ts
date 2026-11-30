export interface GoldenTipItem {
  id: string;
  level: 'A1' | 'A2' | 'B1';
  category: 'Artikel Kuralı' | 'Cümle Dizilimi' | 'Hal & Edat' | 'Türkler İçin Tuzak';
  title: string;
  ruleTr: string;
  formula: string;
  examples: { de: string; tr: string }[];
  trapNote: string;
}

export const GOLDEN_TIPS: GoldenTipItem[] = [
  {
    id: 'gt1',
    level: 'A1',
    category: 'Artikel Kuralı',
    title: '%100 "die" Yapan Sihirli Son Ekler',
    ruleTr: 'Almancada kelimelerin artikellerini tek tek ezberlemek yerine son ekine bakın. -ung, -heit, -keit, -schaft, -tion, -tät, -ik ile biten tüm isimler istisnasız "die" alır.',
    formula: '-ung / -heit / -keit / -schaft / -tion / -tät  →  DIE',
    examples: [
      { de: 'die Wohnung / die Zeitung / die Erklärung', tr: 'daire / gazete / açıklama' },
      { de: 'die Gesundheit / die Möglichkeit / die Freundschaft', tr: 'sağlık / imkan / arkadaşlık' },
      { de: 'die Information / die Universität / die Musik', tr: 'bilgi / üniversite / müzik' },
    ],
    trapNote: 'Türkçede artikel olmadığı için en çok "das Wohnung" hatası yapılır; son ek -ung ise düşünmeden "die" seçin!',
  },
  {
    id: 'gt2',
    level: 'A1',
    category: 'Artikel Kuralı',
    title: '%100 "das" ve "der" Kestirme Kuralları',
    ruleTr: '-chen, -lein küçültme ekleri (Mädchen dahil!), -ment, -um, mastardan isimleşenler (das Essen) ve Ge- ile başlayan çoğu topluluk ismi "das"; gün/ay/mevsim/yönler ile -er, -ling, -ismus ekleri ise "der" alır.',
    formula: '-chen / -lein / -ment / -um → DAS   |   Günler / Aylar / -ling / -ismus → DER',
    examples: [
      { de: 'das Mädchen, das Dokument, das Zentrum, das Lernen', tr: 'kız çocuğu, belge, merkez, öğrenme' },
      { de: 'der Montag, der Juli, der Sommer, der Frühling, der Tourismus', tr: 'Pazartesi, Temmuz, yaz, ilkbahar, turizm' },
    ],
    trapNote: 'Kelime bileşik isimse (ör. die Haustür = das Haus + die Tür), artikeli her zaman EN SONDAKİ kelime belirler!',
  },
  {
    id: 'gt3',
    level: 'A1',
    category: 'Cümle Dizilimi',
    title: 'V2 Altın Kuralı (Çekimli Fiil 2. Pozisyon)',
    ruleTr: 'Türkçede fiil cümlenin sonundadır. Almanca düz cümlede ise zaman veya yer başa gelse bile ÇEKİMLİ FİİL asla 2. sırayı terk etmez; özne 3. sıraya geçer (Inversion).',
    formula: '[Özne veya Zaman/Yer] + [ÇEKİMLİ FİİL] + [Diğer Öğeler] + [Varsa Mastar/P.II]',
    examples: [
      { de: 'Heute gehe ich ins Kino. (Yanlış: Heute ich gehe...)', tr: 'Bugün sinemaya gidiyorum.' },
      { de: 'Am Montag muss ich früh aufstehen.', tr: 'Pazartesi erken kalkmak zorundayım.' },
    ],
    trapNote: 'Türk öğrencilerin %70’i zaman zarfından sonra özneyi getirip fiili 3. sıraya atar. "Zaman + Fiil + Özne" ritmini alışkanlık haline getirin.',
  },
  {
    id: 'gt4',
    level: 'A2',
    category: 'Cümle Dizilimi',
    title: 'Bağlaç Pusulası: ADUSO (0. Sıra) vs. Yan Cümle (Fiil Sonda)',
    ruleTr: 'aber, denn, und, sondern, oder (ADUSO) kelime dizilimini BOZMAZ. Ancak weil, dass, obwohl, wenn, als, ob, damit, bevor, nachdem bağlaçları çekimli fiili EN SONA fırlatır!',
    formula: 'ADUSO → Fiil 2. sırada  |  weil / dass / obwohl / wenn → Çekimli fiil EN SONDA',
    examples: [
      { de: 'Ich lerne Deutsch, denn ich möchte in Wien studieren.', tr: 'Almanca öğreniyorum çünkü Viyana’da okumak istiyorum.' },
      { de: 'Ich lerne Deutsch, weil ich in Wien studieren möchte.', tr: 'Viyana’da okumak istediğim için Almanca öğreniyorum.' },
    ],
    trapNote: 'Yan cümle başa gelirse virgülden sonraki ana cümle hemen FİİLLE başlar: "Weil ich müde bin, bleibe ich hier."',
  },
  {
    id: 'gt5',
    level: 'A2',
    category: 'Hal & Edat',
    title: 'Akkusativ vs. Dativ: Tek Değişen "DER" tuzağı',
    ruleTr: 'Akkusativ (-i hali) yalnızca eril "der → den / einen" dönüşümü yapar; die ve das değişmez! Dativ (-e/-de hali) ise tüm artikelleri değiştirir: der/das → dem, die → der, çoğul → den (+n).',
    formula: 'Mit / Nach / Aus / Zu / Von / Bei → DAİMA DATIV  |  Für / Ohne / Gegen / Durch → DAİMA AKKUSATIV',
    examples: [
      { de: 'Ich sehe den Mann, die Frau und das Kind.', tr: 'Adamı, kadını ve çocuğu görüyorum.' },
      { de: 'Ich fahre mit dem Bus zu meiner Ärztin.', tr: 'Otobüsle doktoruma gidiyorum.' },
    ],
    trapNote: 'Çift yönlü edatlarda (in, an, auf, unter...) soru "Wo?" (nerede-sabit) ise Dativ, "Wohin?" (nereye-hareket) ise Akkusativ kullanın.',
  },
  {
    id: 'gt6',
    level: 'A2',
    category: 'Türkler İçin Tuzak',
    title: 'Perfekt’te "haben" mı "sein" mı? + "ge-" Almayan Fiiller',
    ruleTr: 'Yer değişikliği (gehen, fahren, fliegen, ankommen), durum değişikliği (aufwachen, einschlafen, sterben) ve "sein / bleiben / passieren" fiilleri SEIN alır. -ieren ve be-/er-/ver-/ent- ön ekli fiiller asla "ge-" almaz!',
    formula: 'Hareket/Değişim = SEIN  |  -ieren & be-/ver-/er-/ent- = "ge-" YOK!',
    examples: [
      { de: 'Ich bin um 7 Uhr aufgewacht und zur Arbeit gefahren.', tr: 'Saat 7’de uyandım ve işe gittim.' },
      { de: 'Ich habe die Rechnung schon bezahlt und telefoniert.', tr: 'Faturayı zaten ödedim ve telefon ettim.' },
    ],
    trapNote: 'Türkler sıkça "Ich habe gegangen" veya "gebezahlt" hatası yapar; hareket varsa "bin", ayrılmaz ön ek varsa "ge-" yok!',
  },
  {
    id: 'gt7',
    level: 'B1',
    category: 'Cümle Dizilimi',
    title: 'Te-Ka-Mo-Lo (Zarf Sıralaması) & N-Deklination',
    ruleTr: 'Cümle içindeki zarflar Zaman (Temporal) → Neden (Kausal) → Nasıl (Modal) → Yer (Lokal) sırasını izler. Eril canlı/unvan isimleri (der Kunde, der Kollege, der Herr, der Nachbar) Akk/Dat/Gen’de "-n/-en" alır.',
    formula: 'Te (ne zaman) → Ka (neden) → Mo (nasıl) → Lo (nereye/nerede)',
    examples: [
      { de: 'Ich fahre heute wegen des Termins mit der Bahn nach Köln.', tr: 'Bugün randevu nedeniyle trenle Köln’e gidiyorum.' },
      { de: 'Ich berate den neuen Kunden und spreche mit meinem Kollegen.', tr: 'Yeni müşteriye danışmanlık veriyor ve iş arkadaşımla konuşuyorum.' },
    ],
    trapNote: 'N-Deklination asla dişil (die) veya nötr (das) kelimelere uygulanmaz; yalnızca belirli eril isimler içindir!',
  },
  {
    id: 'gt8',
    level: 'B1',
    category: 'Türkler İçin Tuzak',
    title: 'Türkçe "ki / -dığı" Tuzağı: "dass" değil "Relativsatz"',
    ruleTr: 'Türkçede "Gördüğüm adam" ile "Geldiğini biliyorum" benzer görünür. Bir İSMİ niteliyorsanız İlgi Zamiri (der/die/das/den/dem), bir FİİLİ nesne olarak tamamlıyorsanız "dass" kullanın!',
    formula: 'İsim + virgül + der/die/das/den/dem  |  Fiil + virgül + dass',
    examples: [
      { de: 'Der Film, den ich gestern gesehen habe, war spannend.', tr: 'Dün izlediğim film heyecanlıydı.' },
      { de: 'Ich weiß, dass der Film spannend war.', tr: 'Filmin heyecanlı olduğunu biliyorum.' },
    ],
    trapNote: '"Der Film, dass ich gesehen habe" B1 sınavında en sık kırılan hatadır; isimden sonra her zaman der/die/das ilgi zamiri gelir!',
  },
];

export interface RedemittelGroup {
  id: string;
  level: 'A1' | 'A2' | 'B1';
  section: 'Schreiben' | 'Sprechen' | 'Lesen & Hören Taktikleri';
  title: string;
  tacticTr: string;
  phrases: { de: string; tr: string; when: string }[];
}

export const REDEMITTEL_VAULT: RedemittelGroup[] = [
  {
    id: 'rm-a1-1',
    level: 'A1',
    section: 'Schreiben',
    title: 'Goethe A1 Mektup & Form Altın Kalıpları',
    tacticTr: 'A1 Schreiben yalnızca ~30 kelime ister. 3 maddenin her biri için 1 kısa, doğru cümle yazmak uzun ama hatalı cümleden tam puan getirir.',
    phrases: [
      { de: 'Liebe Anna, / Lieber Paul,', tr: 'Sevgili Anna, / Sevgili Paul,', when: 'Arkadaşa açılış' },
      { de: 'Sehr geehrte Damen und Herren,', tr: 'Sayın Yetkililer,', when: 'Resmi kuruma/otele açılış' },
      { de: 'Ich möchte gern ... besuchen / buchen.', tr: '... ziyaret etmek / ayırtmak istiyorum.', when: 'Amaç bildirme' },
      { de: 'Können Sie mir bitte helfen / antworten?', tr: 'Bana yardımcı olabilir / cevap verebilir misiniz?', when: 'Kibar soru' },
      { de: 'Viele Grüße / Mit freundlichen Grüßen', tr: 'Selamlar / Saygılarımla', when: 'Samimi / Resmi kapanış' },
    ],
  },
  {
    id: 'rm-a1-2',
    level: 'A1',
    section: 'Sprechen',
    title: 'Goethe A1 Sprechen (Tanıtma, Kart & Rica)',
    tacticTr: 'Teil 1’de ad, yaş, ülke, ikamet, dil, meslek ve hobiyi akıcı söyleyin; telefon/soyad kodlama (Buchstabieren) sorusuna hazırlıklı olun.',
    phrases: [
      { de: 'Ich heiße ... und komme aus der Türkei.', tr: 'Adım ... ve Türkiye’den geliyorum.', when: 'Tanıtma' },
      { de: 'Was kostet das? / Wann öffnet ...?', tr: 'Fiyatı ne? / ... ne zaman açılır?', when: 'Teil 2 Soru sorma' },
      { de: 'Könnten Sie mir bitte das Salz geben?', tr: 'Bana tuzu uzatabilir misiniz lütfen?', when: 'Teil 3 Kibar rica' },
      { de: 'Wie bitte? Können Sie das wiederholen?', tr: 'Efendim? Tekrar edebilir misiniz?', when: 'Anlamayınca kurtarıcı' },
    ],
  },
  {
    id: 'rm-a2-1',
    level: 'A2',
    section: 'Schreiben',
    title: 'Goethe A2 SMS & Resmi E-Posta Kalıpları',
    tacticTr: 'Teil 1 (arkadaşa SMS, 20-30 kelime) kısa ve sıcak; Teil 2 (yarı-resmi/resmi e-posta, 30-40 kelime) kibar "Sie" dilinde ve en az 1 weil/deshalb bağlacıyla olmalı.',
    phrases: [
      { de: 'Es tut mir leid, aber ich kann am Samstag nicht kommen, weil...', tr: 'Üzgünüm ama Cumartesi gelemiyorum çünkü...', when: 'Mazeret bildirimi' },
      { de: 'Hättest du nächste Woche am Sonntag Zeit?', tr: 'Gelecek hafta Pazar günü vaktin olur mu?', when: 'Yeni tarih önerisi' },
      { de: 'Vielen Dank für Ihre Einladung!', tr: 'Davetiniz için çok teşekkürler!', when: 'Resmi teşekkür' },
      { de: 'Könnte ich den Termin auf Freitag verschieben?', tr: 'Randevuyu Cuma gününe erteleyebilir miyim?', when: 'Kibar talep' },
    ],
  },
  {
    id: 'rm-a2-2',
    level: 'A2',
    section: 'Sprechen',
    title: 'Goethe A2 Ortak Planlama (Teil 3) & Anlatım',
    tacticTr: 'Teil 3’te "Ja / Nein" ile kesip atmayın; karşınızdakinin fikrini onaylayıp alternatif gün, saat veya ulaşım önererek sohbeti uzatın.',
    phrases: [
      { de: 'Ich schlage vor, dass wir zusammen ins Kino gehen.', tr: 'Birlikte sinemaya gitmemizi öneriyorum.', when: 'Öneri sunma' },
      { de: 'Das passt mir leider nicht, weil ich arbeiten muss.', tr: 'Bu bana maalesef uymuyor çünkü çalışmam gerekiyor.', when: 'Kibar ret' },
      { de: 'Wollen wir uns um 15 Uhr vor dem Bahnhof treffen?', tr: 'Saat 15’te istasyonun önünde buluşalım mı?', when: 'Yer/saat önerisi' },
      { de: 'Abgemacht! Bis Samstag dann!', tr: 'Anlaştık! O halde Cumartesi görüşürüz!', when: 'Kapanış' },
    ],
  },
  {
    id: 'rm-b1-1',
    level: 'B1',
    section: 'Schreiben',
    title: 'Goethe B1 Forum, Arkadaş & Resmi Özür Kalıpları',
    tacticTr: 'Aufgabe 1 (~80 kelime), Aufgabe 2 forum (~80 kelime), Aufgabe 3 resmi özür (~40 kelime). Paragraf geçişlerinde "Außerdem, Allerdings, Deshalb, Einerseits... andererseits" mutlaka puan artırır.',
    phrases: [
      { de: 'Ich habe deinen/den Beitrag mit großem Interesse gelesen.', tr: 'Yazını/paylaşımı büyük bir ilgiyle okudum.', when: 'Forum açılışı' },
      { de: 'Meiner Meinung nach überwiegen die Vorteile, weil...', tr: 'Bana göre avantajlar ağır basıyor çünkü...', when: 'Görüş savunma' },
      { de: 'Einerseits spart man Zeit, andererseits fehlt der persönliche Kontakt.', tr: 'Bir yandan zaman kazanılıyor, öte yandan kişisel temas eksik kalıyor.', when: 'İki yönlü analiz' },
      { de: 'Ich bitte Sie vielmals um Entschuldigung für die Umstände.', tr: 'Yarattığım aksaklık için sizden çok özür dilerim.', when: 'Aufgabe 3 resmi özür' },
    ],
  },
  {
    id: 'rm-b1-2',
    level: 'B1',
    section: 'Sprechen',
    title: 'Goethe B1 Sunum (Teil 2) & Ortak Planlama İleri Kalıplar',
    tacticTr: 'Sunumunuzu daima 5 blokta kurun: 1) Konuyu tanıt 2) Kişisel deneyim 3) Kendi ülken 4) Artı & Eksi 5) Sonuç & Teşekkür + dinleyici sorularını yanıtla.',
    phrases: [
      { de: 'In meiner Präsentation geht es heute um das Thema...', tr: 'Bugünkü sunumum ... konusuyla ilgilidir.', when: 'Sunum girişi' },
      { de: 'Aus eigener Erfahrung weiß ich, dass...', tr: 'Kendi deneyimimden biliyorum ki...', when: 'Kişisel örnek' },
      { de: 'In meinem Heimatland ist es üblich, dass...', tr: 'Ülkemde ... olması yaygındır.', when: 'Ülke kıyaslaması' },
      { de: 'Darauf können wir uns gerne einigen.', tr: 'Bu konuda memnuniyetle uzlaşabiliriz.', when: 'Planlama uzlaşısı' },
      { de: 'Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?', tr: 'Dikkatiniz için çok teşekkürler! Sorularınız var mı?', when: 'Sunum bitişi' },
    ],
  },
  {
    id: 'rm-tactic-all',
    level: 'B1',
    section: 'Lesen & Hören Taktikleri',
    title: 'A1–B1 Lesen & Hören Sınav Çözme Taktikleri',
    tacticTr: 'Metni veya ses kaydını dinlemeden önce MUTLAKA sorudaki anahtar kelimeleri ve "nicht / kein / nur / erst / statt" gibi anlam çeviren tuzak kelimeleri işaretleyin.',
    phrases: [
      { de: 'Synonyme erkennen (Eş anlamlıları yakala)', tr: 'Metinde "günstig" geçerken şıkta "nicht teuer" yazar!', when: 'Lesen Taktik 1' },
      { de: 'Zuerst ... dann / erst ab (Zaman tuzakları)', tr: 'Hören’de ilk söylenen saat genelde iptal edilir, düzeltilen son saate odaklanın.', when: 'Hören Taktik 1' },
      { de: 'Negation & Einschränkung (nur / außer)', tr: '"außer sonntags" (Pazar günleri hariç) şıkları doğrudan tersine çevirir.', when: 'Lesen & Hören Taktik 2' },
    ],
  },
];

export interface LifeGuideItem {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'building' | 'stethoscope' | 'home' | 'briefcase';
  checklist: string[];
  formGlossary: { de: string; tr: string }[];
  keyPhrases: { de: string; tr: string }[];
}

export const LIFE_GUIDES: LifeGuideItem[] = [
  {
    id: 'lg-amt',
    title: 'Resmi Evrak & Belediye (Anmeldung / Behörden)',
    subtitle: 'Almanya/Avrupa’da ilk 14 günde ikamet kaydı, vergi numarası ve oturum randevusu.',
    iconName: 'building',
    checklist: [
      'Bürgeramt veya Einwohnermeldeamt’tan çevrimiçi randevu (Termin) alın.',
      'Pasaport (Reisepass), kira sözleşmesi ve imzalı Wohnungsgeberbestätigung hazırlayın.',
      'İşlem sonunda verilen Meldebescheinigung belgesini kaybetmeyin (banka ve hat için şarttır).',
      'Kayıttan yaklaşık 2–3 hafta sonra postayla gelen Steuer-ID (vergi numarası) mektubunu saklayın.',
    ],
    formGlossary: [
      { de: 'der Familienname / der Vorname', tr: 'Soyadı / Adı' },
      { de: 'das Geburtsdatum / der Geburtsort', tr: 'Doğum tarihi / Doğum yeri' },
      { de: 'der Familienstand (ledig / verheiratet)', tr: 'Medeni hal (bekar / evli)' },
      { de: 'die Staatsangehörigkeit', tr: 'Vatandaşlık / Uyruk' },
      { de: 'der Einzug / das Einzugsdatum', tr: 'Taşınma / Eve giriş tarihi' },
    ],
    keyPhrases: [
      { de: 'Ich möchte meinen Wohnsitz anmelden.', tr: 'İkametgahımı kaydettirmek istiyorum.' },
      { de: 'Könnten Sie mir bitte eine Meldebescheinigung ausstellen?', tr: 'Bana ikametgah belgesi düzenleyebilir misiniz?' },
    ],
  },
  {
    id: 'lg-arzt',
    title: 'Doktor, Eczane & Sağlık Sigortası (Arzt & Krankenkasse)',
    subtitle: 'Aile hekimi (Hausarzt) randevusu, e-reçete ve iş göremezlik raporu (AU).',
    iconName: 'stethoscope',
    checklist: [
      'Muayeneye giderken mutlaka elektronische Gesundheitskarte (sağlık sigortası kartı) götürün.',
      'Uzman doktora (Facharzt) gitmeden önce çoğu zaman aile hekiminden Überweisung (sevk) gerekir.',
      'Çalışıyorsanız işe gidemeyeceğiniz ilk gün işverene bildirin ve eAU (elektronik rapor) isteyin.',
      'Eczanede (Apotheke) reçeteli ilaçlarda yalnızca küçük bir Zuzahlung (katkı payı) ödenir.',
    ],
    formGlossary: [
      { de: 'die Versichertennummer', tr: 'Sigortalı numarası' },
      { de: 'die Überweisung', tr: 'Uzman doktora sevk kağıdı' },
      { de: 'das Rezept (kassenpflichtig / privat)', tr: 'Reçete (sigortalı / özel)' },
      { de: 'die Arbeitsunfähigkeitsbescheinigung (AU)', tr: 'Hastalık / iş göremezlik raporu' },
      { de: 'die Vorerkrankungen / Allergien', tr: 'Önceki hastalıklar / Alerjiler' },
    ],
    keyPhrases: [
      { de: 'Ich brauche dringend einen Termin, weil ich Fieber habe.', tr: 'Ateşim olduğu için acil randevuya ihtiyacım var.' },
      { de: 'Wie oft am Tag muss ich diese Tabletten einnehmen?', tr: 'Bu tabletleri günde kaç kez almalıyım?' },
    ],
  },
  {
    id: 'lg-wohnung',
    title: 'Ev Arama & Kira Sözleşmesi (Wohnungssuche & Miete)',
    subtitle: 'SCHUFA belgesi, ev gezme (Besichtigung), depozito ve yan giderler.',
    iconName: 'home',
    checklist: [
      'Ev başvurusu dosyanızda (Bewerbermappe) maaş bordrosu (Gehaltsnachweis), kimlik ve SCHUFA bulundurun.',
      'İlanda "Kaltmiete" (çıplak kira) yanında mutlaka "Nebenkosten" (aidat/su/ısıtma) toplamına bakın.',
      'Depozito (Kaution) yasal olarak en fazla 3 aylık Kaltmiete olabilir ve 3 taksitte ödenebilir.',
      'Anahtarı alırken her odadaki mevcut çizik/kusurları Übergabeprotokoll (teslim tutanağı) içine yazdırın.',
    ],
    formGlossary: [
      { de: 'Kaltmiete vs. Warmmiete', tr: 'Çıplak kira vs. Isınma/gider dahil kira' },
      { de: 'die Kaution', tr: 'Kira depozitosu' },
      { de: 'die Kündigungsfrist (meist 3 Monate)', tr: 'Tahliye bildirim süresi (genelde 3 ay)' },
      { de: 'das Übergabeprotokoll', tr: 'Ev teslim tutanağı' },
      { de: 'die Nebenkostenabrechnung', tr: 'Yıllık yan gider / aidat mahsuplaşması' },
    ],
    keyPhrases: [
      { de: 'Sind die Heizkosten bereits in der Warmmiete enthalten?', tr: 'Isınma giderleri toplam kiraya dahil mi?' },
      { de: 'Ab wann wäre die Wohnung bezugsfrei?', tr: 'Daire ne zamandan itibaren taşınmaya müsait?' },
    ],
  },
  {
    id: 'lg-job',
    title: 'İş Başvurusu & Mülakat (Bewerbung & Beruf)',
    subtitle: 'Alman usulü CV (Lebenslauf), ön yazı, iş sözleşmesi ve çalışma hakları.',
    iconName: 'briefcase',
    checklist: [
      'Başvuruyu tek bir temiz PDF dosyasında (Anschreiben + Lebenslauf + Zeugnisse) gönderin.',
      'İş sözleşmesinde (Arbeitsvertrag) Bruttogehalt (brüt maaş), Probezeit (deneme süresi, genelde 6 ay) ve Urlaubstage (yıllık izin) maddelerini kontrol edin.',
      'İlk mülakatta "Welche Fragen haben Sie?" sorusuna ekip yapısı veya oryantasyon hakkında 1-2 soru sorun.',
    ],
    formGlossary: [
      { de: 'das Bruttogehalt / das Nettogehalt', tr: 'Brüt maaş / Ele geçen net maaş' },
      { de: 'die Probezeit', tr: 'Deneme süresi' },
      { de: 'die Arbeitszeit (Vollzeit / Teilzeit)', tr: 'Tam zamanlı / Yarı zamanlı çalışma' },
      { de: 'der Urlaubsanspruch', tr: 'Yıllık ücretli izin hakkı' },
      { de: 'die Sozialversicherung', tr: 'Sosyal güvenlik primi' },
    ],
    keyPhrases: [
      { de: 'Ich verfüge über mehrjährige Erfahrung und lerne sehr schnell.', tr: 'Çok yıllık deneyime sahibim ve çok hızlı öğrenirim.' },
      { de: 'Wie sieht der typische Arbeitsalltag in dieser Position aus?', tr: 'Bu pozisyonda tipik bir iş günü nasıl geçer?' },
    ],
  },
];

export interface PlacementQuestion {
  id: string;
  tier: 'A1' | 'A2' | 'B1';
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const PLACEMENT_QUESTIONS: PlacementQuestion[] = [
  { id: 'pl1', tier: 'A1', prompt: 'Guten Tag! Wie ___ Sie?', options: ['heißt', 'heißen', 'heiße', 'heiß'], correctIndex: 1, explanation: 'Resmi "Sie" hitabında fiil mastar eki (-en) alır: heißen.' },
  { id: 'pl2', tier: 'A1', prompt: 'Ich kaufe im Supermarkt ___ Apfel. (der Apfel)', options: ['ein', 'eine', 'einen', 'einer'], correctIndex: 2, explanation: '"kaufen" Akkusativ alır; eril "ein" → "einen" olur.' },
  { id: 'pl3', tier: 'A1', prompt: 'Wir fahren morgen ___ dem Zug nach Berlin.', options: ['für', 'ohne', 'mit', 'auf'], correctIndex: 2, explanation: 'Araçlarla "... ile" anlamını Dativ alan "mit" verir.' },
  { id: 'pl4', tier: 'A1', prompt: 'Gestern ___ ich mit Freunden ins Kino gegangen.', options: ['habe', 'bin', 'hatte', 'war'], correctIndex: 1, explanation: '"gehen" hareket fiilidir; Perfekt’te "bin" alır.' },
  { id: 'pl5', tier: 'A2', prompt: 'Er bleibt heute zu Hause, ___ er starkes Fieber hat.', options: ['denn', 'weil', 'deshalb', 'aber'], correctIndex: 1, explanation: 'Çekimli fiil ("hat") cümle sonunda olduğu için yan cümle bağlacı "weil" doğrudur.' },
  { id: 'pl6', tier: 'A2', prompt: 'Ich warte schon seit zwanzig Minuten ___ den Bus.', options: ['für', 'über', 'auf', 'an'], correctIndex: 2, explanation: '"warten auf + Akkusativ" = birini/bir şeyi beklemek.' },
  { id: 'pl7', tier: 'A2', prompt: 'Das ist ein ___ Film für das Wochenende. (gut)', options: ['guter', 'gute', 'gutes', 'guten'], correctIndex: 0, explanation: 'Belirsiz eril yalın artikel ("ein Film") sonrası sıfat "-er" alır: ein guter Film.' },
  { id: 'pl8', tier: 'A2', prompt: 'Wenn ich mehr Zeit hätte, ___ ich eine Weltreise machen.', options: ['werde', 'würde', 'habe', 'bin'], correctIndex: 1, explanation: 'Şimdiki hayali durumlarda Konjunktiv II "würde + Infinitiv" kullanılır.' },
  { id: 'pl9', tier: 'B1', prompt: 'Nachdem sie das Formular ausgefüllt ___, gab sie es am Schalter ab.', options: ['hat', 'hatte', 'ist', 'war'], correctIndex: 1, explanation: 'Ana cümle Präteritum ("gab") olduğu için "nachdem" Plusquamperfekt ("hatte") ister.' },
  { id: 'pl10', tier: 'B1', prompt: 'Die Kollegin, ___ ich den Bericht geschickt habe, ist heute im Urlaub.', options: ['die', 'den', 'der', 'deren'], correctIndex: 2, explanation: '"schicken" Dativ ister; "die Kollegin" dişil Dativ ilgi zamiri → "der".' },
  { id: 'pl11', tier: 'B1', prompt: 'Das neue Rathaus ___ vor zehn Jahren komplett ___. (renovieren)', options: ['ist / renoviert', 'wurde / renoviert', 'wird / renoviert', 'hat / renoviert'], correctIndex: 1, explanation: 'Passiv Präteritum: wurde + Partizip II.' },
  { id: 'pl12', tier: 'B1', prompt: '___ länger du übst, ___ sicherer wirst du beim Sprechen.', options: ['Sowohl / als', 'Weder / noch', 'Je / desto', 'Zwar / aber'], correctIndex: 2, explanation: '"Ne kadar ..., o kadar ..." ikili bağlacı "Je ... desto"dur.' },
];

export interface GoetheExamLesenTask {
  id: string;
  passageTitle: string;
  passage: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface GoetheExamHoerenTask {
  id: string;
  title: string;
  audioScript: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface GoetheExamPack {
  level: 'A1' | 'A2' | 'B1';
  title: string;
  totalMinutes: number;
  lesen: GoetheExamLesenTask[];
  hoeren: GoetheExamHoerenTask[];
  schreibenPrompt: {
    title: string;
    instructionsTr: string;
    bulletsDe: string[];
    minWords: number;
  };
  sprechenPrompt: {
    title: string;
    instructionsTr: string;
    taskDe: string;
  };
}

export const GOETHE_EXAM_PACKS: Record<'A1' | 'A2' | 'B1', GoetheExamPack> = {
  A1: {
    level: 'A1',
    title: 'Goethe-Zertifikat A1 — Tam Sınav Simülasyonu',
    totalMinutes: 20,
    lesen: [
      {
        id: 'ex-a1-l1',
        passageTitle: 'Anzeige: Sprachcafé im Zentrum',
        passage: 'Sprachcafé „Hallo Welt“ — Jeden Mittwoch von 17:00 bis 19:00 Uhr in der Bibliothek. Kommen Sie vorbei und sprechen Sie Deutsch bei Kaffee und Tee! Die Teilnahme ist kostenlos. Keine Anmeldung nötig.',
        question: 'Sprachcafé hakkında hangisi doğrudur?',
        options: [
          'Önceden kayıt yaptırmak zorunludur.',
          'Katılım ücretsizdir ve Çarşamba akşamüstüdür.',
          'Kahve ve çay için 5 Euro ödenir.',
        ],
        correctIndex: 1,
        explanation: 'Teilnahme ist kostenlos (ücretsiz), Keine Anmeldung nötig (kayıt gerekmez), Jeden Mittwoch 17–19.',
      },
      {
        id: 'ex-a1-l2',
        passageTitle: 'Schild am Museumseingang',
        passage: 'Stadtmuseum: Dienstag bis Sonntag 10:00 – 18:00 Uhr geöffnet. Montags geschlossen. Eintritt: Erwachsene 6 €, Kinder unter 12 Jahren frei.',
        question: 'Pazartesi günü saat 11:00’de müzeyi gezebilir misiniz?',
        options: ['Evet, 6 Euro karşılığında.', 'Hayır, müze Pazartesi günleri kapalıdır.', 'Sadece çocuklar girebilir.'],
        correctIndex: 1,
        explanation: '"Montags geschlossen" = Pazartesi günleri kapalı.',
      },
      {
        id: 'ex-a1-l3',
        passageTitle: 'E-Mail von Lukas',
        passage: 'Liebe Sara, am Samstag habe ich leider keine Zeit, weil meine Eltern mich besuchen. Wollen wir uns am Sonntag um 15 Uhr im Park treffen? Liebe Grüße, Lukas.',
        question: 'Lukas neden Cumartesi buluşamıyor?',
        options: ['Çalışmak zorunda olduğu için', 'Anne ve babası onu ziyaret ettiği için', 'Hasta olduğu için'],
        correctIndex: 1,
        explanation: '"weil meine Eltern mich besuchen" = anne-babam beni ziyaret ettiği için.',
      },
    ],
    hoeren: [
      {
        id: 'ex-a1-h1',
        title: 'Durchsage im Supermarkt',
        audioScript: 'Liebe Kunden, heute haben wir ein besonderes Angebot: Frische Äpfel kosten nur ein Euro neunzig pro Kilo, und Mineralwasser kostet heute fünfzig Cent.',
        question: 'Bugün bir kilo elma ne kadardır?',
        options: ['1,50 €', '1,90 €', '0,50 €'],
        correctIndex: 1,
        explanation: 'ein Euro neunzig pro Kilo = 1,90 €.',
      },
      {
        id: 'ex-a1-h2',
        title: 'Telefonnachricht',
        audioScript: 'Hallo Tom, hier ist Maria. Der Zug kommt erst um achtzehn Uhr zwanzig an. Kannst du mich bitte vom Bahnhof abholen?',
        question: 'Tren saat kaçta varacak?',
        options: ['18:20', '16:20', '08:20'],
        correctIndex: 0,
        explanation: 'achtzehn Uhr zwanzig = 18:20.',
      },
    ],
    schreibenPrompt: {
      title: 'Schreiben Teil 2 — Otele veya Kursa Kısa E-Posta (~30 kelime)',
      instructionsTr: 'Berlin’deki „DeutschPlus“ dil okuluna yazın. Üç maddeyi de yanıtlayın ve uygun selamlama/kapanış kullanın.',
      bulletsDe: [
        'Sie möchten im August einen A1-Kurs besuchen.',
        'Fragen Sie: Wann beginnt der Kurs?',
        'Fragen Sie nach dem Preis.',
      ],
      minWords: 22,
    },
    sprechenPrompt: {
      title: 'Sprechen — Kendini Tanıtma ve Kibar Rica (Sesli)',
      instructionsTr: 'Mikrofona basarak Almanca olarak adınızı, nereden geldiğinizi, nerede yaşadığınızı, mesleğinizi veya hobinizi söyleyin ve kibar bir istek cümlesi ekleyin.',
      taskDe: 'Stellen Sie sich kurz vor (Name, Herkunft, Wohnort, Beruf/Hobby) und bitten Sie höflich um eine Auskunft.',
    },
  },
  A2: {
    level: 'A2',
    title: 'Goethe-Zertifikat A2 — Tam Sınav Simülasyonu',
    totalMinutes: 25,
    lesen: [
      {
        id: 'ex-a2-l1',
        passageTitle: 'Hinweis der Hausverwaltung',
        passage: 'Liebe Mieterinnen und Mieter, am kommenden Donnerstag wird das Wasser wegen Reparaturarbeiten von 9:00 bis 13:00 Uhr abgestellt. Bitte füllen Sie vorher ausreichend Wasser ab. Vielen Dank für Ihr Verständnis.',
        question: 'Kiracılar Perşembe günü neye dikkat etmelidir?',
        options: [
          'Sabah 9’dan önce su doldurmalıdırlar.',
          'Tüm gün binaya girmemelidirler.',
          'Saat 13’ten sonra su kesilecektir.',
        ],
        correctIndex: 0,
        explanation: 'Saat 09:00–13:00 arası kesinti olacağı için önceden su doldurulması isteniyor.',
      },
      {
        id: 'ex-a2-l2',
        passageTitle: 'Hotelbewertung im Internet',
        passage: 'Das Zimmer war zwar sehr sauber und ruhig, allerdings hat das Frühstücksbuffet erst um acht Uhr geöffnet, was für Geschäftsreisende zu spät ist. Das Personal war aber extrem hilfsbereit.',
        question: 'Yazar otelde neyi eleştiriyor?',
        options: ['Odanın çok gürültülü olmasını', 'Kahvaltının saat 8’de çok geç başlamasını', 'Personelin kaba olmasını'],
        correctIndex: 1,
        explanation: '"allerdings hat das Frühstücksbuffet erst um acht Uhr geöffnet, was ... zu spät ist".',
      },
      {
        id: 'ex-a2-l3',
        passageTitle: 'Einladung zum Firmenfest',
        passage: 'Wir feiern am 15. Juni unser zehnjähriges Firmenjubiläum im Gartenrestaurant „Linde“. Bitte geben Sie bis zum 5. Juni Bescheid, ob Sie allein oder mit Partner kommen und ob Sie vegetarisch essen.',
        question: 'Çalışanların 5 Haziran’a kadar neyi bildirmesi gerekir?',
        options: [
          'Hangi içecekleri getireceklerini',
          'Yalnız mı eşle mi geleceklerini ve vejetaryen yemek isteyip istemediklerini',
          'Şirketin adresini',
        ],
        correctIndex: 1,
        explanation: 'ob Sie allein oder mit Partner kommen + vegetarisch essen.',
      },
    ],
    hoeren: [
      {
        id: 'ex-a2-h1',
        title: 'Wetterbericht im Radio',
        audioScript: 'Und hier das Wetter für das Wochenende: Am Samstag bleibt es meistens bewölkt und kühl bei zwölf Grad, aber am Sonntag scheint den ganzen Tag die Sonne bei angenehmen einundzwanzig Grad.',
        question: 'Pazar günü hava nasıl olacak?',
        options: ['Bulutlu ve 12 derece', 'Tüm gün güneşli ve 21 derece', 'Şiddetli yağmurlu'],
        correctIndex: 1,
        explanation: 'am Sonntag scheint den ganzen Tag die Sonne bei 21 Grad.',
      },
      {
        id: 'ex-a2-h2',
        title: 'Anrufbeantworter der Zahnarztpraxis',
        audioScript: 'Praxis Dr. Weber. Wir sind heute wegen einer Fortbildung geschlossen. Ab morgen früh um acht Uhr sind wir wieder für Sie da. In dringenden Notfällen rufen Sie bitte den Notdienst an.',
        question: 'Muayenehane bugün neden kapalı?',
        options: ['Doktor hasta olduğu için', 'Mesleki eğitim (Fortbildung) nedeniyle', 'Tatil ayı olduğu için'],
        correctIndex: 1,
        explanation: 'wegen einer Fortbildung geschlossen.',
      },
    ],
    schreibenPrompt: {
      title: 'Schreiben Teil 2 — İş Arkadaşına/Yöneticiye E-Posta (~40 kelime)',
      instructionsTr: 'Yöneticiniz Bayan Klein sizi Cuma günü ekip toplantısına davet etti ama başka bir randevunuz var. Üç maddeye de değinin.',
      bulletsDe: [
        'Bedanken Sie sich für die Einladung.',
        'Erklären Sie höflich, warum Sie nicht kommen können (weil / denn).',
        'Machen Sie einen Vorschlag für ein anderes Treffen.',
      ],
      minWords: 32,
    },
    sprechenPrompt: {
      title: 'Sprechen Teil 3 — Ortak Etkinlik Planlama (Sesli)',
      instructionsTr: 'Bir arkadaşınızla hafta sonu müzeye veya pikniğe gitmeyi planlıyormuş gibi 4-5 cümlelik sesli öneri ve plan konuşması yapın (gün, saat, ulaşım ve yemek önerin).',
      taskDe: 'Machen Sie Vorschläge für einen gemeinsamen Ausflug am Wochenende (Wann? Wohin? Wie fahren? Was mitbringen?).',
    },
  },
  B1: {
    level: 'B1',
    title: 'Goethe-Zertifikat B1 — Tam Sınav Simülasyonu',
    totalMinutes: 30,
    lesen: [
      {
        id: 'ex-b1-l1',
        passageTitle: 'Zeitungsartikel: Carsharing in Großstädten',
        passage: 'Immer mehr Menschen in deutschen Großstädten verzichten auf ein eigenes Auto, obwohl sie mobil bleiben möchten. Statt hohe Kosten für Versicherung und Reparaturen zu zahlen, nutzen sie Carsharing-Angebote. Dadurch sparen sie nicht nur Geld, sondern tragen auch zur Entlastung der Innenstädte bei.',
        question: 'Makaleye göre şehirdekiler neden Carsharing’i tercih ediyor?',
        options: [
          'Kendi arabaları artık üretilmediği için',
          'Yüksek sigorta/tamir masraflarından kaçınıp şehir içi trafiği rahatlattığı için',
          'Carsharing tamamen ücretsiz olduğu için',
        ],
        correctIndex: 1,
        explanation: 'Statt hohe Kosten für Versicherung/Reparaturen + Entlastung der Innenstädte.',
      },
      {
        id: 'ex-b1-l2',
        passageTitle: 'Verbraucherhinweis: Online-Käufe zurücksenden',
        passage: 'Wenn Sie online etwas bestellen, haben Sie in Deutschland gesetzlich vierzehn Tage Zeit, den Vertrag zu widerrufen. Wichtig ist jedoch, dass Sie das Paket unbenutzt und nach Möglichkeit in der Originalverpackung zurücksenden.',
        question: 'İade hakkı hakkında hangisi doğrudur?',
        options: [
          'Yasal cayma süresi 14 gündür ve ürün kullanılmamış olmalıdır.',
          'Yalnızca 2 gün içinde iade yapılabilir.',
          'İnternet alışverişlerinde kesinlikle iade yoktur.',
        ],
        correctIndex: 0,
        explanation: 'gesetzlich vierzehn Tage Zeit + unbenutzt.',
      },
      {
        id: 'ex-b1-l3',
        passageTitle: 'Kundenbrief einer Sprachschule',
        passage: 'Sehr geehrte Kursteilnehmer, da unser Gebäude in der nächsten Woche renoviert wird, findet der B1-Kurs vorübergehend in unseren Räumen in der Mozartstraße 12 statt. Alle Kurszeiten bleiben unverändert.',
        question: 'Kurs hakkında değişen ve değişmeyen şey nedir?',
        options: [
          'Saatler değişti ama bina aynı kaldı.',
          'Bina geçici olarak Mozartstraße 12’ye taşındı, ders saatleri aynı kaldı.',
          'Dersler bir hafta tamamen iptal edildi.',
        ],
        correctIndex: 1,
        explanation: 'Mozartstraße 12 adresinde geçici ders, "Alle Kurszeiten bleiben unverändert".',
      },
    ],
    hoeren: [
      {
        id: 'ex-b1-h1',
        title: 'Interview über Homeoffice',
        audioScript: 'Moderator: Frau Doktor Berg, macht Homeoffice die Menschen produktiver? — Dr. Berg: Unsere Umfrage mit zweitausend Berufstätigen zeigt, dass siebzig Prozent konzentrierter arbeiten können, sofern sie zu Hause einen ruhigen Arbeitsplatz haben. Allerdings wünschen sich viele mindestens zwei Bürotage pro Woche für den Teamgeist.',
        question: 'Araştırmaya göre çalışanların çoğu haftada ne istiyor?',
        options: [
          'Hiç ofise gitmemeyi',
          'Ekip ruhu için haftada en az iki gün ofiste çalışmayı',
          'Sadece hafta sonları çalışmayı',
        ],
        correctIndex: 1,
        explanation: 'mindestens zwei Bürotage pro Woche für den Teamgeist.',
      },
      {
        id: 'ex-b1-h2',
        title: 'Durchsage am Flughafen',
        audioScript: 'Wichtige Information für Passagiere des Fluges LH402 nach Istanbul: Das Boarding verzögert sich aufgrund technischer Überprüfung um dreißig Minuten und beginnt voraussichtlich am Gate B14 statt B10.',
        question: 'İstanbul uçağı için yeni kapı ve gecikme bilgisi nedir?',
        options: [
          'Gate B14, 30 dakika gecikme',
          'Gate B10, 15 dakika gecikme',
          'Uçuş yarına ertelendi',
        ],
        correctIndex: 0,
        explanation: 'verzögert sich um dreißig Minuten, Gate B14 statt B10.',
      },
    ],
    schreibenPrompt: {
      title: 'Schreiben Aufgabe 2 — Forum Görüş Yazısı (~75-80 kelime)',
      instructionsTr: '„Sollten öffentliche Verkehrsmittel in Großstädten kostenlos sein?“ tartışmasına kişisel görüşünüzü, avantaj/dezavantajları ve önerinizi yazın.',
      bulletsDe: [
        'Nehmen Sie klar Stellung (Meiner Meinung nach... / Ich bin überzeugt, dass...).',
        'Nennen Sie mindestens einen Vorteil und einen möglichen Nachteil (Einerseits... andererseits...).',
        'Verwenden Sie passende B1-Konnektoren (weil, obwohl, deshalb, damit).',
      ],
      minWords: 55,
    },
    sprechenPrompt: {
      title: 'Sprechen Teil 2 — Kısa B1 Sunumu (Sesli)',
      instructionsTr: '„Fremdsprachen im Beruf lernen“ (İş hayatında yabancı dil öğrenmek) konusunda 5–6 cümlelik yapılandırılmış bir B1 mini sunumu yapın.',
      taskDe: 'Halten Sie eine kurze Präsentation: Einleitung → Eigene Erfahrung → Vorteile/Nachteile → Schluss und Dank.',
    },
  },
};

export interface WordDictionaryEntry {
  word: string;
  baseForm: string;
  pos: 'İsim' | 'Fiil' | 'Sıfat / Zarf';
  article?: 'der' | 'die' | 'das';
  plural?: string;
  articleTip?: string;
  tr: string;
  cases?: { nom: string; akk: string; dat: string; gen: string };
  conjugation?: { praesensEr: string; praeteritum: string; perfekt: string; konjunktiv2: string };
  exampleDe: string;
  exampleTr: string;
}

export const WORD_DICTIONARY_ENTRIES: WordDictionaryEntry[] = [
  {
    word: 'Wohnung',
    baseForm: 'die Wohnung',
    pos: 'İsim',
    article: 'die',
    plural: 'die Wohnungen',
    articleTip: '-ung son eki ile biten tüm Almanca isimler %100 "die" artikeli alır.',
    tr: 'Daire / Konut',
    cases: { nom: 'die Wohnung', akk: 'die Wohnung', dat: 'der Wohnung', gen: 'der Wohnung' },
    exampleDe: 'Wir suchen eine ruhige Wohnung mit Balkon.',
    exampleTr: 'Balkonlu sakin bir daire arıyoruz.',
  },
  {
    word: 'Vertrag',
    baseForm: 'der Vertrag',
    pos: 'İsim',
    article: 'der',
    plural: 'die Verträge',
    articleTip: 'Fiil kökünden türeyen pek çok tek/çift heceli isim (tragen → der Vertrag) "der" alır.',
    tr: 'Sözleşme / Kontrat',
    cases: { nom: 'der Vertrag', akk: 'den Vertrag', dat: 'dem Vertrag', gen: 'des Vertrags' },
    exampleDe: 'Bitte lesen Sie den Vertrag vor der Unterschrift.',
    exampleTr: 'Lütfen imzalamadan önce sözleşmeyi okuyunuz.',
  },
  {
    word: 'Bewerbung',
    baseForm: 'die Bewerbung',
    pos: 'İsim',
    article: 'die',
    plural: 'die Bewerbungen',
    articleTip: '-ung son eki her zaman "die" artikeli verir.',
    tr: 'İş başvurusu',
    cases: { nom: 'die Bewerbung', akk: 'die Bewerbung', dat: 'der Bewerbung', gen: 'der Bewerbung' },
    exampleDe: 'Meine Bewerbung wurde sofort angenommen.',
    exampleTr: 'Başvurum hemen kabul edildi.',
  },
  {
    word: 'Dokument',
    baseForm: 'das Dokument',
    pos: 'İsim',
    article: 'das',
    plural: 'die Dokumente',
    articleTip: '-ment ve -um son ekli isimler daima "das" artikeli alır.',
    tr: 'Belge / Evrak',
    cases: { nom: 'das Dokument', akk: 'das Dokument', dat: 'dem Dokument', gen: 'des Dokuments' },
    exampleDe: 'Dieses Dokument ist für die Anmeldung notwendig.',
    exampleTr: 'Bu belge kayıt işlemi için gereklidir.',
  },
  {
    word: 'Kunde',
    baseForm: 'der Kunde',
    pos: 'İsim',
    article: 'der',
    plural: 'die Kunden',
    articleTip: 'Eril N-Deklination: Nominativ dışında her zaman "-n" alır (den/dem/des Kunden).',
    tr: 'Müşteri',
    cases: { nom: 'der Kunde', akk: 'den Kunden', dat: 'dem Kunden', gen: 'des Kunden' },
    exampleDe: 'Wir beraten den Kunden sehr ausführlich.',
    exampleTr: 'Müşteriye çok ayrıntılı danışmanlık veriyoruz.',
  },
  {
    word: 'Arzt',
    baseForm: 'der Arzt',
    pos: 'İsim',
    article: 'der',
    plural: 'die Ärzte',
    articleTip: 'Erkek meslek ve unvanlar daima "der" alır; kadın karşılığı "-in" ile "die Ärztin"dir.',
    tr: 'Doktor (Erkek)',
    cases: { nom: 'der Arzt', akk: 'den Arzt', dat: 'dem Arzt', gen: 'des Arztes' },
    exampleDe: 'Der Termin beim Arzt ist um 10 Uhr.',
    exampleTr: 'Doktordaki randevu saat 10’da.',
  },
  {
    word: 'Bahnhof',
    baseForm: 'der Bahnhof',
    pos: 'İsim',
    article: 'der',
    plural: 'die Bahnhöfe',
    articleTip: 'Bileşik isimlerde son kelime ("der Hof") artikeli belirler.',
    tr: 'Tren garı / İstasyon',
    cases: { nom: 'der Bahnhof', akk: 'den Bahnhof', dat: 'dem Bahnhof', gen: 'des Bahnhofs' },
    exampleDe: 'Der Bus hält direkt vor dem Bahnhof.',
    exampleTr: 'Otobüs doğrudan tren garının önünde duruyor.',
  },
  {
    word: 'sprechen',
    baseForm: 'sprechen',
    pos: 'Fiil',
    tr: 'Konuşmak',
    conjugation: {
      praesensEr: 'spricht (e → i)',
      praeteritum: 'sprach',
      perfekt: 'hat gesprochen',
      konjunktiv2: 'spräche / würde sprechen',
    },
    exampleDe: 'Sie spricht fließend Deutsch und Türkisch.',
    exampleTr: 'Akıcı Almanca ve Türkçe konuşuyor.',
  },
  {
    word: 'fahren',
    baseForm: 'fahren',
    pos: 'Fiil',
    tr: 'Gitmek (araçla) / Sürmek',
    conjugation: {
      praesensEr: 'fährt (a → ä)',
      praeteritum: 'fuhr',
      perfekt: 'ist gefahren (Hareket → sein!)',
      konjunktiv2: 'führe / würde fahren',
    },
    exampleDe: 'Wir sind mit dem Zug nach Hamburg gefahren.',
    exampleTr: 'Trenle Hamburg’a gittik.',
  },
  {
    word: 'schreiben',
    baseForm: 'schreiben',
    pos: 'Fiil',
    tr: 'Yazmak',
    conjugation: {
      praesensEr: 'schreibt',
      praeteritum: 'schrieb',
      perfekt: 'hat geschrieben',
      konjunktiv2: 'schriebe / würde schreiben',
    },
    exampleDe: 'Ich habe ihm gestern eine lange E-Mail geschrieben.',
    exampleTr: 'Ona dün uzun bir e-posta yazdım.',
  },
  {
    word: 'gehen',
    baseForm: 'gehen',
    pos: 'Fiil',
    tr: 'Gitmek / Yürümek',
    conjugation: {
      praesensEr: 'geht',
      praeteritum: 'ging',
      perfekt: 'ist gegangen (Hareket → sein!)',
      konjunktiv2: 'ginge / würde gehen',
    },
    exampleDe: 'Nach dem Unterricht bin ich spazieren gegangen.',
    exampleTr: 'Dersten sonra yürüyüşe çıktım.',
  },
  {
    word: 'finden',
    baseForm: 'finden',
    pos: 'Fiil',
    tr: 'Bulmak / Düşünmek',
    conjugation: {
      praesensEr: 'findet',
      praeteritum: 'fand',
      perfekt: 'hat gefunden',
      konjunktiv2: 'fände / würde finden',
    },
    exampleDe: 'Ich finde diese Idee wirklich sinnvoll.',
    exampleTr: 'Bu fikri gerçekten mantıklı buluyorum.',
  },
  {
    word: 'nehmen',
    baseForm: 'nehmen',
    pos: 'Fiil',
    tr: 'Almak',
    conjugation: {
      praesensEr: 'nimmt (e → i + mm)',
      praeteritum: 'nahm',
      perfekt: 'hat genommen',
      konjunktiv2: 'nähme / würde nehmen',
    },
    exampleDe: 'Nehmen Sie bitte Platz!',
    exampleTr: 'Lütfen oturunuz!',
  },
  {
    word: 'helfen',
    baseForm: 'helfen',
    pos: 'Fiil',
    tr: 'Yardım etmek (+ Dativ!)',
    conjugation: {
      praesensEr: 'hilft (e → i)',
      praeteritum: 'half',
      perfekt: 'hat geholfen',
      konjunktiv2: 'hälfe / würde helfen',
    },
    exampleDe: 'Können Sie mir bitte kurz helfen?',
    exampleTr: 'Bana kısaca yardım edebilir misiniz lütfen?',
  },
  {
    word: 'können',
    baseForm: 'können',
    pos: 'Fiil',
    tr: '-ebilmek (Yetenek / İmkan)',
    conjugation: {
      praesensEr: 'kann',
      praeteritum: 'konnte (Umlaut düşer!)',
      perfekt: 'hat gekonnt / hat ... können',
      konjunktiv2: 'könnte (Kibar rica!)',
    },
    exampleDe: 'Könnten Sie das bitte etwas langsamer wiederholen?',
    exampleTr: 'Bunu biraz daha yavaş tekrar edebilir misiniz?',
  },
  {
    word: 'müssen',
    baseForm: 'müssen',
    pos: 'Fiil',
    tr: 'Zorunda olmak (-meli/-malı)',
    conjugation: {
      praesensEr: 'muss',
      praeteritum: 'musste (Umlaut düşer!)',
      perfekt: 'hat gemusst / hat ... müssen',
      konjunktiv2: 'müsste (Tavsiye/Gereklilik)',
    },
    exampleDe: 'Sie müssen das Formular bis Freitag abgeben.',
    exampleTr: 'Formu Cuma gününe kadar teslim etmelisiniz.',
  },
  {
    word: 'beworben',
    baseForm: 'sich bewerben',
    pos: 'Fiil',
    tr: 'Başvurmak (+ um / auf)',
    conjugation: {
      praesensEr: 'bewirbt sich',
      praeteritum: 'bewarb sich',
      perfekt: 'hat sich beworben',
      konjunktiv2: 'bewürbe sich / würde sich bewerben',
    },
    exampleDe: 'Ich habe mich um die Stelle beworben.',
    exampleTr: 'Pozisyon için başvurdum.',
  },
];

export function lookupWordEntry(rawWord: string): WordDictionaryEntry | null {
  const clean = rawWord
    .replace(/[.,!?;:„“"'()[\]—]/g, '')
    .trim()
    .toLowerCase();
  if (!clean) return null;

  const exact = WORD_DICTIONARY_ENTRIES.find(
    (e) => e.word.toLowerCase() === clean || e.baseForm.toLowerCase() === clean
  );
  if (exact) return exact;

  // Match conjugated / inflected forms in dictionary entries
  for (const entry of WORD_DICTIONARY_ENTRIES) {
    const hay = [
      entry.word,
      entry.baseForm,
      entry.plural || '',
      entry.cases ? Object.values(entry.cases).join(' ') : '',
      entry.conjugation ? Object.values(entry.conjugation).join(' ') : '',
    ]
      .join(' ')
      .toLowerCase();
    if (hay.split(/\s+/).some((tok) => tok.replace(/[(),]/g, '') === clean)) {
      return entry;
    }
  }
  return null;
}
