import { audioPlayerSizes, type AudioPlayerProps, type CreateAudio } from '@ds/core';
import { AudioPlayer, Grid, AppProvider } from '@ds/ui';
import { useCallback, useEffect, useRef, useState, type Ref } from 'react';
import { silentAudio } from '../../media/demo-sound.ts';
import type { Meta, StoryObj } from '../../story.ts';

const transcript = 'Deniz has a small blue boat. Every morning she sails to the island.\nOne day she hears a sound. It is a little seal, and it is hungry.\nDeniz gives it a fish. Now they sail together.';
const length = 105;
/** Örneklerin durduğu saniye. */
const middle = 24;
/** Sayfadaki bütün örneklerin açılması bundan uzun sürmez, milisaniye. */
const opening = 3000;

interface ListeningProps extends AudioPlayerProps {
  /** Çalarken görünür. Süre ilerlemez: ekran görüntüsü her seferinde aynı çıkar. */
  playing?: boolean;
  /** Yazısı açık gelir. */
  open?: boolean;
}

/**
 * Yarıda duran çalıcı. Süre ancak ses gelince bilinir; bakan kişi çalıcıyı kapalı görmesin diye örnek kendi butonlarına basar.
 * Aynı anda tek ses çalar: sayfadaki başka bir örnek bunu durdurduysa ikinci basış yapılmaz. Çalan örnek ise
 * sayfa açılırken durdurulduysa yeniden başlar; sonra durduran kişidir, ona karışmaz.
 */
function Listening({ playing = false, open = false, ref, ...props }: ListeningProps & { ref?: Ref<unknown> }) {
  const root = useRef<HTMLDivElement>(null);
  // Hikâye kendi butonlarını bulmak için çalıcıyı tutar; dışarıdan verilen `ref` de onu alır.
  const both = useCallback((part: HTMLDivElement | null) => {
    root.current = part;
    if (typeof ref === 'function') ref(part);
    else if (ref) ref.current = part;
  }, [ref]);
  const stopped = useRef(false);
  const [step, setStep] = useState(0);
  const [createAudio] = useState((): CreateAudio => {
    const opened = Date.now();
    return (source, emit) => {
      const audio = silentAudio(length)(source, emit);
      let fresh = true;
      return {
        ...audio,
        play() {
          if (fresh || playing) {
            emit({ type: 'ready', duration: length });
            emit({ type: 'playing' });
          }
          if (fresh) {
            audio.seek(middle);
            emit({ type: 'time', position: middle });
          } else if (!playing) audio.play();
          fresh = false;
        },
        pause() {
          stopped.current = true;
          audio.pause();
          if (playing && Date.now() - opened < opening) setTimeout(() => setStep((last) => last + 1));
        },
      };
    };
  });
  useEffect(() => {
    // Gerçek telefonda sayfa öğesi yoktur: çalıcı orada ilk hâliyle durur.
    const buttons = [...(root.current?.querySelectorAll?.<HTMLElement>('button, [role="button"]') ?? [])];
    if (playing || step === 0 || !stopped.current) buttons[1]?.click();
    if (open && step === 0) buttons.at(-1)?.click();
    if (playing || step > 0) return undefined;
    const next = setTimeout(() => setStep(1));
    return () => clearTimeout(next);
  }, [step, open, playing]);
  return (
    <AppProvider createAudio={createAudio}>
      <AudioPlayer {...props} ref={both as never} />
    </AppProvider>
  );
}

const meta = {
  id: 'audio-player',
  title: 'Bileşenler/Veri ve içerik/AudioPlayer',
  component: AudioPlayer,
  args: { title: 'The little seal', source: 'the-little-seal.mp3', transcript },
  render: (args) => <Listening {...(args as ListeningProps)} />,
} satisfies Meta<typeof AudioPlayer>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Örnek çalıcı sessizdir: süre ilerler, ses çıkmaz. Uygulamada süre ilk dokunuşta öğrenilir. */
export const Default: Story = {};
/** Daha dokunulmamış: süre bilinmez, çubuk ve atlama butonları kapalıdır. */
export const BeforeSound: Story = {
  render: (args) => (
    <AppProvider createAudio={silentAudio(length)}>
      <AudioPlayer {...args} />
    </AppProvider>
  ),
};
/** Krem kâğıt: hikâye köşesi ve anı sayfası için. */
export const Record: Story = { args: { tone: 'record' } };
export const Large: Story = { args: { size: 'lg' } };
/** Hız istenmiyorsa buton hiç görünmez. */
export const OneSpeed: Story = { args: { speeds: [1] } };
/** Ses gelmezse çubuk değil cümle söyler; yazılı metin yine okunur. */
export const NoSound: Story = {
  render: () => (
    <AppProvider createAudio={(_source, emit) => ({ play: () => emit({ type: 'error' }), pause: () => {}, seek: () => {}, setRate: () => {}, dispose: () => {} })}>
      <AudioPlayer title="The little seal" source="the-little-seal.mp3" transcript={transcript} />
    </AppProvider>
  ),
};
/** İki boy, iki zemin, yazısı açık, daha dokunulmamış ve çalan hâl. */
export const Overview: Story = {
  render: () => (
    <Grid itemWidth="lg" gap="lg">
      {audioPlayerSizes.map((size) => (
        <Listening key={size} size={size} title={`Size ${size}`} source={`${size}.mp3`} transcript={transcript} />
      ))}
      <Listening title="Record paper" source="record.mp3" transcript={transcript} tone="record" open />
      <Listening title="With the words" source="words.mp3" transcript={transcript} open />
      <AppProvider createAudio={silentAudio(length)}>
        <AudioPlayer title="Not touched yet" source="new.mp3" transcript={transcript} />
      </AppProvider>
      <Listening title="Playing" source="playing.mp3" transcript={transcript} playing />
    </Grid>
  ),
};
