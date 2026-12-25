import { fireEvent } from '@testing-library/react-native';
import { soundChannels, type SoundChannel } from '@ds/core';
import { createRecorder } from '../../../player/src/recorder.ts';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { SoundWelcome } from './SoundWelcome.tsx';

const storeOf = (on: Partial<Record<SoundChannel, boolean>> = {}) => {
  const { settings } = createRecorder({ settings: { effects: false, haptics: false, music: false, ...on } });
  return { ...settings, preview: jest.fn(() => 400), channels: soundChannels };
};

describe('SoundWelcome', () => {
  it('açan cevap efektleri ve titreşimi açar, müziğe dokunmaz; çocuk cevabını duyar', async () => {
    const store = storeOf();
    const onDone = jest.fn();
    const { getByRole, play } = await render(<SoundWelcome store={store} onDone={onDone} />);
    await fireEvent.press(getByRole('button', { name: 'Turn sounds on' }));
    expect(store.get()).toEqual({ effects: true, haptics: true, music: false });
    expect(onDone.mock.calls).toEqual([[true]]);
    expect(play.mock.calls.at(-1)).toEqual(['select']);
  });

  it('"Not now" hepsini kapatır', async () => {
    const store = storeOf({ effects: true, music: true });
    const onDone = jest.fn();
    const { getByRole } = await render(<SoundWelcome store={store} onDone={onDone} />);
    await fireEvent.press(getByRole('button', { name: 'Not now' }));
    expect(store.get()).toEqual({ effects: false, haptics: false, music: false });
    expect(onDone.mock.calls).toEqual([[false]]);
  });

  it('hiçbir ses kendiliğinden çalmaz; örnek yalnızca dokunuşla çalar ve seçim yerine geçmez', async () => {
    const store = storeOf();
    const onDone = jest.fn();
    const { getByRole } = await render(<SoundWelcome store={store} onDone={onDone} />);
    expect(store.preview).not.toHaveBeenCalled();
    await fireEvent.press(getByRole('button', { name: 'Hear a sound' }));
    expect(store.preview.mock.calls).toEqual([['effects']]);
    expect(store.get()).toEqual({ effects: false, haptics: false, music: false });
    expect(onDone).not.toHaveBeenCalled();
  });

  it('iki cevap aynı ağırlıktadır', async () => {
    const { getByRole } = await render(<SoundWelcome store={storeOf()} onDone={() => {}} />);
    const look = (name: string) => styleOf(getByRole('button', { name }));
    expect(look('Turn sounds on')).toEqual(look('Not now'));
  });
});
