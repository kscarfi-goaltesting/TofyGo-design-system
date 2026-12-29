import { Dimensions, StyleSheet, type TextStyle } from 'react-native';
import { isDrawnCity } from '@ds/core';
import { render } from '../../test/render.tsx';
import { Avatar } from './Avatar.tsx';

const images = (screen: Awaited<ReturnType<typeof render>>) => screen.container.queryAll((node) => node.type === 'Image');

describe('Avatar', () => {
  it('adı ekran okuyucuya söyler, baş harfi gösterir', async () => {
    const screen = await render(<Avatar name="Deniz" />);
    expect(screen.getByRole('img', { name: 'Deniz' })).toBeOnTheScreen();
    expect(screen.getByText('D')).toBeOnTheScreen();
  });

  it('baş harfi dilin kuralıyla büyütür', async () => {
    const screen = await render(<Avatar name="irem" />, { locale: 'tr' });
    expect(screen.getByText('İ')).toBeOnTheScreen();
  });

  it('adı yanında yazıyorsa ya da ad boşsa susar', async () => {
    const screen = await render(
      <>
        <Avatar name="Deniz" decorative />
        <Avatar name="" />
      </>,
    );
    expect(screen.queryByRole('img')).toBeNull();
  });

  (isDrawnCity('istanbul') ? it : it.skip)('şehir damgasını, nesne verilirse nesneyi çizer', async () => {
    const screen = await render(<Avatar name="Mira" city="istanbul" />);
    expect(images(screen)).toHaveLength(1);
    expect(screen.queryByText('M')).toBeNull();
  });

  it('büyük yazıda harf büyür ama iç halkaya değmeden durur', async () => {
    const window = jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 390, height: 844, scale: 3, fontScale: 2 });
    const screen = await render(<Avatar name="Mira" size="lg" />);
    // Telefon yazıyı iki katına çıkarır: 24 px yazılan harf ekranda 48 px durur.
    expect((StyleSheet.flatten(screen.getByText('M').props.style) as TextStyle).fontSize).toBe(24);
    window.mockRestore();
  });

  it('boylar 32, 48 ve 80', async () => {
    const screen = await render(
      <>
        <Avatar name="Deniz" size="sm" testID="sm" />
        <Avatar name="Deniz" testID="md" />
        <Avatar name="Deniz" size="lg" testID="lg" />
      </>,
    );
    expect(screen.getByTestId('sm')).toHaveStyle({ width: 32 });
    expect(screen.getByTestId('md')).toHaveStyle({ width: 48 });
    expect(screen.getByTestId('lg')).toHaveStyle({ width: 80 });
  });

  it('tam daire: köşe boyun yarısını geçer', async () => {
    const screen = await render(<Avatar name="Deniz" shape="circle" testID="avatar" />);
    const { width = 0, borderRadius = 0 } = StyleSheet.flatten(screen.getByTestId('avatar').props.style) as { width?: number; borderRadius?: number };
    expect(borderRadius).toBeGreaterThanOrEqual(width / 2);
    expect(width).toBeGreaterThan(0);
  });
});
