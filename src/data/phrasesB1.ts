export type PhraseB1Category =
  | 'Tümü'
  | 'Fikir & Tartışma'
  | 'İş & Kariyer'
  | 'Resmi İşlemler & Banka'
  | 'Günlük & Sosyal Yaşam'
  | 'Sağlık & Şikayet'
  | 'Sınav Redemittel';

export interface EverydayPhraseB1 {
  id: string;
  category: Exclude<PhraseB1Category, 'Tümü'>;
  de: string;
  pronunciation: string;
  tr: string;
  note?: string;
}

export const EVERYDAY_PHRASES_B1: EverydayPhraseB1[] = [
  // Fikir & Tartışma (8)
  {
    id: 'b1p1',
    category: 'Fikir & Tartışma',
    de: 'Meiner Meinung nach ist das eine sinnvolle Lösung.',
    pronunciation: 'Mayner maynung nah ist das ayne zinfolle lözung.',
    tr: 'Bana göre bu mantıklı bir çözüm.',
    note: 'Goethe B1 konuşma ve yazma sınavında en temel görüş bildirme kalıbı.',
  },
  {
    id: 'b1p2',
    category: 'Fikir & Tartışma',
    de: 'Ich bin davon überzeugt, dass man täglich üben sollte.',
    pronunciation: 'İh bin dafon übertsoykt, das man teglih übın zolte.',
    tr: 'Her gün pratik yapılması gerektiğine kesinlikle inanıyorum.',
  },
  {
    id: 'b1p3',
    category: 'Fikir & Tartışma',
    de: 'Einerseits spart man Zeit, andererseits kostet es mehr Geld.',
    pronunciation: 'Aynerzayts şpart man tsayt, andererzayts kostet es meyr gelt.',
    tr: 'Bir yandan zaman kazanılıyor, diğer yandan daha fazla paraya mal oluyor.',
  },
  {
    id: 'b1p4',
    category: 'Fikir & Tartışma',
    de: 'Da muss ich Ihnen leider widersprechen.',
    pronunciation: 'Da mus ih inın layder viderşprehın.',
    tr: 'Bu konuda size maalesef katılmıyorum (itiraz etmek zorundayım).',
  },
  {
    id: 'b1p5',
    category: 'Fikir & Tartışma',
    de: 'Ich stimme dir vollkommen zu.',
    pronunciation: 'İh ştimme dir folkomen tsu.',
    tr: 'Sana tamamen katılıyorum.',
  },
  {
    id: 'b1p6',
    category: 'Fikir & Tartışma',
    de: 'Aus meiner Sicht spielen die Kosten eine große Rolle.',
    pronunciation: 'Aus mayner ziht şpilen di kosten ayne grose rolle.',
    tr: 'Benim açımdan maliyetler büyük bir rol oynuyor.',
  },
  {
    id: 'b1p7',
    category: 'Fikir & Tartışma',
    de: 'Im Vergleich zu früher hat sich vieles verändert.',
    pronunciation: 'İm ferglayh tsu früer hat zih files ferendert.',
    tr: 'Eskisine kıyasla pek çok şey değişti.',
  },
  {
    id: 'b1p8',
    category: 'Fikir & Tartışma',
    de: 'Zusammenfassend lässt sich sagen, dass die Vorteile überwiegen.',
    pronunciation: 'Tsuzamenfasent lest zih zagen, das di fortayle übervigen.',
    tr: 'Özetle, avantajların ağır bastığı söylenebilir.',
  },

  // İş & Kariyer (8)
  {
    id: 'b1p9',
    category: 'İş & Kariyer',
    de: 'Ich möchte mich auf die ausgeschriebene Stelle bewerben.',
    pronunciation: 'İh möhte mih auf di aus-geşribene ştelle beverbın.',
    tr: 'İlan edilen pozisyona başvurmak istiyorum.',
    note: 'sich bewerben auf + Akkusativ.',
  },
  {
    id: 'b1p10',
    category: 'İş & Kariyer',
    de: 'Ich verfüge über dreijährige Berufserfahrung im Kundenservice.',
    pronunciation: 'İh ferfüge über dray-yerige berufs-erfarung im kunden-zörvis.',
    tr: 'Müşteri hizmetlerinde üç yıllık mesleki deneyime sahibim.',
  },
  {
    id: 'b1p11',
    category: 'İş & Kariyer',
    de: 'Könnten wir die Besprechung auf Donnerstag verschieben?',
    pronunciation: 'Köntın vir di beşprehung auf donerstag ferşibın?',
    tr: 'Toplantıyı Perşembe gününe erteleyebilir miyiz?',
  },
  {
    id: 'b1p12',
    category: 'İş & Kariyer',
    de: 'Ich übernehme gerne die Verantwortung für dieses Projekt.',
    pronunciation: 'İh überneme gerne di ferantvortung für dizes proyekt.',
    tr: 'Bu projenin sorumluluğunu memnuniyetle üstlenirim.',
  },
  {
    id: 'b1p13',
    category: 'İş & Kariyer',
    de: 'Zu meinen Stärken gehören Teamfähigkeit und Zuverlässigkeit.',
    pronunciation: 'Tsu maynen şterkın gehören tim-fehihkayt unt tsuferlesihkayt.',
    tr: 'Güçlü yönlerim arasında ekip çalışmasına yatkınlık ve güvenilirlik yer alır.',
  },
  {
    id: 'b1p14',
    category: 'İş & Kariyer',
    de: 'Könnten Sie mir bitte die Unterlagen im Anhang zuschicken?',
    pronunciation: 'Köntın zi mir bitte di unterlagen im anhang tsuşikın?',
    tr: 'Eklerdeki belgeleri bana gönderebilir misiniz lütfen?',
  },
  {
    id: 'b1p15',
    category: 'İş & Kariyer',
    de: 'Ich arbeite sowohl selbstständig als auch gerne im Team.',
    pronunciation: 'İh arbayte zovol zelpst-ştendih als auh gerne im tim.',
    tr: 'Hem bağımsız olarak hem de ekip içinde severek çalışırım.',
  },
  {
    id: 'b1p16',
    category: 'İş & Kariyer',
    de: 'Ab wann könnte ich die neue Position antreten?',
    pronunciation: 'Ap van könte ih di noye pozitsyon antretın?',
    tr: 'Yeni göreve ne zamandan itibaren başlayabilirim?',
  },

  // Resmi İşlemler & Banka (8)
  {
    id: 'b1p17',
    category: 'Resmi İşlemler & Banka',
    de: 'Ich möchte meinen Wohnsitz beim Bürgeramt anmelden.',
    pronunciation: 'İh möhte maynen vonzits baym bürgeramt anmeldın.',
    tr: 'Belediye nüfus dairesinde ikametgahımı kaydettirmek istiyorum.',
  },
  {
    id: 'b1p18',
    category: 'Resmi İşlemler & Banka',
    de: 'Welche Unterlagen muss ich für den Antrag mitbringen?',
    pronunciation: 'Velhe unterlagen mus ih für den antrak mitbringın?',
    tr: 'Başvuru için hangi belgeleri yanımda getirmeliyim?',
  },
  {
    id: 'b1p19',
    category: 'Resmi İşlemler & Banka',
    de: 'Könnten Sie mir bitte eine Bestätigung darüber ausstellen?',
    pronunciation: 'Köntın zi mir bitte ayne beştetigung darüba aus-ştellın?',
    tr: 'Bununla ilgili bana bir onay belgesi düzenleyebilir misiniz?',
  },
  {
    id: 'b1p20',
    category: 'Resmi İşlemler & Banka',
    de: 'Ich möchte meinen Mietvertrag fristgerecht kündigen.',
    pronunciation: 'İh möhte maynen mitfertrak frist-gereht kündigın.',
    tr: 'Kira sözleşmemi yasal süresine uygun şekilde feshetmek istiyorum.',
  },
  {
    id: 'b1p21',
    category: 'Resmi İşlemler & Banka',
    de: 'Die Gebühr wurde versehentlich doppelt abgebucht.',
    pronunciation: 'Di gebür vurde ferzehentlih doppelt apgebuht.',
    tr: 'Ücret yanlışlıkla hesaptan iki kez çekilmiş.',
  },
  {
    id: 'b1p22',
    category: 'Resmi İşlemler & Banka',
    de: 'Ich beantrage eine Verlängerung meines Aufenthaltstitels.',
    pronunciation: 'İh beantrage ayne ferlengerung maynes aufenthalts-titels.',
    tr: 'Oturum iznimin uzatılması için başvuruda bulunuyorum.',
  },
  {
    id: 'b1p23',
    category: 'Resmi İşlemler & Banka',
    de: 'Bitte teilen Sie mir mit, bis wann die Frist läuft.',
    pronunciation: 'Bitte taylen zi mir mit, bis van di frist loyft.',
    tr: 'Sürenin ne zamana kadar geçerli olduğunu lütfen bana bildirin.',
  },
  {
    id: 'b1p24',
    category: 'Resmi İşlemler & Banka',
    de: 'Ich habe leider vergessen, die Rechnung rechtzeitig zu überweisen.',
    pronunciation: 'İh habe layder fergessın, di rehnung reht-tsaytih tsu übervayzın.',
    tr: 'Maalesef faturayı zamanında havale etmeyi unuttum.',
  },

  // Günlük & Sosyal Yaşam (8)
  {
    id: 'b1p25',
    category: 'Günlük & Sosyal Yaşam',
    de: 'Es tut mir leid, dass ich dich nicht rechtzeitig informiert habe.',
    pronunciation: 'Es tut mir layt, das ih dih niht reht-tsaytih informirt habe.',
    tr: 'Seni zamanında bilgilendiremediğim için üzgünüm.',
  },
  {
    id: 'b1p26',
    category: 'Günlük & Sosyal Yaşam',
    de: 'Hättest du nächste Woche Lust, gemeinsam etwas zu unternehmen?',
    pronunciation: 'Hettest du nehste vohe lust, gemaynzam etvas tsu unternehmen?',
    tr: 'Gelecek hafta birlikte bir şeyler yapmaya ne dersin?',
  },
  {
    id: 'b1p27',
    category: 'Günlük & Sosyal Yaşam',
    de: 'Obwohl wir wenig Zeit hatten, war der Ausflug unvergesslich.',
    pronunciation: 'Opvol vir venih tsayt hattın, var der ausfluk unfergesslih.',
    tr: 'Az vaktimiz olmasına rağmen gezi unutulmazdı.',
  },
  {
    id: 'b1p28',
    category: 'Günlük & Sosyal Yaşam',
    de: 'Nachdem ich meine Arbeit erledigt hatte, ging ich spazieren.',
    pronunciation: 'Nahdem ih mayne arbayt erledikt hatte, ging ih şpatsiren.',
    tr: 'İşimi hallettikten sonra yürüyüşe çıktım.',
  },
  {
    id: 'b1p29',
    category: 'Günlük & Sosyal Yaşam',
    de: 'Ich freue mich schon sehr auf unser Wiedersehen.',
    pronunciation: 'İh froye mih şon zeyr auf unzer viderzeyen.',
    tr: 'Yeniden görüşmemizi şimdiden dört gözle bekliyorum.',
  },
  {
    id: 'b1p30',
    category: 'Günlük & Sosyal Yaşam',
    de: 'Könntest du mir vielleicht einen Gefallen tun?',
    pronunciation: 'Köntest du mir filayht aynen gefallen tun?',
    tr: 'Bana acaba bir iyilik yapabilir misin?',
  },
  {
    id: 'b1p31',
    category: 'Günlük & Sosyal Yaşam',
    de: 'An deiner Stelle würde ich das Angebot sofort annehmen.',
    pronunciation: 'An dayner ştelle vürde ih das angebot zofort annemen.',
    tr: 'Senin yerinde olsam teklifi hemen kabul ederdim.',
  },
  {
    id: 'b1p32',
    category: 'Günlük & Sosyal Yaşam',
    de: 'Statt zu Hause zu bleiben, sollten wir lieber Sport treiben.',
    pronunciation: 'Ştat tsu hauze tsu blaybın, zolten vir liber şport traybın.',
    tr: 'Evde kalmak yerine spor yapsak daha iyi olur.',
  },

  // Sağlık & Şikayet (8)
  {
    id: 'b1p33',
    category: 'Sağlık & Şikayet',
    de: 'Seit drei Tagen leide ich unter starken Rückenschmerzen.',
    pronunciation: 'Zayt dray tagen layde ih unter ştarken rükken-şmertsın.',
    tr: 'Üç gündür şiddetli sırt ağrısı çekiyorum.',
  },
  {
    id: 'b1p34',
    category: 'Sağlık & Şikayet',
    de: 'Können Sie mir dafür ein wirksames Medikament verschreiben?',
    pronunciation: 'Könnın zi mir dafür ayn virkzames medikament ferşraybın?',
    tr: 'Bunun için bana etkili bir ilaç yazabilir misiniz?',
  },
  {
    id: 'b1p35',
    category: 'Sağlık & Şikayet',
    de: 'Ich möchte mich über die ständige Lärmbelästigung beschweren.',
    pronunciation: 'İh möhte mih über di ştendige lerm-belestigung beşveren.',
    tr: 'Sürekli gürültü rahatsızlığı hakkında şikayette bulunmak istiyorum.',
  },
  {
    id: 'b1p36',
    category: 'Sağlık & Şikayet',
    de: 'Die Heizung im Schlafzimmer funktioniert seit gestern nicht mehr.',
    pronunciation: 'Di haytsung im şlaf-tsimmer funktsiyonirt zayt gestern niht meyr.',
    tr: 'Yatak odasındaki kalorifer dünden beri artık çalışmıyor.',
  },
  {
    id: 'b1p37',
    category: 'Sağlık & Şikayet',
    de: 'Falls das Problem nicht behoben wird, muss ich die Miete mindern.',
    pronunciation: 'Fals das problem niht behobın virt, mus ih di mite mindern.',
    tr: 'Sorun giderilmezse kirada indirim talep etmek zorunda kalacağım.',
  },
  {
    id: 'b1p38',
    category: 'Sağlık & Şikayet',
    de: 'Muss ich vor der Untersuchung nüchtern bleiben?',
    pronunciation: 'Mus ih for der unterzuhung nühtern blaybın?',
    tr: 'Muayeneden önce aç karnına mı kalmalıyım?',
  },
  {
    id: 'b1p39',
    category: 'Sağlık & Şikayet',
    de: 'Die Qualität entspricht leider nicht der Beschreibung.',
    pronunciation: 'Di kvaliteet entşpriht layder niht der beşraybung.',
    tr: 'Kalite maalesef açıklamayla uyuşmuyor.',
  },
  {
    id: 'b1p40',
    category: 'Sağlık & Şikayet',
    de: 'Ich bitte Sie um eine schnelle Lösung bis Ende dieser Woche.',
    pronunciation: 'İh bitte zi um ayne şnelle lözung bis ende dizer vohe.',
    tr: 'Bu haftanın sonuna kadar sizden hızlı bir çözüm rica ediyorum.',
  },

  // Sınav Redemittel (8)
  {
    id: 'b1p41',
    category: 'Sınav Redemittel',
    de: 'Ich schlage vor, dass wir uns zuerst um das Essen kümmern.',
    pronunciation: 'İh şlage for, das vir uns tsu-erst um das essen kümmern.',
    tr: 'Öncelikle yemek işiyle ilgilenmemizi öneriyorum.',
    note: 'Goethe B1 Sprechen Teil 1 (Ortak Planlama) için altın öneri kalıbı.',
  },
  {
    id: 'b1p42',
    category: 'Sınav Redemittel',
    de: 'Das ist ein guter Punkt, allerdings sollten wir auch an die Kosten denken.',
    pronunciation: 'Das ist ayn guter punkt, allerdings zolten vir auh an di kosten denkın.',
    tr: 'Bu iyi bir nokta; ancak maliyetleri de düşünmeliyiz.',
  },
  {
    id: 'b1p43',
    category: 'Sınav Redemittel',
    de: 'In meiner Präsentation geht es heute um das Thema Umweltschutz.',
    pronunciation: 'İn mayner prezentatsyon geyt es hoyte um das tema umvelt-şuts.',
    tr: 'Bugünkü sunumum çevre koruma konusuyla ilgilidir.',
    note: 'Goethe B1 Sprechen Teil 2 (Sunum) açılış cümlesi.',
  },
  {
    id: 'b1p44',
    category: 'Sınav Redemittel',
    de: 'In meinem Heimatland ist die Situation etwas anders.',
    pronunciation: 'İn maynem haymat-lant ist di zituatsyon etvas anders.',
    tr: 'Benim ülkemde durum biraz farklıdır.',
  },
  {
    id: 'b1p45',
    category: 'Sınav Redemittel',
    de: 'Zum Schluss möchte ich mich für Ihre Aufmerksamkeit bedanken.',
    pronunciation: 'Tsum şlus möhte ih mih für ire aufmerkzamkayt bedankın.',
    tr: 'Son olarak dikkatiniz için teşekkür etmek istiyorum.',
  },
  {
    id: 'b1p46',
    category: 'Sınav Redemittel',
    de: 'Ein wichtiger Vorteil besteht darin, dass man flexibel bleibt.',
    pronunciation: 'Ayn vihtiger fortayl beşteyt darin, das man fleksibel blaypt.',
    tr: 'Önemli bir avantajı insanın esnek kalabilmesidir.',
  },
  {
    id: 'b1p47',
    category: 'Sınav Redemittel',
    de: 'Können wir uns darauf einigen, am Samstag um 10 Uhr zu starten?',
    pronunciation: 'Könnın vir uns darauf aynigın, am zamstak um tsen ur tsu ştartın?',
    tr: 'Cumartesi saat 10’da başlama konusunda anlaşabilir miyiz?',
  },
  {
    id: 'b1p48',
    category: 'Sınav Redemittel',
    de: 'Vielen Dank im Voraus für Ihr Verständnis und Ihre Mühe.',
    pronunciation: 'Filen dank im foraus für ir ferştentnis unt ire müe.',
    tr: 'Anlayışınız ve emeğiniz için şimdiden çok teşekkür ederim.',
  },
];
