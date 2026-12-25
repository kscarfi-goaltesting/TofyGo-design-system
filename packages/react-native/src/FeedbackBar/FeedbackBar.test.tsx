import { hasCharacter } from '@ds/brand';
import { userEvent, waitFor } from '@testing-library/react-native';
import { AccessibilityInfo, Dimensions } from 'react-native';
import { render } from '../../test/render.tsx';
import { FeedbackBar } from './FeedbackBar.tsx';

const user = userEvent.setup();
const noop = () => {};

describe('FeedbackBar', () => {
  let say: jest.SpyInstance;
  beforeEach(() => {
    say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockImplementation(noop);
  });
  afterEach(() => say.mockRestore());

  it('kapalıyken yer tutmaz; gelince sonucu bir kez söyler, sesini ve titreşimini ister', async () => {
    const { queryByRole, getByRole, onSound, onHaptic, update } = await render(<FeedbackBar kind={null} onAction={noop} />);
    expect(queryByRole('button')).toBeNull();
    await update(<FeedbackBar kind="not-yet" onAction={noop} />);
    expect(getByRole('button', { name: 'Listen' })).toBeOnTheScreen();
    expect(say.mock.calls).toEqual([['Not yet. Listen once more.', { queue: true }]]);
    expect(onSound).toHaveBeenCalledWith('not-yet');
    expect(onHaptic).toHaveBeenCalledWith('not-yet');
  });

  it('aynı sonuç ikinci kez gelince yeniden söyler', async () => {
    const { update } = await render(<FeedbackBar kind="not-yet" playKey={1} onAction={noop} />);
    await update(<FeedbackBar kind="not-yet" playKey={2} onAction={noop} />);
    expect(say).toHaveBeenCalledTimes(2);
  });

  it('kapanırken son yazısıyla kalır, sonra gider', async () => {
    const { queryByText, update } = await render(<FeedbackBar kind="correct" onAction={noop} />);
    await update(<FeedbackBar kind={null} onAction={noop} />);
    expect(queryByText('Yes! That’s the one.', { includeHiddenElements: true })).toBeTruthy();
    await waitFor(() => expect(queryByText('Yes! That’s the one.', { includeHiddenElements: true })).toBeNull());
  });

  it('karakter yalnızca doğruda ve henüz değilde görünür', async () => {
    const { queryByTestId, update } = await render(<FeedbackBar kind="hint" message="It says “meow”." onAction={noop} />);
    expect(queryByTestId('lottie', { includeHiddenElements: true })).toBeNull();
    await update(<FeedbackBar kind="correct" onAction={noop} />);
    await waitFor(() => expect(queryByTestId('lottie', { includeHiddenElements: true }) !== null).toBe(hasCharacter));
  });

  it('işlem yalnızca uygulamanındır, buton ilk andan çalışır', async () => {
    const onAction = jest.fn();
    const { getByRole } = await render(<FeedbackBar kind="revealed" actionLabel="Go on" onAction={onAction} />);
    await user.press(getByRole('button', { name: 'Go on' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });

  it('yatay telefonda çubuk incelir ve tek satırda kalır', async () => {
    const size = jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 844, height: 390, scale: 3, fontScale: 1 });
    const styles = async () => {
      const { toJSON, unmount } = await render(<FeedbackBar kind="not-yet" onAction={noop} />);
      const drawn = JSON.stringify(toJSON());
      await unmount();
      return drawn;
    };
    expect(await styles()).toContain('"paddingTop":16,"paddingBottom":16');
    size.mockReturnValue({ width: 390, height: 844, scale: 3, fontScale: 1 });
    expect(await styles()).toContain('"paddingTop":24,"paddingBottom":24');
    size.mockRestore();
  });
});
