import { enMessages, resetWarnings, type TimelineEntry } from '@ds/core';
import { InfoIcon } from '@ds/icons';
import { hydrateRoot, type Root } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { AppProvider } from '../AppProvider/AppProvider.tsx';
import { Timeline } from './Timeline.tsx';

// 24 Aralık 2026 perşembedir.
const now = new Date(2026, 11, 24, 15, 0).getTime();
const at = (day: number, hour: number, minute = 0) => new Date(2026, 11, day, hour, minute);
const week: TimelineEntry[] = [
  { id: 'stamp', title: 'London stamp earned', description: 'Ten words, all said out loud.', at: at(24, 14, 40), tone: 'correct' },
  { id: 'listening', title: 'Listening in London', at: at(24, 9, 5), icon: InfoIcon },
  { id: 'voice', title: 'Speaking task is waiting', at: at(23, 18, 5), tone: 'not-yet' },
  { id: 'report', title: 'Weekly report sent', at: at(21, 18) },
];
const added: TimelineEntry = { id: 'new', title: 'Reading in London', at: at(24, 14, 55) };
const wide = (entries: TimelineEntry[], size: 'sm' | 'md' = 'md', inlineSize = 600) => (
  <div style={{ inlineSize }}>
    <Timeline label="This week" size={size} entries={entries} />
  </div>
);
const all = (container: Element, part: string) => [...container.querySelectorAll<HTMLElement>(`.ds-timeline__${part}`)];
const box = (element: Element) => element.getBoundingClientRect();
const middle = (element: Element) => box(element).top + box(element).height / 2;

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'], now });
  resetWarnings();
});
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('Timeline', () => {
  it('aynı günün olayları tek başlık altındadır, ekran okuyucu günü grubun adı olarak söyler', async () => {
    const { container, getByRole } = await render(<Timeline label="This week" entries={week} />, { audience: 'adult' });
    await expect.element(getByRole('list', { name: 'This week' })).toBeVisible();
    expect(all(container, 'day').map((day) => day.textContent)).toEqual(['Today', 'Yesterday', 'Monday, Dec 21']);
    await expect.element(getByRole('list', { name: 'Today' })).toBeVisible();
    expect(getByRole('list', { name: 'Today' }).element().querySelectorAll('li')).toHaveLength(2);
    expect([...container.querySelectorAll('time')].map((time) => time.textContent)).toEqual(['14:40', '09:05', '18:05', '18:00']);
    await expectNoAxeProblems(container);
  });

  it('başka yılın günü tam tarihle yazılır, sırası bozuk olay kendi gününe katılır', async () => {
    const old = { id: 'old', title: 'First lesson', at: new Date(2025, 11, 31, 10) };
    const { container } = await render(<Timeline label="This week" entries={[week[0]!, old, week[1]!]} />, { audience: 'adult' });
    expect(all(container, 'day').map((day) => day.textContent)).toEqual(['Today', 'December 31, 2025']);
    expect(all(container, 'title').map((title) => title.lastChild!.textContent)).toEqual(['London stamp earned', 'Listening in London', 'First lesson']);
  });

  it('yazıyla verilen zaman olduğu gibi durur, saatsiz gün yalnızca başlıktır, okunamayan zaman boş kalır', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { container } = await render(
      <Timeline
        label="Plan"
        entries={[
          { id: 'words', title: 'The first stamp', at: 'Week 2' },
          { id: 'day', title: 'Class starts', at: '2026-12-23' },
          { id: 'broken', title: 'Unknown', at: new Date(NaN) },
        ]}
      />,
      { audience: 'adult' },
    );
    expect(all(container, 'day').map((day) => day.textContent)).toEqual(['Yesterday']);
    expect(all(container, 'row').map((row) => row.querySelector('.ds-timeline__time')?.textContent)).toEqual(['Week 2', undefined, '']);
    expect(warn).toHaveBeenCalledTimes(1);
  });

  it('ton renkten başka ikonla ve kelimeyle söylenir', async () => {
    const { container } = await render(<Timeline label="This week" entries={[...week, { id: 'gone', title: 'Record deleted', at: at(20, 9), tone: 'danger' }]} />, { audience: 'adult' });
    const texts = enMessages.Alert;
    expect(all(container, 'title').map((title) => title.textContent)).toEqual([
      `${texts.correct}: London stamp earned`,
      'Listening in London',
      `${texts['not-yet']}: Speaking task is waiting`,
      'Weekly report sent',
      `${texts.danger}: Record deleted`,
    ]);
    expect(all(container, 'row').map((row) => row.querySelector('svg') !== null)).toEqual([true, true, true, false, true]);
  });

  it('kırmızı olay çocuk ekranında çizilirse geliştiriciye yazar', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    await render(<Timeline label="This week" entries={[{ id: 'gone', title: 'Record deleted', at: at(20, 9), tone: 'danger' }]} />, { audience: 'child' });
    expect(warn).toHaveBeenCalledTimes(1);
  });

  it.each(['sm', 'md'] as const)('%s: yol ilk noktadan son noktaya kesintisizdir, nokta başlığın ilk satırıyla ortalıdır', async (size) => {
    const { container } = await render(wide(week, size), { audience: 'adult' });
    const [rows, days] = [all(container, 'row'), all(container, 'day')];
    const rail = (row: Element, part: string) => getComputedStyle(row.querySelector('.ds-timeline__rail')!, part);
    expect(rows.map((row) => [rail(row, '::before').visibility === 'visible', rail(row, '::after').content !== 'none'])).toEqual([[false, true], [true, true], [true, true], [true, false]]);
    // Tek satırlık iki olayın arasında da görünen bir çizgi vardır.
    for (const row of rows.slice(0, -1)) expect(Number.parseFloat(rail(row, '::after').height)).toBeGreaterThanOrEqual(8);
    // Satır biter bitmez öbürü ya da gün başlığı başlar: arada yolun kesildiği bir boşluk kalmaz.
    const lane = [...rows, ...days].map(box).sort((a, b) => a.top - b.top);
    lane.slice(1).forEach((next, index) => expect(next.top).toBeCloseTo(lane[index]!.bottom, 0));
    for (const row of rows) {
      const mark = row.querySelector('.ds-notice__icon, .ds-timeline__dot')!;
      const range = document.createRange();
      range.selectNodeContents(row.querySelector('.ds-timeline__title')!);
      const line = [...range.getClientRects()].at(-1)!;
      expect(Math.abs(middle(mark) - (line.top + line.height / 2))).toBeLessThanOrEqual(1);
    }
  });

  it('her tonun noktası kendi rengindedir', async () => {
    const tones = [undefined, 'info', 'correct', 'not-yet', 'danger'] as const;
    const { container } = await render(wide(tones.map((tone, index) => ({ id: String(index), title: `Olay ${index}`, at: at(24, 9 + index), icon: InfoIcon, tone }))), { audience: 'adult' });
    const color = (tone: string) => getComputedStyle(container.querySelector(`.ds-notice__icon[data-tone='${tone}']`)!).backgroundColor;
    const none = getComputedStyle(container.querySelector('.ds-notice__icon:not([data-tone])')!).backgroundColor;
    expect(new Set([none, color('correct'), color('not-yet'), color('danger')]).size).toBe(4);
  });

  it('dar kapta saat başlığın altına iner, küçük boyda yanında kalır; geniş kapta ikisinde de yanındadır', async () => {
    const beside = async (size: 'sm' | 'md', width: number, title = 'Listening in London') => {
      const { container } = await render(wide([{ ...week[1]!, title }], size, width), { audience: 'adult' });
      return box(all(container, 'time')[0]!).top < box(all(container, 'title')[0]!).bottom;
    };
    expect([await beside('md', 320), await beside('sm', 320), await beside('md', 600), await beside('sm', 600)]).toEqual([false, true, true, true]);
    // Başlık iki satıra inse de saat sütununda kalır; tek kelimesi sığmıyorsa altına iner.
    expect([await beside('sm', 200), await beside('sm', 200, 'Congratulations')]).toEqual([true, false]);
  });

  it('hiçbir olayda ikon yoksa noktalar kabın kenarına yaslanır', async () => {
    const plain = week.map(({ id, title, at }) => ({ id, title, at }));
    const { container } = await render(wide(plain), { audience: 'adult' });
    expect(box(all(container, 'dot')[0]!).left).toBeCloseTo(box(container.querySelector('.ds-timeline')!).left, 0);
  });

  it.each(['sm', 'md'] as const)('%s: dar kapta uzun kelime taşmaz', async (size) => {
    const long = { id: 'long', title: 'Çekoslovakyalılaştıramadıklarımızdanmışsınızcasına', description: 'Muvaffakiyetsizleştiricileştiriveremeyebileceklerimizdenmişsinizcesine', at: at(24, 9), tone: 'info' as const };
    const { container } = await render(wide([long, ...week], size, 240), { audience: 'adult' });
    const list = container.querySelector('.ds-timeline')!;
    expect(list.scrollWidth).toBeLessThanOrEqual(240);
    for (const part of list.querySelectorAll('*')) expect(box(part).right).toBeLessThanOrEqual(box(list).right + 1);
  });

  it('olay yokken cümleyi okur, liste sayılmaz; ilk olay gelince listeye döner', async () => {
    const { container, getByRole, update } = await render(<Timeline label="This week" entries={[]} testID="week" />, { audience: 'adult' });
    await expect.element(getByRole('group', { name: 'This week' })).toHaveTextContent(enMessages.Timeline.empty);
    expect(getByRole('list').elements()).toHaveLength(0);
    await expectNoAxeProblems(container);
    await update(<Timeline label="This week" entries={[]} empty="The first lesson will show here." testID="week" />);
    await expect.element(getByRole('group', { name: 'This week' })).toHaveTextContent('The first lesson will show here.');
    await update(<Timeline label="This week" entries={week.slice(0, 1)} testID="week" />);
    await expect.element(getByRole('list', { name: 'This week' })).toHaveAttribute('data-testid', 'week');
    await expectNoAxeProblems(container);
  });

  it('yalnızca yeni olay belirir, öbürleri kayarak yer açar', async () => {
    const { container, update } = await render(<Timeline label="This week" entries={week} />, { audience: 'adult' });
    const moves = (row: Element) => row.getAnimations().map((animation) => Object.keys((animation.effect as KeyframeEffect).getKeyframes()[0]!).filter((name) => name === 'opacity' || name === 'transform')).flat().sort();
    expect(all(container, 'row').flatMap(moves)).toEqual([]);
    await update(<Timeline label="This week" entries={[added, ...week]} />);
    // Gözlemci değişikliği çizimden hemen sonra görür.
    await Promise.resolve();
    const rows = all(container, 'row');
    expect(moves(rows[0]!)).toEqual(['opacity', 'transform']);
    for (const row of rows.slice(1)) expect(moves(row)).toEqual(['transform']);
  });

  it('sunucudan gelen sayfa uyarı vermeden okuyanın gününe geçer, geçerken oynamaz', async () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    // Okuyanda gece yarısı geçmiştir, evrensel saatte öbür gün olabilir.
    const page = (
      <AppProvider audience="adult">
        <Timeline label="This week" entries={[{ id: 'late', title: 'Late lesson', at: at(24, 0, 30) }, ...week]} />
      </AppProvider>
    );
    const host = document.body.appendChild(document.createElement('div'));
    host.innerHTML = renderToString(page);
    expect(all(host, 'day')[0]!.textContent).toMatch(/^December 2[34], 2026$/);
    let root: Root | undefined;
    await vi.waitFor(() => {
      root ??= hydrateRoot(host, page);
      expect(all(host, 'day')[0]!.textContent).toBe('Today');
    });
    expect(all(host, 'row').flatMap((row) => row.getAnimations())).toEqual([]);
    expect(error).not.toHaveBeenCalled();
    root!.unmount();
    host.remove();
  });
});
