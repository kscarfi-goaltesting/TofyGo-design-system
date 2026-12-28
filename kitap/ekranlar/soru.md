---
description: "Dinleme görevi. Yanlışta önce yeniden dinlenir, sonra ipucu gelir, en son cevap gösterilir."
icon: circle-question
tone: brand
keywords:
  - "Soru"
  - "örnek ekran"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Soru

[Bu ekranı Storybook'ta](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/ekranlar-soru--belge) telefon, tablet ve masaüstü boyunda deneyin.

## Canlı ekran

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=ekranlar-soru--default&viewMode=story&example=1&device=phone" %}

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

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>AnswerGroup</strong></td><td>Bir sorunun şıklarını, denemelerini ve sırasını yönetir: yeniden dinle, ipucu, cevap.</td><td><a href="../bilesenler/answer-group.md">../bilesenler/answer-group.md</a></td><td></td></tr><tr><td><strong>Celebration</strong></td><td>Görev ya da şehir bitince bir kez oynayan tam ekran an.</td><td><a href="../bilesenler/celebration.md">../bilesenler/celebration.md</a></td><td></td></tr><tr><td><strong>FeedbackBar</strong></td><td>Cevaptan sonra alttan gelen çubuk: sonucu söyler ve sıradaki işi gösterir.</td><td><a href="../bilesenler/feedback-bar.md">../bilesenler/feedback-bar.md</a></td><td></td></tr><tr><td><strong>Grid</strong></td><td>Eşit genişlikte parçaları kaba göre bir ya da birkaç sütuna dizen düzen.</td><td><a href="../bilesenler/grid.md">../bilesenler/grid.md</a></td><td></td></tr><tr><td><strong>HintButton</strong></td><td>İkinci denemeden sonra çocuğa bakılacak yeri söyleyen, bedelsiz ipucu.</td><td><a href="../bilesenler/hint-button.md">../bilesenler/hint-button.md</a></td><td></td></tr><tr><td><strong>LessonProgress</strong></td><td>Dersin kaçıncı sorusunda olunduğunu çubuk ve sayıyla gösterir.</td><td><a href="../bilesenler/lesson-progress.md">../bilesenler/lesson-progress.md</a></td><td></td></tr><tr><td><strong>QuestionHeader</strong></td><td>Soru cümlesi ve onu okuyan dinle butonu.</td><td><a href="../bilesenler/question-header.md">../bilesenler/question-header.md</a></td><td></td></tr><tr><td><strong>SafeAreaScreen</strong></td><td>Ekranın dış kabı: zemin rengi, güvenli alan payı, kenar boşluğu ve altta duran parça.</td><td><a href="../bilesenler/safe-area-screen.md">../bilesenler/safe-area-screen.md</a></td><td></td></tr><tr><td><strong>ScreenTransition</strong></td><td>Yeni ekranı pasaport sayfası gibi yana kaydırarak getirir, eskisini gönderir.</td><td><a href="../bilesenler/screen-transition.md">../bilesenler/screen-transition.md</a></td><td></td></tr><tr><td><strong>Stack</strong></td><td>Parçaları alt alta ya da yan yana, hep aynı boşluklarla dizer.</td><td><a href="../bilesenler/stack.md">../bilesenler/stack.md</a></td><td></td></tr></tbody></table>

## Kod

Kopyalayın, verileri kendi verinizle değiştirin.

{% tabs %}

{% tab title="React" %}

{% code title="Question.tsx" %}
```tsx
import { useState } from 'react';
import { AnswerGroup, Celebration, FeedbackBar, Grid, HintButton, LessonProgress, QuestionHeader, SafeAreaScreen, ScreenTransition, Stack, useAnswerFlow, useAtLeast, useAudio, type AudioSource, type CityName } from '@tofygo/react';

export interface TalkQuestion {
  id: string;
  title: string;
  /** Web'de adres, telefonda `require('./talk.mp3')`. */
  audio: AudioSource;
  options: { value: string; label: string }[];
  answer: string;
  /** Nereye bakılacağını söyler, cevabı söylemez. */
  hint: string;
}

export interface QuestionProps {
  questions: TalkQuestion[];
  /** Dersin geçtiği şehir. Dev izin parmaklarından görünür. */
  city: CityName;
  onClose: () => void;
}

/** Dinleme görevi. Yanlışta önce yeniden dinlenir, sonra ipucu gelir, en son cevap gösterilir. */
export function Question({ questions, city, onClose }: QuestionProps) {
  const [index, setIndex] = useState(0);
  const [firstTries, setFirstTries] = useState(0);
  // Yer varken şıklar büyür ve dev izin parmakları pencere olur. Yatay telefonda iz düz kalır.
  const tall = useAtLeast('md', 'height');
  // Tablette soru ile şıklar ekranın ortasında durur. Daha geniş ekranda soru solda, şıklar sağdadır.
  const centered = useAtLeast('md') && tall;
  const wide = useAtLeast('lg') && tall;
  const question = questions[Math.min(index, questions.length - 1)]!;
  const talk = useAudio(question.audio);
  const flow = useAnswerFlow({
    questionId: question.id,
    answer: question.answer,
    onResult: (attempts, correct) => correct && attempts === 1 && setFirstTries(firstTries + 1),
  });

  // İpucu ikinci denemeden sonra gelir, çocuk denerken durur. Çubuk açılınca gider: ekranda tek Tofy kalır.
  const hinting = flow.isHintReady && !flow.feedback;

  if (index === questions.length) {
    const stars = (1 + Math.floor((3 * firstTries) / questions.length)) as 1 | 2 | 3 | 4;
    return <Celebration kind="task" title="Task done!" stars={stars} ink={2} actionLabel="Go on" onAction={onClose} />;
  }

  const next = () => {
    if (flow.isFinished) return setIndex(index + 1);
    // "Listen" sesi baştan çalar. "Show a hint" ise çubuğu kapatır, yerine ipucu gelir.
    if (flow.feedback === 'not-yet') talk.replay();
    flow.proceed();
  };

  const header = (
    <QuestionHeader audio={talk} position={{ value: index + 1, total: questions.length }}>
      {question.title}
    </QuestionHeader>
  );
  const answers = <AnswerGroup label={question.title} options={question.options} flow={flow} size={tall ? 'xl' : 'lg'} />;
  const hint = hinting && <HintButton hint={question.hint} defaultOpen />;

  return (
    <SafeAreaScreen
      emblem={wide ? 'bottom-left' : 'bottom-right'}
      city={tall && !hinting ? city : undefined}
      width={wide ? 'wide' : 'default'}
      scroll
      footer={<FeedbackBar kind={flow.feedback} playKey={flow.attempts} onAction={next} keepSpace={centered} />}
    >
      <LessonProgress value={index + (flow.isFinished ? 1 : 0)} total={questions.length} onClose={onClose} />
      <ScreenTransition screenKey={question.id}>
        <Stack gap="md" grow justify={centered ? 'center' : 'start'}>
          {wide ? (
            <Grid maxColumns={2} itemWidth="lg" gap="xl">
              <Stack gap="md">
                {header}
                {hint}
              </Stack>
              {/* Kendi boyunda ve ortada durur: solda ipucu açılınca şıklar ne uzar ne yer değiştirir. */}
              <Stack justify="center">{answers}</Stack>
            </Grid>
          ) : (
            <>
              {header}
              {answers}
              {hint}
            </>
          )}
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
import { AnswerGroup, Celebration, FeedbackBar, Grid, HintButton, LessonProgress, QuestionHeader, SafeAreaScreen, ScreenTransition, Stack, useAnswerFlow, useAtLeast, useAudio, type AudioSource, type CityName } from '@tofygo/react-native';

export interface TalkQuestion {
  id: string;
  title: string;
  /** Web'de adres, telefonda `require('./talk.mp3')`. */
  audio: AudioSource;
  options: { value: string; label: string }[];
  answer: string;
  /** Nereye bakılacağını söyler, cevabı söylemez. */
  hint: string;
}

export interface QuestionProps {
  questions: TalkQuestion[];
  /** Dersin geçtiği şehir. Dev izin parmaklarından görünür. */
  city: CityName;
  onClose: () => void;
}

/** Dinleme görevi. Yanlışta önce yeniden dinlenir, sonra ipucu gelir, en son cevap gösterilir. */
export function Question({ questions, city, onClose }: QuestionProps) {
  const [index, setIndex] = useState(0);
  const [firstTries, setFirstTries] = useState(0);
  // Yer varken şıklar büyür ve dev izin parmakları pencere olur. Yatay telefonda iz düz kalır.
  const tall = useAtLeast('md', 'height');
  // Tablette soru ile şıklar ekranın ortasında durur. Daha geniş ekranda soru solda, şıklar sağdadır.
  const centered = useAtLeast('md') && tall;
  const wide = useAtLeast('lg') && tall;
  const question = questions[Math.min(index, questions.length - 1)]!;
  const talk = useAudio(question.audio);
  const flow = useAnswerFlow({
    questionId: question.id,
    answer: question.answer,
    onResult: (attempts, correct) => correct && attempts === 1 && setFirstTries(firstTries + 1),
  });

  // İpucu ikinci denemeden sonra gelir, çocuk denerken durur. Çubuk açılınca gider: ekranda tek Tofy kalır.
  const hinting = flow.isHintReady && !flow.feedback;

  if (index === questions.length) {
    const stars = (1 + Math.floor((3 * firstTries) / questions.length)) as 1 | 2 | 3 | 4;
    return <Celebration kind="task" title="Task done!" stars={stars} ink={2} actionLabel="Go on" onAction={onClose} />;
  }

  const next = () => {
    if (flow.isFinished) return setIndex(index + 1);
    // "Listen" sesi baştan çalar. "Show a hint" ise çubuğu kapatır, yerine ipucu gelir.
    if (flow.feedback === 'not-yet') talk.replay();
    flow.proceed();
  };

  const header = (
    <QuestionHeader audio={talk} position={{ value: index + 1, total: questions.length }}>
      {question.title}
    </QuestionHeader>
  );
  const answers = <AnswerGroup label={question.title} options={question.options} flow={flow} size={tall ? 'xl' : 'lg'} />;
  const hint = hinting && <HintButton hint={question.hint} defaultOpen />;

  return (
    <SafeAreaScreen
      emblem={wide ? 'bottom-left' : 'bottom-right'}
      city={tall && !hinting ? city : undefined}
      width={wide ? 'wide' : 'default'}
      scroll
      footer={<FeedbackBar kind={flow.feedback} playKey={flow.attempts} onAction={next} keepSpace={centered} />}
    >
      <LessonProgress value={index + (flow.isFinished ? 1 : 0)} total={questions.length} onClose={onClose} />
      <ScreenTransition screenKey={question.id}>
        <Stack gap="md" grow justify={centered ? 'center' : 'start'}>
          {wide ? (
            <Grid maxColumns={2} itemWidth="lg" gap="xl">
              <Stack gap="md">
                {header}
                {hint}
              </Stack>
              {/* Kendi boyunda ve ortada durur: solda ipucu açılınca şıklar ne uzar ne yer değiştirir. */}
              <Stack justify="center">{answers}</Stack>
            </Grid>
          ) : (
            <>
              {header}
              {answers}
              {hint}
            </>
          )}
        </Stack>
      </ScreenTransition>
    </SafeAreaScreen>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}
