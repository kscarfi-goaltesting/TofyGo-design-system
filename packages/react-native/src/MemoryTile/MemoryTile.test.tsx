import { userEvent, waitFor } from '@testing-library/react-native';
import { AccessibilityInfo, Dimensions } from 'react-native';
import { render } from '../../test/render.tsx';
import { MemoryTile, type MemoryTileProps } from './MemoryTile.tsx';

const user = userEvent.setup();
const tile = (props: Partial<MemoryTileProps>) => <MemoryTile text="key" word="key" position={{ value: 3, total: 8 }} status="hidden" onPress={() => {}} {...props} />;

describe('MemoryTile', () => {
  it('kapalı taş kelimesini söylemez, yalnızca yerini söyler', async () => {
    const { getByRole, queryByText } = await render(tile({}));
    expect(getByRole('button', { name: 'Card 3 of 8, closed' })).toBeTruthy();
    expect(queryByText('key', { includeHiddenElements: false })).toBeNull();
  });

  it('en geniş hâli yazıyla birlikte büyür: tek sütuna inen ızgarada da gözünü doldurur', async () => {
    const window = jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 390, height: 844, scale: 3, fontScale: 2 });
    const { getByRole } = await render(tile({}));
    // Eni veren kutu basılan taşın iki üstündedir.
    expect(getByRole('button').parent!.parent!).toHaveStyle({ width: 400, maxWidth: '100%' });
    window.mockRestore();
  });

  it('sırasında daha uzun bir taş varsa onun boyuna uzar', async () => {
    const { getByRole } = await render(tile({}));
    const card = getByRole('button');
    for (const part of [card, card.parent!]) expect(part).toHaveStyle({ flexGrow: 1 });
  });

  it('dokununca açılmak ister, açık taş yeniden basılmaz', async () => {
    const onPress = jest.fn();
    const { getByRole, play, update } = await render(tile({ onPress }));
    await user.press(getByRole('button'));
    expect(play).toHaveBeenCalledWith('card-flip');
    await update(tile({ onPress, status: 'flipped' }));
    await user.press(getByRole('button', { name: 'key, Card 3 of 8' }));
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(getByRole('button')).toBeDisabled();
  });

  it('eşleşince çift bir kez duyurulur', async () => {
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockImplementation(() => {});
    const { getByRole, play, update } = await render(tile({}));
    await update(tile({ status: 'matched' }));
    expect(getByRole('button', { name: 'key, pair found' })).toBeTruthy();
    await waitFor(() => expect(play.mock.calls).toEqual([['match']]));
    expect(say.mock.calls.map(([text]) => text)).toEqual(['key, pair found']);
    say.mockRestore();
  });

  it('önce açılmış olan eş sessizce basar', async () => {
    const { getByRole, play, update } = await render(tile({ status: 'flipped' }));
    await update(tile({ status: 'matched' }));
    expect(getByRole('button', { name: 'key, pair found' })).toBeTruthy();
    expect(play).not.toHaveBeenCalled();
  });
});
