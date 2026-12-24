import { StyleSheet } from 'react-native';
import { render } from '../../test/render.tsx';
import { TaskStars } from './TaskStars.tsx';

describe('TaskStars', () => {
  it('kazanılan yıldızı söyler', async () => {
    const { getByRole, update } = await render(<TaskStars value={3} />);
    expect(getByRole('img', { name: '3 stars' })).toBeOnTheScreen();
    await update(<TaskStars value={1} animated />);
    expect(getByRole('img', { name: '1 star' })).toBeOnTheScreen();
  });

  it('dolu yıldız kadar dolu katman çizer, dördü de yerinde durur', async () => {
    const { getByTestId } = await render(<TaskStars value={3} size="lg" testID="stars" />);
    const stars = getByTestId('stars').children as unknown as { children: unknown[]; props: { style: unknown } }[];
    expect(stars.map((star) => star.children.length)).toEqual([2, 2, 2, 1]);
    expect(StyleSheet.flatten(stars[0]!.props.style as object)).toMatchObject({ width: 56 });
  });
});
