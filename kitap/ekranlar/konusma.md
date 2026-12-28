---
description: "Konuşma görevi. Duyulmayan söz yanlış değildir: örnek yeniden çalar, sonra kelime parçalanır, sonra başka bir yol önerilir."
icon: microphone
tone: play
keywords:
  - "Konuşma"
  - "örnek ekran"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Konuşma

[Bu ekranı Storybook'ta](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/ekranlar-konusma--belge) telefon, tablet ve masaüstü boyunda deneyin.

## Canlı ekran

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=ekranlar-konusma--default&viewMode=story&example=1&device=phone" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=ekranlar-konusma--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir. Ekrandaki veri örnektir.

## Bu ekranın kuralları

- Duyulmayan söz yanlış sayılmaz.
- Yardım basamak basamak artar: örnek, yavaş örnek, başka bir yol.
- Mikrofon izni ekran açılınca değil, ilk dokunuşta istenir.

## Kullandığı bileşenler

Ekran 9 hazır bileşenden kurulur. Kendi rengi ve ölçüsü yoktur.

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>FeedbackBar</strong></td><td>Cevaptan sonra alttan gelen çubuk: sonucu söyler ve sıradaki işi gösterir.</td><td><a href="../bilesenler/feedback-bar.md">../bilesenler/feedback-bar.md</a></td><td></td></tr><tr><td><strong>Grid</strong></td><td>Eşit genişlikte parçaları kaba göre bir ya da birkaç sütuna dizen düzen.</td><td><a href="../bilesenler/grid.md">../bilesenler/grid.md</a></td><td></td></tr><tr><td><strong>LessonProgress</strong></td><td>Dersin kaçıncı sorusunda olunduğunu çubuk ve sayıyla gösterir.</td><td><a href="../bilesenler/lesson-progress.md">../bilesenler/lesson-progress.md</a></td><td></td></tr><tr><td><strong>QuestionHeader</strong></td><td>Soru cümlesi ve onu okuyan dinle butonu.</td><td><a href="../bilesenler/question-header.md">../bilesenler/question-header.md</a></td><td></td></tr><tr><td><strong>SafeAreaScreen</strong></td><td>Ekranın dış kabı: zemin rengi, güvenli alan payı, kenar boşluğu ve altta duran parça.</td><td><a href="../bilesenler/safe-area-screen.md">../bilesenler/safe-area-screen.md</a></td><td></td></tr><tr><td><strong>ScreenTransition</strong></td><td>Yeni ekranı pasaport sayfası gibi yana kaydırarak getirir, eskisini gönderir.</td><td><a href="../bilesenler/screen-transition.md">../bilesenler/screen-transition.md</a></td><td></td></tr><tr><td><strong>SpeakButton</strong></td><td>Çocuğun konuşmasını dinleyen büyük mikrofon butonu.</td><td><a href="../bilesenler/speak-button.md">../bilesenler/speak-button.md</a></td><td></td></tr><tr><td><strong>Stack</strong></td><td>Parçaları alt alta ya da yan yana, hep aynı boşluklarla dizer.</td><td><a href="../bilesenler/stack.md">../bilesenler/stack.md</a></td><td></td></tr><tr><td><strong>WordCard</strong></td><td>Bir kelimenin her oyunda aynı duran kartı: çizim üstte ve büyük, kelime altında.</td><td><a href="../bilesenler/word-card.md">../bilesenler/word-card.md</a></td><td></td></tr></tbody></table>

## Kod

Kopyalayın, verileri kendi verinizle değiştirin.

{% tabs %}

{% tab title="React" %}

{% code title="Speaking.tsx" %}
```tsx
import { useState } from 'react';
import { FeedbackBar, Grid, LessonProgress, QuestionHeader, SafeAreaScreen, ScreenTransition, SpeakButton, Stack, useAtLeast, useAudio, useSpeech, useSpokenPart, WordCard, type AudioSource, type CreateSpeech, type WordName } from '@tofygo/react';

export interface SpeakingWord {
  id: string;
  text: string;
  picture: WordName;
  /** Web'de adres, telefonda `require('./umbrella.mp3')`. */
  audio: AudioSource;
  /** Kelime ikinci kez duyulmayınca kartta bu parçalara ayrılır. */
  parts: string[];
  /** Her parçanın kayıttaki süresi, saniye. Verilmezse kayıt harf sayısına bölünür. */
  partSeconds?: number[];
}

export interface SpeakingProps {
  words: SpeakingWord[];
  /** Uygulamanın dinleyicisi. İzin ancak çocuk mikrofona basınca istenir. */
  createSpeech: CreateSpeech;
  onDone: () => void;
  onClose: () => void;
}

/** Konuşma görevi. Duyulmayan söz yanlış değildir: örnek yeniden çalar, sonra kelime parçalanır, sonra başka bir yol önerilir. */
export function Speaking({ words, createSpeech, onDone, onClose }: SpeakingProps) {
  const [index, setIndex] = useState(0);
  const word = words[index]!;
  // Kelime üstte, mikrofon başparmağın yanında durur. Geniş ekranda ve yatay telefonda yan yanadırlar: aralarında karakter dinler.
  const tall = useAtLeast('md', 'height');
  const roomy = useAtLeast('md');
  const wide = useAtLeast('lg');
  const centered = roomy && tall;
  const beside = roomy && (wide || !tall);
  const landscape = beside && !tall;
  const stacked = centered && !beside;
  // Kısa telefonda çizim ve aralar küçülür: mikrofon ve yardımın yeri kaydırmadan ekrandadır.
  const high = useAtLeast('lg', 'height');
  const gap = centered && beside ? 'lg' : high ? 'md' : 'sm';
  const sample = useAudio(word.audio);
  const speech = useSpeech({ createSpeech, resetKey: word.id });
  const heard = speech.phase === 'heard';
  // İkinci kez duyulmayınca kelime kartta parçalarına ayrılır. Yavaş ses hangisindeyse o parlar.
  const parts = speech.misses >= 2 ? word.parts : undefined;
  const spokenPart = useSpokenPart(sample, parts, word.partSeconds);

  const next = () => (index === words.length - 1 ? onDone() : setIndex(index + 1));

  const header = (
    <QuestionHeader audio={sample} position={`Word ${index + 1} of ${words.length}`}>
      Listen, then say it.
    </QuestionHeader>
  );

  return (
    <SafeAreaScreen
      width={beside ? 'wide' : 'default'}
      scroll
      footer={<FeedbackBar kind={heard ? 'correct' : null} title={`That’s “${word.text}”!`} onAction={next} keepSpace={centered} />}
    >
      <LessonProgress value={index + (heard ? 1 : 0)} total={words.length} onClose={onClose} />
      <ScreenTransition screenKey={word.id}>
        <Stack grow justify={centered ? 'center' : 'start'} gap={gap}>
          {!landscape && <Stack align={centered ? 'center' : 'stretch'}>{header}</Stack>}
          <Grid maxColumns={beside ? 2 : 1} itemWidth={tall ? 'lg' : 'sm'} gap={centered ? '2xl' : landscape ? 'md' : gap}>
            <Stack align={landscape ? 'start' : beside ? 'end' : 'center'}>
              {/* Yatay telefonda mikrofonun üstü boş kalsın: başlık kartın sütunundadır. */}
              {landscape && header}
              <WordCard size={centered || high ? 'lg' : 'md'} text={word.text} word={word.picture} parts={parts} spokenPart={spokenPart} />
            </Stack>
            {/* Yan yanayken sözün alt kenarı kartınkiyle bir hizadadır. Tablette kartın altında, boş bir satır karakterin başına yer açar. */}
            <Stack align="center" justify="end" gap="lg">
              {stacked && <Stack>{null}</Stack>}
              <SpeakButton
                text={word.text}
                phase={speech.phase}
                misses={speech.misses}
                level={speech.level}
                size={tall ? 'xl' : 'lg'}
                onSample={sample.replay}
                onStart={speech.start}
                onStop={speech.stop}
                onSkip={next}
              />
            </Stack>
          </Grid>
        </Stack>
      </ScreenTransition>
    </SafeAreaScreen>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Speaking.tsx" %}
```tsx
import { useState } from 'react';
import { FeedbackBar, Grid, LessonProgress, QuestionHeader, SafeAreaScreen, ScreenTransition, SpeakButton, Stack, useAtLeast, useAudio, useSpeech, useSpokenPart, WordCard, type AudioSource, type CreateSpeech, type WordName } from '@tofygo/react-native';

export interface SpeakingWord {
  id: string;
  text: string;
  picture: WordName;
  /** Web'de adres, telefonda `require('./umbrella.mp3')`. */
  audio: AudioSource;
  /** Kelime ikinci kez duyulmayınca kartta bu parçalara ayrılır. */
  parts: string[];
  /** Her parçanın kayıttaki süresi, saniye. Verilmezse kayıt harf sayısına bölünür. */
  partSeconds?: number[];
}

export interface SpeakingProps {
  words: SpeakingWord[];
  /** Uygulamanın dinleyicisi. İzin ancak çocuk mikrofona basınca istenir. */
  createSpeech: CreateSpeech;
  onDone: () => void;
  onClose: () => void;
}

/** Konuşma görevi. Duyulmayan söz yanlış değildir: örnek yeniden çalar, sonra kelime parçalanır, sonra başka bir yol önerilir. */
export function Speaking({ words, createSpeech, onDone, onClose }: SpeakingProps) {
  const [index, setIndex] = useState(0);
  const word = words[index]!;
  // Kelime üstte, mikrofon başparmağın yanında durur. Geniş ekranda ve yatay telefonda yan yanadırlar: aralarında karakter dinler.
  const tall = useAtLeast('md', 'height');
  const roomy = useAtLeast('md');
  const wide = useAtLeast('lg');
  const centered = roomy && tall;
  const beside = roomy && (wide || !tall);
  const landscape = beside && !tall;
  const stacked = centered && !beside;
  // Kısa telefonda çizim ve aralar küçülür: mikrofon ve yardımın yeri kaydırmadan ekrandadır.
  const high = useAtLeast('lg', 'height');
  const gap = centered && beside ? 'lg' : high ? 'md' : 'sm';
  const sample = useAudio(word.audio);
  const speech = useSpeech({ createSpeech, resetKey: word.id });
  const heard = speech.phase === 'heard';
  // İkinci kez duyulmayınca kelime kartta parçalarına ayrılır. Yavaş ses hangisindeyse o parlar.
  const parts = speech.misses >= 2 ? word.parts : undefined;
  const spokenPart = useSpokenPart(sample, parts, word.partSeconds);

  const next = () => (index === words.length - 1 ? onDone() : setIndex(index + 1));

  const header = (
    <QuestionHeader audio={sample} position={`Word ${index + 1} of ${words.length}`}>
      Listen, then say it.
    </QuestionHeader>
  );

  return (
    <SafeAreaScreen
      width={beside ? 'wide' : 'default'}
      scroll
      footer={<FeedbackBar kind={heard ? 'correct' : null} title={`That’s “${word.text}”!`} onAction={next} keepSpace={centered} />}
    >
      <LessonProgress value={index + (heard ? 1 : 0)} total={words.length} onClose={onClose} />
      <ScreenTransition screenKey={word.id}>
        <Stack grow justify={centered ? 'center' : 'start'} gap={gap}>
          {!landscape && <Stack align={centered ? 'center' : 'stretch'}>{header}</Stack>}
          <Grid maxColumns={beside ? 2 : 1} itemWidth={tall ? 'lg' : 'sm'} gap={centered ? '2xl' : landscape ? 'md' : gap}>
            <Stack align={landscape ? 'start' : beside ? 'end' : 'center'}>
              {/* Yatay telefonda mikrofonun üstü boş kalsın: başlık kartın sütunundadır. */}
              {landscape && header}
              <WordCard size={centered || high ? 'lg' : 'md'} text={word.text} word={word.picture} parts={parts} spokenPart={spokenPart} />
            </Stack>
            {/* Yan yanayken sözün alt kenarı kartınkiyle bir hizadadır. Tablette kartın altında, boş bir satır karakterin başına yer açar. */}
            <Stack align="center" justify="end" gap="lg">
              {stacked && <Stack>{null}</Stack>}
              <SpeakButton
                text={word.text}
                phase={speech.phase}
                misses={speech.misses}
                level={speech.level}
                size={tall ? 'xl' : 'lg'}
                onSample={sample.replay}
                onStart={speech.start}
                onStop={speech.stop}
                onSkip={next}
              />
            </Stack>
          </Grid>
        </Stack>
      </ScreenTransition>
    </SafeAreaScreen>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}
