---
description: "Ekranı yürüten işlevler: cevap akışı, ses, ekran genişliği, hazır sözler, oyunlar."
icon: gears
tone: welcome
keywords:
  - "hook"
  - "kanca"
  - "işlev"
  - "useAnswerFlow"
  - "useAtLeast"
  - "useAudio"
  - "useAudioPlayer"
  - "useCelebration"
  - "useDayDone"
  - "useDisclosure"
  - "useFileUpload"
  - "useForm"
  - "useFormError"
  - "useHiddenObjects"
  - "useJourney"
  - "useLoadingDelay"
  - "useMatchPairs"
  - "useMemoryGame"
  - "useMessages"
  - "useMoment"
  - "usePagination"
  - "useSkillProgress"
  - "useReducedMotion"
  - "useReorder"
  - "useScope"
  - "useSelection"
  - "useSoundSettings"
  - "useSpeaking"
  - "useSpeech"
  - "useSpell"
  - "useSpokenPart"
  - "useStepper"
  - "useStopwatch"
  - "useToast"
  - "useApp"
  - "useTokens"
---

# Kancalar

Bileşen görüneni çizer, kanca sırayı yürütür. Son iki satırdakiler dışında hepsi iki kütüphanede aynı adla durur.

<figure><img src="../.gitbook/assets/sema/metin/basamak.svg" alt="Yanlış cevaptan sonra sıra: yeniden dinle, ipucu, cevap"></figure>

## useAnswerFlow

Bir sorunun sırasını yürütür: yeniden dinle, ipucu, cevap. Siz doğru şıkkı söylersiniz.

```tsx
const flow = useAnswerFlow({
  questionId: question.id,
  answer: question.answer,
});

<AnswerGroup flow={flow} label={question.title} options={options} />
<FeedbackBar
  kind={flow.feedback}
  playKey={flow.attempts}
  onAction={next}
/>
```

| Verdiği | Ne söyler, ne yapar |
| --- | --- |
| `feedback` | Çubuğun hâli. Çubuk kapalıysa `null` |
| `isFinished` | Doğru bulundu ya da cevap gösterildi |
| `isHintReady` | İpucunun sırası geldi, soru sürüyor |
| `attempts` | Verilen cevap sayısı |
| `proceed()` | “Henüz değil”den ve ipucundan sonra soruya döner |
| `resolve(correct)` | Sonuç sunucudan geliyorsa siz bildirirsiniz |

{% hint style="info" %}
Doğru cevaptan sonra `proceed()` bir şey yapmaz. Sıradaki soruya siz geçersiniz: `questionId` değişir, akış baştan başlar.
{% endhint %}

Bileşenleri: [AnswerGroup](../bilesenler/answer-group.md), [FeedbackBar](../bilesenler/feedback-bar.md), [HintButton](../bilesenler/hint-button.md).

## useAudio

Sesi ekran çalar. Soru başlığı ile çubuktaki “Listen” aynı sesi paylaşır.

```tsx
const talk = useAudio(question.audio);

<QuestionHeader audio={talk}>{question.title}</QuestionHeader>
```

| Verdiği | Ne söyler, ne yapar |
| --- | --- |
| `play()` | Kaldığı yerden çalar |
| `replay()` | Baştan çalar |
| `pause()` | Durur, yerini unutmaz |
| `toggle()` | Çalıyorsa durur, duruyorsa çalar |
| `playing`, `loading`, `failed` | Çalıyor, geliyor, gelmedi |
| `position`, `duration`, `rate` | Kaçıncı saniyede, kaç saniye sürüyor, hangi hızda |

Telefonda çalıcıyı uygulama verir: [Ses, video ve mikrofon](ses-ve-video.md).

## useAtLeast

Ekran bu genişliğe ulaştı mı? Ekranın düzenini değiştirir, bileşenin içini değil.

```tsx
const wide = useAtLeast('lg');

<AnswerGroup size={wide ? 'xl' : 'lg'} label={question.title} options={options} />
```

Basamaklar [Boşluk ve boyut](../temeller/bosluk.md) sayfasında. İkinci değere `'height'` yazarsanız ekranın boyuna bakar.

## useMessages

Hazır sözü kendi butonunuzda da kullanın. Sağlayıcının dili değişince söz de değişir.

```tsx
const { close } = useMessages(commonTexts);

<IconButton icon={CloseIcon} label={close} onPress={onClose} />
```

Sözlerin tamamı [Hazır metinler](../metin/hazir-metinler.md) sayfasında.

## useMoment

Kendi parçanız da bir an ister. Anın sesini ve titreşimini marka verir, oynatıcı ikisini aynı anda başlatır.

```tsx
const moment = useMoment();

const find = () => {
  setFound(true);
  moment('object-found');
};
```

Hazır bileşenler anını kendisi ister, siz eklemezsiniz. Kelime çalarken ve çocuk konuşurken an sessiz geçer. Anların listesi [Ses](../temeller/ses.md) sayfasında.

## Öteki kancalar

| Kanca | Ne yapar | Nerede |
| --- | --- | --- |
| `useSpeech` | Konuşmayı yürütür. Dinlerken çalan kelime durur | [SpeakButton](../bilesenler/speak-button.md) |
| `useSpokenPart` | Yavaş okunan kelimenin hangi parçası duyuluyor, söyler | [WordCard](../bilesenler/word-card.md) |
| `useAudioPlayer` | Sesi yeri ve hızıyla yürütür | [AudioPlayer](../bilesenler/audio-player.md) |
| `useSpeaking` | Şu an kelime çalıyor mu, söyler | Kendi ses efektiniz |
| `useSoundSettings` | Efekt, müzik ve titreşim açık mı, söyler | [SoundSettings](../bilesenler/sound-settings.md) |
| `useForm` | Kendi formunuzun denetimini ve kaydını yürütür | [Form](../bilesenler/form.md) |
| `useFormError` | Kendi alanınızı forma adıyla bağlar | [Form](../bilesenler/form.md) |
| `useMemoryGame` | Hafıza oyununu yürütür | [MemoryTile](../bilesenler/memory-tile.md) |
| `useMatchPairs` | Eşleme oyununu yürütür | [MatchPair](../bilesenler/match-pair.md) |
| `useSpell` | Harf dizme oyununu yürütür | [SpellRow](../bilesenler/spell-row.md) |
| `useHiddenObjects` | Gizli nesne oyununu yürütür | [HiddenObject](../bilesenler/hidden-object.md) |
| `useStopwatch` | Geçen saniyeyi sayar. Çocuğa gösterilmez | Rapor |
| `useDayDone` | Oynanan süreyi sayar, görev arasında mola önerir | [DayDone](../bilesenler/day-done.md) |
| `useCelebration` | Kutlamayı yürütür, dokunuş son hâline getirir | [Celebration](../bilesenler/celebration.md) |
| `useJourney` | Haritada yürüyüşü yürütür | [JourneyMap](../bilesenler/journey-map.md) |
| `useSkillProgress` | Şehrin dört parmağını yürütür | [SkillProgress](../bilesenler/skill-progress.md) |
| `useStepper` | Kurulum adımlarını yürütür | [Stepper](../bilesenler/stepper.md) |
| `usePagination` | Sayfalar arasında gezdirir | [Pagination](../bilesenler/pagination.md) |
| `useSelection` | Tek ya da çok seçimi tutar | Kendi listeniz |
| `useToast` | Kısa haber gösterir | [Toast](../bilesenler/toast.md) |
| `useDisclosure` | Açılıp kapanan bir parçayı tutar | Kendi parçanız |
| `useReorder` | Sürükleyip sıralamayı yürütür | Kendi listeniz |
| `useFileUpload` | Yüklenen dosyaları yürütür | [FileUpload](../bilesenler/file-upload.md) |
| `useLoadingDelay` | Kısa beklemede göstergeyi göstermez | [LoadingState](../bilesenler/loading-state.md) |
| `useReducedMotion` | Hareket azaltılsın mı, söyler | Kendi hareketiniz |
| `useApp` | Geçerli tema, kitle, kontrast ve hareket | Kendi parçanız |
| `useScope` | Sayfanın dışına çizilen katmana temayı taşır. Yalnızca React | Kendi katmanınız |
| `useTokens` | Token değerleri. Yalnızca React Native | [Tokenlar](../temeller/tokenlar.md) |
