---
description: "Çalışan bir soru ekranını adım adım kurun. İki platformda da aynı kod."
icon: stopwatch
tone: brand
keywords:
  - "quick start"
  - "örnek ekran"
  - "başlangıç"
---

# 30 dakikada soru ekranı

Sonunda elinizde bu ekran olacak: ilerleme, soru, üç şık ve cevap anı.

<figure><picture><source srcset="../.gitbook/assets/temel/baslangic/ilk-ekran-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/baslangic/ilk-ekran.png" alt="Which one is a dog? sorusu cevaplandı: A dog yeşil ve işaretli, altta Tofy, Yes! That’s the one. ve Next butonu"></picture></figure>

{% hint style="info" %}
Başlamadan önce [kurulumu](kurulum.md) bitirin. Adımlar React içindir. React Native’de yalnızca paketin adı değişir: `@tofygo/react-native`.
{% endhint %}

{% stepper %}
{% step %}

### Soruları yazın

Her sorunun bir kimliği, cevabı ve ipucu vardır. İpucu nereye bakılacağını söyler, cevabı söylemez.

{% code title="questions.ts" %}
```tsx
export const options = [
  { value: 'cat', label: 'A cat' },
  { value: 'dog', label: 'A dog' },
  { value: 'bird', label: 'A bird' },
];
export const questions = [
  { id: 'q1', title: 'Which one is a dog?', answer: 'dog', hint: 'It says woof.' },
  { id: 'q2', title: 'Which one can fly?', answer: 'bird', hint: 'It has two wings.' },
];
```
{% endcode %}

Şimdi böyle: ekran henüz boş.

{% endstep %}

{% step %}

### Ekranı kurun

`SafeAreaScreen` çentiğin ve alt çubuğun payını bırakır. `QuestionHeader` ekranın başlığıdır. Yazısı, harfleri kolay ayırt edilen yazıdır.

{% code title="QuestionScreen.tsx" %}
```tsx
import { AnswerGroup, LessonProgress, QuestionHeader, SafeAreaScreen } from '@tofygo/react';
import { options, questions } from './questions';

export default function QuestionScreen() {
  const question = questions[0]!;

  return (
    <SafeAreaScreen scroll>
      <LessonProgress value={0} total={questions.length} />
      <QuestionHeader>{question.title}</QuestionHeader>
      <AnswerGroup label={question.title} options={options} />
    </SafeAreaScreen>
  );
}
```
{% endcode %}

<figure><picture><source srcset="../.gitbook/assets/temel/baslangic/ilk-ekran-soru-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/baslangic/ilk-ekran-soru.png" alt="İlerleme çubuğu, Which one is a dog? sorusu ve üç şık: A cat, A dog, A bird"></picture><figcaption><p>Şimdi böyle: ilerleme, soru ve üç şık geldi.</p></figcaption></figure>

{% endstep %}

{% step %}

### Cevap anını bağlayın

`useAnswerFlow` doğru sırayı bilir: yeniden dinle, ipucu, cevap. Siz yalnızca doğru şıkkı söylersiniz. `questionId` değişince akış baştan başlar.

{% code title="QuestionScreen.tsx" %}
```tsx
import { AnswerGroup, LessonProgress, QuestionHeader, SafeAreaScreen, useAnswerFlow } from '@tofygo/react';
import { options, questions } from './questions';

export default function QuestionScreen() {
  const question = questions[0]!;
  const flow = useAnswerFlow({ questionId: question.id, answer: question.answer });

  return (
    <SafeAreaScreen scroll>
      <LessonProgress value={flow.isFinished ? 1 : 0} total={questions.length} />
      <QuestionHeader>{question.title}</QuestionHeader>
      <AnswerGroup label={question.title} options={options} flow={flow} />
    </SafeAreaScreen>
  );
}
```
{% endcode %}

<figure><picture><source srcset="../.gitbook/assets/temel/baslangic/ilk-ekran-cevap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/baslangic/ilk-ekran-cevap.png" alt="A dog yeşil ve işaretli, ilerleme çubuğunun yarısı dolu"></picture><figcaption><p>Şimdi böyle: doğru şık kendini belli etti, ilerleme saydı.</p></figcaption></figure>

{% endstep %}

{% step %}

### Sıradaki soruya geçin

`FeedbackBar` ekranın altında durur. `flow.isFinished` doğruysa soru bitmiştir, sıradaki gelir. Değilse `flow.proceed` çocuğu soruya döndürür.

{% code title="QuestionScreen.tsx" %}
```tsx
import { useState } from 'react';
import { AnswerGroup, FeedbackBar, LessonProgress, QuestionHeader, SafeAreaScreen, useAnswerFlow } from '@tofygo/react';
import { options, questions } from './questions';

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

<figure><picture><source srcset="../.gitbook/assets/temel/baslangic/ilk-ekran-cubuk-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/baslangic/ilk-ekran-cubuk.png" alt="Şıkların altında cevap çubuğu: Tofy, Yes! That’s the one. ve Next butonu"></picture><figcaption><p>Şimdi böyle: cevap çubuğu alttan geldi.</p></figcaption></figure>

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

## Sesi ve sahneyi ekleyin

Çocuk şimdi duyduğunu anlar. `SceneCard` şehri ve konuşanı gösterir, dinle butonu onun köşesindedir. Kart cevabı göstermez.

{% code title="questions.ts" %}
```tsx
export const options = [
  { value: 'cat', label: 'A cat' },
  { value: 'dog', label: 'A dog' },
  { value: 'bird', label: 'A bird' },
];
// max.mp3: "This is Max. He is my dog. He loves bread."
export const questions = [
  { id: 'q1', title: 'Who is Max?', answer: 'dog', hint: 'He says woof.', audio: '/max.mp3' },
  { id: 'q2', title: 'Who is Lulu?', answer: 'bird', hint: 'She has two wings.', audio: '/lulu.mp3' },
];
```
{% endcode %}

`useAudio` konuşmayı çalar. Çubuktaki “Listen” aynı sesi baştan başlatır. `hasAudio` satırı bu yüzden kalkar.

{% code title="QuestionScreen.tsx" %}
```tsx
import { useState } from 'react';
import { AnswerGroup, FeedbackBar, LessonProgress, QuestionHeader, SafeAreaScreen, SceneCard, useAnswerFlow, useAudio } from '@tofygo/react';
import { options, questions } from './questions';

export default function QuestionScreen() {
  const [index, setIndex] = useState(0);
  const question = questions[index]!;
  const flow = useAnswerFlow({ questionId: question.id, answer: question.answer });
  const talk = useAudio(question.audio);

  // İlk "henüz değil"den sonra konuşma baştan çalar, sonra çocuk yeniden dener.
  const next = () => {
    if (flow.isFinished) return setIndex((index + 1) % questions.length);
    if (flow.feedback === 'not-yet') talk.replay();
    flow.proceed();
  };

  return (
    <SafeAreaScreen
      scroll
      footer={
        <FeedbackBar
          kind={flow.feedback}
          playKey={flow.attempts}
          message={flow.feedback === 'hint' ? question.hint : undefined}
          onAction={next}
        />
      }
    >
      <LessonProgress value={index + (flow.isFinished ? 1 : 0)} total={questions.length} />
      <SceneCard city="istanbul" speaker="woman-with-bread" audio={talk} />
      <QuestionHeader>{question.title}</QuestionHeader>
      <AnswerGroup label={question.title} options={options} flow={flow} />
    </SafeAreaScreen>
  );
}
```
{% endcode %}

<figure><picture><source srcset="../.gitbook/assets/temel/baslangic/ilk-ekran-sahne-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/baslangic/ilk-ekran-sahne.png" alt="İstanbul sahnesinde elinde ekmekle konuşan kadın, köşede dinle butonu, altında Who is Max? sorusu"></picture><figcaption><p>Şimdi böyle: sahne, konuşan kadın ve dinle butonu geldi.</p></figcaption></figure>

- Ses dosyaları sizindir. Web’de sitenin herkese açık klasöründe durur.
- React Native’de `audio: require('./max.mp3')` yazın ve çalıcıyı bağlayın: [Ses, video ve mikrofon](ses-ve-video.md).
- Çıkış butonu ve bitiş anıyla tam ekran [Soru ekranı](../ekranlar/soru.md) sayfasında, bütün kancalar [Kancalar](kancalar.md) sayfasında.

## Cevap anında ne olur

<figure><img src="../.gitbook/assets/sema/metin/basamak.svg" alt="Yanlış cevaptan sonra sıra: yeniden dinle, ipucu, cevap"></figure>

- İlk yanlışta doğru şık açılmaz.
- Yanlış cevap sarıdır, dönen ok ve cümleyle anlatılır. Kırmızı yoktur.
- Tofy yalnızca cevaptan sonra, çubuğun üstünde görünür.

## Sırada ne var

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Soru ekranı</strong></td><td>Sesli soru, ipucu ve bitiş anıyla tam ekran.</td><td><a href="../ekranlar/soru.md">../ekranlar/soru.md</a></td><td><a href="../.gitbook/assets/kapak/ekranlar-soru--default-dar.png">kapak/ekranlar-soru--default-dar.webp</a></td></tr><tr><td><strong>AnswerGroup</strong></td><td>Şıkların bütün hâlleri ve kuralları.</td><td><a href="../bilesenler/answer-group.md">../bilesenler/answer-group.md</a></td><td><a href="../.gitbook/assets/kapak/answer-group--list-dar.png">kapak/answer-group--list-dar.webp</a></td></tr><tr><td><strong>FeedbackBar</strong></td><td>Cevap çubuğunun sözleri ve hareketi.</td><td><a href="../bilesenler/feedback-bar.md">../bilesenler/feedback-bar.md</a></td><td><a href="../.gitbook/assets/kapak/feedback-bar--correct-dar.png">kapak/feedback-bar--correct-dar.webp</a></td></tr></tbody></table>
