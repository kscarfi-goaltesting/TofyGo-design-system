import { useState } from 'react';
import { act, fireEvent, userEvent, waitFor } from '@testing-library/react-native';
import { AccessibilityInfo, Text } from 'react-native';
import { render } from '../../test/render.tsx';
import { Banner } from './Banner.tsx';

const user = userEvent.setup();
const said = () => [...jest.mocked(AccessibilityInfo.announceForAccessibilityWithOptions).mock.calls, ...jest.mocked(AccessibilityInfo.announceForAccessibility).mock.calls].map(([text]) => text);

beforeEach(() => {
  jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockClear();
  jest.spyOn(AccessibilityInfo, 'announceForAccessibility').mockClear();
});

/** Haberi uygulama kaldırır: `onClose` gelince şerit artık çizilmez. */
function Page({ onClose }: { onClose?: () => void }) {
  const [shown, setShown] = useState(true);
  return (
    <>
      {shown && (
        <Banner
          testID="banner"
          title="No internet right now"
          description="Lessons on this phone still work."
          onClose={() => {
            setShown(false);
            onClose?.();
          }}
        />
      )}
      <Text>Choose a city</Text>
    </>
  );
}

describe('Banner', () => {
  it('gelince bir kez duyurulur ve türünü kelimeyle söyler', async () => {
    const { getByLabelText, update } = await render(<Page />);
    await update(<Page />);
    expect(getByLabelText('Note: No internet right now')).toBeOnTheScreen();
    expect(said()).toEqual(['Note: No internet right now. Lessons on this phone still work.']);
  });

  it('kapatma işlevi yoksa kapatma butonu da yok', async () => {
    const { queryByRole } = await render(<Banner title="No internet right now" />);
    expect(queryByRole('button')).toBeNull();
  });

  it('kapanınca yerini hemen bırakır, uygulamaya hareket bitince bir kez haber verir', async () => {
    const onClose = jest.fn();
    const { getByRole, getByTestId, queryByTestId, play } = await render(<Page onClose={onClose} />);
    await user.press(getByRole('button', { name: 'Close' }));
    // Yer kaplamayan parça ekranın üstünde durur, dokunuş altındaki sayfaya geçer.
    expect(getByTestId('banner').children[0]).toHaveStyle({ position: 'absolute', pointerEvents: 'none' });
    expect(onClose).not.toHaveBeenCalled();
    await waitFor(() => expect(queryByTestId('banner')).toBeNull());
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(play).toHaveBeenCalledWith('tap');
  });

  it('kapanırken ekrana dokunulursa hareket beklenmez', async () => {
    const onClose = jest.fn();
    const { getByRole, getByText } = await render(<Page onClose={onClose} />);
    await user.press(getByRole('button', { name: 'Close' }));
    expect(onClose).not.toHaveBeenCalled();
    await fireEvent(getByText('Choose a city'), 'startShouldSetResponderCapture');
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('süresi dolunca kapanır; ekran okuyucu açıkken bekler', async () => {
    const onClose = jest.fn();
    const { getByTestId } = await render(<Banner title="Saved" closeAfter={300} onClose={onClose} testID="banner" />, { audience: 'adult' });
    expect(getByTestId('time-line', { includeHiddenElements: true })).toBeTruthy();
    await waitFor(() => expect(onClose).toHaveBeenCalledTimes(1), { timeout: 3000 });
    const reader = jest.spyOn(AccessibilityInfo, 'isScreenReaderEnabled').mockResolvedValue(true);
    const waiting = jest.fn();
    await render(<Banner title="Saved" closeAfter={300} onClose={waiting} />, { audience: 'adult' });
    await act(() => new Promise((done) => setTimeout(done, 900)));
    expect(waiting).not.toHaveBeenCalled();
    reader.mockResolvedValue(false);
  });

  it('çocuk ekranında süre çizgisi çizilmez', async () => {
    const { queryByTestId } = await render(<Banner title="Saved" closeAfter={9000} />);
    expect(queryByTestId('time-line', { includeHiddenElements: true })).toBeNull();
  });

  it('süre 0 verilince çizgi de sayı da çizilmez', async () => {
    const { queryByTestId, queryByText } = await render(<Banner title="Saved" closeAfter={0} />, { audience: 'adult' });
    expect(queryByTestId('time-line', { includeHiddenElements: true })).toBeNull();
    expect(queryByText('0')).toBeNull();
  });
});
