import { fireEvent, userEvent } from '@testing-library/react-native';
import { StyleSheet } from 'react-native';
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

  it('verilmeyen parça çizilmez', async () => {
    const { queryByRole, getByText } = await render(<Footer legal="Version 1.4" />, adult);
    expect(queryByRole('heading')).toBeNull();
    expect(queryByRole('img')).toBeNull();
    expect(getByText('Version 1.4')).toBeTruthy();
  });
});
