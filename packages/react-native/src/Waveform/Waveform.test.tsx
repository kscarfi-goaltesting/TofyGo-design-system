import { createStore } from '@tofygo/core';
import { act } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { Waveform } from './Waveform.tsx';

describe('Waveform', () => {
  it('süstür: ekran okuyucu görmez', async () => {
    const { getByTestId, queryByTestId } = await render(<Waveform testID="wave" />);
    expect(queryByTestId('wave')).toBeNull();
    expect(getByTestId('wave', { includeHiddenElements: true }).props['aria-hidden']).toBe(true);
  });

  it('iki boy: 32 ve 56 px', async () => {
    const { getByTestId } = await render(
      <>
        <Waveform testID="md" />
        <Waveform testID="lg" size="lg" />
      </>,
    );
    expect(getByTestId('md', { includeHiddenElements: true })).toHaveStyle({ height: 32 });
    expect(getByTestId('lg', { includeHiddenElements: true })).toHaveStyle({ height: 56 });
  });

  it('ses deposunu izler ve ekrandan kalkınca bırakır', async () => {
    const level = createStore(0);
    const watched = { get: level.get, count: 0, subscribe(listener: () => void) { this.count += 1; const stop = level.subscribe(listener); return () => { this.count -= 1; stop(); }; } };
    const shared = { get: watched.get, subscribe: watched.subscribe.bind(watched) };
    const { update } = await render(<Waveform state="listening" level={shared} />);
    expect(watched.count).toBe(1);
    await act(async () => level.set(0.8));
    await update(<Waveform />);
    expect(watched.count).toBe(0);
  });
});
