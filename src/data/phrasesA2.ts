export type A2PhraseCategory =
  | 'Tümü'
  | 'Fikir Belirtme & Tartışma'
  | 'Şikayet & Kibar Rica'
  | 'İş & Randevu'
  | 'Seyahat & Konaklama'
  | 'Geçmiş & Planlar'
  | 'Duygular & Tebrik';

export interface A2EverydayPhrase {
  id: string;
  category: Exclude<A2PhraseCategory, 'Tümü'>;
  de: string;
  pronunciation: string;
  tr: string;
  note?: string;
}

export const A2_EVERYDAY_PHRASES: A2EverydayPhrase[] = [
  // Fikir Belirtme & Tartışma (8)
  {
    id: 'a2ph1',
    category: 'Fikir Belirtme & Tartışma',
    de: 'Ich finde, dass das eine gute Idee ist.',
    pronunciation: 'İh finde, das das ayne gute ide ist.',
    tr: 'Bunun iyi bir fikir olduğunu düşünüyorum.',
    note: '"dass" yan cümlesinde çekimli fiil ("ist") en sona gider.',
  },
  {
    id: 'a2ph2',
    category: 'Fikir Belirtme & Tartışma',
    de: 'Meiner Meinung nach ist das zu teuer.',
    pronunciation: 'Mayna maynung nah ist das tsu toya.',
    tr: 'Benim fikrime göre bu çok pahalı.',
    note: '"Meiner Meinung nach" 1. sırada, fiil hemen 2. sırada.',
  },
  {
    id: 'a2ph3',
    category: 'Fikir Belirtme & Tartışma',
    de: 'Da bin ich ganz deiner Meinung.',
    pronunciation: 'Da bin ih gants dayna maynung.',
    tr: 'Bu konuda seninle tamamen aynı fikirdeyim.',
  },
  {
    id: 'a2ph4',
    category: 'Fikir Belirtme & Tartışma',
    de: 'Das stimmt zwar, aber es gibt ein Problem.',
    pronunciation: 'Das ştimt tsvar, aba es gibt ayn problem.',
    tr: 'Bu gerçi doğru ama bir sorun var.',
  },
  {
    id: 'a2ph5',
    category: 'Fikir Belirtme & Tartışma',
    de: 'Ich bin mir nicht sicher, ob das klappt.',
    pronunciation: 'İh bin mir niht ziha, ob das klapt.',
    tr: 'Bunun işe yarayıp yaramayacağından emin değilim.',
  },
  {
    id: 'a2ph6',
    category: 'Fikir Belirtme & Tartışma',
    de: 'Das hängt vom Wetter ab.',
    pronunciation: 'Das hengt fom veta ap.',
    tr: 'Bu hava durumuna bağlı.',
    note: '"abhängen von + Dativ"',
  },
  {
    id: 'a2ph7',
    category: 'Fikir Belirtme & Tartışma',
    de: 'Einerseits ist es praktisch, andererseits teuer.',
    pronunciation: 'Aynazayts ist es praktiş, andarazayts toya.',
    tr: 'Bir yandan pratik, diğer yandan pahalı.',
  },
  {
    id: 'a2ph8',
    category: 'Fikir Belirtme & Tartışma',
    de: 'Ich interessiere mich sehr für Technik.',
    pronunciation: 'İh interesire mih zer für tehnik.',
    tr: 'Teknolojiye çok ilgi duyuyorum.',
  },

  // Şikayet & Kibar Rica (8)
  {
    id: 'a2ph9',
    category: 'Şikayet & Kibar Rica',
    de: 'Könnten Sie mir bitte dabei helfen?',
    pronunciation: 'Köntın zi mir bite dabay helfen?',
    tr: 'Bu konuda bana yardımcı olabilir misiniz acaba?',
    note: 'Konjunktiv II ile ekstra kibar rica.',
  },
  {
    id: 'a2ph10',
    category: 'Şikayet & Kibar Rica',
    de: 'Ich hätte gern ein Zimmer mit Balkon.',
    pronunciation: 'İh hete gern ayn tsima mit balkon.',
    tr: 'Balkonlu bir oda rica ediyorum.',
  },
  {
    id: 'a2ph11',
    category: 'Şikayet & Kibar Rica',
    de: 'Leider funktioniert die Heizung nicht.',
    pronunciation: 'Layda funktsiyonirt di haytsung niht.',
    tr: 'Maalesef kalorifer çalışmıyor.',
  },
  {
    id: 'a2ph12',
    category: 'Şikayet & Kibar Rica',
    de: 'Es tut mir leid, aber ich bin unzufrieden.',
    pronunciation: 'Es tut mir layt, aba ih bin untsufriden.',
    tr: 'Üzgünüm ama memnun değilim.',
  },
  {
    id: 'a2ph13',
    category: 'Şikayet & Kibar Rica',
    de: 'Wären Sie so freundlich, das zu prüfen?',
    pronunciation: 'Verın zi zo froyndlih, das tsu prüfen?',
    tr: 'Bunu kontrol etme nezaketini gösterir misiniz?',
  },
  {
    id: 'a2ph14',
    category: 'Şikayet & Kibar Rica',
    de: 'Ich möchte mich über den Lärm beschweren.',
    pronunciation: 'İh möhte mih üba den lerm beşveren.',
    tr: 'Gürültü hakkında şikayette bulunmak istiyorum.',
    note: '"sich beschweren über + Akkusativ"',
  },
  {
    id: 'a2ph15',
    category: 'Şikayet & Kibar Rica',
    de: 'Könnten wir das Problem schnell lösen?',
    pronunciation: 'Köntın vir das problem şnel lözen?',
    tr: 'Sorunu hızlıca çözebilir miyiz?',
  },
  {
    id: 'a2ph16',
    category: 'Şikayet & Kibar Rica',
    de: 'Ich brauche eine Quittung für die Firma.',
    pronunciation: 'İh brauhe ayne kvitung für di firma.',
    tr: 'Şirket için bir makbuza ihtiyacım var.',
  },

  // İş & Randevu (8)
  {
    id: 'a2ph17',
    category: 'İş & Randevu',
    de: 'Ich rufe wegen der Stellenanzeige an.',
    pronunciation: 'İh rufe vegın der ştelenantsayge an.',
    tr: 'İş ilanı sebebiyle arıyorum.',
    note: '"wegen + Genitiv": ... nedeniyle',
  },
  {
    id: 'a2ph18',
    category: 'İş & Randevu',
    de: 'Können wir den Termin auf Freitag verschieben?',
    pronunciation: 'Könın vir den termin auf fraytag ferşiben?',
    tr: 'Randevuyu Cuma gününe erteleyebilir miyiz?',
  },
  {
    id: 'a2ph19',
    category: 'İş & Randevu',
    de: 'Ich habe drei Jahre Berufserfahrung.',
    pronunciation: 'İh habe dray yare berufs-erfarung.',
    tr: 'Üç yıllık mesleki tecrübem var.',
  },
  {
    id: 'a2ph20',
    category: 'İş & Randevu',
    de: 'Wann könnte ich anfangen zu arbeiten?',
    pronunciation: 'Van könte ih anfangen tsu arbayten?',
    tr: 'Çalışmaya ne zaman başlayabilirim?',
  },
  {
    id: 'a2ph21',
    category: 'İş & Randevu',
    de: 'Ich schicke Ihnen meinen Lebenslauf per E-Mail.',
    pronunciation: 'İh şike inın maynın lebenslauf per i-meyl.',
    tr: 'Size özgeçmişimi e-posta ile gönderiyorum.',
  },
  {
    id: 'a2ph22',
    category: 'İş & Randevu',
    de: 'Heute muss ich leider Überstunden machen.',
    pronunciation: 'Hoyte mus ih layda übaştundın mahen.',
    tr: 'Bugün maalesef fazla mesai yapmak zorundayım.',
  },
  {
    id: 'a2ph23',
    category: 'İş & Randevu',
    de: 'Ich arbeite am liebsten im Team.',
    pronunciation: 'İh arbayte am lipstın im tim.',
    tr: 'En çok ekip içinde çalışmayı severim.',
  },
  {
    id: 'a2ph24',
    category: 'İş & Randevu',
    de: 'Mein Kollege ist heute krankgeschrieben.',
    pronunciation: 'Mayn kolege ist hoyte krankgeşriben.',
    tr: 'İş arkadaşım bugün raporlu (hasta izinli).',
  },

  // Seyahat & Konaklama (8)
  {
    id: 'a2ph25',
    category: 'Seyahat & Konaklama',
    de: 'Der Zug hat zwanzig Minuten Verspätung.',
    pronunciation: 'Der tsug hat tsvantsih minutın ferşpetung.',
    tr: 'Tren yirmi dakika rötarlı.',
  },
  {
    id: 'a2ph26',
    category: 'Seyahat & Konaklama',
    de: 'Wo muss ich in Richtung München umsteigen?',
    pronunciation: 'Vo mus ih in rihtung münhen umştaygen?',
    tr: 'Münih yönüne nerede aktarma yapmam gerekiyor?',
  },
  {
    id: 'a2ph27',
    category: 'Seyahat & Konaklama',
    de: 'Ich habe ein Doppelzimmer mit Frühstück gebucht.',
    pronunciation: 'İh habe ayn dopeltsima mit früşstük gebuht.',
    tr: 'Kahvaltı dahil çift kişilik bir oda rezerve ettim.',
  },
  {
    id: 'a2ph28',
    category: 'Seyahat & Konaklama',
    de: 'Ist das WLAN im Preis inbegriffen?',
    pronunciation: 'İst das ve-lan im prays inbegrifen?',
    tr: 'Wi-Fi fiyata dahil mi?',
  },
  {
    id: 'a2ph29',
    category: 'Seyahat & Konaklama',
    de: 'Können Sie mir einen guten Stadtführer empfehlen?',
    pronunciation: 'Könın zi mir aynın gutın ştatfüra empfelen?',
    tr: 'Bana iyi bir şehir rehberi tavsiye edebilir misiniz?',
  },
  {
    id: 'a2ph30',
    category: 'Seyahat & Konaklama',
    de: 'Mein Koffer ist leider verloren gegangen.',
    pronunciation: 'Mayn kofa ist layda ferloren gegangen.',
    tr: 'Bavulum maalesef kayboldu.',
  },
  {
    id: 'a2ph31',
    category: 'Seyahat & Konaklama',
    de: 'Bis wann müssen wir auschecken?',
    pronunciation: 'Bis van müsın vir ausçeken?',
    tr: 'Saat kaça kadar çıkış yapmamız gerekiyor?',
  },
  {
    id: 'a2ph32',
    category: 'Seyahat & Konaklama',
    de: 'Wir fahren über das Wochenende an die Ostsee.',
    pronunciation: 'Vir faren üba das vohenende an di ostze.',
    tr: 'Hafta sonu için Baltık Denizi’ne gidiyoruz.',
  },

  // Geçmiş & Planlar (8)
  {
    id: 'a2ph33',
    category: 'Geçmiş & Planlar',
    de: 'Als ich klein war, wohnte ich auf dem Land.',
    pronunciation: 'Als ih klayn var, vonte ih auf dem lant.',
    tr: 'Küçükken köyde/kırsalda yaşardım.',
    note: 'Geçmişte tek sefer veya dönem için "als" kullanılır.',
  },
  {
    id: 'a2ph34',
    category: 'Geçmiş & Planlar',
    de: 'Nächstes Jahr möchte ich eine Reise machen.',
    pronunciation: 'Nekstıs yar möhte ih ayne rayze mahen.',
    tr: 'Gelecek yıl bir seyahat yapmak istiyorum.',
  },
  {
    id: 'a2ph35',
    category: 'Geçmiş & Planlar',
    de: 'Ich lerne Deutsch, um in Deutschland zu studieren.',
    pronunciation: 'İh lerne doyç, um in doyçlant tsu ştudiren.',
    tr: 'Almanya’da üniversite okumak için Almanca öğreniyorum.',
  },
  {
    id: 'a2ph36',
    category: 'Geçmiş & Planlar',
    de: 'Obwohl es geregnet hat, sind wir spazieren gegangen.',
    pronunciation: 'Opvol es geregnıt hat, zint vir şpatsiren gegangen.',
    tr: 'Yağmur yağmasına rağmen yürüyüşe çıktık.',
  },
  {
    id: 'a2ph37',
    category: 'Geçmiş & Planlar',
    de: 'Ich hatte gestern leider keine Zeit.',
    pronunciation: 'İh hate gestern layda kayne tsayt.',
    tr: 'Dün maalesef hiç vaktim yoktu.',
  },
  {
    id: 'a2ph38',
    category: 'Geçmiş & Planlar',
    de: 'Wir haben vor, bald umzuziehen.',
    pronunciation: 'Vir haben for, balt umtsutsien.',
    tr: 'Yakında taşınmayı planlıyoruz.',
  },
  {
    id: 'a2ph39',
    category: 'Geçmiş & Planlar',
    de: 'Deshalb bin ich heute früh aufgestanden.',
    pronunciation: 'Deshalp bin ih hoyte frü aufgestandın.',
    tr: 'Bu yüzden bugün erken kalktım.',
  },
  {
    id: 'a2ph40',
    category: 'Geçmiş & Planlar',
    de: 'Ich habe vergessen, die Tür abzuschließen.',
    pronunciation: 'İh habe fergesen, di tür aptsuşlisen.',
    tr: 'Kapıyı kilitlemeyi unuttum.',
  },

  // Duygular & Tebrik (8)
  {
    id: 'a2ph41',
    category: 'Duygular & Tebrik',
    de: 'Ich freue mich schon auf das Treffen!',
    pronunciation: 'İh froye mih şon auf das trefen!',
    tr: 'Buluşmayı şimdiden dört gözle bekliyorum!',
    note: 'Gelecekteki bir olay için "sich freuen auf".',
  },
  {
    id: 'a2ph42',
    category: 'Duygular & Tebrik',
    de: 'Herzlichen Glückwunsch zur bestandenen Prüfung!',
    pronunciation: 'Hertslihen glükvunş tsur beştandınen prüfung!',
    tr: 'Başarıyla geçtiğin sınav için içten tebrikler!',
  },
  {
    id: 'a2ph43',
    category: 'Duygular & Tebrik',
    de: 'Ich habe mich über dein Geschenk sehr gefreut.',
    pronunciation: 'İh habe mih üba dayn geşenk zer gefroyt.',
    tr: 'Hediyene çok sevindim.',
    note: 'Geçmiş/mevcut olay için "sich freuen über".',
  },
  {
    id: 'a2ph44',
    category: 'Duygular & Tebrik',
    de: 'Mach dir keine Sorgen, alles wird gut!',
    pronunciation: 'Mah dir kayne zorgen, ales virt gut!',
    tr: 'Endişelenme, her şey yoluna girecek!',
  },
  {
    id: 'a2ph45',
    category: 'Duygular & Tebrik',
    de: 'Ich ärgere mich oft über den Verkehr.',
    pronunciation: 'İh ergere mih oft üba den ferker.',
    tr: 'Trafiğe sık sık sinirleniyorum.',
  },
  {
    id: 'a2ph46',
    category: 'Duygular & Tebrik',
    de: 'Das war wirklich sehr nett von dir!',
    pronunciation: 'Das var virklih zer net fon dir!',
    tr: 'Bu gerçekten senden çok ince bir davranıştı!',
  },
  {
    id: 'a2ph47',
    category: 'Duygular & Tebrik',
    de: 'Ich wünsche dir viel Erfolg bei der Arbeit!',
    pronunciation: 'İh vünşe dir fil erfolg bay der arbayt!',
    tr: 'İşinde sana bol başarılar dilerim!',
  },
  {
    id: 'a2ph48',
    category: 'Duygular & Tebrik',
    de: 'Gute Besserung! Ruh dich gut aus.',
    pronunciation: 'Gute beserung! Ru dih gut aus.',
    tr: 'Geçmiş olsun! İyice dinlen.',
  },
];
