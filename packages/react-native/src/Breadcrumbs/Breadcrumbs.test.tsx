import { userEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { Breadcrumbs } from './Breadcrumbs.tsx';

const user = userEvent.setup();
const items = ['Reports', 'Class 4B', 'Deniz'].map((label) => ({ id: label, label }));

describe('Breadcrumbs', () => {
  it('bir üst sayfaya döner ve nereye dönüldüğü okunur', async () => {
    const onPress = jest.fn();
    const { getByRole, getByText, queryByText, onSound } = await render(<Breadcrumbs items={items} onPress={onPress} />, { audience: 'adult' });
    expect(getByText('Class 4B')).toBeTruthy();
    expect(queryByText('Reports')).toBeNull();
    await user.press(getByRole('button', { name: 'Back to Class 4B' }));
    expect(onPress.mock.calls).toEqual([['Class 4B']]);
    expect(onSound).toHaveBeenCalledWith('back');
  });

  it('üstte sayfa yoksa çizilmez', async () => {
    const { queryByRole } = await render(<Breadcrumbs items={items.slice(0, 1)} />, { audience: 'adult' });
    expect(queryByRole('button')).toBeNull();
  });
});
