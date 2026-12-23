# 0011. Hareket ve Tofy'nin yeri

**Durum:** Öneri, DUR 1 onayı bekliyor · 23 Aralık 2026

## Sorun

Marka kitabı hareket konusunda net, ama soru ekranında üç kural birbirine değiyor:

1. "Tofy oynarken arayüz durur, arayüz oynarken Tofy bekler" (`tofygo-marka-tr.md:1117`). Doğru cevapta ise renk, işaret, geri bildirim çubuğu ve Tofy birlikte anılıyor.
2. "Ekranda en fazla bir Street Light alanı." "Henüz değil" anında hem şık hem çubuk sarı olabiliyor.
3. "Cevap verilmeden önce soru ve şıkların yanında Tofy durmaz." Buna karşılık `:915` cevap verilirken yüzünün üç ifade arasında değiştiğini söylüyor.

## Karar

**Hareket sırayla oynar.** Cevaptan sonra renk 100 ms içinde değişir. Ardından işaret ve çubuk gelir, en son Tofy oynar. Toplam süre bütçeyi geçmez: doğru 900, henüz değil 1500 ms. Dokunuş sıranın tamamını keser.

**Sarı alan tektir.** Seçilen şık açık sarı zemin alır. Çubuk beyaz kalır; yalnızca ikonu sarı bir leke üstündedir. "Tek alan" kuralı dolu Street Light `#FFD966` için sayılır, açık tonu `#FFECB3` için değil.

**Tofy cevaptan sonra gelir.** Soru ekranında yalnızca geri bildirim çubuğunda görünür. Dinleme ve konuşma pozları sorudan önceki yönerge ekranında kullanılır.

**Bağlantı kopunca Tofy görünmez.** Kitabın kullanım tablosu bunu söylüyor. Aynı kitabın hazır promptu bekleme, boş ve bağlantısız hâllerde "tek Tofy" istiyor; tablo geçerli sayıldı.

## Süre bütçesini aşan tek an

Kitap, şehir penceresine girişi 3 saniye veriyor. En uzun bütçe 2,8 saniye. Bu değer korunur, çünkü giriş dokununca atlanır ve yalnızca çocuk yeni bir şehir seçince oynar.

## Denetim

- `TofyStage` sahneyi kendisi kilitler. İkinci bir Tofy açılırsa geliştirme modunda uyarı verir ve ilki durur.
- Her soru durumunda sarı alan sayısı ekran görüntüsünde ölçülür.
- Yarıda kesme testi: hareketin her karesinde dokununca sıradaki durum gelir.
- Azaltılmış harekette yalnızca 150 ms'lik `opacity` oynar.
