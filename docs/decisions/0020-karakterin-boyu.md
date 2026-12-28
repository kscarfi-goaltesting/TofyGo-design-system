# 0020. Tofy büyüdü ve arayüze katıldı

**Durum:** Geçerli (28 Aralık 2026). Kullanıcının isteği: "Tofy ve Tofy animasyonları kullandığımız yerde sanki daha büyük olmalı. Dengeli, UX açısından mantıklı ve Tofy'yi daha fazla UI'a dâhil edecek şekilde büyüt. Ama çok orantısız, saçma, amatör duracak kadar da büyük olmasın."

## Sorun

En küçük boyda karenin eni 96 pikseldi, ama figürün kendisi 73 pikseldi. Marka kitabı 96 pikselin altında yalnızca başın çizilmesini istiyor (`tofygo-marka-tr.md:966`). Yani kendi kuralımız markanın kuralını aşıyordu.

Masaüstünde sonuç çubuğundaki Tofy ekranın eninin yüzde 6'sıydı. İlk açılışta altında 300 piksel boş yer varken 200 pikselde kalıyordu.

## Karar: dört boy

Kare, çizimin saydam payını da taşır. Figürün boyu karenin yaklaşık yüzde 76'sıdır.

| Boy | Kare, eski | Kare, yeni | Figürün boyu | Nerede |
|---|---|---|---|---|
| `sm` | 96 | 128 | 98 | Haritada, resmin içinde |
| `md` | 160 | 200 | 153 | Cümlenin yanında |
| `lg` | 280 | 320 | 244 | Ekranın bir parçasında |
| `xl` | 480 | 640 | 512'ye kadar | Tam ekran an |

`xl` ekrana göre kısalır: dar kapta ekran boyunun yüzde 60'ı, geniş kapta yüzde 62'si.

## Üç kural

**1. Tofy kalan yeri doldurur, işi itmez.** Soru, şık ve ana buton önce yerini alır. Tofy onlardan artan yere göre büyür. Bir butonu ilk ekranın dışına itiyorsa küçülür.

**2. Tofy arayüzün üstünde durur.** Kutunun içine hapsedilmez: ayağı çubuğun, kartın ya da balonun kenarına basar, başı kenardan taşar.

**3. Aynı anda tek Tofy.** Büyümek çoğalmak değildir. Yetişkin ekranında ve cevap verilmeden önce soruların yanında yine görünmez.

## Nerede ne oldu

| Yer | Önce | Şimdi |
|---|---|---|
| `FeedbackBar` | 160 px kare | Telefonda 200, geniş kapta 240. Kısa ekranda ekran boyunun yüzde 24'ü |
| `HintButton` | 160 | 200 |
| `CoachMark` | 96 | 160, başı balondan taşar |
| `SoundWelcome` | Ekran boyunun yüzde 30'u | Yüzde 42'si, iki cevap ilk ekranda kaldıkça |
| `JourneyMap` | Durağın 0,9 katı | 1,5 katı |
| Karşılama, tablet | 326 piksel en | Kabın yüzde 80'i |
| Konuşma | Yok | Çocuk konuşurken mikrofonun yanında dinler |
| Oyunlar | Yok | Başlığın yanında, ilk kartın üstünde durur |
