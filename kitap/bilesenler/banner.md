---
description: "Ekranın en üstünde, kenardan kenara durur ve bütün ekranı ilgilendiren bir haberi verir."
icon: layer-group
tone: welcome
keywords:
  - "Banner"
  - "duyuru şeridi bildirim"
  - "announcement offline update maintenance"
  - "Açılır katman"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Banner

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Açılır katman](grup-acilir-katman.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 8 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/banner--belge) |

## Ne zaman kullanılır

- Durum ekrandaki her şeyi etkiliyorsa: internet yok, yeni sürüm hazır, site bakımda.
- Haber kişi onu kapatana ya da durum düzelene kadar kalacaksa.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=banner--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=banner--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Sayfanın tek bir bölümüyle ilgiliyse: [Alert](alert.md)
- Biten bir işi söyleyip gidecekse: [Toast](toast.md)
- Devam etmeden önce karar gerekiyorsa: [Dialog](dialog.md)
- Satış, indirim ya da abonelik duyurusuysa. Bunun için bileşen yoktur, çocuk ekranında satış yapılmaz

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/banner/what-works-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/banner/what-works-yap.png" alt="Doğru: Neyin hâlâ çalıştığını söylüyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Neyin hâlâ çalıştığını söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/banner/what-works-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/banner/what-works-yapma.png" alt="Yanlış: Yalnızca bağlantının koptuğunu söylüyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Yalnızca bağlantının koptuğunu söylüyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk "internet yok" cümlesini "oyun bitti" diye anlar. Ne yapabileceğini duyunca devam eder.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/banner/no-selling-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/banner/no-selling-yap.png" alt="Doğru: Kişinin şu an işine yarayan bir haber."></picture></figure>

{% hint style="success" %}
**Doğru.** Kişinin şu an işine yarayan bir haber.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/banner/no-selling-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/banner/no-selling-yapma.png" alt="Yanlış: Abonelik duyurusu."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Abonelik duyurusu.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Şerit bir kez satış için kullanılırsa insanlar onu okumadan kapatmayı öğrenir. Gerçek haber de okunmaz olur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/banner/one-at-a-time-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/banner/one-at-a-time-yap.png" alt="Doğru: Üstte tek şerit, en önemli haber."></picture></figure>

{% hint style="success" %}
**Doğru.** Üstte tek şerit, en önemli haber.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/banner/one-at-a-time-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/banner/one-at-a-time-yapma.png" alt="Yanlış: Üst üste iki şerit."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Üst üste iki şerit.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Telefonda iki şerit ekranın üçte birini kaplar. Çocuğun yapacağı iş aşağıda kalır.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/banner/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/banner/parcalar.png" alt="Banner bileşeninin numaralı parçaları: 1 Şerit, 2 İkon yastığı, 3 Başlık, 4 Açıklama, 5 Eylem, 6 Kapatma"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Şerit.** Kenardan kenara tek renk zemin. Köşesi yoktur, sayfadan renk farkıyla ayrılır.
2. **İkon yastığı.** Sakin şeritte tonu bu küçük daire taşır. `variant="tinted"` verilince zemin de tonun rengini alır.
3. **Başlık.** Ne olduğunu tek cümleyle söyler.
4. **Açıklama.** Neyin hâlâ çalıştığını ya da ne yapılacağını söyler.
5. **Eylem.** İsteğe bağlı tek iş, sessiz ve küçük buton.
6. **Kapatma.** `onClose` verilince çıkar. Verilmezse şerit durum düzelene kadar kalır.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Renkli zemin** | `variant="tinted"` şeridi tonun rengine boyar ve altına aynı renkte ince bir kenar çeker. `danger` her zaman renklidir. |
| **Kendiliğinden kapanma** | `closeAfter={6000}` ile şerit altı saniye sonra kapanır. Alttaki çizgi kalan süreyle birlikte kısalır. Fare üstündeyken, odaktayken, dokunurken ve sekme gizliyken süre durur. |
| **Çocuk ekranında süre** | Şerit yine kendiliğinden kapanır ama çizgi çizilmez: çocuk ekranında geri sayım yoktur. |
| **Yeri** | `SafeAreaScreen` içinde `banner` alanına verilir. Saatin altından başlar, kaydırınca sayfayla birlikte gider. |
| **Kapanma** | Butona basılınca sayfa hemen yukarı gelir, şerit onun üstünden kayıp çekilir. Hareket bitince `onClose` çağrılır. |
| **Yeniden gösterme** | Uygulama `onClose` gelince şeridi kaldırır, gerekirse sonra yeniden çizer. Şerit kendi kendine geri gelmez. |
| **Dar kap** | Eylem yazının altına iner, kapatma butonu sağ üstte kalır. |
| **Geniş kap** | Zemin kenardan kenara uzar. İçindeki satır 1280 px'i geçmez. |
| **Uzun metin** | Yazı alt satıra iner, kesilmez. |
| **Boş hâl** | Yoktur: haber yoksa şerit çizilmez ve sayfa en üstten başlar. |
| **Hata hâli** | Bütün ekranı ilgilendiren sorunu çocuk ekranında `not-yet`, yetişkin ekranında `danger` tonuyla söyler. Tek alanın hatası şeritte yazılmaz. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Geliş** | Hareketsiz belirir. Sayfanın üstünde zıplayan bir şey okumayı böler. |  |
| **`closeAfter` verilince** | Alttaki çizgi süre boyunca aynı hızla kısalır. Süre durunca o da durur. |  |
| **Kapanış** | Şerit yukarı kayar ve üst kenarda kaybolur. Ekrana dokunulursa hareket orada biter. | `motion.open` |
| **Azaltılmış hareket** | Kaymaz, olduğu yerde 150 ms içinde silinir. | `motion.reduced` |

{% tabs %}

{% tab title="React" %}

{% code title="banner.css" %}
```css
/* Kapanış */
.banner__panel {
  transform: translateY(var(--y));
  transition: transform var(--tg-motion-open);
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Kapanış
<Animated.View
  style={[
    { transform: [{ translateY: y }] },
    transition(t.motion.open, 'transform'),
  ]}
/>
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Başlık durumu söyler, açıklama yolu gösterir.
- Teknik kelime geçmez: "server", "network", "sync" yazılmaz.
- Aceleye getirmez, geri sayım yapmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *No internet right now. Lessons on this phone still work.* | *Connection lost! Please check your network.* |
| Çocuk | *You are back online.* | *Hurry, new lessons are waiting!* |
| Yetişkin | *Reports will not open on Sunday between 02:00 and 04:00.* | *Scheduled maintenance: some services may be degraded.* |
| Yetişkin | *This account closes on 1 March. Download the reports before that day.* | *Act now to keep your data!* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Note: No internet right now. Lessons on this phone still work.
>
> Close, button

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Önce eyleme, sonra kapatma butonuna gelir. |
| <kbd>Enter ya da Boşluk</kbd> | Odaktaki butona basar. Şerit kapanınca odak geldiği yere döner. |

- Okunması zaman alan ya da içinde iş olan haberde `closeAfter` kullanılmaz. Native’de ekran okuyucu açıkken süre hiç işlemez.
- Şerit gelince ekran okuyucu onu kendiliğinden söyler. `danger` olan web'de beklemeden, öbürleri sırası gelince okunur.
- Web'de adını başlığından alan bir bölgedir, ekran okuyucuyla bölgeler arasında gezerken bulunur.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="BannerExample.tsx" %}
```tsx
import { useState } from 'react';
import { WifiOffIcon } from '@tofygo/icons';
import { Banner, Button, Heading, Stack, Text } from '@tofygo/react';

export default function Example() {
  const [online, setOnline] = useState(true);
  const [closed, setClosed] = useState(false);

  const change = () => {
    setOnline(!online);
    setClosed(false);
  };

  return (
    <Stack gap="none">
      {!online && !closed && <Banner icon={WifiOffIcon} title="No internet right now" description="Lessons on this phone still work." onClose={() => setClosed(true)} />}
      <Stack padding="md">
        <Heading level={2}>Choose a city</Heading>
        <Text>Istanbul is on this phone.</Text>
        <Button variant="secondary" onPress={change}>
          {online ? 'Turn the internet off' : 'Turn the internet on'}
        </Button>
      </Stack>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="BannerExample.tsx" %}
```tsx
import { useState } from 'react';
import { WifiOffIcon } from '@tofygo/icons';
import { Banner, Button, Heading, Stack, Text } from '@tofygo/react-native';

export default function Example() {
  const [online, setOnline] = useState(true);
  const [closed, setClosed] = useState(false);

  const change = () => {
    setOnline(!online);
    setClosed(false);
  };

  return (
    <Stack gap="none">
      {!online && !closed && <Banner icon={WifiOffIcon} title="No internet right now" description="Lessons on this phone still work." onClose={() => setClosed(true)} />}
      <Stack padding="md">
        <Heading level={2}>Choose a city</Heading>
        <Text>Istanbul is on this phone.</Text>
        <Button variant="secondary" onPress={change}>
          {online ? 'Turn the internet off' : 'Turn the internet on'}
        </Button>
      </Stack>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `title` (zorunlu) | `string` |  | Haber, tek cümle. |
| `description` | `string` |  | İkinci cümle: ne yapılacağı. |
| `tone` | `'info' \| 'correct' \| 'not-yet' \| 'danger'` | `'info'` | Anlamı ve rengi. Rengin yanında hep ikon ya da kelime durur. |
| `variant` | `'neutral' \| 'tinted'` | `'neutral'` | Zemin. `neutral` her tonda aynı sakin zemindir, `tinted` zemini ve kenarı tonun rengine boyar. `danger` her zaman renklidir. |
| `icon` | `IconData` |  | `@tofygo/icons` içinden bir ikon: `icon={ListenIcon}`. |
| `action` | `ReactNode` |  | Tek buton ya da bağlantı. |
| `closeAfter` | `number` |  | Bu kadar milisaniye sonra kendiliğinden kapanır: `closeAfter={8000}`. Yetişkin ekranında kalan süreyi altta kısalan çizgi gösterir. Üstünde durulunca, dokununca, odak içindeyken, sekme arkadayken ve telefonda ekran okuyucu açıkken süre durur. |
| `onClose` | `() => void` |  | Verilirse kapatma butonu çıkar. Süre dolunca da çalışır. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>Banner okur: 6 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `banner.basis` | 280 px | `ref.size.280` |
| `banner.fill` | açık `#efe8fb`, koyu `#4a3175` | `fill.neutral.default` |
| `banner.max-width` | 1280 px | `size.content.wide` |
| `banner.padding.block` | 16 px | `space.sm` |
| `banner.padding.narrow` | 24 px | `space.md` |
| `banner.padding.wide` | 32 px | `space.lg` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control` `motion.open` `motion.reduced`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Alert</strong></td><td>Sayfanın içinde durur ve bir durumu, onunla birlikte ne yapılacağını anlatır.</td><td><a href="alert.md">alert.md</a></td><td></td></tr><tr><td><strong>Toast</strong></td><td>Yapılan işin olduğunu söyleyip kendiliğinden giden kısa haber.</td><td><a href="toast.md">toast.md</a></td><td></td></tr><tr><td><strong>PageHeader</strong></td><td>Ekranın adı, geri butonu ve en fazla bir yan iş; çocuğun ana sayfasında yanında Tofy durur.</td><td><a href="page-header.md">page-header.md</a></td><td></td></tr></tbody></table>
