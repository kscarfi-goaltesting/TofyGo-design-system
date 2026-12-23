# Hata günlüğü

Yapılan hatalar, nasıl yakalandıkları ve ne değiştiği. En yeni üstte.

## Faz 0

**Proje adı dış servise gitti.** Paket adının boş olup olmadığına bakarken npm kaydına içinde proje adı geçen altı sorgu gönderdim. Paket ya da hesap açılmadı, ama ad npm'in erişim kayıtlarına düşmüş olabilir ve bu geri alınamaz. Bütün komutları tarayıp başka böyle bir istek olmadığını doğruladım. Kural: proje, şirket ve kişi adı GitHub'daki kendi depoların dışında hiçbir sorguya yazılmaz.

**Eksik okunan tablo.** Eski kenar renginin "iki açık zeminde" yetmediğini yazmıştım; hesap çıktısında üç zemin vardı. Sayfayı çıktıyla yan yana koyunca gördüm. Kural: sayı içeren cümle yazılırken betiğin çıktısı açık durur.

**Haksız karşılaştırma.** İç içe mod denemesinde alışılmış CSS yolunu eksik seçicilerle kurmuştum, 729 yerleşimin 604'ünde yanlış çıktı. Örnek hataya bakınca yöntemin değil denemenin bozuk olduğunu gördüm. Yolu en iyi hâliyle yeniden kurup kökü de sekiz modda denedim. Kural: bir seçenek çok kötü çıkarsa önce ölçümden şüphelen.

**Yarıda kalan komut zinciri.** Leeward dosyalarını sayarken `wc` bir klasöre takıldı ve `&&` zincirinin geri kalanı çalışmadı. Eksik çıktıyı görünce kalan komutları ayrı çalıştırdım. Kural: dosya sayan komuta yalnızca dosya ver (`find -type f`).
