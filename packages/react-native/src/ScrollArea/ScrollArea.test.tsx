import { fireEvent } from '@testing-library/react-native';
import { StyleSheet, type ViewStyle } from 'react-native';
import { getTokens } from '@ds/tokens/native';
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

  it.each(['vertical', 'horizontal'] as const)('kenardaki parça kesilmez, içerik yerinden oynamaz: %s', async (orientation) => {
    const { getByLabelText } = await render(
      <ScrollArea label="Word list" orientation={orientation}>
        <Text>Bridge</Text>
      </ScrollArea>,
    );
    const [view] = getByLabelText('Word list').children as { props: object }[];
    const { style, contentContainerStyle } = view!.props as Record<string, ViewStyle>;
    const [box, inner] = [StyleSheet.flatten(style), StyleSheet.flatten(contentContainerStyle)] as Record<string, number>[];
    const { offset, lineWidth, listItem } = getTokens();
    const ring = offset.focus + lineWidth.focus;
    // Satırın seçili zemini iki yana taşar, halkası onun da dışındadır.
    expect(inner).toMatchObject({ paddingVertical: ring, paddingHorizontal: orientation === 'vertical' ? listItem.bleed + ring : ring });
    expect([box!.marginVertical! + inner!.paddingVertical!, box!.marginStart! + inner!.paddingHorizontal!]).toEqual([0, 0]);
  });

  it('klavye odağında halkası içeriğin üstünde durur, devam çizgisi çekilir; içindekinin odağı sayılmaz', async () => {
    const { getByLabelText } = await render(
      <ScrollArea label="Word list">
        <Text>Bridge</Text>
      </ScrollArea>,
    );
    const area = getByLabelText('Word list');
    const view = area.children[0] as Parameters<typeof fireEvent>[0];
    await fireEvent(view, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 300, height: 320 } } });
    await fireEvent(view, 'contentSizeChange', 300, 900);
    await fireEvent(view, 'focus', { target: 'word', currentTarget: 'list' });
    expect(area.children).toHaveLength(3);
    await fireEvent(view, 'focus', { target: 'list', currentTarget: 'list' });
    expect(opacities(area).slice(0, 2)).toEqual([0, 0]);
    const { border, lineWidth } = getTokens();
    expect(area.children.at(-1)).toHaveStyle({ borderColor: border.focus, borderWidth: lineWidth.focus, pointerEvents: 'none' });
    await fireEvent(view, 'blur');
    expect(area.children).toHaveLength(3);
  });
});
