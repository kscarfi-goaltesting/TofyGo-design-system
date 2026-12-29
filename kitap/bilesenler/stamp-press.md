---
description: "Kazanılan damgayı çocuğun kendi eliyle bastığı pasaport sayfası."
icon: passport
tone: finale
keywords:
  - "StampPress"
  - "damga basma mürekkep basılı tutma"
  - "press hold stamp ink passport place"
  - "Yolculuk"
  - "Çocuk"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# StampPress

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Yolculuk](grup-yolculuk.md) | React ve React Native | Çocuk | [Storybook'ta 5 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/stamp-press--belge) |

## Ne zaman kullanılır

- Çocuk bir şehri yeni bitirdiyse.
- Kazanılan damga basılmadan çıkıldıysa: pasaport yeniden açılınca onu bekler.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=stamp-press--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=stamp-press--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Yalnızca basılmış damgalar gösterilecekse: [PassportPage](passport-page.md)
- Tek bir damga gösterilecekse: [Stamp](stamp.md)
- Şehrin bitişi bütün ekranda kutlanacaksa: [Celebration](celebration.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stamp-press/own-hand-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stamp-press/own-hand-yap.png" alt="Doğru: Damgayı çocuk basar."></picture></figure>

{% hint style="success" %}
**Doğru.** Damgayı çocuk basar.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stamp-press/own-hand-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stamp-press/own-hand-yapma.png" alt="Yanlış: Damga kendiliğinden basılıyor, çocuk izliyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Damga kendiliğinden basılıyor, çocuk izliyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kendi bastığı iz onundur. İzlediği damga ona verilmiş bir çıkartmadır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stamp-press/no-redo-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stamp-press/no-redo-yap.png" alt="Doğru: Basılan iz kalır, sıradaki iş gelir."></picture></figure>

{% hint style="success" %}
**Doğru.** Basılan iz kalır, sıradaki iş gelir.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stamp-press/no-redo-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stamp-press/no-redo-yapma.png" alt="Yanlış: İzin altında “Try again” butonu duruyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** İzin altında “Try again” butonu duruyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Yeniden denemek ilk izin yanlış olduğunu söyler. Burada yanlış iz yoktur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stamp-press/one-job-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stamp-press/one-job-yap.png" alt="Doğru: Damga basılana kadar tek iş odur."></picture></figure>

{% hint style="success" %}
**Doğru.** Damga basılana kadar tek iş odur.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stamp-press/one-job-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stamp-press/one-job-yapma.png" alt="Yanlış: Sıradaki şehrin butonu baştan duruyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Sıradaki şehrin butonu baştan duruyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** İki iş yan yana durursa çocuk kazandığını atlar. Damga ise bir kez basılır.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stamp-press/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stamp-press/parcalar.png" alt="StampPress bileşeninin numaralı parçaları: 1 Söz, 2 Eldeki damga, 3 İneceği yer, 4 Öbür yerler, 5 Basılmış damgalar, 6 Buton, 7 Tofy"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Söz.** Üç kısa adım: dokun, tut, bırak. Damga basılınca yerini şehrin adı alır.
2. **Eldeki damga.** Çocuğun tuttuğu damga. Üstünde markanın amblemi vardır.
3. **İneceği yer.** Damga bırakılınca buraya basar. Altında şehrin adı yazar.
4. **Öbür yerler.** Damga basılana kadar silik durur, adları yazılmaz.
5. **Basılmış damgalar.** Önceki izler yerlerinde durur, üstlerine basılamaz.
6. **Buton.** Yeri ve süreyi kendisi seçer. Damga basılınca yerine sıradaki iş gelir.
7. **Tofy.** Butonun yanında bekler. Damga basılınca bir kez sevinir, sonra o şehrin eşyasıyla durur.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Basmak** | Kâğıda dokunulur ya da damga sürüklenir, sonra basılı tutulur. Kısa basış dokulu, 0,9 saniyelik basış dolu bir iz bırakır. |
| **Dört sayı** | `onStamp` izi verir: `x` ve `y` yeri, `turn` açısı, `ink` mürekkebi. Uygulama saklar, `PassportPage` içinde `mark` olarak geri verir. |
| **Yer** | Sayfa her ekranda iki sütundur, damga kendi yerinin içinde kayar. Dolu yere ya da sayfanın dışına bırakılan damga en yakın boş yere oturur. |
| **Açı** | Basılıyken parmak yana kayarsa damga döner, en çok 9 derece. |
| **Titreyen el** | 28 pikselden kısa kayma taşıma sayılmaz, damga basılır. Çok kısa dokunuş da bir basıştır. |
| **Kaydırma** | Damga taşınırken ve basılıyken sayfa kaymaz. Kâğıdın boş yerinden kaydıran parmak sayfayı kaydırır. |
| **Fare** | Damga imleci izler. Tuşa basılınca iner, bırakılınca kalkar. |
| **Basılmış sayfa** | `value` baştan verilirse sayfa basılmış açılır, sevinç oynamaz. Verilmezse basılan izi bileşen tutar. İki durumda da yeniden basılmaz. |
| **Sıradaki iş** | `children` damga basılınca butonun yerine gelir. Kâğıt ve buton yerinden oynamaz. |
| **Dar kap** | İki damga her ende yan yana durur ve birlikte küçülür. İz aynı yerde kalır. |
| **Yatay ekran** | Buton ve Tofy damgaların yanına geçer, sayfanın öbür kenarına yaslanır. Yatay telefonda iki sıra damga ilk ekrana sığar. |
| **Uzun metin** | Sözler alt satıra iner. Kâğıt yerini uzun olana göre ayırır, damga basılınca kıpırdamaz. Büyük yazıda Tofy butonun üstüne çıkar. |
| **Sevinç** | Tofy sıçrayınca hiçbir yazıya değmez. Yeri baştan, sıçrayışının tepesine göre ayrılır. |
| **Boş hâl** | İlk şehirde damga ilk yerde bekler. Öbür boş yerler silik durur, adları yazılmaz: çocuğun işi tektir. Basınca belirirler, sayfa kıpırdamaz. |
| **Hata hâli** | Yoktur: her basış bir iz verir ve süre dolmaz. Damgalar gelmediyse sayfanın yerine `OfflineState` konur, `reason="not-loaded"` ile. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Sayfa yatışınca** | Damga ele gelir. İki kez kâğıda yaklaşıp kalkar, ne yapılacağını gösterir. | `motion.fade` `motion.loading` `scale.lifted` |
| **Taşınırken** | Damga parmağı izler. Bırakılınca ineceği yerin üstüne gelir. | `motion.place` |
| **Basınca** | Damga kâğıda iner, sesi ve titreşimi o anda gelir. Tutuldukça mürekkep çevresine yayılır. | `motion.press-in` `delay.stamp-soak` `ease.lift` |
| **Bırakınca** | Damga kalkıp gider, izi altında kalır. Tofy bir kez sevinir, sonra şehrin eşyasını tutar. | `motion.icon` `scale.stamp` |

{% tabs %}

{% tab title="React" %}

{% code title="stamp-press.css" %}
```css
/* Sayfa yatışınca */
.stamp-press__content {
  animation: tg-fade var(--tg-motion-fade) backwards;
}

/* Taşınırken */
.stamp-press__mark {
  animation: tg-settle var(--tg-motion-place) backwards;
}

/* Basınca */
.stamp-press:active {
  transform: translateY(var(--tg-offset-press));
  transition: transform var(--tg-motion-press-in);
}

/* Bırakınca */
.stamp-press__drop {
  animation: tg-settle var(--tg-motion-icon) backwards;
}
```
{% endcode %}

{% code title="Bileşenle" %}
```tsx
<Spinner label="Loading" />
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { Spinner, animate, fade, settleFrom, transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Sayfa yatışınca
<Spinner label="Loading" />

<Animated.View style={animate([fade, t.motion.fade])} />

// Taşınırken
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.place])} />

// Basınca
<Animated.View
  style={[
    { transform: [{ translateY: pressed ? t.offset.press : 0 }] },
    transition(pressed ? t.motion.pressIn : t.motion.pressOut, 'transform'),
  ]}
/>

// Bırakınca
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.icon])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Adımlar üç kısa emirdir.
- Basınca başlık şehrin adıyla başlar.
- Basış ölçülmez ve övülmez: “Perfect!” yazılmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Touch the page. Hold. Let go.* | *Press and hold to apply your stamp.* |
| Çocuk | *New York is in!* | *Perfect stamp! 100%* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Press your stamp, region
>
> Press the New York stamp, button
>
> Stamp it, button
>
> New York stamp
>
> New York is in!, region

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Eldeki damgaya, sonra “Stamp it” butonuna gelir. |
| <kbd>Ok tuşları</kbd> | Damgayı yerinin içinde kaydırır, ucuna gelince sıradaki boş yere geçirir. |
| <kbd>Boşluk</kbd> <kbd>Enter</kbd> | Basılı tutuldukça damgayı bastırır, bırakılınca kaldırır. |

- “Stamp it” ekran okuyucu ve anahtar kullanan çocuk içindir, isteyen herkes basabilir. Sonuç aynı izdir.
- Damga basılınca buton gider. Odak sayfaya geçer, belgenin başına düşmez.
- Native’de ekran okuyucu eldeki damgayı görmez, butonu okur.
- Hareketi azaltan çocukta iz 150 ms içinde belirir. Tofy zıplamaz, şehrin eşyasıyla durur.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="StampPressExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, StampPress, type StampMark } from '@tofygo/react';

/** İz dört sayıdır: saklanır, sonra `PassportPage` içinde `mark` olarak verilir. */
export default function Example({ onNext = () => {} }: { onNext?: () => void }) {
  const [mark, setMark] = useState<StampMark>();
  return (
    <StampPress
      city="london"
      stamps={[
        { city: 'istanbul', stamped: true, note: '24 May' },
        { city: 'london', stamped: true, note: '2 June' },
        { city: 'tokyo', stamped: false },
      ]}
      value={mark}
      onStamp={setMark}
    >
      <Button fullWidth onPress={onNext}>
        Go to Tokyo
      </Button>
    </StampPress>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="StampPressExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, StampPress, type StampMark } from '@tofygo/react-native';

/** İz dört sayıdır: saklanır, sonra `PassportPage` içinde `mark` olarak verilir. */
export default function Example({ onNext = () => {} }: { onNext?: () => void }) {
  const [mark, setMark] = useState<StampMark>();
  return (
    <StampPress
      city="london"
      stamps={[
        { city: 'istanbul', stamped: true, note: '24 May' },
        { city: 'london', stamped: true, note: '2 June' },
        { city: 'tokyo', stamped: false },
      ]}
      value={mark}
      onStamp={setMark}
    >
      <Button fullWidth onPress={onNext}>
        Go to Tokyo
      </Button>
    </StampPress>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `city` (zorunlu) | `'cairo' \| 'istanbul' \| 'lisbon' \| 'london' \| 'new-york' \| 'rio' \| 'seoul' \| 'tokyo'` |  | Damgası basılacak şehir. Şehir değişince basış baştan başlar. |
| `stamps` (zorunlu) | `readonly PassportStamp[]` |  | Sayfadaki bütün damgalar ve boş yerler, basılacak şehir de içinde: `PassportPage` ile aynı liste. Yer sayısı değişmez, iz yerini ona göre bilir. |
| `value` | `StampMark` |  | Basılmış iz. Verilirse sayfa basılmış durur ve yeniden basılmaz. |
| `onStamp` | `(mark: StampMark) => void` |  | Damga kâğıttan kalkınca izi verir. Dört sayı saklanır, sonra `PassportPage` içinde `mark` olarak verilir. |
| `children` | `ReactNode` |  | Damga basılınca "Stamp it" butonunun yerine gelen iş: sıradaki şehre giden buton. |

### PassportStamp

Pasaport sayfasında bir yer: basılmış damga ya da sıradaki şehrin boş yeri.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `city` (zorunlu) | `'cairo' \| 'istanbul' \| 'lisbon' \| 'london' \| 'new-york' \| 'rio' \| 'seoul' \| 'tokyo'` |  |  |
| `stamped` (zorunlu) | `boolean` |  |  |
| `note` | `string` |  | Damganın basıldığı gün. Boş yerde yazmaz. |
| `mark` | `StampMark` |  | Çocuğun kendi eliyle bastığı iz: `StampPress` verir. Verilmezse damga listedeki sırasına düşer. |

### StampMark

Çocuğun elinden çıkan iz: dört sayı. Uygulama saklar, her ekran boyunda aynı yere düşer.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `x` (zorunlu) | `number` |  | Sayfadaki yeri, soldan sağa: 0 ile 1 arası. |
| `y` (zorunlu) | `number` |  | Sayfadaki yeri, yukarıdan aşağı: 0 ile 1 arası. |
| `turn` (zorunlu) | `number` |  | Açısı, derece: -9 ile 9 arası. |
| `ink` (zorunlu) | `number` |  | Mürekkebi: kısa basışta 0'a yakındır ve kâğıdın dokusu görünür, uzun basışta 1'dir ve iz dolar. |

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

<summary>StampPress okur: 4 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `passport-page.new` | `#ffd966` | `fill.accent.default` |
| `passport-page.new-ring` | 40 |  |
| `passport-page.new-ring-thin` | 16 |  |
| `stamp-press.rise` | 0.12 |  |

</details>

Doğrudan okuduğu anlamsal değerler: `delay.stamp-soak` `ease.lift` `fill.primary.default` `fill.primary.pressed` `motion.fade` `motion.icon` `motion.loading` `motion.place` `motion.press-in` `motion.press-out` `radius.card` `scale.lifted` `scale.stamp` `space.xs` `text.on-primary`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>PassportPage</strong></td><td>Pasaportun bir sayfası: basılan damgalar ve sıradaki şehirlerin yerleri.</td><td><a href="passport-page.md">passport-page.md</a></td><td></td></tr><tr><td><strong>Stamp</strong></td><td>Biten bir şehrin damgası ve henüz basılmamış damganın yeri.</td><td><a href="stamp.md">stamp.md</a></td><td></td></tr><tr><td><strong>Celebration</strong></td><td>Görev ya da şehir bitince bir kez oynayan tam ekran an.</td><td><a href="celebration.md">celebration.md</a></td><td></td></tr><tr><td><strong>SkillProgress</strong></td><td>Bir şehrin dört becerisini patinin dört parmağıyla gösterir.</td><td><a href="skill-progress.md">skill-progress.md</a></td><td></td></tr></tbody></table>
