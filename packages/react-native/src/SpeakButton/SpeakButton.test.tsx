import { act, userEvent } from '@testing-library/react-native';
import { AccessibilityInfo } from 'react-native';
import { speakButtonSizes, useSpeech, type CreateSpeech, type SpeechAdapterEvent } from '@tofygo/core';
import { render } from '../../test/render.tsx';
import { SpeakButton } from './SpeakButton.tsx';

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
  it('dokunca dinler, yeniden dokununca biter; her hâli söyler', async () => {
    const said = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockImplementation(nothing);
    const mic = fakeSpeech();
    const { getByRole, getByText, onSound } = await render(<Talk createSpeech={mic.createSpeech} />);
    await user.press(getByRole('button', { name: 'Tap and say: I like cats.' }));
    expect(onSound).toHaveBeenCalledWith('mic-on');
    await mic.send({ type: 'listening' });
    expect(getByText('I’m listening.')).toBeTruthy();
    await mic.send({ type: 'level', level: 0.6 });
    await user.press(getByRole('button', { name: 'Tap when you finish' }));
    expect(mic.calls).toEqual(['start', 'stop']);
    await mic.send({ type: 'heard', text: 'I like cats.' });
    expect(getByText('I heard you.')).toBeTruthy();
    expect(said.mock.calls.map(([sentence]) => sentence)).toEqual(['One moment…', 'I’m listening.', 'One moment…', 'I heard you.']);
    said.mockRestore();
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
