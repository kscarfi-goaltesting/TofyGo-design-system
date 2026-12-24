import { AccessibilityInfo } from 'react-native';
import { userEvent, waitFor } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { HintButton } from './HintButton.tsx';

const hint = 'Look at the sky in the picture.';
const label = `Tofy says: ${hint}`;

describe('HintButton', () => {
  it('basınca ipucu gelir ve duyurulur, yeniden basınca gider', async () => {
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockImplementation(() => {});
    const onOpenChange = jest.fn();
    const { getByRole, getByLabelText, queryByLabelText } = await render(<HintButton hint={hint} onOpenChange={onOpenChange} />);
    expect(queryByLabelText(label)).toBeNull();
    await userEvent.press(getByRole('button', { name: 'Show a hint' }));
    expect(getByLabelText(label)).toBeOnTheScreen();
    expect(say).toHaveBeenCalledWith(label, { queue: true });
    await userEvent.press(getByRole('button', { name: 'Hide the hint' }));
    await waitFor(() => expect(queryByLabelText(label, { includeHiddenElements: true })).toBeNull());
    expect(onOpenChange.mock.calls).toEqual([[true], [false]]);
    say.mockRestore();
  });

  it('kapalıyken açılmaz', async () => {
    const { getByRole, queryByLabelText } = await render(<HintButton hint={hint} disabled />);
    await userEvent.press(getByRole('button'));
    expect(queryByLabelText(label)).toBeNull();
  });

  it('dışarıdan yönetilince uygulamanın dediğini gösterir', async () => {
    const { getByRole, queryByLabelText, update } = await render(<HintButton hint={hint} open={false} />);
    await userEvent.press(getByRole('button'));
    expect(queryByLabelText(label)).toBeNull();
    await update(<HintButton hint={hint} open />);
    expect(queryByLabelText(label)).not.toBeNull();
  });
});
