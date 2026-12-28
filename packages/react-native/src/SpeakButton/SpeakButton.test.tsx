import { createRef } from 'react';
import { act, userEvent, waitFor } from '@testing-library/react-native';
import { AccessibilityInfo, StyleSheet, View, type HostInstance } from 'react-native';
import { getAnimatedStyle } from 'react-native-reanimated';
import { hasCharacter } from '@ds/brand';
import { speakButtonSizes, timing, useSpeech, type BesideOptions, type CreateSpeech, type SpeechAdapterEvent, type SpeechPhase } from '@ds/core';
import { characterMotions } from '@ds/motion';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { FeedbackBar } from '../FeedbackBar/FeedbackBar.tsx';
import { PressedPartContext, type PressedPart } from '../internal/screen.ts';
import { SpeakButton } from './SpeakButton.tsx';

/** Testte yerleşim yoktur: mikrofonun yanında kalan yeri test söyler. Hesabı çekirdekte denenir. */
const mockRoom = jest.fn((_box: unknown, _options: BesideOptions) => 113);
jest.mock('@ds/core', () => ({
  ...jest.requireActual<typeof import('@ds/core')>('@ds/core'),
  roomBeside: (box: unknown, options: BesideOptions) => mockRoom(box, options),
}));

const user = userEvent.setup();
const nothing = () => {};

/** Sahte mikrofon: komutları kaydeder, olayları test verir. */
function fakeSpeech() {
  const calls: string[] = [];
  let emit: (event: SpeechAdapterEvent) => void = nothing;
  const createSpeech: CreateSpeech = (next) => {
    emit = next;
    return { start: () => calls.push('start'), stop: () => calls.push('stop'), cancel: () => calls.push('cancel'), dispose: () => calls.push('dispose') };
  };
  return { calls, createSpeech, send: async (event: SpeechAdapterEvent) => act(async () => emit(event)) };
}
function Talk({ createSpeech, onSkip }: { createSpeech: CreateSpeech; onSkip?: () => void }) {
  const speech = useSpeech({ createSpeech });
  return <SpeakButton text="I like cats." phase={speech.phase} onStart={speech.start} onStop={speech.stop} level={speech.level} onSkip={onSkip} />;
}

describe('SpeakButton', () => {
  it('çubuk gelince altındaki cümle de görünür kalır: ekrana mikrofon değil bütünü bildirilir', async () => {
    const pressed = createRef<PressedPart>();
    const button = createRef<HostInstance>();
    const start = jest.fn();
    const { getByRole } = await render(
      <PressedPartContext value={pressed}>
        <SpeakButton ref={button} text="cat" phase="idle" onStart={start} onStop={nothing} />
      </PressedPartContext>,
    );
    await user.press(getByRole('button', { name: 'Tap and say: cat' }));
    expect(start).toHaveBeenCalledTimes(1);
    expect(button.current).not.toBeNull();
    expect(pressed.current?.box).toBeTruthy();
    expect(pressed.current?.box).not.toBe(button.current);
  });

  it('dokunca dinler, yeniden dokununca biter; her hâli söyler', async () => {
    const said = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockImplementation(nothing);
    const mic = fakeSpeech();
    const { getByRole, getByText, play } = await render(<Talk createSpeech={mic.createSpeech} />);
    await user.press(getByRole('button', { name: 'Tap and say: I like cats.' }));
    expect(play.mock.calls).toEqual([['your-turn']]);
    await mic.send({ type: 'listening' });
    expect(getByText('Your turn. I’m listening.')).toBeTruthy();
    await mic.send({ type: 'level', level: 0.6 });
    await user.press(getByRole('button', { name: 'Tap when you finish' }));
    expect(mic.calls).toEqual(['start', 'stop']);
    expect(play).toHaveBeenCalledTimes(1);
    await mic.send({ type: 'processing' });
    expect(play.mock.calls).toEqual([['your-turn'], ['recorded']]);
    await mic.send({ type: 'heard', text: 'I like cats.' });
    expect(getByText('I heard you.')).toBeTruthy();
    expect(said.mock.calls.map(([sentence]) => sentence)).toEqual(['One moment…', 'Your turn. I’m listening.', 'One moment…', 'I heard you.']);
    said.mockRestore();
  });

  it('önceki yüz yenisi gelirken söner: butonun içi boş kalmaz', async () => {
    const at = (phase: 'idle' | 'listening') => <SpeakButton text="cat" phase={phase} onStart={nothing} onStop={nothing} />;
    const { container, update } = await render(at('idle'));
    const leaving = () => container.queryAll((node) => styleOf(node).position === 'absolute' && styleOf(node).animationName !== undefined);
    expect(leaving()).toHaveLength(0);
    await update(at('listening'));
    expect(leaving().map(styleOf)).toMatchObject([{ opacity: 0, animationName: [{ from: { opacity: 1 }, to: { opacity: 0 } }] }]);
    // Sönünce kalkar: görünmeyen bir şey oynamaz.
    await waitFor(() => expect(leaving()).toHaveLength(0));
  });

  it('dinleme bitince zemin bir karede kaybolmaz: butonun arkasına iner', async () => {
    jest.useFakeTimers();
    const { ring: color, ringFull } = getTokens().speakButton;
    const at = (phase: 'idle' | 'listening') => <SpeakButton text="cat" phase={phase} level={1} onStart={nothing} onStop={nothing} />;
    const { container, update } = await render(at('listening'));
    const ring = () => {
      const [node] = container.queryAll((one) => styleOf(one).backgroundColor === color);
      // Tip kaynağı `void` der ama işlev stili döndürür.
      return (getAnimatedStyle as unknown as (one: typeof node) => { transform: { scale: number }[] })(node).transform[0]!.scale;
    };
    expect(ring()).toBeCloseTo(ringFull);
    await update(at('idle'));
    await act(() => jest.advanceTimersByTimeAsync(32));
    expect(ring()).toBeGreaterThan(1.05);
    expect(ring()).toBeLessThan(ringFull);
    await act(() => jest.advanceTimersByTimeAsync(400));
    expect(ring()).toBeCloseTo(1);
    jest.useRealTimers();
  });

  it('duyulmayınca basamak basamak yardım eder: örnek, yavaş örnek ve parçalar, sonra başka yol', async () => {
    const mic = fakeSpeech();
    const onSample = jest.fn();
    function Lesson() {
      const speech = useSpeech({ createSpeech: mic.createSpeech });
      return <SpeakButton text="umbrella" parts={['um', 'brel', 'la']} phase={speech.phase} misses={speech.misses} onSample={onSample} onStart={speech.start} onStop={speech.stop} onSkip={nothing} />;
    }
    const { container, getByRole, getByText, queryByText, queryByRole } = await render(<Lesson />);
    // Parçaların yeri ve üstündeki ara baştan ayrılır: renkli parçalar cümleye yapışmaz, altındaki kaymaz.
    const { part, textGap } = getTokens().speakButton;
    const reserved = () => container.queryAll((node) => (StyleSheet.flatten(node.props.style) as { marginTop?: number } | undefined)?.marginTop === part.above - textGap);
    expect(reserved()).toHaveLength(1);
    const miss = async () => {
      await user.press(getByRole('button', { name: 'Tap and say: umbrella' }));
      await mic.send({ type: 'listening' });
      await mic.send({ type: 'not-heard' });
    };
    await miss();
    expect(getByText('Let’s say it once more.')).toBeTruthy();
    expect(queryByText('brel', { includeHiddenElements: true })).toBeNull();
    await waitFor(() => expect(onSample.mock.calls).toEqual([['normal']]));
    await miss();
    expect(getByText('Let’s say it slowly.')).toBeTruthy();
    expect(getByText('brel', { includeHiddenElements: true })).toBeTruthy();
    expect(reserved()).toHaveLength(1);
    await waitFor(() => expect(onSample.mock.calls).toEqual([['normal'], ['slow']]));
    expect(queryByRole('button', { name: 'Listen instead' })).toBeNull();
    await miss();
    expect(getByText('That’s okay. Let’s try another way.')).toBeTruthy();
    expect(getByRole('button', { name: 'Listen instead' })).toBeTruthy();
  });

  it('izin yoksa başka yol önerir, ayar açılınca yeniden denenir', async () => {
    const mic = fakeSpeech();
    const onSkip = jest.fn();
    const { getByRole, getByText } = await render(<Talk createSpeech={mic.createSpeech} onSkip={onSkip} />);
    await user.press(getByRole('button'));
    await mic.send({ type: 'denied' });
    expect(getByText('The microphone is off. Let’s listen instead.')).toBeTruthy();
    await user.press(getByRole('button', { name: 'Listen instead' }));
    expect(onSkip).toHaveBeenCalledTimes(1);
    await user.press(getByRole('button', { name: 'Tap and say: I like cats.' }));
    expect(mic.calls).toEqual(['start', 'start']);
  });

  it.each(['processing', 'unavailable'] as const)('%s hâlinde basılmaz', async (phase) => {
    const onStart = jest.fn();
    const { getByRole } = await render(<SpeakButton text="cat" phase={phase} onStart={onStart} onStop={onStart} />);
    await user.press(getByRole('button'));
    expect(onStart).not.toHaveBeenCalled();
    expect(getByRole('button')).toBeDisabled();
  });

  it('iki boy: 96 ve 120 px; kayıt cümlesini uygulama verir', async () => {
    const { getByTestId, getAllByText } = await render(
      <>
        {speakButtonSizes.map((size) => (
          <SpeakButton key={size} text="cat" size={size} testID={size} phase="idle" onStart={nothing} onStop={nothing} privacyNote="Your voice is not saved." />
        ))}
      </>,
    );
    expect(getByTestId('lg')).toHaveStyle({ width: 96 });
    expect(getByTestId('xl')).toHaveStyle({ width: 120 });
    expect(getAllByText('Your voice is not saved.')).toHaveLength(2);
  });
});

describe('dinleyen karakter', () => {
  const hidden = { includeHiddenElements: true };
  type Screen = Awaited<ReturnType<typeof render>>;
  const Mic = ({ phase, character }: { phase: SpeechPhase; character?: boolean }) => <SpeakButton text="cat" phase={phase} character={character} onStart={nothing} onStop={nothing} />;
  /** Karakterin mikrofona göre duran kutusu. */
  const boxOf = ({ container }: Screen) => container.queryAll((node) => node.props['aria-hidden'] === true && styleOf(node).position === 'absolute' && styleOf(node).end !== undefined)[0];
  const measured = View.prototype as { getBoundingClientRect?: () => unknown };

  beforeEach(() => {
    measured.getBoundingClientRect = () => ({});
    mockRoom.mockReset().mockReturnValue(113);
  });
  afterEach(() => {
    delete measured.getBoundingClientRect;
  });

  (hasCharacter ? it : it.skip)('kayıt başlayınca mikrofonun yanında belirir: ayakları onun altıyla bir hizadadır, söz duyulunca renkle aynı sürede söner', async () => {
    const t = getTokens();
    const screen = await render(<Mic phase="idle" />);
    expect(boxOf(screen)).toBeUndefined();
    expect(mockRoom).not.toHaveBeenCalled();
    await screen.update(<Mic phase="asking" />);
    expect(boxOf(screen)).toBeUndefined();
    const { trim } = characterMotions.listen;
    const [side, inset] = [t.speakButton.size.xl, (t.speakButton.size.xl * (t.speakButton.ringFull - 1)) / 2];
    const across = 1 - trim.start - trim.end;
    const options = mockRoom.mock.calls[0]![1];
    expect(options).toMatchObject({ gap: 8, least: 96, rtl: false });
    expect(options.inset).toBeCloseTo(inset);
    expect(options.ratio).toBeCloseTo((1 - trim.top - trim.bottom) / across);
    expect(options.most).toBeCloseTo(t.characterStage.size.lg * across);
    await screen.update(<Mic phase="listening" />);
    const place = styleOf(boxOf(screen)!);
    const square = place.width as number;
    expect(square * across).toBeCloseTo(113);
    expect((place.bottom as number) + square * trim.bottom).toBeCloseTo(inset);
    expect((place.end as number) + square * trim.end).toBeCloseTo(inset + side + 8);
    expect(place.pointerEvents).toBe('none');
    expect(screen.getByTestId('lottie', hidden)).toBeTruthy();
    await screen.update(<Mic phase="processing" />);
    expect(boxOf(screen)).toBeTruthy();
    await screen.update(<Mic phase="heard" />);
    const leaves = styleOf(boxOf(screen)!);
    expect(leaves.animationName).toEqual([{ from: { opacity: 1 }, to: { opacity: 0 } }]);
    expect(leaves.animationDuration).toEqual([t.motion.state.duration]);
    await waitFor(() => expect(boxOf(screen)).toBeUndefined());
  });

  it('karakteri olmayan markada, yetişkin ekranında, istenmeyince ve yer kalmayınca mikrofon tek başınadır', async () => {
    const screen = await render(<Mic phase="listening" />);
    expect(boxOf(screen) !== undefined).toBe(hasCharacter);
    await screen.update(<Mic phase="listening" character={false} />);
    expect(boxOf(screen)).toBeUndefined();
    expect(boxOf(await render(<Mic phase="listening" />, { audience: 'adult' }))).toBeUndefined();
    mockRoom.mockReturnValue(0);
    expect(boxOf(await render(<Mic phase="listening" />))).toBeUndefined();
  });

  it('ölçü vermeyen ortamda karakter gelmez: bir yazının üstüne gelebilirdi', async () => {
    delete measured.getBoundingClientRect;
    expect(boxOf(await render(<Mic phase="listening" />))).toBeUndefined();
    expect(mockRoom).not.toHaveBeenCalled();
  });

  (hasCharacter ? it : it.skip)('azaltılmış harekette tek kare durur: yol almadan belirir', async () => {
    const screen = await render(<Mic phase="listening" />, { motion: 'reduce' });
    expect(screen.queryByTestId('lottie', hidden)).toBeNull();
    const { animationName, animationDuration } = styleOf(boxOf(screen)!);
    expect(animationName).toEqual([{ from: { opacity: 0 }, to: { opacity: 1 } }]);
    expect(animationDuration).toEqual([timing.reduced]);
  });

  (hasCharacter ? it : it.skip)('çubuktaki karakter gelirken buradaki sahnesini bırakmıştır: ikisi aynı anda istenmez', async () => {
    const warned = jest.spyOn(console, 'warn').mockImplementation(nothing);
    const at = (phase: SpeechPhase) => (
      <>
        <Mic phase={phase} />
        <FeedbackBar kind={phase === 'heard' ? 'correct' : null} onAction={nothing} />
      </>
    );
    const screen = await render(at('listening'));
    await screen.update(at('heard'));
    await waitFor(() => expect(boxOf(screen)).toBeUndefined());
    await waitFor(() => expect(screen.getAllByTestId('lottie', hidden)).toHaveLength(1));
    expect(warned).not.toHaveBeenCalled();
    warned.mockRestore();
  });
});
