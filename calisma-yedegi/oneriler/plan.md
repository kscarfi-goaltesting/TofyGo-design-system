# 11. bölüm: ön düşünce (kendim için, 07:05 UTC)

Soru: "Bu sistemin akılda kalacak tek anı ne olabilir?" Üç cevap üç ayrı duyudan gelsin, birbirine benzemesin.

1. **El: "Damgayı sen bas."** Görev bitince damga kendiliğinden inmez; çocuk damga sapını tutar, bastırır, bırakır. Basış süresi mürekkebin yayılmasını belirler, vuruşta `heavy` titreşim, sonra çınlama. Masaüstü ve tablette pasaport iki sayfalı açık defter: solda şehir, sağda damgalar; sayfa `rotateY` ile çevrilir. Telefonda tek sayfa, kaydırınca çevrilir. Klavye: Boşluk basılı tut. Azaltılmış hareket: son kare.
2. **Ses: "Sokağı sesinle aydınlat."** Konuşma anında ses düzeyi sokak lambalarını yakar; her söylenen kelime bir pencere. Vurgu renginin adı zaten Street Light. Cümle bitince sokak aydınlık kalır, yanlışta sönmez (yanan ışık geri alınmaz). Mikrofon izni yoksa örnek ses. Ses cihazdan çıkmaz.
3. **Kulak: "Günün melodisi."** Dört parmak dört nota (`skill-*` sesleri). Bugün yapılan görevlerin sırası küçük bir ezgi olur; gün sonunda dört parmak çalar, pasaporttaki güne dokununca o günün ezgisi duyulur. Dördü tamamsa marka imzası çıkar. Klonda notalar marka paketinden.

Yedekler: kelimenin heceleri davul gibi çalınır ("um-brel-la"); kaydırınca Tofy yürür (yol haritası tek parça); dokunduğun yerde iz kalır.

Yapı: ayrı dal `oneriler`; canlıda `/oneriler/`: yayın işi o dalı ikinci klasöre alıp yalnız öneri sayfasını derler. Ana dalda öneri kodu yok.
Sayfa: numara, başlık, Sorun (görsel), Öneri (önce/sonra kaydırıcı; açık, koyu, telefon, masaüstü), Neden, Bedel, Klonlara etkisi. Sıra: etki. Sonda vazgeçilenler. Üstte puan tablosu (Awwwards ağırlıkları: tasarım 40, kullanılabilirlik 30, yaratıcılık 20, içerik 10; Red Dot: arayüz, ses).
Aday alanlar: renk ritmi (çoğu lila), başlık ölçeği, tablet/masaüstü düzeni, soru→cevap anı, damga anı, gün sonu, konuşma, boş/hata/çevrimdışı/ilk açılış, hareket+ses+titreşim, rapor/panel/form, belge sitesi girişi, arama, bileşen sayfası.
Yöntem: her şey canlıyken bağımsız jüri ajanları (tasarım, kullanılabilirlik, yaratıcılık+ses, içerik+belge) puanlar; ben birleştirir, üç fikri kurarım; sonra taze gözle ikinci bakış.

## Prototiplerin durumu (25 Aralık 11.25 UTC)
Uygulama `$S/oneriler/uygulama` (Vite, `DS_ROOT=/home/user/tofygo-design-system node_modules/.bin/vite --port 6040 --host 127.0.0.1`), ekranlar `ekran.html?o=damga|sokak|ezgi&tema=light|dark&hareket=reduce&ses=0&mik=1`. Görüntü: `node $S/oneriler/cek.mjs <önek> "o=…" <gen> <yük> cek:ad tik:"Düğme" bas:x,y birak bekle:ms tus:… tusbas:… tusbirak:…`.
Üçü de çalışıyor. Kalan ince iş:
- damga: masaüstünde kitap ekrana sığmıyor (alt çubuk kesiyor), Tofy görünmüyor; kitap boyu kalan yüksekliği doldursun. Çok basınca iz koyu, az basınca dokulu: farkı gözle doğrula. Klavye (ok tuşları, Boşluk) ve azaltılmış hareket denenecek.
- sokak: masaüstünde lamba ve gökyüzü kesiliyor; sahne daha yüksek olsun, kelime ile mikrofon yan yana dursun. Konuşma anının görüntüsü "sıra sende" sesinden sonra alınmalı (tıkla, 1800 ms bekle).
- ezgi: lila üstündeki beyaz ikonların kontrastı yetmez, koyu yazı rengi kullanılacak; açıklama satırı ortalanacak; telefonda Tofy nota şeridine biniyor.
- hepsi: 768, koyu, azaltılmış, klavye, ekran okuyucu adları, gerçek telefonda çoklu dokunma yok.
