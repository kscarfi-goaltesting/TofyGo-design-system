import { useEffect } from 'react';
import { fireEvent, userEvent } from '@testing-library/react-native';
import { StyleSheet, Text } from 'react-native';
import { render } from '../../test/render.tsx';
import { Footer } from './Footer.tsx';

const user = userEvent.setup();
const groups = [
  { title: 'For parents', links: [{ label: 'Privacy notice', href: 'https://example.com/privacy' }, { label: 'Help', onPress: () => {} }] },
  { title: 'For schools', links: [{ label: 'Class reports', onPress: () => {} }] },
];
const adult = { audience: 'adult' } as const;
const width = (value: number) => ({ nativeEvent: { layout: { width: value, height: 600, x: 0, y: 0 } } });

describe('Footer', () => {
  it('her öbeğin başlığı ve bağlantıları vardır; dış bağlantı bunu söyler', async () => {
    const { getByRole, getByText } = await render(<Footer logo groups={groups} legal="© 2026" />, adult);
    expect(getByRole('heading', { name: 'For parents' })).toBeTruthy();
    expect(getByRole('heading', { name: 'For schools' })).toBeTruthy();
    expect(getByRole('link', { name: /^Privacy notice, / })).toBeTruthy();
    expect(getByRole('img')).toBeTruthy();
    expect(getByText('© 2026')).toBeTruthy();
  });

  it('bağlantı uygulamanın içinde bir ekran açar', async () => {
    const onPress = jest.fn();
    const { getByRole } = await render(<Footer groups={[{ title: 'Legal', links: [{ label: 'Terms', onPress }] }]} />, adult);
    await user.press(getByRole('link', { name: 'Terms' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('geniş kapta logo yan sütuna geçer, dar kapta üstte kalır', async () => {
    const { getByTestId, getByRole } = await render(<Footer testID="end" logo groups={groups} />, adult);
    const row = () => StyleSheet.flatten(getByRole('img').parent!.parent!.props.style).flexDirection;
    await fireEvent(getByTestId('end'), 'layout', width(390));
    expect(row()).toBeUndefined();
    await fireEvent(getByTestId('end'), 'layout', width(1024));
    expect(row()).toBe('row');
  });

  it('geniş kapta hak satırı seçimin soluna geçer, seçim kaldığı yerden sürer', async () => {
    const born = jest.fn();
    function Choice() {
      useEffect(() => born(), []);
      return <Text>Language</Text>;
    }
    const { getByTestId, getByText } = await render(<Footer testID="end" logo groups={groups} legal="© 2026"><Choice /></Footer>, adult);
    const order = () => getByText('© 2026').parent!.children.map((part) => (typeof part === 'object' && part.queryAll(({ props }) => props.children === 'Language', { matchDeepestOnly: false }).length > 0 ? 'seçim' : 'hak'));
    await fireEvent(getByTestId('end'), 'layout', width(390));
    expect(order()[0]).toBe('seçim');
    await fireEvent(getByTestId('end'), 'layout', width(1024));
    expect(order()).toEqual(['hak', 'seçim']);
    expect(born).toHaveBeenCalledTimes(1);
  });

  it('verilmeyen parça çizilmez', async () => {
    const { queryByRole, getByText } = await render(<Footer legal="Version 1.4" />, adult);
    expect(queryByRole('heading')).toBeNull();
    expect(queryByRole('img')).toBeNull();
    expect(getByText('Version 1.4')).toBeTruthy();
  });
});
