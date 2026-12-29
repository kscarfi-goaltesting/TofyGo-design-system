# 0022. Yumuşak kenar, süreyle kapanan haber ve kaldırılan iki bileşen

**Durum:** Geçerli (29 Aralık 2026). Kullanıcının on yedi maddelik geri bildiriminin kararıdır. [0007](0007-renk-kenar-koyu-mod-silme.md) içindeki etkileşimli kenar rengini ve [0020](0020-karakterin-boyu.md) içindeki `FeedbackBar` satırını değiştirir.

## 1. Kenarlar iki işe ayrıldı

Geri bildirim: "Genel olarak borderların rengi çok sert." Haklıydı. Tek bir koyu lila (`#8066B4`) hem giriş alanını hem kartı hem de sessiz butonu çiziyordu.

| Rol | Nerede | Açık tema | Koyu tema |
|---|---|---|---|
| `border.soft` | Şık, kart, sessiz buton, oyun taşı | `#D7CBF7`, 1,52:1 | `#5B4386`, 1,83:1 |
| `border.control` | Giriş alanı, onay kutusu, anahtar | `#9C86CC`, 3,14:1 | `#876EBA`, 3,50:1 |

**Neden yumuşak kenar 3:1 değil?** WCAG 1.4.11, bir parçayı tanımak için gereken çizgide 3:1 ister. Şıkkı ve butonu yazısı tanıtır, kenar olmasa da okunur. Boş bir giriş alanını ise yalnızca kenarı gösterir. Bu yüzden orada oran korunur ve derleme sırasında ölçülür.

**Kullanılamayan harf nasıl ayrılıyor?** Kelime bitince kalan harf soluklaşır. Ayıran renk değil açıklıktır, gri tonda da görünür. Renk körlüğü denemesi `disabled` olan her parçayı böyle ölçer; `status="disabled"` yazımını da artık tanıyor.

**Noktanın rengi (`Indicator` `tone`) denemenin dışında.** Dokuz rengin bazısı gri tonda birbirine benzer. Nokta her renkte aynı şeyi söyler: burada yeni bir şey var. Neyin yeni olduğunu ikon ya da ad gösterir, belgenin kuralı da budur.

**Yüksek kontrastta** iki rol de 9:1'in üstüne çıkar. Seçili, doğru ve odaktaki parçanın kenarı değişmedi.

## 2. Süre çizgisi yalnızca yetişkin ekranında

`Banner` içinde `closeAfter`, `Toast` içinde `showTime` haberi süreyle kapatır. Kısalan çizgi yetişkin ekranında çizilir.

Çocuk ekranında haber yine kendiliğinden kapanır ama çizgi görünmez. Markanın kuralı açık: çocuk ekranında geri sayım yoktur. Süre fare üstündeyken, odakta, dokunurken, sekme gizliyken ve ekran okuyucu açıkken durur.

Azaltılmış harekette çizgi yine kısalır. Çizgi bilgi taşır, süs değildir; hızı sabittir ve yerinden oynamaz.

## 3. Renkli kutu seçenek oldu

`Alert`, `Toast` ve `Banner` `variant="tinted"` alır. Varsayılan sakin kutudur: her haber renkli olursa hiçbiri öne çıkmaz. `danger` her zaman renklidir.

## 4. Şıklar büyüdü

`lg` 56'dan 64'e, `xl` 64'ten 72 piksele çıktı. Dokunma alanı her yandan 4 piksel taşar, iki alan arasında 8 piksel kalır.

Kısa ekranda boy eski değerine iner. Dört şık 390 × 844 ve 360 × 640 ekranda kaydırmadan görünür.

## 5. Tofy çubuğun arkasından çıkar

Önce Tofy çubuğun üstüne basıyordu ve sözün yanında yer alıyordu. Şimdi 240 piksellik karenin gövdesi çubuğun arkasındadır, başı ve omuzları üstünde görünür. Söz satırın tamamını alır.

640 piksellik kısa telefonda yalnız gözleri görünür. Fazlası son şıkkın kelimesini örtüyordu.

## 6. Yeni seçenekler

| Bileşen | Ne eklendi |
|---|---|
| `AspectRatio`, `Image` | On iki oran |
| `Avatar`, `AvatarGroup` | `shape="circle"` |
| `Indicator` | `tone`: dokuz renk. `danger` yalnızca yetişkinde |
| `ThemeSwitch`, `LanguageSwitch` | `shape="pill"` |
| `Stepper` | `orientation="vertical"` |
| `Calendar`, `DatePicker` | Ay ve yıl butonu |
| `AudioPlayer` | `tone`: beyaz kart ya da krem kayıt kâğıdı. Varsayılan beyazdır |
| `CoachMark` | Balon iki temada beyaz |
| `Combobox` | Temizle ikonu okun hemen yanında |

`DateRangePicker` ay ve yıl seçiciyi almadı. İki ayı yan yana gösterir; bir ayın adı değişince öbürü de kayar ve seçilen aralık gözden kaçar.

## 7. Kaldırılanlar

`Footer`, `CityWindow` ve `SafeAreaScreen` ile `Surface` içindeki `city` kalktı. Kullanıcı istemedi. Üçü de herkese açık ad olduğu için sürüm 3.0.0'dır.

Markanın şehir çizimleri `@tofygo/art` içinde kalır: `loadCityView` çizim verir, bileşen değildir.
