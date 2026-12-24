import { fireEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { Text } from '../Text/Text.tsx';
import { ScrollArea } from './ScrollArea.tsx';

const opacities = (node: { children: unknown[] }) => (node.children.slice(1) as { props: { style: unknown } }[]).map((edge) => (Object.assign({}, ...[edge.props.style].flat(Infinity)) as { opacity: number }).opacity);

describe('ScrollArea', () => {
  it('adını çevre taşır, yükseklik sınırlıdır', async () => {
    const { getByLabelText } = await render(
      <ScrollArea label="Word list" maxHeight="sm">
        <Text>Bridge</Text>
      </ScrollArea>,
    );
    const area = getByLabelText('Word list');
    expect(area.children[0]).toHaveStyle({ maxHeight: 200 });
  });

  it('devamı olan ucu çizgiyle gösterir', async () => {
    const { getByLabelText } = await render(
      <ScrollArea label="Word list">
        <Text>Bridge</Text>
      </ScrollArea>,
    );
    const area = getByLabelText('Word list');
    const view = area.children[0] as Parameters<typeof fireEvent>[0];
    await fireEvent(view, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 300, height: 320 } } });
    await fireEvent(view, 'contentSizeChange', 300, 900);
    expect(opacities(area)).toEqual([0, 1]);
    await fireEvent(view, 'scroll', { nativeEvent: { contentOffset: { x: 0, y: 580 } } });
    expect(opacities(area)).toEqual([1, 0]);
  });
});
