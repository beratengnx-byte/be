/* Deutschtraum — A1 Rehberi: içerik ve etkileşim (harici bağımlılık yok, çerez yok) */
{
const P=t=>t.trim().split('\n').map(l=>l.split('|').map(x=>x.trim())).filter(a=>a[0]);

const S=[
{id:"okunus",s:"Alfabe & Okunuş",t:"Alfabe ve okunuş kuralları",n:"Almanca yazıldığı gibi okunur ama bazı harf grupları Türkçeden farklıdır. Bu kuralları öğrenince her kelimeyi okuyabilirsin.",g:[
{h:"Alfabe (harflerin adları)",r:P(`
A | a | Apfel (apfıl): elma
B | be | Buch (buh): kitap
C | tse | Café (kafe): kafe
D | de | Danke (dankı): teşekkürler
E | e | Essen (esın): yemek
F | ef | Frau (frau): kadın
G | ge | gut (gut): iyi
H | ha | Haus (haus): ev
I | i | Insel (inzıl): ada
J | yot | ja (ya): evet
K | ka | Kind (kint): çocuk
L | el | lernen (lernın): öğrenmek
M | em | Mutter (muta): anne
N | en | nein (nayn): hayır
O | o | Obst (opst): meyve
P | pe | Post (post): postane
Q | ku | Quittung (kvitung): fiş
R | er | rot (rot): kırmızı
S | es | Sonne (zonı): güneş
T | te | Tag (tak): gün
U | u | Uhr (ua): saat
V | fau | Vater (fata): baba
W | ve | Wasser (vasa): su
X | iks | Taxi (taksi): taksi
Y | üpsilon | Yoga (yoga): yoga
Z | tset | Zeit (tsayt): zaman
Ä | e (a umlaut) | Äpfel (epfıl): elmalar
Ö | ö | schön (şön): güzel
Ü | ü | Tür (tüa): kapı
ß | estset | Straße (ştrası): cadde
`)},
{h:"Okunuş kuralları (en önemlileri)",r:P(`
ei | ay | mein → mayn (benim), Zeit → tsayt (zaman)
ie | i | Liebe → libı (aşk), vier → fia (dört)
eu / äu | oy | heute → hoytı (bugün), Häuser → hoyza (evler)
sch | ş | Schule → şulı (okul)
st / sp (başta) | şt / şp | Stadt → ştat (şehir), Sport → şport
ch | h | ich → ih (ben), Buch → buh (kitap)
chs | ks | sechs → zeks (altı)
z / tz | ts | Zimmer → tsima (oda), Katze → katsı (kedi)
w | v | Wasser → vasa (su)
v | f | Vater → fata (baba), viel → fil (çok)
s + ünlü | z | Sonne → zonı (güneş), sieben → zibın (yedi)
ß / ss | s | heißen → haysın (adı olmak)
j | y | Jahr → yaa (yıl)
qu | kv | Quittung → kvitung (fiş)
-ig (sonda) | ih | zwanzig → tsvantsih (yirmi)
-er (sonda) | a | Lehrer → lera (öğretmen), Wasser → vasa
-en (sonda) | ın | machen → mahın (yapmak)
-e (sonda) | ı | bitte → bitı (lütfen)
ä | e | Käse → keezı (peynir)
h (ünlüden sonra) | sesi uzatır | sehr → zeer (çok), Uhr → ua (saat)
ck | k | Zucker → tsuka (şeker)
pf | pf | Apfel → apfıl (elma)
ph | f | Physik → füzik
-tion | tsyon | Information → informatsyon
b, d, g (sonda) | p, t, k | gelb → gelp, Hund → hunt, Tag → tak
ng | ng (genizden) | singen → zingın (şarkı söylemek)
`)}]},

{id:"selam",s:"Selamlaşma",t:"Selamlaşma, vedalaşma ve nezaket",g:[
{h:"Selamlaşma",r:P(`
Hallo! | halo | Merhaba!
Guten Morgen! | gutın morgın | Günaydın!
Guten Tag! | gutın tak | İyi günler! / Merhaba (resmi)
Guten Abend! | gutın abınt | İyi akşamlar!
Gute Nacht! | gutı naht | İyi geceler!
Grüß Gott! / Servus! | grüs got / zervus | Merhaba (Güney Almanya, Avusturya)
Moin! | moyn | Merhaba (Kuzey Almanya)
Herzlich willkommen! | hertslih vilkomın | Hoş geldiniz!
`)},
{h:"Vedalaşma",r:P(`
Tschüss! | çüs | Hoşça kal! (samimi)
Auf Wiedersehen! | auf vidazeeın | Görüşmek üzere! (resmi)
Auf Wiederhören! | auf vidahörın | Görüşmek üzere! (telefonda)
Bis bald! | bis balt | Yakında görüşürüz!
Bis später! | bis şpeeta | Sonra görüşürüz!
Bis morgen! | bis morgın | Yarın görüşürüz!
Bis dann! | bis dan | O zaman görüşürüz!
Schönen Tag noch! | şöönın tak noh | İyi günler dilerim!
Schönes Wochenende! | şöönıs vohınendı | İyi hafta sonları!
Mach's gut! | mahs gut | Kendine iyi bak!
`)},
{h:"Nasılsın? (soru ve cevaplar)",qa:1,r:P(`
Wie geht es Ihnen? | vi geet es iinın | Nasılsınız? (resmi)
Danke, gut. Und Ihnen? | dankı gut. unt iinın | Teşekkürler, iyiyim. Ya siz?
Wie geht's? / Wie geht es dir? | vi geets / vi geet es dia | Nasılsın? (samimi)
Sehr gut, danke. Und dir? | zeer gut dankı. unt dia | Çok iyiyim, teşekkürler. Ya sen?
Wie geht es dir heute? | vi geet es dia hoytı | Bugün nasılsın?
Es geht. / Nicht so gut. | es geet / niht zo gut | İdare eder. / Pek iyi değil.
Was ist los? | vas ist loos | Ne oldu? / Ne var?
Ich bin müde. | ih bin müüdı | Yorgunum.
`)},
{h:"Nezaket kelimeleri",r:P(`
Bitte. | bitı | Lütfen. / Rica ederim.
Danke! / Danke schön! | dankı / dankı şöön | Teşekkürler! / Çok teşekkürler!
Vielen Dank! | fiilın dank | Çok teşekkür ederim!
Gern geschehen. / Gerne. | gern gışeeın / gernı | Rica ederim.
Entschuldigung! | entşuldigung | Affedersiniz! / Pardon!
Es tut mir leid. | es tut mia layt | Üzgünüm. / Kusura bakmayın.
Kein Problem. | kayn problem | Sorun değil.
Ja. / Nein. | ya / nayn | Evet. / Hayır.
Doch! | doh | Hayır, öyle! (olumsuz soruya "evet")
Vielleicht. | filayht | Belki.
Natürlich! | natüürlih | Tabii ki!
Genau! | gınau | Aynen! / Kesinlikle!
Alles klar. | alıs klaa | Tamam, anlaşıldı.
Gute Idee! | gutı idee | İyi fikir!
Leider nicht. | layda niht | Maalesef hayır.
Herzlichen Glückwunsch! | hertslihın glükvunş | Tebrikler! / Doğum günün kutlu olsun!
Viel Glück! | fiil glük | Bol şans!
Viel Spaß! | fiil şpaas | İyi eğlenceler!
`)}]},

{id:"sinif",s:"Sınıfta",t:"Derste ve anlamadığında",n:"Zoom'daki A1 kursunda en çok işine yarayacak cümleler.",g:[
{h:"Anlamadığında",r:P(`
Wie bitte? | vi bitı | Efendim? / Pardon, anlamadım?
Ich verstehe das nicht. | ih ferşteeı das niht | Bunu anlamıyorum.
Ich habe eine Frage. | ih haabı aynı fraagı | Bir sorum var.
Können Sie das bitte wiederholen? | könın zi das bitı vidahoolın | Tekrar eder misiniz lütfen?
Langsamer, bitte. | langzaama bitı | Daha yavaş lütfen.
Was bedeutet „Termin“? | vas bıdoytıt termin | "Termin" ne demek?
Wie sagt man „kitap“ auf Deutsch? | vi zakt man kitap auf doyç | "Kitap" Almanca nasıl denir?
Wie schreibt man das? | vi şraypt man das | Bu nasıl yazılır?
Können Sie das buchstabieren? | könın zi das buhştabiirın | Harf harf söyler misiniz?
Wie spricht man das aus? | vi şpriht man das aus | Bu nasıl telaffuz edilir?
Ich weiß es nicht. | ih vays es niht | Bilmiyorum.
Ist das richtig? | ist das rihtih | Bu doğru mu?
Das ist richtig. / Das ist falsch. | das ist rihtih / das ist falş | Bu doğru. / Bu yanlış.
Auf welcher Seite? | auf velha zaytı | Hangi sayfada?
Ich bin fertig. | ih bin fertih | Bitirdim.
Einen Moment, bitte. | aynın moment bitı | Bir dakika lütfen.
Ich spreche nur ein bisschen Deutsch. | ih şprehı nua ayn bishın doyç | Sadece biraz Almanca konuşuyorum.
Sprechen Sie Englisch? | şprehın zi engliş | İngilizce konuşuyor musunuz?
`)},
{h:"Zoom'da",r:P(`
Können Sie mich hören? | könın zi mih hörın | Beni duyabiliyor musunuz?
Ich höre Sie nicht. | ih hörı zi niht | Sizi duyamıyorum.
Mein Mikrofon funktioniert nicht. | mayn mikrofon funktsyoniirt niht | Mikrofonum çalışmıyor.
Sie sind stumm geschaltet. | zi zint ştum gışaltıt | Sesiniz kapalı.
Die Verbindung ist schlecht. | di ferbindung ist şleht | Bağlantı kötü.
Ich sehe den Bildschirm nicht. | ih zeeı den biltşirm niht | Ekranı göremiyorum.
Entschuldigung, ich bin zu spät. | entşuldigung ih bin tsu şpeet | Pardon, geç kaldım.
`)},
{h:"Öğretmenin söyledikleri",r:P(`
Hören Sie zu. | hörın zi tsu | Dinleyin.
Lesen Sie den Text. | leezın zi den tekst | Metni okuyun.
Sprechen Sie nach. | şprehın zi naah | Tekrar edin (benden sonra).
Schreiben Sie. | şraybın zi | Yazın.
Ergänzen Sie. | ergentsın zi | Tamamlayın.
Kreuzen Sie an. | kroytsın zi an | İşaretleyin.
Arbeiten Sie zu zweit. | arbaytın zi tsu tsvayt | İkili çalışın.
Die Hausaufgabe | di hausaufgaabı | Ev ödevi
`)}]},

{id:"tanisma",s:"Tanışma",t:"Kendini tanıtma: soru ve cevap kalıpları",n:"A1 sınavının konuşma bölümünde mutlaka sorulan sorular. Yeşil “Soru” etiketli satırdan sonra sarı “Cevap” etiketli satır gelir.",g:[
{h:"İsim, memleket, yaş",qa:1,r:P(`
Wie heißen Sie? | vi haysın zi | Adınız ne? (resmi)
Ich heiße Berat. | ih haysı berat | Benim adım Berat.
Wie heißt du? | vi hayst du | Adın ne? (samimi)
Mein Name ist Berat. | mayn naamı ist berat | Benim adım Berat.
Wie ist Ihr Nachname? | vi ist ia naahnaamı | Soyadınız ne?
Mein Nachname ist Yılmaz. | mayn naahnaamı ist yılmaz | Soyadım Yılmaz.
Woher kommen Sie? | voohea komın zi | Nerelisiniz?
Ich komme aus der Türkei. | ih komı aus dea türkay | Türkiye'denim.
Woher kommst du? | voohea komst du | Nerelisin?
Ich komme aus Kocaeli. | ih komı aus kocaeli | Kocaeli'denim.
Wo wohnen Sie? | voo voonın zi | Nerede oturuyorsunuz?
Ich wohne in Kocaeli. | ih voonı in kocaeli | Kocaeli'de oturuyorum.
Wo wohnst du? | voo voonst du | Nerede oturuyorsun?
Ich wohne in Izmit, in der Türkei. | ih voonı in izmit in dea türkay | Türkiye'de, İzmit'te oturuyorum.
Wie alt sind Sie? | vi alt zint zi | Kaç yaşındasınız?
Ich bin 24 Jahre alt. | ih bin fiaunttsvantsih yaarı alt | 24 yaşındayım.
Wie alt bist du? | vi alt bist du | Kaç yaşındasın?
Ich bin 24. | ih bin fiaunttsvantsih | 24 yaşındayım.
`)},
{h:"Meslek ve diller",qa:1,r:P(`
Was sind Sie von Beruf? | vas zint zi fon bıruuf | Mesleğiniz ne?
Ich bin Physiotherapeut. | ih bin füzyoterapoyt | Fizyoterapistim.
Was machst du beruflich? | vas mahst du bıruuflih | Ne iş yapıyorsun?
Ich arbeite als Physiotherapeut. | ih arbaytı als füzyoterapoyt | Fizyoterapist olarak çalışıyorum.
Wo arbeiten Sie? | voo arbaytın zi | Nerede çalışıyorsunuz?
Ich arbeite in einer Klinik. | ih arbaytı in ayna kliinik | Bir klinikte çalışıyorum.
Welche Sprachen sprechen Sie? | velhı şpraahın şprehın zi | Hangi dilleri konuşuyorsunuz?
Ich spreche Türkisch, Englisch und ein bisschen Deutsch. | ih şprehı türkiş engliş unt ayn bishın doyç | Türkçe, İngilizce ve biraz Almanca konuşuyorum.
Warum lernen Sie Deutsch? | varum lernın zi doyç | Neden Almanca öğreniyorsunuz?
Ich möchte in Deutschland arbeiten. | ih möhtı in doyçlant arbaytın | Almanya'da çalışmak istiyorum.
Seit wann lernen Sie Deutsch? | zayt van lernın zi doyç | Ne zamandır Almanca öğreniyorsunuz?
Seit zwei Monaten. | zayt tsvay moonatın | İki aydır.
`)},
{h:"Aile durumu, iletişim, hobiler",qa:1,r:P(`
Sind Sie verheiratet? | zint zi ferhayratıt | Evli misiniz?
Nein, ich bin ledig. | nayn ih bin leedih | Hayır, bekarım.
Haben Sie Kinder? | haabın zi kinda | Çocuğunuz var mı?
Nein, ich habe keine Kinder. | nayn ih haabı kaynı kinda | Hayır, çocuğum yok.
Was sind Ihre Hobbys? | vas zint iirı hobis | Hobileriniz neler?
Ich lese gern und spiele Fußball. | ih leezı gern unt şpiilı fuusbal | Okumayı ve futbol oynamayı severim.
Wie ist Ihre Telefonnummer? | vi ist iirı telefoonnuma | Telefon numaranız ne?
Meine Nummer ist 0532 123 45 67. | maynı numa ist nul fünf dray tsvay ... | Numaram 0532 123 45 67.
Wie ist Ihre E-Mail-Adresse? | vi ist iirı iimeyl adresı | E-posta adresiniz ne?
Meine E-Mail-Adresse ist berat@mail.com. | maynı iimeyl adresı ist berat et meyl punkt kom | E-posta adresim berat@mail.com.
`)},
{h:"Tanışırken",r:P(`
Freut mich! | froyt mih | Memnun oldum!
Angenehm. | angıneem | Memnun oldum. (resmi)
Mich auch. | mih auh | Ben de.
Das ist mein Freund Can. | das ist mayn froynt can | Bu arkadaşım Can.
Darf ich vorstellen? Das ist Frau Weber. | darf ih foorştelın? das ist frau veeba | Tanıştırayım mı? Bu Bayan Weber.
Duzen wir uns? | duutsın via uns | Senli benli konuşalım mı?
`)},
{h:"Hazır tanıtım metni (ezberle, kendine göre değiştir)",r:P(`
Hallo! Ich heiße Berat. | halo! ih haysı berat | Merhaba! Benim adım Berat.
Ich bin 24 Jahre alt. | ih bin fiaunttsvantsih yaarı alt | 24 yaşındayım.
Ich komme aus der Türkei und wohne in Kocaeli. | ih komı aus dea türkay unt voonı in kocaeli | Türkiye'denim ve Kocaeli'de oturuyorum.
Ich bin Physiotherapeut von Beruf. | ih bin füzyoterapoyt fon bıruuf | Mesleğim fizyoterapist.
Ich bin ledig. | ih bin leedih | Bekarım.
Ich spreche Türkisch und Englisch. | ih şprehı türkiş unt engliş | Türkçe ve İngilizce konuşuyorum.
Jetzt lerne ich Deutsch. | yetst lernı ih doyç | Şimdi Almanca öğreniyorum.
Meine Hobbys sind Sport und Musik. | maynı hobis zint şport unt muziik | Hobilerim spor ve müzik.
`)}]},

{id:"sorular",s:"Soru kelimeleri",t:"Soru kelimeleri (W-Fragen)",n:"Soru kelimesi başa gelir, fiil hemen arkasından (2. sıraya) gelir: Wo wohnst du?",g:[
{h:"Soru kelimeleri ve örnekler",r:P(`
Wer? | vea | Kim? → Wer ist das? (Bu kim?)
Was? | vas | Ne? → Was machst du? (Ne yapıyorsun?)
Wo? | voo | Nerede? → Wo ist die Toilette? (Tuvalet nerede?)
Woher? | voohea | Nereden? → Woher kommst du?
Wohin? | voohin | Nereye? → Wohin fährst du? (Nereye gidiyorsun?)
Wann? | van | Ne zaman? → Wann beginnt der Kurs?
Wie? | vi | Nasıl? → Wie heißt du?
Warum? | varum | Neden? → Warum lernst du Deutsch?
Wie viel? | vi fiil | Ne kadar? → Wie viel kostet das?
Wie viele? | vi fiilı | Kaç tane? → Wie viele Kinder hast du?
Welcher / Welche / Welches? | velha / velhı / velhıs | Hangi? → Welche Farbe magst du?
Wen? | veen | Kimi? → Wen besuchst du? (Kimi ziyaret ediyorsun?)
Wem? | veem | Kime? → Wem gehört das? (Bu kimin?)
Wie lange? | vi langı | Ne kadar süre? → Wie lange bleibst du?
Wie oft? | vi oft | Ne sıklıkla? → Wie oft machst du Sport?
Um wie viel Uhr? | um vi fiil ua | Saat kaçta? → Um wie viel Uhr kommst du?
Was für ein? | vas füa ayn | Ne tür bir? → Was für ein Auto hast du?
`)}]},

{id:"sayilar",s:"Sayılar",t:"Sayılar ve fiyatlar",n:"21'den itibaren birler basamağı önce söylenir: 24 = vier-und-zwanzig (dört ve yirmi).",g:[
{h:"0 – 20",r:P(`
0 null | nul | sıfır
1 eins | ayns | bir
2 zwei | tsvay | iki
3 drei | dray | üç
4 vier | fia | dört
5 fünf | fünf | beş
6 sechs | zeks | altı
7 sieben | ziibın | yedi
8 acht | aht | sekiz
9 neun | noyn | dokuz
10 zehn | tseen | on
11 elf | elf | on bir
12 zwölf | tsvölf | on iki
13 dreizehn | draytseen | on üç
14 vierzehn | firtseen | on dört
15 fünfzehn | fünftseen | on beş
16 sechzehn | zehtseen | on altı
17 siebzehn | ziiptseen | on yedi
18 achtzehn | ahttseen | on sekiz
19 neunzehn | noyntseen | on dokuz
20 zwanzig | tsvantsih | yirmi
`)},
{h:"Onlar, yüzler, binler",r:P(`
21 einundzwanzig | aynunttsvantsih | yirmi bir
22 zweiundzwanzig | tsvayunttsvantsih | yirmi iki
30 dreißig | draysih | otuz
40 vierzig | firtsih | kırk
50 fünfzig | fünftsih | elli
60 sechzig | zehtsih | altmış
70 siebzig | ziiptsih | yetmiş
80 achtzig | ahttsih | seksen
90 neunzig | noyntsih | doksan
99 neunundneunzig | noynuntnoyntsih | doksan dokuz
100 hundert | hundat | yüz
101 hunderteins | hundatayns | yüz bir
250 zweihundertfünfzig | tsvayhundatfünftsih | iki yüz elli
1000 tausend | tauzınt | bin
2026 zweitausendsechsundzwanzig | tsvaytauzıntzeksunttsvantsih | iki bin yirmi altı
1 000 000 eine Million | aynı milyoon | bir milyon
`)},
{h:"Sıra sayıları",r:P(`
der erste | dea eerstı | birinci
der zweite | dea tsvaytı | ikinci
der dritte | dea dritı | üçüncü
der vierte | dea fiirtı | dördüncü
der fünfte | dea fünftı | beşinci
der siebte | dea ziiptı | yedinci
der zwanzigste | dea tsvantsihstı | yirminci
`)},
{h:"Fiyat sorma",qa:1,r:P(`
Wie viel kostet das? | vi fiil kostıt das | Bu ne kadar?
Das kostet 5 Euro. | das kostıt fünf oyro | Bu 5 euro.
Was kosten die Äpfel? | vas kostın di epfıl | Elmalar ne kadar?
Ein Kilo kostet 2,50 Euro. | ayn kiilo kostıt tsvay oyro fünftsih | Kilosu 2,50 euro.
`)}]},

{id:"saat",s:"Saat & Zaman",t:"Saat ve zaman ifadeleri",n:"Dikkat: \"halb vier\" 3:30 demektir (dörde yarım var gibi düşün).",g:[
{h:"Saat kaç?",qa:1,r:P(`
Wie spät ist es? | vi şpeet ist es | Saat kaç?
Es ist ein Uhr. | es ist ayn ua | Saat bir.
Wie viel Uhr ist es? | vi fiil ua ist es | Saat kaç?
Es ist drei Uhr. | es ist dray ua | Saat üç.
`)},
{h:"Saat söyleme",r:P(`
Es ist Viertel nach drei. | es ist fiirtıl naah dray | Üçü çeyrek geçiyor. (3:15)
Es ist halb vier. | es ist halp fia | Saat üç buçuk. (3:30)
Es ist Viertel vor vier. | es ist fiirtıl foa fia | Dörde çeyrek var. (3:45)
Es ist zehn nach drei. | es ist tseen naah dray | Üçü on geçiyor. (3:10)
Es ist fünf vor vier. | es ist fünf foa fia | Dörde beş var. (3:55)
Es ist fünf vor halb vier. | es ist fünf foa halp fia | Üç buçuğa beş var. (3:25)
Es ist fünfzehn Uhr zwanzig. | es ist fünftseen ua tsvantsih | Saat 15:20. (resmi)
Es ist Mittag. / Es ist Mitternacht. | es ist mitak / mitanaht | Öğlen. / Gece yarısı.
`)},
{h:"Ne zaman?",qa:1,r:P(`
Wann beginnt der Kurs? | van bıgint dea kurs | Kurs ne zaman başlıyor?
Der Kurs beginnt um 19 Uhr. | dea kurs bıgint um noyntseen ua | Kurs saat 19'da başlıyor.
Um wie viel Uhr stehst du auf? | um vi fiil ua şteest du auf | Saat kaçta kalkıyorsun?
Um halb sieben. | um halp ziibın | Altı buçukta.
Wie lange dauert der Kurs? | vi langı dauat dea kurs | Kurs ne kadar sürüyor?
Er dauert zwei Stunden. | ea dauat tsvay ştundın | İki saat sürüyor.
`)},
{h:"Zaman kelimeleri",r:P(`
die Stunde | di ştundı | saat (süre)
die Minute | di minuutı | dakika
die Sekunde | di zekundı | saniye
der Tag | dea tak | gün
die Woche | di vohı | hafta
der Monat | dea moonat | ay
das Jahr | das yaa | yıl
das Wochenende | das vohınendı | hafta sonu
morgens / am Morgen | morgıns | sabahleyin
vormittags | foormitaaks | öğleden önce
mittags | mitaaks | öğlen
nachmittags | naahmitaaks | öğleden sonra
abends | aabınts | akşamleyin
nachts | nahts | geceleyin
heute | hoytı | bugün
morgen | morgın | yarın
gestern | gestan | dün
übermorgen | üübamorgın | öbür gün
vorgestern | foorgestan | evvelsi gün
jetzt | yetst | şimdi
später | şpeeta | sonra
bald | balt | yakında
früh / spät | früü / şpeet | erken / geç
immer | ima | her zaman
oft | oft | sık sık
manchmal | manhmaal | bazen
selten | zeltın | nadiren
nie | nii | asla
jeden Tag | yeedın tak | her gün
`)}]},

{id:"gunler",s:"Günler & Aylar",t:"Günler, aylar, mevsimler, tarih",n:"Günlerle \"am\", aylar ve mevsimlerle \"im\", saatle \"um\" kullanılır: am Montag, im Mai, um 8 Uhr.",g:[
{h:"Haftanın günleri",r:P(`
der Montag | dea moontak | Pazartesi
der Dienstag | dea diinstak | Salı
der Mittwoch | dea mitvoh | Çarşamba
der Donnerstag | dea donastak | Perşembe
der Freitag | dea fraytak | Cuma
der Samstag | dea zamstak | Cumartesi
der Sonntag | dea zontak | Pazar
am Montag | am moontak | Pazartesi günü
`)},
{h:"Aylar",r:P(`
der Januar | yanuar | Ocak
der Februar | februar | Şubat
der März | merts | Mart
der April | april | Nisan
der Mai | may | Mayıs
der Juni | yuuni | Haziran
der Juli | yuuli | Temmuz
der August | august | Ağustos
der September | zeptemba | Eylül
der Oktober | oktooba | Ekim
der November | novemba | Kasım
der Dezember | detsemba | Aralık
im Dezember | im detsemba | Aralıkta
`)},
{h:"Mevsimler",r:P(`
der Frühling | dea früüling | ilkbahar
der Sommer | dea zoma | yaz
der Herbst | dea herpst | sonbahar
der Winter | dea vinta | kış
im Sommer | im zoma | yazın
`)},
{h:"Tarih soruları",qa:1,r:P(`
Welcher Tag ist heute? | velha tak ist hoytı | Bugün günlerden ne?
Heute ist Mittwoch. | hoytı ist mitvoh | Bugün çarşamba.
Der Wievielte ist heute? | dea viifiiltı ist hoytı | Bugün ayın kaçı?
Heute ist der zweite Dezember. | hoytı ist dea tsvaytı detsemba | Bugün 2 Aralık.
Wann hast du Geburtstag? | van hast du gıburtstak | Doğum günün ne zaman?
Am zwölften Mai. | am tsvölftın may | 12 Mayıs'ta.
Wann sind Sie geboren? | van zint zi gıboorın | Ne zaman doğdunuz?
Ich bin 2002 geboren. | ih bin tsvaytauzınttsvay gıboorın | 2002'de doğdum.
Wo sind Sie geboren? | voo zint zi gıboorın | Nerede doğdunuz?
Ich bin in Izmit geboren. | ih bin in izmit gıboorın | İzmit'te doğdum.
`)}]},

{id:"renk",s:"Renkler & Sıfatlar",t:"Renkler ve sık kullanılan sıfatlar",g:[
{h:"Renkler",r:P(`
rot | root | kırmızı
blau | blau | mavi
grün | grüün | yeşil
gelb | gelp | sarı
schwarz | şvarts | siyah
weiß | vays | beyaz
grau | grau | gri
braun | braun | kahverengi
orange | oranj | turuncu
rosa | rooza | pembe
lila | liila | mor
hellblau / dunkelblau | helblau / dunkılblau | açık mavi / koyu mavi
Welche Farbe hat dein Auto? | velhı farbı hat dayn auto | Araban ne renk?
Mein Auto ist weiß. | mayn auto ist vays | Arabam beyaz.
`)},
{h:"Zıt anlamlı sıfatlar",r:P(`
groß – klein | groos – klayn | büyük – küçük
alt – jung | alt – yung | yaşlı – genç
alt – neu | alt – noy | eski – yeni
gut – schlecht | gut – şleht | iyi – kötü
schön – hässlich | şöön – heslih | güzel – çirkin
teuer – billig | toya – bilih | pahalı – ucuz
lang – kurz | lang – kurts | uzun – kısa
schnell – langsam | şnel – langzaam | hızlı – yavaş
heiß – kalt | hays – kalt | sıcak – soğuk
warm – kühl | varm – küül | ılık – serin
leicht – schwer | layht – şveea | kolay/hafif – zor/ağır
laut – leise | laut – layzı | gürültülü – sessiz
voll – leer | fol – leea | dolu – boş
viel – wenig | fiil – veenih | çok – az
offen – geschlossen | ofın – gışlosın | açık – kapalı
glücklich – traurig | glüklih – traurih | mutlu – üzgün
gesund – krank | gızunt – krank | sağlıklı – hasta
interessant – langweilig | interesant – langvaylih | ilginç – sıkıcı
nah – weit | naa – vayt | yakın – uzak
hell – dunkel | hel – dunkıl | aydınlık – karanlık
`)},
{h:"Diğer faydalı sıfatlar",r:P(`
lecker | leka | lezzetli
nett | net | hoş, kibar
freundlich | froyntlih | güler yüzlü
müde | müüdı | yorgun
hungrig | hungrih | aç
durstig | durstih | susamış
fertig | fertih | hazır, bitmiş
frei | fray | boş, serbest
besetzt | bızetst | dolu (yer)
wichtig | vihtih | önemli
`)}]},

{id:"aile",s:"Aile",t:"Aile",g:[
{h:"Aile üyeleri",r:P(`
die Familie | di familiyı | aile
die Eltern | di eltan | anne baba
die Mutter / Mama | di muta / mama | anne
der Vater / Papa | dea faata / papa | baba
die Geschwister | di gışvista | kardeşler
der Bruder | dea bruuda | erkek kardeş
die Schwester | di şvesta | kız kardeş
der Sohn | dea zoon | oğul
die Tochter | di tohta | kız evlat
das Kind / die Kinder | das kint / di kinda | çocuk / çocuklar
das Baby | das beebi | bebek
die Großeltern | di groosseltan | büyükanne ve büyükbaba
die Oma / Großmutter | di ooma / groosmuta | büyükanne
der Opa / Großvater | dea oopa / groosfaata | büyükbaba
der Onkel | dea onkıl | amca, dayı
die Tante | di tantı | hala, teyze
der Cousin / die Cousine | dea kuzeng / di kuziinı | kuzen
der Mann | dea man | koca, adam
die Frau | di frau | eş, kadın
der Freund / die Freundin | dea froynt / di froyndin | erkek/kız arkadaş
der Enkel / die Enkelin | dea enkıl / di enkılin | torun
`)},
{h:"Aile hakkında soru-cevap",qa:1,r:P(`
Hast du Geschwister? | hast du gışvista | Kardeşin var mı?
Ja, ich habe einen Bruder und eine Schwester. | ya ih haabı aynın bruuda unt aynı şvesta | Evet, bir erkek bir kız kardeşim var.
Hast du Geschwister? | hast du gışvista | Kardeşin var mı?
Nein, ich bin Einzelkind. | nayn ih bin ayntsılkint | Hayır, tek çocuğum.
Wie heißt deine Mutter? | vi hayst daynı muta | Annenin adı ne?
Sie heißt Ayşe. | zi hayst ayşe | Onun adı Ayşe.
Wie alt ist dein Bruder? | vi alt ist dayn bruuda | Erkek kardeşin kaç yaşında?
Er ist 20 Jahre alt. | ea ist tsvantsih yaarı alt | O 20 yaşında.
Was macht dein Vater? | vas maht dayn faata | Baban ne iş yapıyor?
Er ist Lehrer. | ea ist leera | O öğretmen.
Wo wohnen deine Eltern? | voo voonın daynı eltan | Annenle baban nerede oturuyor?
Meine Eltern wohnen in Istanbul. | maynı eltan voonın in istanbul | Annemle babam İstanbul'da oturuyor.
`)}]},

{id:"meslek",s:"Meslekler",t:"Meslekler",n:"Kadın için meslek adının sonuna genellikle -in eklenir: der Lehrer → die Lehrerin. Meslek söylerken artikel kullanılmaz: Ich bin Arzt.",g:[
{h:"Meslekler (erkek / kadın)",r:P(`
der Physiotherapeut / die Physiotherapeutin | füzyoterapoyt / füzyoterapoytin | fizyoterapist
der Arzt / die Ärztin | artst / eertstin | doktor
der Krankenpfleger / die Krankenpflegerin | krankınpfleega / krankınpfleegırin | hemşire
der Zahnarzt / die Zahnärztin | tsaanartst / tsaaneertstin | diş hekimi
der Apotheker / die Apothekerin | apooteeka / apooteekırin | eczacı
der Lehrer / die Lehrerin | leera / leerırin | öğretmen
der Student / die Studentin | ştudent / ştudentin | üniversite öğrencisi
der Schüler / die Schülerin | şüüla / şüülırin | öğrenci (okul)
der Ingenieur / die Ingenieurin | injenyöör / injenyöörin | mühendis
der Verkäufer / die Verkäuferin | ferkoyfa / ferkoyfırin | satış elemanı
der Koch / die Köchin | koh / köhin | aşçı
der Kellner / die Kellnerin | kelna / kelnırin | garson
der Polizist / die Polizistin | politsist / politsistin | polis
der Fahrer / die Fahrerin | faara / faarırin | şoför
der Friseur / die Friseurin | frizöör / frizöörin | kuaför
der Mechaniker / die Mechanikerin | mehaanika / mehaanikırin | tamirci
der Programmierer / die Programmiererin | programiira / programiirırin | yazılımcı
der Anwalt / die Anwältin | anvalt / anveltin | avukat
der Hausmann / die Hausfrau | hausman / hausfrau | ev erkeği / ev hanımı
arbeitslos | arbaytsloos | işsiz
`)}]},

{id:"yemek",s:"Yiyecek & İçecek",t:"Yiyecek ve içecekler",g:[
{h:"Kahvaltı",r:P(`
das Frühstück | das früüştük | kahvaltı
das Brot | das broot | ekmek
das Brötchen | das bröthın | küçük ekmek
die Butter | di buta | tereyağı
der Käse | dea keezı | peynir
die Marmelade | di marmelaadı | reçel
der Honig | dea hoonih | bal
das Ei / die Eier | das ay / di aya | yumurta / yumurtalar
die Wurst | di vurst | sucuk, salam
die Oliven | di oliivın | zeytinler
das Müsli | das müüsli | müsli
`)},
{h:"İçecekler",r:P(`
das Wasser | das vasa | su
das Mineralwasser | das mineraalvasa | maden suyu
der Kaffee | dea kafe | kahve
der Tee | dea tee | çay
die Milch | di milh | süt
der Saft | dea zaft | meyve suyu
der Orangensaft | dea oranjınzaft | portakal suyu
die Cola | di koola | kola
das Bier | das bia | bira
der Wein | dea vayn | şarap
`)},
{h:"Yemekler",r:P(`
das Mittagessen | das mitakesın | öğle yemeği
das Abendessen | das aabıntesın | akşam yemeği
das Fleisch | das flayş | et
das Hähnchen | das heenhın | tavuk
das Rindfleisch | das rintflayş | sığır eti
der Fisch | dea fiş | balık
der Reis | dea rays | pirinç, pilav
die Nudeln | di nuudıln | makarna
die Kartoffeln | di kartofıln | patatesler
die Pommes | di pomıs | patates kızartması
die Suppe | di zupı | çorba
der Salat | dea zalaat | salata
das Gemüse | das gımüüzı | sebze
das Obst | das oopst | meyve
der Apfel | dea apfıl | elma
die Banane | di banaanı | muz
die Orange | di oranjı | portakal
die Tomate | di tomaatı | domates
die Gurke | di gurkı | salatalık
die Zwiebel | di tsviibıl | soğan
der Kuchen | dea kuuhın | kek, pasta
das Eis | das ays | dondurma
der Zucker | dea tsuka | şeker
das Salz | das zalts | tuz
der Pfeffer | dea pfefa | karabiber
`)},
{h:"Ne yersin, ne içersin?",qa:1,r:P(`
Was isst du gern? | vas ist du gern | Ne yemeyi seversin?
Ich esse gern Pizza und Salat. | ih esı gern pitsa unt zalaat | Pizza ve salata yemeyi severim.
Was trinkst du gern? | vas trinkst du gern | Ne içmeyi seversin?
Ich trinke gern Tee. | ih trinkı gern tee | Çay içmeyi severim.
Hast du Hunger? | hast du hunga | Aç mısın?
Ja, ich habe Hunger. | ya ih haabı hunga | Evet, acıktım.
Hast du Durst? | hast du durst | Susadın mı?
Nein, danke. | nayn dankı | Hayır, teşekkürler.
Was isst du zum Frühstück? | vas ist du tsum früüştük | Kahvaltıda ne yersin?
Zum Frühstück esse ich Brot, Käse und Oliven. | tsum früüştük esı ih broot keezı unt oliivın | Kahvaltıda ekmek, peynir ve zeytin yerim.
Isst du Fleisch? | ist du flayş | Et yer misin?
Nein, ich esse kein Schweinefleisch. | nayn ih esı kayn şvaynıflayş | Hayır, domuz eti yemem.
`)}]},

{id:"restoran",s:"Restoran & Kafe",t:"Restoranda ve kafede",g:[
{h:"Sipariş vermek",r:P(`
Ein Tisch für zwei Personen, bitte. | ayn tiş füa tsvay perzoonın bitı | İki kişilik bir masa lütfen.
Ist hier noch frei? | ist hia noh fray | Burası boş mu?
Die Speisekarte, bitte. | di şpayzıkartı bitı | Menü lütfen.
Was möchten Sie trinken? | vas möhtın zi trinkın | Ne içmek istersiniz?
Ich möchte einen Kaffee, bitte. | ih möhtı aynın kafe bitı | Bir kahve istiyorum lütfen.
Was möchten Sie essen? | vas möhtın zi esın | Ne yemek istersiniz?
Ich nehme die Suppe. | ih neemı di zupı | Çorbayı alıyorum.
Was empfehlen Sie? | vas empfeelın zi | Ne tavsiye edersiniz?
Haben Sie vegetarische Gerichte? | haabın zi vegetaariişı gırihtı | Vejetaryen yemekleriniz var mı?
Ohne Zwiebeln, bitte. | oonı tsviibıln bitı | Soğansız lütfen.
Noch ein Wasser, bitte. | noh ayn vasa bitı | Bir su daha lütfen.
Zum Mitnehmen, bitte. | tsum mitneemın bitı | Paket olsun lütfen.
`)},
{h:"Yemekte",r:P(`
Guten Appetit! | gutın apetiit | Afiyet olsun!
Prost! / Zum Wohl! | proost / tsum vool | Şerefe!
Es schmeckt sehr gut. | es şmekt zeer gut | Çok lezzetli.
Hat es Ihnen geschmeckt? | hat es iinın gışmekt | Beğendiniz mi?
Ja, sehr lecker! | ya zeer leka | Evet, çok lezzetliydi!
`)},
{h:"Hesap",qa:1,r:P(`
Die Rechnung, bitte. | di rehnung bitı | Hesap lütfen.
Zusammen oder getrennt? | tsuzamın ooda gıtrent | Birlikte mi, ayrı mı?
Zusammen, bitte. | tsuzamın bitı | Birlikte lütfen.
Das macht 18,50 Euro. | das maht ahttseen oyro fünftsih | Toplam 18,50 euro.
Kann ich mit Karte zahlen? | kan ih mit kartı tsaalın | Kartla ödeyebilir miyim?
Ja, natürlich. | ya natüürlih | Evet, tabii ki.
Zwanzig Euro. Stimmt so. | tsvantsih oyro. ştimt zo | Yirmi euro. Üstü kalsın.
Vielen Dank! Schönen Abend noch! | fiilın dank. şöönın aabınt noh | Çok teşekkürler! İyi akşamlar!
`)}]},

{id:"alisveris",s:"Alışveriş",t:"Alışveriş",g:[
{h:"Mağazada",qa:1,r:P(`
Kann ich Ihnen helfen? | kan ih iinın helfın | Yardımcı olabilir miyim?
Ich suche eine Jacke. | ih zuuhı aynı yakı | Bir ceket arıyorum.
Kann ich Ihnen helfen? | kan ih iinın helfın | Yardımcı olabilir miyim?
Danke, ich schaue nur. | dankı ih şauı nua | Teşekkürler, sadece bakıyorum.
Haben Sie das auch in Größe M? | haabın zi das auh in gröösı em | Bunun M bedeni de var mı?
Ja, hier bitte. | ya hia bitı | Evet, buyurun.
Kann ich das anprobieren? | kan ih das anprobiirın | Bunu deneyebilir miyim?
Ja, die Kabine ist dort. | ya di kabiinı ist dort | Evet, kabin orada.
Wie viel kostet die Hose? | vi fiil kostıt di hoozı | Pantolon ne kadar?
Sie kostet 40 Euro. | zi kostıt firtsih oyro | 40 euro.
Das ist zu teuer. Haben Sie etwas Billigeres? | das ist tsu toya. haabın zi etvas biligırıs | Bu çok pahalı. Daha ucuz bir şey var mı?
Ja, diese hier kostet 25 Euro. | ya diizı hia kostıt fünfunttsvantsih oyro | Evet, bu 25 euro.
`)},
{h:"Markette ve pazarda",qa:1,r:P(`
Was darf es sein? | vas darf es zayn | Ne istersiniz?
Ein Kilo Tomaten, bitte. | ayn kiilo tomaatın bitı | Bir kilo domates lütfen.
Sonst noch etwas? | zonst noh etvas | Başka bir şey?
Nein, danke. Das ist alles. | nayn dankı. das ist alıs | Hayır teşekkürler, hepsi bu.
Haben Sie Milch? | haabın zi milh | Süt var mı?
Ja, im Regal dort. | ya im reegaal dort | Evet, şuradaki rafta.
Brauchen Sie eine Tüte? | brauhın zi aynı tüütı | Poşet ister misiniz?
Ja, bitte. | ya bitı | Evet lütfen.
Wo ist die Kasse? | voo ist di kası | Kasa nerede?
Da vorne rechts. | da fornı rehts | Önde, sağda.
`)},
{h:"Kelimeler",r:P(`
der Supermarkt | dea zuupamarkt | süpermarket
die Bäckerei | di bekıray | fırın
die Apotheke | di apooteekı | eczane
der Markt | dea markt | pazar
das Geschäft | das gışeft | dükkan
das Geld | das gelt | para
bar zahlen | baa tsaalın | nakit ödemek
die Quittung | di kvitung | fiş
das Angebot | das angıboot | indirim, teklif
die Kleidung | di klaydung | giyim
die Hose | di hoozı | pantolon
das Hemd | das hemt | gömlek
das T-Shirt | das tiişört | tişört
das Kleid | das klayt | elbise
der Rock | dea rok | etek
der Pullover | dea puloova | kazak
die Jacke | di yakı | ceket
der Schuh / die Schuhe | dea şuu / di şuuı | ayakkabı
die Tasche | di taşı | çanta
ein Stück | ayn ştük | bir parça
eine Flasche | aynı flaşı | bir şişe
eine Packung | aynı pakung | bir paket
eine Dose | aynı doozı | bir kutu
ein Glas | ayn glaas | bir bardak / kavanoz
eine Tasse | aynı tası | bir fincan
100 Gramm | hundat gram | 100 gram
`)}]},

{id:"sehir",s:"Şehir & Yol",t:"Şehirde, yol tarifi ve ulaşım",g:[
{h:"Yol sormak",qa:1,r:P(`
Entschuldigung, wo ist der Bahnhof? | entşuldigung voo ist dea baanhoof | Affedersiniz, tren istasyonu nerede?
Gehen Sie geradeaus und dann links. | geeın zi gıraadıaus unt dan links | Düz gidin, sonra sola.
Wie komme ich zum Krankenhaus? | vi komı ih tsum krankınhaus | Hastaneye nasıl giderim?
Nehmen Sie den Bus Nummer 5. | neemın zi den bus numa fünf | 5 numaralı otobüse binin.
Ist das weit? | ist das vayt | Uzak mı?
Nein, das ist ganz nah. Nur fünf Minuten zu Fuß. | nayn das ist gants naa. nua fünf minuutın tsu fuus | Hayır, çok yakın. Yürüyerek sadece beş dakika.
Gibt es hier eine Apotheke? | gipt es hia aynı apooteekı | Buralarda eczane var mı?
Ja, gleich da vorne. | ya glayh da fornı | Evet, hemen ileride.
`)},
{h:"Yön tarifi",r:P(`
geradeaus | gıraadıaus | dümdüz
links / nach links | links / naah links | sol / sola
rechts / nach rechts | rehts / naah rehts | sağ / sağa
Biegen Sie an der Ampel links ab. | biigın zi an dea ampıl links ap | Trafik ışığından sola dönün.
die erste Straße rechts | di eerstı ştraası rehts | ilk sokaktan sağa
an der Kreuzung | an dea kroytsung | kavşakta
gegenüber | geegınüüba | karşısında
neben | neebın | yanında
hinter | hinta | arkasında
vor | foa | önünde
zwischen | tsvişın | arasında
in der Nähe | in dea neeı | yakınlarda
Ich habe mich verlaufen. | ih haabı mih ferlaufın | Kayboldum.
`)},
{h:"Ulaşım",r:P(`
der Bus | dea bus | otobüs
die U-Bahn | di uubaan | metro
die S-Bahn | di esbaan | banliyö treni
der Zug | dea tsuuk | tren
die Straßenbahn | di ştraasınbaan | tramvay
das Taxi | das taksi | taksi
das Auto | das auto | araba
das Fahrrad | das faarat | bisiklet
das Flugzeug | das fluuktsoyk | uçak
zu Fuß | tsu fuus | yürüyerek
die Haltestelle | di haltıştelı | durak
der Bahnhof | dea baanhoof | tren istasyonu
der Flughafen | dea fluukhaafın | havalimanı
die Fahrkarte | di faarkartı | bilet
das Gleis | das glays | peron
Ich fahre mit dem Bus. | ih faarı mit dem bus | Otobüsle gidiyorum.
Ich gehe zu Fuß. | ih geeı tsu fuus | Yürüyerek gidiyorum.
`)},
{h:"Garda / bilet",qa:1,r:P(`
Eine Fahrkarte nach Berlin, bitte. | aynı faarkartı naah berliin bitı | Berlin'e bir bilet lütfen.
Einfach oder hin und zurück? | aynfah ooda hin unt tsurük | Tek yön mü, gidiş-dönüş mü?
Wann fährt der nächste Zug? | van feert dea neekstı tsuuk | Bir sonraki tren ne zaman?
Um 10:15 Uhr von Gleis 3. | um tseen ua fünftseen fon glays dray | 10:15'te, 3. perondan.
Muss ich umsteigen? | mus ih umştaygın | Aktarma yapmam gerekiyor mu?
Ja, in Hannover. | ya in hanoofa | Evet, Hannover'de.
`)},
{h:"Şehirdeki yerler",r:P(`
die Stadt | di ştat | şehir
das Dorf | das dorf | köy
die Straße | di ştraası | cadde, sokak
der Platz | dea plats | meydan
die Bank | di bank | banka
die Post | di post | postane
die Schule | di şuulı | okul
die Universität | di univerzitet | üniversite
das Krankenhaus | das krankınhaus | hastane
die Praxis | di praksis | muayenehane
das Restaurant | das restoran | restoran
das Hotel | das hotel | otel
das Kino | das kiino | sinema
der Park | dea park | park
das Museum | das muzeeum | müze
die Moschee | di moşee | cami
die Kirche | di kirhı | kilise
das Rathaus | das raathaus | belediye binası
`)}]},

{id:"ev",s:"Ev",t:"Ev ve eşyalar",g:[
{h:"Odalar ve eşyalar",r:P(`
die Wohnung | di voonung | daire
das Haus | das haus | ev
das Zimmer | das tsima | oda
das Wohnzimmer | das voontsima | oturma odası
das Schlafzimmer | das şlaaftsima | yatak odası
die Küche | di küühı | mutfak
das Bad | das baat | banyo
die Toilette | di toyletı | tuvalet
der Flur | dea fluua | koridor
der Balkon | dea balkon | balkon
der Garten | dea gartın | bahçe
der Tisch | dea tiş | masa
der Stuhl | dea ştuul | sandalye
das Bett | das bet | yatak
das Sofa | das zoofa | kanepe
der Schrank | dea şrank | dolap
die Lampe | di lampı | lamba
das Fenster | das fensta | pencere
die Tür | di tüür | kapı
der Kühlschrank | dea küülşrank | buzdolabı
der Herd | dea heert | ocak
die Waschmaschine | di vaşmaşiinı | çamaşır makinesi
der Fernseher | dea fernzeea | televizyon
der Schlüssel | dea şlüsıl | anahtar
die Miete | di miitı | kira
`)},
{h:"Ev hakkında soru-cevap",qa:1,r:P(`
Wie ist deine Wohnung? | vi ist daynı voonung | Evin nasıl?
Meine Wohnung ist klein, aber schön. | maynı voonung ist klayn aaba şöön | Evim küçük ama güzel.
Wie viele Zimmer hat die Wohnung? | vi fiilı tsima hat di voonung | Daire kaç odalı?
Sie hat drei Zimmer, eine Küche und ein Bad. | zi hat dray tsima aynı küühı unt ayn baat | Üç oda, bir mutfak ve bir banyosu var.
Wie hoch ist die Miete? | vi hooh ist di miitı | Kira ne kadar?
Die Miete ist 600 Euro warm. | di miitı ist zekshundat oyro varm | Kira ısınma dahil 600 euro.
In welchem Stock wohnst du? | in velhım ştok voonst du | Kaçıncı katta oturuyorsun?
Im dritten Stock. | im dritın ştok | Üçüncü katta.
`)}]},

{id:"rutin",s:"Günlük Rutin",t:"Günlük rutin",n:"Ayrılabilen fiillere dikkat: aufstehen → Ich stehe um 7 Uhr auf. Ön ek (auf) cümlenin sonuna gider.",g:[
{h:"Bir günüm",r:P(`
Ich stehe um 7 Uhr auf. | ih şteeı um ziibın ua auf | Saat 7'de kalkarım.
Ich dusche. | ih duuşı | Duş alırım.
Ich putze meine Zähne. | ih putsı maynı tseenı | Dişlerimi fırçalarım.
Ich ziehe mich an. | ih tsiiı mih an | Giyinirim.
Ich frühstücke um halb acht. | ih früüştükı um halp aht | Yedi buçukta kahvaltı yaparım.
Ich fahre mit dem Auto zur Arbeit. | ih faarı mit dem auto tsua arbayt | Arabayla işe giderim.
Ich arbeite von 9 bis 17 Uhr. | ih arbaytı fon noyn bis ziiptseen ua | 9'dan 17'ye kadar çalışırım.
Ich mache Mittagspause. | ih mahı mitaakspauzı | Öğle arası veririm.
Ich komme um 18 Uhr nach Hause. | ih komı um ahttseen ua naah hauzı | Saat 18'de eve gelirim.
Ich kaufe im Supermarkt ein. | ih kaufı im zuupamarkt ayn | Süpermarketten alışveriş yaparım.
Ich koche das Abendessen. | ih kohı das aabıntesın | Akşam yemeğini pişiririm.
Ich lerne Deutsch. | ih lernı doyç | Almanca çalışırım.
Abends sehe ich fern. | aabınts zeeı ih fern | Akşamları televizyon izlerim.
Ich rufe meine Mutter an. | ih ruufı maynı muta an | Annemi ararım.
Ich räume auf. | ih roymı auf | Ortalığı toplarım.
Ich gehe um 23 Uhr ins Bett. | ih geeı um drayunttsvantsih ua ins bet | Saat 23'te yatarım.
`)},
{h:"Rutin soruları",qa:1,r:P(`
Wann stehst du auf? | van şteest du auf | Ne zaman kalkıyorsun?
Ich stehe um 6:30 Uhr auf. | ih şteeı um halp ziibın auf | 6:30'da kalkıyorum.
Was machst du am Wochenende? | vas mahst du am vohınendı | Hafta sonu ne yapıyorsun?
Am Wochenende treffe ich Freunde. | am vohınendı trefı ih froyndı | Hafta sonu arkadaşlarımla buluşuyorum.
Wie kommst du zur Arbeit? | vi komst du tsua arbayt | İşe nasıl gidiyorsun?
Mit dem Bus. Das dauert 20 Minuten. | mit dem bus. das dauat tsvantsih minuutın | Otobüsle. 20 dakika sürüyor.
Wann hast du Feierabend? | van hast du fayaraabınt | İşten ne zaman çıkıyorsun?
Um fünf Uhr. | um fünf ua | Saat beşte.
`)}]},

{id:"hobi",s:"Hobiler",t:"Hobiler ve boş zaman",g:[
{h:"Aktiviteler",r:P(`
Fußball spielen | fuusbal şpiilın | futbol oynamak
schwimmen | şvimın | yüzmek
lesen | leezın | okumak
Musik hören | muziik hörın | müzik dinlemek
tanzen | tantsın | dans etmek
reisen | rayzın | seyahat etmek
kochen | kohın | yemek yapmak
Rad fahren | raat faarın | bisiklet sürmek
joggen | coggın | koşu yapmak
wandern | vandan | doğa yürüyüşü yapmak
fotografieren | fotografiirın | fotoğraf çekmek
malen | maalın | resim yapmak
Gitarre spielen | gitarı şpiilın | gitar çalmak
ins Kino gehen | ins kiino geeın | sinemaya gitmek
Freunde treffen | froyndı trefın | arkadaşlarla buluşmak
spazieren gehen | şpatsiirın geeın | yürüyüşe çıkmak
ins Fitnessstudio gehen | ins fitnısştuudio geeın | spor salonuna gitmek
`)},
{h:"Boş zaman soru-cevap",qa:1,r:P(`
Was machst du gern in deiner Freizeit? | vas mahst du gern in dayna fraytsayt | Boş zamanında ne yapmayı seversin?
Ich schwimme gern und höre Musik. | ih şvimı gern unt hörı muziik | Yüzmeyi ve müzik dinlemeyi severim.
Spielst du gern Fußball? | şpiilst du gern fuusbal | Futbol oynamayı sever misin?
Ja, sehr gern! | ya zeer gern | Evet, çok severim!
Wie oft machst du Sport? | vi oft mahst du şport | Ne sıklıkla spor yaparsın?
Zweimal pro Woche. | tsvaymaal pro vohı | Haftada iki kez.
Hast du am Samstag Zeit? | hast du am zamstak tsayt | Cumartesi vaktin var mı?
Ja, ich habe Zeit. | ya ih haabı tsayt | Evet, vaktim var.
Wollen wir ins Kino gehen? | volın via ins kiino geeın | Sinemaya gidelim mi?
Gute Idee! Wann treffen wir uns? | gutı idee! van trefın via uns | İyi fikir! Ne zaman buluşalım?
Um acht vor dem Kino. | um aht foa dem kiino | Saat sekizde sinemanın önünde.
Okay, bis dann! | okey bis dan | Tamam, görüşürüz!
`)}]},

{id:"saglik",s:"Sağlık",t:"Vücut, sağlık ve doktorda",n:"Fizyoterapist olarak hasta ile konuşurken işine yarayacak cümleler de ekli.",g:[
{h:"Vücut",r:P(`
der Kopf | dea kopf | baş
das Gesicht | das gısiht | yüz
das Auge / die Augen | das augı / di augın | göz / gözler
das Ohr | das oor | kulak
die Nase | di naazı | burun
der Mund | dea munt | ağız
der Zahn | dea tsaan | diş
der Hals | dea hals | boğaz, boyun
der Nacken | dea nakın | ense
die Schulter | di şulta | omuz
der Arm | dea arm | kol
der Ellenbogen | dea elınboogın | dirsek
die Hand | di hant | el
der Finger | dea finga | parmak
der Rücken | dea rükın | sırt
der Bauch | dea bauh | karın
die Brust | di brust | göğüs
die Hüfte | di hüftı | kalça
das Bein | das bayn | bacak
das Knie | das knii | diz
der Fuß | dea fuus | ayak
das Herz | das herts | kalp
`)},
{h:"Şikayetler",r:P(`
Ich habe Kopfschmerzen. | ih haabı kopfşmertsın | Başım ağrıyor.
Ich habe Rückenschmerzen. | ih haabı rükınşmertsın | Sırtım ağrıyor.
Ich habe Bauchschmerzen. | ih haabı bauhşmertsın | Karnım ağrıyor.
Mein Knie tut weh. | mayn knii tut vee | Dizim ağrıyor.
Meine Schulter tut weh. | maynı şulta tut vee | Omzum ağrıyor.
Ich habe Fieber. | ih haabı fiiba | Ateşim var.
Ich habe Husten und Schnupfen. | ih haabı huustın unt şnupfın | Öksürüğüm ve nezlem var.
Ich bin erkältet. | ih bin erkeltıt | Üşüttüm.
Mir ist schlecht. | mia ist şleht | Midem bulanıyor.
Mir ist schwindelig. | mia ist şvindılih | Başım dönüyor.
Ich bin krank. | ih bin krank | Hastayım.
`)},
{h:"Doktorda",qa:1,r:P(`
Ich möchte einen Termin, bitte. | ih möhtı aynın termiin bitı | Bir randevu istiyorum lütfen.
Haben Sie Ihre Versicherungskarte? | haabın zi iirı ferziharungskartı | Sigorta kartınız yanınızda mı?
Was fehlt Ihnen? | vas feelt iinın | Neyiniz var?
Ich habe Halsschmerzen. | ih haabı halsşmertsın | Boğazım ağrıyor.
Wo tut es weh? | voo tut es vee | Neresi ağrıyor?
Hier, am Rücken. | hia am rükın | Burası, sırtım.
Seit wann haben Sie die Schmerzen? | zayt van haabın zi di şmertsın | Ne zamandan beri ağrınız var?
Seit drei Tagen. | zayt dray taagın | Üç günden beri.
Nehmen Sie diese Tabletten dreimal täglich. | neemın zi diizı tabletın draymaal teeklih | Bu tabletleri günde üç kez alın.
Danke, Frau Doktor. | dankı frau doktor | Teşekkürler doktor hanım.
`)},
{h:"Fizyoterapide (hastaya)",r:P(`
Bitte legen Sie sich hin. | bitı leegın zi zih hin | Lütfen uzanın.
Bitte setzen Sie sich. | bitı zetsın zi zih | Lütfen oturun.
Heben Sie den Arm. | heebın zi den arm | Kolunuzu kaldırın.
Beugen Sie das Knie. | boygın zi das knii | Dizinizi bükün.
Strecken Sie das Bein. | ştrekın zi das bayn | Bacağınızı uzatın.
Atmen Sie tief ein und aus. | aatmın zi tiif ayn unt aus | Derin nefes alın ve verin.
Tut das weh? | tut das vee | Bu ağrıtıyor mu?
Sagen Sie Bescheid, wenn es wehtut. | zaagın zi bışayt ven es veetut | Ağrırsa söyleyin.
Machen Sie diese Übung zu Hause. | mahın zi diizı üübung tsu hauzı | Bu egzersizi evde yapın.
Zehnmal wiederholen. | tseenmaal viidahoolın | On kez tekrarlayın.
Wie fühlen Sie sich? | vi füülın zi zih | Kendinizi nasıl hissediyorsunuz?
Bis nächste Woche! | bis neekstı vohı | Haftaya görüşürüz!
`)},
{h:"Acil durum",r:P(`
Hilfe! | hilfı | İmdat!
Rufen Sie einen Krankenwagen! | ruufın zi aynın krankınvaagın | Ambulans çağırın!
Ich brauche einen Arzt. | ih brauhı aynın artst | Doktora ihtiyacım var.
Gute Besserung! | gutı besırung | Geçmiş olsun!
`)}]},

{id:"hava",s:"Hava",t:"Hava durumu",g:[
{h:"Hava nasıl?",r:P(`
Wie ist das Wetter heute? | vi ist das veta hoytı | Bugün hava nasıl?
Die Sonne scheint. | di zonı şaynt | Güneş parlıyor.
Es ist sonnig. | es ist zonih | Hava güneşli.
Es regnet. | es reegnıt | Yağmur yağıyor.
Es schneit. | es şnayt | Kar yağıyor.
Es ist windig. | es ist vindih | Rüzgarlı.
Es ist bewölkt. | es ist bıvölkt | Bulutlu.
Es ist neblig. | es ist neeblih | Sisli.
Es gewittert. | es gıvitat | Gök gürültülü fırtına var.
Es ist kalt. / Es ist warm. | es ist kalt / es ist varm | Hava soğuk. / Hava sıcak.
Es ist heiß. | es ist hays | Çok sıcak.
Es sind 20 Grad. | es zint tsvantsih graat | Hava 20 derece.
Es sind minus 5 Grad. | es zint miinus fünf graat | Hava eksi 5 derece.
Mir ist kalt. | mia ist kalt | Üşüyorum.
Mir ist warm. | mia ist varm | Sıcakladım.
der Regenschirm | dea reegınşirm | şemsiye
`)}]},

{id:"resmi",s:"Telefon & Resmi",t:"Telefon, randevu, otel ve form doldurma",g:[
{h:"Telefonda",qa:1,r:P(`
Praxis Dr. Weber, guten Tag. | praksis doktor veeba gutın tak | Dr. Weber muayenehanesi, iyi günler.
Guten Tag, hier ist Berat Yılmaz. | gutın tak hia ist berat yılmaz | İyi günler, ben Berat Yılmaz.
Kann ich bitte mit Frau Müller sprechen? | kan ih bitı mit frau müla şprehın | Bayan Müller ile görüşebilir miyim?
Einen Moment, ich verbinde. | aynın moment ih ferbindı | Bir dakika, bağlıyorum.
Ich möchte einen Termin vereinbaren. | ih möhtı aynın termiin feraynbaarın | Randevu almak istiyorum.
Geht es am Montag um 10 Uhr? | geet es am moontak um tseen ua | Pazartesi saat 10 olur mu?
Ja, das passt gut. | ya das past gut | Evet, uygun.
Gut, dann bis Montag. Auf Wiederhören! | gut dan bis moontak. auf viidahörın | Tamam, o zaman pazartesi görüşürüz!
`)},
{h:"Diğer telefon cümleleri",r:P(`
Sie ist leider nicht da. | zi ist layda niht da | Maalesef burada değil.
Kann ich eine Nachricht hinterlassen? | kan ih aynı naahriht hintalasın | Mesaj bırakabilir miyim?
Rufen Sie bitte später noch einmal an. | ruufın zi bitı şpeeta noh aynmaal an | Lütfen daha sonra tekrar arayın.
Ich muss den Termin absagen. | ih mus den termiin apzaagın | Randevuyu iptal etmem gerekiyor.
Kann ich den Termin verschieben? | kan ih den termiin ferşiibın | Randevuyu erteleyebilir miyim?
Ich komme etwas später. | ih komı etvas şpeeta | Biraz geç geleceğim.
Da kann ich leider nicht. | da kan ih layda niht | O zaman maalesef olmaz.
Falsch verbunden. | falş ferbundın | Yanlış numara.
`)},
{h:"Otelde",qa:1,r:P(`
Ich habe ein Zimmer reserviert. | ih haabı ayn tsima rezerviirt | Bir oda ayırttım.
Wie ist Ihr Name, bitte? | vi ist ia naamı bitı | Adınız nedir lütfen?
Haben Sie ein Einzelzimmer frei? | haabın zi ayn ayntsıltsima fray | Boş tek kişilik odanız var mı?
Für wie viele Nächte? | füa vi fiilı nehtı | Kaç gece için?
Für zwei Nächte. Ist das Frühstück inklusive? | füa tsvay nehtı. ist das früüştük inkluziivı | İki gece. Kahvaltı dahil mi?
Ja, von 7 bis 10 Uhr. | ya fon ziibın bis tseen ua | Evet, 7'den 10'a kadar.
Wo ist der Aufzug? | voo ist dea auftsuuk | Asansör nerede?
Dort links. | dort links | Şurada, solda.
`)},
{h:"Form doldurma (Formular)",r:P(`
der Vorname | dea foornaamı | ad
der Nachname / Familienname | dea naahnaamı / familiyınnaamı | soyad
die Adresse | di adresı | adres
die Hausnummer | di hausnuma | kapı numarası
die Postleitzahl | di postlayttsaal | posta kodu
der Wohnort | dea voonort | ikamet yeri
das Geburtsdatum | das gıburtsdaatum | doğum tarihi
der Geburtsort | dea gıburtsort | doğum yeri
die Staatsangehörigkeit | di ştaatsangıhöörihkayt | uyruk
der Familienstand | dea familiyınştant | medeni hal
ledig / verheiratet / geschieden | leedih / ferhayratıt / gışiidın | bekar / evli / boşanmış
das Geschlecht: männlich / weiblich | das gışleht: menlih / vayplih | cinsiyet: erkek / kadın
der Beruf | dea bıruuf | meslek
die Telefonnummer | di telefoonnuma | telefon numarası
das Datum | das daatum | tarih
die Unterschrift | di untaşrift | imza
`)}]},

{id:"kucuk",s:"Bağlaçlar",t:"Bağlaçlar ve küçük ama önemli kelimeler",g:[
{h:"En sık kullanılanlar",r:P(`
und | unt | ve
oder | ooda | veya
aber | aaba | ama
denn | den | çünkü
auch | auh | de, da, dahi
sehr | zeer | çok (sıfatla)
viel | fiil | çok (miktar)
nur | nua | sadece
noch | noh | hâlâ, daha
schon | şoon | zaten, çoktan
hier | hia | burada
da / dort | da / dort | orada
gern | gern | severek, memnuniyetle
leider | layda | maalesef
zusammen | tsuzamın | birlikte
allein | alayn | yalnız
mit | mit | ile
ohne | oonı | -sız, -siz
für | füa | için
es gibt | es gipt | var (bulunuyor)
ein bisschen | ayn bishın | biraz
alles | alıs | her şey
nichts | nihts | hiçbir şey
etwas | etvas | bir şey
jemand | yeemant | birisi
niemand | niimant | hiç kimse
wieder | viida | yine
zuerst | tsuerst | önce
dann | dan | sonra
`)}]},

{id:"fiiller",s:"Fiiller",t:"A1 için en önemli 60 fiil",n:"Mastar halleri. Çekim kuralları aşağıdaki gramer bölümünde.",g:[
{h:"Temel fiiller",r:P(`
sein | zayn | olmak
haben | haabın | sahip olmak
werden | veerdın | olmak (dönüşmek)
machen | mahın | yapmak
gehen | geeın | gitmek (yürüyerek)
kommen | komın | gelmek
fahren | faarın | (araçla) gitmek, sürmek
wohnen | voonın | oturmak, ikamet etmek
arbeiten | arbaytın | çalışmak
lernen | lernın | öğrenmek
sprechen | şprehın | konuşmak
sagen | zaagın | söylemek
fragen | fraagın | sormak
antworten | antvortın | cevap vermek
heißen | haysın | adı olmak
verstehen | ferşteeın | anlamak
wissen | visın | bilmek
kennen | kenın | tanımak
sehen | zeeın | görmek
hören | hörın | duymak, dinlemek
lesen | leezın | okumak
schreiben | şraybın | yazmak
essen | esın | yemek
trinken | trinkın | içmek
schlafen | şlaafın | uyumak
kaufen | kaufın | satın almak
bezahlen | bıtsaalın | ödemek
brauchen | brauhın | ihtiyaç duymak
suchen | zuuhın | aramak
finden | findın | bulmak
geben | geebın | vermek
nehmen | neemın | almak
bringen | bringın | getirmek
helfen | helfın | yardım etmek
spielen | şpiilın | oynamak, çalmak
lieben | liibın | sevmek
mögen | möögın | hoşlanmak
möchten | möhtın | istemek (kibar)
wollen | volın | istemek
können | könın | -ebilmek
müssen | müsın | zorunda olmak
dürfen | dürfın | izinli olmak
sollen | zolın | -meli, -malı
öffnen | öfnın | açmak
schließen | şliisın | kapatmak
beginnen | bıginın | başlamak
warten | vartın | beklemek
bleiben | blaybın | kalmak
treffen | trefın | buluşmak
zeigen | tsaygın | göstermek
denken | denkın | düşünmek
glauben | glaubın | inanmak, sanmak
leben | leebın | yaşamak
sitzen | zitsın | oturmak (sandalyede)
stehen | şteeın | ayakta durmak
liegen | liigın | yatmak, bulunmak
laufen | laufın | koşmak, yürümek
fliegen | fliigın | uçmak
gefallen | gıfalın | hoşa gitmek
besuchen | bızuuhın | ziyaret etmek
`)}]},

{id:"gramer",s:"Gramer",t:"A1 gramer özeti",n:"A1'de bilmen gereken bütün temel gramer konuları, Türkçe açıklama ve okunuşlu örneklerle.",html:`
<div class="gram"><h3>1. Şahıs zamirleri, sein (olmak) ve haben (sahip olmak)</h3>
<table class="stack"><thead><tr><th>Zamir</th><th>Türkçe</th><th>sein</th><th>haben</th></tr></thead><tbody>
<tr><td>ich <em>(ih)</em></td><td>ben</td><td>bin <em>(bin)</em></td><td>habe <em>(haabı)</em></td></tr>
<tr><td>du <em>(du)</em></td><td>sen</td><td>bist <em>(bist)</em></td><td>hast <em>(hast)</em></td></tr>
<tr><td>er / sie / es <em>(ea / zi / es)</em></td><td>o (erkek / kadın / nötr)</td><td>ist <em>(ist)</em></td><td>hat <em>(hat)</em></td></tr>
<tr><td>wir <em>(via)</em></td><td>biz</td><td>sind <em>(zint)</em></td><td>haben <em>(haabın)</em></td></tr>
<tr><td>ihr <em>(ia)</em></td><td>siz (samimi çoğul)</td><td>seid <em>(zayt)</em></td><td>habt <em>(haapt)</em></td></tr>
<tr><td>sie / Sie <em>(zi)</em></td><td>onlar / Siz (resmi)</td><td>sind <em>(zint)</em></td><td>haben <em>(haabın)</em></td></tr>
</tbody></table>
<p class="tip">Büyük harfle <b>Sie</b> resmi "Siz" demektir; tanımadığın kişilere, doktora, öğretmene hep <b>Sie</b> ile hitap et.</p></div>

<div class="gram"><h3>2. Düzenli fiil çekimi (şimdiki/geniş zaman)</h3>
<p>Fiilin sonundaki <b>-en</b> atılır, şahıs eki eklenir. Almancada şimdiki zaman ile geniş zaman aynıdır: <i>Ich wohne</i> = oturuyorum / otururum.</p>
<table class="stack"><thead><tr><th>Şahıs</th><th>Ek</th><th>wohnen</th><th>lernen</th><th>arbeiten</th></tr></thead><tbody>
<tr><td>ich</td><td>-e</td><td>wohne <em>(voonı)</em></td><td>lerne</td><td>arbeite</td></tr>
<tr><td>du</td><td>-st</td><td>wohnst <em>(voonst)</em></td><td>lernst</td><td>arbeitest</td></tr>
<tr><td>er/sie/es</td><td>-t</td><td>wohnt <em>(voont)</em></td><td>lernt</td><td>arbeitet</td></tr>
<tr><td>wir</td><td>-en</td><td>wohnen</td><td>lernen</td><td>arbeiten</td></tr>
<tr><td>ihr</td><td>-t</td><td>wohnt</td><td>lernt</td><td>arbeitet</td></tr>
<tr><td>sie/Sie</td><td>-en</td><td>wohnen</td><td>lernen</td><td>arbeiten</td></tr>
</tbody></table>
<p><b>Ünlüsü değişen fiiller</b> (sadece du ve er/sie/es'te): sprechen → du spr<b>i</b>chst, er spr<b>i</b>cht · fahren → du f<b>ä</b>hrst · essen → du <b>i</b>sst · lesen → du l<b>ie</b>st · nehmen → du n<b>imm</b>st · sehen → du s<b>ie</b>hst · schlafen → du schl<b>ä</b>fst · helfen → du h<b>i</b>lfst · geben → du g<b>i</b>bst · treffen → du tr<b>i</b>ffst.</p></div>

<div class="gram"><h3>3. Artikeller: der, die, das</h3>
<table class="stack"><thead><tr><th></th><th>Belirli</th><th>Belirsiz</th><th>Olumsuz</th></tr></thead><tbody>
<tr><td>Eril (maskulin)</td><td>der <em>(dea)</em></td><td>ein <em>(ayn)</em></td><td>kein <em>(kayn)</em></td></tr>
<tr><td>Dişil (feminin)</td><td>die <em>(di)</em></td><td>eine <em>(aynı)</em></td><td>keine <em>(kaynı)</em></td></tr>
<tr><td>Nötr (neutral)</td><td>das <em>(das)</em></td><td>ein <em>(ayn)</em></td><td>kein <em>(kayn)</em></td></tr>
<tr><td>Çoğul (plural)</td><td>die <em>(di)</em></td><td>–</td><td>keine <em>(kaynı)</em></td></tr>
</tbody></table>
<ul><li>Her ismi artikeliyle birlikte ezberle: <b>der</b> Tisch, <b>die</b> Lampe, <b>das</b> Bett.</li>
<li><b>-ung, -heit, -keit, -ion, -tät</b> ile bitenler hep <b>die</b>: die Wohnung, die Information.</li>
<li><b>-chen, -lein</b> ile bitenler hep <b>das</b>: das Brötchen, das Mädchen.</li>
<li>Günler, aylar, mevsimler hep <b>der</b>: der Montag, der Mai, der Sommer.</li>
<li>Çoğulda artikel her zaman <b>die</b>: die Kinder, die Tische.</li></ul></div>

<div class="gram"><h3>4. Cümle yapısı: fiil hep 2. sırada</h3>
<table class="stack"><thead><tr><th>1. sıra</th><th>2. sıra (fiil)</th><th>Geri kalan</th></tr></thead><tbody>
<tr><td>Ich</td><td>lerne</td><td>heute Deutsch.</td></tr>
<tr><td>Heute</td><td>lerne</td><td>ich Deutsch.</td></tr>
<tr><td>Wo</td><td>wohnst</td><td>du?</td></tr>
</tbody></table>
<p><b>Evet/hayır soruları</b>nda fiil başa gelir: <i>Lernst du Deutsch?</i> (Almanca öğreniyor musun?) → <i>Ja, ich lerne Deutsch.</i></p></div>

<div class="gram"><h3>5. Olumsuzluk: nicht mi, kein mi?</h3>
<ul><li><b>kein / keine</b> → isimden önce ("ein" yerine): <i>Ich habe <b>kein</b> Auto.</i> (Arabam yok.)</li>
<li><b>nicht</b> → fiil, sıfat, isim olmayan her şey: <i>Ich arbeite <b>nicht</b>.</i> (Çalışmıyorum.) <i>Das ist <b>nicht</b> teuer.</i> (Pahalı değil.)</li></ul></div>

<div class="gram"><h3>6. Akkusativ (-i hâli, nesne)</h3>
<p>Sadece eril (der) değişir: <b>der → den, ein → einen, kein → keinen</b>. die, das ve çoğul aynı kalır.</p>
<p>Akkusativ alan sık fiiller: haben, kaufen, brauchen, suchen, essen, trinken, möchten, nehmen, sehen, besuchen. Bir de <b>es gibt</b> (var): <i>Es gibt einen Park.</i></p></div>

<div class="gram"><h3>7. Dativ (-e hâli) kısaca</h3>
<table class="stack"><thead><tr><th></th><th>Nominativ</th><th>Akkusativ</th><th>Dativ</th></tr></thead><tbody>
<tr><td>Eril</td><td>der / ein</td><td>den / einen</td><td>dem / einem</td></tr>
<tr><td>Dişil</td><td>die / eine</td><td>die / eine</td><td>der / einer</td></tr>
<tr><td>Nötr</td><td>das / ein</td><td>das / ein</td><td>dem / einem</td></tr>
<tr><td>Çoğul</td><td>die</td><td>die</td><td>den (+n)</td></tr>
</tbody></table>
<p>Bu edatlardan sonra hep Dativ: <b>mit, bei, zu, von, aus, nach, seit</b>. Kısaltmalar: zu dem = <b>zum</b>, zu der = <b>zur</b>, in dem = <b>im</b>, an dem = <b>am</b>, bei dem = <b>beim</b>.</p></div>

<div class="gram"><h3>8. Modal fiiller (können, müssen, wollen, möchten, dürfen)</h3>
<table class="stack"><thead><tr><th></th><th>können (-ebilmek)</th><th>müssen (zorunda)</th><th>wollen (istemek)</th><th>möchten (isterim)</th><th>dürfen (izin)</th></tr></thead><tbody>
<tr><td>ich</td><td>kann</td><td>muss</td><td>will</td><td>möchte</td><td>darf</td></tr>
<tr><td>du</td><td>kannst</td><td>musst</td><td>willst</td><td>möchtest</td><td>darfst</td></tr>
<tr><td>er/sie/es</td><td>kann</td><td>muss</td><td>will</td><td>möchte</td><td>darf</td></tr>
<tr><td>wir</td><td>können</td><td>müssen</td><td>wollen</td><td>möchten</td><td>dürfen</td></tr>
<tr><td>ihr</td><td>könnt</td><td>müsst</td><td>wollt</td><td>möchtet</td><td>dürft</td></tr>
<tr><td>sie/Sie</td><td>können</td><td>müssen</td><td>wollen</td><td>möchten</td><td>dürfen</td></tr>
</tbody></table>
<p>Modal fiil 2. sırada, asıl fiil mastar halinde <b>en sonda</b>: <i>Ich <b>kann</b> gut <b>schwimmen</b>.</i></p></div>

<div class="gram"><h3>9. İyelik: mein, dein, sein…</h3>
<table class="stack"><thead><tr><th>Kim</th><th>Eril / Nötr</th><th>Dişil / Çoğul</th><th>Türkçe</th></tr></thead><tbody>
<tr><td>ich</td><td>mein <em>(mayn)</em></td><td>meine <em>(maynı)</em></td><td>benim</td></tr>
<tr><td>du</td><td>dein <em>(dayn)</em></td><td>deine <em>(daynı)</em></td><td>senin</td></tr>
<tr><td>er / es</td><td>sein <em>(zayn)</em></td><td>seine <em>(zaynı)</em></td><td>onun (erkek)</td></tr>
<tr><td>sie</td><td>ihr <em>(ia)</em></td><td>ihre <em>(iirı)</em></td><td>onun (kadın)</td></tr>
<tr><td>wir</td><td>unser <em>(unza)</em></td><td>unsere <em>(unzırı)</em></td><td>bizim</td></tr>
<tr><td>ihr</td><td>euer <em>(oya)</em></td><td>eure <em>(oyrı)</em></td><td>sizin</td></tr>
<tr><td>sie / Sie</td><td>ihr / Ihr <em>(ia)</em></td><td>ihre / Ihre <em>(iirı)</em></td><td>onların / sizin (resmi)</td></tr>
</tbody></table></div>

<div class="gram"><h3>10. Perfekt (geçmiş zaman, konuşmada)</h3>
<p><b>haben / sein + Partizip II</b> (en sonda). Düzenli: <b>ge-…-t</b> (gelernt, gemacht, gekauft). Düzensiz: <b>ge-…-en</b> (gegessen, getrunken, gesehen, geschrieben).</p>
<p>Hareket ve değişim bildiren fiiller <b>sein</b> ile: gehen → ich <b>bin</b> gegangen, fahren → ich <b>bin</b> gefahren, kommen → ich <b>bin</b> gekommen, fliegen, aufstehen, bleiben.</p></div>

<div class="gram"><h3>11. Ayrılabilen fiiller ve emir kipi</h3>
<p>Ön ek cümlenin sonuna gider: <b>auf</b>stehen → Ich stehe um 7 Uhr <b>auf</b>. Sık ön ekler: an, auf, aus, ein, mit, zu, fern, ab.</p>
<p><b>Resmi emir (Sie)</b>: fiil başa + Sie: <i>Kommen Sie!</i> (Gelin!) <i>Setzen Sie sich!</i> (Oturun!) <b>Samimi emir (du)</b>: <i>Komm!</i> <i>Hör zu!</i></p></div>

<div class="gram"><h3>12. Zaman edatları: um, am, im</h3>
<ul><li><b>um</b> + saat: um 8 Uhr</li><li><b>am</b> + gün / günün bölümü: am Montag, am Abend, am Wochenende</li><li><b>im</b> + ay / mevsim: im Mai, im Winter</li><li><b>von … bis</b>: von 9 bis 17 Uhr · <b>seit</b>: seit zwei Jahren (iki yıldır)</li></ul></div>
`,g:[
{h:"Gramer örnekleri (dinleyerek tekrar et)",r:P(`
Ich bin Physiotherapeut. | ih bin füzyoterapoyt | Ben fizyoterapistim. (sein)
Du bist sehr nett. | du bist zeer net | Sen çok kibarsın. (sein)
Wir haben keine Zeit. | via haabın kaynı tsayt | Vaktimiz yok. (haben + keine)
Sie spricht gut Deutsch. | zi şpriht gut doyç | O iyi Almanca konuşuyor. (sprechen)
Fährst du nach Berlin? | feerst du naah berliin | Berlin'e mi gidiyorsun? (fahren)
Heute lerne ich Deutsch. | hoytı lernı ih doyç | Bugün Almanca çalışıyorum. (fiil 2. sırada)
Ich habe kein Auto. | ih haabı kayn auto | Arabam yok. (kein)
Ich komme heute nicht. | ih komı hoytı niht | Bugün gelmiyorum. (nicht)
Ich habe einen Bruder. | ih haabı aynın bruuda | Bir erkek kardeşim var. (Akkusativ)
Ich brauche den Schlüssel. | ih brauhı den şlüsıl | Anahtara ihtiyacım var. (Akkusativ)
Es gibt hier einen Supermarkt. | es gipt hia aynın zuupamarkt | Burada bir süpermarket var.
Ich fahre mit dem Zug. | ih faarı mit dem tsuuk | Trenle gidiyorum. (Dativ)
Ich wohne bei meinen Eltern. | ih voonı bay maynın eltan | Annemlerle oturuyorum. (Dativ)
Ich gehe zum Arzt. | ih geeı tsum artst | Doktora gidiyorum. (zum)
Ich kann gut schwimmen. | ih kan gut şvimın | İyi yüzebilirim. (können)
Ich muss heute arbeiten. | ih mus hoytı arbaytın | Bugün çalışmak zorundayım. (müssen)
Ich möchte einen Tee trinken. | ih möhtı aynın tee trinkın | Bir çay içmek istiyorum. (möchten)
Darf ich hier rauchen? | darf ih hia rauhın | Burada sigara içebilir miyim? (dürfen)
Das ist mein Bruder und das ist meine Schwester. | das ist mayn bruuda unt das ist maynı şvesta | Bu benim erkek kardeşim, bu da kız kardeşim.
Ich habe Deutsch gelernt. | ih haabı doyç gılernt | Almanca öğrendim. (Perfekt)
Ich habe Pizza gegessen. | ih haabı pitsa gıgesın | Pizza yedim. (Perfekt)
Ich bin nach Berlin gefahren. | ih bin naah berliin gıfaarın | Berlin'e gittim. (Perfekt + sein)
Gestern bin ich früh aufgestanden. | gestan bin ih früü aufgıştandın | Dün erken kalktım.
Kommen Sie bitte herein! | komın zi bitı herayn | Lütfen içeri girin! (emir)
`)}]},

{id:"diyalog",s:"Diyaloglar",t:"Örnek diyaloglar",n:"Her diyaloğu dinle, sonra rolleri değiştirerek sesli tekrar et.",g:[
{h:"Kursta tanışma",dlg:1,r:P(`
Hallo! Ich bin Anna. Und wie heißt du? | halo! ih bin ana. unt vi hayst du | Merhaba! Ben Anna. Senin adın ne? | Anna
Hallo Anna! Ich heiße Berat. | halo ana! ih haysı berat | Merhaba Anna! Benim adım Berat. | Berat
Woher kommst du, Berat? | voohea komst du berat | Nerelisin, Berat? | Anna
Ich komme aus der Türkei. Und du? | ih komı aus dea türkay. unt du | Türkiye'denim. Ya sen? | Berat
Ich komme aus Spanien. Was machst du beruflich? | ih komı aus şpaaniın. vas mahst du bıruuflih | İspanya'danım. Ne iş yapıyorsun? | Anna
Ich bin Physiotherapeut. Und du? | ih bin füzyoterapoyt. unt du | Fizyoterapistim. Ya sen? | Berat
Ich bin Studentin. Freut mich! | ih bin ştudentin. froyt mih | Öğrenciyim. Memnun oldum! | Anna
Mich auch! Bis später! | mih auh! bis şpeeta | Ben de! Sonra görüşürüz! | Berat
`)},
{h:"Kafede",dlg:1,r:P(`
Guten Tag! Was darf ich Ihnen bringen? | gutın tak! vas darf ih iinın bringın | İyi günler! Size ne getireyim? | Garson
Ich möchte einen Cappuccino, bitte. | ih möhtı aynın kapuçiino bitı | Bir kapuçino istiyorum lütfen. | Sen
Gern. Möchten Sie auch etwas essen? | gern. möhtın zi auh etvas esın | Tabii. Bir şey yemek de ister misiniz? | Garson
Ja, ein Stück Apfelkuchen, bitte. | ya ayn ştük apfılkuuhın bitı | Evet, bir dilim elmalı kek lütfen. | Sen
… Die Rechnung, bitte. | di rehnung bitı | Hesap lütfen. | Sen
Das macht 7,80 Euro. | das maht ziibın oyro ahttsih | Toplam 7,80 euro. | Garson
Hier sind 8 Euro. Stimmt so. | hia zint aht oyro. ştimt zo | Buyurun 8 euro. Üstü kalsın. | Sen
Vielen Dank! Einen schönen Tag noch! | fiilın dank! aynın şöönın tak noh | Çok teşekkürler! İyi günler! | Garson
`)},
{h:"Randevu almak",dlg:1,r:P(`
Praxis Dr. Schmidt, guten Morgen. | praksis doktor şmit gutın morgın | Dr. Schmidt muayenehanesi, günaydın. | Sekreter
Guten Morgen. Mein Name ist Berat Yılmaz. Ich brauche einen Termin. | gutın morgın. mayn naamı ist berat yılmaz. ih brauhı aynın termiin | Günaydın. Adım Berat Yılmaz. Randevuya ihtiyacım var. | Sen
Was haben Sie denn? | vas haabın zi den | Neyiniz var? | Sekreter
Ich habe starke Rückenschmerzen. | ih haabı ştarkı rükınşmertsın | Şiddetli sırt ağrım var. | Sen
Können Sie heute um 15 Uhr kommen? | könın zi hoytı um fünftseen ua komın | Bugün saat 15'te gelebilir misiniz? | Sekreter
Ja, das geht. Vielen Dank! | ya das geet. fiilın dank | Evet, olur. Çok teşekkürler! | Sen
Bitte bringen Sie Ihre Versicherungskarte mit. | bitı bringın zi iirı ferziharungskartı mit | Lütfen sigorta kartınızı getirin. | Sekreter
Mache ich. Auf Wiederhören! | mahı ih. auf viidahörın | Getiririm. Görüşmek üzere! | Sen
`)},
{h:"Yol sormak",dlg:1,r:P(`
Entschuldigung, wo ist hier die Post? | entşuldigung voo ist hia di post | Affedersiniz, postane nerede? | Sen
Gehen Sie hier geradeaus bis zur Ampel. | geeın zi hia gıraadıaus bis tsua ampıl | Buradan trafik ışığına kadar düz gidin. | Yaya
Und dann? | unt dan | Sonra? | Sen
Dann rechts. Die Post ist neben der Bank. | dan rehts. di post ist neebın dea bank | Sonra sağa. Postane bankanın yanında. | Yaya
Ist das weit? | ist das vayt | Uzak mı? | Sen
Nein, nur fünf Minuten zu Fuß. | nayn nua fünf minuutın tsu fuus | Hayır, yürüyerek sadece beş dakika. | Yaya
Vielen Dank! | fiilın dank | Çok teşekkürler! | Sen
Bitte, gern geschehen. | bitı gern gışeeın | Rica ederim. | Yaya
`)}]}
];


/* ---------- konu grupları ---------- */
const GROUPS=[
  ['Başlangıç',['okunus','selam','sinif','tanisma','sorular']],
  ['Sayılar ve zaman',['sayilar','saat','gunler']],
  ['Kelime dünyası',['renk','aile','meslek','yemek','ev','hobi','hava']],
  ['Günlük hayat',['restoran','alisveris','sehir','rutin','saglik','resmi']],
  ['Dil bilgisi',['kucuk','fiiller','gramer']],
  ['Pratik',['diyalog']]
];
const byId=Object.fromEntries(S.map(s=>[s.id,s]));
const ORDER=GROUPS.flatMap(g=>g[1].map(id=>byId[id]));
ORDER.forEach((s,i)=>{s.no=i+1});

/* ---------- index ---------- */
const R=[];
ORDER.forEach(s=>s.g.forEach(g=>g.r.forEach(r=>{r.sid=s.id;r.i=R.length;R.push(r)})));
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const IC={
  say:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a5 5 0 0 1 0 7"/><path d="M18.5 6a8.5 8.5 0 0 1 0 12"/></svg>',
  chk:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
};
const $=id=>document.getElementById(id);
const pad=n=>String(n).padStart(2,'0');

let L=new Set();
try{L=new Set(JSON.parse(localStorage.getItem('dt-a1-rehber')||'[]'))}catch(e){}
const saveL=()=>{try{localStorage.setItem('dt-a1-rehber',JSON.stringify([...L]))}catch(e){}};

/* ---------- render ---------- */
function rowHTML(r,g,k){
  let tag='',cls='row';
  if(g.dlg&&r[3])tag=`<span class="tag ${/^(Sen|Berat)$/.test(r[3])?'a':'q'}">${esc(r[3])}</span>`;
  else if(g.qa){const ans=k%2===1;tag=`<span class="tag ${ans?'a':'q'}">${ans?'Cevap':'Soru'}</span>`;if(ans)cls+=' ans'}
  if(L.has(r[0]))cls+=' done';
  return `<li class="${cls}" data-i="${r.i}"><button class="say" data-say="${r.i}" aria-label="Dinle">${IC.say}</button><span class="de">${tag}${esc(r[0])}</span><span class="ok">${esc(r[1]||'')}</span><span class="tr">${esc(r[2]||'')}</span><button class="chk" data-chk="${r.i}" aria-label="Öğrendim" aria-pressed="${L.has(r[0])}">${IC.chk}</button></li>`;
}
const count=s=>s.g.reduce((a,g)=>a+g.r.length,0);
$('main').innerHTML=ORDER.map(s=>`<section class="sec" id="${s.id}">
<div class="shead"><span class="num">${pad(s.no)}</span><div><h2>${esc(s.t)}</h2><div class="meta">${count(s)} kalıp · ${s.g.length} bölüm</div></div></div>
${s.n?`<p class="note">${esc(s.n)}</p>`:''}${(s.html||'').replace(/<div class="gram">/g,'<div class="gram">')}
${s.g.map(g=>`<div class="grp"><h3>${esc(g.h)}</h3><ul class="list${g.qa?' qa':''}${g.dlg?' dlg':''}">${g.r.map((r,k)=>rowHTML(r,g,k)).join('')}</ul></div>`).join('')}
</section>`).join('');

$('side').innerHTML=`<h4>Çalış</h4><a href="#calis"><span class="n">★</span>Kartlar ve test</a>`+GROUPS.map(([t,ids])=>`<h4>${esc(t)}</h4>`+ids.map(id=>{const s=byId[id];return `<a href="#${id}" data-side="${id}"><span class="n">${pad(s.no)}</span>${esc(s.s)}<span class="c" data-cnt="${id}"></span></a>`}).join('')).join('');
$('jump').innerHTML=`<option value="">Konuya git…</option>`+GROUPS.map(([t,ids])=>`<optgroup label="${esc(t)}">`+ids.map(id=>`<option value="${id}">${pad(byId[id].no)} · ${esc(byId[id].s)}</option>`).join('')+'</optgroup>').join('');
$('jump').onchange=e=>{if(e.target.value){location.hash=e.target.value;e.target.value=''}};
$('stats').innerHTML=`<span><b class="cnt" data-n="${R.length}">${R.length}</b> kalıp ve kelime</span><span><b class="cnt" data-n="${ORDER.length}">${ORDER.length}</b> konu</span><span><b>12</b> gramer başlığı</span><span>Sesli dinleme</span>`;

/* stack tables: label cells for phones */
document.querySelectorAll('.stack').forEach(t=>{const hs=[...t.rows[0].cells].map(c=>c.textContent);[...t.tBodies[0].rows].forEach(tr=>[...tr.cells].forEach((c,i)=>c.dataset.l=hs[i]||''))});

/* ---------- motion: reveal, count-up, scroll ---------- */
const REDUCE=matchMedia('(prefers-reduced-motion: reduce)').matches;
(()=>{
  const secs=[...document.querySelectorAll('.sec')];
  if(!REDUCE&&'IntersectionObserver' in window){
    secs.forEach(s=>s.classList.add('rv'));
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
    secs.forEach(s=>io.observe(s));
    if(location.hash){const t=document.getElementById(location.hash.slice(1));if(t)t.classList.add('in')}
    addEventListener('hashchange',()=>{const t=document.getElementById(location.hash.slice(1));if(t)t.classList.add('in')});
  }
  document.querySelectorAll('.cnt[data-n]').forEach(el=>{const n=+el.dataset.n;if(REDUCE)return;const t0=performance.now()+250;const st=t=>{const k=Math.max(0,Math.min(1,(t-t0)/800));el.textContent=Math.round(n*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(st)};el.textContent='0';requestAnimationFrame(st)});
  const bar=$('bar'),top=document.querySelector('.top'),tools=document.querySelector('.tools');
  let tick=false;
  const onS=()=>{tick=false;const h=document.documentElement,p=h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight);bar.style.transform=`scaleX(${p.toFixed(4)})`;top.classList.toggle('scrolled',h.scrollTop>8);if(tools)tools.classList.toggle('stuck',getComputedStyle(tools).position==='sticky'&&tools.getBoundingClientRect().top<=65)};
  addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(onS)}},{passive:true});onS();
})();

/* ---------- progress ---------- */
function prog(){
  const n=R.filter(r=>L.has(r[0])).length;
  $('pc').textContent=`${n} / ${R.length}`;
  $('pb').style.width=(n/R.length*100).toFixed(1)+'%';
  ORDER.forEach(s=>{const rs=R.filter(r=>r.sid===s.id),d=rs.filter(r=>L.has(r[0])).length,el=document.querySelector(`[data-cnt="${s.id}"]`);if(el){el.textContent=`${d}/${rs.length}`;el.classList.toggle('full',d===rs.length)}});
}
prog();

/* ---------- speech ---------- */
let voices=[];
const lv=()=>{try{voices=speechSynthesis.getVoices()}catch(e){}};
lv();try{speechSynthesis.onvoiceschanged=lv}catch(e){}
let tt;
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2800)}
function speak(t){
  try{
    const s=window.speechSynthesis;if(!s)throw 0;
    s.cancel();
    const clean=t.replace(/\(.*?\)/g,'').replace(/→.*/,'').replace(/^[\d\s.]+(?=[A-Za-zÄÖÜäöü])/,'').replace(/[\/–]/g,', ').replace(/…/g,'');
    const u=new SpeechSynthesisUtterance(clean);
    u.lang='de-DE';
    const v=voices.find(v=>/^de[-_]DE/i.test(v.lang))||voices.find(v=>/^de/i.test(v.lang));
    if(v)u.voice=v;
    u.rate=$('slow').checked?0.65:0.92;
    s.speak(u);
    if(!voices.length)setTimeout(lv,300);
  }catch(e){toast('Bu tarayıcı sesli okumayı desteklemiyor. Chrome ya da Safari deneyebilirsin.')}
}

/* ---------- learned ---------- */
function toggle(i,force){
  const r=R[i];const on=force??!L.has(r[0]);
  on?L.add(r[0]):L.delete(r[0]);saveL();
  document.querySelectorAll(`.row[data-i="${i}"]`).forEach(el=>{el.classList.toggle('done',on);el.querySelector('.chk').setAttribute('aria-pressed',on)});
  prog();
}
document.addEventListener('click',e=>{
  const sb=e.target.closest('[data-say]');if(sb){speak(R[+sb.dataset.say][0]);return}
  const cb=e.target.closest('[data-chk]');if(cb){toggle(+cb.dataset.chk);return}
  const row=e.target.closest('.row');
  if(row&&(e.target.closest('.ok')||e.target.closest('.tr'))&&(document.body.classList.contains('hideOk')||document.body.classList.contains('hideTr')))row.classList.toggle('show');
});
$('hOk').onchange=e=>document.body.classList.toggle('hideOk',e.target.checked);
$('hTr').onchange=e=>document.body.classList.toggle('hideTr',e.target.checked);

/* ---------- search ---------- */
const norm=x=>x.toLocaleLowerCase('tr').replace(/ı/g,'i').normalize('NFD').replace(/[̀-ͯ]/g,'');
let qt;
$('q').addEventListener('input',e=>{clearTimeout(qt);qt=setTimeout(()=>{
  const q=norm(e.target.value.trim());let any=false;
  document.querySelectorAll('.sec').forEach(sec=>{
    let secAny=false;
    sec.querySelectorAll('.grp').forEach(g=>{
      let gAny=false;
      g.querySelectorAll('.row').forEach(li=>{const r=R[+li.dataset.i];const hit=!q||norm(r.join(' ')).includes(q);li.hidden=!hit;if(hit)gAny=true});
      g.hidden=!gAny;if(gAny)secAny=true;
    });
    sec.querySelectorAll('.gram,.note').forEach(x=>x.hidden=!!q);
    sec.hidden=!!q&&!secAny;if(secAny)any=true;
  });
  $('empty').hidden=any||!q;
},120)});

/* ---------- sidebar highlight ---------- */
try{
  const links=[...document.querySelectorAll('[data-side]')];
  const io=new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting){links.forEach(a=>a.classList.toggle('on',a.dataset.side===en.target.id));const a=links.find(a=>a.dataset.side===en.target.id);if(a&&a.scrollIntoView&&window.innerWidth>1000){const sd=$('side');const top=a.offsetTop-sd.clientHeight/2;sd.scrollTo({top,behavior:'smooth'})}}})},{rootMargin:'-30% 0px -60% 0px'});
  document.querySelectorAll('.sec').forEach(s=>io.observe(s));
}catch(e){}

/* ---------- trainer ---------- */
const sel=$('tsec');
sel.innerHTML=`<option value="all">Tüm konular (karışık)</option><option value="new">Henüz öğrenmediklerim</option>`+GROUPS.map(([t,ids])=>`<optgroup label="${esc(t)}">`+ids.filter(id=>id!=='okunus').map(id=>`<option value="${id}">${esc(byId[id].t)}</option>`).join('')+'</optgroup>').join('');
sel.value='selam';
let mode='k',deck=[],pos=0,flip=false,score=0,asked=0,answered=false,opts=[];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const base=()=>R.filter(r=>r.sid!=='okunus');
function pool(){const v=sel.value;if(v==='all')return base();if(v==='new')return base().filter(r=>!L.has(r[0]));return R.filter(r=>r.sid===v)}
function deal(){deck=shuffle(pool());pos=0;flip=false;score=0;asked=0;answered=false;draw()}
const card=$('card');
const sayBtn=`<button class="btn" data-act="say">${IC.say} Dinle</button>`;
let lastKey='';
function draw(){
  const key=mode+'|'+pos+'|'+deck.length;if(key!==lastKey&&!REDUCE){card.classList.remove('anim');void card.offsetWidth;card.classList.add('anim')}else if(key===lastKey)card.classList.remove('anim');lastKey=key;
  if(!deck.length){card.innerHTML=`<div class="cde">Tebrikler!</div><p class="ctr">Bu listede çalışılacak kalıp kalmadı. Başka bir konu seç.</p>`;return}
  if(pos>=deck.length){card.innerHTML=`<div class="cde">${mode==='t'?`${score} / ${asked} doğru`:'Deste bitti'}</div><p class="ctr">${mode==='t'?'Güzel iş. Bir tur daha?':'Bütün kartları gördün.'}</p><div class="cbtns"><button class="btn pri" data-act="again">Yeniden karıştır</button></div>`;return}
  const r=deck[pos];
  const top=`<div class="cnum">${pos+1} / ${deck.length}${mode==='t'?` · ${score} doğru`:''}</div><div class="cde">${esc(r[0])}</div>`;
  if(mode==='k'){
    card.innerHTML=top+`<div class="cback${flip?' on':''}"><div class="cok">${esc(r[1])}</div><div class="ctr">${esc(r[2])}</div></div><div class="cbtns">${sayBtn}${flip?`<button class="btn" data-act="again1">Tekrar sor</button><button class="btn good" data-act="know">Biliyorum</button>`:`<button class="btn pri" data-act="flip">Çevir</button>`}</div><div class="hint">Boşluk: çevir · Sağ ok: sonraki</div>`;
  }else{
    if(!answered){const others=shuffle(base().filter(x=>x[2]!==r[2])).slice(0,3);opts=shuffle([r,...others])}
    card.innerHTML=top+`<div class="cback${answered?' on':''}"><div class="cok">${esc(r[1])}</div></div><div class="opts">${opts.map((o,i)=>`<button data-o="${i}" class="${answered?(o===r?'yes':(o.picked?'no':'')):''}">${esc(o[2])}</button>`).join('')}</div><div class="cbtns">${sayBtn}${answered?`<button class="btn pri" data-act="next">Sonraki</button>`:''}</div>`;
  }
}
const nextQ=()=>{opts.forEach(o=>delete o.picked);pos++;answered=false;draw()};
card.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  const r=deck[pos];const a=b.dataset.act;
  if(a==='say')speak(r[0]);
  else if(a==='flip'){flip=true;draw();speak(r[0])}
  else if(a==='know'){toggle(r.i,true);pos++;flip=false;draw()}
  else if(a==='again1'){deck.push(r);pos++;flip=false;draw()}
  else if(a==='again')deal();
  else if(a==='next')nextQ();
  else if(b.dataset.o!=null&&!answered){const o=opts[+b.dataset.o];o.picked=true;answered=true;asked++;if(o===r){score++;toggle(r.i,true)}draw();speak(r[0])}
});
document.addEventListener('keydown',e=>{
  if(/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName))return;
  const rc=card.getBoundingClientRect();if(rc.bottom<0||rc.top>innerHeight)return;
  if(mode==='k'&&e.code==='Space'&&deck[pos]&&!flip){e.preventDefault();flip=true;draw();speak(deck[pos][0])}
  else if(e.key==='ArrowRight'&&deck[pos]){if(mode==='k'){pos++;flip=false;draw()}else if(answered)nextQ()}
});
sel.onchange=deal;
const setMode=m=>{mode=m;$('mK').setAttribute('aria-pressed',m==='k');$('mT').setAttribute('aria-pressed',m==='t');deal()};
$('mK').onclick=()=>setMode('k');
$('mT').onclick=()=>setMode('t');
deal();
}
