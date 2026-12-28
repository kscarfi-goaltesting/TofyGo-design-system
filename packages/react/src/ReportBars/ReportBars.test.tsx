import { afterEach, describe, expect, it } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { ReportBars, type ReportBarsProps } from './ReportBars.tsx';

const items = [
  { id: 'reading', label: 'Reading', value: 40 },
  { id: 'listening', label: 'Listening', value: 20 },
  { id: 'speaking', label: 'Speaking', value: 0 },
];
const adult = { audience: 'adult' } as const;
const settled = (container: Element) => expect.poll(() => container.getAnimations({ subtree: true }).length).toBe(0);
const bars = (container: Element) => [...container.querySelectorAll('.ds-report-bars__bar')].map((bar) => ({ width: bar.getBoundingClientRect().width, first: bar.hasAttribute('data-first') }));

describe('ReportBars', () => {
  afterEach(() => {
    document.documentElement.style.fontSize = '';
  });

  it('ekran okuyucu için bir tablodur: adı, satır başlıkları ve sayıları okunur', async () => {
    const screen = await render(<ReportBars caption="Minutes this week" items={items} />, adult);
    await expect.element(screen.getByRole('table', { name: 'Minutes this week' })).toBeVisible();
    expect(screen.getByRole('row').elements()).toHaveLength(3);
    await expect.element(screen.getByRole('rowheader', { name: 'Reading' })).toBeVisible();
    expect(screen.getByRole('cell').elements().map((cell) => cell.textContent)).toEqual(['40', '20', '0']);
    await settled(screen.container);
    await expectNoAxeProblems(screen.container);
  });

  it('en uzun çubuk ayrılır, uzunluk sayıyla orantılıdır', async () => {
    const screen = await render(<ReportBars caption="Minutes" items={items} />, adult);
    await settled(screen.container);
    const [reading, listening] = bars(screen.container);
    expect([reading!.first, listening!.first]).toEqual([true, false]);
    expect(listening!.width).toBeCloseTo(reading!.width / 2, 0);
  });

  it('sıfırda çubuk da çizgi de çizilmez, yalnızca 0 yazar; küçük değer çubuk kalır', async () => {
    const screen = await render(<ReportBars caption="Minutes" items={[...items, { id: 'writing', label: 'Writing', value: 0.1 }]} />, adult);
    await settled(screen.container);
    const tracks = [...screen.container.querySelectorAll('.ds-report-bars__track')];
    expect(tracks.map((track) => track.childElementCount)).toEqual([1, 1, 0, 1]);
    expect(screen.getByRole('cell').elements().map((cell) => cell.textContent)).toEqual(['40', '20', '0', '0.1']);
    expect(bars(screen.container)[2]!.width).toBe(8);
  });

  it('hiçbir çubuğun kenar çizgisi yoktur', async () => {
    const screen = await render(<ReportBars caption="Minutes" items={items} />, adult);
    const edges = [...screen.container.querySelectorAll('.ds-report-bars__bar')].map((bar) => getComputedStyle(bar).borderInlineStartWidth);
    expect(edges).toEqual(['0px', '0px']);
  });

  it('eşit en uzunların ikisi de ayrılır, hepsi sıfırsa hiçbiri', async () => {
    const both = (value: number) => items.slice(0, 2).map((item) => ({ ...item, value }));
    const screen = await render(<ReportBars caption="Minutes" items={both(5)} />, adult);
    expect(bars(screen.container).map((bar) => bar.first)).toEqual([true, true]);
    await screen.update(<ReportBars caption="Minutes" items={both(0)} />);
    expect(bars(screen.container)).toEqual([]);
  });

  it('ölçek verilirse çubuk ona göre uzar, sayının yazısı değiştirilebilir', async () => {
    const screen = await render(<ReportBars caption="Minutes" max={80} items={[{ ...items[0]!, valueLabel: '40 min' }]} />, adult);
    await settled(screen.container);
    const track = screen.container.querySelector('.ds-report-bars__track')!.getBoundingClientRect().width;
    expect(bars(screen.container)[0]!.width).toBeCloseTo(track / 2, 0);
    await expect.element(screen.getByRole('cell', { name: '40 min' })).toBeVisible();
  });

  it('dar kapta uzun ad taşmaz, bütün çubuklar aynı yerden başlar ve aynı ölçektedir', async () => {
    const long: ReportBarsProps['items'] = [
      { id: 'a', label: 'Kelimenin anlamını cümlenin gelişinden çıkarabilme', value: 1240 },
      { id: 'b', label: 'Ayrıntı', value: 9 },
    ];
    for (const width of [272, 640]) {
      const screen = await render(
        <div style={{ width, containerType: 'inline-size', containerName: 'ds-box' }}>
          <ReportBars caption="Sınıf 4B" items={long} testID="bars" />
        </div>,
        adult,
      );
      const box = screen.getByTestId('bars').element();
      expect(box.scrollWidth).toBeLessThanOrEqual(width);
      const tracks = [...box.querySelectorAll('.ds-report-bars__track')].map((track) => track.getBoundingClientRect());
      expect(tracks[1]!.width).toBe(tracks[0]!.width);
      expect(tracks[1]!.left).toBe(tracks[0]!.left);
      await screen.unmount();
    }
  });

  it('yan yana dizilince ad 200 px’tir, kap genişledikçe yalnızca çubuk uzar; büyük yazıda ad kelimesi kadar açılır', async () => {
    const place = async (width: number, text = '100%') => {
      document.documentElement.style.fontSize = text;
      const screen = await render(
        <div style={{ width, containerType: 'inline-size', containerName: 'ds-box' }}>
          <ReportBars caption="Sınıf 4B" items={[{ id: 'long', label: 'Değerlendirebilme', value: 9 }]} />
        </div>,
        adult,
      );
      await settled(screen.container);
      const box = (part: string) => screen.container.querySelector(`.ds-report-bars__${part}`)!.getBoundingClientRect();
      const name = screen.container.querySelector('.ds-report-bars__label')!;
      const seen = { name: box('label').width, gap: box('track').left - box('label').right, lines: Math.round(box('label').height / parseFloat(getComputedStyle(name).lineHeight)) };
      await screen.unmount();
      return seen;
    };
    expect(await place(480)).toEqual({ name: 200, gap: 16, lines: 1 });
    expect(await place(1200)).toEqual({ name: 200, gap: 16, lines: 1 });
    const big = await place(640, '200%');
    expect(big).toMatchObject({ gap: 16, lines: 1 });
    expect(big.name).toBeGreaterThan(200);
  });

  it('küçük sayıda her iş bir amblem izidir; dar kapta izler tek sırada kalır', async () => {
    const screen = await render(
      <div style={{ width: 272 }}>
        <ReportBars caption="Tasks" marks="emblem" max={10} items={[...items.slice(2), { id: 'writing', label: 'Writing', value: 7 }]} />
      </div>,
      adult,
    );
    await settled(screen.container);
    const rows = [...screen.container.querySelectorAll('.ds-report-bars__prints')].map((row) => [...row.children]);
    expect(rows.map((row) => row.length)).toEqual([10, 10]);
    expect(rows.map((row) => row.filter((print) => print.hasAttribute('data-full')).length)).toEqual([0, 7]);
    expect(new Set(rows[1]!.map((print) => print.getBoundingClientRect().top)).size).toBe(1);
    expect(screen.container.scrollWidth).toBeLessThanOrEqual(screen.container.clientWidth);
    expect(screen.getByRole('cell').elements().map((cell) => cell.textContent)).toEqual(['0', '7']);
    await expectNoAxeProblems(screen.container);
  });

  it('izlerde sayı son izin 12 px yanında, bütün satırlarda aynı hizadadır; ad daralmaz', async () => {
    for (const [width, max, size] of [[272, 5, 'md'], [272, 10, 'lg'], [480, 10, 'lg'], [900, 5, 'md']] as const) {
      const screen = await render(
        <div style={{ width, containerType: 'inline-size', containerName: 'ds-box' }}>
          <ReportBars caption="Tasks" marks="emblem" size={size} max={max} items={[items[2]!, { id: 'all', label: 'Kelimenin anlamını çıkarma', value: max }]} />
        </div>,
        adult,
      );
      await settled(screen.container);
      const at = (part: string) => [...screen.container.querySelectorAll(`.ds-report-bars__${part}`)].map((element) => element.getBoundingClientRect());
      const [numbers, rows] = [at('value'), at('prints')];
      const last = [...screen.container.querySelectorAll('.ds-report-bars__print:last-child')].map((print) => print.getBoundingClientRect().right);
      for (const row of [0, 1]) expect(numbers[row]!.left - last[row]!, `${width} px`).toBeCloseTo(12, 0);
      expect(numbers[0]!.left).toBe(numbers[1]!.left);
      expect(rows[0]!.width).toBe(rows[1]!.width);
      const table = screen.getByRole('table').element();
      expect(table.scrollWidth).toBeLessThanOrEqual(width);
      expect(numbers[1]!.right).toBeLessThanOrEqual(table.getBoundingClientRect().right);
      expect(at('label')[1]!.width).toBe(width < 480 ? width : 200);
      // Yan yana dizilince izler, çubuklar gibi adın 16 px yanında başlar.
      if (width >= 480) expect(rows[0]!.left - at('label')[0]!.right).toBe(16);
      await screen.unmount();
    }
  });

  it('sayılamayacak kadar çok işte ve kesirli sayıda iz yerine çubuk çizilir', async () => {
    const screen = await render(<ReportBars caption="Minutes" marks="emblem" items={items} />, adult);
    expect(screen.container.querySelector('.ds-report-bars__prints')).toBeNull();
    expect(bars(screen.container)).toHaveLength(2);
    await screen.update(<ReportBars caption="Hours" marks="emblem" items={[{ id: 'reading', label: 'Reading', value: 1.5 }]} />);
    expect(screen.container.querySelector('.ds-report-bars__prints')).toBeNull();
  });

  it('yüklenirken ve boşken tablo yoktur, neyin sayısı olduğu yine yazar', async () => {
    const screen = await render(<ReportBars caption="Minutes" items={[]} />, adult);
    await expect.element(screen.getByText('The bars start after the first lesson.')).toBeVisible();
    expect(screen.getByRole('table').query()).toBeNull();
    await screen.update(<ReportBars caption="Minutes" items={items} loading />);
    await expect.element(screen.getByText('Minutes')).toBeVisible();
    await expect.poll(() => screen.getByRole('status').element().textContent, { timeout: 2500 }).toBe('Loading the numbers');
  });
});
