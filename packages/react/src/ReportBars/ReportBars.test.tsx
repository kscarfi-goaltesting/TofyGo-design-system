import { describe, expect, it } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { ReportBars, type ReportBarsProps } from './ReportBars.tsx';

const items = [
  { id: 'reading', label: 'Reading', value: 40 },
  { id: 'listening', label: 'Listening', value: 20 },
  { id: 'speaking', label: 'Speaking', value: 0 },
];
const adult = { audience: 'adult' } as const;
const settled = (container: Element) => expect.poll(() => container.getAnimations({ subtree: true }).length).toBe(0);
const bars = (container: Element) => [...container.querySelectorAll('.tg-report-bars__bar')].map((bar) => ({ width: bar.getBoundingClientRect().width, first: bar.hasAttribute('data-first') }));

describe('ReportBars', () => {
  it('ekran okuyucu için bir tablodur: adı, satır başlıkları ve sayıları okunur', async () => {
    const screen = await render(<ReportBars caption="Minutes this week" items={items} />, adult);
    await expect.element(screen.getByRole('table', { name: 'Minutes this week' })).toBeVisible();
    expect(screen.getByRole('row').elements()).toHaveLength(3);
    await expect.element(screen.getByRole('rowheader', { name: 'Reading' })).toBeVisible();
    expect(screen.getByRole('cell').elements().map((cell) => cell.textContent)).toEqual(['40', '20', '0']);
    await settled(screen.container);
    await expectNoAxeProblems(screen.container);
  });

  it('en uzun çubuk ayrılır, uzunluk sayıyla orantılıdır, sıfırda ince iz kalır', async () => {
    const screen = await render(<ReportBars caption="Minutes" items={items} />, adult);
    await settled(screen.container);
    const [reading, listening, speaking] = bars(screen.container);
    expect([reading!.first, listening!.first, speaking!.first]).toEqual([true, false, false]);
    expect(listening!.width).toBeCloseTo(reading!.width / 2, 0);
    expect(speaking!.width).toBe(8);
  });

  it('eşit en uzunların ikisi de ayrılır, hepsi sıfırsa hiçbiri', async () => {
    const both = (value: number) => items.slice(0, 2).map((item) => ({ ...item, value }));
    const screen = await render(<ReportBars caption="Minutes" items={both(5)} />, adult);
    expect(bars(screen.container).map((bar) => bar.first)).toEqual([true, true]);
    await screen.update(<ReportBars caption="Minutes" items={both(0)} />);
    expect(bars(screen.container).map((bar) => bar.first)).toEqual([false, false]);
  });

  it('ölçek verilirse çubuk ona göre uzar, sayının yazısı değiştirilebilir', async () => {
    const screen = await render(<ReportBars caption="Minutes" max={80} items={[{ ...items[0]!, valueLabel: '40 min' }]} />, adult);
    await settled(screen.container);
    const track = screen.container.querySelector('.tg-report-bars__track')!.getBoundingClientRect().width;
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
        <div style={{ width, containerType: 'inline-size', containerName: 'tg' }}>
          <ReportBars caption="Sınıf 4B" items={long} testID="bars" />
        </div>,
        adult,
      );
      const box = screen.getByTestId('bars').element();
      expect(box.scrollWidth).toBeLessThanOrEqual(width);
      const tracks = [...box.querySelectorAll('.tg-report-bars__track')].map((track) => track.getBoundingClientRect());
      expect(tracks[1]!.width).toBe(tracks[0]!.width);
      expect(tracks[1]!.left).toBe(tracks[0]!.left);
      await screen.unmount();
    }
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
