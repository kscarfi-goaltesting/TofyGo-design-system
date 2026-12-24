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

  it('şehir damgasını, nesne verilirse nesneyi çizer', async () => {
    const screen = await render(<Avatar name="Mira" city="istanbul" />);
    expect(images(screen)).toHaveLength(1);
    expect(screen.queryByText('M')).toBeNull();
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
});
