import json,os,re
P='/tmp/claude-0/s/845220281294/scratchpad/juri/cocuk/'
def s(alan,hal,puan,neden,g,yeterli=None):
    d=dict(alan=alan,hal=hal,puan=puan,neden=neden,goruntu=P+g)
    if yeterli: d['yeterli']=yeterli
    return d
puanlar=[
s('Renk ritmi','açık tema, telefon, bütün akış',7.5,'On üç ekranda beş zemin var: lila, beyaz, gece, menekşe ve krem. Lila yalnız karşılamada; akış nefes alıyor. Zayıf yer ders: Soru, Cevap ve Konuşma hep aynı #f7f5ff zeminde.','renk-ritmi.png'),
s('Renk ritmi','koyu tema, üç boy',5.5,'Sekiz telefon ekranının yüzde 92,6’sı mor; gün sonu ve ayarlar tamamen mor. Krem kâğıt kayboluyor. Işığı yanık kalan tek büyük yüzey cevap karoları.','sayfa-dark-820.png'),
s('Yazı ve başlık ölçeği','telefon ve masaüstü',6.5,'Baloo 2 ile Atkinson birlikte sıcak ve okunur. Ama telefonda soru ile şık aynı: 20 px, 700. Pasaportta sayfa adı ile bölüm adı da aynı: 28 px.','olcek.png'),
s('Yazı ve başlık ölçeği','tablet',5.5,'Karşılama başlığı 744, 820 ve 834 genişlikte telefondaki gibi 36 px. 1024’te birden 64 px oluyor; aradaki basamak yok.','kahraman-820.png'),
s('Boşluk','telefon',7,'24 px kenar ve 16 px aralık çoğu ekranda tutuyor. Ama Soru’nun alt yarısı yalnız süs, şehir seçiminin altı yüzde 43 boş.','soru-default-light-390.png'),
s('Boşluk','tablet ve masaüstü',5,'820’de şehir kartlarının altı yüzde 76 boş. 1280’de kelime ile mikrofonun merkezleri arasında 736 px var. Sol kenar ekrandan ekrana 24 ile 70 px arasında değişiyor.','bosluk.png'),
s('Biçim dili','üç boy, iki tema',7.5,'Pati, damga ve oval şehir pencereleri bu ürüne ait, kolay tanınıyor. Ama şık ile yazı alanı aynı kutu: 2 px çerçeve, 16 px köşe. Gün sonunda dokuz pati var, anlamları ayrı.','sik-ve-alan.png','Şıkları bilete çevirmeyi ekranda denedim. Bir pati daha ekledi ve yazıdan 64 px aldı; bugünkü sade kutu daha okunur.'),
s('İkon ve çizim','üç boy, iki tema',8.5,'Sahneler, damgalar ve kelimeler az renkle, aynı elden çıkmış. Dolu ikonlar her boyda okunuyor. Zayıf yer: LearningImage örnekleri gölgeli ve gri zeminli, ayrı bir dil konuşuyor.','bilesen-anlar.png'),
s('Karşılama','telefon, açık',7.5,'Tofy el sallıyor, sonra pasaportu çıkarıyor; tek söz, tek düğme var. Fikir ilk üç saniyede anlaşılıyor. “Open it” dendiğinde pasaport açılmıyor, sayfa yana kayıyor.','an-karsilama-yukleme.png'),
s('Karşılama','tablet, açık',5,'Tofy telefondaki 326×384 sahnede kalıyor, üstünde yaklaşık 610 px boş lila var. Ekran büyüdükçe kahraman küçülüyor.','kahraman-820.png'),
s('Karşılama','masaüstü, açık',6,'Yazı solda, Tofy sağda; denge doğru. Ama Tofy’nin sahnesi 272×320, telefondakinden bile küçük.','karsilama-default-light-1280.png'),
s('Karşılama','koyu, üç boy',7,'Zemin #4a3175 oluyor, krem kenarlı Tofy geceden net ayrılıyor. Tablet ve masaüstündeki boy sorunu aynen duruyor.','karsilama-default-dark-390.png'),
s('Soru','telefon, açık',6.5,'80 px ses düğmesi ve 64 px şıklar rahat basılıyor. Soru şıkla aynı boyda, öne çıkmıyor. Ekranın başparmağa yakın alt yarısında yalnız süs var.','soru-default-light-390.png'),
s('Soru','tablet, açık',6,'Blok ortada duruyor, şıklar 680 px genişliğinde boş kutulara dönüyor. Bütün renk sağ altta, kesilmiş pencerelerde.','soru-default-light-820.png'),
s('Soru','masaüstü, açık',6.5,'Soru solda, şıklar sağda ve aynı hizada; göz kolay gidiyor. Şıkların altı boş kalıyor, süs soruyla bağ kurmuyor.','soru-default-light-1280.png'),
s('Soru','koyu, üç boy',6.5,'Zemin #241640, şıklar koyu mor; yazı çok net. Renk yine yalnız pencerelerde, ders tek renkli bir odada geçiyor.','soru-default-dark-390.png'),
s('Cevap, doğru','telefon, açık',7.5,'Yeşil karo, “Yes” rozeti, Tofy ve tek cümle aynı şeyi söylüyor. Anlam yalnız renge bırakılmamış.','cevap-correct-light-390.png','Renk, ikon ve söz birlikte çalışıyor; filmde sıraları da doğru. Yeni bir süs bu netliği bozar.'),
s('Cevap, doğru','tablet, açık',7.5,'Karolar 332×234 px oluyor, çizimler büyüyor, ekran doluyor. Tabletin en iyi ders ekranı bu.','cevap-correct-light-820.png','Büyüyen resim tabletin hakkını veriyor. Öteki ekranlar bunu örnek almalı.'),
s('Cevap, doğru','masaüstü, açık',7,'Dört karo tek sırada, geri bildirim altta, “Next” sağda. Karolar ile geri bildirim arasında yaklaşık 150 px boşluk kalıyor.','cevap-correct-light-1280.png','Göz soldan sağa tek yol izliyor; boşluk akışı bozmuyor.'),
s('Cevap, doğru','koyu, üç boy',8,'Doğru karo karanlıkta ışıklı kalıyor, göz doğrudan oraya gidiyor. Açık temadan daha güçlü bir an.','cevap-correct-dark-390.png','Oda kararır, kart ışıklı kalır kuralı burada tam çalışıyor.'),
s('Cevap, henüz değil','telefon, açık',7.5,'Sarı karo, “Not yet” ve “Listen”; suçlayan söz yok. Lila daire kalkınca sarı şapka sarı karoda soluyor: 1,16:1.','cevap-not-yet-light-390.png','Söz ve ton örnek olacak kadar iyi. Şapka krem kenarı ve mor şeridiyle yine tanınıyor.'),
s('Cevap, henüz değil','tablet, açık',7.5,'Aynı düzen büyük karolarla geliyor; dönüş oku ve cümle uzaktan okunuyor. Şapka burada da zemine karışıyor.','cevap-not-yet-light-820.png','Büyük karo ve kısa cümle yetiyor; yeni öğe gerekmiyor.'),
s('Cevap, henüz değil','masaüstü, açık',7,'“Not yet” hem karoda hem altta yazıyor, ikisi birbirini doğruluyor. “Listen” düğmesi sarı karodan uzakta, sağ altta kalıyor.','cevap-not-yet-light-1280.png','Aynı söz iki yerde göründüğü için uzaklık anlamı bozmuyor.'),
s('Cevap, henüz değil','koyu, üç boy',8,'Sarı karo karanlıkta tek sıcak alan oluyor, ceza gibi durmuyor. Rozet ve cümle net.','cevap-not-yet-dark-390.png','Işıklı kart kuralı burada da çalışıyor.'),
s('Konuşma','telefon, açık',6,'Kart, 36 px kelime ve 120 px mikrofon çok açık. Ama “I’m listening” diyen kimse görünmüyor. Başarıda sayfa kayıyor, üst çubuk kayboluyor.','konusma-default-light-390.png'),
s('Konuşma','tablet, açık',6,'Ses satırı x 70’te, kart x 210’da başlıyor; iki ayrı eksen var. Mikrofon yazısının altında yaklaşık 300 px boş kalıyor.','konusma-default-light-820.png'),
s('Konuşma','masaüstü, açık',5,'Kelime kartının merkezi x 224, mikrofonun merkezi x 960. Bakmak ve söylemek iki uçta kalıyor, sağ yarı çıplak.','konusma-default-light-1280.png'),
s('Konuşma','koyu, üç boy',5.5,'Telefonda ekranın yüzde 97’si mor. Tek sıcak nokta şemsiyenin sarı dilimi. Mikrofon net ama an soğuk kalıyor.','konusma-default-dark-390.png'),
s('Gün sonu','telefon, açık',6.5,'Krem zemin ve tek cümle sakin. Ama patide hangi parmağın ne olduğu yazmıyor. Cümle iki iş sayıyor, üç parmak dolu görünüyor.','gun-sonu-default-light-390.png'),
s('Gün sonu','tablet, açık',5.5,'Pati telefondaki 280×224 boyunda, ortada yalnız. Başlık, günler ve damla solda; ekranın iki ekseni var.','gun-sonu-default-light-820.png'),
s('Gün sonu','masaüstü, açık',5.5,'Başlık 64 px’e çıkarken pati 160×128’e küçülüyor. Günün özeti, süs olan şehir pencerelerinden küçük kalıyor.','gun-sonu-default-light-1280.png'),
s('Gün sonu','koyu, üç boy',5.5,'Telefonda ekranın tamamı tek renk ailesi. Kremin verdiği kâğıt duygusu gitmiş, özet sönük kalıyor.','gun-sonu-default-dark-390.png'),
s('Pasaport','telefon, açık',8,'Damgalar eğik, iki ayrı yükseklikte ve büyük; gerçek bir sayfaya benziyor. Boş Tokyo yeri merak uyandırıyor. Sayfa adı ile bölüm adı aynı boyda.','pasaport-default-light-390.png','Damgalar tek başına yetiyor. Açık temada bu ekrana yeni bir şey eklemezdim.'),
s('Pasaport','tablet, açık',7,'Damgalar yaklaşık 235 px’e büyüyor ve sayfayı dolduruyor. Başlık 28 px’te kalınca sayfanın adı damgaların yanında kayboluyor.','pasaport-default-light-820.png','Resim ekranla büyüyor. Başlığın ara basamağı “Kahraman ekranla büyüsün” önerisinde.'),
s('Pasaport','masaüstü, açık',7.5,'Dört damga inişli çıkışlı tek sırada; marka en çok burada konuşuyor. Günler küçük, sağ alt köşe boş.','pasaport-default-light-1280.png','Dört damga yan yana görününce yolculuk tek bakışta anlaşılıyor.'),
s('Pasaport','koyu, üç boy',6,'Krem sayfa gidiyor. Damgaların koyu halkası zeminle 1,13:1, yani görünmüyor; damga kenarsız kalıyor.','gece-damga-390.png'),
s('Ayarlar','telefon, açık',7,'Dört kart, kısa sözler ve 48 px dokunma alanları düzenli. Silme penceresi sonucu açık söylüyor, vazgeçme düğmesi hazır.','ayarlar-default-light-390.png','Ayarlar bir iş ekranı, süs istemiyor. Sade ve hızlı olması yeterli.'),
s('Ayarlar','tablet, açık',6.5,'Satırlar x 728’de, “Look” seçimi x 772’de bitiyor. Sağ kenardaki 44 px’lik kırık göze batıyor.','ayarlar-default-light-820.png','Yeni fikir gerekmiyor; sağ kenarı hizalamak yeter.'),
s('Ayarlar','masaüstü, açık',7,'İki sütun dengeli, her ayar tek bakışta görünüyor. Kenarlar burada hizalı.','ayarlar-default-light-1280.png','Bütün ayarlar tek ekrana sığıyor; bu iş için yeterli.'),
s('Ayarlar','koyu, üç boy',6.5,'Yazı ve anahtarlar net. Bölümleri yalnız biraz daha açık bir mor ayırıyor; ekran tek renk.','ayarlar-default-dark-390.png','Ebeveyne yazılmış bir iş ekranında sakin tek renk kabul edilir.'),
s('An: soru','telefon, açık, art arda kareler',6.5,'Dinle düğmesi basışa hemen cevap veriyor, çevresinde halka açılıyor. Sonra ses çalarken ekranda hiçbir şey olmuyor, konuşan da görünmüyor.','an-soru-dinle.png'),
s('An: cevap','telefon, açık, art arda kareler',8,'Karo yaklaşık 300, söz 360, Tofy 500 ms’de geliyor; sıra doğru. Üçüncü yanlışta cevap sakin bir dille gösteriliyor.','an-soru-henuz.png','Önce renk, sonra söz, sonra Tofy; tek büyük hareket kuralı tutuyor. Dokunmazdım.'),
s('An: damga','telefon, açık, art arda kareler',8.5,'Mürekkep halkası, pütürlü baskı ve Tofy’nin simidi akılda kalıyor. Zayıf yer: söz damgadan yarım saniye önce değişiyor, Tofy bir karede küçülüyor.','an-damga.png','Damgayı çocuğun basması fikri zaten masada. Bu ana ikinci bir fikir eklemem.'),
s('An: gün sonu','telefon, açık, art arda kareler',7.5,'Kapanışta gece, oturan Tofy ve tek sarı düğme çok güzel. Özet ise hareketsiz açılıyor, bugün ne kazanıldığını göstermiyor.','an-gunsonu-bitir.png'),
s('An: konuşma','telefon, açık, art arda kareler',6,'Mikrofon dalgası ve üç basamaklı yardım iyi düşünülmüş. Ama dinleyen bir yüz yok, heceler kelimeden 300 px aşağıda. Başarıda sayfa zıplıyor.','an-konus-bas.png'),
s('Telefon kütüphanesi (native önizleme)','telefon, açık, sekiz çocuk ekranı',7,'Ekranlar web ile neredeyse aynı görünüyor. Başlıklarda tek kelimelik ikinci satır kalıyor. Konuşma başarısındaki kayma burada daha büyük: 205 px.','sayfa-native-light-390.png','Görünüş web ile aynı; yeni fikir değil, kusurların düzelmesi gerekiyor.'),
]
def o(ad,ekran,sorun,g,oneri,neden,bedel,klon,etki): return dict(ad=ad,ekran=ekran,sorun=sorun,goruntu=P+g,oneri=oneri,neden=neden,bedel=bedel,klon=klon,etki=etki)
oneriler=[
o('Şehirler kendi sahnesiyle karşılasın','ekranlar-karsilama--default, ikinci adım (“Where first?”), 390, 820 ve 1280, açık ve koyu',
 'Dört beyaz kartta 96 px’lik bitmiş damgalar duruyor. Çocuk ödülü kazanmadan görüyor. Kartların altı telefonda yüzde 43, tablette yüzde 76 boş.','sehir-sahne-820.png',
 'Damgalar kalksın, yerine dört sahne alt alta gelsin. 390’da her biri 342×160, aralık 12, ilk kart y 96. 820’de 680×246, aralık 16. 1280’de 2×2, her biri 600×316; sol üst köşe x 32, y 112, aralık 16. Köşeler 24 px yuvarlak. Şehir adı sol altta beyaz etikette dursun: 12 px içeride, köşesi 16, Baloo 2 700. Yazı telefonda 22, tablette 28 px. Damga ilk kez “Press” anında görünsün.',
 'Çocuk bir rozet değil, gideceği yeri seçer. Her sahnenin kendi saati ve rengi var: sarı, lila, krem, gece. Damga sürpriz kalınca basma anı büyür.',
 'Küçük. Sahneler hazır, sıkıştırılmış hali 40 ile 48 KB. Dördü yaklaşık 180 KB; karşılama açıkken önceden yüklenmeli.',
 'ekranlar-karsilama--default ikinci adımı kopyalansın. Dört karttaki Stamp yerine cizim/scene altındaki istanbul, london, new-york ve tokyo konsun. Denenmiş hali: '+P+'sonra-sehir-390.png, '+P+'sonra-sehir-820.png ve '+P+'sonra-sehir-1280.png','yüksek'),
o('“Open it” pasaportu gerçekten açsın','ekranlar-karsilama--default, “Open it” basışı, 390, açık',
 'Tofy “I have a passport for you” diyor, düğme “Open it” diyor. Basınca sayfa yana kayıyor, pasaport hiç açılmıyor. Yeni zemin de pasaport kremi değil, #f7f5ff.','an-karsilama-ac.png',
 'Tofy’nin elindeki mor kapak 340 ms’de büyüyüp ekranı kaplasın. Çıkış yeri x 206, y 538, 101×111 px. Kapak düz #8350da; solda 6 px krem sırt, ortada 150 px krem pati. Sonra sol kenarından 480 ms’de 92 derece dönsün. Altından #fff4e0 sayfa ve “Where first?” çıksın. Azaltılmış harekette 150 ms solma yeter.',
 'Ürünün bütün fikri pasaport; çocuk onu ilk dakikada eliyle açar. Söz tutulur. Liladan kreme geçiş renge de nefes verir.',
 'Orta. Yeni çizim yok; düz bir yüzey ve tek dönüşüm hareketi var. Native tarafta perspektifli dönüş ayrıca denenmeli.',
 'ekranlar-karsilama--default kopyalansın, ScreenTransition yerine kapak katmanı konsun. Kare kare deneme: '+P+'sonra-pasaport-acilir.png. Betik: '+P+'son8b.mjs','yüksek'),
o('Sesin bir sahibi olsun','ekranlar-soru--default, 390 ve 820, açık ve koyu',
 'Soru bir konuşmayı soruyor ama konuşan görünmüyor. Soru yazısı şıkla aynı, 20 px. y 424’ten aşağısı yalnız süs, ses çalarken ekran donuk.','sesin-sahibi.png',
 'Süs pencereleri kalksın. y 96’ya 342×208, köşesi 24 px bir sahne kartı gelsin; sağında 186 px boyunda bir komşu dursun. 80 px ses düğmesi kartın sol alt köşesine, 8 px zemin payıyla otursun. Soru kartın altında 28/1,2 yazılsın. Şıklar y 382, 462 ve 542’ye insin. 820’de kart 680×382, soru 36 px olsun.',
 'Ses bir yerden ve bir kişiden gelir; dinlemek anlam kazanır. Şıklar başparmağa yaklaşır, derse renk girer. Komşu cevabı göstermez, yalnız konuşur.',
 'Orta. Sahne ile komşu 126 KB; bugünkü pencere çizimi 169 KB. Dört şıkta kart 136 px’e inmeli. Yazı yüzde 200 olunca kart gizlenmeli.',
 'ekranlar-soru--default kopyalansın, zemindeki şehir pencereleri kapatılsın. QuestionHeader üstüne cizim/scene/tokyo ve cizim/neighbour/woman-at-market konsun. Denenmiş hali: '+P+'sonra-soru-390-a.png, '+P+'sonra-soru-390-koyu.png ve '+P+'sonra-soru-820.png','yüksek'),
o('Dinleyen Tofy','ekranlar-konusma--default, kayıt sırasında, 390, 820 ve 1280, açık ve koyu',
 'Ekranda “I’m listening” yazıyor ama dinleyen yok. Çocuk en çekindiği anda mor bir düğmeye konuşuyor. Tofy ancak doğru söyleyince geliyor.','dinleyen-tofy.png',
 'Mikrofona basılınca Tofy solunda belirsin, hazır listen hareketiyle elini kulağına götürsün. 390’da 105×156 px, x 16, y 563. 820’de 126×188, x 200, y 636. 1280’de 162×240, x 714, y 213. Mikrofon yerinden oynamasın. Tofy “One moment” bitince geri bildirime geçsin. Sokak ışıkları açıksa duran pozda kalsın.',
 'Çocuk bir düğmeye değil, bir arkadaşa konuşur. Tofy cevabı göstermez, yalnız dinler. Ekranda yine tek büyük hareket olur.',
 'Küçük. listen hareketi hazır, 18,6 KB. Geri bildirimdeki Tofy ile aynı anda görünmemeli; bu geçiş denetlenmeli.',
 'ekranlar-konusma--default kayıt hali kopyalansın, SpeakButton’ın soluna CharacterStage (listen) konsun. Denenmiş hali: '+P+'sonra-dinle-390-a.png, '+P+'sonra-dinle-390-dark.png, '+P+'sonra-dinle-820-light.png ve '+P+'sonra-dinle-1280-light.png','yüksek'),
o('Kahraman ekranla büyüsün','ekranlar-karsilama--default, 820 ve 1280, açık ve koyu',
 'Tofy’nin sahnesi 390’dan 1024’e kadar hep 326×384. 1280’de 272×320’ye iniyor. 820’de üstünde yaklaşık 610 px boş lila kalıyor, başlık 36 px.','kahraman-820.png',
 'Sahne 600 ile 1023 px arasında kabın yüzde 80’i olsun. 820’de bu 652×768 eder; ayaklar düğmenin 24 px üstünde durur. 1280’de 517×608 olsun, sağ yarının ortasında. Başlığa ara basamak gelsin: 600 ile 839 px arası 56/1,1. Sol kenar tablette belgedeki gibi 32 px olsun.',
 'İlk karşılaşmada yüz büyük olunca çocuk boşluğa değil ayıya bakar. Dikey tabletlerin çoğu bu aralıkta; bugün onlara büyütülmüş telefon gidiyor.',
 'Küçük. Çizim vektör, yeni dosya yok. Yeni yazı basamağı 600 ile 839 px arasındaki bütün başlıkları etkiler; hepsine yeniden bakılmalı.',
 'ekranlar-karsilama--default 820 ve 1280 genişlikte kopyalansın; yalnız CharacterStage boyu ve başlık değişsin. Denenmiş hali: '+P+'sonra-karsilama-820.png ve '+P+'sonra-karsilama-1280.png','yüksek'),
o('Patinin içi konuşsun','ekranlar-gun-sonu--default, 390, 820 ve 1280, açık',
 'Pati boş: hangi parmak hangi beceri, belli değil. Öğrenilen kelimeler ekranda yok. Pati 820’de büyümüyor, 1280’de 160×128’e küçülüyor.','pati-390.png',
 'Dört parmağa beceri ikonu gelsin: 390’da 28 px, dolu parmakta beyaz, boşta #5b4386. Patinin içine günün üç kelime çizimi 52 px dizilsin. 820’de pati 560×448, ikon 56, kelime 104 px. 1280’de pati 544×435 olup sağ yarıya geçsin, şehir pencereleri kalksın. Yalnız bugünün parmakları açılışta sırayla, 240 ms’de dolsun.',
 'Çocuk gününü okumadan görür, evde gösterecek bir resmi olur. İki iş yazıp üç parmak doldurma karışıklığı da çözülür.',
 'Küçük. İkonlar ve 24 kelime çizimi hazır; şemsiye sıkıştırılmış 1,4 KB. Ekran okuyucuda pati tek cümleyle anlatılmalı.',
 'ekranlar-gun-sonu--default kopyalansın. SkillProgress içine dört Icon ve cizim/word altından umbrella, hat, key konsun. Denenmiş hali: '+P+'sonra-gunsonu-390.png, '+P+'sonra-gunsonu-820.png ve '+P+'sonra-gunsonu-1280.png','orta'),
o('Damga geceye kendi kâğıdıyla gelsin','ekranlar-pasaport--default, 390 ve 1280, koyu',
 'Koyu temada krem sayfa kayboluyor. Damgaların koyu halkası zeminle 1,13:1 kalıyor, kenar görünmüyor. Pasaport gece sıradan bir listeye dönüyor.','gece-damga-390.png',
 'Her basılı damganın altına aynı biçimde, her yandan yüzde 7 taşan düz #fff4e0 kâğıt konsun. 143 px damgada kâğıt yaklaşık 163 px olur. Adlar 8 px aşağı insin. Yeni damganın sarı halkası kâğıdın dışına alınsın. Boş Tokyo yeri olduğu gibi kalsın.',
 'Damgalar da Tofy ve kelime çizimleri gibi krem kenarla geceden ayrılır. Ortalama ekran ışığı 0,12’den yalnız 0,15’e çıkar; göz yorulmaz.',
 'Küçük. Damga yeniden boyanmıyor, altına tek bir biçim geliyor. Yalnız koyu temada çalışır; açık temada sayfa zaten krem.',
 'ekranlar-pasaport--default koyu temada kopyalansın, Stamp gövdesinin altına krem biçim eklensin. Denenmiş hali: '+P+'sonra-gece-kesik-390.png ve '+P+'gece-damga-1280.png','orta'),
o('Kelime kartın içinde hecelensin','ekranlar-konusma--default, ikinci denemeden sonra, 390, açık',
 'Heceler y 783’te, mikrofonun altında çıkıyor. Kelime ise y 440’ta, kartta. Göz 300 px aşağı iniyor; basan el heceleri örtebilir.','hece-kartta.png',
 'Karttaki “umbrella” yerinde üç parçaya açılsın: um, brel, la. Yazı 36 px kalsın; parça iç boşluğu 10, aralar 6, köşe 14 px. Yavaş ses hangi parçadaysa o #ffd966, ötekiler #efe8fb olsun. Alttaki parçalar kalksın, yalnız “Let’s say it slowly.” kalsın.',
 'Çocuk baktığı yeri değiştirmez; ses, resim ve hece aynı kartta buluşur. Tek sarı yüzey, söylenecek parçadır.',
 'Küçük. Parçalar bugün de üretiliyor, yalnız yerleri değişiyor. Uzun kelimede yazı 28 px’e inmeli.',
 'ekranlar-konusma--default ikinci denemeden sonraki haliyle kopyalansın; heceler SpeakButton yerine WordCard içinde gösterilsin. Denenmiş hali: '+P+'sonra-hece-390.png','orta'),
]
def k(yer,adim,bek,gor,onem,g): return dict(yer=yer,adim=adim,beklenen=bek,gorulen=gor,onem=onem,goruntu=P+g)
kusurlar=[
k('ekranlar-konusma--default, 390×844, açık, web ve native','Mikrofona bas, sonra “Tap when you finish” düğmesine bas. Bunu üç kez yap; üçüncüsü başarı sayılıyor.','Ekran yerinde kalır; kapatma, ilerleme çubuğu ve dinleme düğmesi görünür.','İçerik web’de 111, native’de 205 px yukarı kayıyor. Kapatma düğmesi web’de y eksi 87, native’de y eksi 181; ekranın dışında. Web’de sayfa boyu 847’den 1049’a çıkıyor. Dört web denemesinde de oldu, 820’de olmuyor. Web görüntüsü: '+P+'konusma-kayma-390.png','kırık','native-konusma-dogru-390.png'),
k('ekranlar-pasaport--default, 390×844, açık, web ve native','Alt menüde “Journey” sekmesine bas ve sekiz saniye bekle.','Harita, Tofy’nin durduğu Tokyo görünecek yerden açılır.','Harita en tepeden açılıyor. Web’de Tofy y 817 ile 913 arasında, alt menü y 746’da başlıyor. Çocuk nerede olduğunu göremiyor. 820 ve 1280’de Tofy görünüyor.','eksik','harita-ilk-390.png'),
k('ekranlar-karsilama--default, 390×844, açık, web','“Open it”, “Istanbul”, “Press”, sonra “Open passport” düğmesine bas.','Istanbul damgası basılı pasaport sayfası açılır.','“Hi! I’m Tofy.” ekranına, en başa dönüyor; iki denemede de aynı. Örnek döngüsü olabilir ama düğmenin sözü tutulmuyor.','eksik','open-passport-sonrasi.png'),
k('ekranlar-soru, ekranlar-cevap ve ekranlar-konusma, 1280×800, açık, web','Kaydırma çubuğu yer kaplayan bir masaüstü tarayıcıda ekranı aç.','Ekrana sığan derste kaydırma çubuğu çıkmaz.','Sayfa 1 px taşıyor (801/800), sağda 15 px gri ve boş bir çubuk çıkıyor. Soru’da nedeni .ds-feedback-bar içindeki gizli 1 px kutu; kapatınca 800 oluyor. 820’de de 1 px taşma var.','küçük','soru-1280-kaydirma-cubugu.png'),
k('ekranlar-karsilama--default, damga anı, 390×844, açık, web','“Press” düğmesine bas, Tofy’nin başına kare kare bak.','Tofy bir hareketten öbürüne geçerken aynı boyda kalır.','Basıştan kısa süre sonra gövdesi tek karede 118×203’ten 106×182 px’e iniyor. Yaklaşık yüzde 10’luk bir zıplama.','küçük','an-damga-tofy.png'),
k('ekranlar-ayarlar--default, 820 ve 834, açık ve koyu, web','Ekranı aç, kartların sağ kenarına bak.','Anahtarlar, çizgiler ve “Look” seçimi aynı kenarda biter; 1280’de böyle.','820’de anahtar ve çizgiler x 728’de, “Look” seçimi x 772’de bitiyor. Fark 44 px.','küçük','ayarlar-default-light-820.png'),
k('ekranlar-karsilama--default ve ekranlar-gun-sonu--default, üç boy, web; belge sayfası temel-bosluk--belge','Boşluk sayfasını oku. Sonra “Open it” ve “Finish the day” düğmelerini ve 820’deki sol kenarı ölç.','Belge karşılama ve bitişte 64 px düğme, tablette 32 px kenar diyor.','Düğmeler üç boyda da 56 px. 820’de sol kenar karşılama, pasaport ve ayarlarda 24; ders ve gün sonunda 70 px.','küçük','sayfa-light-820.png'),
k('ekranlar-cevap--correct ve ekranlar-karsilama--default, 390×844, açık, native','Native önizlemede ekranları aç, başlıkların ikinci satırına bak.','Web’deki gibi iki dengeli satır.','“It is raining. What do you” satırının altında yalnız “need?” kalıyor. “Istanbul is in your” satırının altında da yalnız “passport.” var.','küçük','native-cevap-correct-light-390.png'),
]
vazgecilen=[
'Karanlıkta bütün pasaport sayfasını krem bırakmak: denedim. Ortalama ekran ışığı 0,12’den 0,50’ye çıktı; gece için çok parlak. Görüntü: '+P+'gece-kagit-390.png',
'Şıkları tren biletine çevirmek: denedim. Bir pati daha ekledi, yazıdan 64 px aldı. Görüntü: '+P+'bilet-sik.png',
'Tofy’yi 196 px yapıp mikrofonu sağa kaydırmak: denedim. Çocuğun basacağı düğme yer değiştiriyor; 156 px Tofy yetiyor.',
'Masaüstü gün sonunda büyük pati ile şehir pencerelerini birlikte tutmak: denedim, ikisi üst üste bindi.',
'Şehirleri 163×300 px dikey afiş yapmak: geniş sahnelerin yalnız üçte biri görünürdü. Yatay pencereler seçildi.',
'“Task done!” yıldızlarını pati parmağına çevirmek: pati zaten beceri ve şehir anlatıyor, üçüncü anlam eklerdi.',
'Ders zeminini şehre göre boyamak: yeşil ve sarı geri bildirim zayıflardı. Rengi sahne kartı getiriyor.',
'Sahneyi tam ekran zemin yapmak: yazı çizimin üstünde okunmazdı.',
'Bugün masada olan üç büyük fikri yeniden önermedim: çocuğun damgayı basması, sesle yanan sokak ışıkları, günün ezgisi.',
]
bakilmayan=[
'Üç büyük fikrin sayfası: /oneriler/ bu sunucuda 404 verdi. Önerilerimle çakışmayı yalnız adlarına bakarak düşündüm.',
'Ses ve titreşim: kulakla dinlenmedi, yalnız ekrandaki karşılığına bakıldı.',
'Gerçek telefon ve gerçek mikrofon: konuşma, örneğin hazır cevaplarıyla denendi.',
'Native önizlemede yalnız 390 px açık tema: sekiz ekran, konuşma, harita ve damga akışı. Native koyu, tablet ve hareket kareleri bakılmadı.',
'Yatay kullanım: yatay telefonda yalnız Soru ve Konuşma’ya bakıldı, bozulma yok. Yatay tablette yalnız Karşılama ölçüldü.',
'Yüzde 200 yazı: yalnız 390 px açık temada, ekranların ilk halinde. Kesik yazı görmedim.',
'Azaltılmış hareket: yalnız Karşılama, damga ve ilk cevap. Üçü de kısa solmayla çalışıyor.',
'Ekran okuyucu, klavye ve renk körlüğü denenmedi.',
'Safari ve Firefox: yalnız Chromium kullanıldı.',
'Ebeveyn, öğretmen ve belge sitesi puanlanmadı; bu alanlar bende değil.',
'Önerilerin denemeleri tarayıcıda sayfaya geçici eklendi, depo değişmedi. Dört şıklı soru, 320 px genişlik ve native halleri denenmedi.',
]
A=dict(puanlar=puanlar,oneriler=oneriler,kusurlar=kusurlar,vazgecilen=vazgecilen,bakilmayan=bakilmayan)
json.dump(A,open(P+'yanit.json','w'),ensure_ascii=False,indent=1)
# denetim
hata=0
def metin(x,yol=''):
    if isinstance(x,dict):
        for a,b in x.items(): yield from metin(b,yol+'/'+a)
    elif isinstance(x,list):
        for i,b in enumerate(x): yield from metin(b,f'{yol}[{i}]')
    elif isinstance(x,str): yield yol,x
for yol,t in metin(A):
    if '—' in t or '–' in t: print('UZUN CIZGI',yol,t); hata+=1
    if re.search('[\U0001F300-\U0001FAFF\u2600-\u27BF]',t): print('EMOJI',yol); hata+=1
    for p in re.findall(r'/tmp/claude-0/[^\s,]+?\.(?:png|mjs)',t):
        if not os.path.exists(p): print('YOK',yol,p); hata+=1
    if yol.endswith('goruntu'): continue
    tt=re.sub(r'/tmp/claude-0/\S+','DOSYA',t)
    for c in re.split(r'(?<=[.!?])["”]?\s+',tt):
        n=len(c.split())
        if n>22: print(n,yol,c); hata+=1
print('hata',hata,'puan',len(puanlar),'oneri',len(oneriler),'kusur',len(kusurlar))
