---
description: "Görmeyen, duymayan, eli titreyen, yavaş okuyan çocuk da aynı yolculukta."
icon: universal-access
tone: success
keywords:
  - "renk körlüğü"
  - "kontrast"
  - "wcag"
  - "a11y"
  - "klavye"
---

# Erişilebilirlik

[Odağı ve dokunma alanını Storybook'ta deneyin](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/temel-erisilebilirlik--belge#odak)

## Alt sınır

WCAG 2.2 AA başlangıçtır. Çocuklar için birkaç yerde daha yükseğe koyduk.

| Konu | Sınır | Nasıl denetlenir |
| --- | --- | --- |
| Yazı kontrastı | En az 4,5 : 1 | Her derlemede, dört modda |
| İkon ve kenar | En az 3 : 1 | Aynı hesapta |
| Dokunma alanı | En az 48 × 48 px, araları 8 px | Her hikâyede ölçülür |
| En küçük yazı | 15 px, gövde 18 px | Token listesinde |
| Yazı büyütme | %200’de taşma yok | Her hikâyede, 320 px genişlikte |
| Renk | Tek başına anlam taşımaz | Renk körlüğü benzetimi, gözle |
| Klavye | Her iş yapılır, odak görünür | Bileşen testleri |
| Hareket | Azaltılabilir, saniyede en çok üç parlama | Test ve gözle |
| Ekran okuyucu | Ad, rol ve durum söylenir | axe her hikâyede; gerçek cihaz [elle](ekran-okuyucu.md) |

## Odak

Halka yalnızca klavyede görünür. Tab tuşuna basınca nerede olduğunuzu söyler.

<figure><img src="../.gitbook/assets/sema/erisilebilirlik/odak.svg" alt="Odak halkası: 4 px kalın, 3 px uzakta"></figure>

## Dokunma alanı

Kesik çizgi, parmağın basabileceği yeri gösterir. Küçük görünen kontrolün alanı küçük değildir.

<figure><img src="../.gitbook/assets/sema/erisilebilirlik/dokunma.svg" alt="Beş kontrol boyu ve dokunma alanı"></figure>

## Sesin karşılığı

- Her sesin yanında görünen bir işaret var: dalga, tik, dönen ok, damga.
- Dinleme sorusunda metin her zaman açılabilir.
- Konuşma zorunlu değildir. Mikrofon yoksa ya da çocuk konuşamıyorsa soru geçilir.
- Titreşim hiçbir zaman tek haber değildir.

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/temel/erisilebilirlik/sonuc-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/erisilebilirlik/sonuc-yap.png" alt="Doğru: Sonuç renk, ikon ve kelimeyle anlatılıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Sonuç renk, ikon ve kelimeyle anlatılıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/temel/erisilebilirlik/sonuc-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/erisilebilirlik/sonuc-yapma.png" alt="Yanlış: Sonuç yalnızca renkle anlatılıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Sonuç yalnızca renkle anlatılıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kırmızı ile yeşili karıştıran çocuk da sonucu görmeli. İkon ve kelime herkese ulaşır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/temel/erisilebilirlik/ad-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/erisilebilirlik/ad-yap.png" alt="Doğru: Alanın adı hep görünür."></picture></figure>

{% hint style="success" %}
**Doğru.** Alanın adı hep görünür.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/temel/erisilebilirlik/ad-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/erisilebilirlik/ad-yapma.png" alt="Yanlış: Alanın adı yalnızca içindeki soluk yazıda."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Alanın adı yalnızca içindeki soluk yazıda.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk yazmaya başlayınca soluk yazı kaybolur, ne istendiği unutulur.

## Kendi ekranınızı denetleyin

{% stepper %}
{% step %}

### Fareyi bırakın

Yalnızca klavyeyle bir soruyu baştan sona çözün.

{% endstep %}

{% step %}

### Rengi kapatın

Storybook araç çubuğundan “Gri ton” seçin. Her şey hâlâ anlaşılıyor mu?

{% endstep %}

{% step %}

### Yazıyı büyütün

Yazıyı %200 yapın, sayfayı 320 px’e daraltın. Yana kaydırma çıkıyor mu?

{% endstep %}

{% step %}

### Hareketi azaltın

Kazanım hâlâ görünüyor mu?

{% endstep %}

{% step %}

### Gözünüzü kapatın

Telefonda VoiceOver ya da TalkBack açın, bir soru çözün. Sıra ve beklenen cümleler: [Ekran okuyucu denetimi](ekran-okuyucu.md).

{% endstep %}
{% endstepper %}

Otomatik denetim bütün sorunları bulmaz. Kalanı için bu beş adım gerekir.
