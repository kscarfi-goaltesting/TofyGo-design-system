import { audioPlayerSizes, type AudioPlayerProps, type CreateAudio } from '@tofygo/core';
import { AudioPlayer, Grid, TofyProvider } from '@tofygo/ui';
import { useEffect, useRef, useState } from 'react';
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
function Listening({ playing = false, open = false, ...props }: ListeningProps) {
  const root = useRef<HTMLDivElement>(null);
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
    <TofyProvider createAudio={createAudio}>
      <AudioPlayer {...props} ref={root as never} />
    </TofyProvider>
  );
}

const meta = {
  id: 'audio-player',
  title: 'Bileşenler/Veri ve içerik/AudioPlayer',
  component: AudioPlayer,
  args: { title: 'The little seal', source: 'the-little-seal.mp3', transcript },
  render: (args) => <Listening {...args} />,
} satisfies Meta<typeof AudioPlayer>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Örnek çalıcı sessizdir: süre ilerler, ses çıkmaz. Uygulamada süre ilk dokunuşta öğrenilir. */
export const Default: Story = {};
/** Daha dokunulmamış: süre bilinmez, çubuk ve atlama butonları kapalıdır. */
export const BeforeSound: Story = {
  render: (args) => (
    <TofyProvider createAudio={silentAudio(length)}>
      <AudioPlayer {...args} />
    </TofyProvider>
  ),
};
export const Large: Story = { args: { size: 'lg' } };
/** Hız istenmiyorsa buton hiç görünmez. */
export const OneSpeed: Story = { args: { speeds: [1] } };
/** Ses gelmezse çubuk değil cümle söyler; yazılı metin yine okunur. */
export const NoSound: Story = {
  render: () => (
    <TofyProvider createAudio={(_source, emit) => ({ play: () => emit({ type: 'error' }), pause: () => {}, seek: () => {}, setRate: () => {}, dispose: () => {} })}>
      <AudioPlayer title="The little seal" source="the-little-seal.mp3" transcript={transcript} />
    </TofyProvider>
  ),
};
/** İki boy, yazısı açık, daha dokunulmamış ve çalan hâl. */
export const Overview: Story = {
  render: () => (
    <Grid itemWidth="lg" gap="lg">
      {audioPlayerSizes.map((size) => (
        <Listening key={size} size={size} title={`Size ${size}`} source={`${size}.mp3`} transcript={transcript} />
      ))}
      <Listening title="With the words" source="words.mp3" transcript={transcript} open />
      <TofyProvider createAudio={silentAudio(length)}>
        <AudioPlayer title="Not touched yet" source="new.mp3" transcript={transcript} />
      </TofyProvider>
      <Listening title="Playing" source="playing.mp3" transcript={transcript} playing />
    </Grid>
  ),
};
