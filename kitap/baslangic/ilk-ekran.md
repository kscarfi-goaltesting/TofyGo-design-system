---
description: "Çalışan bir soru ekranını adım adım kurun. İki platformda da aynı kod."
icon: stopwatch
tone: passport
keywords:
  - "quick start"
  - "örnek ekran"
  - "başlangıç"
---

# 30 dakikada soru ekranı

Sonunda elinizde bu ekran olacak: ilerleme, soru, üç şık ve cevap anı.

<figure><picture><source srcset="../.gitbook/assets/temel/baslangic/ilk-ekran-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/baslangic/ilk-ekran.webp" alt="Which one is a dog? sorusu cevaplandı: A dog yeşil ve işaretli, altta Tofy, Yes! That’s the one. ve Next butonu"></picture></figure>

{% hint style="info" %}
Başlamadan önce [kurulumu](kurulum.md) bitirin.
{% endhint %}

{% stepper %}
{% step %}

### Soruları yazın

Her sorunun bir kimliği, cevabı ve ipucu vardır. İpucu nereye bakılacağını söyler, cevabı söylemez.

```tsx
const questions = [
  { id: 'q1', title: 'Which one is a dog?', answer: 'dog', hint: 'It says woof.' },
  { id: 'q2', title: 'Which one can fly?', answer: 'bird', hint: 'It has two wings.' },
];
```

{% endstep %}

{% step %}

### Ekranı kurun

`SafeAreaScreen` çentiğin ve alt çubuğun payını bırakır. `QuestionHeader` ekranın başlığıdır. Yazısı, harfleri kolay ayırt edilen yazıdır.

```tsx
<SafeAreaScreen scroll>
  <LessonProgress value={0} total={2} />
  <QuestionHeader>Which one is a dog?</QuestionHeader>
  <AnswerGroup label="Which one is a dog?" options={options} />
</SafeAreaScreen>
```

{% endstep %}

{% step %}

### Cevap anını bağlayın

`useAnswerFlow` doğru sırayı bilir: yeniden dinle, ipucu, cevap. Siz yalnızca doğru şıkkı söylersiniz. `questionId` değişince akış baştan başlar.

```tsx
const flow = useAnswerFlow({ questionId: question.id, answer: question.answer });

<AnswerGroup flow={flow} label={question.title} options={options} />
```

{% endstep %}

{% step %}

### Sıradaki soruya geçin

`FeedbackBar` ekranın altında durur. `flow.isFinished` doğruysa soru bitmiştir, sıradaki gelir. Değilse `flow.proceed` çocuğu soruya döndürür.

```tsx
const next = () => (flow.isFinished ? setIndex(index + 1) : flow.proceed());

<FeedbackBar kind={flow.feedback} playKey={flow.attempts} hasAudio={false} onAction={next} />
```

Bu sorunun sesi yok. `hasAudio={false}` çubuğa bunu söyler: “Listen” yerine “Try again” yazar.

{% endstep %}
{% endstepper %}

## Ekranın tamamı

{% tabs %}

{% tab title="React" %}

{% code title="QuestionScreen.tsx" %}
```tsx
import { useState } from 'react';
import { AnswerGroup, FeedbackBar, LessonProgress, QuestionHeader, SafeAreaScreen, useAnswerFlow } from '@tofygo/react';

const options = [
  { value: 'cat', label: 'A cat' },
  { value: 'dog', label: 'A dog' },
  { value: 'bird', label: 'A bird' },
];
const questions = [
  { id: 'q1', title: 'Which one is a dog?', answer: 'dog', hint: 'It says woof.' },
  { id: 'q2', title: 'Which one can fly?', answer: 'bird', hint: 'It has two wings.' },
];

export default function QuestionScreen() {
  const [index, setIndex] = useState(0);
  const question = questions[index]!;
  const flow = useAnswerFlow({ questionId: question.id, answer: question.answer });

  // Doğru cevaptan sonra sıradaki soru gelir. "Henüz değil"de çocuk yeniden dener.
  const next = () => (flow.isFinished ? setIndex((index + 1) % questions.length) : flow.proceed());

  return (
    <SafeAreaScreen
      scroll
      footer={
        <FeedbackBar
          kind={flow.feedback}
          playKey={flow.attempts}
          hasAudio={false}
          message={flow.feedback === 'hint' ? question.hint : undefined}
          onAction={next}
        />
      }
    >
      <LessonProgress value={index + (flow.isFinished ? 1 : 0)} total={questions.length} />
      <QuestionHeader>{question.title}</QuestionHeader>
      <AnswerGroup label={question.title} options={options} flow={flow} />
    </SafeAreaScreen>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="QuestionScreen.tsx" %}
```tsx
import { useState } from 'react';
import { AnswerGroup, FeedbackBar, LessonProgress, QuestionHeader, SafeAreaScreen, useAnswerFlow } from '@tofygo/react-native';

const options = [
  { value: 'cat', label: 'A cat' },
  { value: 'dog', label: 'A dog' },
  { value: 'bird', label: 'A bird' },
];
const questions = [
  { id: 'q1', title: 'Which one is a dog?', answer: 'dog', hint: 'It says woof.' },
  { id: 'q2', title: 'Which one can fly?', answer: 'bird', hint: 'It has two wings.' },
];

export default function QuestionScreen() {
  const [index, setIndex] = useState(0);
  const question = questions[index]!;
  const flow = useAnswerFlow({ questionId: question.id, answer: question.answer });

  // Doğru cevaptan sonra sıradaki soru gelir. "Henüz değil"de çocuk yeniden dener.
  const next = () => (flow.isFinished ? setIndex((index + 1) % questions.length) : flow.proceed());

  return (
    <SafeAreaScreen
      scroll
      footer={
        <FeedbackBar
          kind={flow.feedback}
          playKey={flow.attempts}
          hasAudio={false}
          message={flow.feedback === 'hint' ? question.hint : undefined}
          onAction={next}
        />
      }
    >
      <LessonProgress value={index + (flow.isFinished ? 1 : 0)} total={questions.length} />
      <QuestionHeader>{question.title}</QuestionHeader>
      <AnswerGroup label={question.title} options={options} flow={flow} />
    </SafeAreaScreen>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

Örnek, son sorudan sonra başa döner. Uygulamada orada [Celebration](../bilesenler/celebration.md) gösterin.

{% hint style="info" %}
**Sorunun sesi varsa** `useAudio` ekleyin ve `hasAudio` satırını silin. Tam hâli [Soru ekranı](../ekranlar/soru.md) sayfasında, bütün kancalar [Kancalar](kancalar.md) sayfasında.
{% endhint %}

## Cevap anında ne olur

<figure><img src="../.gitbook/assets/sema/metin/basamak.svg" alt="Yanlış cevaptan sonra sıra: yeniden dinle, ipucu, cevap"></figure>

- İlk yanlışta doğru şık açılmaz.
- Yanlış cevap sarıdır, dönen ok ve cümleyle anlatılır. Kırmızı yoktur.
- Tofy yalnızca cevaptan sonra, çubuğun içinde görünür.

## Sırada ne var

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Soru ekranı</strong></td><td>Sesli soru, ipucu ve bitiş anıyla tam ekran.</td><td><a href="../ekranlar/soru.md">../ekranlar/soru.md</a></td><td><a href="../.gitbook/assets/kapak/ekranlar-soru--default-dar.webp">kapak/ekranlar-soru--default-dar.webp</a></td></tr><tr><td><strong>AnswerGroup</strong></td><td>Şıkların bütün hâlleri ve kuralları.</td><td><a href="../bilesenler/answer-group.md">../bilesenler/answer-group.md</a></td><td><a href="../.gitbook/assets/kapak/answer-group--list-dar.webp">kapak/answer-group--list-dar.webp</a></td></tr><tr><td><strong>FeedbackBar</strong></td><td>Cevap çubuğunun sözleri ve hareketi.</td><td><a href="../bilesenler/feedback-bar.md">../bilesenler/feedback-bar.md</a></td><td><a href="../.gitbook/assets/kapak/feedback-bar--correct-dar.webp">kapak/feedback-bar--correct-dar.webp</a></td></tr></tbody></table>
