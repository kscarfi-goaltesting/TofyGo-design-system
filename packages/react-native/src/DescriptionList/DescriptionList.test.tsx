import { fireEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { DescriptionList } from './DescriptionList.tsx';

const items = [
  { id: 'class', term: 'Class', description: 'Class 4A' },
  { id: 'teacher', term: 'Teacher', description: null },
];

describe('DescriptionList', () => {
  it('ad ve değer tek durakta okunur, boş değer yazıyla söylenir', async () => {
    const screen = await render(<DescriptionList items={items} />, { audience: 'adult' });
    expect(screen.getByText('Class').parent).toBe(screen.getByText('Class 4A').parent);
    expect(screen.getByText('Class').parent!.props.accessible).toBe(true);
    expect(screen.getByText('Not added yet')).toBeOnTheScreen();
  });

  it('dar kapta alt alta, geniş kapta yan yana', async () => {
    const screen = await render(<DescriptionList items={items} testID="list" />, { audience: 'adult' });
    const layout = (width: number) => fireEvent(screen.getByTestId('list'), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: 100 } } });
    await layout(320);
    expect(screen.getByText('Class').parent).toHaveStyle({ flexDirection: 'column' });
    await layout(600);
    expect(screen.getByText('Class').parent).toHaveStyle({ flexDirection: 'row' });
  });
});
