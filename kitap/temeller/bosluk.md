---
description: "Boşluklar 8’in katıdır. Kontrolün kendi içinde 4, 12 ve 20 de olur."
icon: ruler
tone: calm
keywords:
  - "spacing"
  - "breakpoint"
  - "responsive"
  - "grid"
  - "ölçü"
---

# Boşluk ve boyut

[Boşlukları ve boyları Storybook'ta canlı görün](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/temel-bosluk--belge)

## Boşluklar

Sarı alan, iki parça arasındaki boşluktur.

<figure><img src="../.gitbook/assets/sema/bosluk/bosluklar.svg" alt="Altı boşluk: 8, 16, 24, 32, 48 ve 64 px"></figure>

## Beş yükseklik

Aynı boydaki bütün kontroller aynı yüksekliktedir. Yan yana konunca çizgi bozulmaz.

<figure><picture><source srcset="../.gitbook/assets/temel/bosluk/yukseklikler-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/bosluk/yukseklikler.png" alt="Beş boyda buton, ikon butonu ve metin alanı yan yana"></picture></figure>

- Çocuk ekranında ana buton `lg` (56 px), karşılama ve bitişte `xl` (64 px).
- Yetişkin ekranında buton ve alan `md` (48 px).
- `xs` (32 px) yalnızca masaüstünde, tablo ve araç çubuğundadır.

## Parmağa yer

Küçük görünen kontrolün dokunma alanı da en az 48 × 48 px’tir. İki hedef arası 8 px’ten az olmaz. Tek parça bir nesnenin parçaları bunun dışındadır: sekmeler, SegmentedControl’ün seçenekleri, takvimin günleri, tablonun telefondaki satırları.

<figure><img src="../.gitbook/assets/sema/erisilebilirlik/dokunma.svg" alt="Beş kontrol boyu ve kesik çizgiyle dokunma alanı"></figure>

## Köşe

Köşe, yüksekliğin üçte biri kadardır. Büyük parça büyük, içindeki parça küçük köşelidir.

<figure><img src="../.gitbook/assets/sema/bosluk/koseler.svg" alt="Altı köşe ölçüsü"></figure>

## Ekran değil, kap

Bileşen telefonun ya da masaüstünün genişliğine bakmaz. İçine konduğu kabın genişliğine uyar.

<figure><img src="../.gitbook/assets/sema/bosluk/kirilimlar.svg" alt="Kap genişledikçe sütun sayısı artar: 480, 600, 840 ve 1280 px"></figure>

Böylece aynı kart, tablette iki sütunda da telefonda tek sütunda da doğru görünür.

Ekranın kendi düzeni için iki soru yeter:

```tsx
const wide = useAtLeast('md'); // Gezinme altta mı, yanda mı?
const tall = useAtLeast('sm', 'height'); // Yan çevrilmiş telefon kısadır: büyük çizim küçülsün.
```

## Üst üste gelen katmanlar

Sıra token’la verilir. Kimse 9999 yazmaz.

<figure><img src="../.gitbook/assets/sema/bosluk/katmanlar.svg" alt="Katman sırası, en üstte skip-link, en altta base"></figure>

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/temel/bosluk/ayni-boy-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/bosluk/ayni-boy-yap.png" alt="Doğru: Yan yana duran kontroller aynı boyda."></picture></figure>

{% hint style="success" %}
**Doğru.** Yan yana duran kontroller aynı boyda.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/temel/bosluk/ayni-boy-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/bosluk/ayni-boy-yapma.png" alt="Yanlış: Her kontrol başka boyda."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Her kontrol başka boyda.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Boy farkı önem farkı gibi okunur. Göz nereye bakacağını şaşırır.
