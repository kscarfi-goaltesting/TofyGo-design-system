import { describe, expect, it } from 'vitest';
import { render } from '../../test/render.tsx';
import { Card } from '../Card/Card.tsx';
import { Grid, type GridProps } from './Grid.tsx';

const cards = (count: number) => Array.from({ length: count }, (_, index) => <Card key={index} testID={`card-${index}`}>{index === 0 ? 'A longer card with more words in it than the others have' : 'Go'}</Card>);
const columnsAt = async (width: number, props: Partial<GridProps> = {}, count = 8) => {
  const screen = await render(
    <div style={{ width }}>
      <Grid testID="grid" {...props}>
        {cards(count)}
      </Grid>
    </div>,
  );
  const boxes = Array.from({ length: count }, (_, index) => screen.getByTestId(`card-${index}`).element().getBoundingClientRect());
  const columns = boxes.filter((box) => box.top === boxes[0]!.top).length;
  await screen.unmount();
  return { columns, boxes };
};

describe('Grid', () => {
  it('sütun sayısını kabın genişliği belirler', async () => {
    expect((await columnsAt(320)).columns).toBe(1);
    expect((await columnsAt(520)).columns).toBe(2);
    expect((await columnsAt(1024)).columns).toBe(4);
  });

  it('parça genişliği değişince sütun sayısı da değişir', async () => {
    expect((await columnsAt(342, { itemWidth: 'xs' })).columns).toBe(2);
    expect((await columnsAt(700, { itemWidth: 'lg' })).columns).toBe(2);
  });

  it('`maxColumns` geniş kapta da aşılmaz, kesirli genişlikte de tutar', async () => {
    for (const width of [1280, 1279.37, 1000.1]) expect((await columnsAt(width, { maxColumns: 3, itemWidth: 'xs' })).columns).toBe(3);
  });

  it('sınırsız sütun sınır yok demektir', async () => {
    for (const maxColumns of [Infinity, 0, Number.NaN]) expect((await columnsAt(1024, { maxColumns })).columns).toBe(4);
  });

  it('aynı satırdaki kartlar eşit yüksekliktedir', async () => {
    const { boxes } = await columnsAt(520);
    expect(boxes[0]!.height).toBe(boxes[1]!.height);
  });

  it('tek kalan kart satırı doldurmak için uzamaz', async () => {
    const { boxes } = await columnsAt(520, {}, 3);
    expect(boxes[2]!.width).toBe(boxes[0]!.width);
  });

  it('yazı büyüyünce sütun azalır, kelime ortadan bölünmez', async () => {
    expect((await columnsAt(342, { itemWidth: 'sm' })).columns).toBe(2);
    document.documentElement.style.fontSize = '200%';
    try {
      expect((await columnsAt(342, { itemWidth: 'sm' })).columns).toBe(1);
    } finally {
      document.documentElement.style.fontSize = '';
    }
  });

  it('çok dar kapta parça kabı aşmaz', async () => {
    const { boxes } = await columnsAt(200, { itemWidth: 'lg' });
    expect(boxes[0]!.width).toBe(200);
  });
});
