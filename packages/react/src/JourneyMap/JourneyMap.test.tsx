import { page, userEvent } from 'vitest/browser';
import { hasCharacter } from '@ds/brand';
import { characterMotions } from '@ds/motion';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { canForceColors, withForcedColors } from '../../test/forced.ts';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { JourneyMap } from './JourneyMap.tsx';

const stops = [
  { id: 'istanbul', name: 'Istanbul', city: 'istanbul' },
  { id: 'london', name: 'London', city: 'london' },
  { id: 'tokyo', name: 'Tokyo', city: 'tokyo' },
  { id: 'van', name: 'Van' },
] as const;
const more = [...stops, { id: 'cairo', name: 'Cairo', city: 'cairo' }, { id: 'rio', name: 'Rio', city: 'rio' }, { id: 'seoul', name: 'Seoul', city: 'seoul' }] as const;
const boxes = (container: Element, selector: string) => [...container.querySelectorAll(selector)].map((el) => el.getBoundingClientRect()).filter((box) => box.width > 0);
const apart = (a: DOMRect, b: DOMRect) => a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top;
const said = (container: Element) => [...container.querySelectorAll('li')].map((stop) => stop.querySelector('.ds-hidden')!.textContent);
const walked = (container: Element) => container.querySelectorAll('[data-walked]').length;

describe('JourneyMap', () => {
  it('neredeydim, neredeyim, sırada ne var: üçünü de listede okur', async () => {
    const { container, getByRole } = await render(<JourneyMap label="Your journey" stops={stops} current="london" />);
    await expect.element(getByRole('list', { name: 'Your journey' })).toBeVisible();
    expect(said(container)).toEqual(['Istanbul, visited', 'London, you are here', 'Tokyo, next stop', 'Van, later on the road']);
    expect(walked(container)).toBe(6);
    expect(container.querySelector('button')).toBeNull();
    await expectNoAxeProblems(container);
  });

  it.skipIf(!canForceColors)('yüksek karşıtlıkta gidilen yol kalandan ayrılır', () =>
    withForcedColors(async () => {
      const { container } = await render(<JourneyMap label="Your journey" stops={stops} current="london" />);
      const ink = (print: Element) => getComputedStyle(print.querySelector('svg :is(path, ellipse, use)')!).fill;
      const prints = [...container.querySelectorAll('.ds-journey-map__print')];
      const [done, left] = [prints.filter((print) => print.matches('[data-walked]')), prints.filter((print) => !print.matches('[data-walked]'))].map((part) => new Set(part.map(ink)));
      expect([done!.size, left!.size]).toEqual([1, 1]);
      expect(done).not.toEqual(left);
      expect(new Set(prints.map((print) => getComputedStyle(print).opacity))).toEqual(new Set(['1']));
    }),
  );

  it('istenirse açılınca bulunulan durağa kayar; görünüyorsa ve istenmediyse hiçbir şey oynamaz', async () => {
    const map = (current: string, scrollToCurrent?: boolean) => (
      <div data-testid="scroller" style={{ blockSize: 400, overflow: 'auto' }}>
        <JourneyMap label="Your journey" stops={more} current={current} scrollToCurrent={scrollToCurrent} />
      </div>
    );
    const opened = async (current: string, wanted?: boolean) => {
      const { getByTestId, container, unmount } = await render(map(current, wanted));
      const scroller = getByTestId('scroller').element();
      const box = container.querySelectorAll('li')[more.findIndex(({ id }) => id === current)]!.getBoundingClientRect();
      const around = scroller.getBoundingClientRect();
      const result = { top: scroller.scrollTop, seen: box.top >= around.top && box.bottom <= around.bottom };
      await unmount();
      return result;
    };
    expect(await opened('seoul')).toEqual({ top: 0, seen: false });
    expect(await opened('istanbul', true)).toEqual({ top: 0, seen: true });
    const far = await opened('tokyo', true);
    expect(far.seen).toBe(true);
    expect(far.top).toBeGreaterThan(0);
    expect((await opened('seoul', true)).seen).toBe(true);
  });

  it('yalnızca yeni yolu adım adım yürür, varınca bir kez haber verir', async () => {
    const arrive = vi.fn();
    const { container, getByText, update } = await render(<JourneyMap label="Your journey" stops={stops} current="istanbul" onArrive={arrive} />);
    expect(walked(container)).toBe(0);
    await update(<JourneyMap label="Your journey" stops={stops} current="london" onArrive={arrive} />);
    await expect.poll(() => walked(container)).toBeGreaterThan(0);
    expect(walked(container)).toBeLessThan(6);
    await expect.poll(() => arrive.mock.calls, { timeout: 3000 }).toEqual([['london']]);
    expect(walked(container)).toBe(6);
    await expect.element(getByText('You are in London.')).toBeInTheDocument();
  });

  it('dokunuş yürüyüşü bitirir', async () => {
    const arrive = vi.fn();
    const { container, update } = await render(<JourneyMap label="Your journey" stops={stops} current="istanbul" onArrive={arrive} />);
    await update(<JourneyMap label="Your journey" stops={stops} current="london" onArrive={arrive} />);
    await userEvent.click(document.body);
    expect(arrive).toHaveBeenCalledOnce();
    expect(walked(container)).toBe(6);
  });

  it.each([342, 720])('harita bir çizimdir: sağdan sola yazıda da aynı yerlerdedir (%i px)', async (width) => {
    const places = async (dir: 'ltr' | 'rtl') => {
      const { container, unmount } = await render(
        <div dir={dir} style={{ width }}>
          <JourneyMap label="Your journey" stops={more} current="cairo" />
        </div>,
      );
      // Firefox kabın genişliğini ilk çizimden sonra öğrenir, karakter yerine geçişle oturur: yer, geçiş bitince ölçülür.
      await expect.poll(() => container.querySelector('.ds-journey-map__walker')!.getAnimations().length).toBe(0);
      const road = container.querySelector('.ds-journey-map__road')!.getBoundingClientRect();
      const found = [...container.querySelectorAll('.ds-journey-map__stop, .ds-journey-map__character, .ds-journey-map__print')].map((el) => {
        const { left, width: own } = el.getBoundingClientRect();
        return { part: el.className, middle: left + own / 2 - road.left };
      });
      await unmount();
      return found;
    };
    const drawn = await places('ltr');
    expect(drawn.length).toBeGreaterThan(more.length);
    const turned = await places('rtl');
    expect(turned).toHaveLength(drawn.length);
    // Yarım pikselden büyük fark kaymadır. Kayan parçanın adı ve iki yeri yazılır.
    expect(turned.flatMap(({ part, middle }, at) => (Math.abs(middle - drawn[at]!.middle) < 0.5 ? [] : [`${part}: ${drawn[at]!.middle} → ${middle}`]))).toEqual([]);
  });

  it('gezilen ve bulunulan durak butondur; eski şehre dönünce gezilenler kalır', async () => {
    const press = vi.fn();
    const { container, getByRole } = await render(<JourneyMap label="Your journey" stops={stops} current="istanbul" reached="tokyo" onPressStop={press} />);
    expect(container.querySelectorAll('button')).toHaveLength(3);
    await getByRole('button', { name: 'London, visited' }).click();
    expect(press).toHaveBeenCalledExactlyOnceWith('london');
    expect(walked(container)).toBe(12);
    await expectNoAxeProblems(container);
  });

  describe('harita kabına sığar', () => {
    afterEach(async () => {
      document.documentElement.style.fontSize = '';
      await page.viewport(390, 800);
    });

    it.each([
      [390, 7],
      [768, 7],
      [1280, 5],
      [1280, 7],
    ])('%i px: %i durağın hepsi görünür, adlar izlere ve duraklara değmez', async (width, count) => {
      await page.viewport(width, 800);
      const { container } = await render(<JourneyMap label="Your journey" stops={more.slice(0, count)} current="istanbul" />);
      const map = container.querySelector('.ds-surface')!.getBoundingClientRect();
      const places = boxes(container, '.ds-journey-map__place');
      const names = boxes(container, '.ds-journey-map__name');
      const prints = boxes(container, '.ds-journey-map__print');
      expect(places).toHaveLength(count);
      for (const box of [...places, ...names, ...prints]) {
        expect(box.left).toBeGreaterThanOrEqual(map.left - 0.5);
        expect(box.right).toBeLessThanOrEqual(map.right + 0.5);
        expect(box.bottom).toBeLessThanOrEqual(map.bottom);
      }
      expect(names.flatMap((name) => [...places, ...prints].filter((box) => !apart(name, box)))).toEqual([]);
      expect(places.flatMap((place) => prints.filter((box) => !apart(place, box)))).toEqual([]);
      // Telefonda tek sütun çift, geniş kapta sıra sıra: 768 px'ten sonra harita kendi eninden kısadır.
      expect(map.height < map.width).toBe(width >= 768);
    });

    it.each([
      [320, 200],
      [320, 100],
      [390, 200],
      [1280, 100],
      [1280, 200],
    ])('%i px, yüzde %i yazı: damgalı durakta karakter ada, yola ve damgaya basmaz; uzun ad ortadan bölünmez', async (width, text) => {
      await page.viewport(width, 800);
      document.documentElement.style.fontSize = `${text}%`;
      const cities = [
        { id: 'new-york', name: 'New York', city: 'new-york' },
        { id: 'istanbul', name: 'İstanbul', city: 'istanbul' },
        { id: 'london', name: 'London', city: 'london' },
      ] as const;
      for (const { id } of cities) {
        const { container, unmount } = await render(<JourneyMap label="Your journey" stops={cities} current={id} reached="london" />, { motion: 'reduce' });
        await document.fonts.ready;
        const [stage] = boxes(container, '.ds-journey-map__character');
        if (id !== 'london') {
          // Karenin kenarları saydamdır; çizilen beden ortadaki yarısıdır.
          const { left, top, width: side } = stage!;
          const body = new DOMRect(left + side * 0.25, top + side * 0.13, side * 0.5, side * 0.79);
          // Yazının kendisi: kutusu yazıdan geniştir.
          const words = [...container.querySelectorAll('.ds-journey-map__name')].map((name) => {
            const range = document.createRange();
            range.selectNodeContents(name);
            return range.getBoundingClientRect();
          });
          for (const box of [...words, ...boxes(container, '.ds-journey-map__print svg')]) expect(apart(body, box), JSON.stringify([id, body, box])).toBe(true);
          const map = container.querySelector('.ds-surface')!.getBoundingClientRect();
          expect(body.bottom).toBeLessThanOrEqual(map.bottom);
        }
        const names = [...container.querySelectorAll('.ds-journey-map__name')];
        const [first, second] = names.map((name) => ({ height: name.getBoundingClientRect().height, line: parseFloat(getComputedStyle(name).lineHeight) }));
        expect(new Set(names.map((name) => getComputedStyle(name).fontSize)).size).toBe(1);
        expect(first!.height).toBeLessThan(first!.line * 2.5);
        expect(second!.height).toBeLessThan(second!.line * 1.5);
        await unmount();
      }
    });

    it.runIf(hasCharacter).each([320, 390, 768, 1280])('%i px: bulunulan durakta karakterin ayağı durağın alt kenarına basar, adını örtmez', async (width) => {
      await page.viewport(width, 800);
      const { container } = await render(<JourneyMap label="Your journey" stops={more} current="tokyo" />, { motion: 'reduce' });
      await document.fonts.ready;
      const [frame] = boxes(container, '.ds-journey-map__character');
      const { top, bottom } = characterMotions.breathe.trim;
      const [head, feet] = [frame!.top + top * frame!.height, frame!.bottom - bottom * frame!.height];
      const place = boxes(container, '.ds-journey-map__place')[2]!;
      const name = boxes(container, '.ds-journey-map__name')[2]!;
      expect(feet).toBeLessThanOrEqual(name.top);
      expect(Math.abs(feet - place.bottom)).toBeLessThanOrEqual(8);
      expect(feet - head).toBeGreaterThan(place.height * 0.8);
    });

    it('yazı iki katına çıkınca son ad kesilmez, harita uzar', async () => {
      document.documentElement.style.fontSize = '200%';
      const { container } = await render(<JourneyMap label="Your journey" stops={[...stops.slice(0, 3), { id: 'new-york', name: 'New York', city: 'new-york' }]} current="istanbul" />);
      const map = container.querySelector('.ds-surface')!.getBoundingClientRect();
      const last = boxes(container, '.ds-journey-map__name').at(-1)!;
      expect(last.height).toBeGreaterThan(50);
      expect(last.bottom).toBeLessThanOrEqual(map.bottom - 16);
    });
  });
});
