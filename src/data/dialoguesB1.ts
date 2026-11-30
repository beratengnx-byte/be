import type { DialogueScenario, WritingTemplate } from './dialogues';

export const B1_DIALOGUE_SCENARIOS: DialogueScenario[] = [
  {
    id: 'b1-d1',
    title: '01. İş Görüşmesi (Vorstellungsgespräch)',
    context: 'İnsan kaynakları uzmanıyla deneyim, güçlü yönler ve çalışma koşulları görüşmesi',
    levelNote: 'B1 İş Almancası: verben mit Präpositionen, sowohl...als auch, Konjunktiv II',
    keyPhrases: [
      { de: 'Ich verfüge über...', tr: '... konusunda deneyime sahibim' },
      { de: 'sowohl selbstständig als auch im Team', tr: 'hem bağımsız hem de ekip halinde' },
      { de: 'Wann könnte ich anfangen?', tr: 'Ne zaman başlayabilirim?' },
    ],
    lines: [
      {
        speaker: 'Personalerin',
        de: 'Guten Tag! Schön, dass Sie heute Zeit für unser Gespräch gefunden haben. Erzählen Sie bitte kurz von Ihrer bisherigen Berufserfahrung.',
        tr: 'İyi günler! Bugün görüşmemiz için vakit ayırmanıza sevindim. Lütfen şu ana kadarki iş deneyiminizden kısaca bahseder misiniz?',
      },
      {
        speaker: 'Bewerber',
        de: 'Vielen Dank für die Einladung. Ich arbeite seit drei Jahren in der Kundenbetreuung und bin sowohl für Bestellungen als auch für Reklamationen zuständig.',
        tr: 'Davet için çok teşekkürler. Üç yıldır müşteri ilişkilerinde çalışıyorum; hem siparişlerden hem de şikayetlerden sorumluyum.',
      },
      {
        speaker: 'Personalerin',
        de: 'Das klingt sehr gut. Warum möchten Sie gerade bei unserem Unternehmen arbeiten?',
        tr: 'Kulağa çok hoş geliyor. Neden özellikle bizim şirketimizde çalışmak istiyorsunuz?',
      },
      {
        speaker: 'Bewerber',
        de: 'Ihre Firma ist für moderne Lösungen bekannt. Außerdem schätze ich die Möglichkeit, mich beruflich weiterzuentwickeln.',
        tr: 'Şirketiniz modern çözümleriyle tanınıyor. Ayrıca mesleki olarak kendimi geliştirme fırsatına çok değer veriyorum.',
      },
      {
        speaker: 'Personalerin',
        de: 'Welche Arbeitszeiten wären für Sie ideal?',
        tr: 'Sizin için ideal çalışma saatleri nasıl olurdu?',
      },
      {
        speaker: 'Bewerber',
        de: 'Ich bin ziemlich flexibel, würde aber gerne morgens um acht Uhr beginnen, damit ich nachmittags noch Zeit für meinen Sportkurs habe.',
        tr: 'Oldukça esneğim ama öğleden sonra spor kursuma vakit kalması için sabah sekizde başlamayı tercih ederim.',
      },
    ],
  },
  {
    id: 'b1-d2',
    title: '02. Belediye / İkamet Kaydı (Anmeldung beim Bürgeramt)',
    context: 'Yeni taşınılan şehirde ikametgah kaydı ve eksik belge süreci',
    levelNote: 'Resmi daire dili, Passiv, nachdem, unutulan belgeler',
    keyPhrases: [
      { de: 'meinen Wohnsitz anmelden', tr: 'ikametgahımı kaydettirmek' },
      { de: 'die Wohnungsgeberbestätigung', tr: 'ev sahibinden alınan oturum onay belgesi' },
      { de: 'eine Meldebescheinigung ausstellen', tr: 'ikametgah belgesi düzenlemek' },
    ],
    lines: [
      {
        speaker: 'Sachbearbeiter',
        de: 'Guten Morgen, nehmen Sie bitte Platz. Wie kann ich Ihnen helfen?',
        tr: 'Günaydın, lütfen oturun. Size nasıl yardımcı olabilirim?',
      },
      {
        speaker: 'Bürger',
        de: 'Guten Morgen! Ich bin letzte Woche nach Köln gezogen und möchte meinen neuen Wohnsitz anmelden.',
        tr: 'Günaydın! Geçen hafta Köln’e taşındım ve yeni ikametgahımı kaydettirmek istiyorum.',
      },
      {
        speaker: 'Sachbearbeiter',
        de: 'Haben Sie Ihren Reisepass und die Wohnungsgeberbestätigung dabei?',
        tr: 'Pasaportunuz ve ev sahibi onay belgeniz yanınızda mı?',
      },
      {
        speaker: 'Bürger',
        de: 'Ja, hier sind beide Dokumente. Nachdem ich den Mietvertrag unterschrieben hatte, hat mir der Vermieter die Bestätigung sofort geschickt.',
        tr: 'Evet, iki belge de burada. Kira sözleşmesini imzaladıktan sonra ev sahibi onay belgesini hemen bana gönderdi.',
      },
      {
        speaker: 'Sachbearbeiter',
        de: 'Perfekt, alles ist vollständig. Ihre Daten werden jetzt im System eingetragen und Sie erhalten sofort die Meldebescheinigung.',
        tr: 'Mükemmel, her şey eksiksiz. Bilgileriniz şimdi sisteme kaydediliyor ve ikametgah belgenizi hemen alacaksınız.',
      },
    ],
  },
  {
    id: 'b1-d3',
    title: '03. Doktorda Detaylı Muayene & Rapor',
    context: 'Alerji ve sırt ağrısı şikayetleriyle muayene ve iş göremezlik raporu (AU)',
    levelNote: 'B1 Sağlık: seitdem, Relativsätze, zu + Infinitiv',
    keyPhrases: [
      { de: 'leide unter...', tr: '... rahatsızlığından muzdaribim' },
      { de: 'die Arbeitsunfähigkeitsbescheinigung', tr: 'hastalık / iş göremezlik raporu' },
      { de: 'etwas verschreiben', tr: 'ilaç yazmak / reçete etmek' },
    ],
    lines: [
      {
        speaker: 'Ärztin',
        de: 'Guten Tag! Was führt Sie heute zu mir? Seit wann haben Sie Beschwerden?',
        tr: 'İyi günler! Bugün sizi bana getiren nedir? Ne zamandır şikayetleriniz var?',
      },
      {
        speaker: 'Patient',
        de: 'Seitdem ich im Homeoffice ohne richtigen Bürostuhl arbeite, habe ich starke Nacken- und Rückenschmerzen.',
        tr: 'Evden uygun bir ofis koltuğu olmadan çalışmaya başladığımdan beri şiddetli boyun ve sırt ağrılarım var.',
      },
      {
        speaker: 'Ärztin',
        de: 'Verstehe. Haben Sie schon versucht, regelmäßig Pausen zu machen und sich zu bewegen?',
        tr: 'Anlıyorum. Düzenli mola verip hareket etmeyi denediniz mi?',
      },
      {
        speaker: 'Patient',
        de: 'Ja, aber die Schmerzen sind trotz der Übungen nicht besser geworden. Könnten Sie mir eine Salbe oder Physiotherapie verschreiben?',
        tr: 'Evet ama egzersizlere rağmen ağrılar iyileşmedi. Bana bir merhem veya fizik tedavi yazabilir misiniz?',
      },
      {
        speaker: 'Ärztin',
        de: 'Ich verschreibe Ihnen sechs Termine für die Physiotherapie und schreibe Sie bis Freitag krank, damit sich Ihr Rücken erholen kann.',
        tr: 'Size altı seans fizik tedavi yazıyorum ve sırtınızın dinlenebilmesi için Cuma gününe kadar istirahat raporu veriyorum.',
      },
    ],
  },
  {
    id: 'b1-d4',
    title: '04. Ev Sahibiyle Tamirat & Kira Görüşmesi',
    context: 'Bozulan kalorifer için yazılı/telefonla çözüm ve kira indirimi uyarısı',
    levelNote: 'obwohl, falls, Konjunktiv II, Passiv',
    keyPhrases: [
      { de: 'ein Problem beheben', tr: 'bir sorunu gidermek' },
      { de: 'einen Handwerker schicken', tr: 'tamirci/usta göndermek' },
      { de: 'eine Frist setzen', tr: 'süre tanımak' },
    ],
    lines: [
      {
        speaker: 'Mieterin',
        de: 'Guten Tag, Herr Weber. Ich rufe an, weil die Heizung in meiner Wohnung seit vorgestern komplett ausgefallen ist.',
        tr: 'İyi günler Bay Weber. Dairemdeki kalorifer evvelsi günden beri tamamen bozulduğu için arıyorum.',
      },
      {
        speaker: 'Vermieter',
        de: 'Oh, das tut mir leid zu hören. Wurde das Thermostat schon überprüft?',
        tr: 'Ah, bunu duyduğuma üzüldüm. Termostat kontrol edildi mi acaba?',
      },
      {
        speaker: 'Mieterin',
        de: 'Ja, obwohl ich alles kontrolliert habe, bleiben die Heizkörper kalt. Es ist nachts wirklich unangenehm.',
        tr: 'Evet, her şeyi kontrol etmeme rağmen petekler soğuk kalıyor. Geceleri gerçekten rahatsız edici oluyor.',
      },
      {
        speaker: 'Vermieter',
        de: 'Ich verstehe Sie vollkommen. Ich beauftrage sofort eine Heizungsfirma, die sich morgen Vormittag bei Ihnen meldet.',
        tr: 'Sizi tamamen anlıyorum. Yarın öğleden önce sizinle iletişime geçecek bir ısıtma firmasını hemen görevlendiriyorum.',
      },
    ],
  },
  {
    id: 'b1-d5',
    title: '05. Goethe B1 Sprechen Teil 1 — Ortak Etkinlik Planlama',
    context: 'İki kurs arkadaşının mezuniyet / veda partisi organize etmesi',
    levelNote: 'Sınav Redemittel: önerme, itiraz, uzlaşma ve görev paylaşımı',
    keyPhrases: [
      { de: 'Was hältst du davon, wenn...?', tr: '... yapsak ne düşünürsün?' },
      { de: 'Einerseits..., andererseits...', tr: 'Bir yandan..., öte yandan...' },
      { de: 'Darauf können wir uns einigen.', tr: 'Bu konuda anlaşabiliriz.' },
    ],
    lines: [
      {
        speaker: 'Partner A',
        de: 'Unser B1-Kurs endet nächste Woche. Wie wäre es, wenn wir am Samstag eine kleine Abschiedsfeier organisieren?',
        tr: 'B1 kursumuz gelecek hafta bitiyor. Cumartesi günü küçük bir veda partisi düzenlesek nasıl olur?',
      },
      {
        speaker: 'Partner B',
        de: 'Das ist eine tolle Idee! Wo könnten wir feiern? Im Café wäre es bequem, allerdings ist es dort ziemlich teuer.',
        tr: 'Harika bir fikir! Nerede kutlayabiliriz? Kafede rahat olurdu ama orası oldukça pahalı.',
      },
      {
        speaker: 'Partner A',
        de: 'Da hast du recht. Statt ins Café zu gehen, könnten wir bei gutem Wetter im Stadtpark grillen.',
        tr: 'Haklısın. Kafeye gitmek yerine hava güzel olursa şehir parkında mangal yapabiliriz.',
      },
      {
        speaker: 'Partner B',
        de: 'Einverstanden! Ich könnte mich um die Getränke kümmern, und du schreibst der Gruppe eine Nachricht mit der Uhrzeit.',
        tr: 'Anlaştık! Ben içeceklerle ilgilenebilirim, sen de gruba saati içeren bir mesaj yazarsın.',
      },
    ],
  },
  {
    id: 'b1-d6',
    title: '06. İş Yerinde Proje Toplantısı & Çözüm Önerisi',
    context: 'Müşteri geri bildirimlerini değerlendirme ve iş bölümü',
    levelNote: 'B1 Ofis Dili: je...desto, indem, damit',
    keyPhrases: [
      { de: 'je schneller..., desto besser', tr: 'ne kadar hızlı olursa o kadar iyi' },
      { de: 'indem wir...', tr: '... yaparak' },
      { de: 'um die Zufriedenheit zu erhöhen', tr: 'memnuniyeti artırmak için' },
    ],
    lines: [
      {
        speaker: 'Teamleiter',
        de: 'Wie können wir unsere Antwortzeiten verbessern, damit die Kunden zufriedener sind?',
        tr: 'Müşterilerin daha memnun olması için yanıt sürelerimizi nasıl iyileştirebiliriz?',
      },
      {
        speaker: 'Mitarbeiterin',
        de: 'Je klarer unsere Vorlagen sind, desto schneller können wir auf Anfragen reagieren. Wir sparen Zeit, indem wir häufige Fragen vorab bündeln.',
        tr: 'Şablonlarımız ne kadar net olursa taleplere o kadar hızlı yanıt verebiliriz. Sık sorulan soruları önceden gruplayarak zaman kazanırız.',
      },
      {
        speaker: 'Teamleiter',
        de: 'Sehr guter Vorschlag. Bereitest du bis Mittwoch einen ersten Entwurf vor, damit wir ihn gemeinsam testen können?',
        tr: 'Çok iyi öneri. Birlikte test edebilmemiz için Çarşamba gününe kadar ilk taslağı hazırlar mısın?',
      },
    ],
  },
];

export const B1_WRITING_TEMPLATES: WritingTemplate[] = [
  {
    id: 'b1-w1',
    type: 'B1 Aufgabe 1 — Arkadaşa E-Posta (du)',
    title: 'Yeni İş veya Taşınma Hakkında Arkadaşa Yazma (~80 kelime)',
    salutation: 'Lieber Deniz, / Liebe Selin,',
    opening: 'vielen Dank für deine letzte Nachricht! Entschuldige bitte, dass ich mich erst heute melde.',
    bodyExample:
      'Ich hatte in den letzten Tagen viel zu tun, weil ich eine neue Stelle als Projektassistent begonnen habe. Obwohl die Einarbeitung anstrengend ist, macht mir die Arbeit mit meinen netten Kollegen großen Spaß. Am nächsten Samstag würde ich das gerne mit dir feiern. Hättest du Lust, um 18 Uhr in meinem Lieblingscafé vorbeizukommen? Gib mir bitte bis Donnerstag Bescheid!',
    closing: 'Liebe Grüße\nDein / Deine [Adın]',
    tip: 'Goethe B1 Aufgabe 1’de 3 içerik maddesinin hepsini yanıtla ve mutlaka weil / obwohl / damit gibi en az 2 yan cümle bağlacı kullan.',
  },
  {
    id: 'b1-w2',
    type: 'B1 Aufgabe 2 — Forum Görüş Yazısı (Diskussionsbeitrag)',
    title: 'Güncel Bir Konuda Fikir Belirtme (~80 kelime)',
    salutation: 'Hallo zusammen, / Sehr geehrtes Forum-Team,',
    opening: 'ich habe den Beitrag über „Homeoffice oder Büro“ mit großem Interesse gelesen und möchte auch meine Meinung dazu äußern.',
    bodyExample:
      'Meiner Meinung nach bietet die Arbeit von zu Hause große Vorteile, weil man keinen langen Arbeitsweg hat und sich die Zeit flexibler einteilen kann. Andererseits darf man nicht vergessen, dass der persönliche Austausch mit Kollegen im Büro für die Teamarbeit sehr wichtig ist. Deshalb bin ich davon überzeugt, dass eine Mischung aus zwei Tagen Homeoffice und drei Tagen im Büro die beste Lösung ist.',
    closing: 'Viele Grüße\n[Adın]',
    tip: 'Aufgabe 2’de kişisel görüşünü net cümlelerle (Meiner Meinung nach..., Einerseits... andererseits..., Deshalb...) savun ve karşılaştırma yap.',
  },
  {
    id: 'b1-w3',
    type: 'B1 Aufgabe 3 — Resmi Özür veya Şikayet E-Postası (Sie)',
    title: 'Randevu İptali veya Resmi Şikayet (~40-50 kelime)',
    salutation: 'Sehr geehrte Frau Becker, / Sehr geehrte Damen und Herren,',
    opening: 'vielen Dank für Ihre Einladung zum Gespräch am kommenden Dienstag.',
    bodyExample:
      'Leider muss ich diesen Termin aus persönlichen Gründen absagen, da ich unerwartet verreisen muss. Es tut mir sehr leid für die Umstände. Wäre es möglich, das Treffen auf die nächste Woche zu verschieben? Für eine kurze Rückmeldung wäre ich Ihnen sehr dankbar.',
    closing: 'Mit freundlichen Grüßen\n[Adın Soyadın]',
    tip: 'Aufgabe 3 kısa ama tamamen resmi olmalıdır: Neden iptal/şikayet ettiğini, özrünü ve net çözüm önerini (Konjunktiv II ile "Wäre es möglich...") mutlaka yaz.',
  },
];
