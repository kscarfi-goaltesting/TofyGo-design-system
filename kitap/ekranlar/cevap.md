---
description: "Cevap anı. Sıra değişmez: önce renk, sonra işaret ve cümle, en son Tofy. Sahne de şıklar da yerinden oynamaz."
icon: check
tone: success
keywords:
  - "Doğru ve henüz değil"
  - "örnek ekran"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Doğru ve henüz değil

[Bu ekranı Storybook'ta](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/ekranlar-cevap--belge) telefon, tablet ve masaüstü boyunda deneyin.

## Canlı ekran

### İlk hâli

Cevap bekleniyor: Tofy bu sırada ekranda değildir.

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=ekranlar-cevap--default&viewMode=story&example=1&device=phone" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=ekranlar-cevap--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

### Doğru cevap

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=ekranlar-cevap--correct&viewMode=story&example=1&device=phone" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=ekranlar-cevap--correct&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

### Henüz değil

Doğru şık açılmaz, basılan şık açık kalır; önce yeniden dinlenir.

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=ekranlar-cevap--not-yet&viewMode=story&example=1&device=phone" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=ekranlar-cevap--not-yet&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir. Ekrandaki veri örnektir.

## Bu ekranın kuralları

- Sonuç renk, işaret ve cümleyle birlikte anlatılır.
- Şıklar yerinden oynamaz.
- Dokunuş hareketi sonuna götürür; çocuk beklemez.

## Kullandığı bileşenler

Ekran 7 hazır bileşenden kurulur. Kendi rengi ve ölçüsü yoktur.

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>AnswerGroup</strong></td><td>Bir sorunun şıklarını, denemelerini ve sırasını yönetir: yeniden dinle, ipucu, cevap.</td><td><a href="../bilesenler/answer-group.md">../bilesenler/answer-group.md</a></td><td></td></tr><tr><td><strong>FeedbackBar</strong></td><td>Cevaptan sonra alttan gelen çubuk: sonucu söyler ve sıradaki işi gösterir.</td><td><a href="../bilesenler/feedback-bar.md">../bilesenler/feedback-bar.md</a></td><td></td></tr><tr><td><strong>LessonProgress</strong></td><td>Dersin kaçıncı sorusunda olunduğunu çubuk ve sayıyla gösterir.</td><td><a href="../bilesenler/lesson-progress.md">../bilesenler/lesson-progress.md</a></td><td></td></tr><tr><td><strong>QuestionHeader</strong></td><td>Soru cümlesi ve onu okuyan dinle butonu.</td><td><a href="../bilesenler/question-header.md">../bilesenler/question-header.md</a></td><td></td></tr><tr><td><strong>SafeAreaScreen</strong></td><td>Ekranın dış kabı: zemin rengi, güvenli alan payı, kenar boşluğu ve altta duran parça.</td><td><a href="../bilesenler/safe-area-screen.md">../bilesenler/safe-area-screen.md</a></td><td></td></tr><tr><td><strong>SceneCard</strong></td><td>Konuşmanın geçtiği yer: şehrin sahnesi, konuşan komşu ve dinle butonu.</td><td><a href="../bilesenler/scene-card.md">../bilesenler/scene-card.md</a></td><td></td></tr><tr><td><strong>Stack</strong></td><td>Parçaları alt alta ya da yan yana, hep aynı boşluklarla dizer.</td><td><a href="../bilesenler/stack.md">../bilesenler/stack.md</a></td><td></td></tr></tbody></table>

## Kod

Kopyalayın, verileri kendi verinizle değiştirin.

{% tabs %}

{% tab title="React" %}

{% code title="Answer.tsx" %}
```tsx
import { useEffect, useEffectEvent } from 'react';
import { AnswerGroup, FeedbackBar, hasScene, LessonProgress, QuestionHeader, SafeAreaScreen, SceneCard, Stack, useAnswerFlow, useAtLeast, useAudio, type AudioSource, type CityName, type NeighbourName, type WordName } from '@tofygo/react';

export interface AnswerProps {
  title: string;
  audio: AudioSource;
  /** Sorunun geçtiği şehir. Marka o şehrin sahnesini çizmemişse ekran düz açılır. */
  city: CityName;
  /** Soruyu soran komşu. Elindeki ve başındaki, şıklardan biri olmasın. */
  speaker?: NeighbourName;
  options: { value: WordName; label: string }[];
  answer: WordName;
  /** Verilirse ekran bu şıkka basılmış olarak açılır. Belge iki anı böyle yan yana gösterir. */
  start?: WordName;
  /** Görevdeki yeri: `done` biten soru sayısıdır. */
  progress: { done: number; total: number };
  onNext: () => void;
  onClose: () => void;
}

/** Cevap anı. Sıra değişmez: önce renk, sonra işaret ve cümle, en son Tofy. Sahne de şıklar da yerinden oynamaz. */
export function Answer({ title, audio, city, speaker, options, answer, start, progress, onNext, onClose }: AnswerProps) {
  const talk = useAudio(audio);
  const flow = useAnswerFlow({ answer, hasHint: false });
  const tall = useAtLeast('md', 'height');
  const high = useAtLeast('lg', 'height');
  // Tablette her şey ekranın ortasında durur. Daha geniş ekranda sahne solda, soru ile şıkları sağdadır.
  const roomy = useAtLeast('md');
  const centered = roomy && tall;
  const wide = useAtLeast('lg') && tall;
  // Dört şıkla birlikte sığmadığı ekranda sahne çekilir, dinle butonu sorunun yanına geçer.
  const scene = hasScene(city) && tall && (high || wide);
  const beside = wide && scene;
  // Dikey telefonda sahne butonun boyuna iner, kalan yer çizimli şıklarındır.
  const phone = !roomy;
  const choose = useEffectEvent(() => start && flow.choose(start));
  useEffect(() => {
    choose();
  }, [start]);

  const next = () => {
    if (flow.isFinished) return onNext();
    talk.replay();
    flow.proceed();
  };

  return (
    <SafeAreaScreen width={beside || !tall ? 'wide' : 'default'} scroll footer={<FeedbackBar kind={flow.feedback} playKey={flow.attempts} onAction={next} keepSpace />}>
      <LessonProgress value={progress.done + (flow.isFinished ? 1 : 0)} total={progress.total} onClose={onClose} />
      <Stack grow justify={centered ? 'center' : 'start'}>
        <Stack direction={beside ? 'horizontal' : 'vertical'} gap={beside ? 'xl' : phone ? 'sm' : 'md'} grow={phone}>
          {scene && (
            <Stack grow={beside}>
              <SceneCard city={city} speaker={speaker} audio={talk} size={phone ? 'fill' : wide ? 'lg' : 'md'} />
            </Stack>
          )}
          {/* Yatay telefonda soru solda, şıklar sağdadır. */}
          <Stack direction={roomy && !tall ? 'horizontal' : 'vertical'} align={roomy && !tall ? 'start' : 'stretch'} gap={phone ? 'sm' : 'md'} grow={beside || phone}>
            <Stack grow={roomy && !tall}>
              <QuestionHeader audio={scene ? undefined : talk}>{title}</QuestionHeader>
            </Stack>
            <Stack grow={!centered}>
              <AnswerGroup label={title} layout="grid" size={phone ? 'fill' : tall ? 'xl' : 'lg'} options={options.map((option) => ({ ...option, word: option.value }))} flow={flow} />
            </Stack>
          </Stack>
        </Stack>
      </Stack>
    </SafeAreaScreen>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Answer.tsx" %}
```tsx
import { useEffect, useEffectEvent } from 'react';
import { AnswerGroup, FeedbackBar, hasScene, LessonProgress, QuestionHeader, SafeAreaScreen, SceneCard, Stack, useAnswerFlow, useAtLeast, useAudio, type AudioSource, type CityName, type NeighbourName, type WordName } from '@tofygo/react-native';

export interface AnswerProps {
  title: string;
  audio: AudioSource;
  /** Sorunun geçtiği şehir. Marka o şehrin sahnesini çizmemişse ekran düz açılır. */
  city: CityName;
  /** Soruyu soran komşu. Elindeki ve başındaki, şıklardan biri olmasın. */
  speaker?: NeighbourName;
  options: { value: WordName; label: string }[];
  answer: WordName;
  /** Verilirse ekran bu şıkka basılmış olarak açılır. Belge iki anı böyle yan yana gösterir. */
  start?: WordName;
  /** Görevdeki yeri: `done` biten soru sayısıdır. */
  progress: { done: number; total: number };
  onNext: () => void;
  onClose: () => void;
}

/** Cevap anı. Sıra değişmez: önce renk, sonra işaret ve cümle, en son Tofy. Sahne de şıklar da yerinden oynamaz. */
export function Answer({ title, audio, city, speaker, options, answer, start, progress, onNext, onClose }: AnswerProps) {
  const talk = useAudio(audio);
  const flow = useAnswerFlow({ answer, hasHint: false });
  const tall = useAtLeast('md', 'height');
  const high = useAtLeast('lg', 'height');
  // Tablette her şey ekranın ortasında durur. Daha geniş ekranda sahne solda, soru ile şıkları sağdadır.
  const roomy = useAtLeast('md');
  const centered = roomy && tall;
  const wide = useAtLeast('lg') && tall;
  // Dört şıkla birlikte sığmadığı ekranda sahne çekilir, dinle butonu sorunun yanına geçer.
  const scene = hasScene(city) && tall && (high || wide);
  const beside = wide && scene;
  // Dikey telefonda sahne butonun boyuna iner, kalan yer çizimli şıklarındır.
  const phone = !roomy;
  const choose = useEffectEvent(() => start && flow.choose(start));
  useEffect(() => {
    choose();
  }, [start]);

  const next = () => {
    if (flow.isFinished) return onNext();
    talk.replay();
    flow.proceed();
  };

  return (
    <SafeAreaScreen width={beside || !tall ? 'wide' : 'default'} scroll footer={<FeedbackBar kind={flow.feedback} playKey={flow.attempts} onAction={next} keepSpace />}>
      <LessonProgress value={progress.done + (flow.isFinished ? 1 : 0)} total={progress.total} onClose={onClose} />
      <Stack grow justify={centered ? 'center' : 'start'}>
        <Stack direction={beside ? 'horizontal' : 'vertical'} gap={beside ? 'xl' : phone ? 'sm' : 'md'} grow={phone}>
          {scene && (
            <Stack grow={beside}>
              <SceneCard city={city} speaker={speaker} audio={talk} size={phone ? 'fill' : wide ? 'lg' : 'md'} />
            </Stack>
          )}
          {/* Yatay telefonda soru solda, şıklar sağdadır. */}
          <Stack direction={roomy && !tall ? 'horizontal' : 'vertical'} align={roomy && !tall ? 'start' : 'stretch'} gap={phone ? 'sm' : 'md'} grow={beside || phone}>
            <Stack grow={roomy && !tall}>
              <QuestionHeader audio={scene ? undefined : talk}>{title}</QuestionHeader>
            </Stack>
            <Stack grow={!centered}>
              <AnswerGroup label={title} layout="grid" size={phone ? 'fill' : tall ? 'xl' : 'lg'} options={options.map((option) => ({ ...option, word: option.value }))} flow={flow} />
            </Stack>
          </Stack>
        </Stack>
      </Stack>
    </SafeAreaScreen>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}
