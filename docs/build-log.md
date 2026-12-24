# Hata günlüğü

Yapılan hatalar, nasıl yakalandıkları ve ne değiştiği. En yeni üstte.

## Bileşenler yazılırken

**Aynı hata üç yerde: hareket bitince bırakmıyordu.** Beliren parçaların CSS hareketi `both` ile yazılmıştı. Hareket bitse bile parça üstünde duruyor, testler "hareket sürüyor" sanıp bekliyordu. Hepsi `backwards` oldu. Kural: beliren parçada `both` yok, yalnızca kapanan parçada son kare tutulur.

**Etiketli ikon iPhone'da okunmuyordu.** Native `Icon`, adı verilince `role="img"` alıyordu ama `accessible` değildi; VoiceOver onu atlardı. Yeni test buldu. Kural: `role` tek başına yetmez, testte `getByRole` ile bulunabilmeli.

**Tarayıcı kare içindeki değişkeni okumuyor.** Chromium, `@keyframes` içindeki `animation-timing-function: var(--…)` satırını sessizce yok sayıyor. Eğriler artık derlemede yerine yazılıyor ve test, tarayıcının okuduğu eğriyi token'la karşılaştırıyor.

**Tofy bir an kayboluyordu.** Bir hareketten öbürüne geçerken yeni dosya çizilene kadar yaklaşık 150 ms boşluk vardı. Önceki kare artık yenisi çizilene kadar yerinde duruyor.

**Pati dosyalarının ölçeği bileşenden farklıydı.** Lottie dosyası parmağı yüzde 108 büyütüyordu, bileşen 112. Sabitler token'lara eşitlendi, testi yazıldı.

**Arka arkaya gelen iki değerden biri kayboluyordu.** `useControllableState` ikinci değeri eski değerle karşılaştırıyordu. Son değer artık anında saklanıyor; Slider'ı hızlı sürüklerken çıktı.

**Gizli girişler sayfayı taşırıyordu.** Slider'ın 48 px'lik görünmeyen girişi sayfayı 24 px, Tabs satırının eksi payı 8 px genişletiyordu. Leeward'daki "360 px'te taşma yaratan gizli metin" hatasının aynısı. Taşma denetimi yakaladı.

**Kimlikte boşluk vardı.** "New York" adlı sekmenin `aria-controls` bağı kopuyordu. Kimlikler artık sıra numarasından üretiliyor.

**Dokunma alanı yanlış ölçülüyordu.** Denetçi, alanın yalnızca ortadan iki yana eşit büyüdüğünü varsayıyordu. Kenara yaslı butonlarda yanlış alarm verdi. Artık iki yönün toplamı ölçülüyor.

**Yanlış cümleler, doğru testler.**

- *Toast'un "yukarı it" hareketi hiç oynamıyordu.* Testin hatası sanmıştım, kodun da hatasıymış.
- *Kendi raporumda sayı yanlıştı.* Oynatıcı kararına "12 ölçümün 11'inde" yazmıştım, doğrusu altı karşılaştırmanın beşi. Kural: sayı, çıktının yanına konup yeniden sayılır.

**Klavyeyle açılan katmanda odak görünmüyordu.** Panel açılınca odak içeri giriyor ama halkası çizilmiyordu. Klavyeyle açıldıysa halka artık görünüyor.

**Tooltip fareyle üstüne gidince kapanıyordu.** Balonun kendisi de tetikleyicinin parçası sayılıyor (WCAG 1.4.13).

**Ortak token dosyaları commit dışında kalmıştı.** Gönderme betiği dosyayı bileşenin adıyla arıyordu, ortak dosyaların adı başkaydı. Depoyu sıfırdan kuran biri derleyemezdi. Kural: her dalganın sonunda `git status` boş olmalı.

## Faz 0

**Doğru sayı, yanlış ad.** Onay sayfası "çocuğun soru ekranı 38 KB" diyordu. Sayı doğruydu, ama ölçülen ekran değil, altı çıplak bileşendi. Şıklar, geri bildirim çubuğu ve Tofy içinde yoktu; tamamı için tahmin 48 KB. Koyduğum 45 KB sınırı ilk günden aşılacaktı. Aynı incelemede çıkan öbür dersler:

- *Bir test isteğin yarısına bakıyordu.* Matris "sürükleyerek de kapanır" diyor. Test, tabaka yavaş çekilince açık kaldığını yazıyor, yine de geçiyordu. Açığı bir ekle kapattım, test artık onu da arıyor. Kural: geçme ölçüsü, matristeki cümleyle yan yana okunur.
- *"Hepsi hazır" doğru değildi.* TagInput'un ekleme alanını ve duyurusunu ölçümde kendim yazmıştım, kararda hazır saymışım. Kural: "hazır" demeden önce düzenekteki dosyaya bakılır.
- *Bir seçeneği söylememiştim.* React Aria üstüne beş bileşeni elle yazan yol bütün testleri geçmişti; kararda yalnızca boyutu yazıyordu. Kural: denenen her yolun sonucu tabloda durur.
- *Sayfadaki arama Türkçe harfe takıldı.* `Icon`, Türkçe küçük harfe çevrilince `ıcon` oluyor; "icon" yazan bulamıyordu. Kural: arama iki yanda da `ı` ile `i`yi eşitler. `core` içindeki ortak arama bunu zaten yapacak.

**Kararı olduğundan güçlü anlatmıştım.** Son denetçi, React Aria önerisinin gerekçesinde dört hata buldu. Karar aynı kaldı, ama gerekçesi ve sayıları değişti:

- *Bütçe yanlış ölçüyle yazılmıştı.* Görev dosyasının boyutları gzip, benimkiler brotli idi. "150 KB yeter" demiştim; aynı ölçüyle 180 KB gerekiyor. Kural: bir sınır, yazıldığı ölçüyle karşılaştırılır ve ölçü her sayının yanında durur.
- *Radix en güçlü hâliyle denenmemişti.* Dışına dokunma açığını onun zayıflığı diye yazmıştım. 14 satırlık bir ek açığı kapatıyor. "En güçlü hâli denenir" kuralını kendim yazıp ikinci kez çiğnedim; artık elenen seçeneğin ekleri de düzenekte duruyor.
- *Karşı görüş saklı kalmıştı.* Ölçen ajan da denetleyen ajan da Radix demişti. Sayfada bu yazmıyordu. Kural: önerimle çelişen denetim sonucu, önerinin yanında yazar.
- *Satırlar iki yolda farklı sayılmıştı.* Radix'te bütün dosyalar, React Aria'da yalnızca ekler sayılıyordu: 165'e karşı 563. Eşit sayınca, o günkü kodla 392'ye karşı 716. Sayımı artık betik yapıyor.

**Eşit olmayan iki iş karşılaştırılıyordu.** Radix ile React Aria ölçümünde fark 47 KB (brotli) görünüyordu. Radix tarafında beş bileşen elle yazılmıştı, öbür tarafta kütüphaneden geliyordu. Bağımsız denetçi buldu; aynı 25 bileşende fark 17 KB (brotli), gzip ile 20 KB. Kural: iki seçenek ölçülürken ikisi de aynı işi yapar, yapmıyorsa fark yanına yazılır.

**Testler geçti, hata duruyordu.** Elle yazılan Combobox kendi testlerinden geçmişti. Denetçi listeyi yeniden açıp Enter'a basınca seçimin sessizce değiştiğini gördü. Dışına dokunma testi de alttaki butona basılsa bile geçiyordu. Kural: bir testin neyi yakalayamadığı da yazılır; test, olmaması gereken şeyi de sayar.

**Denetçilerin bulduğu yanlışlar.** Üç bağımsız denetçi, onay sayfası ve kararlar üzerinde 75 bulgu yazdı. Onaya sunulsaydı en çok zarar verecek dördü:

- *GitHub'ın paket kuralını yanlış yazmıştım.* Deponun paket adıyla aynı hesapta durması gerektiğini söylüyordum; bu şart yok. Eski sunucu sürümünün belgesini güncel sanmışım. Kural: belge okurken hangi sürüm için yazıldığına bakılır.
- *Tutulamayacak bir süre yazmıştım.* Cevap anı "toplam 900 ms" diyordu, oysa Tofy'nin dosyası tek başına 900 ms. Kural: süre bütçesi yazılırken parçaların süresi toplanır.
- *"En iyi hâliyle" sözü doğru değildi.* Alışılmış CSS yolunun 9.864 yanlış verdiğini yazmıştım. Daha iyi kurulunca iki katmanda sıfıra iniyor, üç katmanda yine yanılıyor. Kural: bir seçenek elenirken en güçlü hâli denenir, denenmediyse öyle yazılır.
- *Koyu mod eksikti.* Silme, doğru, henüz değil ve odak renkleri yalnızca açık mod için yazılmıştı. Faz 1 ikisini de istiyor.

**Sayfa tablette taşıyordu.** Onay sayfasını 1280, 390 ve 320 px'te denemiştim; 761 ile 995 px arasında tablo dışarı çıkıyordu. Kural: sayfa 320, 390, 600, 768, 840, 1024 ve 1280 px'in hepsinde ölçülür. Sonradan dört sütunlu bir tabloda hücreler telefonda bir kelimelik genişliğe indi. Taşma olmadığı için ölçüm geçti, görüntüye bakınca gördüm. Artık hücre genişliği de ölçülüyor.

**Proje adı dış servise gitti.** Paket adının boş olup olmadığına bakarken npm kaydına içinde proje adı geçen altı sorgu gönderdim. Paket ya da hesap açılmadı, ama ad npm'in erişim kayıtlarına düşmüş olabilir ve bu geri alınamaz. Bütün komutları tarayıp başka böyle bir istek olmadığını doğruladım. Kural: proje, şirket ve kişi adı GitHub'daki kendi depoların dışında hiçbir sorguya yazılmaz.

**Eksik okunan tablo.** Eski kenar renginin "iki açık zeminde" yetmediğini yazmıştım; hesap çıktısında üç zemin vardı. Sayfayı çıktıyla yan yana koyunca gördüm. (O gün çizgi rengi `#D7CBF7` de zemin sayılıyordu; listeden çıkınca iki zemin kaldı.) Kural: sayı içeren cümle yazılırken betiğin çıktısı açık durur.

**Haksız karşılaştırma.** İç içe mod denemesinde alışılmış CSS yolunu eksik seçicilerle kurmuştum, 729 yerleşimin 604'ünde yanlış çıktı. Örnek hataya bakınca yöntemin değil denemenin bozuk olduğunu gördüm. Yolu daha iyi kurup kökü de on iki modda denedim. Kural: bir seçenek çok kötü çıkarsa önce ölçümden şüphelen.

**Yarıda kalan komut zinciri.** Leeward dosyalarını sayarken `wc` bir klasöre takıldı ve `&&` zincirinin geri kalanı çalışmadı. Eksik çıktıyı görünce kalan komutları ayrı çalıştırdım. Kural: dosya sayan komuta yalnızca dosya ver (`find -type f`).
