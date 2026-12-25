import { StyleSheet, type TextStyle } from 'react-native';
import { render } from '../../test/render.tsx';
import { AvatarGroup } from './AvatarGroup.tsx';

const people = ['Deniz', 'Mira', 'Ada', 'Emre', 'Lina'].map((name) => ({ id: name, name }));

describe('AvatarGroup', () => {
  it('tek durakta adıyla ve kişileriyle okunur', async () => {
    const screen = await render(<AvatarGroup label="Class 4A" avatars={people} max={2} />, { audience: 'adult' });
    expect(screen.getByRole('img', { name: 'Class 4A: Deniz, Mira and 3 more people' })).toBeOnTheScreen();
    expect(screen.getByText('+3')).toBeOnTheScreen();
  });

  it('herkes sığıyorsa sayı yazmaz', async () => {
    const screen = await render(<AvatarGroup label="Family" avatars={people.slice(0, 2)} />, { audience: 'adult' });
    expect(screen.getByRole('img', { name: 'Family: Deniz and Mira' })).toBeOnTheScreen();
    expect(screen.queryByText(/^\+/)).toBeNull();
  });

  it.each(['sm', 'md', 'lg'] as const)('%s boyda sayı yanındaki harfin yanında küçük kalmaz', async (size) => {
    const screen = await render(<AvatarGroup label="Class 4A" avatars={people} max={2} size={size} />, { audience: 'adult' });
    const typeOf = (text: string) => (StyleSheet.flatten(screen.getByText(text, { includeHiddenElements: true }).props.style) as TextStyle).fontSize!;
    expect(typeOf('+3')).toBeGreaterThan(typeOf('D') * 0.75);
  });
});
