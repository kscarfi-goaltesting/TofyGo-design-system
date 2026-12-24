import { fireEvent, userEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { Pagination } from './Pagination.tsx';

const user = userEvent.setup();
const adult = { audience: 'adult' } as const;
const layout = (width: number) => ({ nativeEvent: { layout: { x: 0, y: 0, width, height: 48 } } });

describe('Pagination', () => {
  it('dar kapta "3 / 12" ve iki ok vardır', async () => {
    const onChange = jest.fn();
    const { getByRole, getByText, getByTestId, queryByRole } = await render(<Pagination testID="pages" label="Reports" page={3} pageCount={12} onChange={onChange} />, adult);
    await fireEvent(getByTestId('pages'), 'layout', layout(340));
    expect(getByText('3 / 12')).toBeTruthy();
    expect(queryByRole('button', { name: 'Page 4' })).toBeNull();
    await user.press(getByRole('button', { name: 'Next page' }));
    expect(onChange).toHaveBeenCalledWith(4);
  });

  it('geniş kapta numaralar görünür, bulunulan sayfa seçilidir', async () => {
    const onChange = jest.fn();
    const { getByRole, getByTestId } = await render(<Pagination testID="pages" label="Reports" page={3} pageCount={12} onChange={onChange} />, adult);
    await fireEvent(getByTestId('pages'), 'layout', layout(800));
    expect(getByRole('button', { name: 'Page 3 of 12' })).toBeSelected();
    await user.press(getByRole('button', { name: 'Page 3 of 12' }));
    expect(onChange).not.toHaveBeenCalled();
    await user.press(getByRole('button', { name: 'Page 12' }));
    expect(onChange).toHaveBeenCalledWith(12);
  });

  it('sınırda ok kapanır, tek sayfada çizilmez', async () => {
    const { getByRole, queryByRole, update } = await render(<Pagination label="Reports" page={1} pageCount={12} onChange={() => {}} />, adult);
    expect(getByRole('button', { name: 'Previous page' })).toBeDisabled();
    await update(<Pagination label="Reports" page={1} pageCount={1} onChange={() => {}} />);
    expect(queryByRole('button', { name: 'Previous page' })).toBeNull();
  });
});
