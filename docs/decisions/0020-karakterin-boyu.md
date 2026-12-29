# 0020. Tofy büyüdü ve arayüze katıldı

**Durum:** Geçerli (28 Aralık 2026). Kullanıcının isteği: "Tofy ve Tofy animasyonları kullandığımız yerde sanki daha büyük olmalı. Dengeli, UX açısından mantıklı ve Tofy'yi daha fazla UI'a dâhil edecek şekilde büyüt. Ama çok orantısız, saçma, amatör duracak kadar da büyük olmasın."

## Sorun

En küçük boyda karenin eni 96 pikseldi, ama figürün kendisi 73 pikseldi. Marka kitabı 96 pikselin altında yalnızca başın çizilmesini istiyor (`tofygo-marka-tr.md:966`). Yani kendi kuralımız markanın kuralını aşıyordu.

Masaüstünde sonuç çubuğundaki Tofy ekranın eninin yüzde 6'sıydı. İlk açılışta altında 300 piksel boş yer varken 200 pikselde kalıyordu.

## Karar: beş boy

Kare, çizimin saydam payını da taşır. Figürün boyu karenin yaklaşık yüzde 76'sıdır.

| Boy | Kare, eski | Kare, yeni | Figürün boyu | Nerede |
|---|---|---|---|---|
| `sm` | 96 | 128 | 98 | Haritada, resmin içinde, yatay telefonda |
| `md` | 160 | 200 | 153 | Cümlenin ve başlığın yanında |
| `lg` | 280 | 320 | 244 | Ekranın bir parçasında |
| `xl` | 480 | 640 | Pencerenin en çok yarısı | Tam ekran an |
| `fill` | Yoktu | Kalan yer, en çok 960 | Kalan yer kadar | Başlık ile buton arasında |

`xl` ekrana göre kısalır: Tofy pencerenin boyunun yarısını aşmaz. Kutlama, veda ve beklemede cümle ile butondan kalan yere de sığar. 650 piksellik dizüstü penceresinde buton bu yüzden 18 ile 42 piksel arası kesiliyordu; şimdi küçülen Tofy'dir, en az 128 piksellik yeri kalır. `fill` ekranı ölçmez, kendi kutusunu ölçer: başlık uzayınca Tofy kısalır, buton yerinden oynamaz. Selam veren kol kutudan biraz taşabilir, yandan kesilmez.

`grounded` prop'u saydam payı keser. Tofy böylece altındaki kartın, çubuğun ya da başlık satırının kenarına basar.

## Üç kural

**1. Tofy kalan yeri doldurur, işi itmez.** Soru, şık ve ana buton önce yerini alır. Tofy onlardan artan yere göre büyür. Bir butonu ilk ekranın dışına itiyorsa küçülür.

**2. Tofy arayüzün üstünde durur.** Kutunun içine hapsedilmez: ayağı çubuğun, kartın, butonun ya da balonun kenarına basar, başı kenardan taşar.

**3. Aynı anda tek Tofy.** Büyümek çoğalmak değildir. Yetişkin ekranında ve cevap verilmeden önce soruların yanında yine görünmez.

## Nerede ne oldu

| Yer | Önce | Şimdi |
|---|---|---|
| `FeedbackBar` | 160 px kare | Telefonda 200, geniş kapta 240, çubuğun yanında durduğu masaüstünde 320. Kısa ekranda ekran boyunun yüzde 24'ü |
| `HintButton` | 160 | 200 |
| `CoachMark` | 96, yetişkin ekranında da | 160, ayağı balonun alt kenarına basar. Yetişkin ekranında yok |
| `SoundWelcome` | Ekran boyunun yüzde 30'u | Başlık ile iki cevap arasında kalan yer (`fill`) |
| `JourneyMap` | Durağın 0,9 katı | 1,5 katı, durağın üstünde ayakta |
| `Celebration` | Damganın 0,78 katı | Damganın 1,1 katı, geniş kapta 1,2 katı. Orada damga da büyüdü: 320'den 400'e |
| `HiddenObject` | 96 | Telefonda 128, geniş kapta 200. Nesne bulununca resmin boş köşesine basar, altında yer ayrılmaz |
| `PageHeader` | Yok | `character`: çocuğun ana sayfasında başlığın yanında, ayağı ilk kartın kenarında. En çok 96, geniş kapta 120 px eninde; başlığın satırı uzamaz |
| Oyunlar | Yok | Başlığın yanında selam verir. Oyun beklerken ve açılmayınca ekranın yarısındadır, oyun sürerken görünmez |
| Karşılama | Telefonda ve tablette 326 piksel en | Kalan yer (`fill`), ayağı butonun kenarında |
| Gün sonu | Yok | Dikey tablette 320, günlerin yanında butona basar: ekranın konusu ortadaki izdir. Masaüstünde sağ yarıyı doldurur (`fill`). Telefonda vedada gelir |
| Bugün | 145, bir kartın içinde | Telefonda kalan yer (`fill`), ayağı butonun kenarında. Tablette yok: ekranın konusu şehir penceresidir |
| Konuşma | Yok | Çocuk konuşurken mikrofonun yanında dinler |

## Bakıldı, olduğu gibi kaldı

- `EmptyState`, `OfflineState`, `DayDone`: `xl` zaten ekranın yarısını alıyor.
- `ScreenTransition` ve `CityWindow`: geçen Tofy kabın tam enindedir.
- Soru ekranı: cevaptan önce Tofy yoktur, çocuğun dikkati şıklardadır. Ekrandaki kişi konuşan komşudur.
