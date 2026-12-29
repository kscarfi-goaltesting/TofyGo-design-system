import { act, fireEvent, userEvent } from '@testing-library/react-native';
import { neighbourNames, neighbours, sceneAspectRatio, type CityName, type NeighbourName } from '@ds/art';
import { hasScene, type AudioAdapterEvent, type CreateAudio } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { Dimensions } from 'react-native';
import type { TestInstance } from 'test-renderer';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { AudioButton } from '../AudioButton/AudioButton.tsx';
import { useAudio } from '../internal/use-audio.ts';
import { Surface } from '../Surface/Surface.tsx';
import { SceneCard } from './SceneCard.tsx';

/** Basınca hemen çalan, gerçek bir çalıcı gibi durabilen ses. */
function fakeAudio(answer: AudioAdapterEvent = { type: 'playing' }) {
  let emit: (event: AudioAdapterEvent) => void = () => {};
  const play = jest.fn();
  const createAudio: CreateAudio = (_source, send) => {
    emit = send;
    return { play: () => { play(); send(answer); }, pause: () => {}, seek: () => {}, setRate: () => {}, dispose: () => {} };
  };
  return { createAudio, play, say: (event: AudioAdapterEvent) => act(async () => emit(event)) };
}
const tokens = getTokens();
const token = tokens.sceneCard;
const button = tokens.audioButton.size.lg;
/** Sahnesi çizilmemiş markada kart yalnızca dinle butonudur: resmi ölçen denemeler orada koşmaz. */
const drawn = hasScene('cairo') ? it : it.skip;
const speaker: NeighbourName | undefined = hasScene('cairo') ? neighbourNames[0] : undefined;
const withSpeaker = speaker ? it : it.skip;
const noop = () => {};

type Screen = Awaited<ReturnType<typeof render>>;
const partOf = ({ container }: Screen, is: (style: ReturnType<typeof styleOf>) => boolean): TestInstance | undefined => container.queryAll((node) => is(styleOf(node)))[0];
const personIn = (screen: Screen) => partOf(screen, ({ transformOrigin }) => transformOrigin === '50% 100%');
const voiceIn = (screen: Screen) => partOf(screen, ({ position, backgroundColor }) => position === 'absolute' && backgroundColor === tokens.fill.knob)!;
const notchIn = (screen: Screen) => partOf(screen, ({ borderTopEndRadius }) => borderTopEndRadius !== undefined);
const resize = (screen: Screen, width: number) => fireEvent(screen.getByTestId('card'), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: 192 } } });

let phone: jest.SpyInstance;
const textAt = (fontScale: number) => phone.mockReturnValue({ width: 390, height: 844, scale: 3, fontScale });
beforeEach(() => {
  phone = jest.spyOn(Dimensions, 'get');
  textAt(1);
});
afterEach(() => phone.mockRestore());

describe('SceneCard', () => {
  drawn('kalan yeri dolduran kart en çok sahnenin tamamı, en az buton kadardır; oyuğa yer kalmayınca resim butonun yanına geçer', async () => {
    const screen = await render(<SceneCard city="cairo" size="fill" onListen={noop} testID="card" />);
    await resize(screen, 342);
    const place = () => screen.getByRole('img', { name: 'Cairo' });
    expect(screen.getByTestId('card')).toHaveStyle({ flexGrow: 1 });
    expect(place()).toHaveStyle({ flexGrow: 1, minHeight: button, maxHeight: 342 / sceneAspectRatio });
    const tall = (height: number) => fireEvent(place(), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 342, height } } });
    await tall(150);
    expect(notchIn(screen)).toBeDefined();
    expect(place()).not.toHaveStyle({ marginStart: button + tokens.audioButton.halo.lg });
    await tall(button);
    expect(notchIn(screen)).toBeUndefined();
    expect(place()).toHaveStyle({ marginStart: button + tokens.audioButton.halo.lg });
  });

  drawn('okuyucu yeri tek cümlede söyler, dinle butonunun adı konuşmadır', async () => {
    const { getByRole } = await render(<SceneCard city="cairo" onListen={noop} />);
    expect(getByRole('img', { name: 'Cairo' })).toBeOnTheScreen();
    expect(getByRole('button', { name: 'Listen to the talk' })).toBeOnTheScreen();
    const turkish = await render(<SceneCard city="cairo" onListen={noop} />, { locale: 'tr' });
    expect(turkish.getByRole('img', { name: 'Kahire' })).toBeOnTheScreen();
    expect(turkish.getByRole('button', { name: 'Konuşmayı dinle' })).toBeOnTheScreen();
  });

  withSpeaker('konuşan varsa cümle kimin nerede olduğunu söyler; uygulama kendi cümlesini de verebilir', async () => {
    const { getByRole, update } = await render(<SceneCard city="cairo" speaker={speaker} />);
    expect(getByRole('img', { name: `Cairo: ${neighbours[speaker!].alt}` })).toBeOnTheScreen();
    await update(<SceneCard city="cairo" speaker={speaker} alt="Cairo: Someone waits for a bus." />);
    expect(getByRole('img', { name: 'Cairo: Someone waits for a bus.' })).toBeOnTheScreen();
  });

  drawn('resmin boyu eninden bellidir, alçak kart daha kısadır', async () => {
    const { getByRole, update } = await render(<SceneCard city="cairo" />);
    expect(getByRole('img')).toHaveStyle({ aspectRatio: sceneAspectRatio });
    await update(<SceneCard city="cairo" size="md" />);
    expect(getByRole('img')).toHaveStyle({ aspectRatio: token.ratio.md });
  });

  drawn('dinle butonu kartın alt köşesine oturur, oyuk zeminin rengindedir', async () => {
    const screen = await render(<SceneCard city="cairo" onListen={noop} />);
    expect(notchIn(screen)).toHaveStyle({ width: button + tokens.audioButton.halo.lg, backgroundColor: tokens.tone.page.surface });
    expect(notchIn(screen)!.parent).toHaveStyle({ marginTop: -button });
    await screen.update(
      <Surface tone="notice">
        <SceneCard city="cairo" onListen={noop} />
      </Surface>,
    );
    expect(notchIn(screen)).toHaveStyle({ backgroundColor: tokens.tone.notice.surface });
  });

  drawn('verilen dosyayı kendisi çalar: komşu büyür, sesi görünür, susunca ikisi de geri döner', async () => {
    const { createAudio, play, say } = fakeAudio();
    const screen = await render(<SceneCard city="cairo" speaker={speaker} audio="talk.mp3" />, { createAudio });
    expect(styleOf(voiceIn(screen)).opacity).toBe(tokens.opacity.hidden);
    await userEvent.press(screen.getByRole('button', { name: 'Listen to the talk' }));
    expect(play).toHaveBeenCalledTimes(1);
    expect(styleOf(voiceIn(screen)).opacity).toBe(1);
    if (speaker) expect(personIn(screen)).toHaveStyle({ transform: [{ scale: tokens.scale.lifted }] });
    await say({ type: 'ended' });
    expect(styleOf(voiceIn(screen)).opacity).toBe(tokens.opacity.hidden);
    if (speaker) expect(personIn(screen)).toHaveStyle({ transform: [{ scale: 1 }] });
  });

  drawn('ekranın sesini paylaşır: başka butondan çalan ses de kartta görünür', async () => {
    const { createAudio } = fakeAudio();
    function Shared() {
      const talk = useAudio('talk.mp3');
      return (
        <>
          <SceneCard city="cairo" audio={talk} />
          <AudioButton text="" label="Bar" source={talk} />
        </>
      );
    }
    const screen = await render(<Shared />, { createAudio });
    await userEvent.press(screen.getByRole('button', { name: 'Bar' }));
    expect(styleOf(voiceIn(screen)).opacity).toBe(1);
  });

  withSpeaker('azaltılmış harekette komşu büyümez, sesi yine görünür', async () => {
    const screen = await render(<SceneCard city="cairo" speaker={speaker} onListen={noop} playing />, { motion: 'reduce' });
    expect(personIn(screen)).toHaveStyle({ transform: [{ scale: 1 }] });
    expect(styleOf(voiceIn(screen)).opacity).toBe(1);
  });

  drawn('ses verilmezse buton da oyuk da yoktur', async () => {
    const screen = await render(<SceneCard city="cairo" />);
    expect(screen.queryByRole('button')).toBeNull();
    expect(notchIn(screen)).toBeUndefined();
  });

  it('marka şehri çizmemişse yalnızca dinle butonu kalır', async () => {
    const screen = await render(<SceneCard city={'my-city' as CityName} onListen={noop} />);
    expect(screen.getByRole('button', { name: 'Listen to the talk' })).toBeOnTheScreen();
    expect(screen.queryByRole('img')).toBeNull();
    expect(notchIn(screen)).toBeUndefined();
  });

  drawn('marka konuşanı çizmemişse yer ve sesi görünür', async () => {
    const screen = await render(<SceneCard city="cairo" speaker={'my-neighbour' as NeighbourName} onListen={noop} playing />);
    expect(screen.getByRole('img', { name: 'Cairo' })).toBeOnTheScreen();
    expect(personIn(screen)).toBeUndefined();
    expect(styleOf(voiceIn(screen))).toMatchObject({ end: 0, opacity: 1 });
  });

  drawn('kart yazıya göre dar kalınca resim çekilir: buton ve okuyucunun cümlesi kalır', async () => {
    const card = <SceneCard city="cairo" onListen={noop} testID="card" />;
    const plain = await render(card);
    await resize(plain, 342);
    expect(plain.getByRole('img', { name: 'Cairo' })).toBeOnTheScreen();
    await plain.unmount();
    textAt(2);
    const screen = await render(card);
    await resize(screen, 342);
    expect(screen.queryByRole('img')).toBeNull();
    expect(screen.getByText('Cairo')).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'Listen to the talk' })).toBeOnTheScreen();
    expect(notchIn(screen)).toBeUndefined();
    await resize(screen, 560);
    expect(screen.getByRole('img', { name: 'Cairo' })).toBeOnTheScreen();
  });

  drawn('ses gelmezse nedeni butonun altında yazar, buton yerinden oynamaz', async () => {
    const { createAudio } = fakeAudio({ type: 'error' });
    const screen = await render(<SceneCard city="cairo" audio="talk.mp3" />, { createAudio });
    await userEvent.press(screen.getByRole('button'));
    // Cümle butondan geniştir: sütun ortalanırsa butonu yana iterdi.
    expect(screen.getByText('No sound right now. Try again.').parent).toHaveStyle({ alignItems: 'flex-start' });
    expect(notchIn(screen)).toHaveStyle({ width: button + tokens.audioButton.halo.lg });
  });
});
