---
description: "Markanın tek renkli büyük yüzeyi: kapakta köşesinden dev pati izi taşar."
icon: align-left
tone: record
keywords:
  - "Surface"
  - "yüzey zemin renkli alan arka plan"
  - "background hero section colored panel"
  - "Yazı ve düzen"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Surface

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Yazı ve düzen](grup-yazi-ve-duzen.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 7 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/surface--belge) |

## Ne zaman kullanılır

- Karşılama, kutlama ve gün sonu gibi bir anı tam ekran anlatmak için.
- Uzun bir ekranda en önemli tek parçayı öne çıkarmak için.
- Bir şehrin ya da oyunun kendi rengini vermek için.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=surface--brand&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=surface--brand&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- İlgili bilgiler bir kutuda toplanacaksa: [Card](card.md)
- Bir uyarı verilecekse: [Alert](alert.md)
- Görev ya da şehir bittiyse: [Celebration](celebration.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/surface/one-yellow-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/surface/one-yellow-yap.png" alt="Doğru: Ekranda tek sarı alan."></picture></figure>

{% hint style="success" %}
**Doğru.** Ekranda tek sarı alan.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/surface/one-yellow-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/surface/one-yellow-yapma.png" alt="Yanlış: İki sarı alan üst üste."></picture></figure>

{% hint style="danger" %}
**Yanlış.** İki sarı alan üst üste.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Street Light gece yanan tek lambadır. İkincisi birincisini söndürür.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/surface/one-print-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/surface/one-print-yap.png" alt="Doğru: Kartlar düz, renkleri yeter."></picture></figure>

{% hint style="success" %}
**Doğru.** Kartlar düz, renkleri yeter.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/surface/one-print-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/surface/one-print-yapma.png" alt="Yanlış: Her kartın köşesinden bir iz taşıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Her kartın köşesinden bir iz taşıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Tek büyük iz bir imzadır. Çoğalınca desene döner, gözü yorar ve yazıyla yarışır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/surface/other-tone-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/surface/other-tone-yap.png" alt="Doğru: İçteki kart başka bir tonda."></picture></figure>

{% hint style="success" %}
**Doğru.** İçteki kart başka bir tonda.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/surface/other-tone-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/surface/other-tone-yapma.png" alt="Yanlış: Kart, zeminle aynı tonda."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Kart, zeminle aynı tonda.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Aynı tondaki kart görünmez. Bileşen onu düz içerik gibi çizer, öne çıkan bir şey kalmaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/surface/let-theme-follow-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/surface/let-theme-follow-yap.png" alt="Doğru: Koyu yüzeyde butonlar kendiliğinden uyuyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Koyu yüzeyde butonlar kendiliğinden uyuyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/surface/let-theme-follow-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/surface/let-theme-follow-yapma.png" alt="Yanlış: Yazı ve buton yüzeyin dışında, açık zeminde bırakılmış."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Yazı ve buton yüzeyin dışında, açık zeminde bırakılmış.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Yüzey içindekilere kendi modunu verir. Dışarıda kalan parça hangi renkte duracağını bilemez.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/surface/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/surface/parcalar.png" alt="Surface bileşeninin numaralı parçaları: 1 Yüzey, 2 Dev iz, 3 İçerik"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Yüzey.** Tek renk. Geçişli renk ve gölge yoktur.
2. **Dev iz.** İsteğe bağlıdır ve yalnız kapakta kullanılır. Bir köşeden taşar, yazının altına gelmez.
3. **İçerik.** Yüzeyin temasına kendiliğinden geçer.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dev iz nerede** | Uygulamada yalnızca karşılamanın ilk ekranında durur. Kartta, listede, kutlamada ve yetişkin ekranında verilmez. |
| **Dar kap** | İz kısa kenara göre ölçülür. Dar telefonda da en az iki parmağı görünür. |
| **Şehir penceresi** | `city` verilince izin parmaklarından bir günün dört şehri görünür. Verilen şehir kendi saatinin parmağındadır. İz en az 480 pikseldir, bu yüzden yalnızca tam ekranda kullanılır. Dik ekranda alt yarıda kalır, ortadaki içeriğin altına girmez. |
| **Koyu ve açık yüzey** | `brand` ve `finale` içindeki her bileşen koyu moda, `accent` içindeki açık moda geçer. |
| **Koyu temada kart** | `record`, `notice`, `success` ve `play` kart ışıklı kalır: zemini, yazısı ve butonu açık temanındır. Karartılmış sarı ve yeşil çamura döner. |
| **Koyu temada tam ekran** | Aynı ton `fill` ile bütün ekranı kaplayınca geceye döner. Geniş ve parlak alan gözü yorar. |
| **Koyu temada üstündeki kart** | Renkli yüzeydeki kart bir ton açılır, iz zeminden koyu kalır. Kart hiçbir zeminde kaybolmaz. |
| **`brand` üstünde ana buton** | Zeminin tersine, beyaza yakın bir renge geçer. Lila buton mor zeminde kapalı gibi durur, zemine kontrastı 2,11 kalırdı. |
| **İç içe** | En yakın yüzey kazanır. Koyu yüzeyin içindeki açık yüzey yine açıktır. |
| **Aynı tonun içinde** | Kart görünmezdi, yalnızca girintisi kalırdı. Bu yüzden zemini, köşesi, iç boşluğu ve izi çizilmez. Araya Card girerse kart yine çizilir. |
| **Tam ekran** | `fill` bulunduğu alanı doldurur. Tam ekranda köşe yuvarlanmaz, kart gibi durunca `rounded` verilir. |
| **Çentik ve alt çizgi** | Tam ekran yüzeyde içerik telefonun güvenli alanında kalır, zemin kenara kadar uzanır. `SafeAreaScreen` içindeyse payı o verir, ikinci kez eklenmez. |
| **Uzun metin** | Yazı izin üstüne gelse de okunur, çünkü iz zeminin yalnızca bir ton farklısıdır. Yüzey içerikle uzar. |
| **Boş hâl** | Yoktur: boş yüzey yalnızca renkli bir alandır. İçinde her zaman bir söz ya da iş durur. |
| **Hata hâli** | Yüzeyin rengi sonuç anlatmaz. İçindeki formun hata cümlesi `welcome`, `brand` ve `accent` üstünde yazının rengine geçer, çünkü kırmızı orada okunmaz. Hatayı ikon ve cümle söyler. |
| **`calm` üstünde ikincil buton** | Açık temada beyaz dolguya geçer. Kendi lila dolgusu zeminle aynı renktir ve buton kaybolurdu. |

## Hareket

Bu bileşen kıpırdamaz. Göz, ekrandaki asıl harekete kalır.

## Metin

- Kısa bir başlık, tek cümle ve tek buton yeter.
- Yüzey ne kadar büyükse söz o kadar azdır.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *That’s all for today!* | *You finished everything, now you should come back tomorrow!* |
| Yetişkin | *Rapor hazır* | *Haftalık rapor oluşturma işlemi tamamlanmıştır* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Yalnızca içindekiler okunur

- Dev iz süstür, okuyucu atlar.
- On tonun her birinde yazı en az 4,5:1 okunur. Bunu token derlemesi ölçer.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="SurfaceExample.tsx" %}
```tsx
import { Button, Heading, Stack, Surface, Text } from '@tofygo/react';

export default function Example() {
  return (
    <Surface tone="brand" rounded>
      <Stack gap="md">
        <Stack gap="xs">
          <Heading level={2}>Istanbul is in your passport.</Heading>
          <Text>Twenty-three days on the road.</Text>
        </Stack>
        <Stack direction="horizontal">
          <Button variant="accent">Open passport</Button>
        </Stack>
      </Stack>
    </Surface>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="SurfaceExample.tsx" %}
```tsx
import { Button, Heading, Stack, Surface, Text } from '@tofygo/react-native';

export default function Example() {
  return (
    <Surface tone="brand" rounded>
      <Stack gap="md">
        <Stack gap="xs">
          <Heading level={2}>Istanbul is in your passport.</Heading>
          <Text>Twenty-three days on the road.</Text>
        </Stack>
        <Stack direction="horizontal">
          <Button variant="accent">Open passport</Button>
        </Stack>
      </Stack>
    </Surface>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `children` (zorunlu) | `ReactNode` |  | Zeminin üstünde duran her şey. Yazı ve ikon rengi zemine göre kendiliğinden değişir. |
| `tone` | `'page' \| 'calm' \| 'welcome' \| 'record' \| 'notice' \| 'success' \| 'play' \| 'brand' \| 'finale' \| 'accent'` | `'page'` | Yüzeyin işi: `page` sayfa zemini, `calm` bekleme, `welcome` karşılama, `record` kalıcı kayıt, `notice` haber, `success` başarı, `play` oyun, `brand` markanın kendisi, `finale` kapanış, `accent` tek vurgu. `brand` ve `finale` içindeki her bileşen kendiliğinden koyu moda geçer. |
| `emblem` | `'none' \| 'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'none'` | Dev izin taştığı köşe. Yüzeyde tek iz olur, metnin altına gelmez. Amblemi olmayan markada iz çizilmez. |
| `city` | `'cairo' \| 'istanbul' \| 'lisbon' \| 'london' \| 'new-york' \| 'rio' \| 'seoul' \| 'tokyo'` |  | Dev izin parçaları pencere olur: bir günün dört şehri. Verilen şehir kendi saatinin parçasındadır. Tam ekranda, `emblem` ile birlikte verilir. |
| `padding` | `'none' \| 'md' \| 'lg'` | `'lg'` | Kenar ile içerik arası. Kendi payını veren bir parça sarılıyorsa `none`. |
| `rounded` | `boolean` |  | Kart gibi yuvarlak köşe. Tam ekran yüzeyde kapalıdır. |
| `fill` | `boolean` |  | Bulunduğu alanın bütün yüksekliğini kaplar, içeriği telefonun çentiğinden ve alt çizgisinden uzak tutar. Tam ekran zemin koyu temada gecedir. |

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

<summary>Surface okur: 5 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `city-window.width.lg` | 480 px | `ref.size.480` |
| `image.fill` | açık `#efe8fb`, koyu `#4a3175` | `fill.neutral.default` |
| `surface.padding.md` | 24 px | `space.md` |
| `surface.padding.lg` | 32 px | `space.lg` |
| `surface.radius` | 24 px | `radius.card` |

</details>

Doğrudan okuduğu anlamsal değerler: `border.control` `border.correct` `border.danger` `border.info` `border.not-yet` `border.placeholder` `border.selected` `fill.inverse.default` `fill.inverse.pressed` `fill.primary.default` `fill.primary.pressed` `fill.secondary.default` `fill.secondary.on-calm` `icon.correct` `icon.danger` `icon.info` `icon.not-yet` `icon.primary` `icon.reward` `icon.soft` `line-width.control` `logo.first` `logo.second` `size.content.narrow` `surface.default` `surface.raised` `text.danger` `text.default` `text.link` `text.soft` `tilt.emblem` `tone.accent.emblem` `tone.accent.surface` `tone.brand.emblem` `tone.brand.surface` `tone.calm.emblem` `tone.calm.surface` `tone.finale.emblem` `tone.finale.surface` `tone.notice.emblem` `tone.notice.surface` `tone.page.emblem` `tone.page.surface` `tone.play.emblem` `tone.play.surface` `tone.record.emblem` `tone.record.surface` `tone.success.emblem` `tone.success.surface` `tone.welcome.emblem` `tone.welcome.surface`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Card</strong></td><td>İlgili birkaç bilgiyi tek kutuda toplar; istenirse kartın tamamı dokunulur.</td><td><a href="card.md">card.md</a></td><td></td></tr><tr><td><strong>Celebration</strong></td><td>Görev ya da şehir bitince bir kez oynayan tam ekran an.</td><td><a href="celebration.md">celebration.md</a></td><td></td></tr><tr><td><strong>DayDone</strong></td><td>Günün işi bitince gelen, uygulamayı kapatmayı güzel bir son yapan gece ekranı.</td><td><a href="day-done.md">day-done.md</a></td><td></td></tr><tr><td><strong>EmptyState</strong></td><td>Henüz içerik yokken ne olacağını ve ilk adımı gösteren boş ekran.</td><td><a href="empty-state.md">empty-state.md</a></td><td></td></tr></tbody></table>
