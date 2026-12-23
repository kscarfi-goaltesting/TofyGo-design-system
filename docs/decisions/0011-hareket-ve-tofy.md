# 0011. Hareket ve Tofy'nin yeri

**Durum:** Öneri, DUR 1 onayı bekliyor · 23 Aralık 2026

## Sorun

Marka kitabı hareket konusunda net, ama dört yerde kurallar birbirine sığmıyor:

1. **Cevap anının süresi.** Kitap sırayı veriyor: "Dokununca 100 ms içinde renk, sonra işaret, en son Tofy" (`tofygo-marka-tr.md:1099`). Tofy oynarken arayüz durur (`:1117`). Ama Tofy'nin doğru cevap hareketi tek başına 900 ms sürüyor, bütçe de 900.
2. **Sarı alan.** Street Light için kural "Ekranda en fazla bir alan" (`:361`). "Henüz değil" anında hem şık hem çubuk sarı olabiliyor.
3. **Tofy'nin yeri.** Kitap onu "Cevap verilmeden önce soru ve şıkların yanında" istemiyor (`:960`). Buna karşılık `:915` cevap verilirken yüzünün üç ifade arasında değiştiğini söylüyor.
4. **Bağlantı kopması.** Kitap onu burada "suçlu gibi" göstermeyi yasaklıyor (`:961`). Tasarım notlarındaki hazır prompt haritalı ya da bavullu tek Tofy'ye izin veriyor (`tofygo-tasarim-sistemi-tr.md:323`).

## Karar

**Sıra: renk, işaret ve çubuk, en son Tofy.** Renk 100 ms içinde, çubuk 280 ms'de gelir. Tofy ondan sonra oynar.

**Bütçe Tofy'nin hareketi içindir:** doğru 900, henüz değil 1500 ms. Arayüz ondan önce, en geç 380 ms'de yerindedir. Toplam yaklaşık 1,3 ve 1,9 saniye olur. Çocuk beklemez: buton çubukla gelir ve ilk andan başlayarak dokunulur.

İki seçenek daha var: Tofy'nin hareketini kısaltmak ya da çubukla üst üste bindirmek. DUR 2'de ekranda gösterilecek.

**Dokunuş hareketi son durumuna getirir.** Ekranı değiştiren dokunuş değil, butondur. Böylece çocuk geri bildirimi okumadan geçmez.

**Çubuk beyaz kalır.** Markanın canlı örneğinde çubuk da açık sarı ya da açık yeşil. Biz rengi yalnızca seçilen şıkta ve çubuğun ikonunda bırakıyoruz; göz tek yere gider. "Tek alan" kuralı dolu Street Light `#FFD966` için sayılır, açık tonu `#FFECB3` için değil.

**Tofy cevaptan sonra gelir.** Soru ekranında yalnızca geri bildirim çubuğunda ve ipucunda görünür. Dinleme ve konuşma hareketleri sorudan önceki yönerge ekranında oynar.

**Bağlantı kopunca Tofy görünmez.** Bu temkinli olan seçenek: çocuk sorunu ona bağlamasın. Boş ekranda durabilir; kitap buna izin veriyor (`:960`).

**Raporda Tofy yok.** Kitap istemiyor (`:963`), tasarım notları yalnızca "evde dene" kartında izin veriyor (`:62`). Kitap geçerli sayıldı.

**Azaltılmış harekette arayüz son durumuna geçer, Tofy en anlamlı karesine.** Görev dosyası "son kare" diyor. Ama tek seferlik hareketler aynı duruşta bitiyor; son kare "doğru" ile "henüz değil"i aynı gösterirdi. Kitap da "Hareketin en anlamlı karesi" istiyor. İkisi de 150 ms'lik `opacity` ile belirir.

**Nefes durdurulabilir.** Metin okunan ekranda Tofy bir turdan (4 sn) sonra durur. `TofyStage` ayrıca `paused` alır (WCAG 2.2.2).

## Teknik

- Faz 1'de `TofyStage` web'de de Lottie kullanır. Markanın iskelet kodu Faz 2'de ölçülür; kazanırsa yalnızca bileşenin içi değişir.
- **Dört parmak ve damga Lottie değil, SVG'dir.** Dört parmağın rengi token'dan gelir. Damga marka dosyasındaki çizimdir, rengi değişmez. Native'de ikisini de Reanimated oynatır.
- Basılı ton ve dolu parmak, ayrı bir katmanın `opacity` değeriyle gelir. Böylece yalnızca `transform` ve `opacity` canlanır.
- Tofy dosyalarında yol biçimi canlanır. Bu dosyalar yukarıdaki kuralın yazılı istisnasıdır.

## Süre bütçesini aşan anlar

| An | Bütçe | Dosyanın süresi | Karar |
|---|---|---|---|
| Ekran geçişi | 280 ms | `gecis` 2,4 sn | Gündelik geçiş 280 ms yana kayar, Tofy yok. `gecis` yalnızca dar ekranda ve yeni şehre geçerken |
| Gizli nesne bulundu | 900 ms | `sasir` 1,5 sn | Yalnızca `HiddenObject` içinde |
| Şehir bitti | 2800 ms | `damga` 1,9 ve `zipla` 2,2 sn | Arka arkaya 4,1 sn. Faz 4'te 2,8'e sığdırılacak: damgayı arayüz basar, ardından `zipla` gelir |
| Yeni şehre giriş | yok | 3 sn | 480 px ve üstünde parmağın içine girilir, kitabın süresi kalır. Dar ekranda pencere yoktur (`tofygo-marka-tr.md:500`), yerine `gecis` oynar. İkisi birlikte oynamaz |

Hepsi dokununca kesilir.

## 16 hareketin yeri

| Hareket | Nerede |
|---|---|
| `merhaba`, `giris` | Karşılama; kart ve hikâye kenarı |
| `nefes` | `TofyStage`, iki hareket arasında en az 400 ms |
| `dinle`, `konus`, `goster` | Sorudan önceki yönerge ekranı. `konus` kayıtlı İngilizce cümleyle başlar ve biter |
| `dogru`, `henuz-degil` | `FeedbackBar` |
| `dusun` | `HintButton`, ipucu açılırken |
| `sasir` | `HiddenObject` |
| `damga`, `cak` | `Celebration`, görev bitince dönüşümlü |
| `zipla` | `Celebration`, yalnızca şehir bitince |
| `yuru` | `JourneyMap` |
| `gecis` | `ScreenTransition`, dar ekranda yeni şehre geçerken |
| `mola` | `DayDone` |

Uzun sessizlikte Tofy gelmez, çünkü cevap henüz verilmemiştir. "Take your time." yalnızca yazı ve sesle gelir.

## Denetim

- `TofyStage` sahneyi kendisi kilitler. İkinci bir Tofy açılırsa geliştirme modunda uyarı verir ve ilki durur.
- Her soru durumunda sarı alan sayısı ekran görüntüsünde ölçülür.
- Yarıda kesme testi: hareketin her karesinde dokununca son durum gelir.
- Azaltılmış harekette yalnızca 150 ms'lik `opacity` oynar.
