import type { ReactElement } from 'react';
import { act, userEvent } from '@testing-library/react-native';
import { AccessibilityInfo } from 'react-native';
import { render } from '../../test/render.tsx';
import { Calendar } from '../Calendar/Calendar.tsx';
import { Skeleton } from '../Skeleton/Skeleton.tsx';
import { Spinner } from '../Spinner/Spinner.tsx';
import { Table } from '../Table/Table.tsx';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden.tsx';

/** iOS'ta canlı bölge yoktur (testin telefonu iPhone'dur): değişen yazı ayrıca söylenir, ilk çizilen söylenmez. */
describe('Canlı bölge iOS’ta da okunur', () => {
  const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions');
  const user = userEvent.setup();
  beforeEach(() => say.mockClear());
  afterEach(() => jest.useRealTimers());

  it('Calendar yeni ayın adını söyler', async () => {
    const { getByRole } = await render(<Calendar label="Report day" defaultValue="2026-12-31" />, { audience: 'adult' });
    expect(say).not.toHaveBeenCalled();
    await user.press(getByRole('button', { name: 'Next month' }));
    expect(say.mock.calls).toEqual([['January 2027', { queue: true }]]);
  });

  it('Table seçilen satır sayısını söyler', async () => {
    const table = (selected: string[]) => (
      <Table caption="Word lists" columns={[{ id: 'name', header: 'Word list', cell: (row: { id: string }) => row.id, primary: true }]} rows={[{ id: 'Animals' }]} rowId={(row) => row.id} rowLabel={(row) => row.id} selected={selected} onSelectedChange={() => {}} />
    );
    const { update } = await render(table([]), { audience: 'adult' });
    expect(say).not.toHaveBeenCalled();
    await update(table(['Animals']));
    expect(say.mock.calls).toEqual([['1 row selected', { queue: true }]]);
  });

  it.each<[string, ReactElement]>([
    ['Skeleton', <Skeleton key="s" label="Getting the words…" />],
    ['Spinner', <Spinner key="p" label="Getting the words…" />],
  ])('%s belirince ne beklendiğini söyler', async (_, ui) => {
    jest.useFakeTimers();
    await render(ui);
    expect(say).not.toHaveBeenCalled();
    await act(async () => jest.advanceTimersByTime(1000));
    expect(say.mock.calls).toEqual([['Getting the words…', { queue: true }]]);
  });

  it('VisuallyHidden acil olanı araya girerek söyler', async () => {
    const { update } = await render(<VisuallyHidden live="assertive">One</VisuallyHidden>);
    await update(<VisuallyHidden live="assertive">Two</VisuallyHidden>);
    expect(say.mock.calls).toEqual([['Two', { queue: false }]]);
  });
});
