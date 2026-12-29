---
description: "Ekranın dış kabı: zemin rengi, güvenli alan payı, kenar boşluğu ve altta duran parça."
icon: align-left
tone: record
keywords:
  - "SafeAreaScreen"
  - "ekran güvenli alan çentik ekran iskeleti"
  - "screen page layout safe area view footer scroll container"
  - "Yazı ve düzen"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# SafeAreaScreen

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Yazı ve düzen](grup-yazi-ve-duzen.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 6 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/safe-area-screen--belge) |

## Ne zaman kullanılır

- Her ekranın en dışında bir kez. Aynı kod telefonda ve web’de çalışır.
- Zemin çentiğin altına kadar uzanmalı, içerik uzanmamalıdır.
- Altta sabit bir menü ya da ana buton duracaktır.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=safe-area-screen--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=safe-area-screen--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Ekranın içindeki renkli bölüm için: [Surface](surface.md)
- Tek bir kart için: [Card](card.md)
- Listenin yanında ayrıntı duran ekran için: [SplitView](split-view.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/safe-area-screen/one-screen-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/safe-area-screen/one-screen-yap.png" alt="Doğru: Ekranda tek dış kap var."></picture></figure>

{% hint style="success" %}
**Doğru.** Ekranda tek dış kap var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/safe-area-screen/one-screen-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/safe-area-screen/one-screen-yapma.png" alt="Yanlış: Kabın içinde ikinci bir kap."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Kabın içinde ikinci bir kap.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** İkinci kap kenar boşluğunu bir daha bırakır ve içerik daralır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/safe-area-screen/color-to-the-edge-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/safe-area-screen/color-to-the-edge-yap.png" alt="Doğru: Renk ekranın kenarına kadar uzanıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Renk ekranın kenarına kadar uzanıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/safe-area-screen/color-to-the-edge-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/safe-area-screen/color-to-the-edge-yapma.png" alt="Yanlış: Renk ekranın içinde bir kutu."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Renk ekranın içinde bir kutu.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Markanın yüzeyi tek renk ve büyüktür. Kutuya girince sıradan bir kart olur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/safe-area-screen/one-emblem-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/safe-area-screen/one-emblem-yap.png" alt="Doğru: Kapak ekranında tek büyük pati izi."></picture></figure>

{% hint style="success" %}
**Doğru.** Kapak ekranında tek büyük pati izi.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/safe-area-screen/one-emblem-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/safe-area-screen/one-emblem-yapma.png" alt="Yanlış: Ekranda ve içindeki kartta iki iz."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Ekranda ve içindeki kartta iki iz.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** İz kapağın imzasıdır. İkincisi onu bastırır ve içerikten dikkat çalar.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/safe-area-screen/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/safe-area-screen/parcalar.png" alt="SafeAreaScreen bileşeninin numaralı parçaları: 1 İçerik, 2 Alt parça"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **İçerik.** Çentiğin altından başlar, kenardan 24 piksel içeridedir.
2. **Alt parça.** `footer` ile verilir, ekranın kenarına kadar uzanır.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Güvenli alan** | Çentik, alt çubuk ve yatay telefonun yan payı bırakılır. `edges` ile kenar seçilir. |
| **Saat ve pil** | Telefonda rengi altındaki zemine uyar: açık zeminde koyu, koyu ve mor zeminde beyaz. Ayrıca bir ayar gerekmez. |
| **Pay bir kez bırakılır** | İçerideki bileşenler bırakılmış payı sıfır görür. Bırakılmayan kenarı kendileri öğrenir. |
| **Şehir penceresi** | `emblem` ile birlikte `city` verilince dev izin parmaklarından şehirler görünür. İçeriğin yarım bıraktığı ekrana dersin şehrini getirir. |
| **Tepedeki haber** | `banner` alanına bir `Banner` verilir. Saatin altından başlar, iki kenara kadar uzanır ve sayfayla birlikte kayar. |
| **Alt parça** | `footer` ekranın kenarına kadar uzanır ve güvenli payını kendi bırakır. `NavigationBar` bunu yapar. |
| **İki alt çubuk** | Ana buton menünün üstünde duracaksa `footer` içine önce `ActionBar`, sonra `NavigationBar` yazılır. Alt alta durur, içerik kayarken yerlerinde kalırlar. |
| **Kaydırma** | Telefonda `scroll` verilince içerik kayar, alt parça yerinde durur. Web’de sayfa zaten kayar. |
| **Alttan çubuk gelince** | Telefonda içerik kısalır. Basılan şık dışarıda kalacaksa ekran onu çubuğun üstüne kaydırır. |
| **Geniş ekran** | İçerik 680 pikselde durur ve ortalanır. Tablolu yetişkin ekranına `width="wide"` verilir, sınır 1280 olur. Alttaki çubuğun içi de içerikle aynı iki kenarda durur. |
| **Tablet** | Eni ve boyu 600 pikseli geçen ekranda kenar boşluğu 32 piksel olur. Alttaki çubuğun içi de aynı kenarda başlar. |
| **Dar kap** | Telefonda kenar boşluğu 24 pikseldir, içerik ekranı doldurur. Yatayda çentiğin payı da bırakılır. |
| **Uzun metin** | İçerik uzayınca ekran kayar, alt parça yerinde kalır. |
| **Boş hâl** | Zemin ekranı doldurur, içerik az olsa da altta başka renk görünmez. Boş ekranı `EmptyState` anlatır. |
| **Hata hâli** | Kendi hata hâli yoktur. Ekranın bütünü gelemediyse yerine `OfflineState` geçer (`full`). Alt menü kalacaksa içine konur. Yalnızca bir bölümü gelemediyse o bölümün yerine `md` konur. |

## Hareket

Bu bileşen kıpırdamaz. Göz, ekrandaki asıl harekete kalır.

## Metin

- Bu bileşenin kendi yazısı yoktur.
- Ekranın adı içindeki `PageHeader` ile verilir.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *My passport* | *Passport screen* |
| Yetişkin | *Class 4B* | *Class details screen* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> My passport, heading

- Dev pati izi süstür, okunmaz.
- İçerik önce, alt parça sonra okunur.
- Web’de içerik sayfanın `main` bölgesidir: okuyucu menüyü atlayıp oraya gider. Sayfanın kendi `main`i varsa ikincisi açılmaz.
- React Native uygulamasının kökünde `SafeAreaProvider` olmalıdır. Yoksa pay sıfır sayılır.
- Web’de pay için sayfanın `viewport` ayarına `viewport-fit=cover` yazılır.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="SafeAreaScreenExample.tsx" %}
```tsx
import { Button, Card, PageHeader, SafeAreaScreen, Text } from '@tofygo/react';

export default function Example() {
  return (
    <SafeAreaScreen scroll>
      <PageHeader title="My passport" onBack={() => {}} />
      <Card>
        <Text>Three stamps so far.</Text>
      </Card>
      <Button>Next city</Button>
    </SafeAreaScreen>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="SafeAreaScreenExample.tsx" %}
```tsx
import { Button, Card, PageHeader, SafeAreaScreen, Text } from '@tofygo/react-native';

export default function Example() {
  return (
    <SafeAreaScreen scroll>
      <PageHeader title="My passport" onBack={() => {}} />
      <Card>
        <Text>Three stamps so far.</Text>
      </Card>
      <Button>Next city</Button>
    </SafeAreaScreen>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `children` (zorunlu) | `ReactNode` |  | Ekranın içeriği. |
| `tone` | `'page' \| 'calm' \| 'welcome' \| 'record' \| 'notice' \| 'success' \| 'play' \| 'brand' \| 'finale' \| 'accent'` |  | Ekranın işi: `page` okunan ekran, `welcome` karşılama, `finale` kapanış. Bütün adları Surface sayfasında. |
| `emblem` | `'none' \| 'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` |  | Köşeden taşan dev amblem. Ekranda bir tane bulunur. |
| `city` | `'cairo' \| 'istanbul' \| 'lisbon' \| 'london' \| 'new-york' \| 'rio' \| 'seoul' \| 'tokyo'` |  | Dev izin parçaları pencere olur: bir günün dört şehri. Verilen şehir kendi saatinin parçasındadır. `emblem` ile birlikte verilir. |
| `scroll` | `boolean` | `false` | Yalnızca native'de etkilidir: içerik uzunsa kayar. Web'de sayfa zaten kayar. |
| `banner` | `ReactNode` |  | Ekranın tepesinde kenardan kenara duran haber: Banner. Güvenli payın altından başlar, sayfayla birlikte kayar. |
| `footer` | `ReactNode` |  | Altta sabit duran parça, çoğunlukla ActionBar. |
| `width` | `'default' \| 'wide'` | `'default'` | İçeriğin en çok genişliği: okunan ekran 680, tablolu yetişkin ekranı 1280 piksel. |
| `edges` | `readonly ScreenEdge[]` | `screenEdges` | Pay bırakılan kenarlar. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLDivElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>SafeAreaScreen okur: 5 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `safe-area-screen.gap` | 24 px | `space.md` |
| `safe-area-screen.padding.narrow` | 24 px | `space.md` |
| `safe-area-screen.padding.wide` | 32 px | `space.lg` |
| `safe-area-screen.width.default` | 680 px | `size.content.default` |
| `safe-area-screen.width.wide` | 1280 px | `size.content.wide` |

</details>

Doğrudan okuduğu anlamsal değerler: `layer.sticky`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Surface</strong></td><td>Markanın tek renkli büyük yüzeyi: kapakta köşesinden dev pati izi taşar.</td><td><a href="surface.md">surface.md</a></td><td></td></tr><tr><td><strong>PageHeader</strong></td><td>Ekranın adı, geri butonu ve en fazla bir yan iş; çocuğun ana sayfasında yanında Tofy durur.</td><td><a href="page-header.md">page-header.md</a></td><td></td></tr><tr><td><strong>NavigationBar</strong></td><td>Uygulamanın ana sayfaları arasında geçiş yapan, ekranın altında duran menü.</td><td><a href="navigation-bar.md">navigation-bar.md</a></td><td></td></tr><tr><td><strong>KeyboardAwareForm</strong></td><td>iOS ve Android’de klavye açılınca odaktaki alanı ve ana butonu görünür tutan form kabı.</td><td><a href="keyboard-aware-form.md">keyboard-aware-form.md</a></td><td></td></tr></tbody></table>
