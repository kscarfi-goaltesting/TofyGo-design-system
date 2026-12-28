---
description: "Bütün kararlar tek yerde. Bir değer değişir, iki platform birlikte değişir."
icon: sliders
tone: calm
keywords:
  - "variable"
  - "değişken"
  - "css"
  - "figma"
  - "dtcg"
---

# Tokenlar

Storybook'ta [token gezgini](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/temel-tokenlar--belge#gezgin) değerin yolunu, [harita](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/temel-harita--belge) onu okuyan parçaları gösterir.

Token, bir tasarım kararının adıdır. “Kart iç boşluğu” bir karardır, 24 px onun bugünkü değeridir.

## Üç katman

Bir katman yalnızca altındakini okur.

<figure><img src="../.gitbook/assets/sema/tokenlar/katman.svg" alt="Ham, anlamsal ve bileşen katmanları, soldan sağa"></figure>

- **Ham:** paletin ve ölçeğin kendisi. Uygulama kodu doğrudan kullanmaz. Yalnızca bileşenin kendi ölçüsü ham ölçeğe bağlanır.
- **Anlamsal:** işin adı. Açık, koyu ve yüksek kontrastta değeri burada değişir.
- **Bileşen:** yalnızca o bileşenin kararı. Öteki bileşenler etkilenmez.

## Okumak

{% tabs %}

{% tab title="React" %}

{% code title="my-card.css" %}
```css
.my-card {
  padding: var(--tg-space-md);
  border-radius: var(--tg-radius-card);
  background: var(--tg-surface-raised);
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="MyCard.tsx" %}
```tsx
const t = useTokens();

<View
  style={{
    padding: t.space.md,
    borderRadius: t.radius.card,
    backgroundColor: t.surface.raised,
  }}
/>;
```
{% endcode %}

{% endtab %}

{% endtabs %}

{% content-ref url="token-listesi.md" %}
[token-listesi.md](token-listesi.md)
{% endcontent-ref %}

## Modlar

Dört eksen birbirinden bağımsızdır. En yakın ayar geçerlidir.

| Eksen | Ne değişir |
| --- | --- |
| `theme` | Renk |
| `contrast` | Renk ve çizgi |
| `audience` | Boy ve eğim |
| `motion` | Süre |

{% code title="React ve React Native" %}
```tsx
<AppProvider theme="dark" audience="adult" contrast="high" motion="reduce">
```
{% endcode %}

{% code title="Yalnızca CSS" %}
```html
<section data-theme="dark" data-audience="adult" data-contrast="high" data-motion="reduce">
```
{% endcode %}

## Değiştirmek

{% stepper %}
{% step %}

### Kaynağı değiştirin

Ham renk, yazı, köşe ve eğri `brands/tofygo/tokens`, rol ve bileşen değerleri `packages/tokens/tokens` klasöründedir. Biçimleri DTCG 2025.10, bütün araçların ortak dilidir.

{% endstep %}

{% step %}

### Üretin

`pnpm marka` CSS, TypeScript, React Native ve Figma dosyalarını, bir de bileşenlerin bekleme sürelerini birlikte yazar.

{% endstep %}

{% step %}

### Sonucu okuyun

Bir kontrast sınırın altına düşerse komut durur. Hangi çiftin, hangi ham rengin düştüğünü ve geçen en yakın tonu söyler.

{% endstep %}
{% endstepper %}

### Tek değişiklik nereye kadar gider

| Neyi değiştirdiniz | Ne değişir |
| --- | --- |
| Rol: `fill.primary.default` | O rolü okuyan bütün bileşenler |
| Ortak ölçü: `space`, `inner`, `radius`, `size` | Onu okuyan bütün boşluklar, dolgular, köşeler ve boylar |
| Süre: `motion`, `delay`, `budget` | Hareketler ve bileşenlerin bekleyişi, iki platformda birlikte |
| Bileşenin kendi tokenı: `button.height.md` | Yalnızca o bileşen |

Bir bileşene özgü ölçü kendi dosyasında durur, ortak ölçüyü izlemez. Örnek: `slider.thumb`, `stamp.size`.

### Marka rengi değişirse

{% code title="Üç komut" %}
```bash
pnpm marka:renk tofygo brand.500=#8350DA
pnpm marka tofygo
pnpm verify --only taze,token
```
{% endcode %}

İlk komut rengi yazar. Aynı değeri `brands/tofygo/tokens/source.json` dosyasına da yazın: derleme ikisini karşılaştırır. Kontrast düşerse ikinci komut durur; hangi çiftin, hangi ham rengin düştüğünü söyler ve geçen en yakın tonu önerir.

{% hint style="warning" %}
Tek bir ekran için elle değer yazılmaz. Gerekiyorsa yeni bir token açılır; böylece sonra gelen de onu bulur.
{% endhint %}
