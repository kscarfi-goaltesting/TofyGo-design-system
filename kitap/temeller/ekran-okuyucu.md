---
description: "VoiceOver ve TalkBack ile elle bakılacak liste: ne yapılır, ne duyulur."
icon: ear-listen
tone: success
keywords:
  - "voiceover"
  - "talkback"
  - "elle denetim"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Ekran okuyucu denetimi

[Listeyi Storybook'ta açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/temel-ekran-okuyucu--belge)

Gerçek telefonda, gözünüz kapalı deneyin. Dili bir kez İngilizce, bir kez Türkçe yapın. Denenmeyen satır “Denenmedi” kalır.

## Hareketler

| Listedeki adı | VoiceOver | TalkBack | Ne yapar |
| --- | --- | --- | --- |
| Sağa kaydırın | Tek parmakla sağa | Tek parmakla sağa | Sıradaki parçaya geçer. |
| İki kez dokunun | Ekranın herhangi bir yerine | Ekranın herhangi bir yerine | Seçili parçaya basar. |
| Yukarı kaydırın | Tek parmakla yukarı | Tek parmakla yukarı | Kaydırıcının değerini bir adım artırır. |
| İşler listesini açın | Rotoru “Actions” yapıp aşağı kaydırın | Üç parmakla dokunun, “Actions” seçin | Satırın kendi işlerini okur. |
| Geri hareketi | İki parmakla Z çizin | Telefonun geri tuşu | Açık pencereyi kapatır. |

## Soru akışı

Soru ekranını açın ve ilk soruyu baştan sona çözün. Soru ve şıklar iki dilde de İngilizcedir.

| Hareket | Beklenen okuma, EN | Beklenen okuma, TR | iOS | Android |
| --- | --- | --- | --- | --- |
| Ekranı açın, sahneye gelin | Cairo: A woman counts coins at the market., image | Kahire: Pazarda para sayan bir kadın., görüntü | Denenmedi | Denenmedi |
| Sağa kaydırın | Listen to the talk, button | Konuşmayı dinle, düğme | Denenmedi | Denenmedi |
| Sağa kaydırın | Question 1 of 3. What is the talk about?, heading | 1. soru, toplam 3. What is the talk about?, başlık | Denenmedi | Denenmedi |
| Sağa kaydırın, ikinci şıkka gelin | A science fair, radio button, not checked | A science fair, radyo düğmesi, işaretli değil | Denenmedi | Denenmedi |
| İki kez dokunun | Not yet. Listen once more. Listen, button | Henüz değil. Bir daha dinle. Dinle, düğme | Denenmedi | Denenmedi |
| Butona basın, aynı şıkka dönün | A science fair Tried, radio button, dimmed | A science fair Denendi, radyo düğmesi, kapalı | Denenmedi | Denenmedi |
| Başka bir yanlış şıkta iki kez dokunun | Let’s look at it together. Show a hint, button | Gel, birlikte bakalım. İpucu göster, düğme | Denenmedi | Denenmedi |
| Butona basın | Tofy says: Listen for the word “bus”. | Tofy diyor ki: Listen for the word “bus”. | Denenmedi | Denenmedi |
| Doğru şıkta iki kez dokunun | Yes! That’s the one. Next, button | Evet! İşte bu. Sonraki, düğme | Denenmedi | Denenmedi |

[Soru ekranını açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/ekranlar-soru--belge)

## AlertDialog

İlk örnekteki butonla silme sorusunu açın.

| Hareket | Beklenen okuma, EN | Beklenen okuma, TR | iOS | Android |
| --- | --- | --- | --- | --- |
| Pencereyi açın | Delete Class 4B?, heading | Delete Class 4B?, başlık | Denenmedi | Denenmedi |
| Sağa kaydırın, sona kadar gidin | Keep class, button, comes last. The page behind is never read | Keep class, düğme, en son gelir. Arkadaki sayfa hiç okunmaz | Denenmedi | Denenmedi |
| Geri hareketi | Delete class, button. The cursor is back on the opener | Delete class, düğme. İmleç, pencereyi açan butona döner | Denenmedi | Denenmedi |

[AlertDialog](../bilesenler/alert-dialog.md)

## Sheet

İlk örnekteki butonla paneli açın. Aynı denemeyi kapatma butonuyla da yapın.

| Hareket | Beklenen okuma, EN | Beklenen okuma, TR | iOS | Android |
| --- | --- | --- | --- | --- |
| Paneli açın | New words, heading | New words, başlık | Denenmedi | Denenmedi |
| Geri hareketi | New words, button. The cursor is back on the opener | New words, düğme. İmleç, paneli açan butona döner | Denenmedi | Denenmedi |
| Yeniden açın, kapatma butonunda iki kez dokunun | New words, button. The page does not start from the top | New words, düğme. Sayfa baştan okunmaz | Denenmedi | Denenmedi |

[Sheet](../bilesenler/sheet.md)

## Select

Henüz seçilmemiş bir alanla başlayın.

| Hareket | Beklenen okuma, EN | Beklenen okuma, TR | iOS | Android |
| --- | --- | --- | --- | --- |
| Alana gelin | Your city, Pick a city, pop-up button | Your city, Pick a city, açılır düğme | Denenmedi | Denenmedi |
| İki kez dokunun | Your city, heading | Your city, başlık | Denenmedi | Denenmedi |
| Sağa kaydırın, ikinci satıra gelin | London, 2 of 6 | London, 6 içinden 2. | Denenmedi | Denenmedi |
| İki kez dokunun | Your city, London. The list closes, the cursor is back on the field | Your city, London. Liste kapanır, imleç alana döner | Denenmedi | Denenmedi |
| Listeyi yeniden açın, aynı satıra gelin | London, selected | London, seçili | Denenmedi | Denenmedi |

[Select](../bilesenler/select.md)

## Slider

İlk örnek %60 ile açılır.

| Hareket | Beklenen okuma, EN | Beklenen okuma, TR | iOS | Android |
| --- | --- | --- | --- | --- |
| Şeride gelin | Volume, 60%, adjustable | Volume, 60%, ayarlanabilir | Denenmedi | Denenmedi |
| Yukarı kaydırın | The new value is read once and is higher | Yeni değer bir kez okunur, öncekinden büyüktür | Denenmedi | Denenmedi |
| Sona gelene kadar yukarı kaydırın | 100%. The value stops there | 100%. Değer orada kalır | Denenmedi | Denenmedi |

[Slider](../bilesenler/slider.md)

## SwipeActions

Yalnızca iOS ve Android’de vardır. Satırı kaydırmadan iki işi de yapın.

| Hareket | Beklenen okuma, EN | Beklenen okuma, TR | iOS | Android |
| --- | --- | --- | --- | --- |
| Satıra gelin | Deniz, 12 words this week, button, actions available | Deniz, 12 words this week, düğme, işlemler kullanılabilir | Denenmedi | Denenmedi |
| İşler listesini açın | Print. Delete report | Print. Delete report | Denenmedi | Denenmedi |
| Sağa kaydırın, menüye gelin | Actions for Deniz, button | Actions for Deniz, düğme | Denenmedi | Denenmedi |
| İki kez dokunun, menüde gezin | Print. Delete report. Same order as on the row | Print. Delete report. Satırdakiyle aynı sıra | Denenmedi | Denenmedi |

[SwipeActions](../bilesenler/swipe-actions.md)

## Toast

“Live” örneğindeki butona basın ve hiçbir şeye dokunmayın.

| Hareket | Beklenen okuma, EN | Beklenen okuma, TR | iOS | Android |
| --- | --- | --- | --- | --- |
| Haberin gelmesini bekleyin | Done: Saved to your notebook. The cursor does not move | Tamam: Saved to your notebook. İmleç yerinden oynamaz | Denenmedi | Denenmedi |
| Sağa kaydırıp haberin sonuna gelin | Close, button | Kapat, düğme | Denenmedi | Denenmedi |
| “OverDialog” örneğinde pencereyi açın, butona basın | Done: Link copied. The window stays open | Tamam: Link copied. Pencere açık kalır | Denenmedi | Denenmedi |
| İçinde iş olan haberi bekleyin | Bring it back, button. It stays until it is closed | Bring it back, düğme. Kapatılana kadar ekranda kalır | Denenmedi | Denenmedi |

[Toast](../bilesenler/toast.md)

## Carousel

Beş şehirli örneği açın.

| Hareket | Beklenen okuma, EN | Beklenen okuma, TR | iOS | Android |
| --- | --- | --- | --- | --- |
| İlk karta gelin | Istanbul, 1 of 5 | Istanbul, 5 içinden 1 | Denenmedi | Denenmedi |
| Sonraki butonunda iki kez dokunun | London, 2 of 5 | London, 5 içinden 2 | Denenmedi | Denenmedi |
| Son karta kadar ilerleyin | Next, button, dimmed. The cursor stays | Sonraki, düğme, kapalı. İmleç yerinde kalır | Denenmedi | Denenmedi |

[Carousel](../bilesenler/carousel.md)

## JourneyMap

Dört şehirli haritayı açın. İzler ve Tofy hiç okunmamalı.

| Hareket | Beklenen okuma, EN | Beklenen okuma, TR | iOS | Android |
| --- | --- | --- | --- | --- |
| Haritaya gelin | Istanbul, visited | Istanbul, gezildi | Denenmedi | Denenmedi |
| Sağa kaydırın | London, you are here | London, buradasın | Denenmedi | Denenmedi |
| Bir daha sağa kaydırın | Tokyo, next stop | Tokyo, sıradaki durak | Denenmedi | Denenmedi |
| Son durağa gelin | Cairo, later on the road | Cairo, yolun devamında | Denenmedi | Denenmedi |
| “Walking” örneğinde sonraki şehre geçin | You are in London. | Şimdi buradasın: London. | Denenmedi | Denenmedi |

[JourneyMap](../bilesenler/journey-map.md)
