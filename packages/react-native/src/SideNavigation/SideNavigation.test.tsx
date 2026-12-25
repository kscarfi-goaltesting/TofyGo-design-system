import { fireEvent, userEvent } from '@testing-library/react-native';
import { StyleSheet, View } from 'react-native';
import { ChartIcon, ClassIcon } from '@ds/icons';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { Text } from '../Text/Text.tsx';
import { SideNavigation } from './SideNavigation.tsx';

const user = userEvent.setup();
const items = [
  { id: 'class', label: 'Class 4B', icon: ClassIcon },
  { id: 'reports', label: 'Reports', icon: ChartIcon, notice: 'New report' },
];

describe('SideNavigation', () => {
  it('seçince haber verir; daraltma butonu yalnızca istenirse çıkar', async () => {
    const onChange = jest.fn();
    const { getByRole, queryByRole } = await render(<SideNavigation items={items} value="class" onChange={onChange} />);
    expect(getByRole('tab', { name: 'Class 4B' })).toBeSelected();
    await user.press(getByRole('tab', { name: 'Reports, New report' }));
    expect(onChange.mock.calls).toEqual([['reports']]);
    expect(queryByRole('button', { name: 'Make the menu narrow' })).toBeNull();
  });

  it('daralınca kelimeler gizlenir ama okunur, alt bölüm kapanır', async () => {
    const onCollapsedChange = jest.fn();
    const { getByRole, queryByText, getByText } = await render(<SideNavigation items={items} value="class" footer={<Text>24 children</Text>} onCollapsedChange={onCollapsedChange} />);
    await user.press(getByRole('button', { name: 'Make the menu narrow' }));
    expect(onCollapsedChange.mock.calls).toEqual([[true]]);
    expect(queryByText('Reports')).toBeNull();
    expect(queryByText('24 children')).toBeNull();
    expect(getByRole('tab', { name: 'Reports, New report' })).toBeTruthy();
    await user.press(getByRole('button', { name: 'Make the menu wide' }));
    expect(getByText('24 children')).toBeTruthy();
  });

  it('dar menüde basılı tutunca ad açılır, sayfa değişmez', async () => {
    const onChange = jest.fn();
    const { getByRole, findByText } = await render(<SideNavigation items={items} value="class" onChange={onChange} defaultCollapsed />);
    await user.longPress(getByRole('tab', { name: 'Class 4B' }));
    expect(await findByText('Class 4B')).toBeTruthy();
    expect(onChange).not.toHaveBeenCalled();
  });

  it('kaydırma çubuğu yalnızca sığmayan menüde çizilir', async () => {
    const { getByTestId } = await render(<SideNavigation items={items} value="class" testID="menu" />);
    const view = getByTestId('menu').children[0] as Parameters<typeof fireEvent>[0];
    await fireEvent(view, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 280, height: 500 } } });
    // Telefonun piksel yuvarlaması: menü sığar, içi yine de yarım piksel uzundur.
    await fireEvent(view, 'contentSizeChange', 280, 500.4);
    expect(view).toHaveProp('showsVerticalScrollIndicator', false);
    await fireEvent(view, 'contentSizeChange', 280, 900);
    expect(view).toHaveProp('showsVerticalScrollIndicator', true);
  });

  it('alt bölüm ikonlarla aynı çizgide başlar', async () => {
    const { getByTestId, getByRole } = await render(<SideNavigation size="md" items={items} value="class" footer={<View testID="foot" />} />);
    expect(StyleSheet.flatten(getByTestId('foot').parent!.props.style as never as { paddingHorizontal: number }).paddingHorizontal).toBe(styleOf(getByRole('tab', { name: 'Class 4B' })).paddingHorizontal);
  });

  it('öğelerin arasında 8 nokta kalır', async () => {
    const { getByLabelText } = await render(<SideNavigation items={items} value="class" />);
    expect(StyleSheet.flatten(getByLabelText('Main').props.style)).toMatchObject({ gap: 8 });
  });
});
