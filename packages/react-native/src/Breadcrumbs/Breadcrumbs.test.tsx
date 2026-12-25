import { userEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { Stack } from '../Stack/Stack.tsx';
import { Breadcrumbs } from './Breadcrumbs.tsx';

const user = userEvent.setup();
const items = ['Reports', 'Class 4B', 'Deniz'].map((label) => ({ id: label, label }));

describe('Breadcrumbs', () => {
  it('bir üst sayfaya döner ve nereye dönüldüğü okunur', async () => {
    const onPress = jest.fn();
    const { getByRole, getByText, queryByText, play } = await render(<Breadcrumbs items={items} onPress={onPress} />, { audience: 'adult' });
    expect(getByText('Class 4B')).toBeTruthy();
    expect(queryByText('Reports')).toBeNull();
    await user.press(getByRole('button', { name: 'Back to Class 4B' }));
    expect(onPress.mock.calls).toEqual([['Class 4B']]);
    expect(play).toHaveBeenCalledWith('back');
  });

  it('ad kabın bütün enini kullanır; yalnızca hizalı dizide sınırı vardır', async () => {
    const page = await render(<Breadcrumbs items={items} />, { audience: 'adult' });
    expect(styleOf(page.getByRole('button')).maxWidth).toBeUndefined();
    await page.unmount();
    const { getByRole } = await render(<Stack align="center"><Breadcrumbs items={items} /></Stack>, { audience: 'adult' });
    expect(styleOf(getByRole('button')).maxWidth).toBe('100%');
  });

  it('üstte sayfa yoksa çizilmez', async () => {
    const { queryByRole } = await render(<Breadcrumbs items={items.slice(0, 1)} />, { audience: 'adult' });
    expect(queryByRole('button')).toBeNull();
  });
});
