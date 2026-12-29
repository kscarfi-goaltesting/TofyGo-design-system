---
description: "Yol arkadaşı. Öğretmez, yargılamaz; yanında yürür."
icon: face-smile
tone: page
keywords:
  - "karakter"
  - "maskot"
  - "ayı"
  - "lottie"
---

# Tofy

[Tofy'yi Storybook'ta oynatın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/temel-character--belge)

<figure><img src="../.gitbook/assets/tofy/hello.svg" alt="Tofy gülümseyerek el sallıyor."></figure>

## Beş boy

Tofy kalan yeri doldurur. Soruyu, şıkkı ve butonu itmez.

| Boy | Karenin eni | Nerede |
| --- | --- | --- |
| `sm` | 128 px | Haritada, resmin içinde, yan çevrilmiş telefonda |
| `md` | 200 px | Cümlenin ve başlığın yanında |
| `lg` | 320 px | Ekranın bir parçasında |
| `xl` | 640 px | Tam ekran anda |
| `fill` | Kalan yer kadar, en çok 960 px | Başlık ile buton arasında kalan yerde |

`fill` ekranı değil, kendi kutusunu ölçer: telefon uzadıkça Tofy büyür, başlık ve buton yerinde kalır.

## Nerede durur, nerede durmaz

{% columns %}
{% column width="50%" %}

### Durur

- Karşılama, şehir bitişi, gün sonu ve boş ekran
- Oyunların başlığında
- Çocuk konuşurken mikrofonun yanında
- Cevaptan sonra gelen çubukta
- İpucu açılırken
- Haritada yeni şehre yürürken

{% endcolumn %}

{% column width="50%" %}

### Durmaz

- Cevap verilmeden önce soru ve şıkların yanında
- Yetişkin ekranında
- Raporda, hatada ve silme uyarısında
- Hukuk metninde
- Çocuk çıkarken: geri çağırmaz

{% endcolumn %}
{% endcolumns %}

## Sahnenin kuralları

- Ekranda aynı anda tek Tofy olur. İkincisi açılırsa duran karesi görünür.
- Tofy çocuk konuşurken dinler: yüzü cevabı göstermez. Söz duyulunca çekilir, sonra çubuktaki Tofy gelir.
- Bir kez oynar, sonra sakince nefes alır, sonra durur.
- Sekme arkadayken ve ekranın dışındayken durur.
- Azaltılmış harekette en anlamlı karesi görünür.
- Ayağı bir kenara basar: kartın, çubuğun ya da başlık satırının üstünde durur.
- Figürün boyu 96 px'in altına inmez. Yeniden çizilmez, rengi ve oranı değişmez.
- Oynatıcı ve hareket yalnızca gerektiğinde iner. İlk yüklemeye girmez.

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/temel/tofy/oran-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/tofy/oran-yap.png" alt="Doğru: Tofy kendi oranında, sakin bir zeminde."></picture></figure>

{% hint style="success" %}
**Doğru.** Tofy kendi oranında, sakin bir zeminde.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/temel/tofy/oran-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/tofy/oran-yapma.png" alt="Yanlış: Tofy yassılmış."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Tofy yassılmış.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Tofy bir kişidir. Çizimi yalnızca dosyasından gelir, bozulmaz.

## Kod

{% tabs %}

{% tab title="React" %}

{% code title="Hello.tsx" %}
```tsx
import { CharacterStage } from '@tofygo/react';

<CharacterStage motion="hello" size="lg" />;
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Hello.tsx" %}
```tsx
import { CharacterStage } from '@tofygo/react-native';

<CharacterStage motion="hello" size="lg" />;
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Hangi dosya nerede

| Dosya | Ne zaman |
| --- | --- |
| Lottie | Uygulamanın içinde. İki platformda da aynı dosya oynar |
| dotLottie | Lottie düzenleyicisi, e-posta aracı ve başka uygulamalar |
| Canlı SVG | Oynatıcı koyulamayan web sayfası. Kendi kendine oynar |
| Duran SVG ve PNG | Baskı, sunum ve paylaşım görseli |

{% content-ref url="tofy-hareketleri.md" %}
[tofy-hareketleri.md](tofy-hareketleri.md)
{% endcontent-ref %}
