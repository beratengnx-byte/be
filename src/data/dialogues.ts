export interface DialogueLine {
  speaker: string;
  de: string;
  tr: string;
}

export interface DialogueScenario {
  id: string;
  title: string;
  context: string;
  levelNote: string;
  keyPhrases: { de: string; tr: string }[];
  lines: DialogueLine[];
}

export const DIALOGUE_SCENARIOS: DialogueScenario[] = [
  {
    id: 'd1',
    title: '01. Kafe & Fırında Sipariş',
    context: 'Sabah kahvaltısı için kafede sipariş verme ve hesap isteme',
    levelNote: 'Resmi (Sie) & Kibar istek ("Ich möchte / Ich hätte gern")',
    keyPhrases: [
      { de: 'Ich hätte gern...', tr: '... almak istiyorum / rica ediyorum' },
      { de: 'Sonst noch etwas?', tr: 'Başka bir şey ister misiniz?' },
      { de: 'Die Rechnung, bitte.', tr: 'Hesap, lütfen.' },
    ],
    lines: [
      { speaker: 'Kellnerin', de: 'Guten Morgen! Was möchten Sie bitte?', tr: 'Günaydın! Ne arzu edersiniz?' },
      { speaker: 'Kunde', de: 'Guten Morgen! Ich hätte gern einen Kaffee mit Milch und ein Käsebrötchen.', tr: 'Günaydın! Sütlü bir kahve ve peynirli bir sandviç ekmeği rica ediyorum.' },
      { speaker: 'Kellnerin', de: 'Gern. Sonst noch etwas?', tr: 'Memnuniyetle. Başka bir şey ister misiniz?' },
      { speaker: 'Kunde', de: 'Ja, ein Glas stilles Wasser bitte. Was kostet das zusammen?', tr: 'Evet, bir bardak gazsız su lütfen. Toplam ne kadar tutuyor?' },
      { speaker: 'Kellnerin', de: 'Das macht zusammen sechs Euro fünfzig.', tr: 'Toplam altı euro elli cent yapıyor.' },
      { speaker: 'Kunde', de: 'Hier, sieben Euro. Stimmt so, danke!', tr: 'Buyurun, yedi euro. Üstü kalsın, teşekkürler!' },
    ],
  },
  {
    id: 'd2',
    title: '02. Yeni Biriyle Tanışma',
    context: 'Dil kursunun ilk gününde iki öğrencinin tanışması',
    levelNote: 'Samimi (du) & Köken / Dil / Meslek kalıpları',
    keyPhrases: [
      { de: 'Woher kommst du?', tr: 'Nerelisin? (Nereden geliyorsun?)' },
      { de: 'Seit wann bist du hier?', tr: 'Ne zamandır buradasın?' },
      { de: 'Freut mich!', tr: 'Memnun oldum!' },
    ],
    lines: [
      { speaker: 'Lukas', de: 'Hallo! Ich bin Lukas. Wie heißt du?', tr: 'Merhaba! Ben Lukas. Senin adın ne?' },
      { speaker: 'Merve', de: 'Hallo Lukas, ich heiße Merve. Freut mich!', tr: 'Merhaba Lukas, benim adım Merve. Memnun oldum!' },
      { speaker: 'Lukas', de: 'Woher kommst du, Merve?', tr: 'Nerelisin Merve?' },
      { speaker: 'Merve', de: 'Ich komme aus der Türkei, aus Izmir. Und du?', tr: 'Türkiye’den, İzmir’den geliyorum. Ya sen?' },
      { speaker: 'Lukas', de: 'Ich komme aus Österreich. Seit wann wohnst du in Berlin?', tr: 'Avusturya’dan geliyorum. Ne zamandır Berlin’de yaşıyorsun?' },
      { speaker: 'Merve', de: 'Erst seit zwei Monaten. Ich lerne jeden Tag Deutsch.', tr: 'Henüz iki aydır. Her gün Almanca öğreniyorum.' },
    ],
  },
  {
    id: 'd3',
    title: '03. Doktordan Randevu Alma',
    context: 'Telefonla muayenehaneyi arayıp randevu oluşturma',
    levelNote: 'Zaman edatları ("am", "um") ve telefon kalıpları',
    keyPhrases: [
      { de: 'Ich brauche einen Termin.', tr: 'Bir randevuya ihtiyacım var.' },
      { de: 'Haben Sie am Donnerstag Zeit?', tr: 'Perşembe günü vaktiniz var mı?' },
      { de: 'Das passt mir gut.', tr: 'Bu bana çok uygun.' },
    ],
    lines: [
      { speaker: 'Praxis', de: 'Praxis Dr. Weber, guten Tag!', tr: 'Dr. Weber muayenehanesi, iyi günler!' },
      { speaker: 'Patient', de: 'Guten Tag, hier spricht Can Yılmaz. Ich brauche bitte einen Termin.', tr: 'İyi günler, ben Can Yılmaz. Lütfen bir randevuya ihtiyacım var.' },
      { speaker: 'Praxis', de: 'Haben Sie am Donnerstag um zehn Uhr dreißig Zeit?', tr: 'Perşembe günü saat on buçukta vaktiniz var mı?' },
      { speaker: 'Patient', de: 'Am Donnerstag vormittags muss ich leider arbeiten. Geht es am Freitag?', tr: 'Perşembe öğleden önce maalesef çalışmak zorundayım. Cuma olur mu?' },
      { speaker: 'Praxis', de: 'Ja, am Freitag um fünfzehn Uhr haben wir noch einen Termin frei.', tr: 'Evet, Cuma günü saat üçte hâlâ boş bir randevumuz var.' },
      { speaker: 'Patient', de: 'Super, das passt mir sehr gut. Vielen Dank!', tr: 'Harika, bu bana çok uygun. Çok teşekkür ederim!' },
    ],
  },
  {
    id: 'd4',
    title: '04. Tren Garında Yol & Bilet Sorma',
    context: 'Bilet gişesinde tren saatini, peronu ve bilet fiyatını sorma',
    levelNote: 'Ayrılabilen fiiller ("abfahren", "umsteigen") ve yer-yön',
    keyPhrases: [
      { de: 'Einmal nach..., bitte.', tr: 'Tek gidiş ... bileti, lütfen.' },
      { de: 'Muss ich umsteigen?', tr: 'Aktarma yapmam gerekiyor mu?' },
      { de: 'Von welchem Gleis fährt der Zug ab?', tr: 'Tren hangi perondan kalkıyor?' },
    ],
    lines: [
      { speaker: 'Reisender', de: 'Entschuldigung, ich möchte eine Fahrkarte nach Frankfurt, hin und zurück.', tr: 'Affedersiniz, Frankfurt’a gidiş-dönüş bir bilet istiyorum.' },
      { speaker: 'Mitarbeiter', de: 'Wann möchten Sie fahren? Heute?', tr: 'Ne zaman gitmek istiyorsunuz? Bugün mü?' },
      { speaker: 'Reisender', de: 'Ja, mit dem nächsten Zug. Muss ich umsteigen?', tr: 'Evet, bir sonraki trenle. Aktarma yapmam gerekiyor mu?' },
      { speaker: 'Mitarbeiter', de: 'Nein, der ICE fährt direkt nach Frankfurt. Er fährt um elf Uhr zwanzig ab.', tr: 'Hayır, ICE treni doğrudan Frankfurt’a gidiyor. Saat 11:20’de kalkıyor.' },
      { speaker: 'Reisender', de: 'Und von welchem Gleis fährt der Zug ab?', tr: 'Ve tren hangi perondan kalkıyor?' },
      { speaker: 'Mitarbeiter', de: 'Von Gleis vier. Gute Reise!', tr: '4. perondan. İyi yolculuklar!' },
    ],
  },
  {
    id: 'd5',
    title: '05. Süpermarkette & Pazarlık / Alışveriş',
    context: 'Ürün yerini sorma ve farklı gramaj/adet isteme',
    levelNote: 'Akkusativ ve sayılabilir / sayılamayan miktarlar',
    keyPhrases: [
      { de: 'Wo finde ich...?', tr: '... nerede bulabilirim?' },
      { de: 'Ich nehme ein Kilo...', tr: 'Bir kilo ... alıyorum.' },
      { de: 'Zahlen Sie bar oder mit Karte?', tr: 'Nakit mi kartla mı ödüyorsunuz?' },
    ],
    lines: [
      { speaker: 'Kundin', de: 'Entschuldigung, wo finde ich frisches Obst und Gemüse?', tr: 'Affedersiniz, taze meyve ve sebzeyi nerede bulabilirim?' },
      { speaker: 'Verkäufer', de: 'Gleich rechts neben der Bäckerei. Kann ich Ihnen helfen?', tr: 'Hemen sağda fırının yanında. Size yardımcı olabilir miyim?' },
      { speaker: 'Kundin', de: 'Ja, ich nehme bitte ein Kilo Äpfel und fünf Bananen.', tr: 'Evet, lütfen bir kilo elma ve beş muz alıyorum.' },
      { speaker: 'Verkäufer', de: 'Alles klar. Möchten Sie eine Tüte?', tr: 'Tamamdır. Poşet ister misiniz?' },
      { speaker: 'Kundin', de: 'Nein danke, ich habe meine eigene Tasche. Ich zahle mit Karte.', tr: 'Hayır teşekkürler, kendi çantam var. Kartla ödüyorum.' },
    ],
  },
  {
    id: 'd6',
    title: '06. Kiralık Daire Hakkında Konuşma',
    context: 'Ev sahibiyle dairenin odaları ve kirası hakkında görüşme',
    levelNote: '"es gibt + Akkusativ", sıfatlar ve daire kelimeleri',
    keyPhrases: [
      { de: 'Wie hoch ist die Miete?', tr: 'Kira ne kadar?' },
      { de: 'Gibt es einen Balkon?', tr: 'Balkon var mı?' },
      { de: 'Die Wohnung ist hell und ruhig.', tr: 'Daire aydınlık ve sakin.' },
    ],
    lines: [
      { speaker: 'Mieter', de: 'Guten Tag! Die Wohnung gefällt mir sehr. Wie groß ist sie?', tr: 'İyi günler! Daire çok hoşuma gitti. Kaç metrekare?' },
      { speaker: 'Vermieter', de: 'Sie hat siebzig Quadratmeter, zwei Schlafzimmer, ein Wohnzimmer und eine Küche.', tr: 'Yetmiş metrekare; iki yatak odası, bir salon ve bir mutfağı var.' },
      { speaker: 'Mieter', de: 'Gibt es auch einen Balkon?', tr: 'Balkon da var mı?' },
      { speaker: 'Vermieter', de: 'Ja, einen kleinen Balkon zum Garten. Die Wohnung ist sehr ruhig.', tr: 'Evet, bahçeye bakan küçük bir balkon var. Daire çok sakin.' },
      { speaker: 'Mieter', de: 'Wie hoch ist die Miete pro Monat?', tr: 'Aylık kira ne kadar?' },
      { speaker: 'Vermieter', de: 'Siebenhundertfünfzig Euro warm, inklusive Heizung.', tr: 'Isınma dahil aylık yedi yüz elli euro.' },
    ],
  },
];

export interface WritingTemplate {
  id: string;
  type: string;
  title: string;
  salutation: string;
  opening: string;
  bodyExample: string;
  closing: string;
  tip: string;
}

export const WRITING_TEMPLATES: WritingTemplate[] = [
  {
    id: 'w1',
    type: 'Gayriresmi (Arkadaşa — du)',
    title: 'Arkadaşını Doğum Gününe Davet Etme (Goethe A1 Örneği)',
    salutation: 'Liebe Anna, / Lieber Lukas,',
    opening: 'wie geht es dir? Mir geht es gut.',
    bodyExample:
      'Am Samstag habe ich Geburtstag. Ich mache eine kleine Party zu Hause. Die Party beginnt um 19 Uhr. Kannst du kommen? Bitte schreib mir bald!',
    closing: 'Viele Grüße\nDein / Deine [Adın]',
    tip: 'Kadın arkadaşına "Liebe + İsim", erkek arkadaşına "Lieber + İsim" yazılır. Selamlamadan sonra virgül konur ve sonraki satır küçük harfle başlar.',
  },
  {
    id: 'w2',
    type: 'Resmi (Kuruma / Otele — Sie)',
    title: 'Otel Odası Ayırtma veya Kurs Bilgisi İsteme',
    salutation: 'Sehr geehrte Damen und Herren,',
    opening: 'ich möchte vom 10. bis 15. Juli ein Einzelzimmer mit Frühstück buchen.',
    bodyExample:
      'Ich komme am 10. Juli um 16 Uhr an. Wie viel kostet das Zimmer pro Nacht? Bitte senden Sie mir eine kurze Antwort.',
    closing: 'Mit freundlichen Grüßen\n[Adın Soyadın]',
    tip: 'Resmi e-postalarda "du" yerine daima büyük S ile "Sie" ve "Ihr/Ihre" kullanılır. Kapanışta "Mit freundlichen Grüßen" standarttır.',
  },
];
