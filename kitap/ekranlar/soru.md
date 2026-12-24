---
description: "Dinleme görevi. Yanlışta önce yeniden dinlenir, sonra ipucu gelir, en son cevap gösterilir."
icon: circle-question
tone: passport
keywords:
  - "Soru"
  - "örnek ekran"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Soru

## Canlı ekran

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=ekranlar-soru--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=ekranlar-soru--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir. Ekrandaki veri örnektir.

## Bu ekranın kuralları

- Tofy, cevap verilmeden önce ekranda durmaz.
- İlk yanlışta doğru şık açılmaz.
- Çocuk çıkarken soru sorulmaz.

## Kullandığı bileşenler

Ekran 10 hazır bileşenden kurulur. Kendi rengi ve ölçüsü yoktur.

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>AnswerGroup</strong></td><td>Bir sorunun şıklarını, denemelerini ve sırasını yönetir: yeniden dinle, ipucu, cevap.</td><td><a href="../bilesenler/answer-group.md">../bilesenler/answer-group.md</a></td><td></td></tr><tr><td><strong>Celebration</strong></td><td>Görev ya da şehir bitince bir kez oynayan tam ekran an.</td><td><a href="../bilesenler/celebration.md">../bilesenler/celebration.md</a></td><td></td></tr><tr><td><strong>FeedbackBar</strong></td><td>Cevaptan sonra alttan gelen çubuk: sonucu söyler ve sıradaki işi gösterir.</td><td><a href="../bilesenler/feedback-bar.md">../bilesenler/feedback-bar.md</a></td><td></td></tr><tr><td><strong>HintButton</strong></td><td>İkinci denemeden sonra çocuğa bakılacak yeri söyleyen, bedelsiz ipucu.</td><td><a href="../bilesenler/hint-button.md">../bilesenler/hint-button.md</a></td><td></td></tr><tr><td><strong>IconButton</strong></td><td>Yalnızca ikonu görünen buton; adı ekran okuyucuya söylenir.</td><td><a href="../bilesenler/icon-button.md">../bilesenler/icon-button.md</a></td><td></td></tr><tr><td><strong>LessonProgress</strong></td><td>Dersin kaçıncı sorusunda olunduğunu çubuk ve sayıyla gösterir.</td><td><a href="../bilesenler/lesson-progress.md">../bilesenler/lesson-progress.md</a></td><td></td></tr><tr><td><strong>QuestionHeader</strong></td><td>Soru cümlesi ve onu okuyan dinle butonu.</td><td><a href="../bilesenler/question-header.md">../bilesenler/question-header.md</a></td><td></td></tr><tr><td><strong>SafeAreaScreen</strong></td><td>Ekranın dış kabı: zemin rengi, güvenli alan payı, kenar boşluğu ve altta duran parça.</td><td><a href="../bilesenler/safe-area-screen.md">../bilesenler/safe-area-screen.md</a></td><td></td></tr><tr><td><strong>ScreenTransition</strong></td><td>Yeni ekranı pasaport sayfası gibi yana kaydırarak getirir, eskisini gönderir.</td><td><a href="../bilesenler/screen-transition.md">../bilesenler/screen-transition.md</a></td><td></td></tr><tr><td><strong>Stack</strong></td><td>Parçaları alt alta ya da yan yana, hep aynı boşluklarla dizer.</td><td><a href="../bilesenler/stack.md">../bilesenler/stack.md</a></td><td></td></tr></tbody></table>

## Kod

Kopyalayın, verileri kendi verinizle değiştirin.

{% tabs %}

{% tab title="React" %}

{% code title="Question.tsx" %}
```tsx
import { useState } from 'react';
import { CloseIcon } from '@tofygo/icons';
import { AnswerGroup, Celebration, FeedbackBar, HintButton, IconButton, LessonProgress, QuestionHeader, SafeAreaScreen, ScreenTransition, Stack, useAnswerFlow, useAtLeast, useAudio } from '@tofygo/react';

export interface TalkQuestion {
  id: string;
  title: string;
  audio: string;
  options: { value: string; label: string }[];
  answer: string;
  /** Nereye bakılacağını söyler, cevabı söylemez. */
  hint: string;
}

export interface QuestionProps {
  questions: TalkQuestion[];
  onClose: () => void;
}

/** Dinleme görevi. Yanlışta önce yeniden dinlenir, sonra ipucu gelir, en son cevap gösterilir. */
export function Question({ questions, onClose }: QuestionProps) {
  const [index, setIndex] = useState(0);
  const [firstTries, setFirstTries] = useState(0);
  const [hintOpen, setHintOpen] = useState(false);
  const wide = useAtLeast('lg');
  const question = questions[Math.min(index, questions.length - 1)]!;
  const talk = useAudio(question.audio);
  const flow = useAnswerFlow({
    questionId: question.id,
    answer: question.answer,
    onResult: (attempts, correct) => correct && attempts === 1 && setFirstTries(firstTries + 1),
  });

  if (index === questions.length) {
    const stars = (1 + Math.floor((3 * firstTries) / questions.length)) as 1 | 2 | 3 | 4;
    return <Celebration kind="task" title="Task done!" stars={stars} ink={2} actionLabel="Go on" onAction={onClose} />;
  }

  const next = () => {
    // Çubuktaki Tofy giderken ipucundaki gelmez: ipucu istenince yeniden açılır.
    setHintOpen(false);
    if (flow.isFinished) return setIndex(index + 1);
    // "Henüz değil" ve ipucu soruya döner: önce ses yeniden çalar.
    flow.proceed();
    talk.play();
  };

  return (
    <SafeAreaScreen paw="bottom-right" scroll footer={<FeedbackBar kind={flow.feedback} playKey={flow.attempts} message={flow.feedback === 'hint' ? question.hint : undefined} onAction={next} />}>
      <Stack direction="horizontal" gap="sm">
        <IconButton icon={CloseIcon} label="Close" onPress={onClose} />
        <Stack grow>
          <LessonProgress value={index + (flow.isFinished ? 1 : 0)} total={questions.length} />
        </Stack>
      </Stack>
      <ScreenTransition screenKey={question.id}>
        <Stack gap="md" justify={wide ? 'center' : 'start'} grow>
          <QuestionHeader onListen={talk.toggle} playing={talk.playing} position={`Question ${index + 1} of ${questions.length}`}>
            {question.title}
          </QuestionHeader>
          <AnswerGroup label={question.title} options={question.options} flow={flow} size={wide ? 'xl' : 'lg'} />
          {/* Cevap gelince ipucu kapanır: ekranda tek Tofy kalır. */}
          <HintButton hint={question.hint} open={hintOpen && !flow.feedback} onOpenChange={setHintOpen} disabled={flow.isFinished} />
        </Stack>
      </ScreenTransition>
    </SafeAreaScreen>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Question.tsx" %}
```tsx
import { useState } from 'react';
import { CloseIcon } from '@tofygo/icons';
import { AnswerGroup, Celebration, FeedbackBar, HintButton, IconButton, LessonProgress, QuestionHeader, SafeAreaScreen, ScreenTransition, Stack, useAnswerFlow, useAtLeast, useAudio } from '@tofygo/react-native';

export interface TalkQuestion {
  id: string;
  title: string;
  audio: string;
  options: { value: string; label: string }[];
  answer: string;
  /** Nereye bakılacağını söyler, cevabı söylemez. */
  hint: string;
}

export interface QuestionProps {
  questions: TalkQuestion[];
  onClose: () => void;
}

/** Dinleme görevi. Yanlışta önce yeniden dinlenir, sonra ipucu gelir, en son cevap gösterilir. */
export function Question({ questions, onClose }: QuestionProps) {
  const [index, setIndex] = useState(0);
  const [firstTries, setFirstTries] = useState(0);
  const [hintOpen, setHintOpen] = useState(false);
  const wide = useAtLeast('lg');
  const question = questions[Math.min(index, questions.length - 1)]!;
  const talk = useAudio(question.audio);
  const flow = useAnswerFlow({
    questionId: question.id,
    answer: question.answer,
    onResult: (attempts, correct) => correct && attempts === 1 && setFirstTries(firstTries + 1),
  });

  if (index === questions.length) {
    const stars = (1 + Math.floor((3 * firstTries) / questions.length)) as 1 | 2 | 3 | 4;
    return <Celebration kind="task" title="Task done!" stars={stars} ink={2} actionLabel="Go on" onAction={onClose} />;
  }

  const next = () => {
    // Çubuktaki Tofy giderken ipucundaki gelmez: ipucu istenince yeniden açılır.
    setHintOpen(false);
    if (flow.isFinished) return setIndex(index + 1);
    // "Henüz değil" ve ipucu soruya döner: önce ses yeniden çalar.
    flow.proceed();
    talk.play();
  };

  return (
    <SafeAreaScreen paw="bottom-right" scroll footer={<FeedbackBar kind={flow.feedback} playKey={flow.attempts} message={flow.feedback === 'hint' ? question.hint : undefined} onAction={next} />}>
      <Stack direction="horizontal" gap="sm">
        <IconButton icon={CloseIcon} label="Close" onPress={onClose} />
        <Stack grow>
          <LessonProgress value={index + (flow.isFinished ? 1 : 0)} total={questions.length} />
        </Stack>
      </Stack>
      <ScreenTransition screenKey={question.id}>
        <Stack gap="md" justify={wide ? 'center' : 'start'} grow>
          <QuestionHeader onListen={talk.toggle} playing={talk.playing} position={`Question ${index + 1} of ${questions.length}`}>
            {question.title}
          </QuestionHeader>
          <AnswerGroup label={question.title} options={question.options} flow={flow} size={wide ? 'xl' : 'lg'} />
          {/* Cevap gelince ipucu kapanır: ekranda tek Tofy kalır. */}
          <HintButton hint={question.hint} open={hintOpen && !flow.feedback} onOpenChange={setHintOpen} disabled={flow.isFinished} />
        </Stack>
      </ScreenTransition>
    </SafeAreaScreen>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}
