---
description: "Token okuyan her hareket kendiliğinden azalır. Kendi oynatıcınız varsa sorun."
icon: wand-magic-sparkles
tone: welcome
keywords:
  - "hareket"
  - "animasyon"
  - "Azaltılmış hareket"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Azaltılmış hareket

[Hareketi Storybook'ta deneyin](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/temel-hareket--belge#tarif)

<figure><img src="../.gitbook/assets/sema/hareket/azaltilmis.svg" alt="Tam ve azaltılmış hareket yan yana."></figure>

**Yeri:** Kendi videonuzu ya da çiziminizi oynatırken.

## Kod

Storybook’taki örnek, bu kodun kendisidir.

{% tabs %}

{% tab title="React" %}

{% code title="azaltilmis.tsx" %}
```tsx
import { Text, useReducedMotion } from '@tofygo/react';

// Token okuyan hareket kendiliğinden azalır: süresi 0 olur, son kare 150 ms içinde belirir.
// Bu kanca yalnızca kendi hazırladığın video, çizim ya da oynatıcı için gerekir.
export default function MyScene() {
  const reduced = useReducedMotion();

  return <Text>{reduced ? 'Still picture' : 'Moving picture'}</Text>;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="azaltilmis.tsx" %}
```tsx
import { Text, useReducedMotion } from '@tofygo/react-native';

// Token okuyan hareket kendiliğinden azalır: süresi 0 olur, son kare 150 ms içinde belirir.
// Bu kanca yalnızca kendi hazırladığın video, çizim ya da oynatıcı için gerekir.
export default function MyScene() {
  const reduced = useReducedMotion();

  return <Text>{reduced ? 'Still picture' : 'Moving picture'}</Text>;
}
```
{% endcode %}

{% endtab %}

{% endtabs %}
