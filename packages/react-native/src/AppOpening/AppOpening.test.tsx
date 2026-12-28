import { act, fireEvent } from '@testing-library/react-native';
import { processColor } from 'react-native';
import { brand, emblemShape, logoGlyphs } from '@ds/brand';
import { timing } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { AppOpening } from './AppOpening.tsx';

describe('AppOpening', () => {
  beforeEach(() => void jest.useFakeTimers());
  afterEach(() => void jest.useRealTimers());

  it('sesini bir kez ister, süresi dolunca bir kez biter', async () => {
    const onFinish = jest.fn();
    const { play, getByRole } = await render(<AppOpening onFinish={onFinish} />);
    expect(play.mock.calls).toEqual([['app-open']]);
    expect(getByRole('img', { name: brand.name }).children).toHaveLength(logoGlyphs.length);
    await act(() => jest.advanceTimersByTime(timing.launch - 1));
    expect(onFinish).not.toHaveBeenCalled();
    await act(() => jest.advanceTimersByTime(5000));
    expect(onFinish).toHaveBeenCalledTimes(1);
  });

  it('dokununca son kareye geçer', async () => {
    const onFinish = jest.fn();
    const { getByRole } = await render(<AppOpening onFinish={onFinish} />);
    await fireEvent(getByRole('img', { name: brand.name }), 'pressIn');
    expect(onFinish).toHaveBeenCalledTimes(1);
  });

  it('uygulama hazır değilse bekler, bir saniye sonra bekleme işareti gelir', async () => {
    const onFinish = jest.fn();
    const { queryByLabelText, update } = await render(<AppOpening ready={false} onFinish={onFinish} />);
    await act(() => jest.advanceTimersByTime(timing.launch));
    expect(queryByLabelText('Loading')).toBeNull();
    await act(() => jest.advanceTimersByTime(timing.loadingShow));
    expect(queryByLabelText('Loading')).not.toBeNull();
    expect(onFinish).not.toHaveBeenCalled();
    await update(<AppOpening ready onFinish={onFinish} />);
    expect(onFinish).toHaveBeenCalledTimes(1);
  });

  // Yüzeyin içi koyu temadır: renk orada okunsa iz açık temada zeminden kopar.
  it('dev iz iki temada da ekranın kendi temasındaki rengi alır', async () => {
    for (const theme of ['light', 'dark'] as const) {
      const { toJSON, unmount } = await render(<AppOpening onFinish={() => {}} />, { theme });
      const trace = `"payload":${processColor(getTokens({ theme }).tone.brand.emblem) as number}`;
      expect([theme, JSON.stringify(toJSON()).includes(trace)]).toEqual([theme, emblemShape.own]);
      await unmount();
    }
  });

  it('azaltılmış harekette hemen biter', async () => {
    const onFinish = jest.fn();
    await render(<AppOpening onFinish={onFinish} />, { motion: 'reduce' });
    expect(onFinish).toHaveBeenCalledTimes(1);
  });
});
