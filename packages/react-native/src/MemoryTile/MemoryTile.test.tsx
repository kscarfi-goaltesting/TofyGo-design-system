import { userEvent, waitFor } from '@testing-library/react-native';
import { AccessibilityInfo } from 'react-native';
import { render } from '../../test/render.tsx';
import { MemoryTile, type MemoryTileProps } from './MemoryTile.tsx';

const user = userEvent.setup();
const tile = (props: Partial<MemoryTileProps>) => <MemoryTile text="key" word="key" position="Card 3 of 8" status="hidden" onPress={() => {}} {...props} />;

describe('MemoryTile', () => {
  it('kapalı taş kelimesini söylemez, yalnızca yerini söyler', async () => {
    const { getByRole, queryByText } = await render(tile({}));
    expect(getByRole('button', { name: 'Card 3 of 8, closed' })).toBeTruthy();
    expect(queryByText('key', { includeHiddenElements: false })).toBeNull();
  });

  it('dokununca açılmak ister, açık taş yeniden basılmaz', async () => {
    const onPress = jest.fn();
    const { getByRole, onSound, update } = await render(tile({ onPress }));
    await user.press(getByRole('button'));
    expect(onSound).toHaveBeenCalledWith('card-flip');
    await update(tile({ onPress, status: 'flipped' }));
    await user.press(getByRole('button', { name: 'key, Card 3 of 8' }));
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(getByRole('button')).toBeDisabled();
  });

  it('eşleşince çift bir kez duyurulur', async () => {
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockImplementation(() => {});
    const { getByRole, onSound, update } = await render(tile({}));
    await update(tile({ status: 'matched' }));
    expect(getByRole('button', { name: 'key, pair found' })).toBeTruthy();
    await waitFor(() => expect(onSound.mock.calls).toEqual([['match']]));
    expect(say.mock.calls.map(([text]) => text)).toEqual(['key, pair found']);
    say.mockRestore();
  });

  it('önce açılmış olan eş sessizce basar', async () => {
    const { getByRole, onSound, update } = await render(tile({ status: 'flipped' }));
    await update(tile({ status: 'matched' }));
    expect(getByRole('button', { name: 'key, pair found' })).toBeTruthy();
    expect(onSound).not.toHaveBeenCalled();
  });
});
