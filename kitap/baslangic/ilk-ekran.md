---
description: "Çalışan bir soru ekranını adım adım kurun. İki platformda da aynı kod."
icon: stopwatch
tone: passport
---

# 30 dakikada soru ekranı

Sonunda elinizde bu ekran olacak: ilerleme, soru, üç şık ve cevap anı.

<figure><picture><source srcset="../.gitbook/assets/temel/koyu-mod/ekran-koyu-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/koyu-mod/ekran-acik.webp" alt="İlerleme çubuğu, Which one is a dog? sorusu, üç şık ve bir buton"></picture></figure>

{% hint style="info" %}
Başlamadan önce [kurulumu](kurulum.md) bitirin.
{% endhint %}

{% stepper %}
{% step %}

### Soruyu yazın

Soru cümlesi `Text` ile, `question` boyunda durur. Çocuk harfi doğru görsün diye başlık yazısı kullanılmaz.

```tsx
<Text size="question">Which one is a dog?</Text>
```

{% endstep %}

{% step %}

### Şıkları ekleyin

`AnswerGroup` şıkları dizer, klavyeyi ve ekran okuyucuyu halleder. `label` sorunun kendisidir.

```tsx
<AnswerGroup
  label="Which one is a dog?"
  options={[
    { value: 'cat', label: 'A cat' },
    { value: 'dog', label: 'A dog' },
    { value: 'bird', label: 'A bird' },
  ]}
/>
```

{% endstep %}

{% step %}

### Cevap anını bağlayın

`useAnswerFlow` doğru sırayı bilir: yeniden dinle, ipucu, cevap. Siz yalnızca doğru şıkkı söylersiniz.

```tsx
const flow = useAnswerFlow({ answer: 'dog', hasHint: true });

<AnswerGroup flow={flow} label="…" options={options} />
<FeedbackBar kind={flow.feedback} playKey={flow.attempts} onAction={flow.proceed} />
```

{% endstep %}

{% step %}

### İlerlemeyi gösterin

Çocuk nerede olduğunu görür. Kalan süre gösterilmez.

```tsx
<LessonProgress value={6} total={10} />
```

{% endstep %}
{% endstepper %}

## Ekranın tamamı

{% tabs %}

{% tab title="React" %}

{% code title="QuestionScreen.tsx" %}
```tsx
import { AnswerGroup, FeedbackBar, LessonProgress, Stack, Text, useAnswerFlow } from '@tofygo/react';

export default function QuestionScreen() {
  const flow = useAnswerFlow({ answer: 'dog', hasHint: true });

  return (
    <Stack gap="lg">
      <LessonProgress value={6} total={10} />
      <Text size="question">Which one is a dog?</Text>
      <AnswerGroup
        label="Which one is a dog?"
        flow={flow}
        options={[
          { value: 'cat', label: 'A cat' },
          { value: 'dog', label: 'A dog' },
          { value: 'bird', label: 'A bird' },
        ]}
      />
      <FeedbackBar kind={flow.feedback} playKey={flow.attempts} onAction={flow.proceed} />
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="QuestionScreen.tsx" %}
```tsx
import { AnswerGroup, FeedbackBar, LessonProgress, Stack, Text, useAnswerFlow } from '@tofygo/react-native';

export default function QuestionScreen() {
  const flow = useAnswerFlow({ answer: 'dog', hasHint: true });

  return (
    <Stack gap="lg">
      <LessonProgress value={6} total={10} />
      <Text size="question">Which one is a dog?</Text>
      <AnswerGroup
        label="Which one is a dog?"
        flow={flow}
        options={[
          { value: 'cat', label: 'A cat' },
          { value: 'dog', label: 'A dog' },
          { value: 'bird', label: 'A bird' },
        ]}
      />
      <FeedbackBar kind={flow.feedback} playKey={flow.attempts} onAction={flow.proceed} />
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Cevap anında ne olur

<figure><img src="../.gitbook/assets/sema/metin/basamak.svg" alt="Yanlış cevaptan sonra sıra: yeniden dinle, ipucu, cevap"></figure>

- İlk yanlışta doğru şık açılmaz.
- Yanlış cevap sarıdır, dönen ok ve cümleyle anlatılır. Kırmızı yoktur.
- Tofy yalnızca cevaptan sonra, çubuğun içinde görünür.

## Sırada ne var

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Soru ekranı</strong></td><td>Sesli soru, ipucu ve bitiş anıyla tam ekran.</td><td><a href="../ekranlar/soru.md">../ekranlar/soru.md</a></td><td><a href="../.gitbook/assets/kapak/ekranlar-soru--default-dar.webp">kapak/ekranlar-soru--default-dar.webp</a></td></tr><tr><td><strong>AnswerGroup</strong></td><td>Şıkların bütün hâlleri ve kuralları.</td><td><a href="../bilesenler/answer-group.md">../bilesenler/answer-group.md</a></td><td><a href="../.gitbook/assets/kapak/answer-group--list-dar.webp">kapak/answer-group--list-dar.webp</a></td></tr><tr><td><strong>FeedbackBar</strong></td><td>Cevap çubuğunun sözleri ve hareketi.</td><td><a href="../bilesenler/feedback-bar.md">../bilesenler/feedback-bar.md</a></td><td><a href="../.gitbook/assets/kapak/feedback-bar--correct-dar.webp">kapak/feedback-bar--correct-dar.webp</a></td></tr></tbody></table>
