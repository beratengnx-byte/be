import { DialogueScenario, WritingTemplate } from './dialogues';

export const A2_DIALOGUE_SCENARIOS: DialogueScenario[] = [
  {
    id: 'a2-d1',
    title: '01. İş Görüşmesi (Vorstellungsgespräch)',
    context: 'Adayın tecrübelerini ve güçlü yönlerini anlatması, çalışma koşullarını sorması',
    levelNote: 'Präteritum, "weil / obwohl", edatlı fiiller ("sich interessieren für")',
    keyPhrases: [
      { de: 'Ich habe drei Jahre als ... gearbeitet.', tr: 'Üç yıl ... olarak çalıştım.' },
      { de: 'Ich interessiere mich für...', tr: '... alanına ilgi duyuyorum.' },
      { de: 'Wann könnte ich anfangen?', tr: 'Ne zaman başlayabilirim?' },
    ],
    lines: [
      { speaker: 'Personalerin', de: 'Guten Tag, Herr Kaya. Schön, dass Sie heute kommen konnten.', tr: 'İyi günler Bay Kaya. Bugün gelebildiğinize sevindim.' },
      { speaker: 'Bewerber', de: 'Guten Tag, Frau Becker. Vielen Dank für die Einladung.', tr: 'İyi günler Bayan Becker. Davet için çok teşekkür ederim.' },
      { speaker: 'Personalerin', de: 'Warum bewerben Sie sich gerade bei unserer Firma?', tr: 'Neden özellikle bizim şirketimize başvuruyorsunuz?' },
      { speaker: 'Bewerber', de: 'Ich bewerbe mich, weil ich mich sehr für Logistik interessiere und Ihre Firma international arbeitet.', tr: 'Başvuruyorum çünkü lojistiğe çok ilgi duyuyorum ve şirketiniz uluslararası çalışıyor.' },
      { speaker: 'Personalerin', de: 'Welche Erfahrungen bringen Sie mit?', tr: 'Hangi tecrübeleri beraberinizde getiriyorsunuz?' },
      { speaker: 'Bewerber', de: 'In der Türkei war ich drei Jahre lang im Büro tätig und habe oft mit Kunden telefoniert.', tr: 'Türkiye’de üç yıl ofiste görev yaptım ve sık sık müşterilerle telefonlaştım.' },
      { speaker: 'Personalerin', de: 'Das klingt sehr gut. Wir melden uns bis Freitag bei Ihnen.', tr: 'Kulağa çok iyi geliyor. Cuma gününe kadar size dönüş yapacağız.' },
    ],
  },
  {
    id: 'a2-d2',
    title: '02. Kiralık Ev Bakma (Wohnungsbesichtigung)',
    context: 'Ev sahibiyle daire özellikleri, yan giderler (Nebenkosten) ve taşınma tarihi konuşma',
    levelNote: 'Sıfat çekimi ("eine helle Wohnung"), Konjunktiv II & Genitiv ("wegen")',
    keyPhrases: [
      { de: 'Wie hoch sind die Nebenkosten?', tr: 'Yan giderler (aidat/ısıtma) ne kadar?' },
      { de: 'Ab wann ist die Wohnung frei?', tr: 'Daire ne zamandan itibaren boş?' },
      { de: 'Die Lage gefällt mir sehr.', tr: 'Konumu çok hoşuma gitti.' },
    ],
    lines: [
      { speaker: 'Vermieter', de: 'Willkommen! Das ist die helle Dreizimmerwohnung im zweiten Stock.', tr: 'Hoş geldiniz! Bu ikinci kattaki aydınlık üç odalı daire.' },
      { speaker: 'Mieterin', de: 'Die große Küche gefällt mir wirklich gut. Wie hoch ist die Warmmiete?', tr: 'Büyük mutfak gerçekten çok hoşuma gitti. Giderler dahil kira ne kadar?' },
      { speaker: 'Vermieter', de: 'Die Kaltmiete beträgt 780 Euro, und die Nebenkosten liegen bei 170 Euro.', tr: 'Çıplak kira 780 Euro, yan giderler ise 170 Euro civarında.' },
      { speaker: 'Mieterin', de: 'Wegen meiner Arbeit wäre es super, wenn ich am ersten Mai einziehen könnte.', tr: 'İşim nedeniyle 1 Mayıs’ta taşınabilsem harika olur.' },
      { speaker: 'Vermieter', de: 'Das passt gut. Bringen Sie bitte Ihren Arbeitsvertrag und die Schufa-Auskunft mit.', tr: 'Bu uygun. Lütfen iş sözleşmenizi ve kredi/borç belgenizi (Schufa) getirin.' },
    ],
  },
  {
    id: 'a2-d3',
    title: '03. Otelde Şikayet & Oda Değişimi',
    context: 'Otel resepsiyonunda gürültü/kalorifer şikayetini kibarca iletip yeni oda isteme',
    levelNote: 'Konjunktiv II ("könnten, hätten, wäre") ve "ob / obwohl"',
    keyPhrases: [
      { de: 'Leider funktioniert ... nicht.', tr: 'Maalesef ... çalışmıyor.' },
      { de: 'Könnten wir ein anderes Zimmer bekommen?', tr: 'Başka bir oda alabilir miyiz acaba?' },
      { de: 'Es tut mir sehr leid.', tr: 'Çok özür dilerim / çok üzgünüm.' },
    ],
    lines: [
      { speaker: 'Gast', de: 'Entschuldigung, ich möchte mich über mein Zimmer beschweren.', tr: 'Affedersiniz, odamla ilgili bir şikayette bulunmak istiyorum.' },
      { speaker: 'Rezeption', de: 'Oh, das tut mir leid. Was ist denn passiert?', tr: 'Ah, çok üzgünüm. Ne oldu acaba?' },
      { speaker: 'Gast', de: 'Obwohl ich die Heizung aufgedreht habe, bleibt das Zimmer kalt. Außerdem ist es zur Straße hin sehr laut.', tr: 'Kaloriferi açmama rağmen oda soğuk kalıyor. Ayrıca cadde tarafı çok gürültülü.' },
      { speaker: 'Rezeption', de: 'Verstehe. Ich schaue sofort nach, ob wir ein ruhigeres Zimmer zum Hof haben.', tr: 'Anlıyorum. Avluya bakan daha sessiz bir odamız olup olmadığına hemen bakıyorum.' },
      { speaker: 'Gast', de: 'Das wäre sehr freundlich. Vielen Dank für Ihre Hilfe!', tr: 'Bu çok nazikçe olur. Yardımınız için çok teşekkür ederim!' },
    ],
  },
  {
    id: 'a2-d4',
    title: '04. Tren Rötarı & Bilet Değişikliği',
    context: 'Tren gecikmesi nedeniyle bağlantıyı kaçırınca danışmada çözüm arama',
    levelNote: 'Weil / deshalb / trotzdem ve Präteritum ("hatte / war")',
    keyPhrases: [
      { de: 'Ich habe meinen Anschlusszug verpasst.', tr: 'Aktarma trenimi kaçırdım.' },
      { de: 'Gilt mein Ticket auch für den nächsten Zug?', tr: 'Biletim bir sonraki tren için de geçerli mi?' },
      { de: 'Auf welchem Gleis fährt er ab?', tr: 'Hangi perondan kalkıyor?' },
    ],
    lines: [
      { speaker: 'Reisender', de: 'Guten Tag! Mein Zug aus Frankfurt hatte 25 Minuten Verspätung, deshalb habe ich den Anschluss nach Hamburg verpasst.', tr: 'İyi günler! Frankfurt’tan gelen trenim 25 dakika rötar yaptı, bu yüzden Hamburg aktarmasını kaçırdım.' },
      { speaker: 'Mitarbeiter', de: 'Kein Problem, zeigen Sie mir bitte kurz Ihre Fahrkarte.', tr: 'Sorun değil, lütfen kısaca biletinizi gösterin.' },
      { speaker: 'Reisender', de: 'Hier bitte. Muss ich eine neue Fahrkarte kaufen, oder gilt diese noch?', tr: 'Buyurun. Yeni bilet almam gerekir mi, yoksa bu hâlâ geçerli mi?' },
      { speaker: 'Mitarbeiter', de: 'Nein, bei Verspätung gilt Ihr Ticket automatisch für den nächsten ICE um 16:15 Uhr auf Gleis 8.', tr: 'Hayır, rötarda biletiniz otomatik olarak saat 16:15’teki 8. perondan kalkacak bir sonraki ICE için geçerlidir.' },
    ],
  },
  {
    id: 'a2-d5',
    title: '05. Doktorda Detaylı Muayene',
    context: 'Şikayetleri ne zamandan beri yaşadığını, alerjilerini ve ilaç kullanımını anlatma',
    levelNote: 'Seit + Dativ, "vor zwei Tagen", emir kipi / "sollen"',
    keyPhrases: [
      { de: 'Seit wann haben Sie die Beschwerden?', tr: 'Şikayetleriniz ne zamandan beri var?' },
      { de: 'Ich bin gegen ... allergisch.', tr: '... karşı alerjim var.' },
      { de: 'Nehmen Sie die Tabletten dreimal täglich.', tr: 'Hapları günde üç kez alın.' },
    ],
    lines: [
      { speaker: 'Ärztin', de: 'Guten Tag, Herr Demir. Was fehlt Ihnen denn?', tr: 'İyi günler Bay Demir. Neyiniz var acaba?' },
      { speaker: 'Patient', de: 'Seit drei Tagen habe ich starke Halsschmerzen und fühle mich sehr müde.', tr: 'Üç gündür şiddetli boğaz ağrım var ve kendimi çok yorgun hissediyorum.' },
      { speaker: 'Ärztin', de: 'Haben Sie auch Fieber gemessen? Und sind Sie gegen bestimmte Medikamente allergisch?', tr: 'Ateşinizi de ölçtünüz mü? Ve belirli ilaçlara karşı alerjiniz var mı?' },
      { speaker: 'Patient', de: 'Gestern Abend hatte ich 38,5 Grad Fieber. Allergien habe ich zum Glück keine.', tr: 'Dün akşam 38,5 derece ateşim vardı. Neyse ki hiç alerjim yok.' },
      { speaker: 'Ärztin', de: 'Es ist eine Erkältung. Ich schreibe Sie bis Freitag krank. Trinken Sie viel Tee und ruhen Sie sich aus!', tr: 'Soğuk algınlığı. Sizi Cuma gününe kadar raporlu yazıyorum. Bol çay için ve dinlenin!' },
    ],
  },
  {
    id: 'a2-d6',
    title: '06. Hafta Sonu Tatil Planlama',
    context: 'İki arkadaşın hava durumunu ve ulaşımı konuşarak hafta sonu gezisi planlaması',
    levelNote: 'Komparativ ("besser / günstiger"), "wenn" ve "um...zu"',
    keyPhrases: [
      { de: 'Was hältst du davon, wenn wir...', tr: 'Eğer ... yaparsak ne dersin?' },
      { de: 'Mit dem Zug ist es bequemer als mit dem Auto.', tr: 'Trenle arabadan daha rahat.' },
      { de: 'Ich freue mich schon darauf!', tr: 'Buna şimdiden çok seviniyorum!' },
    ],
    lines: [
      { speaker: 'Selin', de: 'Hast du am Wochenende schon etwas vor? Das Wetter soll endlich wärmer werden.', tr: 'Hafta sonu için şimdiden bir planın var mı? Hava nihayet daha sıcak olacakmış.' },
      { speaker: 'Tim', de: 'Noch nichts Konkretes. Was hältst du davon, wenn wir an den See fahren?', tr: 'Henüz net bir şey yok. Göle gitmemize ne dersin?' },
      { speaker: 'Selin', de: 'Super Idee! Fahren wir mit dem Auto oder mit dem Zug?', tr: 'Harika fikir! Arabayla mı gidelim yoksa trenle mi?' },
      { speaker: 'Tim', de: 'Mit dem Zug ist es stressfreier und billiger als mit dem Auto, weil wir kein Parkticket brauchen.', tr: 'Trenle arabadan daha stressiz ve daha ucuz, çünkü park biletine ihtiyacımız olmaz.' },
      { speaker: 'Selin', de: 'Stimmt! Dann buche ich gleich die Tickets und bringe Getränke mit.', tr: 'Doğru! O zaman hemen biletleri ayırtıyorum ve içecekleri de ben getiriyorum.' },
    ],
  },
];

export const A2_WRITING_TEMPLATES: WritingTemplate[] = [
  {
    id: 'a2-w1',
    type: 'Goethe A2 Schreiben · Bölüm 2 (Yarı-Resmi Mektup)',
    title: 'Kurstan / İşten Özür Bildirme ve Randevu Değiştirme',
    salutation: 'Sehr geehrte Frau Weber,',
    opening: 'vielen Dank für Ihren Brief. Ich schreibe Ihnen, weil ich am kommenden Donnerstag leider nicht zum Kurs kommen kann.',
    bodyExample: 'An diesem Tag habe ich einen wichtigen Termin beim Arzt, den ich nicht verschieben konnte. Könnten Sie mir bitte die Hausaufgaben per E-Mail schicken? Am Montag bin ich wieder da.',
    closing: 'Vielen Dank im Voraus.\nMit freundlichen Grüßen\nEmre Kaya',
    tip: 'Goethe A2’de verilen 3 maddeyi ("neden", "ödev/bilgi ricası", "ne zaman döneceğin") eksiksiz yaz ve resmi hitap (Sie) kullan.',
  },
  {
    id: 'a2-w2',
    type: 'Goethe A2 Schreiben · Bölüm 1 (Kişisel Mesaj / SMS / E-Posta)',
    title: 'Yeni Daireye Taşınma & Arkadaşı Davet Etme',
    salutation: 'Liebe Anna,',
    opening: 'wie geht es dir? Stell dir vor: Letzte Woche bin ich endlich in meine neue Wohnung umgezogen!',
    bodyExample: 'Die Wohnung hat zwei helle Zimmer und einen kleinen Balkon, deshalb fühle ich mich hier sehr wohl. Am Samstag möchte ich eine kleine Party machen. Hast du um 18 Uhr Zeit? Du kannst gern deinen Freund mitbringen.',
    closing: 'Ich freue mich auf deine Antwort!\nViele Grüße\nMerve',
    tip: 'Samimi mektupta "du/ihr" kullan; en az bir bağlaç ("weil", "deshalb", "wenn") eklemek puanını yükseltir.',
  },
];
