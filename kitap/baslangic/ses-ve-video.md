---
description: "Kelime, video ve mikrofon telefonda nasıl bağlanır. Web’de bir şey yapmanız gerekmez."
icon: volume-high
tone: success
keywords:
  - "expo-audio"
  - "expo-video"
  - "izin"
---

# Ses, video ve mikrofon

Tarayıcının kendi çalıcısı vardır, web’de `source` vermek yeter. Telefonda çalıcıyı uygulama seçer. Kütüphane onu tek bir işlevle tanır, böylece hiçbir paketi size dayatmaz.

<figure><picture><source srcset="../.gitbook/assets/kapak/audio-player--default-dar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/kapak/audio-player--default-dar.png" alt="Ses çalar: ilerleme çizgisi, oynat butonu, on saniye ileri ve geri, hız ve metin"></picture></figure>

| İşlev | Kim kullanır | Verilmezse |
| --- | --- | --- |
| `createAudio` | [AudioButton](../bilesenler/audio-button.md), [AudioPlayer](../bilesenler/audio-player.md), [QuestionHeader](../bilesenler/question-header.md), [WordCard](../bilesenler/word-card.md), [FlashCard](../bilesenler/flash-card.md), [SpellRow](../bilesenler/spell-row.md) ve [`useAudio`](kancalar.md) | Kelime ve soru çalmaz, geliştirirken konsol uyarır |
| `createVideo` | [VideoPlayer](../bilesenler/video-player.md) | Video açılmaz, geliştirirken konsol uyarır |
| `createSpeech` | [SpeakButton](../bilesenler/speak-button.md) | Bileşene `useSpeech` ile siz verirsiniz |

## Telefonda bağlamak

{% stepper %}
{% step %}

### Paketleri kurun

Aşağıdaki kod Expo’nun iki paketini kullanır. Başka bir çalıcınız varsa aynı beş komutu ona bağlayın ve iki şeye dikkat edin:

- `seek` sürerken gelen `play`, ses yerine varınca başlamalıdır. iPhone bunu kendiliğinden yapmaz.
- Ses bitince çalıcı durdurulmalıdır. Yoksa Android, çubuk geri çekilince kendiliğinden çalar.

```bash
npx expo install expo-audio expo-video
```

`expo-audio` mikrofon iznini kendiliğinden ekler. Uygulamanız yalnızca ses çalıyorsa bu izni kapatın.

{% code title="app.json" %}
```json
{
  "expo": {
    "plugins": [["expo-audio", { "microphonePermission": false, "recordAudioAndroid": false }]]
  }
}
```
{% endcode %}

[SpeakButton](../bilesenler/speak-button.md) kullanıyorsanız izin gerekir, bu ayarı yazmayın.

{% endstep %}

{% step %}

### Ses dosyasını koyun

{% code title="audio.ts" %}
```tsx
import { createAudioPlayer, setAudioModeAsync } from 'expo-audio';
import type { CreateAudio } from '@tofygo/react-native';

// Telefon sessizdeyken de kelime duyulur: çocuk dinlemek için kendisi bastı.
void setAudioModeAsync({ playsInSilentMode: true });

/** Kelimeyi çalan parça. İlk dokunuşta kurulur; ses önceden indirilmez. */
export const createAudio: CreateAudio = (source, emit) => {
  const player = createAudioPlayer(source, { updateInterval: 100 });
  // iPhone, başa sarma bitmeden gelen "çal" komutunu yutabilir. Önce yerine varılır, sonra ses başlar.
  let target: number | null = null;
  let moving = false;
  let wanted = false;
  // Android biten sesi "yüklü değil" gösterir. Bu yüzden bir kez yüklendiği burada akılda tutulur.
  let loaded = false;
  const next = () => {
    if (moving) return;
    if (target === null) {
      if (wanted) player.play();
      return;
    }
    // Ses daha yüklenmediyse yüklendiği haberiyle yeniden sorulur.
    loaded ||= player.isLoaded;
    if (!loaded) return;
    const arrive = () => {
      moving = false;
      next();
    };
    moving = true;
    player.seekTo(target).then(arrive, arrive);
    target = null;
  };
  const watch = player.addListener('playbackStatusUpdate', (status) => {
    loaded = !status.error && (loaded || status.isLoaded);
    if (status.error) return emit({ type: 'error' });
    if (status.isLoaded) emit({ type: 'ready', duration: status.duration });
    if (target !== null) next();
    // Yer değişirken gelen haber eski yerindir.
    if (moving || target !== null) return;
    if (status.didJustFinish) {
      // Android durdurulmayan sesi, çubuk geri çekilince kendiliğinden sürdürür.
      wanted = false;
      player.pause();
      return emit({ type: 'ended' });
    }
    if (status.playing) emit(status.isBuffering ? { type: 'waiting' } : { type: 'playing' });
    emit({ type: 'time', position: status.currentTime });
  });
  return {
    play: () => {
      wanted = true;
      next();
    },
    pause: () => {
      wanted = false;
      player.pause();
    },
    seek: (position) => {
      target = position;
      next();
    },
    setRate: (rate) => player.setPlaybackRate(rate),
    dispose: () => {
      wanted = false;
      target = null;
      watch.remove();
      // `remove()` ses çözücüsünü açık bırakır. Android onlarcası birikince yeni ses çalmaz.
      player.release();
    },
  };
};
```
{% endcode %}

{% endstep %}

{% step %}

### Video dosyasını koyun

{% code title="video.tsx" %}
```tsx
import { createRef } from 'react';
import { StyleSheet } from 'react-native';
import { createVideoPlayer, VideoView } from 'expo-video';
import type { CreateVideo } from '@tofygo/react-native';

/** Videoyu çalan parça. Kontrolleri `VideoPlayer` çizer, burada yalnızca görüntü durur. */
export const createVideo: CreateVideo = (source, emit) => {
  const player = createVideoPlayer(source);
  player.timeUpdateEventInterval = 0.25;
  const view = createRef<VideoView>();
  const watches = [
    player.addListener('statusChange', ({ status }) => {
      if (status === 'error') emit({ type: 'error' });
      if (status === 'loading') emit({ type: 'waiting' });
      if (status === 'readyToPlay') emit({ type: 'ready', duration: player.duration });
    }),
    player.addListener('playingChange', ({ isPlaying }) => {
      if (isPlaying) emit({ type: 'playing' });
    }),
    player.addListener('timeUpdate', ({ currentTime }) => emit({ type: 'time', position: currentTime })),
    player.addListener('playToEnd', () => {
      // Android durdurulmayan videoyu, çubuk geri çekilince kendiliğinden sürdürür.
      player.pause();
      emit({ type: 'ended' });
    }),
  ];
  return {
    view: <VideoView ref={view} player={player} nativeControls={false} contentFit="contain" style={StyleSheet.absoluteFill} />,
    play: () => player.play(),
    pause: () => player.pause(),
    seek: (position) => {
      player.currentTime = position;
    },
    setRate: (rate) => {
      player.playbackRate = rate;
    },
    setMuted: (muted) => {
      player.muted = muted;
    },
    fullScreen: () => void view.current?.enterFullscreen(),
    dispose: () => {
      for (const watch of watches) watch.remove();
      player.release();
    },
  };
};
```
{% endcode %}

{% endstep %}

{% step %}

### Sağlayıcıya verin

{% code title="Root.tsx, sağlayıcının satırı" %}
```tsx
<AppProvider createAudio={createAudio} createVideo={createVideo}>
```
{% endcode %}

Uygulamanın içindeki dosya `source={require('./film.mp4')}` ile, sunucudaki dosya adresiyle verilir. Altyazı dosyası her zaman bir adresten gelir.

{% endstep %}
{% endstepper %}

## Mikrofon

Konuşmayı tanıyan hizmet uygulamadan uygulamaya değişir. O yüzden burada yalnızca bağlantısı hazırdır, `listen` işlevini siz yazarsınız.

Telefonda her kayıttan önce `setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true })` yazın. `expo-audio` verilmeyen alanı kapalı sayar.

{% code title="speech.ts" %}
```tsx
import type { CreateSpeech } from '@tofygo/react-native';

/** `listen` bunlardan birini fırlatır. Hiçbiri yanlış cevap değildir; başka her hata "mikrofon yok" sayılır. */
export class NotAllowed extends Error {}
export class TooNoisy extends Error {}
export class Offline extends Error {}

export interface ListenOptions {
  /** Çocuk vazgeçince kesilir: mikrofon kapanır, ses atılır. */
  signal: AbortSignal;
  /** İkinci dokunuşta çözülür: konuşma bitti, sözü yazıya çevir. */
  finished: Promise<void>;
  /** Mikrofon açıldı. Dalga bundan sonra görünür. */
  onStart: () => void;
  /** Mikrofon gerçekten kapandı. "Kayıt bitti" sesi bunu bekler; erken haber verilirse ses kaydın içine girer. */
  onStop: () => void;
  /** Sesin yüksekliği, 0 ile 1 arası. */
  onLevel: (level: number) => void;
}

/**
 * Uygulamanın konuşma tanıma hizmetini `SpeakButton`’a bağlar.
 * `listen` izni ister, dinler ve duyduğu sözü döndürür. Hiçbir şey duymadıysa `null`.
 */
export const speechWith =
  (listen: (options: ListenOptions) => Promise<string | null>): CreateSpeech =>
  (emit) => {
    let turn: { abort: AbortController; finish: () => void } | null = null;
    const cancel = () => {
      turn?.abort.abort();
      turn = null;
    };
    return {
      start: () => {
        const abort = new AbortController();
        let finish = () => {};
        const finished = new Promise<void>((resolve) => (finish = resolve));
        turn = { abort, finish };
        listen({
          signal: abort.signal,
          finished,
          onStart: () => emit({ type: 'listening' }),
          onStop: () => abort.signal.aborted || emit({ type: 'processing' }),
          onLevel: (level) => emit({ type: 'level', level }),
        }).then(
          (text) => abort.signal.aborted || emit(text === null ? { type: 'not-heard' } : { type: 'heard', text }),
          (error: unknown) => abort.signal.aborted || emit({ type: error instanceof NotAllowed ? 'denied' : error instanceof TooNoisy ? 'noisy' : error instanceof Offline ? 'offline' : 'unavailable' }),
        );
      },
      stop: () => turn?.finish(),
      cancel,
      dispose: cancel,
    };
  };
```
{% endcode %}

Kullanımı bütün ekranlarda aynıdır. Çocuk dokunur, konuşur, bir daha dokunur.

{% code title="Kullanımı" %}
```tsx
const createSpeech = speechWith(listen);

const speech = useSpeech({ createSpeech, onHeard });

<SpeakButton
  text="I like cats."
  phase={speech.phase}
  level={speech.level}
  onStart={speech.start}
  onStop={speech.stop}
  onSkip={next}
/>
```
{% endcode %}

{% hint style="warning" %}
Çocuğun sesi kişisel veridir. Tanıma cihazda yapılmıyorsa ebeveyn onayı ve kısa saklama süresi gerekir.
{% endhint %}

## Efektler

Doğru cevabın ve damganın sesi ayrı bir ayardır: [Ses ve titreşim](../temeller/ses.md).

{% hint style="info" %}
Bu dosyalar deponun telefon uygulamasında da durur: `apps/mobile/src/adapters`. Tipleri her değişiklikte denetlenir.
{% endhint %}
