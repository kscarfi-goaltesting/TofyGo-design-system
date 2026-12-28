import { enMessages } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { describe, expect, it } from 'vitest';
import { canForceColors, withForcedColors } from '../../test/forced.ts';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { VisitedDays } from './VisitedDays.tsx';

// 23 Aralık 2026 çarşambadır.
const today = '2026-12-23';

describe('VisitedDays', () => {
  it('pazartesiden pazara yedi gün okur, gelinmeyen günü adıyla bırakır', async () => {
    const { container, getByRole } = await render(<VisitedDays days={['2026-12-21', today]} today={today} />);
    await expect.element(getByRole('list', { name: 'This week' })).toBeVisible();
    const said = [...container.querySelectorAll('li')].map((day) => day.querySelector('.ds-hidden')!.textContent);
    const { visited, todayVisited } = enMessages.VisitedDays;
    expect(said).toEqual([visited('Monday'), 'Tuesday', todayVisited('Wednesday'), 'Thursday', 'Friday', 'Saturday', 'Sunday']);
    expect(visited('Monday')).not.toBe('Monday');
    await expectNoAxeProblems(container);
  });

  it('toplam günü yazar, zincir saymaz', async () => {
    const { container, update } = await render(<VisitedDays days={['2026-12-01', '2026-12-01', '2026-12-21']} today={today} />);
    expect(container.querySelector('p')!.textContent).toBe('2 days on the road');
    await update(<VisitedDays days={[]} today={today} />);
    expect(container.querySelector('p')!.textContent).toBe('Ready for day one.');
    await update(<VisitedDays days={[today]} total={23} today={today} />);
    expect(container.querySelector('p')!.textContent).toBe('23 days on the road');
  });

  it('yalnızca gözün önünde basılan damga oynar', async () => {
    const { container, update } = await render(<VisitedDays days={['2026-12-21']} today={today} />);
    expect(container.querySelector('[data-new]')).toBeNull();
    await update(<VisitedDays days={['2026-12-21', today]} today={today} />);
    expect(container.querySelectorAll('[data-new]')).toHaveLength(1);
    expect(container.querySelector('[data-new]')!.hasAttribute('data-today')).toBe(true);
  });

  it('yeni damga boş yerin tam üstüne basılır: basılırken günün yeri boş kalmaz', async () => {
    const { container, update } = await render(<VisitedDays days={['2026-12-21']} today={today} />);
    await update(<VisitedDays days={['2026-12-21', today]} today={today} />);
    const place = container.querySelector('[data-new] .ds-visited-days__spot > .ds-stamp-shape')!;
    const stamp = container.querySelector('[data-new] .ds-visited-days__stamp')!;
    expect(place.hasAttribute('data-waiting')).toBe(true);
    expect([place.getAnimations(), stamp.getAnimations()].map(({ length }) => length)).toEqual([1, 2]);
    for (const motion of [...stamp.getAnimations(), ...place.getAnimations()]) motion.finish();
    // Damga oturunca altındaki kesik çizgi görünmez.
    expect(getComputedStyle(place).opacity).toBe('0');
    expect(stamp.querySelector('.ds-stamp-shape')!.getBoundingClientRect()).toEqual(place.getBoundingClientRect());
  });

  it('gelinen gün dolu damgadır ve tik taşır, tik damgadan taşmaz', async () => {
    for (const [size, inlineSize] of [['md', 400], ['lg', 400], ['md', 200]] as const) {
      const { container, unmount } = await render(
        <div style={{ inlineSize }}>
          <VisitedDays days={['2026-12-21', today]} today={today} size={size} />
        </div>,
      );
      const stamps = [...container.querySelectorAll('.ds-visited-days__stamp')];
      expect(container.querySelectorAll('.ds-icon')).toHaveLength(2);
      for (const stamp of stamps) {
        const [shape, tick] = [stamp.querySelector('.ds-stamp-shape')!, stamp.querySelector('.ds-icon')!].map((part) => part.getBoundingClientRect());
        expect(tick!.width).toBeLessThan(shape!.width * 0.8);
        expect((tick!.left + tick!.right) / 2).toBeCloseTo((shape!.left + shape!.right) / 2, 0);
        expect((tick!.top + tick!.bottom) / 2).toBeCloseTo((shape!.top + shape!.bottom) / 2, 0);
      }
      await unmount();
    }
  });

  it('dar kapta yedisi birlikte daralır, taşmaz', async () => {
    const { container } = await render(
      <div style={{ inlineSize: 280 }}>
        <VisitedDays days={[today]} today={today} size="lg" />
      </div>,
    );
    const week = container.querySelector('ol')!;
    expect(week.scrollWidth).toBeLessThanOrEqual(280);
    expect(new Set([...week.children].map((day) => Math.round(day.getBoundingClientRect().width))).size).toBe(1);
  });

  // En dar kapta uzun ad kendi yerini genişletir. Yazı iki katına çıkınca yedisi sığmaz: dört gün, üç gün.
  it.each([
    ['100%', 220, [7]],
    ['200%', 312, [4, 3]],
  ])('gün adı hiçbir yazı boyunda komşusuna değmez: %s yazı, %s px kap', async (fontSize, inlineSize, rows) => {
    document.documentElement.style.fontSize = fontSize;
    try {
      const { container } = await render(
        <div style={{ inlineSize }}>
          <VisitedDays days={[today]} today={today} />
        </div>,
      );
      const days = [...container.querySelectorAll('li')].map((day) => day.getBoundingClientRect());
      const tops = [...new Set(days.map(({ top }) => Math.round(top)))];
      expect(tops.map((top) => days.filter((day) => Math.round(day.top) === top).length)).toEqual(rows);
      expect(Math.max(...days.map(({ right }) => right))).toBeLessThanOrEqual(container.querySelector('ol')!.getBoundingClientRect().right + 0.1);
      const names = [...container.querySelectorAll('.ds-visited-days__name')].map((name) => name.getBoundingClientRect());
      for (const [index, name] of names.entries()) expect(name.width).toBeLessThanOrEqual(days[index]!.width + 0.1);
    } finally {
      document.documentElement.style.fontSize = '';
    }
  });

  it('içeriğine göre daralan kapta da yedi yer açılır, yalnızca adlar kadar sıkışmaz; dar kaptan taşmaz', async () => {
    const { container } = await render(
      <div data-testid="holder" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', inlineSize: 360 }}>
        <VisitedDays size="lg" days={[today]} today={today} />
      </div>,
    );
    const holder = container.querySelector<HTMLElement>('[data-testid="holder"]')!;
    const week = container.querySelector('ol')!;
    const { visitedDays } = getTokens({ theme: 'light' });
    const full = 7 * visitedDays.spot.lg + 6 * visitedDays.gap;
    expect(week.offsetWidth).toBe(Math.min(360, full));
    holder.style.inlineSize = `${full + 40}px`;
    expect(week.offsetWidth).toBe(full);
    holder.style.inlineSize = '240px';
    expect(week.offsetWidth).toBe(240);
  });

  it('kesik çizgi yalnızca daha gelinmemiş bugündedir, yüksek karşıtlıkta da', async () => {
    const { container } = await render(<VisitedDays days={['2026-12-21']} today={today} />);
    const shapes = () => [...container.querySelectorAll('.ds-visited-days__day')].map((day) => getComputedStyle(day.querySelector('.ds-stamp-shape path')!));
    const dashed = () => shapes().map(({ strokeDasharray }) => strokeDasharray !== 'none');
    expect(dashed()).toEqual([false, false, true, false, false, false, false]);
    if (!canForceColors) return;
    await withForcedColors(async () => {
      expect(dashed()).toEqual([false, false, true, false, false, false, false]);
      // Gelinen gün dolu kalır, gelinmeyen günün yalnız kenarı çizilir.
      const [came, not] = shapes();
      expect(came!.fill).not.toBe('none');
      expect(not!.fill).toBe('none');
    });
  });
});
