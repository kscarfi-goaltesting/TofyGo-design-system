# Duolingo karşılaştırması

Duolingo'nun hissini inceledik, görüntüsünü almadık. Bu belge herkese açık kaynaklara dayanır ve üç soruyu yanıtlar: ne yapıyor, neden yapıyor, biz ne yapacağız.

Aralık 2026. Rakamların hepsi Duolingo'nun kendi beyanıdır; bağımsız doğrulaması yoktur.

## Üç sonuç

1. **Duolingo'nun okuma uygulamasında seri yok.** Ocak 2023 raporuna göre en küçük öğrenciler için yapılan bu uygulamada serinin yerinde günlük bir şaka var [R, s. 6]. Seri, ana uygulamada duruyor. Bu, "kayıp yok" kuralımıza uyan bir örnektir, kanıtı değildir.
2. **Hız, kutlamanın parçası.** Ders biter bitmez kutlama başlıyor, veri arkada gönderiliyor. Duolingo, hissedilen beklemenin %60'tan fazla azaldığını söylüyor [B1].
3. **Can düzeni yeni başlayanı cezalandırıyordu.** Duolingo'ya göre yeni başlayanların kalbi ders ortasında iki kat daha sık bitiyordu. Daha dengeli olsun diye kalpten enerjiye geçti [B2].

## Öğrendiklerimiz

| Duolingo ne yapıyor | Neden | Bizim karşılığımız |
|---|---|---|
| Her sorudan sonra hoş bir ses ve kısa bir karakter hareketi [R, s. 6] | Sık ve küçük ödül ilgiyi canlı tutuyor | Renk 100 ms'de, ardından işaret ve çubuk, en son Tofy. Buton ilk andan dokunulur, dokunuş hareketi keser |
| Çocuk uygulamasında doğru ve yanlışı ses, renk ve hareket birlikte anlatıyor [R, s. 10] | Kaynak nedenini yazmıyor | Renk, ikon, kelime ve hareket birlikte. Ses ve titreşim uygulamanın isteğiyle eklenir |
| Çocuk uygulamasında her alıştırma tek, küçük bir iş; yönerge sesli okunuyor [R, s. 10] | Çocuk izlemiyor, yapıyor | Ekranda tek iş, tek ana buton. `QuestionHeader` içinde dinle butonu |
| Yanlıştan sonra ipucu veriyor, aynı konuyu ders sonunda yeniden soruyor [R, s. 5] | Doğru bilgi akılda kalsın | Sıra bizde: yeniden dinle, ipucu, cevap. Yeniden sorma işi uygulamanın, bileşenin değil |
| Bir ders birkaç dakika sürüyor [R, s. 6] | İşin gözde büyümesini önlüyor | `LessonProgress` "6 / 10" yazar. Çocuk sonunu baştan görür |
| Ders bitince kutlama hemen başlıyor, veri arkada gidiyor [B1] | Bekleme hissini azaltıyor | Hiçbir kutlama ağı beklemez. Bileşen sonucu dışarıdan alır, isteği kendisi yapmaz |
| Titreşimle dikkat çekiyor [R, s. 7] | Kısa ve hafif titreşim hoş bulunuyor | `onHaptic` adları hazır, varsayılan kapalı |
| Karakter soru sürerken göz kırpıyor, cevaptan sonra tepki veriyor [B3] | Karakter canlı kalıyor | `TofyStage` tepkiyi verir. Fark: Tofy cevaptan önce şıkların yanında durmaz |
| Çocuk uygulamasında alıştırma aralarında kısa animasyon [R, s. 11] | Zihne mola veriyor, dikkati tazeliyor | `mola` hareketi ve `DayDone` ekranı. Mola, bir sonraki derse zorlamaz |
| Ana ekranda adım adım ilerleyen tek yol [B4] | Yeni konu ile tekrarı doğru aralıkla karıştırıyor | `JourneyMap` üç soruyu yanıtlar: neredeydim, neredeyim, sırada ne var |
| Dinleme, ses efekti, titreşim ve animasyon ayrı ayrı kapanıyor [B5] | Farklı duyu ihtiyaçları | Ses, titreşim ve hareketin ayrı anahtarı olur. Ayarı uygulama koyar, bileşen haber verir |
| Metnine, sesine ve küçük etkileşimlerine özen gösteriyor [B12] | Ürüne kişilik katıyor | Kısa ses imzası, damga ve dört parmak. Hepsi pati izinden doğar |

## Almadıklarımız

| Duolingo'da | Onların gerekçesi | Bizde neden yok |
|---|---|---|
| Seri ve seri dondurma | "Kaybetme korkusu" alışkanlığı sürdürüyor. İki dondurma hakkı, günlük etkin öğrenciyi %0,38 artırmış [B6] | Çocuğun kaygısını ürüne bağlar. `VisitedDays` toplam günü sayar, zinciri değil |
| Lig ve sıralama | "Elinden geleni yap" hedefinden daha etkili bulunmuş [R, s. 6]. Aynı şirket, artışın en çok zaten çok çalışan küçük gruptan geldiğini de yazıyor [B7] | Kıyas yok. Duolingo'nun yardım sayfası da 13 yaş altına sıralamayı kapattığını söylüyor [B8] |
| Geri sayım: Match Madness ve Side Quests süreye karşı oynanıyor [B11] | Kaynak nedenini yazmıyor | Süre çocuğu acele ettirir. Spell Sprint'te süre ileri sayar |
| Kalp, şimdi enerji | Enerjiyle daha çok kişi dersi bitiriyormuş [B2] | İkisi de bitince ders durur. TofyGo'da hak bitmez |
| Çıkarken ikna: "Pes etme!" ile başlayan soru | Dersi bırakanları azaltmış [B9] | Çocuk çıkarken soru sorulmaz. İlerleme kendiliğinden saklanır |
| Aciliyet duygusu veren bildirim [R, s. 6] | Harekete geçiriyor | Suçlayan ya da acele ettiren cümle yok |

Yardım sayfası ile gizlilik politikası sıralama konusunda çelişiyor: politika, çocukların sıralamayı özel kurallarla kullandığını söylüyor [B10]. Bu yüzden 13 yaş bilgisini tek başına dayanak saymıyoruz.

## Karıştırılmayalım diye

Bunlar Duolingo'nun tanınan izleri. TofyGo'da hiçbiri bulunmaz:

- Altı koyu, kabarık buton. Bizde buton düzdür, basınca 2 px iner.
- Parlak yeşil ana renk. City Park `#57B269` yalnızca doğru cevap ve onayda görünür, ana buton olmaz.
- Baykuş, atkılı ayı ve onların şakacı sitem dili.

**Dikkat edilecek yer:** Baloo 2 de yuvarlak ve kalın bir yazı. DUR 2'de logo kapatılmış ekran bu gözle ayrıca incelenecek.

## TofyGo'nun kendi eğlencesi

Dev pati izi, parmaktan görünen şehir, pasaporta basılan damga, iz bırakan ekran geçişi, sırayla dolan dört parmak. Beşi de pati izinden doğar.

## Kaynaklar ve güven

**Tamamı okundu**

- [R] [The Duolingo Method for App-based Teaching and Learning](https://duolingo-papers.s3.amazonaws.com/reports/Duolingo_whitepaper_duolingo_method_2023.pdf), Duolingo'nun kendi raporu, Ocak 2023, 19 sayfa. Hakemli makale değil.

**Sayfanın kendisi açılamadı.** Bu oturumun ağ izni Duolingo'nun sitesini kapsamıyor. Aşağıdakiler, arama servisinin gösterdiği sayfa metninden kontrol edildi. Karar verdirecek bir rakam olarak kullanılmadan önce sayfası açılmalı.

- [B1] [Android performance](https://blog.duolingo.com/android-app-performance/)
- [B2] [Why Duolingo switched from hearts](https://blog.duolingo.com/duolingo-energy/)
- [B3] [Lip syncing lessons](https://blog.duolingo.com/world-character-visemes/)
- [B4] [Home screen redesign](https://blog.duolingo.com/new-duolingo-home-screen-design/)
- [B5] [Learning with hearing aids](https://blog.duolingo.com/learning-with-hearing-aids/)
- [B6] [The streak and habit research](https://blog.duolingo.com/how-duolingo-streak-builds-habit/)
- [B7] [Time Spent Learning Well](https://blog.duolingo.com/time-spent-learning-well/)
- [B8] [Help Center: leaderboards](https://www.duolingo.com/help/leaderboards-and-league)
- [B9] [Copy testing](https://blog.duolingo.com/copy-testing-experiments/)
- [B10] [Privacy policy](https://www.duolingo.com/privacy)
- [B11] [7 ways to switch up your practice](https://blog.duolingo.com/ways-to-practice-in-duolingo/)
- [B12] [Duolingo Blog, tasarım ekibi yazıları](https://blog.duolingo.com/duologues-design-conversations/). Cümle arama metninde geçti, hangi yazıdan alındığı kesin değil.

**Kaynağı bulunamadı:** Duolingo'nun kabarık butonu, ses efektlerinin süresi ve cevap anındaki titreşim. Titreşim yalnızca matematik uygulaması için anlatılıyor: parmak sayı doğrusundaki aralıklara gelince titriyor [R, s. 4]. Bu konularda iddia yazılmadı.
