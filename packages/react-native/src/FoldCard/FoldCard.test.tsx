import { act, userEvent } from '@testing-library/react-native';
import { AccessibilityInfo } from 'react-native';
import { render } from '../../test/render.tsx';
import { RevealContext } from '../internal/screen.ts';
import { Text } from '../Text/Text.tsx';
import { TextField } from '../TextField/TextField.tsx';
import { FoldCard } from './FoldCard.tsx';

const adult = { audience: 'adult' } as const;
const still = { ...adult, motion: 'reduce' } as const;
const reveal = jest.fn();
const onOpenChange = jest.fn();
const card = (open: boolean) => (
  <RevealContext value={reveal}>
    <FoldCard label="Class 4B" summary={['First words', 'Autumn term']} open={open} onOpenChange={onOpenChange} below={<Text>{open ? 'Delete the class' : 'RIVER 27'}</Text>}>
      <TextField label="Class name" defaultValue="Class 4B" />
    </FoldCard>
  </RevealContext>
);
const after = (ms: number) => act(() => jest.advanceTimersByTimeAsync(ms));
/** Okuyucunun imlecinin gittiği öğelerin adları. */
const named = (focus: jest.SpyInstance) => focus.mock.calls.map(([target]) => (target as { props: { 'aria-label': string } }).props['aria-label']);

describe('FoldCard', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    reveal.mockClear();
    onOpenChange.mockClear();
  });
  afterEach(() => jest.useRealTimers());

  it('katlıyken özet ve "Change" okunur, içerik saklanır; açılınca tersi olur', async () => {
    const { getByRole, getByLabelText, queryByLabelText, queryByRole, update } = await render(card(false), still);
    expect(getByLabelText('Class 4B, First words, Autumn term')).toBeVisible();
    expect(queryByLabelText('Class name')).toBeNull();
    await userEvent.setup({ advanceTimers: jest.advanceTimersByTime }).press(getByRole('button', { name: 'Change Class 4B' }));
    expect(onOpenChange.mock.calls).toEqual([[true]]);
    // Denetimlidir: ekran vermeden açılmaz.
    expect(queryByLabelText('Class name')).toBeNull();
    await update(card(true));
    expect(getByLabelText('Class name')).toHaveProp('value', 'Class 4B');
    expect(queryByRole('button', { name: 'Change Class 4B' })).toBeNull();
  });

  it('katlanan içerik sayfada kalır: yazılanlar yerindedir', async () => {
    const { getByLabelText, update } = await render(card(true), still);
    await userEvent.setup({ advanceTimers: jest.advanceTimersByTime }).type(getByLabelText('Class name'), ' and 4C');
    await update(card(false));
    await after(500);
    await update(card(true));
    expect(getByLabelText('Class name')).toHaveProp('value', 'Class 4B and 4C');
  });

  it('altındaki eskisi solana kadar durur, yenisi onun ardından gelir', async () => {
    const { getByText, queryByText, update } = await render(card(false), adult);
    await update(card(true));
    // Solan görüntü okunmaz.
    expect(queryByText('RIVER 27')).toBeNull();
    expect(getByText('RIVER 27', { includeHiddenElements: true })).toBeTruthy();
    expect(queryByText('Delete the class', { includeHiddenElements: true })).toBeNull();
    await after(160);
    expect(getByText('Delete the class')).toBeVisible();
    expect(queryByText('RIVER 27', { includeHiddenElements: true })).toBeNull();
  });

  it('azaltılmış harekette hiçbir şey beklenmez', async () => {
    const { getByText, queryByText, update } = await render(card(false), still);
    await update(card(true));
    expect(getByText('Delete the class')).toBeVisible();
    expect(queryByText('RIVER 27', { includeHiddenElements: true })).toBeNull();
  });

  it('katlanma bitince okuyucunun imleci görünen yüze geçer, satır görünür yere gelir', async () => {
    const focus = jest.spyOn(AccessibilityInfo, 'sendAccessibilityEvent').mockClear().mockImplementation(() => {});
    const { update } = await render(card(true), adult);
    await after(500);
    // Ekranla birlikte gelen kart odağı almaz.
    expect(focus).not.toHaveBeenCalled();
    await update(card(false));
    await after(300);
    expect(focus).not.toHaveBeenCalled();
    await after(100);
    expect(named(focus)).toEqual(['Class 4B, First words, Autumn term']);
    expect(reveal).toHaveBeenCalledTimes(1);
    await update(card(true));
    await after(400);
    expect(named(focus).at(-1)).toBe('Class 4B');
    // Açılan kart sayfayı kaydırmaz: basılan satır zaten görünüyordu.
    expect(reveal).toHaveBeenCalledTimes(1);
    focus.mockRestore();
  });
});
